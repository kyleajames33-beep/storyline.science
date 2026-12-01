import React from 'react';
import {withPlate} from '../../scene/Plate';

// Gumbowie: Des's yard. Always sunny, dusty orange (background/lighting direction). Stand-in, code-drawn,
// until a painted background plate replaces it. World units = 1920 x 1080 at camera zoom 1.
const INK = '#3A2214';

const Gum: React.FC<{x: number; y: number; s: number; tone?: string}> = ({x, y, s, tone = '#7E8A5A'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -6 0 C -4 -60 -14 -110 -2 -170 C 4 -120 10 -70 8 0 Z" fill="#E9D8BE" stroke={INK} strokeWidth={2} />
    <path d="M -2 -120 C -30 -140 -48 -150 -70 -150" stroke="#D8C2A0" strokeWidth={6} fill="none" />
    <path d="M 2 -140 C 26 -160 40 -175 64 -178" stroke="#D8C2A0" strokeWidth={6} fill="none" />
    {[[-70, -165, 52], [-20, -205, 60], [40, -195, 56], [70, -170, 44], [0, -170, 50]].map(([cx, cy, r], i) => (
      <ellipse key={i} cx={cx} cy={cy} rx={r} ry={r * 0.62} fill={tone} opacity={0.92} />
    ))}
  </g>
);

const GumbowieYardCode: React.FC<{f: number; showDoor?: boolean; doorOpen?: number; podGlow?: number; sealed?: boolean}> = ({f, showDoor = true, doorOpen = 0, podGlow = 0, sealed = false}) => {
  const shimmer = Math.sin(f / 9) * 0.5 + 0.5;
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
      <defs>
        <linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F2B871" /><stop offset="0.5" stopColor="#F7D9A4" /><stop offset="1" stopColor="#F3E0B9" />
        </linearGradient>
        <linearGradient id="gDirt" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#D49A61" /><stop offset="1" stopColor="#B87444" />
        </linearGradient>
        <linearGradient id="gIron" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#9DA3A0" /><stop offset="0.5" stopColor="#C2C3B8" /><stop offset="1" stopColor="#8E918A" />
        </linearGradient>
        <pattern id="gCorr" width="22" height="10" patternUnits="userSpaceOnUse">
          <rect width="22" height="10" fill="url(#gIron)" /><rect x="0" width="5" height="10" fill="#7E827C" opacity="0.45" /><rect x="11" width="3" height="10" fill="#EDEBDF" opacity="0.35" />
        </pattern>
        <radialGradient id="gCopper" cx="0.38" cy="0.32" r="0.75">
          <stop offset="0" stopColor="#F0B27A" /><stop offset="0.45" stopColor="#C2733F" /><stop offset="1" stopColor="#6E3A1E" />
        </radialGradient>
        <radialGradient id="gGlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#BFF3E6" stopOpacity="0.95" /><stop offset="1" stopColor="#7FD8C4" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="gCorridor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1E2830" /><stop offset="0.6" stopColor="#3A3A33" /><stop offset="1" stopColor="#2A231C" />
        </linearGradient>
      </defs>
      {/* sky, sun haze, hills */}
      <rect width={1920} height={1080} fill="url(#gSky)" />
      <circle cx={1550} cy={190} r={140} fill="#FFF1C9" opacity={0.55} />
      <path d="M0 610 C 260 560 520 590 760 575 C 1040 556 1290 600 1520 585 C 1700 575 1820 590 1920 600 L1920 700 L0 700 Z" fill="#D9A877" opacity={0.75} />
      <path d="M0 650 C 300 620 620 650 900 640 C 1200 628 1500 660 1920 645 L1920 720 L0 720 Z" fill="#C98D58" opacity={0.8} />
      <Gum x={150} y={690} s={1.05} tone="#87905E" />
      <Gum x={1780} y={680} s={0.9} />
      <Gum x={1240} y={655} s={0.55} tone="#9AA070" />
      {/* dirt yard */}
      <rect x={0} y={690} width={1920} height={390} fill="url(#gDirt)" />
      {Array.from({length: 40}).map((_, i) => {
        const x = (i * 197) % 1920, y = 720 + ((i * 89) % 340);
        return <path key={i} d={`M${x} ${y} l -6 -16 M${x + 4} ${y} l 1 -20 M${x + 8} ${y} l 7 -14`} stroke="#8E7A3E" strokeWidth={2.5} strokeLinecap="round" opacity={0.7} />;
      })}
      {/* the shed */}
      <g>
        <path d="M 330 330 L 1010 270 L 1030 300 L 340 362 Z" fill="#8B5A35" stroke={INK} strokeWidth={4} />
        <rect x={360} y={352} width={640} height={380} fill="url(#gCorr)" stroke={INK} strokeWidth={4} />
        {/* open front: dark interior + workbench */}
        <rect x={470} y={430} width={420} height={302} fill="#3B2C22" stroke={INK} strokeWidth={4} />
        <rect x={490} y={590} width={380} height={22} fill="#8C5B34" stroke={INK} strokeWidth={3} />
        <rect x={505} y={612} width={14} height={118} fill="#6E4527" /><rect x={842} y={612} width={14} height={118} fill="#6E4527" />
        <path d="M 520 520 h 60 v 40 h -60 Z M 610 540 l 30 -30 l 30 30 Z" fill="#5C4636" opacity={0.8} />
        <circle cx={760} cy={560} r={22} fill="none" stroke="#6E5A48" strokeWidth={5} />
        {/* roof beam sticking out (Beryl's perch) */}
        <rect x={980} y={300} width={170} height={20} fill="#7A4E2D" stroke={INK} strokeWidth={3} />
        {/* rust streaks */}
        {[380, 420, 930, 960].map((x, i) => <rect key={i} x={x} y={360} width={8} height={120 + i * 20} fill="#A0592C" opacity={0.35} />)}
        <rect x={360} y={728} width={640} height={10} fill="#5A3A22" opacity={0.6} />
      </g>
      {/* Mate's pod: dented copper capsule half sunk in the dirt, an old wooden door fitted as its hatch */}
      <g>
        <ellipse cx={1420} cy={770} rx={300} ry={26} fill="#6E3F22" opacity={0.35} />
        <path d="M 1150 760 C 1130 600 1230 460 1420 450 C 1610 445 1710 590 1690 760 Z" fill="url(#gCopper)" stroke={INK} strokeWidth={5} />
        <path d="M 1190 610 C 1270 590 1560 585 1660 615" stroke="#5E3018" strokeWidth={4} fill="none" opacity={0.6} />
        {Array.from({length: 11}).map((_, i) => <circle key={i} cx={1200 + i * 46} cy={604 - Math.sin((i / 10) * Math.PI) * 8} r={4.5} fill="#E8B07C" stroke={INK} strokeWidth={1.5} />)}
        <path d="M 1560 520 q 30 25 12 60" stroke="#5E3018" strokeWidth={5} fill="none" opacity={0.5} />
        {/* porthole */}
        <circle cx={1610} cy={660} r={38} fill="#2D4A47" stroke={INK} strokeWidth={5} />
        <circle cx={1610} cy={660} r={30} fill="url(#gGlow)" opacity={0.35 + shimmer * 0.25 + podGlow * 0.4} />
        {/* door frame + opening */}
        <rect x={1300} y={505} width={190} height={262} fill={sealed ? '#9A5530' : '#2B1D14'} stroke={INK} strokeWidth={5} />
        {doorOpen > 0 && (
          <g>
            <rect x={1306} y={511} width={178} height={250} fill="url(#gCorridor)" />
            {/* gaslit corridor receding */}
            <path d="M 1306 511 L 1370 590 L 1420 590 L 1484 511 Z M 1306 761 L 1370 690 L 1420 690 L 1484 761 Z" fill="#141A1E" opacity={0.6} />
            <rect x={1370} y={590} width={50} height={100} fill="#4A4232" />
            <circle cx={1342} cy={590} r={14} fill="#FFD58A" opacity={0.9} /><circle cx={1342} cy={590} r={34} fill="#FFC56A" opacity={0.25} />
            <circle cx={1450} cy={600} r={9} fill="#FFD58A" opacity={0.85} />
          </g>
        )}
        {showDoor && (
          // door swings open on its left hinge (squash in x, plus a darker edge)
          <g transform={`translate(1306 511) scale(${1 - doorOpen * 0.82} 1)`}>
            <rect x={0} y={0} width={178} height={250} fill="#B79B74" stroke={INK} strokeWidth={4} />
            {[0, 1, 2, 3].map((i) => <rect key={i} x={i * 44.5} y={0} width={44.5} height={250} fill="none" stroke="#7F6648" strokeWidth={3} />)}
            <rect x={6} y={40} width={166} height={20} fill="#A2865F" stroke="#6E5638" strokeWidth={3} />
            <rect x={6} y={190} width={166} height={20} fill="#A2865F" stroke="#6E5638" strokeWidth={3} />
            <path d="M 14 196 L 160 58" stroke="#A2865F" strokeWidth={16} /><path d="M 14 196 L 160 58" stroke="#6E5638" strokeWidth={2} />
            <rect x={-4} y={44} width={22} height={14} fill="#8C6A3A" stroke={INK} strokeWidth={2} />
            <rect x={-4} y={194} width={22} height={14} fill="#8C6A3A" stroke={INK} strokeWidth={2} transform="rotate(8 7 201)" />
            <circle cx={156} cy={128} r={7} fill="#C9A15A" stroke={INK} strokeWidth={2} />
          </g>
        )}
        {podGlow > 0 && <ellipse cx={1395} cy={640} rx={260 * podGlow} ry={200 * podGlow} fill="url(#gGlow)" opacity={0.35 * podGlow} />}
      </g>
      {/* warm light wash */}
      <rect width={1920} height={1080} fill="#FFB35C" opacity={0.06} />
    </svg>
  );
};


// on the painted yard (K2) the pod door sits at (1628, 640); this draws it open onto a cold blue corridor, plus the porthole glow
const DoorOverlay: React.FC<{f: number; open: number; glow: number}> = ({f, open, glow}) => {
  const pulse = 0.75 + Math.sin(f / 4) * 0.25;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      <defs>
        <radialGradient id="gpodg" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#7FFFE8" stopOpacity={0.9} /><stop offset="1" stopColor="#3FC1B0" stopOpacity={0} /></radialGradient>
        <linearGradient id="gcorr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0B1422" /><stop offset="0.7" stopColor="#1E3550" /><stop offset="1" stopColor="#4A78A8" /></linearGradient>
        <radialGradient id="gspill" cx="0.5" cy="0" r="1"><stop offset="0" stopColor="#7FB8FF" stopOpacity={0.55} /><stop offset="1" stopColor="#7FB8FF" stopOpacity={0} /></radialGradient>
      </defs>
      {glow > 0 && <ellipse cx={1484} cy={556} rx={95} ry={95} fill="url(#gpodg)" opacity={glow * pulse} />}
      {open > 0 && <g opacity={open}>
        <path d="M 1548 752 L 1548 600 Q 1548 535 1628 532 Q 1708 535 1708 600 L 1708 752 Z" fill="url(#gcorr)" />
        {[0, 1, 2].map((i) => <ellipse key={i} cx={1628} cy={610 + i * 26} rx={10 - i * 3} ry={8 - i * 2} fill="#FFD27A" opacity={0.9 - i * 0.25} />)}
        <path d="M 1548 752 L 1398 1080 L 1858 1080 L 1708 752 Z" fill="url(#gspill)" opacity={0.8} />
      </g>}
    </svg>
  );
};

// painted plates replace these stand-ins automatically once added (scripts/add_plate.py)
export const GumbowieYard = withPlate<{f: number; showDoor?: boolean; doorOpen?: number; podGlow?: number; sealed?: boolean}>('gumbowie', GumbowieYardCode, (p) => <DoorOverlay f={p.f} open={p.doorOpen ?? 0} glow={p.podGlow ?? 0} />);
