#!/usr/bin/env python3
"""Render the des robe-walk control or the chained JOB 38 frames at 1080p."""

import argparse
import shutil
import subprocess
import tempfile
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter


ROOT = Path(__file__).resolve().parents[1]
WIDTH, HEIGHT = 1920, 1080
HAT_X, GROUND_Y, FIGURE_HEIGHT = 880, 1000, 820
DWELL = 6  # Source exposures at 12 fps, half a second.


def read_sprite(path):
    with Image.open(path) as source:
        sprite = source.convert("RGBA")
    alpha = sprite.getchannel("A")
    mask = alpha.point(lambda value: 255 if value >= 128 else 0)
    bounds = mask.getbbox()
    if bounds is None or alpha.getextrema()[0] != 0:
        raise ValueError(f"{path.name}: expected opaque figure pixels and transparent background")
    left, top, right, bottom = bounds
    hat = mask.crop((left, top, right, top + max(1, (bottom - top) * 16 // 100)))
    # The brim is the widest run in the upper silhouette.
    brim = max(
        (hat.crop((0, row, hat.width, row + 1)).getbbox()
         for row in range(hat.height)),
        key=lambda box: box[2] - box[0] if box else 0,
    )
    return sprite, left + (brim[0] + brim[2]) / 2, bottom, bottom - top


def render(paths, destination, *, control):
    sprites = [read_sprite(path) for path in paths]
    if any(sprite.size != sprites[0][0].size for sprite, *_ in sprites):
        raise ValueError("Walk sprites must share the same canvas dimensions")
    # One scale for the shot. Per-frame height normalisation would erase the bob.
    scale = FIGURE_HEIGHT / sprites[0][3]
    plate = Image.open(ROOT / "public/plates/yard-night-crashed.jpg").convert("RGBA")
    plate = plate.resize((round(WIDTH * 1.35), round(HEIGHT * 1.35)), Image.Resampling.LANCZOS)

    walk = tuple(range(len(sprites)))
    # The control has a full cycle. The required A inputs stop at the opposite step.
    exposures = walk * 2 if control else (0,) * DWELL + walk + (walk[-1],) * DWELL
    last_step = None
    step = 0
    destination.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="des-walk-") as tmp:
        for i, index in enumerate(exposures):
            if last_step is not None and index != last_step:
                step += 1
            last_step = index
            sprite, hat_x, foot_y, _ = sprites[index]
            x = round(HAT_X - hat_x * scale)
            y = round(GROUND_Y - foot_y * scale)
            scroll = 60 + 20 * step
            stage = plate.crop((scroll, plate.height - HEIGHT, scroll + WIDTH, plate.height))
            shadow = Image.new("L", stage.size)
            ImageDraw.Draw(shadow).ellipse((HAT_X - 156, GROUND_Y - 14,
                                            HAT_X + 171, GROUND_Y + 25), fill=105)
            stage.paste((28, 15, 12), mask=shadow.filter(ImageFilter.GaussianBlur(15)))
            actor = sprite.resize(
                (round(sprite.width * scale), round(sprite.height * scale)),
                Image.Resampling.LANCZOS,
            )
            stage.alpha_composite(actor, (x, y))
            frame = stage.convert("RGB")
            frame.save(Path(tmp) / f"{i:03d}.png")
            if (control and i == 0) or (not control and DWELL <= i < DWELL + len(walk)):
                frame.save(destination / f"still-{index + 1:02d}.png")

        subprocess.run([
            "ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-framerate", "12",
            "-i", str(Path(tmp) / "%03d.png"), "-vf", "fps=24", "-c:v", "libx264",
            "-crf", "16", "-pix_fmt", "yuv420p", "-movflags", "+faststart",
            str(destination / "walk.mp4"),
        ], check=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("test", choices=("0", "A"))
    parser.add_argument("--frames", type=Path, help="Directory containing A-02.png through A-07.png")
    parser.add_argument("--output", type=Path)
    args = parser.parse_args()

    control = args.test == "0"
    if control:
        originals = ROOT / "public/motion/_orig/des/robe-walk"
        paths = [originals / f"f{i:02d}.png" for i in range(1, 13)]
    else:
        if args.frames is None:
            parser.error("Test A requires --frames")
        paths = [ROOT / "docs/tests/des-robe-walk-f01-x2.png"]
        paths.extend(args.frames / f"A-{i:02d}.png" for i in range(2, 8))

    missing = [str(path) for path in paths if not path.is_file()]
    if missing:
        parser.error("Missing walk frames: " + ", ".join(missing))
    if not shutil.which("ffmpeg"):
        parser.error("FFmpeg is required to encode the review clip")

    try:
        render(paths, args.output or ROOT / "out/motion-tests" / args.test, control=control)
    except ValueError as error:
        parser.error(str(error))


if __name__ == "__main__":
    main()
