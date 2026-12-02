# Make a garment's colour match the approved reference across every motion-library action of a character.
# Finds the garment by hue/saturation, then shifts its colour (in Lab) to the reference garment's colour while
# keeping each pixel's own shading. Originals are kept in public/motion/_orig/. Re-run safely (always works from originals).
# usage: python3 scripts/match_colour.py des shirt
import sys, glob, os, shutil, json
import numpy as np, cv2
from PIL import Image
who, garment = sys.argv[1], sys.argv[2]
CFG = {('des', 'shirt'): {'ref': 'docs/concepts/des-2d.png', 'ref_box': (680, 260, 900, 470), 'hue': (180, 235), 'sat': 0.09},
       # Jayden's jersey: a faded slate grey-blue in the approved reference (very low saturation), white/navy shoulder
       # stripes left alone (they fall outside the mask: whites are unsaturated and bright, navy is dark).
       ('jayden', 'jersey'): {'ref': 'docs/concepts/jayden-2d.png', 'ref_box': (200, 340, 420, 520), 'hue': (190, 245),
                              'sat': 0.035, 'val': (0.28, 0.85), 'ref_hue_filter': True}}
c = CFG[(who, garment)]
def lab(rgb): return cv2.cvtColor((rgb / 255).astype(np.float32)[None], cv2.COLOR_RGB2LAB)[0]
def hsv(rgb): return cv2.cvtColor((rgb / 255).astype(np.float32)[None], cv2.COLOR_RGB2HSV)[0]
# target: the reference shirt (mid-tones of the torso box, skin and outline excluded)
r = np.array(Image.open(c['ref']).convert('RGB')).astype(np.float32)
x0, y0, x1, y1 = c['ref_box']; px = r[y0:y1, x0:x1].reshape(-1, 3)
hs = hsv(px); keep = (hs[:, 1] < 0.2) & (hs[:, 2] > 0.25) & (hs[:, 2] < 0.7)
if c.get('ref_hue_filter'): keep &= (hs[:, 0] >= c['hue'][0]) & (hs[:, 0] <= c['hue'][1])
T = lab(px[keep]); tm = T.mean(0)
def mask(a):
    h = hsv(a[..., :3].reshape(-1, 3)).reshape(a.shape[0], a.shape[1], 3)
    m = (h[..., 0] >= c['hue'][0]) & (h[..., 0] <= c['hue'][1]) & (h[..., 1] > c['sat']) & (a[..., 3] > 0)
    if 'val' in c: m &= (h[..., 2] >= c['val'][0]) & (h[..., 2] <= c['val'][1])
    m = cv2.morphologyEx(m.astype(np.uint8), cv2.MORPH_OPEN, np.ones((2, 2), np.uint8))
    return cv2.GaussianBlur(m.astype(np.float32), (0, 0), 0.7)
lib = json.load(open('src/motion-library.json'))
dirs = [d for d in glob.glob(f'public/motion/{who}/*/') ]
# source stats over all actions (from originals), so every action is pulled to the same target the same way
srcs = []
for d in dirs:
    o = d.replace('public/motion/', 'public/motion/_orig/')
    if not os.path.exists(o): shutil.copytree(d, o)
    for f in sorted(glob.glob(o + 'f*.png'))[::4]:
        a = np.array(Image.open(f).convert('RGBA')).astype(np.float32); m = mask(a) > 0.5
        if m.sum(): srcs.append(lab(a[..., :3][m]))
for d in dirs:
    o = d.replace('public/motion/', 'public/motion/_orig/')
    # per-action mean so sheet-to-sheet differences vanish too
    acts = []
    for f in sorted(glob.glob(o + 'f*.png'))[::4]:
        a = np.array(Image.open(f).convert('RGBA')).astype(np.float32); m = mask(a) > 0.5
        if m.sum(): acts.append(lab(a[..., :3][m]))
    if not acts: continue
    am = np.concatenate(acts).mean(0)
    for f in sorted(glob.glob(o + 'f*.png')):
        a = np.array(Image.open(f).convert('RGBA')).astype(np.float32)
        w = mask(a)[..., None]
        L = cv2.cvtColor((a[..., :3] / 255).astype(np.float32), cv2.COLOR_RGB2LAB)
        L2 = L.copy(); L2[..., 1:] = L[..., 1:] - am[1:] + tm[1:]; L2[..., 0] = L[..., 0] - am[0] + tm[0]
        rgb = cv2.cvtColor(L2, cv2.COLOR_LAB2RGB) * 255
        a[..., :3] = a[..., :3] * (1 - w) + np.clip(rgb, 0, 255) * w
        Image.fromarray(a.astype(np.uint8), 'RGBA').save(f.replace('public/motion/_orig/', 'public/motion/'))
    print(os.path.basename(d.rstrip('/')), 'shift', np.round(tm - am, 1))
# keep the library small: re-compress the frames just rewritten (see scripts/compress_frames.py)
import subprocess; subprocess.run(['python3', 'scripts/compress_frames.py', f'public/motion/{who}'])
