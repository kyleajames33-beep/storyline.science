import React from 'react';
import {withPlate} from '../../scene/Plate';

// Code-drawn stand-in sets for Ep3 (Proposed: Jenner, Berkeley, Gloucestershire, 1796). One motivated light each:
// low May sun through morning mist; window light in Jenner's study; a lantern in the dairy.
const INK = '#0E0A08';
const rnd = (n: number) => { const x = Math.sin(n * 91.345 + 7.13) * 43758.5453; return x - Math.floor(x); };

// an original, simple cow (Blossom stand-in): side view facing left, (x, y) = between the hooves
export const Cow: React.FC<{x: number; y: number; s?: number; f: number; flip?: boolean}> = ({x, y, s = 1, f, flip}) => {
  const chew = Math.sin(f / 6) * 3, tail = Math.sin(f / 18) * 10;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d={`M 150 -230 Q ${190 + tail} -170 ${175 + tail} -95`} stroke={INK} strokeWidth={8} fill="none" />
      {[-120, -60, 60, 120].map((lx) => <rect key={lx} x={lx - 14} y={-110} width={28} height={110} rx={8} fill="#E8DCC4" stroke={INK} strokeWidth={6} />)}
      <ellipse cx={0} cy={-170} rx={175} ry={90} fill="#F2E8D2" stroke={INK} strokeWidth={7} />
      <path d="M -60 -230 C -20 -250 30 -220 20 -180 C 0 -150 -70 -170 -60 -230 Z" fill="#7A4A2A" />
      <path d="M 70 -200 C 110 -230 150 -200 130 -150 C 100 -130 60 -160 70 -200 Z" fill="#7A4A2A" />
      <ellipse cx={20} cy={-90} rx={30} ry={16} fill="#E8A8A0" stroke={INK} strokeWidth={4} />
      <g transform={`translate(-175 ${-190 + chew * 0.3})`}>
        <path d="M 0 -50 C -40 -60 -90 -40 -95 0 C -98 40 -60 60 -20 50 C 20 40 30 -40 0 -50 Z" fill="#F2E8D2" stroke={INK} strokeWidth={6} />
        <ellipse cx={-80} cy={30 + chew} rx={34} ry={26} fill="#E8B8A8" stroke={INK} strokeWidth={5} />
        <circle cx={-90} cy={26 + chew} r={4} fill={INK} /><circle cx={-70} cy={28 + chew} r={4} fill={INK} />
        <ellipse cx={-48} cy={-14} rx={9} ry={11} fill="#2A1A10" /><circle cx={-45} cy={-17} r={3} fill="#fff" />
        <path d="M -20 -48 l -10 -24 M 5 -44 l 14 -20" stroke="#D8C8A0" strokeWidth={9} strokeLinecap="round" />
        <ellipse cx={10} cy={-30} rx={22} ry={11} fill="#E8DCC4" stroke={INK} strokeWidth={4} transform="rotate(-20 10 -30)" />
      </g>
    </g>
  );
};

const LaneCode: React.FC<{f: number; cow?: boolean}> = ({f, cow = true}) => (
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <defs>
      <linearGradient id="bsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F4D8A8" /><stop offset="1" stopColor="#C9C8A0" /></linearGradient>
      <radialGradient id="bsun" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FFF0C8" stopOpacity={0.9} /><stop offset="1" stopColor="#FFF0C8" stopOpacity={0} /></radialGradient>
    </defs>
    <rect width={1920} height={1080} fill="url(#bsky)" />
    <ellipse cx={1600} cy={260} rx={420} ry={420} fill="url(#bsun)" />
    <path d="M -20 620 C 300 520 700 600 1000 540 C 1300 480 1600 560 1940 520 L 1940 1100 L -20 1100 Z" fill="#8EA060" />
    <path d="M -20 720 C 400 660 900 720 1300 680 C 1600 650 1800 700 1940 690 L 1940 1100 L -20 1100 Z" fill="#6E8848" />
    {/* hedgerows */}
    {Array.from({length: 18}).map((_, i) => <ellipse key={i} cx={i * 115} cy={700 + Math.sin(i) * 10} rx={90} ry={60 + rnd(i) * 30} fill={i % 2 ? '#4E6A34' : '#5A7A3A'} stroke="#2A3A1A" strokeWidth={4} />)}
    {/* the lane */}
    <path d="M 700 1100 C 820 900 900 800 980 720 L 1060 720 C 1100 820 1180 940 1360 1100 Z" fill="#C8A878" stroke="#7A5E3A" strokeWidth={5} />
    {/* gate */}
    <g stroke="#5A3E24" strokeWidth={14} strokeLinecap="round"><line x1={300} y1={900} x2={300} y2={720} /><line x1={620} y1={900} x2={620} y2={720} />{[750, 800, 850].map((y) => <line key={y} x1={300} y1={y} x2={620} y2={y} />)}<line x1={300} y1={880} x2={620} y2={740} /></g>
    {cow && <Cow x={1580} y={900} s={0.95} f={f} flip />}
    {Array.from({length: 5}).map((_, i) => <ellipse key={i} cx={(i * 500 + f * 0.4) % 2300 - 200} cy={640 + i * 30} rx={380} ry={40} fill="#FFF6E0" opacity={0.18} />)}
  </svg>
);

const StudyCode: React.FC<{f: number}> = ({f}) => (
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <defs><linearGradient id="wbeam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFF0C8" stopOpacity={0.45} /><stop offset="1" stopColor="#FFF0C8" stopOpacity={0} /></linearGradient></defs>
    <rect width={1920} height={1080} fill="#3A2A1C" />
    <rect y={760} width={1920} height={320} fill="#2A1C12" />
    {/* window + light beam */}
    <rect x={1300} y={120} width={360} height={460} fill="#E8E0C0" stroke="#24180E" strokeWidth={16} />
    <line x1={1480} y1={120} x2={1480} y2={580} stroke="#24180E" strokeWidth={10} /><line x1={1300} y1={350} x2={1660} y2={350} stroke="#24180E" strokeWidth={10} />
    <path d="M 1300 120 L 1660 120 L 1100 1080 L 500 1080 Z" fill="url(#wbeam)" />
    {/* bookshelves and jars */}
    {Array.from({length: 3}).map((_, r) => (
      <g key={r}>
        <rect x={120} y={200 + r * 170} width={620} height={14} fill="#5A3E24" />
        {Array.from({length: 14}).map((__, i) => <rect key={i} x={130 + i * 43} y={200 + r * 170 - 110 - rnd(i + r * 9) * 30} width={36} height={110 + rnd(i + r * 9) * 30} fill={['#6A2A1E', '#2E3A52', '#4A4A2A', '#7A5A2A', '#3A2A3A'][(i + r) % 5]} stroke={INK} strokeWidth={3} />)}
      </g>
    ))}
    {/* the stuffed cuckoo in its glass case (on a side table) */}
    <rect x={900} y={560} width={260} height={200} rx={8} fill="#CDE6E2" opacity={0.25} stroke="#8AA8A4" strokeWidth={5} />
    <rect x={880} y={760} width={300} height={22} fill="#5A3E24" />
    <g transform="translate(1030 700)"><ellipse rx={60} ry={30} fill="#6A6A72" stroke={INK} strokeWidth={4} /><circle cx={-55} cy={-22} r={22} fill="#7A7A82" stroke={INK} strokeWidth={4} /><path d="M -76 -22 l -20 6 l 20 4" fill="#D8A830" /><path d="M 50 0 l 60 -20 l -6 26 Z" fill="#4A4A52" /><circle cx={-60} cy={-26} r={4} fill="#E8B830" /></g>
    <rect x={0} y={760} width={1920} height={8} fill="#1A120A" />
    <rect width={1920} height={1080} fill="#000" opacity={0.08 + Math.sin(f / 40) * 0.01} />
  </svg>
);

const DairyCode: React.FC<{f: number}> = ({f}) => (
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <defs><radialGradient id="lant" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FFD58A" stopOpacity={0.55} /><stop offset="1" stopColor="#FFD58A" stopOpacity={0} /></radialGradient></defs>
    <rect width={1920} height={1080} fill="#3A2C1C" />
    {Array.from({length: 13}).map((_, i) => <rect key={i} x={i * 150} y={0} width={140} height={800} fill={i % 2 ? '#4A3622' : '#523C26'} stroke="#24180E" strokeWidth={6} />)}
    <rect y={800} width={1920} height={280} fill="#6A5A3A" />
    {Array.from({length: 40}).map((_, i) => <line key={i} x1={rnd(i) * 1920} y1={820 + rnd(i * 3) * 240} x2={rnd(i) * 1920 + 40} y2={815 + rnd(i * 3) * 240} stroke="#C8B070" strokeWidth={4} opacity={0.6} />)}
    <rect x={1060} y={500} width={700} height={20} fill="#5A3E24" stroke={INK} strokeWidth={4} />
    <Cow x={1420} y={900} s={1.05} f={f} />
    <ellipse cx={500} cy={300} rx={500 + Math.sin(f / 5) * 10} ry={420} fill="url(#lant)" />
    <rect x={485} y={260} width={30} height={60} fill="#C8A040" stroke={INK} strokeWidth={4} />
    <rect x={300} y={780} width={70} height={90} rx={8} fill="#8A8A8A" stroke={INK} strokeWidth={5} />
    <rect x={240} y={830} width={90} height={14} fill="#5A3E24" />
  </svg>
);

// a print-shop window with a satirical print in it (our own drawing, in the spirit of 1802 cartoons)
const PrintShopCode: React.FC<{f: number}> = ({f}) => (
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <rect width={1920} height={1080} fill="#2A2420" />
    <rect y={860} width={1920} height={220} fill="#3A342C" />
    <rect x={380} y={120} width={1160} height={700} fill="#4A3A2A" stroke={INK} strokeWidth={14} />
    <rect x={430} y={170} width={1060} height={600} fill="#E8DCB8" />
    <text x={960} y={240} textAnchor="middle" fontFamily="Georgia, serif" fontSize={44} fill="#3A2418" fontStyle="italic">The Wonderful Effects of the Cow Pox!</text>
    {/* little townsfolk with cows sprouting: arms, noses, ears */}
    {Array.from({length: 5}).map((_, i) => {
      const x = 560 + i * 200, y = 680;
      return (
        <g key={i}>
          <path d={`M ${x - 40} ${y} C ${x - 50} ${y - 150} ${x + 50} ${y - 150} ${x + 40} ${y} Z`} fill={['#7A4A3A', '#3A4A6A', '#6A6A3A', '#5A3A5A', '#3A5A4A'][i]} stroke={INK} strokeWidth={4} />
          <circle cx={x} cy={y - 170} r={36} fill="#EEC4A0" stroke={INK} strokeWidth={4} />
          <circle cx={x - 12} cy={y - 175} r={4} fill={INK} /><circle cx={x + 12} cy={y - 175} r={4} fill={INK} />
          <ellipse cx={x} cy={y - 150} rx={8} ry={6} fill="none" stroke={INK} strokeWidth={3} />
          {/* the sprouting calf */}
          <g transform={`translate(${x + (i % 2 ? 40 : -40)} ${y - 210 + (i % 3) * 40}) scale(${0.5 + rnd(i) * 0.3})`}>
            <ellipse rx={40} ry={26} fill="#F2E8D2" stroke={INK} strokeWidth={5} /><circle cx={-36} cy={-12} r={18} fill="#F2E8D2" stroke={INK} strokeWidth={5} />
            <path d="M -44 -28 l -6 -14 M -28 -28 l 6 -14" stroke="#B8A880" strokeWidth={5} /><ellipse cx={10} cy={-6} rx={12} ry={8} fill="#7A4A2A" />
          </g>
        </g>
      );
    })}
    <rect x={430} y={170} width={1060} height={600} fill="#FFF" opacity={0.06 + Math.sin(f / 30) * 0.02} />
  </svg>
);

// smallpox on a world map, the dots going out one by one (`out` 0–1)
export const WorldMap: React.FC<{f: number; out?: number}> = ({out = 0}) => (
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <rect width={1920} height={1080} fill="#1C2430" />
    {/* simplified continents */}
    <g fill="#4A5A4A" stroke="#2A3428" strokeWidth={5}>
      <path d="M 220 260 C 420 180 620 240 640 340 C 600 420 520 460 470 540 C 430 600 380 560 360 480 C 300 420 200 360 220 260 Z" />
      <path d="M 480 600 C 560 600 620 680 600 780 C 580 880 540 940 500 900 C 470 820 440 720 480 600 Z" />
      <path d="M 860 250 C 980 210 1080 250 1060 320 C 1020 360 940 360 880 330 Z" />
      <path d="M 880 380 C 1000 360 1080 420 1060 560 C 1040 700 980 780 940 760 C 900 680 860 560 880 380 Z" />
      <path d="M 1080 220 C 1300 160 1600 200 1680 300 C 1700 400 1560 460 1420 440 C 1300 480 1160 420 1100 360 C 1060 300 1060 260 1080 220 Z" />
      <path d="M 1480 680 C 1580 650 1680 690 1670 760 C 1640 820 1540 820 1490 780 Z" />
    </g>
    {Array.from({length: 46}).map((_, i) => {
      const pts = [[400, 360], [520, 760], [960, 290], [960, 560], [1350, 330], [1580, 740], [1250, 420], [990, 680]];
      const [cx, cy] = pts[i % pts.length];
      const x = cx + (rnd(i) - 0.5) * 140, y = cy + (rnd(i * 3) - 0.5) * 100;
      const gone = rnd(i * 7) < out;
      return <circle key={i} cx={x} cy={y} r={11} fill="#E04A3A" opacity={gone ? 0 : 0.9} />;
    })}
  </svg>
);

// painted plates replace these stand-ins automatically once added (scripts/add_plate.py)
export const Lane = withPlate<{f: number; cow?: boolean}>('lane', LaneCode);
export const Study = withPlate<{f: number}>('study', StudyCode);
export const Dairy = withPlate<{f: number}>('dairy', DairyCode);
export const PrintShop = withPlate<{f: number}>('printshop', PrintShopCode);
