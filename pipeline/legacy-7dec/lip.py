"""Lip sync helper: mouth shape per frame from a voice clip's loudness + the phrase's shape string."""
import subprocess
import numpy as np


def envelope(path, ss=None, to=None, sr=16000):
    cmd = ["ffmpeg", "-loglevel", "error"] + (["-ss", str(ss)] if ss is not None else []) + \
          (["-to", str(to)] if to is not None else []) + ["-i", path, "-f", "f32le", "-ac", "1", "-ar", str(sr), "-"]
    x = np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.float32)
    h = sr // 100
    e = np.sqrt((x[:len(x) // h * h].reshape(-1, h) ** 2).mean(1))
    e = np.convolve(e, np.ones(3) / 3, "same")
    return e / (np.percentile(e, 97) + 1e-9)


class Line:
    """one spoken line placed at shot time a0; shapes = mouth letters spread over the voiced frames"""

    def __init__(self, path, ss, to, a0, shapes, fps=24, thresh=0.10):
        self.env, self.a0, self.fps = envelope(path, ss, to), a0, fps
        n = int(len(self.env) / 100 * fps) + 2
        m = [None] * n
        voiced = [f for f in range(n) if self.level((f / fps) + a0) > thresh]
        for k, f in enumerate(voiced):
            m[f] = shapes[min(len(shapes) - 1, k * len(shapes) // max(1, len(voiced)))]
        for f in range(1, n - 1):
            if m[f] is None and voiced and voiced[0] < f < voiced[-1] and (m[f - 1] or m[f + 1]):
                m[f] = "M"
        self.m = m[1:] + [None]          # lead the sound by a frame

    def level(self, t):
        i = int((t - self.a0) * 100)
        return float(self.env[i]) if 0 <= i < len(self.env) else 0.0

    def mouth(self, t):
        f = int(round((t - self.a0) * self.fps))
        return self.m[f] if 0 <= f < len(self.m) else None
