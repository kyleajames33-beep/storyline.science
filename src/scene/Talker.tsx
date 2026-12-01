import React from 'react';
import {Img, staticFile, useVideoConfig} from 'remotion';
import {FPC, lineAt, type Line} from './engine';
import {humanShape, RHUBARB_HUMAN} from './rigs';
import {isCloseUpBlink, leafSway, SpriteWarp} from './SecondaryMotion';

export type CloseUpRig = {
  dir: string;
  w: number;
  h: number;
  names: readonly string[];
  kind: 'mouths' | 'leaves';
};

const leafSpeech = ['curious', 'warm', 'focused', 'warm'];

export const closeUpShape = (line: Line | undefined, frame: number, fps: number, kind: CloseUpRig['kind']) => {
  const rest = kind === 'leaves' ? 'neutral' : 'rest';
  if (!line) return rest;
  const elapsed = frame - line.start;
  let shape = 'rest';
  if (line.cues) {
    const seconds = elapsed / fps;
    let cue = 'X';
    for (const entry of line.cues) {
      if (entry.t > seconds) break;
      cue = entry.v;
    }
    shape = RHUBARB_HUMAN[cue] ?? 'rest';
  } else {
    const textIndex = Math.floor(elapsed / (line.fpc ?? FPC));
    if (textIndex >= 0 && textIndex < line.text.length) shape = humanShape(line.text, textIndex);
  }
  if (kind === 'mouths') return shape;
  return shape === 'rest' ? rest : leafSpeech[Math.floor(elapsed * 10 / fps) % leafSpeech.length];
};

export {isCloseUpBlink} from './SecondaryMotion';

export const Talker: React.FC<{
  rig: CloseUpRig; who: string; lines?: Line[]; f: number;
  x: number; y: number; height: number; flip?: boolean;
  seed?: string; expression?: string; breathe?: number;
  blinkAt?: number; secondary?: boolean;
}> = ({rig, who, lines = [], f, x, y, height, flip, seed = who, expression, breathe = .007, blinkAt, secondary = true}) => {
  const {fps} = useVideoConfig();
  const line = lineAt(lines, who, f);
  const blinking = blinkAt === undefined
    ? secondary && isCloseUpBlink(f, fps, seed)
    : f >= blinkAt && f < blinkAt + Math.max(1, Math.round(fps * .10));
  const shape = blinking && rig.names.includes('blink') ? 'blink' : expression ?? closeUpShape(line, f, fps, rig.kind);
  const frame = Math.max(0, rig.names.indexOf(shape));
  const width = height * rig.w / rig.h;
  const scale = 1 + (secondary ? breathe : 0) * Math.sin(f / fps * 2 * Math.PI / 3.5);
  const sprite = <Img
    src={staticFile(`rig/${rig.dir}/${String(frame).padStart(2, '0')}.png`)}
    style={{position: 'absolute', inset: 0, width, height}}
  />;
  const sway = leafSway(f, fps) * Math.min(2.2, height * .006);
  return (
    <div style={{
      position: 'absolute', width, height, left: x - width / 2, top: y - height,
      transform: `scale(${flip ? -scale : scale}, ${scale})`, transformOrigin: '50% 100%',
    }}>
      {secondary && rig.kind === 'leaves'
        ? <SpriteWarp width={width} height={height} band={height * .26} dx={sway} dy={sway * .28}>{sprite}</SpriteWarp>
        : sprite}
    </div>
  );
};
