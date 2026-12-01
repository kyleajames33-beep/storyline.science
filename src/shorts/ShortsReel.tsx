import React from 'react';
import {Series} from 'remotion';
import {ShortEp1Doors} from './ShortEp1Doors';
import {ShortEp1Manners} from './ShortEp1Manners';
import {ShortEp1LockedUp} from './ShortEp1LockedUp';
import {ShortEp1Hands} from './ShortEp1Hands';
import {ShortEp2Beer} from './ShortEp2Beer';
import {ShortEp2Taste} from './ShortEp2Taste';
import {ShortEp2Cholera} from './ShortEp2Cholera';
import {ShortEp2Handle} from './ShortEp2Handle';

export const shorts = [
  {id: 'ShortEp1Doors', ...ShortEp1Doors},
  {id: 'ShortEp1Manners', ...ShortEp1Manners},
  {id: 'ShortEp1LockedUp', ...ShortEp1LockedUp},
  {id: 'ShortEp1Hands', ...ShortEp1Hands},
  {id: 'ShortEp2Beer', ...ShortEp2Beer},
  {id: 'ShortEp2Taste', ...ShortEp2Taste},
  {id: 'ShortEp2Cholera', ...ShortEp2Cholera},
  {id: 'ShortEp2Handle', ...ShortEp2Handle},
];

export const SHORTS_REEL_FRAMES = shorts.reduce((total, short) => total + short.durationInFrames, 0);

export const ShortsReel: React.FC = () => (
  <Series>
    {shorts.map(({id, component: Short, durationInFrames}) => (
      <Series.Sequence key={id} name={id} durationInFrames={durationInFrames}>
        <Short />
      </Series.Sequence>
    ))}
  </Series>
);
