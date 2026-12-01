"""Save close-up rig frames as dithered 256-colour RGBA palette PNGs."""
import argparse
from pathlib import Path

from imagequant import quantize_pil_image
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]


def compress(directory):
    # A shared palette keeps the same painted colours available on each
    # expression, including the alpha levels in soft silhouette edges.
    paths = [directory / f'{i:02d}.png' for i in range(12)]
    with Image.open(paths[0]) as first:
        width, height = first.size
    atlas = Image.new('RGBA', (width * 4, height * 3))
    boxes = []
    already_indexed = True
    for i, path in enumerate(paths):
        x, y = (i % 4) * width, (i // 4) * height
        boxes.append((x, y, x + width, y + height))
        with Image.open(path) as frame:
            if frame.size != (width, height):
                raise ValueError(f'{path}: frame size differs from cell 1')
            already_indexed &= frame.mode == 'P'
            atlas.paste(frame.convert('RGBA'), (x, y))
    if already_indexed:
        return

    indexed = quantize_pil_image(atlas, max_colors=256, dithering_level=1.0)
    for path, box in zip(paths, boxes):
        indexed.crop(box).save(path, 'PNG', optimize=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('rig', nargs='+', help='Rig names without the -cu suffix')
    for name in parser.parse_args().rig:
        if not name or Path(name).name != name:
            parser.error(f'invalid rig name: {name}')
        directory = ROOT / 'public' / 'rig' / f'{name}-cu'
        before = sum(path.stat().st_size for path in directory.glob('*.png'))
        compress(directory)
        after = sum(path.stat().st_size for path in directory.glob('*.png'))
        print(f'{directory.name}: {before:,} → {after:,} bytes')


if __name__ == '__main__':
    main()
