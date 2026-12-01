# Measure each library action's rest-pose height (frame 1, feet to top) and a head-width scale cue.
# Writes restH into src/motion-library.json; prints pose estimates (restH/headW vs the character's median).
import json, numpy as np
from PIL import Image
from collections import defaultdict
lib = json.load(open('src/motion-library.json'))
cue = {}
for k, e in lib.items():
    a = np.array(Image.open(f"public/motion/{k}/f01.png").convert("RGBA"))[..., 3] > 128
    rows = np.nonzero(a.any(1))[0]; top = rows.min(); foot = e['footY']
    H = foot - top; e['restH'] = float(H)
    band = a[top: top + int(H * 0.14)]
    cue[k] = H / max(1, np.percentile(band.sum(1), 90))
json.dump(lib, open('src/motion-library.json', 'w'), indent=1)
by = defaultdict(list)
for k in cue: by[k.split('/')[0]].append(cue[k])
for k in sorted(cue):
    m = np.median(by[k.split('/')[0]]); r = cue[k] / m
    if abs(r - 1) > 0.15: print(f'{k:34s} restH {lib[k]["restH"]:5.0f}  pose~{r:.2f}')
