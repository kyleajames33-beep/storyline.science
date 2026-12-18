#!/usr/bin/env python3
"""RIG TEST (19 Dec 2026): Mate comes up out of the crater soil, moved by the bone rig.

Every frame is in motion (24 fps, on ones): the body follows springs (overshoot + settle), the trunk bends,
the head lags, the leaves drag behind, and face drawings are swapped on top. No whole-drawing swaps.

  python3 pipeline/shot_mate_rig_climb.py still 0.9 1.8 2.5 ...   -> out/rigclimb/still_*.jpg
  python3 pipeline/shot_mate_rig_climb.py render                  -> out/Mate_rig_climb_test_v1.mp4
"""
import json
import math
import os
import subprocess
import sys

import cv2
import numpy as np
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
from desmate.masterrig import MasterRig, keyed          # noqa: E402
from desmate.rig2d import affine                         # noqa: E402
from desmate.audio import mix                            # noqa: E402

OW, OH, FPS, DUR = 1920, 1080, 24, 8.0
NF = int(DUR * FPS)
WORK = os.path.join(ROOT, 'out', 'rigclimb')
os.makedirs(WORK, exist_ok=True)
KIT = os.path.join(ROOT, 'assets', 'kits', 'mate-crater')

# ------------------------------------------------------------------ rig (smoke wisp removed from the drawing)
for f in ('master.png', 'plate.png', 'M3-blink.png', 'M4-wide.png', 'M10-eyes-down.png'):
    im = np.array(Image.open(os.path.join(KIT, f)).convert('RGBA'))
    reg = im[0:345, 780:1024].astype(np.int16)
    grey = ((reg[..., :3].max(-1) - reg[..., :3].min(-1)) < 55) & (reg[..., :3].max(-1) > 110)
    grey = cv2.dilate(grey.astype(np.uint8), np.ones((9, 9), np.uint8)) > 0
    im[0:345, 780:1024, 3] = np.where(grey, 0, im[0:345, 780:1024, 3])
    Image.fromarray(im).save(os.path.join(WORK, f))
cfg = json.load(open(os.path.join(HERE, 'rig-configs', 'mate-crater.json')))
cfg['master'], cfg['plate'] = 'master.png', 'plate.png'
cfg['variants'] = {'blink': 'M3-blink.png', 'wide': 'M4-wide.png', 'down': 'M10-eyes-down.png'}
json.dump(cfg, open(os.path.join(WORK, 'rig.json'), 'w'))
rig = MasterRig(os.path.join(WORK, 'rig.json'))
MW, MH = rig.size

# ------------------------------------------------------------------ stage
REG = (328, 300, 880, 495.0)                     # background region (x, y, w, h)
K = OW * 1.1 / REG[2]                            # stage px per background px
SW, SH = int(round(REG[2] * K)), int(round(REG[3] * K))
bg_full = cv2.imread(os.path.join(ROOT, 'assets', 'backgrounds', 'pilot-yard', 'B3-veggie-patch.png'))
M_bg = np.float32([[K, 0, -REG[0] * K], [0, K, -REG[1] * K]])
BG = cv2.warpAffine(bg_full, M_bg, (SW, SH), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
SM, BX, FLOOR, CUT = 0.41, 800.0, 728.0, 990.0   # her scale; seat x (bg); soil line (bg y); master row at the soil line
S = lambda x, y: ((x - REG[0]) * K, (y - REG[1]) * K)          # bg -> stage
FLS = S(0, FLOOR)[1]
MCX, MHW = S(BX - 12, 0)[0], 235 * K              # mound centre and half-width (stage px)
ROI = (int(S(540, 0)[0]), 0, int(S(1010, 0)[0]), SH)           # where she can be (stage box)

# torch light pool on the ground (static + flicker), quarter res
_q = 4
_yy, _xx = np.mgrid[0:SH // _q, 0:SW // _q].astype(np.float32)
_px, _py = S(770, 700)
POOL = np.exp(-(((_xx * _q - _px) / (300 * K)) ** 2 + ((_yy * _q - _py) / (120 * K)) ** 2))
POOL = cv2.resize(POOL, (SW, SH))[..., None]

# ------------------------------------------------------------------ timing
T_TW = [0.50, 0.98]            # leaf twitches while buried
T_ANT, T_BURST = 1.48, 1.70
T_SHAKE = (2.25, 3.05)
T_H1, T_H2 = 4.95, 5.70        # the two heaves
T_WRITE = 6.75
DKEY = [(0, 300), (T_ANT, 300), (T_ANT + 0.01, 326), (T_BURST, 326), (T_BURST + 0.01, 108), (T_H1 - 0.16, 108),
        (T_H1 - 0.15, 124), (T_H1, 124), (T_H1 + 0.01, 48), (T_H2 - 0.16, 48), (T_H2 - 0.15, 62), (T_H2, 62),
        (T_H2 + 0.01, 0), (DUR, 0)]


def step(keys, t):
    v = keys[0][1]
    for tt, vv in keys:
        if t >= tt:
            v = vv
    return v


CHEST = [(0, 4), (1.4, 5), (1.75, -3), (2.2, 2), (3.1, 0), (3.5, -3), (4.1, 3), (4.75, 4), (T_H1 + 0.1, 8), (5.4, 3),
         (T_H2 + 0.1, 7), (6.2, -1), (6.6, 2), (DUR, 2.5)]
HIPS = [(0, 3), (1.5, 4), (1.8, -2), (2.3, 1), (4.2, 0), (4.35, 3.5), (4.5, -3), (4.65, 2.5), (4.8, 0), (T_H1 + 0.1, 5),
        (5.4, 1), (T_H2 + 0.1, 4), (6.2, 0), (DUR, 0.5)]
HEAD = [(0, 10), (1.4, 12), (1.75, -6), (2.2, 0), (3.1, -2), (3.5, -8), (4.05, -7), (4.25, 7), (4.8, 6), (T_H1 + 0.1, -4),
        (5.4, 3), (T_H2 + 0.1, -5), (6.2, -2), (6.55, 11), (DUR, 12)]

# springs, simulated at 240 Hz and sampled per frame
SUB = 10
dt = 1.0 / (FPS * SUB)
D = np.zeros(NF); VD = np.zeros(NF); HD = np.zeros(NF); CH = np.zeros(NF); HP = np.zeros(NF)
d, vd = 300.0, 0.0
h, vh = 10.0, 0.0
c, vc = 4.0, 0.0
for i in range(NF * SUB):
    t = i * dt
    tgt = step(DKEY, t)
    for tw in T_TW:                                   # twitch: a quick shove up
        if 0 <= t - tw < 0.07:
            tgt -= 26
    w, z = (17.0, 0.40) if t < T_H1 - 0.3 else (13.0, 0.38)
    vd += (w * w * (tgt - d) - 2 * z * w * vd) * dt
    d += vd * dt
    ct = keyed(CHEST, t) - 0.0025 * vd                # body leans back as it shoots up
    vc += (14.0 ** 2 * (ct - c) - 2 * 0.38 * 14.0 * vc) * dt
    c += vc * dt
    ht = keyed(HEAD, t) - 0.8 * (c - keyed(CHEST, t)) + 0.003 * vd
    if T_SHAKE[0] <= t < T_SHAKE[1]:                 # shakes the soil off like a wet dog
        u = (t - T_SHAKE[0]) / (T_SHAKE[1] - T_SHAKE[0])
        ht += 17 * math.sin(2 * math.pi * 5.2 * (t - T_SHAKE[0])) * min(1, u * 8) * (1 - u) ** 0.7
    vh += (22.0 ** 2 * (ht - h) - 2 * 0.33 * 22.0 * vh) * dt
    h += vh * dt
    if i % SUB == 0:
        f = i // SUB
        D[f], VD[f], HD[f], CH[f], HP[f] = d, vd, h, c, keyed(HIPS, t)


def eyes(t):
    if t < 3.08:
        return 'blink'
    for b in (3.42, 4.12, 6.28, 7.45):
        if b <= t < b + 0.11:
            return 'blink'
    if 3.53 <= t < 4.12:
        return 'wide'
    if 4.23 <= t < 4.9 or t >= 6.5:
        return 'down'
    return None


STROKES = [(T_WRITE, 0.26), (T_WRITE + 0.34, 0.2), (T_WRITE + 0.62, 0.28), (T_WRITE + 0.98, 0.18)]

# leaf drag (smooth twist of the head layer around the head centre)
HEADP = next(p for p in rig.parts if p.name == 'head')
HEAD0 = HEADP.img.copy()
_my, _mx = np.mgrid[0:MH, 0:MW].astype(np.float32)
_cx, _cy = 500.0, 440.0
_dx, _dy = _mx - _cx, _my - _cy
_r = np.hypot(_dx, _dy)
_w = np.clip((_r - 135) / 210, 0, 1)
_w = _w * _w * (3 - 2 * _w)
_phi = np.arctan2(_dy, _dx)


def leaves(t, extra, lift):
    th = np.radians(1.6 * np.sin(t * 2.3 + 2 * _phi) + 0.9 * np.sin(t * 3.7 + _phi + 1.0) + extra
                    + lift * np.cos(_phi)) * _w        # lift: leaves fold down when she shoots up, spring back after
    cc, ss = np.cos(th), np.sin(th)
    HEADP.img = cv2.remap(HEAD0, (_cx + _dx * cc - _dy * ss).astype(np.float32), (_cy + _dx * ss + _dy * cc).astype(np.float32), cv2.INTER_LINEAR,
                          borderMode=cv2.BORDER_CONSTANT, borderValue=(0, 0, 0, 0))


def pose(f):
    t = f / FPS
    br = math.sin(t * 2 * math.pi / 2.7)
    scrib = 0.0
    for s0, ln in STROKES:
        if s0 <= t < s0 + ln:
            scrib = math.sin(math.pi * (t - s0) / ln) * (1 if int(s0 * 10) % 2 else -1)
    wr = keyed([(0, 0), (T_WRITE - 0.3, 0), (T_WRITE, 1), (DUR, 1)], t)
    rig.pose(breath=br, hips=HP[f], chest=CH[f] + 0.5 * br, head=HD[f],
             arm_up=keyed([(0, 6), (T_H2, 6), (T_H2 + 0.5, -3), (6.3, 0), (DUR, 0)], t) + 0.4 * br,
             arm_lo=-5.0 * wr + 3.4 * scrib * wr)
    sy = 1 + float(np.clip(-VD[f] / 2600.0, -0.07, 0.15))        # stretch on the way up, squash on the settle
    rig.sk.bones['root'].scale = (1 / math.sqrt(sy), sy)
    rig.sk.solve()
    f0 = max(0, f - 3)
    tot = lambda k: HD[k] + CH[k] + HP[k]
    leaves(t, -1.7 * (tot(f) - tot(f0)), float(np.clip(VD[f] / 110.0, -11, 11)))
    e = eyes(t)
    for n, p in rig.faces.items():
        p.visible = n == e


# ------------------------------------------------------------------ soil mound (the ground itself bulging up)
_bx = np.arange(SW, dtype=np.float32)
_u = np.clip((_bx - MCX) / MHW, -1, 1)
DOME = np.clip(1 - _u * _u, 0, 1) ** 0.85
BUMP = (np.sin(_bx * 0.021 + 1.3) * 0.5 + np.sin(_bx * 0.047 + 0.4) * 0.3 + np.sin(_bx * 0.093 + 2.2) * 0.2) * np.sqrt(DOME)
BASE = FLS + 16 * K * np.sqrt(np.clip(1 - _u * _u, 0, 1))


def mound_h(t):
    hm = keyed([(0, 50), (T_BURST, 52), (T_BURST + 0.22, 30), (T_H1, 29), (T_H1 + 0.25, 24), (T_H2, 24),
                (T_H2 + 0.25, 19), (DUR, 19)], t)
    for tw in T_TW + [T_ANT]:
        if 0 <= t - tw < 0.3:
            hm += 5 * math.sin((t - tw) / 0.3 * math.pi * 3) * (1 - (t - tw) / 0.3)
    return hm * K


def top_curve(t):
    hm = mound_h(t)
    return FLS - hm * DOME - BUMP * 5 * K * min(1.0, hm / (30 * K))


_crng = np.random.default_rng(5)
CLODS = [(_crng.uniform(-0.85, 0.85), _crng.uniform(0.15, 1.0), _crng.uniform(5, 15), _crng.uniform(0.55, 1.0), _crng.integers(64))
         for _ in range(34)]


def draw_mound(img, top):
    x0, x1 = int(MCX - MHW), int(MCX + MHW)
    y0, y1 = int(top[x0:x1].min()) - 3, int(BASE[x0:x1].max()) + 2
    hh, ww = y1 - y0, x1 - x0
    yy = np.arange(y0, y1, dtype=np.float32)[:, None]
    tp, bs = top[None, x0:x1], BASE[None, x0:x1]
    src_top = FLS - 5 * K
    v = np.clip((bs - yy) / np.maximum(bs - tp, 1), 0, 1)             # 0 at the base, 1 at the crest
    mapy = (bs - v * (bs - src_top)).astype(np.float32)
    mapx = np.repeat(np.arange(x0, x1, dtype=np.float32)[None, :], hh, 0)
    tex = cv2.remap(BG, mapx, mapy, cv2.INTER_LINEAR).astype(np.float32)
    ux = _u[None, x0:x1]
    shade = (1.08 - 0.22 * ux) * (0.80 + 0.32 * v)                    # lit from the left, darker at the foot
    tex *= shade[..., None]
    a = ((yy >= tp) & (yy <= bs)).astype(np.float32)
    a = cv2.GaussianBlur(a, (0, 0), 1.0)[..., None]
    reg = img[y0:y1, x0:x1]
    reg[:] = reg * (1 - a) + np.clip(tex, 0, 255) * a
    pts = np.stack([np.arange(x0 + 6, x1 - 6), top[x0 + 6:x1 - 6]], 1).astype(np.int32)
    cv2.polylines(img, [pts], False, (22, 24, 40), max(2, int(1.5 * K)), cv2.LINE_AA)
    for u, v_, r, shd, ci in CLODS:                                     # loose clods sitting on the heap
        x = int(MCX + u * MHW)
        y = int(BASE[x] - v_ * (BASE[x] - top[x]) + r * 0.3)
        col = tuple(float(c_) for c_ in PAL[ci] * shd * (1.05 - 0.2 * u))
        cv2.ellipse(img, (x, y), (int(r), int(r * 0.7)), 0, 0, 360, col, -1, cv2.LINE_AA)
        cv2.ellipse(img, (x, y), (int(r), int(r * 0.7)), 0, 0, 360, (22, 24, 40), 2, cv2.LINE_AA)
        cv2.ellipse(img, (x - int(r * 0.25), y - int(r * 0.2)), (max(1, int(r * 0.4)), max(1, int(r * 0.22))), 0, 0, 360,
                    tuple(min(255.0, c_ * 1.35) for c_ in col), -1, cv2.LINE_AA)


# ------------------------------------------------------------------ soil particles
rng = np.random.default_rng(11)
_soil = BG[int(S(0, 690)[1]):int(S(0, 750)[1]), int(S(620, 0)[0]):int(S(920, 0)[0])].reshape(-1, 3).astype(np.float32)
PAL = _soil[rng.choice(len(_soil), 64)]
P = []          # each: t0, x, y, vx, vy, r, colour, ground_y


def spawn(t0, x, y, n, vx, vy, r, spread=40, ground=(-10, 70)):
    for _ in range(n):
        P.append((t0 + rng.uniform(0, 0.05), x + rng.normal(0, spread), y + rng.normal(0, spread * 0.3),
                  rng.normal(vx[0], vx[1]), -rng.uniform(vy[0], vy[1]), rng.uniform(r[0], r[1]),
                  PAL[rng.integers(64)] * rng.uniform(0.5, 0.95), FLS + rng.uniform(ground[0], ground[1]) * K / 2.5))


_hx, _hy = S(BX - 40, FLOOR)
for tw in T_TW:
    spawn(tw, _hx - 150, _hy - 60, 5, (-60, 80), (120, 380), (3, 7), 30)
spawn(T_ANT, _hx, _hy - 100, 6, (0, 120), (100, 300), (3, 7), 80)
spawn(T_BURST + 0.02, _hx, _hy - 110, 80, (0, 560), (500, 1800), (5, 22), 80)
for k in range(8):                                    # flung off the leaves during the shake
    ts = T_SHAKE[0] + 0.05 + k * 0.096
    spawn(ts, _hx - 30, _hy - 560, 4, ((-1) ** k * 620, 200), (150, 600), (3, 8), 90)
spawn(T_H1 + 0.03, _hx, _hy - 60, 22, (0, 330), (250, 800), (3, 11), 90)
spawn(T_H2 + 0.03, _hx, _hy - 50, 18, (0, 300), (220, 700), (3, 10), 90)
GRAV = 3400.0


def draw_particles(img, t, front):
    for t0, x, y, vx, vy, r, col, gy in P:
        s = t - t0
        if s < 0:
            continue
        py = y + vy * s + 0.5 * GRAV * s * s
        landed = py >= gy and s > 0.08
        if landed:
            a_, b_, c_ = 0.5 * GRAV, vy, y - gy
            tl = (-b_ + math.sqrt(max(0.0, b_ * b_ - 4 * a_ * c_))) / (2 * a_)
            px, py = x + vx * tl, gy
        else:
            px = x + vx * s
        is_front = (not landed) or gy > FLS + 6
        if is_front != front:
            continue
        rx, ry = r, r * (0.6 if landed else 0.85)
        ang = 0 if landed else (s * 400 + x) % 180
        cv2.ellipse(img, (int(px), int(py)), (int(rx), max(1, int(ry))), ang, 0, 360, tuple(float(v) for v in col), -1, cv2.LINE_AA)
        if r > 6:
            cv2.ellipse(img, (int(px), int(py)), (int(rx), max(1, int(ry))), ang, 0, 360, (22, 24, 40), 2, cv2.LINE_AA)


def dust(img, t):
    lay = np.zeros((SH // 4, SW // 4), np.float32)
    for t0, amt in ((T_BURST, 1.0), (T_H1, 0.5), (T_H2, 0.45)):
        s = t - t0
        if s < 0:
            continue
        a = min(1.0, s * 10) * math.exp(-s * 1.5) * amt
        for ox, kk in ((-1, 1.0), (0, 1.25), (1, 1.0), (-0.45, 0.8), (0.55, 0.85)):
            rr = (60 + 330 * (1 - math.exp(-s * 2.6))) * kk
            cyy = _hy - (40 + 140 * (1 - math.exp(-s * 1.4))) * kk
            cv2.circle(lay, (int((_hx + ox * rr * 0.8) / 4), int(cyy / 4)), max(1, int(rr / 4)), a, -1)
    if lay.max() > 0:
        lay = cv2.resize(cv2.GaussianBlur(lay, (0, 0), 9), (SW, SH))[..., None] * 0.5
        img[:] = img * (1 - lay) + np.array([120, 150, 190], np.float32) * lay


# ------------------------------------------------------------------ one frame
_ry = np.arange(SH, dtype=np.float32)[:, None]
KER = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7, 7))
GRADE = np.linspace(0, 1, ROI[2] - ROI[0], dtype=np.float32)[None, :, None]
GRADE = np.array([0.78, 0.88, 1.04], np.float32) * (1 - GRADE) + np.array([0.98, 0.86, 0.80], np.float32) * GRADE   # BGR: warm left, cool right


def frame(f):
    t = f / FPS
    pose(f)
    flick = 1 + 0.03 * math.sin(t * 29) + 0.02 * math.sin(t * 17.3)
    img = BG.astype(np.float32) * (0.80 + 0.42 * POOL * flick)
    top = top_curve(t)
    draw_particles(img, t, front=False)
    dust(img, t)
    # --- Mate
    x0, y0, x1, y1 = ROI
    XF = affine(np.eye(2) * SM, (BX - 560 * SM, FLOOR + D[f] - CUT * SM))
    V = affine(np.eye(2), (-x0, 0)) @ affine(np.eye(2) * K, (-REG[0] * K, -REG[1] * K)) @ XF
    ch = rig.draw(V, (x1 - x0, y1 - y0), np.zeros((y1 - y0, x1 - x0, 4), np.float32))
    a = ch[..., 3]
    rgb = ch[..., 2::-1] * 255.0                                                  # premultiplied BGR
    dil = cv2.GaussianBlur(cv2.dilate(a, KER), (0, 0), 0.8)                       # heavier ink outline
    line = np.array([40, 26, 24], np.float32)
    rgb = rgb + line * (np.maximum(dil, a) - a)[..., None]
    a2 = np.maximum(dil, a)
    rgb *= GRADE
    wd = 9
    sh = cv2.warpAffine(a, np.float32([[1, 0, wd], [0, 1, wd * 0.4]]), (a.shape[1], a.shape[0]))
    edge = cv2.GaussianBlur(np.clip(a - sh, 0, 1), (0, 0), 3.0) * a               # warm edge light from the torch side
    rgb += edge[..., None] * np.array([70, 150, 235], np.float32) * 0.55 * flick
    tp = top[None, x0:x1]
    depth = np.clip(1 - (tp - _ry[y0:y1]) / (55 * K / 2.5), 0, 1)                 # darker where she meets the soil
    rgb *= (1 - 0.5 * depth * depth)[..., None]
    vis = np.clip((tp + 4 - _ry[y0:y1]), 0, 1)                                    # under the soil = hidden
    rgb *= vis[..., None]
    a2 = (a2 * vis)[..., None]
    reg = img[y0:y1, x0:x1]
    reg[:] = reg * (1 - a2) + rgb
    # --- soil in front
    draw_mound(img, top)
    draw_particles(img, t, front=True)
    # --- camera
    z = keyed([(0, 1.03), (T_BURST, 1.05), (T_BURST + 0.5, 1.0), (4.6, 1.02), (DUR, 1.09)], t)
    cx, cy = S(keyed([(0, 765), (DUR, 772)], t), keyed([(0, 590), (T_BURST, 585), (T_BURST + 0.6, 560), (T_H2, 555), (DUR, 540)], t))
    vw, vh = SW / (1.1 * z), SH / (1.1 * z)
    ox = oy = 0.0
    for t0, am in ((T_BURST, 15.0), (T_H1, 5.0), (T_H2, 5.0)):
        s = t - t0
        if 0 <= s < 0.45:
            e = am * (1 - s / 0.45) ** 2
            ox += e * math.sin(s * 23 * 6.28)
            oy += e * 0.7 * math.cos(s * 19 * 6.28)
    xa = min(max(cx - vw / 2, 0), SW - vw) + ox
    ya = min(max(cy - vh / 2, 0), SH - vh) + oy
    sc = OW / vw
    return cv2.warpAffine(np.clip(img, 0, 255).astype(np.uint8), np.float32([[sc, 0, -xa * sc], [0, sc, -ya * sc]]), (OW, OH),
                          flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)


if __name__ == '__main__':
    if sys.argv[1] == 'still':
        for ts in sys.argv[2:]:
            cv2.imwrite(os.path.join(WORK, f'still_{float(ts):05.2f}.jpg'), frame(int(float(ts) * FPS)))
    else:
        out = os.path.join(ROOT, 'out', 'Mate_rig_climb_test_v1.mp4')
        sfx = os.path.join(ROOT, 'assets', 'audio', 'sfx')
        soil, pen = os.path.join(sfx, 'soil-and-leaves.mp3'), os.path.join(sfx, 'pencil-scratch.mp3')
        wav = mix(os.path.join(WORK, 'mix.wav'), DUR, [],
                  [(soil, T_TW[0], 0.25), (soil, T_TW[1], 0.3), (soil, T_BURST - 0.05, 0.95), (soil, T_SHAKE[0], 0.35),
                   (soil, T_H1, 0.5), (soil, T_H2, 0.5), (pen, T_WRITE, 0.5)],
                  os.path.join(sfx, 'night-yard-ambience.mp3'))
        p = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{OW}x{OH}', '-r', str(FPS),
                              '-i', '-', '-i', wav, '-c:a', 'aac', '-b:a', '192k', '-shortest', '-c:v', 'libx264', '-preset', 'veryfast',
                              '-crf', '19', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out], stdin=subprocess.PIPE)
        for f in range(NF):
            p.stdin.write(frame(f).tobytes())
        p.stdin.close()
        p.wait()
        print(out)
