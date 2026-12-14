"""Render a scene from a data file (JSON): shots, actors, faces, mouths, moves, light, smoke, sound.

Positions and sizes are in BACKGROUND pixels (the painted plate's own pixels), so a shot can be reframed
by changing only its "region". Times are seconds from the start of the shot, or text expressions:
    "line+0.3"   0.3 s after this shot's line starts     "end-0.2"  0.2 s before the line ends
    "line+60%"   60% of the way through the line          "shot-0.5" 0.5 s before the shot ends
See docs/pipeline-v2.md for the full format, and scenes/pilot-shots-1-8.json for a worked example.
"""
import json
import math
import os
import re
import subprocess
import zlib

import cv2
import numpy as np

from .audio import duration, envelope, mix, trim_silence, visemes
from .kit import Kit
from .stage import Actor, Burst, Moths, Smoke, Twinkle, shake, Stage, contact_shadow, ellipse_rim_occluder, light_cone

SLOTS = ('whole', 'arm', 'eyes', 'mouth')   # layering order: later slots draw over earlier ones


def ease(u, kind='smooth'):
    u = min(max(u, 0.0), 1.0)
    if kind == 'linear':
        return u
    if kind == 'back':                      # overshoot and settle
        s, v = 1.6, u - 1
        return 1 + (s + 1) * v ** 3 + s * v ** 2
    if kind == 'out':
        return 1 - (1 - u) ** 3
    return u * u * (3 - 2 * u)


def keyed(keys, t, kind='smooth'):
    if t <= keys[0][0]:
        return keys[0][1]
    for (t0, v0), (t1, v1) in zip(keys, keys[1:]):
        if t <= t1:
            return v0 + (v1 - v0) * ease((t - t0) / max(1e-6, t1 - t0), kind)
    return keys[-1][1]


class Scene:
    def __init__(self, path, root=None):
        self.path = path
        self.root = root or os.path.abspath(os.path.join(os.path.dirname(path), '..'))
        self.d = json.load(open(path))
        self.fps = self.d.get('fps', 24)
        self.size = tuple(self.d.get('size', [1920, 1080]))
        self.kits = {k: Kit(self.p(v)) for k, v in self.d['kits'].items()}
        self.work = self.p(self.d.get('work', 'out/scene-work'))
        os.makedirs(self.work, exist_ok=True)
        self._lines()
        self._timeline()

    def p(self, rel):
        return rel if os.path.isabs(rel) else os.path.join(self.root, rel)

    # ---------------- audio + timing ----------------
    def _lines(self):
        self.lines = {}
        for lid, L in self.d.get('lines', {}).items():
            src = self.p(L['file'])
            wav = os.path.join(self.work, f'line_{lid}.wav')
            if L.get('trim', True):
                trim_silence(src, wav)
            else:
                subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', src, '-ar', '44100', '-ac', '1', wav], check=True)
            vis = visemes(wav, self.fps)
            self.lines[lid] = {'wav': wav, 'vis': vis, 'n': len(vis), 'who': L.get('who'), 'env': envelope(wav, self.fps)}

    def _timeline(self):
        self.shots, t = [], 0
        for s in self.d['shots']:
            ln = s.get('line')
            if ln is not None:
                pre = s.get('pre', 0.2)
                n = round(pre * self.fps) + self.lines[str(ln)]['n'] + round(s.get('post', 0.4) * self.fps)
                line_at = round(pre * self.fps)
            else:
                n = round(s['length'] * self.fps)
                line_at = None
            self.shots.append({'d': s, 'start': t, 'n': n, 'line_at': line_at})
            t += n
        self.total = t

    def tf(self, expr, shot):
        """time expression -> frame within the shot"""
        if isinstance(expr, (int, float)):
            return round(expr * self.fps)
        m = re.fullmatch(r'\s*(line|end|shot)\s*([+-]\s*[\d.]+%?)?\s*', expr)
        if not m:
            raise ValueError(f'bad time "{expr}"')
        base, off = m.group(1), (m.group(2) or '+0').replace(' ', '')
        ln = shot['d'].get('line')
        n_line = self.lines[str(ln)]['n'] if ln is not None else 0
        b = {'line': shot['line_at'] or 0, 'end': (shot['line_at'] or 0) + n_line, 'shot': shot['n']}[base]
        if off.endswith('%'):
            return b + round(float(off[:-1]) / 100 * n_line)
        return b + round(float(off) * self.fps)

    # ---------------- shots ----------------
    def _actor_frames(self, shot, A, stage):
        n = shot['n']
        kit = self.kits[A['kit']]
        slots = {s: [None] * n for s in SLOTS}
        # track: timed parts
        for tr in A.get('track', []):
            f0 = self.tf(tr.get('from', 0), shot)
            f1 = self.tf(tr.get('to', 'shot+0'), shot)
            slot = tr.get('slot') or kit.cfg.get('slots', {}).get(tr['part'], 'eyes')
            for f in range(max(0, f0), min(n, f1)):
                slots[slot][f] = tr['part']
        # mouths from the line
        if A.get('speaks'):
            L = self.lines[str(A['speaks'])]
            mp = A.get('mouths', {'A': 'A', 'E': 'E', 'O': 'O', 'M': 'M'}) or {}
            off = shot['line_at'] or 0
            for i, v in enumerate(L['vis']):
                f = off + i
                if 0 <= f < n and v is not None and mp.get(v):
                    slots['mouth'][f] = mp[v]
        # blinks
        bp = A.get('blink_part', 'blink' if 'blink' in kit.part_files else None)
        if bp:
            bl = A.get('blinks', 'auto')
            if bl == 'auto':
                rng = np.random.default_rng(zlib.crc32(f"{shot['d'].get('id')}/{A.get('id')}".encode()))
                times, t = [], rng.uniform(0.6, 1.6)
                while t * self.fps < n - 3:
                    times.append(round(t * self.fps))
                    t += rng.uniform(2.2, 3.8)
            else:
                times = [self.tf(b, shot) for b in bl]
            for b in times:
                for f in range(b, b + 3):
                    if 0 <= f < n and slots['eyes'][f] is None and slots['whole'][f] is None:
                        slots['eyes'][f] = bp
        return [[slots[s][f] for s in SLOTS] for f in range(n)]

    def render_shot(self, shot):
        d = shot['d']
        st = Stage(self.p(d['bg']), d['region'], self.size, soften=d.get('soften', 0.0), tint=d.get('tint'))
        n = shot['n']
        actors = []
        for A in d.get('actors', []):
            kit = self.kits[A['kit']]
            feet = st.pt(*A['feet'])
            act = Actor(kit, feet, A['height'] * st.k, A.get('grade', 'none'), A.get('rim'),
                        A.get('dim', 1.0), A.get('blur', 0.0))
            actors.append((A, act, self._actor_frames(shot, A, st)))
        occ = None
        if d.get('occluder'):
            o = d['occluder']
            occ = ellipse_rim_occluder(st, o['cx'], o['cy'], o['rx'], o['ry'])[..., None]
        smokes = [(Smoke(st.pt(*s['at']), n=s.get('n', 12), scale=st.k * s.get('scale', 1.0), rate=s.get('rate', 1.0),
                         seed=i + 1), s) for i, s in enumerate(d.get('smoke', []))]
        moths = [Moths(st.pt(*m['at']), m.get('n', 5), m.get('radius', 45) * st.k, seed=i + 7)
                 for i, m in enumerate(d.get('moths', []))]
        twinkle = Twinkle(st, d['twinkle'].get('sky', 0.45), d['twinkle'].get('n', 40)) if d.get('twinkle') else None
        bursts = [(Burst(st.pt(*b['at']), self._sec(b.get('at_time', 0), shot), st.k * b.get('scale', 1.0),
                         n=b.get('n', 40)), b) for b in d.get('bursts', [])]
        shakes = [(self._sec(s_['at'], shot), s_.get('dur', 0.45), s_.get('amp', 14) * st.k) for s_ in d.get('shakes', [])]
        push = d.get('push', [1.0, 1.04])
        centre = st.pt(*d['push_centre']) if 'push_centre' in d else None
        for f in range(n):
            u = f / max(1, n - 1)
            t = f / self.fps
            img = st.bg.copy()
            if twinkle:
                twinkle.apply(img, t)
            for m in moths:
                m.apply(img, t)
            for L in d.get('lights', []):
                keys = L.get('angle_keys')
                ang = keyed([(self._sec(k[0], shot), k[1]) for k in keys], t) if keys else L['angle']
                pool = None
                if 'pool' in L:
                    (px, py), (rx, ry) = L['pool']
                    pool = (st.pt(px, py), (rx * st.k, ry * st.k))
                img += light_cone(img.shape, st.pt(*L['lens']), ang, L['length'] * st.k, L.get('spread', 11),
                                  L.get('power', 0.4), pool)
            for sm, s in smokes:
                if s.get('layer', 'back') == 'back':
                    sm.apply(img, t + s.get('phase', 0), s.get('alpha', 0.25), s.get('colour', 160))
            for b, cfg in bursts:
                b.apply(img, t, 'back')
            for A, act, frames in actors:
                mv = {k: 0.0 for k in ('dx', 'dy', 'rot', 'head')}
                for m in A.get('moves', []):
                    keys = [(self._sec(k[0], shot), k[1]) for k in m['keys']]
                    mv[m['what']] += keyed(keys, t, m.get('ease', 'smooth'))
                for nd in A.get('nods', []):
                    t0 = self._sec(nd['at'], shot)
                    k = (t - t0) / nd.get('dur', 0.4)
                    if 0 <= k <= 1:
                        mv['head'] += nd['deg'] * math.sin(k * math.pi)
                idle = A.get('idle', {})
                breath = idle.get('breath', 0.0) * math.sin(t * 2.1 + idle.get('phase', 0))
                rot = mv['rot'] + idle.get('sway', 0.0) * math.sin(t * 1.8 + idle.get('phase', 0))
                if A.get('speaks') and A.get('talk'):    # speech-driven acting (for characters with no mouth, or on top of one)
                    env = self.lines[str(A['speaks'])]['env']
                    i = f - (shot['line_at'] or 0)
                    e = float(env[i]) if 0 <= i < len(env) else 0.0
                    tk = A['talk']
                    breath += tk.get('stretch', 0.012) * e
                    rot += tk.get('rock', 0.8) * e * math.sin(t * 9.0)
                    mv['head'] += tk.get('nod', 1.5) * e * math.sin(t * 7.0 + 1.0)
                if A.get('shadow', True):
                    contact_shadow(img, act.feet[0] + mv['dx'] * st.k, act.feet[1], act.foot_w(), lift=-mv['dy'] * st.k)
                act.draw(img, frames[f], dx=mv['dx'] * st.k, dy=mv['dy'] * st.k, rot=rot, breath=breath,
                         head=mv['head'])
                if A.get('torch'):
                    T = A['torch']
                    lx, ly = act.to_stage(*kit_lens(act.kit, T), dx=mv['dx'] * st.k, dy=mv['dy'] * st.k)
                    pool = None
                    if 'pool' in T:
                        ox, oy, rx, ry = T['pool']
                        pool = ((lx + ox * st.k, act.feet[1] + oy * st.k), (rx * st.k, ry * st.k))
                    img += light_cone(img.shape, (lx, ly), T.get('angle', 20), T.get('length', 900) * st.k,
                                      T.get('spread', 10), T.get('power', 0.5), pool)
            if occ is not None:
                img = img * (1 - occ) + st.bg * occ
            for b, cfg in bursts:
                b.apply(img, t, 'front')
            for sm, s in smokes:
                if s.get('layer') == 'front':
                    sm.apply(img, t + s.get('phase', 0), s.get('alpha', 0.25), s.get('colour', 160))
            zoom = push[0] + (push[1] - push[0]) * ease(u)
            off = [0.0, 0.0]
            for t0, du, am in shakes:
                sx, sy = shake(t, t0, du, am)
                off[0] += sx
                off[1] += sy
            yield st.camera(img, zoom, centre, off)

    def _sec(self, expr, shot):
        return self.tf(expr, shot) / self.fps

    def frames(self, only=None):
        for i, sh in enumerate(self.shots):
            if only is not None and i not in only:
                continue
            yield from self.render_shot(sh)

    # ---------------- output ----------------
    def mixdown(self, out_wav):
        dlg = []
        for sh in self.shots:
            ln = sh['d'].get('line')
            if ln is not None:
                dlg.append((self.lines[str(ln)]['wav'], (sh['start'] + sh['line_at']) / self.fps))
        sfx = []
        for sh in self.shots:
            for s in sh['d'].get('sfx', []):
                sfx.append((self.p(s['file']), sh['start'] / self.fps + self._sec(s.get('at', 0), sh), s.get('vol', 0.5)))
        amb = self.d.get('ambience')
        return mix(out_wav, self.total / self.fps, dlg, sfx, self.p(amb['file']) if amb else None,
                   amb.get('vol', 0.32) if amb else 0)

    def render(self, out_mp4, crf=18, preset='veryfast'):
        wav = self.mixdown(os.path.join(self.work, 'mix.wav'))
        W, H = self.size
        cmd = ['ffmpeg', '-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(self.fps),
               '-i', '-', '-i', wav, '-c:a', 'aac', '-b:a', '192k', '-shortest', '-c:v', 'libx264', '-preset', preset,
               '-crf', str(crf), '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out_mp4]
        p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
        for fr in self.frames():
            p.stdin.write(fr.tobytes())
        p.stdin.close()
        p.wait()
        return out_mp4

    def stills(self, frames, out_dir):
        os.makedirs(out_dir, exist_ok=True)
        want = sorted(set(frames))
        got = []
        for i, sh in enumerate(self.shots):
            rng = [f - sh['start'] for f in want if sh['start'] <= f < sh['start'] + sh['n']]
            if not rng:
                continue
            for k, fr in enumerate(self.render_shot(sh)):
                if k in rng:
                    path = os.path.join(out_dir, f'f{sh["start"] + k:05d}.jpg')
                    cv2.imwrite(path, fr)
                    got.append(path)
                if k >= max(rng):
                    break
        return got


def kit_lens(kit, torch_cfg):
    if 'lens' in torch_cfg:
        return torch_cfg['lens']
    if 'lens' in kit.cfg:
        return kit.cfg['lens']
    raise KeyError(f'kit {kit.name}: no torch lens position')
