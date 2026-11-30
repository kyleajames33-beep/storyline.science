import React from 'react';
import {AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame, interpolate} from 'remotion';
import {BroadStreet, SnowRoom, Brewery} from '../scenes/sets/London';
import {BeatVibrio} from '../science/Beats';
import {Panel, Big, EndCard} from './kit';

// Vertical Short (1080×1920) cut from Ep2: "She liked the taste" (Shorts list #2 in docs/episodes/ep2-snow.md).
// Hook → the map → the brewery → the widow → what was in the water → the handle → "then they put it back".
// Doesn't spoil the main episode's twist (the baby at number 40).

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Panel><BroadStreet f={f} glow /></Panel>
      <Big f={f} at={0} y={130} size={92} text="SHE DIED MILES" />
      <Big f={f} at={6} y={235} size={92} text="FROM THE OUTBREAK" />
      <Big f={f} at={40} y={1300} size={110} color="#9CFF6E" text="HERE'S WHY" />
    </>
  );
};

const MapPart: React.FC = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 180], [1.0, 1.25], clamp);
  return (
    <>
      <Panel><div style={{position: 'absolute', inset: 0, transform: `scale(${2.2 * z})`, transformOrigin: '54% 40%'}}><SnowRoom f={f} bars={Math.min(1, f / 120)} /></div></Panel>
      <Big f={f} at={0} y={150} size={70} text="LONDON, 1854" />
      <Big f={f} at={10} to={95} y={1290} size={84} text="ABOUT 600 DEAD" />
      <Big f={f} at={16} to={95} y={1390} size={70} text="IN A FEW STREETS" />
      <Big f={f} at={100} y={1290} size={84} text="ALL AROUND" />
      <Big f={f} at={106} y={1390} size={100} color="#9CFF6E" text="ONE WATER PUMP" />
    </>
  );
};

const BreweryPart: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Panel><Brewery f={f} /></Panel>
      <Big f={f} at={0} y={1290} size={76} text="THE BREWERY NEXT DOOR?" />
      <Big f={f} at={30} y={1390} size={76} color="#E8C878" text="THEY DRANK BEER." />
      <Big f={f} at={60} y={1490} size={76} text="ALMOST NONE GOT SICK." />
    </>
  );
};

const WidowPart: React.FC = () => {
  const f = useCurrentFrame();
  const head = interpolate(f, [150, 170], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 35%, #3A3A2A, #0E0E0A 75%)'}}>
      <Big f={f} at={0} to={150} y={420} size={84} text="A WIDOW MILES AWAY" />
      <Big f={f} at={20} to={150} y={530} size={84} text="IN CLEAN COUNTRY AIR" />
      <Big f={f} at={45} to={150} y={680} size={110} color="#FF4A36" text="DIED OF CHOLERA" />
      <div style={{position: 'absolute', left: 140, top: 260, width: 800, height: 731, opacity: head}}>
        <Img src={staticFile('rig/mate/sad.png')} style={{width: '100%', height: '100%'}} />
      </div>
      <Big f={f} at={160} y={1100} size={80} text="SHE LIKED THE TASTE" />
      <Big f={f} at={175} y={1200} size={80} text="OF THAT PUMP'S WATER" />
      <Big f={f} at={210} y={1340} size={80} color="#9CFF6E" text="SHE HAD IT DELIVERED." />
      <Big f={f} at={235} y={1440} size={80} color="#9CFF6E" text="EVERY DAY." />
    </AbsoluteFill>
  );
};

const WaterPart: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Panel><BeatVibrio /></Panel>
      <Big f={f} at={20} y={170} size={84} text="IT WASN'T THE AIR." />
      <Big f={f} at={40} y={280} size={84} color="#9CFF6E" text="IT WAS THE WATER." />
      <Big f={f} at={120} y={1300} size={84} color="#B4C96A" text="VIBRIO CHOLERAE" />
      <Big f={f} at={130} y={1410} size={64} text="IT CAN EMPTY A BODY OUT IN HOURS" />
    </>
  );
};

const HandlePart: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Panel><BroadStreet f={f} handle={f < 50} /></Panel>
      <Big f={f} at={0} y={1290} size={84} text="SO A DOCTOR TOOK" />
      <Big f={f} at={10} y={1400} size={84} color="#9CFF6E" text="THE HANDLE OFF" />
    </>
  );
};

const PARTS: {id: string; dur: number; C: React.FC}[] = [
  {id: 'hook', dur: 110, C: Hook},
  {id: 'map', dur: 200, C: MapPart},
  {id: 'brewery', dur: 120, C: BreweryPart},
  {id: 'widow', dur: 300, C: WidowPart},
  {id: 'water', dur: 260, C: WaterPart},
  {id: 'handle', dur: 120, C: HandlePart},
  {id: 'end', dur: 110, C: () => <EndCard f={useCurrentFrame()} a="THEN THEY" b="PUT IT BACK" ep="GERM WARS · EP 2" />},
];
export const SHORT_EP2_FRAMES = PARTS.reduce((a, p) => a + p.dur, 0);
export const ShortEp2Taste: React.FC = () => {
  let at = 0;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {PARTS.map((p) => { const from = at; at += p.dur; return <Sequence key={p.id} from={from} durationInFrames={p.dur}><p.C /></Sequence>; })}
    </AbsoluteFill>
  );
};
