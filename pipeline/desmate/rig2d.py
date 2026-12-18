"""Tiny 2D cut-out rig renderer (no Blender, no GPU).

Coordinates are "world pixels": x right, y DOWN. Bones rotate about their head.
A Part is an RGBA image placed in the rest pose by an affine transform, then
skinned either rigidly to one bone or by per-row weights (for cloth like robe flaps).
Rendering uses premultiplied alpha and cv2.warpAffine, so edges stay smooth.
"""
import math

import cv2
import numpy as np


def rot(a):
    c, s = math.cos(a), math.sin(a)
    # screen-space CCW rotation with y down
    return np.array([[c, s], [-s, c]])


def affine(R, t):
    M = np.eye(3)
    M[:2, :2] = R
    M[:2, 2] = t
    return M


def about(point, R):
    p = np.asarray(point, float)
    return affine(np.eye(2), p) @ affine(R, (0, 0)) @ affine(np.eye(2), -p)


class Bone:
    def __init__(self, name, head, parent=None):
        self.name, self.head, self.parent = name, np.asarray(head, float), parent
        self.angle = 0.0          # radians, CCW on screen
        self.offset = np.zeros(2)  # local translation (screen px)
        self.scale = (1.0, 1.0)    # local scale about the head
        self.M = np.eye(3)


class Skeleton:
    def __init__(self):
        self.bones = {}
        self.root = np.eye(3)      # whole-character placement

    def add(self, name, head, parent=None):
        self.bones[name] = Bone(name, head, parent)

    def solve(self):
        order = []

        def visit(b):
            if b.name in [o.name for o in order]:
                return
            if b.parent:
                visit(self.bones[b.parent])
            order.append(b)
        for b in self.bones.values():
            visit(b)
        for b in order:
            S = np.diag([b.scale[0], b.scale[1], 1.0])
            local = (affine(np.eye(2), b.offset) @ affine(np.eye(2), b.head) @ affine(rot(b.angle), (0, 0))
                     @ S @ affine(np.eye(2), -b.head))
            P = self.bones[b.parent].M if b.parent else self.root
            b.M = P @ local


def premul(img):
    f = img.astype(np.float32) / 255.0
    f[..., :3] *= f[..., 3:4]
    return f


class Part:
    """An image placed in rest pose: rest = target + R(angle) * diag(scale) * (p - p0)."""

    def __init__(self, name, img, p0, target, angle=0.0, scale=(1.0, 1.0), z=0.0,
                 bone=None, weights=None, rows=1, tint=1.0, origin=(0, 0)):
        self.name, self.z, self.bone, self.weights, self.rows = name, z, bone, weights, rows
        self.visible = True
        im = premul(img)
        if tint != 1.0:
            im[..., :3] *= tint
        self.img = im
        self.h, self.w = img.shape[:2]
        ox, oy = origin          # sheet coords of the image's top-left pixel
        R = rot(angle) @ np.diag(scale)
        p0 = np.asarray(p0, float) - (ox, oy)
        self.rest = affine(R, np.asarray(target, float) - R @ p0)  # image px -> world rest


def render(parts, skel, view, size, bg=None):
    """view: 3x3 affine world px -> output px. Returns float premultiplied RGBA."""
    W, H = size
    out = np.zeros((H, W, 4), np.float32) if bg is None else bg.copy()
    for p in sorted(parts, key=lambda q: q.z):
        if not p.visible:
            continue
        if getattr(p, 'smooth', False):
            _render_smooth(p, skel, view, out, W, H)
            continue
        if p.weights is None:
            strips = [(0, p.h, skel.bones[p.bone].M)]
        else:
            strips = []
            for r in range(p.rows):
                y0 = int(round(r * p.h / p.rows))
                y1 = int(round((r + 1) * p.h / p.rows))
                v = (r + 0.5) / p.rows
                M = sum(w * skel.bones[b].M for b, w in p.weights(v).items())
                strips.append((y0, y1, M))
        for y0, y1, Mb in strips:
            A = view @ Mb @ p.rest
            pad = 2 if p.weights is not None else 0
            ya, yb = max(0, y0 - pad), min(p.h, y1 + pad)
            src = p.img[ya:yb]
            A = A @ affine(np.eye(2), (0, ya))
            corners = np.array([[0, 0, 1], [p.w, 0, 1], [0, yb - ya, 1], [p.w, yb - ya, 1]]).T
            pts = (A @ corners)[:2]
            x0, x1 = int(max(0, math.floor(pts[0].min()) - 2)), int(min(W, math.ceil(pts[0].max()) + 2))
            y0o, y1o = int(max(0, math.floor(pts[1].min()) - 2)), int(min(H, math.ceil(pts[1].max()) + 2))
            if x1 <= x0 or y1o <= y0o:
                continue
            A2 = affine(np.eye(2), (-x0, -y0o)) @ A
            warped = cv2.warpAffine(src, A2[:2], (x1 - x0, y1o - y0o), flags=cv2.INTER_LINEAR,
                                    borderMode=cv2.BORDER_CONSTANT, borderValue=(0, 0, 0, 0))
            dst = out[y0o:y1o, x0:x1]
            a = warped[..., 3:4]
            dst[:] = warped + dst * (1 - a)
    return out


def _render_smooth(p, skel, view, out, W, H):
    """bendy part: each row band is two triangles whose corners follow the blended bones exactly, so
    neighbouring bands share their edge (no steps or seams, however hard it bends)."""
    def mat(y):
        return view @ sum(w * skel.bones[b].M for b, w in p.weights(y / p.h).items()) @ p.rest
    edges = [int(round(r * p.h / p.rows)) for r in range(p.rows + 1)]
    mats = [mat(y) for y in edges]
    for r in range(p.rows):
        ya, yb = edges[r], edges[r + 1]
        At, Ab = mats[r], mats[r + 1]
        sq = np.float32([(0, ya), (p.w, ya), (0, yb), (p.w, yb)])
        dq = np.float32([(At @ (0, ya, 1))[:2], (At @ (p.w, ya, 1))[:2], (Ab @ (0, yb, 1))[:2], (Ab @ (p.w, yb, 1))[:2]])
        x0, x1 = int(max(0, math.floor(dq[:, 0].min()) - 2)), int(min(W, math.ceil(dq[:, 0].max()) + 2))
        y0, y1 = int(max(0, math.floor(dq[:, 1].min()) - 2)), int(min(H, math.ceil(dq[:, 1].max()) + 2))
        if x1 <= x0 or y1 <= y0:
            continue
        c0, c1 = max(0, ya - 2), min(p.h, yb + 2)
        src = p.img[c0:c1]
        off = np.float32([x0, y0])
        reg = out[y0:y1, x0:x1]
        for tri in ((0, 1, 2), (1, 3, 2)):
            A = cv2.getAffineTransform(sq[list(tri)] - np.float32([0, c0]), dq[list(tri)] - off)
            warped = cv2.warpAffine(src, A, (x1 - x0, y1 - y0), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
            mask = np.zeros((y1 - y0, x1 - x0), np.uint8)
            pts = np.int32(np.round((dq[list(tri)] - off) * 16))
            cv2.fillConvexPoly(mask, pts, 1, cv2.LINE_8, 4)
            cv2.polylines(mask, [pts], True, 1, 2, cv2.LINE_8, 4)       # 1 px overlap so no hairline gaps
            m = mask.astype(np.float32)[..., None]
            wm = warped * m
            reg[:] = wm + reg * (1 - wm[..., 3:4])


def to_rgb8(img):
    a = img[..., 3:4]
    rgb = img[..., :3] + (1 - a) * 0  # composite on black (bg is opaque anyway)
    return (np.clip(rgb, 0, 1) * 255 + 0.5).astype(np.uint8)


def open_joint(img, joint_xy, toward, radius, band=11, dark=95):
    """Erase the outline 'cap' at a joint end so the part blends into the piece under it.
    joint_xy: joint in image px; toward: unit vector pointing out of the part at that end."""
    a = img[..., 3] > 30
    dist = cv2.distanceTransform(a.astype(np.uint8), cv2.DIST_L2, 5)
    blur = cv2.GaussianBlur(img[..., 3].astype(np.float32), (0, 0), 4)
    gy, gx = np.gradient(blur)
    n = np.stack([-gx, -gy], -1)
    n /= np.linalg.norm(n, axis=-1, keepdims=True) + 1e-6
    t = np.asarray(toward, float)
    t /= np.linalg.norm(t)
    yy, xx = np.mgrid[0:img.shape[0], 0:img.shape[1]]
    near = (xx - joint_xy[0]) ** 2 + (yy - joint_xy[1]) ** 2 < radius ** 2
    facing = (n[..., 0] * t[0] + n[..., 1] * t[1]) > 0.45
    lum = img[..., :3].astype(np.float32).mean(-1)
    cap = a & near & facing & (dist < band)
    out = img.copy()
    # remove the cap band entirely (outline + its anti-aliased rim)
    out[cap, 3] = 0
    # soften what is left at the new open edge
    al = out[..., 3].astype(np.float32)
    soft = cv2.GaussianBlur(al, (0, 0), 0.8)
    edge = near & a
    out[..., 3] = np.where(edge, np.minimum(al, soft), al).astype(np.uint8)
    return out
