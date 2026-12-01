import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {StrepChain, Vibrio} from '../science/Beats';

type InsertProps = {frame: number; progress: number};

function strepInsert(mode: 'blade' | 'skin' | 'blood' | 'wash'): React.FC<InsertProps> {
  return ({frame, progress}) => {
    const blood = mode === 'blood';
    const wash = mode === 'wash';
    const count = blood ? 2 ** (1 + Math.min(3, Math.floor(progress * 4))) : 3;
    const fading = wash ? interpolate(progress, [0, 0.3, 0.9, 1], [1, 1, 0, 0]) : 1;
    return (
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute'}}>
        <g opacity={fading}>
          {Array.from({length: count}, (_, i) => (
            <StrepChain key={i} f={frame} seed={i + 4} n={blood ? 4 : 8}
              r={blood ? 20 : 33} lag={5} dir={90} dead={1 - fading} spread={wash ? 1 - fading : 0}
              head={(t) => [
                (blood ? 200 + 205 * (i % 4) : 310 + 183 * i) + Math.sin(t / 22 + i) * 75,
                (blood ? 330 + 225 * Math.floor(i / 4) : 620 + 173 * i) + Math.cos(t / 18 + i) * 78,
              ]} />
          ))}
        </g>
      </svg>
    );
  };
}

export const Blade = strepInsert('blade');
export const Skin = strepInsert('skin');
export const Blood = strepInsert('blood');
export const Wash = strepInsert('wash');

const Swimmers: React.FC<{frame: number; gut?: boolean}> = ({frame, gut}) => (
  <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute'}}>
    {gut && <>
      <path d="M-80 950 Q120 710 280 940 T620 950 T960 875 T1160 915 V1920 H-80Z"
        fill="#813e48" stroke="#e3a292" strokeWidth={16} />
      {[160, 420, 680, 930].map((x, i) => {
        const y = 920 - ((frame * 4 + 94 * i) % 360);
        return <path key={x} d={`M${x} ${y} q-46 63 0 66 q46-3 0-66Z`} fill="#a8e5e2" opacity={0.72} />;
      })}
    </>}
    {Array.from({length: gut ? 6 : 12}, (_, i) => (
      <Vibrio key={i}
        x={180 + (i % 3) * 338 + 88 * Math.sin(frame / 37 + i * 1.6)}
        y={(gut ? 770 + (i % 2) * 95 : 325 + Math.floor(i / 3) * 270) + 72 * Math.cos(frame / 33 + i)}
        s={3.1 + (i % 3) * 0.42} angle={(i % 2) * 180 + 34 * Math.sin(frame / 55 + i)} f={frame} />
    ))}
  </svg>
);

export const Water: React.FC<InsertProps> = ({frame}) => (
  <>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 54% 37%, #245650eb, #0c2327f5 68%)'}} />
    <Swimmers frame={frame} />
  </>
);

export const Gut: React.FC<InsertProps> = ({frame}) => (
  <>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 42%, #903c4eea, #281a2bf5 73%)'}} />
    <Swimmers frame={frame} gut />
  </>
);
