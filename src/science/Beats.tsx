import React from 'react';
import {AbsoluteFill, interpolate, Easing, useCurrentFrame, Sequence} from 'remotion';

// Science beats: what nobody in 1847/1854 could see, drawn in code. Each beat opens and closes through
// Mate's seed-pod eye (her zoom). Shapes are true to the organisms: Streptococcus = round cocci in chains
// (Gram-positive, so stained violet), Vibrio cholerae = curved comma-shaped rods with one polar flagellum.
// The lead germ in each chain/swarm gets two tiny eyes: villains, but never cute enough to like.

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = Easing.inOut(Easing.cubic);
const rnd = (n: number) => {
  const x = Math.sin(n * 91.345 + 7.13) * 43758.5453;
  return x - Math.floor(x);
};

// ---------- Mate's eye: an iris-shaped opening that grows into the micro-world and closes at the end ----------
export const MateEye: React.FC<{f: number; dur: number; children: React.ReactNode}> = ({f, dur, children}) => {
  const open = interpolate(f, [0, 14], [0, 1], {...clamp, easing: ease}) * interpolate(f, [dur - 14, dur], [1, 0], {...clamp, easing: ease});
  const r = 30 + open * 1250;
  return (
    <AbsoluteFill style={{background: '#120B06'}}>
      <AbsoluteFill style={{clipPath: `circle(${r}px at 50% 50%)`}}>{children}</AbsoluteFill>
      {/* the seed-pod rim: warm brown ring with a glossy highlight */}
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <circle cx={960} cy={540} r={r + 26} fill="none" stroke="#7A4521" strokeWidth={52} opacity={open < 0.98 ? 1 : 1 - (open - 0.98) * 50} />
        <circle cx={960} cy={540} r={r + 4} fill="none" stroke="#2B160A" strokeWidth={8} opacity={open < 0.98 ? 1 : 0} />
        <path d={`M ${960 - r * 0.7} ${540 - r * 0.72} A ${r + 26} ${r + 26} 0 0 1 ${960 + r * 0.1} ${540 - r - 26}`} stroke="#F3C08A" strokeWidth={10} fill="none" opacity={open < 0.98 ? 0.6 : 0} strokeLinecap="round" />
      </svg>
    </AbsoluteFill>
  );
};

const Caption: React.FC<{f: number; at: number; text: string; sub?: string}> = ({f, at, text, sub}) => {
  const o = interpolate(f, [at, at + 12], [0, 1], clamp);
  return (
    <div style={{position: 'absolute', left: 90, bottom: 80, opacity: o, fontFamily: 'Georgia, serif', color: '#FFF4E2', textShadow: '0 2px 10px rgba(0,0,0,0.8)'}}>
      <div style={{fontSize: 52, fontStyle: 'italic'}}>{text}</div>
      {sub && <div style={{fontSize: 34, opacity: 0.9, marginTop: 6}}>{sub}</div>}
    </div>
  );
};

// floating specks for depth
const Motes: React.FC<{f: number; n?: number; color?: string; seed?: number}> = ({f, n = 40, color = '#FFE7C2', seed = 1}) => (
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    {Array.from({length: n}).map((_, i) => {
      const x = (rnd(i + seed) * 2200 + f * (0.4 + rnd(i * 3 + seed) * 0.8)) % 2000 - 40;
      const y = rnd(i * 7 + seed) * 1080 + Math.sin(f / 30 + i) * 12;
      const r = 2 + rnd(i * 5 + seed) * 7;
      return <circle key={i} cx={x} cy={y} r={r} fill={color} opacity={0.08 + rnd(i * 11 + seed) * 0.18} />;
    })}
  </svg>
);

// ---------- Streptococcus chain: beads along a wiggling path ----------
type Pt = [number, number];
const Coccus: React.FC<{x: number; y: number; r: number; dead?: number; eyes?: boolean; look?: number}> = ({x, y, r, dead = 0, eyes, look = 0}) => {
  const hue = `rgb(${Math.round(122 + dead * 30)}, ${Math.round(79 + dead * 60)}, ${Math.round(160 - dead * 40)})`;
  return (
    <g>
      <circle cx={x} cy={y} r={r * (1 - dead * 0.25)} fill={hue} stroke="#2A1638" strokeWidth={r * 0.12} />
      <circle cx={x - r * 0.3} cy={y - r * 0.35} r={r * 0.32} fill="#FFFFFF" opacity={0.28 * (1 - dead)} />
      <path d={`M ${x - r * 0.55} ${y + r * 0.2} q ${r * 0.55} ${r * 0.45} ${r * 1.1} 0`} stroke="#2A1638" strokeWidth={r * 0.06} fill="none" opacity={0.35} />
      {eyes && dead < 0.5 && (
        <g>
          <ellipse cx={x - r * 0.28 + look} cy={y - r * 0.05} rx={r * 0.17} ry={r * 0.13} fill="#FFF7E8" />
          <ellipse cx={x + r * 0.28 + look} cy={y - r * 0.05} rx={r * 0.17} ry={r * 0.13} fill="#FFF7E8" />
          <circle cx={x - r * 0.24 + look * 1.4} cy={y - r * 0.03} r={r * 0.07} fill="#1A0E10" />
          <circle cx={x + r * 0.32 + look * 1.4} cy={y - r * 0.03} r={r * 0.07} fill="#1A0E10" />
          <path d={`M ${x - r * 0.46} ${y - r * 0.24} l ${r * 0.3} ${r * 0.08} M ${x + r * 0.46} ${y - r * 0.24} l ${r * -0.3} ${r * 0.08}`} stroke="#1A0E10" strokeWidth={r * 0.06} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};
// chain of n beads trailing behind a head point that follows `path(t)`
export const StrepChain: React.FC<{f: number; n: number; r: number; head: (t: number) => Pt; lag?: number; dead?: number; spread?: number; seed?: number; dir?: number}> = ({f, n, r, head, dead = 0, spread = 0, seed = 0, dir = 180}) => {
  // beads sit at a fixed spacing behind the head, along its direction of travel (or `dir` when it isn't moving),
  // with a gentle wave so the chain reads as a flexible string of round cells
  const [hx, hy] = head(f);
  const [px, py] = head(f - 6);
  const mv = Math.hypot(hx - px, hy - py);
  const back = mv > 3 ? Math.atan2(py - hy, px - hx) : (dir * Math.PI) / 180;
  const sp = r * 1.85;
  const beads: Pt[] = [];
  let x = hx, y = hy;
  for (let i = 0; i < n; i++) {
    if (i > 0) {
      const a = back + Math.sin(i * 0.7 + f / 11 + seed) * 0.45 * (1 - dead);
      x += Math.cos(a) * sp; y += Math.sin(a) * sp;
    }
    const dx = spread * (rnd(i + seed * 13) - 0.5) * 140, dy = spread * (rnd(i * 3 + seed) * 90 + 20);
    beads.push([x + dx, y + dy]);
  }
  return (
    <g>
      {beads.map((b, i) => (i > 0 && spread < 0.3 ? <line key={'l' + i} x1={beads[i - 1][0]} y1={beads[i - 1][1]} x2={b[0]} y2={b[1]} stroke="#3B2050" strokeWidth={r * 0.5} opacity={0.5} /> : null))}
      {beads.slice().reverse().map((b, ri) => {
        const i = n - 1 - ri;
        return <Coccus key={i} x={b[0]} y={b[1]} r={r} dead={dead} eyes={i === 0} look={Math.sin(f / 13 + seed) * r * 0.06} />;
      })}
    </g>
  );
};

// ---------- Vibrio cholerae: a comma-shaped curved rod with a whip flagellum ----------
export const Vibrio: React.FC<{x: number; y: number; s: number; angle: number; f: number; eyes?: boolean}> = ({x, y, s, angle, f, eyes}) => {
  const wave = Array.from({length: 9}).map((_, i) => `${-28 - i * 9} ${Math.sin(f / 2 + i) * 6}`).join(' L ');
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${s})`}>
      <path d={`M -26 0 L ${wave}`} stroke="#3C5A2E" strokeWidth={3} fill="none" strokeLinecap="round" />
      <path d="M -26 2 C -18 -20 14 -24 30 -8 C 22 -14 -8 -10 -16 8 Z" fill="#B4C96A" stroke="#33451F" strokeWidth={3} />
      <path d="M -14 -6 C -4 -14 12 -16 22 -10" stroke="#EEF5C8" strokeWidth={3} fill="none" opacity={0.6} />
      {eyes && (
        <g>
          <circle cx={18} cy={-10} r={3.6} fill="#FFF7E8" /><circle cx={19} cy={-10} r={1.6} fill="#111" />
          <path d="M 14 -15 l 7 2" stroke="#111" strokeWidth={1.6} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

// ---------- skin surface with fingerprint ridges ----------
const Fingertip: React.FC<{y?: number; cut?: number}> = ({y = 640, cut = 0}) => (
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <defs>
      <linearGradient id="skinG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F2B48C" /><stop offset="1" stopColor="#B96E4A" /></linearGradient>
    </defs>
    <path d={`M -50 ${y} C 400 ${y - 120} 1500 ${y - 120} 1970 ${y} L 1970 1130 L -50 1130 Z`} fill="url(#skinG)" stroke="#6B3820" strokeWidth={6} />
    {Array.from({length: 16}).map((_, i) => (
      <path key={i} d={`M ${-50} ${y + 40 + i * 30} C 400 ${y - 80 + i * 30} 1500 ${y - 80 + i * 30} 1970 ${y + 40 + i * 30}`} stroke="#A55E3C" strokeWidth={7} fill="none" opacity={0.35} />
    ))}
    {cut > 0 && (
      <g>
        <path d={`M ${1240 - 160 * cut} ${y - 70} C 1240 ${y - 40} 1300 ${y - 50} ${1240 + 170 * cut} ${y - 72} C 1300 ${y - 70} 1240 ${y - 66} ${1240 - 160 * cut} ${y - 70} Z`} fill="#5A0E12" stroke="#2D0507" strokeWidth={4} />
        <ellipse cx={1240} cy={y - 66} rx={190 * cut} ry={26 * cut} fill="#D2343A" opacity={0.25} />
      </g>
    )}
  </svg>
);

// ===================== Ep1 beat A: the scalpel (≈15 s) =====================
export const BeatScalpel: React.FC = () => {
  const f = useCurrentFrame(); const DUR = 450;
  const slide = (k: number) => (t: number): Pt => {
    // chains slide down the blade edge, then drop into the cut
    const u = interpolate(t, [40 + k * 25, 300 + k * 20], [0, 1], {...clamp, easing: Easing.in(Easing.quad)});
    const ex = 300 - k * 170 + u * (860 + k * 170), ey = 200 + k * 60 + u * (330 - k * 60) + Math.sin(t / 9 + k) * 6;
    const fall = interpolate(t, [300 + k * 20, 360 + k * 20], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
    return [ex + fall * (1240 - 1160) + k * 18, ey + fall * (560 - 510) + k * 22];
  };
  const swallow = (k: number) => 1 - interpolate(f, [345 + k * 20, 375 + k * 20], [0, 1], clamp);
  return (
    <MateEye f={f} dur={DUR}>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 30% 30%, #4A3B33, #1C1511 70%)'}} />
      <Motes f={f} />
      <Fingertip y={640} cut={1} />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <defs>
          <linearGradient id="steel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#E7ECEE" /><stop offset="0.5" stopColor="#9AA4AA" /><stop offset="1" stopColor="#59636A" /></linearGradient>
        </defs>
        {/* the blade edge, seen as a cliff: a huge steel slab with a nicked edge */}
        <path d="M -60 -60 L 1250 -60 L 1250 0 C 980 140 700 300 260 330 L -60 430 Z" fill="url(#steel)" stroke="#2E3438" strokeWidth={6} />
        <path d={`M -60 430 ${Array.from({length: 24}).map((_, i) => `L ${-60 + i * 55} ${430 - i * 4 + (i % 3 === 0 ? 12 : 0)}`).join(' ')}`} stroke="#F7FBFC" strokeWidth={5} fill="none" opacity={0.8} />
        <path d="M 120 120 L 820 40" stroke="#FFFFFF" strokeWidth={22} opacity={0.18} strokeLinecap="round" />
        {[0, 1, 2].map((k) => (
          <g key={k} opacity={swallow(k)}><StrepChain f={f} n={8 + k * 2} r={22} head={slide(k)} seed={k} /></g>
        ))}
      </svg>
      <Caption f={f} at={70} text="Streptococcus. Bacteria." sub="In 1847, nobody knew they existed." />
    </MateEye>
  );
};

// ===================== Ep1 beat B: the fingertip, the route, the multiplying (≈15 s) =====================
export const BeatRoute: React.FC = () => {
  const f = useCurrentFrame(); const DUR = 450;
  const crawl = (k: number) => (t: number): Pt => [200 + k * 260 + t * 2.4 + Math.sin(t / 14 + k) * 30, 640 + k * 70 + Math.sin(t / 10 + k * 2) * 18];
  const ghost = interpolate(f, [150, 175], [0, 1], clamp) * interpolate(f, [290, 310], [1, 0], clamp);
  const blood = interpolate(f, [290, 315], [0, 1], clamp);
  const gen = Math.min(4, Math.max(0, Math.floor((f - 320) / 28) + 1)); // 0..4 → 1,2,4,8,16
  const count = blood > 0 ? 2 ** gen : 1;
  return (
    <MateEye f={f} dur={DUR}>
      <AbsoluteFill style={{background: '#2B1810'}} />
      <div style={{opacity: 1 - blood}}>
        <Fingertip y={520} />
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          {[0, 1, 2, 3].map((k) => <StrepChain key={k} f={f} n={7} r={20} head={crawl(k)} seed={k + 4} />)}
        </svg>
      </div>
      {/* the route, as a quick ghostly diagram */}
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: ghost}}>
        <rect width={1920} height={1080} fill="#120A08" opacity={0.75} />
        {[['corpse', 260], ['hands', 760], ['wound', 1220], ['blood', 1660]].map(([label, x], i) => (
          <g key={i} opacity={interpolate(f, [160 + i * 25, 180 + i * 25], [0, 1], clamp)}>
            <circle cx={x as number} cy={500} r={95} fill="none" stroke="#F5D7B0" strokeWidth={5} strokeDasharray="10 10" />
            <text x={x as number} y={660} textAnchor="middle" fontFamily="Georgia, serif" fontSize={44} fill="#F5D7B0">{label}</text>
            {i < 3 && <path d={`M ${(x as number) + 110} 500 L ${(x as number) + 330} 500`} stroke="#F5D7B0" strokeWidth={6} markerEnd="url(#arr)" />}
          </g>
        ))}
        <defs><marker id="arr" markerWidth="12" markerHeight="12" refX="6" refY="6" orient="auto"><path d="M0,0 L12,6 L0,12 Z" fill="#F5D7B0" /></marker></defs>
        {/* icons inside the circles */}
        <path d="M 210 520 L 310 520 M 220 520 C 230 470 290 470 300 520" stroke="#F5D7B0" strokeWidth={6} fill="none" />
        <path d="M 735 545 l 0 -70 m 14 70 l 0 -84 m 14 84 l 0 -78 m 14 78 l 0 -64 m -60 60 c -10 -10 -18 -4 -12 8 l 22 30 c 8 10 40 10 50 0" stroke="#F5D7B0" strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d="M 1180 500 C 1200 470 1240 470 1260 500 C 1240 530 1200 530 1180 500 Z" fill="#B0242C" stroke="#F5D7B0" strokeWidth={5} />
        {[0, 1, 2].map((i) => <ellipse key={i} cx={1620 + i * 40} cy={500 + (i % 2) * 20} rx={24} ry={14} fill="#C2333A" stroke="#F5D7B0" strokeWidth={3} />)}
      </svg>
      {/* in the blood: the chain splits, 2, 4, 8, 16 */}
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: blood}}>
        <rect width={1920} height={1080} fill="#4A0D12" />
        {Array.from({length: 22}).map((_, i) => {
          const x = ((rnd(i) * 2100 + f * 3.2) % 2100) - 90, y = rnd(i * 3) * 1080;
          return <ellipse key={i} cx={x} cy={y} rx={70} ry={42} fill="#B3252D" stroke="#6E1016" strokeWidth={5} opacity={0.85} />;
        })}
        {Array.from({length: count}).map((_, i) => {
          const ang = (i / count) * Math.PI * 2 + f / 60;
          const rad = count === 1 ? 0 : 140 + count * 14;
          const cx = 960 + Math.cos(ang) * rad, cy = 520 + Math.sin(ang) * rad * 0.6;
          return <StrepChain key={i} f={f} n={5} r={18} head={(t) => [cx + Math.sin(t / 8 + i) * 30, cy + Math.cos(t / 9 + i) * 14]} lag={3} seed={i + 20} />;
        })}
        <text x={1700} y={200} textAnchor="end" fontFamily="Georgia, serif" fontSize={120} fill="#FFE9D2" opacity={0.92}>{count > 1 ? `× ${count}` : ''}</text>
      </svg>
      <Caption f={f} at={330} text="In the blood, they double. And double again." sub="Blood poisoning: sepsis. Childbed fever." />
    </MateEye>
  );
};

// ===================== Ep1 beat C: chlorine (≈10 s) =====================
export const BeatChlorine: React.FC = () => {
  const f = useCurrentFrame(); const DUR = 300;
  const waveX = interpolate(f, [70, 190], [-300, 2300], {...clamp, easing: Easing.inOut(Easing.sin)});
  const chainX = [380, 820, 1260, 1600];
  return (
    <MateEye f={f} dur={DUR}>
      <AbsoluteFill style={{background: '#2B1810'}} />
      <Fingertip y={460} />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {chainX.map((x0, k) => {
          const hit = interpolate(waveX - x0, [0, 120], [0, 1], clamp);
          const dead = interpolate(waveX - x0, [60, 260], [0, 1], clamp);
          const still = 1 - dead;
          return <StrepChain key={k} f={f * still + 70 * (1 - still)} n={7} r={22} head={(t) => [x0 + Math.sin(t / 12 + k) * 40 * still, 620 + k * 60 + Math.sin(t / 9 + k) * 14 * still]} dead={dead} spread={hit * 0.9} seed={k + 40} />;
        })}
        {/* the chlorine water: a pale green-yellow wash with bubbles */}
        <defs>
          <linearGradient id="clw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#D9F2C4" stopOpacity="0.55" /><stop offset="0.8" stopColor="#C8EBB0" stopOpacity="0.45" /><stop offset="1" stopColor="#F6FFE8" stopOpacity="0.9" /></linearGradient>
        </defs>
        <path d={`M -400 0 L ${waveX} 0 C ${waveX + 60} 300 ${waveX - 40} 700 ${waveX + 30} 1080 L -400 1080 Z`} fill="url(#clw)" />
        {Array.from({length: 26}).map((_, i) => {
          const bx = waveX - rnd(i) * 1400, by = (rnd(i * 2) * 1080 - f * (1 + rnd(i) * 2)) % 1080;
          return <circle key={i} cx={bx} cy={by < 0 ? by + 1080 : by} r={6 + rnd(i * 5) * 16} fill="none" stroke="#F4FFE9" strokeWidth={3} opacity={0.6} />;
        })}
      </svg>
      <Caption f={f} at={200} text="Chlorinated lime." sub="It wrecks the bacteria's cells. The chain breaks." />
    </MateEye>
  );
};

// ===================== Ep2 beat A: under the microscope (≈25 s) =====================
export const BeatVibrio: React.FC = () => {
  const f = useCurrentFrame(); const DUR = 750;
  return (
    <MateEye f={f} dur={DUR}>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%, #3E6B6A, #0E2328 75%)'}} />
      {/* light shafts through the water */}
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${300 + i * 420 + Math.sin(f / 40 + i) * 40} -20 L ${120 + i * 420} 1100 L ${260 + i * 420} 1100 Z`} fill="#CFF3E6" opacity={0.05} />)}
      </svg>
      <Motes f={f} n={60} color="#D9F6EE" seed={9} />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {Array.from({length: 26}).map((_, i) => {
          // darting: bursts of speed, then drifting turns
          const ph = (f + rnd(i) * 200) / 45;
          const burst = Math.pow((Math.sin(ph * Math.PI) + 1) / 2, 6);
          const base = rnd(i * 7) * Math.PI * 2 + f / (90 + rnd(i) * 60);
          const x = (rnd(i * 3) * 1920 + Math.cos(base) * 260 + f * (1.5 + burst * 6) * (rnd(i * 5) > 0.5 ? 1 : -1) + 4000) % 2100 - 90;
          const y = rnd(i * 11) * 1000 + 40 + Math.sin(base * 1.3) * 120;
          const ang = (rnd(i * 5) > 0.5 ? 0 : 180) + Math.sin(base) * 30;
          return <Vibrio key={i} x={x} y={y} s={1.3 + rnd(i * 13) * 1.6} angle={ang} f={f * (1 + burst)} eyes={i % 6 === 0} />;
        })}
      </svg>
      <Caption f={f} at={110} text="Vibrio cholerae. Bacteria." sub="Not identified for certain until 1883." />
    </MateEye>
  );
};

// ===================== Ep2 beat B: cesspit to well (≈10 s) =====================
export const BeatSeep: React.FC = () => {
  const f = useCurrentFrame(); const DUR = 300;
  const flow = interpolate(f, [40, 230], [0, 1], clamp);
  const pathPt = (u: number): Pt => {
    // cesspit (left) → through the soil → into the well shaft (right)
    const x = 640 + u * 620, y = 700 + Math.sin(u * Math.PI) * 90 - u * 40;
    return [x, y];
  };
  return (
    <MateEye f={f} dur={DUR}>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <rect width={1920} height={1080} fill="#4B3526" />
        {Array.from({length: 7}).map((_, i) => <rect key={i} x={0} y={200 + i * 130} width={1920} height={130} fill={i % 2 ? '#5A402C' : '#4F3828'} />)}
        {Array.from({length: 90}).map((_, i) => <circle key={i} cx={rnd(i) * 1920} cy={200 + rnd(i * 3) * 880} r={3 + rnd(i * 7) * 9} fill="#3A281C" opacity={0.6} />)}
        <rect x={0} y={0} width={1920} height={200} fill="#2C3A40" />
        {/* cesspit: crumbling brick, dark sludge */}
        <rect x={260} y={420} width={380} height={460} fill="#3A2A12" />
        {Array.from({length: 12}).map((_, r) => Array.from({length: 2}).map((__, c) => <rect key={`${r}${c}`} x={c ? 640 : 230} y={420 + r * 38} width={30} height={34} fill="#8E4B32" stroke="#4A2416" strokeWidth={3} />))}
        <rect x={620} y={660} width={40} height={44} fill="#3A2A12" />
        <text x={450} y={390} textAnchor="middle" fontFamily="Georgia, serif" fontSize={40} fill="#F1DFC4">cesspit</text>
        {/* the well shaft */}
        <rect x={1260} y={200} width={300} height={720} fill="#1E3A44" />
        {Array.from({length: 18}).map((_, r) => [1230, 1560].map((x, c) => <rect key={`${r}${c}`} x={x} y={200 + r * 40} width={30} height={36} fill="#9C6A48" stroke="#4A2E1E" strokeWidth={3} />))}
        <rect x={1260} y={560} width={300} height={360} fill="#2F6A70" opacity={0.8} />
        <text x={1410} y={170} textAnchor="middle" fontFamily="Georgia, serif" fontSize={40} fill="#F1DFC4">the pump's well</text>
        {/* the seep */}
        <path d={`M 640 700 ${Array.from({length: 21}).map((_, i) => { const [x, y] = pathPt(i / 20); return `L ${x} ${y}`; }).join(' ')}`} stroke="#6E8F3E" strokeWidth={26} fill="none" strokeLinecap="round" opacity={0.35 * flow + 0.05} strokeDasharray={`${flow * 900} 2000`} />
        {Array.from({length: 9}).map((_, i) => {
          const u = ((f / 160 + i / 9) % 1) * flow;
          const [x, y] = pathPt(u);
          return <Vibrio key={i} x={x} y={y + Math.sin(f / 6 + i) * 6} s={1.1} angle={-4} f={f} eyes={i === 0} />;
        })}
        <path d="M 640 860 L 1260 860" stroke="#F1DFC4" strokeWidth={4} markerEnd="url(#arr2)" markerStart="url(#arr2s)" />
        <defs>
          <marker id="arr2" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto"><path d="M0,0 L12,6 L0,12 Z" fill="#F1DFC4" /></marker>
          <marker id="arr2s" markerWidth="12" markerHeight="12" refX="2" refY="6" orient="auto"><path d="M12,0 L0,6 L12,12 Z" fill="#F1DFC4" /></marker>
        </defs>
        <text x={950} y={910} textAnchor="middle" fontFamily="Georgia, serif" fontSize={36} fill="#F1DFC4">less than a metre</text>
      </svg>
      <Caption f={f} at={150} text="Through the soil, into the drinking water." />
    </MateEye>
  );
};

export const ScienceReel: React.FC = () => {
  let at = 0;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {BEATS.map((b) => { const from = at; at += b.dur + 15; return <Sequence key={b.id} from={from} durationInFrames={b.dur}><b.C /></Sequence>; })}
    </AbsoluteFill>
  );
};
export const BEATS = [
  {id: 'BeatScalpel', C: BeatScalpel, dur: 450},
  {id: 'BeatRoute', C: BeatRoute, dur: 450},
  {id: 'BeatChlorine', C: BeatChlorine, dur: 300},
  {id: 'BeatVibrio', C: BeatVibrio, dur: 750},
  {id: 'BeatSeep', C: BeatSeep, dur: 300},
];
