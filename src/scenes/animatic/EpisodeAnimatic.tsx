import React, {useMemo} from 'react';
import {AbsoluteFill, getStaticFiles, Img, interpolate, Series, staticFile, useCurrentFrame} from 'remotion';
import {Action, castHeight} from '../../scene/Action';
import {LightMatch, Plate} from '../../scene/Plate';
import {assetResolver} from './assets';
import {frames, type ActionCue, type Shot, type Stage} from './shots';

type Resolver = ReturnType<typeof assetResolver>;

const Label: React.FC<{name: string; detail: string; style?: React.CSSProperties}> = ({name, detail, style}) => (
  <div style={{
    boxSizing: 'border-box', padding: 16, border: '2px solid #ab8358', borderRadius: 8,
    background: '#172423f5', color: '#fff0d7', textAlign: 'center',
    font: '25px/1.25 system-ui, sans-serif', overflowWrap: 'anywhere', ...style,
  }}>
    <div style={{fontSize: 17, fontWeight: 700, letterSpacing: 2, color: '#efbd77'}}>PLACEHOLDER</div>
    <div style={{fontWeight: 700, marginTop: 5}}>{name}</div>
    <div style={{fontSize: 20, marginTop: 4}}>{detail}</div>
  </div>
);

const Performance: React.FC<{cue: ActionCue; stage: Stage; f: number; assets: Resolver}> = ({cue, stage, f, assets}) => {
  const start = frames(cue.start);
  if (f < start) return null;
  const x = cue.travel ? interpolate(f, [start, start + frames(cue.travel.seconds)], [cue.x, cue.travel.x], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  }) : cue.x;
  const entry = assets.action(cue.name);

  if (!entry) {
    const width = Math.max(265, Math.min(410, cue.unit));
    return <Label name={cue.name} detail={stage.description} style={{
      position: 'absolute', width, left: Math.max(24, Math.min(1896 - width, x - width / 2)),
      bottom: Math.max(155, 1080 - cue.y),
    }} />;
  }

  // Keep the registered anchor in place. Trim transparent canvas margins out
  // of the scaling calculation only when the source has usable rest sizing.
  const footX = cue.flip ? entry.w - entry.footX : entry.footX;
  const scale = Math.min(
    castHeight(cue.name, cue.unit) / (entry.restH ?? entry.figureH),
    (x - 20) / Math.max(1, footX),
    (1900 - x) / Math.max(1, entry.w - footX),
    (cue.y - 20) / Math.max(1, entry.footY),
    (1060 - cue.y) / Math.max(1, entry.h - entry.footY),
  );
  const unit = cue.unit * scale * (entry.restH ?? entry.figureH) / castHeight(cue.name, cue.unit);
  return <Action name={cue.name} x={x} y={cue.y} unit={unit}
    f={f} from={start} flip={cue.flip} shadow={cue.shadow} />;
};

const ShotStage: React.FC<{stage: Stage; f: number; assets: Resolver}> = ({stage, f, assets}) => {
  const plate = assets.plate(stage.plate) ? stage.plate : undefined;
  return <AbsoluteFill style={{overflow: 'hidden', background: 'radial-gradient(ellipse at center, #353c32, #121b1a 75%)'}}>
    {plate
      ? <Plate name={plate} f={f} cameo={false} />
      : <Label name={stage.plate} detail={stage.description} style={{
        position: 'absolute', top: 48, left: 48, maxWidth: 870, textAlign: 'left',
      }} />}
    <LightMatch name={plate} f={f}>
      {stage.actions?.map((cue) => <Performance key={cue.name} cue={cue} stage={stage} f={f} assets={assets} />)}
      {stage.props?.map(({path, x, y, width, height}) => assets.prop(path)
        ? <Img key={path} src={staticFile(path)} style={{
          position: 'absolute', left: x, top: y, width, height, objectFit: 'contain', objectPosition: 'center bottom',
        }} />
        : <Label key={path} name={path} detail={stage.description} style={{
          position: 'absolute', top: Math.min(y, 700), left: Math.min(x, 1570), width: Math.max(260, Math.min(400, width)),
        }} />)}
    </LightMatch>
  </AbsoluteFill>;
};

const AnimaticShot: React.FC<{shot: Shot; assets: Resolver}> = ({shot, assets}) => {
  const f = useCurrentFrame();
  const lines = shot.lines ?? [];
  const weights = lines.map(([, text]) => Math.max(36, text.length * 1.8));
  const weightSum = weights.reduce((sum, weight) => sum + weight, 0);
  // Space key lines inside the cut and shorten the reading slots if the beat
  // is tight. Dialogue never moves the next cut or the next scene.
  const available = shot.duration * 0.88;
  let from = shot.duration * 0.06;
  const line = lines.find((_, i) => {
    const span = available * weights[i] / weightSum;
    const active = f >= from && f < from + Math.min(span * 0.96, weights[i] + 20);
    from += span;
    return active;
  });
  const caption = line?.[1] ?? (lines.length === 0 && !shot.title ? shot.scene : undefined);

  return <AbsoluteFill style={{background: '#131b1b', overflow: 'hidden'}}>
    {shot.stage && (shot.right ? <>
      <div style={{position: 'absolute', left: 0, top: 250, width: 956, height: 540, overflow: 'hidden'}}>
        <div style={{position: 'absolute', width: 1920, height: 1080, transform: 'scale(0.5)', transformOrigin: 'top left'}}>
          <ShotStage stage={shot.stage} f={f} assets={assets} />
        </div>
      </div>
      <div style={{position: 'absolute', left: 964, top: 250, width: 956, height: 540, overflow: 'hidden'}}>
        <div style={{position: 'absolute', width: 1920, height: 1080, transform: 'scale(0.5)', transformOrigin: 'top left'}}>
          <ShotStage stage={shot.right} f={f} assets={assets} />
        </div>
      </div>
    </> : <ShotStage stage={shot.stage} f={f} assets={assets} />)}
    {shot.title && <AbsoluteFill style={{
      justifyContent: 'center', alignItems: 'center', gap: 22, textAlign: 'center', color: '#fff0d7',
      background: 'radial-gradient(ellipse, #3c372a, #151b1b 73%)', fontFamily: 'Georgia, serif',
    }}>
      <div style={{fontSize: 96, fontWeight: 700, letterSpacing: 10}}>GERM WARS</div>
      <div style={{fontSize: 60, maxWidth: 1520}}>{shot.title}</div>
    </AbsoluteFill>}
    {caption && <div style={{
      position: 'absolute', bottom: 35, left: '50%', transform: 'translateX(-50%)', width: 'max-content',
      boxSizing: 'border-box', maxWidth: 1460, padding: '12px 24px', borderRadius: 8, textAlign: 'center',
      color: '#fff8ec', background: '#101818f0', font: '42px/1.18 system-ui, sans-serif',
    }}>
      {line?.[0] && <div style={{fontSize: 22, fontWeight: 700, color: '#efbd77', marginBottom: 4}}>{line[0]}</div>}
      {caption}
    </div>}
  </AbsoluteFill>;
};

export const EpisodeAnimatic: React.FC<{shots: Shot[]}> = ({shots}) => {
  const assets = useMemo(() => assetResolver(new Set(getStaticFiles().map(({name}) => name))), []);
  return <Series>{shots.map((shot) => (
    <Series.Sequence key={shot.at} name={shot.stage?.description ?? shot.scene} durationInFrames={shot.duration}>
      <AnimaticShot shot={shot} assets={assets} />
    </Series.Sequence>
  ))}</Series>;
};
