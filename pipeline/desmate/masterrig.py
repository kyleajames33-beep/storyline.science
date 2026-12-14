"""masterrig – build an animatable cut-out rig from one approved drawing.

Inputs (all the same canvas size, all lined up – ChatGPT's "exact redraw" images):
  master          the approved drawing
  plate           the same drawing with the moving limbs removed (backing for hidden areas)
  variants        same drawing with only the face changed (blink, mouths, smile, ...)

A rig config (JSON) names the files and gives pivots/cut lines in master pixels:
{
  "master": "master.png", "plate": "plate.png",
  "variants": {"blink": "F1-blink.png", "A": "F5-mouth-A.png", ...},
  "head": {"poly": [[x,y],...], "pivot": [x,y]},
  "limbs": [   # each limb = one difference blob (master minus plate), picked by a point inside it
     {"name": "torch", "seed": [x,y], "shoulder": [x,y], "elbow": [x,y],
      "lower_side": [[x,y],...],            # polygon: the forearm/hand side of the cuff cut
      "filler": {"centre": [x,y], "axes": [a,b], "angle": deg}}   # hidden skin stub under the cuff
  ],
  "body": {"root": [x,y], "hips": [x,y], "chest": [x,y],
           "bands": {"root": [y0,y1], "hips": [y0,y1]}}   # row blends: boots planted, chest free
}

Face variants: each variant is compared with the master inside the head polygon; the changed
pixels (grown a little) become a face patch that rides on the head bone. Show one patch at a time.

Use from Python:
    rig = MasterRig("des_torch.json")
    rig.pose(chest=-2, head=4, torch_up=10, torch_lo=6, face="A")
    img = rig.draw(view, (1280, 720), background)
"""
import json
import math
import os

import cv2
import numpy as np
from PIL import Image, ImageDraw

from .rig2d import Part, Skeleton, render

DARK = (30, 24, 24)


def _load(p):
    return np.array(Image.open(p).convert("RGBA"))


def _poly(pts, shape):
    m = Image.new("L", (shape[1], shape[0]), 0)
    ImageDraw.Draw(m).polygon([tuple(p) for p in pts], fill=255)
    return np.array(m) > 0


def _solid(m, k=15):
    m = cv2.morphologyEx(m.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((k, k), np.uint8))
    cs, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    f = np.zeros_like(m)
    cv2.drawContours(f, cs, -1, 1, -1)
    return f > 0


def _cut(src, mask):
    out = src.copy()
    out[..., 3] = np.where(mask, out[..., 3], 0)
    edge = (out[..., 3] > 0) & (out[..., 3] < 225)
    out[edge, :3] = DARK          # paint the generator's pale edge matte dark
    return out


def _diff(a, b, thresh=45):
    a16, b16 = a.astype(np.int16), b.astype(np.int16)
    d = np.abs(a16[..., :3] - b16[..., :3]).max(-1)
    da = np.abs(a16[..., 3] - b16[..., 3])
    m = ((d > thresh) | (da > 80)) & ((a[..., 3] > 40) | (b[..., 3] > 40))
    m = cv2.morphologyEx(m.astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    return cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8)) > 0


def check_alignment(master, other, boxes):
    """phase-correlation shift of `other` against `master` in a few boxes (x0,y0,x1,y1)."""
    g = lambda I: (I[..., :3].mean(-1) * (I[..., 3] / 255)).astype(np.float32)
    out = []
    for x0, y0, x1, y1 in boxes:
        (dx, dy), r = cv2.phaseCorrelate(g(master)[y0:y1, x0:x1], g(other)[y0:y1, x0:x1])
        out.append((round(dx, 2), round(dy, 2), round(r, 3)))
    return out


class MasterRig:
    def __init__(self, config_path):
        cfg = json.load(open(config_path))
        base = os.path.dirname(os.path.abspath(config_path))
        P = lambda f: os.path.join(base, f)
        self.cfg = cfg
        M = _load(P(cfg["master"]))
        plate = _load(P(cfg["plate"]))
        self.size = (M.shape[1], M.shape[0])
        H, W = M.shape[:2]
        head_m = _poly(cfg["head"]["poly"], M.shape) & (M[..., 3] > 0)

        sk = Skeleton()
        b = cfg["body"]
        sk.add("root", b["root"])
        sk.add("hips", b["hips"], "root")
        sk.add("chest", b["chest"], "hips")
        sk.add("head", cfg["head"]["pivot"], "chest")
        self.sk, self.parts = sk, []

        # limbs from the master-vs-plate difference
        diff = _diff(M, plate)
        n, lab, _, _ = cv2.connectedComponentsWithStats(diff.astype(np.uint8), 8)
        for i, L in enumerate(cfg.get("limbs", [])):
            sx, sy = L["seed"]
            blob = lab == lab[sy, sx]
            blob = cv2.dilate(blob.astype(np.uint8), np.ones((5, 5), np.uint8)) > 0
            m = _solid(blob, 31).astype(np.float32)
            m = cv2.GaussianBlur(m, (0, 0), 3) > 0.42      # smooth the nibbled diff boundary
            m = m & (M[..., 3] > 0) & ~head_m
            lo_side = _poly(L["lower_side"], M.shape)
            up, lo = m & ~lo_side, m & lo_side
            nm = L["name"]
            sk.add(f"{nm}_up", L["shoulder"], "chest")
            sk.add(f"{nm}_lo", L["elbow"], f"{nm}_up")
            z = 0.1 + 0.2 * i
            if "filler" in L:
                ys, xs = np.where(lo)
                px = M[ys, xs, :3]
                F = L["filler"]
                skin = F["color"] if "color" in F else np.median(
                    px[(px[:, 0] > 200) & (px[:, 1] > 120) & (px[:, 2] < 120)], axis=0)
                f = np.zeros_like(M)
                cv2.ellipse(f, tuple(F["centre"]), tuple(F["axes"]), F.get("angle", 0), 0, 360,
                            (int(skin[0]), int(skin[1]), int(skin[2]), 255), -1)
                self.parts.append(Part(f"{nm}_fill", f, (0, 0), (0, 0), z=z - 0.01, bone=f"{nm}_lo"))
            self.parts.append(Part(f"{nm}_lo", _cut(M, lo), (0, 0), (0, 0), z=z, bone=f"{nm}_lo"))
            if "blend_y" in L:
                y0b, y1b = L["blend_y"]

                def up_w(v, y0b=y0b, y1b=y1b, nm=nm):
                    k = min(1.0, max(0.0, (v * H - y0b) / (y1b - y0b)))
                    k = k * k * (3 - 2 * k)
                    return {"chest": 1 - k, f"{nm}_up": k}
                self.parts.append(Part(f"{nm}_up", _cut(M, up), (0, 0), (0, 0), z=z + 0.01, weights=up_w,
                                       rows=220))
            else:
                self.parts.append(Part(f"{nm}_up", _cut(M, up), (0, 0), (0, 0), z=z + 0.01, bone=f"{nm}_up"))

        # body = plate minus the head, bent in rows
        head_poly = _poly(cfg["head"]["poly"], M.shape)
        keep = np.zeros_like(head_m)
        if "neck_box" in cfg["head"]:
            x0n, y0n, x1n, y1n = cfg["head"]["neck_box"]
            inner = cv2.erode(head_poly.astype(np.uint8), np.ones((37, 37), np.uint8)) > 0
            keep[y0n:y1n, x0n:x1n] = (head_poly & ~inner)[y0n:y1n, x0n:x1n]
        body = _cut(plate, (plate[..., 3] > 0) & (~head_m | keep))
        bands = b["bands"]

        def body_w(v):
            y = v * H
            s = lambda e: min(1.0, max(0.0, (y - e[0]) / (e[1] - e[0])))
            r = s(bands["root"])
            h = (1 - r) * s(bands["hips"])
            return {"root": r, "hips": h, "chest": 1 - r - h}
        self.parts.append(Part("body", body, (0, 0), (0, 0), z=0.0, weights=body_w, rows=160))
        head_img = _cut(M, head_m)
        if "neck_box" in cfg["head"]:
            x0n, y0n, x1n, y1n = cfg["head"]["neck_box"]
            soft = cv2.GaussianBlur(cv2.erode(head_poly.astype(np.uint8), np.ones((9, 9), np.uint8)).astype(np.float32),
                                    (0, 0), 3.5)
            a = head_img[..., 3].astype(np.float32)
            a[y0n:y1n, x0n:x1n] *= soft[y0n:y1n, x0n:x1n]
            head_img[..., 3] = a.astype(np.uint8)
        self.parts.append(Part("head", head_img, (0, 0), (0, 0), z=0.5, bone="head"))

        # face patches from the variants
        self.faces = {}
        for name, f in cfg.get("variants", {}).items():
            V = _load(P(f))
            d = _diff(M, V, 40) & _poly(cfg["head"]["poly"], M.shape)
            d = cv2.dilate(d.astype(np.uint8), np.ones((15, 15), np.uint8)) > 0
            patch = V.copy()
            soft = cv2.GaussianBlur(d.astype(np.float32), (0, 0), 3)
            patch[..., 3] = (patch[..., 3].astype(np.float32) * np.clip(soft * 1.4, 0, 1)).astype(np.uint8)
            p = Part(f"face_{name}", patch, (0, 0), (0, 0), z=0.51, bone="head")
            p.visible = False
            self.parts.append(p)
            self.faces[name] = p

    def pose(self, face=None, **angles):
        """angles in degrees per bone (root, hips, chest, head, <limb>_up, <limb>_lo);
        'breath' (-1..1) adds a tiny chest stretch."""
        for b in self.sk.bones.values():
            b.angle, b.offset, b.scale = 0.0, np.zeros(2), (1.0, 1.0)
        breath = angles.pop("breath", 0.0)
        for k, v in angles.items():
            self.sk.bones[k].angle = math.radians(v)
        self.sk.bones["chest"].scale = (1.0, 1.0 + 0.006 * breath)
        for n, p in self.faces.items():
            p.visible = n == face
        self.sk.solve()

    def draw(self, view, size, background):
        out = render(self.parts, self.sk, view, size, background.copy())
        return out


def keyed(keys, t):
    """smooth interpolation through (time, value) keys"""
    if t <= keys[0][0]:
        return keys[0][1]
    for (t0, v0), (t1, v1) in zip(keys, keys[1:]):
        if t <= t1:
            u = (t - t0) / (t1 - t0)
            return v0 + (v1 - v0) * u * u * (3 - 2 * u)
    return keys[-1][1]
