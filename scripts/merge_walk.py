# Merge drawings from several cut walk sets into one cycle at a common scale (by figure height), then trace.
# usage: python3 scripts/merge_walk.py <outname> <set:k,set:k,...>
import numpy as np, json, sys, os, vtracer
from PIL import Image
out, picks = sys.argv[1], [p.split(':') for p in sys.argv[2].split(',')]
sets = {s: json.load(open(f'src/rig-{s}.json')) for s, _ in picks}
ref = max(max(f['height'] for f in sets[s]['frames']) for s in sets)  # match the tallest set
first = picks[0][0]
scale = {s: max(f['height'] for f in sets[first]['frames']) / max(f['height'] for f in sets[s]['frames']) for s in sets}
W = int(max(sets[s]['w'] * scale[s] for s in sets)) + 20; H = int(max(sets[s]['h'] * scale[s] for s in sets)) + 20
G, CX = H - 20, W // 2
os.makedirs(f'docs/concepts/{out}', exist_ok=True); os.makedirs(f'public/rig/{out}', exist_ok=True)
frames = []
for i, (s, k) in enumerate(picks):
    J = sets[s]; sc = scale[s]
    im = Image.open(f'docs/concepts/{s}/w{k}.png').convert('RGBA')
    im = im.resize((round(J['w'] * sc), round(J['h'] * sc)), Image.LANCZOS)
    can = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    can.alpha_composite(im, (round(CX - J['cx'] * sc), round(G - J['ground'] * sc)))
    p = f'docs/concepts/{out}/w{i}.png'; can.save(p)
    cfg = vtracer.Config()
    for key, v in dict(hierarchical='stacked', mode='spline', filter_speckle=4, color_precision=6, layer_difference=14, corner_threshold=60, length_threshold=4.0, max_iterations=10, splice_threshold=45, path_precision=2).items(): setattr(cfg, key, v)
    cfg.convert_file(p, f'public/rig/{out}/w{i}.svg')
    frames.append(dict(src=f'{s}:{k}', height=round(J['frames'][int(k)]['height'] * sc)))
json.dump({'w': W, 'h': H, 'ground': G, 'cx': CX, 'frames': frames}, open(f'src/rig-{out}.json', 'w'), indent=1)
print(out, W, H, [f['height'] for f in frames])
