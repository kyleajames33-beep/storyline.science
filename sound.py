"""Procedural soundtrack for the Fleming Heist Short: sneaky pizzicato score + SFX, synced to frame numbers (30 fps)."""
import numpy as np
from scipy.signal import butter, sosfilt
from scipy.io import wavfile

SR = 44100
DUR = 1230 / 30
N = int(SR * DUR)
L = np.zeros(N)
R = np.zeros(N)
rng = np.random.default_rng(7)


def fr(f):
    return f / 30.0


def bp(x, lo, hi, order=2):
    return sosfilt(butter(order, [lo, hi], btype='band', fs=SR, output='sos'), x)


def lp(x, hi, order=2):
    return sosfilt(butter(order, hi, btype='low', fs=SR, output='sos'), x)


def hp(x, lo, order=2):
    return sosfilt(butter(order, lo, btype='high', fs=SR, output='sos'), x)


def add(t, sig, gain=1.0, pan=0.0):
    i = int(t * SR)
    if i >= N:
        return
    sig = sig[: N - i]
    gl = gain * np.sqrt((1 - pan) / 2)
    gr = gain * np.sqrt((1 + pan) / 2)
    L[i : i + len(sig)] += sig * gl
    R[i : i + len(sig)] += sig * gr


def tt(d):
    return np.arange(int(d * SR)) / SR


def note(n):  # midi -> Hz
    return 440 * 2 ** ((n - 69) / 12)


def pluck(freq, d=0.35, bright=1.0):
    """Karplus-Strong pizzicato pluck."""
    n = int(d * SR)
    p = max(2, int(SR / freq))
    buf = rng.uniform(-1, 1, p) * bright
    out = np.zeros(n)
    for i in range(n):
        out[i] = buf[i % p]
        buf[i % p] = 0.5 * (buf[i % p] + buf[(i + 1) % p]) * 0.996
    env = np.exp(-tt(d) * 6)
    return out * env


def bell(freq, d=1.6):
    t = tt(d)
    s = np.sin(2 * np.pi * freq * t) + 0.5 * np.sin(2 * np.pi * freq * 2.76 * t) + 0.25 * np.sin(2 * np.pi * freq * 5.4 * t)
    return s * np.exp(-t * 3.5) * 0.4


def noise(d):
    return rng.uniform(-1, 1, int(d * SR))


def saw(freq_arr):
    ph = np.cumsum(freq_arr) / SR
    return 2 * (ph % 1) - 1


# ---------------- ambience ----------------
# rain: muffled through the hook, clear in the wide shot, low under everything else
rain = hp(lp(noise(DUR), 5000), 400) * 0.5
drops = np.zeros(N)
for _ in range(900):
    i = rng.integers(0, N - 2000)
    drops[i : i + 600] += bp(noise(600 / SR), 2500, 6000) * np.exp(-np.arange(600) / 90) * rng.uniform(0.2, 0.7)
rain = rain + drops
tline = np.arange(N) / SR
rain_env = np.interp(tline, [0, 4, 4.3, 9, 10, 31, 41], [0.08, 0.08, 0.28, 0.26, 0.1, 0.1, 0.06])
L += rain * rain_env
R += np.roll(rain, 1234) * rain_env

# hook drone (0-4 s)
t = tt(4.2)
drone = (np.sin(2 * np.pi * note(38) * t) + 0.5 * np.sin(2 * np.pi * note(45) * t * 1.002)) * np.minimum(t / 1.0, 1) * np.minimum((4.2 - t) / 0.5, 1)
add(0, lp(drone, 600) * 0.14)

# ---------------- score: sneaky pizzicato, 4.0 s -> 31.0 s ----------------
BPM = 116
E8 = 60 / BPM / 2  # eighth note
# two-bar loop of eighths (None = rest). D minor creep.
bass = [38, None, 41, None, 45, None, 44, None, 45, None, None, 48, 47, 46, 45, None]
stab = [None, None, [62, 65, 69], None, None, None, [62, 65, 69], None] * 2
start, end = fr(120), fr(930)
k = 0
tcur = start
while tcur < end - 0.05:
    # duck the band while Pip strains (27.7 – 28.6 s)
    duck = 0.35 if fr(828) < tcur < fr(858) else 1.0
    b = bass[k % 16]
    if b is not None:
        add(tcur, pluck(note(b), 0.5), 0.55 * duck, -0.2)
    s = stab[k % 16]
    if s is not None:
        for n_ in s:
            add(tcur, pluck(note(n_), 0.18, 0.7), 0.12 * duck, 0.35)
    # brushed hat on every eighth, accent offbeats
    h = hp(noise(0.05), 6000) * np.exp(-tt(0.05) * 90)
    add(tcur, h, (0.05 if k % 2 == 0 else 0.09) * duck, 0.5)
    # second half of the cue (from the discovery) adds a high clarinet-ish line
    if tcur > fr(600) and k % 4 == 0:
        mel = [74, 77, 76, 73][(k // 4) % 4]
        tm = tt(E8 * 1.6)
        v = np.sin(2 * np.pi * note(mel) * tm) + 0.3 * np.sin(2 * np.pi * note(mel) * 3 * tm)
        add(tcur, v * np.minimum(tm / 0.03, 1) * np.exp(-tm * 3), 0.07 * duck, -0.4)
    tcur += E8
    k += 1

# ---------------- SFX ----------------
# lamp click (hook)
add(fr(20), hp(noise(0.03), 1500) * np.exp(-tt(0.03) * 150), 0.7)
add(fr(21.5), bp(noise(0.02), 800, 3000) * np.exp(-tt(0.02) * 200), 0.5)
add(fr(22), lp(noise(0.6), 300) * np.exp(-tt(0.6) * 8), 0.25)  # hum


def steps(a, b, gain=0.35):
    """tiptoe plinks synced to the walk cycle zero-crossings (period pi/0.55 frames)."""
    per = np.pi / 0.55
    f = a + per / 2
    i = 0
    while f < b:
        add(fr(f), pluck(note(81 + (i % 2) * 3), 0.12, 0.9), gain, 0.15 if i % 2 else -0.15)
        f += per
        i += 1


steps(280, 325)
steps(375, 412)
steps(780, 812)

# flask bump: glass clinks
for i, f in enumerate([322, 327, 331, 334]):
    add(fr(f), bell(2350 * (1 + 0.02 * i), 0.5), 0.55 * (0.8 ** i), 0.3)
# gulp / relief tick
add(fr(345), np.sin(2 * np.pi * np.linspace(500, 260, int(0.12 * SR)).cumsum() / SR) * np.exp(-tt(0.12) * 25), 0.25)

# rope whoosh / zip (428-470)
d = fr(470) - fr(428)
w = noise(d)
t = tt(d)
sweep = bp(w, 300, 4000) * (t / d) ** 1.5
zip_ = bp(noise(d), 1800, 3500) * (0.4 + 0.6 * np.abs(np.sin(2 * np.pi * 34 * t)))
add(fr(428), (sweep * 0.7 + zip_ * 0.3) * np.minimum((d - t) / 0.05, 1), 0.45, -0.1)

# landing thud + cartoon spring
t = tt(0.4)
thud = np.sin(2 * np.pi * (90 * np.exp(-t * 9) + 45) * t) * np.exp(-t * 10)
add(fr(472), thud + lp(noise(0.4), 400) * np.exp(-t * 25) * 0.6, 0.9)
t = tt(0.45)
boing = np.sin(2 * np.pi * np.cumsum(330 + 120 * np.sin(2 * np.pi * 14 * t) * np.exp(-t * 4)) / SR) * np.exp(-t * 6)
add(fr(474), boing, 0.22)

# "hmm?" two-note question when Pip spots the weird dish
add(fr(565), pluck(note(69), 0.3), 0.35)
add(fr(570), pluck(note(74), 0.4), 0.35)

# discovery shimmer on "MOULD."
for i, n_ in enumerate([74, 77, 81, 86, 89]):
    add(fr(606) + i * 0.07, bell(note(n_), 1.8), 0.3, -0.3 + i * 0.15)
# ring-pulse chimes (700-780)
for f in range(700, 780, 26):
    add(fr(f), bell(note(86), 0.9), 0.14, 0.3)

# strain: wobbly low grunt tone
d = fr(858) - fr(830)
t = tt(d)
g = saw(110 + 8 * np.sin(2 * np.pi * 7 * t) + 30 * t / d)
add(fr(830), lp(g, 700) * np.minimum(t / 0.1, 1) * 0.5, 0.25)

# ta-da stab on the lift (D major)
t = tt(0.9)
tada = sum(saw(np.full(len(t), note(n_))) for n_ in [62, 66, 69, 74])
add(fr(858), lp(tada, 2500) * np.exp(-t * 4) * 0.3, 0.35)

# door creak (935-990)
d = fr(990) - fr(935)
t = tt(d)
pitch = 380 + 140 * np.sin(2 * np.pi * 0.9 * t) + 60 * np.sin(2 * np.pi * 3.1 * t)
grain = (np.sin(2 * np.pi * 23 * t) > 0.2).astype(float) * 0.7 + 0.3
creak = bp(saw(pitch), 300, 2500) * grain * np.minimum(t / 0.1, 1) * np.minimum((d - t) / 0.3, 1)
add(fr(935), creak, 0.35, -0.6)

# cymbal swell into the sting
d = fr(1014) - fr(985)
t = tt(d)
add(fr(985), hp(noise(d), 5000) * (t / d) ** 3, 0.35)
# orchestral hit on "FLEMING IS BACK."
t = tt(2.2)
hit = sum(saw(np.full(len(t), note(n_) * (1 + 0.003 * i))) for i, n_ in enumerate([26, 38, 41, 45, 50]))
hit = lp(hit, 1800) * np.exp(-t * 2.2)
boom = np.sin(2 * np.pi * (60 * np.exp(-t * 4) + 32) * t) * np.exp(-t * 3) * 2
add(fr(1014), hit * 0.25 + boom * 0.5, 0.7)

# shock: slide-whistle up + tremolo strings
t = tt(0.35)
add(fr(1084), np.sin(2 * np.pi * np.cumsum(np.linspace(500, 1600, len(t))) / SR) * np.exp(-t * 2), 0.25)
d = fr(1230) - fr(1090)
t = tt(d)
trem = sum(saw(np.full(len(t), note(n_))) for n_ in [50, 53, 57, 62])
trem = lp(trem, 2200) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 12 * t))) * np.minimum(t / 0.4, 1) * np.minimum((d - t) / 0.6, 1)
add(fr(1090), trem * 0.07, 1.0)

# stamp
t = tt(0.3)
add(fr(1160), np.sin(2 * np.pi * (120 * np.exp(-t * 20) + 55) * t) * np.exp(-t * 14) + bp(noise(0.3), 400, 3000) * np.exp(-t * 30) * 0.8, 0.8)
add(fr(1200), pluck(note(38), 0.9), 0.6)
add(fr(1200), pluck(note(50), 0.9), 0.4)

# ---------------- master ----------------
mix = np.stack([L, R], axis=1)
mix = np.tanh(mix * 1.2) / np.tanh(1.2)  # gentle saturation / limiter
mix /= np.max(np.abs(mix)) + 1e-9
mix *= 0.89
wavfile.write('out/soundtrack.wav', SR, (mix * 32767).astype(np.int16))
print('ok', mix.shape[0] / SR)
