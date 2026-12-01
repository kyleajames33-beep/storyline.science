# Shrink cut motion-library frames (public/motion/<who>/<action>/fNN.png) to 256-colour PNGs (~4.5x smaller).
# Dithered so soft painted shading doesn't band. Source sheets in docs/motion/ and the colour-match originals in
# public/motion/_orig/ are never touched, so any action can be re-cut at full quality with cut_action.py.
# Already-paletted frames are skipped, so it is safe to re-run after every ingest.
# usage: python3 scripts/compress_frames.py [public/motion/<who>[/<action>] ...]   (default: all of public/motion)
import sys, glob, os, io
from PIL import Image

roots = sys.argv[1:] or ['public/motion']
files = [f for r in roots for f in glob.glob(os.path.join(r, '**', 'f*.png'), recursive=True) if '/_orig/' not in f]
before = after = done = 0
for f in sorted(files):
    im = Image.open(f)
    size = os.path.getsize(f)
    if im.mode == 'P':  # already compressed
        before += size; after += size; continue
    q = im.convert('RGBA').quantize(256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.FLOYDSTEINBERG)
    buf = io.BytesIO(); q.save(buf, 'PNG', optimize=True)
    if buf.tell() < size:
        open(f, 'wb').write(buf.getvalue()); done += 1
    before += size; after += min(size, buf.tell())
print(f'{done} frames compressed; {before/1e6:.0f} MB -> {after/1e6:.0f} MB')
