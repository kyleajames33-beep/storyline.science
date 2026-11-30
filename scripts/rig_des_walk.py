# Cut Des's 8-frame walk sheet into aligned frames (same ground line, torso centred) and trace each.
import numpy as np, vtracer, json
from PIL import Image
from scipy import ndimage
im = np.array(Image.open('docs/concepts/des-walk-sheet.png').convert('RGB')).astype(int)
H, W, _ = im.shape
border = np.concatenate([im[0], im[-1], im[:, 0], im[:, -1]]); bg = np.median(border, axis=0)
CW, CH = W // 4, H // 2
OUT_W, OUT_H, GROUND, CX = 760, 700, 680, 380
info = []
dist = np.abs(im - bg).sum(axis=2)
fg_all = dist > 70
dark = im.mean(axis=2) < 140
# ground lines: one per row of frames, the widest dark row in each half
gys = []
for r in range(2):
    rows = dark[r * CH + CH // 2:(r + 1) * CH].sum(axis=1); gys.append(r * CH + CH // 2 + int(np.argmax(rows)))
for gy in gys: fg_all[gy - 4:gy + 5] = False
fg_all = ndimage.binary_closing(fg_all, iterations=2); fg_all = ndimage.binary_fill_holes(fg_all)
lab, n = ndimage.label(fg_all); sizes = ndimage.sum(fg_all, lab, range(1, n + 1))
big = [i + 1 for i in np.argsort(sizes)[::-1][:8]]
cents = {i: ndimage.center_of_mass(lab == i) for i in big}
order = sorted(big, key=lambda i: (int(cents[i][0] > H / 2), cents[i][1]))
for k, li in enumerate(order):
    fig = lab == li
    gy = gys[int(cents[li][0] > H / 2)]
    fig[gy - 4:gy + 1] |= ndimage.binary_dilation(fig, iterations=6)[gy - 4:gy + 1] & (dist[gy - 4:gy + 1] > 70)
    shirt = fig & (np.abs(im[..., 0] - im[..., 2]) < 35) & (im[..., 2] > 100) & (im[..., 2] < 190) & (im[..., 1] < im[..., 2] + 5)
    sx = np.nonzero(shirt)[1].mean()
    out = np.zeros((OUT_H, OUT_W, 4), np.uint8)
    dx, dy = int(round(CX - sx)), GROUND - gy
    ys, xs = np.nonzero(fig)
    ty, tx = ys + dy, xs + dx
    ok = (ty >= 0) & (ty < OUT_H) & (tx >= 0) & (tx < OUT_W)
    out[ty[ok], tx[ok], :3] = im[ys[ok], xs[ok]].astype(np.uint8); out[ty[ok], tx[ok], 3] = 255
    p = f'docs/concepts/des-walk/w{k}.png'; Image.fromarray(out, 'RGBA').save(p)
    cfg = vtracer.Config()
    for key, v in dict(hierarchical='stacked', mode='spline', filter_speckle=4, color_precision=6, layer_difference=14, corner_threshold=60, length_threshold=4.0, max_iterations=10, splice_threshold=45, path_precision=2).items(): setattr(cfg, key, v)
    cfg.convert_file(p, f'public/rig/des/walk/w{k}.svg')
    print(k, 'ground', gy, 'shirtX', round(float(sx), 1), 'clipped', int((~ok).sum()))
json.dump({'w': OUT_W, 'h': OUT_H, 'ground': GROUND, 'cx': CX}, open('src/desWalk.json', 'w'))
