"""Build derived motion frames and compatible action bridges. Run from the repo root."""
import argparse
from concurrent.futures import ProcessPoolExecutor
from itertools import permutations
import json
import os
from pathlib import Path
import shutil

import cv2
import numpy as np
from PIL import Image

from inbetween import flow, load, warp

MOTION = Path('public/motion')
OUTPUT = Path('public/motion-ib')
MANIFEST = Path('src/motion-inbetweens.json')
LIBRARY = Path('src/motion-library.json')
CAST = Path('src/cast.json')
cv2.setNumThreads(1)


def write_json(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    pending = path.with_suffix('.tmp')
    if path == MANIFEST:
        rows = ['{']
        for section_index, (section, entries) in enumerate(value.items()):
            rows.append(f'  {json.dumps(section)}: {{')
            entries = sorted(entries.items())
            for i, (key, entry) in enumerate(entries):
                comma = ',' if i + 1 < len(entries) else ''
                rows.append(f'    {json.dumps(key)}: {json.dumps(entry, separators=(",", ":"))}{comma}')
            rows.append('  },' if section_index + 1 < len(value) else '  }')
        pending.write_text('\n'.join([*rows, '}', '']))
    else:
        pending.write_text(json.dumps(value, indent=2) + '\n')
    pending.replace(path)


def save(path, pixels):
    Image.fromarray(pixels).convert('RGBA').quantize(
        256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.FLOYDSTEINBERG
    ).save(path, optimize=True)


def filename(index):
    return f'f{index:02d}.png'


def source_signature(entry):
    return [entry.get(k) for k in ('sheet', 'frames', 'w', 'h', 'footX', 'footY', 'loop', 'view', 'restH', 'figureH')]


def silhouette_match(a, b):
    first, second = a[..., 3] > 128, b[..., 3] > 128
    return np.count_nonzero(first & second) / max(1, np.count_nonzero(first | second))


def estimate(a, b):
    if silhouette_match(a, b) < .66 or min(a.shape[:2]) < 16:
        return None, 'silhouette'
    h, w = a.shape[:2]
    scale = min(1, 288 / max(h, w))
    size = (max(16, round(w * scale)), max(16, round(h * scale)))
    small_a = cv2.resize(a, size, interpolation=cv2.INTER_AREA)
    small_b = cv2.resize(b, size, interpolation=cv2.INTER_AREA)
    f01, f10 = flow(small_a, small_b), flow(small_b, small_a)
    for image, vectors in ((small_a, f01), (small_b, f10)):
        solid = image[..., 3] > 128
        if not solid.any() or np.percentile(np.linalg.norm(vectors[solid], axis=1), 95) > max(size) * .055:
            return None, 'flow'
    return tuple(cv2.resize(v, (w, h)) * np.array((w / size[0], h / size[1]), dtype=np.float32) for v in (f01, f10)), None


def premultiply(image):
    result = image.copy()
    result[..., :3] *= result[..., 3:] / 255
    return result


def interpolate_pair(a, b, times):
    """Use Des's bidirectional warp, rejecting double contours and misaligned interior strokes."""
    vectors, reason = estimate(a, b)
    if vectors is None:
        return None, reason
    f01, f10 = vectors
    a, b = premultiply(a), premultiply(b)
    frames = []
    for t in times:
        wa, wb = warp(a, f10, -t), warp(b, f01, -(1 - t))
        inside = (wa[..., 3] > 225) & (wb[..., 3] > 225)
        if not inside.any() or silhouette_match(wa, wb) < .84:
            return None, 'warped silhouette'
        difference = np.max(np.abs(wa[..., :3] - wb[..., :3]), axis=2)[inside]
        if np.mean(difference > 46) > .11 or np.mean(difference > 85) > .035:
            return None, 'warped detail'
        out = wa * (1 - t) + wb * t
        alpha = out[..., 3:]
        rgb = out[..., :3] * (255 / np.maximum(alpha, 1))
        # Keep the nearer drawing's coverage where the two contours disagree.
        nearest = wa if t <= .5 else wb
        coverage = np.where(np.abs(wa[..., 3:] - wb[..., 3:]) > 45, nearest[..., 3:], alpha)
        use_nearest = (np.abs(wa[..., 3:] - wb[..., 3:]) > 45) | (np.max(np.abs(wa[..., :3] - wb[..., :3]), axis=2, keepdims=True) > 46)
        nearest_rgb = nearest[..., :3] * (255 / np.maximum(nearest[..., 3:], 1))
        rgb = np.where(use_nearest, nearest_rgb, rgb)
        frames.append(np.concatenate((rgb, coverage), axis=2).clip(0, 255).astype(np.uint8))
    return frames, None


def crown_positions(entry, drawings):
    if entry['who'] not in ('des', 'beryl') or not any(
        word in entry['action'] for word in ('nod', 'tilt', 'shake', 'take', 'turn-look')
    ):
        return None
    positions = []
    for drawing in drawings:
        ys, xs = np.nonzero(drawing[..., 3] > 180)
        top = np.percentile(ys, 2)
        crown = ys <= top + entry['figureH'] * .10
        positions.append([round(float(np.median(xs[crown])), 2), round(float(top), 2)])
    return positions


# Reference drawing index and eye centres (source pixels) for view-matched actions.
BLINK_EYES = {
    'des/idle-breathe': (0, [(96, 74), (110, 70)]),
    'mate/idle-sway': (0, [(139, 96), (170, 98)]),
    'jayden/idle': (0, [(79, 67), (97, 67)]),
    'beryl/perch-idle': (0, [(145, 114), (205, 108)]),
    'craig/sit-up': (-1, [(216, 101), (303, 98)]),
}


def blink_positions(key, drawings):
    setup = BLINK_EYES.get(key)
    if setup is None:
        return None
    index, eyes = setup
    reference = drawings[index]
    tracked = []
    for drawing in drawings:
        if drawing is reference:
            tracked.append(eyes)
            continue
        vectors, _ = estimate(reference, drawing)
        if vectors is None:
            tracked.append(None)
            continue
        forward, backward = vectors
        centres = []
        for x, y in eyes:
            dx, dy = np.median(forward[y - 2:y + 3, x - 2:x + 3], axis=(0, 1))
            px, py = round(x + float(dx)), round(y + float(dy))
            h, w = drawing.shape[:2]
            if not (2 <= px < w - 2 and 2 <= py < h - 2) or drawing[py, px, 3] < 240:
                break
            if np.linalg.norm(backward[py, px] + (dx, dy)) > 3:
                break
            centres.append([round(x + float(dx), 2), round(y + float(dy), 2)])
        tracked.append(centres if len(centres) == len(eyes) else None)
    return tracked


def build_action(item):
    key, entry = item
    folder = OUTPUT / key
    drawings = [load(MOTION / key / filename(i)) for i in range(1, entry['frames'] + 1)]
    count = len(drawings)
    if any(im.shape != (entry['h'], entry['w'], 4) for im in drawings):
        raise ValueError(f'{key}: input dimensions differ from the library entry')
    folder.mkdir(parents=True, exist_ok=True)
    skipped = {}
    for index, drawing in enumerate(drawings):
        original = MOTION / key / filename(index + 1)
        output = folder / filename(index * 2 + 1)
        with Image.open(original) as image:
            if image.mode == "P":
                shutil.copyfile(original, output)
            else:
                save(output, drawing.astype(np.uint8))
        if index == count - 1 and not entry['loop']:
            break
        images, reason = interpolate_pair(drawing, drawings[(index + 1) % count], [.5])
        if images is None:
            skipped[str(index + 1)] = reason
            shutil.copyfile(output, folder / filename(index * 2 + 2))
        else:
            save(folder / filename(index * 2 + 2), images[0])
    frames = 2 * count - (not entry['loop'])
    for old in folder.glob('f*.png'):
        if int(old.stem[1:]) > frames:
            old.unlink()
    meta = {'frames': frames, 'skipped': skipped, 'source': source_signature(entry)}
    heads = crown_positions(entry, drawings)
    if heads is not None:
        meta['head'] = heads
    blinks = blink_positions(key, drawings)
    if blinks is not None:
        meta['eyes'] = blinks
    write_json(folder / 'meta.json', meta)
    return key, meta


def bridge_pairs(library, selected):
    views = {}
    for key, entry in library.items():
        if '-to-' in entry['action']:
            continue
        group = (entry['who'], entry.get('view'), entry['action'].endswith('-cu'))
        views.setdefault(group, []).append(key)
    for keys in views.values():
        for a, b in permutations(keys, 2):
            if a in selected or b in selected:
                yield a, b


def bridge_canvas(first, last):
    """The bounds are relative to the common feet anchor, in pixels per 500 px cast unit."""
    bounds = []
    for image, entry, scale in (first, last):
        x, y = entry['footX'] * scale, entry['footY'] * scale
        h, w = image.shape[:2]
        bounds.append((-x, -y, w * scale - x, h * scale - y))
    ax, ay = -int(np.floor(min(x[0] for x in bounds))), -int(np.floor(min(x[1] for x in bounds)))
    w = ax + int(np.ceil(max(x[2] for x in bounds)))
    h = ay + int(np.ceil(max(x[3] for x in bounds)))
    if w * h > 1_000_000:
        return None
    aligned = []
    for image, entry, scale in (first, last):
        transform = np.array([[scale, 0, ax - scale * entry['footX']], [0, scale, ay - scale * entry['footY']]])
        rgba = cv2.warpAffine(premultiply(image), transform, (w, h))
        rgba[..., :3] *= 255 / np.maximum(rgba[..., 3:], 1)
        aligned.append(rgba)
    return *aligned, {'w': w, 'h': h, 'footX': ax, 'footY': ay}


def init_bridges(library, cast):
    global bridge_library, bridge_cast
    bridge_library, bridge_cast = library, cast


def endpoint(key, last):
    entry = bridge_library[key]
    index = entry['frames'] if last else 1
    height = bridge_cast['heights'].get(entry['who'], 100) * 5 * bridge_cast['pose'].get(key, 1)
    return load(MOTION / key / filename(index)), entry, height / (entry.get('restH') or entry['figureH'])


def build_bridge(pair):
    a, b = pair
    who, name = a.split('/')
    target = b.split('/')[1]
    key = f'{who}/{name}/{target}'
    folder = OUTPUT / '_bridges' / key
    if f'{who}/{name}-to-{target}' in bridge_library:
        return key, None
    first, last = endpoint(a, True), endpoint(b, False)
    canvas = bridge_canvas(first, last)
    if canvas is not None:
        start, end, geometry = canvas
        # A bridge must survive all four exposures, including the two near its endpoints.
        images, _ = interpolate_pair(start, end, [.2, .4, .6, .8])
        if images:
            folder.mkdir(parents=True, exist_ok=True)
            for i, image in enumerate(images, 1):
                save(folder / filename(i), image)
            return key, {**geometry, 'frames': len(images), 'sources': [source_signature(first[1]), source_signature(last[1])], 'scales': [first[2], last[2]]}
    return key, None


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('actions', nargs='*', metavar='who[/action]')
    parser.add_argument('--jobs', type=int, default=min(4, os.cpu_count() or 1))
    parser.add_argument('--no-bridges', action='store_true', help='only rebuild the individual actions')
    args = parser.parse_args()
    library = json.loads(LIBRARY.read_text())
    cast = json.loads(CAST.read_text())
    for name in args.actions:
        if not any(key == name or key.startswith(f'{name}/') for key in library):
            parser.error(f'unknown action or character: {name}')
    selected = {k for k in library if not args.actions or any(k == a or k.startswith(f'{a}/') for a in args.actions)}
    manifest = json.loads(MANIFEST.read_text()) if MANIFEST.exists() else {'actions': {}, 'bridges': {}}
    manifest['actions'] = {key: meta for key, meta in manifest['actions'].items() if key in library}
    with ProcessPoolExecutor(max_workers=args.jobs, initializer=init_bridges, initargs=(library, cast)) as pool:
        skipped = 0
        for key, meta in pool.map(build_action, sorted((k, library[k]) for k in selected)):
            manifest['actions'][key] = meta
            skipped += len(meta['skipped'])
        print(f'{len(selected)} actions processed, {skipped} pairs held', flush=True)
        write_json(MANIFEST, manifest)
        if not args.no_bridges:
            bridges = manifest['bridges']
            for key, meta in pool.map(build_bridge, bridge_pairs(library, selected), chunksize=4):
                if meta is None:
                    bridges.pop(key, None)
                else:
                    bridges[key] = meta
            print(f'{len(bridges)} compatible bridges cached', flush=True)
    write_json(MANIFEST, manifest)


if __name__ == '__main__':
    main()
