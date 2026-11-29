import React from 'react';
import {brush, closed, run, P} from './ink';

// Pip v2 — 3/4 view facing left, sneaking pose. Feet at y = 0.
// Key light: warm lamp from upper-left. Rim: cool moonlight on the right/back edges.
const INK = '#14121A';
const FUR = {hi: '#D8D3E6', light: '#B3ADC9', mid: '#8F88A8', dark: '#5F5878', deep: '#3D3752'};
const KNIT = {navy: '#27304A', navyDark: '#151A2B', cream: '#EFE2C8', creamDark: '#B9A98C'};
const PINK = '#E9909F';
const PINK_DARK = '#B8606F';
const RED = '#D2433F';
const MOON = '#A9C2E6';
const WARM = '#FFD08A';

const Ink: React.FC<{pts: P[]; w?: number; taper?: number; bias?: number; seed?: number; color?: string; op?: number}> = ({
  pts,
  w = 5,
  taper = 0.85,
  bias = 0.5,
  seed = 1,
  color = INK,
  op = 1,
}) => <path d={brush(pts, w, {taper, bias, seed})} fill={color} opacity={op} />;

// ---------- shapes ----------
const HEAD: P[] = [
  [20, -508], [82, -498], [124, -460], [130, -408], [112, -360],
  [80, -330], [30, -312], [-30, -318],
  [-90, -334], [-138, -348], [-164, -364],
  [-172, -384], [-152, -402],
  [-110, -420], [-72, -454], [-30, -492],
];
const BODY: P[] = [
  [-62, -318], [-108, -276], [-130, -196], [-126, -112], [-98, -62], [-40, -44],
  [40, -44], [96, -62], [122, -120], [124, -200], [104, -276], [62, -318],
];
const MASK: P[] = [
  [-160, -436], [-126, -456], [-64, -456], [0, -446], [44, -434], [52, -408],
  [6, -396], [-60, -390], [-122, -398], [-162, -410],
];
const NEAR_EAR: P[] = [[30, -470], [20, -540], [60, -585], [120, -578], [150, -530], [140, -470], [100, -440], [55, -445]];
const NEAR_EAR_IN: P[] = [[44, -478], [40, -536], [70, -566], [112, -560], [128, -520], [118, -478], [86, -460]];
const FAR_EAR: P[] = [[-70, -470], [-92, -530], [-60, -572], [-6, -566], [14, -520], [0, -470]];

const ids = {head: 'pv-head', body: 'pv-body', nearEar: 'pv-ear'};

const Arm: React.FC<{pts: P[]; hand: P; front?: boolean; seed: number}> = ({pts, hand, front = true, seed}) => {
  const d = `M ${pts[0][0]} ${pts[0][1]} Q ${pts[1][0]} ${pts[1][1]} ${pts[2][0]} ${pts[2][1]}`;
  return (
    <g>
      <path d={d} stroke={INK} strokeWidth={50} fill="none" strokeLinecap="round" />
      <path d={d} stroke={front ? KNIT.navy : KNIT.navyDark} strokeWidth={42} fill="none" strokeLinecap="round" />
      <path d={d} stroke={front ? KNIT.cream : KNIT.creamDark} strokeWidth={42} fill="none" strokeDasharray="13 20" />
      {/* sleeve shadow underside */}
      <path d={d} stroke={KNIT.navyDark} strokeWidth={14} fill="none" opacity={0.6} transform="translate(4 12)" />
      {/* cuff */}
      <circle cx={pts[2][0]} cy={pts[2][1]} r={24} fill={RED} stroke={INK} strokeWidth={4} />
      {/* hand: drooping sneaky fingers */}
      <g transform={`translate(${hand[0]} ${hand[1]})`}>
        <ellipse cx={0} cy={0} rx={28} ry={22} fill={front ? FUR.light : FUR.mid} stroke={INK} strokeWidth={4} />
        {[-24, -12, 0, 12].map((x, i) => (
          <g key={i}>
            <path d={`M ${x - 6} 6 q -6 18 2 30 q 8 4 12 -4 q 2 -14 -2 -26 Z`} fill={front ? FUR.light : FUR.mid} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
            <ellipse cx={x - 1} cy={34} rx={4} ry={3} fill={PINK} opacity={0.8} />
          </g>
        ))}
        <ellipse cx={-6} cy={-8} rx={14} ry={6} fill={FUR.hi} opacity={0.7} />
      </g>
      <Ink pts={[pts[0], pts[1], pts[2]].map(([x, y]) => [x + 6, y + 24] as P)} w={7} taper={0.8} seed={seed} />
    </g>
  );
};

export const PipV2: React.FC<{pupil?: [number, number]}> = ({pupil = [-7, 2]}) => (
  <g>
    <defs>
      <linearGradient id="furGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor={FUR.hi} />
        <stop offset="0.35" stopColor={FUR.light} />
        <stop offset="0.75" stopColor={FUR.mid} />
        <stop offset="1" stopColor={FUR.dark} />
      </linearGradient>
      <linearGradient id="knitGrad" x1="0" y1="0" x2="1" y2="0.6">
        <stop offset="0" stopColor="#3A4566" />
        <stop offset="0.6" stopColor={KNIT.navy} />
        <stop offset="1" stopColor={KNIT.navyDark} />
      </linearGradient>
      <radialGradient id="pinkGrad" cx="0.35" cy="0.35" r="0.8">
        <stop offset="0" stopColor="#FFC2CB" />
        <stop offset="0.5" stopColor={PINK} />
        <stop offset="1" stopColor={PINK_DARK} />
      </radialGradient>
      <pattern id="pvHatch" width={9} height={9} patternUnits="userSpaceOnUse" patternTransform="rotate(-40)">
        <line x1={0} y1={0} x2={0} y2={9} stroke={INK} strokeWidth={2} opacity={0.45} />
      </pattern>
      <clipPath id={ids.head}><path d={closed(HEAD)} /></clipPath>
      <clipPath id={ids.body}><path d={closed(BODY)} /></clipPath>
      <clipPath id={ids.nearEar}><path d={closed(NEAR_EAR)} /></clipPath>
    </defs>

    {/* ---------- tail ---------- */}
    {(() => {
      const t: P[] = [[100, -80], [190, -50], [262, -110], [250, -210], [290, -268], [340, -262]];
      return (
        <g>
          <path d={brush(t, 30, {taper: 0.95, bias: 0.05, seed: 4})} fill={INK} />
          <path d={brush(t, 20, {taper: 0.95, bias: 0.05, seed: 4})} fill="url(#pinkGrad)" />
          {[[160, -58], [215, -72], [252, -120], [256, -170], [262, -222]].map(([x, y], i) => (
            <path key={i} d={brush([[x - 8, y - 4], [x + 6, y + 5]], 2.5, {seed: i})} fill={PINK_DARK} />
          ))}
          <path d={brush([[110, -88], [190, -62], [250, -112]], 3, {seed: 9})} fill="#FFD6DC" opacity={0.7} />
        </g>
      );
    })()}

    {/* ---------- far arm (behind body) ---------- */}
    <Arm pts={[[-70, -280], [-140, -300], [-170, -255]]} hand={[-182, -238]} front={false} seed={61} />

    {/* ---------- legs + feet ---------- */}
    {[
      {leg: [[-50, -60], [-70, -20]] as P[], foot: [-104, -14], rx: 54, c: FUR.mid},
      {leg: [[40, -60], [26, -18]] as P[], foot: [-4, -10], rx: 62, c: FUR.light},
    ].map((l, i) => (
      <g key={i}>
        <path d={`M ${l.leg[0][0]} ${l.leg[0][1]} L ${l.leg[1][0]} ${l.leg[1][1]}`} stroke={INK} strokeWidth={40} strokeLinecap="round" />
        <path d={`M ${l.leg[0][0]} ${l.leg[0][1]} L ${l.leg[1][0]} ${l.leg[1][1]}`} stroke={i ? FUR.mid : FUR.dark} strokeWidth={32} strokeLinecap="round" />
        <ellipse cx={l.foot[0]} cy={l.foot[1]} rx={l.rx} ry={19} fill={l.c} stroke={INK} strokeWidth={4} />
        <path d={brush([[l.foot[0] - l.rx + 8, l.foot[1] - 6], [l.foot[0] - 10, l.foot[1] - 15], [l.foot[0] + 20, l.foot[1] - 12]], 5, {seed: 70 + i})} fill={FUR.hi} opacity={0.7} />
        {[-0.75, -0.5].map((k, j) => (
          <path key={j} d={brush([[l.foot[0] + l.rx * k, l.foot[1] - 6], [l.foot[0] + l.rx * k + 4, l.foot[1] + 14]], 2.5, {seed: j})} fill={INK} />
        ))}
        <Ink pts={[[l.foot[0] - l.rx * 0.8, l.foot[1] + 14], [l.foot[0], l.foot[1] + 20], [l.foot[0] + l.rx * 0.9, l.foot[1] + 10]]} w={6} taper={0.8} seed={80 + i} />
      </g>
    ))}

    {/* ---------- body: knitted jumper ---------- */}
    <path d={closed(BODY)} fill="url(#knitGrad)" />
    <g clipPath={`url(#${ids.body})`}>
      {[-292, -246, -200, -154, -108].map((y, i) => (
        <path key={i} d={`M -150 ${y} Q -20 ${y + 22} 150 ${y - 4} L 150 ${y + 18} Q -20 ${y + 42} -150 ${y + 20} Z`} fill={KNIT.cream} />
      ))}
      {/* knit texture: tiny v-stitches */}
      {Array.from({length: 60}).map((_, i) => {
        const x = -120 + (i % 10) * 26;
        const y = -300 + Math.floor(i / 10) * 46 + 10;
        return <path key={i} d={`M ${x} ${y} l 5 7 l 5 -7`} stroke={INK} strokeWidth={1.5} fill="none" opacity={0.25} />;
      })}
      {/* cel shadow on the right/back + hatching */}
      <path d="M 40 -330 C 70 -260 60 -140 10 -30 L 200 -30 L 200 -330 Z" fill={KNIT.navyDark} opacity={0.55} />
      <path d="M 40 -330 C 70 -260 60 -140 10 -30 L 200 -30 L 200 -330 Z" fill="url(#pvHatch)" />
      {/* warm key on the front-left */}
      <path d={brush([[-112, -260], [-124, -190], [-114, -110]], 14, {seed: 5})} fill={WARM} opacity={0.35} />
    </g>
    <Ink pts={run(BODY, 0, 5)} w={3.5} taper={0.7} seed={21} />
    <Ink pts={run(BODY, 5, 11)} w={8} taper={0.6} bias={0.45} seed={22} />
    <Ink pts={run(BODY, 7, 10)} w={4} taper={0.9} color={MOON} op={0.75} seed={23} />

    {/* neckerchief */}
    <path d={closed([[-74, -332], [-20, -312], [52, -316], [88, -334], [84, -306], [20, -290], [-52, -294], [-82, -312]])} fill={RED} stroke={INK} strokeWidth={4} />
    <path d={closed([[-64, -302], [-30, -298], [-46, -250], [-62, -258]])} fill="#B23533" stroke={INK} strokeWidth={4} />
    {Array.from({length: 6}).map((_, i) => (
      <circle key={i} cx={-55 + i * 24} cy={-306 + Math.abs(i - 2.5) * 3} r={3} fill="#F2C4A0" opacity={0.8} />
    ))}

    {/* ---------- ears (behind head) ---------- */}
    <path d={closed(FAR_EAR)} fill={FUR.mid} />
    <path d={closed([[-62, -480], [-78, -526], [-54, -556], [-14, -552], [0, -516], [-12, -484]])} fill={PINK_DARK} opacity={0.85} />
    <Ink pts={run(FAR_EAR, 0, 5)} w={4} taper={0.8} seed={31} />

    <path d={closed(NEAR_EAR)} fill="url(#furGrad)" />
    <path d={closed(NEAR_EAR_IN)} fill="url(#pinkGrad)" />
    <g clipPath={`url(#${ids.nearEar})`}>
      <path d="M 120 -600 C 160 -540 150 -470 100 -430 L 200 -430 L 200 -600 Z" fill={FUR.deep} opacity={0.5} />
    </g>
    {/* ear veins + inner fold */}
    <path d={brush([[62, -480], [70, -520], [92, -548]], 2.5, {seed: 3})} fill={PINK_DARK} opacity={0.8} />
    <path d={brush([[50, -470], [46, -520], [66, -556]], 5, {seed: 6})} fill={FUR.light} opacity={0.8} />
    <Ink pts={run(NEAR_EAR, 1, 3)} w={3} taper={0.8} seed={32} />
    <Ink pts={run(NEAR_EAR, 3, 7)} w={7} taper={0.7} seed={33} />
    <Ink pts={run(NEAR_EAR, 2, 4)} w={3} taper={0.9} color={MOON} op={0.8} seed={34} />

    {/* ---------- head ---------- */}
    <path d={closed(HEAD)} fill="url(#furGrad)" />
    <g clipPath={`url(#${ids.head})`}>
      {/* muzzle: paler fur */}
      <path d={closed([[-170, -380], [-130, -410], [-80, -400], [-50, -360], [-80, -330], [-140, -342]])} fill={FUR.hi} opacity={0.75} />
      {/* cel shadow: back of skull + underside */}
      <path d="M 70 -520 C 110 -460 100 -390 40 -350 C 0 -330 -60 -338 -110 -342 L -170 -330 L -170 -280 L 200 -280 L 200 -520 Z" fill={FUR.dark} opacity={0.75} />
      <path d="M 70 -520 C 110 -460 100 -390 40 -350 C 0 -330 -60 -338 -110 -342 L -170 -330 L -170 -280 L 200 -280 L 200 -520 Z" fill="url(#pvHatch)" opacity={0.7} />
      {/* warm key highlight on brow + snout */}
      <path d={brush([[-140, -410], [-90, -440], [-30, -480], [10, -496]], 12, {seed: 7})} fill={WARM} opacity={0.5} />
      <path d={brush([[-60, -470], [-10, -494]], 6, {seed: 8})} fill="#FFFFFF" opacity={0.5} />
      {/* cheek blush */}
      <ellipse cx={-20} cy={-356} rx={26} ry={13} fill={PINK} opacity={0.55} />
    </g>
    {/* fur tufts on crown + back of head */}
    <path d={closed([[-20, -494], [-4, -532], [6, -500], [26, -540], [34, -502], [56, -526], [52, -496]], 4)} fill={FUR.light} />
    <Ink pts={[[-20, -494], [-4, -532], [6, -500], [26, -540], [34, -502], [56, -526], [52, -496]]} w={3} taper={0.5} seed={35} />
    <path d={closed([[112, -380], [146, -392], [124, -366], [150, -356], [112, -350]], 4)} fill={FUR.dark} />
    <Ink pts={[[112, -380], [146, -392], [124, -366], [150, -356], [112, -350]]} w={3} taper={0.5} seed={36} />

    {/* ink: thin on the lit snout/forehead, heavy on back + jaw */}
    <Ink pts={run(HEAD, 12, 1)} w={3.5} taper={0.7} seed={37} />
    <Ink pts={run(HEAD, 1, 9)} w={8.5} taper={0.6} bias={0.4} seed={38} />
    <Ink pts={run(HEAD, 9, 12)} w={5} taper={0.6} seed={39} />
    <Ink pts={run(HEAD, 1, 4)} w={3.5} taper={0.9} color={MOON} op={0.85} seed={40} />

    {/* ---------- face ---------- */}
    {/* mask: wraps around the skull (clipped to head), knot + ribbons at the back */}
    <g clipPath={`url(#${ids.head})`}>
      <path d={closed([[-200, -440], [-126, -458], [-64, -458], [20, -450], [140, -446], [160, -404], [40, -394], [-60, -388], [-122, -396], [-200, -410]])} fill={INK} />
      <path d={brush([[-140, -450], [-80, -454], [-10, -446], [60, -440]], 3, {seed: 43})} fill="#3A3550" />
    </g>
    <path d={closed([[118, -432], [160, -450], [200, -452], [232, -470], [218, -440], [186, -428], [150, -422]], 6)} fill={INK} />
    <path d={closed([[118, -418], [150, -414], [180, -396], [214, -394], [196, -374], [166, -380], [130, -404]], 6)} fill={INK} />
    <path d={brush([[150, -440], [196, -444]], 3, {seed: 44})} fill="#3A3550" />
    <ellipse cx={120} cy={-424} rx={14} ry={17} fill={INK} />
    {/* eyes: far eye smaller (3/4 view) */}
    {[
      {c: [-112, -424] as P, rx: 15, ry: 21},
      {c: [-42, -422] as P, rx: 22, ry: 26},
    ].map((e, i) => (
      <g key={i}>
        <ellipse cx={e.c[0]} cy={e.c[1]} rx={e.rx} ry={e.ry} fill="#FBF3E4" />
        <ellipse cx={e.c[0] + 2} cy={e.c[1] + 4} rx={e.rx} ry={e.ry * 0.5} fill="#D9CDB8" opacity={0.6} />
        <ellipse cx={e.c[0] + pupil[0] * (e.rx / 22)} cy={e.c[1] + pupil[1]} rx={e.rx * 0.48} ry={e.ry * 0.5} fill={INK} />
        <circle cx={e.c[0] + pupil[0] * (e.rx / 22) - 3} cy={e.c[1] + pupil[1] - 6} r={e.rx * 0.2} fill="#FFFFFF" />
        <path d={brush([[e.c[0] - e.rx, e.c[1] - 2], [e.c[0], e.c[1] - e.ry - 1], [e.c[0] + e.rx, e.c[1] - 4]], 3, {seed: 44 + i})} fill={INK} />
      </g>
    ))}
    {/* brows (above the mask) — sly, one raised */}
    <Ink pts={[[-136, -462], [-116, -472], [-94, -466]]} w={9} taper={0.8} seed={46} />
    <Ink pts={[[-70, -474], [-38, -486], [-6, -474]]} w={10} taper={0.8} seed={47} />

    {/* nose */}
    <ellipse cx={-168} cy={-382} rx={18} ry={14} fill="url(#pinkGrad)" stroke={INK} strokeWidth={4} />
    <ellipse cx={-173} cy={-388} rx={6} ry={4} fill="#FFFFFF" opacity={0.85} />
    {/* mouth: sly smirk + buck teeth */}
    <Ink pts={[[-160, -356], [-130, -344], [-98, -346], [-82, -356]]} w={5} taper={0.8} bias={0.4} seed={48} />
    <path d="M -138 -347 L -136 -330 L -120 -330 L -120 -345 Z" fill="#FBF3E4" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    <line x1={-128} y1={-346} x2={-128} y2={-331} stroke={INK} strokeWidth={2} />
    {/* whiskers */}
    {[
      [[-150, -372], [-200, -392], [-238, -392]],
      [[-148, -366], [-204, -370], [-244, -360]],
      [[-146, -360], [-196, -350], [-230, -330]],
    ].map((w, i) => (
      <Ink key={i} pts={w as P[]} w={3} taper={0.95} bias={0.2} seed={50 + i} />
    ))}
    {[0, 1].map((i) => (
      <circle key={i} cx={-132 + i * 12} cy={-372 + i * 4} r={2.5} fill={INK} opacity={0.6} />
    ))}

    {/* ---------- near arm (in front) ---------- */}
    <Arm pts={[[66, -284], [30, -200], [-80, -222]]} hand={[-98, -214]} seed={62} />
  </g>
);
