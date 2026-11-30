import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {Walker, WalkRig} from './Walker';
import DES from './rig-des-walk.json';
import MATE from './rig-mate-walk2.json';
import JAY from './rig-jayden-walk2.json';
import CRAIG from './rig-craig-walk.json';
import BERYL from './rig-beryl-fly.json';

// Crew walk test: every walk cycle traced from the OpenArt sheets, crossing a stand-in Gumbowie yard.
// Des uses 12 drawings (two 6-drawing steps); the others use 8. All held 3 frames (10 drawings a second).
export const CrewWalk: React.FC = () => {
  const f = useCurrentFrame();
  const mid = 120;
  // Beryl: 4-drawing flap, flying right with a slight bob
  const flap = [0, 1, 2, 3][Math.floor(f / 3) % 4];
  const bs = 0.42;
  const bx = -300 + f * 9.5, by = 250 + Math.sin(f / 7) * 18;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#F3C98A 0%, #F6DDB0 50%, #D9A46A 66%, #C98E58 100%)'}}>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <path d="M0 640 Q 300 570 640 625 T 1300 615 T 1920 625 L 1920 700 L 0 700 Z" fill="#C9965C" opacity={0.6} />
        {Array.from({length: 24}).map((_, i) => <rect key={i} x={i * 84} y={630} width={8} height={90} fill="#8C6236" />)}
        <rect x={0} y={652} width={1920} height={6} fill="#8C6236" />
        <rect x={0} y={682} width={1920} height={6} fill="#8C6236" />
        <rect x={0} y={715} width={1920} height={365} fill="#C98E58" />
      </svg>
      <Walker name="mate-walk2" rig={MATE as WalkRig} frame={f} startX={0} midX={1350} midFrame={mid} groundY={800} height={560} hold={3} />
      <Walker name="des-walk" rig={DES as WalkRig} frame={f} startX={0} midX={950} midFrame={mid} groundY={850} height={480} hold={3} />
      <Walker name="craig-walk" rig={CRAIG as WalkRig} frame={f} startX={0} midX={1720} midFrame={mid} groundY={905} height={170} hold={4} />
      <Walker name="jayden-walk2" rig={JAY as WalkRig} frame={f} startX={0} midX={560} midFrame={mid} groundY={960} height={430} hold={2} phase={3} />
      <div style={{position: 'absolute', left: bx - BERYL.cx * bs, top: by - BERYL.ground * bs, width: BERYL.w * bs, height: BERYL.h * bs}}>
        <Img src={staticFile(`rig/beryl-fly/w${flap}.svg`)} style={{width: BERYL.w * bs, height: BERYL.h * bs}} />
      </div>
    </AbsoluteFill>
  );
};
