"""Assemble everything animated so far for the pilot Short, with one continuous sound mix."""
import os, shutil, subprocess, wave
import numpy as np
import shot_two as T, shot_mate as SMm, insert_name as IN, insert_tom as IN2, shot_open as O
FPS = 24
CUT_OUT, CUT_IN, B_CUT = int(3.25 * FPS), int(4.12 * FPS), int(4.75 * FPS)
n_of = lambda d: len([f for f in os.listdir(d) if f.endswith(".png")])
clips = [("o_sky", 0, n_of("o_sky")), ("o_door", 0, n_of("o_door")), ("s3", 0, n_of("s3")), ("o_reveal", 0, n_of("o_reveal")),
         ("s2A", 0, int(T.DUR["A"] * FPS)), ("sm", 0, CUT_OUT), ("ins", 0, int(IN.DUR * FPS)), ("sm", CUT_IN, SMm.NF),
         ("s2B", 0, B_CUT), ("ins2", 0, int(IN2.DUR * FPS))]
shutil.rmtree("seq", ignore_errors=True); os.makedirs("seq")
n = 0; st = []
for d, f0, f1 in clips:
    st.append(n / FPS)
    for f in range(f0, f1):
        os.link(f"{d}/f_{f:04d}.png", f"seq/f_{n:05d}.png"); n += 1
total = n / FPS
g = {}; exec(open("mix.py").read().split("# ---- voice clips")[0], g)
sr = g["SR"]; V = "/home/claude/voices/"
sky, door, s3, rev, a, m, ins, m2, b, ins2 = st
amb = g["ambience"](total + 0.3); amb[:sr // 2] *= np.linspace(0, 1, sr // 2)
t = np.arange(len(amb)) / sr; ti = sky + O.TI                       # the crickets go quiet after the thump
amb *= np.interp(t, [0, ti, ti + 0.08, ti + 2.6, ti + 5.5, total + 1], [1, 1, 0.12, 0.12, 1, 1]).astype(np.float32)
mix = amb; rng = np.random.default_rng(5)
def put(x, at, gain=1.0):
    s0 = int(at * sr); x = x[:len(mix) - s0]; mix[s0:s0 + len(x)] += x * gain
def stroke(at, ln):
    k = int(ln * sr); put(g["band"](rng.standard_normal(k).astype(np.float32), 1800, 6500) * np.hanning(k) * 0.06, at)
put(g["whoosh"](0.85), ti - 0.85, 1.5); put(g["thump"](), ti, 1.9); put(g["rustle"](0.9), ti + 0.05, 1.3)
put(g["click"](), sky + O.WIN_ON, 0.45); put(g["click"](), sky + O.LAMP_ON, 0.8)
put(g["squeak"](0.8), door + O.OPEN0); put(g["step"](), door + 1.05); put(g["step"](), door + 1.42); put(g["click"](), door + O.TON)
put(g["clip"]("/home/claude/talk/take1.mp3", 0, None), s3 + 0.7)
put(g["rustle"](0.6), rev + 1.3)
put(g["click"](), a + 0.14); put(g["rustle"](0.7), a + 0.05)
put(g["clip"](V + "des_A.mp3", 0.0, 1.62), a + 1.55)
put(g["rustle"](1.0), m + 0.1)
for s0, ln in SMm.STROKES:
    if s0 + ln < CUT_OUT / FPS: stroke(m + s0, ln)
for s0, ln in IN.STROKES: stroke(ins + s0, ln)
put(g["clip"](V + "mate2_A.mp3", 0.0, 1.62), m2 + SMm.A0 - CUT_IN / FPS)
put(g["clip"](V + "des_A.mp3", 3.15, 5.5), b + 1.15)
for s0, ln in T.STROKES:
    if s0 + ln < B_CUT / FPS: stroke(b + s0, ln)
for s0, ln in IN2.STROKES: stroke(ins2 + s0, ln)
mix = np.tanh(mix * 1.6) / 1.05
k = int(0.5 * sr); e = int(total * sr); mix[e - k:e] *= np.linspace(1, 0, k)
with wave.open("all.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
    w.writeframes((np.clip(mix[:e], -1, 1) * 32767).astype(np.int16).tobytes())
OUT = "Pilot Short so far v3.mp4"
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-framerate", str(FPS), "-i", "seq/f_%05d.png", "-i", "all.wav",
                "-vf", f"fade=t=out:st={total - 0.45}:d=0.45", "-c:v", "libx264", "-preset", "veryfast", "-crf", "20",
                "-pix_fmt", "yuv420p", "-c:a", "aac", "-shortest", "-movflags", "+faststart", OUT], check=True)
print("total", round(total, 2), [round(x, 2) for x in st])
