import React from 'react';
import {withPlate} from '../../scene/Plate';

// Vienna General Hospital, 1847, plus the 1865 asylum gates. Stand-in sets drawn in code until painted plates
// exist. Lighting direction: history is darker and dramatic, with ONE strong motivated light per scene
// (candles, gas lamps, a window). World = 1920 x 1080.
const INK = '#1A120C';

const Glow: React.FC<{x: number; y: number; r: number; c?: string; o?: number}> = ({x, y, r, c = '#FFC66E', o = 0.55}) => (
  <>
    <defs>
      <radialGradient id={`gl${x}${y}`} cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>
    </defs>
    <circle cx={x} cy={y} r={r} fill={`url(#gl${x}${y})`} />
  </>
);
const Flame: React.FC<{x: number; y: number; f: number; s?: number}> = ({x, y, f, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M 0 ${-26 - Math.sin(f / 3) * 3} C 9 -12 8 -2 0 2 C -8 -2 -9 -12 0 ${-26 - Math.sin(f / 3) * 3} Z`} fill="#FFD27A" />
    <path d="M 0 -14 C 4 -8 4 -2 0 0 C -4 -2 -4 -8 0 -14 Z" fill="#FFF4D2" />
  </g>
);
const Door: React.FC<{x: number; y: number; w: number; h: number; label?: string; c?: string}> = ({x, y, w, h, label, c = '#5A3A22'}) => (
  <g>
    <rect x={x - 12} y={y - 12} width={w + 24} height={h + 12} fill="#3B2818" stroke={INK} strokeWidth={4} />
    <rect x={x} y={y} width={w} height={h} fill={c} stroke={INK} strokeWidth={4} />
    <rect x={x + w * 0.1} y={y + h * 0.08} width={w * 0.8} height={h * 0.36} fill="none" stroke="#2C1C10" strokeWidth={4} />
    <rect x={x + w * 0.1} y={y + h * 0.52} width={w * 0.8} height={h * 0.38} fill="none" stroke="#2C1C10" strokeWidth={4} />
    <circle cx={x + w * 0.85} cy={y + h * 0.5} r={7} fill="#C9A15A" stroke={INK} strokeWidth={2} />
    {label && (
      <g>
        <rect x={x + w / 2 - 110} y={y - 70} width={220} height={46} fill="#E8D8B4" stroke={INK} strokeWidth={3} />
        <text x={x + w / 2} y={y - 37} textAnchor="middle" fontFamily="Lora, Georgia, serif" fontSize={28} letterSpacing={4} fill="#2B1A10">{label}</text>
      </g>
    )}
  </g>
);

// Corridor with the two clinic doors, gas lamps between them
const CorridorCode: React.FC<{f: number}> = ({f}) => (
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <defs>
      <linearGradient id="vwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3C4A48" /><stop offset="1" stopColor="#2A302C" /></linearGradient>
      <linearGradient id="vfloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3A2C20" /><stop offset="1" stopColor="#1C140E" /></linearGradient>
    </defs>
    <rect width={1920} height={800} fill="url(#vwall)" />
    <rect y={760} width={1920} height={320} fill="url(#vfloor)" />
    {Array.from({length: 12}).map((_, i) => <line key={i} x1={0} x2={1920} y1={800 + i * 26} y2={800 + i * 26} stroke="#120C08" strokeWidth={2} opacity={0.5} />)}
    <rect y={560} width={1920} height={200} fill="#4C3A2A" opacity={0.6} />
    <rect y={556} width={1920} height={10} fill="#6A5038" />
    <Door x={360} y={420} w={220} h={340} label="CLINIC 1" />
    <Door x={1340} y={420} w={220} h={340} label="CLINIC 2" c="#6A4A2E" />
    {[180, 960, 1740].map((x, i) => (
      <g key={i}>
        <Glow x={x} y={300} r={340} o={0.32} />
        <rect x={x - 4} y={300} width={8} height={60} fill="#2A1E14" />
        <path d={`M ${x - 26} 300 L ${x + 26} 300 L ${x + 16} 250 L ${x - 16} 250 Z`} fill="#FFE2A8" opacity={0.9} stroke={INK} strokeWidth={3} />
        <Flame x={x} y={292} f={f + i * 7} s={0.8} />
      </g>
    ))}
    <rect width={1920} height={1080} fill="#0B1418" opacity={0.18} />
  </svg>
);

// The Clinic 1 ward: a long row of beds receding, one lamp, a window of night
const WardCode: React.FC<{f: number; deaths?: string}> = ({f, deaths}) => (
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <rect width={1920} height={1080} fill="#2D3330" />
    <rect y={700} width={1920} height={380} fill="#3A2E22" />
    <path d="M 0 700 L 1920 700" stroke="#1C140E" strokeWidth={6} />
    {/* tall window, moonlight */}
    <rect x={1460} y={150} width={260} height={430} fill="#2A3E56" stroke={INK} strokeWidth={6} />
    <path d="M 1590 150 L 1590 580 M 1460 365 L 1720 365" stroke={INK} strokeWidth={6} />
    <Glow x={1590} y={420} r={500} c="#9FC3E6" o={0.18} />
    {/* beds in perspective */}
    {Array.from({length: 6}).map((_, i) => {
      const s = 1 - i * 0.13, x = 160 + i * 190, y = 760 - i * 22;
      return (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <rect x={-10} y={-120} width={14} height={170} fill="#5C5048" stroke={INK} strokeWidth={3} />
          <rect x={0} y={-40} width={300} height={60} fill="#D9D2C2" stroke={INK} strokeWidth={4} />
          <ellipse cx={50} cy={-46} rx={50} ry={18} fill="#EEE8DA" stroke={INK} strokeWidth={3} />
          <path d="M 60 -40 C 140 -70 240 -60 300 -40" fill="#CFC6B2" stroke={INK} strokeWidth={3} />
          <rect x={290} y={-90} width={14} height={140} fill="#5C5048" stroke={INK} strokeWidth={3} />
        </g>
      );
    })}
    {/* the one lamp */}
    <Glow x={420} y={520} r={420} o={0.4} />
    <rect x={400} y={540} width={40} height={60} fill="#3A2A1A" stroke={INK} strokeWidth={3} />
    <Flame x={420} y={536} f={f} />
    {deaths && (
      <g>
        <rect x={1150} y={180} width={260} height={200} fill="#1E2A22" stroke="#5A4A36" strokeWidth={10} />
        <text x={1280} y={240} textAnchor="middle" fontFamily="Lora, Georgia, serif" fontSize={30} fill="#E8E2D0">DEATHS</text>
        <text x={1280} y={320} textAnchor="middle" fontFamily="Lora, Georgia, serif" fontSize={56} fill="#E8E2D0">{deaths}</text>
      </g>
    )}
    <rect width={1920} height={1080} fill="#081014" opacity={0.15} />
  </svg>
);

// The morgue: stone, a slab under one hanging lamp, the morgue door with the good hinge
const MorgueCode: React.FC<{f: number}> = ({f}) => (
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <defs><pattern id="stone" width="160" height="80" patternUnits="userSpaceOnUse"><rect width="160" height="80" fill="#3E3E3A" /><path d="M0 0 H160 M0 40 H160 M80 0 V40 M0 40 V80 M160 40 V80" stroke="#252522" strokeWidth={4} /></pattern></defs>
    <rect width={1920} height={1080} fill="url(#stone)" />
    <rect y={760} width={1920} height={320} fill="#262420" />
    <Door x={1500} y={360} w={240} h={400} />
    <rect x={1488} y={420} width={22} height={34} fill="#C9A15A" stroke={INK} strokeWidth={3} />
    <rect x={1488} y={660} width={22} height={34} fill="#C9A15A" stroke={INK} strokeWidth={3} />
    {/* slab with a sheeted body */}
    <rect x={620} y={640} width={560} height={46} fill="#8C8A82" stroke={INK} strokeWidth={4} />
    <rect x={660} y={686} width={40} height={120} fill="#6E6C66" /><rect x={1100} y={686} width={40} height={120} fill="#6E6C66" />
    <path d="M 640 640 C 700 590 1100 590 1160 640 Z" fill="#D8D2C4" stroke={INK} strokeWidth={4} />
    {/* hanging lamp */}
    <line x1={900} y1={0} x2={900} y2={330} stroke="#1A1410" strokeWidth={4} />
    <path d="M 850 330 L 950 330 L 920 290 L 880 290 Z" fill="#4A3A28" stroke={INK} strokeWidth={3} />
    <Glow x={900} y={460} r={560} o={0.42} />
    <Flame x={900} y={348} f={f} s={0.9} />
    <rect width={1920} height={1080} fill="#06080A" opacity={0.25} />
  </svg>
);

// The grand room: senior physicians' long table, portraits, a window of grey daylight
const GrandRoomCode: React.FC<{f: number}> = () => (
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <rect width={1920} height={1080} fill="#4A2E26" />
    <rect y={0} width={1920} height={120} fill="#3A221C" />
    {[260, 760, 1260].map((x, i) => <rect key={i} x={x} y={190} width={300} height={230} fill="#2A1A14" stroke="#B48A4A" strokeWidth={12} />)}
    <rect x={1640} y={140} width={220} height={480} fill="#9AA8B0" stroke={INK} strokeWidth={6} />
    <Glow x={1750} y={420} r={700} c="#DCE6EA" o={0.22} />
    <rect y={720} width={1920} height={360} fill="#2E1C14" />
    <rect x={120} y={640} width={1680} height={60} fill="#6A3E22" stroke={INK} strokeWidth={5} />
    <rect x={120} y={700} width={1680} height={30} fill="#4A2A16" />
    {[300, 700, 1100, 1500].map((x, i) => <rect key={i} x={x} y={600} width={90} height={60} fill="#E9E2CC" stroke={INK} strokeWidth={2} transform={`rotate(${i * 7 - 10} ${x + 45} 630)`} />)}
  </svg>
);

// 1865: iron asylum gates in the rain (no music)
const AsylumGatesCode: React.FC<{f: number; close?: number}> = ({f, close = 1}) => (
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <rect width={1920} height={1080} fill="#1E2428" />
    <rect y={700} width={1920} height={380} fill="#15191B" />
    <path d="M 0 700 L 1920 700" stroke="#0B0D0E" strokeWidth={5} />
    <rect x={560} y={240} width={70} height={520} fill="#2A2E30" stroke={INK} strokeWidth={4} />
    <rect x={1290} y={240} width={70} height={520} fill="#2A2E30" stroke={INK} strokeWidth={4} />
    {[0, 1].map((side) => (
      <g key={side} transform={`translate(${side ? 1290 : 630} 280) scale(${side ? -1 : 1} 1) rotate(${(1 - close) * 30 * (side ? 1 : 1)} 0 0)`}>
        <rect x={0} y={0} width={330} height={480} fill="none" />
        {Array.from({length: 9}).map((_, i) => <rect key={i} x={10 + i * 36} y={20 - Math.sin((i / 8) * Math.PI) * 40} width={10} height={460 + Math.sin((i / 8) * Math.PI) * 40} fill="#101214" />)}
        <rect x={0} y={120} width={330} height={12} fill="#101214" /><rect x={0} y={380} width={330} height={12} fill="#101214" />
      </g>
    ))}
    {Array.from({length: 140}).map((_, i) => {
      const x = (i * 137 + f * 9) % 1980 - 30, y = ((i * 71 + f * 38) % 1180) - 100;
      return <line key={i} x1={x} y1={y} x2={x - 8} y2={y + 34} stroke="#9FB0B8" strokeWidth={2} opacity={0.35} />;
    })}
  </svg>
);

// Gumbowie dunny (stinger): outdoor toilet with a creaky door, little tin sink beside it, late afternoon
const DunnyCode: React.FC<{f: number; doorOpen?: number}> = ({f, doorOpen = 0}) => (
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <defs><linearGradient id="dsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F0A65E" /><stop offset="1" stopColor="#F6D7A2" /></linearGradient></defs>
    <rect width={1920} height={1080} fill="url(#dsky)" />
    <rect y={720} width={1920} height={360} fill="#C2804A" />
    <circle cx={1600} cy={260} r={120} fill="#FFE6B0" opacity={0.6} />
    {/* the dunny */}
    <path d="M 700 330 L 1060 300 L 1080 330 L 700 360 Z" fill="#8B5A35" stroke={INK} strokeWidth={4} />
    <rect x={720} y={350} width={340} height={400} fill="#A7A9A2" stroke={INK} strokeWidth={4} />
    {Array.from({length: 15}).map((_, i) => <rect key={i} x={724 + i * 22} y={352} width={6} height={396} fill="#8E918A" />)}
    <rect x={790} y={400} width={200} height={350} fill="#2A1A10" />
    <g transform={`translate(790 400) scale(${1 - doorOpen * 0.85} 1)`}>
      <rect x={0} y={0} width={200} height={350} fill="#9A7A52" stroke={INK} strokeWidth={4} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={i * 50} y={0} width={50} height={350} fill="none" stroke="#6E5638" strokeWidth={3} />)}
      <path d="M 90 40 l 20 0 l -10 18 Z" fill="#3A2A1A" />
      <rect x={-6} y={50} width={24} height={14} fill="#8C6A3A" stroke={INK} strokeWidth={2} />
      <rect x={-6} y={290} width={24} height={14} fill="#8C6A3A" stroke={INK} strokeWidth={2} />
    </g>
    {/* tin sink + tap on a post */}
    <rect x={1160} y={560} width={14} height={190} fill="#6E4A2A" />
    <path d="M 1110 560 L 1230 560 L 1214 600 L 1126 600 Z" fill="#B9BDB8" stroke={INK} strokeWidth={4} />
    <path d="M 1166 520 L 1166 548 L 1186 548" stroke="#8E918A" strokeWidth={10} fill="none" strokeLinecap="round" />
    <circle cx={1166} cy={516} r={9} fill="#C24A3A" stroke={INK} strokeWidth={2} />
    <rect width={1920} height={1080} fill="#FFB35C" opacity={0.07} />
  </svg>
);


// painted plates replace these stand-ins automatically once added (scripts/add_plate.py)
export const Corridor = withPlate<{f: number}>('corridor', CorridorCode);
export const Ward = withPlate<{f: number; deaths?: string}>((p) => (p.f ?? 0) >= 0 ? 'ward' : null, WardCode, (p) => p.deaths ? <div style={{position: 'absolute', right: 140, top: 150, fontFamily: '"Lora Italic", Georgia, serif', fontSize: 40, color: '#F4F0E0', textShadow: '0 0 6px rgba(255,255,255,0.4)'}}>Deaths: {p.deaths}</div> : null);
export const Morgue = withPlate<{f: number}>('morgue', MorgueCode);
export const GrandRoom = withPlate<{f: number}>('grandroom', GrandRoomCode);
export const AsylumGates = withPlate<{f: number; close?: number}>('gates', AsylumGatesCode);
export const Dunny = withPlate<{f: number; doorOpen?: number}>('dunny', DunnyCode);
export const SETS: Record<string, React.FC<{f: number}>> = {corridor: Corridor, ward: Ward, morgue: Morgue, grand: GrandRoom, gates: AsylumGates, dunny: Dunny};
