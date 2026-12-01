# Des rig v2: sleeveless torso + swappable arm pieces traced from docs/concepts/des-arms-sheet.png.
import json, numpy as np, vtracer
from PIL import Image, ImageDraw
from scipy import ndimage

def trace(png, svg):
    c = vtracer.Config()
    for k, v in dict(hierarchical='stacked', mode='spline', filter_speckle=4, color_precision=6, layer_difference=14, corner_threshold=60, length_threshold=4.0, max_iterations=10, splice_threshold=45, path_precision=2).items(): setattr(c, k, v)
    c.convert_file(png, svg)

# --- torso with both arms and sleeves removed, armholes redrawn as shirt sides ---
src = np.array(Image.open('/tmp/des-cut.png').convert('RGBA'))
H, W = src.shape[:2]
INK = (58, 34, 20, 255)
def side_mask(curve, left):
    m = Image.new('L', (W, H), 0); d = ImageDraw.Draw(m)
    edge = 0 if left else W
    d.polygon([(edge, curve[0][1])] + curve + [(edge, curve[-1][1])], fill=255)
    return np.array(m) > 0
LC = [(252, 512), (206, 548), (198, 640), (212, 760), (222, 850), (216, 1370)]
RC = [(528, 512), (574, 548), (582, 640), (568, 760), (560, 850), (566, 1370)]
torso = src.copy()
torso[side_mask(LC, True) | side_mask(RC, False), 3] = 0
torso[:440, 3] = 0  # head is its own part
img = Image.fromarray(torso); d = ImageDraw.Draw(img)
for c in (LC[:5], RC[:5]):
    d.line(c, fill=INK, width=9, joint='curve')
Image.fromarray(np.array(img)).save('/tmp/des-torso2.png')
trace('/tmp/des-torso2.png', 'public/rig/des/torso2.svg')

# --- arm pieces: trace each and find the shoulder anchor (the far end of the sleeve) ---
manifest = {}
for k in range(12):
    p = f'docs/concepts/des-arms/p{k:02d}.png'
    a = np.array(Image.open(p).convert('RGBA')).astype(int)
    rgb, al = a[:, :, :3], a[:, :, 3] > 0
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    sleeve = al & (abs(r - b) < 30) & (r > 70) & (r < 170) & (g < r + 10)
    skin = al & (r > 150) & (r > g + 30) & (g > b)
    sy, sx = np.nonzero(sleeve); ky, kx = np.nonzero(skin)
    sc = np.array([sx.mean(), sy.mean()]); kc = np.array([kx.mean(), ky.mean()])
    v = sc - kc; v /= np.linalg.norm(v)
    proj = (np.stack([sx, sy], 1) - sc) @ v
    far = proj > np.percentile(proj, 90)
    anchor = [float(sx[far].mean() - v[0] * -6), float(sy[far].mean())]
    # pull the anchor a little back inside the sleeve so it sits under the shoulder
    anchor = [anchor[0] - v[0] * 18, anchor[1] - v[1] * 18]
    trace(p, f'public/rig/des/arms/p{k:02d}.svg')
    manifest[f'p{k:02d}'] = {'w': int(a.shape[1]), 'h': int(a.shape[0]), 'anchor': [round(anchor[0], 1), round(anchor[1], 1)]}
    print(f'p{k:02d}', manifest[f'p{k:02d}'])
json.dump(manifest, open('src/desArms.json', 'w'), indent=1)
