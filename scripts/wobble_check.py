#!/usr/bin/env python3
"""Rank cut motion actions for between-frame changes in character design."""

import argparse
import json
import math
import re
from dataclasses import dataclass
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

ROOT = Path(__file__).resolve().parent.parent
MOTION = ROOT / 'public/motion'
FRAME_NAME = re.compile(r'f(\d+)\.png$')
ANALYSIS_HEIGHT = 144

# Measurement, tolerance, and contribution to a frame's severity.
# Relative geometry is expressed as a log ratio or a fraction of figure height.
METRICS = {
    'silhouette area': (.15, .13),
    'figure height': (.075, .14),
    'head size': (.15, .12),
    'head position': (.06, .12),
    'headwear/face colour': (.075, .07),
    'upper costume colour': (.075, .10),
    'lower costume colour': (.075, .06),
    'edge jitter': (.031, .16),
    'identity vs first': (.35, .10),
}


@dataclass
class Frame:
    number: int
    path: Path
    image: Image.Image
    area: int
    height: int
    anchor: tuple[float, float]
    head_size: float
    head_position: np.ndarray
    colours: dict
    gray: np.ndarray | None = None
    mask: np.ndarray | None = None
    edge: np.ndarray | None = None
    edge_distance: np.ndarray | None = None


@dataclass
class Review:
    action: str
    entry: dict
    frames: list[Frame]
    score: int
    findings: dict[int, list[str]]
    untouched: bool


def costume_histograms(rgb, mask, bounds, closeup):
    """Use foreground pixels in three central bands as costume proxies."""
    left, top, right, bottom = bounds
    height, width = bottom - top, right - left
    inset = round(width * .16)
    regions = (
        ('headwear/face colour', .0, .33 if not closeup else .55),
        ('upper costume colour', .31 if not closeup else .57, .60 if not closeup else .85),
        ('lower costume colour', .60 if not closeup else .85, 1.0),
    )
    result = {}
    for name, start, end in regions:
        rows = slice(top + round(start * height), top + round(end * height))
        cols = slice(left + inset, right - inset)
        pixels = rgb[rows, cols][mask[rows, cols]]
        if len(pixels) < 20:
            continue
        r, g, b = (pixels[::max(1, len(pixels) // 5000)].T / 255)
        luma = .299 * r + .587 * g + .114 * b
        # Cumulative histograms let nearby shades have a small transport cost.
        channels = (luma, .5 + .564 * (b - luma), .5 + .713 * (r - luma))
        result[name] = np.array([
            np.histogram(channel, bins=24, range=(0, 1))[0].cumsum() / len(r)
            for channel in channels
        ])
    return result


def load_frame(path, entry):
    with Image.open(path) as source:
        image = source.convert('RGBA')
    rgba = np.asarray(image)
    mask = rgba[..., 3] > 127
    ys, xs = np.nonzero(mask)
    if not len(ys):
        raise ValueError('empty silhouette')
    left, right = int(xs.min()), int(xs.max()) + 1
    top, bottom = int(ys.min()), int(ys.max()) + 1
    height = bottom - top
    closeup = entry.get('view') == 'closeup' or entry.get('action', '').endswith('-cu')
    # Same lower 12% and sole definition as cut_action.py. For close-ups,
    # use crop centre and baseline as the shoulder framing reference.
    if closeup:
        anchor = (image.width / 2, image.height - 1)
    else:
        sole = bottom - 1
        boots = xs[ys > sole - max(1, .12 * (height - 1))]
        anchor = (float(np.median(boots)), sole)
    head = ys < top + max(1, math.ceil(.3 * height))
    number = int(FRAME_NAME.fullmatch(path.name)[1])
    return Frame(
        number, path, image, len(xs), height, anchor, math.sqrt(head.sum()),
        np.array([xs[head].mean(), ys[head].mean()]) - anchor,
        costume_histograms(rgba[..., :3], mask, (left, top, right, bottom), closeup),
    )


def align_frames(frames, height):
    # One scale for the whole action preserves actual changes in figure size.
    scale = ANALYSIS_HEIGHT / height
    left = max(frame.anchor[0] for frame in frames)
    top = max(frame.anchor[1] for frame in frames)
    right = max(frame.image.width - frame.anchor[0] for frame in frames)
    bottom = max(frame.image.height - frame.anchor[1] for frame in frames)
    size = (math.ceil((left + right) * scale) + 4, math.ceil((top + bottom) * scale) + 4)
    for frame in frames:
        transform = (1 / scale, 0, frame.anchor[0] - left - 2 / scale,
                     0, 1 / scale, frame.anchor[1] - top - 2 / scale)
        aligned = frame.image.transform(size, Image.Transform.AFFINE, transform, Image.Resampling.BILINEAR)
        frame.mask = np.asarray(aligned.getchannel('A')) > 127
        matte = Image.new('RGBA', size, (128, 128, 128, 255))
        matte.alpha_composite(aligned)
        frame.gray = np.asarray(matte.convert('L'), dtype=np.float32) / 255
        gray = ndimage.gaussian_filter(frame.gray, .8)
        gradient = np.hypot(ndimage.sobel(gray, axis=0), ndimage.sobel(gray, axis=1))
        outline = frame.mask ^ ndimage.binary_erosion(frame.mask)
        frame.edge = outline | ((gradient > .27) & frame.mask)
        frame.edge_distance = ndimage.distance_transform_edt(~frame.edge)


def identity_distance(first, frame):
    # Local SSIM over the union of both figures so background cannot inflate it.
    a, b = first.gray, frame.gray
    mean_a, mean_b = ndimage.gaussian_filter(a, 1.5), ndimage.gaussian_filter(b, 1.5)
    variance_a = ndimage.gaussian_filter(a * a, 1.5) - mean_a * mean_a
    variance_b = ndimage.gaussian_filter(b * b, 1.5) - mean_b * mean_b
    covariance = ndimage.gaussian_filter(a * b, 1.5) - mean_a * mean_b
    luminance = (2 * mean_a * mean_b + .01 ** 2) / (mean_a ** 2 + mean_b ** 2 + .01 ** 2)
    structure = (2 * covariance + .03 ** 2) / (variance_a + variance_b + .03 ** 2)
    return float(np.clip(1 - (luminance * structure)[first.mask | frame.mask].mean(), 0, 1))


def neighbour_metrics(before, after, height):
    edge = (before.edge_distance[after.edge].mean() + after.edge_distance[before.edge].mean()) / 2
    values = {
        'silhouette area': abs(math.log(after.area / before.area)),
        'figure height': abs(math.log(after.height / before.height)),
        'head size': abs(math.log(after.head_size / before.head_size)),
        'head position': float(np.linalg.norm(after.head_position - before.head_position) / height),
        'edge jitter': float(edge / ANALYSIS_HEIGHT),
    }
    for region in before.colours.keys() & after.colours.keys():
        per_channel = np.abs(before.colours[region] - after.colours[region]).mean(axis=1)
        values[region] = float(np.dot(per_channel, [.36, .32, .32]))
    return values


def severity(values):
    return sum(weight * min(3, values.get(name, 0) / tolerance)
               for name, (tolerance, weight) in METRICS.items())


def review_action(action, entry, paths, untouched):
    frames = []
    findings = {}
    for path in paths:
        try:
            frames.append(load_frame(path, entry))
        except (OSError, ValueError) as error:
            findings[int(FRAME_NAME.fullmatch(path.name)[1])] = [f'unreadable frame ({error})']
    seen = {int(FRAME_NAME.fullmatch(path.name)[1]) for path in paths}
    for number in sorted(set(range(1, entry.get('frames', 0) + 1)) - seen):
        findings[number] = ['missing cut frame']
    if len(frames) < 2:
        return Review(action, entry, frames, 0, findings or {1: ['fewer than two readable frames']}, untouched)

    height = float(np.median([frame.height for frame in frames]))
    align_frames(frames, height)
    pairs = {}
    for before, after in zip(frames, frames[1:]):
        if before.number + 1 == after.number:
            pairs[before.number, after.number] = neighbour_metrics(before, after, height)
    if entry.get('loop') and frames[0].number == 1 and frames[-1].number == entry.get('frames', frames[-1].number):
        pairs[frames[-1].number, 1] = neighbour_metrics(frames[-1], frames[0], height)
    first = frames[0] if frames[0].number == 1 else None
    strengths = []
    for index, frame in enumerate(frames):
        before = frames[index - 1]
        after = frames[(index + 1) % len(frames)]
        incoming = pairs.get((before.number, frame.number), {})
        outgoing = pairs.get((frame.number, after.number), {})
        # A two-sided spike strongly implicates this drawing. A single break
        # still contributes, with its side shown so the artist can inspect both.
        local = {name: .75 * max(incoming.get(name, 0), outgoing.get(name, 0))
                 + .25 * min(incoming.get(name, 0), outgoing.get(name, 0))
                 for name in incoming.keys() | outgoing.keys()}
        if first is not None and frame is not first:
            local['identity vs first'] = identity_distance(first, frame)
        strength = severity(local)
        strengths.append(strength)
        strong = [name for name, (limit, _) in METRICS.items() if local.get(name, 0) >= limit]
        if strength >= .64 and any(name != 'identity vs first' for name in strong):
            findings[frame.number] = [
                f'{name} {local[name]:.0%}' for name in strong
            ]
    # The 90th percentile responds to isolated bad drawings. The median adds
    # weight to consistent boiling without forcing every action to be static.
    score = round(100 * math.exp(-.59 * (.75 * np.percentile(strengths, 90) + .25 * np.median(strengths))))
    if any(reason.startswith(('unreadable', 'missing')) for items in findings.values() for reason in items):
        score = min(score, 30)
    return Review(action, entry, frames, score, findings, untouched)


def frame_paths(folder):
    return sorted((path for path in folder.glob('f*.png') if FRAME_NAME.fullmatch(path.name)),
                  key=lambda path: int(FRAME_NAME.fullmatch(path.name)[1]))


def inputs(selectors, library):
    """Accept action keys, action/character directories, frame files or sheet names."""
    if not selectors:
        keys = set(library)
        keys.update(f'{path.parent.parent.name}/{path.parent.name}' for path in MOTION.glob('*/*/f*.png')
                    if path.parent.parent.name != '_orig' and FRAME_NAME.fullmatch(path.name))
        return {key: MOTION / key for key in sorted(keys)}

    selected = {}
    for selector in selectors:
        candidate = Path(selector)
        actual = candidate.resolve()
        if not actual.exists() and not candidate.is_absolute():
            actual = (ROOT / candidate).resolve()
        if actual.is_file() and FRAME_NAME.fullmatch(actual.name):
            actual = actual.parent
        if actual.is_dir():
            folders = {path.parent for path in actual.rglob('f*.png') if FRAME_NAME.fullmatch(path.name)}
            for folder in sorted(folders):
                key = '/'.join(folder.parts[-2:])
                if (MOTION / key).is_dir() and not folder.is_relative_to(MOTION):
                    raise ValueError(f'{folder} conflicts with registered action {key}')
                rendered = MOTION / key if folder.is_relative_to(MOTION / '_orig') else folder
                selected[key] = rendered if rendered.is_dir() else folder
            if folders:
                continue
        key = selector.strip('/')
        matches = [name for name, item in library.items()
                   if name == key or name.split('/')[0] == key or item.get('sheet') == candidate.name]
        if not matches:
            raise ValueError(f'no motion actions match {selector!r}')
        selected.update((name, MOTION / name) for name in matches)
    return selected


def analyse(selected, library):
    reviews = []
    for action, folder in selected.items():
        entry = library.get(action, {})
        paths = frame_paths(folder)
        originals = frame_paths(MOTION / '_orig' / action)
        complete = bool(paths) and {path.name for path in paths} == {path.name for path in originals}
        originals = complete and folder == MOTION / action
        if originals:
            paths = frame_paths(MOTION / '_orig' / action)
        reviews.append(review_action(action, entry, paths, originals))
    return sorted(reviews, key=lambda review: (review.score, review.action))
