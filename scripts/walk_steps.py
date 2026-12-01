# Steady walk speed from stride length: heel-to-heel distance between the two feet in the widest drawing.
# usage: python3 scripts/walk_steps.py <name> <order comma list>
import numpy as np, json, sys
from PIL import Image
from scipy import ndimage
name, order = sys.argv[1], [int(x) for x in sys.argv[2].split(',')]
J = json.load(open(f'src/rig-{name}.json'))
best = 0
for k in order:
    a = np.array(Image.open(f'docs/concepts/{name}/w{k}.png'))[..., 3] > 128
    g = J['ground']; strip = a[g - 10:g + 1]
    lab, n = ndimage.label(strip.any(axis=0))
    if n >= 2:
        spans = ndimage.find_objects(lab)
        heels = sorted(s[0].start for s in spans)
        best = max(best, heels[-1] - heels[0])
J['order'], J['cycle'] = order, int(2 * best)
json.dump(J, open(f'src/rig-{name}.json', 'w'), indent=1)
print(name, 'stride', best, 'cycle', 2 * best)
