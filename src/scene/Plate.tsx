import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import PLATES from '../plates.json';
import LIGHT_OVERRIDES from '../plate-lights-overrides.json';
import HS from '../hist-sizes.json';
const KD = (HS as Record<string, number[]>)['koala-drape'];
const KT = (HS as Record<string, number[]>)['koala-tophat'];

// Painted background plates (ChatGPT, docs/prompts/backgrounds-v2.md) with code-driven life on top:
// flickering light pools at each detected light source, drifting fog, dust motes in the light, rain, haze.
// Add a plate with scripts/add_plate.py; scenes use setOr('<name>', CodeSet) and switch automatically.

export type Light = {x: number; y: number; r: number; color: string; flicker?: number};
export type Match = {tint: number[]; rim: number[]; side: number; rimStrength: number};
export type PlateInfo = {src: string; lights?: Light[]; fx?: string[]; grade?: string; match?: Match};
const P = PLATES as Record<string, PlateInfo>;
const overrides: Partial<Record<string, Light[]>> = LIGHT_OVERRIDES;
export const getPlateLights = (name: string): readonly Light[] => overrides[name] ?? P[name]?.lights ?? [];
const rnd = (n: number) => { const x = Math.sin(n * 91.345 + 7.13) * 43758.5453; return x - Math.floor(x); };
const noise = (f: number, s: number) => Math.sin(f / 3.1 + s) * 0.5 + Math.sin(f / 7.7 + s * 2) * 0.3 + Math.sin(f / 1.9 + s * 3) * 0.2;

export const hasPlate = (name: string) => !!P[name];
// the plate most recently drawn this frame (sets render before the cast layered on them)
let CURRENT: string | null = null;
export const markPlate = (name: string | null) => { CURRENT = name; };

// The sleepy koala: one spot-it Easter egg per episode, painted into a plate (never wakes, never in the plot)
const CAMEO: Record<string, {img: string; x: number; y: number; h: number; w: number; ih: number}> = {
  grandroom: {img: 'koala-drape', x: 1590, y: 104, h: 104, w: KD[0], ih: KD[1]},
  boardroom: {img: 'koala-tophat', x: 470, y: 716, h: 96, w: KT[0], ih: KT[1]},
};
export const Plate: React.FC<{name: string; f: number; extra?: React.ReactNode; cameo?: boolean}> = ({name, f, extra, cameo = true}) => {
  CURRENT = name;
  const p = P[name];
  const fx = new Set(p.fx ?? []);
  const lights = getPlateLights(name);
  return (
    <AbsoluteFill>
      <Img src={staticFile(p.src)} style={{position: 'absolute', width: 1920, height: 1080}} />
      {cameo && CAMEO[name] && (() => { const c = CAMEO[name]; const w = c.h * c.w / c.ih; const t = p.match ? (p.match.tint[0] + p.match.tint[1] + p.match.tint[2]) / 3 : 1;
        return <Img src={staticFile(`scene/hist/${c.img}.png`)} style={{position: 'absolute', left: c.x - w / 2, top: c.y - c.h, width: w, height: c.h, filter: `brightness(${t}) saturate(0.9)`, transform: `scaleY(${1 + Math.sin(f / 40) * 0.01})`, transformOrigin: '50% 100%'}} />; })()}
      {/* light pools breathe and flicker (candles and gas lamps more, the sun hardly at all) */}
      <svg width={1920} height={1080} style={{position: 'absolute', mixBlendMode: 'screen'}}>
        <defs>
          {lights.map((l, i) => (
            <radialGradient key={i} id={`pl${name}${i}`} cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor={l.color} stopOpacity={0.5} /><stop offset="1" stopColor={l.color} stopOpacity={0} /></radialGradient>
          ))}
        </defs>
        {lights.map((l, i) => {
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
    CURRENT = name && hasPlate(name) ? name : null;
    if (!name || !hasPlate(name)) return <Code {...props} />;
    return <Plate name={name} f={props.f} extra={overlay?.(props)} />;
  };
  (W as PlateSet<T>).plateName = (props: T) => { const n = typeof pick === 'string' ? pick : pick(props); return n && hasPlate(n) ? n : null; };
  return W;
}
export type PlateSet<T> = React.FC<T> & {plateName?: (p: T) => string | null};
export const plateOf = (Set: unknown, props: {f: number}) => (Set as PlateSet<{f: number}>)?.plateName?.(props) ?? undefined;

// Character light matching: tints the characters to the room's ambient light, adds a warm rim on the side the
// room's key light comes from, and a soft occlusion at the feet, so the rigs sit *in* the plate rather than on it.
export const LightMatch: React.FC<{name?: string | null; f?: number; children: React.ReactNode; rim?: boolean}> = ({name, f = 0, children, rim = false}) => {
  const nm = name ?? CURRENT;
  const m = nm ? P[nm]?.match : undefined;
  if (!m) return <>{children}</>;
  const id = `lm-${nm}`;
  const [r, g, b] = m.tint;
  const [rr, rg, rb] = m.rim.map((c) => c / 255);
  const flick = 1 + Math.sin(f / 3.3) * 0.04 + Math.sin(f / 1.7) * 0.02;
  const k = m.rimStrength * (rim ? 1 : 0) * flick;
  const dx = m.side * 5;
  return (
    <AbsoluteFill>
      <svg width={0} height={0} style={{position: 'absolute'}}>
        <filter id={id} x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
          <feColorMatrix in="SourceGraphic" type="matrix" values={`${r} 0 0 0 0  0 ${g} 0 0 0  0 0 ${b} 0 0  0 0 0 1 0`} result="tinted" />
          <feOffset in="SourceAlpha" dx={-dx} dy={2} result="off" />
          <feComposite in="SourceAlpha" in2="off" operator="out" result="edge" />
          <feGaussianBlur in="edge" stdDeviation={1.6} result="edgeb" />
          <feFlood floodColor={`rgb(${rr * 255},${rg * 255},${rb * 255})`} floodOpacity={Math.min(1, k * 1.4)} />
          <feComposite in2="edgeb" operator="in" result="rimc" />
          <feComposite in="rimc" in2="SourceAlpha" operator="in" result="rimin" />
          <feMerge><feMergeNode in="tinted" /><feMergeNode in="rimin" /></feMerge>
        </filter>
      </svg>
      <AbsoluteFill style={{filter: `url(#${id})`}}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};
