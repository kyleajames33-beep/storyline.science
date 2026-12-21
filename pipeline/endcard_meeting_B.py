"""Two title endings for the "Des finds Mate" Short, for Kyle to choose from. No title at the start: the episode checklist
says the story comes first.

  A  "sky":   the last shot carries on; DES & MATE pops up in the night sky above them
  B  "page":  cut to her notebook; her handwriting puts the name down

  python3 pipeline/endcard_meeting_B.py still A 61.5 62.5    -> out/meetingB-end/A_*.jpg
  python3 pipeline/endcard_meeting_B.py render A             -> out/Meeting_B_end_A.mp4 (the approved v4 up to the last cut, then the new ending)
"""
import math, os, subprocess, sys
MODE, CARD = sys.argv[1], sys.argv[2]
os.environ['MEETING_DUR'] = '63.75' if CARD == 'A' else '61.25'
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import shot_meeting_B_full as sh                          # noqa: E402
ROOT, FPS, OW, OH = sh.ROOT, sh.FPS, sh.OW, sh.OH
WORK = os.path.join(ROOT, 'out', 'meetingB-end')
os.makedirs(WORK, exist_ok=True)
FONT = lambda n, s: ImageFont.truetype(os.path.join(ROOT, 'assets', 'fonts', n), s)
T_CUT = 57.5                                              # the last cut in the film: everything before it is the approved v4
END = 63.75
GOLD, INK, SHADE = (246, 196, 83), (42, 20, 8), (122, 61, 18)


def word(txt, size, fill=GOLD, stroke=13, drop=13):
    """one word as premultiplied BGRA float, chunky with a dark edge and a solid drop"""
    f = FONT('LilitaOne-Regular.ttf', size)
    x0, y0, x1, y1 = f.getbbox(txt, stroke_width=stroke)
    im = Image.new('RGBA', (x1 - x0 + 20, y1 - y0 + drop + 20), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.text((10 - x0, 10 - y0 + drop), txt, font=f, fill=INK, stroke_width=stroke, stroke_fill=INK)
    d.text((10 - x0, 10 - y0), txt, font=f, fill=SHADE, stroke_width=stroke, stroke_fill=INK)
    d.text((10 - x0, 10 - y0 - 6), txt, font=f, fill=fill)
    a = np.asarray(im).astype(np.float32)
    a[..., :3] *= a[..., 3:] / 255
    return a[..., [2, 1, 0, 3]]


def paste(img, spr, cx, cy, scale, rot):
    if scale <= 0.01:
        return
    h, w = spr.shape[:2]
    M = cv2.getRotationMatrix2D((w / 2, h / 2), rot, scale)
    M[:, 2] += (cx - w / 2, cy - h / 2)
    s = cv2.warpAffine(spr, M, (OW, OH), flags=cv2.INTER_LINEAR)
    img[:] = img * (1 - s[..., 3:] / 255) + s[..., :3]


def pop(t, t0):                                           # 0 -> 1 with one soft overshoot
    x = t - t0
    return 0.0 if x <= 0 else 1 - math.exp(-9 * x) * math.cos(13 * x)


# ------------------------------------------------------------------ A: in the sky
_w = [word('DES', 166), word('&', 146, fill=(196, 214, 120)), word('MATE', 166)]
_gap = 6                                                  # set side by side by their real widths, centred
_x = (OW - sum(a.shape[1] for a in _w) - 2 * _gap) / 2
SPR = []
for _a, _lag in zip(_w, (1.0, 1.18, 1.36)):
    SPR.append((_a, _x + _a.shape[1] / 2, _lag))
    _x += _a.shape[1] + _gap
print('title spans', round(SPR[0][1] - _w[0].shape[1] / 2), 'to', round(_x - _gap), 'of', OW)
T_A = 60.45


def card_a(f):
    t = f / FPS
    img = sh.frame(f).astype(np.float32)
    k = min(1.0, max(0.0, (t - T_A) / 0.5))
    yy = np.arange(OH, dtype=np.float32)[:, None, None]
    img *= 1 - 0.45 * k * np.clip((560 - yy) / 400, 0, 1)   # the sky settles darker behind the letters
    for spr, cx, lag in SPR:
        t0 = T_A + (lag - 1.0)
        paste(img, spr, cx, 262 + 5 * math.sin(t * 2.2 + cx), pop(t, t0), 1.6 * math.sin(t * 1.7 + cx * 0.01))
    return np.clip(img, 0, 255).astype(np.uint8)


# ------------------------------------------------------------------ B: on her page
PAGE = cv2.imread(os.path.join(ROOT, 'assets', 'backgrounds', 'pilot-yard', 'B4-notebook-page.png'))
PK = OH / 1024
PAGE = cv2.resize(PAGE, None, fx=PK, fy=PK, interpolation=cv2.INTER_CUBIC)[:, 900:900 + OW].astype(np.float32)
LINES = [('Report, entry one.', 118, 95, 470, 61.45, 0.55), ('Des &', 330, 95, 895, 62.05, 0.45), ('Mate', 330, 235, 1320, 62.5, 0.45)]   # text, size, x, baseline y, start, seconds
_rng = np.random.default_rng(3)
GRAIN = cv2.GaussianBlur(_rng.uniform(0, 1, (OH, OW)).astype(np.float32), (0, 0), 1.6)
GRAIN = np.clip((GRAIN - 0.40) / 0.12, 0.74, 1)            # graphite catching the tooth of the paper


def _ink(txt, size, x, base):
    im = Image.new('L', (OW, OH), 0)
    ImageDraw.Draw(im).text((x, base), txt, font=FONT('GochiHand-Regular.ttf', size), fill=255, anchor='ls', stroke_width=2 if size > 200 else 0)
    return np.asarray(im).astype(np.float32) / 255


INKS = [(_ink(t_, s_, x_, b_), x_, FONT('GochiHand-Regular.ttf', s_).getlength(t_), t0, d_) for t_, s_, x_, b_, t0, d_ in LINES]


def card_b(f):
    t = f / FPS
    if t < 61.25:
        return sh.frame(f)
    img = PAGE.copy()
    xx = np.arange(OW, dtype=np.float32)[None, :]
    for ink, x, w, t0, d_ in INKS:
        edge = x + w * (t - t0) / d_
        m = ink * np.clip((edge - xx) / 14, 0, 1) * GRAIN * 0.88
        img = img * (1 - m[..., None]) + np.array([52, 48, 50], np.float32) * m[..., None]
    z = 1.0 + 0.03 * (t - 61.25)
    M = np.float32([[z, 0, -OW * (z - 1) / 2], [0, z, -OH * (z - 1) * 0.45]])
    img = cv2.warpAffine(np.clip(img, 0, 255).astype(np.uint8), M, (OW, OH), borderMode=cv2.BORDER_REPLICATE).astype(np.float32)
    yy = np.arange(OH, dtype=np.float32)[:, None]
    pool = np.exp(-(((xx - 520) / 760) ** 2 + ((yy - 900) / 900) ** 2))[..., None]
    img *= np.array([0.62, 0.80, 0.95], np.float32) * (0.35 + 0.72 * pool)       # torchlight on paper, night round the edges
    return np.clip(img, 0, 255).astype(np.uint8)


card = card_a if CARD == 'A' else card_b
if MODE == 'still':
    for ts in sys.argv[3:]:
        cv2.imwrite(os.path.join(WORK, f'{CARD}_{float(ts):05.2f}.jpg'), card(int(round(float(ts) * FPS))))
else:
    out = os.path.join(ROOT, 'out', f'Meeting_B_end_{CARD}.mp4')
    pen = os.path.join(ROOT, 'assets', 'audio', 'sfx', 'pencil-scratch.mp3')
    sh.DUR = END                                          # sound runs to the end of the card
    wav = sh.soundtrack(f'mix_end_{CARD}.wav', [] if CARD == 'A' else [(pen, 61.45, 0.5)])
    p = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{OW}x{OH}', '-r', str(FPS), '-i', '-', '-i', wav,
                          '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '19', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-shortest',
                          '-movflags', '+faststart', out], stdin=subprocess.PIPE)
    cap = cv2.VideoCapture(os.path.join(ROOT, 'out', 'Meeting_B_full_v4.mp4'))
    for f in range(int(round(END * FPS))):
        if f < int(round(T_CUT * FPS)):
            ok, fr = cap.read()
            assert ok
        else:
            fr = card(f)
        p.stdin.write(fr.tobytes())
    p.stdin.close(); p.wait()
    print(out)
