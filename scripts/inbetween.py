# Make in-between drawings between key walk drawings with optical flow (warp both keys toward time t, then blend).
import numpy as np, cv2, sys
from PIL import Image
def load(p):
    a = np.array(Image.open(p).convert('RGBA')).astype(np.float32)
    return a
def gray(a, bg=(245, 230, 205)):
    rgb = a[..., :3] * (a[..., 3:] / 255) + np.array(bg, np.float32) * (1 - a[..., 3:] / 255)
    return cv2.cvtColor(rgb.astype(np.uint8), cv2.COLOR_RGB2GRAY)
dis = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_ULTRAFAST)
dis.setFinestScale(0); dis.setPatchSize(12); dis.setGradientDescentIterations(40); dis.setVariationalRefinementIterations(10)
def flow(a, b):
    return dis.calc(gray(a), gray(b), None)
def warp(img, fl, s):
    h, w = fl.shape[:2]
    gx, gy = np.meshgrid(np.arange(w, dtype=np.float32), np.arange(h, dtype=np.float32))
    return cv2.remap(img, gx - s * fl[..., 0], gy - s * fl[..., 1], cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=0)
def tween(a, b, t):
    f01, f10 = flow(a, b), flow(b, a)
    # backward warping approximation: sample a at p - t*f01(p), b at p - (1-t)*f10(p)
    wa, wb = warp(a, f10, -t), warp(b, f01, -(1 - t))
    out = (1 - t) * wa + t * wb
    # sharpen alpha so blended edges don't ghost
    al = out[..., 3]; out[..., 3] = np.clip((al - 90) * 2.2, 0, 255)
    return out.clip(0, 255).astype(np.uint8)
if __name__ == '__main__':
    a, b, t, out = load(sys.argv[1]), load(sys.argv[2]), float(sys.argv[3]), sys.argv[4]
    Image.fromarray(tween(a, b, t), 'RGBA').save(out)
