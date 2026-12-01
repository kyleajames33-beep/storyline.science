import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {makeScene, SceneDef, CastMember} from '../../scene/director';
import {PH} from '../../scene/Placeholder';
import {Lane, Study, Dairy, PrintShop, WorldMap, Cow} from '../sets/Berkeley';
import {GrandRoom} from '../sets/Vienna';
import {GumbowieYard} from '../sets/Gumbowie';
import {BeatPosters, BeatKnowYou} from '../../science/BeatsEp3';
import {GermWarsTitle, BerylSting} from '../../brand/TitleCard';
import {ReportEp3, reportDuration, EP3_REPORT} from '../../brand/Report';
import SIZES from '../ep1-sprites.json';

// Germ Wars Ep3 "The Cow" (PROPOSED: Kyle hasn't OK'd Jenner as Ep3 yet). Animatic skeleton from
// docs/episodes/ep3-jenner.md script v1, built the same way as Ep1Full/Ep2Full so the episode can be watched
// end to end. Historical cast are labelled stand-ins; sets are code-drawn stand-ins (src/scenes/sets/Berkeley.tsx).

const NAMES = {des: 'DES', mate: 'MATE', jayden: 'JAYDEN', beryl: 'BERYL', craig: 'CRAIG', jenner: 'DR EDWARD JENNER', james: 'JAMES', sarah: 'SARAH NELMES', fellow: 'FELLOW', christopher: 'CHRISTOPHER PHIPPS'};
const P: Record<string, PH> = {
  jenner: {name: 'Edward Jenner', look: 'teacher'}, james: {name: 'James Phipps', look: 'boy'}, sarah: {name: 'Sarah Nelmes', look: 'mother'},
  christopher: {name: 'Christopher Phipps', look: 'worker'}, fellow: {name: 'Royal Society Fellow', look: 'senior'}, jesty: {name: 'Benjamin Jesty', look: 'worker'},
};
const base = (cast: CastMember[], set: SceneDef['set'], beats: SceneDef['beats']): SceneDef => ({set, cast, beats, spriteDir: 'ep1', sizes: SIZES, names: NAMES});
const crewR = (o: Partial<Record<string, Partial<CastMember>>> = {}): CastMember[] => [
  {id: 'des', x: 1290, y: 900, height: 450, talker: 'des-34', flip: true, ...o.des},
  {id: 'mate', x: 1060, y: 905, height: 520, sprite: 'mate-stand', ...o.mate},
  {id: 'jayden', x: 1480, y: 915, height: 390, sprite: 'jayden-relief', flip: true, ...o.jayden},
  {id: 'beryl', x: 1640, y: 925, height: 190, sprite: 'beryl-stand', flip: true, ...o.beryl},
  {id: 'craig', x: 1780, y: 930, height: 150, sprite: 'craig-stand', flip: true, ...o.craig},
];

const COLD_OPEN = makeScene(base(
  [{id: 'jenner', x: 640, y: 905, height: 470, ph: P.jenner}, {id: 'james', x: 1120, y: 905, height: 280, ph: P.james, flip: true}],
  ({f}) => <Lane f={f} cow={false} />,
  [
    {action: 'A Gloucestershire lane, May 1796, morning. Birdsong. A small lancet in a man\'s hand touches a small boy\'s bare arm. The boy, James, 8, screws his eyes shut.', dur: 150, cam: {x: 900, y: 640, z: 1.9}},
    {caption: 'In 1796, a doctor did this to an eight-year-old. On purpose.', dur: 150, black: true},
  ],
));

const ACT1 = makeScene(base(
  [...crewR({des: {x: 1180}, mate: {x: 960}, jayden: {x: 1380}, beryl: {x: 1520}, craig: {x: 1640}}), {id: 'jenner', x: 420, y: 905, height: 470, ph: P.jenner}, {id: 'james', x: 640, y: 905, height: 280, ph: P.james}],
  ({f}) => <Lane f={f} />,
  [
    {action: 'The pod door opens on the lane: a cow by a gate, a man in a powdered wig, and a worried boy. Everybody looks at everybody.', dur: 120},
    {who: 'jayden', text: '...Is that a cow?', pause: 16},
    {who: 'des', text: "That's a good cow.", pause: 20},
    {action: 'The cow, Blossom, looks at Des. Des looks at the cow. A long, respectful nod.', dur: 80, cam: {x: 1500, y: 700, z: 1.5}},
    {who: 'mate', text: '"Report, entry three." Good morning. I am Mate.', pause: 12},
    {who: 'jenner', text: 'Remarkable. Do you flower in May?', pause: 12},
    {who: 'mate', text: 'Only when I am happy.', expr: 'delighted', pause: 16},
    {action: 'Jenner writes that down. Mate writes down that he wrote it down.', dur: 70, cam: {x: 960, y: 540, z: 1}},
    {who: 'jayden', text: 'You right, little man?', fpc: 2.8, pause: 12},
    {who: 'james', text: "Dad says I've to be brave. Dad does his garden.", pause: 24},
  ],
));

const ACT2 = makeScene(base(
  [...crewR({beryl: {sprite: 'beryl-perch', x: 520, y: 210, height: 150, flip: false}}), {id: 'jenner', x: 640, y: 905, height: 470, ph: P.jenner}],
  Study,
  [
    {action: 'Jenner\'s study: books, jars, a stuffed cuckoo in a glass case. He talks while he prepares, like a man who has explained this to a lot of doubtful people.', dur: 120},
    {who: 'jenner', text: 'You know smallpox?', pause: 14},
    {caption: 'Smallpox killed about three in every ten people who caught it. Many survivors were scarred for life. Some went blind.', dur: 230, black: true},
    {who: 'beryl', text: "I didn't know any of that.", pause: 10},
    {who: 'beryl', text: 'Sorry. Obviously you did.', mood: 'mort', pause: 20},
    {who: 'jenner', text: 'There is a way to fight it. You take matter from a smallpox sore and scratch it into a healthy person. A small dose. A mild case, usually.', pause: 12},
    {who: 'jayden', text: 'Usually?', pause: 12},
    {who: 'jenner', text: 'Some die. Some catch it badly and spread it.', pause: 16},
    {caption: 'It was called variolation. People in China, India, Africa and the Ottoman Empire had used it for centuries.', dur: 200},
    {caption: 'In China, they blew powdered smallpox scabs up your nose.', dur: 150},
    {action: 'Des, very slowly, puts back the little snuff tin he\'d just picked up off Jenner\'s desk.', dur: 90, cam: {x: 1250, y: 620, z: 1.6}},
  ],
));

const ACT3 = makeScene(base(
  [...crewR({des: {x: 1180}, mate: {x: 820}, jayden: {x: 980, flip: false}, beryl: {x: 640, flip: false}, craig: {x: 520, flip: false}}), {id: 'sarah', x: 360, y: 905, height: 420, ph: P.sarah}, {id: 'jenner', x: 160, y: 905, height: 470, ph: P.jenner}],
  Dairy,
  [
    {action: 'The dairy. Sarah Nelmes, a sturdy, no-nonsense milkmaid, sits on a stool with her hand bandaged. Blossom in the stall.', dur: 110},
    {who: 'sarah', text: 'Caught it off her. Cowpox. Blisters on the hands, bit of a fever. Nothing much.', pause: 12},
    {who: 'jenner', text: 'And when smallpox came through the village?', pause: 12},
    {who: 'sarah', text: "Milkmaids don't get the smallpox. Everyone knows that.", pause: 14},
    {who: 'mate', text: '"Everyone knows that." Then why is it not written down?', pause: 20},
    {action: 'Jenner taps his notebook. That\'s the point. That\'s why he\'s here.', dur: 70},
    {action: 'Des has wandered into Blossom\'s stall. He scratches her exactly behind the ear. She leans into it. Sarah re-evaluates him.', dur: 120, cam: {x: 1300, y: 600, z: 1.5}},
    {who: 'sarah', text: "She don't let anyone do that.", pause: 12},
    {who: 'des', text: 'Just got to find the spot.', pause: 20},
    {who: 'jenner', text: 'May I take a little from your blister?', pause: 12},
    {who: 'sarah', text: "Long as you don't want the cow's too.", pause: 20},
    {action: 'Jenner carefully takes fluid from the blister on Sarah\'s hand onto the lancet.', dur: 80, cam: {x: 300, y: 640, z: 1.8}},
    {who: 'jayden', text: "Wait. That's going in him?", pause: 24},
  ],
));

const ACT4 = makeScene(base(
  [...crewR({beryl: {sprite: 'beryl-perch', x: 1500, y: 300, height: 150}, mate: {x: 1170}, des: {x: 1360}, jayden: {x: 1540}}), {id: 'james', x: 590, y: 905, height: 280, ph: P.james}, {id: 'jenner', x: 940, y: 905, height: 470, ph: P.jenner, flip: true}, {id: 'christopher', x: 220, y: 905, height: 470, ph: P.christopher}],
  Study,
  [
    {action: 'James on a chair, sleeve rolled up. His dad, Christopher, the gardener, stands by the door with dirt on his hands and his cap in his hands. Nobody asks James anything.', dur: 150},
    {who: 'jayden', text: 'Did anyone ask him?', fpc: 3, pause: 20},
    {action: 'Silence. The adults look at Jayden as if he\'s spoken a foreign language. That\'s the 1790s.', dur: 80},
    {who: 'jenner', text: "It will sting like a nettle. You'll feel poorly for a day or two.", pause: 12},
    {action: 'Jayden crouches beside James and offers a fist bump. James has no idea what it is. He puts his small fist against Jayden\'s anyway.', dur: 120, cam: {x: 640, y: 700, z: 1.6}},
    {who: 'jayden', text: 'Like a nettle. Easy.', pause: 16},
    {action: 'Two quick small cuts. James doesn\'t cry. Beryl does, a little, from the window.', dur: 80},
    {who: 'beryl', text: 'Dusty in here.', pause: 16},
    {action: 'Mate\'s eye glows...', close: 'mate', expr: 'thinking', dur: 40},
    {insert: BeatPosters, dur: 600},
  ],
));

const ACT5 = makeScene(base(
  [...crewR({beryl: {sprite: 'beryl-perch', x: 1500, y: 300, height: 150}, mate: {x: 1170}, des: {x: 1360}, jayden: {x: 1540}}), {id: 'james', x: 590, y: 905, height: 280, ph: P.james}, {id: 'jenner', x: 940, y: 905, height: 470, ph: P.jenner, flip: true}, {id: 'christopher', x: 220, y: 905, height: 470, ph: P.christopher}],
  Study,
  [
    {caption: 'Six weeks later.', dur: 80},
    {action: 'July heat. James, perfectly well, swinging his legs. Jenner prepares a second lancet from a different, sealed dish, more slowly.', dur: 120},
    {who: 'jayden', text: "What's that one?", pause: 12},
    {who: 'jenner', text: 'Smallpox.', pause: 30},
    {action: 'Long pause. Everyone looks at Jenner.', dur: 50},
    {who: 'des', text: "Mate, I'm not a doctor. But I reckon that's the one you don't want.", pause: 10},
    {action: 'Mate looks up, thinking she\'s been addressed. Realises she hasn\'t. Goes back to writing.', close: 'mate', expr: 'confused', dur: 70},
    {who: 'jenner', text: 'That is the test. If he is protected, nothing happens.', pause: 12},
    {who: 'jayden', text: "And if he's not?", pause: 30},
    {action: 'Jenner doesn\'t answer. Christopher looks at the floor. James looks at Jayden. Jayden, for the first time in the series, has nothing to say.', dur: 140},
    {action: 'Two small cuts. Hold on James.', dur: 60, cam: {x: 560, y: 700, z: 1.8}},
    {insert: BeatKnowYou, dur: 330},
    {action: 'Days pass on a wall calendar. James is fine. He\'s eating an apple.', dur: 90, cam: {x: 960, y: 540, z: 1}},
    {who: 'jayden', text: '...He actually did it. Little man did it.', fpc: 3, pause: 30},
  ],
));

const ACT6A = makeScene(base(
  [{id: 'fellow', x: 500, y: 905, height: 480, ph: P.fellow}, {id: 'jenner', x: 860, y: 905, height: 470, ph: P.jenner, flip: true}, ...crewR({beryl: {sprite: 'beryl-perch', x: 1650, y: 330, height: 150}, craig: {hidden: true}})],
  GrandRoom,
  [
    {caption: '1797. The Royal Society rejected Jenner\'s paper.', dur: 130},
    {who: 'fellow', text: 'You have a fine reputation, Doctor. Your work on the cuckoo was excellent. Do not risk it.', pause: 14},
    {who: 'mate', text: '"They let him in for the cuckoo."', pause: 16},
    {action: 'Beryl, in the gallery, has been bowing slightly to every Fellow who walks past. She can\'t stop.', close: 'beryl', dur: 70},
    {caption: 'So he published it himself. He called cowpox variolae vaccinae. Vacca is Latin for cow.', dur: 200, black: true},
  ],
));

const ACT6B = makeScene(base(
  [...crewR({craig: {sprite: 'craig-asleep', x: 1720, y: 950}, jayden: {x: 1460}})],
  PrintShop,
  [
    {action: 'A print-shop window: a satirical cartoon of vaccinated people sprouting little cows. Townsfolk point at it, alarmed.', dur: 130, cam: {x: 960, y: 440, z: 1.3}},
    {who: 'des', text: "...I've had a lot of beef.", pause: 30},
    {action: 'Craig, asleep on a crate, opens one eye. Everyone waits. He closes it again. Then, eyes still closed:', close: 'craig', expr: 'alt:oneeye', dur: 90},
    {who: 'craig', text: 'Farmer in Dorset did it twenty-two years ago. Darning needle.', fpc: 3, head: 'alt:closed', pause: 40},
    {who: 'mate', text: '"Craig... has... spoken."', fpc: 4, pause: 20},
  ],
));

const ACT6C = makeScene(base(
  [{id: 'jesty', x: 760, y: 905, height: 470, ph: P.jesty}],
  ({f}) => <Lane f={f} />,
  [
    {action: 'Storybook cutaway. Dorset, 1774. A farmer with his wife and two boys in a field by a cow, a darning needle, and neighbours throwing turnips at the gate.', dur: 150},
    {caption: 'In 1774, a farmer called Benjamin Jesty used cowpox to protect his wife and sons. His neighbours mocked him. He never wrote it down.', dur: 240},
  ],
));

const ACT6D = makeScene(base(crewR({craig: {sprite: 'craig-asleep', x: 1720, y: 950}, jayden: {x: 1460}}), PrintShop, [
  {who: 'des', text: 'Good on him. He had a needle. He had a cow.', pause: 16},
  {who: 'jayden', text: "So Jenner wasn't first?", pause: 12},
  {who: 'mate', text: 'No. He was the first one to test it, and write it down, and keep going when they laughed.', pause: 30},
]));

const ACT7 = makeScene(base([], ({f}) => <WorldMap f={f} out={Math.min(1, Math.max(0, (f - 120) / 420))} />, [
  {caption: 'By 1801, about 100,000 people in Britain had been vaccinated.', dur: 180},
  {caption: 'In 1977, the last person ever to catch smallpox naturally recovered, in Somalia.', dur: 200},
  {caption: 'In 1980, smallpox was declared gone. From the whole planet.', dur: 220},
  {action: 'Hold on the empty map. Mate stares at it longer than anyone else.', close: 'mate', expr: 'listening', dur: 90},
]));

const TAG = makeScene(base(
  [
    {id: 'des', x: 1420, y: 905, height: 450, talker: 'des-34'}, {id: 'mate', x: 1130, y: 900, height: 470, sprite: 'mate-stand'},
    {id: 'jayden', x: 840, y: 930, height: 400, sprite: 'jayden-relief'}, {id: 'beryl', x: 1000, y: 232, height: 125, sprite: 'beryl-perch'}, {id: 'craig', x: 470, y: 860, height: 220, sprite: 'craig-tin-add'},
  ],
  ({f}) => <GumbowieYard f={f} />,
  [
    {action: 'Back at the pod. Craig opens his mint tin and adds a small tuft of brown-and-white cow hair. Click.', dur: 100, cam: {x: 480, y: 760, z: 1.8}},
    {insert: ReportEp3, dur: reportDuration(EP3_REPORT)},
    {action: 'She underlines "the whole planet" twice. Her pen hovers over RECOMMENDATION. A blossom opens, then closes. She writes nothing.', close: 'mate', expr: 'thinking', dur: 110},
    {who: 'jayden', text: 'He was braver than all of them, bro.', pause: 16},
    {who: 'des', text: 'You too, love.', pause: 20},
    {action: '(Des is patting Blossom goodbye through the door.) He fine-tunes. The door opens onto a 1980s hospital corridor, harsh fluorescent light. A man in a white coat raises a glass of murky brown liquid, like a toast.', dur: 150, pose: {craig: 'craig-asleep'}, move: {craig: {height: 120, x: 430, y: 800}}, cam: {x: 1628, y: 640, z: 2.0}, move: {des: {x: 1280}}},
    {who: 'jayden', text: '...Is that Perth?', pause: 24},
    {action: 'Pull back: in Jenner\'s study, the koala is asleep inside the cuckoo\'s glass case. (Koala sheet still to come.)', dur: 90, cam: {x: 960, y: 540, z: 1}},
    {caption: 'Next time: the Aussie doctor who drank bacteria to prove everyone wrong.', dur: 170, black: true},
  ],
));

const STINGER = makeScene(base(
  [{id: 'des', x: 1100, y: 930, height: 470, talker: 'des-34', flip: true}, {id: 'mate', x: 600, y: 905, height: 500, sprite: 'mate-notebook'}],
  ({f}) => <><GumbowieYard f={f} showDoor={false} /><svg width={1920} height={1080} style={{position: 'absolute'}}><g stroke="#5A3E24" strokeWidth={10}>{[1380, 1880].map((x) => <line key={x} x1={x} y1={980} x2={x} y2={800} />)}{[840, 900].map((y) => <line key={y} x1={1360} y1={y} x2={1920} y2={y} />)}</g><Cow x={1600} y={1000} s={0.9} f={f} /></svg></>,
  [
    {caption: 'After the credits', dur: 60, black: true},
    {action: 'Gumbowie. The neighbour\'s cow is at the fence. Des scratches it behind the ear, in exactly the right spot. The cow leans in.', dur: 140},
    {action: 'Mate writes in her notebook: "Desmond: cow expert. (Verified.)"', close: 'mate', expr: 'delighted', dur: 90},
    {action: 'The cow, unprompted, licks Mate\'s notebook. She doesn\'t know if this is good.', close: 'mate', expr: 'confused', dur: 90},
  ],
));

const PARTS: {id: string; C: React.FC; dur: number}[] = [
  {id: 'sting', C: BerylSting, dur: 60},
  {id: 'cold', ...COLD_OPEN},
  {id: 'title', C: () => <GermWarsTitle episode="Episode 3" title="The Cow" />, dur: 120},
  {id: 'act1', ...ACT1}, {id: 'act2', ...ACT2}, {id: 'act3', ...ACT3}, {id: 'act4', ...ACT4}, {id: 'act5', ...ACT5},
  {id: 'act6a', ...ACT6A}, {id: 'act6b', ...ACT6B}, {id: 'act6c', ...ACT6C}, {id: 'act6d', ...ACT6D}, {id: 'act7', ...ACT7},
  {id: 'tag', ...TAG}, {id: 'stinger', ...STINGER},
];
export const EP3_FULL_FRAMES = PARTS.reduce((a, p) => a + p.dur, 0);
export const EP3_PARTS = PARTS;
export const Ep3Full: React.FC = () => {
  let at = 0;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {PARTS.map((p) => { const from = at; at += p.dur; return <Sequence key={p.id} from={from} durationInFrames={p.dur}><p.C /></Sequence>; })}
    </AbsoluteFill>
  );
};
