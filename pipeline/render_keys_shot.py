#!/usr/bin/env python3
"""Pose-to-pose shot from full-frame key drawings (character redrawn INTO the scene by Gemini).
Each key pops on with a squash/stretch settle; everything outside the character stays one fixed background.
  python3 pipeline/render_keys_shot.py assets/shots/s3-mate-entrance out/s3-entrance.mp4
shot.json: {"fps":24,"bg":"K1.jpg","anchor":[x,y],"keys":[{"file","at","amp","burst","shake"}],"length":s,"push":[a,b],
            "twitches":[t...],"sfx":[[file,t,vol]],"ambience":file}
"""
import json, math, os, subprocess, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import cv2, numpy as np
from desmate.stage import Burst, shake
from desmate.audio import mix

d, out = sys.argv[1], sys.argv[2]
root = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
c = json.load(open(os.path.join(d, 'shot.json')))
W, H, fps = 1920, 1080, c.get('fps', 24)
def load(f):
    im = cv2.resize(cv2.imread(os.path.join(d, f)), (W, H), interpolation=cv2.INTER_CUBIC)
    return cv2.addWeighted(im, 1.25, cv2.GaussianBlur(im, (0, 0), 2), -0.25, 0)
bg = load(c['bg']).astype(np.float32)
keys = []
for k in c['keys']:
    im = load(k['file']).astype(np.float32)
    df = (np.abs(im - bg).max(2) > 30).astype(np.uint8) * 255
    df = cv2.morphologyEx(df, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    df = cv2.morphologyEx(df, cv2.MORPH_CLOSE, np.ones((41, 41), np.uint8))
    cn, _ = cv2.findContours(df, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    m = np.zeros_like(df); cv2.drawContours(m, [x for x in cn if cv2.contourArea(x) > 1500], -1, 255, -1)
    m = cv2.GaussianBlur(cv2.dilate(m, np.ones((25, 25), np.uint8)), (0, 0), 6).astype(np.float32) / 255
    keys.append((k, im, m[..., None]))
ax, ay = c['anchor']
n = round(c['length'] * fps)
bursts = [(Burst((ax, ay - 20), k['at'], scale=k.get('burst', 1.0), n=55, seed=i + 3)) for i, (k, _, _) in enumerate(keys) if k.get('burst')]
shakes = [(k['at'], 0.45, k['shake']) for k, _, _ in keys if k.get('shake')]
wav = os.path.join(os.path.dirname(out), 'keys_mix.wav')
mix(wav, n / fps, [], [(os.path.join(root, f), t, v) for f, t, v in c.get('sfx', [])],
    os.path.join(root, c['ambience']) if c.get('ambience') else None)
p = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(fps),
                      '-i', '-', '-i', wav, '-c:a', 'aac', '-b:a', '192k', '-shortest', '-c:v', 'libx264', '-preset', 'veryfast',
                      '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out], stdin=subprocess.PIPE)
for f in range(n):
    t = f / fps
    i = max(j for j, (k, _, _) in enumerate(keys) if k['at'] <= t)
    k, im, m = keys[i]
    dt = t - k['at']
    s = 1 + k.get('amp', 0.0) * math.exp(-dt * 11) * math.cos(dt * 34)          # stretch then settle
    for tw in (c.get('twitches', []) if i == 0 else []):                         # something moving under the soil
        if 0 <= t - tw < 0.25:
            s += 0.05 * math.sin((t - tw) / 0.25 * math.pi * 2)
    s += k.get('breathe', 0.0) * math.sin(dt * 2.4)
    jx = k.get('jitter', 0.0) * math.sin(t * 61)                                # straining
    sx = 1 / math.sqrt(s)
    M = np.float32([[sx, 0, ax * (1 - sx) + jx], [0, s, ay * (1 - s)]])
    wi = cv2.warpAffine(im, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
    wm = cv2.warpAffine(m, M, (W, H), flags=cv2.INTER_LINEAR)[..., None]
    img = bg * (1 - wm) + wi * wm
    if False and i > 0:                                                 # one soft frame between poses
        pk, pim, pm = keys[i - 1]
        img = img * 0.55 + (bg * (1 - pm) + pim * pm) * 0.45
    for b in bursts:
        b.apply(img, t, 'back'); b.apply(img, t, 'front')
    u = f / max(1, n - 1); z = c['push'][0] + (c['push'][1] - c['push'][0]) * (u * u * (3 - 2 * u))
    ox = oy = 0.0
    for t0, du, am in shakes:
        a, b_ = shake(t, t0, du, am); ox += a; oy += b_
    cx, cy = c.get('centre', [ax, ay - 150])
    vw, vh = W / z, H / z
    x0 = min(max(cx - vw / 2, 0), W - vw) + ox; y0 = min(max(cy - vh / 2, 0), H - vh) + oy
    fr = cv2.warpAffine(np.clip(img, 0, 255).astype(np.uint8), np.float32([[z, 0, -x0 * z], [0, z, -y0 * z]]), (W, H),
                        flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
    p.stdin.write(fr.tobytes())
p.stdin.close(); p.wait(); print(out)
