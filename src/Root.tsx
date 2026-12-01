import {TalkerDemo} from './TalkerDemo';
import {shorts, ShortsReel, SHORTS_REEL_FRAMES} from './shorts/ShortsReel';
import {SHORT_FORMAT} from './shorts/kit';
import {TalkAudioTest, TALK_AUDIO_FRAMES} from './TalkAudioTest';
import {Ep2Full, EP2_FULL_FRAMES} from './scenes/ep2/Ep2Full';
import {BEATS_EP3} from './science/BeatsEp3';
import {Ep3Full, EP3_FULL_FRAMES} from './scenes/ep3/Ep3Full';
import {THUMBS, ThumbSheet} from './brand/Thumbs';
import React from 'react';
import {ReusableInserts} from './ReusableInserts';
import {Composition} from 'remotion';
import {MateV1Study} from './MateV1';
import {JaydenV1Study} from './JaydenV1';
import {DesV1Study} from './DesV1';
import {DesRig} from './DesRig';
import {DesRig2} from './DesRig2';
import {DesWalk} from './DesWalk';
import {CrewWalk} from './CrewWalk';
import {DesTalk} from './DesTalk';
import {TalkTest} from './TalkTest';
import {Ep1Shed, EP1_SHED_FRAMES} from './scenes/Ep1Shed';
import {BEATS, ScienceReel} from './science/Beats';
import {Ep1Library, EP1_LIBRARY_FPS, EP1_LIBRARY_FRAMES} from './scenes/ep1/Ep1Library';
import {Ep2Library, EP2_LIBRARY_FPS, EP2_LIBRARY_FRAMES} from './scenes/ep2/Ep2Library';
import {EpisodeAnimatic} from './scenes/animatic/EpisodeAnimatic';
import {animaticEpisodes} from './scenes/animatic/episodes';
import {ANIMATIC_FPS} from './scenes/animatic/shots';
import {Ep1Full, EP1_FULL_FRAMES} from './scenes/ep1/Ep1Full';
import {GermWarsTitle, BerylSting} from './brand/TitleCard';
import {ReportEp1, ReportEp2, reportDuration, EP1_REPORT, EP2_REPORT} from './brand/Report';
import {Heist} from './Heist';
import {LampStudy} from './LampStudy';
import {PipV2} from './PipV2';
import {CraigStudy} from './CraigStudy';
import {CraigV2Study} from './CraigV2';
import {BerylV2Study} from './BerylV2';
import {MotionTest, MOTION_TEST_FRAMES} from './MotionTest';
import {LibraryPreview, libraryPreviewFrames} from './LibraryPreview';
import {CastLineup} from './CastLineup';
import {SmoothCompare, SMOOTH_COMPARE_FRAMES} from './SmoothCompare';
const LampComp: React.FC = () => <LampStudy />;
const PipComp: React.FC = () => (
  <LampStudy>
    <ellipse cx={320} cy={1156} rx={120} ry={14} fill="#14121A" opacity={0.5} />
    <g transform="translate(330 1160) scale(0.62)"><PipV2 /></g>
  </LampStudy>
);
const PipClose: React.FC = () => (
  <svg width={1080} height={1350} viewBox="0 0 1080 1350"><rect width={1080} height={1350} fill="#22365A" /><g transform="translate(560 1250) scale(1.9)"><PipV2 /></g></svg>
);

export const Root: React.FC = () => (
  <>
  <ReusableInserts />
  <Composition id="LampStudy" component={LampComp} durationInFrames={1} fps={30} width={1080} height={1350} />
  <Composition id="PipStudy" component={PipComp} durationInFrames={1} fps={30} width={1080} height={1350} />
  <Composition id="PipClose" component={PipClose} durationInFrames={1} fps={30} width={1080} height={1350} />
  <Composition id="CraigStudy" component={CraigStudy} durationInFrames={1} fps={30} width={1080} height={1080} />
  <Composition id="CraigV2" component={CraigV2Study} durationInFrames={1} fps={30} width={1080} height={1080} />
  <Composition id="BerylV2" component={BerylV2Study} durationInFrames={1} fps={30} width={1080} height={1080} />
  <Composition id="MateV1" component={MateV1Study} durationInFrames={1} fps={30} width={1080} height={1350} />
  <Composition id="JaydenV1" component={JaydenV1Study} durationInFrames={1} fps={30} width={1080} height={1350} />
  <Composition id="DesV1" component={DesV1Study} durationInFrames={1} fps={30} width={1080} height={1350} />
  <Composition id="DesRig" component={DesRig} durationInFrames={150} fps={30} width={1080} height={1350} />
  <Composition id="DesRig2" component={DesRig2} durationInFrames={150} fps={30} width={1080} height={1350} />
  <Composition id="GermWarsTitle" component={GermWarsTitle} durationInFrames={120} fps={30} width={1920} height={1080} />
  <Composition id="BerylSting" component={BerylSting} durationInFrames={60} fps={30} width={1920} height={1080} />
  <Composition id="ReportEp1" component={ReportEp1} durationInFrames={reportDuration(EP1_REPORT)} fps={30} width={1920} height={1080} />
  <Composition id="ReportEp2" component={ReportEp2} durationInFrames={reportDuration(EP2_REPORT)} fps={30} width={1920} height={1080} />
  {THUMBS.map((t) => <Composition key={t.id} id={t.id} component={t.C} durationInFrames={1} fps={30} width={1920} height={1080} />)}
  <Composition id="ThumbSheet" component={ThumbSheet} durationInFrames={1} fps={30} width={1920} height={760} />
  <Composition id="TalkAudioTest" component={TalkAudioTest} durationInFrames={TALK_AUDIO_FRAMES} fps={30} width={1920} height={1080} />
  <Composition id="TalkerDemo" component={TalkerDemo} durationInFrames={220} fps={30} width={1280} height={720} />
  <Composition id="Ep2Full" component={Ep2Full} durationInFrames={EP2_FULL_FRAMES} fps={30} width={1920} height={1080} />
  {BEATS_EP3.map((b) => <Composition key={b.id} id={b.id} component={b.C} durationInFrames={b.dur} fps={30} width={1920} height={1080} />)}
  <Composition id="Ep3Full" component={Ep3Full} durationInFrames={EP3_FULL_FRAMES} fps={30} width={1920} height={1080} />
  {shorts.map((short) => <Composition key={short.id} {...short} {...SHORT_FORMAT} />)}
  <Composition id="ShortsReel" component={ShortsReel} durationInFrames={SHORTS_REEL_FRAMES} {...SHORT_FORMAT} />
  <Composition id="Ep1Library" component={Ep1Library} durationInFrames={EP1_LIBRARY_FRAMES} fps={EP1_LIBRARY_FPS} width={1920} height={1080} />
  <Composition id="Ep2Library" component={Ep2Library} durationInFrames={EP2_LIBRARY_FRAMES} fps={EP2_LIBRARY_FPS} width={1920} height={1080} />
  {animaticEpisodes.map(({id, shots, durationInFrames}) => (
    <Composition key={id} id={id} component={EpisodeAnimatic} defaultProps={{shots}}
      durationInFrames={durationInFrames} fps={ANIMATIC_FPS} width={1920} height={1080} />
  ))}
  <Composition id="Ep1Full" component={Ep1Full} durationInFrames={EP1_FULL_FRAMES} fps={30} width={1920} height={1080} />
  <Composition id="ScienceReel" component={ScienceReel} durationInFrames={BEATS.reduce((a, b) => a + b.dur + 15, 0)} fps={30} width={1920} height={1080} />
  {BEATS.map((b) => <Composition key={b.id} id={b.id} component={b.C} durationInFrames={b.dur} fps={30} width={1920} height={1080} />)}
  <Composition id="LibraryPreview" component={LibraryPreview} durationInFrames={libraryPreviewFrames()} fps={30} width={1920} height={1080} />
  <Composition id="SmoothCompare" component={SmoothCompare} durationInFrames={SMOOTH_COMPARE_FRAMES} fps={30} width={1920} height={1080} />
  <Composition id="CastLineup" component={CastLineup} durationInFrames={30} fps={30} width={1920} height={1080} />
  <Composition id="MotionTest" component={MotionTest} durationInFrames={MOTION_TEST_FRAMES} fps={30} width={1920} height={1080} />
  <Composition id="Ep1Shed" component={Ep1Shed} durationInFrames={EP1_SHED_FRAMES} fps={30} width={1920} height={1080} />
  <Composition id="TalkTest" component={TalkTest} durationInFrames={675} fps={30} width={1920} height={1080} />
  <Composition id="DesTalk" component={DesTalk} durationInFrames={180} fps={30} width={1920} height={1080} />
  <Composition id="CrewWalk" component={CrewWalk} durationInFrames={240} fps={30} width={1920} height={1080} />
  <Composition id="DesWalk" component={DesWalk} durationInFrames={96} fps={30} width={1920} height={1080} />
  <Composition id="Heist" component={Heist} durationInFrames={1230} fps={30} width={1080} height={1920} />
  </>
);
