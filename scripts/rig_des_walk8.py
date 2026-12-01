# Cut Des's 8-drawing walk sheet (v2, legs alternate) into frames aligned on the shirt (x) and the soles (y), then trace.
import numpy as np, vtracer, json
from PIL import Image
from scipy import ndimage
im = np.array(Image.open('docs/concepts/des-walk8-sheet.png').convert('RGB')).astype(int)
H, W, _ = im.shape
border = np.concatenate([im[0], im[-1], im[:, 0], im[:, -1]]); bg = np.median(border, axis=0)
OUT_W, OUT_H, GROUND, CX = 760, 700, 680, 380
dist = np.abs(im - bg).sum(axis=2)
fg = ndimage.binary_closing(dist > 70, iterations=2); fg = ndimage.binary_fill_holes(fg)
lab, n = ndimage.label(fg); sizes = ndimage.sum(fg, lab, range(1, n + 1))
big = [i + 1 for i in np.argsort(sizes)[::-1][:8]]
cents = {i: ndimage.center_of_mass(lab == i) for i in big}
order = sorted(big, key=lambda i: (int(cents[i][0] > H / 2), cents[i][1]))
info = []
for k, li in enumerate(order):
    fig = lab == li
    ys, xs = np.nonzero(fig)
    sole = ys.max()
    shirt = fig & (np.abs(im[..., 0] - im[..., 2]) < 45) & (im[..., 2] > 90) & (im[..., 2] < 190) & (im[..., 1] < im[..., 2] + 5)
    sx = np.nonzero(shirt)[1].mean()
    # stride: spread of the bottom 30 px (both boots on the ground in contact drawings)
    bot = xs[ys > sole - 30]
    out = np.zeros((OUT_H, OUT_W, 4), np.uint8)
    dx, dy = int(round(CX - sx)), GROUND - sole
    ty, tx = ys + dy, xs + dx
    ok = (ty >= 0) & (ty < OUT_H) & (tx >= 0) & (tx < OUT_W)
    out[ty[ok], tx[ok], :3] = im[ys[ok], xs[ok]].astype(np.uint8); out[ty[ok], tx[ok], 3] = 255
    p = f'docs/concepts/des-walk8/w{k}.png'; Image.fromarray(out, 'RGBA').save(p)
    cfg = vtracer.Config()
    for key, v in dict(hierarchical='stacked', mode='spline', filter_speckle=4, color_precision=6, layer_difference=14, corner_threshold=60, length_threshold=4.0, max_iterations=10, splice_threshold=45, path_precision=2).items(): setattr(cfg, key, v)
    cfg.convert_file(p, f'public/rig/des/walk8/w{k}.svg')
    top = ys.min() + dy
    info.append(dict(k=k, sole=int(sole), shirtX=round(float(sx), 1), feetSpan=int(bot.max() - bot.min()), headTop=int(top), clipped=int((~ok).sum())))
    print(info[-1])
json.dump({'w': OUT_W, 'h': OUT_H, 'ground': GROUND, 'cx': CX, 'frames': info}, open('src/desWalk8.json', 'w'), indent=1)
