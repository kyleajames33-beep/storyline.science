"""Des rig cut straight from the approved MASTER drawing, backed by the ChatGPT clean plate.

Layers (all in master pixel coords, so the rest pose reassembles the master exactly):
  body  = clean plate with the head removed (keeps neck + collar), bent in rows: boots planted,
          upper body free
  head  = master head/hat/face above the jaw line
  arms  = master minus plate difference, split at the cuffs into upper sleeve / forearm+hand
Usage: python3 master_rig.py compare            -> side-by-side still vs master
       python3 master_rig.py anim <out_dir>     -> idle + torch lift test frames
"""
import math
import sys

import cv2
import numpy as np
from PIL import Image, ImageDraw

sys.path.insert(0, "/home/claude/walk")
from rig2d import Part, Skeleton, affine, render  # noqa: E402

M = np.array(Image.open("master.png").convert("RGBA"))
P = np.array(Image.open("plate.png").convert("RGBA"))
H, W = M.shape[:2]
DIFF = np.load("diff.npy") > 0


def poly(pts):
    m = Image.new("L", (W, H), 0)
    ImageDraw.Draw(m).polygon(pts, fill=255)
    return np.array(m) > 0


def layer(src, mask, feather=1):
    out = src.copy()
    # pale matte left on the drawing's anti-aliased edge -> paint it outline-dark
    edge = (out[..., 3] > 0) & (out[..., 3] < 250)
    out[edge, :3] = (30, 24, 24)
    a = out[..., 3].astype(np.float32) * mask
    if feather:
        a = np.minimum(a, cv2.GaussianBlur(a, (0, 0), 0.6) * 1.0 + 0)
    out[..., 3] = np.clip(a, 0, 255).astype(np.uint8)
    return out


# ---------------------------------------------------------------- masks
HEAD_POLY = [(330, 0), (1000, 0), (1000, 420), (800, 420), (720, 458), (640, 458), (600, 425),
             (560, 385), (530, 350), (470, 345), (430, 330), (330, 300)]
head_m = poly(HEAD_POLY) & (M[..., 3] > 0)

n, lab, st, _ = cv2.connectedComponentsWithStats(DIFF.astype(np.uint8), 8)
comps = sorted([i for i in range(1, n) if st[i][4] > 1500], key=lambda i: st[i][0])
hang_m = cv2.dilate((lab == comps[0]).astype(np.uint8), np.ones((5, 5), np.uint8)) > 0
torch_m = cv2.dilate((lab == comps[1]).astype(np.uint8), np.ones((5, 5), np.uint8)) > 0
def solid(m):
    """fill pinholes inside an arm mask (spots where master and plate happened to match), so
    the plate never peeks through the arm when it moves"""
    m = cv2.morphologyEx(m.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((15, 15), np.uint8))
    cs, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    f = np.zeros_like(m)
    cv2.drawContours(f, cs, -1, 1, -1)
    return f > 0


hang_m = solid(hang_m) & (M[..., 3] > 0)
torch_m = solid(torch_m) & (M[..., 3] > 0)
hang_m &= ~head_m
torch_m &= ~head_m

# split each arm at its cuff: forearm side of a line
torch_lo_side = poly([(700, 600), (1039, 600), (1039, 900), (640, 900), (640, 735)])
torch_lo = torch_m & torch_lo_side
torch_up = torch_m & ~torch_lo_side
hang_lo_side = poly([(100, 668), (300, 640), (360, 650), (360, 1000), (100, 1000)])
hang_lo = hang_m & hang_lo_side
hang_up = hang_m & ~hang_lo_side

# body plate without the head (neck and collar stay)
body = P.copy()
body[..., 3] = np.where(head_m, 0, body[..., 3])
_e = (body[..., 3] > 0) & (body[..., 3] < 250)
body[_e, :3] = (30, 24, 24)


def skin_filler(lo_mask, centre, axes, angle):
    """paint a hidden skin stub under the cuff so the forearm never shows a gap when the elbow bends"""
    ys, xs = np.where(lo_mask)
    skin = np.median(M[ys, xs, :3][(M[ys, xs, 0] > 200) & (M[ys, xs, 1] > 120) & (M[ys, xs, 2] < 120)],
                     axis=0)
    f = np.zeros((H, W, 4), np.uint8)
    cv2.ellipse(f, centre, axes, angle, 0, 360, (int(skin[0]), int(skin[1]), int(skin[2]), 255), -1)
    return f


# ---------------------------------------------------------------- rig (pivots in master px)
sk = Skeleton()
sk.add("root", (380, 1440))
sk.add("hips", (380, 1000), "root")
sk.add("chest", (420, 640), "hips")
sk.add("head", (585, 432), "chest")
sk.add("t_up", (560, 560), "chest")
sk.add("t_lo", (648, 668), "t_up")
sk.add("h_up", (262, 525), "chest")
sk.add("h_lo", (236, 650), "h_up")

parts = []


def body_w(v):
    y = v * H
    s = lambda e0, e1: min(1.0, max(0.0, (y - e0) / (e1 - e0)))
    root = s(1060, 1200)
    hips = (1 - root) * s(700, 900)
    return {"root": root, "hips": hips, "chest": 1 - root - hips}


parts.append(Part("body", body, (0, 0), (0, 0), z=0.0, weights=body_w, rows=160))
parts.append(Part("head", layer(M, head_m), (0, 0), (0, 0), z=0.5, bone="head"))
parts.append(Part("h_fill", skin_filler(hang_lo, (232, 655), (34, 22), -10), (0, 0), (0, 0), z=0.09,
                  bone="h_lo"))
parts.append(Part("h_lo", layer(M, hang_lo), (0, 0), (0, 0), z=0.10, bone="h_lo"))
parts.append(Part("h_up", layer(M, hang_up), (0, 0), (0, 0), z=0.11, bone="h_up"))
parts.append(Part("t_fill", skin_filler(torch_lo, (650, 668), (36, 24), 30), (0, 0), (0, 0), z=0.29,
                  bone="t_lo"))
parts.append(Part("t_lo", layer(M, torch_lo), (0, 0), (0, 0), z=0.30, bone="t_lo"))
parts.append(Part("t_up", layer(M, torch_up), (0, 0), (0, 0), z=0.31, bone="t_up"))


def reset():
    for b in sk.bones.values():
        b.angle, b.offset, b.scale = 0.0, np.zeros(2), (1.0, 1.0)


def composite(view, size, bg):
    out = render(parts, sk, view, size, bg.copy())
    return (np.clip(out[..., :3], 0, 1) * 255 + 0.5).astype(np.uint8)


def bg_plain(w, h):
    b = np.zeros((h, w, 4), np.float32)
    t = np.linspace(0, 1, h)[:, None]
    b[..., 0] = 0.98 - 0.18 * t
    b[..., 1] = 0.80 - 0.22 * t
    b[..., 2] = 0.55 - 0.20 * t
    b[..., 3] = 1
    return b


if sys.argv[1] == "compare":
    reset()
    sk.solve()
    view = np.eye(3)
    rig_img = composite(view, (W, H), bg_plain(W, H))
    mb = bg_plain(W, H)
    a = M[..., 3:4] / 255.0
    ref = (np.clip(M[..., :3] / 255.0 * a + mb[..., :3] * (1 - a), 0, 1) * 255).astype(np.uint8)
    err = np.abs(rig_img.astype(int) - ref.astype(int)).max(-1)
    print("pixels differing by >24 levels:", int((err > 24).sum()), "of", int((M[..., 3] > 0).sum()))
    side = np.concatenate([ref, np.full((H, 30, 3), 255, np.uint8), rig_img], 1)
    Image.fromarray(side).resize((side.shape[1] // 2, H // 2)).save("compare.png")
    sys.exit(0)

# ---------------------------------------------------------------- animation test
OUT = sys.argv[2]
FPS = 24
OW, OH = 1280, 720
S = OH / (H * 1.06)
view = affine(np.eye(2) * S, (OW / 2 - (W / 2 + 60) * S, OH / 2 - (H / 2 - 10) * S))
BG = bg_plain(OW, OH)


def keyed(keys, t):
    if t <= keys[0][0]:
        return keys[0][1]
    for (t0, v0), (t1, v1) in zip(keys, keys[1:]):
        if t <= t1:
            u = (t - t0) / (t1 - t0)
            u = u * u * (3 - 2 * u)
            return v0 + (v1 - v0) * u
    return keys[-1][1]


R = math.radians
HIPS = [(0, 0), (1.2, 0.5), (1.8, -1.0), (2.4, -2.0), (3.6, -1.6), (4.6, 0.3), (6, 0)]
CHEST = [(0, 0), (1.3, 1.2), (1.9, -2.0), (2.5, -3.5), (3.6, -2.8), (4.6, 0.5), (6, 0)]
HEAD = [(0, 0), (0.9, -2), (1.6, 3), (2.1, 5), (2.7, 4), (3.4, 6), (4.2, 1), (4.8, -2), (6, 0)]
T_UP = [(0, 0), (1.3, -3), (2.0, 14), (2.5, 11), (3.6, 12), (4.5, 1), (6, 0)]
T_LO = [(0, 0), (1.4, -4), (2.1, 10), (2.6, 7), (3.6, 8), (4.6, -1), (6, 0)]
H_UP = [(0, 0), (1.9, 2), (2.3, -4), (2.8, -1), (4.6, 2), (5.2, -0.5), (6, 0)]
H_LO = [(0, 0), (2.0, 3), (2.5, -6), (3.0, -2), (4.7, 3), (5.3, -1), (6, 0)]

for fr in range(int(6 * FPS)):
    t = fr / FPS
    reset()
    br = math.sin(t * 2 * math.pi / 3.0)
    sk.bones["hips"].angle = R(keyed(HIPS, t))
    sk.bones["chest"].angle = R(keyed(CHEST, t) + 0.5 * br)
    sk.bones["chest"].scale = (1.0, 1.0 + 0.006 * br)
    sk.bones["head"].angle = R(keyed(HEAD, t) - 0.6 * br)
    sk.bones["t_up"].angle = R(keyed(T_UP, t))
    sk.bones["t_lo"].angle = R(keyed(T_LO, t))
    sk.bones["h_up"].angle = R(keyed(H_UP, t) + 0.6 * br)
    sk.bones["h_lo"].angle = R(keyed(H_LO, t))
    sk.solve()
    Image.fromarray(composite(view, (OW, OH), BG)).save(f"{OUT}/f_{fr:04d}.png")
print("done")
