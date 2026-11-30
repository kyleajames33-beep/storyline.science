import React from 'react';
import {brush, closed, P} from './ink';
import {rnd, sample, tufted, poly, strokes} from './CraigV2';

// Beryl: young female kookaburra, 3/4 view facing right. Target: docs/concepts/beryl-2d.png (middle figure).
// Feet at y = 0. House rules: clean shapes, tufted edges, cel shading, warm rim, grain, varied ink.
const INK = '#3A2214';
const C = {
  cream: '#F6E4C6', creamShade: '#E2C59E', creamHi: '#FFF3DE',
  brown: '#9A5A2C', brownDark: '#6B3A1C', brownLight: '#B9743C',
  blue: '#6F8E9C', rim: '#F6C25A',
  beakTop: '#5C524B', beakTopHi: '#7E736A', beakLow: '#F2B66A', beakLowShade: '#D9934A',
  leg: '#B9A894', tailA: '#C9702C', tailB: '#5A3018',
};

const HEAD: P[] = [
  [-60, -748], [40, -740], [118, -700], [160, -630], [168, -560], [150, -488], [100, -430],
  [20, -398], [-70, -394], [-160, -420], [-220, -470], [-250, -545], [-240, -630], [-200, -700], [-140, -738],
];
const BODY: P[] = [
  [-150, -420], [-40, -410], [70, -420], [120, -340], [130, -220], [100, -120], [30, -80],
  [-70, -78], [-150, -110], [-185, -210], [-188, -330],
];

export const BerylV2: React.FC = () => (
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
      <filter id="bGrain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves={2} seed={9} />
        <feColorMatrix values="0 0 0 0 0.3  0 0 0 0 0.16  0 0 0 0 0.06  0 0 0 0.9 -0.3" />
      </filter>
      <clipPath id="bHeadClip"><path d={closed(HEAD)} /></clipPath>
      <clipPath id="bBodyClip"><path d={closed(BODY)} /></clipPath>
    </defs>

    {/* ground shadow */}
    <ellipse cx={20} cy={-2} rx={230} ry={20} fill="#8A5A3A" opacity={0.4} />

    {/* tail: barred, angled down-right behind the legs */}
    <g transform="translate(70 -200) rotate(-32)">
      <path d={closed([[-34, 0], [34, 0], [44, 150], [36, 250], [0, 270], [-36, 250], [-44, 150]], 6)} fill={C.tailA} />
      <clipPath id="bTailClip"><path d={closed([[-34, 0], [34, 0], [44, 150], [36, 250], [0, 270], [-36, 250], [-44, 150]], 6)} /></clipPath>
      <g clipPath="url(#bTailClip)">
        {[40, 90, 140, 190, 240].map((y, i) => (
          <path key={i} d={`M -60 ${y} Q 0 ${y + 14} 60 ${y} L 60 ${y + 22} Q 0 ${y + 36} -60 ${y + 22} Z`} fill={C.tailB} />
        ))}
        <rect x={-60} y={0} width={30} height={280} fill={C.tailB} opacity={0.25} />
      </g>
      <path d={brush([[-34, 0], [-44, 150], [-36, 250], [0, 270], [36, 250], [44, 150], [34, 0]], 4.5, {taper: 0.3, seed: 1})} fill={INK} />
    </g>

    {/* legs + feet */}
    {[[-70, 1], [20, 2]].map(([x, k]) => (
      <g key={k}>
        <path d={brush([[x, -92], [x - 4, -40], [x - 2, -12]], 14, {taper: 0.2, seed: k})} fill={C.leg} />
        {[0, 1, 2].map((t) => (
          <g key={t}>
            <path d={brush([[x - 2, -10], [x - 30 + t * 30, -4], [x - 40 + t * 40, 2]], 9, {taper: 0.6, seed: k * 10 + t})} fill={C.leg} />
            <path d={brush([[x - 40 + t * 40, 2], [x - 46 + t * 42, 8]], 5, {seed: k * 20 + t})} fill={INK} />
          </g>
        ))}
        <path d={brush([[x + 6, -92], [x + 3, -40], [x + 5, -14]], 3.5, {taper: 0.5, seed: k + 30})} fill={INK} />
        {[-70, -54, -38].map((y, j) => (
          <path key={j} d={brush([[x - 6, y], [x + 4, y + 2]], 2, {seed: j})} fill={INK} opacity={0.6} />
        ))}
      </g>
    ))}

    {/* far wing sliver (left) with warm rim */}
    <path d={closed([[-150, -400], [-196, -330], [-206, -220], [-180, -150], [-160, -220], [-160, -340]], 6)} fill={C.brownDark} />
    <path d={brush([[-160, -392], [-200, -320], [-208, -220], [-184, -156]], 6, {taper: 0.6, seed: 40})} fill={C.rim} />

    {/* body: cream chest with tufted sides */}
    <path d={closed([...tufted([[-150, -420], [-188, -330], [-185, -210], [-150, -110], [-70, -78]], 12, 22, 41, 1), [30, -80], [100, -120], [130, -220], [120, -340], [70, -420]], 3)} fill={C.cream} />
    <g clipPath="url(#bBodyClip)">
      <path d={poly([...tufted([[60, -440], [40, -300], [20, -160], [0, -60]], 10, 20, 42, 1), [200, -60], [200, -440]])} fill={C.creamShade} />
      {strokes(40, [-170, -380, 60, -100], C.creamShade, 43, 95, 18, 2.5, 0.55)}
      <rect x={-200} y={-440} width={340} height={380} filter="url(#bGrain)" opacity={0.25} />
    </g>
    <path d={brush([[-150, -420], [-188, -330], [-185, -210], [-150, -110], [-70, -78]], 4, {taper: 0.5, seed: 44})} fill={INK} />
    <path d={brush([[-70, -78], [30, -80], [100, -120]], 5, {taper: 0.4, seed: 45})} fill={INK} />

    {/* near wing: folded, brown with blue scallops */}
    {(() => {
      const W: P[] = [[-10, -420], [80, -430], [140, -370], [150, -250], [130, -150], [96, -86], [60, -110], [20, -200], [-10, -320]];
      return (
        <g>
          <path d={closed(W)} fill="url(#bWing)" />
          <clipPath id="bWingClip"><path d={closed(W)} /></clipPath>
          <g clipPath="url(#bWingClip)">
            {[[30, -350], [70, -340], [110, -330], [50, -300], [92, -292], [130, -284]].map(([x, y], i) => (
              <path key={i} d={`M ${x - 24} ${y} Q ${x} ${y + 26} ${x + 24} ${y} Q ${x} ${y + 12} ${x - 24} ${y} Z`} fill={C.blue} />
            ))}
            {/* flight-feather lines */}
            {[[40, -250, 60, -120], [70, -250, 90, -110], [100, -250, 112, -120]].map(([x1, y1, x2, y2], i) => (
              <path key={i} d={brush([[x1, y1], [x2, y2]], 3, {taper: 0.8, seed: 50 + i})} fill={C.brownDark} opacity={0.8} />
            ))}
            <path d={closed([[120, -430], [170, -380], [170, -80], [110, -80], [140, -250]], 4)} fill={C.brownDark} opacity={0.5} />
            <rect x={-20} y={-440} width={200} height={380} filter="url(#bGrain)" opacity={0.3} />
          </g>
          <path d={brush([[-10, -420], [-10, -320], [20, -200], [60, -110], [96, -86]], 4, {taper: 0.4, seed: 54})} fill={INK} />
          <path d={brush([[80, -430], [140, -370], [150, -250], [130, -150], [96, -86]], 6.5, {taper: 0.4, seed: 55})} fill={INK} />
        </g>
      );
    })()}

    {/* head: fluffy, tufted all round */}
    <path d={closed(tufted([...HEAD, HEAD[0]], 14, 26, 61, 1), 3)} fill={C.cream} />
    <path d={closed(HEAD)} fill="url(#bHead)" />
    <g clipPath="url(#bHeadClip)">
      {/* under-jaw cel shadow */}
      <path d={poly([...tufted([[-260, -470], [-120, -440], [40, -450], [180, -500]], 10, 22, 62, 1), [200, -380], [-260, -380]])} fill={C.creamShade} />
      {strokes(50, [-230, -720, 140, -420], C.creamShade, 63, 80, 16, 2.2, 0.45)}
      {/* eye-stripe: from the back of the head through the eye */}
      <path d={closed([...tufted([[-262, -560], [-180, -592], [-90, -604], [0, -596], [50, -572]], 8, 20, 64, -1), [40, -536], [-40, -530], [-140, -520], [-262, -512]], 3)} fill={C.brownDark} />
      <rect x={-260} y={-760} width={440} height={380} filter="url(#bGrain)" opacity={0.25} />
    </g>
    {/* warm rim on the back of the head */}
    <path d={brush([[-140, -730], [-205, -690], [-246, -620], [-252, -540], [-228, -470]], 12, {taper: 0.6, seed: 65})} fill={C.rim} opacity={0.8} />
    <path d={brush(sample([[-60, -748], [-140, -738], [-200, -700], [-240, -630], [-250, -545], [-220, -470], [-160, -420]], 3), 3.5, {taper: 0.5, seed: 66})} fill={INK} opacity={0.75} />
    <path d={brush([[150, -488], [100, -430], [20, -398], [-70, -394]], 5, {taper: 0.5, seed: 67})} fill={INK} />

    {/* scruffy crest: swept-back spikes */}
    {(() => {
      const spikes: [P, P, P][] = [
        [[-170, -700], [-250, -760], [-150, -738]],
        [[-130, -730], [-180, -830], [-90, -748]],
        [[-80, -744], [-90, -850], [-30, -750]],
        [[-20, -748], [10, -840], [30, -740]],
        [[30, -738], [90, -800], [80, -722]],
        [[70, -722], [140, -760], [110, -690]],
      ];
      return spikes.map(([a, tip, b], i) => (
        <g key={i}>
          <path d={closed([a, [(a[0] + tip[0]) / 2 - 8, (a[1] + tip[1]) / 2], tip, [(b[0] + tip[0]) / 2 + 6, (b[1] + tip[1]) / 2 + 4], b], 5)} fill={i % 2 ? C.brown : C.brownLight} />
          <path d={brush([a, [(a[0] + tip[0]) / 2 - 8, (a[1] + tip[1]) / 2], tip], 3.5, {taper: 0.7, seed: 70 + i})} fill={INK} />
          <path d={brush([[(a[0] + tip[0]) / 2, (a[1] + tip[1]) / 2 + 6], [tip[0] * 0.8 + a[0] * 0.2, tip[1] * 0.8 + a[1] * 0.2]], 3, {taper: 0.8, seed: 80 + i})} fill={C.rim} opacity={0.7} />
        </g>
      ));
    })()}
    {/* crest base patch */}
    <path d={closed([[-170, -700], [-60, -748], [60, -735], [110, -690], [20, -680], [-90, -684]], 5)} fill={C.brown} opacity={0.85} />

    {/* far eye peeking past the brow */}
    <path d={`M 118 -606 Q 138 -600 142 -578 Q 128 -566 116 -580 Z`} fill="#FFF6E6" />
    <circle cx={132} cy={-584} r={7} fill="#2A1608" />
    <path d={brush([[112, -612], [134, -612], [146, -590]], 3.5, {seed: 90})} fill={INK} />

    {/* near eye: big, bright, keen */}
    <g>
      <ellipse cx={58} cy={-572} rx={42} ry={44} fill="#FFF6E6" />
      <ellipse cx={74} cy={-568} rx={26} ry={30} fill="#7A4A26" />
      <ellipse cx={78} cy={-566} rx={15} ry={18} fill="#24120A" />
      <circle cx={70} cy={-580} r={7} fill="#FFFFFF" />
      <circle cx={86} cy={-556} r={3} fill="#FFFFFF" opacity={0.8} />
      <path d={brush([[16, -588], [50, -618], [96, -604]], 6, {taper: 0.5, seed: 91})} fill={INK} />
      {/* lashes (female) */}
      <path d={brush([[96, -604], [112, -616]], 4, {seed: 92})} fill={INK} />
      <path d={brush([[90, -612], [100, -630]], 3.5, {seed: 93})} fill={INK} />
      {/* brow */}
      <path d={brush([[14, -640], [56, -660], [98, -646]], 9, {taper: 0.85, seed: 94})} fill={C.brownDark} />
    </g>

    {/* beak: dark upper, pale lower, slight smile */}
    <g>
      <path d={closed([[8, -572], [70, -584], [170, -566], [282, -538], [180, -526], [60, -524], [14, -528]], 6)} fill={C.beakTop} />
      <path d={brush([[50, -572], [140, -566], [240, -546]], 7, {taper: 0.8, seed: 100})} fill={C.beakTopHi} opacity={0.8} />
      <path d={closed([[16, -526], [70, -522], [180, -522], [272, -534], [200, -508], [110, -490], [44, -496], [18, -510]], 6)} fill={C.beakLow} />
      <path d={closed([[60, -500], [140, -492], [210, -510], [120, -488]], 4)} fill={C.beakLowShade} opacity={0.6} />
      {Array.from({length: 14}).map((_, i) => (
        <circle key={i} cx={40 + rnd(i, 101) * 180} cy={-568 + rnd(i, 102) * 30} r={1.6} fill="#3A322C" opacity={0.5} />
      ))}
      <path d={brush([[14, -526], [80, -522], [180, -524], [278, -538]], 4.5, {taper: 0.4, seed: 103})} fill={INK} />
      <path d={brush([[8, -572], [70, -584], [170, -566], [284, -538]], 5, {taper: 0.4, seed: 104})} fill={INK} />
      <path d={brush([[272, -534], [200, -508], [110, -490], [44, -496], [18, -512]], 5, {taper: 0.4, seed: 105})} fill={INK} />
      <path d={brush([[16, -530], [6, -520]], 4, {seed: 106})} fill={INK} />
    </g>
  </g>
);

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
    <g transform="translate(500 1000) scale(1.08)">
      <BerylV2 />
    </g>
  </svg>
);
