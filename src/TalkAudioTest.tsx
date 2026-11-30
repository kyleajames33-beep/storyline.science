import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Talker, timeline, Captions, LineIn} from './scene/engine';
import {Ward} from './scenes/sets/Vienna';
import D1 from './voice-des1.json';
import J1 from './voice-jayden1.json';
import M1 from './voice-mate1.json';

// Lip-sync driven by real audio: each line's mouth cues come from scripts/audio_cues.py run on its WAV.
// The voices here are robotic espeak-ng placeholders (scripts/tts_espeak.py), only to prove the timing path;
// real voices (ElevenLabs or recorded) drop into public/voice/ and go through the same script.

type V = {cues: {t: number; v: string}[]; duration: number};
const line = (who: string, text: string, v: V, at: number): LineIn => ({who, text, at, cues: v.cues});
const SHOTS: {who: string; rig: string; file: string; v: V; text: string; x: number; y: number; height: number}[] = [
  {who: 'des', rig: 'des-34', file: 'voice/test/des1.wav', v: D1, text: "I'd want a bit of a rinse first. Just out of manners.", x: 900, y: 2050, height: 2050},
  {who: 'jayden', rig: 'jayden-34', file: 'voice/test/jayden1.wav', v: J1, text: "Wait. The doctors are what's killing them?", x: 980, y: 1110, height: 1000},
  {who: 'mate', rig: 'mate', file: 'voice/test/mate1.wav', v: M1, text: 'Good evening. I am Mate.', x: 980, y: 1180, height: 1050},
];
const PAD = 20;
const LEN = SHOTS.map((s) => Math.ceil(s.v.duration * 30) + PAD * 2);
export const TALK_AUDIO_FRAMES = LEN.reduce((a, b) => a + b, 0);

const Shot: React.FC<{s: (typeof SHOTS)[number]}> = ({s}) => {
  const f = useCurrentFrame();
  const lines = timeline([line(s.who, s.text, s.v, PAD)]);
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, transform: 'scale(1.6)', transformOrigin: '50% 40%', filter: 'blur(5px) brightness(0.7)'}}><Ward f={f} /></div>
      <Talker rig={s.rig} who={s.who} lines={lines} f={f} x={s.x} y={s.y} height={s.height} />
      <Captions lines={lines} f={f} names={{des: 'DES', jayden: 'JAYDEN', mate: 'MATE'}} />
      <Sequence from={PAD}><Audio src={staticFile(s.file)} /></Sequence>
    </AbsoluteFill>
  );
};

export const TalkAudioTest: React.FC = () => {
  let at = 0;
  return (
    <AbsoluteFill>
      {SHOTS.map((s, i) => { const from = at; at += LEN[i]; return <Sequence key={i} from={from} durationInFrames={LEN[i]}><Shot s={s} /></Sequence>; })}
    </AbsoluteFill>
  );
};
