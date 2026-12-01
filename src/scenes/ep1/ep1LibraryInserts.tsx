import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile} from 'remotion';
import type {Shot} from './ep1LibraryShots';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const chain = 'props/strep-chain.png';

const Chain: React.FC<{x: number; y: number; w: number; angle?: number; opacity?: number; split?: number}> = ({
  x, y, w, angle = 0, opacity = 1, split = 0,
}) => {
  const halves = split === 0 ? [0] : [-1, 1];
  return <>{halves.map((half) => (
    <Img key={half} src={staticFile(chain)} style={{
      position: 'absolute', left: x - w / 2, top: y - w / 2, width: w, opacity,
      clipPath: half === -1 ? 'inset(0 50% 0 0)' : half === 1 ? 'inset(0 0 0 50%)' : undefined,
      transform: `translate(${half * split}px, ${-half * split * 0.28}px) rotate(${angle + half * split * 0.25}deg)`,
    }} />
  ))}</>;
};

export const LibraryInsert: React.FC<{kind: NonNullable<Shot['insert']>; f: number; duration: number}> = ({
  kind, f, duration,
}) => {
  const t = f / Math.max(1, duration - 1);
  switch (kind) {
    case 'streak':
      return <div style={{
        position: 'absolute', top: 40 + 635 * t, left: 370 + 1150 * t, width: 320, height: 4,
        transform: 'rotate(29deg)', opacity: Math.sin(t * Math.PI),
        background: 'linear-gradient(90deg, transparent, #a9f5ef)', boxShadow: '0 0 24px #7de7d9',
      }} />;
    case 'impact':
      return <AbsoluteFill style={{
        opacity: interpolate(t, [0, 0.04, 0.2], [0.85, 0.35, 0], clamp),
        background: 'radial-gradient(ellipse at 76% 72%, #cff9df, transparent 70%)',
      }} />;
    case 'torch':
      return <div style={{
        position: 'absolute', left: 1182, top: 535, width: 390, height: 248,
        opacity: interpolate(f, [18, 32, 97, 130], [0, 0.42, 0.42, 0], clamp),
        clipPath: 'polygon(0 66%, 100% 13%, 100% 84%)', filter: 'blur(5px)',
        background: 'linear-gradient(90deg, #ffdd9f, #ffcd77a1 26%, transparent 97%)',
      }} />;
    case 'scalpel':
      return <>
        <Chain x={492 + 360 * t} y={370 + 190 * t} w={340} angle={29} />
        <Chain x={766 + 350 * t} y={510 + 190 * t} w={235} angle={29} />
      </>;
    case 'fingertip':
      return <>
        <Chain x={430 + 850 * t} y={574 + 35 * Math.sin(t * 8)} w={475} angle={-9} />
        <Chain x={250 + 880 * t} y={717 + 27 * Math.sin(t * 6)} w={310} angle={-12} />
      </>;
    case 'bloodstream': {
      const count = f < duration * 0.22 ? 2 : f < duration * 0.45 ? 4 : f < duration * 0.7 ? 8 : 16;
      return <>{Array.from({length: count}, (_, index) => (
        <Chain key={index} x={515 + (index % 4) * 235 + 49 * Math.sin(index * 2.1 + t * 5) + 90 * t}
          y={355 + Math.floor(index / 4) * 127 + 43 * Math.cos(index * 1.4 + t * 6)}
          w={123 + (index % 3) * 42} angle={(index % 5 - 2) * 11 + 7 * Math.sin(t * 8 + index)} />
      ))}</>;
    }
    case 'chlorine':
      return <Chain x={728 + 400 * t} y={664 + 60 * t} w={530} angle={-11}
        opacity={interpolate(t, [0.29, 0.68], [1, 0], clamp)}
        split={interpolate(t, [0.24, 0.66], [0, 130], clamp)} />;
    case 'board':
      return <div style={{
        position: 'absolute', left: 533, top: 171, width: 977, textAlign: 'center',
        color: '#fff0d1', fontFamily: 'Georgia, serif',
      }}>
        <div style={{fontSize: 51, letterSpacing: 10, marginBottom: 68}}>CLINIC 1 · DEATHS</div>
        <div style={{fontSize: 82}}>{t < 0.46 ? 'About 1 in 10' : 'About 1 in 100'}</div>
        <div style={{fontSize: 37, marginTop: 35}}>{t < 0.46 ? 'Before handwashing' : 'After handwashing'}</div>
      </div>;
  }
};
