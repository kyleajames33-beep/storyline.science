"""Mouth shapes from the WORDS, not from loudness (Kyle, 22 Dec: "every word has the same mouth change").

Each word's start and end come from a transcript with word times; its sounds come from the CMU pronouncing dictionary
(pip install pronouncing); the sounds are laid across the word (vowels get more time) and each is mapped to one of the
mouth drawings every kit has: A (open: ah, a, uh, eye), E (wide, teeth: ee, eh, s, t, n, l, k ...), O (round: oh, oo,
w, r), M (lips shut: m, b, p, f, v). Between words the mouth rests (None = the master drawing's own mouth).
"""
import re
try:
    import pronouncing
except ImportError:                                   # pragma: no cover
    pronouncing = None

SHAPE = {}
for _p in 'AA AE AH AY AW HH'.split():
    SHAPE[_p] = 'A'
for _p in 'EH EY IY IH S Z T D N L K G NG TH DH SH ZH CH JH Y'.split():
    SHAPE[_p] = 'E'
for _p in 'OW UW AO OY UH W R ER'.split():
    SHAPE[_p] = 'O'
for _p in 'M B P F V'.split():
    SHAPE[_p] = 'M'
VOWELS = set('AA AE AH AY AW EH EY IY IH OW UW AO OY UH ER'.split())
EXTRA = {                                             # words the dictionary does not have
    'hendersons': 'HH EH N D ER S AH N Z', "hendersons'": 'HH EH N D ER S AH N Z', "henderson's": 'HH EH N D ER S AH N Z',
    'ute': 'Y UW T', 'magnetoplasmadynamic': 'M AE G N IY T OW P L AE Z M AH D AY N AE M IH K', "g'day": 'G AH D EY',
    'gday': 'G AH D EY', 'righto': 'R AY T OW', "that'd": 'DH AE T AH D', 'mm': 'M M', 'thwellarinnequoshtaveeleth':
    'TH W EH L AH R IH N AH K W AO SH T AH V IY L EH TH', 'yeh': 'Y EH', 'yeah': 'Y AE',
}
_LETTER = {'a': 'AE', 'e': 'EH', 'i': 'IH', 'o': 'OW', 'u': 'UW', 'm': 'M', 'b': 'B', 'p': 'P', 'f': 'F', 'v': 'V', 'w': 'W', 'r': 'R'}


def phones(word):
    w = re.sub(r"[^a-z']", '', word.lower()).strip("'")
    if not w:
        return []
    if w in EXTRA:
        return EXTRA[w].split()
    if pronouncing:
        p = pronouncing.phones_for_word(w)
        if p:
            return [re.sub(r'\d', '', x) for x in p[0].split()]
    return [_LETTER.get(c, 'T') for c in w if c.isalpha()]          # a made-up word: go by its letters


def mouth_track(words, fps, nframes):
    """words: [(text, start_s, end_s)] in the film's own time. Returns a list of nframes entries: 'A'/'E'/'O'/'M'/None."""
    out = [None] * nframes
    for text, a, b in words:
        ph = phones(text)
        if not ph or b <= a:
            continue
        b = max(b, a + 0.07 * len(ph) * 0.6)                          # a word clipped short by the transcript still gets its shapes
        wts = [1.7 if p in VOWELS else 1.0 for p in ph]
        tot, t = sum(wts), a
        for p, w in zip(ph, wts):
            t1 = t + (b - a) * w / tot
            f0, f1 = int(round(t * fps)), int(round(t1 * fps))
            for f in range(f0, max(f1, f0 + (1 if SHAPE[p] == 'M' else 0))):      # shut lips always get their frame
                if 0 <= f < nframes and (out[f] is None or p in VOWELS or SHAPE[p] == 'M'):
                    out[f] = SHAPE[p]
            t = t1
    for f in range(1, nframes - 1):                                   # no single-frame flickers between two equal shapes
        if out[f - 1] == out[f + 1] and out[f] != out[f - 1] and out[f] != 'M' and out[f - 1] is not None:
            out[f] = out[f - 1]
    return out
