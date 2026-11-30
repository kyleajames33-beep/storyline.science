# Audio-driven mouth cues without any external binary (a stand-in for Rhubarb Lip Sync).
# Reads a voice WAV + its text and writes Rhubarb-style cues [{t, v}] (v in A–H, X) that the engine's
# Talker already understands (RHUBARB_* maps in src/scene/rigs.ts).
#   loudness → how open the mouth is (B small, C open, D wide); silence → X; short dips inside a word → A (closed lips)
#   noisy, quiet frames (s, sh, f, t) → B (teeth together); the text, spread across the voiced time, adds
#   round vowels (o → E, u/w → F), f/v → G, l → H and m/b/p → A.
# usage: python3 scripts/audio_cues.py <voice.wav> "<text>" <out.json> [fps=30]
import sys, json, wave
import numpy as np

wav, text, out = sys.argv[1], sys.argv[2], sys.argv[3]
fps = int(sys.argv[4]) if len(sys.argv) > 4 else 30
with wave.open(wav) as w:
    sr, n, ch, sw = w.getframerate(), w.getnframes(), w.getnchannels(), w.getsampwidth()
    raw = np.frombuffer(w.readframes(n), dtype={1: np.int8, 2: np.int16, 4: np.int32}[sw]).astype(np.float32)
x = raw.reshape(-1, ch).mean(axis=1); x /= (np.abs(x).max() + 1e-9)

hop = sr // fps; frames = len(x) // hop
rms = np.array([np.sqrt(np.mean(x[i * hop:(i + 1) * hop] ** 2)) for i in range(frames)])
zcr = np.array([np.mean(np.abs(np.diff(np.sign(x[i * hop:(i + 1) * hop])))) / 2 for i in range(frames)])
rms = np.convolve(rms, [0.25, 0.5, 0.25], mode='same')
peak = np.percentile(rms[rms > 0], 95) if (rms > 0).any() else 1
lvl = rms / (peak + 1e-9)
silent = lvl < 0.08
voiced_idx = np.nonzero(~silent)[0]

# spread the letters of the text across the voiced frames, so each voiced frame gets a "current letter"
letters = [c for c in text.lower() if c.isalpha() or c == ' ']
letter_at = {}
if len(voiced_idx):
    for k, fi in enumerate(voiced_idx):
        letter_at[fi] = letters[min(len(letters) - 1, int(k / len(voiced_idx) * len(letters)))]

codes = []
for i in range(frames):
    if silent[i]:
        # a short gap between two voiced stretches = lips closing mid-phrase; a long one = rest
        prev_v = i > 0 and not silent[i - 1]
        codes.append('A' if prev_v and i + 2 < frames and not silent[i + 2] else 'X')
        continue
    c = letter_at.get(i, 'a')
    if c in 'mbp': v = 'A'
    elif c in 'fv': v = 'G'
    elif c == 'l': v = 'H'
    elif c in 'uw': v = 'F'
    elif c == 'o': v = 'E'
    elif zcr[i] > 0.25 and lvl[i] < 0.5: v = 'B'           # hiss: teeth together
    elif lvl[i] > 0.75: v = 'D'
    elif lvl[i] > 0.4: v = 'C'
    else: v = 'B'
    codes.append(v)

# hold each shape at least 2 frames so the mouth doesn't flicker
for i in range(1, frames - 1):
    if codes[i] != codes[i - 1] and codes[i] != codes[i + 1]: codes[i] = codes[i - 1]
cues = []
for i, v in enumerate(codes):
    if not cues or cues[-1]['v'] != v: cues.append({'t': round(i / fps, 3), 'v': v})
if cues[-1]['v'] != 'X': cues.append({'t': round(frames / fps, 3), 'v': 'X'})
json.dump({'text': text, 'wav': wav, 'duration': round(len(x) / sr, 3), 'cues': cues}, open(out, 'w'), indent=1)
print(out, len(cues), 'cues', f'{len(x) / sr:.2f}s')
