import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {Dust, Grain, ramp, clamp} from './Paint';
import {F, loadFonts} from './fonts';
import {GermWarsTitle} from './TitleCard';

loadFonts();

export const episodes = [
  {number: 1, title: 'Wash Your Hands', tease: 'The man who stopped an epidemic by taking the handle off a pump.'},
  {number: 2, title: 'Take the Handle Off', tease: 'The cook who never got sick.'},
  {number: 3, title: 'The Cook Who Never Got Sick', tease: 'The doctor who stopped smallpox with a cow.'},
  {number: 4, title: 'The Cow', tease: 'Pasteur puts his vaccine to the test in a public showdown.'},
];

export const EpisodeTitle: React.FC<{number: number; title: string}> = ({number, title}) => (
  <AbsoluteFill style={{background: '#171717'}}>
    <GermWarsTitle episode={`Episode ${number}`} title={title} />
    <Grain opacity={0.46} />
  </AbsoluteFill>
);

const CardBackdrop: React.FC<{f: number}> = ({f}) => (
  <AbsoluteFill style={{background: 'radial-gradient(ellipse at 48% 44%, #644332 0%, #392730 40%, #1a1720 73%, #141218 94%)'}}>
    <Dust frame={f} count={36} />
    <Grain opacity={0.62} />
  </AbsoluteFill>
);

const Rule: React.FC<{color?: string}> = ({color = '#dab486'}) => (
  <svg width="386" height="31" viewBox="0 0 386 31">
    <path d="M2 17l158-2m66 0 158 2M170 15l23-8 23 8-23 8Z" fill="none" stroke={color} strokeWidth="2" />
  </svg>
);

export const ElapsedCard: React.FC<{text: string}> = ({text}) => {
  const f = useCurrentFrame();
  const arrive = ramp(f, 1, 13);
  return (
    <AbsoluteFill>
      <CardBackdrop f={f} />
      <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 29,
        opacity: arrive, transform: `translateY(${(1 - arrive) * 14}px)`, color: '#ffe4ba', textAlign: 'center'}}>
        <Rule />
        <div style={{fontFamily: F.title, fontSize: 124, letterSpacing: 9, lineHeight: 1.1,
          textShadow: '0 6px #241821, 0 11px 25px #21151d'}}>{text}</div>
        <Rule />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const DateCaption: React.FC<{date?: string; text: string}> = ({date, text}) => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const enter = ramp(f, 2, 13);
  const opacity = enter * ramp(durationInFrames - f, 1, 11);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 98, bottom: 76, maxWidth: 1480, minWidth: 525, padding: '23px 89px 25px 30px',
        opacity, transform: `translateX(${(1 - enter) * -25}px)`, borderLeft: '5px solid #ddb079',
        background: 'linear-gradient(90deg, #211821f8 0%, #2d2026e9 84%, #2d2026c0 96%, #2d202600)',
        color: '#fff0d2', textShadow: '0 3px 6px #19131a'}}>
        <Grain opacity={0.38} />
        {date && <div style={{fontFamily: F.serif, fontWeight: 650, fontSize: 31, color: '#f2c18b', marginBottom: 6, letterSpacing: 1.4}}>{date}</div>}
        <div style={{fontFamily: F.hand, fontSize: 48, lineHeight: 1.17}}>{text}</div>
      </div>
    </AbsoluteFill>
  );
};

export const EndTease: React.FC<{text: string}> = ({text}) => {
  const f = useCurrentFrame();
  const enter = interpolate(f, [8, 27], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <CardBackdrop f={f} />
      <div style={{position: 'absolute', top: 271, width: '100%', textAlign: 'center', fontFamily: F.title, fontSize: 112,
        color: '#f5c881', letterSpacing: 7, textShadow: '0 6px #261b23'}}>NEXT TIME</div>
      <div style={{position: 'absolute', top: 444, width: '100%', textAlign: 'center'}}><Rule /></div>
      <div style={{position: 'absolute', top: 535 + 14 * (1 - enter), left: 300, right: 300, textAlign: 'center',
        fontFamily: F.hand, fontSize: 72, lineHeight: 1.22, color: '#fff0d5', opacity: enter, textShadow: '0 5px 13px #1b1320d9'}}>{text}</div>
    </AbsoluteFill>
  );
};
