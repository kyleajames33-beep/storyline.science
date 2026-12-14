#!/usr/bin/env python3
"""Render a scene file.
  python3 pipeline/render_scene.py scenes/pilot-shots-1-8.json out/pilot-1-8.mp4
  python3 pipeline/render_scene.py scenes/pilot-shots-1-8.json --stills 40,150,300   (check frames first)
  python3 pipeline/render_scene.py scenes/pilot-shots-1-8.json --contact            (one frame per second)
"""
import argparse, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import cv2, numpy as np
from desmate.scene import Scene

ap = argparse.ArgumentParser()
ap.add_argument('scene'); ap.add_argument('out', nargs='?')
ap.add_argument('--stills'); ap.add_argument('--contact', action='store_true')
ap.add_argument('--crf', type=int, default=18)
a = ap.parse_args()
sc = Scene(a.scene)
print(f'{len(sc.shots)} shots, {sc.total} frames ({sc.total / sc.fps:.1f} s)')
for s in sc.shots:
    print(f'  {s["start"]:5d}  {s["n"]:4d}f  {s["d"]["id"]}')
if a.stills or a.contact:
    fr = [int(x) for x in a.stills.split(',')] if a.stills else list(range(0, sc.total, sc.fps))
    out = os.path.join(sc.work, 'stills')
    paths = sc.stills(fr, out)
    if a.contact:
        ims = [cv2.resize(cv2.imread(p), (384, 216)) for p in paths]
        while len(ims) % 6: ims.append(np.zeros_like(ims[0]))
        cv2.imwrite(os.path.join(sc.work, 'contact.jpg'), cv2.vconcat([cv2.hconcat(ims[i:i + 6]) for i in range(0, len(ims), 6)]))
        print(os.path.join(sc.work, 'contact.jpg'))
    else:
        print('\n'.join(paths))
else:
    print(sc.render(a.out or os.path.join(sc.work, 'render.mp4'), crf=a.crf))
