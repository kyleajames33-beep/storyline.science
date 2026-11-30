# Character light matching: for every registered plate, measure the ambient colour where characters stand,
# the colour of its brightest light and which side that light is on, and store it as plates.json[name].match.
# Characters are drawn for sunny Gumbowie, so the tint is relative to the yard plate.
import json, numpy as np
from PIL import Image
P = json.load(open('src/plates.json'))
def stats(name):
    a = np.array(Image.open(f'public{P[name]["src"]}' if P[name]['src'].startswith('/') else f'public/{P[name]["src"]}').convert('RGB').resize((480, 270))).astype(float) / 255
    band = a[100:250]
    amb = band.reshape(-1, 3).mean(0)
    lum = a.mean(2)
    thr = np.percentile(lum, 98)
    ys, xs = np.nonzero(lum >= thr)
    rim = a[ys, xs].mean(0)
    side = 1 if xs.mean() > 240 else -1
    return amb, rim, side, lum.mean()
ref, _, _, refl = stats('gumbowie')
for n in P:
    amb, rim, side, l = stats(n)
    tint = np.clip(amb / ref, 0.45, 1.15)
    k = 0.6 if n != 'gumbowie' else 0
    tint = 1 + (tint - 1) * k
    strength = float(np.clip(0.25 + (1 - l / refl) * 0.6, 0.15, 0.7)) if n != 'gumbowie' else 0.12
    P[n]['match'] = {'tint': [round(float(t), 3) for t in tint], 'rim': [round(float(c) * 255) for c in rim], 'side': side, 'rimStrength': round(strength, 2)}
    print(n, P[n]['match'])
json.dump(P, open('src/plates.json', 'w'), indent=1)
