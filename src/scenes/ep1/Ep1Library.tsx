import React from 'react';
import {AbsoluteFill, Img, Series, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Action, actionLength} from '../../scene/Action';
import {Camera, timeline} from '../../scene/engine';
import {LightMatch, Plate, hasPlate} from '../../scene/Plate';
import {closeUpRigFor} from '../../scene/closeUpRigs';
import {Talker} from '../../scene/Talker';
import {LibraryInsert} from './ep1LibraryInserts';
import {shots, type Actor, type Shot} from './ep1LibraryShots';

export const EP1_LIBRARY_FPS = 30;
const seconds = (value: number) => Math.round(value * EP1_LIBRARY_FPS);
const TABLE_READ_FRAMES_PER_CHARACTER = 1.95;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const names: Record<string, string> = {
  anna: 'Anna', des: 'Des', mate: 'Mate', jayden: 'Jayden', beryl: 'Beryl', craig: 'Craig',
  doctor: 'Doctor', semmelweis: 'Semmelweis', kolletschka: 'Kolletschka', senior: 'Senior Physician',
};

export const ep1LibraryTimeline = shots.map((shot) => {
  const lines = timeline(
    (shot.lines ?? []).map(([who, text, pause]) => ({who, text, pause: pause === undefined ? undefined : seconds(pause), fpc: TABLE_READ_FRAMES_PER_CHARACTER})),
    seconds(shot.lead ?? 0.6),
  );
  const lastLine = lines[lines.length - 1];
  const duration = Math.max(seconds(shot.seconds), lastLine ? lastLine.end + seconds(0.75) : 0);
  const talkCuts = lines.flatMap((line, i) => {
    const setting = shot.talk?.[i];
    if (!setting) return [];
    const rig = closeUpRigFor(line.who);
    if (!rig) return [];
    const options = setting === true ? {} : setting;
    const lead = seconds(options.reaction?.seconds ?? 0);
    const from = Math.max(lines[i - 1]?.end ?? 0, line.start - lead);
    const next = lines[i + 1];
    const nextSetting = shot.talk?.[i + 1];
    const nextFlip = nextSetting === true ? false : Boolean(nextSetting?.flip);
    const holdThroughPause = next?.who === line.who && nextSetting && nextFlip === Boolean(options.flip);
    const nextLead = nextSetting === true ? 0 : seconds(nextSetting?.reaction?.seconds ?? 0);
    const until = holdThroughPause ? Math.max(line.end, next.start - nextLead) : line.end;
    return [{line, rig, from, until, ...options}];
  });
  return {...shot, lines, talkCuts, duration};
});

export const EP1_LIBRARY_FRAMES = ep1LibraryTimeline.reduce((sum, shot) => sum + shot.duration, 0);

const Performance: React.FC<{actor: Actor; f: number; unit: number}> = ({actor, f, unit}) => {
  const step = [...actor.steps].reverse().find(({at}) => f >= seconds(at ?? 0));
  if (!step || (actor.until !== undefined && f >= seconds(actor.until))) return null;
  const start = seconds(step.at ?? 0);
  const name = actionLength(step.name) ? step.name : step.fallback;
  if (!name) return null;
  const max = actionLength(name, step.hold, step.holds);

  const [x, y, endX, endY, from, to] = actor.travel ?? [actor.x, actor.y, actor.x, actor.y, 0, 1];
  const progress = interpolate(f, [seconds(from), seconds(to)], [0, 1], clamp);
  const startUnit = actor.unit ?? unit;
  const drawing = <Action name={name} unit={startUnit + ((actor.endUnit ?? startUnit) - startUnit) * progress} x={x + (endX - x) * progress}
    y={y + (endY - y) * progress} flip={actor.flip} shadow={actor.shadow}
    f={step.once ? Math.min(f, start + max - 1) : f} from={start} hold={step.hold} holds={step.holds} />;
  return actor.mask ? <AbsoluteFill style={{clipPath: actor.mask}}>{drawing}</AbsoluteFill> : drawing;
};

const TextCard: React.FC<{heading: string; detail?: string; placeholder?: boolean}> = ({
  heading, detail, placeholder,
}) => (
  <AbsoluteFill style={{
    alignItems: 'center', justifyContent: 'center', textAlign: 'center',
    background: '#151d1e', color: '#fff0d7', fontFamily: 'Georgia, serif', padding: '0 220px',
  }}>
    {placeholder && <div style={{color: '#efbd77', font: 'bold 29px system-ui', letterSpacing: 8, marginBottom: 28}}>
      PLACEHOLDER
    </div>}
    <div style={{fontSize: placeholder ? 62 : 108, fontWeight: 'bold'}}>{heading}</div>
    {detail && <div style={{fontSize: 46, marginTop: 24, lineHeight: 1.3}}>{detail}</div>}
  </AbsoluteFill>
);

const Subtitle: React.FC<{speaker?: string; children: React.ReactNode}> = ({speaker, children}) => (
  <div style={{
    position: 'absolute', bottom: 42, left: '50%', transform: 'translateX(-50%)',
    width: 'max-content', maxWidth: 1510, boxSizing: 'border-box', padding: '15px 28px',
    background: 'rgba(13,16,18,0.94)', color: '#fff8ec', borderRadius: 8,
    textAlign: 'center', font: '44px/1.18 system-ui, sans-serif',
  }}>
    {speaker && <span style={{
      display: 'block', marginBottom: 5, fontSize: 24, fontWeight: 700, letterSpacing: 3,
      textTransform: 'uppercase', color: '#efbd77',
    }}>{speaker}</span>}
    {children}
  </div>
);

const ArtLayer: React.FC<{layer: NonNullable<Shot['layers']>[number]}> = ({layer}) => {
  const [src, left, top, width] = layer;
  return <Img src={staticFile(src)} style={{position: 'absolute', left, top, width}} />;
};

const LibraryShot: React.FC<{shot: (typeof ep1LibraryTimeline)[number]}> = ({shot}) => {
  const f = useCurrentFrame();
  const line = shot.lines.find(({start, end}) => f >= start && f < end);
  const talk = shot.talkCuts.find(({from, until}) => f >= from && f < until);
  const [x, y, z, endX, endY, endZ] = shot.camera ?? [960, 540, 1, 960, 540, 1.06];
  const keys = [{f: 0, x, y, z}, {f: shot.duration - 1, x: endX, y: endY, z: endZ}];
  const plate = shot.plate && hasPlate(shot.plate) ? shot.plate : undefined;
  const missing = [
    ...(shot.missing ?? []),
    ...(shot.plate && !plate ? [shot.plate] : []),
    ...(shot.actors ?? []).flatMap(({steps}) => steps.filter(({name}) => !actionLength(name)).map(({name}) => name)),
  ];
  const missingArt = [...new Set(missing)].join(' · ');

  return (
    <AbsoluteFill style={{background: '#101415'}}>
      {talk && plate ? <>
        <AbsoluteFill style={{filter: 'blur(12px) brightness(.74)', transform: 'scale(1.16)'}}>
          <Plate name={plate} f={f} cameo={false} />
        </AbsoluteFill>
        <LightMatch name={plate} f={f}>
          <Talker rig={talk.rig} who={talk.line.who} f={f - talk.from}
            lines={[{...talk.line, start: talk.line.start - talk.from, end: talk.line.end - talk.from}]}
            x={talk.flip ? 1120 : 800} y={1160} height={1030} flip={talk.flip} breathe={0}
            seed={shot.title + talk.line.start}
            blinkAt={talk.blink === undefined ? undefined : talk.line.start - talk.from + seconds(talk.blink)}
            expression={f < talk.line.start ? talk.reaction?.expression : undefined} />
        </LightMatch>
      </> : <Camera keys={keys} f={f}>
        {plate && <>
          <Plate name={plate} f={f} cameo={false} />
          {shot.detail && <AbsoluteFill style={{background: 'radial-gradient(ellipse, #131818b8 10%, #131818ee 82%)'}} />}
          {shot.insert && <LibraryInsert kind={shot.insert} f={f} duration={shot.duration} />}
          <LightMatch name={plate} f={f}>
            {(shot.actors ?? []).map((actor, i) => <Performance key={i} actor={actor} f={f} unit={shot.unit ?? 400} />)}
            {(shot.layers ?? []).map((layer) => <ArtLayer key={layer[0]} layer={layer} />)}
          </LightMatch>
        </>}
        {!plate && shot.card && <TextCard heading={shot.card[0]} detail={shot.card[1]} />}
        {!plate && missingArt && <TextCard placeholder heading={shot.title} detail={missingArt} />}
      </Camera>}
      {plate && !talk && missingArt && <div style={{
        position: 'absolute', right: 32, top: 32, maxWidth: 1300, padding: '10px 18px',
        background: 'rgba(13,16,18,0.94)', color: '#ffe2b0', font: 'bold 25px system-ui',
      }}>PLACEHOLDER · {missingArt}</div>}
      {line && <Subtitle speaker={names[line.who]}>{line.text}</Subtitle>}
      {!line && shot.caption && <Subtitle>{shot.caption}{shot.crossOut && (
        <> <span style={{textDecoration: f >= seconds(2.8) ? 'line-through' : undefined}}>{shot.crossOut}</span></>
      )}</Subtitle>}
    </AbsoluteFill>
  );
};

export const Ep1Library: React.FC = () => (
  <Series>
    {ep1LibraryTimeline.map((shot) => (
      <Series.Sequence key={shot.title} name={shot.title} durationInFrames={shot.duration}>
        <LibraryShot shot={shot} />
      </Series.Sequence>
    ))}
  </Series>
);
