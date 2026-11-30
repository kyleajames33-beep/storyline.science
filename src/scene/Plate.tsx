import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import PLATES from '../plates.json';

// Painted background plates (ChatGPT, docs/prompts/backgrounds-v2.md) with code-driven life on top:
// flickering light pools at each detected light source, drifting fog, dust motes in the light, rain, haze.
// Add a plate with scripts/add_plate.py; scenes use setOr('<name>', CodeSet) and switch automatically.

export type Light = {x: number; y: number; r: number; color: string; flicker?: number};
export type PlateInfo = {src: string; lights?: Light[]; fx?: string[]; grade?: string};
const P = PLATES as Record<string, PlateInfo>;
const rnd = (n: number) => { const x = Math.sin(n * 91.345 + 7.13) * 43758.5453; return x - Math.floor(x); };
const noise = (f: number, s: number) => Math.sin(f / 3.1 + s) * 0.5 + Math.sin(f / 7.7 + s * 2) * 0.3 + Math.sin(f / 1.9 + s * 3) * 0.2;

export const hasPlate = (name: string) => !!P[name];

export const Plate: React.FC<{name: string; f: number; extra?: React.ReactNode}> = ({name, f, extra}) => {
  const p = P[name];
  const fx = new Set(p.fx ?? []);
  return (
    <AbsoluteFill>
      <Img src={staticFile(p.src)} style={{position: 'absolute', width: 1920, height: 1080}} />
      {/* light pools breathe and flicker (candles and gas lamps more, the sun hardly at all) */}
      <svg width={1920} height={1080} style={{position: 'absolute', mixBlendMode: 'screen'}}>
        <defs>
          {(p.lights ?? []).map((l, i) => (
            <radialGradient key={i} id={`pl${name}${i}`} cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor={l.color} stopOpacity={0.5} /><stop offset="1" stopColor={l.color} stopOpacity={0} /></radialGradient>
          ))}
        </defs>
        {(p.lights ?? []).map((l, i) => {
          const k = 1 + noise(f, i * 13) * (l.flicker ?? 0.12);
          return <ellipse key={i} cx={l.x} cy={l.y} rx={l.r * k} ry={l.r * k} fill={`url(#pl${name}${i})`} opacity={0.55 + noise(f, i * 5) * (l.flicker ?? 0.12) * 0.8} />;
        })}
      </svg>
      {fx.has('motes') && (
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          {Array.from({length: 46}).map((_, i) => {
            const x = (rnd(i) * 2100 + f * (0.2 + rnd(i * 3) * 0.5)) % 2000 - 40;
            const y = (rnd(i * 7) * 1080 - f * (0.1 + rnd(i * 2) * 0.25) + 2160) % 1080;
            return <circle key={i} cx={x} cy={y} r={1.5 + rnd(i * 5) * 3.5} fill="#FFF2D6" opacity={0.1 + rnd(i * 11) * 0.25} />;
          })}
        </svg>
      )}
      {fx.has('fog') && (
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <defs><radialGradient id={`fog${name}`} cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#E8E0B0" stopOpacity={0.28} /><stop offset="1" stopColor="#E8E0B0" stopOpacity={0} /></radialGradient></defs>
          {Array.from({length: 7}).map((_, i) => {
            const x = ((rnd(i) * 2600 + f * (0.6 + rnd(i * 3) * 0.8)) % 2800) - 440;
            return <ellipse key={i} cx={x} cy={500 + rnd(i * 5) * 520} rx={420 + rnd(i * 7) * 260} ry={120 + rnd(i * 9) * 80} fill={`url(#fog${name})`} />;
          })}
        </svg>
      )}
      {fx.has('rain') && (
        <svg width={1920} height={1080} style={{position: 'absolute', opacity: 0.45}}>
          {Array.from({length: 140}).map((_, i) => {
            const x = (rnd(i) * 2100 + f * 4) % 2100 - 90, y = (rnd(i * 3) * 1200 + f * 38) % 1200 - 60;
            return <line key={i} x1={x} y1={y} x2={x - 8} y2={y + 42} stroke="#CFE0F0" strokeWidth={2} />;
          })}
        </svg>
      )}
      {fx.has('haze') && <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(255,230,180,0) 55%, rgba(255,220,160,0.12) 100%)', transform: `translateY(${Math.sin(f / 40) * 6}px)`}} />}
      {p.grade && <AbsoluteFill style={{background: p.grade, mixBlendMode: 'soft-light'}} />}
      {extra}
    </AbsoluteFill>
  );
};

// Use the painted plate when it exists, otherwise the code-drawn stand-in set
export const setOr = (name: string, Fallback: React.FC<{f: number}>): React.FC<{f: number}> =>
  hasPlate(name) ? ({f}) => <Plate name={name} f={f} /> : Fallback;

// Wrap a code-drawn set so it shows the painted plate once one exists. `pick` chooses the plate name from the
// set's props (e.g. the pump with or without its handle); return null to keep the code set for that state.
// `overlay` draws live details on top of the plate (e.g. the deaths number on the ward's blackboard).
export function withPlate<T extends {f: number}>(pick: string | ((p: T) => string | null), Code: React.FC<T>, overlay?: (p: T) => React.ReactNode): React.FC<T> {
  const W: React.FC<T> = (props) => {
    const name = typeof pick === 'string' ? pick : pick(props);
    if (!name || !hasPlate(name)) return <Code {...props} />;
    return <Plate name={name} f={props.f} extra={overlay?.(props)} />;
  };
  return W;
}
