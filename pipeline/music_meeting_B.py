"""Lay a music track under the finished "Des finds Mate" Short (ending A) without touching the picture.

  python3 pipeline/music_meeting_B.py 1      -> out/Meeting_B_final_music1.mp4   (assets/audio/pilot-meeting-B/music-1.mp3)

Where the music is and is not (it is used as a joke-teller, not wallpaper):
  0 to 10.15   Mate alone: music, low under the whisper
  10.15        the torch lands: it stops dead. The first meeting plays in silence
  22.9         "Take me to your leader.": it creeps back in, low under the talking
  37.05-38     out of the way of the rattle
  52.3-54.0    stops for Des's blank look at her name; back after "G'day, mate."
  60.3         up for the title, ending with the track's own last notes
"""
import os, subprocess, sys
import numpy as np
os.environ['MEETING_DUR'] = '63.75'
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import meetingB_des as des                                # noqa: E402  (the timeline: who speaks when)
ROOT, N = des.ROOT, sys.argv[1]
SR, DUR = 44100, 63.75
A = os.path.join(ROOT, 'assets', 'audio', 'pilot-meeting-B')
WORK = os.path.join(ROOT, 'out', 'meetingB-end')


def load(f):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).copy()


def fit(x, n):
    return x[:n] if len(x) >= n else np.vstack([x, np.zeros((n - len(x), 2), np.float32)])


n = int(DUR * SR)
base = fit(load(os.path.join(ROOT, 'out', 'Meeting_B_end_A.mp4')), n)
mus = load(os.path.join(A, f'music-{N}.mp3'))
# after the silence it comes back in slid along by this much, so each track's own closing phrase lands on the title pop
SHIFT = {'1': 0.85, '2': 1.60, '3': 0.60}[N]
c = int(20.0 * SR)                                        # (inside the silent stretch, so the join is never heard)
part2 = mus[c - int(SHIFT * SR):]
mus = np.vstack([fit(mus[:c], c), fit(part2, n - c)])
rms = lambda x: 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9)
loud = np.sort([rms(mus[i:i + SR // 2]) for i in range(0, n - SR // 2, SR // 2)])[-40:].mean()
t = np.arange(n) / SR
KEYS = [(0, -60), (0.6, -29), (6.0, -29), (6.2, -34), (10.11, -34), (10.16, -90), (22.85, -90), (24.2, -33), (30.9, -31), (36.95, -31), (37.1, -45),
        (38.0, -45), (39.0, -32), (52.24, -31), (52.32, -90), (53.95, -90), (54.6, -31), (59.9, -30), (60.5, -19), (61.4, -17), (62.6, -17 if N == '3' else -10), (63.3, -17 if N == '3' else -8), (DUR, -40)]     # rises as the last chord dies away
db = np.interp(t, *zip(*KEYS)) - loud
talk = np.zeros(n)                                        # duck a further 4 dB while anyone is speaking after the whisper
for a, b in des.M_LINES + des.D_LINES:
    talk[int((a - 0.12) * SR):int((b + 0.15) * SR)] = 1
k = int(0.12 * SR)
talk = np.convolve(np.pad(talk, (k // 2, k - k // 2 - 1), mode='edge'), np.ones(k) / k, mode='valid')
out = base + mus * (10 ** ((db - 4 * talk) / 20))[:, None].astype(np.float32)
pk = np.abs(out).max()
if pk > 0.89:                                             # gentle ceiling, no pumping
    out = np.tanh(out / 0.89 * 1.0) * 0.89 if pk > 1.2 else out * 0.89 / pk
wav = os.path.join(WORK, f'final_music{N}.wav')
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', wav], input=out.astype(np.float32).tobytes(), check=True)
dst = os.path.join(ROOT, 'out', f'Meeting_B_final_music{N}.mp4')
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', os.path.join(ROOT, 'out', 'Meeting_B_end_A.mp4'), '-i', wav, '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
                '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', dst], check=True)
w = lambda a, b: rms(out[int(a * SR):int(b * SR)])
print(f'music {N}: track rms {loud:.1f} | alone {w(2.5, 5.5):.1f} | torch silence {w(10.4, 11.1):.1f} | line {w(29.6, 30.8):.1f} | gap {w(26.7, 27.05):.1f} | title {w(60.6, 62.2):.1f} tail {w(62.4, 63.3):.1f} | peak {np.abs(out).max():.2f}')
