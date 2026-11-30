import React from 'react';
import {AbsoluteFill, interpolate, Easing, useCurrentFrame} from 'remotion';
import {MateEye} from './Beats';

// Ep3 (Jenner, Proposed) science beats, same rules as Beats.tsx: what nobody in 1796 could see, through Mate's eye.
// Shapes: pox viruses (cowpox, smallpox) are brick-shaped with a dumbbell-shaped core. Cowpox = pale and dopey;
// smallpox = dark, red-eyed. White blood cells = the town's alert sheriffs. Antibodies = little Y shapes.
// Memory cells are shown as WANTED posters that stay up after the first infection is cleared.

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const rnd = (n: number) => { const x = Math.sin(n * 91.345 + 7.13) * 43758.5453; return x - Math.floor(x); };

const Caption: React.FC<{f: number; at: number; to?: number; text: string; sub?: string}> = ({f, at, to = 1e9, text, sub}) => (
  <div style={{position: 'absolute', left: 90, bottom: 80, opacity: interpolate(f, [at, at + 12, to - 12, to], [0, 1, 1, 0], clamp), fontFamily: 'Lora, Georgia, serif', color: '#FFF4E2', textShadow: '0 2px 10px rgba(0,0,0,0.8)'}}>
    <div style={{fontSize: 52, fontStyle: 'italic'}}>{text}</div>
    {sub && <div style={{fontSize: 34, opacity: 0.9, marginTop: 6}}>{sub}</div>}
  </div>
);

const Tissue: React.FC<{f: number; tint?: string}> = ({f, tint = '#5A1E22'}) => (
  <AbsoluteFill>
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 45%, #8A3A36, ${tint} 75%)`}} />
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      {Array.from({length: 34}).map((_, i) => {
        const x = (rnd(i) * 2200 + f * (0.3 + rnd(i * 3) * 0.6)) % 2100 - 90, y = rnd(i * 7) * 1080 + Math.sin(f / 30 + i) * 10;
        return <circle key={i} cx={x} cy={y} r={3 + rnd(i * 5) * 9} fill="#FFD9C8" opacity={0.07 + rnd(i * 11) * 0.12} />;
      })}
      {/* cell walls at top and bottom, where the posters go up */}
      <path d="M -20 150 C 400 110 800 190 1200 140 C 1500 100 1750 160 1940 130 L 1940 -20 L -20 -20 Z" fill="#A54A44" stroke="#4A1416" strokeWidth={8} />
      <path d="M -20 940 C 400 980 800 900 1200 950 C 1500 990 1750 930 1940 960 L 1940 1100 L -20 1100 Z" fill="#A54A44" stroke="#4A1416" strokeWidth={8} />
    </svg>
  </AbsoluteFill>
);

// a pox virus: rounded brick with a dumbbell core; `evil` = smallpox
export const Pox: React.FC<{x: number; y: number; s?: number; a?: number; evil?: boolean; hands?: number; caught?: number; f: number}> = ({x, y, s = 1, a = 0, evil, hands = 0, caught = 0, f}) => {
  const body = evil ? '#4A3A44' : '#D8C49A', edge = evil ? '#1A0E14' : '#6A5434', core = evil ? '#8A2A34' : '#B8A070';
  const wob = Math.sin(f / 9 + x) * 2;
  return (
    <g transform={`translate(${x} ${y + wob}) rotate(${a}) scale(${s})`} opacity={1 - caught * 0.5}>
      {hands > 0 && <g stroke={edge} strokeWidth={7} strokeLinecap="round">
        <path d={`M -44 -10 L ${-60 - 6 * hands} ${-10 - 46 * hands}`} /><path d={`M 44 -10 L ${60 + 6 * hands} ${-10 - 46 * hands}`} />
      </g>}
      <rect x={-50} y={-36} width={100} height={72} rx={26} fill={body} stroke={edge} strokeWidth={6} />
      <path d="M -26 -10 C -10 -22 10 -22 26 -10 L 26 10 C 10 22 -10 22 -26 10 Z" fill={core} opacity={0.75} />
      {[-34, -12, 12, 34].map((dx) => <circle key={dx} cx={dx} cy={-28} r={3} fill={edge} opacity={0.4} />)}
      {evil ? (
        <g><ellipse cx={-16} cy={-6} rx={8} ry={6} fill="#FF4A3A" /><ellipse cx={16} cy={-6} rx={8} ry={6} fill="#FF4A3A" />
          <path d="M -26 -18 l 16 6 M 26 -18 l -16 6" stroke="#0A0508" strokeWidth={5} strokeLinecap="round" /></g>
      ) : (
        <g><path d="M -24 -6 q 8 6 16 0" stroke={edge} strokeWidth={4} fill="none" /><path d="M 8 -6 q 8 6 16 0" stroke={edge} strokeWidth={4} fill="none" /></g>
      )}
    </g>
  );
};

// a white blood cell: big pale cell, lobed nucleus, two alert eyes
const WBC: React.FC<{x: number; y: number; s?: number; look?: number; f: number}> = ({x, y, s = 1, look = 0, f}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M ${Array.from({length: 24}).map((_, i) => { const t = (i / 24) * Math.PI * 2; const r = 110 + Math.sin(t * 5 + f / 8) * 7; return `${Math.cos(t) * r} ${Math.sin(t) * r}`; }).join(' L ')} Z`} fill="#E9E2F2" stroke="#5A4A72" strokeWidth={7} opacity={0.96} />
    {[[-30, 20], [10, 34], [42, 6]].map(([dx, dy], i) => <circle key={i} cx={dx} cy={dy} r={26} fill="#9A7AC0" opacity={0.8} />)}
    <ellipse cx={-24 + look} cy={-34} rx={16} ry={20} fill="#FFFFFF" stroke="#3A2A52" strokeWidth={4} />
    <ellipse cx={24 + look} cy={-34} rx={16} ry={20} fill="#FFFFFF" stroke="#3A2A52" strokeWidth={4} />
    <circle cx={-22 + look * 1.6} cy={-32} r={7} fill="#1A1020" /><circle cx={26 + look * 1.6} cy={-32} r={7} fill="#1A1020" />
    <path d="M -44 -62 l 34 10 M 44 -62 l -34 10" stroke="#3A2A52" strokeWidth={6} strokeLinecap="round" />
  </g>
);

const Antibody: React.FC<{x: number; y: number; a?: number; s?: number}> = ({x, y, a = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke="#F6E27A" strokeWidth={7} strokeLinecap="round" fill="none">
    <path d="M 0 22 L 0 0 L -16 -18 M 0 0 L 16 -18" />
  </g>
);

const Poster: React.FC<{x: number; y: number; s?: number; o?: number; a?: number; glow?: number}> = ({x, y, s = 1, o = 1, a = 0, glow = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o}>
    {glow > 0 && <rect x={-110} y={-140} width={220} height={280} rx={10} fill="#FFE68A" opacity={0.35 * glow} />}
    <rect x={-90} y={-120} width={180} height={240} fill="#EADBB4" stroke="#5A4228" strokeWidth={6} />
    <text x={0} y={-70} textAnchor="middle" fontFamily="Anton, 'Archivo Black', sans-serif" fontSize={46} fill="#5A2418">WANTED</text>
    <rect x={-50} y={-30} width={100} height={72} rx={26} fill="none" stroke="#3A2418" strokeWidth={6} />
    <path d="M -26 -4 C -10 -16 10 -16 26 -4 L 26 16 C 10 28 -10 28 -26 16 Z" fill="#3A2418" opacity={0.5} />
    {[0, 1, 2].map((i) => <line key={i} x1={-60} x2={60} y1={70 + i * 14} y2={70 + i * 14} stroke="#7A6448" strokeWidth={4} />)}
  </g>
);

const WALL_POSTERS: [number, number, number][] = [[260, 110, -6], [620, 120, 4], [1010, 100, -3], [1420, 115, 5], [1760, 110, -4], [1240, 975, 4], [1560, 980, -3], [1830, 972, 2]];

// ===================== Ep3 beat A: cowpox, the sheriffs, and the WANTED posters (≈20 s) =====================
export const BeatPosters: React.FC = () => {
  const f = useCurrentFrame(); const DUR = 600;
  const pox = Array.from({length: 7}).map((_, i) => ({x0: 1900 + rnd(i) * 300, y: 330 + rnd(i * 3) * 420, sp: 2.2 + rnd(i * 5)}));
  const wbcIn = interpolate(f, [120, 190], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const study = interpolate(f, [190, 250], [0, 1], clamp);
  const ab = interpolate(f, [300, 380], [0, 1], {...clamp, easing: Easing.out(Easing.quad)});
  const cleared = interpolate(f, [400, 450], [0, 1], clamp);
  const postersUp = (i: number) => interpolate(f, [440 + i * 8, 460 + i * 8], [0, 1], clamp);
  return (
    <MateEye f={f} dur={DUR}>
      <Tissue f={f} />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {pox.map((p, i) => {
          const x = Math.max(1000 + i * 120, p.x0 - f * p.sp * 3);
          const caught = interpolate(f, [330 + i * 6, 360 + i * 6], [0, 1], clamp);
          const gone = cleared;
          return <g key={i} opacity={1 - gone}>
            <Pox x={x} y={p.y} s={1.1} a={Math.sin(f / 20 + i) * 8} f={f} caught={caught} />
            {Array.from({length: 4}).map((_, k) => {
              const tx = x + (k % 2 ? 40 : -40), ty = p.y + (k < 2 ? -40 : 40);
              const sx = 560 + k * 30, sy = 540 + (k - 2) * 60;
              return <g key={k} opacity={ab}><Antibody x={sx + (tx - sx) * ab} y={sy + (ty - sy) * ab} a={(k * 90 + 45) * ab} s={1.1} /></g>;
            })}
          </g>;
        })}
        <g opacity={wbcIn}>
          <WBC x={-200 + wbcIn * 720} y={540} s={1.5} look={study * 10} f={f} />
          {/* the sheriff studies a cowpox and prints its outline */}
          <Poster x={520 + 220} y={540 - 260 * study} s={0.6 * study} o={study * (1 - cleared)} />
        </g>
        {WALL_POSTERS.map(([x, y, a], i) => <Poster key={i} x={x} y={y} s={0.55} a={a} o={postersUp(i)} />)}
      </svg>
      <Caption f={f} at={60} to={430} text="Cowpox. A mild cousin of smallpox." sub="To your immune system they look almost the same." />
      <Caption f={f} at={460} text="Your body learns the shape," sub="and remembers it. These are memory cells." />
    </MateEye>
  );
};

// ===================== Ep3 beat B: smallpox arrives, and they know it (≈10 s) =====================
export const BeatKnowYou: React.FC = () => {
  const f = useCurrentFrame(); const DUR = 330;
  const glow = interpolate(f, [70, 100], [0, 1], clamp);
  const flood = interpolate(f, [100, 170], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const pox = Array.from({length: 6}).map((_, i) => ({x0: 2000 + rnd(i + 9) * 200, y: 330 + rnd(i * 4 + 2) * 420}));
  const hands = interpolate(f, [200, 230], [0, 1], clamp);
  return (
    <MateEye f={f} dur={DUR}>
      <Tissue f={f} tint="#3A1418" />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {WALL_POSTERS.map(([x, y, a], i) => <Poster key={i} x={x} y={y} s={0.55} a={a} glow={glow} />)}
        {pox.map((p, i) => {
          const x = Math.max(1100 + i * 120, p.x0 - f * 9);
          const caught = i === 0 ? 0 : interpolate(f, [130 + i * 5, 160 + i * 5], [0, 1], clamp);
          return <g key={i}>
            <Pox x={x} y={p.y} s={1.15} evil f={f} caught={caught * 0.8} hands={i === 0 ? hands : 0} a={i === 0 ? 0 : Math.sin(f / 15 + i) * 10} />
            {i > 0 && Array.from({length: 5}).map((_, k) => {
              const tx = x + Math.cos(k * 1.3) * 50, ty = p.y + Math.sin(k * 1.3) * 44;
              const sx = 960 + (k - 2) * 200, sy = k % 2 ? 160 : 940;
              return <g key={k} opacity={flood}><Antibody x={sx + (tx - sx) * flood} y={sy + (ty - sy) * flood} a={k * 70} s={1.1} /></g>;
            })}
          </g>;
        })}
        {/* the lead smallpox stares at a poster of itself */}
        <Poster x={1420} y={115} s={0.55 + glow * 0.25} a={5} glow={glow} />
      </svg>
      <Caption f={f} at={190} text="Second time round, the body is ready." sub="That's what a vaccine does." />
    </MateEye>
  );
};

export const BEATS_EP3 = [
  {id: 'BeatPosters', C: BeatPosters, dur: 600},
  {id: 'BeatKnowYou', C: BeatKnowYou, dur: 330},
];
