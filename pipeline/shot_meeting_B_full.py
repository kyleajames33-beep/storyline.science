#!/usr/bin/env python3
"""PILOT SHORT "Des finds Mate" (script v1.1): THE WHOLE SHORT, tall (1080x1920), about 61 s.

Mate's side and the final assembly. Des's side, the recordings and the timeline (who speaks when, where the cuts fall)
are in meetingB_des.py. 0 to 22.6 s is the first 20 seconds Kyle approved (v2); the rest continues on the same two
set-ups: Margaret and the bowls club, she sits down in the dirt to wait, the rattle and the thruster (she springs back
up), the names, "Righto. Kettle first. Then your thruster.", and a last look at her writing "Mate" down.

  python3 pipeline/shot_meeting_B_full.py still 33.8 42.0 ...   -> out/meetingB-full-tall/still_*.jpg
  python3 pipeline/shot_meeting_B_full.py render                -> out/Meeting_B_full_v1.mp4   (about 14 min)
"""
import json
import math
import os
import subprocess
import sys

import cv2
import numpy as np
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
from desmate.masterrig import MasterRig, keyed          # noqa: E402
from desmate.rig2d import affine                         # noqa: E402
from desmate.audio import mix, visemes, envelope         # noqa: E402
os.environ['FMT'] = 'tall'
import meetingB_des as des                               # noqa: E402  (builds Des's rig and stage)
from desmate.partsrig import Strip, add_limb, swing      # noqa: E402

FMT = os.environ.get('FMT', 'wide')                # wide = 16:9 (1920x1080); tall = 9:16 (1080x1920), the Shorts shape
OW, OH, FPS = (1080, 1920, 24) if FMT == 'tall' else (1920, 1080, 24)
VOICE = os.path.join(ROOT, 'assets', 'audio', 'pilot-meeting-B', 'rehearsal-cut.wav')   # take 3, pauses tightened, cut after "to"
T_VOICE, VOICE_LEN = 6.20, 3.95
T_TORCH = T_VOICE + VOICE_LEN                    # the beam lands on the cut-off word
TT = T_TORCH
DUR = des.DUR
NF = int(round(DUR * FPS))
WORK = os.path.join(ROOT, 'out', 'meetingB-full' + ('-tall' if FMT == 'tall' else ''))
os.makedirs(WORK, exist_ok=True)
KIT = os.path.join(ROOT, 'assets', 'kits', 'mate-crater')

# ------------------------------------------------------------------ rig: bald body + head, then the separate parts
PARTS = os.path.join(KIT, 'parts')
cfg = json.load(open(os.path.join(HERE, 'rig-configs', 'mate-crater.json')))
cfg['master'], cfg['plate'] = os.path.join(PARTS, 'bald-master.png'), os.path.join(PARTS, 'bald-plate.png')
cfg['variants'] = {k: os.path.join(PARTS, 'bald-' + f) for k, f in
                   (('blink', 'M3-blink.png'), ('wide', 'M4-wide.png'), ('down', 'M10-eyes-down.png'), ('A', 'M5-mouth-A.png'),
                    ('E', 'M6-mouth-E.png'), ('O', 'M7-mouth-O.png'), ('M', 'M8-mouth-M.png'))}
cfg['limbs'] = []
json.dump(cfg, open(os.path.join(WORK, 'rig.json'), 'w'))
rig = MasterRig(os.path.join(WORK, 'rig.json'))
MW, MH = rig.size
PINFO = json.load(open(os.path.join(PARTS, 'parts.json')))
_lay = lambda n: cv2.imread(os.path.join(PARTS, n + '.png'), cv2.IMREAD_UNCHANGED)
_gh, _ga = PINFO['grids']['head'], PINFO['grids']['arms']
TUFT = (543.0, 322.0)                              # where the leaves grow from (master px)
# back to front; (name, layer depth, spring speeds, damping, how hard it is thrown about).
# The head sits at 0.5: the three left-hand leaves tuck in behind it so they never cover her eyes.
LEAFSPEC = [('leafC', 0.44, (16.0, 14.0), (0.42, 0.38), 0.14), ('leafA', 0.45, (9.0, 7.6, 6.8), (0.36, 0.32, 0.30), 0.22),
            ('leafB', 0.46, (11.0, 9.2, 8.2), (0.38, 0.34, 0.32), 0.19), ('leafE', 0.53, (9.5, 8.0, 7.0), (0.36, 0.32, 0.30), 0.21),
            ('leafD', 0.54, (12.0, 10.0, 9.0), (0.38, 0.34, 0.32), 0.19), ('flowers', 0.57, (14.0, 11.5), (0.34, 0.30), 0.18)]
LEAVES = []
for nm, _zz, _w, _z, _g in LEAFSPEC:
    cuts = (0.45,) if len(_w) == 2 else (0.36, 0.68)
    LEAVES.append(Strip(rig, nm, _lay(nm), _gh['scale'], np.array(_gh['off'], np.float32), 'head', _zz, TUFT, cuts=cuts))
ARM_P = add_limb(rig, 'armP', _lay('armP'), _ga['scale'], np.array(_ga['off'], np.float32), (529.0, 723.0), (355.0, 937.0),
                 'chest', -0.20)                     # pencil arm: tucked in behind the trunk
ARM_N = add_limb(rig, 'armN', _lay('armN'), _ga['scale'], np.array(_ga['off'], np.float32), (598.0, 761.0), (688.0, 963.0),
                 'chest', 0.20)                      # notebook arm: crosses in front

# ------------------------------------------------------------------ stage
REG = (540, 40, 520, 520 * 16 / 9.0) if FMT == 'tall' else (328, 300, 880, 495.0)      # background region (x, y, w, h)
K = OW * 1.1 / REG[2]                            # stage px per background px
SW, SH = int(round(REG[2] * K)), int(round(REG[3] * K))
bg_full = cv2.imread(os.path.join(ROOT, 'assets', 'backgrounds', 'pilot-yard', 'B3-veggie-patch.png'))
M_bg = np.float32([[K, 0, -REG[0] * K], [0, K, -REG[1] * K]])
BG = cv2.warpAffine(bg_full, M_bg, (SW, SH), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
SM, BX, FLOOR, CUT = 0.41, 800.0, 728.0, 990.0   # her scale; seat x (bg); soil line (bg y); master row at the soil line
S = lambda x, y: ((x - REG[0]) * K, (y - REG[1]) * K)          # bg -> stage
FLS = S(0, FLOOR)[1]
MCX, MHW = S(BX - 12, 0)[0], 235 * K              # mound centre and half-width (stage px)
ROI = (max(0, int(S(540, 0)[0])), 0, min(SW, int(S(1010, 0)[0])), SH)           # where she can be (stage box)

# torch light pool on the ground (static + flicker), quarter res
_q = 4
_yy, _xx = np.mgrid[0:SH // _q, 0:SW // _q].astype(np.float32)
_px, _py = S(770, 700)
POOL = np.exp(-(((_xx * _q - _px) / (300 * K)) ** 2 + ((_yy * _q - _py) / (120 * K)) ** 2))
POOL = cv2.resize(POOL, (SW, SH))[..., None]

# ------------------------------------------------------------------ timing
T_TW = [0.35, 0.80]            # leaf twitches while buried
T_ANT, T_BURST = 1.05, 1.25
T_SHAKE = (1.75, 2.45)
T_H1, T_H2 = 3.40, 3.98        # the two heaves
T_BOOK = 4.45                  # eyes drop to the notebook
T_WRITE = 4.62                 # pencil comes to the page
T_PREEN = 5.30                 # composes herself: leaves perk, one deep breath
PH = [(T_VOICE, T_VOICE + 1.19), (T_VOICE + 1.64, T_VOICE + 2.83), (T_VOICE + 3.28, T_TORCH)]   # the three phrases
BURY = 282.0                   # how deep she starts: a leaf tip and the daisy stay poking out of the mound the whole time
DKEY = [(0, BURY), (T_ANT, BURY), (T_ANT + 0.01, BURY + 22), (T_BURST, BURY + 22), (T_BURST + 0.01, 108), (T_H1 - 0.16, 108),
        (T_H1 - 0.15, 124), (T_H1, 124), (T_H1 + 0.01, 48), (T_H2 - 0.16, 48), (T_H2 - 0.15, 62), (T_H2, 62),
        (T_H2 + 0.01, 0), (DUR, 0)]


def step(keys, t):
    v = keys[0][1]
    for tt, vv in keys:
        if t >= tt:
            v = vv
    return v


CHEST = [(0, 4), (1.0, 5), (1.3, -3), (1.7, 2), (2.5, 0), (2.75, -3), (3.05, 3), (3.25, 4), (T_H1 + 0.1, 8), (3.72, 3),
         (T_H2 + 0.1, 7), (4.3, -1), (4.6, 2), (T_PREEN, 2.5), (T_PREEN + 0.45, -2.5), (6.0, -1.5), (6.2, 2.5), (T_TORCH, 3),
         (TT + 0.07, -4), (11.0, -3.5), (11.15, -1), (11.26, -5), (12.6, -4), (12.75, -3.5), (14.55, -2), (14.7, 2), (14.9, -3.5),
         (16.05, -3), (17.6, -3), (17.95, -4), (18.4, -1), (18.9, 1.5), (19.3, 1.5), (20.85, 1), (21.0, 3), (21.25, 2.5), (21.32, -3),
         (21.9, -3.5), (22.45, 1.5), (22.8, 1.5), (22.92, -3.5), (24.4, -3), (26.9, 2.5), (27.95, 2.5), (29.3, -3), (29.55, -4), (31.0, -3),
         (32.1, -2), (32.4, -3.5), (33.3, -2), (33.6, 3), (34.0, 1.5), (35.9, 1), (41.7, 1), (41.85, -5), (43.3, -4), (45.3, 3), (45.6, 4),
         (47.92, 3), (50.62, -2), (50.85, -5.5), (52.5, -5), (53.95, -1), (54.2, 2), (55.78, 1.5), (56.55, 2.5), (57.5, 2.5), (60.4, -2),
         (60.6, -4), (DUR, -3.5)]
SIT = [(0, 0), (33.3, 0), (33.62, 22), (41.68, 22), (41.84, 0), (DUR, 0)]        # "Then I will wait": down she goes; up again at the thruster
HIPS = [(0, 3), (1.05, 4), (1.35, -2), (1.8, 1), (2.8, 0), (2.92, 3.5), (3.05, -3), (3.18, 2.5), (3.3, 0), (T_H1 + 0.1, 5),
        (3.72, 1), (T_H2 + 0.1, 4), (4.3, 0), (DUR, 0.5)]
HEAD = [(0, 10), (1.0, 12), (1.3, -6), (1.7, 0), (2.5, -2), (2.68, -8), (2.92, -7), (3.08, 7), (3.3, 6), (T_H1 + 0.1, -4),
        (3.75, 3), (T_H2 + 0.1, -5), (4.3, -2), (T_BOOK + 0.22, 11), (T_PREEN, 11), (T_PREEN + 0.4, -5), (5.95, -5),
        (6.15, 11), (T_TORCH, 12), (TT + 0.06, -6), (11.05, -6), (11.22, -9), (12.5, -8), (12.75, -6), (14.55, -4), (14.68, 9), (14.86, 8), (14.95, -6),
        (16.0, -5), (17.6, -5), (17.95, -7), (18.4, -7), (18.55, -1), (19.0, 3), (19.3, 3), (20.85, 2), (20.98, 11), (21.22, 11), (21.3, -5),
        (21.9, -6), (22.45, 9), (22.8, 9), (22.9, -6), (24.4, -5), (26.9, 11), (27.95, 11), (29.3, -5), (29.55, -7), (31.0, -5), (32.1, -3),
        (32.4, -6), (33.3, -4), (33.65, 2), (34.0, -2), (35.1, -3), (35.3, 2), (35.55, -4), (35.9, -3), (41.7, -3), (41.85, -9), (43.3, -8),
        (45.3, -3), (45.6, -5), (46.8, -2), (47.92, -4), (50.62, -6), (50.85, -10), (52.5, -9), (53.95, -2), (54.2, 6), (54.95, 7), (55.1, -3),
        (55.78, -3), (56.55, 10), (57.5, 10), (60.4, 3), (60.55, -6), (DUR, -6)]
ENV = np.zeros(NF + 2, np.float32)               # how loud she is, per frame (tiny head bobs on her words)
_e = envelope(VOICE, FPS)
_f0 = int(round(T_VOICE * FPS))
ENV[_f0:_f0 + len(_e)] = _e[:max(0, NF + 2 - _f0)]
_mm, _me, SPEAK = des.track(des.M_LINES)          # her mouth shapes and loudness in the conversation, both recordings
ENV += _me
NODS = [PH[0][1] + 0.06, PH[1][1] + 0.06]        # a little nod as she ticks each line off

# springs, simulated at 240 Hz and sampled per frame
SUB = 10
dt = 1.0 / (FPS * SUB)
D = np.zeros(NF); VD = np.zeros(NF); HD = np.zeros(NF); CH = np.zeros(NF); HP = np.zeros(NF)
d, vd = BURY, 0.0
h, vh = 10.0, 0.0
c, vc = 4.0, 0.0
for i in range(NF * SUB):
    t = i * dt
    tgt = step(DKEY, t) + keyed(SIT, t)
    for tw in T_TW:                                   # twitch: a quick shove up
        if 0 <= t - tw < 0.07:
            tgt -= 26
    if 0 <= t - T_TORCH < 0.07:                       # the flinch
        tgt -= 16
    w, z = (17.0, 0.40) if t < T_H1 - 0.3 else (13.0, 0.38)
    vd += (w * w * (tgt - d) - 2 * z * w * vd) * dt
    d += vd * dt
    ct = keyed(CHEST, t) - 0.0025 * vd                # body leans back as it shoots up
    vc += (14.0 ** 2 * (ct - c) - 2 * 0.38 * 14.0 * vc) * dt
    c += vc * dt
    ht = keyed(HEAD, t) - 0.8 * (c - keyed(CHEST, t)) + 0.003 * vd
    ht -= 1.6 * ENV[int(t * FPS)]
    for nd in NODS:
        if 0 <= t - nd < 0.3:
            ht += 4.0 * math.sin(math.pi * (t - nd) / 0.3)
    if T_SHAKE[0] <= t < T_SHAKE[1]:                 # shakes the soil off like a wet dog
        u = (t - T_SHAKE[0]) / (T_SHAKE[1] - T_SHAKE[0])
        ht += 17 * math.sin(2 * math.pi * 5.2 * (t - T_SHAKE[0])) * min(1, u * 8) * (1 - u) ** 0.7
    vh += (22.0 ** 2 * (ht - h) - 2 * 0.33 * 22.0 * vh) * dt
    h += vh * dt
    if i % SUB == 0:
        f = i // SUB
        D[f], VD[f], HD[f], CH[f], HP[f] = d, vd, h, c, keyed(HIPS, t)


def eyes(t):
    if t >= TT - 0.02:
        for b in (11.08, 15.52, 18.40, 18.75, 22.05, 24.30, 30.2, 33.1, 35.82, 43.22, 46.6, 50.62, 52.3, 54.9, 60.45):
            if b <= t < b + 0.11:
                return 'blink'
        if t < 11.08 or 18.51 <= t < 18.75 or 41.75 <= t < 42.55:           # frozen in the beam; and when he talks over her
            return 'wide'
        if 14.66 <= t < 14.90 or 20.95 <= t < 21.26 or 22.45 <= t < 22.84 or 26.90 <= t < 27.95 or 56.55 <= t < 57.45:  # a glance at the page; then checking the line she just said
            return 'down'
        return None
    if t < T_SHAKE[1] + 0.03:
        return 'blink'
    if T_PREEN + 0.14 <= t < T_PREEN + 0.74:          # eyes shut for the deep breath
        return 'blink'
    for b in (2.62, 3.10, 4.30, 7.62, 9.30):
        if b <= t < b + 0.11:
            return 'blink'
    if 2.73 <= t < 3.10:
        return 'wide'
    if 3.21 <= t < T_H1 - 0.05 or t >= T_BOOK:
        return 'down'
    return None


MOUTH = [None] * (NF + 2)
_v = visemes(VOICE, FPS, quiet=0.008, closed=0.022)      # a whisper: lower thresholds than normal speech
from desmate.lipsync import mouth_track           # noqa: E402
_rw = []                                          # the rehearsal: its words spread evenly through each phrase
for (_pa, _pb), _txt in zip(PH, ('Greetings, human.', 'I come in peace.', 'Take me to')):
    _ws = _txt.split()
    _n = [max(1, len(w) // 3) for w in _ws]
    _t = _pa
    for _w, _k in zip(_ws, _n):
        _d = (_pb - _pa) * _k / sum(_n)
        _rw.append((_w, _t, _t + _d * 0.92))
        _t += _d
for _i, _m in enumerate(mouth_track(_rw, FPS, NF)):
    if _m:
        MOUTH[_i] = _m
for _k, _m in _mm.items():
    if _k < NF + 2:
        MOUTH[_k] = _m


def mouth(f):
    t = f / FPS
    if TT - 0.02 <= t < 11.12 or 18.37 <= t < 18.62:
        return 'O'                                    # caught mid-word (by the torch; then by Des)
    return MOUTH[f]


STROKES = [(T_WRITE + 0.1, 0.16), (T_WRITE + 0.36, 0.16), (NODS[0], 0.2), (NODS[1], 0.2)]      # finds her line; a tick after each phrase



def body_pose(f):
    """the keyed + spring-driven body: trunk, head, squash and stretch (no leaves or arms yet)"""
    t = f / FPS
    br = math.sin(t * 2 * math.pi / 2.7)
    rig.pose(breath=br, hips=HP[f], chest=CH[f] + 0.5 * br, head=HD[f], **EXTRA.get(f, {}))
    sy = 1 + float(np.clip(-VD[f] / 2600.0, -0.07, 0.15))        # stretch on the way up, squash on the settle
    rig.sk.bones['root'].scale = (1 / math.sqrt(sy), sy)
    rig.sk.solve()


def arm_targets(f):
    t = f / FPS
    scrib = 0.0
    for s0, ln in STROKES:
        if s0 <= t < s0 + ln:
            scrib = math.sin(math.pi * (t - s0) / ln) * (1 if int(s0 * 10) % 2 else -1)
    for p0, p1 in PH:                                 # the pencil follows the line as she reads it
        if p0 <= t < p1:
            scrib = 0.55 * (2 * (t - p0) / (p1 - p0) - 1)
    if t >= TT:                                       # 20.95 to 21.24: the pencil runs along the line she just said
        scrib = keyed([(TT, 0.55), (14.6, 0.55), (14.8, -0.5), (20.95, -0.55), (21.24, 0.55), (22.45, 0.55), (22.8, -0.5), (26.95, -0.5), (27.1, 0.5),
                        (27.3, -0.3), (27.5, 0.5), (27.7, -0.2), (27.9, 0.45), (56.55, -0.4), (56.75, 0.5), (56.95, -0.2), (57.2, 0.5), (57.4, 0.1),
                        (DUR, 0.3)], t)
    wr = keyed([(0, 0), (T_WRITE - 0.3, 0), (T_WRITE, 1), (DUR, 1)], t)
    look = keyed([(0, 0), (T_BOOK - 0.1, 0), (T_BOOK + 0.2, 1), (11.1, 1), (11.24, 1.7), (12.6, 1.6), (12.75, 1.2), (14.55, 1), (DUR, 1)], t) + 1.6 * keyed(SIT, t) / 22.0   # sitting: the notebook stays up out of the dirt   # she looks down at the page: notebook comes up to meet it
    jolt = keyed([(0, 0), (TT, 0), (TT + 0.06, 1), (11.1, 0.8), (11.3, 0), (DUR, 0)], t)   # both hands clamp in when the light hits
    p_up = keyed([(0, 7), (T_BURST + 0.3, 7), (2.6, -4), (3.1, 3), (T_H2, 6), (T_H2 + 0.4, -3), (4.4, 0), (DUR, 0)], t) - 2.0 * jolt
    p_lo = keyed([(0, -8), (T_BURST + 0.2, -8), (2.5, 5), (3.2, -2), (4.3, 0), (DUR, 0)], t) - 5.0 * wr + 3.4 * scrib * wr - 3.0 * jolt
    n_up = keyed([(0, -6), (T_H2, -6), (T_H2 + 0.4, 4), (4.4, 0), (DUR, 0)], t) - 2.5 * look + 2.0 * jolt
    n_lo = keyed([(0, 7), (T_H2, 7), (T_H2 + 0.45, -3), (4.4, 0), (DUR, 0)], t) + 3.0 * look - 0.9 * scrib * wr + 2.5 * jolt
    return (p_up, p_lo), (n_up, n_lo)


# pass 1: where do the head and shoulders travel? (master px, with the climb itself added in)
EXTRA = {}
_tp, _sp, _sn, _ha, _ca = np.zeros((NF, 2)), np.zeros((NF, 2)), np.zeros((NF, 2)), np.zeros(NF), np.zeros(NF)
for _f in range(NF):
    body_pose(_f)
    lift = np.array([0.0, D[_f] / SM])
    _tp[_f] = (rig.sk.bones['head'].M @ np.array([TUFT[0], TUFT[1], 1.0]))[:2] + lift
    _sp[_f] = (rig.sk.bones['chest'].M @ np.array([*ARM_P['S'], 1.0]))[:2] + lift
    _sn[_f] = (rig.sk.bones['chest'].M @ np.array([*ARM_N['S'], 1.0]))[:2] + lift
    _ha[_f] = HD[_f] + CH[_f] + HP[_f]
    _ca[_f] = CH[_f] + HP[_f]
_tg = np.array([arm_targets(_f) for _f in range(NF)])              # (NF, 2 arms, 2 joints)
# pass 2: let everything loose swing from those paths
SWING = {}
_perk = np.array([keyed([(0, 0), (T_PREEN, 0), (T_PREEN + 0.22, 0.30), (TT, 0.24), (TT + 0.05, 0.66), (11.0, 0.6), (11.2, 0.78), (12.6, 0.6), (12.75, 0.5),
                         (14.55, 0.42), (17.6, 0.42), (17.95, 0.5), (18.45, 0.12), (19.3, 0.04), (20.85, 0.06), (21.28, 0.2), (21.4, 0.58),
                         (22.9, 0.5), (26.9, 0.35), (29.3, 0.5), (31.0, 0.6), (33.4, 0.62), (33.7, 0.72), (34.2, 0.62), (37.05, 0.6), (41.7, 0.3), (41.85, 0.85),
                         (43.3, 0.7), (45.3, 0.55), (47.92, 0.6), (50.62, 0.6), (50.85, 0.85), (52.5, 0.8), (53.95, 0.5), (54.3, 0.2), (55.2, 0.35),
                         (55.78, 0.35), (56.55, 0.5), (57.4, 0.9), (60.4, 0.9), (60.6, 1.0), (DUR, 0.95)], _f / FPS)
                  for _f in range(NF)])              # 0 = as drawn, 1 = standing straight up
for (nm, _zz, _w, _z, _g), st in zip(LEAFSPEC, LEAVES):
    n = len(st.bones)
    _up = math.degrees(math.atan2(abs(st.u[0]), -st.u[1])) * (1 if st.u[0] > 0 else -1)      # turn that stands this leaf upright
    _ltg = _perk[:, None] * _up * np.array([[0.6, 0.25, 0.15][:n]]) * (0.5 if nm == 'flowers' else 1.0)
    SWING[nm] = swing(_tp, _ha, [st.u] * n, [st.L * 0.55] * n, FPS, w=_w, z=_z, gain=_g, drag=0.35, rot=0.4, couple=0.3, fmax=45.0,
                      lim=(28.0, 22.0, 24.0)[:n], target=_ltg, breeze=(1.5, 0.29 + 0.045 * len(SWING), 1.7 * len(SWING)))
ARMSW = {'armP': swing(_sp, _ca, ARM_P['u'], ARM_P['L'], FPS, w=(15.0, 17.0), z=(0.42, 0.40), gain=0.16, drag=0.15, rot=0.5,
                       lim=(16.0, 18.0), target=_tg[:, 0], couple=0.3, seg_gain=[1.0, 1.0]),
         'armN': swing(_sn, _ca, ARM_N['u'], ARM_N['L'], FPS, w=(13.0, 15.0), z=(0.40, 0.40), gain=0.34, drag=0.25, rot=0.6,
                       lim=(14.0, 14.0), target=_tg[:, 1], couple=0.3, seg_gain=[1.0, 1.0])}
for _f in range(NF):
    e = {}
    for st in LEAVES:
        for j, bn in enumerate(st.bones):
            e[bn] = float(SWING[st.name][_f, j])
    for an in ('armP', 'armN'):
        e[an + '_up'], e[an + '_lo'] = float(ARMSW[an][_f, 0]), float(ARMSW[an][_f, 1])
    EXTRA[_f] = e


def pose(f):
    body_pose(f)
    e, m = eyes(f / FPS), mouth(f)
    for n, p in rig.faces.items():
        p.visible = n in (e, m)


# ------------------------------------------------------------------ soil mound (the ground itself bulging up)
_bx = np.arange(SW, dtype=np.float32)
_u = np.clip((_bx - MCX) / MHW, -1, 1)
DOME = np.clip(1 - _u * _u, 0, 1) ** 0.85
BUMP = (np.sin(_bx * 0.021 + 1.3) * 0.5 + np.sin(_bx * 0.047 + 0.4) * 0.3 + np.sin(_bx * 0.093 + 2.2) * 0.2) * np.sqrt(DOME)
BASE = FLS + 16 * K * np.sqrt(np.clip(1 - _u * _u, 0, 1))


def mound_h(t):
    hm = keyed([(0, 50), (T_BURST, 52), (T_BURST + 0.22, 30), (T_H1, 29), (T_H1 + 0.25, 24), (T_H2, 24),
                (T_H2 + 0.25, 19), (DUR, 19)], t)
    for tw in T_TW + [T_ANT]:
        if 0 <= t - tw < 0.3:
            hm += 5 * math.sin((t - tw) / 0.3 * math.pi * 3) * (1 - (t - tw) / 0.3)
    return hm * K


def top_curve(t):
    hm = mound_h(t)
    return FLS - hm * DOME - BUMP * 5 * K * min(1.0, hm / (30 * K))


_crng = np.random.default_rng(5)
CLODS = [(_crng.uniform(-0.85, 0.85), _crng.uniform(0.15, 1.0), _crng.uniform(5, 15), _crng.uniform(0.55, 1.0), _crng.integers(64))
         for _ in range(34)]


LCOL = np.ones(3, np.float32)                    # light on the loose soil this frame (set in frame())


def draw_mound(img, top):
    x0, x1 = max(0, int(MCX - MHW)), min(SW, int(MCX + MHW))
    y0, y1 = int(top[x0:x1].min()) - 3, int(BASE[x0:x1].max()) + 2
    hh, ww = y1 - y0, x1 - x0
    yy = np.arange(y0, y1, dtype=np.float32)[:, None]
    tp, bs = top[None, x0:x1], BASE[None, x0:x1]
    src_top = FLS - 5 * K
    v = np.clip((bs - yy) / np.maximum(bs - tp, 1), 0, 1)             # 0 at the base, 1 at the crest
    mapy = (bs - v * (bs - src_top)).astype(np.float32)
    mapx = np.repeat(np.arange(x0, x1, dtype=np.float32)[None, :], hh, 0)
    tex = cv2.remap(BG, mapx, mapy, cv2.INTER_LINEAR).astype(np.float32)
    ux = _u[None, x0:x1]
    shade = (1.08 - 0.22 * ux) * (0.80 + 0.32 * v)                    # lit from the left, darker at the foot
    tex *= shade[..., None] * LCOL
    a = ((yy >= tp) & (yy <= bs)).astype(np.float32)
    a = cv2.GaussianBlur(a, (0, 0), 1.0)[..., None]
    reg = img[y0:y1, x0:x1]
    reg[:] = reg * (1 - a) + np.clip(tex, 0, 255) * a
    pts = np.stack([np.arange(x0 + 6, x1 - 6), top[x0 + 6:x1 - 6]], 1).astype(np.int32)
    ya, yb = max(0, int(pts[:, 1].min()) - 6), min(SH, int(pts[:, 1].max()) + 7)       # a soft brown edge to the heap, not a black line
    m = np.zeros((yb - ya, SW), np.float32)
    cv2.polylines(m, [pts - np.int32([0, ya])], False, 1.0, max(1, int(0.8 * K)), cv2.LINE_AA)
    m = (cv2.GaussianBlur(m, (0, 0), 0.9) * 0.55)[..., None]
    img[ya:yb] = img[ya:yb] * (1 - m) + np.array([26, 40, 70], np.float32) * LCOL * m
    for u, v_, r, shd, ci in (CLODS if DEBRIS[0] else []):              # loose clods sitting on the heap
        x = int(MCX + u * MHW)
        if not 0 <= x < SW:
            continue
        y = int(BASE[x] - v_ * (BASE[x] - top[x]) + r * 0.3)
        col = tuple(float(c_) for c_ in PAL[ci] * shd * (1.05 - 0.2 * u) * LCOL)
        cv2.ellipse(img, (x, y), (int(r), int(r * 0.7)), 0, 0, 360, col, -1, cv2.LINE_AA)
        cv2.ellipse(img, (x, y), (int(r), int(r * 0.7)), 0, 0, 360, tuple(c_ * 0.42 for c_ in col), 1, cv2.LINE_AA)   # edge in its own darker colour
        cv2.ellipse(img, (x - int(r * 0.25), y - int(r * 0.2)), (max(1, int(r * 0.4)), max(1, int(r * 0.22))), 0, 0, 360,
                    tuple(min(255.0, c_ * 1.35) for c_ in col), -1, cv2.LINE_AA)


# ------------------------------------------------------------------ soil particles
rng = np.random.default_rng(11)
_soil = BG[int(S(0, 690)[1]):int(S(0, 750)[1]), int(S(620, 0)[0]):int(S(920, 0)[0])].reshape(-1, 3).astype(np.float32)
PAL = _soil[rng.choice(len(_soil), 64)]
P = []          # each: t0, x, y, vx, vy, r, colour, ground_y


def spawn(t0, x, y, n, vx, vy, r, spread=40, ground=(-10, 70)):
    for _ in range(n):
        P.append((t0 + rng.uniform(0, 0.05), x + rng.normal(0, spread), y + rng.normal(0, spread * 0.3),
                  rng.normal(vx[0], vx[1]), -rng.uniform(vy[0], vy[1]), rng.uniform(r[0], r[1]),
                  PAL[rng.integers(64)] * rng.uniform(0.5, 0.95), FLS + rng.uniform(ground[0], ground[1]) * K / 2.5))


_hx, _hy = S(BX - 40, FLOOR)
for tw in T_TW:
    spawn(tw, _hx - 150, _hy - 60, 5, (-60, 80), (120, 380), (3, 7), 30)
spawn(T_ANT, _hx, _hy - 100, 6, (0, 120), (100, 300), (3, 7), 80)
spawn(T_BURST + 0.02, _hx, _hy - 110, 80, (0, 560), (500, 1800), (5, 22), 80)
for k in range(8):                                    # flung off the leaves during the shake
    ts = T_SHAKE[0] + 0.05 + k * 0.096
    spawn(ts, _hx - 30, _hy - 560, 4, ((-1) ** k * 620, 200), (150, 600), (3, 8), 90)
spawn(T_H1 + 0.03, _hx, _hy - 60, 22, (0, 330), (250, 800), (3, 11), 90)
spawn(T_H2 + 0.03, _hx, _hy - 50, 18, (0, 300), (220, 700), (3, 10), 90)
GRAV = 3400.0


def draw_particles(img, t, front):
    for t0, x, y, vx, vy, r, col, gy in P:
        s = t - t0
        if s < 0:
            continue
        py = y + vy * s + 0.5 * GRAV * s * s
        landed = py >= gy and s > 0.08
        if landed:
            a_, b_, c_ = 0.5 * GRAV, vy, y - gy
            tl = (-b_ + math.sqrt(max(0.0, b_ * b_ - 4 * a_ * c_))) / (2 * a_)
            px, py = x + vx * tl, gy
        else:
            px = x + vx * s
        is_front = (not landed) or gy > FLS + 6
        if is_front != front:
            continue
        rx, ry = r, r * (0.6 if landed else 0.85)
        ang = 0 if landed else (s * 400 + x) % 180
        cv2.ellipse(img, (int(px), int(py)), (int(rx), max(1, int(ry))), ang, 0, 360, tuple(float(v) for v in col * LCOL), -1, cv2.LINE_AA)
        if r > 6:
            cv2.ellipse(img, (int(px), int(py)), (int(rx), max(1, int(ry))), ang, 0, 360, tuple(float(v) * 0.42 for v in col * LCOL), 1, cv2.LINE_AA)


def dust(img, t):
    lay = np.zeros((SH // 4, SW // 4), np.float32)
    for t0, amt in ((T_BURST, 1.0), (T_H1, 0.5), (T_H2, 0.45)):
        s = t - t0
        if s < 0:
            continue
        a = min(1.0, s * 10) * math.exp(-s * 1.5) * amt
        for ox, kk in ((-1, 1.0), (0, 1.25), (1, 1.0), (-0.45, 0.8), (0.55, 0.85)):
            rr = (60 + 330 * (1 - math.exp(-s * 2.6))) * kk
            cyy = _hy - (40 + 140 * (1 - math.exp(-s * 1.4))) * kk
            cv2.circle(lay, (int((_hx + ox * rr * 0.8) / 4), int(cyy / 4)), max(1, int(rr / 4)), a, -1)
    if lay.max() > 0:
        lay = cv2.resize(cv2.GaussianBlur(lay, (0, 0), 9), (SW, SH))[..., None] * 0.5
        img[:] = img * (1 - lay) + np.array([120, 150, 190], np.float32) * LCOL * lay


# ------------------------------------------------------------------ one frame
_ry = np.arange(SH, dtype=np.float32)[:, None]
KER = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7, 7))
GRADE = np.linspace(0, 1, ROI[2] - ROI[0], dtype=np.float32)[None, :, None]
GRADE = np.array([0.78, 0.88, 1.04], np.float32) * (1 - GRADE) + np.array([0.98, 0.86, 0.80], np.float32) * GRADE   # BGR: warm left, cool right


# the torch beam itself: a soft warm wedge from off screen left down onto her (quarter res, drawn once)
_bm = np.zeros((SH // 4, SW // 4), np.float32)
_sx, _sy = S(REG[0] - 60, 470)
_tx, _ty0, _ty1 = S(BX + 120, 0)[0], S(0, 440)[1], S(0, 760)[1]
cv2.fillPoly(_bm, [np.int32([[_sx / 4, (_sy - 14) / 4], [_tx / 4, _ty0 / 4], [_tx / 4, _ty1 / 4], [_sx / 4, (_sy + 14) / 4]])], 1.0)
_bm *= np.clip(1.15 - (np.arange(SW // 4, dtype=np.float32)[None, :] * 4 - _sx) / (_tx - _sx) * 0.75, 0, 1)   # fades with distance
BEAM = cv2.resize(cv2.GaussianBlur(_bm, (0, 0), 14), (SW, SH))[..., None] * np.array([70, 125, 175], np.float32)
MOON = np.array([0.80, 0.69, 0.60], np.float32)       # BGR: dim and cool before the torch arrives
MOON_CH = np.array([0.96, 0.80, 0.68], np.float32)


# ------------------------------------------------------------------ the two-shot: Des standing in the patch beside her
SD2 = 0.30                                        # his size on this plate: a man beside a sapling
TWO_PLACE = {'torch': (702 - 941 * SD2, 744 - 1501 * SD2),        # his master's corner on the plate, per pose: always left of her,
             'stand': (668 - 700 * SD2, 744 - 1492 * SD2),        # boots on the crater floor
             'crouch': (706 - 940 * SD2, 744 - 1492 * SD2)}
VD2 = {n: affine(np.eye(2) * K, (-REG[0] * K, -REG[1] * K)) @ affine(np.eye(2) * SD2, xy) for n, xy in TWO_PLACE.items()}
_SY, _SX = np.mgrid[0:SH, 0:SW].astype(np.float32)
SHADOW2 = {}
for _n, (_dx, _dy) in TWO_PLACE.items():
    _bx, _by = S(_dx + des.FEET[_n][0] * SD2, _dy + des.FEET[_n][1] * SD2)
    SHADOW2[_n] = np.exp(-(((_SX - _bx) / ((330 if _n == 'crouch' else 260) * SD2 * K)) ** 2 + ((_SY - _by) / (52 * SD2 * K)) ** 2))[..., None]
HER = list(S(BX + 8, 505))                        # where her face is (updated every frame)
DEBRIS = [True]


def draw_des(img, f, flick, name):
    """Des into the veggie-patch stage, lit like the scene; then the beam from his torch"""
    V = VD2[name]
    des.pose(f, name)
    rgb, a = des.layer(V, (SW, SH), moon=(0.86, 0.72, 0.62), rim=0.5, rim_dx=-9, ink=9, name=name)
    lx, ly = des.lens(V, name)
    d2 = (_SX - lx) ** 2 + (_SY - ly) ** 2
    g = np.clip((_SY - S(0, 430)[1]) / (S(0, 744)[1] - S(0, 430)[1]), 0, 1)[..., None] ** 1.4      # warm bounce off the lit soil, up his legs and robe
    rgb *= 1 + g * np.array([-0.05, 0.16, 0.42], np.float32)
    rgb += rgb * np.exp(-d2 / (2 * 110.0 ** 2))[..., None] * 0.6 * flick                           # torch spill on his hand and sleeve
    img *= 1 - 0.7 * SHADOW2[name]
    img[:] = img * (1 - a[..., None]) + rgb
    tx, ty = HER if name == 'torch' else (HER[0] - 60 * K, S(0, 742)[1])                            # a lowered torch lights the ground at her feet
    ang = math.atan2(ty - ly, tx - lx)
    ux, uy = math.cos(ang), math.sin(ang)
    al = (_SX - lx) * ux + (_SY - ly) * uy
    ac = -(_SX - lx) * uy + (_SY - ly) * ux
    cone = np.clip(1 - np.abs(ac) / (16 + 0.5 * np.maximum(al, 0)), 0, 1) * (al > 0) * np.exp(-np.maximum(al, 0) / 900.0)
    cone = cv2.resize(cv2.GaussianBlur(cv2.resize(cone.astype(np.float32), (SW // 4, SH // 4)), (0, 0), 3), (SW, SH))
    img += (cone * 0.6 * flick)[..., None] * np.array([90, 150, 205], np.float32) * (1 - img / 255.0)     # screened on, so nothing bleaches
    img += (np.exp(-d2 / (2 * 15.0 ** 2)) * flick)[..., None] * np.array([150, 215, 255], np.float32)


# ------------------------------------------------------------------ the cutaway: the smoking dirt where her ship went in
_plate = cv2.imread(os.path.join(ROOT, 'assets', 'backgrounds', 'pilot-yard', 'B3-veggie-patch.png'))
WREG = (150.0, 60.0, 430.0, 430.0 * 16 / 9)       # the smoke wisp is at about (370, 400-600) on the plate
WK = OW * 1.06 / WREG[2]
WBG = cv2.warpAffine(_plate, np.float32([[WK, 0, -WREG[0] * WK], [0, WK, -WREG[1] * WK]]), (int(OW * 1.06), int(OH * 1.06)), flags=cv2.INTER_CUBIC).astype(np.float32)
_wy, _wx = np.mgrid[0:WBG.shape[0], 0:WBG.shape[1]].astype(np.float32)
_wc = ((372 - WREG[0]) * WK, (610 - WREG[1]) * WK)
_usm = cv2.GaussianBlur(WBG, (0, 0), 3)
WBG = np.clip(WBG + 0.6 * (WBG - _usm), 0, 255)
WBG *= (1 - 0.45 * np.exp(-(((_wx - 0) / (300.0)) ** 2 + ((_wy - WBG.shape[0]) / (420.0)) ** 2)))[..., None]      # keep the eye off the tomato
WPOOL = np.exp(-(((_wx - _wc[0]) / (150 * WK)) ** 2 + ((_wy - _wc[1]) / (70 * WK)) ** 2))[..., None]
_wr = np.random.default_rng(5)
WCLODS = [(_wr.uniform(-70, 70), _wr.uniform(-12, 30), _wr.uniform(6, 13), _wr.uniform(0, 6.28), _wr.uniform(0.7, 1.1)) for _ in range(26)]


def wreck(f):
    t = f / FPS - des.CUTAWAY[0]
    shake = math.exp(-((t - 0.45) / 0.38) ** 2)                                   # the rattle swells and dies
    Lw = keyed([(0, 0), (0.22, 0), (0.5, 1), (2, 1)], t)                           # his torch swings over onto it
    img = WBG * (MOON * (1 - Lw) + 0.82 * Lw + 0.85 * WPOOL * Lw)
    for i in range(7):                                                            # smoke puffing harder with the rattle
        ph = (t * (0.7 + 0.1 * i) + i * 0.37) % 1.0
        px = _wc[0] + (math.sin(i * 2.1 + t * 3) * 14 + (i - 3) * 6) * WK / 2.5
        py = _wc[1] - 40 * WK / 2.5 - ph * 210 * WK / 2.5
        r = (10 + 26 * ph) * WK / 2.5
        puff = np.exp(-(((_wx - px) / r) ** 2 + ((_wy - py) / (r * 1.3)) ** 2))[..., None]
        img += puff * (1 - ph) * (0.35 + 0.5 * shake) * np.array([150, 150, 160], np.float32) * (0.5 + 0.5 * Lw)
    for dx, dy, r, ph, sc in WCLODS:                                              # loose clods jumping on the spot
        hop = abs(math.sin(t * 21 + ph)) * shake * 16 * sc
        x, y = _wc[0] + dx * WK / 2.5 * 2.2, _wc[1] + dy * WK / 2.5 * 2.2 - hop * WK / 2.5
        col = np.array([38, 70, 120], np.float32) * (0.75 + 0.3 * sc) * (MOON * (1 - Lw) + Lw)
        cv2.ellipse(img, (int(x), int(y)), (int(r * WK / 2.5), int(r * 0.7 * WK / 2.5)), 0, 0, 360, tuple(float(c) for c in col), -1, cv2.LINE_AA)
        cv2.ellipse(img, (int(x), int(y)), (int(r * WK / 2.5), int(r * 0.7 * WK / 2.5)), 0, 0, 360, tuple(float(c) * 0.45 for c in col), 1, cv2.LINE_AA)
    jx, jy = shake * 9 * math.sin(t * 21 * 6.28 / 3.1), shake * 6 * math.cos(t * 17 * 6.28 / 3.1)
    z = 1.0 + 0.05 * t
    m = np.float32([[z, 0, -(WBG.shape[1] * z - OW) / 2 + jx], [0, z, -(WBG.shape[0] * z - OH) / 2 + jy]])
    return cv2.warpAffine(np.clip(img, 0, 255).astype(np.uint8), m, (OW, OH), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)


def frame(f):
    t = f / FPS
    if any(sh[0] <= t < sh[1] for sh in des.DES_SHOTS):
        return des.frame(f)
    if des.CUTAWAY[0] <= t < des.CUTAWAY[1]:
        return wreck(f)
    two = next((sh for sh in des.TWO_SHOTS if sh[0] <= t < sh[1]), None)
    pose(f)
    flick = 1 + 0.03 * math.sin(t * 29) + 0.02 * math.sin(t * 17.3)
    L = keyed([(0, 0), (T_TORCH - 0.26, 0), (T_TORCH, 1), (DUR, 1)], t)       # 0 = moonlight only, 1 = the torch is on her
    LCOL[:] = MOON * (1 - L) + L
    if L <= 0:
        img = BG.astype(np.float32) * MOON
    else:
        pool = POOL if L >= 1 else cv2.warpAffine(POOL[..., 0], np.float32([[1, 0, -(1 - L) * 0.75 * SW], [0, 1, 0]]), (SW, SH))[..., None]
        img = BG.astype(np.float32) * (MOON * (1 - L) + 0.80 * L + 0.46 * pool * flick * min(1.0, L * 3))
    if L > 0 and not two:
        img += BEAM * (0.8 * L * flick)
    top = top_curve(t)
    DEBRIS[0] = debris = t < 24.4                                 # the thrown soil is gone from the ground after the first cut away
    if two:                                           # his torch on her: a warm patch on the bed wall behind her
        img += (np.exp(-(((_SX - HER[0]) / (95 * K)) ** 2 + ((_SY - HER[1] - 20 * K) / (120 * K)) ** 2)) * 0.30 * flick)[..., None] * img
    if debris:
        draw_particles(img, t, front=False)
    dust(img, t)
    # --- Mate
    x0, y0, x1, y1 = ROI
    sm = SM * (0.82 if two else 1.0)                  # beside Des she is drawn smaller, about her soil line: a sapling next to a man
    bx = BX + (34 if two else 0)                      # and a step further from him, so her leaves clear his hat
    XF = affine(np.eye(2) * sm, (bx - 560 * sm, FLOOR + D[f] * sm / SM - CUT * sm))
    hx, hy = (XF @ rig.sk.bones['head'].M @ np.array([565.0, 405.0, 1.0]))[:2]
    HER[:] = S(hx, hy)                                # where her face is this frame: his torch follows it
    V = affine(np.eye(2), (-x0, 0)) @ affine(np.eye(2) * K, (-REG[0] * K, -REG[1] * K)) @ XF
    ch = rig.draw(V, (x1 - x0, y1 - y0), np.zeros((y1 - y0, x1 - x0, 4), np.float32))
    a = ch[..., 3]
    rgb = ch[..., 2::-1] * 255.0                                                  # premultiplied BGR
    # No added outline (Kyle, 21 Dec: it read as a second line floating outside her own ink). Instead the soft, pale
    # fringe left by the cut-out is trimmed, so the drawing's own ink line is the edge.
    a2 = np.clip((a - 0.45) / 0.4, 0, 1)
    rgb = rgb * (a2 / np.maximum(a, 1e-3))[..., None]
    rgb, a2 = cv2.GaussianBlur(rgb, (0, 0), 0.7), cv2.GaussianBlur(a2, (0, 0), 0.7)    # a hair of feather so leaf edges are not stair-stepped
    a = a2
    rgb *= GRADE * (1.10 * L) + MOON_CH * (1 - L)
    wd = 9
    ain = cv2.erode(a, KER)                                                       # keep the light inside the ink line
    sh = cv2.warpAffine(ain, np.float32([[1, 0, wd], [0, 1, wd * 0.4]]), (a.shape[1], a.shape[0]))
    edge = cv2.GaussianBlur(np.clip(ain - sh, 0, 1), (0, 0), 3.0) * ain           # warm edge light from the torch side
    rgb += edge[..., None] * np.array([70, 150, 235], np.float32) * 0.55 * flick * L
    tp = top[None, x0:x1]
    depth = np.clip(1 - (tp - _ry[y0:y1]) / (55 * K / 2.5), 0, 1)                 # darker where she meets the soil
    rgb *= (1 - 0.62 * depth * depth)[..., None]
    vis = np.clip((tp + 6 - _ry[y0:y1]) / 6.0, 0, 1)                                    # under the soil = hidden
    rgb *= vis[..., None]
    a2 = (a2 * vis)[..., None]
    reg = img[y0:y1, x0:x1]
    reg[:] = reg * (1 - a2) + rgb
    if two:
        draw_des(img, f, flick, two[2])
    if L > 0 and not two:                                                         # a little of the beam's haze in front of her
        img += BEAM * (0.16 * L * flick)
    # --- soil in front
    draw_mound(img, top)
    if debris:
        draw_particles(img, t, front=True)
    # --- camera
    z = keyed([(0, 1.03), (T_BURST, 1.05), (T_BURST + 0.5, 1.0), (3.2, 1.02), (T_VOICE, 1.10), (TT, 1.13), (TT + 0.1, 1.19), (11.1, 1.2), (11.32, 1.13),
               (12.75, 1.15), (14.55, 1.12), (16.25, 1.15), (17.6, 1.10), (19.3, 1.16), (20.85, 1.22), (22.3, 1.26),
               (24.4, 1.21), (26.9, 1.26), (27.95, 1.28), (29.3, 1.12), (31.0, 1.15), (32.1, 1.08), (34.0, 1.12), (35.1, 1.16),
               (35.9, 1.17), (41.75, 1.2), (43.3, 1.24), (45.3, 1.14), (47.92, 1.2), (50.62, 1.1), (52.5, 1.14), (53.95, 1.2), (55.78, 1.23),
               (56.55, 1.27), (57.5, 1.29), (60.4, 1.16), (DUR, 1.22)], t)
    cx, cy = S(keyed([(0, 765), (DUR, 772)], t), keyed([(0, 590), (T_BURST, 585), (T_BURST + 0.6, 560), (T_H2, 555), (T_VOICE, 540), (TT, 536), (TT + 0.12, 478), (11.1, 476), (11.32, 490), (12.75, 488), (14.55, 500), (16.25, 498), (17.6, 505), (19.3, 500), (20.85, 545), (22.3, 548), (24.4, 536), (26.9, 548), (27.95, 550), (29.3, 500), (31.0, 498), (32.1, 510), (33.3, 512), (33.7, 532), (35.9, 534), (41.7, 520), (41.9, 492), (43.3, 490), (45.3, 502), (47.92, 498), (50.62, 495), (52.5, 492), (53.95, 500), (55.78, 500), (56.55, 548), (57.5, 550), (60.4, 505), (DUR, 500)], t))
    if FMT == 'tall':                                 # closer on her for a phone screen
        z, cy = z * 1.22, cy - 30 * K
    if two:                                           # wide enough for both, easing in
        a0, b0 = two[0], two[1]
        z = (0.875 + 0.05 * (t - a0) / (b0 - a0)) * 1.22
        cx, cy = S(752, 512)
    vw, vh = SW / (1.1 * z), SH / (1.1 * z)
    ox = oy = 0.0
    for t0, am in ((T_BURST, 15.0), (T_H1, 5.0), (T_H2, 5.0), (T_TORCH, 3.0)):
        s = t - t0
        if 0 <= s < 0.45:
            e = am * (1 - s / 0.45) ** 2
            ox += e * math.sin(s * 23 * 6.28)
            oy += e * 0.7 * math.cos(s * 19 * 6.28)
    xa = min(max(cx - vw / 2, 0), SW - vw) + ox
    ya = min(max(cy - vh / 2, 0), SH - vh) + oy
    sc = OW / vw
    return cv2.warpAffine(np.clip(img, 0, 255).astype(np.uint8), np.float32([[sc, 0, -xa * sc], [0, sc, -ya * sc]]), (OW, OH),
                          flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)


def soundtrack(name='mix.wav', extra=()):
    """the whole sound mix; extra = more [(file, start_s, volume)]"""
    sfx = os.path.join(ROOT, 'assets', 'audio', 'sfx')
    soil, pen = os.path.join(sfx, 'soil-and-leaves.mp3'), os.path.join(WORK, 'pencil-tick.wav')
    rattle = os.path.join(WORK, 'rattle.wav')        # a tinny rattle from the wreck (made here: filtered noise, shaken)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'lavfi', '-i', 'anoisesrc=d=0.95:c=white:a=0.7', '-f', 'lavfi', '-i', 'sine=f=2650:d=0.95',
                    '-filter_complex', '[0:a]bandpass=f=4300:w=2600[n];[1:a]volume=0.25[s];[n][s]amix=inputs=2:normalize=0,tremolo=f=21:d=1,'
                    'afade=t=in:d=0.04,afade=t=out:st=0.65:d=0.3', '-ar', '44100', '-ac', '1', rattle], check=True)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-ss', '0.1', '-t', '0.42', '-i', os.path.join(sfx, 'pencil-scratch.mp3'),
                    '-af', 'afade=t=in:d=0.02,afade=t=out:st=0.3:d=0.12', pen], check=True)
    return mix(os.path.join(WORK, name), DUR, [(VOICE, T_VOICE), (des.CONVO, des.T_CONVO), (des.CONVO2, des.T_CONVO2)],
              [(soil, T_TW[0], 0.25), (soil, T_TW[1], 0.3), (soil, T_BURST - 0.05, 0.95), (soil, T_SHAKE[0], 0.35),
               (soil, T_H1, 0.5), (soil, T_H2, 0.5), (pen, T_WRITE + 0.1, 0.4), (pen, NODS[0], 0.3), (pen, NODS[1], 0.3),
               (pen, 27.0, 0.35), (pen, 27.45, 0.35), (pen, 56.6, 0.35), (pen, 57.05, 0.35), (soil, 33.5, 0.3), (soil, 41.8, 0.28),
               (rattle, des.T_RATTLE, 0.9)] + list(extra),
              os.path.join(sfx, 'night-yard-ambience.mp3'))


if __name__ == '__main__':
    if sys.argv[1] == 'still':
        for ts in sys.argv[2:]:
            cv2.imwrite(os.path.join(WORK, f'still_{float(ts):05.2f}.jpg'), frame(int(float(ts) * FPS)))
    elif sys.argv[1] == 'sheet':                 # sheet t0 t1 step -> contact sheet of small frames
        t0, t1, stp = (float(x) for x in sys.argv[2:5])
        ts = np.arange(t0, t1 + 1e-6, stp)
        tiles = []
        for t in ts:
            im = cv2.resize(frame(int(round(t * FPS))), (480, 270), interpolation=cv2.INTER_AREA)
            cv2.putText(im, f'{t:.2f}', (6, 20), 0, 0.6, (255, 255, 255), 2)
            tiles.append(im)
        while len(tiles) % 4:
            tiles.append(np.zeros_like(tiles[0]))
        cv2.imwrite(os.path.join(WORK, f'sheet_{t0:.2f}.jpg'), np.vstack([np.hstack(tiles[i:i + 4]) for i in range(0, len(tiles), 4)]),
                    [cv2.IMWRITE_JPEG_QUALITY, 82])
    else:
        out = os.path.join(ROOT, 'out', 'Meeting_B_full_v4.mp4')
        wav = soundtrack()
        p = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{OW}x{OH}', '-r', str(FPS),
                              '-i', '-', '-i', wav, '-c:a', 'aac', '-b:a', '192k', '-shortest', '-c:v', 'libx264', '-preset', 'veryfast',
                              '-crf', '19', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out], stdin=subprocess.PIPE)
        for f in range(NF):
            p.stdin.write(frame(f).tobytes())
        p.stdin.close()
        p.wait()
        print(out)
