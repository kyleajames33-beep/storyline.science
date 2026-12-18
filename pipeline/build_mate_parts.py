#!/usr/bin/env python3
"""Cut Mate's separated parts (19 Dec 2026) out of the Gemini "exact edit" drawings.

Sources (assets/kits/mate-crater/parts-src/, each one an edit of the same master drawing on flat pink):
  head-bald, head-leafA..E, head-flowers   (crop: master x 0..1024, y 0..768)
  arms-none, arms-pencil, arms-notebook     (crop: master x 128..896, y 500..1076)

Each part = what changed between "only this part" and "no parts", keyed off the pink, saved as a full-frame
RGBA layer on the hi-res grid of its crop. Also writes bald versions of the master, plate and face variants
(leaves and flowers replaced by the bare head) so the leaves can ride on their own bones.

  python3 pipeline/build_mate_parts.py        -> assets/kits/mate-crater/parts/*.png + parts.json + check sheet
"""
import json
import os

import cv2
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KIT = os.path.join(ROOT, 'assets', 'kits', 'mate-crater')
SRC = os.path.join(KIT, 'parts-src')
OUT = os.path.join(KIT, 'parts')
os.makedirs(OUT, exist_ok=True)
GW, GH = 1152, 864
HEAD = dict(scale=1.125, off=(0, 0))          # grid px = (master px - off) * scale
ARMS = dict(scale=1.5, off=(128, 500))


# hand-drawn fences (hi-res arms grid) so the trunk's own redraw noise stays out of the arm layers
ARM_CLIP = {
    'armP': [(230, 140), (480, 140), (520, 300), (640, 290), (640, 380), (420, 700), (300, 700), (230, 420)],
    'armN': [(295, 365), (535, 365), (560, 380), (586, 397), (602, 460), (648, 532), (686, 552), (688, 400), (700, 375), (730, 380),
             (780, 480), (860, 670), (870, 715), (840, 732), (760, 705), (670, 625), (640, 612), (598, 600), (572, 600), (560, 612), (500, 612), (380, 572),
             (295, 435)],
}


# where the notebook forearm crosses the trunk (same skin colour, so the difference cannot find it)
ARM_FORCE = {'armN': [(588, 472), (596, 474), (610, 494), (626, 509), (634, 536), (644, 560), (669, 584), (703, 604),
                      (770, 638), (770, 697), (700, 664), (673, 647), (656, 631), (637, 611), (610, 597), (585, 596),
                      (585, 540)]}
ARM_BAND = {'armN': (596, 440, 692, 720)}       # over the trunk only the fenced forearm counts


def aligned(name, base, mask):
    """Gemini drawing resampled so it sits exactly on the crop we sent (hi-res grid, BGR float32)."""
    g = cv2.imread(os.path.join(SRC, name + '.jpg'))
    small = cv2.resize(g, (base.shape[1], base.shape[0]), interpolation=cv2.INTER_AREA)
    gray = lambda im: cv2.cvtColor(im, cv2.COLOR_BGR2GRAY).astype(np.float32) / 255
    W = np.float32([[1, 0, 0], [0, 1, 0]])
    cc, W = cv2.findTransformECC(gray(base), gray(small), W, cv2.MOTION_AFFINE,
                                 (cv2.TERM_CRITERIA_EPS | cv2.TERM_CRITERIA_COUNT, 300, 1e-7), mask, 5)
    k = g.shape[1] / base.shape[1]
    Wn = W.copy()
    Wn[:, 2] *= k
    out = cv2.warpAffine(g, Wn, (g.shape[1], g.shape[0]), flags=cv2.INTER_CUBIC | cv2.WARP_INVERSE_MAP,
                         borderMode=cv2.BORDER_REPLICATE)
    return out.astype(np.float32), float(np.hypot(W[0, 2], W[1, 2]))


def key(img, bg):
    """alpha from distance to the pink; enclosed areas made solid (the pencil's eraser is pink too)."""
    d = np.linalg.norm(img - bg, axis=-1)
    a = np.clip((d - 26) / 60, 0, 1)
    a = a * a * (3 - 2 * a)
    solid = (a > 0.5).astype(np.uint8)
    ff = np.pad(solid, 1)
    cv2.floodFill(ff, None, (0, 0), 2)
    holes = (ff[1:-1, 1:-1] == 0).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(holes, 8)
    for i in range(1, n):                     # an enclosed patch that is not really background (eraser) -> solid
        if np.median(d[lab == i]) > 16:
            a[lab == i] = 1.0
    return a.astype(np.float32)


def layer(only, none, bg, grow=2, thr=30, extra=None, force=None, band=None):
    """RGBA uint8 layer: the pixels of `only` that are not in `none`."""
    d = np.abs(cv2.GaussianBlur(only, (0, 0), 0.8) - cv2.GaussianBlur(none, (0, 0), 0.8)).max(-1)
    m = (d > thr).astype(np.uint8)
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    n, lab, st, _ = cv2.connectedComponentsWithStats(m, 8)
    big = 1 + int(np.argmax(st[1:, cv2.CC_STAT_AREA]))
    near = cv2.dilate((lab == big).astype(np.uint8), np.ones((31, 31), np.uint8)) > 0
    keep = np.zeros_like(m)
    for i in range(1, n):
        if st[i, cv2.CC_STAT_AREA] > 260 and (near & (lab == i)).any():
            keep |= (lab == i).astype(np.uint8)
    if extra is not None:
        keep = keep & extra
    keep = cv2.morphologyEx(keep, cv2.MORPH_CLOSE, np.ones((11, 11), np.uint8))
    ff = np.pad(keep, 1)
    cv2.floodFill(ff, None, (0, 0), 2)
    zone = (ff[1:-1, 1:-1] != 2)
    if force is not None:
        zone = zone | (force > 0)
    if band is not None:
        x0, y0, x1, y1 = band
        zone[y0:y1, x0:x1] = force[y0:y1, x0:x1] > 0
    a_only, a_none = key(only, bg), key(none, bg)
    ring = (cv2.dilate(zone.astype(np.uint8), np.ones((2 * grow + 1,) * 2, np.uint8)) > 0) & (a_none < 0.3)
    z = (zone | ring).astype(np.float32)
    z = np.minimum(z, cv2.GaussianBlur(z, (0, 0), 0.7) * 1.6).clip(0, 1)
    a = (a_only * z)[..., None]
    col = np.where(a > 0.02, (only - (1 - a_only[..., None]) * bg) / np.maximum(a_only[..., None], 0.02), only)
    out = np.dstack([np.clip(col, 0, 255), a * 255]).astype(np.uint8)
    return out, zone


def whole_layer(g, ref, zone):
    """a part drawn alone on pink: line it up with the in-place version (ref) and key it straight off the pink"""
    gray = lambda im: cv2.cvtColor(np.clip(im, 0, 255).astype(np.uint8), cv2.COLOR_BGR2GRAY).astype(np.float32) / 255
    m = cv2.erode(zone.astype(np.uint8), np.ones((5, 5), np.uint8)) * 255
    W = np.float32([[1, 0, 0], [0, 1, 0]])
    cc, W = cv2.findTransformECC(gray(ref), gray(g), W, cv2.MOTION_AFFINE,
                                 (cv2.TERM_CRITERIA_EPS | cv2.TERM_CRITERIA_COUNT, 300, 1e-7), m, 5)
    al = cv2.warpAffine(g, W, (g.shape[1], g.shape[0]), flags=cv2.INTER_CUBIC | cv2.WARP_INVERSE_MAP,
                        borderMode=cv2.BORDER_REPLICATE).astype(np.float32)
    bg = np.median(al[:60, :60].reshape(-1, 3), axis=0)
    a = key(al, bg)
    near = cv2.dilate(zone.astype(np.uint8), np.ones((81, 81), np.uint8)) > 0
    n, lab, st, _ = cv2.connectedComponentsWithStats(((a > 0.5) & near).astype(np.uint8), 8)
    big = 1 + int(np.argmax(st[1:, cv2.CC_STAT_AREA]))
    keep = cv2.dilate((lab == big).astype(np.uint8), np.ones((5, 5), np.uint8)) > 0
    a = a * keep
    col = np.where(a[..., None] > 0.02, (al - (1 - a[..., None]) * bg) / np.maximum(a[..., None], 0.02), al)
    print('whole part lined up, shift', np.round(W[:, 2], 2).tolist(), 'cc', round(cc, 3))
    return np.dstack([np.clip(col, 0, 255), a * 255]).astype(np.uint8)


def to_master(lay, grid, size=(1024, 1536)):
    s, (ox, oy) = grid['scale'], grid['off']
    M = np.float32([[1 / s, 0, ox], [0, 1 / s, oy]])
    pm = lay.astype(np.float32)
    pm[..., :3] *= pm[..., 3:4] / 255
    w = cv2.warpAffine(pm, M, size, flags=cv2.INTER_AREA)
    a = w[..., 3:4]
    w[..., :3] = np.where(a > 0, w[..., :3] / np.maximum(a, 1e-3) * 255, 0)
    return np.clip(w, 0, 255).astype(np.uint8)


def main():
    hb = cv2.imread(os.path.join(SRC, 'head-base-sent.png'))
    ab = cv2.imread(os.path.join(SRC, 'arms-base-sent.png'))
    mh = np.zeros(hb.shape[:2], np.uint8)
    mh[330:768, 250:680] = 255
    ma = np.zeros(ab.shape[:2], np.uint8)
    ma[0:768, 480:660] = 255
    ma[640:768, 250:700] = 255
    info = {'grids': {'head': HEAD, 'arms': ARMS}, 'parts': {}, 'shift_px': {}}

    bald, sh = aligned('head-bald', hb, mh)
    info['shift_px']['head-bald'] = round(sh, 2)
    bg_h = np.median(bald[764:, 1052:].reshape(-1, 3), axis=0)
    zones = np.zeros((GH, GW), bool)
    for nm in ('leafA', 'leafB', 'leafC', 'leafD', 'leafE', 'flowers'):
        im, sh = aligned('head-' + nm, hb, mh)
        info['shift_px']['head-' + nm] = round(sh, 2)
        lay, zone = layer(im, bald, bg_h)
        zones |= zone
        whole = os.path.join(SRC, f'head-{nm}-whole.jpg')
        if os.path.exists(whole):                 # the same leaf redrawn with the head removed (nothing hidden behind it)
            lay = whole_layer(cv2.imread(whole), im, zone)
        cv2.imwrite(os.path.join(OUT, nm + '.png'), lay)
        ys, xs = np.where(lay[..., 3] > 40)
        info['parts'][nm] = {'file': nm + '.png', 'grid': 'head', 'bbox': [int(xs.min()), int(ys.min()), int(xs.max()), int(ys.max())]}

    none, sh = aligned('arms-none', ab, ma)
    info['shift_px']['arms-none'] = round(sh, 2)
    bg_a = np.median(none[300:500, 0:80].reshape(-1, 3), axis=0)
    for nm, src in (('armP', 'arms-pencil'), ('armN', 'arms-notebook')):
        im, sh = aligned(src, ab, ma)
        info['shift_px'][src] = round(sh, 2)
        clip = np.zeros((GH, GW), np.uint8)
        cv2.fillPoly(clip, [np.int32(ARM_CLIP[nm])], 1)
        force = np.zeros((GH, GW), np.uint8)
        if nm in ARM_FORCE:
            cv2.fillPoly(force, [np.int32(ARM_FORCE[nm])], 1)
        lay, zone = layer(im, none, bg_a, thr=26, extra=clip, force=force, band=ARM_BAND.get(nm))
        if nm == 'armP':                        # skin stub that tucks in behind the trunk at the shoulder
            stub = np.zeros((GH, GW), np.uint8)
            cv2.circle(stub, (622, 330), 24, 1, -1, cv2.LINE_AA)
            skin = np.median(lay[(lay[..., 3] > 250) & (lay[..., 2] > 190) & (lay[..., 0] < 130)][:, :3], axis=0)
            new = (stub > 0) & (lay[..., 3] < 128)
            lay[new, :3] = skin
            lay[new, 3] = 255
        cv2.imwrite(os.path.join(OUT, nm + '.png'), lay)
        ys, xs = np.where(lay[..., 3] > 40)
        info['parts'][nm] = {'file': nm + '.png', 'grid': 'arms', 'bbox': [int(xs.min()), int(ys.min()), int(xs.max()), int(ys.max())]}

    # bald master / plate / face variants: the leaf area swapped for the bare head
    a_b = key(bald, bg_h)
    bald_rgba = np.dstack([np.where(a_b[..., None] > 0.02, (bald - (1 - a_b[..., None]) * bg_h) / np.maximum(a_b[..., None], 0.02), bald).clip(0, 255),
                           a_b * 255]).astype(np.uint8)
    bald_m = to_master(bald_rgba, HEAD)                                   # BGRA on the master canvas
    master = cv2.imread(os.path.join(KIT, 'master.png'), cv2.IMREAD_UNCHANGED)
    mz = cv2.warpAffine(zones.astype(np.float32), np.float32([[1 / 1.125, 0, 0], [0, 1 / 1.125, 0]]), (1024, 1536)) > 0.2
    d = np.abs(master.astype(np.int16) - bald_m.astype(np.int16)).max(-1) > 60
    d[768:] = False
    d = cv2.morphologyEx(d.astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    n, lab, st, _ = cv2.connectedComponentsWithStats(d, 8)
    seed = cv2.dilate(mz.astype(np.uint8), np.ones((9, 9), np.uint8)) > 0
    zall = seed.copy()
    for i in range(1, n):
        if (seed & (lab == i)).any():
            zall |= lab == i
    zall[:345, 780:] = True                                              # the old smoke wisp
    zall = cv2.dilate(zall.astype(np.uint8), np.ones((7, 7), np.uint8)).astype(np.float32)
    zall[760:] = 0
    w = cv2.GaussianBlur(zall, (0, 0), 1.2)[..., None]
    for f in ['master.png', 'plate.png'] + [x for x in sorted(os.listdir(KIT)) if x.startswith('M') and x.endswith('.png')]:
        im = cv2.imread(os.path.join(KIT, f), cv2.IMREAD_UNCHANGED).astype(np.float32)
        pa, pb = im.copy(), bald_m.astype(np.float32)
        pa[..., :3] *= pa[..., 3:4] / 255
        pb[..., :3] *= pb[..., 3:4] / 255
        o = pa * (1 - w) + pb * w
        al = o[..., 3:4]
        o[..., :3] = np.where(al > 0, o[..., :3] / np.maximum(al, 1e-3) * 255, 0)
        cv2.imwrite(os.path.join(OUT, 'bald-' + f), np.clip(o, 0, 255).astype(np.uint8))
    json.dump(info, open(os.path.join(OUT, 'parts.json'), 'w'), indent=1)
    print(json.dumps(info['shift_px']))

    # check sheet: every layer over grey, plus the bald master
    tiles = []
    for nm in ('leafA', 'leafB', 'leafC', 'leafD', 'leafE', 'flowers', 'armP', 'armN'):
        lay = cv2.imread(os.path.join(OUT, nm + '.png'), cv2.IMREAD_UNCHANGED).astype(np.float32)
        a = lay[..., 3:4] / 255
        chk = np.full((GH, GW, 3), (150, 150, 150), np.float32)
        t = (lay[..., :3] * a + chk * (1 - a)).astype(np.uint8)
        cv2.putText(t, nm, (20, 50), 0, 1.5, (0, 0, 0), 3)
        tiles.append(cv2.resize(t, (576, 432), interpolation=cv2.INTER_AREA))
    bm = cv2.imread(os.path.join(OUT, 'bald-master.png'), cv2.IMREAD_UNCHANGED).astype(np.float32)[:768]
    a = bm[..., 3:4] / 255
    t = (bm[..., :3] * a + 150 * (1 - a)).astype(np.uint8)
    tiles.append(cv2.resize(t, (576, 432), interpolation=cv2.INTER_AREA))
    while len(tiles) % 3:
        tiles.append(np.full((432, 576, 3), 150, np.uint8))
    rows = [np.hstack(tiles[i:i + 3]) for i in range(0, len(tiles), 3)]
    cv2.imwrite(os.path.join(ROOT, 'out', 'mate_parts_check.jpg'), np.vstack(rows), [cv2.IMWRITE_JPEG_QUALITY, 88])


if __name__ == '__main__':
    main()
