"""Screen ChatGPT motion and mouth sheets and write a review report."""
import argparse
from collections import Counter
from dataclasses import dataclass, field
from functools import lru_cache
from pathlib import Path
import re

import cv2
import numpy as np
from PIL import Image, ImageDraw

from sheet_tools import ROOT, components, face_box, foreground, gray, load_rgba, register, split_sheet

CONCEPTS = ROOT / 'docs' / 'concepts'
HISTORICAL = ROOT / 'public' / 'scene' / 'hist'
# Garment swatches inside the approved sheets: Des's slate shirt and Jayden's jersey.
GARMENT_BOXES = {'des': (680, 260, 900, 470), 'jayden': (223, 346, 293, 495)}
BODY_COLOURS = {'beryl', 'craig', 'mate'}
# Full-body stand-ins cut from the C-series references for the Ep1 historical cast.


@dataclass
class Review:
    name: str
    grid: str = '—'
    background: str = '—'
    counts: str = '—'
    size: str = '—'
    jitter: str = '—'
    colour: str = '—'
    crop: str = '—'
    findings: list[tuple[str, str]] = field(default_factory=list)

    @property
    def status(self):
        return max((level for level, _ in self.findings), default='PASS', key=('PASS', 'WARN', 'FAIL').index)


def torso_pixels(frame, mask, box, view):
    x, y, w, h = box[:4]
    y0, y1 = {'closeup': (.79, .96), 'bed': (.44, .80), 'body': (.27, .55),
              'paint': (.16, .80)}[view]
    ys = slice(y + round(h * y0), y + round(h * y1))
    xs = slice(x + round(w * .25), x + round(w * .75))
    return frame[ys, xs, :3][mask[ys, xs] > 0]


def palette(pixels):
    if len(pixels) < 20:
        return None
    pixels = pixels[::max(1, len(pixels) // 3500)]
    lab = cv2.cvtColor(pixels[None].astype(np.float32) / 255, cv2.COLOR_RGB2LAB)[0]
    # The most populated Lab bins represent main fabric mid-tones. Merge
    # nearby bins to avoid picking three nearly identical shading colours.
    bins = np.floor(lab / 9).astype(int)
    _, ids, counts = np.unique(bins, axis=0, return_inverse=True, return_counts=True)
    colours, weights = [], []
    for i in np.argsort(-counts, kind='stable'):
        if counts[i] < len(lab) * .035:
            break
        mean = lab[ids == i].mean(axis=0)
        if all(np.linalg.norm(mean - other) > 11 for other in colours):
            colours.append(mean)
            weights.append(counts[i])
        if len(colours) == 4:
            break
    return (np.array(colours), np.array(weights)) if colours else None


def body_profile(mask, box):
    x, y, w, h = box[:4]
    widths = mask[y:y+h, x:x+w].sum(axis=1)
    middle = widths[round(.22*h):round(.60*h)]
    lower = widths[round(.73*h):round(.95*h)]
    return np.array([np.median(middle) / h, np.median(lower) / h, widths[-max(1, round(.03*h)):].max() / h])


@lru_cache(maxsize=None)
def reference(who, view):
    path = CONCEPTS / f'{who}-2d.png'
    if not path.is_file():
        path = CONCEPTS / f'{who}-2d-clean.png'
    if not path.is_file():
        path = HISTORICAL / f'{who}{"-bed" if view == "bed" else ""}.png'
    if not path.is_file():
        return None, None, None
    image, _ = foreground(load_rgba(path))
    mask, boxes = components(image)
    if not boxes:
        return path, None, None
    body = body_profile(mask, boxes[0]) if path.parent == HISTORICAL and view == 'body' else None
    if who in GARMENT_BOXES and path.parent == CONCEPTS:
        x0, y0, x1, y1 = GARMENT_BOXES[who]
        swatch = image[y0:y1, x0:x1]
        pixels = swatch[..., :3][swatch[..., 3] > 128]
    else:
        pixels = torso_pixels(image, mask, boxes[0], 'body' if view == 'closeup' else view)
    return path, palette(pixels), body


def colour_delta(sample, reference_palette):
    values, weights = sample
    refs, _ = reference_palette
    distances = np.linalg.norm(values[:, None] - refs[None], axis=2)
    return float(np.average(distances.min(axis=1), weights=weights))


def touched_edges(mask):
    # Require several connected edge pixels so a speck/antialias fringe
    # doesn't count as a clipped drawing.
    rows = (('T', mask[0]), ('B', mask[-1]), ('L', mask[:, 0]), ('R', mask[:, -1]))
    return ''.join(side for side, line in rows if line.sum() >= max(3, len(line) * .02))


def cell_labels(indices):
    return ', '.join(str(i + 1) for i in indices)


def inspect_sheet(path, image):
    result = Review(path.name)
    cells, result.background, ink = split_sheet(image)
    mouth = path.name.endswith('_mouths.png')
    parts = re.sub(r'^\d+_', '', path.stem).split('_')
    variant = parts[0].split('-')[0]
    who = 'koala' if variant.startswith('koala') else variant
    closeup = mouth or 'closeup' in parts[1:-1]
    view = 'paint' if who in BODY_COLOURS else 'closeup' if closeup else 'bed' if 'bed' in parts[1:2] else 'body'
    group = who == 'group'
    ref_path, ref_palette, ref_body = reference(who, view)
    failures = result.findings
    masks_and_parts = [components(cell) for cell in cells]
    missing = [i for i, (_, parts) in enumerate(masks_and_parts) if not parts]
    extra = [i for i, (_, parts) in enumerate(masks_and_parts) if len(parts) > 1]
    counts = [len(parts) for _, parts in masks_and_parts]
    result.counts = ' / '.join(' '.join(map(str, counts[i:i+4])) for i in (0, 4, 8))
    result.grid = f'{"yes" if ink <= .10 and len(missing) < 3 else "uncertain"} ({ink:.0%} gutter ink)'
    if ink > .10 or len(missing) >= 3:
        failures.append(('FAIL', '4×3 grid could not be confirmed'))
    if image.shape[0] > image.shape[1] and not mouth:
        failures.append(('WARN', 'portrait sheet (landscape is the motion-library brief)'))
    if len(parts) >= 3 and parts[-2].endswith('exit') and counts[-1]:
        failures.append(('WARN', 'exit action still has a figure in its final cell'))
    if result.background == 'uneven':
        failures.append(('FAIL', 'background is neither transparent nor flat'))
    if missing:
        failures.append(('WARN', f'empty cells {cell_labels(missing)} (may be an exit)'))
    if extra and not group:
        severity = 'FAIL' if len(extra) >= 4 else 'WARN'
        failures.append((severity, f'possible extra figures, limbs or props in cells {cell_labels(extra)}'))

    heights, widths, areas, colours, profiles, edges = [], [], [], [], [], {}
    for i, (cell, (mask, parts)) in enumerate(zip(cells, masks_and_parts)):
        if not parts:
            continue
        box = parts[0]
        heights.append(box[3])
        widths.append(box[2])
        areas.append(box[4])
        if ref_body is not None:
            profiles.append(body_profile(mask, box))
        if ref_palette is not None:
            sample = palette(torso_pixels(cell, mask, box, view))
            if sample is not None:
                colours.append(colour_delta(sample, ref_palette))
        edge = touched_edges(mask)
        if edge:
            edges[i] = edge

    if heights:
        h_drift = np.max(np.abs(heights / np.median(heights) - 1))
        w_drift = np.max(np.abs(widths / np.median(widths) - 1))
        a_drift = np.max(np.abs(areas / np.median(areas) - 1))
        result.size = f'H {h_drift:.0%}, W {w_drift:.0%}, area {a_drift:.0%}'
        if mouth and (h_drift > .10 or w_drift > .15 or a_drift > .24):
            failures.append(('FAIL', 'close-up framing or scale changes across cells'))
        elif h_drift > .24 or a_drift > .48:
            failures.append(('WARN', 'large size change across cells (check pose or zoom)'))

    result.crop = ', '.join(f'{i+1}{side}' for i, side in edges.items()) or 'no edge contact'
    if edges:
        expected_bottom = closeup and all(edge == 'B' for edge in edges.values())
        failures.append(('WARN' if expected_bottom else 'FAIL', 'figure touches cell edge'))
    if profiles:
        mid, low, base = np.median(profiles, axis=0)
        ref_mid, ref_low, _ = ref_body
        if low > max(.42, 2.3 * ref_low) and base > .32 and low > mid * 1.15:
            result.crop += '; lower-body truncation'
            failures.append(('FAIL', 'likely waist-up crop on a full-body sheet (wide, truncated base)'))
        elif low > max(.23, 1.85 * ref_low) and mid > 1.45 * ref_mid:
            failures.append(('WARN', 'off-model proportions or attached prop (torso and lower half wider than reference)'))

    if colours:
        delta = float(np.median(colours))
        peak = max(colours)
        result.colour = f'{delta:.1f} median / {peak:.1f} max ({ref_path.name})'
        if delta > 23:
            failures.append(('WARN', 'main garment/body palette drifts from reference'))
        elif peak > 30:
            failures.append(('WARN', 'one or more frames have a large reference palette difference'))
    else:
        result.colour = 'not scored (no usable reference swatch)'

    anchors = [gray(cell) if parts else None for cell, (_, parts) in zip(cells, masks_and_parts)]
    jitter = []
    matched = 0
    measured = 0
    for i in range(1, len(cells)):
        before = 0 if mouth else i - 1
        if anchors[before] is None or anchors[i] is None:
            continue
        box = masks_and_parts[before][1][0]
        x, y, w, h = box[:4]
        region = face_box(box, who == 'mate') if closeup else (
            x + round(w * .2), y, x + round(w * .8), y + round(h * .23))
        _, score, residual = register(anchors[before], anchors[i], region, refine=True)
        measured += 1
        if score >= .53 and residual is not None:
            matched += 1
            jitter.append(residual / h * 100)
    if jitter:
        p90 = np.percentile(jitter, 90)
        result.jitter = f'{p90:.1f}% H p90 ({matched}/{measured})'
        if p90 > (2.0 if closeup else 3.5):
            failures.append(('WARN', 'residual anchor motion after alignment'))
    else:
        result.jitter = 'not scored (no stable anchor matches)'
    if closeup and measured and matched < measured * .65:
        failures.append(('WARN', 'low close-up registration confidence'))
    return result


def run(folder, output):
    paths = sorted(set(folder.glob('*_12f.png')) | set(folder.glob('*_mouths.png')))
    output.mkdir(parents=True, exist_ok=True)
    reviews = []
    tile_w, tile_h, columns = 192, 147, 8
    contact = Image.new('RGB', (columns * tile_w, max(1, (len(paths) + columns - 1) // columns) * tile_h), '#e9e2d6')
    draw = ImageDraw.Draw(contact)
    for i, path in enumerate(paths):
        image = None
        try:
            image = load_rgba(path)
            checked = inspect_sheet(path, image)
        except (OSError, ValueError, cv2.error) as error:
            checked = Review(path.name, findings=[('FAIL', f'could not read or inspect image: {error}')])
        reviews.append(checked)
        x, y = i % columns * tile_w, i // columns * tile_h
        if image is not None:
            thumb = Image.fromarray(image)
            thumb.thumbnail((tile_w - 8, tile_h - 29))
            contact.paste(thumb, (x + (tile_w - thumb.width) // 2, y + (tile_h - 29 - thumb.height) // 2), thumb)
        colour = {'PASS': '#315f48', 'WARN': '#8b540b', 'FAIL': '#a23731'}[checked.status]
        draw.rectangle((x + 1, y + tile_h - 27, x + tile_w - 2, y + tile_h - 1), fill=colour)
        label = path.stem.removesuffix('_12f').removesuffix('_mouths')
        draw.text((x + 5, y + tile_h - 25), f'{checked.status}  {label[:25]}', fill='white')
        draw.text((x + 5, y + tile_h - 13), label[25:55], fill='white')

    if not paths:
        draw.text((10, 10), 'No matching sheets', fill='black')
    totals = Counter(review.status for review in reviews)
    header = ['# Sheet QA', '', f'{len(paths)} sheets · {totals["PASS"]} PASS · {totals["WARN"]} WARN · {totals["FAIL"]} FAIL', '',
              '[Contact sheet](contact-sheet.png)', '',
              'Counts are foreground-component estimates, in row order. Props and overlapping figures require visual review. '
              'Size is maximum deviation from the sheet median. Jitter is residual local anchor displacement after registration, '
              'as a percentage of figure height with match coverage in parentheses. Colour is approximate CIE76 ΔE.',
              '', '| Sheet | Status | 4×3 grid | Background | Counts by row | Size drift | Jitter | Colour ΔE | Crop | Findings |',
              '|---|---|---|---|---|---|---|---|---|---|']
    lines = []
    for r in reviews:
        findings = '; '.join(message for _, message in r.findings) or '—'
        fields = (r.name, r.status, r.grid, r.background, r.counts, r.size, r.jitter, r.colour, r.crop, findings)
        lines.append('| ' + ' | '.join(field.replace('|', '\\|').replace('\n', ' ') for field in fields) + ' |')
    (output / 'report.md').write_text('\n'.join(header + lines) + '\n', encoding='utf-8')
    contact.save(output / 'contact-sheet.png', optimize=True)
    print(f'{header[2]} → {output}')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('folder', type=Path)
    parser.add_argument('--out', type=Path, help='Output directory (default: out/sheet-qa/<folder-name>)')
    args = parser.parse_args()
    if not args.folder.is_dir():
        parser.error(f'no such folder: {args.folder}')
    cv2.setNumThreads(1)
    run(args.folder, args.out or ROOT / 'out' / 'sheet-qa' / args.folder.resolve().name)


if __name__ == '__main__':
    main()
