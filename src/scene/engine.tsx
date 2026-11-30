import React from 'react';
import {AbsoluteFill, Img, interpolate, Easing, staticFile} from 'remotion';
import {RIGS, humanShape, beakShape, wombatShape, RHUBARB_HUMAN, RHUBARB_BEAK, RHUBARB_WOMBAT} from './rigs';

// ---------- Dialogue timeline ----------
// A scene's script is a list of lines; start frames are worked out in order (or pinned with `at`).
// `cues` (optional) are mouth timings from audio: [{t: seconds, v: 'A'..'H'|'X'}], relative to the line start.
export type LineIn = {who: string; text: string; at?: number; pause?: number; mood?: string; cues?: {t: number; v: string}[]; fpc?: number};
export type Line = LineIn & {start: number; end: number};
export const FPC = 2.3; // frames per character when no audio exists (a relaxed drawl)
export const timeline = (lines: LineIn[], startAt = 0, gap = 8): Line[] => {
  let cur = startAt;
  return lines.map((l) => {
    const start = l.at ?? cur;
    const dur = l.cues ? Math.ceil((l.cues[l.cues.length - 1]?.t ?? 0) * 30) + 4 : Math.ceil(l.text.length * (l.fpc ?? FPC));
    const end = start + dur;
    cur = end + (l.pause ?? gap);
    return {...l, start, end};
  });
};
export const lineAt = (lines: Line[], who: string, f: number) => lines.find((l) => l.who === who && f >= l.start && f < l.end);

// ---------- Blinks ----------
const rand = (n: number) => {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};
export const blinkAmount = (f: number, seed: number) => {
  // a blink roughly every 2.5–4 s, 5 frames long
  let t = Math.floor(rand(seed) * 60);
  let k = 0;
  while (t < f + 10) {
    const d = Math.abs(f - t);
    if (d < 3) return 1 - d / 3;
    t += 75 + Math.floor(rand(seed * 31 + ++k) * 45);
  }
  return 0;
};
export const Lids: React.FC<{eyes: number[][]; lids: string[]; amount: number}> = ({eyes, lids, amount}) => (
  <svg width="100%" height="100%" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
    {amount > 0.05 && eyes.map(([x, y, r], i) => (
      <g key={i}>
        <ellipse cx={x} cy={y - r * 1.15 + amount * r * 1.15} rx={r * 1.25} ry={amount * r * 1.2} fill={lids[i]} />
        <path d={`M ${x - r * 1.1} ${y - r * 1.1 + amount * r * 2.2} Q ${x} ${y - r * 0.8 + amount * r * 2.4} ${x + r * 1.1} ${y - r * 1.1 + amount * r * 2.2}`} stroke="#3A2214" strokeWidth={r * 0.18} fill="none" strokeLinecap="round" />
      </g>
    ))}
  </svg>
);

// ---------- Talker: a talking-rig head (plus body drawing for rigs that have one) ----------
// Mate's `expr` timeline swaps whole heads (delighted, confused…); her speech is a leaf-rustle cycle.
export const Talker: React.FC<{
  rig: string; who: string; lines: Line[]; f: number; x: number; y: number; height: number; flip?: boolean;
  expr?: {from: number; to?: number; head: string}[]; idleBob?: number; tilt?: number; seed?: number; after?: string;
}> = ({rig, who, lines, f, x, y, height, flip, expr = [], idleBob = 1, tilt = 0, seed = 1, after}) => {
  const R = RIGS[rig];
  const fullH = R.body ? R.body.h : R.h;
  const s = height / fullH;
  const l = lineAt(lines, who, f);
  const mort = !!l?.mood?.includes('mort') || expr.some((e) => e.head === 'mort' && f >= e.from && f < (e.to ?? 1e9));
  let shape = R.rest;
  let dir = R.dir;
  if (l) {
    if (l.cues) {
      const tt = (f - l.start) / 30;
      const cue = [...l.cues].reverse().find((c) => c.t <= tt)?.v ?? 'X';
      shape = R.kind === 'beak' ? RHUBARB_BEAK[cue] : R.kind === 'wombat' ? RHUBARB_WOMBAT[cue] : R.kind === 'leaves' ? (cue === 'X' ? 'neutral' : ['talkA', 'talkB', 'talkC', 'talkB'][Math.floor(f / 3) % 4]) : RHUBARB_HUMAN[cue];
    } else {
      const i = Math.min(l.text.length - 1, Math.floor((f - l.start) / (l.fpc ?? FPC)));
      if (R.kind === 'human') shape = humanShape(l.text, i);
      else if (R.kind === 'beak') shape = beakShape(l.text, i, mort);
      else if (R.kind === 'wombat') shape = wombatShape(l.text, i);
      else shape = /[a-z]/i.test(l.text[i]) ? ['talkA', 'talkB', 'talkC', 'talkB'][Math.floor(f / 3) % 4] : 'neutral';
    }
  } else if (after && lines.some((q) => q.who === who && f >= q.end && f < q.end + 40)) {
    shape = after;
  }
  const e = expr.find((q) => f >= q.from && f < (q.to ?? 1e9) && q.head !== 'mort');
  let altEyes = false;
  if (e && (!l || R.kind !== 'leaves')) {
    if (e.head.startsWith('alt:') && R.alt) { dir = R.alt; shape = e.head.slice(4); altEyes = true; } else shape = e.head;
  }
  if (R.kind === 'beak' && mort) dir = 'beryl-mort';
  const blink = blinkAmount(f, seed);
  if (R.kind === 'leaves' && !l && blink > 0.3) shape = blink > 0.8 ? 'blinkClosed' : 'blinkHalf';
  const bob = Math.sin(f / (l ? 5 : 22) + seed) * (l ? 2.5 : 1.2) * idleBob;
  const W = R.body ? R.body.w : R.w;
  return (
    <div style={{position: 'absolute', left: x - (W * s) / 2, top: y - fullH * s + bob, width: W * s, height: fullH * s, transform: `scaleX(${flip ? -1 : 1}) rotate(${tilt}deg)`, transformOrigin: '50% 100%'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: fullH, transform: `scale(${s})`, transformOrigin: '0 0'}}>
        {R.body && <Img src={staticFile(R.body.src)} style={{position: 'absolute', width: R.body.w, height: R.body.h}} />}
        <div style={{position: 'absolute', left: 0, top: 0, width: R.w, height: R.h}}>
          <Img src={staticFile(`rig/${dir}/${shape}.png`)} style={{position: 'absolute', width: R.w, height: R.h}} />
          {R.kind !== 'leaves' && !altEyes && !(R.kind === 'beak' && mort) && <Lids eyes={R.eyes} lids={R.lids} amount={blink} />}
        </div>
      </div>
    </div>
  );
};

// ---------- Sprite: a posed drawing with optional breathing / bob / sway ----------
export const Sprite: React.FC<{src: string; w: number; h: number; x: number; y: number; height: number; f: number; flip?: boolean; breathe?: number; sway?: number; opacity?: number; anchor?: number}> = ({src, w, h, x, y, height, f, flip, breathe = 0.006, sway = 0, opacity = 1, anchor = 0.5}) => {
  const s = height / h;
  const br = 1 + Math.sin(f / 26) * breathe;
  return (
    <div style={{position: 'absolute', left: x - w * s * anchor, top: y - h * s, width: w * s, height: h * s, opacity, transform: `scaleX(${flip ? -1 : 1}) scaleY(${br}) rotate(${Math.sin(f / 30) * sway}deg)`, transformOrigin: '50% 100%'}}>
      <Img src={staticFile(src)} style={{width: '100%', height: '100%'}} />
    </div>
  );
};

// ---------- Camera: keyframed pan/zoom over the whole shot ----------
export type CamKey = {f: number; x: number; y: number; z: number};
export const Camera: React.FC<{keys: CamKey[]; f: number; children: React.ReactNode}> = ({keys, f, children}) => {
  const fs = keys.map((k) => k.f);
  const opt = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)} as const;
  const one = keys.length === 1;
  const x0 = one ? keys[0].x : interpolate(f, fs, keys.map((k) => k.x), opt);
  const y0 = one ? keys[0].y : interpolate(f, fs, keys.map((k) => k.y), opt);
  const z0 = one ? keys[0].z : interpolate(f, fs, keys.map((k) => k.z), opt);
  // never show past the edge of the set: keep the view inside the 1920 x 1080 world
  const z = Math.max(1, z0);
  const cx = Math.min(1920 - 960 / z, Math.max(960 / z, x0));
  const cy = Math.min(1080 - 540 / z, Math.max(540 / z, y0));
  const x = cx, y = cy;
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translate(960px, 540px) scale(${z}) translate(${-x}px, ${-y}px)`, transformOrigin: '0 0'}}>{children}</div>
    </AbsoluteFill>
  );
};

// ---------- Captions (subtitles for the animatic) ----------
export const Captions: React.FC<{lines: Line[]; f: number; names?: Record<string, string>}> = ({lines, f, names = {}}) => {
  const l = lines.filter((q) => f >= q.start - 3 && f < q.end + 18).pop();
  if (!l) return null;
  return (
    <div style={{position: 'absolute', bottom: 54, width: '100%', textAlign: 'center', fontFamily: 'Georgia, serif', fontSize: 48, color: '#fff', textShadow: '0 3px 8px rgba(0,0,0,0.7)'}}>
      {names[l.who] && <span style={{fontSize: 30, opacity: 0.85, letterSpacing: 2, display: 'block', marginBottom: 4}}>{names[l.who]}</span>}
      {l.text}
    </div>
  );
};

// ---------- Shot list: which shot is on screen at frame f ----------
export type Shot = {from: number; render: (f: number) => React.ReactNode};
export const Shots: React.FC<{shots: Shot[]; f: number}> = ({shots, f}) => {
  const cur = [...shots].reverse().find((s) => f >= s.from) ?? shots[0];
  return <>{cur.render(f)}</>;
};
