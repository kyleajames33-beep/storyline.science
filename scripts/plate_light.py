# Measure character lighting relative to sunny Gumbowie, where the cast is drawn.
import json

import numpy as np
from PIL import Image


def stats(image):
    a = np.asarray(image.convert('RGB').resize((480, 270)), dtype=float) / 255
    amb = a[100:250].reshape(-1, 3).mean(0)
    lum = a.mean(2)
    ys, xs = np.nonzero(lum >= np.percentile(lum, 98))
    rim = a[ys, xs].mean(0)
    side = 1 if xs.mean() > 240 else -1
    return amb, rim, side, lum.mean()


def light_match(measurements, reference, *, is_reference=False):
    amb, rim, side, lum = measurements
    ref_amb, _, _, ref_lum = reference
    tint = np.clip(amb / ref_amb, 0.45, 1.15)
    tint = 1 + (tint - 1) * (0 if is_reference else 0.6)
    strength = 0.12 if is_reference else float(np.clip(0.25 + (1 - lum / ref_lum) * 0.6, 0.15, 0.7))
    return {
        'tint': [round(float(t), 3) for t in tint],
        'rim': [round(float(c) * 255) for c in rim],
        'side': side,
        'rimStrength': round(strength, 2),
    }


def main():
    with open('src/plates.json') as manifest:
        plates = json.load(manifest)

    def plate_stats(name):
        with Image.open('public/' + plates[name]['src'].lstrip('/')) as image:
            return stats(image)

    reference = plate_stats('gumbowie')
    for name, plate in plates.items():
        plate['match'] = light_match(plate_stats(name), reference, is_reference=name == 'gumbowie')
        print(name, plate['match'])
    with open('src/plates.json', 'w') as manifest:
        json.dump(plates, manifest, indent=1)


if __name__ == '__main__':
    main()
