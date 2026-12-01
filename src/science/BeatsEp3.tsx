import React from 'react';
import {AbsoluteFill, interpolate, Easing, useCurrentFrame} from 'remotion';
import {MateEye} from './Beats';
import {Dust, Grain} from '../brand/Paint';
import {Antibody, Pox, poxBody, WBC} from './Rigs';

export {Pox} from './Rigs';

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
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 41% 37%, #B76754, #793E46 40%, ${tint} 75%, #211224)`}} />
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      {Array.from({length: 34}).map((_, i) => {
        const x = (rnd(i) * 2200 + f * (0.3 + rnd(i * 3) * 0.6)) % 2100 - 90, y = rnd(i * 7) * 1080 + Math.sin(f / 30 + i) * 10;
        return <circle key={i} cx={x} cy={y} r={3 + rnd(i * 5) * 9} fill="#FFD9C8" opacity={0.07 + rnd(i * 11) * 0.12} />;
      })}
      <defs><linearGradient id="tissue-rim" x2="0" y2="1"><stop stopColor="#a45548" /><stop offset="1" stopColor="#4c2034" /></linearGradient></defs>
      {/* cell walls at top and bottom, where the posters go up */}
      <path d="M -20 150 C 400 110 800 190 1200 140 C 1500 100 1750 160 1940 130 L 1940 -20 L -20 -20 Z" fill="url(#tissue-rim)" stroke="#4A1416" strokeWidth={8} />
      <path d="M -20 940 C 400 980 800 900 1200 950 C 1500 990 1750 930 1940 960 L 1940 1100 L -20 1100 Z" fill="url(#tissue-rim)" stroke="#4A1416" strokeWidth={8} />
    </svg>
    <Dust frame={f} />
    <Grain opacity={0.45} />
  </AbsoluteFill>
);

const Poster: React.FC<{x: number; y: number; s?: number; o?: number; a?: number; glow?: number}> = ({x, y, s = 1, o = 1, a = 0, glow = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o}>
    {glow > 0 && <rect x={-110} y={-140} width={220} height={280} rx={10} fill="#FFE68A" opacity={0.35 * glow} />}
    <path d="M-88-122L87-117 91 118-85 123Z" fill="#eadbb4" stroke="#59402f" strokeWidth={6} />
    <path d="M-77-108H76V107H-75Z" fill="none" stroke="#9d744f" strokeWidth={1.8} />
    <text x={0} y={-70} textAnchor="middle" fontFamily="Anton, 'Archivo Black', sans-serif" fontSize={46} fill="#5A2418">WANTED</text>
    <path d={poxBody} transform="translate(0 6)" fill="#b99162" stroke="#3A2418" strokeWidth={5} />
    <path d="M -26 -4 C -10 -16 10 -16 26 -4 L 26 16 C 10 28 -10 28 -26 16 Z" fill="#3A2418" opacity={0.5} />
    {[0, 1, 2].map((i) => <line key={i} x1={-60} x2={60} y1={70 + i * 14} y2={70 + i * 14} stroke="#7A6448" strokeWidth={4} />)}
  </g>
);

const FEATURE_POSTER = 3;
const WALL_POSTERS: [number, number, number][] = [[260, 180, -6], [620, 181, 4], [1010, 175, -3], [1420, 179, 5], [1715, 200, -4], [1240, 880, 4], [1510, 887, -3], [1740, 865, 2]];

// ===================== Ep3 beat A: cowpox, the sheriffs, and the WANTED posters (≈20 s) =====================
export const BeatPosters: React.FC<{duration?: number}> = ({duration = 600}) => {
  const frame = useCurrentFrame();
  const f = frame * 600 / duration;
  const pox = Array.from({length: 7}).map((_, i) => ({x0: 1900 + rnd(i) * 300, y: 330 + rnd(i * 3) * 420, sp: 2.2 + rnd(i * 5)}));
  const wbcIn = interpolate(f, [120, 190], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const study = interpolate(f, [190, 250], [0, 1], clamp);
  const ab = interpolate(f, [300, 380], [0, 1], {...clamp, easing: Easing.out(Easing.quad)});
  const cleared = interpolate(f, [400, 450], [0, 1], clamp);
  const postersUp = (i: number) => interpolate(f, [440 + i * 8, 460 + i * 8], [0, 1], clamp);
  return (
    <MateEye f={frame} dur={duration}>
      <Tissue f={f} />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {pox.map((p, i) => {
          const x = Math.max(1000 + i * 120, p.x0 - f * p.sp * 3);
          const caught = interpolate(f, [330 + i * 6, 360 + i * 6], [0, 1], clamp);
          const gone = cleared;
          return <g key={i} opacity={1 - gone}>
            <Pox x={x} y={p.y} s={i === 0 ? 1.85 : 1.2} a={Math.sin(f / 20 + i) * 8} f={f} caught={caught} />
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
          <Poster x={520 + 220} y={540 - 260 * study} s={0.92 * study} o={study * (1 - cleared)} />
        </g>
        {WALL_POSTERS.map(([x, y, a], i) => <Poster key={i} x={x} y={y} s={0.55} a={a} o={postersUp(i)} />)}
      </svg>
      <Caption f={f} at={60} to={430} text="Cowpox. A mild cousin of smallpox." sub="They share features your immune system can recognise." />
      <Caption f={f} at={460} text="Your body learns to recognise the virus," sub="Memory cells keep that recognition." />
    </MateEye>
  );
};

// ===================== Ep3 beat B: smallpox arrives, and they know it (≈10 s) =====================
export const BeatKnowYou: React.FC<{duration?: number}> = ({duration = 330}) => {
  const frame = useCurrentFrame();
  const f = frame * 330 / duration;
  const glow = interpolate(f, [70, 100], [0, 1], clamp);
  const flood = interpolate(f, [100, 170], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const pox = Array.from({length: 6}).map((_, i) => ({x0: 2000 + rnd(i + 9) * 200, y: 330 + rnd(i * 4 + 2) * 420}));
  const hands = interpolate(f, [200, 230], [0, 1], clamp);
  return (
    <MateEye f={frame} dur={duration}>
      <Tissue f={f} tint="#3A1418" />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {WALL_POSTERS.map(([x, y, a], i) => <Poster key={i} x={x} y={y} s={0.55 + (i === FEATURE_POSTER ? glow * 0.25 : 0)} a={a} glow={glow} />)}
        {pox.map((p, i) => {
          const x = Math.max(1100 + i * 120, p.x0 - f * 9);
          const caught = i === 0 ? 0 : interpolate(f, [130 + i * 5, 160 + i * 5], [0, 1], clamp);
          return <g key={i}>
            <Pox x={x} y={p.y} s={i === 0 ? 1.55 : 1.15} evil f={f} caught={caught * 0.8} hands={i === 0 ? hands : 0} a={i === 0 ? 0 : Math.sin(f / 15 + i) * 10} />
            {i > 0 && Array.from({length: 5}).map((_, k) => {
              const tx = x + Math.cos(k * 1.3) * 50, ty = p.y + Math.sin(k * 1.3) * 44;
              const sx = 960 + (k - 2) * 200, sy = k % 2 ? 160 : 940;
              return <g key={k} opacity={flood}><Antibody x={sx + (tx - sx) * flood} y={sy + (ty - sy) * flood} a={k * 70} s={1.1} /></g>;
            })}
          </g>;
        })}
      </svg>
      <Caption f={f} at={190} text="Second time round, the body is ready." sub="That's what a vaccine does." />
    </MateEye>
  );
};

export const BEATS_EP3 = [
  {id: 'BeatPosters', C: BeatPosters, dur: 600},
  {id: 'BeatKnowYou', C: BeatKnowYou, dur: 330},
];
