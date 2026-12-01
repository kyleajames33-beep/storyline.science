# Shrink foreground layers, props and mouth-rig parts to dithered 256-colour PNGs (about 6x smaller), like
# compress_frames.py does for motion frames. Already-paletted files are skipped, so it is safe to re-run after each ingest.
# usage: python3 scripts/compress_layers.py [paths...]   (default: public/sets/fg public/props public/rig)
import sys, glob, os, io
from PIL import Image
roots = sys.argv[1:] or ['public/sets/fg', 'public/props', 'public/rig']
tot0 = tot1 = n = 0
for r in roots:
    for f in glob.glob(os.path.join(r, '**', '*.png'), recursive=True):
        im = Image.open(f); s = os.path.getsize(f)
        if im.mode == 'P': tot0 += s; tot1 += s; continue
        q = im.convert('RGBA').quantize(256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.FLOYDSTEINBERG)
        b = io.BytesIO(); q.save(b, 'PNG', optimize=True)
        if b.tell() < s: open(f, 'wb').write(b.getvalue()); n += 1
        tot0 += s; tot1 += min(s, b.tell())
print(f'{n} files compressed; {tot0/1e6:.0f} MB -> {tot1/1e6:.0f} MB')
