"""Ingest a downloaded ChatGPT art job through the existing asset tools."""

import argparse
from contextlib import contextmanager
from dataclasses import dataclass
import json
import math
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
from tempfile import TemporaryDirectory

# A dry run must not create __pycache__ in the checkout.
sys.dont_write_bytecode = True

from art_jobs import MOTION, PLATES, ROOT, SOURCES, Asset, asset_for, load_job, read_json, same_motion_source


@dataclass(frozen=True)
class Task:
    source: Path
    asset: Asset
    loop: bool = False
    preset: str = 'none'


def plate_preset(description):
    for preset, pattern in (
        ('none', r'\bmicro(?:scopic|world)?\b'),
        ('rain', r'\brain(?:y|fall|ing|storm)?\b|\bdownpour\b'),
        ('fog', r'\b(?:fog(?:gy)?|mist(?:y)?)\b'),
        ('candle', r'\bcandle(?:s|light|lit|stick)?\b'),
        ('gaslamp', r'\b(?:night|nighttime|lamps?|lamplight|gas[ -]?lamps?|lanterns?)\b'),
        ('sun', r'\b(?:sun(?:ny|shine|lit|light)?|day(?:light|time)?|morning|afternoon)\b'),
    ):
        if re.search(pattern, description, re.IGNORECASE):
            return preset
    return 'none'


def discover(folder):
    return [(path, asset_for(path.name)) for path in sorted(folder.iterdir()) if path.is_file()]


def infer_job(folder, assets):
    match = re.search(r'\bjob[ _-]*([0-9]{1,2})(?![0-9])', folder.name, re.IGNORECASE)
    if match:
        return int(match[1])
    jobs = {asset.number // 100 for _, asset in assets if asset and asset.number is not None}
    return next(iter(jobs)) if len(jobs) == 1 else None


def plan(inputs, job, force):
    _, items = load_job(job)
    loops = read_json(ROOT / f'docs/motion/job{job:02d}-list.json', [])
    by_number = {row['n']: row for row in loops}
    by_action = {(row['who'], row['view'], row['action']): row for row in loops}
    library = read_json(ROOT / MOTION, {})
    plates = read_json(ROOT / PLATES, {})
    sources = read_json(ROOT / SOURCES, {})
    old_mouths = {}
    for path in (ROOT / 'docs/motion').rglob('*_closeup_mouths.png'):
        asset = asset_for(path.name)
        if asset:
            old_mouths.setdefault(asset.key, set()).add(path.name)
    tasks = {}
    skipped = 0
    for path, asset in inputs:
        if asset is None:
            print(f'IGNORE {path.name} (unrecognised filename)')
            continue
        destination = asset.output
        previous = sources.get(destination.as_posix())
        occupied = (ROOT / destination).exists()
        if asset.kind == 'motion':
            entry = library.get(asset.key, {})
            previous = entry.get('sheet') or previous
            occupied |= asset.key in library
        elif asset.kind == 'bg':
            previous = plates.get(asset.key, {}).get('sheet') or previous
            occupied |= asset.key in plates
        elif asset.kind == 'mouths':
            occupied |= (ROOT / asset.rig).exists()
            candidates = old_mouths.get(asset.key, set())
            if not previous and len(candidates) == 1:
                previous = next(iter(candidates))
        if destination in tasks:
            previous = tasks[destination].source.name
            occupied = True

        same = previous == path.name
        if asset.kind == 'motion' and previous:
            same = same_motion_source(previous, path.name)
        guarded = asset.kind in ('motion', 'bg', 'fg', 'prop', 'mouths')
        if occupied and guarded and not same and not force:
            print(f'SKIP {path.name} -> {destination} '
                  f'(already exists from {previous or "an unknown source"}. Use --force to replace.)')
            skipped += 1
            continue

        item = items.get(path.name, {})
        action = asset.name.removesuffix('-cu') if asset.view == 'closeup' else asset.name
        loop_row = by_number.get(asset.number, {})
        if (loop_row.get('who'), loop_row.get('view'), loop_row.get('action')) != (asset.who, asset.view, action):
            loop_row = by_action.get((asset.who, asset.view, action), {})
        loop = loop_row.get('loop', item.get('loop', False))
        preset = plate_preset(f'{asset.name} {item.get("desc", "")}') if asset.kind == 'bg' else 'none'
        tasks[destination] = Task(path, asset, loop, preset)
    return list(tasks.values()), skipped


def run_script(stage, script, *args):
    subprocess.run([sys.executable, '-B', str(ROOT / 'scripts' / script), *map(str, args)],
                   cwd=stage, check=True)


def write_json(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(value, indent=1) + '\n', encoding='utf-8')


def copy_image(source, output):
    output.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(source, output)


def cut_closeup(task, stage):
    """Keep the original cell registration since cut_action always aligns feet."""
    import numpy as np
    from PIL import Image
    from sheet_tools import foreground, load_rgba

    sheet, background = foreground(load_rgba(task.source))
    if background == 'uneven':
        raise ValueError(f'{task.source.name}: close-up needs transparency or a flat background')
    height, width = sheet.shape[:2]
    cell_w, cell_h = math.ceil(width / 4), math.ceil(height / 3)
    out = stage / task.asset.output
    out.mkdir(parents=True, exist_ok=True)
    heights = []
    for row in range(3):
        for col in range(4):
            frame = sheet[row * height // 3:(row + 1) * height // 3,
                          col * width // 4:(col + 1) * width // 4]
            ink = np.flatnonzero((frame[..., 3] > 128).any(axis=1))
            number = row * 4 + col + 1
            if not ink.size:
                raise ValueError(f'{task.source.name}: empty close-up cell {number}')
            heights.append(int(ink[-1] - ink[0] + 1))
            canvas = Image.new('RGBA', (cell_w, cell_h))
            canvas.paste(Image.fromarray(frame), (0, 0))
            canvas.save(out / f'f{number:02d}.png')
    print(f'{task.asset.key}: 12 frames, canvas {cell_w}x{cell_h}, fixed cell origin', flush=True)
    return dict(who=task.asset.who, action=task.asset.name, view=task.asset.view, frames=12,
                w=cell_w, h=cell_h, footX=cell_w / 2, footY=cell_h, figureH=max(heights),
                restH=heights[0], loop=task.loop, sheet=task.source.name)


def cut_overlay(task, stage, output):
    import numpy as np
    from PIL import Image
    from sheet_tools import foreground, load_rgba

    rgba = load_rgba(task.source)
    if np.any(rgba[..., 3] == 0):
        copy_image(task.source, output)
        return
    # Use the sheet pipeline's matte and decontaminate.py on only its edge band.
    keyed, background = foreground(rgba)
    if background not in ('flat green', 'flat colour') or not np.any(keyed[..., 3] > 128):
        raise ValueError(f'{task.source.name}: could not key a flat background')
    rgb = rgba[..., :3]
    border = np.concatenate((rgb[0], rgb[-1], rgb[:, 0], rgb[:, -1]))
    colour = ','.join(str(round(c)) for c in np.median(border, axis=0))
    matte = stage / 'overlay-matte.png'
    # decontaminate expects uncorrected RGB and a pre-cut alpha channel.
    rgba[..., 3] = keyed[..., 3]
    Image.fromarray(rgba).save(matte)
    output.parent.mkdir(parents=True, exist_ok=True)
    print(f'WARNING {task.source.name}: keyed {background} background ({colour})', flush=True)
    run_script(stage, 'decontaminate.py', matte, output, colour)


def contact_sheet(tasks, stage, path):
    from PIL import Image, ImageDraw

    tile_w, tile_h, cols = 260, 194, 5
    sheet = Image.new('RGB', (min(cols, len(tasks)) * tile_w, math.ceil(len(tasks) / cols) * tile_h),
                      '#ebe4d9')
    draw = ImageDraw.Draw(sheet)
    for index, task in enumerate(tasks):
        x, y = index % cols * tile_w, index // cols * tile_h
        output = stage / task.asset.output
        if output.is_dir():
            frames = sorted(output.glob('*.png'))
            compose = Image.new('RGBA', (240, 144))
            for i, frame in enumerate(frames):
                with Image.open(frame) as image:
                    tile = image.convert('RGBA')
                    tile.thumbnail((58, 46))
                    px, py = (i % 4) * 60, (i // 4) * 48
                    compose.paste(tile, (px + (60 - tile.width) // 2, py + (48 - tile.height) // 2))
        else:
            with Image.open(output) as image:
                compose = image.convert('RGBA')
                compose.thumbnail((tile_w - 12, 148))
        sheet.paste(compose, (x + (tile_w - compose.width) // 2, y + (154 - compose.height) // 2), compose)
        label = task.source.name
        draw.text((x + 6, y + 157), label[:38], fill='#24211d')
        draw.text((x + 6, y + 173), label[38:], fill='#24211d')
    path.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(path, quality=90, optimize=True)


def stage_job(tasks, stage, job, contact):
    from PIL import Image

    (stage / 'src').mkdir()
    outputs = set()
    motion = {}
    closeups = {}
    sources = read_json(ROOT / SOURCES, {})
    for task in tasks:
        asset = task.asset
        output = stage / asset.output
        with Image.open(task.source) as image:
            image.verify()
        if asset.kind == 'motion':
            if asset.view == 'closeup':
                closeups[asset.key] = cut_closeup(task, stage)
            else:
                flags = ['--loop'] if task.loop else []
                run_script(stage, 'cut_action.py', task.source, asset.who, asset.name, 4, 3,
                           '--view', asset.view, *flags)
        elif asset.kind == 'mouths':
            from cut_mouths import cut

            cut(task.source, asset.who, root=stage)
            outputs.add(asset.rig)
        elif asset.kind == 'bg':
            run_script(stage, 'add_plate.py', task.source, asset.name, task.preset)
        elif asset.kind in ('fg', 'prop'):
            cut_overlay(task, stage, output)
        else:
            copy_image(task.source, output)

        if asset.kind in ('motion', 'mouths'):
            archive = Path(f'docs/motion/job{job:02d}') / task.source.name
            copy_image(task.source, stage / archive)
            outputs.add(archive)
        sources[asset.output.as_posix()] = task.source.name
        outputs.add(asset.output)

    if (stage / MOTION).is_file():
        run_script(stage, 'measure_rest.py')
        motion = read_json(stage / MOTION)
    if motion or closeups:
        motion.update(closeups)
        write_json(stage / MOTION, motion)
        if any(task.asset.kind == 'motion' and task.asset.who == 'des' for task in tasks):
            # The matcher invokes the compressor via a path relative to its cwd.
            copy_image(ROOT / 'scripts/compress_frames.py', stage / 'scripts/compress_frames.py')
            copy_image(ROOT / 'docs/concepts/des-2d.png', stage / 'docs/concepts/des-2d.png')
            run_script(stage, 'match_colour.py', 'des', 'shirt')
            backups = stage / 'public/motion/_orig/des'
            if backups.is_dir():
                outputs.update(path.relative_to(stage) for path in backups.iterdir())
        run_script(stage, 'compress_frames.py',
                   *(task.asset.output for task in tasks if task.asset.kind == 'motion'))
        write_json(stage / MOTION, read_json(ROOT / MOTION, {}) | motion)
        outputs.add(MOTION)
    for task in tasks:
        if task.asset.kind == 'mouths':
            from compress_closeups import compress

            compress(stage / task.asset.output)
    if (stage / PLATES).is_file():
        plates = read_json(ROOT / PLATES, {})
        for key, entry in read_json(stage / PLATES).items():
            plates[key] = plates.get(key, {}) | entry
        write_json(stage / PLATES, plates)
        outputs.add(PLATES)

    write_json(stage / SOURCES, sources)
    contact_sheet(tasks, stage, stage / contact)
    return outputs | {SOURCES, contact}


@contextmanager
def ingest_lock():
    lock = ROOT / '.ingest-job.lock'
    try:
        lock.mkdir()
    except FileExistsError:
        raise ValueError(f'an ingest is already using {lock}') from None
    try:
        yield
    finally:
        lock.rmdir()


def publish(stage, outputs):
    """Replace staged outputs and restore the previous batch on publish failure."""
    changes = []
    try:
        for path in sorted(outputs):
            target = ROOT / path
            target.parent.mkdir(parents=True, exist_ok=True)
            backup = stage / 'previous' / path
            if target.exists():
                backup.parent.mkdir(parents=True, exist_ok=True)
                target.rename(backup)
            changes.append((target, backup))
            (stage / path).rename(target)
    except BaseException:
        for target, backup in reversed(changes):
            if target.is_dir():
                shutil.rmtree(target)
            elif target.exists():
                target.unlink()
            if backup.exists():
                backup.rename(target)
        raise


def describe(task):
    asset = task.asset
    if asset.kind == 'motion':
        cutter = 'fixed cells' if asset.view == 'closeup' else 'cut_action.py'
        anchor = 'none' if asset.view == 'closeup' else 'feet'
        detail = f'{cutter}, view={asset.view}, anchor={anchor}, loop={str(task.loop).lower()}'
    elif asset.kind == 'mouths':
        detail = 'cut_mouths.py, compress_closeups.py'
    elif asset.kind == 'bg':
        detail = f'add_plate.py, preset={task.preset}'
    elif asset.kind in ('fg', 'prop'):
        detail = 'copy alpha or key flat background with decontaminate.py'
    else:
        detail = 'copy'
    print(f'{asset.filename} -> {asset.output} ({detail})')


def ingest(inputs, job, dry_run, force):
    tasks, skipped = plan(inputs, job, force)
    contact = Path(f'docs/art/contact-job{job:02d}.jpg')
    for task in tasks:
        describe(task)
    if tasks:
        if any(task.asset.kind == 'motion' and task.asset.who == 'des' for task in tasks):
            print('Post-process: match_colour.py des shirt (new Des actions)')
        if any(task.asset.kind == 'motion' for task in tasks):
            print('Post-process: compress_frames.py (changed action frames)')
        if any(task.asset.kind in ('motion', 'mouths') for task in tasks):
            print(f'Source sheets: docs/motion/job{job:02d}/')
        print(f'Contact sheet: {contact}', flush=True)
        if not dry_run:
            with TemporaryDirectory(prefix='.ingest-job-', dir=ROOT) as temp:
                stage = Path(temp)
                outputs = stage_job(tasks, stage, job, contact)
                publish(stage, outputs)
    print(f'JOB {job:02d}: {len(tasks)} {"planned" if dry_run else "ingested"}, {skipped} skipped')
    return bool(skipped)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('folder', type=Path, help='Folder of downloaded images')
    parser.add_argument('--job', type=int, help='Job number, inferred from folder or asset numbers by default')
    parser.add_argument('--dry-run', action='store_true')
    parser.add_argument('--force', action='store_true', help='Replace assets owned by another or unknown source')
    args = parser.parse_args()
    folder = args.folder.resolve()
    if not folder.is_dir():
        parser.error(f'no such folder: {folder}')
    inputs = discover(folder)
    job = args.job if args.job is not None else infer_job(folder, inputs)
    if job is None or not 1 <= job <= 99:
        parser.error('supply --job NN when the job number cannot be inferred')
    os.chdir(ROOT)
    try:
        if args.dry_run:
            return ingest(inputs, job, True, args.force)
        with ingest_lock():
            return ingest(inputs, job, False, args.force)
    except (OSError, ValueError, subprocess.CalledProcessError) as error:
        parser.exit(1, f'Ingest failed: {error}\n')


if __name__ == '__main__':
    sys.exit(main())
