# Remove the light halo left when a character is cut off a cream ChatGPT sheet.
# Edge pixels are a blend C = a*F + (1-a)*B of the character colour F and the sheet colour B. We re-estimate a from
# how far each edge pixel is from B, solve for F (colour decontamination), and choke the outline by ~1px.
# usage: python3 scripts/decontaminate.py <in.png> <out.png> [r,g,b of sheet background]
import sys, numpy as np, cv2
from PIL import Image
src, dst = sys.argv[1], sys.argv[2]
B = np.array([float(v) for v in (sys.argv[3] if len(sys.argv) > 3 else '251,241,220').split(',')])
a0 = np.array(Image.open(src).convert('RGBA')).astype(float)
C, A = a0[..., :3], a0[..., 3] / 255
solid = (A > 0.5).astype(np.uint8)
inner = cv2.erode(solid, np.ones((7, 7), np.uint8))
band = (solid > 0) & (inner == 0)                      # the outer ~3px rim, where the halo lives
d = np.linalg.norm(C - B, axis=2)
est = np.clip(d / 90.0, 0, 1)                          # how much of the pixel is character, not paper
alpha = np.where(band, np.minimum(A, est), A)
alpha = np.where(band, cv2.GaussianBlur(alpha, (0, 0), 0.6), alpha)
F = C.copy()
m = band & (alpha > 0.04)
F[m] = (C[m] - (1 - alpha[m, None]) * B) / alpha[m, None]
# outline colour bleed: push rim pixels toward the nearest interior colour so no pale fringe survives
inner_col = cv2.inpaint(np.clip(C, 0, 255).astype(np.uint8), (1 - inner).astype(np.uint8), 3, cv2.INPAINT_TELEA).astype(float)
F[band] = F[band] * 0.4 + inner_col[band] * 0.6
out = np.dstack([np.clip(F, 0, 255), np.clip(alpha * 255, 0, 255)]).astype(np.uint8)
Image.fromarray(out).save(dst)
