# Cut traced-frame Des into rig parts and trace each one. Coordinates are in the 2x crop (780 x 2020).
import numpy as np, vtracer
from PIL import Image, ImageDraw
src = Image.open('/tmp/des-cut.png').convert('RGBA')
W, H = src.size
def poly_mask(pts):
    m = Image.new('L', (W, H), 0); ImageDraw.Draw(m).polygon(pts, fill=255); return m
HEAD = [(0, 0), (W, 0), (W, 436), (500, 436), (488, 474), (430, 490), (362, 476), (332, 440), (0, 440)]
UPPER_L = [(0, 782), (120, 784), (160, 806), (190, 820), (190, 1012), (0, 1012)]
FORE_L = [(0, 990), (196, 990), (206, 1360), (0, 1360)]
parts = {'head': poly_mask(HEAD), 'upperArmL': poly_mask(UPPER_L), 'foreArmL': poly_mask(FORE_L)}
# the forearm overlaps the upper arm at the elbow so the joint never opens
parts['upperArmL'] = Image.fromarray(np.array(parts['upperArmL']) & ~np.array(poly_mask([(0, 990), (W, 990), (W, 1012), (0, 1012)])) | np.array(parts['upperArmL']))
a = np.array(src)
taken = np.zeros((H, W), bool)
out = {}
for name in ['head', 'upperArmL', 'foreArmL']:
    m = np.array(parts[name]) > 0
    if name == 'foreArmL': m &= ~(np.array(poly_mask(UPPER_L)) > 0) | (np.arange(H)[:, None] >= 990)
    layer = a.copy(); layer[~m, 3] = 0
    if name == 'upperArmL':
        # skin cap that hides under the sleeve, so lifting the arm never shows a cut edge
        cap = Image.fromarray(layer); dc = ImageDraw.Draw(cap)
        armskin = tuple(int(v) for v in a[860, 110, :3]) + (255,)
        dc.ellipse((60, 690, 186, 800), fill=armskin)
        capped = np.array(cap); keep = layer[:, :, 3] > 0; capped[keep] = layer[keep]
        layer = capped
    if name in ('upperArmL', 'foreArmL'):
        # round elbow joint: the forearm gets an inked disc, the upper arm a plain one on top of it
        img = Image.fromarray(layer); dj = ImageDraw.Draw(img)
        armskin = tuple(int(v) for v in a[1000, 100, :3]) + (255,)
        if name == 'foreArmL':
            dj.ellipse((100 - 50, 1000 - 50, 100 + 50, 1000 + 50), fill=armskin, outline=(58, 34, 20, 255), width=7)
            j = np.array(img); keep = (layer[:, :, 3] > 0) & (np.arange(H)[:, None] > 1004); j[keep] = layer[keep]; layer = j
        else:
            dj.ellipse((100 - 45, 1000 - 45, 100 + 45, 1000 + 45), fill=armskin)
            j = np.array(img); keep = layer[:, :, 3] > 0; j[keep] = layer[keep]; layer = j
    out[name] = layer; taken |= m & (a[:, :, 3] > 0)
torso = a.copy(); torso[np.array(parts['head']) > 0, 3] = 0
torso[(np.array(poly_mask(UPPER_L)) > 0) | (np.array(poly_mask(FORE_L)) > 0), 3] = 0
# fill the neck under the head so a head tilt never shows a hole
neck = Image.fromarray(torso); d = ImageDraw.Draw(neck)
skin = tuple(int(v) for v in a[500, 404, :3]) + (255,)
d.polygon([(342, 392), (474, 392), (480, 470), (468, 520), (350, 520), (336, 470)], fill=skin)
torso_filled = np.array(neck)
under = np.array(Image.fromarray(torso).getchannel('A')) > 0
torso_filled[under] = torso[under]  # keep the original drawing wherever it exists
out['torso'] = torso_filled
for name, layer in out.items():
    p = f'/tmp/des-{name}.png'; Image.fromarray(layer, 'RGBA').save(p)
    c = vtracer.Config()
    for k, v in dict(hierarchical='stacked', mode='spline', filter_speckle=6, color_precision=6, layer_difference=14, corner_threshold=60, length_threshold=4.0, max_iterations=10, splice_threshold=45, path_precision=2).items(): setattr(c, k, v)
    c.convert_file(p, f'/home/claude/heist/public/rig/des/{name}.svg')
    print(name, 'ok')
