"""Conversation mix v2: clean Mate lines, softer edits, night ambience, Foley, natural turn-taking gaps.
Writes anim_audio.wav + timeline.json (audio + shot times) for animatic.py."""
import json, subprocess, wave
import numpy as np
SR = 44100; V = "/home/claude/voices/"; rng = np.random.default_rng(4)

def load(path, ss=None, to=None):
    cmd = ["ffmpeg", "-loglevel", "error"] + (["-ss", str(ss)] if ss is not None else []) + (["-to", str(to)] if to is not None else []) + ["-i", path, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"]
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.float32).copy()

def clip(path, a, b, gain_rms=0.085):
    x = load(path, a, b)
    act = x[np.abs(x) > 0.02]
    x *= gain_rms / (np.sqrt(np.mean(act ** 2)) + 1e-9)
    fi, fo = int(0.012 * SR), int(0.09 * SR)
    x[:fi] *= np.linspace(0, 1, fi); x[-fo:] *= np.linspace(1, 0, fo)
    return x

def band(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    X[(f < lo) | (f > hi)] = 0
    return np.fft.irfft(X, len(x)).astype(np.float32)

def env(n, a=0.01, d=0.2):
    t = np.arange(n) / SR
    return np.minimum(t / a, 1) * np.exp(-np.maximum(t - a, 0) / d)

def scratch(dur=1.4, strokes=6):
    x = np.zeros(int(dur * SR), np.float32)
    for i in range(strokes):
        n = int(rng.uniform(0.09, 0.16) * SR); s = int((i + rng.uniform(0, .3)) * dur / strokes * SR)
        seg = band(rng.standard_normal(n).astype(np.float32), 1800, 6500) * np.hanning(n)
        x[s:s + n] += seg[:len(x) - s] * 0.05
    return x

def thump():
    n = int(0.7 * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * (70 - 30 * t) * t) * np.exp(-t / 0.18) * 0.5 + band(rng.standard_normal(n).astype(np.float32), 60, 500) * np.exp(-t / 0.08) * 0.25).astype(np.float32)

def whoosh(dur=2.2):
    n = int(dur * SR); t = np.arange(n) / SR
    return band(rng.standard_normal(n).astype(np.float32), 500, 5000) * (t / dur) ** 3 * 0.12

def squeak(dur=0.55):
    n = int(dur * SR); t = np.arange(n) / SR
    f = 950 + 500 * np.sin(np.pi * t / dur) + 25 * np.sin(2 * np.pi * 18 * t)
    ph = 2 * np.pi * np.cumsum(f) / SR
    return ((np.sin(ph) + 0.4 * np.sin(2 * ph) + 0.2 * np.sin(3 * ph)) * np.hanning(n) * 0.045).astype(np.float32)

def click():
    n = int(0.03 * SR)
    return band(rng.standard_normal(n).astype(np.float32), 1200, 5000) * env(n, 0.001, 0.006) * 0.25

def step():
    n = int(0.14 * SR)
    return band(rng.standard_normal(n).astype(np.float32), 150, 1800) * env(n, 0.01, 0.04) * 0.10

def rustle(dur=1.0):
    n = int(dur * SR)
    m = np.abs(np.sin(np.linspace(0, 5 * np.pi, n))) ** 2
    return band(rng.standard_normal(n).astype(np.float32), 900, 7000) * m * 0.035

def ambience(dur):
    n = int(dur * SR); t = np.arange(n) / SR; x = np.zeros(n, np.float32)
    for f0, per, ph, g in [(4300, 1.05, 0.0, 0.010), (4750, 1.37, 0.4, 0.007), (3900, 0.83, 0.2, 0.005)]:
        tt = (t + ph) % per
        chirp = ((tt < 0.22) * (np.sin(2 * np.pi * 27 * tt) > 0.2)).astype(np.float32)
        x += np.sin(2 * np.pi * f0 * t).astype(np.float32) * chirp * g * (0.7 + 0.3 * np.sin(2 * np.pi * t / 7.3 + ph))
    wind = band(rng.standard_normal(n).astype(np.float32), 40, 350)
    x += wind * 0.02 * (0.6 + 0.4 * np.sin(2 * np.pi * t / 9.0)).astype(np.float32)
    return x

# ---- voice clips (Des: earlier take; Mate: clean re-record)
C = {"council": clip(V + "des_council.mp3", 0, None), "right": clip(V + "des_A.mp3", 0.0, 1.62),
     "rough": clip(V + "des_A.mp3", 3.15, 5.5), "cuppa": clip(V + "des_A.mp3", 6.15, 6.92),
     "best": clip(V + "des_A.mp3", 7.95, 9.5), "hello": clip(V + "des_A.mp3", 10.55, 12.8),
     "mate_ty": clip(V + "mate2_A.mp3", 0.0, 1.62), "mate_q": clip(V + "mate2_A.mp3", 2.72, 3.97)}
L = {k: len(v) / SR for k, v in C.items()}

# ---- timeline: conversational turn gaps (quick reply ~0.4 s; a real thinking beat only once)
T = {}; shots = []; fx = []
T["council"] = 6.5
shots += [(0, 3, "sky"), (3, 6, "door")]; fx += [(0.3, "whoosh"), (2.45, "thump"), (3.3, "squeak"), (4.0, "step"), (4.5, "step")]
t = T["council"] + L["council"] + 0.5; shots.append((6, t, "torch"))
c0 = t; shots.append((c0, c0 + 3.0, "crater")); fx += [(c0 + 0.5, "rustle")]
t = c0 + 3.0; T["right"] = t + 0.8; fx += [(t + 0.35, "click")]
e = T["right"] + L["right"] + 0.3; shots.append((t, e, "crouch"))
w0 = e; fx += [(w0 + 1.3, "scratch")]; shots.append((w0, w0 + 3.6, "write_mate"))
t = w0 + 3.6; T["mate_ty"] = t + 0.35; e = T["mate_ty"] + L["mate_ty"] + 0.25; shots.append((t, e, "mate_cu"))
t = e; T["rough"] = t + 0.3; e = T["rough"] + L["rough"] + 0.35; shots.append((t, e, "two"))
fx += [(e + 0.25, "scratch")]; shots.append((e, e + 2.1, "ins_tomato"))
t = e + 2.1; fx += [(t + 0.3, "click")]; T["cuppa"] = t + 0.8
T["mate_q"] = T["cuppa"] + L["cuppa"] - 0.05
T["best"] = T["mate_q"] + L["mate_q"] + 1.05          # he actually thinks about it
e = T["best"] + L["best"] + 0.5; shots.append((t, e, "two_cuppa"))
fx += [(e + 0.25, "scratch")]; shots.append((e, e + 2.2, "ins_cuppa"))
t = e + 2.2; fx += [(t + 0.3, "step"), (t + 0.8, "step"), (t + 1.3, "step"), (t + 1.9, "squeak")]
T["hello"] = t + 2.3; e = T["hello"] + L["hello"] + 0.5; shots.append((t, e, "door_end"))
shots.append((e, e + 1.4, "card")); END = e + 1.4

mix = ambience(END + 0.5)
fade = int(1.0 * SR); mix[:fade] *= np.linspace(0, 1, fade)
FX = {"whoosh": whoosh, "thump": thump, "squeak": squeak, "step": step, "click": click, "rustle": rustle, "scratch": scratch}
def put(x, at):
    s = int(at * SR); mix[s:s + len(x)] += x[:len(mix) - s]
for at, name in fx: put(FX[name](), at)
for k, at in T.items(): put(C[k], at)
mix = np.tanh(mix * 1.6) / 1.05
with wave.open("anim_audio.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(mix[:int(END * SR)], -1, 1) * 32767).astype(np.int16).tobytes())
json.dump({"T": T, "L": L, "shots": shots, "END": END}, open("timeline.json", "w"), indent=1)
print("END", round(END, 2)); print({k: (round(v, 2), round(L[k], 2)) for k, v in T.items()})
