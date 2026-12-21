"""Des's side of the "Des finds Mate" Short (tall, 1080x1920): the des-torch rig standing in the yard at night,
back door light behind him, torch pointing off screen right and down at her. Used by shot_meeting_B_first20.py.

  python3 pipeline/meetingB_des.py still 13.0 14.1 ...   -> out/meetingB-first20/des_*.jpg
"""
import json, math, os, sys
import cv2
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
from desmate.masterrig import MasterRig, keyed          # noqa: E402
from desmate.rig2d import affine                         # noqa: E402
from desmate.audio import visemes, envelope              # noqa: E402

OW, OH, FPS = 1080, 1920, 24
WORK = os.path.join(ROOT, 'out', 'meetingB-first20')
os.makedirs(WORK, exist_ok=True)
CONVO = os.path.join(WORK, 'convo-take1.wav')            # made by cut_meeting_B_first20.py from dialogue-take1.mp3
T_CONVO = 11.15
# who speaks when (seconds from the start of the Short), measured from the recording
M_LINES = [(11.20, 12.58), (14.88, 16.03), (17.95, 18.37), (21.28, 21.82)]      # Greetings human! / I come in peace. / Take- / ...Yes.
D_LINES = [(13.83, 14.30), (16.53, 17.37), (18.45, 18.88), (19.50, 20.67)]      # ...Hello. / Oh, good. / You right? / Came down pretty hard.
DES_SHOTS = [(12.75, 14.55), (16.25, 17.60), (19.30, 20.85)]                    # when the picture is on Des
DUR = 22.625

KIT = os.path.join(ROOT, 'assets', 'kits', 'des-torch')
cfg = json.load(open(os.path.join(HERE, 'rig-configs', 'des-torch.json')))
cfg['master'], cfg['plate'] = os.path.join(KIT, 'master.png'), os.path.join(KIT, 'plate.png')
cfg['variants'] = {k: os.path.join(KIT, f) for k, f in (('blink', 'F1-blink.png'), ('half', 'F2-half.png'), ('surprised', 'F3-surprised.png'),
                                                        ('happy', 'F4-happy.png'), ('A', 'F5-mouth-A.png'), ('E', 'F6-mouth-E.png'),
                                                        ('O', 'F7-mouth-O.png'), ('M', 'F8-mouth-M.png'))}
json.dump(cfg, open(os.path.join(WORK, 'des-rig.json'), 'w'))
rig = MasterRig(os.path.join(WORK, 'des-rig.json'))

# ------------------------------------------------------------------ stage: a 9:16 slice of the yard plate
REG = (30.0, 120.0, 506.25, 900.0)                       # x, y, w, h on B1-yard-wide (1536x1024)
K = OW / REG[2]
_bg = cv2.imread(os.path.join(ROOT, 'assets', 'backgrounds', 'pilot-yard', 'B1-yard-wide.png'))
BG = cv2.warpAffine(_bg, np.float32([[K, 0, -REG[0] * K], [0, K, -REG[1] * K]]), (OW, OH), flags=cv2.INTER_CUBIC).astype(np.float32)
BG = cv2.GaussianBlur(BG, (0, 0), 2.2) * np.array([0.86, 0.80, 0.78], np.float32)       # a touch soft and dim: he is the subject
SD = 0.5                                                  # Des's size on the plate
DX, DY = 14.0, 1012.0 - 1501 * SD                         # where his master's corner sits on the plate
KER = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))
LENS = (890.0, 756.0)                                     # the torch lens on the master
_yy, _xx = np.mgrid[0:OH, 0:OW].astype(np.float32)
# contact shadow under his boots
_fx, _fy = (DX + 470 * SD - REG[0]) * K, (DY + 1490 * SD - REG[1]) * K
SHADOW = np.exp(-(((_xx - _fx) / (190 * K * SD)) ** 2 + ((_yy - _fy) / (34 * K * SD)) ** 2))[..., None]

MOUTH = {}
_v = visemes(CONVO, FPS)
ENV = envelope(CONVO, FPS)
_f0 = int(round(T_CONVO * FPS))
for a, b in D_LINES:
    for f in range(int((a - 0.04) * FPS), int((b + 0.06) * FPS) + 1):
        if 0 <= f - _f0 < len(_v) and _v[f - _f0]:
            MOUTH[f] = _v[f - _f0]


def env(f):
    return float(ENV[f - _f0]) if 0 <= f - _f0 < len(ENV) else 0.0


def face(t, f):
    if f in MOUTH:
        return MOUTH[f]
    for b in (13.38, 14.42, 16.34, 17.50, 19.38, 20.74):
        if b <= t < b + 0.11:
            return 'blink'
    if 12.75 <= t < 13.30:
        return 'surprised'                                # first sight of her
    if 17.37 <= t < 17.60:
        return 'happy'                                    # after "Oh, good."
    return None


def spring_track(keys, w=11.0, z=0.5, n=None):
    """keyed targets followed by a damped spring, so nothing snaps or stops dead"""
    n = n or int(DUR * FPS) + 2
    out, x, v = np.zeros(n), keyed(keys, 0), 0.0
    for f in range(n):
        for s in range(10):
            tgt = keyed(keys, (f + s / 10) / FPS)
            v += (w * w * (tgt - x) - 2 * z * w * v) / (FPS * 10)
            x += v / (FPS * 10)
        out[f] = x
    return out


# what his body does. Shot C: stopped mid-step, stares, tips his head, "...Hello." Shot E: "Oh, good", a nod.
# Shot G: "Came down pretty hard": the free hand comes up and drops.
CHEST = spring_track([(0, 3), (12.75, 3), (13.0, -2), (13.6, -1), (13.85, 1.5), (14.55, 0), (16.25, -1), (16.55, 1.5), (17.0, -0.5), (17.4, 1),
                      (19.3, 0), (19.55, -2.5), (20.2, 2), (20.85, 0.5), (DUR, 0)])
HEAD = spring_track([(0, 0), (12.75, -4), (13.1, -5), (13.55, 5), (13.85, 4), (14.1, 1), (14.55, 2), (16.25, 1), (16.55, -3), (16.9, 4),
                     (17.15, -2), (17.45, 2), (19.3, 0), (19.55, -5), (20.15, 5), (20.85, 2), (DUR, 0)], w=13)
HANG_UP = spring_track([(0, 0), (19.3, 0), (19.55, 7), (20.0, 9), (20.4, -2), (20.85, 0), (DUR, 0)], w=10, z=0.5)
HANG_LO = spring_track([(0, 0), (19.3, 0), (19.6, 10), (20.05, 14), (20.45, -3), (20.85, 0), (DUR, 0)], w=11, z=0.45)
# "Came down pretty hard": he tips the torch up at the sky she came from, then back down onto her
TORCH_UP = spring_track([(0, 0), (12.75, -3), (13.2, 2), (14.55, 3), (16.25, 2), (17.6, 3), (19.3, 3), (19.5, 20), (19.95, 24), (20.3, -3), (20.85, 3),
                         (DUR, 3)], w=12, z=0.5)
TORCH_LO = spring_track([(0, 0), (19.3, 0), (19.55, 16), (19.95, 20), (20.3, -5), (20.7, 0), (DUR, 0)], w=14, z=0.45)
# camera per shot: (zoom from, zoom to, centre x, centre y) in master px
CAM = [(1.0, 1.07, 520, 760), (1.42, 1.48, 640, 470), (1.16, 1.2, 540, 640)]


def frame(f):
    t = f / FPS
    br = math.sin(t * 2 * math.pi / 3.4)
    e = env(f) if f in MOUTH else 0.0
    rig.pose(face=face(t, f), breath=br, chest=CHEST[f] + 0.4 * br, head=HEAD[f] - 1.5 * e, hang_up=HANG_UP[f], hang_lo=HANG_LO[f],
             torch_up=TORCH_UP[f] + 0.5 * br, torch_lo=TORCH_LO[f] + 0.6 * math.sin(t * 1.9))
    flick = 1 + 0.03 * math.sin(t * 29) + 0.02 * math.sin(t * 17.3)
    img = BG * (1 - 0.45 * SHADOW)
    V = affine(np.eye(2) * K, (-REG[0] * K, -REG[1] * K)) @ affine(np.eye(2) * SD, (DX, DY))
    ch = rig.draw(V, (OW, OH), np.zeros((OH, OW, 4), np.float32))
    a = ch[..., 3]
    rgb = ch[..., 2::-1] * 255.0
    # No added outline (Kyle, 21 Dec: it read as a second line floating outside her own ink). Instead the soft, pale
    # fringe left by the cut-out is trimmed, so the drawing's own ink line is the edge.
    a2 = np.clip((a - 0.45) / 0.4, 0, 1)
    rgb = rgb * (a2 / np.maximum(a, 1e-3))[..., None]
    a = a2
    rgb *= np.array([0.95, 0.80, 0.70], np.float32)                               # moonlight on his front
    ain = cv2.erode(a, KER)
    sh = cv2.warpAffine(ain, np.float32([[1, 0, 10], [0, 1, 3]]), (OW, OH))
    edge = cv2.GaussianBlur(np.clip(ain - sh, 0, 1), (0, 0), 3.0) * ain           # warm rim from the back door light behind him
    rgb += edge[..., None] * np.array([60, 140, 230], np.float32) * 0.6
    lx, ly = (V @ rig.sk.bones['torch_lo'].M @ np.array([LENS[0], LENS[1], 1.0]))[:2]
    d2 = (_xx - lx) ** 2 + (_yy - ly) ** 2
    spill = np.exp(-d2 / (2 * (150.0) ** 2))[..., None]                           # torch spill back onto his hand and robe
    rgb += rgb * spill * 0.55 * flick
    img = img * (1 - a2[..., None]) + rgb
    # the beam leaving the lens, down and to the right towards her
    ang = math.radians(16 - TORCH_UP[f] - TORCH_LO[f])
    ux, uy = math.cos(ang), math.sin(ang)
    al = (_xx - lx) * ux + (_yy - ly) * uy
    ac = -(_xx - lx) * uy + (_yy - ly) * ux
    cone = np.clip(1 - np.abs(ac) / (26 + 0.34 * np.maximum(al, 0)), 0, 1) * (al > 0) * np.exp(-np.maximum(al, 0) / 900.0)
    img += (cv2.GaussianBlur(cone.astype(np.float32), (0, 0), 9) * 0.5 * flick)[..., None] * np.array([90, 150, 205], np.float32)
    img += (np.exp(-d2 / (2 * 34.0 ** 2)) * flick)[..., None] * np.array([150, 215, 255], np.float32)      # the lens itself
    # camera
    k = max(i for i, (a0, _b) in enumerate(DES_SHOTS) if t >= a0 - 1e-6) if t >= DES_SHOTS[0][0] else 0
    a0, b0 = DES_SHOTS[k]
    z0, z1, mx, my = CAM[k]
    z = z0 + (z1 - z0) * min(1.0, max(0.0, (t - a0) / (b0 - a0)))
    cx, cy = (V @ np.array([mx, my, 1.0]))[:2]
    vw, vh = OW / z, OH / z
    xa, ya = min(max(cx - vw / 2, 0), OW - vw), min(max(cy - vh / 2, 0), OH - vh)
    return cv2.warpAffine(np.clip(img, 0, 255).astype(np.uint8), np.float32([[z, 0, -xa * z], [0, z, -ya * z]]), (OW, OH),
                          flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)


if __name__ == '__main__':
    for ts in sys.argv[2:]:
        cv2.imwrite(os.path.join(WORK, f'des_{float(ts):05.2f}.jpg'), frame(int(round(float(ts) * FPS))))
