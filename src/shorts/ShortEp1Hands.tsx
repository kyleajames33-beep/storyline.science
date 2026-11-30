import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, interpolate} from 'remotion';
import {BeatScalpel, BeatRoute, BeatChlorine} from '../science/Beats';
import {Ward} from '../scenes/sets/Vienna';
import {Talker, timeline} from '../scene/engine';
import {F, loadFonts} from '../brand/fonts';

// Vertical Short (1080×1920) cut from Ep1: "What was on their hands" (Shorts list #4 in docs/episodes/ep1-semmelweis.md).
// Hook → the scalpel beat → Des and Jayden → the route → the chlorine → the payoff → "full story" end card.
// 16:9 material sits in the middle over a blurred, zoomed copy of itself (full-bleed), with big captions below.

loadFonts();
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// a 1920×1080 component shown in a vertical frame: blurred fill behind, sharp 16:9 panel in the middle
const Panel: React.FC<{children: React.ReactNode; zoom?: number}> = ({children, zoom = 1}) => {
  const s = (1080 / 1920) * zoom;
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: (1080 - 1920 * 1.9) / 2, top: (1920 - 1080 * 1.9) / 2, width: 1920, height: 1080, transform: 'scale(1.9)', transformOrigin: '0 0', filter: 'blur(28px) brightness(0.45) saturate(1.2)'}}>{children}</div>
      <div style={{position: 'absolute', left: (1080 - 1920 * s) / 2, top: 700 - (1080 * s) / 2 + 60, width: 1920, height: 1080, transform: `scale(${s})`, transformOrigin: '0 0', boxShadow: '0 30px 80px rgba(0,0,0,0.7)', borderRadius: 18 / s, overflow: 'hidden'}}>{children}</div>
    </AbsoluteFill>
  );
};

const Big: React.FC<{text: string; f: number; at: number; to?: number; y?: number; size?: number; color?: string}> = ({text, f, at, to = 1e9, y = 1250, size = 76, color = '#FFF6E2'}) => {
  const o = interpolate(f, [at, at + 8, to - 8, to], [0, 1, 1, 0], clamp);
  const pop = interpolate(f, [at, at + 8], [0.9, 1], clamp);
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: y, textAlign: 'center', opacity: o, transform: `scale(${pop})`, fontFamily: F.title, fontSize: size, lineHeight: 1.05, color, WebkitTextStroke: '8px #120B06', paintOrder: 'stroke fill', textShadow: '0 8px 0 #120B06'}}>{text}</div>
  );
};

const Hook: React.FC<{f: number}> = ({f}) => (
  <>
    <Big f={f} at={0} to={95} y={110} size={96} text="DOCTORS IN 1847" />
    <Big f={f} at={6} to={95} y={215} size={96} color="#B98CFF" text="HAD THIS ON THEIR HANDS" />
    <Big f={f} at={95} y={220} size={64} text="WHAT WAS ON THEIR HANDS" />
  </>
);

// Des and Jayden, full-bleed vertical close-ups over the ward
const LINES = timeline([
  {who: 'des', text: "I'd want a bit of a rinse first. Just out of manners.", pause: 18},
  {who: 'jayden', text: "Wait. The doctors are what's killing them?", pause: 16},
], 10);
const TALK_DUR = LINES[1].end + 16;
const Talk: React.FC = () => {
  const f = useCurrentFrame();
  const who = f < LINES[1].start - 6 ? 'des' : 'jayden';
  const l = LINES.find((q) => f >= q.start - 3 && f < q.end + 14);
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: (1080 - 1920 * 1.9) / 2 + 300, top: 0, width: 1920, height: 1080, transform: 'scale(1.9)', transformOrigin: '0 0', filter: 'blur(6px) brightness(0.7)'}}><Ward f={f} /></div>
      {who === 'des'
        ? <Talker rig="des-34" who="des" lines={LINES} f={f} x={470} y={4150} height={3900} />
        : <Talker rig="jayden-34" who="jayden" lines={LINES} f={f} x={560} y={1990} height={1420} />}
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(0,0,0,0.75) 100%)'}} />
      {l && <Big f={f} at={l.start - 3} to={l.end + 14} y={1430} size={70} text={l.text.toUpperCase()} />}
      <div style={{position: 'absolute', top: 1370, width: '100%', textAlign: 'center', fontFamily: F.heavy, fontSize: 38, letterSpacing: 4, color: '#3FC1B0'}}>{l ? (l.who === 'des' ? 'DES' : 'JAYDEN') : ''}</div>
    </AbsoluteFill>
  );
};

const Payoff: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Panel><Ward f={f} deaths="1 in 100" /></Panel>
      <Big f={f} at={4} y={1250} size={84} text="DEATHS FELL FROM" />
      <Big f={f} at={14} y={1350} size={110} color="#FF4A36" text="1 IN 10" />
      <Big f={f} at={26} y={1470} size={84} text="TO ABOUT 1 IN 100" />
    </>
  );
};

const EndCard: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%, #1F3A36, #0B0F10 70%)'}}>
      <Big f={f} at={0} y={560} size={96} text="THEY LOCKED HIM UP" />
      <Big f={f} at={8} y={680} size={96} color="#3FC1B0" text="FOR SAYING IT" />
      <Big f={f} at={24} y={1060} size={60} text="FULL STORY:" />
      <Big f={f} at={28} y={1140} size={84} text="GERM WARS · EP 1" />
    </AbsoluteFill>
  );
};

// running order (frames at 30 fps)
const PARTS: {id: string; dur: number; render: () => React.ReactNode}[] = [
  {id: 'scalpel', dur: 420, render: () => <ScalpelPart />},
  {id: 'talk', dur: TALK_DUR, render: () => <Talk />},
  {id: 'route', dur: 300, render: () => <RoutePart />},
  {id: 'chlorine', dur: 290, render: () => <ChlorinePart />},
  {id: 'payoff', dur: 120, render: () => <Payoff />},
  {id: 'end', dur: 100, render: () => <EndCard />},
];

const ScalpelPart: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Panel><BeatScalpel /></Panel>
      <Hook f={f} />
      <Big f={f} at={72} to={250} y={1300} size={84} color="#B98CFF" text="STREPTOCOCCUS" />
      <Big f={f} at={80} to={250} y={1400} size={64} text="BACTERIA. FROM THE CORPSES." />
      <Big f={f} at={250} y={1320} size={70} text="NOBODY KNEW THEY EXISTED" />
    </>
  );
};
// the route beat from its 150th frame (diagram, then the blood): sequence offset keeps the beat's own timing
const RoutePart: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Sequence from={-150}><Panel><BeatRoute /></Panel></Sequence>
      <Big f={f} at={10} to={140} y={1300} size={70} text="CORPSE → HANDS → WOUND → BLOOD" />
      <Big f={f} at={170} y={1300} size={84} text="THEN THEY DOUBLE." />
      <Big f={f} at={200} y={1410} size={84} color="#FF4A36" text="AND DOUBLE AGAIN." />
    </>
  );
};
const ChlorinePart: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Panel><BeatChlorine /></Panel>
      <Big f={f} at={70} to={190} y={1300} size={80} text="ONE BASIN OF CHLORINE" />
      <Big f={f} at={200} y={1300} size={80} color="#C8F0A8" text="AND THE CHAIN BREAKS" />
    </>
  );
};

export const SHORT_EP1_FRAMES = PARTS.reduce((a, p) => a + p.dur, 0);
export const ShortEp1Hands: React.FC = () => {
  let at = 0;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {PARTS.map((p) => { const from = at; at += p.dur; return <Sequence key={p.id} from={from} durationInFrames={p.dur}>{p.render()}</Sequence>; })}
    </AbsoluteFill>
  );
};
