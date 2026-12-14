"""Pilot Short, Mate close shot: dazed in the crater, writes her name, "Mate. ... Thank you."
Usage: python3 shot_mate.py still <t> [...]  |  python3 shot_mate.py render
"""
import math
import subprocess
import sys
import wave

import cv2
import numpy as np
from PIL import Image

from masterrig import MasterRig, keyed
from rig2d import affine, premul

OW, OH, FPS = 1280, 720, 24
DUR = 8.6
A0 = 4.75                                  # voice starts (shot seconds)
VOICE = ("/home/claude/voices/mate2_A.mp3", 0.0, 1.62)
rig = MasterRig("mate/mate_crater.json")
MW, MH = rig.size
BG = premul(np.array(Image.open("B3-veggie-patch.png").convert("RGBA")))
SM = 0.44
BASE = np.array([705.0, 742.0])            # where her seat (master 560,1250) sits in the background
XF = np.array([[SM, 0, BASE[0] - 560 * SM], [0, SM, BASE[1] - 1250 * SM], [0, 0, 1]])   # as drawn: she looks up-left at Des

# ------------------------------------------------------------------ leaf sway (smooth warp of the head layer)
HEAD = next(p for p in rig.parts if p.name == "head")
HEAD0 = HEAD.img.copy()
_yy, _xx = np.mgrid[0:MH, 0:MW].astype(np.float32)
_cx, _cy = 500.0, 440.0
_dx, _dy = _xx - _cx, _yy - _cy
_r = np.hypot(_dx, _dy)
_w = np.clip((_r - 135) / 210, 0, 1)
_w = _w * _w * (3 - 2 * _w)
_phi = np.arctan2(_dy, _dx)


def sway(t, extra):
    th = np.radians(1.5 * np.sin(t * 2.3 + 2 * _phi) + 0.8 * np.sin(t * 3.7 + _phi + 1.0) + extra) * _w
    c, s = np.cos(th), np.sin(th)
    HEAD.img = cv2.remap(HEAD0, _cx + _dx * c - _dy * s, _cy + _dx * s + _dy * c, cv2.INTER_LINEAR,
                         borderMode=cv2.BORDER_CONSTANT, borderValue=(0, 0, 0, 0))


# ------------------------------------------------------------------ lip sync
SR = 16000
_x = np.frombuffer(subprocess.run(["ffmpeg", "-loglevel", "error", "-ss", str(VOICE[1]), "-to", str(VOICE[2]), "-i",
                                   VOICE[0], "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"],
                                  capture_output=True, check=True).stdout, np.float32)
_h = SR // 100
_env = np.sqrt((_x[:len(_x) // _h * _h].reshape(-1, _h) ** 2).mean(1))
ENV = np.convolve(_env, np.ones(3) / 3, "same") / np.percentile(_env, 97)


def env_at(ta):
    i = int(ta * 100)
    return float(ENV[i]) if 0 <= i < len(ENV) else 0.0


PHRASES = [(0.0, 0.56, "MAAEE"), (0.86, 1.46, "EAAEOO")]     # "Mate."  "Thank you."
NF = int(DUR * FPS)
MOUTH = [None] * NF
for a, b, shapes in PHRASES:
    fr = [f for f in range(NF) if a <= f / FPS - A0 < b and env_at(f / FPS - A0) > 0.08]
    for k, f in enumerate(fr):
        MOUTH[f] = shapes[min(len(shapes) - 1, k * len(shapes) // len(fr))]
MOUTH = MOUTH[1:] + [None]

# ------------------------------------------------------------------ acting
# master is unmirrored: +head = tilt toward the notebook side
HEADK = [(0, -5), (0.5, 4), (1.0, -3), (1.5, 1), (1.9, 0), (2.25, 13), (4.0, 12), (4.3, 14), (4.55, -5), (4.75, -2),
         (5.2, -4), (5.6, -1), (6.0, -3.5), (6.5, -1), (7.3, -2.5), (8.6, -2)]
CHEST = [(0, 3), (0.6, -2), (1.2, 1.5), (1.8, 0), (2.3, 3), (4.1, 3.5), (4.55, -2), (5.0, -1), (6.2, -2), (8.6, -1)]
HIPS = [(0, 1.5), (0.7, -1), (1.4, 0.5), (2.3, 1), (4.5, -0.5), (8.6, 0)]
STROKES = [(2.55, 0.30), (2.95, 0.22), (3.25, 0.30), (3.65, 0.20), (3.9, 0.16)]      # pencil strokes (start, length)
BLINKS = [0.35, 0.72, 1.75, 4.42, 7.25]
WIDE = (4.5, 5.25)
SMILE = (6.25, 8.6)


def write_amt(t):
    return keyed([(0, 0), (2.2, 0), (2.5, 1), (4.05, 1), (4.35, 0), (8.6, 0)], t)


def pose(t):
    f = min(NF - 1, int(t * FPS))
    br = math.sin(t * 2 * math.pi / 2.6)
    w = write_amt(t)
    scrib = 0.0
    for s0, ln in STROKES:
        if s0 <= t < s0 + ln:
            scrib = math.sin(math.pi * (t - s0) / ln) * (1 if int(s0 * 10) % 2 else -1)
    talk = env_at(t - A0)
    head = keyed(HEADK, t) - 2.0 * min(1.2, talk) + 0.6 * br
    rig.pose(breath=br, hips=keyed(HIPS, t), chest=keyed(CHEST, t) + 0.6 * br, head=head,
             arm_lo=-5.5 * w + 3.2 * scrib * w + 0.5 * br)
    sway(t, -1.6 * (head - (keyed(HEADK, max(0, t - 0.16)) - 2.0 * min(1.2, env_at(t - 0.16 - A0)))))
    eye = "wide" if WIDE[0] <= t < WIDE[1] else None
    for b in BLINKS:
        if b <= t < b + 0.125:
            eye = "blink"
    mouth = MOUTH[f]
    if mouth is None and SMILE[0] <= t < SMILE[1]:
        mouth = "smile"
    for n, p in rig.faces.items():
        p.visible = n in (eye, mouth)


# ------------------------------------------------------------------ camera + light
def cam(t):
    e = keyed([(0, 0), (1.8, 0.15), (4.3, 0.35), (4.9, 1.0), (8.6, 1.12)], t)
    s = 1.02 + 0.40 * e
    c = np.array([700.0 - 14 * e, 512.0 - 118 * e])
    return affine(np.eye(2) * s, (OW / 2 - c[0] * s, OH / 2 - c[1] * s))


YY, XX = np.mgrid[0:OH, 0:OW].astype(np.float32)


def blob(cx, cy, rx, ry):
    return np.exp(-(((XX - cx) / rx) ** 2 + ((YY - cy) / ry) ** 2))


def frame(t):
    pose(t)
    C = cam(t)
    s = C[0, 0]
    out = np.clip(cv2.warpAffine(BG, C[:2], (OW, OH), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE), 0, 1)
    flick = 1 + 0.03 * math.sin(t * 29) + 0.02 * math.sin(t * 17.3)
    drift = np.array([14 * math.sin(t * 0.9), 5 * math.sin(t * 1.3)])           # the torch hand isn't perfectly still
    seat = (C @ np.array([BASE[0], BASE[1], 1.0]))[:2]
    pc = seat + (np.array([-10.0, -70.0]) + drift) * s
    pool = blob(pc[0], pc[1], 330 * s, 190 * s)[..., None] * flick
    out[..., :3] = out[..., :3] * (0.74 + 0.62 * pool) + pool * np.array([0.07, 0.05, 0.015], np.float32)
    # contact shadow, thrown right (the torch is on the left)
    sh = blob(seat[0] + 40 * s, seat[1] + 26 * s, 150 * s, 24 * s)[..., None]
    out[..., :3] *= 1 - 0.5 * sh
    V = C @ XF
    ch = rig.draw(V, (OW, OH), np.zeros((OH, OW, 4), np.float32))
    a = ch[..., 3:4]
    lit = blob(pc[0] - 40 * s, pc[1] - 230 * s, 460 * s, 620 * s)[..., None] * flick
    rgb = ch[..., :3] * (np.array([0.70, 0.68, 0.84], np.float32) + lit * np.array([0.42, 0.34, 0.14], np.float32))
    al = a[..., 0]
    k = max(3, int(4 * s))
    shl = np.zeros_like(al)
    shl[:, :-k] = al[:, k:]
    rim = cv2.GaussianBlur(np.clip(al - shl, 0, 1), (0, 0), 1.4)[..., None] * a       # warm rim on her left edge
    rgb = rgb + rim * np.array([0.55, 0.42, 0.18], np.float32) * flick
    shr = np.zeros_like(al)
    shr[:, k:] = al[:, :-k]
    cool = cv2.GaussianBlur(np.clip(al - shr, 0, 1), (0, 0), 1.4)[..., None] * a      # cool moon rim on the right
    rgb = rgb + cool * np.array([0.10, 0.16, 0.34], np.float32)
    out = np.concatenate([rgb, a], -1) + out * (1 - a)
    # a little dust drifting in the beam
    for i in range(14):
        px = (0.13 * i + 0.021 * t * (1 + i % 3)) % 1.0
        py = (0.37 * i * 1.7 + 0.5 + 0.05 * math.sin(t * 0.7 + i)) % 1.0
        x, y = pc[0] + (px - 0.5) * 760 * s, pc[1] - 60 * s + (py - 0.5) * 360 * s
        out[..., :3] += blob(x, y, 1.6 * s, 1.6 * s)[..., None] * np.array([1.0, 0.9, 0.65], np.float32) * 0.35 * lit
    vig = 1 - 0.34 * (((XX - OW / 2) / (OW / 2)) ** 2 + ((YY - OH / 2) / (OH / 2)) ** 2)
    out[..., :3] *= np.clip(vig, 0.5, 1)[..., None]
    return Image.fromarray((np.clip(out[..., :3], 0, 1) * 255 + 0.5).astype(np.uint8))


def audio():
    g = {}
    exec(open("mix.py").read().split("# ---- voice clips")[0], g)
    sr = g["SR"]
    mix = g["ambience"](DUR + 0.2)
    mix[:sr // 2] *= np.linspace(0, 1, sr // 2)
    rng = np.random.default_rng(2)

    def put(x, at):
        s0 = int(at * sr)
        mix[s0:s0 + len(x)] += x[:len(mix) - s0]
    put(g["rustle"](1.2), 0.1)
    for s0, ln in STROKES:                      # one pencil scratch per stroke, in sync
        n = int(ln * sr)
        put(g["band"](rng.standard_normal(n).astype(np.float32), 1800, 6500) * np.hanning(n) * 0.06, s0)
    put(g["clip"](VOICE[0], VOICE[1], VOICE[2]), A0)
    mix = np.tanh(mix * 1.6) / 1.05
    with wave.open("shot_mate.wav", "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
        w.writeframes((np.clip(mix[:int(DUR * sr)], -1, 1) * 32767).astype(np.int16).tobytes())


if __name__ == "__main__":
    if sys.argv[1] == "still":
        for a in sys.argv[2:]:
            frame(float(a)).save(f"sm_{a}.png")
        print("".join(m or "_" for m in MOUTH))
    else:
        import os
        os.makedirs("sm", exist_ok=True)
        for f in range(NF):
            frame(f / FPS).save(f"sm/f_{f:04d}.png")
        audio()
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-framerate", str(FPS), "-i", "sm/f_%04d.png", "-i",
                        "shot_mate.wav", "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-pix_fmt", "yuv420p",
                        "-c:a", "aac", "-shortest", "-movflags", "+faststart", "Mate animated test.mp4"], check=True)
        print("done")
