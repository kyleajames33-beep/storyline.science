import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, Easing} from 'remotion';
import {Arm} from './DesRig2';

// Des talking test: body from rig v2 + the lip-sync head (one base head; only the mouth area changes,
// built by scripts/des_mouths.py from docs/concepts/des-heads-sheet.png). Mouth shapes follow the line's letters.
const W = 780, H = 2020;
const HEAD = {w: 900, h: 780, chinY: 659, cx: 469}; // talking-head PNG (3x), chin bottom and centre
const HS = 0.8; // head scale onto the body canvas
const NECK = {x: 380, y: 470};
// mouth drawings: 0 rest, 1 small open, 2 wide A, 3 teeth E, 4 open O, 5 small o (U/W), 6 smile teeth, 7 closed M/B/P
const LINES = [
  {t: 20, text: 'I mostly do doors.'},
  {t: 95, text: 'Seems a bit rude.'},
];
const visemeFor = (c: string) => {
  c = c.toLowerCase();
  if ('a'.includes(c)) return 2;
  if ('ei'.includes(c)) return 3;
  if ('o'.includes(c)) return 4;
  if ('uwq'.includes(c)) return 5;
  if ('mbp'.includes(c)) return 7;
  if ('fv'.includes(c)) return 7;
  if (/[a-z]/.test(c)) return 1;
  return 0;
};
const FPC = 2.2; // frames per character (~13 characters a second, a relaxed drawl)
const mouthAt = (f: number) => {
  for (const l of LINES) {
    const i = Math.floor((f - l.t) / FPC);
    if (i >= 0 && i < l.text.length) {
      const c = l.text[i];
      // vowels open the mouth; consonants between vowels keep a small opening so it doesn't flap
      return visemeFor(c);
    }
  }
  return 0;
};
const captionAt = (f: number) => LINES.filter((l) => f >= l.t - 4 && f < l.t + l.text.length * FPC + 25).pop()?.text ?? '';

export const DesTalk: React.FC = () => {
  const f = useCurrentFrame();
  const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
  const m = mouthAt(f);
  const blink = [8, 74, 140].some((b) => f >= b && f < b + 4);
  const tilt = interpolate(f, [0, 20, 60, 95, 120, 160], [0, -2, -1, 1.5, 3, 1], {...clamp, easing: Easing.inOut(Easing.sin)});
  const nod = Math.sin(f / 9) * (mouthAt(f) ? 1.2 : 0.3);
  const breathe = Math.sin((f / 50) * Math.PI * 2) * 0.004;
  const sc = 0.9;
  const cap = captionAt(f);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#F3C98A 0%, #F6DDB0 50%, #D9A46A 72%, #C98E58 100%)'}}>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <path d="M0 700 Q 400 640 900 690 T 1920 680 L 1920 1080 L 0 1080 Z" fill="#C9965C" opacity={0.6} />
        {Array.from({length: 24}).map((_, i) => <rect key={i} x={i * 84} y={690} width={8} height={90} fill="#8C6236" />)}
        <rect x={0} y={712} width={1920} height={6} fill="#8C6236" />
        <rect x={0} y={742} width={1920} height={6} fill="#8C6236" />
      </svg>
      {/* medium close-up: body canvas scaled, cropped at the waist by the frame */}
      <div style={{position: 'absolute', left: 960 - (W * sc) / 2, top: 60, width: W, height: H, transform: `scale(${sc})`, transformOrigin: '0 0'}}>
        <div style={{position: 'absolute', inset: 0, transform: `scaleY(${1 + breathe})`, transformOrigin: `${W / 2}px ${H}px`}}>
          <Img src={staticFile('rig/des/torso-nohead.png')} style={{position: 'absolute', width: W, height: H}} />
          <Arm id="p00" side="L" />
          <Arm id="p06" side="R" />
          <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, transform: `rotate(${tilt}deg) translateY(${nod}px)`, transformOrigin: `${NECK.x}px ${NECK.y}px`}}>
            <Img
              src={staticFile(blink && !m ? 'rig/des-talk/blink.png' : `rig/des-talk/mouth${m}.png`)}
              style={{position: 'absolute', left: NECK.x - HEAD.cx * HS, top: NECK.y + 22 - HEAD.chinY * HS, width: HEAD.w * HS, height: HEAD.h * HS}}
            />
          </div>
        </div>
      </div>
      {cap && (
        <div style={{position: 'absolute', bottom: 70, width: '100%', textAlign: 'center', fontFamily: 'Georgia, serif', fontSize: 54, color: '#fff', textShadow: '0 3px 8px rgba(0,0,0,0.6)'}}>{cap}</div>
      )}
    </AbsoluteFill>
  );
};
