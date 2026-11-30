import React from 'react';
import {brush, closed, P} from './ink';
import {rnd, sample, tufted, poly, strokes} from './CraigV2';
import {fluffSeg, fluffClosed} from './fluff';

// Beryl: young female kookaburra, 3/4 view facing right. Target: docs/concepts/beryl-2d.png (middle figure).
// Feet at y = 0. House rules: clean shapes, tufted edges, cel shading, warm rim, grain, varied ink.
const INK = '#3A2214';
const C = {
  cream: '#F3DCB8', creamShade: '#DDBA8C', creamHi: '#FCEBD0',
  brown: '#9A5A2C', brownDark: '#6B3A1C', brownLight: '#B9743C',
  blue: '#6F8E9C', rim: '#F6C25A',
  beakTop: '#5C524B', beakTopHi: '#7E736A', beakLow: '#F2B66A', beakLowShade: '#D9934A',
  leg: '#B9A894', tailA: '#C9702C', tailB: '#5A3018',
};

// head: big and round; crest region sits on the crown and sweeps back
const HEAD: P[] = [
  [-40, -752], [60, -740], [130, -700], [165, -630], [168, -560], [140, -490], [80, -440],
  [0, -414], [-90, -416], [-170, -450], [-225, -510], [-240, -585], [-222, -665], [-170, -722], [-110, -748],
];
// pear-shaped body: narrow at the throat, full at the belly
const BODY: P[] = [
  [-110, -440], [-20, -432], [60, -440], [110, -392], [140, -292], [150, -192], [122, -112],
  [52, -64], [-50, -58], [-140, -82], [-192, -150], [-202, -250], [-178, -350], [-142, -416],
];

export const BerylV2: React.FC = () => {
  // crest: outer edge = long swept tufts over the crown and down the back; inner edge = short fringe over the face
  const outer = fluffSeg(
    [[96, -712], [40, -748], [-50, -760], [-140, -742], [-205, -700], [-238, -640], [-246, -585]],
    {amp: (t) => 40 + 80 * Math.sin(Math.PI * Math.min(1, t * 1.15)), step: 64, seed: 511, side: 1, sweep: 0.55, jitter: 0.8},
  );
  const inner = fluffSeg([[-246, -585], [-205, -626], [-130, -664], [-30, -690], [60, -702], [96, -712]], {amp: 26, step: 40, seed: 512, side: 1, sweep: 0.2, jitter: 0.8});
  const crest = `M ${outer.start[0]} ${outer.start[1]}${outer.d}${inner.d} Z`;
  // t runs round HEAD from the crown clockwise: front (0-0.3) nearly smooth, cheeks/chin (0.35-0.75) fluffy, back fluffy
  const headPath = fluffClosed(HEAD, {amp: (t) => (t < 0.3 ? 4 : t < 0.8 ? 26 : 18), step: 52, seed: 503, side: -1, sweep: 0.7, jitter: 0.6});
  // body mostly smooth; soft tufts only on the left (lit) side
  const bodyPath = fluffClosed(BODY, {amp: (t) => (t > 0.62 ? 14 : 3), step: 46, seed: 504, side: -1, sweep: 0.5});
  // chest ruff where the throat meets the head
  const ruff = fluffClosed([[-150, -470], [-60, -456], [40, -462], [96, -440], [40, -386], [-60, -372], [-150, -392]], {amp: (t) => (t > 0.45 ? 20 : 2), step: 34, seed: 507, side: -1, sweep: 0.4});
  return (
  <g>
    <defs>
      <radialGradient id="bHead" cx="0.62" cy="0.35" r="0.8">
        <stop offset="0" stopColor={C.creamHi} />
        <stop offset="0.6" stopColor={C.cream} />
        <stop offset="1" stopColor={C.creamShade} />
      </radialGradient>
      <linearGradient id="bWing" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor={C.brownLight} />
        <stop offset="0.6" stopColor={C.brown} />
        <stop offset="1" stopColor={C.brownDark} />
      </linearGradient>
      <linearGradient id="bCrest" x1="0.8" y1="0.2" x2="0.1" y2="0.9">
        <stop offset="0" stopColor={C.brownLight} />
        <stop offset="1" stopColor={C.brown} />
      </linearGradient>
      <filter id="bGrain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves={2} seed={9} />
        <feColorMatrix values="0 0 0 0 0.3  0 0 0 0 0.16  0 0 0 0 0.06  0 0 0 0.9 -0.3" />
      </filter>
      <clipPath id="bHeadClip"><path d={headPath} /></clipPath>
      <clipPath id="bBodyClip"><path d={bodyPath} /></clipPath>
      <clipPath id="bCrestClip"><path d={crest} /></clipPath>
    </defs>

    {/* ground shadow */}
    <ellipse cx={-10} cy={-2} rx={220} ry={20} fill="#8A5A3A" opacity={0.4} />

    {/* legs + feet: short, sturdy, scaly */}
    {[[-80, 1], [10, 2]].map(([x, k]) => (
      <g key={k}>
        <path d={brush([[x, -134], [x - 3, -70], [x - 2, -12]], 26, {taper: 0.1, seed: k})} fill={C.leg} />
        {[-110, -90, -70, -50, -30].map((y, j) => (
          <path key={j} d={brush([[x - 10, y], [x + 8, y + 3]], 2.2, {seed: j + k})} fill={INK} opacity={0.55} />
        ))}
        <path d={brush([[x + 12, -134], [x + 9, -70], [x + 10, -14]], 3.5, {taper: 0.4, seed: k + 30})} fill={INK} />
        <path d={brush([[x - 14, -134], [x - 16, -70], [x - 14, -14]], 3, {taper: 0.4, seed: k + 31})} fill={INK} opacity={0.8} />
        {/* chunky toes in 3/4 perspective: three spread forward and down, one back */}
        {([[[x - 4, -14], [x - 20, 0], [x - 30, 14]], [[x + 2, -12], [x + 8, 4], [x + 12, 20]], [[x + 8, -14], [x + 28, -2], [x + 44, 12]], [[x - 6, -16], [x - 22, -14], [x - 34, -6]]] as P[][]).map((toe, t) => (
          <g key={t}>
            <path d={brush(toe, 24, {taper: 0.35, bias: 0.3, seed: k * 10 + t + 3})} fill={INK} />
            <path d={brush(toe, 17, {taper: 0.35, bias: 0.3, seed: k * 10 + t + 3})} fill={C.leg} />
            <path d={brush([toe[2], [toe[2][0] + (toe[2][0] - toe[1][0]) * 0.5, toe[2][1] + (toe[2][1] - toe[1][1]) * 0.5 + 3]], 6, {seed: k * 20 + t})} fill={INK} />
          </g>
        ))}
      </g>
    ))}

    <g transform="translate(0 -40)">
    {/* tail: barred, angled down-right from under the wing */}
    <g transform="translate(70 -150) rotate(-36)">
      <path d={closed([[-34, 0], [34, 0], [46, 150], [36, 240], [0, 262], [-36, 240], [-46, 150]], 6)} fill={C.tailA} />
      <clipPath id="bTailClip"><path d={closed([[-34, 0], [34, 0], [46, 150], [36, 240], [0, 262], [-36, 240], [-46, 150]], 6)} /></clipPath>
      <g clipPath="url(#bTailClip)">
        {[30, 80, 130, 180, 230].map((y, i) => (
          <path key={i} d={`M -60 ${y} Q 0 ${y + 14} 60 ${y} L 60 ${y + 22} Q 0 ${y + 36} -60 ${y + 22} Z`} fill={C.tailB} />
        ))}
        <rect x={-60} y={0} width={30} height={280} fill={C.tailB} opacity={0.25} />
      </g>
      <path d={brush([[-34, 0], [-46, 150], [-36, 240], [0, 262], [36, 240], [46, 150], [34, 0]], 4.5, {taper: 0.3, seed: 1})} fill={INK} />
    </g>

    <g transform="translate(0 -58) scale(1.08 0.8) translate(0 58)">
    {/* far wing sliver (left) with warm rim */}
    <path d={closed([[-150, -404], [-200, -330], [-212, -230], [-188, -150], [-168, -230], [-166, -340]], 6)} fill={C.brownDark} />
    <path d={brush([[-160, -396], [-204, -320], [-214, -228], [-190, -156]], 6, {taper: 0.6, seed: 40})} fill={C.rim} />

    {/* body: pear-shaped, fluffy edge */}
    <path d={bodyPath} fill={C.cream} />
    <g clipPath="url(#bBodyClip)">
      <path d={poly([...tufted([[70, -460], [50, -300], [30, -160], [10, -40]], 12, 22, 42, 1), [220, -40], [220, -460]])} fill={C.creamShade} />
      <path d={poly([...tufted([[-230, -150], [-120, -112], [0, -96], [160, -130]], 10, 22, 43, -1), [160, 0], [-230, 0]])} fill={C.creamShade} opacity={0.8} />
      {strokes(46, [-180, -400, 60, -110], C.creamShade, 44, 95, 18, 2.5, 0.5)}
      <rect x={-220} y={-460} width={380} height={420} filter="url(#bGrain)" opacity={0.25} />
    </g>
    <path d={bodyPath} fill="none" stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />

    {/* near wing: tall teardrop, blue-scalloped coverts above, tapered dark primaries below */}
    {(() => {
      const WING: P[] = [[0, -420], [70, -446], [136, -404], [162, -300], [158, -190], [134, -100], [104, -40], [86, -20], [66, -70], [34, -170], [8, -290]];
      const PRIM: P[] = [[20, -230], [150, -230], [140, -120], [108, -46], [86, -20], [64, -80], [36, -170]];
      return (
        <g>
          <path d={closed(WING, 8)} fill="url(#bWing)" />
          <clipPath id="bWingClip"><path d={closed(WING, 8)} /></clipPath>
          <g clipPath="url(#bWingClip)">
            {/* primaries: darker mass with feather divisions */}
            <path d={closed(PRIM, 6)} fill={C.brownDark} />
            {[[54, -226, 74, -60], [88, -226, 94, -40], [120, -222, 112, -70]].map(([x1, y1, x2, y2], i) => (
              <path key={i} d={brush([[x1, y1], [(x1 + x2) / 2 + 4, (y1 + y2) / 2], [x2, y2]], 3.5, {taper: 0.7, seed: 50 + i})} fill={INK} opacity={0.75} />
            ))}
            <path d={brush([[24, -232], [90, -246], [156, -234]], 4, {taper: 0.4, seed: 57})} fill={INK} opacity={0.8} />
            {/* blue scallop rows on the coverts */}
            {[[30, -360], [68, -364], [106, -360], [142, -352], [48, -318], [86, -320], [124, -314], [62, -278], [100, -278], [136, -272]].map(([x, y], i) => (
              <g key={i}>
                <path d={`M ${x - 20} ${y - 4} Q ${x} ${y + 28} ${x + 20} ${y - 4} Z`} fill={C.blue} />
                <path d={brush([[x - 20, y - 4], [x, y + 20], [x + 20, y - 4]], 2.6, {taper: 0.6, seed: 200 + i})} fill={INK} opacity={0.65} />
              </g>
            ))}
            {/* shadow side of the wing */}
            <path d={closed([[126, -440], [190, -380], [190, -20], [110, -20], [146, -200]], 4)} fill={C.brownDark} opacity={0.35} />
            <rect x={-20} y={-460} width={220} height={460} filter="url(#bGrain)" opacity={0.3} />
          </g>
          <path d={brush([[8, -290], [0, -420], [70, -446], [136, -404], [162, -300], [158, -190], [134, -100], [104, -40], [86, -20]], 5.5, {taper: 0.3, bias: 0.6, seed: 55})} fill={INK} />
          <path d={brush([[86, -20], [66, -70], [34, -170], [8, -290]], 3.5, {taper: 0.5, seed: 56})} fill={INK} />
        </g>
      );
    })()}

    </g>
    <g transform="translate(0 62)">
    <path d={ruff} fill={C.cream} />
    <path d={ruff} fill="none" stroke={INK} strokeWidth={2.6} strokeLinejoin="round" opacity={0.8} />
    {/* head: the silhouette itself is fluffy, all the way round */}
    <path d={headPath} fill="url(#bHead)" />
    <g clipPath="url(#bHeadClip)">
      {/* under-jaw cel shadow with feathery edge */}
      <path d={poly([...tufted([[-270, -500], [-130, -462], [20, -456], [200, -500]], 10, 22, 62, 1), [230, -380], [-270, -380]])} fill={C.creamShade} />
      {strokes(60, [-230, -700, 150, -440], C.creamShade, 63, 80, 15, 2.2, 0.45)}
      {[[-180, -660, -170, -630], [-110, -684, -104, -650], [-40, -700, -30, -672]].map(([x1, y1, x2, y2], i) => (
        <path key={i} d={brush([[x1, y1], [x2, y2]], 9, {taper: 0.9, bias: 0.2, seed: 520 + i})} fill={C.brown} opacity={0.7} />
      ))}
      {/* eye-stripe: from the back of the head into the eye */}
      <path d={closed([...tufted([[-280, -548], [-190, -596], [-100, -622], [10, -628]], 10, 20, 64, -1), [20, -566], [-90, -548], [-180, -520], [-280, -488]], 3)} fill={C.brownDark} />
      <rect x={-280} y={-780} width={460} height={400} filter="url(#bGrain)" opacity={0.25} />
    </g>
    {/* warm rim on the back of the head */}
    <path d={brush([[-238, -620], [-250, -560], [-236, -490], [-200, -450]], 8, {taper: 0.6, seed: 65})} fill={C.rim} opacity={0.75} />
    <path d={headPath} fill="none" stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />

    {/* crest: a swept mass of feathers over the crown and down the back */}
    <path d={crest} fill="url(#bCrest)" />
    <g clipPath="url(#bCrestClip)">
      {strokes(30, [-260, -860, 100, -640], C.brownDark, 505, 230, 40, 3, 0.45)}
      <path d={brush([[-250, -640], [-210, -720], [-120, -780], [-20, -800]], 26, {taper: 0.6, seed: 506})} fill={C.rim} opacity={0.35} />
      <path d={brush([[-160, -690], [-150, -740], [-170, -790]], 14, {taper: 0.9, seed: 507})} fill={C.brownDark} opacity={0.5} />
      <path d={brush([[-60, -706], [-50, -760], [-60, -820]], 12, {taper: 0.9, seed: 508})} fill={C.brownDark} opacity={0.45} />
      <rect x={-280} y={-880} width={400} height={300} filter="url(#bGrain)" opacity={0.3} />
    </g>
    <path d={crest} fill="none" stroke={INK} strokeWidth={3.4} strokeLinejoin="round" />

    {/* far eye peeking past the brow */}
    <path d={`M 128 -622 Q 150 -616 152 -592 Q 138 -582 126 -596 Z`} fill="#FFF6E6" />
    <circle cx={142} cy={-600} r={7} fill="#2A1608" />
    <path d={brush([[122, -628], [146, -628], [156, -604]], 3.5, {seed: 90})} fill={INK} />

    {/* near eye: big, bright, keen, looking forward */}
    <g>
      <ellipse cx={36} cy={-604} rx={44} ry={48} fill="#FFF6E6" />
      <ellipse cx={52} cy={-600} rx={28} ry={32} fill="#7A4A26" />
      <ellipse cx={57} cy={-598} rx={16} ry={19} fill="#24120A" />
      <circle cx={48} cy={-612} r={8} fill="#FFFFFF" />
      <circle cx={64} cy={-586} r={3.5} fill="#FFFFFF" opacity={0.8} />
      <path d={brush([[-8, -612], [24, -650], [70, -650], [86, -630]], 7, {taper: 0.5, seed: 91})} fill={INK} />
      <path d={brush([[-6, -594], [6, -566], [40, -556], [70, -566]], 3, {taper: 0.7, seed: 95})} fill={INK} opacity={0.6} />
      <path d={brush([[80, -634], [98, -646]], 4, {seed: 92})} fill={INK} />
      <path d={brush([[72, -642], [82, -660]], 3.5, {seed: 93})} fill={INK} />
      <path d={brush([[-16, -668], [22, -706], [74, -704], [96, -686]], 12, {taper: 0.85, bias: 0.4, seed: 94})} fill={C.brownDark} />
    </g>

    {/* beak: from the lower front of the face, dark upper, pale lower, slight smile */}
    <g>
      <path d={closed([[70, -562], [130, -576], [220, -560], [318, -534], [220, -522], [110, -520], [72, -526]], 6)} fill={C.beakTop} />
      <path d={brush([[110, -562], [190, -556], [280, -540]], 7, {taper: 0.8, seed: 100})} fill={C.beakTopHi} opacity={0.8} />
      <path d={closed([[74, -522], [120, -518], [220, -518], [308, -530], [230, -504], [150, -488], [96, -494], [74, -508]], 6)} fill={C.beakLow} />
      <path d={closed([[110, -498], [180, -492], [246, -506], [160, -486]], 4)} fill={C.beakLowShade} opacity={0.6} />
      {Array.from({length: 14}).map((_, i) => (
        <circle key={i} cx={100 + rnd(i, 101) * 180} cy={-566 + rnd(i, 102) * 30} r={1.6} fill="#3A322C" opacity={0.5} />
      ))}
      <path d={brush([[74, -522], [140, -518], [220, -520], [314, -534]], 4.5, {taper: 0.4, seed: 103})} fill={INK} />
      <path d={brush([[70, -562], [130, -576], [220, -560], [320, -534]], 5, {taper: 0.4, seed: 104})} fill={INK} />
      <path d={brush([[308, -530], [230, -504], [150, -488], [96, -494], [72, -510]], 5, {taper: 0.4, seed: 105})} fill={INK} />
      <path d={brush([[76, -526], [64, -514]], 4, {seed: 106})} fill={INK} />
    </g>
  </g>
  </g>
  </g>
  );
};

export const BerylV2Study: React.FC = () => (
  <svg width={1080} height={1080} viewBox="0 0 1080 1080">
    <defs>
      <filter id="paperBgB" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves={2} seed={2} />
        <feColorMatrix values="0 0 0 0 0.55  0 0 0 0 0.4  0 0 0 0 0.25  0 0 0 0.25 0" />
      </filter>
    </defs>
    <rect width={1080} height={1080} fill="#F6E2BE" />
    <rect width={1080} height={1080} filter="url(#paperBgB)" opacity={0.5} />
    <g transform="translate(500 1010) scale(1.02)">
      <BerylV2 />
    </g>
  </svg>
);
