# Motion library: cut a ChatGPT action sheet (a grid of frames, one character drawn N times) into clean, aligned frames.
# - background: transparent PNG, flat green (#00FF00) or any flat colour (read from the cell borders)
# - edges: colour-decontaminated so no light halo (same method as scripts/decontaminate.py)
# - alignment: every frame is lined up on the planted feet (soles at the same height, lower-legs centred), so the
#   character doesn't jitter; the body is free to move above that
# - output: public/motion/<who>/<action>/f01.png ... + an entry in src/motion-library.json
# usage: python3 scripts/cut_action.py <sheet.png> <who> <action> [cols rows] [--view 34R] [--loop] [--anchor feet|none]
import sys, os, json, argparse
import numpy as np, cv2
from PIL import Image

ap = argparse.ArgumentParser()
ap.add_argument('sheet'); ap.add_argument('who'); ap.add_argument('action')
ap.add_argument('cols', nargs='?', type=int, default=4); ap.add_argument('rows', nargs='?', type=int, default=3)
ap.add_argument('--view', default='34R'); ap.add_argument('--loop', action='store_true')
ap.add_argument('--anchor', default='feet'); ap.add_argument('--count', type=int, default=0)
a = ap.parse_args()

src = np.array(Image.open(a.sheet).convert('RGBA')).astype(np.float32)
H, W = src.shape[:2]
transparent = (src[..., 3] < 250).mean() > 0.2

def mask_and_colour(cell):
    """alpha (0..1) and decontaminated RGB for one cell"""
    rgb, al = cell[..., :3], cell[..., 3] / 255
    if transparent:
        return al, rgb
    border = np.concatenate([rgb[:4].reshape(-1, 3), rgb[-4:].reshape(-1, 3), rgb[:, :4].reshape(-1, 3), rgb[:, -4:].reshape(-1, 3)])
    B = np.median(border, axis=0)
    green = B[1] > 150 and B[0] < 120 and B[2] < 120
    if green:  # chroma key: how much greener than the other channels is this pixel
        g = rgb[..., 1] - np.maximum(rgb[..., 0], rgb[..., 2])
        alpha = np.clip(1 - (g - 25) / 90, 0, 1)
    else:
        d = np.linalg.norm(rgb - B, axis=2)
        alpha = np.clip((d - 18) / 70, 0, 1)
    # keep the character: largest blob(s), fill holes that aren't background-coloured
    solid = (alpha > 0.5).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(solid, connectivity=8)
    if n > 1:
        big = 1 + np.argmax(st[1:, cv2.CC_STAT_AREA])
        keep = np.zeros_like(solid)
        for i in range(1, n):
            x, y, w, h, area = st[i]
            edge = x <= 2 or x + w >= solid.shape[1] - 2   # a fragment of the neighbouring frame
            if i == big or (area > st[big, cv2.CC_STAT_AREA] * 0.02 and not (edge and area < st[big, cv2.CC_STAT_AREA] * 0.2)): keep[lab == i] = 1
        alpha = alpha * cv2.dilate(keep, np.ones((5, 5), np.uint8))
    F = rgb.copy()
    m = (alpha > 0.03) & (alpha < 0.97)
    F[m] = (rgb[m] - (1 - alpha[m, None]) * B) / alpha[m, None]
    if green:  # kill green spill on the edges
        F[..., 1] = np.minimum(F[..., 1], np.maximum(F[..., 0], F[..., 2]) + 12)
    return alpha, np.clip(F, 0, 255)

cw, ch = W / a.cols, H / a.rows
cells = []
for r in range(a.rows):
    for c in range(a.cols):
        cell = src[int(r * ch):int((r + 1) * ch), int(c * cw):int((c + 1) * cw)]
        al, F = mask_and_colour(cell)
        if (al > 0.5).sum() < 500: continue  # empty cell
        cells.append((al, F))
if a.count: cells = cells[:a.count]

# feet anchor: soles = lowest solid row; x = centre of the lowest 12% of the figure (the planted boots)
def anchor(al):
    ys, xs = np.nonzero(al > 0.5)
    top, sole = ys.min(), ys.max()
    low = ys > sole - 0.12 * (sole - top)
    return float(np.median(xs[low])), float(sole), float(sole - top)
anc = [anchor(al) for al, _ in cells]
hmax = max(x[2] for x in anc)
# canvas big enough for every frame once aligned
pad = int(hmax * 0.08)
lefts = [np.nonzero((al > 0.5).any(0))[0] for al, _ in cells]
L = max(ax - l.min() for (ax, _, _), l in zip(anc, lefts)) + pad
R = max(l.max() - ax for (ax, _, _), l in zip(anc, lefts)) + pad
T = max(sy - np.nonzero((al > 0.5).any(1))[0].min() for (al, _), (_, sy, _) in zip(cells, anc)) + pad
CW, CH = int(L + R), int(T + pad // 2)
out = f'public/motion/{a.who}/{a.action}'
os.makedirs(out, exist_ok=True)
for f in os.listdir(out):
    if f.endswith('.png'): os.remove(os.path.join(out, f))
for i, ((al, F), (ax, sy, _)) in enumerate(zip(cells, anc)):
    canvas = np.zeros((CH, CW, 4), np.float32)
    ox, oy = int(round(L - ax)), int(round(T - sy))
    h, w = al.shape
    x0, y0 = max(0, ox), max(0, oy); x1, y1 = min(CW, ox + w), min(CH, oy + h)
    canvas[y0:y1, x0:x1, :3] = F[y0 - oy:y1 - oy, x0 - ox:x1 - ox]
    canvas[y0:y1, x0:x1, 3] = al[y0 - oy:y1 - oy, x0 - ox:x1 - ox] * 255
    Image.fromarray(canvas.astype(np.uint8)).save(f'{out}/f{i + 1:02d}.png')

lib_path = 'src/motion-library.json'
lib = json.load(open(lib_path)) if os.path.exists(lib_path) else {}
lib[f'{a.who}/{a.action}'] = {'who': a.who, 'action': a.action, 'view': a.view, 'frames': len(cells), 'w': CW, 'h': CH,
                              'footX': L, 'footY': T, 'figureH': hmax, 'loop': a.loop, 'sheet': os.path.basename(a.sheet)}
json.dump(lib, open(lib_path, 'w'), indent=1)
print(f'{a.who}/{a.action}: {len(cells)} frames, canvas {CW}x{CH}, transparent={transparent}')
