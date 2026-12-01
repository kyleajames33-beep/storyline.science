# Build Des's lip-sync heads: one base head (m0) with only the mouth area swapped in from each mouth drawing,
# after aligning each drawing to the base on the stable upper face (brows, eyes, nose). Same for a blink (eyes area).
import numpy as np, cv2
from PIL import Image
from scipy import ndimage
D = 'docs/concepts/des-heads'
def load(p):
    a = np.array(Image.open(p).convert('RGBA')).astype(np.float32)
    rgb = a[..., :3]; bg = np.median(np.concatenate([rgb[0], rgb[-1]]), axis=0)
    fg = np.abs(rgb - bg).sum(axis=2) > 60
    fg = ndimage.binary_fill_holes(ndimage.binary_closing(fg, iterations=2))
    lab, n = ndimage.label(fg)
    if n > 1:
        sizes = ndimage.sum(fg, lab, range(1, n + 1)); fg = lab == (np.argmax(sizes) + 1)
    a[..., 3] = fg * 255
    return a
def pad(a, H=260, W=300):
    # place the head so its alpha box is centred and its hat top sits at y=10
    ys, xs = np.nonzero(a[..., 3] > 128)
    ox = int(round(W / 2 - (xs.min() + xs.max()) / 2)); oy = 10 - ys.min()
    out = np.zeros((H, W, 4), np.float32)
    h, w = a.shape[:2]
    y0, x0 = max(0, oy), max(0, ox); sy, sx = y0 - oy, x0 - ox
    hh, ww = min(h - sy, H - y0), min(w - sx, W - x0)
    out[y0:y0 + hh, x0:x0 + ww] = a[sy:sy + hh, sx:sx + ww]; return out
def gray(a):
    rgb = a[..., :3] * (a[..., 3:] / 255) + 240 * (1 - a[..., 3:] / 255)
    return cv2.cvtColor(rgb.astype(np.uint8), cv2.COLOR_RGB2GRAY).astype(np.float32)
base = pad(load(f'{D}/m0.png'))
# the right brim was clipped where it touched the next head on the sheet: mirror the left brim across the crown's centre
ys, xs = np.nonzero(base[15:40, :, 3] > 128); axis = (xs.min() + xs.max()) / 2
for y in range(30, 130):
    for x in range(int(axis), base.shape[1]):
        mx = int(round(2 * axis - x))
        if 0 <= mx < base.shape[1] and base[y, x, 3] < 128 and base[y, mx, 3] > 128 and x > axis + 60:
            base[y, x] = base[y, mx]
H, W = base.shape[:2]
stable = np.zeros((H, W), np.uint8); stable[70:160, 90:210] = 1   # brows, eyes, nose (shifted by the pad)
def align(src):
    warp = np.eye(2, 3, dtype=np.float32)
    try:
        _, warp = cv2.findTransformECC(gray(base), gray(src), warp, cv2.MOTION_AFFINE,
                                       (cv2.TERM_CRITERIA_EPS | cv2.TERM_CRITERIA_COUNT, 300, 1e-6), stable, 5)
    except cv2.error as e:
        print('ECC failed', e)
    return cv2.warpAffine(src, warp, (W, H), flags=cv2.INTER_LINEAR + cv2.WARP_INVERSE_MAP, borderValue=0)
def ell_mask(cx, cy, rx, ry, blur):
    m = np.zeros((H, W), np.float32); cv2.ellipse(m, (cx, cy), (rx, ry), 0, 0, 360, 1, -1)
    return cv2.GaussianBlur(m, (0, 0), blur)
MOUTH = ell_mask(150, 194, 72, 54, 4)   # moustache, mouth, chin
EYES = ell_mask(150, 108, 52, 20, 3)
def blend(src, m):
    out = base.copy(); m = m[..., None]
    out[..., :3] = base[..., :3] * (1 - m) + src[..., :3] * m
    # colour where only the patch has paint (e.g. a longer open jaw)
    only = (base[..., 3:] < 10) & (src[..., 3:] > 10); out[..., :3] = np.where(only, src[..., :3], out[..., :3])
    out[..., 3:] = base[..., 3:] * (1 - m) + src[..., 3:] * m
    return out
def save(a, name, scale=3):
    im = Image.fromarray(a.clip(0, 255).astype(np.uint8), 'RGBA')
    im.resize((W * scale, H * scale), Image.LANCZOS).save(f'public/rig/des-talk/{name}.png')
# mouth drawings in row 2: 0 rest, 1 small open, 2 wide open (A), 3 teeth grin (E), 4 open O, 5 small o (U/W), 6 smile teeth, 7 closed (M/B/P)
for j in range(8):
    src = base if j == 0 else align(pad(load(f'{D}/m{j}.png')))
    save(blend(src, MOUTH), f'mouth{j}')
save(blend(align(pad(load(f'{D}/h09.png'))), EYES), 'blink')
print('done', W * 3, H * 3)
