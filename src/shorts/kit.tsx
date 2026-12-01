import React from 'react';
import {AbsoluteFill, Img, Series, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {F, loadFonts} from '../brand/fonts';
import {Action, castHeight} from '../scene/Action';
import {LightMatch, Plate} from '../scene/Plate';
import plates from '../plates.json';
import motion from '../motion-library.json';

loadFonts();

export const SHORT_FORMAT = {fps: 30, width: 1080, height: 1920};
const END_SECONDS = 3;
const {fps, width, height} = SHORT_FORMAT;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

type PlateName = keyof typeof plates;
type Actor = {
  name: keyof typeof motion;
  unit: number;
  top?: number;
  x?: number;
  flip?: boolean;
  hold?: number;
};
type Shot = {
  seconds: number;
  plate: PlateName;
  // Horizontal source pixel along the original 1920-wide plate.
  focus?: number;
  move?: number;
  actor?: Actor;
  caption?: string;
  speaker?: string;
  detail?: string;
  detailTop?: number;
  insert?: React.FC<{frame: number; progress: number}>;
  prop?: {file: string; width: number; top: number; rotate?: number};
  soften?: boolean;
};
type Short = {
  hook: string;
  accent: string;
  opening: Shot;
  shots: Shot[];
};

const Backdrop: React.FC<{shot: Shot; frame: number; progress: number}> = ({shot, frame, progress}) => {
  const scale = height / 1080 * (1.03 + progress * 0.08);
  const left = width / 2 - ((shot.focus ?? 960) + (shot.move ?? 34) * progress) * scale;
  return (
    <div style={{
      position: 'absolute', width: 1920, height: 1080, left, top: (height - 1080 * scale) / 2,
      transform: `scale(${scale})`, transformOrigin: '0 0',
      filter: (shot.soften ?? shot.actor?.name.endsWith('-cu')) ? 'blur(5px) brightness(0.75)' : undefined,
    }}>
      <Plate name={shot.plate} f={frame} cameo={false} />
    </div>
  );
};

const Caption: React.FC<{text: string; speaker?: string; accent: string}> = ({text, speaker, accent}) => (
  <div style={{
    position: 'absolute', bottom: 450, left: 70, right: 142, textAlign: 'center',
    font: '700 58px/1.14 system-ui, sans-serif', color: '#fff8e8',
  }}>
    <div style={{display: 'inline-block', padding: '16px 27px 20px', background: '#101313f5', borderRadius: 14}}>
      {speaker && <div style={{
        marginBottom: 7, font: `30px ${F.heavy}`, color: accent, letterSpacing: 2, textTransform: 'uppercase',
      }}>{speaker}</div>}
      {text}
    </div>
  </div>
);

const PortraitShot: React.FC<{shot: Shot; accent: string; hook?: string}> = ({shot, accent, hook}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, shot.seconds * fps - 1], [0, 1], clamp);
  const {actor, prop, insert: Insert} = shot;
  const anchor = actor ? (actor.top ?? 335) + castHeight(actor.name, actor.unit) : 0;
  const portraitFade = actor?.name.endsWith('-cu')
    ? `linear-gradient(black ${anchor - 80}px, transparent ${anchor + 32}px)`
    : undefined;
  return (
    <AbsoluteFill style={{background: '#151414', overflow: 'hidden'}}>
      <Backdrop shot={shot} frame={frame} progress={progress} />
      {Insert && <Insert frame={frame} progress={progress} />}
      {prop && <Img src={staticFile(`props/${prop.file}.png`)} style={{
        position: 'absolute', top: prop.top, left: '48%', width: prop.width,
        transform: `translateX(-50%) rotate(${prop.rotate ?? 0}deg) scale(${1 + progress * 0.06})`,
        filter: 'drop-shadow(0 20px 22px #110705aa)',
      }} />}
      {actor && <AbsoluteFill style={{maskImage: portraitFade}}>
        <LightMatch name={shot.plate} f={frame}>
          <Action name={actor.name} f={frame} unit={actor.unit}
            x={(actor.x ?? 520) - progress * 18} y={anchor}
            flip={actor.flip} hold={actor.hold ?? 4} shadow={false} />
        </LightMatch>
      </AbsoluteFill>}
      <AbsoluteFill style={{
        background: 'linear-gradient(180deg, #0b0b0e21, transparent 24%, transparent 58%, #110d10b0 100%)',
      }} />
      {shot.detail && <div style={{
        position: 'absolute', top: shot.detailTop ?? 455, left: 75, right: 135, padding: '38px 26px',
        background: '#101313ed', borderLeft: `7px solid ${accent}`, textAlign: 'center',
        font: `108px/1.1 ${F.title}`, color: '#fff6e0', whiteSpace: 'pre-line',
      }}>{shot.detail}</div>}
      {hook && <div style={{
        position: 'absolute', top: 900, left: 68, right: 124, transform: 'translateY(-50%)',
        padding: '28px 34px 34px', background: '#101313eb', borderLeft: `8px solid ${accent}`,
        font: `94px/1.06 ${F.title}`, color: '#fff6e0', textWrap: 'balance',
      }}>{hook}</div>}
      {shot.caption && <Caption text={shot.caption} speaker={shot.speaker} accent={accent} />}
    </AbsoluteFill>
  );
};

const EndCard: React.FC<{accent: string}> = ({accent}) => (
  <AbsoluteFill style={{
    background: `radial-gradient(ellipse at 48% 40%, ${accent}30, #131919 58%)`,
    justifyContent: 'center', alignItems: 'center', paddingBottom: 280, paddingRight: 40, color: '#fff6e0',
  }}>
    <div style={{font: `170px/1.06 ${F.title}`}}>Des &amp; Mate</div>
    <div style={{width: 140, height: 6, margin: '32px 0 40px', background: accent}} />
    <div style={{font: `52px/1.2 ${F.serif}`}}>Full episode on the channel</div>
  </AbsoluteFill>
);

export const makeShort = ({hook, accent, opening, shots}: Short) => {
  const cuts = [opening, ...shots];
  const component: React.FC = () => (
    <Series>
      {cuts.map((shot, index) => (
        <Series.Sequence key={index} name={shot.caption ?? hook} durationInFrames={shot.seconds * fps}>
          <PortraitShot shot={shot} accent={accent} hook={index === 0 ? hook : undefined} />
        </Series.Sequence>
      ))}
      <Series.Sequence name="Des & Mate" durationInFrames={END_SECONDS * fps}>
        <EndCard accent={accent} />
      </Series.Sequence>
    </Series>
  );
  return {
    component,
    durationInFrames: (cuts.reduce((sum, shot) => sum + shot.seconds, END_SECONDS)) * fps,
  };
};
