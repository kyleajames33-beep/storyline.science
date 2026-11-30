import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {F, loadFonts} from '../brand/fonts';

// Shared pieces for vertical Shorts (1080×1920).
loadFonts();
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// a 1920×1080 component shown in a vertical frame: blurred fill behind, sharp 16:9 panel in the middle
export const Panel: React.FC<{children: React.ReactNode; zoom?: number}> = ({children, zoom = 1}) => {
  const s = (1080 / 1920) * zoom;
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: (1080 - 1920 * 1.9) / 2, top: (1920 - 1080 * 1.9) / 2, width: 1920, height: 1080, transform: 'scale(1.9)', transformOrigin: '0 0', filter: 'blur(28px) brightness(0.45) saturate(1.2)'}}>{children}</div>
      <div style={{position: 'absolute', left: (1080 - 1920 * s) / 2, top: 700 - (1080 * s) / 2 + 60, width: 1920, height: 1080, transform: `scale(${s})`, transformOrigin: '0 0', boxShadow: '0 30px 80px rgba(0,0,0,0.7)', borderRadius: 18 / s, overflow: 'hidden'}}>{children}</div>
    </AbsoluteFill>
  );
};

export const Big: React.FC<{text: string; f: number; at: number; to?: number; y?: number; size?: number; color?: string}> = ({text, f, at, to = 1e9, y = 1250, size = 76, color = '#FFF6E2'}) => {
  const o = interpolate(f, [at, at + 8, to - 8, to], [0, 1, 1, 0], clamp);
  const pop = interpolate(f, [at, at + 8], [0.9, 1], clamp);
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: y, textAlign: 'center', opacity: o, transform: `scale(${pop})`, fontFamily: F.title, fontSize: size, lineHeight: 1.05, color, WebkitTextStroke: '8px #120B06', paintOrder: 'stroke fill', textShadow: '0 8px 0 #120B06'}}>{text}</div>
  );
};


export const EndCard: React.FC<{f: number; a: string; b: string; ep: string}> = ({f, a, b, ep}) => (
  <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%, #1F3A36, #0B0F10 70%)'}}>
    <Big f={f} at={0} y={560} size={96} text={a} />
    <Big f={f} at={8} y={680} size={96} color="#3FC1B0" text={b} />
    <Big f={f} at={24} y={1060} size={60} text="FULL STORY:" />
    <Big f={f} at={28} y={1140} size={84} text={ep} />
  </AbsoluteFill>
);
