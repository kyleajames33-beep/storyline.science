"""Notebook insert: 'MY EARTH NAME:' already on the page, she writes MATE and underlines it."""
import math, os
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont
OW, OH, FPS, DUR = 1280, 720, 24, 3.0
PAGE = Image.open("B4-notebook-page.png").convert("RGB")
F = "/usr/share/fonts/truetype/google-fonts/ofl/comicrelief/ComicRelief-"
f_small = ImageFont.truetype(F + "Regular.ttf", 74)
f_big = ImageFont.truetype(F + "Bold.ttf", 250)
INK = (58, 52, 60)
LETTERS = [("M", 0.30, 0.78), ("A", 0.90, 1.28), ("T", 1.38, 1.66), ("E", 1.76, 2.14)]
UNDER = (2.28, 2.55)
X0, BASE = 330, 706
xs = []; x = X0
for ch, _, _ in LETTERS:
    w = f_big.getlength(ch); xs.append((x, w)); x += w + 22
STROKES = [(a, b - a) for _, a, b in LETTERS] + [(UNDER[0], UNDER[1] - UNDER[0])]

def page_at(t):
    im = PAGE.copy(); d = ImageDraw.Draw(im)
    d.text((250, 268), "MY EARTH NAME:", font=f_small, fill=INK)
    tip = None
    for (ch, a, b), (lx, w) in zip(LETTERS, xs):
        if t <= a: continue
        u = min(1.0, (t - a) / (b - a))
        layer = Image.new("L", im.size, 0)
        ImageDraw.Draw(layer).text((lx, BASE - 250), ch, font=f_big, fill=255)
        m = np.array(layer); cut = int(lx - 10 + (w + 20) * u); m[:, cut:] = 0
        im.paste(INK, (0, 0), Image.fromarray(m))
        if u < 1: tip = (cut, BASE - 110 + 70 * math.sin(u * 9))
    if t > UNDER[0]:
        u = min(1.0, (t - UNDER[0]) / (UNDER[1] - UNDER[0])); xe = X0 - 10 + (x - X0 + 10) * u
        pts = [(X0 - 10 + i, BASE + 62 + 5 * math.sin(i / 60)) for i in range(0, int(xe - X0 + 10), 6)]
        if len(pts) > 1: ImageDraw.Draw(im).line(pts, fill=INK, width=11)
        if u < 1: tip = (xe, BASE + 62)
    return im, tip

def frame(t):
    im, tip = page_at(t)
    if tip:   # the pencil
        d = ImageDraw.Draw(im); tx, ty = tip; j = 3 * math.sin(t * 40)
        ax, ay = 0.52, -0.854
        px, py = -ay, ax
        def P(al, ac): return (tx + ax * al + px * ac + j, ty + ay * al + py * ac)
        d.polygon([P(0, 0), P(70, -26), P(70, 26)], fill=(232, 196, 150), outline=(40, 30, 30))
        d.polygon([P(0, 0), P(22, -8), P(22, 8)], fill=(50, 45, 50))
        d.polygon([P(70, -26), P(640, -26), P(640, 26), P(70, 26)], fill=(238, 176, 52), outline=(40, 30, 30), width=5)
    a = np.array(im).astype(np.float32) / 255
    e = t / DUR; s = 0.86 + 0.03 * e
    M = np.array([[s, 0, OW / 2 - 768 * s + 6 * e], [0, s, OH / 2 - 540 * s]], np.float32)
    out = cv2.warpAffine(a, M, (OW, OH), flags=cv2.INTER_AREA, borderMode=cv2.BORDER_REPLICATE)
    yy, xx = np.mgrid[0:OH, 0:OW].astype(np.float32)
    lit = np.exp(-(((xx - 420) / 900) ** 2 + ((yy - 300) / 620) ** 2))[..., None] * (1 + 0.03 * math.sin(t * 29))
    out = out * (np.array([0.50, 0.50, 0.66], np.float32) + lit * np.array([0.58, 0.46, 0.24], np.float32))
    return Image.fromarray((np.clip(out, 0, 1) * 255).astype(np.uint8))

if __name__ == "__main__":
    os.makedirs("ins", exist_ok=True)
    for f in range(int(DUR * FPS)): frame(f / FPS).save(f"ins/f_{f:04d}.png")
    frame(2.0).resize((640, 360)).save("ins_check.png")
