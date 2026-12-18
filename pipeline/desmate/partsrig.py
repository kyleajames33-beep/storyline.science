"""partsrig – separately drawn parts that ride on a MasterRig, and the spring physics that moves them.

  Strip     a bendy part (leaf, flower stalk): one drawing, 2-3 bones in a chain along its length, skinned row by row
  add_limb  an arm drawn on its own layer, split at the elbow into two rigid parts with a shared joint disc
  swing     damped-pendulum chain driven by how its pivot moves (acceleration, speed, rotation), so parts lag,
            overshoot and settle on their own instead of being keyed by hand

Layers come from pipeline/build_mate_parts.py: full-frame BGRA images on a hi-res grid, where
master px = grid px / scale + off.
"""
import math

import cv2
import numpy as np

from .rig2d import Part


def _premul_rgba(bgra):
    f = bgra[..., [2, 1, 0, 3]].astype(np.float32) / 255.0
    f[..., :3] *= f[..., 3:4]
    return f


def _part(name, img_pm, p0, target, angle, scale, z, bone=None, weights=None, rows=1):
    p = Part(name, np.zeros((2, 2, 4), np.uint8), p0, target, angle=angle, scale=scale, z=z, bone=bone,
             weights=weights, rows=rows)
    p.img = img_pm
    p.h, p.w = img_pm.shape[:2]
    return p


class Strip:
    def __init__(self, rig, name, layer, scale, off, parent, z, near, cuts=(0.38, 0.70), rows=26, pad=6):
        """near: master px point the strip grows from (its base is the opaque pixel closest to it)."""
        self.name = name
        ys, xs = np.where(layer[..., 3] > 60)
        g = np.stack([xs, ys], 1).astype(np.float32)
        ng = (np.asarray(near, np.float32) - off) * scale
        base = g[np.argmin(((g - ng) ** 2).sum(1))]
        tip = g[np.argmax(((g - base) ** 2).sum(1))]
        u = (tip - base) / np.linalg.norm(tip - base)
        Rg = np.array([[-u[1], -u[0]], [u[0], -u[1]]], np.float32)        # image right, image down -> grid (up = toward tip)
        q = (g - base) @ Rg                                              # coords in the strip's own frame
        x0, x1, y0, y1 = q[:, 0].min(), q[:, 0].max(), q[:, 1].min(), q[:, 1].max()
        p0 = np.array([-x0 + pad, -y0 + pad], np.float32)
        w, h = int(x1 - x0 + 2 * pad + 1), int(y1 - y0 + 2 * pad + 1)
        M = np.hstack([Rg, (base - Rg @ p0)[:, None]]).astype(np.float32)   # upright px -> grid px
        up = cv2.warpAffine(_premul_rgba(layer), M, (w, h), flags=cv2.INTER_LINEAR | cv2.WARP_INVERSE_MAP,
                            borderMode=cv2.BORDER_CONSTANT, borderValue=(0, 0, 0, 0))
        self.base = base / scale + off                                    # master px
        self.u = u.astype(float)
        self.L = float(np.linalg.norm(tip - base)) / scale
        self.bones = [f'{name}{i + 1}' for i in range(len(cuts) + 1)]
        rig.sk.add(self.bones[0], self.base, parent)
        for i, c in enumerate(cuts):
            rig.sk.add(self.bones[i + 1], self.base + self.u * self.L * c, self.bones[i])
        v_base, v_tip = p0[1] / h, pad / h
        bones, cs = self.bones, list(cuts)

        def weights(v):
            s = min(1.0, max(0.0, (v_base - v) / (v_base - v_tip)))
            for i, c in enumerate(cs):
                lo, hi = c - 0.16, c + 0.16
                if s < lo:
                    return {bones[i]: 1.0}
                if s <= hi:
                    k = (s - lo) / (hi - lo)
                    k = k * k * (3 - 2 * k)
                    return {bones[i]: 1 - k, bones[i + 1]: k}
            return {bones[-1]: 1.0}
        ang = math.atan2(-u[0], -u[1])
        self.part = _part(name, up, p0, self.base, ang, (1 / scale, 1 / scale), z, weights=weights, rows=rows)
        self.part.smooth = True
        rig.parts.append(self.part)


def add_limb(rig, name, layer, scale, off, shoulder, elbow, parent, z, joint_r=24, reach=38):
    """shoulder, elbow in master px. Upper part = pixels along the shoulder-elbow line; the rest is the forearm."""
    S, E = (np.asarray(shoulder, np.float32) - off) * scale, (np.asarray(elbow, np.float32) - off) * scale
    H, W = layer.shape[:2]
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    d = E - S
    t = np.clip(((xx - S[0]) * d[0] + (yy - S[1]) * d[1]) / (d @ d), -0.3, 1.0)
    dist = np.hypot(xx - (S[0] + t * d[0]), yy - (S[1] + t * d[1]))
    ys, xs = np.where(layer[..., 3] > 60)
    far = np.stack([xs, ys], 1)[np.argmax(np.hypot(xs - S[0], ys - S[1]) * (np.hypot(xs - E[0], ys - E[1]) > 60))]
    f = (far - E) / np.linalg.norm(far - E)                               # forearm direction
    g = (S - E) / np.linalg.norm(S - E)
    b = (f + g) / np.linalg.norm(f + g)                                   # elbow bisector
    side = b[0] * (yy - E[1]) - b[1] * (xx - E[0])
    up_side = side * np.sign(b[0] * g[1] - b[1] * g[0]) > 0
    disc = np.hypot(xx - E[0], yy - E[1]) < joint_r
    upper = ((dist < reach) & up_side) | disc
    lower = ~((dist < reach) & up_side) | disc
    pm = _premul_rgba(layer)
    rig.sk.add(f'{name}_up', shoulder, parent)
    rig.sk.add(f'{name}_lo', elbow, f'{name}_up')
    for nm, m, zz in ((f'{name}_up', upper, z), (f'{name}_lo', lower, z + 0.01)):
        im = pm * m[..., None]
        ys, xs = np.where(im[..., 3] > 0.02)
        x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
        rig.parts.append(_part(nm, np.ascontiguousarray(im[y0:y1, x0:x1]), (0, 0), np.array([x0, y0]) / scale + off, 0.0,
                               (1 / scale, 1 / scale), zz, bone=nm))
    return {'S': np.asarray(shoulder, float), 'E': np.asarray(elbow, float),
            'u': [(-g).astype(float), f.astype(float)],
            'L': [float(np.linalg.norm(E - S)) / scale, float(np.linalg.norm(far - E)) / scale]}


def swing(pos, ang, axes, lengths, fps, sub=10, w=(11.0, 9.0, 8.0), z=(0.28, 0.26, 0.26), gain=0.3, drag=0.4,
          rot=1.0, lim=(26.0, 22.0, 24.0), fmax=70.0, couple=0.5, target=None, breeze=(0.0, 1.0, 0.0), seg_gain=None,
          vmax=4.5):
    """pos: (NF,2) pivot path in master px; ang: (NF,) parent world angle in degrees (rig convention).
    axes: rest direction of each segment (unit, master frame); lengths: master px. Returns (NF, nseg) degrees."""
    NF, n = len(pos), len(axes)
    v = np.gradient(pos, axis=0) * fps
    a = np.gradient(v, axis=0) * fps
    wh = np.gradient(np.radians(ang)) * fps
    al = np.gradient(wh) * fps
    th, om, out = np.zeros(n), np.zeros(n), np.zeros((NF, n))
    lim_r = np.radians(lim)
    seg_gain = seg_gain or [1.0 + 0.25 * i for i in range(n)]
    dt = 1.0 / (fps * sub)
    for i in range(NF * sub):
        f = i / sub
        f0 = int(f)
        f1, k = min(NF - 1, f0 + 1), f - f0
        A, V, AL = a[f0] * (1 - k) + a[f1] * k, v[f0] * (1 - k) + v[f1] * k, al[f0] * (1 - k) + al[f1] * k
        hr = math.radians(ang[f0] * (1 - k) + ang[f1] * k)
        t = i * dt
        prev = 0.0
        acc_par = 0.0
        for j in range(n):
            rr = hr + prev
            c, s = math.cos(rr), math.sin(rr)
            ux, uy = c * axes[j][0] + s * axes[j][1], -s * axes[j][0] + c * axes[j][1]
            F = -(gain * (A[0] * uy - A[1] * ux) + drag * (V[0] * uy - V[1] * ux)) / lengths[j] * seg_gain[j]
            F -= rot * AL
            F = max(-fmax, min(fmax, F)) + breeze[0] * math.sin(2 * math.pi * breeze[1] * t + breeze[2] + 0.9 * j)
            tg = 0.0 if target is None else math.radians(target[f0][j] * (1 - k) + target[f1][j] * k)
            acc = F - w[j] ** 2 * (th[j] - tg) - 2 * z[j] * w[j] * om[j] - couple * acc_par
            om[j] = max(-vmax, min(vmax, om[j] + acc * dt))        # nothing whips faster than the eye can follow
            th[j] += om[j] * dt
            if abs(th[j] - tg) > lim_r[j]:
                th[j] = tg + math.copysign(lim_r[j], th[j] - tg)
                om[j] *= -0.25
            acc_par = acc
            prev += th[j]
        if i % sub == 0:
            out[f0] = np.degrees(th)
    return out
