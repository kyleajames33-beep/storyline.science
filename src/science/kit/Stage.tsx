import React, {useId} from 'react';
import {AbsoluteFill, Easing, getStaticFiles, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {Dust, Grain, ramp} from '../../brand/Paint';
import {F, loadFonts} from '../../brand/fonts';
import {Action, castHeight, drawingAt} from '../../scene/Action';
import {Plate} from '../../scene/Plate';
import motion from '../../motion-library.json';
import plates from '../../plates.json';

loadFonts();

export const W = 1920;
export const H = 1080;
export type Point = readonly [x: number, y: number];
export type BeatProps = {caption?: React.ReactNode; durationInFrames?: number};
export const ink = '#412a26';
export const gold = '#ffcb81';
export const smooth = (p: number, from: number, to: number) => Easing.inOut(Easing.cubic)(ramp(p, from, to));
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;

export function useBeat(durationInFrames?: number) {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const frames = Math.max(1, durationInFrames ?? 7 * fps);
  return {f, p: Math.min(1, f / Math.max(1, frames - 1)), frames};
}

export const Canvas: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute'}}>{children}</svg>
);

export const Stage: React.FC<BeatProps & {f: number; p: number; children: React.ReactNode}> = ({f, p, caption, children}) => (
  <AbsoluteFill style={{overflow: 'hidden', isolation: 'isolate', background: '#37252d'}}>
    {children}
    <Dust frame={f} count={36} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 48% 42%, transparent 43%, #21121c8a 100%)', pointerEvents: 'none'}} />
    <Grain opacity={.44} />
    {caption != null && <div style={{
      position: 'absolute', bottom: 64, left: 115, right: 115, display: 'flex', justifyContent: 'center',
      opacity: ramp(p, 0, .08), color: '#fff2db', fontFamily: F.serif, fontSize: 42, lineHeight: 1.28, textAlign: 'center',
    }}><span style={{background: '#281923ef', borderTop: '2px solid #d8a26c', borderRadius: '3px 3px 9px 9px',
      boxShadow: '0 9px 24px #27161e66', padding: '13px 37px 15px'}}>{caption}</span></div>}
  </AbsoluteFill>
);

const platePaths: Record<string, {src: string}> = plates;
const files = () => getStaticFiles() ?? [];

export const Backdrop: React.FC<{name?: string; f: number; children: React.ReactNode}> = ({name, f, children}) => {
  const path = name && platePaths[name]?.src;
  return name && path && files().some((file) => file.name === path)
    ? <Plate name={name} f={f} cameo={false} />
    : <>{children}</>;
};

type MotionEntry = {w: number; h: number; footX: number; footY: number; restH?: number; figureH: number};
const actions: Record<string, MotionEntry> = motion;

// Centre the drawn frame on the same SVG point as its fallback, while Action keeps the registered anchor and timing.
export const Actor: React.FC<{
  action?: string; f: number; at: Point; size: number; angle?: number; children: React.ReactNode;
}> = ({action, f, at: [x, y], size, angle = 0, children}) => {
  const entry = action && actions[action];
  if (!action || !entry) return <>{children}</>;
  const frame = String(drawingAt(action, f)).padStart(2, '0');
  if (!files().some((file) => file.name === `motion/${action}/f${frame}.png`)) return <>{children}</>;

  const scale = size / (entry.restH ?? entry.figureH);
  const width = entry.w * scale;
  const height = entry.h * scale;
  return <g transform={`translate(${x} ${y}) rotate(${angle})`}>
    <foreignObject x={-width / 2} y={-height / 2} width={width} height={height}>
      <Action name={action} f={f} x={entry.footX * scale} y={entry.footY * scale}
        unit={size / castHeight(action, 1)} shadow={false} />
    </foreignObject>
  </g>;
};

export const MicroTerrain: React.FC<{kind?: 'skin' | 'tissue' | 'agar'}> = ({kind = 'skin'}) => {
  const id = useId();
  const [light, mid, dark, edge] = {
    skin: ['#ecab73', '#ac5c52', '#512c41', '#ffc38c'],
    tissue: ['#b66b6a', '#783e56', '#361f37', '#de9b86'],
    agar: ['#e3b875', '#a6744c', '#513344', '#ffd48d'],
  }[kind];
  return <Canvas>
    <defs><radialGradient id={id} cx=".42" cy=".31" r=".82">
      <stop stopColor={light} /><stop offset=".52" stopColor={mid} /><stop offset="1" stopColor={dark} />
    </radialGradient></defs>
    <rect width={W} height={H} fill={`url(#${id})`} />
    {Array.from({length: 12}, (_, i) => {
      const y = 80 + i * 95;
      const d = `M-150 ${y} C280 ${y - 170} 510 ${y + 130} 890 ${y + 15} S1530 ${y - 140} 2050 ${y + 5}`;
      return <g key={i} fill="none">
        <path d={d} stroke={dark} strokeWidth={28} opacity={.16} />
        <path d={d} transform="translate(0 -11)" stroke={edge} strokeWidth={8} opacity={.20} />
      </g>;
    })}
    {Array.from({length: 90}, (_, i) => <ellipse key={i} cx={W * random(`grain-x${i}`)} cy={H * random(`grain-y${i}`)}
      rx={2 + 20 * random(i)} ry={2 + 5 * random(`grain-r${i}`)} fill={edge} opacity={.10 + .12 * random(`grain-o${i}`)} />)}
  </Canvas>;
};
