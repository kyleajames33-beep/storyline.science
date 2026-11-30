import React from 'react';
import {AbsoluteFill, useCurrentFrame, getInputProps} from 'remotion';
import {Plate, LightMatch} from './scene/Plate';
import {Action, actionLength} from './scene/Action';
import {Camera} from './scene/engine';

// Preview motion-library actions in the painted yard, one after another (loops play twice).
// render with --props='{"actions":["des/idle-breathe","des/explain"]}'
const HOLD = 3;
const list = (): string[] => ((getInputProps() as {actions?: string[]}).actions ?? ['des/hat-tip']);
const plan = () => {
  let t = 15; const out: {name: string; from: number; len: number}[] = [];
  for (const a of list()) { const len = actionLength(a, HOLD) * (a.includes('idle') || a.includes('breathe') ? 2 : 1) + 12; out.push({name: a, from: t, len}); t += len; }
  return {out, total: t + 15};
};
export const libraryPreviewFrames = () => plan().total;
export const LibraryPreview: React.FC = () => {
  const f = useCurrentFrame();
  const {out} = plan();
  const cur = [...out].reverse().find((p) => f >= p.from) ?? out[0];
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Camera keys={[{f: 0, x: 1250, y: 610, z: 1.45}]} f={f}>
        <Plate name="gumbowie" f={f} />
        <LightMatch f={f}>
          <Action name={cur.name} f={f} from={cur.from} x={1340} y={905} height={500} hold={HOLD} />
        </LightMatch>
      </Camera>
      <div style={{position: 'absolute', left: 30, bottom: 24, fontFamily: 'Lora, Georgia, serif', fontSize: 28, color: '#FFF4E2', background: 'rgba(0,0,0,0.45)', padding: '6px 14px', borderRadius: 8}}>{cur.name}</div>
    </AbsoluteFill>
  );
};
