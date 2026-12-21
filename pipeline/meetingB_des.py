"""Des's side of the "Des finds Mate" Short (tall, 1080x1920), and the Short's timeline (who speaks when, the cuts): the des-torch rig standing in the yard at night,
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
import subprocess                                        # noqa: E402
A_DIR = os.path.join(ROOT, 'assets', 'audio', 'pilot-meeting-B')
# Sound. Part 1 ("Greetings, human!" to "...Yes.") is take 1 of the first recording, the one Kyle approved in the first
# 20 seconds, with the gap before "You right?" cut out. Part 2 ("Take me to your leader." to the end) is take 2 of the
# v1.1 recording (Kyle, 21 Dec: "take 2 is the best"), which has Des's "Yeah, no worries."
CONVO = os.path.join(WORK, 'convo-take1.wav')
CONVO2 = os.path.join(WORK, 'convo2-v1.1-take2.wav')
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', os.path.join(A_DIR, 'dialogue-take1.mp3'), '-filter_complex',
                '[0:a]atrim=0.37:7.62,asetpts=PTS-STARTPTS[a];[0:a]atrim=7.87:11.45,asetpts=PTS-STARTPTS[b];[a][b]concat=n=2:v=0:a=1,afade=t=in:d=0.02[o]',
                '-map', '[o]', '-ar', '44100', '-ac', '1', CONVO], check=True)
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', os.path.join(A_DIR, 'dialogue-v1.1-take2.mp3'), '-af',
                'atrim=10.80:48.45,asetpts=PTS-STARTPTS,afade=t=in:d=0.03', '-ar', '44100', '-ac', '1', CONVO2], check=True)
T_CONVO, T_CONVO2 = 11.15, 22.80
AUDIO = [(CONVO, T_CONVO), (CONVO2, T_CONVO2)]
# who speaks when (seconds from the start of the Short), measured from the recordings
M_LINES = [(11.20, 12.58), (14.88, 16.03), (17.95, 18.37), (21.28, 21.82),      # Greetings human! / I come in peace. / Take- / ...Yes.
           (22.90, 24.21), (27.11, 27.79), (29.53, 30.86), (32.36, 33.77), (35.26, 35.77),   # leader / Margaret. / to Margaret / I will wait / Yes.
           (41.96, 43.18), (45.50, 47.82), (50.80, 52.26), (54.14, 55.59), (56.66, 57.36)]   # How do you know / repair? / her name / shorter? / Mate.
D_LINES = [(13.83, 14.30), (16.53, 17.37), (18.45, 18.88), (19.50, 20.67),      # ...Hello. / Oh, good. / You right? / Came down pretty hard.
           (24.56, 25.09), (25.92, 26.65), (28.14, 29.11), (31.12, 31.88), (34.12, 34.94), (35.99, 36.98),   # Leader. / Margaret. / bowls club / in bed / What, there? / Yeah, no worries.
           (38.04, 38.70), (39.18, 41.58), (43.40, 45.11), (48.02, 49.14), (49.83, 50.42),   # rattle? / thruster / Hendersons' ute / shifter / I'm Des.
           (53.29, 53.79), (55.95, 56.43), (57.60, 58.12), (58.48, 59.21), (59.46, 60.23)]   # G'day, mate. / Heaps. / Righto. / Kettle first. / Then your thruster.
T_RATTLE = 37.05
# Des has three drawings of himself here, and changes between them only across a cut (Kyle, 22 Dec: "Des never changes
# positions"): TORCH = leaning in with the torch up (first sight of her); STAND = upright, hand on hip, torch lowered;
# CROUCH = down on his haunches at her level.
_W, _C, _M = (1.0, 1.07, 520, 760), (1.42, 1.48, 640, 470), (1.16, 1.2, 540, 640)      # torch pose: whole figure / face / waist up
_SM, _SC = (1.3, 1.36, 500, 600), (1.7, 1.78, 520, 330)                                  # stand: waist up / face
_CW, _CC = (1.3, 1.36, 600, 1020), (1.62, 1.72, 640, 800)                                # crouch: all of him / face
DES_SHOTS = [(12.75, 14.55, 'torch', _W), (16.25, 17.60, 'torch', _C), (19.30, 20.85, 'torch', _M),      # ...Hello. / Oh, good. / Came down pretty hard.
             (24.40, 26.90, 'stand', _SM), (27.95, 29.30, 'stand', _SC),                                   # Leader. That'd be Margaret. / bowls club
             (34.00, 35.10, 'crouch', _CW),                                                                # ...What, there?
             (38.00, 41.75, 'crouch', (1.3, 1.66, 620, 900)), (43.30, 45.30, 'crouch', _CC),               # rattle, thruster / Hendersons' ute
             (47.92, 50.62, 'stand', _SM), (52.50, 53.95, 'stand', _SC), (55.78, 56.55, 'stand', _SC)]     # shifter, I'm Des / G'day, mate / Heaps
DUR = float(os.environ.get('MEETING_DUR', 61.25))   # the end cards ask for a longer last shot (endcard_meeting_B.py)
TWO_SHOTS = [(31.00, 34.00, 'stand'), (35.90, 37.05, 'crouch'), (57.50, DUR, 'stand')]     # in bed, she sits / no worries / the ending
CUTAWAY = (37.05, 38.00)                         # the smoking dirt where her ship went in, rattling
NF = int(round(DUR * FPS))

KITS = {
    'torch': ('des-torch', 'des-torch.json', {'blink': 'F1-blink.png', 'half': 'F2-half.png', 'surprised': 'F3-surprised.png', 'happy': 'F4-happy.png',
                                              'A': 'F5-mouth-A.png', 'E': 'F6-mouth-E.png', 'O': 'F7-mouth-O.png', 'M': 'F8-mouth-M.png'}),
    'stand': ('des-stand', 'des-stand.json', {'blink': 'P1c-blink.png', 'think': 'P1d-think.png', 'happy': 'P1e-happy.png', 'A': 'P1f-mouth-A.png',
                                              'E': 'P1g-mouth-E.png', 'O': 'P1h-mouth-O.png', 'M': 'P1i-mouth-M.png'}),
    'crouch': ('des-crouch', 'des-crouch.json', {'blink': 'D3-blink.png', 'happy': 'D4-happy.png', 'A': 'D5-mouth-A.png', 'E': 'D6-mouth-E.png',
                                                 'O': 'D7-mouth-O.png', 'M': 'D8-mouth-M.png', 'stunned': 'D11-stunned.png', 'puzzled': 'D12-puzzled.png',
                                                 'level': 'D13-look-level.png', 'wry': 'D14-wry.png'}),
}
RIGS = {}
for _n, (_kit, _cfg, _var) in KITS.items():
    _c = json.load(open(os.path.join(HERE, 'rig-configs', _cfg)))
    _kd = os.path.join(ROOT, 'assets', 'kits', _kit)
    _c['master'], _c['plate'] = os.path.join(_kd, 'master.png'), os.path.join(_kd, 'plate.png')
    _c['variants'] = {k: os.path.join(_kd, v) for k, v in _var.items()}
    json.dump(_c, open(os.path.join(WORK, f'des-rig-{_n}.json'), 'w'))
    RIGS[_n] = MasterRig(os.path.join(WORK, f'des-rig-{_n}.json'))
rig = RIGS['torch']
LENS = {'torch': (890.0, 756.0), 'stand': (292.0, 1092.0), 'crouch': (505.0, 1388.0)}        # the torch lens on each drawing
LENS_BONE = {'torch': 'torch_lo', 'stand': 'torch_lo', 'crouch': 'torch_lo'}
BEAM = {'torch': 16.0, 'stand': 78.0, 'crouch': 52.0}                                       # which way the torch points, degrees below level
FEET = {'torch': (470, 1490), 'stand': (470, 1492), 'crouch': (560, 1492)}

# ------------------------------------------------------------------ stage: a 9:16 slice of the yard plate
REG = (30.0, 120.0, 506.25, 900.0)                       # x, y, w, h on B1-yard-wide (1536x1024)
K = OW / REG[2]
_bg = cv2.imread(os.path.join(ROOT, 'assets', 'backgrounds', 'pilot-yard', 'B1-yard-wide.png'))
BG = cv2.warpAffine(_bg, np.float32([[K, 0, -REG[0] * K], [0, K, -REG[1] * K]]), (OW, OH), flags=cv2.INTER_CUBIC).astype(np.float32)
BG = cv2.GaussianBlur(BG, (0, 0), 2.2) * np.array([0.86, 0.80, 0.78], np.float32)       # a touch soft and dim: he is the subject
SD = 0.5                                                  # Des's size on the plate
PLACE = {'torch': (14.0, 1012.0 - 1501 * SD), 'stand': (33.0, 1012.0 - 1500 * SD), 'crouch': (-27.0, 1012.0 - 1500 * SD)}   # his master's corner on the plate
DX, DY = PLACE['torch']
KER = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))
_yy, _xx = np.mgrid[0:OH, 0:OW].astype(np.float32)
SHADOW = {}
for _n in KITS:                                           # contact shadow under his boots
    _fx, _fy = (PLACE[_n][0] + FEET[_n][0] * SD - REG[0]) * K, (PLACE[_n][1] + FEET[_n][1] * SD - REG[1]) * K
    SHADOW[_n] = np.exp(-(((_xx - _fx) / ((230 if _n == 'crouch' else 190) * K * SD)) ** 2 + ((_yy - _fy) / (34 * K * SD)) ** 2))[..., None]

# ------------------------------------------------------------------ mouths: from the words (desmate/lipsync.py)
from desmate.lipsync import mouth_track                  # noqa: E402
_WT = json.load(open(os.path.join(A_DIR, 'word-times.json')))       # word times from a transcript of each recording
WORDS = []                                               # (text, start, end) in the Short's own time
for _t, _a, _b in _WT['take1']:                          # part 1: take 1, 0.37 s trimmed off the front, 0.25 s cut out at 7.62
    if _a < 11.45:
        _sh = 0.37 + (0.25 if _a >= 7.80 else 0.0)
        WORDS.append((_t, _a - _sh + T_CONVO, _b - _sh + T_CONVO))
for _t, _a, _b in _WT['v11take2']:                       # part 2: v1.1 take 2 from 10.80 s
    if _a >= 10.80:
        WORDS.append((_t, _a - 10.80 + T_CONVO2, _b - 10.80 + T_CONVO2))


def track(lines):
    """mouth shape per frame (from the words) and loudness per frame (from the sound) for one speaker, inside that speaker's lines"""
    on = np.zeros(NF + 2, bool)
    for a, b in lines:
        on[int((a - 0.06) * FPS):int((b + 0.08) * FPS) + 1] = True
    mine = [w for w in WORDS if any(a - 0.12 <= (w[1] + w[2]) / 2 <= b + 0.12 for a, b in lines)]
    mt = mouth_track(mine, FPS, NF + 2)
    mouth = {f: m for f, m in enumerate(mt) if m and on[f]}
    loud = np.zeros(NF + 2, np.float32)
    for wav, t0 in AUDIO:
        e, f0 = envelope(wav, FPS), int(round(t0 * FPS))
        for i in range(len(e)):
            if f0 + i < NF + 2 and on[f0 + i]:
                loud[f0 + i] = e[i]
    return mouth, loud, on


MOUTH, ENV, _on = track(D_LINES)


def env(f):
    return float(ENV[f])


BLINKS = (13.38, 14.42, 16.34, 17.50, 19.38, 20.74, 24.46, 25.90, 26.75, 28.00, 31.04, 32.6, 33.9, 34.05, 36.2, 38.86, 41.64, 43.34, 45.20, 47.97,
          49.50, 52.72, 53.02, 55.82, 57.54, 59.30, 60.7)
# what his face does when he is not talking: (from, to, drawing), per pose. The eyes move, so he is not staring one way all night.
LOOKS = {'torch': [(12.75, 13.30, 'surprised'), (17.37, 17.60, 'happy')],
         'stand': [(25.10, 25.88, 'think'), (31.95, 32.30, 'think'), (33.6, 34.0, 'think'), (50.42, 50.62, 'happy'), (53.79, 53.95, 'happy'),
                   (56.43, 56.55, 'happy'), (52.50, 52.70, 'think'), (60.3, 61.25, 'happy')],
         'crouch': [(34.00, 34.12, 'puzzled'), (34.94, 35.10, 'puzzled'), (35.90, 35.99, 'level'), (36.98, 37.05, 'happy'), (38.00, 38.04, 'level'),
                    (38.70, 39.18, 'level'), (41.58, 41.75, 'wry'), (43.30, 43.40, 'wry'), (45.11, 45.30, 'wry')]}


def face(name, t, f):
    if f in MOUTH:
        return MOUTH[f]
    for b in BLINKS:
        if b <= t < b + 0.11:
            return 'blink'
    for a, b, look in LOOKS[name]:
        if a <= t < b:
            return look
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
                      (19.3, 0), (19.55, -2.5), (20.2, 2), (20.85, 0.5),
                      (24.4, 0), (24.6, -2), (25.2, -2.5), (25.95, 1.5), (26.9, 0), (27.95, 0), (28.2, 1.5), (29.3, 0), (31.0, 0), (31.2, 1), (32.1, 0),
                      (34.0, 1), (34.2, 4), (35.1, 3.5), (35.9, 2), (36.1, -1), (37.0, 0), (37.2, -2), (38.0, -1.5), (38.1, 1), (39.2, 2), (41.75, 1),
                      (43.3, 0), (43.5, -1.5), (44.3, 1), (45.3, 0), (47.92, 0), (48.1, 1.5), (49.2, 0), (49.85, -2), (50.62, -1), (52.5, 0), (53.25, 0),
                      (53.4, 2), (53.95, 1), (55.78, 0), (56.0, 1.5), (56.55, 0.5), (57.5, 1), (57.62, -3), (58.5, -1), (59.5, 1.5), (60.4, 0.5), (DUR, 0)])
HEAD = spring_track([(0, 0), (12.75, -4), (13.1, -5), (13.55, 5), (13.85, 4), (14.1, 1), (14.55, 2), (16.25, 1), (16.55, -3), (16.9, 4),
                     (17.15, -2), (17.45, 2), (19.3, 0), (19.55, -5), (20.15, 5), (20.85, 2),
                     (24.4, 1), (24.6, -3), (25.15, -7), (25.85, -6), (25.98, 3), (26.3, -1), (26.9, 1), (27.95, 0), (28.2, 3), (28.6, -2), (29.3, 0),
                     (31.0, 0), (31.2, 3), (31.5, -2), (31.8, 3), (32.1, 0), (34.0, 2), (34.2, 6), (35.1, 5), (35.9, 2), (36.05, 5), (36.3, -2), (36.6, 4),
                     (37.0, 1), (37.2, 8), (38.0, 7), (38.1, 2), (38.5, -2), (39.2, 1), (40.2, 3), (41.0, -1), (41.75, 1), (43.3, 0), (43.5, 3), (43.9, -2),
                     (44.4, 3), (45.3, 0), (47.92, 0), (48.1, 3), (48.6, -4), (49.2, 0), (49.85, 5), (50.2, -1), (50.62, 2), (52.5, 0), (53.25, 0),
                     (53.35, 4), (53.7, -1), (53.95, 2), (55.78, 0), (55.98, 5), (56.25, -1), (56.55, 1), (57.5, 0), (57.62, -4), (58.2, 2), (58.5, -5),
                     (59.2, 0), (59.5, 4), (60.4, 2), (DUR, 0)], w=13)
HANG_UP = spring_track([(0, 0), (19.3, 0), (19.55, 7), (20.0, 9), (20.4, -2), (20.85, 0), (43.3, 0), (43.5, 8), (44.2, 10), (44.9, -1), (45.3, 0),
                        (DUR, 0)], w=10, z=0.5)
HANG_LO = spring_track([(0, 0), (19.3, 0), (19.6, 10), (20.05, 14), (20.45, -3), (20.85, 0), (43.3, 0), (43.55, 14), (44.2, 18), (44.9, -2),
                        (45.3, 0), (DUR, 0)], w=11, z=0.45)
# The torch does his pointing. "Came down pretty hard": up at the sky she came from, back down onto her. The rattle: he
# swings it over to the wreck. "Shifter in the shed": a flick up towards the shed. "Kettle first. Then your thruster."
TORCH_UP = spring_track([(0, 0), (12.75, -3), (13.2, 2), (14.55, 3), (16.25, 2), (17.6, 3), (19.3, 3), (19.5, 20), (19.95, 24), (20.3, -3), (20.85, 3),
                         (27.95, 3), (28.2, 10), (28.9, 4), (34.0, 3), (34.2, -3), (35.9, -2), (37.0, 2), (37.25, 9), (38.9, 8), (39.2, 4),
                         (47.92, 3), (48.2, 16), (48.8, 18), (49.3, 3), (57.5, 3), (58.5, 12), (59.2, 12), (59.5, -2), (60.4, 2), (DUR, 3)], w=12, z=0.5)
TORCH_LO = spring_track([(0, 0), (19.3, 0), (19.55, 16), (19.95, 20), (20.3, -5), (20.7, 0), (37.0, 0), (37.25, 6), (38.9, 5), (39.2, 0),
                         (47.92, 0), (48.25, 12), (48.8, 14), (49.3, 0), (58.5, 0), (58.6, 8), (59.2, 8), (59.5, -3), (60.2, 0), (DUR, 0)], w=14, z=0.45)
# camera per shot: (zoom from, zoom to, centre x, centre y) in master px

def pose(f, name='torch'):
    t = f / FPS
    br = math.sin(t * 2 * math.pi / 3.4)
    kw = dict(face=face(name, t, f), breath=br, chest=CHEST[f] + 0.4 * br, head=HEAD[f] - 1.5 * env(f))
    if name == 'torch':
        kw.update(hang_up=HANG_UP[f], hang_lo=HANG_LO[f], torch_up=TORCH_UP[f] + 0.5 * br, torch_lo=TORCH_LO[f] + 0.6 * math.sin(t * 1.9))
    else:                                                 # the lowered torch just rides his breathing and his words
        kw.update(torch_up=1.5 * math.sin(t * 1.3) + 2.5 * env(f), torch_lo=1.2 * math.sin(t * 1.9 + 1))
    RIGS[name].pose(**kw)


def layer(V, size, moon=(0.95, 0.80, 0.70), rim=0.6, rim_dx=10, ink=13, name='torch'):
    """Des as posed, drawn through V into a frame of `size`: returns (colour already multiplied by alpha, alpha).
    No outline is added; the pale cut-out fringe is trimmed so his own ink line is the edge."""
    w, h = size
    ch = RIGS[name].draw(V, (w, h), np.zeros((h, w, 4), np.float32))
    a = ch[..., 3]
    rgb = ch[..., 2::-1] * 255.0
    a2 = np.clip((a - 0.45) / 0.4, 0, 1)
    rgb = rgb * (a2 / np.maximum(a, 1e-3))[..., None]
    rgb, a = cv2.GaussianBlur(rgb, (0, 0), 0.7), cv2.GaussianBlur(a2, (0, 0), 0.7)     # a hair of feather so edges are not stair-stepped
    rgb *= np.array(moon, np.float32)                                             # moonlight on his front
    ain = cv2.erode(a, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (ink, ink)))   # start the rim inside his thick ink line, never on it
    sh = cv2.warpAffine(ain, np.float32([[1, 0, rim_dx], [0, 1, 3]]), (w, h))
    edge = cv2.GaussianBlur(np.clip(ain - sh, 0, 1), (0, 0), 3.0) * ain           # warm rim from the light behind him
    rgb += edge[..., None] * np.array([60, 140, 230], np.float32) * rim
    return rgb, a


def lens(V, name='torch'):
    return (V @ RIGS[name].sk.bones[LENS_BONE[name]].M @ np.array([LENS[name][0], LENS[name][1], 1.0]))[:2]


def frame(f):
    t = f / FPS
    a0, b0, name, (z0, z1, mx, my) = next((s for s in DES_SHOTS if s[0] <= t < s[1]), DES_SHOTS[0])
    pose(f, name)
    flick = 1 + 0.03 * math.sin(t * 29) + 0.02 * math.sin(t * 17.3)
    img = BG * (1 - 0.45 * SHADOW[name])
    V = affine(np.eye(2) * K, (-REG[0] * K, -REG[1] * K)) @ affine(np.eye(2) * SD, PLACE[name])
    rgb, a2 = layer(V, (OW, OH), name=name)
    lx, ly = lens(V, name)
    d2 = (_xx - lx) ** 2 + (_yy - ly) ** 2
    spill = np.exp(-d2 / (2 * (150.0) ** 2))[..., None]                           # torch spill back onto his hand and robe
    rgb += rgb * spill * 0.55 * flick
    img = img * (1 - a2[..., None]) + rgb
    # the beam leaving the lens
    ang = math.radians(BEAM[name] - (TORCH_UP[f] + TORCH_LO[f] if name == 'torch' else 0))
    ux, uy = math.cos(ang), math.sin(ang)
    al = (_xx - lx) * ux + (_yy - ly) * uy
    ac = -(_xx - lx) * uy + (_yy - ly) * ux
    cone = np.clip(1 - np.abs(ac) / (26 + 0.34 * np.maximum(al, 0)), 0, 1) * (al > 0) * np.exp(-np.maximum(al, 0) / 900.0)
    img += (cv2.GaussianBlur(cone.astype(np.float32), (0, 0), 9) * 0.5 * flick)[..., None] * np.array([90, 150, 205], np.float32)
    img += (np.exp(-d2 / (2 * 34.0 ** 2)) * flick)[..., None] * np.array([150, 215, 255], np.float32)      # the lens itself
    z = z0 + (z1 - z0) * min(1.0, max(0.0, (t - a0) / (b0 - a0)))
    cx, cy = (V @ np.array([mx, my, 1.0]))[:2]
    vw, vh = OW / z, OH / z
    xa, ya = min(max(cx - vw / 2, 0), OW - vw), min(max(cy - vh / 2, 0), OH - vh)
    return cv2.warpAffine(np.clip(img, 0, 255).astype(np.uint8), np.float32([[z, 0, -xa * z], [0, z, -ya * z]]), (OW, OH),
                          flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)


if __name__ == '__main__':
    for ts in sys.argv[2:]:
        cv2.imwrite(os.path.join(WORK, f'des_{float(ts):05.2f}.jpg'), frame(int(round(float(ts) * FPS))))
