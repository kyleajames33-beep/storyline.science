import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {makeScene, SceneDef, CastMember} from '../../scene/director';
import {PH} from '../../scene/Placeholder';
import {BroadStreet, SnowRoom, Brewery, BoardRoom, Sewers} from '../sets/London';
import {GrandRoom} from '../sets/Vienna';
import {GumbowieYard} from '../sets/Gumbowie';
import {BeatVibrio, BeatSeep} from '../../science/Beats';
import {GermWarsTitle, BerylSting} from '../../brand/TitleCard';
import {ReportEp2, reportDuration, EP2_REPORT} from '../../brand/Report';
import SIZES from '../ep1-sprites.json';

// Germ Wars Ep2 "Take the Handle Off": full-length animatic from script v1 (docs/episodes/ep2-snow.md).
// Same recipe as Ep1Full: crew rigs and poses, labelled stand-ins for the historical cast, code-drawn London sets
// (src/scenes/sets/London.tsx) until painted plates exist. Letter-timed until voices exist.
// Poses Des needs for this episode (hat over nose, peg on nose) don't exist yet, so stage notes describe them.

const NAMES = {des: 'DES', mate: 'MATE', jayden: 'JAYDEN', beryl: 'BERYL', craig: 'CRAIG', lizzie: 'LIZZIE', whitehead: 'REV. WHITEHEAD', snow: 'DR JOHN SNOW', member: 'BOARD MEMBER', chairman: 'CHAIRMAN', official: 'OFFICIAL'};
const P: Record<string, PH> = {
  lizzie: {name: 'Lizzie', look: 'girl', img: 'lizzie'}, whitehead: {name: 'Rev. Whitehead', look: 'clergy', img: 'whitehead'}, snow: {name: 'John Snow', look: 'doctor', img: 'snow'},
  member: {name: 'Board member', look: 'senior', img: 'member'}, chairman: {name: 'Chairman', look: 'senior', img: 'chairman', wideImg: 'senior'}, official: {name: 'Official', look: 'official', img: 'official', wideImg: 'member'},
  worker: {name: 'Brewery worker', look: 'worker', img: 'workman'}, workman: {name: 'Workman', look: 'worker', img: 'workman'},
};
const base = (cast: CastMember[], set: SceneDef['set'], beats: SceneDef['beats']): SceneDef => ({set, cast, beats, spriteDir: 'ep1', sizes: SIZES, names: NAMES});

// crew on the left of a London street, facing right toward the pump
const crewL = (o: Partial<Record<string, Partial<CastMember>>> = {}): CastMember[] => [
  {id: 'mate', x: 300, y: 905, height: 520, sprite: 'mate-stand', ...o.mate},
  {id: 'des', x: 540, y: 900, height: 450, talker: 'des-34', ...o.des},
  {id: 'jayden', x: 740, y: 915, height: 390, sprite: 'jayden-relief', ...o.jayden},
  {id: 'beryl', x: 880, y: 925, height: 190, sprite: 'beryl-stand', ...o.beryl},
  {id: 'craig', x: 1000, y: 930, height: 150, sprite: 'craig-stand', ...o.craig},
];
// crew on the right of an interior, facing left
const crewR = (o: Partial<Record<string, Partial<CastMember>>> = {}): CastMember[] => [
  {id: 'des', x: 1290, y: 900, height: 450, talker: 'des-34', flip: true, ...o.des},
  {id: 'mate', x: 1060, y: 905, height: 520, sprite: 'mate-stand', ...o.mate},
  {id: 'jayden', x: 1480, y: 915, height: 390, sprite: 'jayden-relief', flip: true, ...o.jayden},
  {id: 'beryl', x: 1640, y: 925, height: 190, sprite: 'beryl-stand', flip: true, ...o.beryl},
  {id: 'craig', x: 1780, y: 930, height: 150, sprite: 'craig-stand', flip: true, ...o.craig},
];

const COLD_OPEN = makeScene(base(
  [{id: 'lizzie', x: 1000, y: 905, height: 300, ph: P.lizzie}],
  ({f}) => <BroadStreet f={f} />,
  [
    {action: 'London, 1854. A narrow Soho street, early morning, thick yellow fog. A girl of about ten, Lizzie, works the long iron handle of the street pump.', dur: 130, cam: {x: 1150, y: 600, z: 1.3}},
    {action: 'Water gushes into her bucket. She cups a hand and drinks.', dur: 70, camTo: {x: 1150, y: 640, z: 1.6}},
    {caption: 'In 1854, this was the most dangerous thing on the street.', dur: 150},
    {action: 'A shutter bangs. Somewhere, someone is crying. A cart passes, piled with something under a sheet.', dur: 110, cam: {x: 960, y: 540, z: 1}},
  ],
));

const ACT1 = makeScene(base(
  [
    {id: 'des', x: 1420, y: 905, height: 450, talker: 'des-34'}, {id: 'mate', x: 1130, y: 900, height: 470, sprite: 'mate-stand'},
    {id: 'jayden', x: 840, y: 930, height: 400, sprite: 'jayden-relief'}, {id: 'beryl', x: 1000, y: 232, height: 125, sprite: 'beryl-perch'}, {id: 'craig', x: 430, y: 800, height: 120, sprite: 'craig-asleep'},
  ],
  ({f}) => <GumbowieYard f={f} doorOpen={f > 300 ? 1 : 0} />,
  [
    {action: 'Gumbowie, straight after Ep1. Des has his head in a cupboard of the pod. Everyone else is very still.', dur: 100},
    {who: 'des', text: "Something's crook in here. Smells like something died.", pause: 16},
    {who: 'jayden', text: "That's Craig.", pause: 14},
    {action: 'Craig opens one eye.', close: 'craig', expr: 'alt:oneeye', dur: 50},
    {who: 'mate', text: '"Report, entry two." Desmond, the door is still open.', pause: 16},
    {action: 'They turn. Through the door: fog, cobblestones and that pump. The smell rolls in. Des actually staggers.', dur: 110, cam: {x: 1628, y: 640, z: 2.2}},
    {who: 'des', text: "Now that's a smell.", pause: 20, wide: true},
    {action: 'Craig walks straight through. The others follow.', dur: 70, pose: {craig: 'craig-stand'}, cam: {x: 960, y: 540, z: 1}},
  ],
));

const ACT2 = makeScene(base(
  [...crewL(), {id: 'lizzie', x: 1450, y: 905, height: 300, ph: P.lizzie, flip: true}, {id: 'whitehead', x: 1700, y: 905, height: 470, ph: P.whitehead, flip: true, hidden: true}],
  ({f}) => <BroadStreet f={f} />,
  [
    {action: 'Broad Street. Shutters closed. Chalk crosses on doors. A man hurries past, handkerchief over his face. Des, hat over his nose, nods at him: a fellow professional.', dur: 140},
    {who: 'des', text: 'He knows.', pause: 20},
    {action: 'Lizzie is at the pump again. Mate drifts over.', dur: 60, cam: {x: 1250, y: 620, z: 1.4}},
    {who: 'mate', text: 'Good morning. I am Mate.', pause: 12},
    {who: 'lizzie', text: '...Are you a tree?', pause: 14},
    {who: 'mate', text: 'She can tell.', expr: 'delighted', pause: 16},
    {who: 'lizzie', text: "Mum says this pump's got the best water in Soho. Nice and cold.", pause: 14},
    {action: 'She skips off with the full bucket.', dur: 60, move: {lizzie: {x: 2200}}, cam: {x: 960, y: 540, z: 1}},
    {action: 'A kind, flustered young clergyman goes door to door: Reverend Henry Whitehead.', dur: 90, move: {whitehead: {hidden: false}}},
    {who: 'whitehead', text: "Seven on this street since Thursday. It's the air, you see. The smell from the drains. A poison in the air.", pause: 12},
    {who: 'des', text: "That's what I said.", pause: 12},
    {who: 'whitehead', text: 'You can smell it.', pause: 10},
    {who: 'des', text: 'You can smell it.', pause: 20},
    {action: 'They look at each other with deep mutual respect.', dur: 60},
    {who: 'mate', text: '"Cause of death: smell."', pause: 24},
  ],
));

const barsAt = (f: number) => Math.min(1, 0.3 + f / 600);
const ACT3A = makeScene(base(
  [...crewR({beryl: {hidden: true}, craig: {sprite: 'craig-sit', x: 1700}}), {id: 'snow', x: 560, y: 905, height: 460, ph: P.snow}],
  ({f}) => <SnowRoom f={f} bars={barsAt(f)} />,
  [
    {action: 'A cramped room. A quiet, serious man in his forties copies names from a long list onto a big street map. Each name becomes a small black bar on a house: Dr John Snow.', dur: 140, cam: {x: 1050, y: 380, z: 1.6}},
    {who: 'jayden', text: 'What are all the little lines?', pause: 12},
    {who: 'snow', text: 'The dead. One line each.', pause: 20},
    {action: 'The lines are stacked high on every house near one spot. In the middle, a tiny drawing of a pump.', dur: 90, cam: {x: 1040, y: 470, z: 2.4}},
    {who: 'jayden', text: "They're all around the pump.", fpc: 2.8, pause: 12},
    {who: 'snow', text: 'Yes.', pause: 14},
    {action: 'Des has found a peg and put it on his nose.', dur: 50, cam: {x: 960, y: 540, z: 1}},
    {who: 'des', text: "Well, that's where it smells worst, isn't it?", pause: 14},
    {who: 'snow', text: "Then why aren't the brewery men dead?", pause: 20},
  ],
));

const ACT3B = makeScene(base(
  [{id: 'w1', x: 560, y: 960, height: 300, ph: {...P.worker, img: 'chairman'}, hidden: true}, {id: 'w2', x: 1180, y: 930, height: 330, ph: P.worker, flip: true}],
  Brewery,
  [
    {action: 'The Lion Brewery on Broad Street. Big, cheerful workers rolling barrels, perfectly healthy.', dur: 90},
    {who: 'snow', text: 'Seventy men, right next to the pump. Hardly a case. The brewery gives them beer, so they never touch the pump.', pause: 12, wide: true},
    {who: 'snow', text: 'And the workhouse round the corner has its own well. Five hundred people. Almost nobody sick.', pause: 16, wide: true},
  ],
));

const ACT3C = makeScene(base(
  [...crewR({beryl: {hidden: true}, craig: {sprite: 'craig-sit', x: 1700}}), {id: 'snow', x: 560, y: 905, height: 460, ph: P.snow}],
  ({f}) => <SnowRoom f={f} bars={1} />,
  [
    {who: 'jayden', text: "So it's not the street. It's the water.", pause: 12},
    {who: 'des', text: "Or the beer's keeping the smell out.", pause: 16},
    {action: 'Craig, from under the table: slow blink.', close: 'craig', expr: 'alt:half', dur: 60},
    {who: 'snow', text: 'And then there is this. A widow in Hampstead. Miles away. Clean air, open fields. She died of cholera last week.', pause: 12},
    {who: 'jayden', text: 'How?', pause: 12},
    {who: 'snow', text: 'She had lived on Broad Street once. She liked the taste of the water from that pump so much, she had a cart bring her a bottle of it every day.', pause: 30},
    {action: 'Silence.', dur: 40},
    {who: 'mate', text: 'She liked the taste.', expr: 'sad', fpc: 3, pause: 30},
  ],
));

const ACT4 = makeScene(base(
  [...crewR({beryl: {sprite: 'beryl-perch', x: 1620, y: 640, height: 170}, craig: {sprite: 'craig-sit', x: 1700}}), {id: 'snow', x: 560, y: 905, height: 460, ph: P.snow}],
  ({f}) => <SnowRoom f={f} bars={1} />,
  [
    {action: 'Snow holds a glass of pump water to the candle. It looks perfectly clear.', dur: 80, cam: {x: 600, y: 600, z: 1.5}},
    {who: 'snow', text: "I've looked at it under the microscope. Some specks. Nothing I can prove.", pause: 12},
    {action: 'Mate leans in. Her seed-pod eyes narrow...', close: 'mate', expr: 'thinking', dur: 40},
    {insert: BeatVibrio, dur: 750},
    {who: 'jayden', text: 'They look like little commas.', pause: 12},
    {who: 'mate', text: '"Small villains. Very fast. Excellent swimmers."', pause: 16},
    {who: 'snow', text: 'It empties a person out. Water and salt, all of it. A healthy man at breakfast can be dead by supper.', pause: 20},
    {action: 'Beryl, on a shelf, has gone very still. She does not laugh. She looks like she might.', close: 'beryl', dur: 70},
  ],
));

const ACT5A = makeScene(base(
  [
    {id: 'member', x: 330, y: 905, height: 470, ph: P.member}, {id: 'chairman', x: 720, y: 905, height: 480, ph: P.chairman},
    {id: 'snow', x: 1110, y: 905, height: 460, ph: P.snow, flip: true},
    {id: 'beryl', x: 1640, y: 360, height: 160, sprite: 'beryl-perch', flip: true}, {id: 'jayden', x: 1500, y: 915, height: 390, sprite: 'jayden-worried', flip: true},
    {id: 'des', x: 1720, y: 900, height: 440, talker: 'des-34', flip: true},
  ],
  BoardRoom,
  [
    {action: 'A wood-panelled room. The parish Board of Guardians: comfortable men in comfortable chairs. Snow lays out his list.', dur: 110},
    {who: 'member', text: 'You are asking us to disable a public pump. On the basis of... a list.', pause: 12},
    {who: 'snow', text: 'On the basis of where people are dying.', pause: 16},
    {action: 'A long, tight silence.', dur: 60},
    {who: 'chairman', text: 'Those in favour of removing the handle?', pause: 20},
    {action: 'Nobody moves. Then, high in the rafters, one small wing goes up. Every head turns.', dur: 70, cam: {x: 1600, y: 420, z: 1.9}},
    {who: 'beryl', text: 'Oh. Sorry. I thought... sorry.', mood: 'mort', fpc: 3, pause: 16},
    {action: 'Beat. Then one guardian at the end of the table raises his hand too. Then another.', dur: 80, cam: {x: 960, y: 540, z: 1}},
    {action: 'Outside: Lizzie, bucket in hand, heading back to the pump.', dur: 50},
    {who: 'jayden', text: 'Oh no. Oh no, no, no.', pause: 12},
    {who: 'chairman', text: '...Very well. Remove the handle. For now.', pause: 20},
  ],
));

const ACT5B = makeScene(base(
  [...crewL({des: {sprite: 'des-oilcan', talker: undefined, height: 430, x: 1000}, mate: {x: 360}, jayden: {x: 620}, beryl: {x: 760}, craig: {x: 1460, y: 930}}),
    {id: 'workman', x: 1460, y: 905, height: 330, ph: P.workman, flip: true, hidden: true}, {id: 'lizzie', x: 1800, y: 905, height: 300, ph: P.lizzie, flip: true, hidden: true}],
  ({f}) => <BroadStreet f={f} handle={f < 150} />,
  [
    {action: 'The street. A workman has the pump half dismantled. Des has, without being asked, handed him exactly the right spanner.', dur: 150, move: {workman: {hidden: false}, craig: {hidden: true}}},
    {action: 'The handle comes free.', dur: 40, cam: {x: 1250, y: 520, z: 1.6}},
    {action: 'Lizzie arrives, pumps at the empty socket, frowns, and heads off to the next street.', dur: 110, move: {lizzie: {hidden: false, x: 1400}}},
    {who: 'jayden', text: 'Bro.', fpc: 5, pause: 20},
    {action: 'Craig picks up the tiny iron pin that held the handle on, inspects it, and keeps it.', dur: 80, move: {craig: {hidden: false, x: 1150}, lizzie: {hidden: true}}, cam: {x: 1150, y: 800, z: 2}},
    {caption: '8 September 1854. The handle comes off.', dur: 120},
    {action: 'Across the street, at number 40, a policeman coughs in a doorway.', dur: 70, cam: {x: 600, y: 700, z: 1.6}},
    {caption: 'The outbreak was already slowing. But the man at number 40 had just fallen ill, right next to the well. Without that handle off, it could have started all over again.', dur: 230, black: true},
  ],
));

const ACT6A = makeScene(base(
  [{id: 'official', x: 500, y: 905, height: 480, ph: P.official}, {id: 'snow', x: 850, y: 905, height: 460, ph: P.snow, flip: true},
    ...crewR({mate: {x: 1080}, beryl: {x: 1620}, craig: {hidden: true}})],
  GrandRoom,
  [
    {caption: 'Weeks later.', dur: 70},
    {action: 'Snow stands in front of an official committee. Pages of a report flutter onto a table.', dur: 80},
    {who: 'official', text: 'After careful study, we find the outbreak was caused by... an atmosphere of a peculiar character.', pause: 12},
    {who: 'beryl', text: 'Thank you.', pause: 14},
    {action: 'Snow turns and looks at her. She shrinks into her feathers.', close: 'beryl', mood: 'mort', dur: 60},
    {who: 'mate', text: 'The smell.', pause: 10},
    {who: 'des', text: 'The smell.', pause: 24},
  ],
));

const ACT6B = makeScene(base(
  [...crewL({craig: {hidden: true}}), {id: 'workman', x: 1460, y: 905, height: 330, ph: P.workman, flip: true}, {id: 'snow', x: 1780, y: 905, height: 460, ph: P.snow, flip: true}],
  ({f}) => <BroadStreet f={f} handle={f > 90} />,
  [
    {action: 'The pump. A workman screws the handle back on. Snow watches from across the street.', dur: 120},
    {who: 'jayden', text: 'They put it back?', pause: 14},
    {who: 'snow', text: "People don't like being told the thing they need is the thing that's killing them.", fpc: 2.6, pause: 30},
  ],
));

const ACT6C = makeScene(base(
  [...crewR({beryl: {hidden: true}, craig: {sprite: 'craig-sit', x: 1700}}), {id: 'snow', x: 560, y: 905, height: 460, ph: P.snow}, {id: 'whitehead', x: 800, y: 905, height: 470, ph: P.whitehead, flip: true}],
  ({f}) => <SnowRoom f={f} bars={1} />,
  [
    {caption: 'Months later.', dur: 70},
    {action: 'Reverend Whitehead, out of breath, at Snow\'s door, holding his own notebook.', dur: 70},
    {who: 'whitehead', text: 'I set out to prove you wrong.', pause: 16},
    {who: 'whitehead', text: 'I went to every house again. Number forty. A baby. The first one to fall ill. Her mother washed the nappies and tipped the water in the cesspit by the front door.', pause: 14},
    {who: 'whitehead', text: "It's three feet from the well. The bricks are cracked.", pause: 16},
    {insert: BeatSeep, dur: 300},
    {action: 'Whitehead takes off his hat.', dur: 40},
    {who: 'whitehead', text: 'You were right.', pause: 30},
    {action: 'Des slowly takes the peg off his nose.', dur: 50},
    {who: 'des', text: "...It wasn't the smell, was it.", pause: 16},
    {who: 'mate', text: 'No, Desmond.', pause: 20},
    {who: 'des', text: 'Felt like it was the smell.', pause: 30},
  ],
));

const ACT7 = makeScene(base([], Sewers, [
  {action: 'London, 1858, a blazing summer. The Thames so foul that Parliament hangs curtains soaked in lime over its windows. Workers dig enormous brick tunnels under the city.', dur: 140},
  {caption: 'In 1858, London stank so badly that Parliament built new sewers to get rid of the smell.', dur: 180},
  {caption: 'The sewers carried the sewage away from the drinking water. Cholera stopped coming back to the parts of London they reached.', dur: 210},
  {caption: 'John Snow died in 1858, before anyone admitted he was right. Today he is called the father of epidemiology: the science of tracking where disease comes from.', dur: 240, black: true},
]));

const TAG = makeScene(base(
  [
    {id: 'des', x: 1420, y: 905, height: 450, talker: 'des-34'}, {id: 'mate', x: 1130, y: 900, height: 470, sprite: 'mate-stand'},
    {id: 'jayden', x: 840, y: 930, height: 400, sprite: 'jayden-relief'}, {id: 'beryl', x: 1000, y: 232, height: 125, sprite: 'beryl-perch'}, {id: 'craig', x: 470, y: 860, height: 220, sprite: 'craig-tin-add'},
  ],
  ({f}) => <GumbowieYard f={f} />,
  [
    {action: 'The pod. Craig opens his mint tin and puts the little iron pin beside the nail brush. Click.', dur: 100, cam: {x: 480, y: 760, z: 1.8}},
    {who: 'craig', text: "Should've kept the handle.", fpc: 3, pause: 30},
    {insert: ReportEp2, dur: reportDuration(EP2_REPORT)},
    {who: 'mate', text: '"More research needed."', pause: 16, close: 'mate', expr: 'sad'},
    {action: 'Des sniffs the air of the pod. Pauses. Decides not to say anything.', dur: 80, pose: {craig: 'craig-asleep'}, move: {craig: {height: 120, x: 430, y: 800}}, cam: {x: 960, y: 540, z: 1}},
    {who: 'des', text: 'Righto. Next one.', pause: 20},
    {action: 'He fine-tunes. The door opens onto a country lane, a cow, and a man in a wig holding a small knife and a very worried boy.', dur: 130, cam: {x: 1628, y: 640, z: 2.0}, move: {des: {x: 1280}}},
    {who: 'jayden', text: '...Is that a cow?', pause: 24},
    {action: 'Pull back: in the empty Board room, the koala is asleep on top of the chairman\'s portrait. (Koala sheet still to come.)', dur: 90},
    {caption: 'Next time: the doctor who stopped smallpox with a milkmaid and a cow.', dur: 170, black: true},
  ],
));

const STINGER = makeScene(base(
  [{id: 'jayden', x: 900, y: 915, height: 430, sprite: 'jayden-worried'}],
  ({f}) => <GumbowieYard f={f} showDoor={false} />,
  [
    {caption: 'After the credits', dur: 60, black: true},
    {action: 'Gumbowie. Jayden pours a glass from the outdoor tap and is about to drink. He stops. Looks at the glass. Looks at the tap. Looks at the old septic tank lid a few metres away.', dur: 170, cam: {x: 900, y: 640, z: 1.5}},
    {who: 'jayden', text: "...Des, how far's the septic from the tank?", pause: 20},
    {action: 'Des, under the house, oiling something, doesn\'t hear. Jayden puts the glass down very gently and backs away.', dur: 130},
  ],
));

const PARTS: {id: string; C: React.FC; dur: number}[] = [
  {id: 'sting', C: BerylSting, dur: 60},
  {id: 'cold', ...COLD_OPEN},
  {id: 'title', C: () => <GermWarsTitle episode="Episode 2" title="Take the Handle Off" />, dur: 120},
  {id: 'act1', ...ACT1}, {id: 'act2', ...ACT2}, {id: 'act3a', ...ACT3A}, {id: 'act3b', ...ACT3B}, {id: 'act3c', ...ACT3C}, {id: 'act4', ...ACT4},
  {id: 'act5a', ...ACT5A}, {id: 'act5b', ...ACT5B}, {id: 'act6a', ...ACT6A}, {id: 'act6b', ...ACT6B}, {id: 'act6c', ...ACT6C},
  {id: 'act7', ...ACT7}, {id: 'tag', ...TAG}, {id: 'stinger', ...STINGER},
];
export const EP2_FULL_FRAMES = PARTS.reduce((a, p) => a + p.dur, 0);
export const EP2_PARTS = PARTS;
export const Ep2Full: React.FC = () => {
  let at = 0;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {PARTS.map((p) => { const from = at; at += p.dur; return <Sequence key={p.id} from={from} durationInFrames={p.dur}><p.C /></Sequence>; })}
    </AbsoluteFill>
  );
};
