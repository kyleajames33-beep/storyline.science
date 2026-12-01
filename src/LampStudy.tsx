import React from 'react';
import {brush, bez, arc, P} from './ink';

// Illustration study: 1920s brass gooseneck lab lamp. Key light = the bulb (warm, pointing down);
// fill = cool moonlight from upper-left; warm bounce from the lit bench below.
const INK = '#14121A';
const BR = {deep: '#3B2508', dark: '#6B4614', mid: '#A87A2C', light: '#E2B45A', hi: '#FFF0B8'};
const EN = {deep: '#0F2219', dark: '#1D3D2C', mid: '#2F6147', light: '#5E9A78', hi: '#BFE3C8'};
const MOON = '#A9C2E6';
const WARM = '#FFC46B';

const P0: P = [620, 780];
const P1: P = [632, 430];
const P2: P = [470, 215];
const P3: P = [440, 430];
export const BENCH = 1150;

const Ink: React.FC<{pts: P[]; w?: number; taper?: number; bias?: number; seed?: number; color?: string; op?: number}> = ({
  pts,
  w = 5,
  taper = 0.9,
  bias = 0.5,
  seed = 1,
  color = INK,
  op = 1,
}) => <path d={brush(pts, w, {taper, bias, seed})} fill={color} opacity={op} />;

const cyl = (id: string, c: typeof BR, cool = true) => (
  <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stopColor={c.dark} />
    {cool && <stop offset="0.06" stopColor={MOON} stopOpacity={0.9} />}
    <stop offset="0.16" stopColor={c.light} />
    <stop offset="0.28" stopColor={c.hi} />
    <stop offset="0.4" stopColor={c.light} />
    <stop offset="0.7" stopColor={c.mid} />
    <stop offset="0.9" stopColor={c.dark} />
    <stop offset="1" stopColor={c.deep} />
  </linearGradient>
);

export const Lamp: React.FC<{showLight?: boolean}> = ({showLight = true}) => {
  // shade orientation from the gooseneck's end tangent
  const end = bez(P0, P1, P2, P3, 1);
  const ang = (Math.atan2(end.d[1], end.d[0]) * 180) / Math.PI - 90;
  const rad = (ang * Math.PI) / 180;
  const toWorld = (x: number, y: number): P => [P3[0] + x * Math.cos(rad) - y * Math.sin(rad), P3[1] + x * Math.sin(rad) + y * Math.cos(rad)];
  const rimL = toWorld(-172, 262);
  const rimR = toWorld(172, 262);
  const hitX = P3[0] + Math.tan(-rad) * -(BENCH - P3[1]) * 1;
  const oc = toWorld(0, 262);
  const pool: P = [oc[0] - Math.tan(rad) * (BENCH - oc[1]), BENCH + 8];

  // gooseneck rings
  const N = 64;
  const rings = Array.from({length: N + 1}).map((_, i) => {
    const {p, d} = bez(P0, P1, P2, P3, i / N);
    return {p, a: (Math.atan2(d[1], d[0]) * 180) / Math.PI - 90, n: [d[1], -d[0]].map((v) => v / Math.hypot(d[0], d[1]))};
  });
  const side = (off: number, from = 0, to = N) => rings.slice(from, to + 1).filter((_, i) => i % 3 === 0).map((r) => [r.p[0] + r.n[0] * off, r.p[1] + r.n[1] * off] as P);

  // shade geometry (local, +y down the axis)
  const coneOuter = 'M -34 52 L -172 262 A 172 50 0 0 0 172 262 L 34 52 Z';

  return (
    <g>
      <defs>
        {cyl('brass', BR)}
        {cyl('brassNoMoon', BR, false)}
        {cyl('enamel', EN)}
        <radialGradient id="baseTop" cx="0.32" cy="0.3" r="0.8">
          <stop offset="0" stopColor={BR.hi} />
          <stop offset="0.25" stopColor={BR.light} />
          <stop offset="0.65" stopColor={BR.mid} />
          <stop offset="1" stopColor={BR.dark} />
        </radialGradient>
        <radialGradient id="inside" cx="0.5" cy="0.55" r="0.6">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.25" stopColor="#FFF1C9" />
          <stop offset="0.7" stopColor={WARM} />
          <stop offset="1" stopColor="#C9772E" />
        </radialGradient>
        <radialGradient id="bloom">
          <stop offset="0" stopColor="#FFF3D0" stopOpacity={0.9} />
          <stop offset="1" stopColor={WARM} stopOpacity={0} />
        </radialGradient>
        <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE2A6" stopOpacity={0.55} />
          <stop offset="1" stopColor={WARM} stopOpacity={0.04} />
        </linearGradient>
        <radialGradient id="pool">
          <stop offset="0" stopColor="#FFE7B0" stopOpacity={0.9} />
          <stop offset="0.5" stopColor={WARM} stopOpacity={0.45} />
          <stop offset="1" stopColor={WARM} stopOpacity={0} />
        </radialGradient>
        <filter id="blur8"><feGaussianBlur stdDeviation={8} /></filter>
        <filter id="blur20" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={20} /></filter>
        <clipPath id="coneClip"><path d={coneOuter} /></clipPath>
      </defs>

      {/* ---------- light ---------- */}
      {showLight && (
        <g>
          <path d={`M ${rimL[0]} ${rimL[1]} L ${pool[0] - 250} ${BENCH + 10} L ${pool[0] + 230} ${BENCH + 10} L ${rimR[0]} ${rimR[1]} Z`} fill="url(#beam)" filter="url(#blur8)" />
          <ellipse cx={pool[0]} cy={pool[1]} rx={300} ry={40} fill="url(#pool)" />
        </g>
      )}

      {/* ---------- cord (behind base) ---------- */}
      <path d="M 770 1112 C 850 1150, 930 1190, 1100 1172" stroke={INK} strokeWidth={24} fill="none" strokeLinecap="round" />
      <path d="M 770 1112 C 850 1150, 930 1190, 1100 1172" stroke="#6B3328" strokeWidth={15} fill="none" strokeLinecap="round" />
      <path d="M 770 1112 C 850 1150, 930 1190, 1100 1172" stroke="#A65A45" strokeWidth={15} fill="none" strokeDasharray="4 9" opacity={0.8} />
      <path d="M 772 1106 C 850 1142, 930 1182, 1100 1165" stroke="#E0A080" strokeWidth={3} fill="none" opacity={0.5} />

      {/* ---------- base cast shadow ---------- */}
      <ellipse cx={700} cy={BENCH + 4} rx={250} ry={26} fill={INK} opacity={0.55} filter="url(#blur8)" />

      {/* ---------- base ---------- */}
      <g>
        {/* felt pad */}
        <path d="M 418 1112 L 418 1124 A 202 54 0 0 0 822 1124 L 822 1112 Z" fill={EN.deep} />
        {/* side band */}
        <path d="M 420 1092 L 420 1114 A 200 52 0 0 0 820 1114 L 820 1092 Z" fill="url(#brassNoMoon)" />
        <path d="M 430 1104 A 190 48 0 0 0 810 1104" stroke={BR.hi} strokeWidth={3} fill="none" opacity={0.5} />
        {/* top */}
        <ellipse cx={620} cy={1092} rx={200} ry={52} fill="url(#baseTop)" />
        <ellipse cx={620} cy={1088} rx={150} ry={38} fill="none" stroke={BR.dark} strokeWidth={3} />
        <ellipse cx={620} cy={1086} rx={146} ry={36} fill="none" stroke={BR.hi} strokeWidth={2} opacity={0.6} />
        {/* raised dome */}
        <ellipse cx={620} cy={1080} rx={92} ry={24} fill={BR.mid} />
        <ellipse cx={604} cy={1074} rx={60} ry={13} fill={BR.light} />
        <ellipse cx={590} cy={1070} rx={26} ry={5} fill={BR.hi} />
        {/* warm bounce on the front lip */}
        <path d="M 440 1110 A 196 50 0 0 0 600 1144" stroke={WARM} strokeWidth={5} fill="none" opacity={0.7} />
        {/* switch */}
        <g transform="translate(735 1082)">
          <rect x={-15} y={-24} width={30} height={24} fill="url(#brassNoMoon)" />
          {[-9, -3, 3, 9].map((x) => (
            <line key={x} x1={x} y1={-23} x2={x} y2={-1} stroke={BR.deep} strokeWidth={2} />
          ))}
          <ellipse cx={0} cy={-24} rx={15} ry={5} fill={BR.light} stroke={INK} strokeWidth={2} />
          <ellipse cx={0} cy={0} rx={15} ry={5} fill="none" stroke={INK} strokeWidth={2} />
          <ellipse cx={0} cy={1} rx={20} ry={6} fill={BR.dark} opacity={0.6} />
        </g>
        {/* screws */}
        {[
          [500, 1098],
          [740, 1100],
          [620, 1126],
        ].map(([x, y], i) => (
          <g key={i}>
            <ellipse cx={x} cy={y} rx={7} ry={3.5} fill={BR.dark} stroke={INK} strokeWidth={1.5} />
            <line x1={x - 5} y1={y} x2={x + 5} y2={y} stroke={INK} strokeWidth={1.5} />
          </g>
        ))}
        {/* ink: base silhouette — thin on lit left, heavy on the right/underside */}
        <Ink pts={arc(620, 1092, 200, 52, 180, 360, 16)} w={3} taper={0.6} seed={2} />
        <Ink pts={[[420, 1092], [420, 1116]]} w={3} taper={0.3} seed={3} />
        <Ink pts={[[820, 1090], [821, 1118]]} w={7} taper={0.3} seed={4} />
        <Ink pts={arc(620, 1122, 202, 54, 0, 180, 18)} w={8} taper={0.7} bias={0.25} seed={5} />
        <Ink pts={arc(620, 1092, 200, 52, 0, 180, 18)} w={3.5} taper={0.8} bias={0.3} seed={6} />
      </g>

      {/* ---------- collar + stem ---------- */}
      <g>
        <rect x={576} y={1046} width={88} height={34} fill="url(#brass)" />
        <ellipse cx={620} cy={1046} rx={44} ry={11} fill={BR.light} />
        <ellipse cx={620} cy={1080} rx={44} ry={11} fill={BR.dark} opacity={0.5} />
        <rect x={601} y={790} width={38} height={258} fill="url(#brass)" />
        {/* knurled joints */}
        {[1000, 792].map((y) => (
          <g key={y}>
            <rect x={592} y={y - 14} width={56} height={28} rx={4} fill="url(#brass)" />
            {Array.from({length: 7}).map((_, i) => (
              <line key={i} x1={598 + i * 7.5} y1={y - 12} x2={598 + i * 7.5} y2={y + 12} stroke={BR.deep} strokeWidth={1.6} opacity={0.7} />
            ))}
            <Ink pts={[[593, y - 14], [647, y - 14]]} w={2.5} taper={0.5} />
            <Ink pts={[[593, y + 14], [647, y + 14]]} w={4} taper={0.5} />
            <Ink pts={[[648, y - 14], [648, y + 14]]} w={4.5} taper={0.3} />
          </g>
        ))}
        {/* hatching on the shadow side of the stem */}
        {Array.from({length: 14}).map((_, i) => {
          const y = 830 + i * 12;
          return <Ink key={i} pts={[[628, y], [638, y + 6]]} w={1.8} taper={0.95} seed={i} op={0.55} />;
        })}
        <Ink pts={[[601, 806], [600, 900], [601, 986]]} w={2.5} taper={0.8} seed={7} />
        <Ink pts={[[639, 806], [640, 900], [639, 986]]} w={6} taper={0.6} seed={8} />
        <Ink pts={[[601, 1014], [601, 1046]]} w={2.5} taper={0.6} />
        <Ink pts={[[639, 1014], [640, 1046]]} w={6} taper={0.5} />
        <Ink pts={[[576, 1048], [576, 1080]]} w={2.5} taper={0.5} />
        <Ink pts={[[664, 1046], [665, 1082]]} w={6} taper={0.4} />
        <Ink pts={arc(620, 1046, 44, 11, 180, 360, 8)} w={2.5} taper={0.6} />
      </g>

      {/* ---------- gooseneck ---------- */}
      <g>
        {rings.map((r, i) => (
          <g key={i} transform={`translate(${r.p[0]} ${r.p[1]}) rotate(${r.a})`}>
            <rect x={-17} y={-7} width={34} height={14} rx={6} fill="url(#brass)" stroke={INK} strokeWidth={1.6} />
            <line x1={-14} y1={-3} x2={14} y2={-3} stroke={BR.hi} strokeWidth={1.5} opacity={0.55} />
          </g>
        ))}
        {/* weighted contour: cool rim on the outside of the curve, heavy ink on the inside/shadow */}
        <Ink pts={side(-19)} w={3} taper={0.85} seed={11} />
        <Ink pts={side(19)} w={7} taper={0.8} bias={0.4} seed={12} />
        <Ink pts={side(-14, 4, 40)} w={3} taper={0.9} color={MOON} op={0.8} seed={13} />
      </g>

      {/* ---------- shade ---------- */}
      <g transform={`translate(${P3[0]} ${P3[1]}) rotate(${ang})`}>
        {/* socket */}
        <rect x={-26} y={-12} width={52} height={68} fill="url(#brass)" />
        <rect x={-30} y={14} width={60} height={14} rx={3} fill="url(#brass)" />
        <circle cx={-12} cy={40} r={3.5} fill={BR.deep} />
        <circle cx={10} cy={40} r={3.5} fill={BR.deep} />
        <Ink pts={[[-26, -12], [-26, 54]]} w={2.5} taper={0.5} />
        <Ink pts={[[26, -12], [27, 54]]} w={6} taper={0.4} />
        <Ink pts={[[-30, 14], [30, 14]]} w={2.5} taper={0.4} />
        <Ink pts={[[-30, 28], [30, 28]]} w={4} taper={0.4} />

        {/* enamel cone */}
        <path d={coneOuter} fill="url(#enamel)" />
        <g clipPath="url(#coneClip)">
          {/* form hatching converging on the apex, shadow side */}
          {Array.from({length: 11}).map((_, i) => {
            const u = 0.42 + i * 0.05;
            return <Ink key={i} pts={[[34 * u, 60], [172 * u * 0.98, 262 + 50 * Math.sqrt(1 - u * u) - 18]]} w={2.2} taper={0.95} bias={0.7} seed={20 + i} op={0.55} />;
          })}
          {/* warm bounce from the bench along the lower edge */}
          <path d="M -172 262 A 172 50 0 0 0 172 262" stroke={WARM} strokeWidth={22} fill="none" opacity={0.25} />
          {/* chip in the enamel showing metal */}
          <path d="M 96 200 l 14 -6 l 6 10 l -8 9 l -12 -3 Z" fill={BR.dark} stroke={INK} strokeWidth={1.5} />
        </g>
        {/* glossy enamel highlights */}
        <Ink pts={[[-24, 66], [-62, 150], [-104, 238]]} w={11} taper={0.95} bias={0.55} color="#FFFFFF" op={0.75} seed={31} />
        <Ink pts={[[-12, 70], [-30, 130]]} w={4} taper={0.9} color="#FFFFFF" op={0.6} seed={32} />
        <Ink pts={[[-30, 60], [-150, 250]]} w={3} taper={0.9} color={MOON} op={0.9} seed={33} />

        {/* opening: lit interior + bulb */}
        <ellipse cx={0} cy={262} rx={170} ry={48} fill="url(#inside)" />
        <ellipse cx={0} cy={258} rx={64} ry={30} fill="#FFFFFF" opacity={0.95} />
        <ellipse cx={0} cy={262} rx={260} ry={110} fill="url(#bloom)" opacity={0.6} filter="url(#blur20)" />
        {/* rolled brass rim */}
        <ellipse cx={0} cy={262} rx={172} ry={50} fill="none" stroke={BR.mid} strokeWidth={9} />
        <path d="M -150 286 A 172 50 0 0 0 40 311" stroke={BR.hi} strokeWidth={3} fill="none" />

        {/* ink silhouette: light on the lit left edge, heavy on the right + underside */}
        <Ink pts={[[-34, 54], [-100, 156], [-172, 262]]} w={3} taper={0.7} seed={41} />
        <Ink pts={[[34, 54], [100, 156], [174, 262]]} w={8} taper={0.6} bias={0.6} seed={42} />
        <Ink pts={arc(0, 262, 176, 54, 0, 180, 18)} w={7} taper={0.7} bias={0.35} seed={43} />
        <Ink pts={arc(0, 262, 166, 44, 180, 360, 18)} w={2.5} taper={0.7} seed={44} />
      </g>
    </g>
  );
};

export const LampStudy: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <svg width={1080} height={1350} viewBox="0 0 1080 1350">
    <defs>
      <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#0E1830" />
        <stop offset="1" stopColor="#22365A" />
      </linearGradient>
      <filter id="plaster" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves={4} seed={5} />
        <feColorMatrix values="0 0 0 0 0.04  0 0 0 0 0.06  0 0 0 0 0.12  0 0 0 0.35 0" />
      </filter>
      <linearGradient id="benchTop" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#6A4152" />
        <stop offset="1" stopColor="#4A2E3B" />
      </linearGradient>
    </defs>
    <rect width={1080} height={1350} fill="url(#wall)" />
    <rect width={1080} height={1350} filter="url(#plaster)" />
        {/* bench */}
    <rect x={0} y={BENCH} width={1080} height={60} fill="url(#benchTop)" />
    <rect x={0} y={BENCH + 60} width={1080} height={160} fill="#2E1C26" />
    {Array.from({length: 9}).map((_, i) => (
      <path
        key={i}
        d={brush([[-20, BENCH + 8 + i * 4.5], [300, BENCH + 10 + i * 4.5 + (i % 2) * 3], [700, BENCH + 7 + i * 4.5], [1100, BENCH + 11 + i * 4.5]], 1.6, {taper: 0.6, seed: 50 + i})}
        fill="#2E1C26"
        opacity={0.5}
      />
    ))}
    <path d={brush([[0, BENCH], [540, BENCH + 1], [1080, BENCH]], 3, {taper: 0.3})} fill="#C9906F" opacity={0.6} />
    <path d={brush([[0, BENCH + 60], [540, BENCH + 61], [1080, BENCH + 60]], 6, {taper: 0.2})} fill={INK} />
    <Lamp />
    {children}
  </svg>
);
