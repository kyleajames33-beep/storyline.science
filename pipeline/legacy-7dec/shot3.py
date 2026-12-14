"""Shot 3 of the pilot Short, animated for real: Des + torch, council line.
Master rig + JOB 42 face variants (blink, lip sync), real B1 background, lighting, camera.
Usage: python3 shot3.py still <t> [...]   |   python3 shot3.py render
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
A0 = 0.7                       # audio starts this long after the shot starts
DUR = 9.3
AUDIO = "/home/claude/talk/take1.mp3"
rig = MasterRig("des_torch_faces.json")
DW, DH = rig.size
BG = premul(np.array(Image.open("B1-yard-wide.png").convert("RGBA")))
SD = 0.33                      # Des scale in background pixels
DES_XF = affine(np.eye(2) * SD, (430 - 410 * SD, 905 - 1490 * SD))
LAMP = np.array([395.0, 432.0])

# ------------------------------------------------------------------ lip sync
SR = 16000
_x = np.frombuffer(subprocess.run(["ffmpeg", "-loglevel", "error", "-i", AUDIO, "-f", "f32le", "-ac", "1",
                                   "-ar", str(SR), "-"], capture_output=True, check=True).stdout, np.float32)
_h = SR // 100
_env = np.sqrt((_x[:len(_x) // _h * _h].reshape(-1, _h) ** 2).mean(1))
_env = np.convolve(_env, np.ones(3) / 3, "same")
ENV = _env / np.percentile(_env, 97)


def env_at(ta):
    i = int(ta * 100)
    return float(ENV[i]) if 0 <= i < len(ENV) else 0.0


# phrase windows in audio seconds (read off the waveform) and the mouth shapes each contains
PHRASES = [(0.15, 0.95, "OAEO"), (1.40, 2.00, "EAEOE"), (2.15, 2.65, "MOEM"), (3.25, 3.85, "EEOO"),
           (4.30, 5.00, "EOOME"), (5.05, 5.80, "EAOEO"), (6.00, 6.42, "EEA"), (6.42, 6.80, "MEEAE"),
           (6.82, 7.55, "EOEMEE")]
NF = int(DUR * FPS)
MOUTH = [None] * NF
for a, b, shapes in PHRASES:
    frames = [f for f in range(NF) if a <= f / FPS - A0 < b and env_at(f / FPS - A0) > 0.10]
    for k, f in enumerate(frames):
        MOUTH[f] = shapes[min(len(shapes) - 1, k * len(shapes) // len(frames))]
    # closed lips inside a phrase read as M
    for f in range(NF):
        if a <= f / FPS - A0 < b and MOUTH[f] is None and frames and frames[0] < f < frames[-1]:
            MOUTH[f] = "M"
MOUTH = MOUTH[1:] + [None]          # lead the sound by one frame
for f in range(1, NF - 1):          # no single-frame flickers
    if MOUTH[f] != MOUTH[f - 1] and MOUTH[f] != MOUTH[f + 1] and MOUTH[f - 1] == MOUTH[f + 1]:
        MOUTH[f] = MOUTH[f - 1]

# ------------------------------------------------------------------ acting (shot seconds)
CHEST = [(0, 0), (0.9, 0), (1.2, -1.5), (1.7, -0.5), (2.2, -1), (2.9, -5), (3.6, -5.5), (4.0, -7.5),
         (4.22, -1), (4.5, -2), (5.3, -2), (6.0, -3.5), (7.0, -3), (7.8, -2), (8.6, -1.5), (9.3, -1)]
HEAD = [(0, 1), (0.9, 1), (1.15, -5), (1.5, 1.5), (2.2, 1), (2.9, 4.5), (3.6, 5), (4.0, 2), (4.22, 9),
        (4.4, 7), (5.0, 9.5), (5.6, 4), (6.0, 1), (6.3, 3), (6.9, 2), (7.3, 4.5), (7.9, 1), (8.2, -2.5),
        (8.5, 0.5), (9.3, 0)]
T_UP = [(0, 0), (2.2, 0), (2.9, 6), (3.7, 7), (4.0, 4), (4.25, 15), (4.45, 12), (5.4, 12), (6.2, 5),
        (7.2, 3), (8.3, 0), (9.3, 0)]
T_LO = [(0, 0), (2.2, 0), (3.0, 4), (4.0, 2), (4.3, 11), (4.55, 8), (5.4, 8), (6.3, 2), (9.3, 0)]
EYES = [(0, "half"), (0.75, None), (3.0, "half"), (3.9, None), (4.05, "wide"), (5.35, None)]
BLINKS = [0.62, 3.78, 5.3, 8.55]


def step(keys, t):
    v = keys[0][1]
    for t0, val in keys:
        if t >= t0:
            v = val
    return v


def lag(keys, t, d):
    return keyed(keys, max(0.0, t - d))


def pose(t):
    f = min(NF - 1, int(t * FPS))
    br = math.sin(t * 2 * math.pi / 3.1)
    talk = sum(env_at(t - A0 - d) for d in (0.0, 0.03, 0.06)) / 3
    chest = keyed(CHEST, t) + 0.5 * br
    sweep = 2.5 * math.sin(t * 1.9) * (1 if t < 2.4 else 0.35)
    rig.pose(breath=br, hips=-0.35 * chest, chest=chest,
             head=keyed(HEAD, t) - 1.6 * min(1.2, talk) - 0.4 * br,
             torch_up=0.5 * keyed(T_UP, t) + 0.3 * sweep, torch_lo=keyed(T_LO, t) + 0.55 * keyed(T_UP, t) + sweep,
             hang_up=-0.9 * (lag(CHEST, t, 0.14) - lag(CHEST, t, 0.34)) * 1.6 + 0.6 * br,
             hang_lo=-1.6 * (lag(CHEST, t, 0.22) - lag(CHEST, t, 0.46)) * 1.6 - 0.02 * lag(T_UP, t, 0.2) * 10)
    eye = step(EYES, t)
    for b in BLINKS:
        if b <= t < b + 0.125:
            eye = "blink"
        elif b - 0.042 <= t < b or b + 0.125 <= t < b + 0.167:
            eye = "half"
    for n, p in rig.faces.items():
        p.visible = n in (eye, MOUTH[f])


# ------------------------------------------------------------------ camera, light, comp
def cam(t):
    u = t / DUR
    e = u * u * (3 - 2 * u)
    s = 1.28 + 0.10 * e
    c = np.array([570.0 + 26 * e, 652.0 - 10 * e])
    return affine(np.eye(2) * s, (OW / 2 - c[0] * s, OH / 2 - c[1] * s))


YY, XX = np.mgrid[0:OH, 0:OW].astype(np.float32)


def blob(cx, cy, rx, ry, ang=0.0):
    c, s = math.cos(ang), math.sin(ang)
    dx, dy = XX - cx, YY - cy
    u, v = dx * c + dy * s, -dx * s + dy * c
    return np.exp(-((u / rx) ** 2 + (v / ry) ** 2))


def frame(t):
    pose(t)
    C = cam(t)
    s = C[0, 0]
    out = cv2.warpAffine(BG, C[:2], (OW, OH), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
    out = np.clip(out, 0, 1)
    V = C @ DES_XF
    # torch geometry (follows the forearm bone)
    Mb = V @ rig.sk.bones["torch_lo"].M
    lens = (Mb @ np.array([938.0, 768.0, 1.0]))[:2]
    grip = (Mb @ np.array([770.0, 742.0, 1.0]))[:2]
    d = (lens - grip) / np.linalg.norm(lens - grip)
    ang = math.atan2(d[1], d[0])
    # pool of torchlight on the veggie patch / ground
    flick = 1 + 0.03 * math.sin(t * 31) + 0.02 * math.sin(t * 17.3)
    pool_c = lens + d * 300 * s + np.array([0, 22 * s])
    pool = blob(pool_c[0], pool_c[1], 190 * s, 70 * s, ang * 0.5)[..., None] * flick
    out[..., :3] = out[..., :3] * (1 + 1.5 * pool) + pool * np.array([0.10, 0.08, 0.03], np.float32)
    # Des's shadow, thrown right by the porch lamp
    foot = (V @ np.array([400.0, 1490.0, 1.0]))[:2]
    sh = blob(foot[0] + 60 * s, foot[1] + 2 * s, 135 * s, 15 * s, -0.03)[..., None]
    out[..., :3] *= 1 - 0.55 * sh
    # character layer, graded for night with a warm rim from the lamp
    ch = rig.draw(V, (OW, OH), np.zeros((OH, OW, 4), np.float32))
    a = ch[..., 3:4]
    rgb = ch[..., :3] * np.array([0.80, 0.76, 0.90], np.float32)
    al = a[..., 0]
    sh_r = np.zeros_like(al)
    k = max(3, int(5 * s))
    sh_r[:, k:] = al[:, :-k]
    rim = cv2.GaussianBlur(np.clip(al - sh_r, 0, 1), (0, 0), 1.6)[..., None] * a
    rgb = rgb + rim * np.array([0.60, 0.36, 0.12], np.float32)
    lamp_s = (C @ np.array([LAMP[0], LAMP[1], 1.0]))[:2]
    warm = blob(lamp_s[0], lamp_s[1] + 120 * s, 330 * s, 330 * s)[..., None]
    rgb = rgb + ch[..., :3] * warm * np.array([0.22, 0.13, 0.03], np.float32)
    out = np.concatenate([rgb, a], -1) + out * (1 - a)
    # torch beam in the air + lens glow
    rx, ry = XX - lens[0], YY - lens[1]
    along = rx * d[0] + ry * d[1]
    across = np.abs(-rx * d[1] + ry * d[0])
    cone = (along > 0) * np.clip(1 - across / (10 * s + along * 0.24), 0, 1) ** 1.8 * np.exp(-np.clip(along, 0, None) / (420 * s))
    glow = blob(lens[0], lens[1], 20 * s, 20 * s) * 1.1 + blob(lens[0], lens[1], 60 * s, 60 * s) * 0.25
    light = ((cone * 0.34 + glow) * flick)[..., None] * np.array([1.0, 0.9, 0.62], np.float32)
    out[..., :3] = out[..., :3] + light * (1 - 0.45 * np.clip(out[..., :3], 0, 1))
    # moths round the porch lamp
    for i, (r, w, ph) in enumerate([(26, 5.1, 0.0), (38, 3.7, 2.1), (18, 6.3, 4.0)]):
        mx = lamp_s[0] + r * s * math.sin(t * w + ph) + 6 * s * math.sin(t * 13 + i)
        my = lamp_s[1] + 18 * s + r * 0.55 * s * math.sin(t * w * 1.31 + ph * 1.7)
        out[..., :3] += blob(mx, my, 2.2 * s, 2.2 * s)[..., None] * np.array([1.0, 0.92, 0.7], np.float32) * 0.8
    lampf = 1 + 0.025 * math.sin(t * 23.0) * math.sin(t * 3.1)
    out[..., :3] *= 1 + (lampf - 1) * blob(lamp_s[0], lamp_s[1] + 60 * s, 300 * s, 260 * s)[..., None]
    vig = 1 - 0.30 * (((XX - OW / 2) / (OW / 2)) ** 2 + ((YY - OH / 2) / (OH / 2)) ** 2)
    out[..., :3] *= np.clip(vig, 0.5, 1)[..., None]
    return Image.fromarray((np.clip(out[..., :3], 0, 1) * 255 + 0.5).astype(np.uint8))


def audio():
    src = open("mix.py").read().split("# ---- voice clips")[0]
    g = {}
    exec(src, g)
    sr = g["SR"]
    mix = g["ambience"](DUR + 0.2)
    mix[:sr // 2] *= np.linspace(0, 1, sr // 2)
    v = g["clip"](AUDIO, 0, None)
    s0 = int(A0 * sr)
    mix[s0:s0 + len(v)] += v[:len(mix) - s0]
    mix = np.tanh(mix * 1.6) / 1.05
    with wave.open("shot3.wav", "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
        w.writeframes((np.clip(mix[:int(DUR * sr)], -1, 1) * 32767).astype(np.int16).tobytes())


if __name__ == "__main__":
    if sys.argv[1] == "still":
        for a in sys.argv[2:]:
            frame(float(a)).save(f"s3_{a}.png")
        print("mouths:", "".join(m or "_" for m in MOUTH))
    else:
        import os
        os.makedirs("s3", exist_ok=True)
        for f in range(NF):
            frame(f / FPS).save(f"s3/f_{f:04d}.png")
        audio()
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-framerate", str(FPS), "-i", "s3/f_%04d.png", "-i",
                        "shot3.wav", "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-pix_fmt", "yuv420p",
                        "-c:a", "aac", "-shortest", "-movflags", "+faststart", "Shot 3 animated test v2.mp4"], check=True)
        print("done")
