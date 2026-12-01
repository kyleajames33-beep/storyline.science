import React from 'react';
import {Img, staticFile} from 'remotion';
import LIB from '../motion-library.json';
import CAST from '../cast.json';

// Plays a motion-library action (drawn frames, see docs/motion-library.md) the way hand-drawn animation is timed:
// each drawing held for `hold` video frames (2 = "on twos", 12 drawings a second at 24/25 fps; 3 at 30 fps ≈ 10/s).
// `holds` lets a single drawing stay up longer (e.g. hold the lowest point of a nod), `from` is when the action starts,
// and before/after the action the first/last drawing is shown. Bottom-anchored on the planted feet at (x, y).
type Entry = {who: string; action: string; frames: number; w: number; h: number; footX: number; footY: number; figureH: number; restH?: number; loop: boolean};
const L = LIB as Record<string, Entry>;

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

export const Action: React.FC<{
  name: string; f: number; from?: number; x: number; y: number;
  // size: pass `unit` (on-screen px of a 100-high character, i.e. standing Des, for this shot's zoom) so the
  // whole cast stays in proportion (src/cast.json); `height` (force this figure to N px tall) is the old way.
  unit?: number; height?: number;
  hold?: number; holds?: Record<number, number>; flip?: boolean; shadow?: boolean;
}> = ({name, f, from = 0, x, y, unit, height: forced, hold = 3, holds = {}, flip, shadow = true}) => {
  const e = L[name];
  if (!e) return null;
  const i = drawingAt(name, f - from, hold, holds);
  const height = forced ?? castHeight(name, unit ?? 500);
  const s = height / (forced ? e.figureH : (e.restH ?? e.figureH));
  const w = e.w * s, h = e.h * s;
  const fx = flip ? e.w - e.footX : e.footX;
  return (
    <div style={{position: 'absolute', left: x - fx * s, top: y - e.footY * s, width: w, height: h}}>
      {shadow && <div style={{position: 'absolute', left: fx * s - height * 0.22, top: e.footY * s - height * 0.025, width: height * 0.44, height: height * 0.05, borderRadius: '50%', background: 'radial-gradient(rgba(0,0,0,0.42), rgba(0,0,0,0) 70%)'}} />}
      <Img src={staticFile(`motion/${name}/f${String(i).padStart(2, '0')}.png`)} style={{position: 'absolute', inset: 0, width: w, height: h, transform: flip ? 'scaleX(-1)' : undefined}} />
    </div>
  );
};
