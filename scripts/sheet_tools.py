"""Shared image operations for 4×3 ChatGPT sheets."""
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]


def load_rgba(path):
    with Image.open(path) as image:
        return np.array(image.convert('RGBA'))


def foreground(rgba):
    """Return RGBA and a background description, preserving all foreground pieces."""
    if np.mean(rgba[..., 3] < 64) > .025:
        return rgba, 'transparent'
    rgb = rgba[..., :3].astype(np.float32)
    border = np.concatenate((rgb[0], rgb[-1], rgb[:, 0], rgb[:, -1]))
    base = np.median(border, axis=0)
    distance = np.linalg.norm(rgb - base, axis=2)
    green = base[1] > 150 and base[1] - max(base[0], base[2]) > 75
    # Compare to the sampled key colour so dark green foliage survives.
    near_border = np.linalg.norm(border - base, axis=1) < (44 if green else 23)
    flat = near_border.mean() >= .64
    start, end = (24, 112) if green else (15, 53)
    alpha = np.clip((distance - start) / (end - start), 0, 1)
    # Only remove light, key-coloured pixels accessible from the outside. This
    # preserves enclosed pale details such as eyes and cream-coloured clothing.
    if not green:
        _, labels = cv2.connectedComponents(np.asarray(alpha < .72, np.uint8))
        outside = np.unique(np.concatenate((labels[0], labels[-1], labels[:, 0], labels[:, -1])))
        outside = outside[outside != 0]
        alpha[~np.isin(labels, outside)] = 1
    safe_alpha = np.maximum(alpha[..., None], .04)
    clean = (rgb - (1 - alpha[..., None]) * base) / safe_alpha
    if green:
        spill = (alpha > 0) & (alpha < 1)
        clean[..., 1][spill] = np.minimum(clean[..., 1][spill], np.maximum(clean[..., 0], clean[..., 2])[spill] + 12)
    result = np.dstack((np.clip(clean, 0, 255), np.minimum(alpha * 255, rgba[..., 3])))
    return result.astype(np.uint8), ('flat green' if green else 'flat colour') if flat else 'uneven'


def seams(mask, count, axis):
    """Look for near-regular gutters. Return their positions and ink occupancy."""
    ink = mask.mean(axis=axis)
    step = len(ink) / count
    edges = [0]
    density = []
    for i in range(1, count):
        target = round(i * step)
        radius = round(step * .12)
        choices = np.arange(max(1, target - radius), min(len(ink), target + radius + 1))
        index = int(choices[np.argmin(ink[choices] + .05 * np.abs(choices - target) / max(radius, 1))])
        edges.append(index)
        density.append(ink[index])
    return [*edges, len(ink)], max(density)


def split_sheet(rgba):
    if min(rgba.shape[:2]) < 24:
        raise ValueError('image is too small for twelve cells')
    keyed, background = foreground(rgba)
    mask = keyed[..., 3] > 128
    xs, x_ink = seams(mask, 4, 0)
    ys, y_ink = seams(mask, 3, 1)
    cells = [keyed[y0:y1, x0:x1].copy() for y0, y1 in zip(ys, ys[1:]) for x0, x1 in zip(xs, xs[1:])]
    return cells, background, max(x_ink, y_ink)


def components(rgba):
    mask = np.asarray(rgba[..., 3] > 128, np.uint8)
    _, labels, stats, _ = cv2.connectedComponentsWithStats(mask, connectivity=8)
    if len(stats) == 1 or stats[1:, cv2.CC_STAT_AREA].max() < 14:
        return mask * 0, []
    order = sorted(range(1, len(stats)), key=lambda i: stats[i, cv2.CC_STAT_AREA], reverse=True)
    lead = order[0]
    minimum = max(14, stats[lead, cv2.CC_STAT_AREA] * .018)
    meaningful = [i for i in order if stats[i, cv2.CC_STAT_AREA] >= minimum]
    return np.asarray(labels == lead, np.uint8), [tuple(map(int, stats[i])) for i in meaningful]


def gray(rgba):
    opacity = rgba[..., 3].astype(np.float32) / 255
    value = cv2.cvtColor(rgba[..., :3], cv2.COLOR_RGB2GRAY).astype(np.float32)
    return value * opacity + 235 * (1 - opacity)


def face_box(box, mate=False):
    x, y, w, h = box[:4]
    # The upper-middle head band keeps the eyes and bridge of the nose and
    # excludes the jaw and shoulders. For Mate use the bark below her eyes.
    top, bottom = (.43, .70) if mate else (.27, .51)
    return (round(x + w * .24), round(y + h * top), round(x + w * .85), round(y + h * bottom))


def register(base, frame, region, *, refine=False, measure_residual=True):
    """Return base-to-source transform, patch agreement and residual displacement."""
    x0, y0, x1, y1 = region
    patch = base[y0:y1, x0:x1]
    if min(patch.shape) < 5 or patch.std() < 4:
        return np.eye(2, 3, dtype=np.float32), 0., None
    search_x, search_y = max(1, x0 - base.shape[1] // 5), max(1, y0 - base.shape[0] // 5)
    search = frame[search_y:min(frame.shape[0], y1 + base.shape[0] // 5),
                   search_x:min(frame.shape[1], x1 + base.shape[1] // 5)]
    if any(a < b for a, b in zip(search.shape, patch.shape)):
        return np.eye(2, 3, dtype=np.float32), 0., None
    score = cv2.matchTemplate(search, patch, cv2.TM_CCOEFF_NORMED)
    _, match, _, (mx, my) = cv2.minMaxLoc(score)
    warp = np.array([[1, 0, mx + search_x - x0], [0, 1, my + search_y - y0]], np.float32)
    if match >= .36 and refine:
        # Run ECC directly on paired windows. Restrict the model to a rigid
        # motion: independent scale or skew would warp the eyes and costume.
        moving = cv2.getRectSubPix(frame, (x1 - x0, y1 - y0),
                                    (mx + search_x + (x1 - x0 - 1) / 2,
                                     my + search_y + (y1 - y0 - 1) / 2))
        try:
            cc, fit = cv2.findTransformECC(patch.copy(), moving, None, cv2.MOTION_EUCLIDEAN,
                                          (cv2.TERM_CRITERIA_COUNT | cv2.TERM_CRITERIA_EPS, 35, 1e-4))
            if cc >= match and abs(fit[0, 1]) < .12 and np.linalg.norm(fit[:, 2]) < min(patch.shape) * .18:
                offset = np.array([x0, y0], dtype=np.float32)
                warp[:, 2] += fit[:, 2] + offset - fit[:, :2] @ offset
                warp[:, :2] = fit[:, :2]
        except cv2.error:
            pass
    if not measure_residual:
        return warp, match, None
    aligned = cv2.warpAffine(frame, warp, base.shape[::-1],
                             flags=cv2.INTER_LINEAR | cv2.WARP_INVERSE_MAP, borderValue=235)
    # Re-track smaller patches after registration to measure leftover motion.
    # Ignore ambiguous patches so deliberate expression changes don't dominate.
    residual = []
    for left, right in ((x0, (x0 + x1) // 2), ((x0 + x1) // 2, x1)):
        sample = base[y0:y1, left:right]
        if min(sample.shape) < 5 or sample.std() < 6:
            continue
        margin = max(3, min(patch.shape) // 4)
        sx, sy = max(0, left - margin), max(0, y0 - margin)
        nearby = aligned[sy:y1 + margin, sx:right + margin]
        _, quality, _, (px, py) = cv2.minMaxLoc(cv2.matchTemplate(nearby, sample, cv2.TM_CCOEFF_NORMED))
        if quality > .59:
            residual.append(np.hypot(px + sx - left, py + sy - y0))
    return warp, match, float(np.median(residual)) if residual else None
