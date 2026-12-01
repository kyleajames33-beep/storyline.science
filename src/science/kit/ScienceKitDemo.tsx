import React from 'react';
import {Series} from 'remotion';
import {AntibodySwarm, ContactTrace, FeedBagMap, GermSpread, MicroZoom, RingVaccination, TimelineJump, WallBreaker, WantedPosterWall} from '.';

export const demoBeats = [
  {name: 'MicroZoom', Beat: MicroZoom, caption: 'A familiar surface hides a microscopic world.'},
  {name: 'GermSpread', Beat: GermSpread, caption: 'Bacteria divide. One becomes two, then four.'},
  {name: 'WantedPosterWall', Beat: WantedPosterWall, caption: 'Immune memory helps the body recognise a familiar shape.'},
  {name: 'AntibodySwarm', Beat: AntibodySwarm, caption: 'Antibodies bind to features they recognise on the virus.'},
  {name: 'RingVaccination', Beat: RingVaccination, caption: 'Vaccinating close contacts helps contain smallpox.'},
  {name: 'ContactTrace', Beat: ContactTrace, caption: 'Find and monitor contacts. Isolate anyone who becomes ill.'},
  {name: 'FeedBagMap', Beat: FeedBagMap, caption: 'The dots point to one place the crew should investigate.'},
  {name: 'WallBreaker', Beat: WallBreaker, caption: 'Penicillin blocks the links that strengthen a growing bacterial cell wall.'},
  {name: 'TimelineJump', Beat: TimelineJump, caption: '182 years from seeing bacteria to Lister’s first antiseptic dressing.'},
] as const;

export const demoBeatFrames = 210;
export const scienceKitDemoFrames = demoBeats.length * demoBeatFrames;

export const ScienceKitDemo: React.FC = () => <Series>
  {demoBeats.map(({name, Beat, caption}) => <Series.Sequence key={name} name={name} durationInFrames={demoBeatFrames}>
    <Beat caption={caption} durationInFrames={demoBeatFrames} />
  </Series.Sequence>)}
</Series>;
