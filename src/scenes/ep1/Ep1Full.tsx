import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {makeScene, SceneDef, CastMember} from '../../scene/director';
import {PH} from '../../scene/Placeholder';
import {Corridor, Ward, Morgue, GrandRoom, AsylumGates, Dunny} from '../sets/Vienna';
import {GumbowieYard} from '../sets/Gumbowie';
import {Ep1Shed, EP1_SHED_FRAMES} from '../Ep1Shed';
import {BeatScalpel, BeatRoute, BeatChlorine} from '../../science/Beats';
import {GermWarsTitle, BerylSting} from '../../brand/TitleCard';
import {ReportEp1, reportDuration, EP1_REPORT} from '../../brand/Report';
import SIZES from '../ep1-sprites.json';

// Germ Wars Ep1 "Wash Your Hands": full-length animatic from script v3 (docs/episodes/ep1-semmelweis.md).
// Crew = real rigs and poses; historical characters = labelled stand-ins until their sheets exist.
// Timing comes from the text (letter-driven) until voice recordings exist, so the running time is approximate.

const NAMES = {des: 'DES', mate: 'MATE', jayden: 'JAYDEN', beryl: 'BERYL', craig: 'CRAIG', anna: 'ANNA', semmelweis: 'SEMMELWEIS', kolletschka: 'KOLLETSCHKA', doctor: 'YOUNG DOCTOR', senior: 'SENIOR PHYSICIAN', nurse: 'NURSE', student: 'STUDENT'};
const P: Record<string, PH> = {
  anna: {name: 'Anna', look: 'mother', img: 'anna'}, nurse: {name: 'Nurse', look: 'nurse', img: 'nurse'}, doctor: {name: 'Young doctor', look: 'doctor', img: 'doctor'},
  semmelweis: {name: 'Semmelweis', look: 'doctor', img: 'semmelweis'}, kolletschka: {name: 'Kolletschka', look: 'teacher', img: 'kolletschka'}, student: {name: 'Student', look: 'student', img: 'student'},
  senior: {name: 'Senior physician', look: 'senior', img: 'senior'},
};
const base = (cast: CastMember[], set: SceneDef['set'], beats: SceneDef['beats']): SceneDef => ({set, cast, beats, spriteDir: 'ep1', sizes: SIZES, names: NAMES});

// the crew's standard places in a Vienna wide shot (right-hand group, facing left into the room)
const crew = (o: Partial<Record<string, Partial<CastMember>>> = {}): CastMember[] => [
  {id: 'des', x: 1290, y: 900, height: 450, talker: 'des-34', flip: true, ...o.des},
  {id: 'mate', x: 1060, y: 905, height: 520, sprite: 'mate-stand', ...o.mate},
  {id: 'jayden', x: 1480, y: 915, height: 390, sprite: 'jayden-relief', flip: true, ...o.jayden},
  {id: 'beryl', x: 1640, y: 925, height: 190, sprite: 'beryl-stand', flip: true, ...o.beryl},
  {id: 'craig', x: 1780, y: 930, height: 150, sprite: 'craig-stand', flip: true, ...o.craig},
];

const COLD_OPEN = makeScene(base(
  [{id: 'anna', x: 760, y: 900, height: 420, ph: P.anna}, {id: 'nurse', x: 980, y: 900, height: 440, ph: P.nurse, flip: true}],
  Corridor,
  [
    {action: 'Vienna General Hospital, 1847. Night. A young mother, Anna, is wheeled toward the door marked CLINIC 1.', dur: 110, cam: {x: 700, y: 560, z: 1.15}},
    {action: 'She grabs the nurse\'s arm.', dur: 40},
    {who: 'anna', text: 'Not that one. Please. The other one.', pause: 20},
    {action: 'The door closes behind her.', dur: 50, pose: {anna: null, nurse: null}},
    {caption: 'In 1847, women would rather give birth in the street than in this ward.', dur: 150, black: true},
  ],
));

const ACT2A = makeScene(base(
  [...crew({des: {x: 1470, y: 905, height: 330, sprite: 'des-hinge', talker: undefined, flip: false}, jayden: {x: 1250}}), {id: 'doctor', x: 620, y: 900, height: 460, ph: P.doctor}],
  Corridor,
  [
    {action: 'A young doctor hurries past, drying his hands on his coat. Mate steps in front of him.', dur: 90},
    {who: 'mate', text: 'Good evening. I am Mate.', pause: 14},
    {who: 'doctor', text: '...Good evening, mate?', pause: 14},
    {who: 'mate', text: 'He knows me.', after: 'delighted', pause: 30},
    {action: 'Des is already crouched at the Clinic 2 door.', dur: 50, cam: {x: 1350, y: 640, z: 1.6}},
    {who: 'des', text: "Look at this. Solid brass. They don't make them like this anymore.", pause: 12, wide: true},
    {who: 'jayden', text: "Des, they literally do make them like this. It's 1847.", pause: 30},
  ],
));

const ACT2B = makeScene(base(
  [...crew({mate: {x: 760, y: 905}, des: {x: 1120}, jayden: {x: 1320}}), {id: 'anna', x: 520, y: 900, height: 380, ph: P.anna}, {id: 'semmelweis', x: 1590, y: 905, height: 470, ph: P.semmelweis, flip: true}],
  Ward,
  [
    {action: 'Clinic 1: a long ward of beds. Anna is in one, pale, gripping the sheet. Mate drifts over to her bed.', dur: 100, cam: {x: 700, y: 560, z: 1.25}},
    {who: 'anna', text: 'Are you a nurse?', pause: 12},
    {who: 'mate', text: 'I am Mate.', pause: 16},
    {who: 'anna', text: 'Then stay a bit, mate.', pause: 26},
    {who: 'anna', text: 'They say not many leave this ward.', pause: 30},
    {action: 'By the window, a tired, intense young man runs a finger down a ledger: Ignaz Semmelweis.', dur: 90, cam: {x: 1300, y: 560, z: 1.2}},
    {who: 'jayden', text: 'Why is everyone scared of that door?', pause: 12},
    {who: 'semmelweis', text: 'In Clinic 1, one mother in ten dies of childbed fever. Some months, worse.', pause: 10},
    {who: 'semmelweis', text: 'Next door, where the midwives work, far fewer. Same hospital. Same city. Same mothers.', pause: 12},
    {who: 'jayden', text: "So what's different?", pause: 12},
    {who: 'semmelweis', text: "That's what I can't work out. I changed how the women lie when they give birth. Nothing.", pause: 12},
    {who: 'semmelweis', text: 'I thought the priest ringing a bell for the dying might be frightening them to death. So I had him take a different route.', pause: 12},
    {who: 'jayden', text: 'You moved the priest.', pause: 10},
    {who: 'semmelweis', text: 'I moved the priest.', pause: 14},
    {who: 'jayden', text: '...And?', pause: 16},
    {who: 'semmelweis', text: 'And they still died.', pause: 20},
    {action: 'Mate looks back at Anna. Her flowers close up.', close: 'mate', expr: 'sad', dur: 80},
  ],
));

const ACT3 = makeScene(base(
  [
    ...crew({des: {x: 1560, height: 440}, mate: {x: 1180}, jayden: {x: 1360}, beryl: {x: 1690}, craig: {x: 300, flip: false}}),
    {id: 'kolletschka', x: 760, y: 900, height: 470, ph: P.kolletschka}, {id: 'semmelweis', x: 470, y: 905, height: 470, ph: P.semmelweis}, {id: 'student', x: 1010, y: 905, height: 430, ph: P.student, flip: true},
  ],
  Morgue,
  [
    {action: 'Downstairs. The morgue. Teaching at the slab is Jakob Kolletschka: warm, the kind of teacher students actually like. He spots Des admiring the morgue door.', dur: 140},
    {who: 'kolletschka', text: 'You like the door?', pause: 10},
    {who: 'des', text: 'Best hinge in the building.', pause: 14},
    {who: 'kolletschka', text: "Then it's the only thing down here worth admiring.", pause: 10},
    {who: 'kolletschka', text: 'Ignaz! Come and stop me boring them.', pause: 12},
    {who: 'semmelweis', text: 'Nobody can stop you, Jakob.', pause: 24},
    {action: 'Kolletschka leans over the body. A nervous student\'s scalpel slips and nicks his finger. A bead of blood. He wipes it on his coat.', dur: 130, cam: {x: 850, y: 640, z: 1.6}},
    {who: 'kolletschka', text: 'Occupational hazard. Carry on.', pause: 14},
    {action: 'The tension is too much. A laugh escapes Beryl: one sharp, terrible cackle.', dur: 60, pose: {beryl: 'beryl-laugh'}, cam: {x: 1500, y: 700, z: 1.7}},
    {action: 'Everyone turns. Silence.', dur: 50, pose: {beryl: 'beryl-wings-face'}, cam: {x: 960, y: 540, z: 1}},
    {who: 'beryl', text: "I'm going to wait outside.", mood: 'mort', fpc: 3, pause: 20},
    {action: 'Mate leans close to the scalpel. Her seed-pod eyes narrow...', dur: 40, pose: {beryl: null}, close: 'mate', expr: 'thinking'},
    {insert: BeatScalpel, dur: 450},
    {who: 'jayden', text: "He's gonna be alright, yeah?", pause: 30},
    {action: 'Nobody answers. Craig slowly blinks.', close: 'craig', expr: 'alt:half', dur: 70},
  ],
));

const ACT4A = makeScene(base(
  [...crew({des: {x: 1520, y: 905, height: 360, sprite: 'des-oilcan', talker: undefined, flip: false}, mate: {x: 1180}, jayden: {x: 1340, sprite: 'jayden-worried'}}), {id: 'semmelweis', x: 640, y: 905, height: 470, ph: P.semmelweis}],
  Morgue,
  [
    {action: 'Days later. The morgue door. Semmelweis stands holding a letter, very still.', dur: 90},
    {who: 'semmelweis', text: 'Jakob is dead.', pause: 24},
    {who: 'semmelweis', text: 'Fever. The same fever as the mothers. The same findings, exactly.', pause: 16},
    {who: 'beryl', text: 'Oh no. He seemed so... nice.', fpc: 2.8, pause: 30},
    {who: 'beryl', text: 'He was nice. Sorry. Obviously he was nice.', mood: 'mort', pause: 24},
    {action: 'Des is at the morgue door, oiling the hinge, mostly to have something to do. The students wipe their hands on their coats and head straight upstairs.', dur: 130, cam: {x: 1350, y: 620, z: 1.5}},
    {who: 'des', text: 'Straight up to the mums, is it?', pause: 22, wide: true},
    {who: 'des', text: "I'd want a bit of a rinse first. Just out of manners.", pause: 26, wide: true},
    {action: 'Behind him, Semmelweis lifts his head. He looks at the students. At the letter. At his own hands.', dur: 100, cam: {x: 760, y: 560, z: 1.5}},
    {who: 'semmelweis', text: 'Something from the bodies. Particles. On our hands.', fpc: 2.8, pause: 12},
    {who: 'semmelweis', text: 'Jakob got it from a blade. The mothers get it from us.', fpc: 2.8, pause: 16},
    {who: 'jayden', text: "Wait. The doctors are what's killing them?", pause: 16},
    {who: 'jayden', text: 'And the midwives next door...', pause: 12},
    {who: 'semmelweis', text: 'Never come down here.', pause: 20},
    {insert: BeatRoute, dur: 450},
    {who: 'jayden', text: 'Are they... holding hands?', pause: 14},
    {who: 'mate', text: '"Small villains. Travel in chains. Very close family."', pause: 20},
  ],
));

const ACT4B = makeScene(base(
  [...crew({mate: {x: 900}, des: {x: 1130}, jayden: {x: 1330, sprite: 'jayden-worried'}}), {id: 'anna', x: 460, y: 900, height: 380, ph: P.anna}, {id: 'student', x: 700, y: 905, height: 430, ph: P.student}, {id: 'semmelweis', x: 1590, y: 905, height: 470, ph: P.semmelweis, flip: true}],
  Ward,
  [
    {action: 'The student reaches the top of the stairs and heads down the ward. Toward Anna.', dur: 90, cam: {x: 600, y: 600, z: 1.3}},
    {who: 'mate', text: 'Desmond.', head: 'alarmed', pause: 10},
    {action: 'Semmelweis is already running.', dur: 40},
    {who: 'semmelweis', text: 'STOP.', pause: 16, fpc: 5},
    {action: 'The student freezes at Anna\'s bed.', dur: 40},
    {who: 'semmelweis', text: 'Not one more step. Wash.', pause: 30},
  ],
));

const deathsAt = (f: number) => (f < 780 ? 'about 1 in 10' : f < 860 ? 'about 1 in 30' : 'about 1 in 100');
const ACT5 = makeScene(base(
  [...crew({mate: {x: 760}, des: {x: 1120}, jayden: {x: 1330}}), {id: 'anna', x: 500, y: 900, height: 380, ph: P.anna}, {id: 'student', x: 1000, y: 905, height: 430, ph: P.student, flip: true}, {id: 'semmelweis', x: 1600, y: 905, height: 470, ph: P.semmelweis, flip: true}],
  ({f}) => <Ward f={f} deaths={deathsAt(f)} />,
  [
    {action: 'A basin of chlorinated lime by the Clinic 1 door. The student scrubs, grimacing.', dur: 80},
    {who: 'semmelweis', text: "Soap doesn't take the smell of the dead off your hands. This does.", pause: 16},
    {insert: BeatChlorine, dur: 300},
    {who: 'mate', text: '"He chose it for the smell. It works for a reason he cannot see."', pause: 20},
    {action: 'Montage: basins by every door, a sign saying WASH, doctors complaining, Semmelweis standing guard. On the ward board the deaths drop, month after month.', dur: 200, cam: {x: 1280, y: 330, z: 1.9}},
    {action: 'Night. Anna\'s bed. A newborn\'s cry.', dur: 70, cam: {x: 600, y: 600, z: 1.4}},
    {action: 'Morning: Anna sitting up, baby in her arms, alive. Mate beside her. A single flower opens on Mate\'s branch.', dur: 100},
    {who: 'anna', text: 'You stayed.', pause: 10, fpc: 3},
    {action: '', close: 'mate', expr: 'delighted', dur: 50},
    {who: 'jayden', text: 'Bro... he actually did it.', after: 'smile', fpc: 2.8, pause: 20},
    {action: 'He offers Craig a fist bump. Craig doesn\'t move. Jayden bumps the air near him anyway.', dur: 90, cam: {x: 1500, y: 700, z: 1.6}},
    {who: 'mate', text: '"Earth discovery: wash hands. Discovered by: Desmond."', pause: 14},
    {who: 'des', text: 'Team effort.', pause: 30},
  ],
));

const ACT6 = makeScene(base(
  [
    ...crew({des: {x: 1290, sprite: 'des-neckrub', talker: undefined, height: 440, flip: true}, jayden: {x: 1100, sprite: 'jayden-chart', flip: true}, mate: {x: 1480}, beryl: {x: 1660}, craig: {x: 1790}}),
    {id: 'senior', x: 520, y: 905, height: 480, ph: P.senior}, {id: 'semmelweis', x: 820, y: 905, height: 470, ph: P.semmelweis, flip: true},
  ],
  GrandRoom,
  [
    {action: 'A grand room. Senior physicians in good coats. Semmelweis lays out his numbers. Nobody looks at them.', dur: 110},
    {who: 'senior', text: "You're telling us that we, the physicians, are the cause? That a gentleman's hands are unclean?", pause: 12},
    {who: 'semmelweis', text: "I'm telling you to wash them.", pause: 12},
    {action: 'Polite laughter. Jayden steps forward holding up the ward chart.', dur: 60},
    {who: 'jayden', text: 'Look at the numbers, but. They went down heaps.', pause: 12},
    {who: 'senior', text: 'And who is this boy?', pause: 16},
    {action: 'Des steps up beside him, hat in his hands, completely sincere.', dur: 50, cam: {x: 1250, y: 600, z: 1.4}},
    {who: 'des', text: "I'm not a doctor. I mostly do doors.", pause: 22},
    {who: 'des', text: "But I've watched your blokes go from the dead ones straight up to the mums.", pause: 22},
    {who: 'des', text: 'Seems a bit rude.', pause: 26},
    {action: 'A bigger laugh around the table. Semmelweis doesn\'t laugh. His post isn\'t renewed. He leaves Vienna. Letter after letter, angrier each time.', dur: 170, cam: {x: 960, y: 540, z: 1}},
    {who: 'mate', text: "Desmond. He has the numbers. Why don't they believe him?", pause: 20},
    {action: '', pose: {des: 'des-think'}, dur: 30},
    {who: 'des', text: "Hard to hear you've been the problem.", pause: 26},
    {who: 'des', text: 'Took me two years to admit the shed roof was my fault.', pause: 40},
  ],
));

const ACT7 = makeScene(base([], AsylumGates, [
  {action: '1865. Rain. The iron gates of an asylum close. No music.', dur: 120},
  {caption: 'In 1865 Ignaz Semmelweis was committed to an asylum. Two weeks later he died, of an infected wound.', dur: 210},
  {caption: 'Within a few decades, Louis Pasteur and Joseph Lister proved germs were real. He\'d been right all along.', dur: 200, black: true},
]));

const TAG_A = makeScene(base(
  [{id: 'craig', x: 900, y: 920, height: 300, sprite: 'craig-tin-add'}, {id: 'des', x: 1450, y: 910, height: 440, sprite: 'des-note', hidden: true}],
  ({f}) => <Ward f={f} deaths="about 1 in 100" />,
  [
    {action: 'The empty Clinic 1 at dawn. Basins by the door. Craig finds a small worn nail brush beside one and opens his old mint tin.', dur: 120, cam: {x: 900, y: 700, z: 1.7}},
    {action: 'Inside, for just a moment, we glimpse other small things: older things. He closes the lid.', dur: 90, pose: {craig: 'craig-tin'}},
    {who: 'craig', text: 'He was right, you know.', fpc: 3, pause: 30},
    {action: 'At the morgue door, Des has swapped the brass hinge for his own old one, and left a neat note: "SORRY. NEEDED THIS. LEFT YOU A GOOD ONE. — D."', dur: 150, pose: {craig: null, des: 'des-note'}, cam: {x: 1400, y: 620, z: 1.5}},
  ],
));

const TAG_B = makeScene(base(
  [
    {id: 'des', x: 1420, y: 905, height: 450, talker: 'des-34'}, {id: 'mate', x: 1130, y: 900, height: 470, sprite: 'mate-stand'},
    {id: 'jayden', x: 840, y: 930, height: 400, sprite: 'jayden-relief'}, {id: 'beryl', x: 1000, y: 232, height: 125, sprite: 'beryl-perch'}, {id: 'craig', x: 430, y: 800, height: 120, sprite: 'craig-asleep'},
  ],
  ({f}) => <GumbowieYard f={f} doorOpen={f > 575 ? Math.min(1, (f - 575) / 20) : 0} />,
  [
    {action: 'Back at the pod. The new hinge is on. The door hangs straight for the first time.', dur: 100},
    {insert: ReportEp1, dur: reportDuration(EP1_REPORT)},
    {action: 'Her pen hovers over the RECOMMENDATION box. A leaf droops. She leaves it blank.', close: 'mate', expr: 'sad', dur: 80},
    {who: 'mate', text: '"More research needed."', pause: 16},
    {who: 'des', text: 'Righto. Next one.', pause: 20},
    {action: 'He fine-tunes. The door swings open onto fog, cobblestones and a crowd around a water pump. London, 1854.', dur: 120, cam: {x: 1628, y: 640, z: 2.0}, move: {des: {x: 1280}}},
    {who: 'jayden', text: "...That's not Gumbowie.", pause: 24},
    {action: 'Pull back: on a curtain rail in the empty ward, the koala is asleep. (Koala sheet still to come.)', dur: 90},
    {caption: 'Next time: the man who stopped an epidemic by taking the handle off a pump.', dur: 170, black: true},
  ],
));

const STINGER = makeScene(base(
  [{id: 'des', x: 960, y: 930, height: 470, talker: 'des-34'}],
  ({f}) => <Dunny f={f} doorOpen={f > 20 ? 1 : 0} />,
  [
    {caption: 'After the credits', dur: 60, black: true},
    {action: 'Gumbowie, late afternoon. The dunny door creaks open. Des steps out. He stops at the little tin sink.', dur: 110},
    {action: 'A long pause: he\'s clearly thinking about it. He reaches for the tap.', dur: 90, cam: {x: 1060, y: 600, z: 1.5}},
    {action: 'The dunny door squeaks behind him. He turns.', dur: 60},
    {who: 'des', text: 'Hello.', fpc: 4, pause: 20},
    {action: 'He crouches to have a look at the hinge, gives his hands a wipe on his shorts on the way, and gets stuck in. The tap is never touched.', dur: 130, pose: {des: 'des-hinge'}, move: {des: {x: 760, height: 360}}, cam: {x: 960, y: 540, z: 1}},
    {action: 'Under the shed, Craig opens one eye. Slow blink.', close: 'craig', expr: 'alt:oneeye', dur: 70},
    {action: 'Mate, on the verandah, turns back a page to "Discovered by: Desmond." She neatly crosses out "Desmond".', close: 'mate', expr: 'thinking', dur: 110},
  ],
));

// running order
const PARTS: {id: string; C: React.FC; dur: number}[] = [
  {id: 'sting', C: BerylSting, dur: 60},
  {id: 'cold', ...COLD_OPEN},
  {id: 'title', C: () => <GermWarsTitle episode="Episode 1" title="Wash Your Hands" />, dur: 120},
  {id: 'act1', C: Ep1Shed, dur: EP1_SHED_FRAMES},
  {id: 'act2a', ...ACT2A}, {id: 'act2b', ...ACT2B}, {id: 'act3', ...ACT3}, {id: 'act4a', ...ACT4A}, {id: 'act4b', ...ACT4B},
  {id: 'act5', ...ACT5}, {id: 'act6', ...ACT6}, {id: 'act7', ...ACT7}, {id: 'tagA', ...TAG_A}, {id: 'tagB', ...TAG_B}, {id: 'stinger', ...STINGER},
];
export const EP1_FULL_FRAMES = PARTS.reduce((a, p) => a + p.dur, 0);
export const EP1_PARTS = PARTS;

export const Ep1Full: React.FC = () => {
  let at = 0;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {PARTS.map((p) => { const from = at; at += p.dur; return <Sequence key={p.id} from={from} durationInFrames={p.dur}><p.C /></Sequence>; })}
    </AbsoluteFill>
  );
};
