import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, Easing} from 'remotion';
import {C, FONT} from './style';
import {Mouse, MouseProps, FEET, handPos} from './Mouse';

const W = 1080;
const H = 1920;
const FPS = 30;
const ease = Easing.bezier(0.45, 0, 0.2, 1);
const easeIn = Easing.bezier(0.5, 0, 0.9, 0.6);
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const L = (f: number, i: number[], o: number[], e?: (t: number) => number) => interpolate(f, i, o, e ? {...cl, easing: e} : cl);

// ---------- staging constants (world coords) ----------
export const SHOTS = [0, 120, 270, 420, 600, 780, 930, 1080, 1230];
const MS = 0.6; // mouse scale in world
const F = FEET * MS;
const SHELF_Y = 560;
const BENCH_Y = 1350;
const ROPE_X = 560;
const DISH = {x: 820, y: 1338, s: 0.55};
const PILE_X = 330;

// ---------- defs ----------
const Defs: React.FC<{seed: number; frame: number}> = ({seed, frame}) => (
  <defs>
    <filter id="boil" x="-20%" y="-20%" width="140%" height="140%">
      <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves={2} seed={seed} />
      <feDisplacementMap in="SourceGraphic" scale={4.5} />
    </filter>
    <filter id="grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={frame} />
      <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.9 0" />
    </filter>
    <filter id="soft" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation={30} />
    </filter>
    <filter id="paper" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.012 0.04" numOctaves={3} seed={3} />
      <feColorMatrix values="0 0 0 0 0.05  0 0 0 0 0.07  0 0 0 0 0.15  0 0 0 0.55 0" />
    </filter>
    <pattern id="halftone" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <circle cx={7} cy={7} r={3} fill={C.ink} opacity={0.55} />
    </pattern>
    <pattern id="hatch" width={12} height={12} patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
      <line x1={0} y1={0} x2={0} y2={12} stroke={C.ink} strokeWidth={2.5} opacity={0.5} />
    </pattern>
    <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={C.night} />
      <stop offset="0.7" stopColor={C.wall} />
      <stop offset="1" stopColor={C.wallLit} />
    </linearGradient>
    <linearGradient id="cone" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={C.lampHot} stopOpacity={0.6} />
      <stop offset="1" stopColor={C.lamp} stopOpacity={0.05} />
    </linearGradient>
    <radialGradient id="warm">
      <stop offset="0" stopColor={C.lamp} stopOpacity={0.55} />
      <stop offset="1" stopColor={C.lamp} stopOpacity={0} />
    </radialGradient>
    <radialGradient id="moonGlow">
      <stop offset="0" stopColor="#9DB6D8" stopOpacity={0.5} />
      <stop offset="1" stopColor="#9DB6D8" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="dishGlow">
      <stop offset="0" stopColor={C.lampHot} stopOpacity={0.75} />
      <stop offset="1" stopColor={C.lamp} stopOpacity={0} />
    </radialGradient>
    <radialGradient id="vignette" cx="0.5" cy="0.5" r="0.75">
      <stop offset="0.5" stopColor={C.night} stopOpacity={0} />
      <stop offset="1" stopColor={C.night} stopOpacity={0.85} />
    </radialGradient>
    <radialGradient id="spot" cx="0.5" cy="0.42" r="0.5">
      <stop offset="0" stopColor="black" stopOpacity={0} />
      <stop offset="0.35" stopColor="black" stopOpacity={0} />
      <stop offset="0.75" stopColor="black" stopOpacity={0.92} />
    </radialGradient>
    <linearGradient id="doorLight" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor={C.lampHot} stopOpacity={0.95} />
      <stop offset="1" stopColor={C.lamp} stopOpacity={0.5} />
    </linearGradient>
  </defs>
);

// ---------- props ----------
const PetriDish: React.FC<{fade?: number; pulse?: number; glow?: boolean}> = ({fade = 0, pulse = 0, glow = true}) => {
  const mould = {x: -70, y: -4};
  const colonies: [number, number, number, number][] = [];
  for (let i = 0; i < 90; i++) {
    const a = i * 2.399;
    const r = Math.sqrt((i + 0.5) / 90);
    const x = Math.cos(a) * r * 200;
    const y = Math.sin(a) * r * 64;
    const d = Math.hypot(x - mould.x, (y - mould.y) * 3);
    if (d < 110) continue;
    // colonies close to the mould die as fade → 1
    const dying = d < 175 ? fade : 0;
    colonies.push([x, y, 5 + ((i * 7) % 5), dying]);
  }
  const zone = 115 + 55 * fade;
  return (
    <g>
      {glow && <ellipse cx={0} cy={10} rx={320} ry={130} fill="url(#dishGlow)" />}
      <path d="M -230 0 L -230 38 A 230 80 0 0 0 230 38 L 230 0" fill={C.cream} opacity={0.35} stroke={C.ink} strokeWidth={6} />
      <ellipse cx={0} cy={0} rx={220} ry={74} fill={C.agar} />
      <ellipse cx={-30} cy={14} rx={200} ry={60} fill={C.agarDark} opacity={0.45} />
      <ellipse cx={mould.x} cy={mould.y} rx={zone} ry={zone * 0.34} fill="#F6DB8F" />
      {pulse > 0 && (
        <ellipse cx={mould.x} cy={mould.y} rx={zone + pulse * 40} ry={(zone + pulse * 40) * 0.34} fill="none" stroke={C.mould} strokeWidth={6} opacity={1 - pulse} />
      )}
      {colonies.map(([x, y, r, dying], i) => (
        <ellipse
          key={i}
          cx={x}
          cy={y}
          rx={r * (1 - dying * 0.6)}
          ry={r * 0.45 * (1 - dying * 0.6)}
          fill={dying > 0.5 ? '#D9C08A' : C.cream}
          stroke={C.agarDark}
          strokeWidth={1.5}
          opacity={1 - dying * 0.9}
        />
      ))}
      {[
        [0, 0, 46],
        [-30, -8, 26],
        [28, -6, 24],
        [10, 10, 28],
        [-20, 12, 22],
      ].map(([x, y, r], i) => (
        <g key={i}>
          <ellipse cx={mould.x + x} cy={mould.y + y} rx={r} ry={r * 0.42} fill={i === 0 ? C.mouldDark : C.mould} stroke={C.ink} strokeWidth={3} />
          <ellipse cx={mould.x + x - 4} cy={mould.y + y - 3} rx={r * 0.5} ry={r * 0.15} fill="#A8D08D" opacity={0.7} />
        </g>
      ))}
      {/* fuzzy hairs */}
      {Array.from({length: 16}).map((_, i) => {
        const a = (i / 16) * Math.PI * 2;
        const x = mould.x + Math.cos(a) * 52;
        const y = mould.y + Math.sin(a) * 20;
        return <line key={i} x1={x} y1={y} x2={x + Math.cos(a) * 9} y2={y + Math.sin(a) * 4 - 5} stroke={C.mouldDark} strokeWidth={3} strokeLinecap="round" />;
      })}
      <ellipse cx={0} cy={0} rx={230} ry={80} fill="none" stroke={C.ink} strokeWidth={7} />
      <path d="M 60 -74 A 230 80 0 0 1 200 -40" stroke="white" strokeWidth={6} opacity={0.8} fill="none" strokeLinecap="round" />
    </g>
  );
};

const PlainDish: React.FC<{dx: number; dy: number; r: number}> = ({dx, dy, r}) => (
  <g transform={`translate(${dx} ${dy}) rotate(${r})`}>
    <path d="M -230 0 L -230 34 A 230 80 0 0 0 230 34 L 230 0" fill="#B8C7CF" stroke={C.ink} strokeWidth={7} />
    <ellipse cx={0} cy={0} rx={230} ry={80} fill="#DCE6EA" stroke={C.ink} strokeWidth={7} />
    <ellipse cx={-20} cy={6} rx={170} ry={52} fill={C.agar} opacity={0.6} />
    <path d="M 40 -70 A 230 80 0 0 1 190 -42" stroke="white" strokeWidth={6} opacity={0.8} fill="none" />
  </g>
);

const Flask: React.FC<{x: number; y: number; s: number; fill: string; rot?: number}> = ({x, y, s, fill, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot} 0 52) scale(${s})`}>
    <path d="M -18 -90 L -18 -30 L -60 40 Q -66 52 -52 52 L 52 52 Q 66 52 60 40 L 18 -30 L 18 -90 Z" fill={C.tealDark} stroke={C.ink} strokeWidth={6} />
    <path d="M -45 18 L 45 18 L 60 40 Q 66 52 52 52 L -52 52 Q -66 52 -60 40 Z" fill={fill} opacity={0.85} />
    <circle cx={-14} cy={34} r={6} fill="white" opacity={0.5} />
    <path d="M 8 -80 L 8 -34 L 30 6" stroke="white" strokeWidth={5} opacity={0.35} fill="none" />
    <rect x={-24} y={-100} width={48} height={14} rx={5} fill={C.teal} stroke={C.ink} strokeWidth={5} />
  </g>
);

// ---------- world ----------
type WorldState = {
  frame: number;
  mouse: MouseProps;
  mx: number;
  my: number;
  mrot: number;
  squash: number;
  surfaceY: number;
  door: number;
  shadowScale: number;
  dishOnBench: boolean;
  fade: number;
  pulse: number;
  flaskRot: number;
  rope: boolean;
};

const World: React.FC<WorldState> = (s) => {
  const {frame} = s;
  const flicker = 0.9 + 0.1 * Math.sin(frame * 0.7) * Math.sin(frame * 0.23);
  return (
    <g>
      {/* wall */}
      <rect x={-500} y={-500} width={W + 1000} height={H + 1000} fill="url(#wallGrad)" />
      <rect x={-500} y={-500} width={W + 1000} height={H + 1000} filter="url(#paper)" />
      {Array.from({length: 16}).map((_, i) => (
        <line key={i} x1={-500} x2={W + 500} y1={i * 120 - 100} y2={i * 120 - 100} stroke={C.night} strokeWidth={3} opacity={0.45} />
      ))}
      {/* wainscot */}
      <rect x={-500} y={1000} width={W + 1000} height={360} fill={C.tealDark} opacity={0.55} />
      <rect x={-500} y={995} width={W + 1000} height={14} fill={C.teal} stroke={C.ink} strokeWidth={5} />

      {/* window, moon, rain */}
      <ellipse cx={330} cy={430} rx={360} ry={380} fill="url(#moonGlow)" />
      <g filter="url(#boil)">
        <rect x={110} y={220} width={380} height={480} fill="#101C35" stroke={C.ink} strokeWidth={10} />
        <circle cx={360} cy={340} r={62} fill={C.cream} />
        <circle cx={340} cy={330} r={12} fill="#D9C9AE" />
        <circle cx={378} cy={362} r={8} fill="#D9C9AE" />
        {/* rooftops */}
        <path d="M 110 620 L 170 560 L 230 620 L 250 590 L 330 590 L 330 640 L 400 640 L 420 600 L 490 600 L 490 700 L 110 700 Z" fill="#070D1C" />
        <rect x={190} y={540} width={16} height={40} fill="#070D1C" />
        <rect x={350} y={610} width={14} height={14} fill={C.lamp} opacity={0.8} />
      </g>
      <clipPath id="win">
        <rect x={110} y={220} width={380} height={480} />
      </clipPath>
      <g clipPath="url(#win)">
        {Array.from({length: 46}).map((_, i) => {
          const x = ((i * 97) % 390) + 100;
          const y = ((frame * 26 + i * 137) % 580) + 170;
          return <line key={i} x1={x} y1={y} x2={x - 8} y2={y + 46} stroke="#B8CCE8" strokeWidth={3} opacity={0.45} />;
        })}
      </g>
      <g filter="url(#boil)">
        <path d="M 300 220 V 700 M 110 460 H 490" stroke={C.ink} strokeWidth={14} />
        <rect x={90} y={700} width={420} height={30} fill={C.woodTop} stroke={C.ink} strokeWidth={8} />
      </g>
      <path d="M 110 220 L 490 220 L 800 1350 L 260 1350 Z" fill="#9DB6D8" opacity={0.05} />

      {/* clock + notes */}
      <g filter="url(#boil)">
        <circle cx={590} cy={300} r={62} fill={C.cream} stroke={C.ink} strokeWidth={9} />
        <circle cx={590} cy={300} r={50} fill="none" stroke={C.ink} strokeWidth={2} strokeDasharray="3 23" />
        <line x1={590} y1={300} x2={590 + 26 * Math.cos(-1.9)} y2={300 + 26 * Math.sin(-1.9)} stroke={C.ink} strokeWidth={7} strokeLinecap="round" />
        <line x1={590} y1={300} x2={590 + 42 * Math.cos(frame * 0.03 - 1.2)} y2={300 + 42 * Math.sin(frame * 0.03 - 1.2)} stroke={C.ink} strokeWidth={4} strokeLinecap="round" />
        <rect x={545} y={410} width={80} height={96} fill={C.cream} stroke={C.ink} strokeWidth={5} transform="rotate(-6 585 458)" />
        <path d="M 560 440 h 46 M 558 456 h 40 M 560 472 h 44" stroke={C.ink} strokeWidth={3} opacity={0.6} transform="rotate(-6 585 458)" />
        <circle cx={582} cy={416} r={7} fill={C.red} stroke={C.ink} strokeWidth={3} />
      </g>

      {/* shelf + flasks */}
      <g filter="url(#boil)">
        <rect x={690} y={SHELF_Y} width={420} height={28} fill={C.woodTop} stroke={C.ink} strokeWidth={8} />
        <path d="M 720 588 L 760 640 M 1060 588 L 1020 640" stroke={C.ink} strokeWidth={10} />
        <Flask x={1060} y={SHELF_Y - 37} s={0.62} fill={C.red} />
        <Flask x={860} y={SHELF_Y - 42} s={0.8} fill={C.mould} rot={s.flaskRot} />
        <rect x={960} y={SHELF_Y - 70} width={40} height={70} rx={8} fill={C.teal} stroke={C.ink} strokeWidth={6} />
        <rect x={955} y={SHELF_Y - 84} width={50} height={18} rx={6} fill={C.lamp} stroke={C.ink} strokeWidth={5} />
      </g>

      {/* door light + Fleming's shadow */}
      {s.door > 0 && (
        <g opacity={s.door}>
          <path d={`M -150 200 L ${-150 + 1300 * s.door} 120 L ${-150 + 1300 * s.door} 1500 L -150 1400 Z`} fill="url(#doorLight)" />
          <g transform={`translate(520 1250) scale(${s.shadowScale})`} fill={C.night} opacity={0.93} filter="url(#boil)">
            <ellipse cx={0} cy={-560} rx={95} ry={110} />
            <rect x={-150} y={-660} width={300} height={34} rx={14} />
            <path d="M -90 -650 Q -90 -760 0 -760 Q 90 -760 90 -650 Z" />
            <path d="M -260 -380 Q -240 -470 -60 -470 L 60 -470 Q 240 -470 260 -380 L 300 200 L -300 200 Z" />
            <path d="M 250 -360 L 380 -120 L 340 -100 L 230 -300 Z" />
          </g>
        </g>
      )}

      {/* rope */}
      {s.rope && (
        <g>
          <path d={`M ${ROPE_X} -600 L ${ROPE_X} ${BENCH_Y - 10}`} stroke={C.ink} strokeWidth={10} />
          <path d={`M ${ROPE_X} -600 L ${ROPE_X} ${BENCH_Y - 10}`} stroke={C.agarDark} strokeWidth={4} strokeDasharray="9 7" />
          <ellipse cx={ROPE_X} cy={BENCH_Y - 8} rx={22} ry={8} fill={C.agarDark} stroke={C.ink} strokeWidth={4} />
        </g>
      )}

      {/* bench */}
      <g filter="url(#boil)">
        <rect x={-300} y={BENCH_Y + 30} width={W + 600} height={700} fill={C.wood} />
        <rect x={-300} y={BENCH_Y + 30} width={W + 600} height={700} fill="url(#hatch)" opacity={0.35} />
        <rect x={-300} y={BENCH_Y} width={W + 600} height={60} fill={C.woodTop} stroke={C.ink} strokeWidth={8} />
        <rect x={-300} y={BENCH_Y + 60} width={W + 600} height={40} fill="url(#halftone)" opacity={0.6} />
      </g>

      {/* microscope */}
      <g filter="url(#boil)" transform={`translate(120 ${BENCH_Y})`}>
        <rect x={-60} y={-20} width={120} height={22} rx={6} fill={C.teal} stroke={C.ink} strokeWidth={6} />
        <path d="M 20 -20 Q 60 -120 10 -190" stroke={C.ink} strokeWidth={30} fill="none" strokeLinecap="round" />
        <path d="M 20 -20 Q 60 -120 10 -190" stroke={C.teal} strokeWidth={18} fill="none" strokeLinecap="round" />
        <rect x={-36} y={-250} width={34} height={130} rx={8} fill={C.cream} stroke={C.ink} strokeWidth={6} transform="rotate(-25 -19 -185)" />
        <rect x={-50} y={-90} width={80} height={14} fill={C.teal} stroke={C.ink} strokeWidth={5} />
      </g>

      {/* dirty dish pile */}
      <g filter="url(#boil)" transform={`translate(${PILE_X} ${BENCH_Y - 6}) scale(0.5)`}>
        <PlainDish dx={0} dy={0} r={0} />
        <PlainDish dx={-14} dy={-46} r={-4} />
        <PlainDish dx={10} dy={-92} r={5} />
        <PlainDish dx={-6} dy={-140} r={-8} />
        <PlainDish dx={20} dy={-184} r={10} />
      </g>

      {/* lamp */}
      <path d="M 905 930 L 660 1360 L 990 1375 Z" fill="url(#cone)" opacity={flicker} />
      <ellipse cx={DISH.x} cy={DISH.y + 10} rx={260} ry={90} fill="url(#warm)" opacity={flicker} />
      <g filter="url(#boil)">
        <path d="M 1020 1360 L 1020 1300 L 1070 1040 L 950 900" stroke={C.ink} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 1020 1300 L 1070 1040 L 950 900" stroke={C.teal} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={1070} cy={1040} r={14} fill={C.teal} stroke={C.ink} strokeWidth={6} />
        <path d="M 980 840 L 860 980 Q 900 1010 950 970 L 1030 880 Z" fill={C.red} stroke={C.ink} strokeWidth={7} />
        <path d="M 990 852 L 900 958" stroke={C.cream} strokeWidth={6} opacity={0.4} />
        <ellipse cx={905} cy={975} rx={46} ry={18} fill={C.lampHot} transform="rotate(-40 905 975)" />
        <rect x={970} y={BENCH_Y} width={110} height={26} rx={8} fill={C.teal} stroke={C.ink} strokeWidth={7} />
      </g>

      {/* mouse cast shadow */}
      <ellipse
        cx={s.mx}
        cy={s.surfaceY + 4}
        rx={70 * (1 + s.squash * 0.6)}
        ry={12}
        fill={C.ink}
        opacity={L(s.surfaceY - (s.my + F), [0, 600], [0.45, 0.08])}
      />

      {/* dish on bench (before Pip picks it up) */}
      {s.dishOnBench && (
        <g transform={`translate(${DISH.x} ${DISH.y}) scale(${DISH.s})`} filter="url(#boil)">
          <PetriDish fade={s.fade} pulse={s.pulse} />
        </g>
      )}

      {/* Pip */}
      <g transform={`translate(${s.mx} ${s.my + F}) rotate(${s.mrot}) scale(${MS * (1 + s.squash * 0.6)} ${MS * (1 - s.squash)}) translate(0 ${-FEET})`}>
        <Mouse {...s.mouse} />
      </g>
    </g>
  );
};

// ---------- captions ----------
type Cap = {t: string; a: number; b: number; y: number; size?: number; color?: string};
const CAPS: Cap[] = [
  {t: 'THIS MOUSE IS\nABOUT TO STEAL\nTHE MOST\nIMPORTANT DISH\nIN HISTORY.', a: 26, b: 118, y: 1330, size: 80},
  {t: "FLEMING'S BEEN\nON HOLIDAY…\nAND LEFT HIS\nLAB A MESS.", a: 134, b: 268, y: 1530, size: 78},
  {t: 'PIP HAS ONE JOB:\nGRAB A DISH\nAND GET OUT.', a: 276, b: 418, y: 1450, size: 84},
  {t: 'BUT ONE DISH\nIS… WEIRD.', a: 498, b: 548, y: 1580, size: 88},
  {t: 'SOMETHING FUZZY\nIS GROWING\nON IT.', a: 552, b: 598, y: 1560, size: 84},
  {t: 'MOULD.', a: 606, b: 662, y: 300, size: 120, color: '#A8D08D'},
  {t: 'AND ALL AROUND IT,\nTHE BACTERIA\nARE DEAD.', a: 668, b: 778, y: 250, size: 80},
  {t: "PIP DOESN'T\nKNOW IT YET…", a: 786, b: 852, y: 260, size: 86},
  {t: 'THIS MOULD WILL\nSAVE MILLIONS\nOF LIVES.', a: 858, b: 928, y: 240, size: 86, color: '#A8D08D'},
  {t: 'THEN THE DOOR\nOPENS.', a: 944, b: 1010, y: 1600, size: 90},
  {t: 'FLEMING\nIS BACK.', a: 1014, b: 1078, y: 1600, size: 110, color: C.lampHot},
  {t: 'DOES PIP\nGET AWAY?', a: 1096, b: 1230, y: 1580, size: 104},
];

const Caption: React.FC<{c: Cap; frame: number}> = ({c, frame}) => {
  if (frame < c.a || frame > c.b) return null;
  const size = c.size ?? 84;
  const lines = c.t.split('\n');
  const out = c.b >= 1229 ? 1 : L(frame, [c.b - 5, c.b], [1, 0]);
  return (
    <g>
      {lines.map((l, i) => {
        // each line pops in slightly after the last
        const p = spring({frame: frame - c.a - i * 3, fps: FPS, config: {damping: 11, stiffness: 190}});
        return (
          <g key={i} transform={`translate(${W / 2} ${c.y + i * size * 1.06}) scale(${0.5 + 0.5 * p}) rotate(${(1 - p) * -4})`} opacity={Math.min(p * 1.4, out)}>
            <text
              textAnchor="middle"
              fontFamily={FONT}
              fontSize={size}
              fill={c.color ?? C.cream}
              stroke={C.ink}
              strokeWidth={size * 0.17}
              paintOrder="stroke"
              strokeLinejoin="round"
            >
              {l}
            </text>
          </g>
        );
      })}
    </g>
  );
};

// ---------- animation state ----------
const walkLegs = (f: number, a: number, b: number) => {
  if (f < a || f > b) return {l: 0, r: 0, bob: 0, arm: 0};
  const ph = (f - a) * 0.55;
  return {l: Math.sin(ph) * 0.9, r: -Math.sin(ph) * 0.9, bob: -Math.abs(Math.sin(ph)) * 16, arm: Math.sin(ph) * 25};
};

const state = (f: number) => {
  const blinkPh = f % 83;
  const blink = blinkPh < 5 ? 1 - Math.abs(blinkPh - 2.5) / 2.5 : 0;
  const m: MouseProps = {id: 'pip', blink, maskFlap: Math.sin(f / 5), armL: 25, armR: 25, pupil: [0, 2], mouth: 'smirk'};
  let mx = 1030;
  let my = SHELF_Y - F;
  let surfaceY = SHELF_Y;
  let mrot = 0;
  let squash = 0;
  let flaskRot = 0;
  let dishOnBench = true;
  let rope = false;

  if (f < 420) {
    // ---- on the shelf ----
    const breathe = Math.sin(f / 9) * 0.02;
    squash = f < 280 ? 0.12 + breathe : 0;
    if (f < 120) {
      m.pupil = [L(f, [30, 60, 90], [0, -10, 10]), 0];
      m.mouth = f > 70 ? 'smirk' : 'grit';
    } else if (f < 280) {
      m.pupil = [Math.sin(f / 15) * 9, 3];
      m.armL = 30 + Math.sin(f / 8) * 6;
      m.armR = 30;
    }
    mx = L(f, [280, 325], [1030, 900]);
    if (f >= 375) mx = L(f, [375, 412], [900, 740]);
    const w1 = walkLegs(f, 280, 325);
    const w2 = walkLegs(f, 375, 412);
    const w = f < 350 ? w1 : w2;
    m.legL = w.l;
    m.legR = w.r;
    my += w.bob;
    if (f >= 280 && f < 325) {
      m.armL = 40 + w.arm;
      m.armR = 40 - w.arm;
      m.pupil = [-8, 2];
    }
    // flask bump + catch
    if (f >= 322 && f < 380) {
      const t = f - 322;
      flaskRot = -16 * Math.sin(t / 2.6) * Math.exp(-Math.max(0, t - 12) / 4) * (t < 14 ? 1 : 1);
      if (f > 336) flaskRot *= L(f, [336, 344], [1, 0]);
      m.armL = L(f, [326, 334], [40, 30], ease);
      m.eye = L(f, [323, 328, 360, 372], [1, 1.55, 1.55, 1]);
      m.mouth = f < 345 ? 'O' : 'grit';
      m.pupil = [-12, 4];
      m.sweat = L(f, [345, 375], [0, 1]);
      squash = f < 335 ? -0.06 : 0;
    }
    if (f >= 375) {
      m.armL = 40 + w2.arm;
      m.armR = 40 - w2.arm;
      m.mouth = 'smirk';
      m.pupil = [-8, 2];
    }
  } else {
    // ---- rope + bench ----
    rope = true;
    mx = ROPE_X - 44;
    surfaceY = BENCH_Y;
    const slide = L(f, [428, 470], [0, 1], easeIn);
    my = L(slide, [0, 1], [SHELF_Y - F, BENCH_Y - F]);
    if (f < 476) {
      m.armR = 175;
      m.armL = L(f, [420, 440], [40, 150]);
      m.legL = 0.5;
      m.legR = -0.3;
      m.mouth = f < 450 ? 'grit' : 'O';
      m.eye = f > 450 ? 1.3 : 1;
      m.pupil = [0, 10];
      mrot = Math.sin(f / 4) * 3 * (1 - slide);
      squash = -0.12 * slide; // stretch while falling
    } else {
      const t = f - 472;
      squash = 0.38 * Math.exp(-t / 6) * Math.cos(t / 2.2);
      m.armR = L(f, [476, 488], [175, 25], ease);
      m.armL = L(f, [476, 488], [150, 30], ease);
      m.pupil = f < 560 ? [-12, 4] : [12, 5];
      m.eye = L(f, [565, 575], [1, 1.25]);
      m.mouth = f > 565 ? 'O' : 'smirk';
    }
    if (f >= 600 && f < 780) {
      m.pupil = [12, 7];
      m.eye = L(f, [690, 700], [1.2, 1.6]);
      m.mouth = 'O';
      m.earPerk = L(f, [690, 705], [0, 1]);
    }
    if (f >= 780) {
      // walk to the dish, crouch, strain, lift
      mx = L(f, [780, 812], [mx, DISH.x]);
      const w = walkLegs(f, 780, 812);
      m.legL = w.l;
      m.legR = w.r;
      my += w.bob;
      m.armL = 30 + w.arm;
      m.armR = 30 - w.arm;
      m.pupil = [4, 10];
      if (f >= 812) {
        squash = L(f, [812, 828, 858, 864, 872], [0, 0.26, 0.2, -0.16, 0], ease);
        const arm = L(f, [812, 828, 858, 872], [30, 5, 60, 172], ease);
        m.armL = arm;
        m.armR = arm;
        const hy = handPos(62, -50, arm, 1)[1];
        const dishLocalY = L(f, [828, 858], [212, hy - L(arm, [5, 172], [25, 110])], ease);
        const finalY = f >= 858 ? hy - L(arm, [5, 172], [25, 110]) : f >= 828 ? dishLocalY : 212;
        dishOnBench = false;
        const strain = f >= 830 && f < 858 ? Math.sin(f * 2.1) * 4 : 0;
        mx += strain;
        m.mouth = f < 858 ? 'grit' : 'grin';
        m.pupil = f < 858 ? [0, -6] : [0, 0];
        m.eye = f >= 858 ? 1.1 : 0.85;
        m.sweat = f >= 836 && f < 870 ? L(f, [836, 870], [0, 1]) : 0;
        m.held = (
          <g transform={`translate(0 ${finalY}) rotate(${f >= 1084 ? Math.sin(f / 2) * 6 * Math.exp(-(f - 1084) / 30) : 0}) scale(${DISH.s / MS})`}>
            <PetriDish fade={1} glow={false} />
          </g>
        );
        m.heldBehind = false;
      }
      if (f >= 930) {
        m.pupil = L(f, [975, 985], [0, 1]) > 0.5 ? [-14, 0] : [0, 0];
        m.mouth = f > 985 ? 'grit' : 'grin';
        m.sweat = f >= 1000 ? ((f - 1000) % 45) / 45 : 0;
        m.eye = f > 985 ? 1.25 : 1.1;
      }
      if (f >= 1080) {
        const sh = spring({frame: f - 1084, fps: FPS, config: {damping: 7, stiffness: 220}});
        m.eye = 1 + 0.75 * sh;
        m.mouth = 'O';
        m.earPerk = sh;
        m.pupil = [-6, -3];
        m.blink = 0;
        const arm = 172 + Math.sin(f / 3) * 4;
        m.armL = arm;
        m.armR = arm;
        squash = -0.08 * sh + Math.sin(f * 1.7) * 0.015;
        m.sweat = ((f - 1080) % 30) / 30;
      }
    }
  }

  const door = L(f, [935, 960], [0, 1], ease);
  const shadowScale = L(f, [935, 1230], [0.85, 1.2]);
  const fade = L(f, [640, 720], [0, 1], ease);
  const pulse = f >= 700 && f < 780 ? ((f - 700) % 26) / 26 : 0;

  return {mouse: m, mx, my, mrot, squash, surfaceY, door, shadowScale, dishOnBench, fade: f >= 780 ? 1 : fade, pulse, flaskRot, rope};
};

const camera = (f: number, mx: number) => {
  // returns centre + scale per shot
  if (f < 120) return {cx: 1030, cy: SHELF_Y - F - 99 + 10, s: L(f, [0, 120], [3.1, 3.4])};
  if (f < 270) {
    const t = L(f, [120, 270], [0, 1], ease);
    return {cx: 540 + 20 * t, cy: 960 - 20 * t, s: 1 + 0.06 * t};
  }
  if (f < 420) return {cx: Math.min(Math.max(mx - 40, 760), 1000), cy: 390, s: 1.9};
  if (f < 600) return {cx: 560, cy: 1000, s: L(f, [420, 600], [1.25, 1.32])};
  if (f < 780) return {cx: L(f, [600, 780], [745, 760]), cy: 1290, s: L(f, [600, 780], [2.5, 2.75], ease)};
  if (f < 930) return {cx: L(f, [780, 930], [740, 800], ease), cy: 1140, s: 1.6};
  if (f < 1080) return {cx: 560, cy: 980, s: L(f, [930, 1080], [1.0, 1.1])};
  return {cx: DISH.x, cy: 1060, s: L(f, [1080, 1095, 1230], [2.2, 2.6, 2.9], ease)};
};

export const Heist: React.FC = () => {
  const frame = useCurrentFrame();
  const seed = Math.floor(frame / 4);
  const st = state(frame);
  const cam = camera(frame, st.mx);
  const shake =
    (frame >= 472 && frame < 484 ? Math.sin(frame * 3) * 8 * (1 - (frame - 472) / 12) : 0) +
    (frame >= 1084 && frame < 1110 ? Math.sin(frame * 2.7) * 10 * (1 - (frame - 1084) / 26) : 0);

  const toScreen = (x: number, y: number) => [540 + (x - cam.cx) * cam.s, 960 + (y - cam.cy) * cam.s];

  // darkness: hook spotlight, lifting into shot 2
  const spotOpen = spring({frame: frame - 20, fps: FPS, config: {damping: 14, stiffness: 120}});
  const darkFull = frame < 20 ? 0.97 : 0;
  const darkLift = frame >= 120 && frame < 145 ? L(frame, [120, 145], [0.85, 0]) : 0;

  const flash = L(frame, [935, 938, 950], [0, 0.8, 0]);

  const [mouldX, mouldY] = toScreen(DISH.x - 70 * DISH.s, DISH.y - 4 * DISH.s);

  return (
    <AbsoluteFill style={{backgroundColor: C.night}}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <Defs seed={seed} frame={frame} />
        <g transform={`translate(${540 + shake} ${960 + shake * 0.4}) scale(${cam.s}) translate(${-cam.cx} ${-cam.cy})`}>
          <World frame={frame} {...st} />
        </g>

        {/* shot 5 labels */}
        {frame >= 620 && frame < 780 && (
          <g opacity={L(frame, [620, 632, 772, 780], [0, 1, 1, 0])}>
            <path d={`M ${mouldX - 150} ${mouldY + 330} Q ${mouldX - 170} ${mouldY + 160} ${mouldX - 40} ${mouldY + 40}`} stroke={C.cream} strokeWidth={9} fill="none" strokeLinecap="round" />
            <text x={mouldX - 300} y={mouldY + 400} fontFamily={FONT} fontSize={50} fill="#A8D08D" stroke={C.ink} strokeWidth={9} paintOrder="stroke">
              PENICILLIUM
            </text>
            {frame >= 700 && (
              <g opacity={L(frame, [700, 712], [0, 1])}>
                <text x={mouldX + 120} y={mouldY + 330} fontFamily={FONT} fontSize={46} fill={C.cream} stroke={C.ink} strokeWidth={9} paintOrder="stroke">
                  NO BACTERIA
                </text>
                <text x={mouldX + 120} y={mouldY + 382} fontFamily={FONT} fontSize={46} fill={C.cream} stroke={C.ink} strokeWidth={9} paintOrder="stroke">
                  ZONE
                </text>
                <path d={`M ${mouldX + 200} ${mouldY + 280} Q ${mouldX + 220} ${mouldY + 150} ${mouldX + 160} ${mouldY + 70}`} stroke={C.cream} strokeWidth={9} fill="none" strokeLinecap="round" />
              </g>
            )}
          </g>
        )}

        {/* finish */}
        <rect width={W} height={H} fill="url(#vignette)" />
        {frame < 120 && <rect width={W} height={H} fill="url(#spot)" opacity={spotOpen} />}
        {frame < 120 && <rect width={W} height={H} fill="black" opacity={darkFull + (1 - spotOpen) * 0.9 * (frame >= 20 ? 1 : 0)} />}
        {darkLift > 0 && <rect width={W} height={H} fill="black" opacity={darkLift} />}
        <rect width={W} height={H} filter="url(#grain)" opacity={0.11} />
        <rect width={W} height={H} fill={C.lampHot} opacity={flash} />

        {/* location slug */}
        <text x={W / 2} y={200} textAnchor="middle" fontFamily="Courier, monospace" fontWeight="bold" fontSize={46} fill={C.lamp} opacity={L(frame, [124, 136, 262, 270], [0, 1, 1, 0])} letterSpacing={6}>
          {'LONDON · SEPTEMBER 1928'.slice(0, Math.floor(L(frame, [124, 150], [0, 23])))}
        </text>

        {CAPS.map((c, i) => (
          <Caption key={i} c={c} frame={frame} />
        ))}

        {frame > 1160 && (
          <g transform={`translate(${W / 2} 300) rotate(-6) scale(${spring({frame: frame - 1160, fps: FPS, config: {damping: 9, stiffness: 240}, from: 2.2, to: 1})})`}>
            <rect x={-340} y={-76} width={680} height={118} rx={12} fill={C.night} fillOpacity={0.5} stroke={C.red} strokeWidth={11} />
            <text textAnchor="middle" y={14} fontFamily={FONT} fontSize={72} fill={C.red}>
              PART 2 TOMORROW
            </text>
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};
