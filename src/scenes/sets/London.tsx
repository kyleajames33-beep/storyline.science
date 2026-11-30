import React from 'react';
import {withPlate} from '../../scene/Plate';

// Code-drawn stand-in sets for Ep2 (London, 1854), in the same spirit as Vienna.tsx: one strong motivated light
// per scene (gas lamps through yellow fog, Snow's candle). Painted plates replace these later (prompt pack C3).
const INK = '#0E0A08';
const rnd = (n: number) => { const x = Math.sin(n * 91.345 + 7.13) * 43758.5453; return x - Math.floor(x); };

const Fog: React.FC<{f: number; o?: number}> = ({f, o = 1}) => (
  <g opacity={o}>
    {[[300, 700, 700], [900, 820, 600], [1700, 760, 500], [600, 380, 500], [1400, 300, 600]].map(([x, y, r], i) => (
      <ellipse key={i} cx={x + Math.sin(f / 90 + i) * 60} cy={y} rx={r} ry={r * 0.45} fill="url(#lfog)" />
    ))}
  </g>
);
const Defs: React.FC<{glow?: string}> = ({glow = '#F2D27A'}) => (
  <defs>
    <linearGradient id="lsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4A4528" /><stop offset="1" stopColor="#1E1C12" /></linearGradient>
    <radialGradient id="lfog" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#E8DFA0" stopOpacity={0.32} /><stop offset="1" stopColor="#E8DFA0" stopOpacity={0} /></radialGradient>
    <radialGradient id="lglow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor={glow} stopOpacity={0.55} /><stop offset="1" stopColor={glow} stopOpacity={0} /></radialGradient>
    <linearGradient id="liron" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0E1A14" /><stop offset="0.45" stopColor="#2E4A3A" /><stop offset="1" stopColor="#0A120E" /></linearGradient>
  </defs>
);

export const Pump: React.FC<{x: number; y: number; s?: number; handle?: boolean; drip?: string}> = ({x, y, s = 1, handle = true, drip}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* (0,0) = base of the pump, centred */}
    <rect x={-70} y={-580} width={140} height={580} rx={18} fill="url(#liron)" stroke="#060A08" strokeWidth={8} />
    <rect x={-88} y={-590} width={176} height={46} rx={10} fill="#22382C" stroke="#060A08" strokeWidth={8} />
    <path d="M-50 -590 Q0 -680 50 -590 Z" fill="#22382C" stroke="#060A08" strokeWidth={8} />
    <circle cx={0} cy={-682} r={18} fill="#22382C" stroke="#060A08" strokeWidth={7} />
    {[-500, -360, -180].map((yy) => <rect key={yy} x={-78} y={yy} width={156} height={20} rx={6} fill="#1B2E24" stroke="#060A08" strokeWidth={6} />)}
    <rect x={-88} y={-20} width={176} height={40} rx={8} fill="#1B2E24" stroke="#060A08" strokeWidth={8} />
    <path d="M-70 -320 L-180 -320 Q-210 -318 -210 -290 L-210 -268 L-174 -268 L-174 -280 L-70 -280 Z" fill="#22382C" stroke="#060A08" strokeWidth={8} />
    {handle
      ? <g><path d="M70 -450 L350 -580" stroke="#060A08" strokeWidth={34} strokeLinecap="round" /><path d="M70 -450 L350 -580" stroke="#2E4A3A" strokeWidth={20} strokeLinecap="round" /></g>
      : <rect x={62} y={-462} width={22} height={24} rx={4} fill="#0A120E" stroke="#060A08" strokeWidth={4} />}
    <circle cx={70} cy={-450} r={22} fill="#1B2E24" stroke="#060A08" strokeWidth={7} />
    {drip && <path d="M-192 -254 Q-210 -204 -192 -180 Q-174 -204 -192 -254 Z" fill={drip} stroke="#1E3A10" strokeWidth={4} />}
  </g>
);

// Broad Street: terraces in fog, chalk crosses, gas lamps, the pump centre-right
const BroadStreetCode: React.FC<{f: number; handle?: boolean; glow?: boolean}> = ({f, handle = true, glow}) => (
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <Defs glow={glow ? '#8BFF6A' : '#F2D27A'} />
    <rect width={1920} height={1080} fill="url(#lsky)" />
    {[[0, 180, 520], [480, 120, 420], [860, 200, 380], [1500, 150, 460]].map(([x, y, w], i) => (
      <g key={i} opacity={0.62 - i * 0.05}>
        <rect x={x} y={y} width={w} height={720} fill="#1A1A12" />
        {Array.from({length: 4}).map((_, r) => Array.from({length: 3}).map((__, c) => (
          <rect key={`${r}${c}`} x={x + 40 + c * (w / 3.3)} y={y + 70 + r * 150} width={60} height={90} fill={rnd(i * 9 + r * 3 + c) > 0.82 ? '#C9A44A' : '#0E0E08'} opacity={0.8} />
        )))}
        {/* doors with chalk crosses */}
        <rect x={x + w * 0.4} y={760} width={80} height={140} fill="#2A1E14" stroke={INK} strokeWidth={4} />
        {i % 2 === 0 && <path d={`M ${x + w * 0.4 + 20} 790 l 40 40 m 0 -40 l -40 40`} stroke="#E8E4D8" strokeWidth={6} opacity={0.8} />}
      </g>
    ))}
    <rect y={880} width={1920} height={200} fill="#1E1C14" />
    {Array.from({length: 6}).map((_, r) => Array.from({length: 22}).map((__, c) => (
      <ellipse key={`${r}-${c}`} cx={c * 92 + (r % 2) * 46} cy={895 + r * 34} rx={40} ry={13} fill="#2C2A1E" stroke="#121008" strokeWidth={3} />
    )))}
    {[220, 1760].map((x, i) => (
      <g key={i}>
        <ellipse cx={x} cy={380} rx={260} ry={260} fill="url(#lglow)" opacity={0.7 + Math.sin(f / 7 + i) * 0.05} />
        <rect x={x - 7} y={400} width={14} height={500} fill="#141410" />
        <path d={`M ${x - 34} 400 L ${x + 34} 400 L ${x + 24} 340 L ${x - 24} 340 Z`} fill="#FFE2A8" stroke={INK} strokeWidth={4} />
      </g>
    ))}
    <ellipse cx={1250} cy={560} rx={360} ry={360} fill="url(#lglow)" opacity={glow ? 1 : 0.35} />
    <Pump x={1250} y={900} s={0.95} handle={handle} />
    <Fog f={f} />
  </svg>
);

// Snow's room: candle, a desk, the big street map whose death bars build up (`bars` 0–1)
const SnowRoomCode: React.FC<{f: number; bars?: number}> = ({f, bars = 1}) => {
  const flick = 0.9 + Math.sin(f / 3) * 0.05 + Math.sin(f / 7.3) * 0.04;
  const pump = [1040, 470];
  return (
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      <defs><radialGradient id="cand" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FFD58A" stopOpacity={0.6} /><stop offset="1" stopColor="#FFD58A" stopOpacity={0} /></radialGradient></defs>
      <rect width={1920} height={1080} fill="#1E140E" />
      <rect y={0} width={1920} height={640} fill="#2A1D14" />
      {Array.from({length: 9}).map((_, i) => <rect key={i} x={120 + i * 40} y={120} width={30} height={170 + rnd(i) * 40} fill={['#5A2A1E', '#2E3A52', '#4A4A2A', '#6A4A2A'][i % 4]} stroke={INK} strokeWidth={3} />)}
      <rect x={100} y={290} width={400} height={16} fill="#3A281A" />
      {/* the map on the wall */}
      <g>
        <rect x={700} y={140} width={700} height={460} fill="#E8DCB8" stroke="#5A4228" strokeWidth={10} />
        {[[700, 300, 1400, 280], [700, 470, 1400, 500], [880, 140, 860, 600], [1180, 140, 1220, 600]].map(([a, b, c, d], i) => <line key={i} x1={a} y1={b} x2={c} y2={d} stroke="#8A7A5A" strokeWidth={14} />)}
        <circle cx={pump[0]} cy={pump[1]} r={12} fill="#1E1A12" />
        {Array.from({length: 60}).map((_, i) => {
          if (i / 60 > bars) return null;
          const a = rnd(i) * Math.PI * 2, r = 20 + Math.pow(rnd(i * 3), 1.6) * 230;
          const x = Math.max(712, Math.min(1388, pump[0] + Math.cos(a) * r)), y = Math.max(152, Math.min(588, pump[1] + Math.sin(a) * r * 0.7));
          return <rect key={i} x={x - 9} y={y - 3} width={18} height={6} fill="#141010" />;
        })}
      </g>
      {/* desk + candle */}
      <rect x={0} y={760} width={1920} height={60} fill="#3A2416" stroke={INK} strokeWidth={4} />
      <rect x={0} y={820} width={1920} height={260} fill="#24160E" />
      <ellipse cx={560} cy={700} rx={520 * flick} ry={420 * flick} fill="url(#cand)" />
      <rect x={545} y={690} width={30} height={70} fill="#F2E6C8" stroke={INK} strokeWidth={3} />
      <path d={`M 560 ${690 - 40 * flick} Q 574 668 560 690 Q 546 668 560 ${690 - 40 * flick} Z`} fill="#FFC24A" />
      <rect x={300} y={740} width={160} height={24} fill="#EDE2C4" transform="rotate(-4 380 752)" />
      {/* microscope */}
      <g transform="translate(1500 760)"><rect x={-60} y={-14} width={120} height={14} fill="#B8893A" stroke={INK} strokeWidth={3} /><rect x={-10} y={-160} width={22} height={150} fill="#C9A04A" stroke={INK} strokeWidth={3} transform="rotate(-12)" /><rect x={-36} y={-90} width={60} height={10} fill="#B8893A" /></g>
      <rect width={1920} height={1080} fill="#000" opacity={0.12} />
    </svg>
  );
};

// The Lion Brewery yard: barrels, a big gate, warm light
const BreweryCode: React.FC<{f: number}> = () => (
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <Defs />
    <rect width={1920} height={1080} fill="#3A2C1C" />
    <rect x={200} y={120} width={1520} height={240} fill="#4E3A24" stroke={INK} strokeWidth={6} />
    <text x={960} y={270} textAnchor="middle" fontFamily="Georgia, serif" fontSize={110} fill="#E8C878" stroke={INK} strokeWidth={3}>LION BREWERY</text>
    <rect y={860} width={1920} height={220} fill="#2A1E14" />
    {Array.from({length: 9}).map((_, i) => {
      const x = 120 + (i % 5) * 200 + (i > 4 ? 100 : 0), y = i > 4 ? 640 : 760;
      return (
        <g key={i}>
          <ellipse cx={x + 80} cy={y + 110} rx={80} ry={110} fill="#7A4E26" stroke={INK} strokeWidth={6} />
          {[-60, 0, 60].map((d) => <ellipse key={d} cx={x + 80} cy={y + 110 + d} rx={82} ry={10} fill="none" stroke="#2A2A2A" strokeWidth={8} />)}
        </g>
      );
    })}
    <ellipse cx={1400} cy={420} rx={600} ry={400} fill="url(#lglow)" opacity={0.6} />
  </svg>
);

// Board of Guardians: green baize table, a clock, grey daylight
const BoardRoomCode: React.FC<{f: number}> = ({f}) => (
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <rect width={1920} height={1080} fill="#3A2A1E" />
    {Array.from({length: 12}).map((_, i) => <rect key={i} x={i * 160} y={0} width={150} height={760} fill="#4A3424" stroke="#24180E" strokeWidth={6} />)}
    <rect x={1380} y={120} width={300} height={420} fill="#A8B0B0" stroke="#24180E" strokeWidth={14} />
    <line x1={1530} y1={120} x2={1530} y2={540} stroke="#24180E" strokeWidth={10} />
    <circle cx={500} cy={220} r={70} fill="#E8DFC8" stroke="#24180E" strokeWidth={10} />
    <line x1={500} y1={220} x2={500 + Math.sin(f / 300) * 50} y2={220 - Math.cos(f / 300) * 50} stroke="#111" strokeWidth={6} />
    <line x1={500} y1={220} x2={530} y2={240} stroke="#111" strokeWidth={8} />
    <rect y={760} width={1920} height={320} fill="#2A1C12" />
    <path d="M 200 720 L 1720 720 L 1820 900 L 100 900 Z" fill="#2E5A34" stroke="#0E1A10" strokeWidth={8} />
    {[380, 700, 1100, 1450].map((x, i) => <path key={i} d={`M ${x} 740 l 40 0 l 6 -50 l -52 0 Z M ${x - 16} 740 l 72 0`} fill="#141414" stroke="#000" strokeWidth={3} />)}
    <ellipse cx={1530} cy={330} rx={700} ry={500} fill="#C8D0D0" opacity={0.08} />
  </svg>
);

// 1858: the Great Stink and Bazalgette's tunnels
const SewersCode: React.FC<{f: number}> = ({f}) => (
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <rect width={1920} height={1080} fill="#2A1E16" />
    {Array.from({length: 7}).map((_, k) => {
      const r = 900 - k * 120;
      return <path key={k} d={`M ${960 - r} 1080 L ${960 - r} ${700 - r * 0.2} A ${r} ${r * 0.8} 0 0 1 ${960 + r} ${700 - r * 0.2} L ${960 + r} 1080`} fill="none" stroke={k % 2 ? '#7A4A2E' : '#8E5A36'} strokeWidth={40} opacity={1 - k * 0.1} />;
    })}
    {Array.from({length: 30}).map((_, i) => <rect key={i} x={rnd(i) * 1920} y={rnd(i * 3) * 600} width={60} height={22} fill="#6A3E24" opacity={0.5} />)}
    <rect y={960} width={1920} height={120} fill="#3A4A3A" opacity={0.8} />
    <rect y={960 + Math.sin(f / 10) * 4} width={1920} height={10} fill="#5A6A5A" opacity={0.6} />
  </svg>
);

// painted plates replace these stand-ins automatically once added (scripts/add_plate.py)
export const BroadStreet = withPlate<{f: number; handle?: boolean; glow?: boolean}>((p) => p.handle === false ? 'broadstreet-nohandle' : p.glow ? 'broadstreet-glow' : 'broadstreet', BroadStreetCode);
export const SnowRoom = withPlate<{f: number; bars?: number}>('snowroom', SnowRoomCode);
export const Brewery = withPlate<{f: number}>('brewery', BreweryCode);
export const BoardRoom = withPlate<{f: number}>('boardroom', BoardRoomCode);
export const Sewers = withPlate<{f: number}>('sewers', SewersCode);
