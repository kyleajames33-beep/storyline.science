"""Cut a 4×3 mouth chart into a registered Remotion close-up rig."""
import argparse
import json
import re
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

from sheet_tools import ROOT, components, face_box, gray, load_rgba, register, split_sheet

MOUTHS = 'rest mbp a e i o u fv l th smile blink'.split()
LEAVES = 'neutral curious delighted confused alarmed focused sad formal suspicious embarrassed warm blink'.split()


def cut(sheet, name, stable=None, root=ROOT):
    cells, background, ink = split_sheet(load_rgba(sheet))
    if background == 'uneven' or ink > .16:
        raise ValueError(f'could not isolate a clean 4×3 chart ({background} background, gutter ink {ink:.0%})')

    boxes = [components(cell)[1] for cell in cells]
    if any(not parts for parts in boxes):
        missing = ', '.join(str(i + 1) for i, parts in enumerate(boxes) if not parts)
        raise ValueError(f'empty chart cells: {missing}')

    mate = name.split('-')[0] == 'mate'
    region = stable or face_box(boxes[0][0], mate)
    h, w = cells[0].shape[:2]
    x0, y0, x1, y1 = region
    if not (0 <= x0 < x1 <= w and 0 <= y0 < y1 <= h):
        raise ValueError('--stable must be inside the first cell')
    base = gray(cells[0])
    transforms = [np.eye(2, 3, dtype=np.float32)]
    for i, cell in enumerate(cells[1:], 1):
        warp, score, _ = register(base, gray(cell), region, refine=True, measure_residual=False)
        if score < .36:
            print(f'Warning: cell {i + 1} has a weak face match ({score:.2f}). Check the eye/nose box.')
            warp = transforms[0]
        transforms.append(warp)

    # Union canvas keeps all transformed shoulders and leaf tips intact. A
    # common origin and dimensions let Remotion swap drawings without a jump.
    bounds = []
    for parts, warp in zip(boxes, transforms):
        inverse = cv2.invertAffineTransform(warp)
        for x, y, bw, bh, _ in parts:
            corners = np.array([[[x, y], [x + bw, y], [x, y + bh], [x + bw, y + bh]]], np.float32)
            bounds.append(cv2.transform(corners, inverse)[0])
    points = np.concatenate(bounds)
    left, top = np.floor(points.min(0)).astype(int) - 4
    right, bottom = np.ceil(points.max(0)).astype(int) + 4
    size = (int(right - left), int(bottom - top))

    directory = f'{name}-cu'
    out = root / 'public' / 'rig' / directory
    out.mkdir(parents=True, exist_ok=True)
    for i, (cell, warp) in enumerate(zip(cells, transforms)):
        adjusted = warp.copy()
        adjusted[:, 2] += warp[:, :2] @ [left, top]
        # Interpolate premultiplied colour to keep dark fringes off transparent edges.
        premultiplied = cell.astype(np.float32)
        premultiplied[..., :3] *= premultiplied[..., 3:] / 255
        frame = cv2.warpAffine(premultiplied, adjusted, size, flags=cv2.INTER_LINEAR | cv2.WARP_INVERSE_MAP)
        frame[..., :3] *= 255 / np.maximum(frame[..., 3:], 1)
        Image.fromarray(np.clip(frame, 0, 255).astype(np.uint8)).save(out / f'{i:02d}.png')

    rig = {'dir': directory, 'w': size[0], 'h': size[1], 'names': LEAVES if mate else MOUTHS,
           'kind': 'leaves' if mate else 'mouths'}
    (root / 'src').mkdir(exist_ok=True)
    (root / 'src' / f'rig-{directory}.json').write_text(json.dumps(rig, indent=2) + '\n')
    print(f'{directory}: 12 frames, {size[0]}×{size[1]}, {background}, stable box {region}')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('sheet', type=Path)
    parser.add_argument('name', help='Rig name, for example des or mate-front')
    parser.add_argument('--stable', type=int, nargs=4, metavar=('X0', 'Y0', 'X1', 'Y1'),
                        help='Override the stable patch in the first cell (eyes/nose, or bark for Mate)')
    args = parser.parse_args()
    if not re.fullmatch(r'[a-z0-9]+(?:-[a-z0-9]+)*', args.name):
        parser.error('name must contain lowercase letters, digits and single hyphens')
    try:
        cut(args.sheet, args.name, args.stable)
    except (OSError, ValueError) as error:
        parser.error(str(error))


if __name__ == '__main__':
    main()
