import React from 'react';
import {C, LINE} from './style';

// "Pip" — original character rig. Origin = centre of body, feet at y = FEET. Lamp light from upper-right.
export const FEET = 232;

export type MouseProps = {
  id: string;
  armL?: number; // degrees, 0 = hanging down, 180 = straight up
  armR?: number;
  eye?: number; // eye openness (1 normal, 1.7 shocked)
  blink?: number; // 0 open .. 1 shut
  pupil?: [number, number];
  mouth?: 'smirk' | 'O' | 'grit' | 'grin';
  earPerk?: number;
  maskFlap?: number;
  legL?: number; // leg swing -1..1
  legR?: number;
  sweat?: number; // 0..1 sweat drop
  held?: React.ReactNode; // drawn between head and front arm (e.g. a dish overhead)
  heldBehind?: boolean;
};

const HEAD = {cx: 0, cy: -165, r: 95};
const BODY = 'M -60 -75 C -112 -20, -118 108, -72 132 L 72 132 C 118 108, 112 -20, 60 -75 Z';

// three-layer cel shading: shade + halftone base, lamp rim, fur on top (offset copies inside a clip)
const Shaded: React.FC<{id: string; shape: (fill: string, t?: string) => React.ReactNode; clip: React.ReactNode; base?: string; shade?: string}> = ({
  id,
  shape,
  clip,
  base = C.fur,
  shade = C.furShade,
}) => (
  <g>
    <clipPath id={id}>{clip}</clipPath>
    <g clipPath={`url(#${id})`}>
      {shape(shade)}
      <rect x={-400} y={-600} width={800} height={1000} fill="url(#halftone)" opacity={0.5} />
      {shape(C.lamp, 'translate(22,-16)')}
      {shape(base, 'translate(10,-7)')}
    </g>
  </g>
);

export const handPos = (x: number, y: number, angle: number, side: 1 | -1) => {
  const a = (angle * Math.PI) / 180;
  return [x + side * Math.sin(a) * 125, y + Math.cos(a) * 125] as const;
};

const Arm: React.FC<{x: number; y: number; angle: number; side: 1 | -1}> = ({x, y, angle, side}) => {
  const [ex, ey] = handPos(x, y, angle, side);
  const mx = (x + ex) / 2 + side * 16;
  const my = (y + ey) / 2 + 6;
  const d = `M ${x} ${y} Q ${mx} ${my} ${ex} ${ey}`;
  const a = Math.atan2(ey - my, ex - mx); // finger direction
  return (
    <g>
      <path d={d} stroke={C.ink} strokeWidth={34 + LINE * 2} fill="none" strokeLinecap="round" />
      <path d={d} stroke="#262C3D" strokeWidth={34} fill="none" strokeLinecap="round" />
      <path d={d} stroke={C.cream} strokeWidth={34} fill="none" strokeDasharray="12 22" opacity={0.85} />
      {/* hand: palm + three fingers + thumb */}
      <g transform={`translate(${ex} ${ey}) rotate(${(a * 180) / Math.PI})`}>
        {[-14, 0, 14].map((o) => (
          <ellipse key={o} cx={24} cy={o} rx={14} ry={8.5} fill={C.fur} stroke={C.ink} strokeWidth={5} />
        ))}
        <ellipse cx={6} cy={-22 * side} rx={9} ry={12} fill={C.fur} stroke={C.ink} strokeWidth={5} />
        <circle cx={0} cy={0} r={23} fill={C.fur} stroke={C.ink} strokeWidth={LINE} />
        <circle cx={4} cy={-7} r={8} fill={C.lampHot} opacity={0.45} />
      </g>
    </g>
  );
};

export const Mouse: React.FC<MouseProps> = ({
  id,
  armL = 160,
  armR = 160,
  eye = 1,
  blink = 0,
  pupil = [0, 0],
  mouth = 'smirk',
  earPerk = 0,
  maskFlap = 0,
  legL = 0,
  legR = 0,
  sweat = 0,
  held,
  heldBehind = false,
}) => {
  const earRot = -10 + earPerk * 18;
  const eyeRy = 23 * eye * (1 - 0.92 * blink);
  return (
    <g filter="url(#boil)">
      {/* tail */}
      <path d="M 60 115 C 170 140, 150 240, 235 205 S 300 120, 270 95" stroke={C.ink} strokeWidth={22} fill="none" strokeLinecap="round" />
      <path d="M 60 115 C 170 140, 150 240, 235 205 S 300 120, 270 95" stroke={C.pink} strokeWidth={10} fill="none" strokeLinecap="round" />

      {/* legs */}
      {[
        [-1, legL],
        [1, legR],
      ].map(([s, sw]) => {
        const x2 = s * 42 + sw * 34;
        const y2 = 205 - Math.abs(sw) * 10;
        return (
          <g key={s}>
            <path d={`M ${s * 38} 120 L ${x2} ${y2}`} stroke={C.ink} strokeWidth={30 + LINE * 2} strokeLinecap="round" />
            <path d={`M ${s * 38} 120 L ${x2} ${y2}`} stroke={C.furShade} strokeWidth={30} strokeLinecap="round" />
            <ellipse cx={x2 + s * 14} cy={y2 + 9} rx={38} ry={18} fill={C.fur} stroke={C.ink} strokeWidth={LINE} />
            <path d={`M ${x2 + s * 30} ${y2 + 2} v 12 M ${x2 + s * 40} ${y2 + 4} v 10`} stroke={C.ink} strokeWidth={3} />
          </g>
        );
      })}

      {held && heldBehind && held}

      {/* back arm */}
      <Arm x={-62} y={-50} angle={armL} side={-1} />

      {/* body — striped jumper */}
      <Shaded id={`${id}-body`} clip={<path d={BODY} />} base="#262C3D" shade="#141824" shape={(f, t) => <path d={BODY} fill={f} transform={t} />} />
      <clipPath id={`${id}-stripes`}>
        <path d={BODY} />
      </clipPath>
      <g clipPath={`url(#${id}-stripes)`}>
        {[-58, -14, 30, 74, 118].map((y) => (
          <path key={y} d={`M -130 ${y} Q 0 ${y + 10} 130 ${y} V ${y + 20} Q 0 ${y + 30} -130 ${y + 20} Z`} fill={C.cream} opacity={0.9} />
        ))}
        <path d={BODY} fill={C.night} opacity={0.4} transform="translate(-30,12)" />
        <rect x={-130} y={-80} width={260} height={220} fill="url(#halftone)" opacity={0.25} />
      </g>
      <path d={BODY} fill="none" stroke={C.ink} strokeWidth={LINE} strokeLinejoin="round" />
      {/* jumper collar */}
      <path d="M -52 -78 Q 0 -52 52 -78" stroke={C.ink} strokeWidth={16} fill="none" strokeLinecap="round" />
      <path d="M -52 -78 Q 0 -52 52 -78" stroke={C.red} strokeWidth={8} fill="none" strokeLinecap="round" />

      {/* ears */}
      {[-1, 1].map((s) => (
        <g key={s} transform={`rotate(${s * earRot} ${s * 60} -215)`}>
          <circle cx={s * 84} cy={-250} r={64} fill={s < 0 ? C.furShade : C.fur} stroke={C.ink} strokeWidth={LINE} />
          <circle cx={s * 84} cy={-248} r={40} fill={C.pink} />
          <circle cx={s * 84 - 10} cy={-240} r={40} fill="#C96F82" opacity={0.5} />
          <path d={`M ${s * 84 - 18} -272 q 8 -6 16 0`} stroke="white" strokeWidth={4} opacity={0.5} fill="none" />
          {s > 0 && <path d={`M ${84 + 40} -295 A 64 64 0 0 1 ${84 + 62} -240`} stroke={C.lamp} strokeWidth={8} fill="none" />}
        </g>
      ))}

      {/* head */}
      <Shaded id={`${id}-head`} clip={<circle cx={HEAD.cx} cy={HEAD.cy} r={HEAD.r} />} shape={(f, t) => <circle cx={HEAD.cx} cy={HEAD.cy} r={HEAD.r} fill={f} transform={t} />} />
      {/* fur tufts: crown + cheeks */}
      <path d="M -30 -255 l 10 -26 l 10 20 l 12 -30 l 10 28 l 12 -20 l 6 26 Z" fill={C.fur} stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
      <path d="M -93 -140 l -18 6 l 14 8 l -16 10 l 20 4" fill={C.furShade} stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 93 -140 l 18 6 l -14 8 l 16 10 l -20 4" fill={C.fur} stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
      <circle cx={HEAD.cx} cy={HEAD.cy} r={HEAD.r} fill="none" stroke={C.ink} strokeWidth={LINE} />

      {/* muzzle + cheeks blush */}
      <ellipse cx={0} cy={-108} rx={58} ry={40} fill="#B9B7CF" stroke={C.ink} strokeWidth={LINE} />
      <ellipse cx={-14} cy={-100} rx={40} ry={26} fill="#A3A1BD" opacity={0.6} />
      <ellipse cx={-62} cy={-118} rx={16} ry={9} fill={C.pink} opacity={0.55} />
      <ellipse cx={62} cy={-118} rx={16} ry={9} fill={C.pink} opacity={0.55} />

      {/* burglar mask + ribbons */}
      <path
        d={`M 92 -170 q 50 ${-20 + maskFlap * 30} 85 ${-8 + maskFlap * 20} M 92 -160 q 45 ${10 + maskFlap * 25} 80 ${22 + maskFlap * 18}`}
        stroke={C.ink}
        strokeWidth={16}
        fill="none"
        strokeLinecap="round"
      />
      <rect x={-104} y={-198} width={208} height={66} rx={33} fill={C.ink} />
      {[-1, 1].map((s) => (
        <g key={s}>
          <ellipse cx={s * 40} cy={-165} rx={25 * Math.min(eye, 1.3)} ry={eyeRy} fill={C.cream} />
          {blink < 0.6 && (
            <g>
              <circle cx={s * 40 + pupil[0]} cy={-165 + pupil[1]} r={eye > 1.3 ? 7 : 11} fill={C.ink} />
              <circle cx={s * 40 + pupil[0] + 4} cy={-169 + pupil[1]} r={3.5} fill="white" />
            </g>
          )}
          {/* brows on the mask edge */}
          <path
            d={eye > 1.3 ? `M ${s * 40 - 22} -206 Q ${s * 40} -222 ${s * 40 + 22} -206` : `M ${s * 40 - 22} ${-198 + s * 3} L ${s * 40 + 22} ${-198 - s * 3}`}
            stroke={C.ink}
            strokeWidth={9}
            strokeLinecap="round"
            fill="none"
          />
        </g>
      ))}

      {/* nose, mouth, whiskers */}
      <ellipse cx={0} cy={-130} rx={18} ry={13} fill={C.pink} stroke={C.ink} strokeWidth={5} />
      <ellipse cx={5} cy={-134} rx={6} ry={4} fill="white" opacity={0.7} />
      {mouth === 'smirk' && <path d="M -24 -96 Q 2 -84 28 -104" stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />}
      {mouth === 'grin' && (
        <g>
          <path d="M -34 -104 Q 0 -62 34 -104 Z" fill={C.ink} stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
          <path d="M -26 -100 L 26 -100 L 22 -92 L -22 -92 Z" fill={C.cream} />
          <ellipse cx={0} cy={-78} rx={12} ry={6} fill={C.pink} />
        </g>
      )}
      {mouth === 'O' && <ellipse cx={0} cy={-86} rx={16} ry={22} fill={C.ink} />}
      {mouth === 'grit' && (
        <g>
          <rect x={-26} y={-102} width={52} height={20} rx={8} fill={C.cream} stroke={C.ink} strokeWidth={5} />
          <path d="M -9 -102 V -82 M 9 -102 V -82" stroke={C.ink} strokeWidth={3} />
        </g>
      )}
      {[-1, 1].map((s) => (
        <g key={s} stroke={C.ink} strokeWidth={3.5} strokeLinecap="round" fill="none">
          <path d={`M ${s * 40} -118 Q ${s * 90} -130 ${s * 120} -126`} />
          <path d={`M ${s * 40} -110 Q ${s * 92} -110 ${s * 122} -100`} />
        </g>
      ))}

      {/* sweat drop */}
      {sweat > 0 && (
        <g transform={`translate(-108 ${-230 + sweat * 40}) scale(${0.6 + sweat * 0.5})`} opacity={1 - Math.max(0, sweat - 0.8) * 5}>
          <path d="M 0 -22 Q 16 4 0 12 Q -16 4 0 -22 Z" fill="#9FD3E6" stroke={C.ink} strokeWidth={4} />
          <ellipse cx={-3} cy={2} rx={3} ry={5} fill="white" />
        </g>
      )}

      {held && !heldBehind && held}

      {/* front arm */}
      <Arm x={62} y={-50} angle={armR} side={1} />
    </g>
  );
};
