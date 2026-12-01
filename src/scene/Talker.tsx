import React from 'react';
import {Img, random, staticFile, useVideoConfig} from 'remotion';
import {FPC, lineAt, type Line} from './engine';
import {humanShape, RHUBARB_HUMAN} from './rigs';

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

export const isCloseUpBlink = (frame: number, fps: number, seed: string) => {
  let time = 0;
  for (let i = 0; time <= frame; i++) {
    time += Math.round(fps * (3 + 3 * random(`${seed}:${i}`)));
    if (frame >= time && frame < time + Math.max(1, Math.round(fps * .10))) return true;
  }
  return false;
};

export const Talker: React.FC<{
  rig: CloseUpRig; who: string; lines?: Line[]; f: number;
  x: number; y: number; height: number; flip?: boolean;
  seed?: string; expression?: string; breathe?: number;
  blinkAt?: number;
}> = ({rig, who, lines = [], f, x, y, height, flip, seed = who, expression, breathe = .007, blinkAt}) => {
  const {fps} = useVideoConfig();
  const line = lineAt(lines, who, f);
  const blinking = blinkAt === undefined
    ? isCloseUpBlink(f, fps, seed)
    : f >= blinkAt && f < blinkAt + Math.max(1, Math.round(fps * .10));
  const shape = blinking ? 'blink' : expression ?? closeUpShape(line, f, fps, rig.kind);
  const frame = Math.max(0, rig.names.indexOf(shape));
  const width = height * rig.w / rig.h;
  const scale = 1 + breathe * Math.sin(f / fps * 2 * Math.PI / 3.5);
  return (
    <Img
      src={staticFile(`rig/${rig.dir}/${String(frame).padStart(2, '0')}.png`)}
      style={{
        position: 'absolute', width, height, left: x - width / 2, top: y - height,
        transform: `scale(${flip ? -scale : scale}, ${scale})`, transformOrigin: '50% 100%',
      }}
    />
  );
};
