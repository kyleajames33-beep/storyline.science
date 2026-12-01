import React, {useMemo} from 'react';
import {AbsoluteFill, Freeze, Img, Series, getStaticFiles, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Action, actionLength} from '../../scene/Action';
import {LightMatch, Plate, hasPlate} from '../../scene/Plate';
import {Camera, timeline} from '../../scene/engine';
import {CesspitToWell, GlassToGut} from '../../science/Inserts';
import {SnowMap} from './SnowMap';
import {shots, type Actor, type Shot} from './ep2LibraryShots';

export const EP2_LIBRARY_FPS = 30;
const frames = (seconds: number) => Math.round(seconds * EP2_LIBRARY_FPS);
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const FRAMES_PER_CHARACTER = 1.95;

const speakerNames: Record<string, string> = {
  des: 'Des', jayden: 'Jayden', mate: 'Mate', beryl: 'Beryl', craig: 'Craig', lizzie: 'Lizzie',
  whitehead: 'Whitehead', snow: 'Snow', 'snow-vo': 'Snow (voice-over)', chairman: 'Chairman',
  official: 'Official', mary: 'Woman',
};

export const ep2LibraryTimeline = shots.map((shot) => {
  const lines = timeline((shot.lines ?? []).map(([who, text, pause]) => ({
    who, text, pause: pause === undefined ? undefined : frames(pause), fpc: FRAMES_PER_CHARACTER,
  })), frames(shot.lead ?? 0.6));
  const lastLine = lines[lines.length - 1];
  const duration = Math.max(frames(shot.seconds), lastLine ? lastLine.end + frames(0.75) : 0);
  return {...shot, lines, duration};
});

export const EP2_LIBRARY_FRAMES = ep2LibraryTimeline.reduce((total, shot) => total + shot.duration, 0);

const resolveAction = ({name, fallback}: Actor['steps'][number]) =>
  actionLength(name) ? name : fallback && actionLength(fallback) ? fallback : undefined;

const Performance: React.FC<{actor: Actor; frame: number; unit: number}> = ({actor, frame, unit}) => {
  const step = [...actor.steps].reverse().find(({at}) => frame >= frames(at ?? 0));
  if (!step || (actor.until !== undefined && frame >= frames(actor.until))) return null;

  const name = resolveAction(step);
  if (!name) return null;
  const start = frames(step.at ?? 0);
  const end = start + actionLength(name, step.hold) - 1;
  const travel = actor.travel;
  const progress = travel ? interpolate(frame, [frames(travel.start), frames(travel.end)], [0, 1], clamp) : 0;
  const size = actor.unit ?? unit;
  return <Action name={name} from={start} f={step.once ? Math.min(frame, end) : frame}
    x={actor.x + ((travel?.x ?? actor.x) - actor.x) * progress}
    y={actor.y + ((travel?.y ?? actor.y) - actor.y) * progress}
    unit={size + ((travel?.unit ?? size) - size) * progress}
    flip={actor.flip} shadow={actor.shadow} hold={step.hold} />;
};

const Card: React.FC<{title: string; detail?: string; placeholder?: boolean}> = ({title, detail, placeholder}) => (
  <AbsoluteFill style={{
    alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 220px 65px',
    background: 'radial-gradient(ellipse at center, #26312e 0%, #101817 75%)',
    color: '#fff0d7', fontFamily: 'Georgia, serif',
  }}>
    {placeholder && <div style={{color: '#efbd77', font: 'bold 29px system-ui', letterSpacing: 8, marginBottom: 25}}>
      PLACEHOLDER
    </div>}
    <div style={{fontSize: placeholder ? 64 : 106, fontWeight: 700}}>{title}</div>
    {detail && <div style={{fontSize: 45, lineHeight: 1.2, marginTop: 25}}>{detail}</div>}
  </AbsoluteFill>
);

const Subtitle: React.FC<{speaker?: string; children: React.ReactNode; top?: boolean}> = ({speaker, children, top}) => (
  <div style={{
    position: 'absolute', top: top ? 44 : undefined, bottom: top ? undefined : 42,
    left: '50%', transform: 'translateX(-50%)', width: 'max-content', maxWidth: 1510,
    boxSizing: 'border-box', padding: '14px 28px', background: 'rgba(13,16,18,0.94)',
    color: '#fff8ec', borderRadius: 8, textAlign: 'center', font: '44px/1.18 system-ui, sans-serif',
  }}>
    {speaker && <span style={{
      display: 'block', marginBottom: 5, fontSize: 24, fontWeight: 700, letterSpacing: 3,
      textTransform: 'uppercase', color: '#efbd77',
    }}>{speaker}</span>}
    {children}
  </div>
);

const Insert: React.FC<{kind: NonNullable<Shot['insert']>; frame: number; duration: number}> = ({kind, frame, duration}) => {
  switch (kind) {
    case 'map-fill':
      return <Freeze frame={Math.floor(frame * 245 / duration)}><SnowMap variant="fill" /></Freeze>;
    case 'map-reveal':
      return <SnowMap variant="reveal" />;
    case 'map-legacy':
      return <Freeze frame={120}><SnowMap variant="reveal" /></Freeze>;
    case 'water':
      return <GlassToGut />;
    case 'gut':
      return <Freeze frame={frame + 300}><GlassToGut /></Freeze>;
    case 'seep':
      return <CesspitToWell />;
  }
};

const resolveProp = ({asset, fallback}: NonNullable<Shot['props']>[number], files: Set<string>) =>
  [asset, fallback].filter(Boolean).map((name) => `props/${name}.png`).find((path) => files.has(path));

const LibraryShot: React.FC<{shot: (typeof ep2LibraryTimeline)[number]}> = ({shot}) => {
  const f = useCurrentFrame();
  const files = useMemo(() => new Set(getStaticFiles().map(({name}) => name)), []);
  const line = shot.lines.find(({start, end}) => f >= start && f < end);
  const [x, y, z, endX, endY, endZ] = shot.camera ?? [960, 540, 1, 960, 540, 1.06];
  const keys = [{f: 0, x, y, z}, {f: shot.duration - 1, x: endX, y: endY, z: endZ}];
  const requestedPlate = shot.plateChange && f >= frames(shot.plateChange.at) ? shot.plateChange.name : shot.plate;
  const primary = requestedPlate && hasPlate(requestedPlate) ? requestedPlate : undefined;
  const plate = primary ?? (shot.fallbackPlate && hasPlate(shot.fallbackPlate) ? shot.fallbackPlate : undefined);
  const layers = (shot.props ?? []).map((layer) => ({...layer, path: resolveProp(layer, files)}));
  const missing = [...new Set([
    ...(requestedPlate && !primary ? [requestedPlate] : []),
    ...(shot.missing ?? []),
    ...(shot.actors ?? []).flatMap(({steps}) => steps.filter((step) => !resolveAction(step)).map(({name}) => name)),
    ...layers.filter(({path}) => !path).map(({asset}) => asset),
  ])];
  const detail = missing.join(' · ');

  return <AbsoluteFill style={{background: '#000'}}>
    {shot.insert && <Insert kind={shot.insert} frame={f} duration={shot.duration} />}
    {plate && <Camera keys={keys} f={f}>
      <Plate name={plate} f={f} cameo={false} />
      {shot.koala && <Img src={staticFile('scene/hist/koala-frame.png')}
        style={{position: 'absolute', left: 636, top: 246, width: 106, filter: 'brightness(0.7) saturate(0.85)'}} />}
      <LightMatch name={plate} f={f}>
        {layers.map(({asset, path, x: left, y: top, width, transform}) => path &&
          <Img key={asset} src={staticFile(path)} style={{position: 'absolute', left, top, width, transform}} />)}
        {(shot.actors ?? []).map((actor, i) => <Performance key={i} actor={actor} frame={f} unit={shot.unit ?? 400} />)}
      </LightMatch>
    </Camera>}
    {shot.card && <Card title={shot.card[0]} detail={shot.card[1]} />}
    {!plate && detail && <Card title={shot.title} detail={detail} placeholder />}
    {plate && !shot.insert && missing.length > 0 && <div style={{
      position: 'absolute', right: 32, top: 32, maxWidth: 1250, padding: '12px 19px',
      background: 'rgba(13,16,18,0.94)', borderRadius: 6, color: '#ffe2b0', font: 'bold 25px system-ui',
    }}>PLACEHOLDER · {missing.join(' · ')}</div>}
    {line && <Subtitle speaker={speakerNames[line.who]} top={Boolean(shot.insert)}>{line.text}</Subtitle>}
    {shot.caption && !(line && shot.insert) && <Subtitle top={shot.lines.length > 0 || Boolean(shot.insert)}>{shot.caption}</Subtitle>}
  </AbsoluteFill>;
};

export const Ep2Library: React.FC = () => (
  <Series>
    {ep2LibraryTimeline.map((shot) => (
      <Series.Sequence key={shot.title} name={shot.title} durationInFrames={shot.duration}>
        <LibraryShot shot={shot} />
      </Series.Sequence>
    ))}
  </Series>
);
