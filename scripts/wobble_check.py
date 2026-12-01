#!/usr/bin/env python3
"""Rank cut motion actions for between-frame changes in character design."""

import argparse
import hashlib
import json
import math
import re
import shutil
import subprocess
from dataclasses import dataclass
from pathlib import Path
from tempfile import NamedTemporaryFile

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
    'silhouette area': (.13, .14),
    'figure height': (.068, .13),
    'head size': (.11, .16),
    'head position': (.06, .11),
    'headwear/face colour': (.031, .08),
    'upper costume colour': (.030, .15),
    'lower costume colour': (.036, .09),
    'edge jitter': (.032, .09),
    'identity vs first': (.58, .05),
}
DESIGN_METRICS = (
    'silhouette area', 'figure height', 'head size', 'headwear/face colour',
    'upper costume colour', 'lower costume colour',
)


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
class Preview:
    number: int
    image: Image.Image


@dataclass
class Review:
    action: str
    entry: dict
    frames: list[Preview]
    score: int
    findings: dict[int, list[str]]
    untouched: bool
    visual: dict | None = None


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


def motion_tolerances(action, entry):
    view = entry.get('view', '')
    name = action.rsplit('/', 1)[-1]
    travelling = view.endswith(('-walk', '-run', '-fly')) or name.startswith(('skip-', 'hurry-'))
    factors = {name: 1.0 for name in METRICS}
    if travelling:
        # The planted boot alternates. A foot-aligned drawing can move quite
        # far sideways without a change in the character's proportions.
        factors.update({'head position': 2.8, 'edge jitter': 2.7, 'figure height': 1.5,
                        'lower costume colour': 1.35, 'identity vs first': 1.3})
    if view == 'wide':
        # Top-of-silhouette includes multiple characters and raised props.
        factors.update({'head size': 1.7, 'head position': 2.1, 'figure height': 1.45,
                        'edge jitter': 1.5, 'identity vs first': 1.3})
    return {name: limit * factors[name] for name, (limit, _) in METRICS.items()}


def severity(values, limits):
    return sum(weight * min(3, values.get(name, 0) / limits[name])
               for name, (_, weight) in METRICS.items())


def previews(frames):
    # Keep only contact-sheet-sized images once an action has been measured.
    # All cut frames in an action share the same cut canvas.
    largest = max((max(frame.image.size) for frame in frames), default=1)
    scale = min(1, 160 / largest)
    return [
        Preview(frame.number, frame.image.resize(
            tuple(max(1, round(dimension * scale)) for dimension in frame.image.size),
            Image.Resampling.LANCZOS))
        for frame in frames
    ]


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
        return Review(action, entry, previews(frames), 0, findings or {1: ['fewer than two readable frames']}, untouched)

    height = float(np.median([frame.height for frame in frames]))
    align_frames(frames, height)
    pairs = {}
    for before, after in zip(frames, frames[1:]):
        if before.number + 1 == after.number:
            pairs[before.number, after.number] = neighbour_metrics(before, after, height)
    if entry.get('loop') and frames[0].number == 1 and frames[-1].number == entry.get('frames', frames[-1].number):
        pairs[frames[-1].number, 1] = neighbour_metrics(frames[-1], frames[0], height)
    first = frames[0] if frames[0].number == 1 else None
    limits = motion_tolerances(action, entry)
    strengths = []
    for index, frame in enumerate(frames):
        before = frames[index - 1]
        after = frames[(index + 1) % len(frames)]
        incoming = pairs.get((before.number, frame.number), {})
        outgoing = pairs.get((frame.number, after.number), {})
        # An out-and-back jump implicates the middle drawing. A one-way
        # break still counts, with reduced weight on either side.
        local = {}
        between = neighbour_metrics(before, after, height) if incoming and outgoing else {}
        for name in incoming.keys() | outgoing.keys():
            left, right = incoming.get(name, 0), outgoing.get(name, 0)
            spike = max(0, left + right - between.get(name, left + right)) / 2
            local[name] = max(.82 * max(left, right), min(left, right) + .25 * spike)
        if first is not None and frame is not first:
            local['identity vs first'] = identity_distance(first, frame)
        ratios = {name: local.get(name, 0) / limit for name, limit in limits.items()}
        # A large isolated scale or palette jump is sufficient evidence to inspect a frame.
        design_peak = max(ratios[name] for name in DESIGN_METRICS)
        strength = max(severity(local, limits), .35 * min(3, design_peak))
        strengths.append(strength)
        strong = [name for name in METRICS if ratios[name] >= 1]
        design_signal = design_peak >= 1
        continuity_break = sum(name in strong for name in ('head position', 'edge jitter')) == 2
        if (strength >= .62 and design_signal) or (strength >= .74 and continuity_break):
            findings[frame.number] = [f'{name} {local[name]:.0%}' for name in strong]
    # The 90th percentile responds to isolated bad drawings. The median adds
    # weight to consistent boiling without forcing every action to be static.
    score = round(100 * math.exp(-.59 * (.75 * np.percentile(strengths, 90) + .25 * np.median(strengths))))
    if any(reason.startswith(('unreadable', 'missing')) for items in findings.values() for reason in items):
        score = min(score, 30)
    return Review(action, entry, previews(frames), score, findings, untouched)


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
    sheets = {item.get('sheet'): action for action, item in library.items()}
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
                rendered = MOTION / key if folder.is_relative_to(MOTION / '_orig') else folder
                rendered = rendered if rendered.is_dir() else folder
                if key in selected and selected[key] != rendered:
                    raise ValueError(f'multiple cut folders selected for {key}')
                selected[key] = rendered
            sheet_actions = {sheets[path.name] for path in actual.rglob('*_12f.png') if path.name in sheets}
            for action in sorted(sheet_actions):
                selected.setdefault(action, MOTION / action)
            if folders or sheet_actions:
                continue
        key = selector.strip('/')
        matches = [name for name, item in library.items()
                   if name == key or name.split('/')[0] == key or item.get('sheet') == candidate.name]
        if not matches:
            raise ValueError(f'no motion actions match {selector!r}')
        selected.update((name, MOTION / name) for name in matches)
    return selected


def cut_fingerprint(paths):
    # Visual decisions apply to these cuts and expire after a re-cut.
    digest = hashlib.sha256()
    for path in paths:
        digest.update(path.name.encode())
        digest.update(hashlib.sha256(path.read_bytes()).digest())
    return digest.hexdigest()


def analyse(selected, library, visual_reviews=None):
    reviews = []
    visual_reviews = visual_reviews or {}
    for action, folder in selected.items():
        entry = library.get(action, {})
        cuts = frame_paths(folder)
        originals = frame_paths(MOTION / '_orig' / action)
        use_originals = (folder == MOTION / action and bool(cuts)
                         and [path.name for path in cuts] == [path.name for path in originals])
        review = review_action(action, entry, originals if use_originals else cuts, use_originals)
        visual = visual_reviews.get(action)
        if visual and visual['cut_sha256'] == cut_fingerprint(cuts):
            review.visual = visual
            for number in visual.get('frames', []):
                review.findings.setdefault(number, []).append('visual review')
        reviews.append(review)
    return sorted(reviews, key=lambda review: (review.score, review.action))


def source_sheets():
    folder = ROOT / 'docs/motion'
    sources = {path.name: path.relative_to(ROOT).as_posix() for path in sorted(folder.rglob('*.png'))}
    # Sparse checkouts can hold the cut frames without the multi-megabyte sheets.
    if (ROOT / '.git').exists() and (git := shutil.which('git')):
        tracked = subprocess.run([git, 'ls-files', '-z', '--', 'docs/motion'],
                                 cwd=ROOT, capture_output=True, text=True, check=False)
        for name in tracked.stdout.split('\0'):
            if name.endswith('.png'):
                sources.setdefault(Path(name).name, name)
    return sources


def motion_briefs():
    briefs = {}
    for path in sorted((ROOT / 'docs/motion').glob('*-list.json')):
        for item in json.loads(path.read_text(encoding='utf-8')):
            if 'n' in item and 'desc' in item:
                briefs[str(item['n'])] = item['desc']
    # The redo descriptions carry corrections to the original action brief.
    path = ROOT / 'docs/prompts/redo-job02.txt'
    if path.is_file():
        for match in re.finditer(r'^(\d+) · [^\n]+\n    Reference: [^\n]+\n    ([^\n]+)',
                                 path.read_text(encoding='utf-8'), re.MULTILINE):
            number, description = match.groups()
            briefs[str(int(number))] = description
    return briefs


def findings_text(findings):
    grouped = {}
    for number, reasons in findings.items():
        for reason in reasons:
            match = re.fullmatch(r'(.+) (\d+)%', reason)
            name = match[1] if match else reason
            grouped.setdefault(name, {})[number] = int(match[2]) if match else None
    lines = []
    for name in [*METRICS, *sorted(grouped.keys() - METRICS.keys())]:
        if name not in grouped:
            continue
        frames = grouped[name]
        numbers = ', '.join(f'f{number:02d}' for number in sorted(frames))
        peak = max((value for value in frames.values() if value is not None), default=None)
        detail = f', peak {peak}%' if peak is not None else ''
        lines.append(f'{name} ({numbers}{detail})')
    return ' · '.join(lines)


def clean_cell(text):
    return text.replace('|', '\\|').replace('\n', ' ')


def contact_sheet(reviews, path, title='Motion library / worst smoothness first'):
    """Show the original cut canvas at a common scale within each action."""
    columns = max(12, max((len({f.number for f in r.frames} | r.findings.keys())
                           for r in reviews), default=0))
    width, height = 106, 111
    page = Image.new('RGB', (columns * width, 37 + max(1, len(reviews)) * height), '#f5f0e6')
    draw = ImageDraw.Draw(page)
    draw.text((10, 7), title, fill='#1d252c')
    draw.text((10, 21), 'Red marks frames for review. Every drawing in a row uses the same scale.', fill='#942c31')
    if not reviews:
        draw.text((10, 50), 'No actions scored', fill='#1d252c')
    for row, review in enumerate(reviews):
        top = 37 + row * height
        draw.rectangle((0, top, page.width, top + height - 1),
                       fill='#ece5d5' if row % 2 == 0 else '#f5f0e6')
        draw.text((8, top + 3), f'{review.action}   {review.score}/100', fill='#1d252c')
        by_number = {frame.number: frame for frame in review.frames}
        numbers = sorted(by_number.keys() | review.findings.keys())
        if review.frames:
            scale = min((width - 12) / max(frame.image.width for frame in review.frames),
                        (height - 35) / max(frame.image.height for frame in review.frames))
        for column, number in enumerate(numbers[:columns]):
            x = column * width
            frame = by_number.get(number)
            if frame:
                size = tuple(max(1, round(value * scale)) for value in frame.image.size)
                preview = frame.image.resize(size, Image.Resampling.LANCZOS)
                page.paste(preview, (x + (width - size[0]) // 2, top + 17), preview)
            bad = number in review.findings
            colour = '#ad232b' if bad else '#49535d'
            draw.text((x + 7, top + height - 15), f'f{number:02d}', fill=colour)
            if bad:
                draw.rectangle((x + 2, top + 16, x + width - 3, top + height - 2), outline=colour, width=3)
    page.save(path, quality=83, optimize=True)


def redo_priority(review):
    if not review.entry.get('sheet'):
        return False
    if review.visual:
        return review.visual['verdict'] == 'redraw'
    if review.score > 80:
        return False
    return any(sum(reason.startswith(DESIGN_METRICS) for reason in reasons) >= 2
               or (review.score <= 75 and any('costume colour' in reason for reason in reasons))
               for reasons in review.findings.values())


def write_outputs(reviews, root):
    art = root / 'docs/art'
    prompts = root / 'docs/prompts'
    art.mkdir(parents=True, exist_ok=True)
    prompts.mkdir(parents=True, exist_ok=True)
    sources = source_sheets()
    briefs = motion_briefs()
    redraws = [review for review in reviews if redo_priority(review)]
    redraw_keys = {review.action for review in redraws}
    report = [
        '# Motion smoothness report', '',
        f'{len(reviews)} actions · {sum(len(review.frames) for review in reviews):,} readable frames · '
        f'{sum(review.untouched for review in reviews)} actions measured from untouched cuts · '
        f'{sum(bool(review.findings) for review in reviews)} actions with flagged frames · '
        f'{len(redraws)} redraw candidates', '',
        '[Worst 30 contact sheet](wobble-worst.jpg) · [Redraw prompts](../prompts/redo-wobble.txt)', '',
        'Lower scores indicate larger measured changes. Feet alignment uses the bottom 12% of the '
        'silhouette. Close-ups use the crop baseline. Three central foreground bands approximate costume '
        'regions. Identity is local SSIM distance against the first aligned frame. Geometry and edge '
        'measurements also respond to planned acting, props and foot swaps. Redraw candidates need a '
        'design signal. A red border marks a measured or visually confirmed finding. The visual notes '
        'apply only to the cuts reviewed for calibration.', '',
        '| Action | Smoothness | Frame findings | Source sheet | Redraw candidate | Visual review |',
        '|---|---:|---|---|---|---|',
    ]
    redo = [
        f'REDO LIST – motion consistency ({len(redraws)} candidates)', '',
        'Review the numbered cut frames beside the original sheets before redrawing. Attach the named original sheet for each item.',
        'Save each new sheet with the filename below. Keep the original sheets for comparison.', '',
        'SHARED RULES (every item):',
        '- Make one transparent 4 × 3 sheet of 12 equal cells. Read left to right, top to bottom.',
        '- Keep the original camera, pose progression and timing. Retain any intentional costume, prop or expression change in the brief.',
        '- Keep the character design, face, build, costume details, colours and line weight consistent from cell to cell.',
        '- Use the most consistent drawing in the reference sheet as the model for all 12 cells.',
        '- Keep planted feet anchored for standing actions and preserve the framing for close-ups.',
        '- For items marked LOOP, make the last frame flow into the first.',
        '- The reported fNN numbers refer to the cut-frame order. Locate those poses in the sheet if a cell was skipped during cutting.',
        '', 'THE REDOS', '',
    ]
    for review in reviews:
        sheet = review.entry.get('sheet', '')
        source = sources.get(sheet)
        source_link = f'[{sheet}](../../{source})' if source else sheet or '—'
        findings = findings_text(review.findings)
        visual_note = review.visual['note'] if review.visual else ''
        if review.visual:
            label = {'good': 'Keep', 'recut': 'Recut', 'redraw': 'Redraw'}[review.visual['verdict']]
            visual_note = f'{label}. {visual_note}'
        fields = (review.action, str(review.score), findings or '—', source_link,
                  'Yes' if review.action in redraw_keys else '—', visual_note or '—')
        report.append('| ' + ' | '.join(map(clean_cell, fields)) + ' |')
        if review.action not in redraw_keys:
            continue
        prefix = re.match(r'\d+(?=_)', sheet)
        number = prefix[0] if prefix else '001'
        suffix = ' [LOOP]' if review.entry.get('loop') else ''
        if review.visual:
            corrections = review.visual['note']
        else:
            corrections = (f'Inspect {findings}. Keep the head scale, costume palette and drawing '
                           'proportions consistent through the flagged transitions.')
        redo.extend([
            f'{number} · {Path(sheet).stem}_v2.png  (motion){suffix}',
            f'    Reference: {sheet}' + (f' ({source})' if source else ''),
            f'    {briefs.get(str(int(number)), "Match the action and timing in the original sheet.")}',
            f'    WHAT TO CORRECT: {corrections}',
            '',
        ])
    (art / 'wobble-report.md').write_text('\n'.join(report) + '\n', encoding='utf-8')
    (prompts / 'redo-wobble.txt').write_text('\n'.join(redo).rstrip() + '\n', encoding='utf-8')
    contact_sheet(reviews[:30], art / 'wobble-worst.jpg')
    print(report[2])


def normalize_mild(entry, paths):
    """Propose bounded scale and anchor corrections on the original canvas."""
    if entry.get('view') != '34R' or not 2 <= len(paths) == entry.get('frames', len(paths)):
        return None
    frames = [load_frame(path, entry) for path in paths]
    median_height = float(np.median([frame.height for frame in frames]))
    ax, ay = np.median([frame.anchor for frame in frames], axis=0)
    if any(abs(frame.height / median_height - 1) > .055
           or np.linalg.norm(np.asarray(frame.anchor) - (ax, ay)) > .03 * median_height
           for frame in frames):
        return None
    fixed = []
    for frame in frames:
        inverse_scale = frame.height / median_height
        ox, oy = frame.anchor
        left, top, right, bottom = frame.image.getchannel('A').getbbox()
        if (ax + (left - ox) / inverse_scale < 0
                or ay + (top - oy) / inverse_scale < 0
                or ax + (right - ox) / inverse_scale > frame.image.width
                or ay + (bottom - oy) / inverse_scale > frame.image.height):
            return None
        inverse = (inverse_scale, 0, ox - ax * inverse_scale, 0, inverse_scale, oy - ay * inverse_scale)
        fixed.append(frame.image.transform(frame.image.size, Image.Transform.AFFINE, inverse,
                                           Image.Resampling.BICUBIC))
    return frames, fixed


def write_mild_fixes(reviews, selected, root):
    fixed_root = ROOT / 'public/motion-fixed'
    comparisons = []
    for review in reviews:
        action = review.action
        if (selected[action] != MOTION / action or review.score < 80 or redo_priority(review)
                or review.visual and review.visual['verdict'] == 'recut'):
            continue
        paths = frame_paths(selected[action])
        try:
            result = normalize_mild(review.entry, paths)
        except (OSError, ValueError) as error:
            print(f'Skipping normalisation of {action}: {error}')
            continue
        target = fixed_root / action
        if result is None or not target.resolve().is_relative_to(fixed_root):
            continue
        frames, fixed = result
        before = review_action(action, review.entry, paths, False)
        target.mkdir(parents=True, exist_ok=True)
        for frame, new_image in zip(frames, fixed):
            with NamedTemporaryFile(dir=target, suffix='.png', delete=False) as temp:
                pending = Path(temp.name)
            try:
                new_image.save(pending)
                pending.replace(target / frame.path.name)
            finally:
                pending.unlink(missing_ok=True)
        after = review_action(action, review.entry, frame_paths(target), False)
        comparisons.extend([
            Review(f'{action} / before', review.entry, before.frames, before.score, before.findings, False),
            Review(f'{action} / after', review.entry, after.frames, after.score, after.findings, False),
        ])
    if comparisons:
        contact_sheet(comparisons, root / 'docs/art/wobble-fixed.jpg', 'Mild normalisation / before and after')
    print(f'{len(comparisons) // 2} mild normalisations written to {fixed_root.relative_to(ROOT)}')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('paths', nargs='*', help='Action keys, character/action folders, cut frames or original sheet paths')
    parser.add_argument('--output-root', type=Path, default=ROOT,
                        help='Write docs/art and docs/prompts below this directory')
    parser.add_argument('--fix-mild', action='store_true',
                        help='Normalise small scale and position changes on selected standing cuts')
    args = parser.parse_args()
    if args.fix_mild and not args.paths:
        parser.error('--fix-mild requires at least one action selector')
    library = json.loads((ROOT / 'src/motion-library.json').read_text(encoding='utf-8'))
    try:
        selected = inputs(args.paths, library)
    except ValueError as error:
        parser.error(str(error))
    if not selected:
        parser.error('no motion actions found')
    calibration = ROOT / 'docs/art/wobble-calibration.json'
    visual = json.loads(calibration.read_text(encoding='utf-8')) if calibration.exists() else {}
    reviews = analyse(selected, library, visual)
    write_outputs(reviews, args.output_root)
    if args.fix_mild:
        write_mild_fixes(reviews, selected, args.output_root)


if __name__ == '__main__':
    main()
