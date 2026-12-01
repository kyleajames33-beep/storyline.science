import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {F, loadFonts} from './fonts';
import {Corridor, Ward, Morgue} from '../scenes/sets/Vienna';
import {StrepChain, Vibrio} from '../science/Beats';

// Thumbnail mock-ups (packaging-first). Built at 1920×1080; export with --scale=0.6667 for YouTube's 1280×720.
// System (docs/research/demand.md, docs/brand/channel-names.md): one big crew face (left, looking right) + one
// historical object (right), 0–3 words in Anton, teal rim light on the crew so the channel is recognisable in a feed.

loadFonts();
const TEAL = '#3FC1B0';

const Head: React.FC<{src: string; w: number; h: number; x: number; y: number; height: number; flip?: boolean; tilt?: number}> = ({src, w, h, x, y, height, flip, tilt = 0}) => {
  const s = height / h;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w * s, height, transform: `scaleX(${flip ? -1 : 1}) rotate(${tilt}deg)`,
      filter: `drop-shadow(0 0 0 ${TEAL}) drop-shadow(10px 0 0 ${TEAL}) drop-shadow(0 0 28px rgba(63,193,176,0.55)) drop-shadow(0 18px 30px rgba(0,0,0,0.6))`}}>
      <Img src={staticFile(src)} style={{width: '100%', height: '100%'}} />
    </div>
  );
};

const Words: React.FC<{lines: {t: string; c?: string; size?: number}[]; x: number; y: number; align?: 'left' | 'right' | 'center'; rot?: number}> = ({lines, x, y, align = 'left', rot = -3}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg)`, textAlign: align, fontFamily: F.title, lineHeight: 0.9, letterSpacing: 2}}>
    {lines.map((l, i) => (
      <div key={i} style={{fontSize: l.size ?? 190, color: l.c ?? '#FFF6E2', WebkitTextStroke: '10px #120B06', paintOrder: 'stroke fill', textShadow: '0 12px 0 #120B06, 0 20px 40px rgba(0,0,0,0.7)'}}>{l.t}</div>
    ))}
  </div>
);

const Vignette: React.FC<{o?: number}> = ({o = 0.75}) => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse at 55% 50%, rgba(0,0,0,0) 35%, rgba(0,0,0,${o}) 100%)`}} />
);

const Zoom: React.FC<{x: number; y: number; z: number; children: React.ReactNode}> = ({x, y, z, children}) => (
  <AbsoluteFill style={{transform: `translate(${960 - x * z}px, ${540 - y * z}px) scale(${z})`, transformOrigin: '0 0'}}>{children}</AbsoluteFill>
);

// ---------- Ep1 A: two doors, one deadly ----------
export const ThumbEp1Doors: React.FC<{showWords?: boolean}> = ({showWords = true}) => (
  <AbsoluteFill style={{background: '#111'}}>
    <Zoom x={760} y={470} z={1.35}><Corridor f={40} /></Zoom>
    {/* Clinic 1 door bleeds red light */}
    <AbsoluteFill style={{background: 'radial-gradient(circle at 30% 66%, rgba(230,40,30,0.75) 0%, rgba(160,10,10,0.35) 18%, rgba(0,0,0,0) 34%)', mixBlendMode: 'screen'}} />
    <AbsoluteFill style={{background: 'radial-gradient(circle at 30% 66%, rgba(255,60,40,0.35) 0%, rgba(0,0,0,0) 22%)'}} />
    <Vignette o={0.6} />
    <Head src="rig/jayden-34/o.png" w={753} h={975} x={1290} y={300} height={800} flip />
    {showWords && <Words lines={[{t: "DON'T PICK", size: 130}, {t: 'DOOR 1', c: '#FF4A36', size: 200}]} x={60} y={30} rot={-4} />}
  </AbsoluteFill>
);

// ---------- Ep1 B: Beryl mortified, the morgue, villains crawling ----------
export const ThumbEp1Morgue: React.FC<{showWords?: boolean}> = ({showWords = true}) => (
  <AbsoluteFill style={{background: '#111'}}>
    <Zoom x={1100} y={520} z={1.2}><Morgue f={20} /></Zoom>
    <AbsoluteFill style={{background: 'rgba(20,10,40,0.35)'}} />
    <svg width={1920} height={1080} style={{position: 'absolute', filter: 'drop-shadow(0 0 18px rgba(170,90,255,0.7))'}}>
      <StrepChain f={30} n={9} r={34} head={() => [1240, 800]} dir={-15} seed={1} />
      <StrepChain f={44} n={7} r={28} head={() => [1420, 960]} dir={10} seed={4} />
      <StrepChain f={12} n={6} r={24} head={() => [1560, 700]} dir={-30} seed={7} />
    </svg>
    <Vignette o={0.7} />
    <Head src="rig/beryl-mort/wide.png" w={999} h={939} x={-40} y={210} height={880} />
    {showWords && <Words lines={[{t: 'THEY', size: 170}, {t: "DIDN'T", size: 170}, {t: 'WASH', c: '#B98CFF', size: 220}]} x={1180} y={30} align="right" rot={3} />}
  </AbsoluteFill>
);

// ---------- Ep1 C: the deaths board ----------
export const ThumbEp1Deaths: React.FC = () => (
  <AbsoluteFill style={{background: '#111'}}>
    <Zoom x={1100} y={460} z={1.15}><Ward f={10} deaths="1 in 10" /></Zoom>
    <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(10,14,20,0.2), rgba(10,14,20,0.55))'}} />
    <Vignette o={0.65} />
    <Head src="rig/des-34/o.png" w={909} h={645} x={-60} y={360} height={720} />
    <Words lines={[{t: '1 IN 10', c: '#FF4A36', size: 250}, {t: 'MOTHERS DIED', size: 120}]} x={830} y={60} align="right" rot={-2} />
  </AbsoluteFill>
);

// ---------- Ep2: Broad Street pump in fog ----------
const FoggyStreet: React.FC<{glow?: string}> = ({glow = '#8BFF6A'}) => (
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <defs>
      <linearGradient id="tsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3D3A22" /><stop offset="1" stopColor="#1B1A10" /></linearGradient>
      <radialGradient id="tpg" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor={glow} stopOpacity={0.55} /><stop offset="1" stopColor={glow} stopOpacity={0} /></radialGradient>
      <radialGradient id="tfog" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#E8DFA0" stopOpacity={0.35} /><stop offset="1" stopColor="#E8DFA0" stopOpacity={0} /></radialGradient>
      <linearGradient id="tiron" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0E1A14" /><stop offset="0.45" stopColor="#2E4A3A" /><stop offset="1" stopColor="#0A120E" /></linearGradient>
    </defs>
    <rect width={1920} height={1080} fill="url(#tsky)" />
    {/* terraces in fog */}
    {[[0, 180, 520], [480, 120, 420], [860, 200, 380], [1500, 150, 460]].map(([x, y, w], i) => (
      <g key={i} opacity={0.55 - i * 0.05}>
        <rect x={x} y={y} width={w} height={820} fill="#1A1A12" />
        {Array.from({length: 4}).map((_, r) => Array.from({length: 3}).map((__, c) => (
          <rect key={`${r}${c}`} x={x + 40 + c * (w / 3.3)} y={y + 70 + r * 150} width={60} height={90} fill={r === 1 && c === 2 ? '#C9A44A' : '#0E0E08'} opacity={0.8} />
        )))}
      </g>
    ))}
    {/* cobbles */}
    <rect y={840} width={1920} height={240} fill="#1E1C14" />
    {Array.from({length: 7}).map((_, r) => Array.from({length: 22}).map((__, c) => (
      <ellipse key={`${r}-${c}`} cx={c * 92 + (r % 2) * 46} cy={860 + r * 34} rx={40} ry={13} fill="#2C2A1E" stroke="#121008" strokeWidth={3} />
    )))}
    {/* pump */}
    <ellipse cx={1350} cy={560} rx={420} ry={420} fill="url(#tpg)" />
    <rect x={1280} y={300} width={140} height={580} rx={18} fill="url(#tiron)" stroke="#060A08" strokeWidth={8} />
    <rect x={1262} y={290} width={176} height={46} rx={10} fill="#22382C" stroke="#060A08" strokeWidth={8} />
    <path d="M1300 290 Q1350 200 1400 290 Z" fill="#22382C" stroke="#060A08" strokeWidth={8} />
    <circle cx={1350} cy={198} r={18} fill="#22382C" stroke="#060A08" strokeWidth={7} />
    {[380, 520, 700].map((y) => <rect key={y} x={1272} y={y} width={156} height={20} rx={6} fill="#1B2E24" stroke="#060A08" strokeWidth={6} />)}
    <rect x={1262} y={860} width={176} height={40} rx={8} fill="#1B2E24" stroke="#060A08" strokeWidth={8} />
    {/* spout */}
    <path d="M1280 560 L1170 560 Q1140 562 1140 590 L1140 612 L1176 612 L1176 600 L1280 600 Z" fill="#22382C" stroke="#060A08" strokeWidth={8} />
    {/* long handle */}
    <path d="M1420 430 L1700 300" stroke="#060A08" strokeWidth={34} strokeLinecap="round" />
    <path d="M1420 430 L1700 300" stroke="#2E4A3A" strokeWidth={20} strokeLinecap="round" />
    <circle cx={1420} cy={430} r={22} fill="#1B2E24" stroke="#060A08" strokeWidth={7} />
    {/* the drip */}
    <path d="M1158 626 Q1140 676 1158 700 Q1176 676 1158 626 Z" fill={glow} stroke="#1E3A10" strokeWidth={4} />
    <ellipse cx={1158} cy={830} rx={90} ry={16} fill={glow} opacity={0.35} />
    {/* fog banks */}
    {[[300, 700, 700], [900, 820, 600], [1700, 760, 500], [600, 380, 500]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.45} fill="url(#tfog)" />)}
  </svg>
);

export const ThumbEp2Pump: React.FC<{showWords?: boolean}> = ({showWords = true}) => (
  <AbsoluteFill style={{background: '#111'}}>
    <FoggyStreet />
    <Vignette o={0.6} />
    <Head src="rig/des-34/o.png" w={909} h={645} x={-90} y={380} height={700} />
    {showWords && <Words lines={[{t: "DON'T", size: 190}, {t: 'DRINK IT', c: '#9CFF6E', size: 190}]} x={60} y={30} rot={-3} />}
  </AbsoluteFill>
);

export const ThumbEp2Smell: React.FC<{showWords?: boolean}> = ({showWords = true}) => (
  <AbsoluteFill style={{background: '#111'}}>
    <FoggyStreet glow="#B6F06A" />
    {/* a magnified water drop under the spout, full of Vibrio */}
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      <defs><radialGradient id="drop" cx="0.4" cy="0.35" r="0.7"><stop offset="0" stopColor="#E9F8F0" stopOpacity={0.55} /><stop offset="1" stopColor="#6FA89A" stopOpacity={0.35} /></radialGradient></defs>
      <circle cx={1120} cy={760} r={250} fill="url(#drop)" stroke="#D8FFF2" strokeWidth={8} />
      {[[1040, 700, 20], [1180, 680, -30], [1110, 820, 60], [1220, 800, 150], [1010, 820, -100], [1130, 610, 100]].map(([x, y, a], i) => (
        <Vibrio key={i} x={x} y={y} s={2.1} angle={a} f={i * 7} eyes />
      ))}
      <path d="M1130 512 L1150 640" stroke="#D8FFF2" strokeWidth={6} strokeDasharray="12 10" />
    </svg>
    <Vignette o={0.6} />
    <Head src="rig/mate/alarmed.png" w={1428} h={1305} x={-150} y={250} height={860} />
    {showWords && <Words lines={[{t: "IT'S NOT", size: 160}, {t: 'THE SMELL', c: '#9CFF6E', size: 160}]} x={1060} y={40} align="right" rot={3} />}
  </AbsoluteFill>
);

export const THUMBS = [
  {id: 'ThumbEp1Doors', C: ThumbEp1Doors}, {id: 'ThumbEp1Morgue', C: ThumbEp1Morgue}, {id: 'ThumbEp1Deaths', C: ThumbEp1Deaths},
  {id: 'ThumbEp2Pump', C: ThumbEp2Pump}, {id: 'ThumbEp2Smell', C: ThumbEp2Smell},
];

// all five side by side as a contact sheet (with a small "feed size" row underneath)
export const ThumbSheet: React.FC = () => (
  <AbsoluteFill style={{background: '#0F0F0F'}}>
    {THUMBS.map(({id, C}, i) => (
      <div key={id} style={{position: 'absolute', left: 40 + (i % 3) * 620, top: 40 + Math.floor(i / 3) * 360, width: 1920, height: 1080, transform: 'scale(0.3125)', transformOrigin: '0 0', borderRadius: 30, overflow: 'hidden'}}>
        <C />
      </div>
    ))}
  </AbsoluteFill>
);
