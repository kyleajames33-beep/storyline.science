import React from 'react';
import {brush, P} from './ink';
import {rnd, sample} from './CraigV2';

// Mate: the walking sapling alien, front view. Target: docs/concepts/mate-2d.png (left figure).
// Feet at y = 0. House rules: clean shapes, cel shading, warm rim, grain, varied ink.
const INK = '#3A2214';
const C = {
  bark: '#C47A38', barkShade: '#8E4F22', barkHi: '#F2B75E', barkDeep: '#6E3818',
  leafA: '#7F957A', leafB: '#5F7B6C', leafC: '#8FA58C', leafShade: '#4E6658', leafRim: '#E7B64A',
  nut: '#B8692F', nutDark: '#7A3E18', nutHi: '#E39A57', iris: '#5C2C12', pupil: '#1E0E06',
  bloom: '#FFF7E6', bloomCentre: '#F2B53C',
};

/** A tapered limb with a twisted-bark look: base fill, shadow side, spiral highlight strands, ink edges. */
const Limb: React.FC<{pts: P[]; w: number; seed: number; taper?: number; bias?: number}> = ({pts, w, seed, taper = 0.35, bias = 0.15}) => {
  const id = `limb${seed}`;
  const body = brush(pts, w, {taper, bias, seed, wobble: 0.6});
  // offset copies of the centreline make strands that wind around the limb
  const dense = sample(pts, 6);
  const strand = (phase: number, amp: number) => {
    const out: P[] = dense.map(([x, y], i) => {
      const a = dense[Math.max(0, i - 1)];
      const b = dense[Math.min(dense.length - 1, i + 1)];
      const dx = b[0] - a[0];
      const dy = b[1] - a[1];
      const l = Math.hypot(dx, dy) || 1;
      const off = Math.sin(i * 0.55 + phase) * amp;
      return [x - (dy / l) * off, y + (dx / l) * off];
    });
    return out;
  };
  return (
    <g>
      <path d={brush(pts, w + 7, {taper, bias, seed, wobble: 0.6})} fill={INK} />
      <path d={body} fill={C.bark} />
      <clipPath id={id}><path d={body} /></clipPath>
      <g clipPath={`url(#${id})`}>
        {/* shadow on the right-hand side of the limb */}
        <path d={brush(pts.map(([x, y]) => [x + w * 0.32, y] as P), w * 0.55, {taper: 0, seed: seed + 1})} fill={C.barkShade} />
        <path d={brush(strand(0, w * 0.35), w * 0.18, {taper: 0.8, seed: seed + 2})} fill={C.barkHi} opacity={0.85} />
        <path d={brush(strand(2.1, w * 0.3), w * 0.12, {taper: 0.8, seed: seed + 3})} fill={C.barkDeep} opacity={0.5} />
        <path d={brush(strand(4.2, w * 0.25), w * 0.1, {taper: 0.8, seed: seed + 4})} fill={C.barkHi} opacity={0.5} />
        <path d={brush(pts.map(([x, y]) => [x - w * 0.42, y] as P), w * 0.14, {taper: 0.5, seed: seed + 5})} fill={C.barkHi} opacity={0.7} />
      </g>
    </g>
  );
};

/** A eucalyptus leaf: leaves the crown at an angle, arches over and droops at the tip. */
const Leaf: React.FC<{x: number; y: number; ang: number; len: number; w: number; droop: number; fill: string; seed: number; stem?: number}> = ({x: x0, y: y0, ang, len, w, droop, fill, seed, stem = 0}) => {
  const r = (ang * Math.PI) / 180;
  const d: P = [Math.cos(r), Math.sin(r)];
  const x = x0 + d[0] * stem, y = y0 + d[1] * stem;
  const L: P[] = [
    [x, y],
    [x + d[0] * len * 0.4, y + d[1] * len * 0.4 - len * 0.16],
    [x + d[0] * len * 0.75, y + d[1] * len * 0.75 + len * droop * 0.3],
    [x + d[0] * len * 0.95, y + d[1] * len * 0.95 + len * droop],
  ];
  const body = brush(L, w, {taper: 1, bias: 0.38, seed, wobble: 0.4});
  const id = `leaf${seed}`;
  const side = d[0] >= 0 ? 1 : -1;
  return (
    <g>
      <path d={brush(L, w + 6, {taper: 1, bias: 0.38, seed, wobble: 0.4})} fill={INK} />
      <path d={body} fill={fill} />
      <clipPath id={id}><path d={body} /></clipPath>
      <g clipPath={`url(#${id})`}>
        {/* shaded underside, then a thin warm rim on the upper edge only */}
        <path d={brush(L.map(([px, py]) => [px + side * 2, py + w * 0.42] as P), w * 0.7, {taper: 0.5, bias: 0.38, seed: seed + 1})} fill={C.leafShade} opacity={0.5} />
        <path d={brush(L.map(([px, py]) => [px, py - w * 0.46] as P), w * 0.16, {taper: 0.9, bias: 0.38, seed: seed + 2})} fill={C.leafRim} opacity={0.85} />
      </g>
      <path d={brush([L[0], L[1], L[2], [L[3][0] - d[0] * 14, L[3][1] - 10]], 2.2, {taper: 0.9, seed: seed + 3})} fill={INK} opacity={0.4} />
    </g>
  );
};

/** A fluffy gum blossom: a ring of fine stamens round a golden centre. */
const Blossom: React.FC<{x: number; y: number; r: number; seed: number}> = ({x, y, r, seed}) => (
  <g>
    <circle cx={x} cy={y} r={r + 3} fill={INK} opacity={0.9} />
    {Array.from({length: 26}).map((_, i) => {
      const a = (i / 26) * Math.PI * 2 + rnd(i, seed) * 0.2;
      const rr = r * (0.85 + rnd(i, seed + 1) * 0.3);
      return <path key={i} d={brush([[x + Math.cos(a) * r * 0.3, y + Math.sin(a) * r * 0.3], [x + Math.cos(a) * rr, y + Math.sin(a) * rr]], 4, {taper: 0.6, seed: seed + i})} fill={C.bloom} />;
    })}
    <circle cx={x} cy={y} r={r * 0.36} fill={C.bloomCentre} stroke={INK} strokeWidth={2} />
    <circle cx={x - r * 0.1} cy={y - r * 0.12} r={r * 0.12} fill="#FFE39A" />
  </g>
);

/** A seed-pod eye: a glossy gumnut with a big dark iris looking out of it. */
const PodEye: React.FC<{x: number; y: number; r: number; look: number; seed: number}> = ({x, y, r, look, seed}) => (
  <g>
    <circle cx={x} cy={y} r={r + 4} fill={INK} />
    <circle cx={x} cy={y} r={r} fill={`url(#mNut)`} />
    {/* wood grain rings */}
    {[0.86, 0.72].map((k, i) => (
      <path key={i} d={brush([[x - r * k * 0.9, y - r * k * 0.3], [x - r * k * 0.5, y - r * k * 0.85], [x + r * k * 0.2, y - r * k * 0.95]], 2.2, {taper: 0.8, seed: seed + i})} fill={C.nutDark} opacity={0.5} />
    ))}
    {/* the opening of the pod with the iris inside */}
    <circle cx={x + look * r * 0.12} cy={y + r * 0.06} r={r * 0.68} fill={C.nutDark} />
    <circle cx={x + look * r * 0.12} cy={y + r * 0.06} r={r * 0.6} fill={C.iris} />
    <circle cx={x + look * r * 0.18} cy={y + r * 0.1} r={r * 0.32} fill={C.pupil} />
    <circle cx={x + look * r * 0.18 - r * 0.18} cy={y - r * 0.12} r={r * 0.16} fill="#FFFFFF" />
    <circle cx={x + look * r * 0.18 + r * 0.16} cy={y + r * 0.26} r={r * 0.06} fill="#FFFFFF" opacity={0.8} />
    <path d={brush([[x - r * 0.62, y - r * 0.4], [x - r * 0.2, y - r * 0.68], [x + r * 0.3, y - r * 0.64]], r * 0.12, {taper: 0.9, seed: seed + 5})} fill={C.nutHi} opacity={0.8} />
    <circle cx={x + look * r * 0.12} cy={y + r * 0.06} r={r * 0.68} fill="none" stroke={INK} strokeWidth={3} />
  </g>
);

export const MateV1: React.FC = () => {
  // leaves: [angle, length, width, droop, colour]; a dome of broad leaves fanning out from the crown
  // [angle, length, width, droop, colour]: separate scimitar leaves fanning out round the crown, sky showing between them
  const back: [number, number, number, number, string][] = [
    [170, 240, 56, 0.35, C.leafB], [10, 240, 56, 0.35, C.leafB],
    [-170, 340, 62, 0.8, C.leafA], [-10, 340, 62, 0.8, C.leafA],
    [-148, 340, 64, 0.62, C.leafB], [-32, 340, 64, 0.62, C.leafB],
    [-126, 300, 62, 0.48, C.leafA], [-54, 300, 62, 0.48, C.leafC], [-96, 220, 56, 0.05, C.leafB],
  ];
  const front: [number, number, number, number, string][] = [
    [-162, 260, 54, 0.9, C.leafC], [-18, 260, 54, 0.9, C.leafC],
  ];
  const CX = 0, CY = -1035;
  return (
    <g>
      <defs>
        <radialGradient id="mNut" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor={C.nutHi} />
          <stop offset="0.5" stopColor={C.nut} />
          <stop offset="1" stopColor={C.nutDark} />
        </radialGradient>
        <filter id="mGrain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves={2} seed={4} />
          <feColorMatrix values="0 0 0 0 0.3  0 0 0 0 0.16  0 0 0 0 0.06  0 0 0 0.9 -0.3" />
        </filter>
      </defs>

      <ellipse cx={0} cy={0} rx={260} ry={18} fill="#8A5A3A" opacity={0.35} />

      {/* crown twigs: the trunk splits into a little cluster above the eyes */}
      {[[-70, -1060], [-40, -1090], [0, -1100], [40, -1090], [70, -1060]].map(([tx, ty], i) => (
        <Limb key={i} pts={[[0, -990], [tx * 0.5, (ty + -990) / 2 - 6], [tx, ty]]} w={14} seed={980 + i} taper={0.8} />
      ))}
      {/* crown leaves behind the head */}
      {back.map(([ang, len, w, droop, fill], i) => <Leaf key={i} x={CX} y={CY} ang={ang} len={len} w={w} droop={droop} fill={fill} seed={700 + i * 7} stem={40} />)}

      {/* root feet */}
      {([[-120, -40, -1], [110, -40, 1]] as const).map(([fx, fy, s], k) => (
        <g key={k}>
          {[[-120, 4], [-56, 26], [30, 24], [108, 4]].map(([dx, dy], j) => (
            <Limb key={j} pts={[[fx, fy - 10], [fx + dx * 0.5 * s, fy + 12], [fx + dx * s, fy + 30 + dy]]} w={30 - Math.abs(j - 1.5) * 4} seed={800 + k * 10 + j} taper={0.6} />
          ))}
        </g>
      ))}
      {/* legs: long and thin, a little knock-kneed */}
      <Limb pts={[[-16, -520], [-40, -330], [-60, -170], [-122, -40]]} w={42} seed={810} />
      <Limb pts={[[4, -520], [50, -330], [70, -170], [110, -40]]} w={42} seed={820} />

      {/* trunk: hips up to the neck, with a gentle twist */}
      <Limb pts={[[-6, -330], [-26, -500], [8, -690], [-14, -840], [0, -960]]} w={62} seed={830} taper={0.9} bias={0.62} />

      {/* arms: branches with twig fingers. Left hangs out, right gestures up */}
      <Limb pts={[[-12, -760], [-110, -690], [-200, -620], [-290, -600]]} w={20} seed={840} />
      <Limb pts={[[12, -760], [110, -730], [190, -760], [260, -850]]} w={20} seed={850} />
      {([[-290, -600, -1, 0.25], [260, -850, 1, -1.2]] as const).map(([hx, hy, side, rot], k) => {
        // fingers fan from the palm; rot turns the whole hand (radians)
        const fingers = [-0.75, -0.3, 0.12, 0.52].map((a, j) => {
          const ang = rot + a + (side < 0 ? Math.PI : 0);
          const len = [74, 88, 82, 64][j];
          const c = Math.cos(ang), s2 = Math.sin(ang);
          return [[hx + c * 14, hy + s2 * 14], [hx + c * len * 0.6 - s2 * 6 * side, hy + s2 * len * 0.6 + c * 6 * side], [hx + c * len - s2 * 14 * side, hy + s2 * len + c * 14 * side]] as P[];
        });
        const ta = rot + 1.25 + (side < 0 ? Math.PI : 0);
        const thumb: P[] = [[hx, hy], [hx + Math.cos(ta) * 26, hy + Math.sin(ta) * 26], [hx + Math.cos(ta - 0.4 * side) * 46, hy + Math.sin(ta - 0.4 * side) * 46]];
        return (
          <g key={k}>
            {fingers.map((f, j) => <Limb key={j} pts={f} w={11} seed={860 + k * 10 + j} taper={0.7} />)}
            <Limb pts={thumb} w={14} seed={868 + k * 10} taper={0.55} />
            <circle cx={hx} cy={hy} r={14} fill={INK} />
            <circle cx={hx} cy={hy} r={10.5} fill={C.bark} />
          </g>
        );
      })}
      {/* seed-pod eyes */}
      <PodEye x={-64} y={-942} r={70} look={0.3} seed={900} />
      <PodEye x={66} y={-948} r={70} look={0.3} seed={910} />

      {/* front leaves and blossoms */}
      {front.map(([ang, len, w, droop, fill], i) => <Leaf key={i} x={CX} y={CY - 6} ang={ang} len={len} w={w} droop={droop} fill={fill} seed={760 + i * 7} stem={30} />)}
      <Blossom x={-96} y={-1080} r={24} seed={950} />
      <Blossom x={8} y={-1120} r={26} seed={960} />
      <Blossom x={112} y={-1074} r={22} seed={970} />
    </g>
  );
};

export const MateV1Study: React.FC = () => (
  <svg width={1080} height={1350} viewBox="0 0 1080 1350">
    <defs>
      <filter id="paperBgM" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves={2} seed={2} />
        <feColorMatrix values="0 0 0 0 0.55  0 0 0 0 0.4  0 0 0 0 0.25  0 0 0 0.25 0" />
      </filter>
    </defs>
    <rect width={1080} height={1350} fill="#F6E2BE" />
    <rect width={1080} height={1350} filter="url(#paperBgM)" opacity={0.5} />
    <g transform="translate(540 1290) scale(1.0)">
      <MateV1 />
    </g>
  </svg>
);
