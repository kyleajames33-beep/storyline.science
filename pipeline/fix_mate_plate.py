"""One-off clean of assets/kits/mate-crater/parts/bald-plate.png (safe to run again).

The arms-removed redraw left two kinds of scrap behind: a floating outline of the old pencil hand, and two thin stubs
sticking out of the trunk where the arms used to join. They never showed while the arms sat exactly on top of them, but
they do once the arms move (Kyle, 21 Dec: "great except the outline"). This removes both and leaves everything else.
"""
import os
import cv2
import numpy as np

P = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'assets', 'kits', 'mate-crater', 'parts', 'bald-plate.png')
L = cv2.imread(P, cv2.IMREAD_UNCHANGED)
a = L[..., 3]
num, lab, st, _ = cv2.connectedComponentsWithStats((a > 20).astype(np.uint8), 8)
big = 1 + int(np.argmax(st[1:, 4]))
kill = np.zeros(a.shape, bool)
for i in range(1, num):
    x, y, w, h, n = st[i]
    if i != big and y < 1200:                      # scraps above the feet: the old hand outline and specks
        kill |= lab == i
core = cv2.morphologyEx((lab == big).astype(np.uint8), cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9)))
thin = (lab == big) & (cv2.dilate(core, np.ones((5, 5), np.uint8)) == 0)
thin[:650] = False                                 # only the arm stubs (they sit between y 650 and 800)
thin[800:] = False
kill |= cv2.dilate(thin.astype(np.uint8), np.ones((5, 5), np.uint8)) > 0
kill &= cv2.dilate(core, np.ones((3, 3), np.uint8)) == 0
print('removed', int((kill & (a > 0)).sum()), 'px')
L[kill] = 0
cv2.imwrite(P, L)
