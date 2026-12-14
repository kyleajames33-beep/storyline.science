"""Pilot Short, two-shots: crouching Des + Mate in the crater.
  A: "You right there, mate?"      B: "Bit of a rough night for the tomatoes."
Usage: python3 shot_two.py still A 2.0 B 3.0 ...   |   python3 shot_two.py render   (writes s2A/ s2B/)
"""
import math
import sys

import cv2
import numpy as np
from PIL import Image

import shot_mate as SM_
from lip import Line
from masterrig import MasterRig, keyed
from rig2d import affine

OW, OH, FPS = 1280, 720, 24
V = "/home/claude/voices/"
des = MasterRig("crouch/des_crouch.json")
mate = SM_.rig
BG = SM_.BG
SD = 0.72
DES_XF = affine(np.eye(2) * SD, (150 - 490 * SD, 818 - 1500 * SD))
MATE_XF = SM_.XF
DUR = {"A": 4.6, "B": 6.4}
LINES = {"A": Line(V + "des_A.mp3", 0.0, 1.62, 1.55, "OOAEEAMEE"),
         "B": Line(V + "des_A.mp3", 3.15, 5.5, 1.15, "MEAAAEAEOEOMAEOE")}
STROKES = [(4.35, 0.28), (4.72, 0.22), (5.02, 0.3), (5.42, 0.2), (5.7, 0.24)]     # Mate writes in B
YY, XX = np.mgrid[0:OH, 0:OW].astype(np.float32)


def blob(cx, cy, rx, ry):
    return np.exp(-(((XX - cx) / rx) ** 2 + ((YY - cy) / ry) ** 2))


def blink(t, times, d=0.125):
    return any(b <= t < b + d for b in times)


def pose_des(k, t):
    L = LINES[k]
    br = math.sin(t * 2 * math.pi / 3.3)
    talk = min(1.2, L.level(t))
    if k == "A":
        settle = keyed([(0, 1.05), (0.28, 0.975), (0.5, 1.008), (0.72, 1.0)], t)
        head = keyed([(0, 12), (0.3, 3), (0.6, 8), (1.3, 9), (1.55, 5), (2.0, 4), (2.6, 7), (3.1, 4), (3.5, 8),
                      (4.6, 8)], t)
        knee = keyed([(0, 3), (0.5, -2), (0.9, 0), (1.5, -5), (2.2, -2), (3.2, 0), (4.6, 0)], t)
        torch = keyed([(0, -6), (0.6, 2), (1.0, 0), (4.6, 1)], t)
        chest = keyed([(0, 1.2), (0.4, -0.8), (0.8, 0), (1.6, -1.0), (3.4, -0.6), (4.6, -0.4)], t)
        face = L.mouth(t) or ("happy" if t > 3.35 else None)
        blinks = [0.9, 3.2]
    else:
        settle = 1.0
        # looks over at the squashed tomatoes (head up and away), says it, looks back to her
        head = keyed([(0, 8), (0.5, 8), (0.75, 4), (1.05, 16), (1.6, 17), (2.2, 15), (2.9, 17.5), (3.5, 16), (3.8, 5),
                      (4.2, 9), (6.4, 8)], t)
        knee = keyed([(0, 0), (0.8, 0), (1.25, -9), (1.9, -7), (2.6, -9), (3.4, -6), (3.9, 0), (6.4, 0)], t)
        torch = keyed([(0, 1), (1.0, 4), (3.6, 3), (4.2, 0), (6.4, 0)], t)
        chest = keyed([(0, -0.4), (1.0, 0.8), (3.5, 0.6), (4.0, -0.5), (6.4, -0.4)], t)
        face = L.mouth(t)
        blinks = [0.62, 3.75, 5.6]
    des.pose(breath=br, chest=chest + 0.25 * br, head=head - 1.4 * talk - 0.4 * br, knee_lo=knee,
             torch_up=0.3 * torch, torch_lo=torch + 0.7 * math.sin(t * 1.7))
    des.sk.bones["root"].scale = (1.0 / math.sqrt(settle * (1 + 0.004 * br)), settle * (1 + 0.004 * br))
    des.sk.solve()
    if blink(t, blinks):
        face = "blink" if face in (None, "happy") else face
    for n, p in des.faces.items():
        p.visible = n == face
    if face not in (None, "blink", "happy") and blink(t, blinks):
        des.faces["blink"].visible = True


def pose_mate(k, t):
    br = math.sin(t * 2 * math.pi / 2.6 + 1.0)
    if k == "A":
        head = keyed([(0, 3), (0.4, -3), (0.9, 2), (1.5, 0), (2.4, -1), (3.0, -6), (3.6, -5), (4.6, -5)], t)
        chest = keyed([(0, 2), (0.6, -1.5), (1.2, 0.5), (3.0, -1.5), (4.6, -1)], t)
        arm, eye, mouth, blinks = 0.0, ("wide" if 0.25 <= t < 1.2 else None), None, [0.05, 1.3, 1.62, 3.3]
    else:
        w = keyed([(0, 0), (4.0, 0), (4.3, 1), (6.4, 1)], t)
        scrib = 0.0
        for s0, ln in STROKES:
            if s0 <= t < s0 + ln:
                scrib = math.sin(math.pi * (t - s0) / ln) * (1 if int(s0 * 10) % 2 else -1)
        # follows his look to the tomatoes (leans the other way), looks back, then writes it down
        head = keyed([(0, -5), (1.2, -5), (1.7, 7), (3.2, 8), (3.7, -3), (4.1, 0), (4.4, 12), (6.4, 12)], t)
        chest = keyed([(0, -1), (1.7, 2), (3.4, 2), (4.3, 3), (6.4, 3)], t)
        arm, eye, mouth, blinks = -5.5 * w + 3.2 * scrib * w, None, None, [1.45, 3.55, 4.25]
    mate.pose(breath=br, chest=chest + 0.6 * br, head=head + 0.6 * br, arm_lo=arm + 0.5 * br)
    SM_.sway(t + 7.0, -1.5 * (head - keyed([(0, head)], t)))
    if blink(t, blinks):
        eye = "blink"
    for n, p in mate.faces.items():
        p.visible = n in (eye, mouth)


def cam(k, t):
    if k == "A":
        e = t / DUR[k]
        s, c = 0.985 + 0.05 * e, np.array([640.0 + 12 * e, 452.0 - 4 * e])
    else:
        e = keyed([(0, 0), (1.0, 0), (1.8, 1), (3.3, 1), (4.2, 0.25), (6.4, 0.2)], t)     # drifts toward the tomatoes
        s, c = 1.0, np.array([654.0 + 150 * e, 450.0])
    return affine(np.eye(2) * s, (OW / 2 - c[0] * s, OH / 2 - c[1] * s))


def rims(a, k, warm_left, cool_left):
    al = a[..., 0]
    l = np.zeros_like(al); l[:, :-k] = al[:, k:]
    r = np.zeros_like(al); r[:, k:] = al[:, :-k]
    left = cv2.GaussianBlur(np.clip(al - l, 0, 1), (0, 0), 1.4)[..., None] * a
    right = cv2.GaussianBlur(np.clip(al - r, 0, 1), (0, 0), 1.4)[..., None] * a
    warm = np.array([0.55, 0.42, 0.18], np.float32)
    cool = np.array([0.10, 0.16, 0.34], np.float32)
    return left * (warm if warm_left else cool) + right * (cool if warm_left else warm) * (0.0 if cool_left else 1.0)


def frame(k, t):
    pose_des(k, t)
    pose_mate(k, t)
    C = cam(k, t)
    s = C[0, 0]
    out = np.clip(cv2.warpAffine(BG, C[:2], (OW, OH), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE), 0, 1)
    flick = 1 + 0.03 * math.sin(t * 29) + 0.02 * math.sin(t * 17.3)
    VD = C @ DES_XF
    Mb = VD @ des.sk.bones["torch_lo"].M
    lens = (Mb @ np.array([516.0, 1398.0, 1.0]))[:2]
    grip = (Mb @ np.array([440.0, 1292.0, 1.0]))[:2]
    d = (lens - grip) / np.linalg.norm(lens - grip)
    seat = (C @ np.array([SM_.BASE[0], SM_.BASE[1], 1.0]))[:2]
    # the torch lies low: a long warm wash across the dirt toward the crater
    pc = lens + np.array([230.0, -6.0]) * s
    pool = (blob(pc[0], pc[1], 420 * s, 120 * s) + 0.6 * blob(seat[0], seat[1] - 40 * s, 300 * s, 170 * s))[..., None] * flick
    out[..., :3] = out[..., :3] * (0.70 + 0.55 * np.clip(pool, 0, 1.2)) + pool * np.array([0.06, 0.045, 0.012], np.float32)
    feet = (VD @ np.array([490.0, 1500.0, 1.0]))[:2]
    out[..., :3] *= 1 - 0.5 * blob(feet[0] - 20 * s, feet[1] + 4 * s, 230 * s, 20 * s)[..., None]
    out[..., :3] *= 1 - 0.45 * blob(seat[0] + 40 * s, seat[1] + 26 * s, 150 * s, 24 * s)[..., None]
    k4 = max(3, int(4 * s))
    # Mate: lit warm from the torch side (left), cool moon edge on the right
    ch = mate.draw(C @ MATE_XF, (OW, OH), np.zeros((OH, OW, 4), np.float32))
    a = ch[..., 3:4]
    lit = blob(seat[0] - 60 * s, seat[1] - 150 * s, 480 * s, 560 * s)[..., None] * flick
    rgb = ch[..., :3] * (np.array([0.70, 0.68, 0.84], np.float32) + lit * np.array([0.36, 0.29, 0.12], np.float32))
    rgb = rgb + rims(a, k4, True, False) * flick
    out = np.concatenate([rgb, a], -1) + out * (1 - a)
    # Des: night grade, lit from below by his own torch, cool moon rim down his back
    ch = des.draw(VD, (OW, OH), np.zeros((OH, OW, 4), np.float32))
    a = ch[..., 3:4]
    up = blob(lens[0] + 40 * s, lens[1] - 40 * s, 420 * s, 430 * s)[..., None] * flick
    rgb = ch[..., :3] * (np.array([0.66, 0.64, 0.82], np.float32) + up * np.array([0.48, 0.36, 0.12], np.float32))
    rgb = rgb + rims(a, k4, False, True) * 1.4
    out = np.concatenate([rgb, a], -1) + out * (1 - a)
    # lens glow and a short beam along the ground
    rx, ry = XX - lens[0], YY - lens[1]
    along = rx * d[0] + ry * d[1]
    across = np.abs(-rx * d[1] + ry * d[0])
    cone = (along > 0) * np.clip(1 - across / (10 * s + along * 0.5), 0, 1) ** 1.6 * np.exp(-np.clip(along, 0, None) / (120 * s))
    glow = blob(lens[0], lens[1], 22 * s, 22 * s) * 1.1 + blob(lens[0], lens[1], 70 * s, 70 * s) * 0.28
    out[..., :3] += ((cone * 0.4 + glow) * flick)[..., None] * np.array([1.0, 0.9, 0.62], np.float32) * (1 - 0.45 * np.clip(out[..., :3], 0, 1))
    vig = 1 - 0.32 * (((XX - OW / 2) / (OW / 2)) ** 2 + ((YY - OH / 2) / (OH / 2)) ** 2)
    out[..., :3] *= np.clip(vig, 0.5, 1)[..., None]
    return Image.fromarray((np.clip(out[..., :3], 0, 1) * 255 + 0.5).astype(np.uint8))


if __name__ == "__main__":
    import os
    if sys.argv[1] == "still":
        args = sys.argv[2:]
        for k, t in zip(args[0::2], args[1::2]):
            frame(k, float(t)).save(f"s2_{k}_{t}.png")
    else:
        for k in "AB":
            os.makedirs(f"s2{k}", exist_ok=True)
            for f in range(int(DUR[k] * FPS)):
                frame(k, f / FPS).save(f"s2{k}/f_{f:04d}.png")
        print("done")
