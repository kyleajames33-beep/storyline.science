import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, Easing} from 'remotion';
import ARMS from './desArms.json';

// Des rig v2: sleeveless torso + swappable arm drawings (docs/concepts/des-arms-sheet.png), traced head.
// Canvas = the 780 x 2020 traced frame. Arm pieces are in sheet pixels, scaled by S and pinned at the shoulder.
const W = 780;
const H = 2020;
const S = 2.12;
const SHOULDER = {L: {x: 165, y: 592}, R: {x: 615, y: 592}};
const NECK = {x: 404, y: 470};
const EYES = [{x: 365, y: 231}, {x: 431, y: 229}];
const LID = '#E0864A';
type PieceId = keyof typeof ARMS;

export const Arm: React.FC<{id: PieceId; side: 'L' | 'R'; rot?: number; dx?: number; dy?: number}> = ({id, side, rot = 0, dx = 0, dy = 0}) => {
  const p = ARMS[id];
  const sh = SHOULDER[side];
  const [ax, ay] = p.anchor;
  return (
    <div style={{position: 'absolute', left: sh.x + dx - ax * S, top: sh.y + dy - ay * S, width: p.w * S, height: p.h * S, transform: `rotate(${rot}deg)`, transformOrigin: `${ax * S}px ${ay * S}px`}}>
      <Img src={staticFile(`rig/des/arms/${id}.svg`)} style={{width: '100%', height: '100%'}} />
    </div>
  );
};

const Full: React.FC<{src: string; rot?: number; ox?: number; oy?: number; children?: React.ReactNode}> = ({src, rot = 0, ox = 0, oy = 0, children}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, transform: `rotate(${rot}deg)`, transformOrigin: `${ox}px ${oy}px`}}>
    <Img src={staticFile(src)} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />
    {children}
  </div>
);

export const DesRig2: React.FC = () => {
  const f = useCurrentFrame();
  const ease = Easing.inOut(Easing.cubic);
  const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
  // left arm: hanging -> quick anticipation dip -> swap to the raised waving drawing -> wave -> back
  const waving = f >= 30 && f < 104;
  const dip = interpolate(f, [22, 30], [0, 6], clamp);
  const wave = waving ? Math.sin(((f - 30) / 74) * Math.PI * 5) * 9 : 0;
  const settle = waving ? interpolate(f, [30, 36], [-14, 0], {...clamp, easing: Easing.out(Easing.back(2))}) : 0;
  // right arm: rests, then goes to the hip near the end
  const onHip = f >= 118;
  const tilt = interpolate(f, [10, 40, 104, 125], [0, -5, -5, 2], {...clamp, easing: ease});
  const blinkAt = (t: number) => Math.max(0, 1 - Math.abs(f - t) / 2.5);
  const lid = Math.max(blinkAt(12), blinkAt(80), blinkAt(135));
  const breathe = Math.sin((f / 45) * Math.PI * 2) * 0.004;

  return (
    <AbsoluteFill style={{background: '#F6E2BE'}}>
      <div style={{position: 'absolute', left: 540 - (W * 0.62) / 2, top: 30, width: W, height: H, transform: 'scale(0.62)', transformOrigin: '0 0'}}>
        <div style={{position: 'absolute', inset: 0, transform: `scaleY(${1 + breathe})`, transformOrigin: `${W / 2}px ${H}px`}}>
          <Full src="rig/des/torso2.svg" />
          {waving ? <Arm id="p07" side="L" rot={wave + settle} /> : <Arm id="p00" side="L" rot={dip} />}
          {onHip ? <Arm id="p08" side="R" /> : <Arm id="p06" side="R" />}
          <Full src="rig/des/head.svg" rot={tilt} ox={NECK.x} oy={NECK.y}>
            <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
              {EYES.map((e, i) => (
                <g key={i} opacity={lid > 0.05 ? 1 : 0}>
                  <ellipse cx={e.x} cy={e.y - 20 + lid * 20} rx={21} ry={lid * 21} fill={LID} />
                  <path d={`M ${e.x - 20} ${e.y - 20 + lid * 40} Q ${e.x} ${e.y - 14 + lid * 42} ${e.x + 20} ${e.y - 20 + lid * 40}`} stroke="#3A2214" strokeWidth={4} fill="none" strokeLinecap="round" />
                </g>
              ))}
            </svg>
          </Full>
        </div>
      </div>
    </AbsoluteFill>
  );
};
