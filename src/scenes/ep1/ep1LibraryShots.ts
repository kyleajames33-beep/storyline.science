type Step = {name: string; at?: number; hold?: number; holds?: Record<number, number>; once?: boolean};
export type Actor = {
  x: number;
  y: number;
  flip?: boolean;
  shadow?: boolean;
  unit?: number;
  until?: number;
  // Start and finish positions with the corresponding times in seconds.
  travel?: [number, number, number, number, number, number];
  steps: Step[];
};

type Layer = [path: string, x: number, y: number, width: number];
export type Shot = {
  title: string;
  seconds: number;
  plate?: string;
  unit?: number;
  camera?: [x: number, y: number, zoom: number, endX: number, endY: number, endZoom: number];
  actors?: Actor[];
  underlays?: Layer[];
  layers?: Layer[];
  missing?: string[];
  card?: [heading: string, detail?: string];
  lines?: [speaker: string, text: string, pause?: number][];
  lead?: number;
  caption?: string;
  insert?: 'streak' | 'impact' | 'scalpel' | 'fingertip' | 'bloodstream' | 'chlorine' | 'board';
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
    title: 'Anna begs at Clinic 1', seconds: 7, plate: 'corridor-open', unit: 545, lead: 0.12,
    camera: [800, 570, 1.16, 740, 580, 1.25],
    actors: [cast(730, 927, pose('anna/plead-arm', 0, 4, {6: 13})),
      left(cast(1000, 921, pose('nurse/escort', 0, 5)))],
    missing: ['Anna riding the trolley during the plea'],
    lines: [['anna', 'Not that one. Please. The other one.']],
    caption: 'Vienna General Hospital, 1847',
  },
  {
    title: 'Clinic 1 closes', seconds: 8, plate: 'corridor',
    camera: [635, 535, 1.18, 568, 535, 1.28],
    layers: [fg('corridor-doorframe', 0, 0, 150)],
    caption: 'In 1847, women would rather give birth in the street than in this ward.',
  },
  {title: 'Main title', seconds: 4, card: ['GERM WARS', 'Episode 1 · Wash Your Hands']},
  {
    title: 'A streak over Gumbowie', seconds: 6, plate: 'yard-night', insert: 'streak',
    camera: [950, 510, 1, 1030, 500, 1.12],
  },
  {
    title: 'The pod hits the yard', seconds: 6, plate: 'yard-night-crashed', insert: 'impact',
    camera: [1150, 590, 1.08, 1230, 610, 1.17],
  },
  {
    title: 'Des approaches the pod', seconds: 6, plate: 'yard-night-crashed', unit: 410,
    actors: [walk('des/robe-walk', 450, 949, 1110, 908, 5.5)],
    camera: [980, 568, 1.05, 1120, 586, 1.12],
  },
  {
    title: 'You right there, mate?', seconds: 10, plate: 'yard-night-crashed', unit: 455, lead: 2,
    actors: [cast(1110, 918, pose('des/robe-torch-call', 0, 5, {6: 22}), {name: 'des/robe-listen', at: 4.4}),
      left(cast(1430, 920, pose('mate/crash-dazed', 1.2, 7, {3: 18})))],
    camera: [1190, 583, 1.12, 1290, 590, 1.26],
    lines: [['des', 'You right there, mate?']],
  },
  {title: 'Three weeks later', seconds: 3, card: ['THREE WEEKS LATER']},
  {
    title: 'A leaf reaches for the hose', seconds: 6, plate: 'veggie-patch', unit: 410,
    actors: [cast(770, 925, 'des/hose-water'), cast(551, 913, pose('mate/leaf-reach', 0, 6, {6: 21})),
      cast(1320, 934, pose('craig/one-eye', 2.8, 6, {6: 20}))],
  },
  // Act 1. Gumbowie.
  {
    title: 'The crooked hinge', seconds: 13, plate: 'shed', unit: 375,
    camera: [1060, 569, 1.08, 1150, 588, 1.19],
    actors: [cast(1320, 876, pose('des/hinge-inspect', 0, 5, {7: 18})),
      cast(1015, 894, 'mate/writing', pose('mate/look-up', 5, 5)),
      cast(705, 911, 'jayden/phone-scroll'), cast(760, 281, 'beryl/perch-idle'),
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
    title: 'Mate knows where to touch the pod', seconds: 7, plate: 'pod-door-crooked-closeup', unit: 490,
    camera: [1070, 570, 1.06, 1150, 578, 1.15], lead: 3,
    actors: [cast(916, 939, 'mate/idle-sway', pose('mate/hand-to-hull', 0.85, 5, {5: 20})),
      cast(1290, 932, pose('des/jiggle-door', 0, 5)), size(cast(590, 973, pose('craig/slow-blink', 0, 6)), 380)],
    lines: [['mate', 'Goodness. How does it do that?']],
  },
  {
    title: 'The door opens onto Vienna', seconds: 7, plate: 'shed-open', unit: 370,
    camera: [1120, 580, 1.12, 1230, 588, 1.19],
    actors: [cast(827, 341, pose('beryl/whisper', 0, 5)), cast(1185, 877, 'des/idle-breathe'),
      {...walk('craig/walk', 1100, 936, 1458, 765, 4.1, 1.8),
        steps: [pose('craig/get-up', 0, 5), {name: 'craig/walk', at: 1.8}], until: 4.2},
      {...walk('mate/walk', 1025, 940, 1440, 763, 6.5, 3.3),
        steps: [{name: 'mate/idle-sway'}, {name: 'mate/walk', at: 3.3}], until: 6.55},
      {...walk('jayden/walk', 784, 962, 1395, 781, 7.2, 4.1),
        steps: [{name: 'jayden/listen'}, {name: 'jayden/walk', at: 4.1}]}],
    lines: [['beryl', 'Oh, no.']],
  },
  // Act 2. Clinic 1.
  {
    title: 'Two doors, one hurried doctor', seconds: 6, plate: 'corridor', unit: 325,
    camera: [927, 545, 1.02, 907, 560, 1.11],
    actors: [{...walk('doctor/hurry-drying', 459, 957, 1108, 843, 5.5), until: 5.65},
      left(cast(1250, 897, 'mate/listen')), left(cast(1430, 873, 'jayden/listen')),
      cast(1337, 943, 'craig/walk')],
  },
  {
    title: 'Good evening, mate', seconds: 11, plate: 'corridor-reverse', unit: 435,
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
    title: 'Solid brass', seconds: 9, plate: 'corridor-brass-closeup', unit: 615,
    camera: [1090, 565, 1.02, 1125, 590, 1.11],
    actors: [cast(1360, 1037, pose('des/admire-brass', 0, 5, {8: 14})),
      cast(875, 1044, pose('jayden/talk-gesture-b', 5.1, 5))],
    lines: [
      ['des', 'Look at this. Solid brass. They don’t make them like this anymore.'],
      ['jayden', 'Des, they literally do make them like this. It’s 1847.'],
    ],
  },
  {
    title: 'The Clinic 1 ward', seconds: 5, plate: 'ward-reverse-night', unit: 325,
    camera: [998, 564, 1.03, 942, 556, 1.14],
    actors: [walk('mate/walk', 1238, 917, 910, 790, 4.7)],
  },
  {
    title: 'Stay a bit, mate', seconds: 13, plate: 'ward-bedside-night', unit: 495,
    camera: [905, 562, 1.05, 872, 557, 1.15],
    actors: [desk(cast(623, 838, pose('anna/bed-grip', 0, 5), pose('anna/bed-talk', 0.6, 6),
      pose('anna/bed-half-smile', 5.2, 6))),
      left(cast(1042, 920, 'mate/listen', pose('mate/introduce', 2.6, 5)))],
    layers: [fg('ward-curtain', 0, 0, 235)],
    lines: [
      ['anna', 'Are you a nurse?', 0.5], ['mate', 'I am Mate.', 0.7],
      ['anna', 'Then stay a bit, mate.', 0.7], ['anna', 'They say not many leave this ward.'],
    ],
  },
  {
    title: 'One mother in ten', seconds: 20, plate: 'ward-window-desk-night', unit: 447,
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
    title: 'The priest and the bell', seconds: 17, plate: 'ward-reverse-night', unit: 355,
    camera: [988, 560, 1.07, 970, 583, 1.19],
    actors: [walk('priest/bell-walk', 770, 929, 1060, 789, 12)],
    lines: [
      ['semmelweis', 'That’s what I can’t work out. I changed how the women lie when they give birth. Nothing.', 0.55],
      ['semmelweis', 'I thought the priest walking through the ward ringing a bell for the dying might be frightening them to death.'],
      ['semmelweis', 'So I had him take a different route.'],
    ],
  },
  {
    title: 'And they still died', seconds: 10, plate: 'ward-window-desk-night', unit: 465,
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
    title: 'Mate looks back at Anna', seconds: 4, plate: 'ward-bedside-night', unit: 465,
    camera: [895, 570, 1.07, 876, 570, 1.16],
    actors: [desk(cast(620, 835, pose('anna/bed-fever', 0, 6))),
      left(cast(1047, 915, pose('mate/droop-confused', 0.1, 6, {7: 20})))],
  },
  // Act 3. The morgue.
  {
    title: 'An autopsy lesson', seconds: 6, plate: 'morgue-reverse', unit: 340,
    camera: [964, 550, 1.02, 922, 575, 1.12],
    actors: [desk(cast(1070, 710, 'group/students-watch')), cast(478, 886, 'des/hinge-inspect')],
    layers: [fg('morgue-slab-edge', 1450, 756, 590)],
  },
  {
    title: 'Meet Jakob Kolletschka', seconds: 13, plate: 'morgue', unit: 427,
    camera: [1010, 567, 1.04, 1064, 583, 1.16],
    actors: [desk(cast(983, 729, 'kolletschka/teach', pose('kolletschka/talk', 0.65, 6),
      pose('kolletschka/laugh', 3.3, 5), pose('kolletschka/wave-over', 7.4, 5))),
      cast(1387, 943, pose('des/admire-brass', 1.9, 5)),
      cast(347, 952, 'semmelweis/idle-tired', pose('semmelweis/smile', 10.2, 5))],
    layers: [fg('morgue-slab-edge', 734, 663, 510)],
    lines: [
      ['kolletschka', 'You like the door?'], ['des', 'Best hinge in the building.'],
      ['kolletschka', 'Then it’s the only thing down here worth admiring.', 0.45],
      ['kolletschka', 'Ignaz! Come and stop me boring them.'],
      ['semmelweis', 'Nobody can stop you, Jakob.'],
    ],
  },
  {
    title: 'The scalpel slips', seconds: 8, plate: 'morgue-reverse', unit: 485, lead: 4.6,
    camera: [1050, 585, 1.1, 1064, 600, 1.22],
    actors: [cast(715, 926, pose('student/scalpel-slip', 0, 6, {5: 17})),
      left(cast(1088, 929, pose('kolletschka/finger-nick', 0.7, 6, {6: 18}),
        pose('kolletschka/carry-on', 4.45, 6)))],
    layers: [fg('morgue-slab-edge', 1350, 785, 610)],
    lines: [['kolletschka', 'Occupational hazard. Carry on.']],
  },
  {
    title: 'Beryl breaks the silence', seconds: 8, plate: 'morgue-reverse', unit: 500, lead: 3.25,
    camera: [905, 616, 1.13, 855, 632, 1.22],
    actors: [size(left(cast(1190, 887, pose('student/freeze', 0.6, 5))), 400),
      cast(838, 912, pose('beryl/cackle', 0, 4, {6: 13}), pose('beryl/mortified', 1.7, 5),
        pose('beryl/whisper', 3.25, 5), pose('beryl/cackle-exit', 5.8, 5))],
    lines: [['beryl', 'I’m going to wait outside.']],
  },
  {
    title: 'Mate peers at the blade', seconds: 4, plate: 'morgue', unit: 575,
    camera: [900, 545, 1.13, 955, 561, 1.26],
    actors: [cast(607, 954, pose('mate/lean-close', 0, 6, {7: 21}))],
    layers: [prop('scalpel', 825, 675, 236)],
  },
  {
    title: 'Streptococcus on the blade', seconds: 10, plate: 'micro-scalpel-cliff', insert: 'scalpel',
    camera: [1140, 490, 1.06, 1200, 503, 1.21],
    missing: ['Microscopic blade-edge plate redo'],
    caption: 'Streptococcus. Bacteria. In 1847, nobody knew they existed.',
  },
  {
    title: 'Bacteria slide into the nick', seconds: 5,
    missing: ['Microscopic cut in Kolletschka’s finger'],
  },
  {
    title: 'An unanswered question', seconds: 9, plate: 'morgue-reverse', unit: 490,
    camera: [905, 580, 1.09, 970, 620, 1.22],
    actors: [cast(742, 930, pose('jayden/talk-gesture-b', 0, 6), {name: 'jayden/listen', at: 3.3}),
      cast(1040, 945, pose('craig/slow-blink', 5, 6, {6: 18}))],
    lines: [['jayden', 'He’s gonna be alright, yeah?']],
  },
  // Act 4. The fever.
  {
    title: 'Days later, a letter', seconds: 13, plate: 'morgue-reverse', unit: 445,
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
    title: 'Straight up to the mums', seconds: 11, plate: 'morgue', unit: 416,
    camera: [1090, 580, 1.06, 1160, 593, 1.16], lead: 1.3,
    actors: [cast(1355, 932, pose('des/oil-hinge', 0, 5, {6: 22})),
      left(cast(1150, 888, pose('semmelweis/letter-still', 0, 5))),
      {...walk('student/walk-stairs', 557, 943, 901, 901, 8.8, 4.1),
        steps: [pose('student/wipe-coat', 0, 5, {7: 17}), {name: 'student/walk-stairs', at: 4.1}], until: 9}],
    lines: [['des', 'Straight up to the mums, is it?', 0.65],
      ['des', 'I’d want a bit of a rinse first. Just out of manners.']],
  },
  {
    title: 'Something from the bodies', seconds: 15, plate: 'morgue-reverse', unit: 510,
    camera: [944, 570, 1.09, 990, 570, 1.22], lead: 1.5,
    actors: [cast(776, 945, pose('semmelweis/letter-still', 0, 6),
      pose('semmelweis/realisation', 0.9, 6, {6: 24}), pose('semmelweis/talk-gesture-b', 11, 5)),
      left(cast(1135, 951, 'jayden/listen', pose('jayden/realisation', 9.6, 5)))],
    lines: [
      ['semmelweis', 'Something from the bodies. Particles. On our hands.'],
      ['semmelweis', 'Jakob got it from a blade. The mothers get it from us.'],
      ['jayden', 'Wait. The doctors are what’s killing them?', 0.6],
      ['jayden', 'And the midwives next door…'], ['semmelweis', 'Never come down here.'],
    ],
  },
  {
    title: 'The student takes the stairs', seconds: 4, plate: 'stairwell-up', unit: 405,
    camera: [1080, 551, 1.05, 1140, 500, 1.14],
    actors: [walk('student/walk-stairs', 1250, 995, 996, 743, 3.8)],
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
    title: 'The student heads for Anna', seconds: 7, plate: 'ward-reverse-night', unit: 386,
    camera: [1050, 589, 1.06, 965, 606, 1.18],
    actors: [{...walk('student/walk-stairs', 945, 781, 1293, 965, 5.2), until: 5.3},
      cast(568, 922, 'mate/listen', pose('mate/urgent', 1.4, 6)),
      {...walk('semmelweis/run', 474, 950, 1120, 936, 6.7, 4.45),
        steps: [{name: 'semmelweis/run', at: 4.45}]}],
    lead: 1.6, lines: [['mate', 'Desmond.']],
  },
  {
    title: 'Stop. Wash.', seconds: 9, plate: 'ward-bedside-night', unit: 465,
    camera: [940, 562, 1.04, 881, 561, 1.16],
    actors: [desk(cast(622, 839, pose('anna/bed-grip', 0, 6))),
      left(cast(1090, 919, pose('student/freeze', 1.35, 6, {6: 25}))),
      left(cast(1415, 934, pose('semmelweis/stop-shout', 0, 5, {6: 16}),
        pose('semmelweis/point-basin', 3.1, 5)))],
    lead: 0.2, lines: [['semmelweis', 'STOP.', 1.4], ['semmelweis', 'Not one more step. Wash.']],
  },
  // Act 5. The basins.
  {
    title: 'Chlorinated lime', seconds: 10, plate: 'ward-reverse-night', unit: 445,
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
    title: 'Wash', seconds: 7, plate: 'ward-door-basin-dawn', unit: 365,
    camera: [824, 560, 1.02, 776, 571, 1.12],
    actors: [cast(629, 911, pose('semmelweis/hang-sign', 0, 6), pose('semmelweis/guard', 3, 5)),
      left(cast(929, 882, pose('doctor/complain', 2.3, 6)))],
    layers: [prop('wash-sign', 666, 332, 141)],
  },
  {
    title: 'The deaths fall', seconds: 7, plate: 'ward-board-closeup', insert: 'board',
    camera: [1035, 525, 1.04, 1055, 530, 1.11],
  },
  {
    title: 'A long night', seconds: 4, plate: 'ward-bedside-night', unit: 453,
    camera: [847, 586, 1.05, 779, 562, 1.13],
    actors: [desk(cast(623, 838, pose('anna/sleep', 0, 6))),
      left(cast(1030, 928, 'mate/listen'))],
    caption: '[A newborn cries.]',
  },
  {
    title: 'You stayed', seconds: 8, plate: 'ward-bedside-morning', unit: 495,
    camera: [909, 575, 1.04, 850, 572, 1.17],
    actors: [desk(cast(618, 841, 'anna/baby-rock', pose('anna/grateful', 2, 5, {6: 16}))),
      left(cast(1046, 924, 'mate/listen', pose('mate/bloom-happy', 4, 6, {8: 16})))],
    layers: [fg('ward-curtain', 0, 0, 235)],
    lead: 1.7, lines: [['anna', 'You stayed.']],
  },
  {
    title: 'Jayden offers a fist bump', seconds: 9, plate: 'ward-morning', unit: 455,
    camera: [956, 581, 1.09, 983, 599, 1.19],
    actors: [cast(800, 928, pose('jayden/actually-did-it', 0, 5),
      pose('jayden/fist-bump-offer', 3.4, 5, {7: 22}), pose('jayden/air-bump', 6.1, 5)),
      left(cast(1110, 937, pose('craig/sit-up', 0, 6)))],
    lines: [['jayden', 'Bro… he actually did it.']],
  },
  {
    title: 'Discovered by Desmond', seconds: 7, plate: 'ward-morning', unit: 418,
    camera: [970, 587, 1.08, 1010, 587, 1.17],
    actors: [cast(787, 932, 'mate/writing'), left(cast(1161, 929, 'des/listen', pose('des/team-effort', 4.9, 5)))],
    lines: [['mate', '“Earth discovery: wash hands. Discovered by: Desmond.”'], ['des', 'Team effort.']],
  },
  // Act 6. Nobody believes him.
  {
    title: 'He lays out the numbers', seconds: 4, plate: 'grandroom-table-closeup',
    camera: [993, 551, 1.08, 1120, 591, 1.2],
    layers: [prop('death-chart', 815, 561, 430)],
  },
  {
    title: 'A gentleman’s hands', seconds: 13, plate: 'grandroom-reverse', unit: 370,
    camera: [943, 578, 1.02, 992, 582, 1.12],
    actors: [cast(385, 935, pose('semmelweis/present-numbers', 0, 5), pose('semmelweis/talk-gesture-a', 9.5, 5)),
      left(cast(1475, 940, pose('senior/talk-smug', 0, 5), pose('senior/polite-laugh', 11.1, 5))),
      left(size(cast(1600, 788, pose('member/whisper', 0, 5)), 255))],
    lines: [
      ['senior', 'You’re telling us that we, the physicians, are the cause? That a gentleman’s hands are unclean?'],
      ['semmelweis', 'I’m telling you to wash them.'],
    ],
  },
  {
    title: 'And who is this boy?', seconds: 9, plate: 'grandroom-reverse', unit: 390,
    camera: [999, 577, 1.08, 1026, 587, 1.15],
    actors: [cast(495, 960, pose('jayden/hold-chart', 0, 6, {6: 20})),
      left(cast(1425, 960, pose('senior/lean-who', 4.6, 6)))],
    lines: [['jayden', 'Look at the numbers, but. They went down heaps.'], ['senior', 'And who is this boy?']],
  },
  {
    title: 'Seems a bit rude', seconds: 15, plate: 'grandroom-reverse', unit: 407,
    camera: [905, 567, 1.02, 930, 584, 1.12],
    actors: [cast(435, 934, pose('jayden/hold-chart', 0, 6)),
      cast(710, 996, pose('des/hat-in-hands', 0, 7, {5: 25})),
      left(cast(1513, 948, pose('senior/dismiss', 6, 6), pose('senior/polite-laugh', 12, 5)))],
    lines: [
      ['des', 'I’m not a doctor. I mostly do doors.', 0.6],
      ['des', 'But I’ve watched your blokes go from the dead ones straight up to the mums.', 0.65],
      ['des', 'Seems a bit rude.'],
    ],
  },
  {
    title: 'The physicians laugh', seconds: 4, plate: 'grandroom-reverse', unit: 430,
    camera: [920, 568, 1.04, 1030, 564, 1.16],
    actors: [cast(374, 959, 'semmelweis/idle-tired'), desk(left(cast(1110, 697, 'group/physicians-laugh')))],
    layers: [fg('grandroom-chairback', 1570, 748, 440)],
  },
  {
    title: 'His post is not renewed', seconds: 4, plate: 'grandroom-table-closeup',
    camera: [1030, 575, 1.05, 1098, 617, 1.16],
    layers: [prop('letter', 809, 579, 450)],
    caption: 'His post is not renewed.',
  },
  {
    title: 'He leaves Vienna', seconds: 5, plate: 'vienna-street-leaving', unit: 354,
    camera: [970, 545, 1.03, 1090, 554, 1.13],
    actors: [{...walk('semmelweis/leave', 614, 939, 1273, 902, 4.7),
      steps: [pose('semmelweis/leave', 0, 4)]}],
  },
  {
    title: 'Letter after letter', seconds: 6, plate: 'study-letters', unit: 420,
    camera: [983, 554, 1.07, 1067, 567, 1.18],
    actors: [desk(left(cast(1244, 713, 'semmelweis/angry-letter')))],
  },
  {
    title: 'Why don’t they believe him?', seconds: 14, plate: 'corridor-reverse', unit: 460,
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
    title: 'The asylum gates', seconds: 13, plate: 'gates',
    camera: [961, 523, 1.01, 971, 550, 1.15],
    missing: ['Open asylum gate and closing action'],
    caption: 'In 1865 Ignaz Semmelweis was committed to an asylum. Two weeks later he died, of an infected wound.',
  },
  {
    title: 'He’d been right all along', seconds: 12, plate: 'gates-lock-closeup',
    camera: [997, 555, 1.06, 1005, 570, 1.18],
    caption: 'Within a few decades, Louis Pasteur and Joseph Lister proved germs were real. He’d been right all along.',
  },
  // Tag and post-credit stinger.
  {
    title: 'Craig finds the nail brush', seconds: 7, plate: 'ward-door-basin-dawn', unit: 495,
    camera: [705, 622, 1.08, 632, 642, 1.17],
    actors: [left(cast(751, 959, 'craig/sniff', pose('craig/tin-brush', 2.6, 6, {7: 22})))],
  },
  {
    title: 'Inside Craig’s tin', seconds: 5, plate: 'ward-bedside-morning',
    camera: [973, 602, 1.05, 978, 611, 1.17],
    layers: [prop('mint-tin-open', 725, 246, 470)],
  },
  {
    title: 'He was right, you know', seconds: 6, plate: 'ward-door-basin-dawn', unit: 635,
    camera: [725, 622, 1.1, 724, 630, 1.2],
    actors: [left(cast(745, 937, pose('craig/talk', 0, 6)))],
    layers: [prop('mint-tin-closed', 609, 884, 83)],
    lines: [['craig', 'He was right, you know.']],
  },
  {
    title: 'Des swaps the hinge', seconds: 6, plate: 'morgue', unit: 427,
    camera: [1240, 573, 1.1, 1300, 591, 1.2],
    actors: [cast(1404, 934, pose('des/swap-hinge', 0, 5, {6: 15}))],
  },
  {
    title: 'Sorry. Needed this.', seconds: 4, plate: 'morgue-reverse',
    camera: [550, 552, 1.11, 525, 552, 1.29],
    layers: [prop('des-note', 299, 362, 390), prop('old-hinge', 214, 458, 113)],
  },
  {
    title: 'Report, entry one', seconds: 12, plate: 'pod-door-fixed-closeup', unit: 460,
    camera: [1020, 566, 1.02, 1009, 574, 1.13],
    actors: [cast(831, 938, 'mate/writing', pose('mate/pen-hovers', 9.3, 6)),
      left(cast(1180, 944, 'des/listen'))],
    lines: [
      ['mate', '“Report, entry one. Humans have discovered that hands should be washed.”', 0.75],
      ['mate', '“Humans then locked up the man who discovered it.”'],
    ],
  },
  {
    title: 'Recommendation left blank', seconds: 6, plate: 'shed',
    camera: [950, 532, 1.04, 993, 555, 1.13],
    layers: [prop('mate-notebook-open', 516, 178, 895)],
    lead: 3, lines: [['mate', '“More research needed.”']],
  },
  {
    title: 'Righto. Next one.', seconds: 4, plate: 'pod-door-fixed-closeup', unit: 485,
    camera: [1120, 569, 1.05, 1213, 584, 1.14],
    actors: [cast(1280, 938, pose('des/fine-tune', 0, 6))],
    lines: [['des', 'Righto. Next one.']],
  },
  {
    title: 'London, 1854', seconds: 6, plate: 'pod-door-open-london', unit: 430,
    camera: [1160, 570, 1.09, 1248, 567, 1.22],
    actors: [cast(949, 932, pose('jayden/look-up-phone', 0, 5), pose('jayden/realisation', 2, 6))],
    missing: ['Crowd around the London pump'],
    lines: [['jayden', '…That’s not Gumbowie.']],
    caption: 'London, 1854',
  },
  {
    title: 'A sleepy koala in the empty ward', seconds: 7, plate: 'ward-morning',
    camera: [958, 487, 1.24, 964, 537, 1.02],
    missing: ['Drawn-library koala asleep on the ward curtain rail'],
    caption: 'Next time: the man who stopped an epidemic by taking the handle off a pump.',
  },
  {title: 'Credits break', seconds: 3, card: ['DES & MATE', 'Germ Wars · Episode 1']},
  {
    title: 'Des comes out of the dunny', seconds: 3, plate: 'dunny', unit: 390,
    camera: [861, 565, 1.05, 892, 588, 1.16],
    actors: [{...walk('des/dunny-exit', 573, 899, 762, 939, 2.6), steps: [pose('des/dunny-exit', 0, 6)]}],
  },
  {
    title: 'He almost washes', seconds: 4, plate: 'dunny-sink-closeup', unit: 550,
    camera: [838, 568, 1.04, 813, 575, 1.12],
    actors: [left(cast(1281, 1001, pose('des/think', 0, 5, {6: 20})))],
    missing: ['Sink-free Des reach for the painted tap'],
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
    title: 'Mate crosses out Desmond', seconds: 5, plate: 'yard-verandah', unit: 492,
    camera: [948, 573, 1.04, 979, 590, 1.15],
    actors: [cast(988, 927, pose('mate/turn-page', 0, 5), pose('mate/cross-out', 1.8, 6))],
    caption: 'Earth discovery: wash hands. Discovered by: Desmond.',
  },
  {title: 'Cut to black', seconds: 1},
];
