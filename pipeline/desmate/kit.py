"""Kits: one approved master drawing + exact-redraw variants (faces, mouths, arms...).

A variant is never used whole. We compare it with the master, keep only the area that changed
(optionally inside a region box), feather the edge and paste it over the master. So anything outside
the edit stays pixel-identical to the master: no shimmer, and parts in different regions can be layered
on one frame (arm pose + mouth + blink).

kit.json (in the kit folder):
{
  "name": "des-torch",
  "master": "master.png",
  "plate": "plate.png",                       # optional: master with moving limbs removed (for masterrig)
  "parts": {"blink": "F1-blink.png", "A": "F5-mouth-A.png", ...},
  "regions": {"blink": [x0,y0,x1,y1]},        # optional per-part limit (master pixels)
  "whole": ["writing"],                       # optional: parts used as full replacement drawings
  "groups": {"eyes": ["blink","half"], "mouth": ["A","E","O","M"]},   # optional, informational
  "feet": [x, y],                             # optional: ground contact point (master px); auto if absent
  "lens": [x, y],                             # optional: torch lens (for light effects)
  "head": {"pivot": [x,y], "box": [x0,y0,x1,y1]}   # optional: for code head nods/tilts
}
"""
import json
import os

import cv2
import numpy as np


def _pm(x):
    x = x.astype(np.float32)
    return np.dstack([x[..., :3] * x[..., 3:] / 255.0, x[..., 3]])


def change_mask(master, variant, thr=30, region=None, dilate=7, feather=2.0, min_area=60):
    """Soft 0..1 mask of where `variant` differs from `master` (premultiplied compare)."""
    d = (np.abs(_pm(variant) - _pm(master)).max(2) > thr).astype(np.uint8) * 255
    if region is not None:
        r = np.zeros_like(d)
        x0, y0, x1, y1 = region
        r[y0:y1, x0:x1] = 1
        d *= r
    d = cv2.morphologyEx(d, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    d = cv2.morphologyEx(d, cv2.MORPH_CLOSE, np.ones((15, 15), np.uint8))
    cnts, _ = cv2.findContours(d, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    m = np.zeros_like(d)
    cv2.drawContours(m, [c for c in cnts if cv2.contourArea(c) > min_area], -1, 255, -1)
    m = cv2.dilate(m, np.ones((dilate, dilate), np.uint8))
    return (cv2.GaussianBlur(m, (0, 0), feather).astype(np.float32) / 255.0)[..., None]


def alignment(master, other):
    """Sub-pixel shift (dx, dy) of `other` against `master` by phase correlation on the drawing."""
    g = lambda im: (cv2.cvtColor(im[..., :3], cv2.COLOR_BGR2GRAY).astype(np.float32) * (im[..., 3] / 255.0)).astype(np.float32)
    a, b = g(master), g(other)
    win = cv2.createHanningWindow(a.shape[::-1], cv2.CV_32F)
    (dx, dy), resp = cv2.phaseCorrelate(a, b, win)
    return dx, dy, resp


class Kit:
    def __init__(self, folder):
        self.dir = folder
        cfg_path = os.path.join(folder, 'kit.json')
        self.cfg = json.load(open(cfg_path)) if os.path.exists(cfg_path) else {}
        self.name = self.cfg.get('name', os.path.basename(folder.rstrip('/')))
        self.master = cv2.imread(os.path.join(folder, self.cfg.get('master', 'master.png')), cv2.IMREAD_UNCHANGED)
        if self.master is None or self.master.shape[2] != 4:
            raise ValueError(f'{folder}: master.png missing or not RGBA')
        self.H, self.W = self.master.shape[:2]
        self.part_files = dict(self.cfg.get('parts', {}))
        self.regions = self.cfg.get('regions', {})
        self.whole = set(self.cfg.get('whole', []))
        self._parts = {}
        self._cache = {}
        a = self.master[..., 3] > 128
        ys, xs = np.where(a)
        self.bbox = (int(xs.min()), int(ys.min()), int(xs.max()), int(ys.max()))
        if 'feet' in self.cfg:
            self.feet = tuple(self.cfg['feet'])
        else:
            fx = xs[ys > ys.max() - 50]
            self.feet = ((fx.min() + fx.max()) / 2.0, float(ys.max()))
        fx = xs[ys > ys.max() - 50]
        self.foot_w = float(fx.max() - fx.min())

    def part(self, name):
        if name not in self._parts:
            if name not in self.part_files:
                raise KeyError(f'kit {self.name}: no part "{name}" (has {sorted(self.part_files)})')
            im = cv2.imread(os.path.join(self.dir, self.part_files[name]), cv2.IMREAD_UNCHANGED)
            if im.shape[:2] != (self.H, self.W):   # Gemini returns a smaller canvas; same drawing
                im = cv2.resize(im, (self.W, self.H), interpolation=cv2.INTER_CUBIC)
            if name in self.whole:
                self._parts[name] = (im.astype(np.float32), None)
            else:
                self._parts[name] = (im.astype(np.float32), change_mask(self.master, im, region=self.regions.get(name)))
        return self._parts[name]

    def image(self, layers):
        """The master with the named parts layered on (later layers win). Returns uint8 BGRA."""
        key = tuple(l for l in layers if l)
        if key not in self._cache:
            img = self.master.astype(np.float32)
            for l in key:
                im, m = self.part(l)
                img = im.copy() if m is None else img * (1 - m) + im * m
            out = np.clip(img + 0.5, 0, 255).astype(np.uint8)
            r = self.cfg.get('outline', 0)
            if r:   # thicken the outer contour so thin-line drawings match the heavy-ink house style
                a = out[..., 3]
                dil = cv2.dilate(a, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1, 2 * r + 1)))
                dil = cv2.GaussianBlur(dil, (0, 0), 0.7)
                af = (a.astype(np.float32) / 255.0)[..., None]
                line = np.array(self.cfg.get('outline_colour', [28, 30, 44]), np.float32)
                rgb = out[..., :3].astype(np.float32) * af + line * (1 - af)
                out = np.dstack([np.clip(rgb, 0, 255).astype(np.uint8), np.maximum(a, dil)])
            self._cache[key] = out
        return self._cache[key]

    def check(self):
        """QA report: per part, changed area %, alignment shift, warnings."""
        rows = []
        for name in sorted(self.part_files):
            im = cv2.imread(os.path.join(self.dir, self.part_files[name]), cv2.IMREAD_UNCHANGED)
            warn = []
            if im is None:
                rows.append((name, None, None, ['missing file']))
                continue
            if im.shape[2] != 4:
                warn.append('no alpha')
            if im.shape[:2] != (self.H, self.W):
                warn.append(f'size {im.shape[1]}x{im.shape[0]} (rescaled)')
                im = cv2.resize(im, (self.W, self.H), interpolation=cv2.INTER_CUBIC)
            dx, dy, _ = alignment(self.master, im)
            m = change_mask(self.master, im, region=self.regions.get(name))[..., 0]
            area = float((m > 0.5).mean() * 100)
            ys, xs = np.where(m > 0.5)
            if name not in self.whole:
                if abs(dx) > 1.0 or abs(dy) > 1.0:
                    warn.append(f'drawing shifted {dx:+.1f},{dy:+.1f}px: redo or re-align')
                if area < 0.02:
                    warn.append('almost no change (edit ignored?)')
                elif len(xs) and (xs.max() - xs.min()) < 0.025 * self.W:
                    warn.append(f'change only {xs.max()-xs.min()}px wide: will read tiny on screen')
                if area > 12:
                    warn.append('big change: check nothing else moved, or mark it "whole"')
            rows.append((name, area, (dx, dy), warn))
        return rows
