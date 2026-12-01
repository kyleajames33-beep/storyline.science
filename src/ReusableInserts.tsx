import React from 'react';
import {Composition, Folder} from 'remotion';
import {DateCaption, ElapsedCard, EndTease, EpisodeTitle, episodes} from './brand/Cards';
import {SnowMap} from './scenes/ep2/SnowMap';
import {scienceInserts} from './science/Inserts';
import {ScienceKitDemo, scienceKitDemoFrames} from './science/kit/ScienceKitDemo';
import {Specimen, specimens} from './science/Specimens';
import {KeyArtThumbnail, thumbnailConcepts} from './thumbs/KeyArtThumbnail';

const HD = {fps: 30, width: 1920, height: 1080};
const mapCuts = [
  {id: 'SnowMapFilling', variant: 'fill', frames: 245},
  {id: 'SnowMapReveal', variant: 'reveal', frames: 150},
  {id: 'SnowMapThumbnail', variant: 'thumbnail', frames: 1},
] as const;

export const ReusableInserts: React.FC = () => (
  <Folder name="Reusable-Inserts">
    <Folder name="Science">
      <Composition id="ScienceKitDemo" component={ScienceKitDemo} durationInFrames={scienceKitDemoFrames} {...HD} />
      {specimens.map(({id}) => <Composition key={id} id={id} component={Specimen} defaultProps={{id, transparent: false}}
        durationInFrames={120} {...HD} />)}
      {scienceInserts.map(({id, component, duration}) => <Composition key={id} id={id} component={component}
        durationInFrames={duration} {...HD} />)}
    </Folder>
    <Folder name="Snow-Map">
      {mapCuts.map(({id, variant, frames}) => <Composition key={id} id={id} component={SnowMap} defaultProps={{variant}}
        durationInFrames={frames} {...HD} />)}
    </Folder>
    <Folder name="Key-Art">
      {thumbnailConcepts.map(({id}) => <Composition key={id} id={id} component={KeyArtThumbnail} defaultProps={{id, safeArea: false}}
        durationInFrames={1} {...HD} />)}
    </Folder>
    <Folder name="Cards">
      {episodes.map(({number, title}) => <Composition key={number} id={`Ep${number}TitleCard`} component={EpisodeTitle}
        defaultProps={{number, title}} durationInFrames={120} {...HD} />)}
      <Composition id="ThreeWeeksLater" component={ElapsedCard} defaultProps={{text: 'THREE WEEKS LATER'}} durationInFrames={75} {...HD} />
      <Composition id="MonthsLater" component={ElapsedCard} defaultProps={{text: 'MONTHS LATER'}} durationInFrames={75} {...HD} />
      <Composition id="DateCaption" component={DateCaption} defaultProps={{date: '8 September 1854', text: 'The handle comes off.'}} durationInFrames={120} {...HD} />
      {episodes.map(({number, tease}) => <Composition key={number} id={`Ep${number}EndTease`} component={EndTease}
        defaultProps={{text: tease}} durationInFrames={180} {...HD} />)}
    </Folder>
  </Folder>
);
