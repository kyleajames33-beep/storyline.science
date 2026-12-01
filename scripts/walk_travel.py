# Measure how far the planted foot actually moves back between consecutive drawings (sole-strip matching),
# and set the cycle travel to the total, so a steady move keeps the feet as still as the drawings allow.
import numpy as np, json, sys
from PIL import Image
name = sys.argv[1]
J = json.load(open(f'src/rig-{name}.json')); order = J['order']
def sole(k, rows=16):
    a = np.array(Image.open(f'docs/concepts/{name}/w{k}.png'))[..., 3] > 128
    g = J['ground']; return a[g - rows:g + 1].astype(float)
steps = []
for i, k in enumerate(order):
    a, b = sole(k), sole(order[(i + 1) % len(order)])
    sc = []
    for s in range(0, 90):
        bb = np.zeros_like(b); bb[:, s:] = b[:, :b.shape[1] - s]
        sc.append((a * bb).sum() / (np.sqrt(a.sum() * bb.sum()) + 1))
    steps.append(int(np.argmax(sc)))
med = float(np.median(steps))
J['steps'] = steps; J['cycle'] = int(round(sum(min(s, 2.5 * med + 5) for s in steps)))
json.dump(J, open(f'src/rig-{name}.json', 'w'), indent=1)
print(name, steps, 'cycle', J['cycle'])
