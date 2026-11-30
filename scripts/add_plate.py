# Add a painted background plate (from ChatGPT, docs/prompts/backgrounds-v2.md) to the project.
# Crops to 16:9 (centre, or with --top 0..1 to choose how much of the top/bottom to keep), saves a 1920×1080 JPEG to
# public/plates/<name>.jpg, finds the warm light sources (lamps, candles, windows) so code can make them flicker,
# and registers it in src/plates.json with an effects preset. Scenes using setOr('<name>', ...) switch to it.
# usage: python3 scripts/add_plate.py <image> <name> [preset] [--top 0.5]
#   presets: candle (strong flicker + motes), gaslamp (flicker + fog), fog, sun (haze + motes, no flicker),
#            daylight (motes), rain, none
import sys, json, os
import numpy as np
from PIL import Image
from scipy import ndimage

args = [a for a in sys.argv[1:] if not a.startswith('--')]
src, name = args[0], args[1]
preset = args[2] if len(args) > 2 else 'none'
top = float(sys.argv[sys.argv.index('--top') + 1]) if '--top' in sys.argv else 0.5
PRESETS = {
    'candle': dict(fx=['motes'], flicker=0.22), 'gaslamp': dict(fx=['fog'], flicker=0.12), 'fog': dict(fx=['fog'], flicker=0.06),
    'sun': dict(fx=['haze', 'motes'], flicker=0.0), 'daylight': dict(fx=['motes'], flicker=0.02), 'rain': dict(fx=['rain'], flicker=0.08), 'none': dict(fx=[], flicker=0.08),
}
P = PRESETS[preset]

im = Image.open(src).convert('RGB'); W, H = im.size
tw, th = (W, round(W * 9 / 16)) if W / H < 16 / 9 else (round(H * 16 / 9), H)
x0 = (W - tw) // 2; y0 = round((H - th) * top)
im = im.crop((x0, y0, x0 + tw, y0 + th)).resize((1920, 1080), Image.LANCZOS)
os.makedirs('public/plates', exist_ok=True)
im.save(f'public/plates/{name}.jpg', quality=92)

# light sources: bright, warm, compact blobs (skip huge bright areas like a whole sky)
a = np.asarray(im).astype(float)
lum = a.mean(axis=2); warm = a[..., 0] - a[..., 2]
mask = (lum > np.percentile(lum, 99.2)) & (warm > -10)
lab, n = ndimage.label(ndimage.binary_dilation(mask, iterations=6))
lights = []
for i, sl in enumerate(ndimage.find_objects(lab)):
    area = (lab[sl] == i + 1).sum()
    if area < 150 or area > 1920 * 1080 * 0.04: continue
    ys, xs = np.nonzero(lab == i + 1)
    cx, cy = float(xs.mean()), float(ys.mean())
    if cy > 780: continue  # floor reflections, not lamps
    r, g, b = a[ys, xs].mean(axis=0)
    lights.append(dict(x=round(cx), y=round(cy), r=round(min(240, 70 + np.sqrt(area) * 3)), color='#%02X%02X%02X' % (int(min(255, r)), int(min(255, g * 0.92)), int(min(255, b * 0.7))), flicker=P['flicker'], area=int(area)))
lights = [] if P['flicker'] <= 0.02 else sorted(lights, key=lambda l: -l['area'])[:4]
for l in lights: l.pop('area')

mf = 'src/plates.json'
data = json.load(open(mf)) if os.path.exists(mf) else {}
data[name] = dict(src=f'plates/{name}.jpg', lights=lights, fx=P['fx'])
json.dump(data, open(mf, 'w'), indent=1)
print(name, 'saved; lights:', [(l['x'], l['y'], l['r']) for l in lights], 'fx:', P['fx'])
