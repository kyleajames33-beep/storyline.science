import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Camera, Captions, Shots, Sprite, Talker, timeline, Shot} from '../scene/engine';
import {GumbowieYard} from './sets/Gumbowie';
import {Plate, hasPlate, LightMatch} from '../scene/Plate';
import {Walker, WalkRig} from '../Walker';
import CRAIG_WALK from '../rig-craig-walk.json';

// Ep1, Act 1 "The Shed" (script v3, docs/episodes/ep1-semmelweis.md), as an animatic built from the rigs.
// Mouths are letter-driven placeholders until voice recordings exist; captions stand in for audio.
const L = timeline([
  {who: 'des', text: "That's your problem right there, Mate. Hinge.", at: 40, pause: 70},
  {who: 'mate', text: 'Problem: hinge.', pause: 22},
  {who: 'mate', text: "Desmond, if you fix the hinge, the pod will take me to humanity's greatest moment? For my report?", pause: 16},
  {who: 'des', text: 'Should do.', pause: 24},
  {who: 'des', text: 'Probably.', pause: 14},
  {who: 'jayden', text: 'You said that about the fridge.', pause: 14},
  {who: 'des', text: "It's a very consistent fridge.", pause: 170},
  {who: 'beryl', text: 'Oh, no.', fpc: 4, pause: 30},
]);
const NAMES = {des: 'DES', mate: 'MATE', jayden: 'JAYDEN', beryl: 'BERYL'};
export const EP1_SHED_FRAMES = L[7].end + 300;


// The painted yard (K2) when it exists: pod door at (1630, 640), shed beam end at (1010, 225), shade under the shed.
// `open` swings a cold blue doorway into the pod's hatch; `glow` lights the porthole and seams teal.
const PAINTED = hasPlate('gumbowie');
const DOOR = PAINTED ? {x: 1628, y: 640} : {x: 1395, y: 636};
const Yard: React.FC<{f: number; open?: number; glow?: number; showDoor?: boolean; sealed?: boolean}> = ({f, open = 0, glow = 0, showDoor, sealed}) => {
  if (!PAINTED) return <GumbowieYard f={f} doorOpen={open} podGlow={glow} showDoor={showDoor} sealed={sealed} />;
  const pulse = 0.75 + Math.sin(f / 4) * 0.25;
  return (
    <AbsoluteFill>
      <Plate name="gumbowie" f={f} />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <defs>
          <radialGradient id="podg" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#7FFFE8" stopOpacity={0.9} /><stop offset="1" stopColor="#3FC1B0" stopOpacity={0} /></radialGradient>
          <linearGradient id="corr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0B1422" /><stop offset="0.7" stopColor="#1E3550" /><stop offset="1" stopColor="#4A78A8" /></linearGradient>
          <radialGradient id="spill" cx="0.5" cy="0" r="1"><stop offset="0" stopColor="#7FB8FF" stopOpacity={0.55} /><stop offset="1" stopColor="#7FB8FF" stopOpacity={0} /></radialGradient>
        </defs>
        {glow > 0 && <g opacity={glow * pulse}>
          <ellipse cx={1484} cy={556} rx={95} ry={95} fill="url(#podg)" />
          <ellipse cx={1590} cy={600} rx={260} ry={200} fill="url(#podg)" opacity={0.35} />
        </g>}
        {open > 0 && <g>
          <path d="M 1548 752 L 1548 600 Q 1548 535 1628 532 Q 1708 535 1708 600 L 1708 752 Z" fill="url(#corr)" opacity={open} />
          {[0, 1, 2].map((i) => <ellipse key={i} cx={1628} cy={610 + i * 26} rx={10 - i * 3} ry={8 - i * 2} fill="#FFD27A" opacity={open * (0.9 - i * 0.25)} />)}
          <path d={`M 1548 752 L 1548 600 Q 1548 535 1628 532 L ${1628 - 70 * open} ${545} L ${1628 - 70 * open} 752 Z`} fill="#8A6A48" opacity={open > 0.05 ? 0.0 : 0} />
          <path d={`M 1548 752 L ${1548 - 150 * open} 1080 L ${1708 + 150 * open} 1080 L 1708 752 Z`} fill="url(#spill)" opacity={open * 0.8} />
        </g>}
      </svg>
    </AbsoluteFill>
  );
};

// shared wide-shot cast (Des is the 3/4 talking rig, standing by the pod door)
const Wide: React.FC<{f: number; desNode?: React.ReactNode; showDoor?: boolean; podGlow?: number; shake?: number; craig?: React.ReactNode; sealed?: boolean; open?: number}> = ({f, desNode, showDoor = true, podGlow = 0, shake = 0, craig, sealed, open = 0}) => (
  <div style={{position: 'absolute', inset: 0, transform: `translate(${Math.sin(f * 2.1) * shake}px, ${Math.cos(f * 2.7) * shake}px)`}}>
    <Yard f={f} showDoor={showDoor} glow={podGlow} sealed={sealed} open={open} />
    <LightMatch f={f}>
    {PAINTED ? (<>
      <Sprite src="scene/ep1/beryl-perch.png" w={698} h={818} x={1000} y={232} height={125} f={f} breathe={0.01} />
      <Sprite src="scene/ep1/mate-stand.png" w={1082} h={1806} x={1130} y={900} height={470} f={f} sway={0.8} />
      <Sprite src="scene/ep1/jayden-phone.png" w={414} h={1228} x={840} y={930} height={400} f={f} />
      {craig ?? <Sprite src="scene/ep1/craig-asleep.png" w={780} h={470} x={430} y={800} height={120} f={f} breathe={0.02} />}
      {desNode ?? <Talker rig="des-34" who="des" lines={L} f={f} x={1420} y={905} height={450} seed={3} />}
    </>) : (<>
      <Sprite src="scene/ep1/beryl-perch.png" w={698} h={818} x={1072} y={372} height={150} f={f} breathe={0.01} />
      <Sprite src="scene/ep1/mate-stand.png" w={1082} h={1806} x={1010} y={805} height={470} f={f} sway={0.8} />
      <Sprite src="scene/ep1/jayden-phone.png" w={414} h={1228} x={760} y={870} height={430} f={f} />
      {craig ?? <Sprite src="scene/ep1/craig-asleep.png" w={780} h={470} x={330} y={950} height={150} f={f} breathe={0.02} />}
      {desNode ?? <Talker rig="des-34" who="des" lines={L} f={f} x={1205} y={815} height={470} seed={3} />}
    </>)}
    </LightMatch>
  </div>
);

// close-ups sit in front of a soft, zoomed yard
const CloseBg: React.FC<{f: number; x: number; y: number; z?: number}> = ({f, x, y, z = 1.7}) => (
  <div style={{position: 'absolute', inset: 0, filter: 'blur(6px) saturate(1.05)'}}>
    <Camera keys={[{f: 0, x, y, z}]} f={f}><Yard f={f} /></Camera>
  </div>
);

const shots: Shot[] = [
  // 1. wide establishing, slow push in
  {from: 0, render: (f) => <Camera keys={[{f: 0, x: 960, y: 560, z: 1.0}, {f: 120, x: 1010, y: 580, z: 1.08}]} f={f}><Wide f={f} /></Camera>},
  // 2. insert: Des at the hinge with the screwdriver
  {from: L[0].end + 10, render: (f) => (
    <AbsoluteFill>
      {hasPlate('shed') ? <Camera keys={[{f: 0, x: 1420, y: 560, z: 1.6}]} f={f}><Plate name="shed" f={f} /></Camera> : <Camera keys={[{f: 0, x: 1350, y: 640, z: 2.0}]} f={f}><GumbowieYard f={f} showDoor={false} /></Camera>}
      <div style={{position: 'absolute', inset: 0, transform: `rotate(${Math.sin(f / 3) * 0.4}deg)`}}>
        <Sprite src="scene/ep1/des-hinge.png" w={748} h={714} x={860} y={1000} height={820} f={f} breathe={0.004} />
      </div>
    </AbsoluteFill>
  )},
  // 3. Mate close-up, writing (faces left, towards Des)
  {from: L[1].start - 6, render: (f) => (
    <AbsoluteFill>
      <CloseBg f={f} x={PAINTED ? 1130 : 1000} y={PAINTED ? 600 : 520} />
      <Talker rig="mate" who="mate" lines={L} f={f} x={980} y={1180} height={1050} flip seed={5}
        expr={[{from: L[1].end + 2, to: L[2].start, head: 'thinking'}, {from: L[2].end + 1, head: 'listening'}]} />
      <Sprite src="scene/ep1/mate-notebook.png" w={626} h={566} x={700} y={1110} height={420} f={f} flip breathe={0} sway={Math.sin(f / 2) * 0.6} />
    </AbsoluteFill>
  )},
  // 4. Des medium close-up
  {from: L[3].start - 6, render: (f) => (
    <AbsoluteFill>
      <CloseBg f={f} x={PAINTED ? 1450 : 1300} y={PAINTED ? 620 : 560} />
      <Talker rig="des-34" who="des" lines={L} f={f} x={900} y={2050} height={2050} seed={3} />
    </AbsoluteFill>
  )},
  // 5. Jayden close-up, looking up from his phone (faces left)
  {from: L[5].start - 6, render: (f) => (
    <AbsoluteFill>
      <CloseBg f={f} x={PAINTED ? 800 : 760} y={PAINTED ? 640 : 560} />
      <Talker rig="jayden-34" who="jayden" lines={L} f={f} x={980} y={1110} height={1000} flip seed={7} after="smile" />
    </AbsoluteFill>
  )},
  // 6. back to Des
  {from: L[6].start - 6, render: (f) => (
    <AbsoluteFill>
      <CloseBg f={f} x={PAINTED ? 1450 : 1300} y={PAINTED ? 620 : 560} />
      <Talker rig="des-34" who="des" lines={L} f={f} x={900} y={2050} height={2050} seed={3} />
    </AbsoluteFill>
  )},
  // 7. wide: Des jiggles the door; the pod starts to hum
  {from: L[6].end + 20, render: (f) => {
    const t = f - (L[6].end + 20);
    const glow = interpolate(t, [20, 70], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
    return (
      <Camera keys={PAINTED ? [{f: L[6].end + 20, x: 1350, y: 640, z: 1.35}, {f: L[6].end + 100, x: 1480, y: 650, z: 1.6}] : [{f: L[6].end + 20, x: 1150, y: 600, z: 1.35}, {f: L[6].end + 100, x: 1250, y: 620, z: 1.55}]} f={f}>
        <Wide f={f} showDoor={false} sealed podGlow={glow} shake={glow * 1.5}
          desNode={<div style={{transform: `rotate(${Math.sin(t / 1.6) * 1.2}deg)`, transformOrigin: PAINTED ? '1600px 800px' : '1395px 760px', position: 'absolute', inset: 0}}>
            <Sprite src="scene/ep1/des-jiggle.png" w={642} h={908} x={PAINTED ? 1500 : 1262} y={PAINTED ? 820 : 790} height={PAINTED ? 340 : 330} f={f} breathe={0} anchor={0.5} />
          </div>} />
      </Camera>
    );
  }},
  // 8. close on the door: it swings open onto a gaslit 1847 corridor
  {from: L[6].end + 100, render: (f) => {
    const t = f - (L[6].end + 100);
    const open = interpolate(t, [10, 40], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
    return (
      <AbsoluteFill>
        {hasPlate('shed-open') ? (
          <Camera keys={[{f: 0, x: 1380, y: 600, z: 1.25}, {f: 80, x: 1420, y: 590, z: 1.6}]} f={f}>
            <Plate name="shed" f={f} />
            <div style={{position: 'absolute', inset: 0, opacity: open}}><Plate name="shed-open" f={f} /></div>
          </Camera>
        ) : <Camera keys={[{f: 0, x: 1395, y: 636, z: 3.2}]} f={f}><GumbowieYard f={f} doorOpen={open} podGlow={1 - open * 0.5} /></Camera>}
        <AbsoluteFill style={{background: `radial-gradient(circle at 50% 52%, rgba(255,210,140,${0.25 * open}), rgba(0,0,0,0) 45%)`}} />
      </AbsoluteFill>
    );
  }},
  // 9. Beryl, small
  {from: L[7].start - 8, render: (f) => (
    <AbsoluteFill>
      <CloseBg f={f} x={PAINTED ? 1000 : 1060} y={PAINTED ? 260 : 330} z={1.9} />
      <Talker rig="beryl" who="beryl" lines={L} f={f} x={960} y={1120} height={980} seed={9} />
    </AbsoluteFill>
  )},
  // 10. Craig, under the shed: one eye opens. Slow blink. (He has already decided.)
  {from: L[7].end + 26, render: (f) => {
    const t = f - (L[7].end + 26);
    return (
      <AbsoluteFill>
        <CloseBg f={f} x={PAINTED ? 430 : 560} y={PAINTED ? 720 : 760} z={1.8} />
        <Talker rig="craig" who="craig" lines={L} f={f} x={960} y={1110} height={900} idleBob={0.3} seed={11}
          expr={[{from: 0, to: L[7].end + 26 + 30, head: 'alt:closed'}, {from: L[7].end + 56, to: L[7].end + 26 + 62, head: 'alt:oneeye'}, {from: L[7].end + 88, to: L[7].end + 26 + 70, head: 'alt:half'}]} />
      </AbsoluteFill>
    );
  }},
  // 11. wide: Craig gets up and trundles straight through the door
  {from: L[7].end + 116, render: (f) => {
    const t = f - (L[7].end + 116);
    const fade = interpolate(t, [150, 185], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
    return (
      <AbsoluteFill style={{opacity: fade}}>
        <Camera keys={[{f: 0, x: 960, y: 580, z: 1.0}]} f={f}>
          <div style={{position: 'absolute', inset: 0}}>
            {PAINTED ? (<>
              <Yard f={f} open={1} glow={0.4} />
              <Sprite src="scene/ep1/beryl-perch.png" w={698} h={818} x={1000} y={232} height={125} f={f} />
              <Sprite src="scene/ep1/mate-stand.png" w={1082} h={1806} x={1130} y={900} height={470} f={f} sway={0.8} />
              <Sprite src="scene/ep1/jayden-phone.png" w={414} h={1228} x={840} y={930} height={400} f={f} />
              <Talker rig="des-34" who="des" lines={L} f={f} x={1420} y={905} height={450} seed={3} />
            </>) : (<>
            <GumbowieYard f={f} doorOpen={1} podGlow={0.5} />
            <Sprite src="scene/ep1/beryl-perch.png" w={698} h={818} x={1072} y={372} height={150} f={f} />
            <Sprite src="scene/ep1/mate-stand.png" w={1082} h={1806} x={1010} y={805} height={470} f={f} sway={0.8} />
            <Sprite src="scene/ep1/jayden-phone.png" w={414} h={1228} x={760} y={870} height={430} f={f} />
            <Talker rig="des-34" who="des" lines={L} f={f} x={1205} y={815} height={470} seed={3} />
            </>)}
            <div style={{opacity: interpolate(t, [120, 140], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
              <Walker name="craig-walk" rig={CRAIG_WALK as WalkRig} frame={Math.max(0, t)} startX={PAINTED ? 430 : 330} groundY={PAINTED ? 815 : 930} height={PAINTED ? 140 : 175} hold={3} />
            </div>
          </div>
        </Camera>
      </AbsoluteFill>
    );
  }},
];

export const Ep1Shed: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Shots shots={shots} f={f} />
      <Captions lines={L} f={f} names={NAMES} />
    </AbsoluteFill>
  );
};
