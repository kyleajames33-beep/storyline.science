import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {Plate, LightMatch} from './scene/Plate';
import {Action, actionLength, drawingAt} from './scene/Action';
import {Camera} from './scene/engine';

// Motion-library test: Des tips his hat in the painted Gumbowie yard.
// Timing like hand-drawn TV animation at 30 fps: drawings on threes (10 a second), with holds on the anticipation,
// the polite nod and the settle. Plays twice: once wide, once closer.
const HOLDS = {1: 14, 2: 4, 7: 10, 8: 4, 12: 20};
const LEN = actionLength('des/hat-tip', 3, HOLDS);
export const MOTION_TEST_FRAMES = 30 + LEN * 2 + 40;

const Strip: React.FC<{f: number}> = ({f}) => {
  // frame counter so Kyle can see which drawing is up
  const t = f - 30;
  const n = t < 0 ? 1 : drawingAt('des/hat-tip', t % LEN, 3, HOLDS);
  return <div style={{position: 'absolute', right: 30, bottom: 24, fontFamily: 'Lora, Georgia, serif', fontSize: 26, color: '#FFF4E2', background: 'rgba(0,0,0,0.45)', padding: '6px 14px', borderRadius: 8}}>drawing {n} / 12</div>;
};

export const MotionTest: React.FC = () => {
  const f = useCurrentFrame();
  const second = f >= 30 + LEN;
  const from = second ? 30 + LEN : 30;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Camera keys={second ? [{f: 0, x: 1350, y: 620, z: 1.9}] : [{f: 0, x: 1120, y: 600, z: 1.15}]} f={f}>
        <Plate name="gumbowie" f={f} />
        <LightMatch f={f}>
          <Action name="des/hat-tip" f={f} from={from} x={1340} y={905} height={500} hold={3} holds={HOLDS} />
        </LightMatch>
      </Camera>
      <Strip f={f} />
    </AbsoluteFill>
  );
};
