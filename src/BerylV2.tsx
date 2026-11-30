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
  [-40, -752], [60, -740], [130, -700], [165, -630], [168, -560], [140, -490], [80, -440],
  [0, -416], [-90, -418], [-170, -450], [-225, -510], [-240, -585], [-222, -665], [-170, -722], [-110, -748],
];
const HEAD_T = tufted([...HEAD, HEAD[0]], 24, 30, 61, 1);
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
        <path d={brush([[x, -96], [x - 4, -44], [x - 2, -10]], 20, {taper: 0.15, seed: k})} fill={C.leg} />
        {[0, 1, 2].map((t) => (
          <g key={t}>
            <path d={brush([[x - 2, -10], [x - 34 + t * 34, -4], [x - 46 + t * 46, 2]], 12, {taper: 0.5, seed: k * 10 + t})} fill={C.leg} />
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

    {/* near wing: rounded shoulder, clear blue scallop rows, separate dark primaries */}
    {(() => {
      const W: P[] = [[-6, -412], [66, -444], [134, -404], [160, -300], [152, -190], [118, -92], [88, -58], [60, -104], [22, -214], [-4, -326]];
      const prim = [[20, -250, 70, -90], [52, -250, 92, -70], [86, -250, 112, -84], [118, -240, 134, -120]];
      return (
        <g>
          {prim.map(([x1, y1, x2, y2], i) => (
            <g key={i}>
              <path d={brush([[x1, y1], [(x1 + x2) / 2 + 6, (y1 + y2) / 2], [x2, y2]], 40, {taper: 0.85, bias: 0.25, seed: 50 + i})} fill={INK} transform="translate(2 3)" />
              <path d={brush([[x1, y1], [(x1 + x2) / 2 + 6, (y1 + y2) / 2], [x2, y2]], 34, {taper: 0.85, bias: 0.25, seed: 50 + i})} fill={i % 2 ? C.brownDark : '#5E3218'} />
            </g>
          ))}
          <path d={closed([[-6, -412], [66, -444], [134, -404], [158, -320], [150, -250], [80, -236], [10, -250], [-6, -330]], 6)} fill="url(#bWing)" />
          <clipPath id="bWingClip"><path d={closed([[-6, -412], [66, -444], [134, -404], [158, -320], [150, -250], [80, -236], [10, -250], [-6, -330]], 6)} /></clipPath>
          <g clipPath="url(#bWingClip)">
            {[[24, -350], [64, -346], [104, -342], [140, -338], [44, -300], [84, -296], [124, -292]].map(([x, y], i) => (
              <g key={i}>
                <path d={`M ${x - 22} ${y - 4} Q ${x} ${y + 30} ${x + 22} ${y - 4} Z`} fill={C.blue} />
                <path d={brush([[x - 22, y - 4], [x, y + 22], [x + 22, y - 4]], 3, {taper: 0.6, seed: 200 + i})} fill={INK} opacity={0.7} />
              </g>
            ))}
            <path d={closed([[120, -440], [180, -380], [180, -230], [140, -230], [150, -330]], 4)} fill={C.brownDark} opacity={0.45} />
            <rect x={-20} y={-450} width={200} height={240} filter="url(#bGrain)" opacity={0.3} />
          </g>
          <path d={brush([[-6, -330], [-6, -412], [66, -444], [134, -404], [158, -320], [150, -250]], 5, {taper: 0.4, seed: 55})} fill={INK} />
          <path d={brush([[10, -250], [80, -236], [150, -250]], 3.5, {taper: 0.5, seed: 56})} fill={INK} opacity={0.8} />
        </g>
      );
    })()}

    {/* chest fluff overlapping the neck */}
    <path d={closed(tufted([[-170, -440], [-90, -390], [0, -386], [90, -410]], 14, 24, 59, 1).concat([[90, -460], [-170, -470]]), 3)} fill={C.cream} />

    {/* head: the silhouette itself is fluffy */}
    <clipPath id="bHeadT"><path d={closed(HEAD_T, 3)} /></clipPath>
    <path d={closed(HEAD_T, 3)} fill="url(#bHead)" />
    <g clipPath="url(#bHeadT)">
      {/* under-jaw cel shadow with feathery edge */}
      <path d={poly([...tufted([[-260, -500], [-130, -462], [20, -456], [190, -500]], 10, 22, 62, 1), [220, -380], [-260, -380]])} fill={C.creamShade} />
      {strokes(60, [-230, -720, 150, -440], C.creamShade, 63, 80, 15, 2.2, 0.45)}
      {/* eye-stripe: from the back of the head, ending just behind the eye */}
      <path d={closed([...tufted([[-262, -548], [-190, -596], [-100, -622], [10, -628]], 10, 20, 64, -1), [20, -566], [-90, -548], [-180, -520], [-262, -490]], 3)} fill={C.brownDark} />
      <rect x={-260} y={-770} width={440} height={400} filter="url(#bGrain)" opacity={0.25} />
    </g>
    {/* warm rim on the back of the head */}
    <path d={brush([[-150, -726], [-212, -676], [-244, -600], [-240, -520], [-212, -466]], 12, {taper: 0.6, seed: 65})} fill={C.rim} opacity={0.75} />
    <path d={brush(HEAD_T.filter((_, i) => i < HEAD_T.length * 0.62), 2.6, {taper: 0.3, seed: 66, wobble: 0.3})} fill={INK} opacity={0.7} />
    <path d={brush([[168, -560], [140, -490], [80, -440], [0, -416], [-90, -418]], 5, {taper: 0.5, seed: 67})} fill={INK} />

    {/* scruffy crest: one swept mass with ragged tips, flowing up and back */}
    {(() => {
      const CR: P[] = [
        [90, -700], [60, -760], [20, -742], [-10, -830], [-60, -768], [-100, -860], [-130, -780],
        [-190, -850], [-200, -760], [-280, -790], [-240, -712], [-310, -700], [-250, -660], [-280, -610],
        [-226, -600], [-200, -660], [-120, -706], [-20, -722],
      ];
      return (
        <g>
          <defs>
            <linearGradient id="bCrest" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={C.brownLight} />
              <stop offset="1" stopColor={C.brown} />
            </linearGradient>
          </defs>
          <path d={closed(CR, 3)} fill="url(#bCrest)" />
          {[[-10, -800], [-100, -830], [-190, -820], [-270, -770], [-290, -695]].map(([x, y], i) => (
            <path key={i} d={brush([[x + 30, y + 60], [x + 10, y + 26], [x, y]], 6, {taper: 0.9, seed: 300 + i})} fill={C.rim} opacity={0.7} />
          ))}
          {[[-40, -730, -60, -790], [-130, -720, -160, -800], [-210, -680, -250, -740]].map(([x1, y1, x2, y2], i) => (
            <path key={i} d={brush([[x1, y1], [x2, y2]], 3.5, {taper: 0.9, seed: 310 + i})} fill={C.brownDark} opacity={0.7} />
          ))}
          <path d={brush(sample(CR.slice(0, 15), 3), 3.5, {taper: 0.2, seed: 320, wobble: 0.3})} fill={INK} />
        </g>
      );
    })()}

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
