import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, Easing} from 'remotion';

// Des rig test: parts traced from docs/concepts/des-2d.png (scripts/rig_des.py), all on the same 780 x 2020 canvas.
// Pivots are in that canvas's pixels.
const W = 780;
const H = 2020;
const NECK = {x: 404, y: 470};
const SHOULDER_L = {x: 138, y: 740};
const ELBOW_L = {x: 100, y: 1000};
const EYES = [{x: 365, y: 231}, {x: 431, y: 229}];
const LID = '#E0864A';

const Part: React.FC<{name: string; rot?: number; ox?: number; oy?: number; children?: React.ReactNode; behind?: React.ReactNode}> = ({name, rot = 0, ox = 0, oy = 0, children, behind}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, transform: `rotate(${rot}deg)`, transformOrigin: `${ox}px ${oy}px`}}>
    {behind}
    <Img src={staticFile(`rig/des/${name}.svg`)} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />
    {children}
  </div>
);

export const DesRig: React.FC = () => {
  const f = useCurrentFrame();
  const ease = Easing.inOut(Easing.cubic);
  // wave: lift the arm (frames 20-40), wave the forearm (40-110), lower it (110-130)
  const lift = interpolate(f, [20, 40, 110, 130], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  const wiggle = f > 40 && f < 110 ? Math.sin(((f - 40) / 70) * Math.PI * 6) * 14 : 0;
  const upper = lift * 32;
  const fore = lift * 118 + wiggle * lift;
  // head: a slow, sincere tilt toward the wave, with a little settle
  const tilt = interpolate(f, [10, 45, 120, 145], [0, -5, -5, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  // blink: twice, 4 frames each
  const blinkAt = (t: number) => Math.max(0, 1 - Math.abs(f - t) / 2.5);
  const lid = Math.max(blinkAt(12), blinkAt(78));
  // breathing
  const breathe = Math.sin((f / 45) * Math.PI * 2) * 0.004;

  return (
    <AbsoluteFill style={{background: '#F6E2BE'}}>
      <div style={{position: 'absolute', left: 540 - (W * 0.62) / 2, top: 30, width: W, height: H, transform: 'scale(0.62)', transformOrigin: '0 0'}}>
        <div style={{position: 'absolute', inset: 0, transform: `scaleY(${1 + breathe})`, transformOrigin: `${W / 2}px ${H}px`}}>
          {/* the arm sits behind the shirt so the sleeve hides the shoulder joint */}
          <Part name="upperArmL" rot={upper} ox={SHOULDER_L.x} oy={SHOULDER_L.y} behind={<Part name="foreArmL" rot={fore} ox={ELBOW_L.x} oy={ELBOW_L.y} />} />
          <Part name="torso" />
          <Part name="head" rot={tilt} ox={NECK.x} oy={NECK.y}>
            {/* eyelids for the blink */}
            <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
              {EYES.map((e, i) => (
                <g key={i} opacity={lid > 0.05 ? 1 : 0}>
                  <ellipse cx={e.x} cy={e.y - 20 + lid * 20} rx={21} ry={lid * 21} fill={LID} />
                  <path d={`M ${e.x - 20} ${e.y - 20 + lid * 40} Q ${e.x} ${e.y - 14 + lid * 42} ${e.x + 20} ${e.y - 20 + lid * 40}`} stroke="#3A2214" strokeWidth={4} fill="none" strokeLinecap="round" />
                </g>
              ))}
            </svg>
          </Part>
        </div>
      </div>
    </AbsoluteFill>
  );
};
