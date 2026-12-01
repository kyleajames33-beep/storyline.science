"""Create a colour-graded JPEG and stage its metadata for plate review."""

import argparse
import json
import os
import re
from pathlib import Path
from tempfile import NamedTemporaryFile

import numpy as np
from PIL import Image

from plate_light import light_match, stats

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / 'public'
REGISTERED = ROOT / 'src' / 'plates.json'
OVERRIDES = ROOT / 'src' / 'plate-lights-overrides.json'
PENDING = ROOT / 'docs' / 'plates-pending.json'

# Exposure, saturation, and RGB gains for the shadows and highlights.
GRADES = {
    'night': (0.53, 0.35, (0.52, 0.83, 1.55), (0.66, 0.91, 1.36)),
    'dawn': (0.79, 0.68, (1.08, 0.80, 1.15), (1.23, 0.98, 0.87)),
    'dusk': (0.68, 0.72, (0.72, 0.76, 1.20), (1.22, 0.84, 0.83)),
    'sickly': (0.88, 0.60, (0.82, 1.08, 0.70), (1.02, 1.13, 0.64)),
    'sepia': (0.98, 0.00, (1.09, 0.88, 0.66), (1.20, 1.04, 0.82)),
    'storm': (0.74, 0.40, (0.79, 0.96, 1.21), (0.83, 0.98, 1.19)),
}


def read_json(path):
    return json.loads(path.read_text(encoding='utf-8'))


def read_pending():
    return read_json(PENDING) if PENDING.exists() else {}


def warm_light_mask(rgb, luma, lights):
    """Keep warm highlights and their nearby falloff around annotated sources."""
    height, width = luma.shape
    x = np.linspace(0, 1919, width)[None, :]
    y = np.linspace(0, 1079, height)[:, None]
    influence = np.zeros_like(luma)
    for light in lights:
        dist = ((x - light['x']) ** 2 + (y - light['y']) ** 2) / light['r'] ** 2
        np.maximum(influence, np.clip(1 - dist, 0, 1) ** 2, out=influence)
    warmth = np.clip((rgb[..., 0] - rgb[..., 2] + 0.04) / 0.32, 0, 1)
    brightness = np.clip((luma - 0.15) / 0.45, 0, 1)
    return (influence * warmth * brightness)[..., None]


def regrade(image, variant, lights):
    rgb = np.asarray(image.convert('RGB'), dtype=np.float32) / 255
    luma = rgb @ np.array([0.2126, 0.7152, 0.0722], dtype=np.float32)
    exposure, saturation, shadows, highlights = GRADES[variant]
    value = luma[..., None]
    shadow_gain = np.array(shadows, dtype=np.float32)
    gain = shadow_gain + value * (np.array(highlights, dtype=np.float32) - shadow_gain)
    graded = (value + saturation * (rgb - value)) * exposure * gain
    if variant == 'night':
        mask = warm_light_mask(rgb, luma, lights)
        graded += mask * (rgb - graded)
    return Image.fromarray(np.rint(np.clip(graded, 0, 1) * 255).astype(np.uint8))


def atomic_write(path, write):
    with NamedTemporaryFile(dir=path.parent, delete=False) as stream:
        temp = Path(stream.name)
        try:
            write(stream)
            stream.close()
            os.replace(temp, path)
        finally:
            stream.close()
            temp.unlink(missing_ok=True)


def create_variant(plate, variant):
    plates = read_json(REGISTERED)
    overrides = read_json(OVERRIDES) if OVERRIDES.exists() else {}
    source = plates.get(plate) or read_pending().get(plate)
    if source is None:
        raise ValueError(f'Unknown plate {plate!r}. Use a name from src/plates.json or docs/plates-pending.json.')

    name = f'{plate}-{variant}'
    if name in plates:
        raise ValueError(f'{name!r} is already registered. Choose a different source or variant.')

    lights = overrides.get(plate, source.get('lights', []))
    fx = list(source.get('fx', []))
    if variant in ('night', 'storm'):
        fx = [effect for effect in fx if effect != 'haze']
    if variant == 'storm' and 'rain' not in fx:
        fx.append('rain')

    src = f'plates/{name}.jpg'
    with Image.open(PUBLIC / source['src'].lstrip('/')) as original:
        graded = regrade(original, variant, lights)
    with Image.open(PUBLIC / plates['gumbowie']['src'].lstrip('/')) as reference:
        match = light_match(stats(graded), stats(reference))

    # Reload the pending entries under an exclusive lock so parallel runs cannot drop an entry.
    lock = PENDING.with_suffix('.lock')
    try:
        lock.mkdir()
    except FileExistsError as exc:
        raise ValueError(f'{lock.name} is held. Retry when the other regrade finishes.') from exc
    try:
        pending = read_pending()
        pending[name] = {'src': src, 'lights': lights, 'fx': fx, 'match': match}
        manifest = (json.dumps(pending, indent=2) + '\n').encode('utf-8')
        atomic_write(PUBLIC / src, lambda stream: graded.save(stream, format='JPEG', quality=92))
        atomic_write(PENDING, lambda stream: stream.write(manifest))
    finally:
        lock.rmdir()
    return src


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('plate', help='registered or pending plate name')
    parser.add_argument('variant', choices=GRADES)
    args = parser.parse_args()
    if not re.fullmatch(r'[a-z0-9][a-z0-9-]*', args.plate):
        parser.error('plate must be a plate name such as snowroom-map-closeup')
    try:
        src = create_variant(args.plate, args.variant)
    except (OSError, ValueError) as exc:
        parser.error(str(exc))
    print(f'Wrote public/{src} and updated docs/plates-pending.json')


if __name__ == '__main__':
    main()
