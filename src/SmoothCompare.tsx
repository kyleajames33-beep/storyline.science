import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Performance, type PerformanceCue} from './scene/Performance';

const examples = [
  ['des', 'nod-yes', 'listen', 580],
  ['mate', 'talk-gesture', 'idle-sway', 415],
  ['jayden', 'idle', 'grin-nod', 600],
  ['beryl', 'raise-wing', 'head-tilt', 1710],
  ['craig', 'slow-blink', 'sit-up', 1280],
] as const;
const segment = 96;
const change = 42;
export const SMOOTH_COMPARE_FRAMES = examples.length * segment;

export const SmoothCompare: React.FC = () => {
  const frame = useCurrentFrame();
  const [who, from, to, unit] = examples[Math.floor(frame / segment)];
  const f = frame % segment;
  const actions: PerformanceCue[] = [{action: from, start: 0}, {action: to, start: change, loop: false}];
  return (
    <AbsoluteFill style={{background: '#1f2525', color: '#fff0d5', fontFamily: 'system-ui'}}>
      <div style={{position: 'absolute', top: 54, width: '100%', textAlign: 'center'}}>
        <div style={{fontSize: 58, fontWeight: 750, textTransform: 'capitalize'}}>{who}</div>
        <div style={{fontSize: 35, color: '#e0c6a0'}}>{from.replaceAll('-', ' ')} → {to.replaceAll('-', ' ')}</div>
      </div>
      {[false, true].map((after, i) => (
        <div key={i} style={{
          position: 'absolute', left: 72 + i * 904, top: 202, width: 872, height: 780, overflow: 'hidden',
          borderRadius: 22, background: 'radial-gradient(ellipse at 50% 35%, #897459, #473e36)',
        }}>
          <div style={{position: 'absolute', top: 30, width: '100%', textAlign: 'center', fontSize: 35, fontWeight: 650, zIndex: 1}}>
            {after ? 'On twos + optical flow' : 'Original on threes'}
          </div>
          <Performance who={who} actions={actions} f={f} x={436} y={682} unit={unit}
            smooth={after} transitions={after} secondary={after} />
        </div>
      ))}
    </AbsoluteFill>
  );
};
