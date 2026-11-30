# Cut every separate drawing out of a sheet (background removed, gaps between legs etc. kept open), in reading order.
# usage: python3 scripts/cut_parts.py <sheet.png> <outdir> <count> <rows>
import numpy as np, sys, os
from PIL import Image, ImageDraw
from scipy import ndimage
sheet, out, count, rows = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
im = np.array(Image.open(sheet).convert('RGB')).astype(int); H, W, _ = im.shape
bg = np.median(np.concatenate([im[0], im[-1], im[:, 0], im[:, -1]]), axis=0)
dist = np.abs(im - bg).sum(axis=2)
raw = ndimage.binary_closing(dist > 50, iterations=2); fg = ndimage.binary_fill_holes(raw)
hl, hn = ndimage.label(fg & ~raw)
for j in range(1, hn + 1):
    m = hl == j
    if m.sum() > 300 and dist[m].mean() < 35: fg[m] = False
lab, n = ndimage.label(fg); sizes = ndimage.sum(fg, lab, range(1, n + 1)); objs = ndimage.find_objects(lab)
big = [i + 1 for i in np.argsort(sizes)[::-1][:count]]
cy = {i: (objs[i - 1][0].start + objs[i - 1][0].stop) / 2 for i in big}
order = sorted(big, key=lambda i: (int(cy[i] * rows // H) if rows > 0 else 0, objs[i - 1][1].start))
os.makedirs(out, exist_ok=True)
prev = Image.fromarray(im.astype(np.uint8)); d = ImageDraw.Draw(prev)
for k, i in enumerate(order):
    s = objs[i - 1]; y0, y1, x0, x1 = s[0].start, s[0].stop, s[1].start, s[1].stop
    m = (lab == i)[y0:y1, x0:x1]
    rgba = np.zeros((y1 - y0, x1 - x0, 4), np.uint8); rgba[..., :3] = im[y0:y1, x0:x1]; rgba[..., 3] = m * 255
    Image.fromarray(rgba).save(f'{out}/p{k:02d}.png'); d.text((x0 + 4, y0 + 4), str(k), fill=(255, 0, 0)); print(k, x0, y0, x1 - x0, y1 - y0)
prev.save(f'{out}/_index.png')
