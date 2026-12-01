import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import rig from './rig-des-demo-cu.json';
import {timeline} from './scene/engine';
import {Talker} from './scene/Talker';

const lines = timeline([
  {who: 'des', at: 12, fpc: 4, text: 'Something is crook in here.'},
  {who: 'des', at: 136, text: 'Open the door.', cues: [
    {t: 0, v: 'E'}, {t: .22, v: 'A'}, {t: .32, v: 'B'}, {t: .49, v: 'C'},
    {t: .65, v: 'H'}, {t: .81, v: 'E'}, {t: 1.12, v: 'X'},
  ]},
]);

export const TalkerDemo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#352a28'}}>
      <Img src={staticFile('plates/gumbowie.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(7px) brightness(.7)', transform: 'scale(1.04)'}} />
      <Talker rig={{...rig, kind: 'mouths'}} who="des" f={f} lines={lines} x={640} y={752} height={710} />
    </AbsoluteFill>
  );
};
