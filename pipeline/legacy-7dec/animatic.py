"""Pilot Short animatic – real voices and timing, placeholder art.
Des = the working master rig (torch pose); Mate = her existing cutout drawing; backdrop = placeholder.
"""
import math
import subprocess

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

from masterrig import MasterRig, keyed
from rig2d import affine, premul

OW, OH, FPS = 1280, 720, 24
V = "/home/claude/voices/"
rig = MasterRig("des_torch.json")
DW, DH = rig.size
MATE = premul(np.array(Image.open("mate_cutout.png").convert("RGBA")))
BG = premul(np.array(Image.open("/home/claude/talk/night_bg.png").convert("RGBA")))
FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"

import json
TL = json.load(open("timeline.json"))
SHOTS = [tuple(x) for x in TL["shots"]]
END = TL["END"]
T = TL["T"]


def bg_view(cx, cy, s):
    A = affine(np.eye(2) * s, (OW / 2 - cx * s, OH / 2 - cy * s))
    return cv2.warpAffine(BG, A[:2], (OW, OH), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)


def place(img, x, y, s, rot=0.0):
    """affine for an image: its bottom-centre lands at (x, y), scale s"""
    h, w = img.shape[:2]
    c, sn = math.cos(rot), math.sin(rot)
    R = np.array([[c, sn], [-sn, c]]) * s
    return affine(R, (x, y) - R @ np.array([w / 2, h]))


def stamp(frame, img, A):
    w = cv2.warpAffine(img, A[:2], (OW, OH), flags=cv2.INTER_LINEAR, borderValue=(0, 0, 0, 0))
    frame[:] = w + frame * (1 - w[..., 3:4])


def des(frame, x, y, s, t, **pose):
    br = math.sin(t * 2 * math.pi / 3)
    rig.pose(breath=br, **pose)
    view = affine(np.eye(2) * s, (x - DW / 2 * s, y - DH * s))
    frame[:] = rig.draw(view, (OW, OH), frame)


def mate(frame, x, y, s, t, lean=0.0, rise=1.0):
    bob = 4 * math.sin(t * 2 * math.pi / 2.4)
    stamp(frame, MATE, place(MATE, x, y + (1 - rise) * 400 * s + bob * s, s * (1 + 0.01 * math.sin(t * 3)),
                             math.radians(lean)))


def torch_glow(frame, x, y, r=260):
    yy, xx = np.mgrid[0:OH, 0:OW]
    g = np.exp(-(((xx - x) ** 2 + (yy - y) ** 2) / r ** 2))[..., None]
    frame[..., :3] += g * np.array([0.35, 0.28, 0.12], np.float32)


def text_card(lines, bg=(0.93, 0.9, 0.8), ink=(40, 40, 60), size=64):
    im = Image.new("RGB", (OW, OH), tuple(int(c * 255) for c in bg))
    d = ImageDraw.Draw(im)
    for y in range(140, OH, 56):
        d.line([(160, y), (OW - 160, y)], fill=(170, 190, 220), width=2)
    f = ImageFont.truetype(FONT, size)
    y = OH / 2 - len(lines) * size * 0.6
    for ln in lines:
        w = d.textlength(ln, font=f)
        d.text(((OW - w) / 2, y), ln, font=f, fill=ink)
        y += size * 1.25
    a = np.array(im).astype(np.float32) / 255
    return np.concatenate([a, np.ones((OH, OW, 1), np.float32)], -1)


CARDS = {"write_mate": text_card(["MATE"]), "ins_tomato": text_card(["TOMATOES –", "ROUGH NIGHT"]),
         "ins_cuppa": text_card(["EARTH DISCOVERY No. 1:", "CUPPA"]),
         "card": text_card(["DES AND MATE"], bg=(0.1, 0.1, 0.18), ink=(240, 220, 160), size=90)}
LABEL = ImageFont.truetype(FONT, 18)


def frame_at(t):
    shot = next(s for s in SHOTS if s[0] <= t < s[1])
    u = (t - shot[0]) / (shot[1] - shot[0])
    k = shot[2]
    if k in CARDS and k != "write_mate":
        f = CARDS[k].copy()
    elif k == "sky":
        f = bg_view(820, 380, 0.75)
        p = (OW * (1.1 - u * 1.2), 120 + u * 260)
        if u < 0.75:
            cv2.line(f, (int(p[0]), int(p[1])), (int(p[0] + 160), int(p[1] - 40)), (1, 0.95, 0.7, 1), 4)
        else:
            f[..., :3] += 0.25 * (1 - (u - 0.75) / 0.25)          # thump flash
    elif k == "door":
        f = bg_view(300, 520, 1.0)
        des(f, 560, 700, 0.42, t, chest=keyed([(0, 2), (1, -1)], u), head=keyed([(0, -6), (0.5, -10), (1, 2)], u))
    elif k == "torch":
        f = bg_view(700, 300, 1.1)
        tt = t - T["council"]
        des(f, 470, 780, 0.5, t, chest=keyed([(0, 1), (1.6, -2), (3.4, -6), (5, -4), (8, -3)], tt),
            head=keyed([(0, 2), (1.4, 3), (3.4, -2), (3.7, 6), (5.5, 0), (7, 4)], tt),
            torch_up=keyed([(0, 0), (3.2, 2), (3.6, 14), (5, 8), (8, 6)], tt),
            torch_lo=keyed([(0, 0), (3.6, 8), (8, 4)], tt))
        torch_glow(f, 760, 560)
    elif k == "crater":
        f = bg_view(1200, 700, 1.4)
        torch_glow(f, 640, 520, 330)
        mate(f, 640, 760, 0.42, t, rise=min(1.0, u * 2.2))
    elif k == "crouch":
        f = bg_view(700, 400, 1.1)
        des(f, 470, 800, 0.5, t, chest=-10, hips=-4, head=8, torch_up=-6, torch_lo=-10)
        torch_glow(f, 700, 640)
    elif k == "write_mate":
        if u < 0.45:
            f = bg_view(1200, 700, 1.4)
            torch_glow(f, 640, 520, 330)
            mate(f, 640, 760, 0.42, t, lean=-4)
        else:
            f = CARDS["write_mate"].copy()
    elif k == "mate_cu":
        f = bg_view(1200, 650, 1.6)
        torch_glow(f, 640, 460, 330)
        mate(f, 640, 900, 0.6, t, lean=keyed([(0, -3), (0.5, 3), (1, 0)], u))
    elif k in ("two", "two_cuppa"):
        f = bg_view(800, 420, 1.0)
        stand = k == "two_cuppa"
        think = 0.0
        if stand:   # he looks up and away while he thinks, then back to her for the answer
            think = keyed([(T["mate_q"] + TL["L"]["mate_q"], 0), (T["best"] - 0.45, 1), (T["best"] + 0.1, 0)], t)
        des(f, 380, 700, 0.44, t, chest=-2 - 2 * think if stand else -8, head=4 - 11 * think, torch_up=-4,
            torch_lo=-6 + 4 * think)
        mate(f, 860, 690, 0.25, t, lean=-3)
        torch_glow(f, 700, 620, 240)
    elif k == "door_end":
        f = bg_view(300, 520, 1.0)
        x = 900 - 260 * min(1.0, u * 1.6)
        des(f, x, 700, 0.42, t, chest=-1, head=keyed([(0, 0), (0.6, 0), (0.7, -8), (1, -6)], u))
        mate(f, x + 220, 700, 0.22, t)
    f = f[..., :3]
    out = Image.fromarray((np.clip(f, 0, 1) * 255).astype(np.uint8))
    ImageDraw.Draw(out).text((16, OH - 30), f"ANIMATIC – placeholder art   shot: {k}", font=LABEL,
                             fill=(255, 255, 255))
    return out


if __name__ == "__main__":
    import os
    os.makedirs("anim_out", exist_ok=True)
    for i in range(int(END * FPS)):
        frame_at(i / FPS).save(f"anim_out/f_{i:04d}.png")
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-framerate", str(FPS), "-i", "anim_out/f_%04d.png",
                    "-i", "anim_audio.wav", "-c:v", "libx264", "-preset", "veryfast", "-crf", "20",
                    "-pix_fmt", "yuv420p", "-c:a", "aac", "-shortest", "-movflags", "+faststart",
                    "Pilot Short animatic v2.mp4"], check=True)
    print("done")
