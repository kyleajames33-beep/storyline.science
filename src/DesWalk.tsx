import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import WALK from './desWalk.json';

// Des walk test: the 8 traced walk drawings (scripts/rig_des_walk.py) played as a cycle while he crosses the yard.
const HOLD = 6; // video frames per drawing (5 drawings a second)
const SPEED = 27; // px per video frame, so the planted boot roughly stays put
const ORDER = [0, 1, 2, 1]; // wide, passing, wide (arms swapped), passing: the sheet repeats one step, so alternate the two strides

export const DesWalk: React.FC = () => {
  const f = useCurrentFrame();
  const k = ORDER[Math.floor(f / HOLD) % ORDER.length];
  const x = -420 + f * SPEED;
  const groundY = 930;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#F3C98A 0%, #F6DDB0 55%, #D9A46A 70%, #C98E58 100%)'}}>
      {/* simple Gumbowie yard: low hills, a fence line and dirt */}
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <path d="M0 720 Q 300 640 640 700 T 1300 690 T 1920 700 L 1920 760 L 0 760 Z" fill="#C9965C" opacity={0.6} />
        {Array.from({length: 24}).map((_, i) => (
          <rect key={i} x={i * 84} y={700} width={8} height={90} fill="#8C6236" />
        ))}
        <rect x={0} y={722} width={1920} height={6} fill="#8C6236" />
        <rect x={0} y={752} width={1920} height={6} fill="#8C6236" />
        <rect x={0} y={790} width={1920} height={290} fill="#C98E58" />
      </svg>
      <div style={{position: 'absolute', left: x - WALK.cx, top: groundY - WALK.ground, width: WALK.w, height: WALK.h}}>
        <svg width={WALK.w} height={WALK.h} style={{position: 'absolute'}}>
          <ellipse cx={WALK.cx} cy={WALK.ground} rx={150} ry={14} fill="#6E4A2A" opacity={0.3} />
        </svg>
        <Img src={staticFile(`rig/des/walk/w${k}.svg`)} style={{position: 'absolute', width: WALK.w, height: WALK.h}} />
      </div>
    </AbsoluteFill>
  );
};
