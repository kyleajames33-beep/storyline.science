"""Pilot Short opening shots.
  sky    - quiet yard, a streak comes down into the veggie patch, thump, the house lights come on
  door   - the back door squeaks open, sleepy Des looks out and clicks his torch on
  reveal - the torchlight slides onto the crater and finds Mate
Usage: python3 shot_open.py check <shot>   |   python3 shot_open.py render <shot> [...]
"""
import math
import os
import sys

import cv2
import numpy as np
from PIL import Image

from masterrig import MasterRig, keyed
from rig2d import affine, premul

OW, OH, FPS = 1280, 720, 24
DUR = {"sky": 4.3, "door": 4.4, "reveal": 3.4}
YY, XX = np.mgrid[0:OH, 0:OW].astype(np.float32)


def blob(cx, cy, rx, ry, ang=0.0):
    c, s = math.cos(ang), math.sin(ang)
    dx, dy = XX - cx, YY - cy
    u, v = dx * c + dy * s, -dx * s + dy * c
    return np.exp(-((u / rx) ** 2 + (v / ry) ** 2))


def ease(u):
    u = min(1.0, max(0.0, u))
    return u * u * (3 - 2 * u)


def view(c, s, shake=(0.0, 0.0)):
    return affine(np.eye(2) * s, (OW / 2 - c[0] * s + shake[0], OH / 2 - c[1] * s + shake[1]))


def pt(M, x, y):
    return (M @ np.array([x, y, 1.0]))[:2]


def finish(out, vig=0.30):
    v = 1 - vig * (((XX - OW / 2) / (OW / 2)) ** 2 + ((YY - OH / 2) / (OH / 2)) ** 2)
    out = out[..., :3] * np.clip(v, 0.5, 1)[..., None]
    return Image.fromarray((np.clip(out, 0, 1) * 255 + 0.5).astype(np.uint8))


# =============================================================================== sky
TI = 1.55                                   # impact time
IMPACT = np.array([690.0, 655.0])           # in the veggie patch (background pixels)
P0 = np.array([1600.0, 20.0])
WIN_ON, LAMP_ON = 3.0, 3.45
_sky = {}


def sky_setup():
    if _sky:
        return
    b = np.array(Image.open("B1-yard-wide.png").convert("RGB")).astype(np.float32) / 255
    h, w = b.shape[:2]
    by, bx = np.mgrid[0:h, 0:w].astype(np.float32)
    g = lambda cx, cy, rx, ry: np.exp(-(((bx - cx) / rx) ** 2 + ((by - cy) / ry) ** 2))
    _sky["b"] = b
    _sky["lamp"] = np.clip(np.maximum(g(395, 470, 560, 420), g(470, 860, 640, 230)), 0, 1)[..., None]
    _sky["win"] = np.clip(g(70, 465, 80, 90) + g(250, 520, 55, 125), 0, 1)[..., None]
    _sky["bulb"] = 0.6 * g(395, 436, 46, 34)[..., None]
    _sky["lum"] = b.mean(-1, keepdims=True)
    _sky["cache"] = {}


def sky_bg(kl, kw):
    key = (round(kl, 2), kw)
    if key not in _sky["cache"]:
        dark = np.clip(0.80 * _sky["lamp"] + _sky["bulb"], 0, 0.96) * (1 - kl) * (1 - _sky["win"] * kw)
        img = _sky["b"] * (1 - dark) + dark * _sky["lum"] * np.array([0.16, 0.22, 0.46], np.float32)
        _sky["cache"][key] = img.astype(np.float32)
    return _sky["cache"][key]


def frame_sky(t):
    sky_setup()
    kw = 1 if t >= WIN_ON else 0
    kl = 0.0 if t < LAMP_ON else (0.75 if t < LAMP_ON + 0.06 else (0.0 if t < LAMP_ON + 0.17 else 1.0))
    a = t - TI
    sh = (0.0, 0.0)
    if a >= 0:
        k = 15 * math.exp(-a / 0.22)
        sh = (k * math.sin(t * 71), k * math.cos(t * 93))
    e = ease(t / DUR["sky"])
    s = 0.90 + 0.06 * e
    C = view((790 - 30 * e, 470 + 25 * e), s, sh)
    out = cv2.warpAffine(sky_bg(kl, kw), C[:2], (OW, OH), flags=cv2.INTER_AREA, borderMode=cv2.BORDER_REPLICATE)
    imp = pt(C, *IMPACT)
    if 0.72 < t < TI:                                    # the streak
        u = ((t - 0.72) / (TI - 0.72)) ** 1.5
        for k in range(22):
            uk = u - 0.011 * k
            if uk < 0:
                break
            p = pt(C, *(P0 + (IMPACT - P0) * uk))
            f = (1 - k / 22) ** 2
            r = (7.5 - 0.28 * k) * s
            col = np.array([0.55 + 0.45 * f, 1.0, 0.62 + 0.3 * f], np.float32)
            out += blob(p[0], p[1], r, r)[..., None] * col * (0.35 + 0.9 * f)
        p = pt(C, *(P0 + (IMPACT - P0) * u))
        out += blob(p[0], p[1], 85 * s, 85 * s)[..., None] * np.array([0.10, 0.20, 0.13], np.float32)
    if a >= 0:
        f = math.exp(-a / 0.10)
        out += f * (blob(imp[0], imp[1], 330 * s, 220 * s)[..., None] * np.array([1.0, 0.92, 0.62], np.float32) + 0.16)
        for i in range(7):                               # dust
            ang = math.radians(-165 + 25 * i)
            d = 120 * (1 - math.exp(-a / 0.35))
            cx = imp[0] + math.cos(ang) * d * s
            cy = imp[1] + (math.sin(ang) * d * 0.7 - 26 * a) * s
            r = (26 + 62 * (1 - math.exp(-a / 0.5))) * s
            al = 0.5 * math.exp(-a / 1.0) * min(1.0, a / 0.18)
            m = blob(cx, cy, r, r * 0.8)[..., None] * al
            out = out * (1 - m) + m * np.array([0.33, 0.21, 0.13], np.float32)
        if a < 1.2:                                      # bits of veggie patch
            for i in range(11):
                ang = math.radians(-58 - 6.3 * i)
                v0 = 380 + 37 * ((i * 7) % 6)
                x = imp[0] + math.cos(ang) * v0 * a * s
                y = imp[1] + (math.sin(ang) * v0 * a + 450 * a * a) * s
                if y < imp[1] + 12 * s:
                    red = i % 3 != 1
                    r = (5.5 if red else 3.5) * s
                    col = np.array([0.85, 0.16, 0.10] if red else [0.25, 0.45, 0.16], np.float32)
                    m = np.clip(blob(x, y, r, r) * 1.6, 0, 1)[..., None]
                    out = out * (1 - m) + m * col
        if a > 0.5:                                      # smoke
            for i in range(6):
                m = blob(imp[0] + (10 * math.sin(t * 1.3 + i) + 5 * i) * s, imp[1] - (30 + 34 * i + 14 * ((t * 0.8) % 1)) * s,
                         (10 + 4 * i) * s, 24 * s)[..., None] * 0.10 * ease((a - 0.5) / 0.8) * (1 - i / 7)
                out = out * (1 - m) + m * np.array([0.62, 0.62, 0.68], np.float32)
    lamp = pt(C, 395, 432)
    out *= 1 + 0.02 * kl * math.sin(t * 23) * blob(lamp[0], lamp[1] + 60 * s, 300 * s, 260 * s)[..., None]
    return finish(out)


# =============================================================================== door
DX0, DY0, DX1, DY1 = 632, 160, 905, 760
TON = 2.05                                   # torch clicks on
OPEN0, OPEN1 = 0.45, 1.30
_door = {}


def door_setup():
    if _door:
        return
    b = premul(np.array(Image.open("B2-back-door-nomoths.png").convert("RGBA")))
    door = np.zeros_like(b)
    door[DY0:DY1, DX0:DX1] = b[DY0:DY1, DX0:DX1]
    door[DY0:DY1, DX0:DX1, 3] = 1
    opened = b.copy()
    reg = cv2.GaussianBlur(b[DY0:DY1, DX0:DX1, :3], (0, 0), 18) * 0.72
    reg *= np.linspace(1.08, 0.80, DY1 - DY0, dtype=np.float32)[:, None, None]
    opened[DY0:DY1, DX0:DX1, :3] = reg
    _door.update(bg=opened, door=door, rig=MasterRig("des_torch_faces.json"))


D_CHEST = [(0, 1), (0.5, 1), (0.9, -3), (1.4, -1), (2.0, -2), (2.5, -4.5), (3.3, -4), (4.4, -4.5)]
D_HEAD = [(0, -7), (0.6, -7), (1.1, -3), (1.55, 3), (2.0, 2), (2.45, 6), (3.2, 4), (3.7, 6.5), (4.4, 6)]
D_TUP = [(0, -8), (1.5, -8), (2.0, 3), (2.7, 6), (3.5, 4), (4.4, 6)]
D_TLO = [(0, -46), (1.5, -46), (2.0, -4), (2.6, 3), (3.5, -3), (4.4, 2)]
D_BLINKS = [1.72, 3.55]


def frame_door(t):
    door_setup()
    rig = _door["rig"]
    e = ease(t / DUR["door"])
    s = 0.92 + 0.08 * e
    C = view((792 + 8 * e, 468 - 3 * e), s)
    out = np.clip(cv2.warpAffine(_door["bg"], C[:2], (OW, OH), flags=cv2.INTER_AREA, borderMode=cv2.BORDER_REPLICATE), 0, 1)
    # ---- Des
    st = ease((t - 0.75) / 0.75)
    sd = 0.335 + 0.030 * st
    hop = -6.0 * math.sin(math.pi * st)
    DXF = affine(np.eye(2) * sd, (752 - 6 * st - 410 * sd, 757 + 35 * st + hop - 1490 * sd))
    br = math.sin(t * 2 * math.pi / 3.1)
    chest = keyed(D_CHEST, t) + 0.5 * br
    sweep = 2.2 * math.sin(t * 1.7) * (1 if t > TON else 0.3)
    rig.pose(breath=br, hips=-0.35 * chest, chest=chest, head=keyed(D_HEAD, t) - 0.4 * br,
             torch_up=keyed(D_TUP, t) + 0.3 * sweep, torch_lo=keyed(D_TLO, t) + sweep,
             hang_up=0.6 * br - 0.8 * (keyed(D_CHEST, max(0, t - 0.14)) - keyed(D_CHEST, max(0, t - 0.34))),
             hang_lo=-1.4 * (keyed(D_CHEST, max(0, t - 0.22)) - keyed(D_CHEST, max(0, t - 0.46))))
    eye = "half" if t < 1.7 else None
    for b in D_BLINKS:
        if b <= t < b + 0.125:
            eye = "blink"
    for n, p in rig.faces.items():
        p.visible = n == eye
    def draw_des(out):
        V = C @ DXF
        ch = rig.draw(V, (OW, OH), np.zeros((OH, OW, 4), np.float32))
        a = ch[..., 3:4]
        al = a[..., 0]
        k = max(3, int(5 * s))
        shl = np.zeros_like(al)
        shl[:, :-k] = al[:, k:]
        rim = cv2.GaussianBlur(np.clip(al - shl, 0, 1), (0, 0), 1.6)[..., None] * a        # porch lamp is up to the right
        rgb = ch[..., :3] * np.array([0.90, 0.80, 0.76], np.float32) * (0.62 + 0.38 * st) + rim * np.array([0.55, 0.34, 0.12], np.float32) * (0.4 + 0.6 * st)
        foot = pt(V, 410, 1492)
        out[..., :3] *= 1 - 0.45 * st * blob(foot[0] - 30 * s, foot[1] + 2 * s, 95 * s, 9 * s)[..., None]
        out = np.concatenate([rgb, a], -1) + out * (1 - a)
        return out, V

    def draw_door(out):
        # ---- the screen door, swinging out on its right-hand hinges
        xf = DX1 - (DX1 - DX0) * math.cos(th)
        p = 1 + 0.14 * math.sin(th)
        if abs(DX1 - xf) >= 3:
            src = np.float32([[DX0, DY0], [DX1, DY0], [DX1, DY1], [DX0, DY1]])
            dst = np.float32([[xf, 420 + (DY0 - 420) * p], [DX1, DY0], [DX1, DY1], [xf, 420 + (DY1 - 420) * p]])
            M = C @ cv2.getPerspectiveTransform(src, dst)
            lay = cv2.warpPerspective(_door["door"], M, (OW, OH), flags=cv2.INTER_LINEAR)
            shade = (1 - 0.28 * math.sin(th)) * (0.85 if th > math.pi / 2 else 1.0)
            la = lay[..., 3:4]
            out = np.concatenate([lay[..., :3] * shade, la], -1) + out * (1 - la)
        else:
            x0, y0 = pt(C, DX1, 420 + (DY0 - 420) * p)
            x1, y1 = pt(C, DX1, 420 + (DY1 - 420) * p)
            m = ((np.abs(XX - x0) < 3.5 * s) & (YY > y0) & (YY < y1))[..., None].astype(np.float32)
            out[..., :3] = out[..., :3] * (1 - m) + m * np.array([0.55, 0.40, 0.16], np.float32)
            out[..., 3:4] = np.maximum(out[..., 3:4], m)
        return out

    th = math.radians(100 * ease((t - OPEN0) / (OPEN1 - OPEN0)))
    if th <= math.pi / 2:
        out, V = draw_des(out)
        out = draw_door(out)
    else:
        out = draw_door(out)
        out, V = draw_des(out)
    # ---- torch
    if t >= TON:
        Mb = V @ rig.sk.bones["torch_lo"].M
        lens, grip = pt(Mb, 938, 768), pt(Mb, 770, 742)
        d = (lens - grip) / np.linalg.norm(lens - grip)
        flick = (1 + 0.03 * math.sin(t * 31) + 0.02 * math.sin(t * 17.3)) * (0.5 if t < TON + 0.05 else 1.0)
        rx, ry = XX - lens[0], YY - lens[1]
        along = rx * d[0] + ry * d[1]
        across = np.abs(-rx * d[1] + ry * d[0])
        cone = (along > 0) * np.clip(1 - across / (10 * s + along * 0.24), 0, 1) ** 1.8 * np.exp(-np.clip(along, 0, None) / (520 * s))
        glow = blob(lens[0], lens[1], 20 * s, 20 * s) * 1.1 + blob(lens[0], lens[1], 60 * s, 60 * s) * 0.25
        spill = blob(lens[0] + d[0] * 330 * s, lens[1] + d[1] * 330 * s + 40 * s, 230 * s, 130 * s)
        light = ((cone * 0.36 + glow) * flick)[..., None] * np.array([1.0, 0.9, 0.62], np.float32)
        out[..., :3] = out[..., :3] * (1 + 0.55 * spill[..., None] * flick) + light * (1 - 0.45 * np.clip(out[..., :3], 0, 1))
    # ---- moths and lamp
    lamp = pt(C, 1097, 215)
    for i, (r, w, ph) in enumerate([(30, 5.1, 0.0), (44, 3.7, 2.1), (22, 6.3, 4.0)]):
        mx = lamp[0] + r * s * math.sin(t * w + ph) + 6 * s * math.sin(t * 13 + i)
        my = lamp[1] + 26 * s + r * 0.55 * s * math.sin(t * w * 1.31 + ph * 1.7)
        out[..., :3] += blob(mx, my, 2.4 * s, 2.4 * s)[..., None] * np.array([1.0, 0.92, 0.7], np.float32) * 0.8
    out[..., :3] *= 1 + 0.02 * math.sin(t * 23.0) * math.sin(t * 3.1) * blob(lamp[0], lamp[1] + 60 * s, 420 * s, 360 * s)[..., None]
    return finish(out, 0.34)


# =============================================================================== reveal
R_HEAD = [(0, 15), (1.25, 15), (1.6, -7), (1.9, -1), (2.4, -3.5), (3.4, -2)]
R_CHEST = [(0, 5), (1.25, 5), (1.65, -2), (2.2, 0.5), (3.4, -1)]
_rev = {}


def reveal_setup():
    if _rev:
        return
    import shot_mate as S

    def pose(t):
        br = math.sin(t * 2 * math.pi / 2.6)
        head = keyed(R_HEAD, t) + 0.6 * br
        S.rig.pose(breath=br, hips=1.0, chest=keyed(R_CHEST, t) + 0.6 * br, head=head, arm_lo=0.5 * br)
        S.sway(t, -1.6 * (keyed(R_HEAD, t) - keyed(R_HEAD, max(0, t - 0.16))))
        eye = "blink" if t < 1.42 else ("wide" if t < 2.5 else None)
        if 2.56 <= t < 2.69:
            eye = "blink"
        for n, p in S.rig.faces.items():
            p.visible = n == eye

    def cam(t):
        e = ease(t / DUR["reveal"])
        return view((690.0, 506.0 - 12 * e), 0.98 + 0.07 * e)

    S.pose, S.cam = pose, cam
    _rev["S"] = S
    _rev["cam"] = cam


def frame_reveal(t):
    reveal_setup()
    S = _rev["S"]
    im = np.asarray(S.frame(t)).astype(np.float32) / 255
    C = _rev["cam"](t)
    s = C[0, 0]
    seat = pt(C, *S.BASE)
    r = keyed([(0, 0), (0.3, 0), (1.3, 1), (3.4, 1)], t)
    wob = 10 * math.sin(t * 2.1) * s
    m = blob(seat[0] - 10 * s - (1 - r) * 900 * s + wob, seat[1] - 80 * s + (1 - r) * 70 * s, 430 * s, 270 * s)[..., None] ** 0.8
    im = im * (m + (1 - m) * np.array([0.24, 0.29, 0.50], np.float32))
    return Image.fromarray((np.clip(im, 0, 1) * 255 + 0.5).astype(np.uint8))


FRAME = {"sky": frame_sky, "door": frame_door, "reveal": frame_reveal}
CHECK = {"sky": [0.3, 1.2, 1.6, 1.9, 3.2, 4.1], "door": [0.2, 0.8, 1.1, 1.8, 2.4, 4.0], "reveal": [0.2, 0.9, 1.3, 1.7, 2.2, 3.2]}

if __name__ == "__main__":
    mode, names = sys.argv[1], sys.argv[2:]
    for name in names:
        if mode == "check":
            sheet = Image.new("RGB", (1278, 480))
            for i, t in enumerate(CHECK[name]):
                sheet.paste(FRAME[name](t).resize((426, 240), Image.LANCZOS), (426 * (i % 3), 240 * (i // 3)))
            sheet.save(f"chk_{name}.jpg", quality=85)
        else:
            os.makedirs(f"o_{name}", exist_ok=True)
            for f in range(int(DUR[name] * FPS)):
                FRAME[name](f / FPS).save(f"o_{name}/f_{f:04d}.png", compress_level=1)
        print(name, "ok")
