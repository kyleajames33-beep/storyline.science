"""Compositing: a shot's stage (background crop), actors drawn on it, shadows, light, smoke, occluders, camera."""
import math

import cv2
import numpy as np

GRADES = {
    # BGR multipliers, left edge -> right edge of the sprite
    'warm-left': ([0.80, 0.90, 1.05], [0.95, 0.80, 0.72]),   # warm light from the left (porch, torch held left)
    'warm-right': ([0.95, 0.80, 0.72], [0.80, 0.90, 1.05]),
    'cool-left': ([0.95, 0.80, 0.72], [0.85, 0.88, 1.0]),    # moonlit, lit a little from the left
    'none': ([1, 1, 1], [1, 1, 1]),
}


class Stage:
    """A background region scaled so it is a little wider than the frame (room for a push-in)."""

    def __init__(self, bg_path, region, out_size=(1920, 1080), margin=1.08, soften=0.0, tint=None):
        bg = cv2.imread(bg_path)
        if bg is None:
            raise FileNotFoundError(bg_path)
        self.out_w, self.out_h = out_size
        x0, y0, w, h = region
        self.region = region
        self.k = (self.out_w * margin) / w            # stage px per background px
        self.SW, self.SH = int(round(w * self.k)), int(round(h * self.k))
        crop = bg[y0:y0 + h, x0:x0 + w]
        st = cv2.resize(crop, (self.SW, self.SH), interpolation=cv2.INTER_CUBIC).astype(np.float32)
        if soften > 0:
            st = cv2.GaussianBlur(st, (0, 0), soften)
        if tint is not None:
            st *= np.array(tint, np.float32)
        self.bg = st
        self.plain = cv2.resize(crop, (self.SW, self.SH), interpolation=cv2.INTER_CUBIC).astype(np.float32)

    def pt(self, x, y):
        """Background pixel -> stage pixel."""
        return ((x - self.region[0]) * self.k, (y - self.region[1]) * self.k)

    def camera(self, img, zoom=1.0, centre=None, offset=(0.0, 0.0)):
        z = max(1.0, zoom)
        vw = self.SW / z
        vh = vw * self.out_h / self.out_w
        cx, cy = centre or (self.SW / 2, self.SH / 2)
        cx = min(max(cx, vw / 2), self.SW - vw / 2)
        cy = min(max(cy, vh / 2), self.SH - vh / 2)
        x0, y0 = cx - vw / 2 + offset[0], cy - vh / 2 + offset[1]
        s = self.out_w / vw
        M = np.array([[s, 0, -x0 * s], [0, s, -y0 * s]], np.float32)
        return cv2.warpAffine(np.clip(img, 0, 255).astype(np.uint8), M, (self.out_w, self.out_h), flags=cv2.INTER_LINEAR)


class Actor:
    """A kit placed on a stage by its feet point and on-screen height (stage px)."""

    def __init__(self, kit, feet, height, grade='none', rim=None, dim=1.0, blur=0.0):
        self.kit = kit
        x0, y0, x1, y1 = kit.bbox
        self.s = height / float(y1 - y0)
        self.feet = feet
        g0, g1 = GRADES[grade] if isinstance(grade, str) else grade
        self.g0, self.g1 = np.array(g0, np.float32), np.array(g1, np.float32)
        self.dim, self.blur = dim, blur     # foreground figures: a little darker and softer
        self.rim = rim      # {"from": "left"|"right"|"top", "colour": [b,g,r], "strength": 0.6, "width": 5}
        self._cache = {}

    def to_stage(self, x, y, dx=0, dy=0):
        return (self.feet[0] + (x - self.kit.feet[0]) * self.s + dx,
                self.feet[1] + (y - self.kit.feet[1]) * self.s + dy)

    def foot_w(self):
        return self.kit.foot_w * self.s

    def sprite(self, layers):
        key = tuple(l for l in layers if l)
        if key not in self._cache:
            img = self.kit.image(key)
            h, w = img.shape[:2]
            img = cv2.resize(img, (max(1, int(w * self.s)), max(1, int(h * self.s))), interpolation=cv2.INTER_AREA)
            rgb = img[..., :3].astype(np.float32)
            g = np.linspace(0, 1, rgb.shape[1], dtype=np.float32)[None, :, None]
            rgb = np.clip(rgb * (self.g0 * (1 - g) + self.g1 * g), 0, 255)
            al = img[..., 3].astype(np.float32) / 255.0
            if self.rim:   # edge light on the side facing the light source: sits the cut-out in the scene's light
                wd = max(2.0, self.rim.get('width', 5) * self.s * 2)
                sx, sy = {'left': (wd, 0), 'right': (-wd, 0), 'top': (0, wd)}[self.rim.get('from', 'left')]
                sh = cv2.warpAffine(al, np.float32([[1, 0, sx], [0, 1, sy * 1.0]]), (al.shape[1], al.shape[0]))
                edge = cv2.GaussianBlur(np.clip(al - sh, 0, 1), (0, 0), max(0.8, wd * 0.35)) * al
                rgb = np.clip(rgb + edge[..., None] * np.array(self.rim.get('colour', [120, 190, 255]), np.float32)
                              * self.rim.get('strength', 0.6), 0, 255)
            if self.dim != 1.0:
                rgb = rgb * self.dim
            if self.blur > 0:
                pm = cv2.GaussianBlur(rgb * al[..., None], (0, 0), self.blur)
                al = cv2.GaussianBlur(al, (0, 0), self.blur)
                rgb = pm / np.maximum(al[..., None], 1e-3)
            self._cache[key] = (rgb, al[..., None])
            if len(self._cache) > 64:
                self._cache.pop(next(iter(self._cache)))
        return self._cache[key]

    def draw(self, stage_img, layers, dx=0.0, dy=0.0, rot=0.0, breath=0.0, head=None, clip=None):
        """rot: degrees about the feet. breath: fractional vertical stretch above the feet.
        head: (angle_deg) small head nod/tilt, needs kit.cfg['head'] = {pivot, box}."""
        rgb, a = self.sprite(layers)
        if head and abs(head) > 0.01 and 'head' in self.kit.cfg:
            hp = self.kit.cfg['head']
            px, py = hp['pivot'][0] * self.s, hp['pivot'][1] * self.s
            M = cv2.getRotationMatrix2D((px, py), head, 1.0)
            hr = cv2.warpAffine(rgb, M, (rgb.shape[1], rgb.shape[0]), flags=cv2.INTER_LINEAR)
            ha = cv2.warpAffine(a[..., 0], M, (a.shape[1], a.shape[0]), flags=cv2.INTER_LINEAR)[..., None]
            bx0, by0, bx1, by1 = [int(v * self.s) for v in hp['box']]
            hm = np.zeros(a.shape[:2], np.float32)
            hm[by0:by1, bx0:bx1] = 1
            hm = cv2.GaussianBlur(hm, (0, 0), 6)[..., None]
            rgb = rgb * (1 - hm * ha) + hr * hm * ha
            a = np.clip(np.maximum(a, ha * hm), 0, 1)
        fx, fy = self.kit.feet[0] * self.s, self.kit.feet[1] * self.s
        R = np.vstack([cv2.getRotationMatrix2D((fx, fy), rot, 1.0), [0, 0, 1]])
        S = np.array([[1, 0, 0], [0, 1 + breath, -fy * breath], [0, 0, 1]], np.float32)
        M = (R @ S)[:2].astype(np.float32)
        M[0, 2] += self.feet[0] - fx + dx
        M[1, 2] += self.feet[1] - fy + dy
        Hs, Ws = stage_img.shape[:2]
        h, w = a.shape[:2]
        c = np.array([[0, 0, 1], [w, 0, 1], [0, h, 1], [w, h, 1]], np.float32) @ M.T
        x0, x1 = int(max(0, c[:, 0].min() - 2)), int(min(Ws, c[:, 0].max() + 2))
        y0, y1 = int(max(0, c[:, 1].min() - 2)), int(min(Hs, c[:, 1].max() + 2))
        if x1 <= x0 or y1 <= y0:
            return
        M2 = M.copy()
        M2[0, 2] -= x0
        M2[1, 2] -= y0
        rw = cv2.warpAffine(rgb, M2, (x1 - x0, y1 - y0), flags=cv2.INTER_LINEAR)
        aw = cv2.warpAffine(a[..., 0], M2, (x1 - x0, y1 - y0), flags=cv2.INTER_LINEAR)[..., None]
        if clip is not None:
            aw = aw * clip[y0:y1, x0:x1, None]
        reg = stage_img[y0:y1, x0:x1]
        reg[:] = reg * (1 - aw) + rw * aw


def contact_shadow(img, x, y, w, lift=0.0, strength=1.0):
    H, W = img.shape[:2]
    k = max(0.35, 1 - lift / 160.0)
    sh = np.zeros((H, W), np.float32)
    cv2.ellipse(sh, (int(x), int(y) - 4), (int(w * 0.62 * k), int(max(6, w * 0.05) * k)), 0, 0, 360, 1.0, -1)
    core = np.zeros((H, W), np.float32)
    cv2.ellipse(core, (int(x), int(y) - 3), (int(w * 0.55 * k), int(max(3, w * 0.022) * k)), 0, 0, 360, 1.0, -1)
    sig = max(4.0, w * 0.03)
    sh = cv2.GaussianBlur(sh, (0, 0), sig) * 0.6 * k + cv2.GaussianBlur(core, (0, 0), sig / 3) * 0.45 * k * k
    img *= (1 - np.minimum(sh * strength, 0.85)[..., None])


_LIGHT = {}


def light_cone(shape, lens, angle, length, spread=11, power=0.5, pool=None, colour=(150, 225, 255), q=4):
    """Additive torch beam (quarter-res, cached). pool = ((x, y), (rx, ry)) light on the ground."""
    key = (shape[:2], tuple(int(v) for v in lens), round(angle, 1), int(length), spread, power,
           None if pool is None else tuple(int(v) for p in pool for v in p))
    if key in _LIGHT:
        return _LIGHT[key]
    H, W = shape[:2]
    h, w = H // q, W // q
    x0, y0, L = lens[0] / q, lens[1] / q, length / q
    a1, a2 = math.radians(angle - spread), math.radians(angle + spread)
    pts = np.array([[x0, y0], [x0 + L * math.cos(a1), y0 + L * math.sin(a1)],
                    [x0 + L * math.cos(a2), y0 + L * math.sin(a2)]], np.int32)
    cone = np.zeros((h, w), np.float32)
    cv2.fillConvexPoly(cone, pts, 1.0, lineType=cv2.LINE_AA)
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    cone *= np.clip(1 - np.sqrt((xx - x0) ** 2 + (yy - y0) ** 2) / L, 0, 1) ** 1.6
    lay = cv2.GaussianBlur(cone, (0, 0), 3) * power
    glow = np.zeros((h, w), np.float32)
    cv2.circle(glow, (int(x0), int(y0)), 2, 1.0, -1)
    lay += cv2.GaussianBlur(glow, (0, 0), 5) * 0.9
    if pool is not None:
        (px, py), (rx, ry) = pool
        p = np.zeros((h, w), np.float32)
        cv2.ellipse(p, (int(px / q), int(py / q)), (max(1, int(rx / q)), max(1, int(ry / q))), 0, 0, 360, 1.0, -1,
                    lineType=cv2.LINE_AA)
        lay += cv2.GaussianBlur(p, (0, 0), max(2, rx / q / 3)) * 0.55
    out = cv2.resize(lay, (W, H), interpolation=cv2.INTER_LINEAR)[..., None] * np.array(colour, np.float32)
    if len(_LIGHT) > 40:
        _LIGHT.pop(next(iter(_LIGHT)))
    _LIGHT[key] = out
    return out


class Smoke:
    """Soft rising smoke from a point (stage px); drawn at quarter res."""

    def __init__(self, src, n=14, scale=1.0, rate=1.0, seed=1):
        self.src, self.n, self.scale, self.rate = src, n, scale, rate
        rng = np.random.default_rng(seed)
        self.ph, self.dx = rng.random(n), rng.normal(0, 1, n)

    def apply(self, img, t, alpha=0.3, colour=160):
        H, W = img.shape[:2]
        q = 4
        lay = np.zeros((H // q, W // q), np.float32)
        for i in range(self.n):
            life = (t * 0.25 * self.rate + self.ph[i]) % 1.0
            x = self.src[0] + (self.dx[i] * 25 + math.sin(life * 6 + i) * 18 + life * 40) * self.scale
            y = self.src[1] - life * 380 * self.scale
            r = (12 + life * 70) * self.scale
            cv2.circle(lay, (int(x / q), int(y / q)), max(1, int(r / q)), (1 - life) * min(1, life * 6), -1)
        lay = cv2.resize(cv2.GaussianBlur(lay, (0, 0), 5), (W, H), interpolation=cv2.INTER_LINEAR)[..., None] * alpha
        img[:] = img * (1 - lay) + lay * colour


def ellipse_rim_occluder(stage, cx, cy, rx, ry, soft=3.0):
    """Mask (stage px) of everything in front of the near rim of an elliptical hole (background px)."""
    yy, xx = np.mgrid[0:stage.SH, 0:stage.SW].astype(np.float32)
    wx = xx / stage.k + stage.region[0]
    wy = yy / stage.k + stage.region[1]
    inside = np.abs(wx - cx) < rx
    rim = np.where(inside, cy + ry * np.sqrt(np.clip(1 - ((wx - cx) / rx) ** 2, 0, 1)), cy)
    return cv2.GaussianBlur((wy > rim).astype(np.float32), (0, 0), soft * stage.k)


class Burst:
    """Dirt eruption at a point (stage px): clods thrown up on arcs, a dust cloud that hangs, and debris that lands
    and stays. t0 = start time (s). The ground keeps the debris afterwards, so the world shows the event happened."""

    def __init__(self, at, t0, scale=1.0, n=40, seed=3, colour=(38, 62, 96), dust=(95, 120, 150)):
        rng = np.random.default_rng(seed)
        self.at, self.t0, self.s = at, t0, scale
        self.vx = rng.normal(0, 260, n) * scale
        self.vy = -rng.uniform(380, 900, n) * scale
        self.r = rng.uniform(3, 11, n) * scale
        self.g = 1500 * scale
        self.ground = at[1] + rng.uniform(-10, 40, n) * scale
        self.col = np.array(colour, np.float32)
        self.dust = np.array(dust, np.float32)
        self.shade = rng.uniform(0.7, 1.25, n)

    def apply(self, img, t, layer='back'):
        """layer 'back': dust + landed debris (behind actors); 'front': clods still in the air."""
        dt = t - self.t0
        if dt < 0:
            return
        x0, y0 = self.at
        if layer == 'front':
            return self._clods(img, dt, front=True)
        # dust cloud (quarter res): grows, rises a little, fades to a light haze
        H, W = img.shape[:2]
        q = 4
        lay = np.zeros((H // q, W // q), np.float32)
        for i, (ox, k) in enumerate([(-1, 1.0), (0, 1.3), (1, 1.0), (-0.5, 0.8), (0.6, 0.9)]):
            rr = (40 + 260 * (1 - math.exp(-dt * 2.5))) * k * self.s
            cy = y0 - (30 + 90 * (1 - math.exp(-dt * 1.5))) * self.s * k
            cv2.circle(lay, (int((x0 + ox * rr * 0.8) / q), int(cy / q)), max(1, int(rr / q)), 1.0, -1)
        a = min(1.0, dt * 8) * 0.5 * math.exp(-dt * 1.6)
        lay = cv2.resize(cv2.GaussianBlur(lay, (0, 0), 8), (W, H))[..., None] * a
        img[:] = img * (1 - lay) + self.dust * lay
        self._clods(img, dt, front=False)

    def _clods(self, img, dt, front):
        x0, y0 = self.at
        for i in range(len(self.vx)):
            x = x0 + self.vx[i] * dt
            y = y0 + self.vy[i] * dt + 0.5 * self.g * dt * dt
            landed = y >= self.ground[i] and dt > 0.1
            if landed == front:
                continue
            if landed:
                # time it landed -> x at landing
                a2, b2, c2 = 0.5 * self.g, self.vy[i], y0 - self.ground[i]
                tl = (-b2 + math.sqrt(max(0, b2 * b2 - 4 * a2 * c2))) / (2 * a2)
                x, y = x0 + self.vx[i] * tl, self.ground[i]
            c = tuple(float(v) for v in np.clip(self.col * self.shade[i], 0, 255))
            r = self.r[i] * (0.6 if landed else 1.0)
            cv2.ellipse(img, (int(x), int(y)), (max(1, int(r)), max(1, int(r * (0.55 if landed else 0.85)))),
                        0, 0, 360, c, -1, lineType=cv2.LINE_AA)


def shake(t, t0, dur=0.45, amp=14.0, freq=23.0):
    """Camera shake offset (stage px) after an impact at t0."""
    dt = t - t0
    if dt < 0 or dt > dur:
        return 0.0, 0.0
    e = amp * (1 - dt / dur) ** 2
    return e * math.sin(dt * freq * 6.28), e * 0.6 * math.cos(dt * freq * 4.1)


class Moths:
    """A few moths circling a lamp (stage px). Tiny, but it stops a painted plate reading as a frozen photo."""

    def __init__(self, at, n=5, radius=60.0, seed=7):
        rng = np.random.default_rng(seed)
        self.at, self.n = at, n
        self.r = rng.uniform(0.35, 1.0, n) * radius
        self.w = rng.uniform(2.5, 5.5, n) * rng.choice([-1, 1], n)
        self.ph = rng.uniform(0, 6.28, n)
        self.sq = rng.uniform(0.4, 0.8, n)

    def apply(self, img, t):
        for i in range(self.n):
            a = self.ph[i] + self.w[i] * t
            x = self.at[0] + math.cos(a) * self.r[i] + math.sin(t * 7 + i) * 4
            y = self.at[1] + math.sin(a * 1.3) * self.r[i] * self.sq[i] + 10
            f = 0.6 + 0.4 * math.sin(t * 40 + i * 2)          # wing flicker
            c = (150 * f + 60, 215 * f + 30, 245 * f + 10)
            cv2.ellipse(img, (int(x), int(y)), (3, 2), a * 57, 0, 360, c, -1, lineType=cv2.LINE_AA)


class Twinkle:
    """Stars that gently pulse: finds bright specks in the sky part of the plate once, then modulates a few."""

    def __init__(self, stage, sky_bottom_frac=0.45, n=40, seed=5):
        g = cv2.cvtColor(np.clip(stage.plain, 0, 255).astype(np.uint8), cv2.COLOR_BGR2GRAY)
        g[int(stage.SH * sky_bottom_frac):] = 0
        ys, xs = np.where(g > 150)
        rng = np.random.default_rng(seed)
        if len(xs) > n:
            idx = rng.choice(len(xs), n, replace=False)
            ys, xs = ys[idx], xs[idx]
        self.pts = list(zip(xs.tolist(), ys.tolist()))
        self.ph = rng.uniform(0, 6.28, len(self.pts))
        self.sp = rng.uniform(1.5, 4.0, len(self.pts))

    def apply(self, img, t):
        for (x, y), ph, sp in zip(self.pts, self.ph, self.sp):
            k = 0.5 + 0.5 * math.sin(t * sp + ph)
            if k > 0.6:
                v = (k - 0.6) * 2.5 * 90
                cv2.circle(img, (x, y), 2, (float(img[y, x, 0]) + v, float(img[y, x, 1]) + v, float(img[y, x, 2]) + v),
                           -1, lineType=cv2.LINE_AA)
