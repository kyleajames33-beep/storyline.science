import React from 'react';
import {AbsoluteFill, interpolate, random} from 'remotion';

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const ramp = (frame: number, from: number, to: number) => interpolate(frame, [from, to], [0, 1], clamp);

const grain = encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240"><filter id="paper"><feTurbulence type="fractalNoise" baseFrequency=".63" numOctaves="3" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(#paper)" opacity=".8"/></svg>');

export const Grain: React.FC<{opacity?: number}> = ({opacity = 0.24}) => (
  <AbsoluteFill style={{pointerEvents: 'none', backgroundImage: `url("data:image/svg+xml,${grain}")`, mixBlendMode: 'soft-light', opacity}} />
);

export const Dust: React.FC<{frame: number; tint?: string; count?: number}> = ({frame, tint = '#ffc884', count = 52}) => (
  <svg width={1920} height={1080} style={{position: 'absolute', pointerEvents: 'none'}}>
    {Array.from({length: count}, (_, i) => (
      <circle key={i} cx={(random(`x${i}`) * 2020 + frame * (0.16 + random(`v${i}`))) % 2020 - 50}
        cy={random(`y${i}`) * 1080 + 12 * Math.sin(frame / 43 + i)} r={1.5 + random(`r${i}`) * 7}
        fill={tint} opacity={0.07 + random(`a${i}`) * 0.23} />
    ))}
  </svg>
);
