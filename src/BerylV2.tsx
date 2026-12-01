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
  leg: '#CFA182', tailA: '#C9702C', tailB: '#5A3018',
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
  // crest: individual swept feather tufts rooted under the crown (drawn behind the head, so no hard cap edge)
  // [rootX, rootY, angle (deg, -90 = up), length, width, curl]
  const TUFTS: [number, number, number, number, number, number][] = [
    // strands rise off the crown and curl back; the back ones sweep out and flick up (target: beryl-2d.png)
    [-206, -600, 178, 116, 30, 0.9], [-196, -660, -162, 140, 34, 0.9], [-160, -708, -144, 160, 38, 0.75],
    [-100, -738, -128, 170, 40, 0.6], [-36, -750, -116, 166, 38, 0.55], [30, -742, -106, 138, 34, 0.5],
    [84, -720, -98, 96, 28, 0.45],
    [-130, -726, -136, 124, 28, 0.8], [-64, -746, -122, 128, 28, 0.7], [0, -748, -110, 110, 26, 0.6], [-214, -548, 168, 84, 24, 0.9],
  ];



  // soft backing mass so the crest reads as one mop, not separate spikes
  const crestMass = fluffClosed([[-40, -850], [60, -812], [112, -736], [60, -700], [-100, -640], [-215, -500], [-292, -556], [-306, -660], [-258, -770], [-160, -832]],
    {amp: 34, step: 56, seed: 530, side: -1, sweep: 1.0, jitter: 0.8});
  const tuftLine = ([x, y, ang, len, , curl]: (typeof TUFTS)[number]): P[] => {
    const r = (ang * Math.PI) / 180;
    const d: P = [Math.cos(r), Math.sin(r)];
    // n = the side the tip curls toward (up for strands pointing back)
    const n: P = [d[1], -d[0]];
    const pt = (u: number, c: number): P => [x + d[0] * len * u + n[0] * curl * len * c, y + d[1] * len * u + n[1] * curl * len * c];
    return [[x, y], pt(0.35, 0.02), pt(0.7, 0.14), pt(1, 0.5)];
  };
  // t runs round HEAD from the crown clockwise: front (0-0.3) nearly smooth, cheeks/chin (0.35-0.75) fluffy, back fluffy
  const headPath = fluffClosed(HEAD, {amp: (t) => (t < 0.3 ? 4 : t < 0.8 ? 18 : 14), step: 38, seed: 503, side: -1, sweep: 1.1, jitter: 0.7});
  // body mostly smooth; soft tufts only on the left (lit) side
  const bodyPath = fluffClosed(BODY, {amp: (t) => (t > 0.62 ? 11 : 3), step: 36, seed: 504, side: -1, sweep: 1.0});
  // chest ruff where the throat meets the head
  const ruff = fluffClosed([[-150, -470], [-60, -456], [40, -462], [96, -440], [40, -386], [-60, -372], [-150, -392]], {amp: (t) => (t > 0.45 ? 18 : 2), step: 40, seed: 517, side: -1, sweep: 1.0, jitter: 0.7});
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
      <mask id="bNoCrown"><rect x={-400} y={-1000} width={800} height={1000} fill="#fff" />
        <path d="M -300 -548 L -236 -660 L -150 -742 L -40 -770 L 70 -756 L 118 -716 L 140 -900 L -300 -900 Z" fill="#000" /></mask>
    </defs>

    {/* ground shadow */}
    <ellipse cx={-10} cy={-2} rx={220} ry={20} fill="#8A5A3A" opacity={0.4} />

    {/* legs + feet: short, sturdy, scaly */}
    {[[-80, 1], [10, 2]].map(([x, k]) => (
      <g key={k}>
        <path d={brush([[x, -104], [x - 3, -56], [x - 2, -12]], 26, {taper: 0.1, seed: k})} fill={C.leg} />
        {[-88, -70, -52, -34].map((y, j) => (
          <path key={j} d={brush([[x - 10, y], [x + 8, y + 3]], 2.2, {seed: j + k})} fill={INK} opacity={0.55} />
        ))}
        <path d={brush([[x + 12, -104], [x + 9, -56], [x + 10, -14]], 3.5, {taper: 0.4, seed: k + 30})} fill={INK} />
        <path d={brush([[x - 14, -104], [x - 16, -56], [x - 14, -14]], 3, {taper: 0.4, seed: k + 31})} fill={INK} opacity={0.8} />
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

    <g transform="translate(0 -6)">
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
    <g transform="translate(0 70) translate(-40 -420) scale(1.2) translate(40 420)">
    <path d={ruff} fill={C.cream} />
    {/* crest tufts sit behind the head; only their swept tips show */}
    {TUFTS.map((tf, i) => {
      const L = tuftLine(tf);
      return (
        <g key={i}>
          <path d={brush(L, tf[4] + 7, {taper: 1, bias: 0.22, seed: 600 + i})} fill={INK} />
          <path d={brush(L, tf[4], {taper: 1, bias: 0.22, seed: 600 + i})} fill={i < 8 ? (i % 2 ? C.brown : C.brownDark) : (i % 2 ? C.brownLight : C.brown)} />
          <path d={brush(L.map(([x, y], j) => [x + (j ? 4 : 0), y - (j ? 6 : 0)] as P), tf[4] * 0.22, {taper: 1, bias: 0.2, seed: 620 + i})} fill={C.rim} opacity={0.3} />
          <path d={brush(L.map(([x, y], j) => [x - (j ? 3 : 0), y + (j ? 7 : 0)] as P), tf[4] * 0.2, {taper: 1, bias: 0.3, seed: 640 + i})} fill={C.brownDark} opacity={0.3} />
        </g>
      );
    })}
    {/* head: the silhouette itself is fluffy, all the way round */}
    <path d={headPath} fill="url(#bHead)" />
    <g clipPath="url(#bHeadClip)">
      {/* under-jaw cel shadow with feathery edge */}
      <path d={poly([...tufted([[-270, -500], [-130, -462], [20, -456], [200, -500]], 5, 30, 62, 1), [230, -380], [-270, -380]])} fill={C.creamShade} />
      {strokes(60, [-230, -700, 150, -440], C.creamShade, 63, 80, 15, 2.2, 0.45)}
      {/* brown crown flowing down into the cream face with a feathery edge */}
      <path d={poly([...tufted([[-270, -600], [-200, -668], [-110, -718], [-20, -738], [60, -738], [140, -722]], 12, 22, 66, 1), [180, -820], [-270, -820]])} fill={C.brown} />
      {strokes(26, [-250, -800, 120, -690], C.brownDark, 67, 200, 34, 3, 0.5)}
      {[[-180, -660, -170, -630], [-110, -684, -104, -650], [-40, -700, -30, -672]].map(([x1, y1, x2, y2], i) => (
        <path key={i} d={brush([[x1, y1], [x2, y2]], 9, {taper: 0.9, bias: 0.2, seed: 520 + i})} fill={C.brown} opacity={0.7} />
      ))}
      {/* eye-stripe: from the back of the head into the eye */}
      <path d={closed([...tufted([[-280, -548], [-190, -596], [-100, -622], [10, -628]], 10, 20, 64, -1), [20, -566], [-90, -548], [-180, -520], [-280, -488]], 3)} fill={C.brownDark} />
      <rect x={-280} y={-780} width={460} height={400} filter="url(#bGrain)" opacity={0.25} />
    </g>
    {/* warm rim on the back of the head */}
    <path d={brush([[-238, -620], [-250, -560], [-236, -490], [-200, -450]], 8, {taper: 0.6, seed: 65})} fill={C.rim} opacity={0.75} />
    <path d={headPath} fill="none" stroke={INK} strokeWidth={3.2} strokeLinejoin="round" mask="url(#bNoCrown)" />

    {/* near eye: big and keen, glancing forward, soft upper lid */}
    <g transform="translate(34 -600) scale(1.32) translate(-34 600)">
      <clipPath id="bEyeClip"><ellipse cx={34} cy={-600} rx={42} ry={44} /></clipPath>
      <ellipse cx={34} cy={-600} rx={42} ry={44} fill="#FFF6E6" />
      <g clipPath="url(#bEyeClip)">
        <ellipse cx={58} cy={-594} rx={27} ry={31} fill="#7A4A26" />
        <ellipse cx={62} cy={-592} rx={16} ry={19} fill="#24120A" />
        <circle cx={53} cy={-606} r={8} fill="#FFFFFF" />
        <circle cx={68} cy={-580} r={3.5} fill="#FFFFFF" opacity={0.8} />
        {/* upper lid (skin-toned) gives the relaxed, keen look */}
      </g>
      <path d={brush([[-10, -612], [14, -638], [50, -648], [80, -640]], 7, {taper: 0.45, seed: 91})} fill={INK} />
      <path d={brush([[-6, -590], [8, -566], [40, -556], [70, -568]], 3, {taper: 0.7, seed: 95})} fill={INK} opacity={0.55} />
      <path d={brush([[80, -640], [98, -654]], 4, {seed: 92})} fill={INK} />
      <path d={brush([[70, -646], [80, -664]], 3.5, {seed: 93})} fill={INK} />
      {/* arched brow, raised = keen */}
      <path d={brush([[-14, -662], [16, -682], [60, -690], [94, -684]], 9, {taper: 0.85, bias: 0.45, seed: 94})} fill={C.brownDark} />
    </g>

    {/* beak: big and deep at the base, dark upper with a slight hook, pale lower */}
    <g>
      <path d={closed([[48, -576], [130, -606], [236, -586], [336, -534], [328, -520], [230, -522], [120, -522], [52, -530]], 6)} fill={C.beakTop} />
      <path d={brush([[110, -582], [200, -578], [300, -546]], 9, {taper: 0.8, seed: 100})} fill={C.beakTopHi} opacity={0.8} />
      <path d={closed([[54, -526], [130, -518], [230, -520], [320, -526], [244, -490], [150, -464], [84, -466], [56, -492]], 6)} fill={C.beakLow} />
      <path d={closed([[100, -490], [180, -484], [250, -500], [160, -474]], 4)} fill={C.beakLowShade} opacity={0.6} />
      {Array.from({length: 16}).map((_, i) => (
        <circle key={i} cx={100 + rnd(i, 101) * 190} cy={-584 + rnd(i, 102) * 40} r={1.7} fill="#3A322C" opacity={0.5} />
      ))}
      <path d={brush([[40, -534], [60, -524], [140, -518], [230, -520], [326, -524]], 5, {taper: 0.4, seed: 103})} fill={INK} />
      <path d={brush([[48, -576], [130, -606], [236, -586], [336, -534], [326, -518]], 5.5, {taper: 0.4, seed: 104})} fill={INK} />
      <path d={brush([[320, -526], [244, -490], [150, -464], [84, -466], [56, -492]], 5.5, {taper: 0.4, seed: 105})} fill={INK} />
      <path d={brush([[74, -528], [60, -512]], 4, {seed: 106})} fill={INK} />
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
