import React from 'react';
import {AbsoluteFill, Img, interpolate, Easing, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFonts, F} from './fonts';
import {StrepChain, Vibrio} from '../science/Beats';
import BE from '../rig-beryl.json';

// GERM WARS series title + episode title card (≈4 s), and the channel sting: Beryl pops up laughing
// (her laugh is the channel's sound logo; the sound itself comes later).
loadFonts();
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const GermWarsTitle: React.FC<{episode?: string; title?: string}> = ({episode = 'Episode 1', title = 'Wash Your Hands'}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pop = spring({frame: f - 6, fps, config: {damping: 9, stiffness: 120}});
  const sub = interpolate(f, [40, 55], [0, 1], clamp);
  const out = interpolate(f, [105, 120], [1, 0], clamp);
  const letters = 'GERM WARS'.split('');
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, #3B5A52 0%, #18261F 60%, #0C130F 100%)', opacity: out}}>
      {/* germs circling behind the logo */}
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {[0, 1, 2].map((k) => (
          <StrepChain key={k} f={f} n={7} r={18} seed={k + 60}
            head={(t) => [960 + Math.cos(t / 40 + k * 2.1) * (860 - k * 30), 520 + Math.sin(t / 40 + k * 2.1) * (400 - k * 20)]} />
        ))}
        {[0, 1, 2, 3].map((k) => {
          const a = -f / 34 + k * 1.57;
          return <Vibrio key={k} x={960 + Math.cos(a) * 900} y={520 + Math.sin(a) * 430} s={2.2} angle={(a * 180) / Math.PI - 90} f={f} eyes={k === 0} />;
        })}
      </svg>
      <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center', transform: `scale(${0.6 + pop * 0.4})`}}>
        {letters.map((c, i) => (
          <span key={i} style={{
            display: 'inline-block', fontFamily: F.title, fontSize: 230, letterSpacing: 6, color: '#F6C453',
            WebkitTextStroke: '10px #2A1408', paintOrder: 'stroke fill', textShadow: '0 14px 0 #7A3D12, 0 22px 30px rgba(0,0,0,0.5)',
            transform: `translateY(${Math.sin(f / 6 + i) * 4}px) rotate(${Math.sin(f / 9 + i * 1.7) * 2}deg)`, width: c === ' ' ? 60 : undefined,
          }}>{c}</span>
        ))}
      </div>
      <div style={{position: 'absolute', top: 640, width: '100%', textAlign: 'center', opacity: sub, fontFamily: F.serif, color: '#F8E9CF'}}>
        <div style={{fontSize: 40, letterSpacing: 10, textTransform: 'uppercase', opacity: 0.8}}>{episode}</div>
        <div style={{fontFamily: F.hand, fontSize: 86, marginTop: 6}}>"{title}"</div>
      </div>
    </AbsoluteFill>
  );
};

// Channel sting (≈2 s): Beryl's head pops up from the bottom edge mid-laugh, catches herself, ducks away.
export const BerylSting: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const up = spring({frame: f, fps, config: {damping: 10, stiffness: 160}});
  const down = interpolate(f, [44, 56], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
  const y = 1080 - up * 560 + down * 700;
  const laughing = f < 30;
  const shape = laughing ? ['wide', 'tongue', 'wide', 'medium'][Math.floor(f / 3) % 4] : 'closed';
  const dir = laughing ? 'beryl' : 'beryl-mort';
  const s = 0.6;
  return (
    <AbsoluteFill style={{background: '#0C130F'}}>
      <div style={{position: 'absolute', left: 960 - (BE.w * s) / 2, top: y, width: BE.w * s, height: BE.h * s, transform: `rotate(${laughing ? Math.sin(f / 2) * 4 : -3}deg)`}}>
        <Img src={staticFile(`rig/${dir}/${shape}.png`)} style={{width: '100%', height: '100%'}} />
      </div>
      <div style={{position: 'absolute', top: 150, width: '100%', textAlign: 'center', fontFamily: F.title, fontSize: 120, color: '#F6C453', WebkitTextStroke: '6px #2A1408', paintOrder: 'stroke fill', opacity: interpolate(f, [8, 16, 44, 52], [0, 1, 1, 0], clamp)}}>
        GERM WARS
      </div>
    </AbsoluteFill>
  );
};
