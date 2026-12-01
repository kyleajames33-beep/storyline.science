import React from 'react';
import {brush, closed, run, P} from './ink';

// Craig — code-drawn 2D translation of docs/concepts/craig-turnaround.png (3/4 view, facing right, holding his tin).
// Light: warm key from upper-left + warm back-rim (matches the concept sheets).
const INK = '#2A1A10';
const FUR = {hi: '#E9C08A', light: '#C99A64', mid: '#A87A4C', dark: '#7A5434', deep: '#4E3320'};
const NOSE = {light: '#8A6450', mid: '#5E3F30', dark: '#3A261C'};
const RIM = '#FFE0A8';

// deterministic pseudo-random
const rnd = (i: number, s = 1) => {
  const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

// fur flicks along a polyline, pointing away from a centre
const furEdge = (pts: P[], c: P, opts: {n: number; len: number; w: number; color: string; seed: number; op?: number}) => {
  const out: React.ReactNode[] = [];
  const segs = pts.length - 1;
  for (let k = 0; k < opts.n; k++) {
    const t = (k + rnd(k, opts.seed) * 0.8) / opts.n;
    const si = Math.min(segs - 1, Math.floor(t * segs));
    const lt = t * segs - si;
    const a = pts[si];
    const b = pts[si + 1];
    const x = a[0] + (b[0] - a[0]) * lt;
    const y = a[1] + (b[1] - a[1]) * lt;
    let nx = x - c[0];
    let ny = y - c[1];
    const l = Math.hypot(nx, ny) || 1;
    nx /= l;
    ny /= l;
    const L = opts.len * (0.6 + rnd(k, opts.seed + 9) * 0.8);
    const bend = (rnd(k, opts.seed + 4) - 0.5) * 0.8;
    const p0: P = [x - nx * L * 0.5, y - ny * L * 0.5];
    const p1: P = [x + nx * L * 0.3 - ny * L * bend * 0.4, y + ny * L * 0.3 + nx * L * bend * 0.4];
    const p2: P = [x + nx * L - ny * L * bend, y + ny * L + nx * L * bend];
    out.push(<path key={`${opts.seed}-${k}`} d={brush([p0, p1, p2], opts.w, {taper: 0.95, bias: 0.25, seed: k + opts.seed})} fill={opts.color} opacity={opts.op ?? 1} />);
  }
  return out;
};

// interior fur strokes in a region (clipped by caller)
const furField = (x0: number, y0: number, x1: number, y1: number, n: number, color: string, seed: number, angle = 70, len = 26, w = 3, op = 0.5) => {
  const out: React.ReactNode[] = [];
  const a = (angle * Math.PI) / 180;
  for (let k = 0; k < n; k++) {
    const x = x0 + rnd(k, seed) * (x1 - x0);
    const y = y0 + rnd(k, seed + 1) * (y1 - y0);
    const L = len * (0.6 + rnd(k, seed + 2) * 0.8);
    const b = (rnd(k, seed + 3) - 0.5) * 0.5;
    out.push(
      <path
        key={`${seed}-${k}`}
        d={brush([[x, y], [x + Math.cos(a + b) * L * 0.5, y + Math.sin(a + b) * L * 0.5], [x + Math.cos(a + b * 2) * L, y + Math.sin(a + b * 2) * L]], w, {taper: 0.95, bias: 0.4, seed: k})}
        fill={color}
        opacity={op}
      />,
    );
  }
  return out;
};

// ---------- shapes (feet at y = 0) ----------
const BODY: P[] = [
  [-250, -300], [-180, -365], [-60, -380], [60, -378], [150, -350],
  [200, -260], [206, -150], [190, -60], [120, -30], [-60, -28], [-210, -36], [-262, -90], [-275, -200],
];
const HEAD: P[] = [
  [40, -372], [120, -402], [215, -398], [292, -350], [318, -262],
  [306, -178], [262, -128], [190, -112], [110, -120], [56, -160], [34, -250],
];
const NEAR_EAR: P[] = [[198, -392], [214, -446], [250, -458], [272, -430], [266, -380]];
const FAR_EAR: P[] = [[78, -388], [82, -440], [114, -454], [140, -430], [136, -394]];
const NOSE_SHAPE: P[] = [[218, -250], [262, -262], [306, -250], [326, -220], [320, -188], [290, -172], [250, -174], [222, -190], [212, -218]];

const Leg: React.FC<{x: number; w: number; h: number; c: string; seed: number}> = ({x, w, h, c, seed}) => (
  <g>
    <path d={closed([[x - w / 2, -h], [x + w / 2, -h], [x + w / 2 + 4, -14], [x + w / 2 - 6, 0], [x - w / 2 + 4, 0], [x - w / 2 - 4, -16]], 6)} fill={c} />
    {[0, 1, 2, 3].map((i) => (
      <path key={i} d={brush([[x - w / 2 + 10 + i * (w - 16) / 3, -4], [x - w / 2 + 14 + i * (w - 16) / 3, 8]], 5, {seed: seed + i})} fill="#E8DCC8" />
    ))}
    <path d={brush([[x + w / 2, -h + 10], [x + w / 2 + 3, -40], [x + w / 2 - 4, -2]], 5, {seed, taper: 0.6})} fill={INK} />
    <path d={brush([[x - w / 2 - 2, -4], [x, 4], [x + w / 2 - 4, 0]], 5, {seed: seed + 5, taper: 0.6})} fill={INK} />
  </g>
);

export const Craig: React.FC = () => {
  const cB: P = [-30, -200];
  const cH: P = [180, -260];
  return (
    <g>
      <defs>
        <radialGradient id="cFur" cx="0.28" cy="0.18" r="0.95">
          <stop offset="0" stopColor={FUR.hi} />
          <stop offset="0.35" stopColor={FUR.light} />
          <stop offset="0.7" stopColor={FUR.mid} />
          <stop offset="1" stopColor={FUR.dark} />
        </radialGradient>
        <radialGradient id="cHead" cx="0.3" cy="0.2" r="0.9">
          <stop offset="0" stopColor={FUR.hi} />
          <stop offset="0.45" stopColor={FUR.light} />
          <stop offset="1" stopColor={FUR.mid} />
        </radialGradient>
        <radialGradient id="cNose" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor={NOSE.light} />
          <stop offset="0.55" stopColor={NOSE.mid} />
          <stop offset="1" stopColor={NOSE.dark} />
        </radialGradient>
        <linearGradient id="tinG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#CFE0B0" />
          <stop offset="0.6" stopColor="#97B477" />
          <stop offset="1" stopColor="#5E7A48" />
        </linearGradient>
        <clipPath id="cBodyClip"><path d={closed(BODY)} /></clipPath>
        <clipPath id="cHeadClip"><path d={closed(HEAD)} /></clipPath>
      </defs>

      {/* ground shadow */}
      <ellipse cx={-20} cy={4} rx={300} ry={26} fill={INK} opacity={0.35} />

      {/* far legs */}
      <Leg x={-200} w={70} h={70} c={FUR.dark} seed={11} />
      <Leg x={110} w={72} h={70} c={FUR.dark} seed={12} />

      {/* body */}
      {furEdge(run(BODY, 0, 12), cB, {n: 160, len: 14, w: 7, color: FUR.mid, seed: 1})}
      <path d={closed(BODY)} fill="url(#cFur)" />
      <g clipPath="url(#cBodyClip)">
        {/* cel shadow: underside + rear */}
        <path d="M -300 -120 C -150 -70 60 -60 220 -110 L 260 20 L -300 20 Z" fill={FUR.dark} opacity={0.55} />
        <path d="M -300 -380 C -270 -260 -270 -150 -230 -40 L -320 -40 Z" fill={FUR.dark} opacity={0.35} />
        {furField(-260, -370, 200, -40, 420, FUR.dark, 3, 75, 16, 2.2, 0.22)}
        {furField(-240, -380, 120, -250, 140, FUR.hi, 4, 70, 14, 2.2, 0.35)}
      </g>
      {/* warm rim along the top */}
      {furEdge(run(BODY, 0, 4), cB, {n: 60, len: 10, w: 4, color: RIM, seed: 5, op: 0.6})}
      <path d={brush(run(BODY, 0, 5), 4, {taper: 0.8, seed: 6})} fill={INK} opacity={0.6} />
      <path d={brush(run(BODY, 6, 11), 8, {taper: 0.6, bias: 0.5, seed: 7})} fill={INK} />

      {/* near legs */}
      <Leg x={-150} w={78} h={80} c={FUR.mid} seed={21} />
      <Leg x={170} w={80} h={80} c={FUR.mid} seed={22} />

      {/* ears (behind head) */}
      <path d={closed(FAR_EAR)} fill={FUR.mid} />
      <path d={closed([[92, -398], [96, -432], [116, -442], [130, -424], [126, -400]])} fill="#8E5E44" />
      <path d={closed(NEAR_EAR)} fill={FUR.light} />
      <path d={closed([[212, -394], [222, -436], [248, -446], [262, -426], [256, -392]])} fill="#9A6A4C" />
      {furEdge(run(NEAR_EAR, 0, 4), [236, -410], {n: 14, len: 12, w: 3, color: FUR.light, seed: 31})}
      <path d={brush(run(NEAR_EAR, 1, 4), 4, {seed: 32})} fill={INK} />
      <path d={brush(run(FAR_EAR, 1, 4), 4, {seed: 33})} fill={INK} />

      {/* head */}
      {furEdge(run(HEAD, 0, 10), cH, {n: 130, len: 12, w: 6, color: FUR.light, seed: 41})}
      <path d={closed(HEAD)} fill="url(#cHead)" />
      <g clipPath="url(#cHeadClip)">
        {/* cheek shadow + under-jaw */}
        <path d="M 30 -200 C 110 -150 220 -140 330 -170 L 330 -100 L 30 -100 Z" fill={FUR.mid} opacity={0.6} />
        {furField(40, -400, 320, -120, 260, FUR.mid, 42, 80, 12, 2, 0.25)}
        {furField(60, -400, 240, -300, 60, FUR.hi, 43, 60, 18, 2.5, 0.6)}
        {/* muzzle: slightly paler, broad */}
        <ellipse cx={262} cy={-206} rx={78} ry={60} fill={FUR.hi} opacity={0.35} />
      </g>
      {furEdge(run(HEAD, 0, 3), cH, {n: 40, len: 9, w: 3.5, color: RIM, seed: 44, op: 0.6})}
      <path d={brush(run(HEAD, 10, 2), 3.5, {taper: 0.8, seed: 45})} fill={INK} opacity={0.7} />
      <path d={brush(run(HEAD, 3, 9), 7, {taper: 0.6, bias: 0.55, seed: 46})} fill={INK} />

      {/* half-lidded eyes: unbothered */}
      {[
        {c: [150, -284] as P, rx: 17, s: 1},
        {c: [262, -294] as P, rx: 13, s: 0.85},
      ].map((e, i) => (
        <g key={i}>
          <ellipse cx={e.c[0]} cy={e.c[1]} rx={e.rx} ry={9 * e.s} fill="#1C120C" />
          <ellipse cx={e.c[0] + 3} cy={e.c[1] + 2} rx={e.rx * 0.55} ry={5 * e.s} fill="#5A3A22" />
          <circle cx={e.c[0] + 6} cy={e.c[1] + 1} r={2.6 * e.s} fill="#FFF3DD" />
          {/* heavy upper lid */}
          <path d={brush([[e.c[0] - e.rx - 4, e.c[1] - 1], [e.c[0], e.c[1] - 7 * e.s], [e.c[0] + e.rx + 4, e.c[1] - 2]], 7 * e.s, {taper: 0.5, seed: 50 + i})} fill={INK} />
          <path d={brush([[e.c[0] - e.rx - 2, e.c[1] - 10 * e.s], [e.c[0], e.c[1] - 16 * e.s], [e.c[0] + e.rx, e.c[1] - 11 * e.s]], 4, {seed: 52 + i})} fill={FUR.dark} opacity={0.7} />
        </g>
      ))}

      {/* nose: broad, flat, leathery (wombat, not capybara) */}
      <path d={closed(NOSE_SHAPE)} fill="url(#cNose)" />
      <path d={brush([[240, -236], [262, -246], [292, -240]], 6, {seed: 60})} fill="#B0866E" opacity={0.7} />
      <ellipse cx={246} cy={-196} rx={11} ry={7} fill={NOSE.dark} transform="rotate(-15 246 -196)" />
      <ellipse cx={292} cy={-196} rx={10} ry={7} fill={NOSE.dark} transform="rotate(15 292 -196)" />
      {Array.from({length: 18}).map((_, i) => (
        <circle key={i} cx={226 + rnd(i, 61) * 92} cy={-246 + rnd(i, 62) * 64} r={1.6} fill={NOSE.dark} opacity={0.5} />
      ))}
      <path d={brush(run(NOSE_SHAPE, 0, 8), 4.5, {taper: 0.5, seed: 63})} fill={INK} />

      {/* faint knowing smile */}
      <path d={brush([[236, -160], [262, -150], [292, -156], [306, -166]], 4, {taper: 0.8, bias: 0.6, seed: 64})} fill={INK} />
      {/* whiskers */}
      {[
        [[212, -200], [160, -212], [126, -206]],
        [[214, -190], [164, -186], [130, -176]],
        [[320, -206], [356, -214], [380, -208]],
        [[322, -196], [360, -194], [386, -186]],
      ].map((w, i) => (
        <path key={i} d={brush(w as P[], 2.2, {taper: 0.95, bias: 0.15, seed: 70 + i})} fill="#F5E6CC" opacity={0.85} />
      ))}

      {/* reading glasses pushed up on his head */}
      <g>
        <ellipse cx={150} cy={-400} rx={26} ry={18} fill="#FFF5DD" opacity={0.25} stroke="#7A5A1C" strokeWidth={6} />
        <ellipse cx={220} cy={-404} rx={24} ry={17} fill="#FFF5DD" opacity={0.25} stroke="#7A5A1C" strokeWidth={6} />
        <path d="M 176 -404 Q 186 -414 196 -406" stroke="#7A5A1C" strokeWidth={5} fill="none" />
        <path d="M 124 -400 L 96 -394 M 244 -406 L 268 -398" stroke="#A8822E" strokeWidth={3.5} fill="none" />
        <path d="M 136 -410 l 12 -4 M 208 -414 l 10 -3" stroke="#FFFFFF" strokeWidth={2.5} opacity={0.8} />
      </g>

      {/* raised paw holding the tin */}
      <g>
        <path d={brush([[150, -60], [250, -80], [360, -100]], 52, {taper: 0.25, seed: 80})} fill={FUR.light} />
        {furEdge([[160, -36], [260, -54], [366, -76]], [260, -100], {n: 30, len: 10, w: 4, color: FUR.mid, seed: 81})}
        <path d={brush([[160, -36], [260, -52], [368, -76]], 6, {taper: 0.6, seed: 82})} fill={INK} />
        {/* tin */}
        <g transform="translate(392 -140) rotate(-10)">
          <rect x={-42} y={-30} width={84} height={58} rx={10} fill="url(#tinG)" stroke="#3E4A2C" strokeWidth={4} />
          <rect x={-36} y={-24} width={72} height={46} rx={7} fill="none" stroke="#E9F2D2" strokeWidth={2} opacity={0.6} />
          <path d="M -6 6 C -16 -8 -4 -18 4 -10 C 10 -20 22 -8 10 6 Z" fill="#3F6A34" />
          <path d="M -2 4 L 4 -8" stroke="#2C4C24" strokeWidth={2} />
          {[
            [-30, -20, 7],
            [28, 14, 9],
            [-26, 18, 5],
          ].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill="#A0602C" opacity={0.7} />
          ))}
          <path d="M -30 -22 L 20 -24" stroke="#FFFFFF" strokeWidth={3} opacity={0.6} />
        </g>
        {/* claws curling over the tin edge */}
        {[0, 1, 2].map((i) => (
          <path key={i} d={brush([[360 + i * 12, -104 + i * 2], [366 + i * 12, -116 + i * 2], [372 + i * 12, -112 + i * 2]], 5, {taper: 0.7, seed: 83 + i})} fill="#EADCC6" />
        ))}
      </g>
    </g>
  );
};

export const CraigStudy: React.FC = () => (
  <svg width={1080} height={1080} viewBox="0 0 1080 1080">
    <defs>
      <radialGradient id="bgC" cx="0.45" cy="0.4" r="0.8">
        <stop offset="0" stopColor="#E7BE95" />
        <stop offset="1" stopColor="#C9926A" />
      </radialGradient>
    </defs>
    <rect width={1080} height={1080} fill="url(#bgC)" />
    <g transform="translate(500 880) scale(1.35)">
      <Craig />
    </g>
  </svg>
);
