import React from 'react';
import {Img, staticFile, useVideoConfig} from 'remotion';
import {frameFile, hasMotionFile, motionLibrary as L, smoothEntry, type MotionGeometry} from './motionAssets';
import {BlinkEyes, idleBreath, isCloseUpBlink, leafSway, SpriteWarp} from './SecondaryMotion';
import CAST from '../cast.json';

// Plays a motion-library action (drawn frames, see docs/motion-library.md) the way hand-drawn animation is timed:
// each drawing held for `hold` video frames (2 = "on twos", 12 drawings a second at 24/25 fps; 3 at 30 fps ≈ 10/s).
// `holds` lets a single drawing stay up longer (e.g. hold the lowest point of a nod), `from` is when the action starts,
// and before/after the action the first/last drawing is shown. Bottom-anchored on the planted feet at (x, y).

export const actionLength = (key: string, hold = 3, holds: Record<number, number> = {}) => {
  const e = L[key];
  if (!e) return 0;
  let n = 0;
  for (let i = 1; i <= e.frames; i++) n += holds[i] ?? hold;
  return n;
};

export const drawingAt = (key: string, t: number, hold = 3, holds: Record<number, number> = {}) => {
  const e = L[key];
  if (!e) return 1;
  const total = actionLength(key, hold, holds);
  if (t < 0) return 1;
  if (t >= total) { if (!e.loop) return e.frames; t = t % total; }
  let acc = 0;
  for (let i = 1; i <= e.frames; i++) { acc += holds[i] ?? hold; if (t < acc) return i; }
  return e.frames;
};

// on-screen height of an action's rest pose for a shot whose standing-Des height is `unit` px
export const castHeight = (name: string, unit: number) => {
  const who = name.split('/')[0];
  return unit * ((CAST.heights as Record<string, number>)[who] ?? 100) / 100 * ((CAST.pose as Record<string, number>)[name] ?? 1);
};


export const actionSpriteFrame = (name: string, t: number, hold = 3, holds: Record<number, number> = {}, smooth = true, loop = L[name]?.loop) => {
  const entry = L[name];
  const set = smooth ? smoothEntry(name) : undefined;
  const length = actionLength(name, hold, holds);
  const position = t >= length && !loop ? length : Math.max(0, t) % Math.max(1, length);
  const originalFrame = drawingAt(name, t >= length && !loop ? length - 1 : position, hold, holds);
  const original = frameFile(`motion/${name}`, originalFrame);
  if (!entry || !set || t < 0 || position >= length) return original;

  // At the default timing expose on twos, regardless of how many drawings we generated.
  // A one-frame sampling phase for loops makes the last exposure eligible for the seam tween.
  // Explicit timing uses the key's own hold, retaining authored holds in full.
  const timed = hold !== 3 || Object.keys(holds).length > 0;
  const exposure = Math.floor(position / 2) * 2;
  const sample = timed ? position : exposure + (loop ? 1 : 0);
  const drawing = drawingAt(name, sample, hold, holds);
  let start = 0;
  for (let i = 1; i < drawing; i++) start += holds[i] ?? hold;
  const allowNext = drawing < entry.frames || loop;
  const blend = allowNext && holds[drawing] === undefined && sample - start >= Math.max(2, Math.ceil(hold / 2));
  if (blend && set.skipped[drawing]) return frameFile(`motion/${name}`, drawing);
  const index = drawing * 2 - (blend ? 0 : 1);
  const derived = frameFile(`motion-ib/${name}`, index);
  return index <= set.frames && hasMotionFile(derived) ? derived : original;
};

export const MotionSprite: React.FC<MotionGeometry & {
  src: string; x: number; y: number; scale: number; height: number; flip?: boolean; shadow?: boolean;
  overlay?: React.ReactNode; breath?: number; warp?: {band: number; dx: number; dy: number};
}> = ({src, x, y, scale, height, w, h, footX, footY, flip, shadow = true, breath = 0, warp, overlay}) => {
  const width = w * scale, spriteHeight = h * scale;
  const ax = (flip ? w - footX : footX) * scale, ay = footY * scale;
  const sprite = <>
    <Img src={staticFile(src)} style={{position: 'absolute', inset: 0, width, height: spriteHeight}} />
    {overlay}
  </>;
  return (
    <div style={{position: 'absolute', left: x - ax, top: y - ay, width, height: spriteHeight}}>
      {shadow && <div style={{position: 'absolute', left: ax - height * .22, top: ay - height * .025, width: height * .44, height: height * .05, borderRadius: '50%', background: 'radial-gradient(rgba(0,0,0,0.42), rgba(0,0,0,0) 70%)'}} />}
      <div style={{position: 'absolute', inset: 0, transform: `scale(${flip ? -1 : 1}, ${1 + breath})`, transformOrigin: `50% ${ay}px`}}>
        {warp ? <SpriteWarp width={width} height={spriteHeight} {...warp}>{sprite}</SpriteWarp> : sprite}
      </div>
    </div>
  );
};

export type ActionProps = {
  name: string; f: number; from?: number; x: number; y: number;
  // unit is standing Des's on-screen height. height forces a particular pose to size.
  unit?: number; height?: number;
  hold?: number; holds?: Record<number, number>; flip?: boolean; shadow?: boolean;
  smooth?: boolean; secondary?: boolean; loop?: boolean;
};

export const Action: React.FC<ActionProps> = ({
  name, f, from = 0, x, y, unit = 500, height: forced, hold = 3, holds = {},
  flip, shadow, smooth = true, secondary = true, loop = L[name]?.loop,
}) => {
  const {fps} = useVideoConfig();
  const entry = L[name];
  if (!entry) return null;
  const t = f - from;
  const height = forced ?? castHeight(name, unit);
  const scale = height / (forced ? entry.figureH : (entry.restH ?? entry.figureH));
  const base = actionSpriteFrame(name, t, hold, holds, smooth, loop);
  const set = smoothEntry(name);
  const length = actionLength(name, hold, holds);
  const originalFrame = (time: number) => drawingAt(name, loop ? time : Math.min(time, length - 1), hold, holds);
  const inBetween = base.startsWith('motion-ib/');
  const shown = Number(base.slice(-6, -4));
  const shownIndex = inBetween ? Math.ceil(shown / 2) : shown;
  const eyes = secondary && isCloseUpBlink(f, fps, entry.who) ? set?.eyes?.[shownIndex - 1] : undefined;
  const overlay = eyes ? <BlinkEyes who={entry.who} eyes={eyes} scale={scale} /> : undefined;
  // Use the tracked key for the three blink exposures so the lids stay on the face.
  const src = eyes ? frameFile(`motion/${name}`, shownIndex) : base;
  const breath = secondary && /(?:^|-)idle(?:-|$)/.test(entry.action) ? idleBreath(f, fps, entry.who) : 0;
  const heightPx = entry.figureH * scale;
  const band = (entry.footY - entry.figureH) * scale;
  let warp: {band: number; dx: number; dy: number} | undefined;
  if (secondary && entry.who === 'mate') {
    const sway = leafSway(f, fps) * Math.min(2.2, heightPx * .007);
    warp = {band: band + heightPx * (entry.action.endsWith('-cu') ? .26 : .19), dx: sway, dy: sway * .28};
  }
  if (secondary && ['des', 'beryl'].includes(entry.who)) {
    const head = set?.head;
    if (head && t >= 0) {
      const now = head[originalFrame(t) - 1], late = head[originalFrame(t - Math.round(fps * .10)) - 1];
      const limit = Math.min(2.2, heightPx * .005);
      const lag = (axis: number) => Math.max(-limit, Math.min(limit, (late[axis] - now[axis]) * scale * .28));
      if (now && late) warp = {band: band + heightPx * .13, dx: lag(0), dy: lag(1)};
    }
  }
  return <MotionSprite {...entry} {...{src, x, y, scale, height, flip, shadow, breath, warp, overlay}} />;
};
