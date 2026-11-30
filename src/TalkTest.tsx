import React from 'react';
import {AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame} from 'remotion';
import DF from './rig-des-front.json';
import D34 from './rig-des-34.json';
import BE from './rig-beryl.json';
import JF from './rig-jayden-front.json';
import J34 from './rig-jayden-34.json';
import MA from './rig-mate.json';
import {Arm} from './DesRig2';

// Lip-sync test across three shots. Each talking head = one base drawing with only the mouth/beak area swapped
// (scripts/lipsync.py). Mouth shapes come from the letters of each line for now; voice audio will drive them later.
type Rig = {w: number; h: number; eyes: number[][]; lids: string[]};
type Line = {t: number; text: string; mood?: string};
const FPC = 2.3;

const desShape = (s: string, i: number) => {
  const c = s[i].toLowerCase(), n = (s[i + 1] || '').toLowerCase();
  if (c === 't' && n === 'h') return 'th';
  if (c === 'o' && n === 'o') return 'u';
  if ('mbp'.includes(c)) return 'mbp';
  if ('fv'.includes(c)) return 'fv';
  if (c === 'l') return 'l';
  if (c === 'a') return 'a';
  if (c === 'e') return 'e';
  if ('iy'.includes(c)) return 'i';
  if (c === 'o') return 'o';
  if ('uw'.includes(c)) return 'u';
  if (/[a-z]/.test(c)) return 'i';
  return 'rest';
};
const berylShape = (s: string, i: number, mort: boolean) => {
  const c = s[i].toLowerCase();
  if (mort) return 'mbp'.includes(c) || !/[a-z]/.test(c) ? 'closed' : c === 'a' || c === 'o' ? 'small' : 'parted';
  if ('mbp'.includes(c) || !/[a-z]/.test(c)) return 'closed';
  if (c === 'a') return 'wide';
  if (c === 'o') return 'medium';
  if ('ei'.includes(c)) return 'small';
  return 'parted';
};
const active = (lines: Line[], f: number) => {
  for (const l of lines) {
    const i = Math.floor((f - l.t) / FPC);
    if (i >= 0 && i < l.text.length) return {l, i};
  }
  return null;
};
const caption = (lines: Line[], f: number) => lines.filter((l) => f >= l.t - 4 && f < l.t + l.text.length * FPC + 20).pop()?.text ?? '';

const Lids: React.FC<{rig: Rig; amount: number}> = ({rig, amount}) => (
  <svg width={rig.w} height={rig.h} style={{position: 'absolute', left: 0, top: 0}}>
    {amount > 0.05 && rig.eyes.map(([x, y, r], i) => (
      <g key={i}>
        <ellipse cx={x} cy={y - r * 1.15 + amount * r * 1.15} rx={r * 1.25} ry={amount * r * 1.2} fill={rig.lids[i]} />
        <path d={`M ${x - r * 1.1} ${y - r * 1.1 + amount * r * 2.2} Q ${x} ${y - r * 0.8 + amount * r * 2.4} ${x + r * 1.1} ${y - r * 1.1 + amount * r * 2.2}`} stroke="#3A2214" strokeWidth={r * 0.18} fill="none" strokeLinecap="round" />
      </g>
    ))}
  </svg>
);
const blinkAmt = (f: number, at: number[]) => Math.max(0, ...at.map((b) => 1 - Math.abs(f - b) / 2.5));

const Yard: React.FC = () => (
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <rect width={1920} height={1080} fill="url(#sky)" />
    <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F3C98A" /><stop offset="0.55" stopColor="#F6DDB0" /><stop offset="0.75" stopColor="#D9A46A" /><stop offset="1" stopColor="#C98E58" /></linearGradient></defs>
    <path d="M0 700 Q 400 640 900 690 T 1920 680 L 1920 1080 L 0 1080 Z" fill="#C9965C" opacity={0.6} />
    {Array.from({length: 24}).map((_, i) => <rect key={i} x={i * 84} y={690} width={8} height={90} fill="#8C6236" />)}
    <rect x={0} y={712} width={1920} height={6} fill="#8C6236" />
    <rect x={0} y={742} width={1920} height={6} fill="#8C6236" />
  </svg>
);
const Cap: React.FC<{text: string}> = ({text}) => text ? (
  <div style={{position: 'absolute', bottom: 60, width: '100%', textAlign: 'center', fontFamily: 'Georgia, serif', fontSize: 54, color: '#fff', textShadow: '0 3px 8px rgba(0,0,0,0.6)'}}>{text}</div>
) : null;

// Shot 1: Des, front, medium close-up on his rig-v2 body
const DesFront: React.FC = () => {
  const f = useCurrentFrame();
  const lines = [{t: 14, text: 'I mostly do doors.'}];
  const a = active(lines, f); const m = a ? desShape(a.l.text, a.i) : 'rest';
  const W = 780, H = 2020, sc = 0.9, HS = 0.73, NECK = {x: 380, y: 470};
  const tilt = Math.sin(f / 23) * 1.5; const nod = a ? Math.sin(f / 4) * 1.5 : 0;
  return (
    <AbsoluteFill>
      <Yard />
      <div style={{position: 'absolute', left: 960 - (W * sc) / 2, top: 60, width: W, height: H, transform: `scale(${sc})`, transformOrigin: '0 0'}}>
        <Img src={staticFile('rig/des/torso-nohead.png')} style={{position: 'absolute', width: W, height: H}} />
        <Arm id="p00" side="L" />
        <Arm id="p06" side="R" />
        <div style={{position: 'absolute', left: NECK.x - 495 * HS, top: NECK.y + 30 - 825 * HS, width: DF.w * HS, height: DF.h * HS, transform: `rotate(${tilt}deg) translateY(${nod}px)`, transformOrigin: `${495 * HS}px ${825 * HS}px`}}>
          <div style={{transform: `scale(${HS})`, transformOrigin: '0 0', width: DF.w, height: DF.h, position: 'relative'}}>
            <Img src={staticFile(`rig/des-front/${m}.png`)} style={{position: 'absolute', width: DF.w, height: DF.h}} />
            <Lids rig={DF as Rig} amount={blinkAmt(f, [6, 70])} />
          </div>
        </div>
      </div>
      <Cap text={caption(lines, f)} />
    </AbsoluteFill>
  );
};

// Shot 2: Des, three-quarter view, full body from the lip-sync sheet
const Des34: React.FC = () => {
  const f = useCurrentFrame();
  const lines = [{t: 10, text: 'Seems a bit rude.'}];
  const a = active(lines, f); const m = a ? desShape(a.l.text, a.i) : 'rest';
  const sc = 0.42; const sway = Math.sin(f / 20) * 0.6;
  return (
    <AbsoluteFill>
      <Yard />
      <div style={{position: 'absolute', left: 960 - (909 * sc) / 2, top: 1050 - 2445 * sc, width: 909, height: 2445, transform: `scale(${sc})`, transformOrigin: '0 0'}}>
       <div style={{position: 'absolute', inset: 0, transform: `rotate(${sway}deg)`, transformOrigin: '450px 2445px'}}>
        <Img src={staticFile('rig/des-34/body.png')} style={{position: 'absolute', width: 909, height: 2445}} />
        <div style={{position: 'absolute', left: 0, top: 0, width: D34.w, height: D34.h}}>
          <Img src={staticFile(`rig/des-34/${m}.png`)} style={{position: 'absolute', width: D34.w, height: D34.h}} />
          <Lids rig={D34 as Rig} amount={blinkAmt(f, [4, 62])} />
        </div>
       </div>
      </div>
      <Cap text={caption(lines, f)} />
    </AbsoluteFill>
  );
};

// Shot 3: Beryl close-up; switches to her mortified head for "Sorry."
const Beryl: React.FC = () => {
  const f = useCurrentFrame();
  const lines: Line[] = [{t: 8, text: 'He seemed so... nice.'}, {t: 70, text: 'Sorry.', mood: 'mort'}, {t: 95, text: 'Obviously he was nice.', mood: 'mort'}];
  const a = active(lines, f);
  const mort = f >= 64;
  const shape = a ? berylShape(a.l.text, a.i, mort) : 'closed';
  const sc = 0.95; const bob = Math.sin(f / 6) * (a ? 3 : 1);
  return (
    <AbsoluteFill>
      <Yard />
      <div style={{position: 'absolute', left: 960 - (BE.w * sc) / 2, top: 140 + bob, width: BE.w, height: BE.h, transform: `scale(${sc})`, transformOrigin: '0 0'}}>
        <Img src={staticFile(`rig/${mort ? 'beryl-mort' : 'beryl'}/${shape}.png`)} style={{position: 'absolute', width: BE.w, height: BE.h}} />
        {!mort && <Lids rig={BE as Rig} amount={blinkAmt(f, [40])} />}
      </div>
      <Cap text={caption(lines, f)} />
    </AbsoluteFill>
  );
};

// Shot 4: Jayden close-up (head and collar), front view
const Jayden: React.FC = () => {
  const f = useCurrentFrame();
  const lines: Line[] = [{t: 10, text: 'Bro...'}, {t: 34, text: 'he actually did it.'}];
  const a = active(lines, f);
  const end = lines[1].t + lines[1].text.length * FPC;
  const m = a ? desShape(a.l.text, a.i) : f > end ? 'laugh' : 'rest';
  const sc = 1.0; const tilt = Math.sin(f / 15) * 2 + (f > end ? 3 : 0);
  return (
    <AbsoluteFill>
      <Yard />
      <div style={{position: 'absolute', left: 960 - (JF.w * sc) / 2, top: 90, width: JF.w, height: JF.h, transform: `scale(${sc}) rotate(${tilt}deg)`, transformOrigin: `${JF.w / 2}px ${JF.h}px`}}>
        <Img src={staticFile(`rig/jayden-front/${m}.png`)} style={{position: 'absolute', width: JF.w, height: JF.h}} />
        <Lids rig={JF as Rig} amount={blinkAmt(f, [26, 100])} />
      </div>
      <Cap text={caption(lines, f)} />
    </AbsoluteFill>
  );
};

// Shot 5: Jayden, three-quarter view
const Jayden34: React.FC = () => {
  const f = useCurrentFrame();
  const lines: Line[] = [{t: 8, text: "Oh, that's sick."}];
  const a = active(lines, f);
  const end = lines[0].t + lines[0].text.length * FPC;
  const m = a ? desShape(a.l.text, a.i) : f > end ? 'smile' : 'rest';
  const bob = Math.sin(f / 5) * (a ? 3 : 1);
  return (
    <AbsoluteFill>
      <Yard />
      <div style={{position: 'absolute', left: 960 - J34.w / 2, top: 80 + bob, width: J34.w, height: J34.h}}>
        <Img src={staticFile(`rig/jayden-34/${m}.png`)} style={{position: 'absolute', width: J34.w, height: J34.h}} />
        <Lids rig={J34 as Rig} amount={blinkAmt(f, [50])} />
      </div>
      <Cap text={caption(lines, f)} />
    </AbsoluteFill>
  );
};

// Shot 6: Mate. No mouth: while she speaks her leaves rustle (three leaf drawings in a cycle); blinks and
// expressions are whole-head swaps lined up on her eyes.
const Mate: React.FC = () => {
  const f = useCurrentFrame();
  const lines: Line[] = [{t: 10, text: 'Desmond.'}, {t: 40, text: 'Is that a normal amount of chlorine?'}];
  const a = active(lines, f);
  const end = lines[1].t + lines[1].text.length * FPC;
  const rustle = ['talkA', 'talkB', 'talkC', 'talkB'][Math.floor(f / 3) % 4];
  let head = 'neutral';
  if (a && /[a-z]/i.test(a.l.text[a.i])) head = rustle;
  if (f > 26 && f < 40) head = 'listening';
  if (f >= 4 && f < 7) head = f === 5 ? 'blinkClosed' : 'blinkHalf';
  if (f > end + 8) head = 'delighted';
  const sc = 0.72; const sway = Math.sin(f / 18) * 2;
  return (
    <AbsoluteFill>
      <Yard />
      <div style={{position: 'absolute', left: 960 - MA.w / 2, top: 1190 - MA.h, width: MA.w, height: MA.h, transform: `scale(${sc}) rotate(${sway}deg)`, transformOrigin: `${MA.w / 2}px ${MA.h}px`}}>
        <Img src={staticFile(`rig/mate/${head}.png`)} style={{position: 'absolute', width: MA.w, height: MA.h}} />
      </div>
      <Cap text={caption(lines, f)} />
    </AbsoluteFill>
  );
};

export const TalkTest: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <Sequence durationInFrames={75}><DesFront /></Sequence>
    <Sequence from={75} durationInFrames={70}><Des34 /></Sequence>
    <Sequence from={145} durationInFrames={175}><Beryl /></Sequence>
    <Sequence from={320} durationInFrames={110}><Jayden /></Sequence>
    <Sequence from={430} durationInFrames={75}><Jayden34 /></Sequence>
    <Sequence from={505} durationInFrames={170}><Mate /></Sequence>
  </AbsoluteFill>
);
