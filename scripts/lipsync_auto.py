# Automatic lip-sync rig from a row/grid of "same head, different mouth" drawings (ChatGPT character sheets).
# Unlike lipsync.py it needs no hand-measured coordinates: it lines every head up with the first one on the
# upper face, finds the area that changes between drawings (the mouth/jaw), and swaps only that area in,
# feathered, so hair and eyes never "boil". Missing shapes are filled from the nearest one we have.
# usage: python3 scripts/lipsync_auto.py <rig-name> <rest.png> <shape>=<file.png> ...
#   shape names: rest mbp a e i o u fv l th smile laugh shout
import sys, os, json
import numpy as np, cv2
from PIL import Image

name = sys.argv[1]
items = [('rest', sys.argv[2])] + [tuple(a.split('=', 1)) for a in sys.argv[3:]]
SC = 3
PAD = 30

def load(p):
    a = np.array(Image.open(p).convert('RGBA')).astype(np.float32)
    return a
def gray(a):
    rgb = a[..., :3] * (a[..., 3:] / 255) + 245 * (1 - a[..., 3:] / 255)
    return cv2.cvtColor(rgb.astype(np.uint8), cv2.COLOR_RGB2GRAY).astype(np.float32)

base = np.pad(load(items[0][1]), ((PAD, PAD), (PAD, PAD), (0, 0)))
H, W = base.shape[:2]
ys, xs = np.nonzero(base[..., 3] > 128)
y0, y1, x0, x1 = ys.min(), ys.max(), xs.min(), xs.max()
hh = y1 - y0
stable = np.zeros((H, W), np.uint8)
stable[y0:y0 + int(hh * 0.45), x0:x1] = 1   # hair, brow, eyes: never changes between mouth drawings

def align(src):
    big = np.pad(src, ((H, H), (W, W), (0, 0)))
    tpl = gray(base)[y0:y0 + int(hh * 0.45), x0:x1]
    res = cv2.matchTemplate(gray(big), tpl, cv2.TM_CCOEFF_NORMED)
    _, _, _, (mx, my) = cv2.minMaxLoc(res)
    warp = np.array([[1, 0, mx - x0 - W], [0, 1, my - y0 - H]], np.float32)
    pre = cv2.warpAffine(src, warp, (W, H), flags=cv2.INTER_CUBIC + cv2.WARP_INVERSE_MAP, borderValue=0)
    w2 = np.eye(2, 3, dtype=np.float32)
    try:
        cc, w2 = cv2.findTransformECC(gray(base), gray(pre), w2, cv2.MOTION_AFFINE,
                                      (cv2.TERM_CRITERIA_EPS | cv2.TERM_CRITERIA_COUNT, 300, 1e-6), stable, 5)
        return cv2.warpAffine(pre, w2, (W, H), flags=cv2.INTER_CUBIC + cv2.WARP_INVERSE_MAP, borderValue=0), cc
    except cv2.error:
        return pre, 0.0

aligned = {'rest': base}
for nm, p in items[1:]:
    a, cc = align(load(p))
    aligned[nm] = a
    print(f'  {nm}: aligned, corr {cc:.3f}')

# where do the drawings differ? (lower face only)
heat = np.zeros((H, W), np.float32)
for nm, a in aligned.items():
    if nm == 'rest': continue
    d = np.abs(gray(a) - gray(base)) * (a[..., 3] > 128) * (base[..., 3] > 128)
    heat += cv2.GaussianBlur(d, (0, 0), 3)
heat[:y0 + int(hh * float(os.environ.get('MOUTH_TOP', 0.42)))] = 0
heat[y0 + int(hh * float(os.environ.get('MOUTH_BOTTOM', 0.75))):] = 0
if os.environ.get('MOUTH_X'):
    a_, b_ = map(float, os.environ['MOUTH_X'].split(','))
    heat[:, :x0 + int((x1 - x0) * a_)] = 0; heat[:, x0 + int((x1 - x0) * b_):] = 0
thr = np.percentile(heat[heat > 0], 92) if (heat > 0).any() else 1
m = (heat > thr).astype(np.uint8)
n, lab, stats, cent = cv2.connectedComponentsWithStats(m)
k = 1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA])) if n > 1 else 0
ys2, xs2 = np.nonzero(lab == k)
cx, cy = int(xs2.mean()), int(ys2.mean())
rx = int((xs2.max() - xs2.min()) / 2 * 1.25) + 8
ry = int((ys2.max() - ys2.min()) / 2 * 1.3) + 8
M = np.zeros((H, W), np.float32)
cv2.ellipse(M, (cx, cy), (rx, ry), 0, 0, 360, 1, -1)
M = cv2.GaussianBlur(M, (0, 0), max(3, rx * 0.12))[..., None]
print(f'  mouth region: centre ({cx},{cy}) radii ({rx},{ry})')

out = f'public/rig/{name}'
os.makedirs(out, exist_ok=True)
def write(nm, src):
    # match skin tone: shift the drawing's colour so the area around the mouth matches the base drawing
    src = src.copy()
    ring = (M[..., 0] > 0.05) & (src[..., 3] > 200) & (base[..., 3] > 200)
    diff = src[..., :3] - base[..., :3]
    ok = ring & (np.abs(diff).sum(axis=2) < 60)
    if ok.sum() > 50: src[..., :3] -= diff[ok].mean(axis=0)
    o = base.copy()
    w = M * (src[..., 3:] / 255)
    o[..., :3] = base[..., :3] * (1 - w) + src[..., :3] * w
    o[..., 3:] = np.maximum(base[..., 3:] * (1 - M), src[..., 3:] * M)
    Image.fromarray(o.clip(0, 255).astype(np.uint8), 'RGBA').resize((W * SC, H * SC), Image.LANCZOS).save(f'{out}/{nm}.png')
for nm, a in aligned.items():
    write(nm, a)
# fill any shape the sheet didn't draw from its nearest relative
FALLBACK = {'i': ['e', 'a'], 'l': ['e', 'a'], 'th': ['e', 'i'], 'smile': ['rest'], 'laugh': ['a', 'smile'], 'shout': ['a'],
            'fv': ['mbp'], 'u': ['o'], 'o': ['u', 'a'], 'e': ['a'], 'mbp': ['rest'], 'a': ['e']}
have = set(aligned)
for nm in ['mbp', 'a', 'e', 'i', 'o', 'u', 'fv', 'l', 'th', 'smile', 'laugh', 'shout']:
    if nm in have: continue
    for f in FALLBACK[nm]:
        if f in have:
            Image.open(f'{out}/{f}.png').save(f'{out}/{nm}.png'); break
json.dump({'w': W * SC, 'h': H * SC, 'scale': SC, 'eyes': [], 'names': sorted(have), 'lids': [], 'mouth': [cx * SC, cy * SC]}, open(f'src/rig-{name}.json', 'w'), indent=1)
print(name, 'done', W * SC, H * SC)
