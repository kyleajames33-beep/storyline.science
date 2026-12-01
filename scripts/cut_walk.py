# Cut a walk/pose sheet into separate drawings aligned on the torso (x) and the soles (y), then trace each to SVG.
# usage: python3 scripts/cut_walk.py <sheet.png> <name> <count> [rows]
import numpy as np, vtracer, json, sys, os
from PIL import Image
from scipy import ndimage
sheet, name, count = sys.argv[1], sys.argv[2], int(sys.argv[3]); rows = int(sys.argv[4]) if len(sys.argv) > 4 else 2
align = sys.argv[5] if len(sys.argv) > 5 else 'feet'  # 'feet' (torso x, soles y) or 'nose' (rightmost point, e.g. a beak tip)
im = np.array(Image.open(sheet).convert('RGB')).astype(int)
# drop letterbox bands (near-white rows/columns at the edges)
white = (im.min(axis=2) > 245)
keep_r = np.nonzero(white.mean(axis=1) < 0.9)[0]; keep_c = np.nonzero(white.mean(axis=0) < 0.9)[0]
im = im[keep_r[0] + 4:keep_r[-1] - 3, keep_c[0] + 4:keep_c[-1] - 3]
H, W, _ = im.shape
border = np.concatenate([im[0], im[-1], im[:, 0], im[:, -1]]); bg = np.median(border, axis=0)
dist = np.abs(im - bg).sum(axis=2)
raw = ndimage.binary_closing(dist > 70, iterations=2); fg = ndimage.binary_fill_holes(raw)
# reopen enclosed gaps that are really background (e.g. the space between legs), keep small/coloured holes (eyes, socks)
hl, hn = ndimage.label(fg & ~raw)
for j in range(1, hn + 1):
    m = hl == j
    if m.sum() > 300 and dist[m].mean() < 40: fg[m] = False
lab, n = ndimage.label(fg); sizes = ndimage.sum(fg, lab, range(1, n + 1))
big = [i + 1 for i in np.argsort(sizes)[::-1][:count]]
cents = {i: ndimage.center_of_mass(lab == i) for i in big}
order = sorted(big, key=lambda i: (int(cents[i][0] * rows // H), cents[i][1]))
figs = []
for li in order:
    fig = lab == li; ys, xs = np.nonzero(fig)
    top, sole = ys.min(), ys.max(); h = sole - top
    band = (ys > top + 0.25 * h) & (ys < top + 0.55 * h)
    if align == 'nose':
        tip = xs.max(); near = xs > tip - 6
        figs.append((fig, ys, xs, int(ys[near].mean()), float(tip), h, xs.min(), xs.max()))
    else:
        figs.append((fig, ys, xs, sole, xs[band].mean(), h, xs.min(), xs.max()))
maxh = max(f[5] for f in figs); maxw = max(max(f[7] - f[4], f[4] - f[6]) for f in figs)
OUT_W, OUT_H = int(2 * maxw + 40), int(maxh + 40); GROUND, CX = OUT_H - 20, OUT_W // 2
if align == 'nose':
    up = max(f[3] - f[1].min() for f in figs); dn = max(f[1].max() - f[3] for f in figs); left = max(f[4] - f[6] for f in figs)
    OUT_W, OUT_H = int(left + 40), int(up + dn + 40); GROUND, CX = int(up + 20), int(left + 20)
os.makedirs(f'docs/concepts/{name}', exist_ok=True); os.makedirs(f'public/rig/{name}', exist_ok=True)
info = []
for k, (fig, ys, xs, sole, sx, h, x0, x1) in enumerate(figs):
    out = np.zeros((OUT_H, OUT_W, 4), np.uint8)
    dx, dy = int(round(CX - sx)), GROUND - sole
    ty, tx = ys + dy, xs + dx
    ok = (ty >= 0) & (ty < OUT_H) & (tx >= 0) & (tx < OUT_W)
    out[ty[ok], tx[ok], :3] = im[ys[ok], xs[ok]].astype(np.uint8); out[ty[ok], tx[ok], 3] = 255
    p = f'docs/concepts/{name}/w{k}.png'; Image.fromarray(out, 'RGBA').save(p)
    cfg = vtracer.Config()
    for key, v in dict(hierarchical='stacked', mode='spline', filter_speckle=4, color_precision=6, layer_difference=14, corner_threshold=60, length_threshold=4.0, max_iterations=10, splice_threshold=45, path_precision=2).items(): setattr(cfg, key, v)
    cfg.convert_file(p, f'public/rig/{name}/w{k}.svg')
    info.append(dict(k=k, height=int(h), clipped=int((~ok).sum())))
json.dump({'w': OUT_W, 'h': OUT_H, 'ground': GROUND, 'cx': CX, 'frames': info}, open(f'src/rig-{name}.json', 'w'), indent=1)
print(name, OUT_W, OUT_H, info)
