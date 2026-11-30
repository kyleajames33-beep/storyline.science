# Lip-sync heads: keep ONE base drawing and swap in only the mouth area (moustache, mouth, jaw) from each mouth
# drawing, after aligning that drawing to the base on the stable upper face (brows, eyes, nose, ear).
# usage: python3 scripts/lipsync.py <config name>   (configs below; coordinates are base-image pixels)
import numpy as np, cv2, sys, os, json
from PIL import Image
CONFIGS = {
  'des-front': dict(base='docs/concepts/des-lip-front/p00.png', crop=None,
      srcs=[f'docs/concepts/des-lip-front/p{k:02d}.png' for k in range(12)],
      hat_rows=160, src_hat_rows=160, stable=(110, 85, 225, 185), mouth=(165, 235, 78, 52), eyes=[(148, 138, 15), (193, 138, 15)]),
  'des-34': dict(base='docs/concepts/des-lip-34/body.png', crop=(0, 0, 303, 215),
      srcs=[f'docs/concepts/des-lip-34/h{k:02d}.png' for k in range(12)],
      hat_rows=60, src_hat_rows=72, rest_is_base=True, stable=(95, 70, 245, 140), mouth=(188, 172, 62, 38), eyes=[(172, 106, 12)], keep_depth=9),
  'jayden-front': dict(base='docs/concepts/jayden-lip-front/p00.png', crop=None,
      srcs=[f'docs/concepts/jayden-lip-front/p{k:02d}.png' for k in range(12)],
      hat_rows=300, src_hat_rows=300, stable=(75, 105, 185, 182), mouth=(128, 210, 50, 31), eyes=[(102, 148, 16), (157, 148, 16)]),
  'jayden-34': dict(base='docs/concepts/jayden-lip-34/p00.png', crop=None,
      srcs=[f'docs/concepts/jayden-lip-34/p{k:02d}.png' for k in range(12)],
      hat_rows=300, src_hat_rows=300, stable=(120, 105, 225, 178), mouth=(194, 208, 46, 28), eyes=[(165, 148, 13), (210, 145, 10)]),
  # Mate has no mouth: whole heads swap (leaves and blossoms change), lined up on her eyes and neck.
  'mate': dict(base='docs/concepts/mate-act/p00.png', crop=None, whole=True, pad=70,
      srcs=[f'docs/concepts/mate-act/p{k:02d}.png' for k in range(12)],
      names=['neutral', 'talkA', 'talkB', 'talkC', 'blinkHalf', 'blinkClosed', 'delighted', 'confused', 'alarmed', 'thinking', 'sad', 'listening'],
      stable=(140, 105, 280, 290), mouth=(0, 0, 1, 1), eyes=[]),
  # Craig (the approved orange design, craig-2d-clean.png): mouths, then a second set that swaps only the eye area
  'craig': dict(base='docs/concepts/craig-lip/p00.png', crop=None,
      srcs=[f'docs/concepts/craig-lip/p{k:02d}.png' for k in range(8)],
      names=['rest', 'mbp', 'small', 'medium', 'wide', 'o', 'u', 'halfsmile'],
      hat_rows=297, src_hat_rows=297, stable=(160, 60, 330, 170), mouth=(278, 200, 52, 28), eyes=[(200, 100, 14), (312, 97, 10)]),
  'craig-eyes': dict(base='docs/concepts/craig-lip/p00.png', crop=None,
      srcs=[f'docs/concepts/craig-lip/p{k:02d}.png' for k in [0, 8, 9, 10, 11]],
      names=['open', 'half', 'closed', 'oneeye', 'side'],
      hat_rows=297, src_hat_rows=297, stable=(230, 110, 330, 230), mouth=(255, 98, 100, 30), eyes=[]),
  # Beryl: only the beak and throat change. Second set = the mortified (half-lidded) head with its own openings.
  'beryl': dict(base='docs/concepts/beryl-lip/p00.png', crop=None,
      srcs=[f'docs/concepts/beryl-lip/p{k:02d}.png' for k in range(8)],
      names=['closed', 'parted', 'small', 'medium', 'wide', 'tongue', 'shy', 'puffed'],
      hat_rows=310, src_hat_rows=310, stable=(40, 40, 165, 200), mouth=(252, 176, 96, 50), eyes=[(176, 122, 17), (246, 110, 11)]),
  'beryl-mort': dict(base='docs/concepts/beryl-lip/p08.png', crop=None,
      srcs=[f'docs/concepts/beryl-lip/p{k:02d}.png' for k in range(8, 12)],
      names=['closed', 'parted', 'small', 'wide'],
      hat_rows=310, src_hat_rows=310, stable=(40, 40, 165, 200), mouth=(252, 176, 96, 50), eyes=[]),
}
NAMES = ['rest', 'mbp', 'a', 'e', 'i', 'o', 'u', 'fv', 'l', 'th', 'smile', 'laugh']
name = sys.argv[1]; C = CONFIGS[name]; NAMES = C.get('names', NAMES)
def load(p):
    return np.array(Image.open(p).convert('RGBA')).astype(np.float32)
base = load(C['base'])
if C['crop']: x0, y0, x1, y1 = C['crop']; base = base[y0:y1, x0:x1]
PAD = C.get('pad', 0)
if PAD:
    base = np.pad(base, ((PAD, PAD), (PAD, PAD), (0, 0)))
    sx0_, sy0_, sx1_, sy1_ = C['stable']; C['stable'] = (sx0_ + PAD, sy0_ + PAD, sx1_ + PAD, sy1_ + PAD)
H, W = base.shape[:2]
def gray(a):
    rgb = a[..., :3] * (a[..., 3:] / 255) + 250 * (1 - a[..., 3:] / 255)
    return cv2.cvtColor(rgb.astype(np.uint8), cv2.COLOR_RGB2GRAY).astype(np.float32)
def hatbox(a, rows):
    ys, xs = np.nonzero(a[:rows, :, 3] > 128); return xs.min(), xs.max(), ys.min()
bx0, bx1, by0 = hatbox(base, C['hat_rows']) if 'hat_rows' in C else (0, 0, 0)
stable = np.zeros((H, W), np.uint8); sx0, sy0, sx1, sy1 = C['stable']; stable[sy0:sy1, sx0:sx1] = 1
def align_template(src):
    # translation from matching the base's stable patch inside the drawing, then ECC refine
    x0, y0, x1, y1 = C['stable']; tpl = gray(base)[y0:y1, x0:x1]
    big = np.pad(src, ((H, H), (W, W), (0, 0)))
    res = cv2.matchTemplate(gray(big), tpl, cv2.TM_CCOEFF_NORMED); _, _, _, (mx, my) = cv2.minMaxLoc(res)
    warp = np.array([[1, 0, mx - x0 - W], [0, 1, my - y0 - H]], np.float32)
    pre = cv2.warpAffine(src, warp, (W, H), flags=cv2.INTER_CUBIC + cv2.WARP_INVERSE_MAP, borderValue=0)
    w2 = np.eye(2, 3, dtype=np.float32)
    try:
        cc, w2 = cv2.findTransformECC(gray(base), gray(pre), w2, cv2.MOTION_EUCLIDEAN,
                                      (cv2.TERM_CRITERIA_EPS | cv2.TERM_CRITERIA_COUNT, 300, 1e-6), stable, 5)
        print('  aligned, corr %.3f' % cc)
        return cv2.warpAffine(pre, w2, (W, H), flags=cv2.INTER_CUBIC + cv2.WARP_INVERSE_MAP, borderValue=0)
    except cv2.error:
        print('  template fit only'); return pre
def align(src):
    if C.get('whole'): return align_template(src)
    rows = C['src_hat_rows']
    hx0, hx1, hy0 = hatbox(src, min(rows, src.shape[0]))
    s = (hx1 - hx0) / (bx1 - bx0)  # src pixels per base pixel
    warp = np.array([[s, 0, hx0 - s * bx0], [0, s, hy0 - s * by0]], np.float32)
    pre = cv2.warpAffine(src, warp, (W, H), flags=cv2.INTER_CUBIC + cv2.WARP_INVERSE_MAP, borderValue=0)
    w2 = np.eye(2, 3, dtype=np.float32)
    try:
        cc, w2 = cv2.findTransformECC(gray(base), gray(pre), w2, cv2.MOTION_AFFINE,
                                      (cv2.TERM_CRITERIA_EPS | cv2.TERM_CRITERIA_COUNT, 400, 1e-6), stable, 5)
        print('  aligned, corr %.3f' % cc)
    except cv2.error as e:
        print('  ECC failed, using box fit only')
        return pre
    return cv2.warpAffine(pre, w2, (W, H), flags=cv2.INTER_CUBIC + cv2.WARP_INVERSE_MAP, borderValue=0)
cx, cy, rx, ry = C['mouth']
M = np.zeros((H, W), np.float32); cv2.ellipse(M, (cx, cy), (rx, ry), 0, 0, 360, 1, -1); M = cv2.GaussianBlur(M, (0, 0), 3.5)[..., None]
out_dir = os.environ.get('LIPSYNC_OUT', f'public/rig/{name}'); os.makedirs(out_dir, exist_ok=True)
# keep base paint where the mouth drawing is empty ONLY deep inside the base silhouette (e.g. a neck the drawing
# cut off early); near the base's outline it must go, or the old jaw line shows beside the new one
deep = cv2.distanceTransform((base[..., 3] > 128).astype(np.uint8), cv2.DIST_L2, 5)[..., None] > C.get('keep_depth', 0)
SC = 3
for k, p in enumerate(C['srcs']):
    if k == 0 and C.get('rest_is_base'):
        src = base.copy()
    else:
        src = align(load(p))
    if C.get('whole'):
        Image.fromarray(src.clip(0, 255).astype(np.uint8), 'RGBA').resize((W * SC, H * SC), Image.LANCZOS).save(f'{out_dir}/{NAMES[k]}.png'); continue
    o = base.copy()
    w = M * (src[..., 3:] / 255)  # only take paint the mouth drawing actually has (its neck may end early)
    o[..., :3] = base[..., :3] * (1 - w) + src[..., :3] * w
    only = (base[..., 3:] < 10) & (src[..., 3:] > 10); o[..., :3] = np.where(only, src[..., :3], o[..., :3])
    o[..., 3:] = np.maximum(base[..., 3:] * (1 - M) + src[..., 3:] * M, base[..., 3:] * ((src[..., 3:] < 128) & deep))
    Image.fromarray(o.clip(0, 255).astype(np.uint8), 'RGBA').resize((W * SC, H * SC), Image.LANCZOS).save(f'{out_dir}/{NAMES[k]}.png')
jpath = os.environ.get('LIPSYNC_JSON', f'src/rig-{name}.json')
json.dump({'w': W * SC, 'h': H * SC, 'scale': SC, 'eyes': [[x * SC, y * SC, r * SC] for x, y, r in C['eyes']], 'names': NAMES}, open(jpath, 'w'), indent=1)
print(name, 'done', W * SC, H * SC)
