"""Assemble the middle of the pilot Short: two-shot A -> Mate close shot -> two-shot B, with one continuous sound mix."""
import os, shutil, subprocess, wave
import numpy as np
import shot_two as T, shot_mate as SMm
FPS = 24
import insert_name as IN
CUT_OUT, CUT_IN = int(3.25 * FPS), int(4.12 * FPS)          # leave the Mate shot mid-writing, come back as she looks up
clips = [("s2A", 0, int(T.DUR["A"] * FPS)), ("sm", 0, CUT_OUT), ("ins", 0, int(IN.DUR * FPS)), ("sm", CUT_IN, SMm.NF),
         ("s2B", 0, int(T.DUR["B"] * FPS))]
shutil.rmtree("seq", ignore_errors=True); os.makedirs("seq")
n = 0; starts = []
for d, f0, f1 in clips:
    starts.append(n / FPS)
    for f in range(f0, f1):
        os.link(f"{d}/f_{f:04d}.png", f"seq/f_{n:05d}.png"); n += 1
total = n / FPS
g = {}; exec(open("mix.py").read().split("# ---- voice clips")[0], g)
sr = g["SR"]; mix = g["ambience"](total + 0.3); mix[:sr // 2] *= np.linspace(0, 1, sr // 2)
rng = np.random.default_rng(5)
def put(x, at):
    s0 = int(at * sr); mix[s0:s0 + len(x)] += x[:len(mix) - s0]
def stroke(at, ln):
    k = int(ln * sr); put(g["band"](rng.standard_normal(k).astype(np.float32), 1800, 6500) * np.hanning(k) * 0.06, at)
V = "/home/claude/voices/"
a, m, ins, m2, b = starts
put(g["click"](), a + 0.14); put(g["rustle"](0.7), a + 0.05)
put(g["clip"](V + "des_A.mp3", 0.0, 1.62), a + 1.55)
put(g["rustle"](1.0), m + 0.1)
for s0, ln in SMm.STROKES:
    if s0 + ln < CUT_OUT / FPS: stroke(m + s0, ln)
for s0, ln in IN.STROKES: stroke(ins + s0, ln)
put(g["clip"](V + "mate2_A.mp3", 0.0, 1.62), m2 + SMm.A0 - CUT_IN / FPS)
put(g["clip"](V + "des_A.mp3", 3.15, 5.5), b + 1.15)
for s0, ln in T.STROKES: stroke(b + s0, ln)
mix = np.tanh(mix * 1.6) / 1.05
with wave.open("mid.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
    w.writeframes((np.clip(mix[:int(total * sr)], -1, 1) * 32767).astype(np.int16).tobytes())
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-framerate", str(FPS), "-i", "seq/f_%05d.png", "-i", "mid.wav",
                "-c:v", "libx264", "-preset", "veryfast", "-crf", "19", "-pix_fmt", "yuv420p", "-c:a", "aac",
                "-shortest", "-movflags", "+faststart", "Pilot Short middle section v2.mp4"], check=True)
print("total", round(total, 2))
