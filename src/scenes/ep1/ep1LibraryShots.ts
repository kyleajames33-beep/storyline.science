type Step = {name: string; at?: number; hold?: number; holds?: Record<number, number>; once?: boolean};
export type Actor = {
  x: number;
  y: number;
  flip?: boolean;
  shadow?: boolean;
  unit?: number;
  endUnit?: number;
  until?: number;
  // Start and finish positions with the corresponding times in seconds.
  travel?: [number, number, number, number, number, number];
  steps: Step[];
};

type Layer = [path: string, x: number, y: number, width: number];
type TalkCut = {
  flip?: boolean;
  // Seconds relative to the start of the line.
  blink?: number;
  // Hold the named drawing just before the line.
  reaction?: {seconds: number; expression: string};
};

export type Shot = {
  title: string;
  seconds: number;
  plate?: string;
  unit?: number;
  camera?: [x: number, y: number, zoom: number, endX: number, endY: number, endZoom: number];
  actors?: Actor[];
  layers?: Layer[];
  missing?: string[];
  card?: [heading: string, detail?: string];
  lines?: [speaker: string, text: string, pause?: number][];
  talk?: Partial<Record<number, true | TalkCut>>; // zero-based line index
  lead?: number;
  caption?: string;
  crossOut?: string;
  detail?: boolean;
  insert?: 'streak' | 'impact' | 'torch' | 'scalpel' | 'fingertip' | 'bloodstream' | 'chlorine' | 'board';
};

const pose = (name: string, at = 0, hold = 3, holds?: Step['holds']): Step =>
  ({name, at, hold, holds, once: true});

const cast = (x: number, y: number, first: string | Step, ...next: Step[]): Actor =>
  ({x, y, steps: [typeof first === 'string' ? {name: first} : first, ...next]});

const left = (actor: Actor): Actor => ({...actor, flip: true});
const desk = (actor: Actor): Actor => ({...actor, shadow: false});
const size = (actor: Actor, unit: number): Actor => ({...actor, unit});

const walk = (name: string, x: number, y: number, endX: number, endY: number, to: number, from = 0): Actor =>
  ({...cast(x, y, name), flip: endX < x, travel: [x, y, endX, endY, from, to]});

const prop = (name: string, x: number, y: number, w: number): Layer => [`props/${name}.png`, x, y, w];
const fg = (name: string, x: number, y: number, w: number): Layer => [`sets/fg/${name}.png`, x, y, w];

export const shots: Shot[] = [
  // Anna hook, title, crash, then the three-week jump.
  {
    title: 'Anna begs at Clinic 1', seconds: 5, plate: 'corridor-open', unit: 545, lead: 0.12,
    talk: {0: {blink: 1.0}},
    camera: [782, 536, 1.08, 765, 547, 1.15],
    actors: [cast(730, 927, pose('anna/plead-arm', 0, 6, {6: 22, 7: 12})),
      left(cast(1000, 921, pose('nurse/escort', 0, 5)))],
    missing: ['Trolley-riding Anna'],
    lines: [['anna', 'Not that one. Please. The other one.']],
    caption: 'Vienna General Hospital, 1847',
  },
  {
    title: 'Clinic 1 closes', seconds: 6, plate: 'corridor',
    camera: [635, 535, 1.18, 568, 535, 1.28],
    layers: [fg('corridor-doorframe', 0, 0, 1640)],
    caption: 'In 1847, women would rather give birth in the street than in this ward.',
  },
  {title: 'Main title', seconds: 4, card: ['GERM WARS', 'Episode 1 · Wash Your Hands']},
  {
    title: 'A streak over Gumbowie', seconds: 5, plate: 'yard-night', insert: 'streak',
    camera: [960, 540, 1, 1030, 526, 1.07],
  },
  {
    title: 'The pod hits the yard', seconds: 5, plate: 'yard-night-crashed', insert: 'impact',
    camera: [1060, 549, 1.09, 1200, 561, 1.22],
  },
  {
    title: 'Des approaches the pod', seconds: 5, plate: 'yard-night-crashed', unit: 275,
    actors: [{...walk('des/robe-walk', 483, 755, 1180, 838, 4.9), endUnit: 330}],
    camera: [900, 551, 1.09, 1095, 575, 1.17],
  },
  {
    title: 'You right there, mate?', seconds: 9, plate: 'yard-night-crashed', unit: 335, lead: 2, insert: 'torch',
    actors: [cast(1090, 864, pose('des/robe-torch-call', 0, 6, {6: 55}), {name: 'des/robe-listen', at: 4.4}),
      size(left(cast(1418, 884, pose('mate/crash-dazed', 0, 8, {1: 22, 3: 18}))), 214)],
    camera: [1220, 580, 1.23, 1295, 587, 1.43],
    lines: [['des', 'You right there, mate?']],
  },
  {title: 'Three weeks later', seconds: 2, card: ['THREE WEEKS LATER']},
  {
    title: 'A leaf reaches for the hose', seconds: 5, plate: 'veggie-patch', unit: 410,
    actors: [left(cast(1100, 883, 'des/hose-water')), cast(802, 890, pose('mate/leaf-reach', 0, 7, {6: 23})),
      cast(1400, 929, 'craig/asleep', pose('craig/one-eye', 2.8, 6, {6: 20}))],
  },
  // Act 1. Gumbowie.
  {
    title: 'The crooked hinge', seconds: 11, plate: 'shed', unit: 375,
    camera: [1060, 569, 1.08, 1150, 588, 1.19],
    actors: [cast(1320, 876, pose('des/hinge-inspect', 0, 5, {7: 18})),
      cast(1015, 894, 'mate/writing', pose('mate/look-up', 5, 5)),
      cast(705, 911, 'jayden/phone-scroll'), cast(405, 529, 'beryl/perch-idle'),
      cast(1100, 965, 'craig/asleep')],
    lines: [
      ['des', 'That’s your problem right there, Mate. Hinge.'],
      ['mate', '“Problem: hinge.”', 0.6],
      ['mate', 'Desmond, if you fix the hinge, the pod will take me to humanity’s greatest moment? For my report?'],
    ],
  },
  {
    title: 'The fridge', seconds: 7, plate: 'shed', unit: 380,
    camera: [820, 570, 1.13, 785, 585, 1.23],
    actors: [left(cast(1151, 923, pose('des/shrug', 0, 4), pose('des/talk-gesture-b', 4.5, 4))),
      cast(680, 913, pose('jayden/look-up-phone', 0, 4), pose('jayden/talk-gesture-a', 2.8, 5)),
      left(cast(909, 911, 'mate/idle-sway'))],
    lines: [
      ['des', 'Should do.', 0.5], ['des', 'Probably.'],
      ['jayden', 'You said that about the fridge.'], ['des', 'It’s a very consistent fridge.'],
    ],
  },
  {
    title: 'Mate knows where to touch the pod', seconds: 5, plate: 'pod-door-crooked-closeup', unit: 490,
    camera: [1070, 570, 1.06, 1150, 578, 1.15], lead: 3,
    actors: [cast(845, 1019, 'mate/idle-sway', pose('mate/hand-to-hull', 0.85, 5, {5: 20})),
      cast(1180, 1053, pose('des/jiggle-door', 0, 5)), size(cast(450, 1000, pose('craig/slow-blink', 0, 6)), 380)],
    lines: [['mate', 'Goodness. How does it do that?']],
  },
  {
    title: 'The door opens onto Vienna', seconds: 6, plate: 'shed-open', unit: 370,
    camera: [1120, 580, 1.12, 1230, 588, 1.19],
    actors: [{...walk('beryl/fly', 413, 531, 1450, 736, 5.55, 2.8), shadow: false, endUnit: 220,
        steps: [pose('beryl/whisper', 0, 5), {name: 'beryl/fly', at: 2.8}], until: 5.6}, cast(1185, 877, 'des/idle-breathe'),
      {...walk('craig/walk', 1100, 936, 1458, 813, 4.1, 1.8),
        steps: [pose('craig/get-up', 0, 5), {name: 'craig/walk', at: 1.8}], until: 4.2, endUnit: 210},
      {...walk('mate/walk', 990, 941, 1440, 810, 5.65, 3.3),
        steps: [{name: 'mate/idle-sway'}, {name: 'mate/walk', at: 3.3}], until: 5.7, endUnit: 235},
      {...walk('jayden/walk', 784, 962, 1395, 825, 5.95, 4.1),
        steps: [{name: 'jayden/listen'}, {name: 'jayden/walk', at: 4.1}], endUnit: 230}],
    lines: [['beryl', 'Oh, no.']],
  },
  // Act 2. Clinic 1.
  {
    title: 'Two doors, one hurried doctor', seconds: 5, plate: 'corridor', unit: 325,
    camera: [927, 545, 1.02, 907, 560, 1.11],
    actors: [{...walk('doctor/hurry-drying', 459, 957, 1108, 843, 5.5), until: 5.65},
      left(cast(1250, 897, 'mate/listen')), left(cast(1430, 873, 'jayden/listen')),
      cast(1337, 943, pose('craig/sniff', 0, 5))],
  },
  {
    title: 'Good evening, mate', seconds: 8, plate: 'corridor-reverse', unit: 435,
    camera: [954, 575, 1.04, 956, 587, 1.15],
    actors: [cast(665, 927, pose('mate/introduce', 0, 5), pose('mate/bloom-happy', 6, 6)),
      left(cast(1055, 942, pose('doctor/stop-surprised', 0, 5), pose('doctor/confused-talk', 3.25, 5))),
      size(left(cast(1350, 915, 'jayden/listen')), 405)],
    lines: [
      ['mate', 'Good evening. I am Mate.', 0.75],
      ['doctor', '…Good evening, mate?', 0.6], ['mate', 'He knows me.'],
    ],
  },
  {
    title: 'Solid brass', seconds: 8, plate: 'corridor-brass-closeup', unit: 615,
    camera: [1090, 565, 1.02, 1125, 590, 1.11],
    actors: [cast(1490, 1037, pose('des/admire-brass', 0, 5, {8: 14})),
      cast(875, 1044, 'jayden/listen', pose('jayden/talk-gesture-b', 4.7, 5))],
    lines: [
      ['des', 'Look at this. Solid brass. They don’t make them like this anymore.'],
      ['jayden', 'Des, they literally do make them like this. It’s 1847.'],
    ],
  },
  {
    title: 'The Clinic 1 ward', seconds: 4, plate: 'ward-reverse-night', unit: 325,
    camera: [998, 564, 1.03, 942, 556, 1.14],
    actors: [{...walk('mate/walk', 1238, 917, 910, 790, 3.9), endUnit: 215}],
  },
  {
    title: 'Stay a bit, mate', seconds: 9, plate: 'ward-bedside-night', unit: 495,
    camera: [905, 562, 1.05, 872, 557, 1.15],
    actors: [desk(cast(621, 886, pose('anna/bed-grip', 0, 5), pose('anna/bed-talk', 0.6, 6),
      pose('anna/bed-half-smile', 5.2, 6))),
      left(cast(1042, 920, 'mate/listen', pose('mate/introduce', 2.6, 5)))],
    layers: [fg('ward-curtain', -1230, 0, 1610), fg('ward-bedend', 421, 378, 1190)],
    lines: [
      ['anna', 'Are you a nurse?', 0.5], ['mate', 'I am Mate.', 0.7],
      ['anna', 'Then stay a bit, mate.', 0.7], ['anna', 'They say not many leave this ward.'],
    ],
  },
  {
    title: 'One mother in ten', seconds: 15, plate: 'ward-window-desk-night', unit: 447,
    camera: [1125, 564, 1.1, 1175, 570, 1.19],
    actors: [cast(822, 962, pose('jayden/talk-gesture-a', 0, 5), {name: 'jayden/listen', at: 3.6}),
      left(cast(1175, 961, pose('semmelweis/ledger-read', 0, 5), pose('semmelweis/talk-gesture-a', 7, 5),
        pose('semmelweis/talk-gesture-b', 14, 6)))],
    lines: [
      ['jayden', 'Why is everyone scared of that door?'],
      ['semmelweis', 'In Clinic 1, one mother in ten dies of childbed fever. Some months, worse.'],
      ['semmelweis', 'Next door, where the midwives work, far fewer. Same hospital. Same city. Same mothers.'],
      ['jayden', 'So what’s different?'],
    ],
  },
  {
    title: 'The priest and the bell', seconds: 16, plate: 'ward-reverse-night', unit: 355,
    camera: [988, 560, 1.07, 970, 583, 1.19],
    actors: [{...walk('priest/bell-walk', 795, 929, 970, 785, 6.6), endUnit: 205, until: 6.7}],
    lines: [
      ['semmelweis', 'That’s what I can’t work out. I changed how the women lie when they give birth. Nothing.', 0.55],
      ['semmelweis', 'I thought the priest walking through the ward ringing a bell for the dying might be frightening them to death.'],
      ['semmelweis', 'So I had him take a different route.'],
    ],
  },
  {
    title: 'And they still died', seconds: 8, plate: 'ward-window-desk-night', unit: 465,
    camera: [1110, 563, 1.13, 1200, 559, 1.24],
    actors: [cast(840, 958, pose('jayden/talk-gesture-b', 0), {name: 'jayden/listen', at: 2.1},
      pose('jayden/shrug', 4.5)),
      left(cast(1177, 956, 'semmelweis/idle-tired', pose('semmelweis/ledger-close', 5.6, 5, {7: 18})))],
    lines: [
      ['jayden', 'You moved the priest.', 0.5], ['semmelweis', 'I moved the priest.', 0.6],
      ['jayden', '…And?', 0.65], ['semmelweis', 'And they still died.'],
    ],
  },
  {
    title: 'Mate looks back at Anna', seconds: 3, plate: 'ward-bedside-night', unit: 465,
    camera: [895, 570, 1.07, 876, 570, 1.16],
    actors: [desk(cast(621, 886, pose('anna/bed-fever', 0, 6))),
      left(cast(1047, 915, pose('mate/droop-confused', 0.1, 6, {7: 20})))],
    layers: [fg('ward-bedend', 421, 378, 1190)],
  },
  // Act 3. The morgue.
  {
    title: 'An autopsy lesson', seconds: 4, plate: 'morgue-reverse', unit: 340,
    camera: [964, 550, 1.02, 922, 575, 1.12],
    actors: [cast(1000, 844, 'group/students-watch'), left(cast(481, 895, pose('des/hinge-inspect'))),
      cast(1480, 896, 'kolletschka/teach')],
    layers: [fg('morgue-slab-edge', 1010, 431, 1190)],
  },
  {
    title: 'Meet Jakob Kolletschka', seconds: 12, plate: 'morgue', unit: 427,
    talk: {2: {reaction: {seconds: .62, expression: 'smile'}}},
    camera: [1010, 567, 1.04, 1064, 583, 1.16],
    actors: [cast(960, 942, pose('kolletschka/talk', 0, 6),
      pose('kolletschka/laugh', 3.3, 5), pose('kolletschka/wave-over', 7.4, 5)),
      cast(1470, 935, pose('des/admire-brass', 0, 5)),
      cast(520, 939, 'semmelweis/idle-tired', pose('semmelweis/smile', 10.2, 5))],
    lines: [
      ['kolletschka', 'You like the door?'], ['des', 'Best hinge in the building.', 0.65],
      ['kolletschka', 'Then it’s the only thing down here worth admiring.', 0.45],
      ['kolletschka', 'Ignaz! Come and stop me boring them.'],
      ['semmelweis', 'Nobody can stop you, Jakob.'],
    ],
  },
  {
    title: 'The scalpel slips', seconds: 7, plate: 'morgue-reverse', unit: 485, lead: 4.6,
    camera: [1050, 585, 1.1, 1064, 600, 1.22],
    actors: [cast(715, 926, pose('student/scalpel-slip', 0, 6, {5: 17})),
      left(cast(1088, 929, pose('kolletschka/finger-nick', 0.7, 6, {6: 18}),
        pose('kolletschka/carry-on', 4.45, 6)))],
    layers: [fg('morgue-slab-edge', 1050, 515, 945)],
    lines: [['kolletschka', 'Occupational hazard. Carry on.']],
  },
  {
    title: 'Beryl breaks the silence', seconds: 7, plate: 'morgue-reverse', unit: 500, lead: 3.25,
    camera: [905, 616, 1.13, 855, 632, 1.22],
    actors: [size(left(cast(1190, 887, pose('student/freeze', 0.6, 5))), 400),
      {...cast(838, 912, pose('beryl/cackle', 0, 4, {6: 13}), pose('beryl/mortified', 1.7, 5),
        pose('beryl/whisper', 3.25, 5), pose('beryl/cackle-exit', 5.8, 3)),
        travel: [838, 912, 1915, 968, 6.12, 6.95]}],
    lines: [['beryl', 'I’m going to wait outside.']],
  },
  {
    title: 'Mate peers at the blade', seconds: 3, plate: 'morgue', unit: 575,
    camera: [900, 545, 1.13, 955, 561, 1.26],
    actors: [cast(607, 954, pose('mate/lean-close', 0, 6, {7: 21}))],
    layers: [prop('scalpel', 825, 675, 236)],
  },
  {
    title: 'Streptococcus on the blade', seconds: 10, plate: 'micro-scalpel-cliff', insert: 'scalpel',
    camera: [893, 539, 1.03, 985, 560, 1.14],
    caption: 'Streptococcus. Bacteria. In 1847, nobody knew they existed.',
  },
  {
    title: 'Bacteria slide into the nick', seconds: 5,
    missing: ['Microscopic cut in Kolletschka’s finger'],
  },
  {
    title: 'An unanswered question', seconds: 6, plate: 'morgue-reverse', unit: 490,
    camera: [905, 580, 1.09, 970, 620, 1.22],
    actors: [cast(742, 930, pose('jayden/talk-gesture-b', 0, 6), {name: 'jayden/listen', at: 3.3}),
      cast(1070, 932, pose('craig/slow-blink', 0, 7, {1: 105, 6: 9}))],
    lines: [['jayden', 'He’s gonna be alright, yeah?']],
  },
  // Act 4. The fever.
  {
    title: 'Days later, a letter', seconds: 12, plate: 'morgue-reverse', unit: 445,
    camera: [799, 575, 1.1, 837, 587, 1.18], lead: 1,
    actors: [cast(725, 921, pose('semmelweis/letter-still', 0, 5, {5: 25})),
      left(cast(1065, 933, 'beryl/perch-idle', pose('beryl/nervous-titter', 6.9, 5),
        pose('beryl/mortified', 9.4, 6)))],
    lines: [
      ['semmelweis', 'Jakob is dead.', 0.95],
      ['semmelweis', 'Fever. The same fever as the mothers. The same findings, exactly.'],
      ['beryl', 'Oh no. He seemed so… nice.', 0.85],
      ['beryl', 'He was nice. Sorry. Obviously he was nice.'],
    ],
  },
  {
    title: 'Straight up to the mums', seconds: 9, plate: 'morgue', unit: 416,
    talk: {1: true},
    camera: [1090, 580, 1.06, 1160, 593, 1.16], lead: 1.3,
    actors: [cast(1355, 932, pose('des/oil-hinge', 0, 5, {6: 22})),
      left(cast(1150, 888, pose('semmelweis/letter-still', 0, 5))),
      {...walk('student/walk-stairs', 557, 943, 901, 901, 8.8, 4.1),
        steps: [pose('student/wipe-coat', 0, 5, {7: 17}), {name: 'student/walk-stairs', at: 4.1}], until: 9}],
    lines: [['des', 'Straight up to the mums, is it?', 0.65],
      ['des', 'I’d want a bit of a rinse first. Just out of manners.']],
  },
  {
    title: 'Something from the bodies', seconds: 8.9, plate: 'morgue-reverse', unit: 990,
    talk: {0: {blink: 1.4}, 1: true},
    camera: [970, 553, 1.04, 962, 541, 1.13], lead: 1,
    actors: [desk(cast(944, 1129, pose('semmelweis/realisation-cu', 0, 6, {6: 24})))],
    lines: [
      ['semmelweis', 'Something from the bodies. Particles. On our hands.'],
      ['semmelweis', 'Jakob got it from a blade. The mothers get it from us.'],
    ],
  },
  {
    title: 'The midwives never come down here', seconds: 7.5, plate: 'morgue-reverse', unit: 500,
    talk: {2: true},
    camera: [951, 574, 1.11, 1007, 580, 1.23], lead: 0,
    actors: [cast(770, 941, 'semmelweis/idle-tired', pose('semmelweis/talk-gesture-b', 5.2, 5)),
      left(cast(1140, 948, pose('jayden/realisation', 0, 6, {6: 14}), {name: 'jayden/listen', at: 3.2}))],
    lines: [
      ['jayden', 'Wait. The doctors are what’s killing them?', 0.6],
      ['jayden', 'And the midwives next door…'], ['semmelweis', 'Never come down here.'],
    ],
  },
  {
    title: 'The student takes the stairs', seconds: 3, plate: 'stairwell-up', unit: 405,
    camera: [1080, 551, 1.05, 1140, 500, 1.14],
    actors: [{...walk('student/walk-stairs', 1250, 995, 996, 743, 2.95), endUnit: 260}],
  },
  {
    title: 'Bacteria cross the fingertips', seconds: 8, plate: 'micro-fingertip-ridges', insert: 'fingertip',
    camera: [863, 550, 1.03, 1030, 570, 1.15], lead: 2.5,
    lines: [['jayden', 'Are they… holding hands?']],
  },
  {
    title: 'From the birth wound into the blood', seconds: 8, plate: 'micro-bloodstream', insert: 'bloodstream',
    camera: [1000, 530, 1.03, 1090, 517, 1.18],
    missing: ['Brief view of the wound left by childbirth'],
    lines: [['mate', '“Small villains. Travel in chains. Very close family.”']],
  },
  {
    title: 'The student heads for Anna', seconds: 6, plate: 'ward-reverse-night', unit: 386,
    camera: [1050, 589, 1.06, 965, 606, 1.18],
    actors: [{...walk('student/walk-stairs', 945, 781, 1293, 965, 5.2), unit: 270, endUnit: 386, until: 5.3},
      cast(568, 922, 'mate/listen', pose('mate/urgent', 1.4, 6)),
      {...walk('semmelweis/run', 474, 950, 1120, 936, 5.9, 4.45),
        steps: [{name: 'semmelweis/run', at: 4.45}]}],
    lead: 1.6, lines: [['mate', 'Desmond.']],
  },
  {
    title: 'Stop. Wash.', seconds: 7, plate: 'ward-bedside-night', unit: 465,
    talk: {0: {flip: true}, 1: {flip: true}},
    camera: [940, 562, 1.04, 881, 561, 1.16],
    actors: [desk(cast(621, 886, pose('anna/bed-grip', 0, 6))),
      left(cast(1090, 919, pose('student/freeze', 1.35, 6, {6: 25}))),
      left(cast(1415, 934, pose('semmelweis/stop-shout', 0, 5, {6: 35}),
        pose('semmelweis/talk-gesture-a', 2.8, 5)))],
    layers: [fg('ward-bedend', 421, 378, 1190)],
    lead: 0.2, lines: [['semmelweis', 'STOP.', 1.4], ['semmelweis', 'Not one more step. Wash.']],
  },
  // Act 5. The basins.
  {
    title: 'Chlorinated lime', seconds: 8, plate: 'ward-reverse-night', unit: 445,
    talk: {0: {flip: true, blink: 2.4}},
    camera: [997, 562, 1.05, 1001, 583, 1.18],
    actors: [cast(885, 940, 'student/scrub-basin'),
      left(cast(1170, 919, pose('semmelweis/point-basin', 0.35, 5), {name: 'semmelweis/idle-tired', at: 3.7}))],
    lines: [['semmelweis', 'Soap doesn’t take the smell of the dead off your hands. This does.']],
  },
  {
    title: 'Chlorine floods the fingertip', seconds: 10, plate: 'micro-chlorine-flood', insert: 'chlorine',
    camera: [875, 550, 1.04, 1040, 580, 1.15], lead: 1.9,
    lines: [['mate', '“He chose it for the smell. It works for a reason he cannot see.”']],
  },
  {
    title: 'A sign goes up', seconds: 2.5, plate: 'ward-door-basin-dawn', unit: 405,
    camera: [659, 551, 1.12, 649, 541, 1.2],
    actors: [left(cast(807, 956, pose('semmelweis/talk-gesture-a', 0, 5)))],
    layers: [prop('wash-sign', 285, 45, 178)],
  },
  {
    title: 'Doctors wash under protest', seconds: 2.5, plate: 'corridor', unit: 382,
    camera: [977, 567, 1.05, 1030, 579, 1.14],
    actors: [cast(755, 918, 'doctor/grudging-wash'),
      left(cast(1212, 904, pose('doctor/complain', 0, 5))),
      left(cast(1480, 891, 'semmelweis/idle-tired'))],
    layers: [prop('wash-sign', 197, 396, 148)],
  },
  {
    title: 'The deaths fall', seconds: 6, plate: 'ward-board-closeup', insert: 'board',
    camera: [1035, 525, 1.04, 1055, 530, 1.11],
  },
  {
    title: 'A long night', seconds: 4, plate: 'ward-bedside-night', unit: 453,
    camera: [847, 586, 1.05, 779, 562, 1.13],
    actors: [desk(cast(621, 886, pose('anna/sleep', 0, 6))),
      left(cast(1030, 928, 'mate/listen'))],
    layers: [fg('ward-bedend', 421, 378, 1190)],
    caption: '[A newborn cries.]',
  },
  {
    title: 'You stayed', seconds: 6, plate: 'ward-bedside-morning', unit: 495,
    talk: {0: true},
    camera: [909, 575, 1.04, 850, 572, 1.17],
    actors: [desk(cast(621, 886, 'anna/baby-rock', pose('anna/grateful', 2, 5, {6: 16}))),
      left(cast(1046, 924, 'mate/listen', pose('mate/bloom-happy', 4, 6, {8: 16})))],
    layers: [fg('ward-curtain', -1230, 0, 1610), fg('ward-bedend', 421, 378, 1190)],
    lead: 1.7, lines: [['anna', 'You stayed.']],
  },
  {
    title: 'Jayden offers a fist bump', seconds: 7, plate: 'ward-morning', unit: 455,
    camera: [956, 581, 1.09, 983, 599, 1.19],
    actors: [cast(800, 928, pose('jayden/actually-did-it', 0, 5),
      pose('jayden/fist-bump-offer', 3.4, 5, {7: 22}), pose('jayden/air-bump', 5, 4)),
      left(cast(1110, 937, pose('craig/sit-up', 0, 6)))],
    lines: [['jayden', 'Bro… he actually did it.']],
  },
  {
    title: 'Discovered by Desmond', seconds: 6, plate: 'ward-morning', unit: 418,
    talk: {0: {blink: 2.5}, 1: {flip: true}},
    camera: [970, 587, 1.08, 1010, 587, 1.17],
    actors: [cast(787, 932, 'mate/writing'), left(cast(1161, 929, 'des/listen', pose('des/team-effort', 4.9, 5)))],
    lines: [['mate', '“Earth discovery: wash hands. Discovered by: Desmond.”'], ['des', 'Team effort.']],
  },
  // Act 6. Nobody believes him.
  {
    title: 'He lays out the numbers', seconds: 3, plate: 'grandroom-table-closeup',
    camera: [993, 551, 1.08, 1120, 591, 1.2],
    layers: [prop('death-chart', 815, 561, 430)],
  },
  {
    title: 'A gentleman’s hands', seconds: 10, plate: 'grandroom', unit: 370,
    camera: [943, 578, 1.02, 992, 582, 1.12],
    actors: [cast(570, 957, pose('semmelweis/present-numbers', 0, 5), pose('semmelweis/talk-gesture-a', 7.15, 5)),
      left(cast(1285, 965, pose('senior/talk-smug', 0, 5), pose('senior/polite-laugh', 8, 5))),
      left(size(cast(1482, 915, pose('member/whisper', 0, 5)), 330))],
    lines: [
      ['senior', 'You’re telling us that we, the physicians, are the cause? That a gentleman’s hands are unclean?'],
      ['semmelweis', 'I’m telling you to wash them.'],
    ],
  },
  {
    title: 'And who is this boy?', seconds: 7, plate: 'grandroom', unit: 390,
    camera: [999, 577, 1.08, 1026, 587, 1.15],
    actors: [cast(495, 960, pose('jayden/hold-chart', 0, 6, {6: 20})),
      left(cast(1370, 960, pose('senior/talk-smug', 0, 5), pose('senior/lean-who', 4.1, 6)))],
    lines: [['jayden', 'Look at the numbers, but. They went down heaps.'], ['senior', 'And who is this boy?']],
  },
  {
    title: 'Seems a bit rude', seconds: 12, plate: 'grandroom', unit: 407,
    camera: [905, 567, 1.02, 930, 584, 1.12],
    actors: [cast(435, 934, pose('jayden/hold-chart', 0, 6)),
      cast(710, 996, pose('des/hat-in-hands', 0, 7, {5: 25})),
      left(cast(1458, 948, pose('senior/talk-smug', 0, 5), pose('senior/dismiss', 6, 6), pose('senior/polite-laugh', 10, 5)))],
    lines: [
      ['des', 'I’m not a doctor. I mostly do doors.', 0.6],
      ['des', 'But I’ve watched your blokes go from the dead ones straight up to the mums.', 0.65],
      ['des', 'Seems a bit rude.'],
    ],
  },
  {
    title: 'The physicians laugh', seconds: 3, plate: 'grandroom', unit: 515,
    camera: [920, 568, 1.04, 1030, 564, 1.16],
    actors: [size(cast(470, 932, 'semmelweis/idle-tired'), 418), left(cast(1160, 984, pose('group/physicians-laugh', 0, 6)))],
    layers: [fg('grandroom-chairback', -118, 540, 585)],
  },
  {
    title: 'His post is not renewed', seconds: 3, plate: 'grandroom-table-closeup',
    camera: [1030, 575, 1.05, 1098, 617, 1.16],
    layers: [prop('letter', 809, 579, 450)],
    caption: 'His post is not renewed.',
  },
  {
    title: 'He leaves Vienna', seconds: 4, plate: 'vienna-street-leaving', unit: 354,
    camera: [970, 545, 1.03, 1090, 554, 1.13],
    actors: [walk('semmelweis/walk', 614, 939, 1273, 902, 3.9)],
  },
  {
    title: 'Letter after letter', seconds: 4, plate: 'study-letters', unit: 650,
    camera: [983, 554, 1.07, 1067, 567, 1.18],
    actors: [left(cast(1080, 981, 'semmelweis/angry-letter'))],
  },
  {
    title: 'Why don’t they believe him?', seconds: 12, plate: 'corridor-reverse', unit: 460,
    talk: {1: {flip: true, blink: 1.45}, 2: {flip: true}},
    camera: [955, 553, 1.05, 995, 571, 1.17],
    actors: [cast(783, 932, pose('mate/talk-gesture', 0.2, 5), {name: 'mate/listen', at: 5.3}),
      left(cast(1162, 934, pose('des/think', 4.4, 5, {5: 18}), pose('des/talk-gesture-b', 7.2, 5)))],
    lines: [
      ['mate', 'Desmond. He has the numbers. Why don’t they believe him?', 0.8],
      ['des', 'Hard to hear you’ve been the problem.', 0.65],
      ['des', 'Took me two years to admit the shed roof was my fault.'],
    ],
  },
  // Act 7. The gates.
  {
    title: 'The asylum gates', seconds: 11, plate: 'gates',
    camera: [961, 523, 1.01, 971, 550, 1.15],
    missing: ['Open asylum gate and closing action'],
    caption: 'In 1865 Ignaz Semmelweis was committed to an asylum. Two weeks later he died, of an infected wound.',
  },
  {
    title: 'He’d been right all along', seconds: 10, plate: 'gates-lock-closeup',
    camera: [997, 555, 1.06, 1005, 570, 1.18],
    caption: 'Within a few decades, Louis Pasteur and Joseph Lister proved germs were real. He’d been right all along.',
  },
  // Tag and post-credit stinger.
  {
    title: 'Craig finds the nail brush', seconds: 6, plate: 'ward-door-basin-dawn', unit: 495,
    camera: [705, 622, 1.08, 632, 642, 1.17],
    actors: [left(cast(751, 959, 'craig/sniff', pose('craig/tin-brush', 2.6, 6, {7: 22})))],
  },
  {
    title: 'Inside Craig’s tin', seconds: 3, plate: 'ward-bedside-morning', detail: true,
    camera: [973, 602, 1.05, 978, 611, 1.17],
    layers: [prop('mint-tin-open', 652, 205, 620)],
  },
  {
    title: 'He was right, you know', seconds: 5, plate: 'ward-door-basin-dawn', unit: 635,
    camera: [725, 622, 1.1, 724, 630, 1.2],
    actors: [left(cast(745, 937, pose('craig/talk', 0, 6)))],
    layers: [prop('mint-tin-closed', 609, 884, 83)],
    lines: [['craig', 'He was right, you know.']],
  },
  {
    title: 'Des swaps the hinge', seconds: 5, plate: 'morgue', unit: 427,
    camera: [1240, 573, 1.1, 1300, 591, 1.2],
    actors: [cast(1404, 934, pose('des/swap-hinge', 0, 5, {6: 15}))],
  },
  {
    title: 'Sorry. Needed this.', seconds: 3, plate: 'morgue-door-hinge-closeup', detail: true,
    camera: [965, 552, 1.03, 945, 552, 1.15],
    layers: [prop('old-hinge', 551, 389, 235), prop('des-note', 775, 215, 647)],
  },
  {
    title: 'Report, entry one', seconds: 10, plate: 'pod-door-fixed-closeup', unit: 460,
    talk: {0: {blink: 2.2}, 1: true},
    camera: [1020, 566, 1.02, 1009, 574, 1.13],
    actors: [cast(831, 938, 'mate/writing', pose('mate/droop-confused', 8.7, 6)),
      left(cast(1180, 944, 'des/listen'))],
    lines: [
      ['mate', '“Report, entry one. Humans have discovered that hands should be washed.”', 0.75],
      ['mate', '“Humans then locked up the man who discovered it.”'],
    ],
  },
  {
    title: 'Recommendation left blank', seconds: 5, plate: 'shed', detail: true,
    camera: [950, 532, 1.04, 993, 555, 1.13],
    actors: [desk(cast(488, 1113, pose('mate/pen-hovers-cu', 0, 6, {6: 22})))],
    unit: 618, layers: [prop('mate-notebook-open', 889, 216, 785)],
    lead: 3, lines: [['mate', '“More research needed.”']],
  },
  {
    title: 'Righto. Next one.', seconds: 3, plate: 'pod-door-fixed-closeup', unit: 485,
    camera: [1120, 569, 1.05, 1213, 584, 1.14],
    actors: [cast(1280, 938, pose('des/fine-tune', 0, 6))],
    lines: [['des', 'Righto. Next one.']],
  },
  {
    title: 'London, 1854', seconds: 5, plate: 'pod-door-open-london', unit: 430,
    camera: [1160, 570, 1.09, 1248, 567, 1.22],
    actors: [cast(949, 932, pose('jayden/look-up-phone', 0, 5), pose('jayden/realisation', 2, 6))],
    missing: ['Crowd around the London pump'],
    lines: [['jayden', '…That’s not Gumbowie.']],
    caption: 'London, 1854',
  },
  {
    title: 'A sleepy koala in the empty ward', seconds: 6, plate: 'ward-morning',
    camera: [958, 487, 1.24, 964, 537, 1.02],
    missing: ['Drawn-library koala asleep on the ward curtain rail'],
    caption: 'Next time: the man who stopped an epidemic by taking the handle off a pump.',
  },
  {title: 'Credits break', seconds: 3, card: ['DES & MATE', 'Germ Wars · Episode 1']},
  {
    title: 'Des comes out of the dunny', seconds: 3, plate: 'dunny', unit: 390,
    camera: [861, 565, 1.05, 892, 588, 1.16],
    actors: [{...walk('des/dunny-exit', 573, 899, 762, 939, 2.6), steps: [pose('des/dunny-exit', 0, 7)]}],
  },
  {
    title: 'He almost washes', seconds: 4, plate: 'dunny-sink-closeup', unit: 672,
    camera: [838, 568, 1.04, 813, 575, 1.12],
    actors: [left(cast(1340, 1041, pose('des/almost-washes', 0, 5, {1: 42, 9: 20, 10: 10})))],
  },
  {
    title: 'Hello, hinge', seconds: 4, plate: 'dunny', unit: 465,
    camera: [811, 573, 1.08, 754, 588, 1.17],
    actors: [left(cast(808, 949, pose('des/hello-hinge', 0, 6, {8: 17})))],
    lines: [['des', 'Hello.']],
  },
  {
    title: 'Craig opens one eye', seconds: 3, plate: 'under-shed', unit: 570,
    camera: [946, 609, 1.04, 989, 629, 1.16],
    actors: [cast(980, 929, pose('craig/one-eye', 0, 4), pose('craig/slow-blink', 1.45, 4))],
  },
  {
    title: 'Mate crosses out Desmond', seconds: 4, plate: 'yard-verandah', unit: 492,
    camera: [948, 573, 1.04, 979, 590, 1.15],
    actors: [cast(988, 927, pose('mate/turn-page', 0, 5), pose('mate/cross-out', 1.8, 6))],
    caption: 'Earth discovery: wash hands. Discovered by:', crossOut: 'Desmond.',
  },
  {title: 'Cut to black', seconds: 1},
];
