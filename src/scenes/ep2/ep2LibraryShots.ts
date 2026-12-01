type Step = {name: string; fallback?: string; at?: number; once?: boolean; hold?: number};
export type Actor = {
  x: number;
  y: number;
  unit?: number;
  flip?: boolean;
  shadow?: boolean;
  until?: number;
  travel?: {x: number; y: number; start: number; end: number; unit?: number};
  steps: Step[];
};

type Layer = {asset: string; fallback?: string; x: number; y: number; width: number; transform?: string};
export type Shot = {
  title: string;
  seconds: number;
  plate?: string;
  fallbackPlate?: string;
  plateChange?: {at: number; name: string};
  unit?: number;
  camera?: [x: number, y: number, zoom: number, endX: number, endY: number, endZoom: number];
  actors?: Actor[];
  props?: Layer[];
  missing?: string[];
  card?: [heading: string, detail?: string];
  insert?: 'map-fill' | 'map-reveal' | 'map-legacy' | 'water' | 'gut' | 'seep';
  lines?: [speaker: string, text: string, pause?: number][];
  lead?: number;
  caption?: string;
  koala?: boolean;
};

const pose = (name: string, fallback?: string, at = 0, hold = 6): Step =>
  ({name, fallback, at, once: true, hold});
const loop = (name: string, fallback?: string, at = 0): Step => ({name, fallback, at});
const cast = (x: number, y: number, first: string | Step, ...next: Step[]): Actor =>
  ({x, y, steps: [typeof first === 'string' ? loop(first) : first, ...next]});
const left = (actor: Actor): Actor => ({...actor, flip: true});
const perch = (actor: Actor): Actor => ({...actor, shadow: false});
const size = (actor: Actor, unit: number): Actor => ({...actor, unit});
const move = (actor: Actor, x: number, y: number, end: number, start = 0, unit?: number): Actor =>
  ({...actor, travel: {x, y, start, end, unit}});
const prop = (asset: string, x: number, y: number, width: number, fallback?: string): Layer =>
  ({asset, x, y, width, fallback});
const craigWatch = () => loop('craig/sit-watch', 'craig/slow-blink');
const jaydenGlance = (at: number) => pose('jayden/glance-camera', 'jayden/idle', at, 8);

export const shots: Shot[] = [
  // Cold open.
  {
    title: 'Lizzie works the pump', seconds: 8, plate: 'broadstreet-glow', unit: 530,
    camera: [1370, 620, 1.16, 1370, 620, 1.39],
    actors: [left(cast(1505, 997, 'lizzie/pump'))],
  },
  {
    title: 'One handful', seconds: 8, plate: 'broadstreet', unit: 570,
    camera: [1440, 733, 1.35, 1440, 720, 1.55],
    actors: [left(cast(1490, 1000, pose('lizzie/drink-cupped-hand', undefined, 0, 12)))],
    caption: 'In 1854, this was the most dangerous thing on the street.',
  },
  {
    title: 'A shutter bangs and the covered cart passes', seconds: 9, plate: 'broadstreet-reverse', fallbackPlate: 'broadstreet',
    unit: 410, camera: [650, 570, 1.3, 720, 570, 1.35],
    missing: ['Moving shutter'],
    actors: [{...move(cast(220, 915, 'londoner/push-cart'), 1160, 990, 8), until: 8.8}],
  },
  {title: 'Main title', seconds: 5, card: ['GERM WARS', 'Episode 2 · Take the Handle Off']},

  // Act 1 · The smell.
  {
    title: 'Report, entry two', seconds: 14, plate: 'pod-interior-door-london', fallbackPlate: 'pod-door-open-london', unit: 340,
    camera: [1020, 572, 1.05, 1085, 584, 1.12],
    actors: [cast(1140, 851, loop('des/hinge-inspect'), pose('des/cupboard-emerge', 'des/hinge-inspect', 11, 11)),
      cast(829, 880, 'mate/writing', pose('mate/look-up', undefined, 9)), cast(630, 918, 'jayden/listen'),
      perch(cast(495, 477, 'beryl/perch-idle')), cast(990, 927, 'craig/asleep')],
    lines: [['mate', 'Report, entry two. Crew: Desmond, a handyman. Jayden, a boy. Beryl, a bird. Craig.', 1],
      ['mate', '…Craig.']],
  },
  {
    title: 'Now that is a smell', seconds: 9, plate: 'pod-interior-door-london', fallbackPlate: 'pod-door-open-london', unit: 380,
    camera: [1020, 630, 1.26, 1060, 627, 1.38],
    actors: [cast(1155, 906, pose('des/cupboard-emerge', 'des/hinge-inspect'), pose('des/smell-stagger', 'des/hat-in-hands', 1.5)),
      cast(816, 901, 'jayden/listen', loop('jayden/talk-gesture-a', undefined, 4.2)), cast(961, 949, 'craig/asleep')],
    lead: 2.4, lines: [['des', 'Now that… is a smell.'], ['jayden', 'Is that a good thing?']],
  },
  {
    title: 'Three drains, minimum', seconds: 9, plate: 'pod-interior-door-london', fallbackPlate: 'pod-door-open-london', unit: 385,
    camera: [1095, 631, 1.27, 1138, 632, 1.41],
    actors: [cast(1190, 929, 'des/talk-gesture-a', pose('des/sniff-expert', 'des/think', 4.1, 10)),
      cast(830, 921, 'jayden/listen'), cast(980, 938, 'craig/asleep')],
    lines: [['des', 'Lorraine reckoned I could smell a blocked drain from the highway.', 1.1],
      ['des', 'That’s three drains. Minimum.']],
  },
  {
    title: 'Craig goes first through the door', seconds: 8, plate: 'pod-interior-door-london', fallbackPlate: 'pod-door-open-london', unit: 325,
    camera: [1150, 595, 1.13, 1260, 602, 1.24],
    actors: [
      {...move(cast(1020, 929, pose('craig/get-up'), loop('craig/walk', undefined, 1.7)), 1340, 730, 3.8, 1.7, 195), until: 3.8},
      {...move(cast(1190, 849, 'des/idle-breathe', loop('des/walk', undefined, 3.4)), 1375, 733, 5.5, 3.4, 215), until: 5.5},
      {...move(cast(905, 923, 'mate/listen', loop('mate/walk', undefined, 4.4)), 1360, 737, 6.5, 4.4, 204), until: 6.5},
      {...move(cast(730, 932, 'jayden/listen', loop('jayden/walk', undefined, 5)), 1360, 738, 7.6, 5, 210), until: 7.6},
      {...perch(move(cast(495, 477, 'beryl/perch-idle', loop('beryl/fly', undefined, 4.7)), 1385, 580, 7.1, 4.7, 190)), until: 7.1},
    ],
  },

  // Act 2 · Broad Street.
  {
    title: 'He knows', seconds: 7, plate: 'broadstreet-reverse', fallbackPlate: 'broadstreet', unit: 365,
    camera: [640, 563, 1.25, 710, 573, 1.28],
    actors: [cast(538, 912, pose('des/hat-nose-nod', 'des/nod-yes', 2)),
      {...left(move(cast(975, 850, 'londoner/hurry-handkerchief'), 210, 940, 5.8)), until: 5.8}],
    lead: 2.6, lines: [['des', 'He knows.']],
  },
  {
    title: 'Are you a tree?', seconds: 14, plate: 'broadstreet', unit: 405,
    camera: [1350, 677, 1.16, 1360, 660, 1.27],
    actors: [left(cast(1690, 955, pose('mate/introduce'), pose('mate/bloom-happy', undefined, 5.3))),
      cast(1465, 997, 'lizzie/pump', pose('lizzie/squint-up', undefined, 2.7), loop('lizzie/talk', undefined, 7.2))],
    lines: [['mate', 'Good morning. I am Mate.', 0.7], ['lizzie', '…Are you a tree?', 0.8],
      ['mate', 'She can tell.', 0.55], ['lizzie', 'Mum says this pump’s the best water in Soho. Nice and cold.']],
  },
  {
    title: 'Lizzie skips away with the bucket', seconds: 5, plate: 'broadstreet', unit: 380,
    camera: [1110, 590, 1.1, 1050, 595, 1.15],
    actors: [{...left(move(cast(1455, 1035, 'lizzie/skip-off'), 730, 1060, 4.7, 0.2, 360)), until: 4.75},
      left(cast(1730, 944, 'mate/listen'))],
  },
  {
    title: 'Craig first notices the grate at number 40', seconds: 8, plate: 'grate-closeup', fallbackPlate: 'broadstreet',
    unit: 380, camera: [1630, 840, 1.48, 1650, 834, 1.58],
    actors: [cast(1538, 936, craigWatch())],
  },
  {
    title: 'Whitehead calls it bad air', seconds: 15, plate: 'doorway-chalk', fallbackPlate: 'broadstreet', unit: 360,
    camera: [1140, 670, 1.15, 1120, 668, 1.24],
    actors: [left(cast(1630, 943, pose('whitehead/knock-door'), loop('whitehead/talk-earnest', undefined, 1.4),
      pose('whitehead/nod-agree', undefined, 11))), cast(820, 952, pose('des/hat-nose-nod', 'des/nod-yes', 7.7))],
    lead: 1.5, lines: [['whitehead', 'Seven on this street since Thursday. It’s the air, you see. Poison in the air, from the drains.'],
      ['des', 'That’s what I said.', 0.45], ['whitehead', 'You can smell it.', 0.45], ['des', 'You can smell it.']],
  },
  {
    title: 'The sickness has a name', seconds: 8, plate: 'broadstreet', unit: 435,
    camera: [750, 663, 1.23, 742, 656, 1.31],
    actors: [cast(635, 958, 'jayden/talk-gesture-a'), left(cast(905, 951, 'whitehead/talk-earnest')),
      cast(340, 919, 'mate/writing')],
    lines: [['jayden', 'What’s this sickness called?', 1.2], ['whitehead', 'Cholera.']],
  },
  {
    title: 'New rule: C-H says K', seconds: 13, plate: 'broadstreet', unit: 455,
    camera: [840, 646, 1.23, 812, 641, 1.33],
    actors: [cast(605, 954, 'jayden/listen', pose('jayden/point', undefined, 2.1),
      loop('jayden/talk-gesture-b', undefined, 5.2), jaydenGlance(10.1), loop('jayden/listen', undefined, 11.9)),
      left(cast(915, 960, 'mate/writing', pose('mate/look-up', undefined, 3.35), loop('mate/writing', undefined, 7.2)))],
    lines: [['mate', '“Chol-era.”', 1.4], ['mate', '“…KOL-ra?”', 0.5],
      ['jayden', 'Yeah. The C-H says K.', 0.55], ['mate', '“New rule: C-H says K.”']],
  },

  // Act 3 · The map.
  {
    title: 'The dead, one line each', seconds: 12, plate: 'snowroom', unit: 480,
    camera: [1050, 570, 1.11, 1030, 589, 1.22],
    actors: [left(cast(1455, 994, 'snow/write-map', pose('snow/the-dead-cu', 'snow/turn-look', 8.4))),
      cast(599, 993, 'jayden/listen', loop('jayden/talk-gesture-a', undefined, 4.05)),
      cast(355, 978, 'mate/listen'), cast(1725, 1005, 'craig/asleep')],
    lines: [['snow', 'Close the door. And don’t touch the water jug.'],
      ['jayden', 'What are all the little lines?', 0.65], ['snow', 'The dead. One line each.', 1.25],
      ['snow', 'And you are?']],
  },
  {
    title: 'Nobody asked about a pod', seconds: 10, plate: 'snowroom', unit: 478,
    camera: [815, 610, 1.17, 835, 645, 1.27],
    actors: [cast(599, 971, 'mate/talk-gesture', loop('mate/listen', undefined, 5.7)),
      left(cast(1110, 991, 'snow/listen')), cast(875, 1024, 'craig/asleep', pose('craig/one-eye', undefined, 6.4, 12))],
    lines: [['mate', 'I am a tourist. On a hired pod. I do not know how it works.', 3.4], ['snow', '…Right.']],
  },
  {
    title: 'Snow adds the death marks', seconds: 5.5, insert: 'map-fill',
  },
  {
    title: 'Snow’s map clusters around the pump', seconds: 5, insert: 'map-reveal',
    lines: [['jayden', 'They’re all around the pump.', 0.8], ['snow', 'Yes.']],
  },
  {
    title: 'Why aren’t the brewery men dead?', seconds: 8, plate: 'snowroom', unit: 475,
    camera: [1262, 670, 1.17, 1210, 650, 1.23],
    actors: [cast(956, 974, loop('des/peg-talk', 'des/talk-gesture-a')),
      left(cast(1485, 955, 'snow/listen', loop('snow/talk-gesture-a', undefined, 4.7))),
      cast(1670, 979, 'jayden/listen', pose('jayden/turn-around', undefined, 6.6))],
    lines: [['des', 'Well, that’s where it smells the worst, isn’t it?', 0.6],
      ['snow', 'Then why aren’t the brewery men dead?']],
  },
  {
    title: 'Clue one: the Lion Brewery', seconds: 9.5, plate: 'brewery', unit: 370,
    camera: [938, 549, 1.06, 1000, 557, 1.15],
    actors: [move(cast(670, 895, 'group/brewery-barrel'), 1190, 958, 8.5),
      cast(1310, 879, craigWatch())],
    lines: [['snow-vo', 'Seventy men, right next to the pump. Hardly a case. The brewery gives them beer, so they never touch the pump water.']],
    caption: 'CLUE ONE · The Lion Brewery',
  },
  {
    title: 'Clue two: the workhouse has its own well', seconds: 6.5, plate: 'workhouse',
    missing: ['Queue at the workhouse well'],
    lines: [['snow-vo', 'The workhouse has its own well. Five hundred people. Almost nobody sick.']],
    caption: 'CLUE TWO · The workhouse well',
  },
  {
    title: 'Or the beer’s keeping the smell out', seconds: 7, plate: 'brewery', unit: 415,
    camera: [930, 643, 1.18, 978, 642, 1.25],
    actors: [cast(760, 954, 'jayden/talk-gesture-a', loop('jayden/listen', undefined, 3), jaydenGlance(6)),
      left(cast(1150, 949, loop('des/peg-idle', 'des/think'), loop('des/peg-talk', 'des/talk-gesture-b', 3.15)))],
    lines: [['jayden', 'So it’s not the street. It’s the water.'], ['des', 'Or the beer’s keeping the smell out.']],
  },
  {
    title: 'Clue three: Craig guards the widow’s letter', seconds: 8.5, plate: 'snowroom', unit: 362,
    camera: [860, 590, 1.2, 880, 598, 1.29],
    props: [{...prop('widow-letter', 743, 472, 146, 'letter'), transform: 'rotate(-7deg) scaleY(0.38)'}],
    actors: [perch(cast(811, 526, loop('craig/lie-flat', 'craig/asleep'))),
      size(left(cast(1368, 984, pose('snow/hold-up-letter'))), 460)],
    lines: [['snow', 'Clue three. A widow. Hampstead. Miles from here. Clean air, open fields. She died of cholera last week.']],
    caption: 'CLUE THREE · The Hampstead widow',
  },
  {
    title: 'She sent for Broad Street water', seconds: 10, plate: 'hampstead-cottage',
    lines: [['jayden', 'How?', 0.4], ['snow', 'She used to live on Broad Street. She liked the taste of that pump’s water so much, she had a cart bring her some every day.']],
  },
  {
    title: 'Nobody listened at first', seconds: 13.5, plate: 'snowroom', unit: 478,
    camera: [1095, 656, 1.17, 1128, 642, 1.29],
    actors: [cast(635, 970, pose('mate/she-liked-the-taste-cu', 'mate/droop-confused')),
      cast(1005, 998, loop('des/peg-idle', 'des/listen'), pose('des/peg-off', 'des/think', 2.15),
        loop('des/talk-gesture-a', undefined, 4.05), loop('des/peg-idle', 'des/listen', 11.5)),
      left(cast(1510, 980, 'snow/listen', pose('snow/turn-look', undefined, 10.5)))],
    lines: [['mate', 'She liked the taste.', 0.9],
      ['des', 'In ’89 I found the whole town’s water leak by listening to the pipes. Made the paper.', 0.7],
      ['des', 'Nobody listened at first.', 0.9], ['snow', '…No. They don’t.']],
  },

  // Act 4 · Inside the water.
  {
    title: 'Nothing I can prove', seconds: 11, plate: 'snowroom', unit: 440,
    camera: [1105, 636, 1.2, 1190, 597, 1.4],
    actors: [left(cast(1326, 970, pose('snow/glass-to-light', undefined, 0, 14))),
      cast(771, 952, 'mate/listen', pose('mate/lean-close', undefined, 8, 12))],
    lead: 2.5, lines: [['snow', 'Under the microscope: a few specks. Nothing I can prove.']],
  },
  {
    title: 'Science beat: the glass becomes an ocean', seconds: 10, insert: 'water',
    caption: 'Vibrio cholerae. Bacteria. Not identified until 1883.',
    lead: 3.4, lines: [['jayden', 'They look like little commas.', 0.7],
      ['mate', '“Small villains. Very fast. Excellent swimmers.”']],
  },
  {
    title: 'Science beat: toxin, water and salt', seconds: 15, insert: 'gut',
    lead: 7.25, lines: [['snow-vo', 'It empties a person out. Water and salt, all of it. Well at breakfast, dead by supper.']],
  },
  {
    title: 'Is it in the jug?', seconds: 9, plate: 'snowroom', unit: 440,
    camera: [700, 581, 1.13, 680, 592, 1.24],
    actors: [perch(cast(473, 440, loop('beryl/hold-laugh', 'beryl/nervous-titter'),
      pose('beryl/whisper', undefined, 2.35, 10))),
      left(cast(1040, 956, 'snow/listen', loop('snow/talk-gesture-b', undefined, 5.4)))],
    lead: 2.5, lines: [['beryl', 'Is it in the jug?', 1.7], ['snow', 'Very possibly.']],
  },
  {
    title: 'Beryl makes room between herself and the jug', seconds: 7, plate: 'snowroom', unit: 540,
    camera: [396, 340, 1.72, 380, 352, 1.92],
    actors: [perch(move(cast(478, 440, loop('beryl/perch-idle'),
      pose('beryl/slide-away', 'beryl/hop', 1.3, 13)), 258, 440, 5.9, 1.3))],
    missing: ['Water jug on shelf'],
  },

  // Act 5 · The Board.
  {
    title: 'On the basis of a list', seconds: 11, plate: 'boardroom', unit: 365,
    camera: [1010, 654, 1.13, 1050, 666, 1.24],
    actors: [size(left(cast(1450, 985, 'chairman/seated-talk')), 487),
      cast(695, 960, pose('snow/present-map', 'snow/lay-out-list'), loop('snow/listen', undefined, 2.6),
        loop('snow/talk-gesture-b', undefined, 9.8))],
    lines: [['chairman', 'Dr Snow. You are asking this Board to disable a public pump.', 0.55],
      ['chairman', 'On the basis of… a list.', 1], ['snow', 'On the basis of where people are dying.']],
  },
  {
    title: 'One can practically taste it', seconds: 9, plate: 'boardroom', unit: 400,
    camera: [1260, 670, 1.28, 1395, 675, 1.38],
    actors: [size(left(cast(1370, 984, 'chairman/seated-talk',
      pose('chairman/seated-sniff', 'chairman/seated-talk', 5.8, 10))), 487),
      left(cast(1614, 936, loop('des/hat-nose-idle', 'des/listen'), pose('des/hat-nose-nod', 'des/nod-yes', 6.3))),
      left(cast(1790, 955, 'jayden/listen'))],
    lines: [['chairman', 'Every man of science in London knows cholera is carried on the air.', 1.1],
      ['chairman', 'One can practically taste it.']],
  },
  {
    title: 'Kief Guardian', seconds: 6, plate: 'boardroom', unit: 415,
    camera: [520, 645, 1.29, 496, 650, 1.36],
    actors: [cast(390, 940, 'mate/writing', pose('mate/draw-asterisk', 'mate/cross-out', 5.25, 10)),
      left(cast(800, 943, 'jayden/listen', loop('jayden/talk-gesture-b', undefined, 3.4)))],
    lines: [['mate', '“Kief Guardian. C-H says K.”', 0.65], ['jayden', 'Not that one.']],
  },
  {
    title: 'The Board stares at Snow', seconds: 7.5, plate: 'boardroom', unit: 324,
    camera: [990, 642, 1.1, 1010, 639, 1.16],
    actors: [cast(773, 985, loop('group/board-stare', 'chairman/seated-stare')),
      size(left(cast(1510, 989, 'snow/listen')), 465)],
    lead: 3.7, lines: [['chairman', 'Those in favour of removing the handle?']],
  },
  {
    title: 'One small wing, then two votes', seconds: 8, plate: 'boardroom-rafters', fallbackPlate: 'boardroom', unit: 400,
    camera: [703, 464, 1.21, 764, 480, 1.26],
    actors: [perch(cast(509, 246, pose('beryl/raise-wing', 'beryl/head-tilt', 0, 15),
      pose('beryl/whisper', undefined, 2.8, 10))),
      cast(900, 938, loop('member/seated-doubt', 'member/whisper'),
        pose('member/seated-raise-hand', undefined, 5.7, 9)),
      left(cast(1190, 958, loop('member/seated-doubt', 'member/whisper'),
        pose('member/seated-raise-hand', undefined, 6.9, 8)))],
    lead: 2.9, lines: [['beryl', 'Oh. Sorry. I thought it was… sorry.']],
  },
  {
    title: 'Lizzie is coming back', seconds: 3, plate: 'broadstreet', unit: 300,
    camera: [1085, 682, 1.26, 1220, 678, 1.31],
    actors: [move(cast(738, 877, 'lizzie/walk-bucket'), 922, 1021, 2.9, 0, 370)],
  },
  {
    title: 'Remove the handle. For now.', seconds: 6.5, plate: 'boardroom-window', fallbackPlate: 'boardroom', unit: 375,
    camera: [700, 637, 1.26, 775, 636, 1.29],
    actors: [left(cast(575, 938, pose('jayden/oh-no-window', 'jayden/hands-on-head', 0, 10))),
      left(cast(1110, 957, pose('chairman/seated-sigh', 'chairman/seated-talk', 2.6, 10)))],
    lines: [['jayden', 'Oh no. Oh no, no, no.', 0.75], ['chairman', '…Very well. Remove the handle. For now.']],
  },
  {
    title: 'Des hands over the right spanner', seconds: 4.5, plate: 'broadstreet', unit: 400,
    plateChange: {at: 3.2, name: 'broadstreet-nohandle'},
    camera: [1390, 652, 1.23, 1405, 658, 1.36],
    actors: [left(cast(1710, 967, loop('des/listen'), pose('des/hand-spanner', 'des/point', 0.9, 11))),
      left(cast(1455, 996, pose('workman/take-spanner', undefined, 0, 7),
        pose('workman/unscrew-handle', undefined, 1.8, 6)))],
  },
  {
    title: '8 September: Lizzie finds an empty socket', seconds: 6.5, plate: 'broadstreet-nohandle', unit: 465,
    camera: [1260, 703, 1.12, 1230, 688, 1.18],
    actors: [
      move(left(cast(1495, 1030, pose('lizzie/empty-pump', undefined, 0, 8),
        loop('lizzie/walk-bucket', undefined, 3.3))), 935, 1060, 6.4, 3.3, 465),
      cast(818, 949, loop('jayden/listen'), pose('jayden/breathe-out', 'jayden/grin-nod', 4.9, 10)),
    ],
    lead: 5.1, lines: [['jayden', 'Bro.']], caption: '8 September 1854. The handle comes off.',
  },
  {
    title: 'Craig pockets the little iron pin', seconds: 3, plate: 'pump-closeup-nohandle', fallbackPlate: 'broadstreet-nohandle', unit: 420,
    camera: [1440, 839, 1.52, 1460, 838, 1.63],
    actors: [cast(1420, 979, pose('craig/pick-up-pin', 'craig/sniff', 0, 13))],
    props: [prop('pump-pin', 1495, 962, 42)],
  },
  {
    title: 'The policeman at number 40 has just fallen ill', seconds: 8, plate: 'number-40', fallbackPlate: 'broadstreet-nohandle',
    unit: 345, camera: [1610, 680, 1.28, 1660, 685, 1.37],
    actors: [cast(1693, 897, pose('policeman/cough-doorway', undefined, 0, 12)),
      cast(1538, 936, craigWatch())],
    caption: 'The outbreak was already slowing. But the man at number 40 had just fallen ill. Without the handle off, it could have started again.',
  },

  // Act 6 · The handle goes back on.
  {
    title: 'An atmosphere of a peculiar character', seconds: 11.5, plate: 'committee-room', fallbackPlate: 'boardroom', unit: 435,
    camera: [1110, 654, 1.14, 1160, 646, 1.26],
    actors: [left(cast(1265, 941, loop('official/read-report', 'member/whisper'),
      pose('official/wait-applause', 'official/read-report', 8.1, 12))),
      left(cast(1550, 934, 'snow/listen')), perch(cast(918, 713, 'beryl/perch-idle',
        pose('beryl/thank-you', 'beryl/talk', 9.65, 9), pose('beryl/shrink', 'beryl/mortified', 11, 12)))],
    lines: [['official', 'After careful study…', 1.65],
      ['official', '…we find the outbreak was caused by… an atmosphere of a peculiar character.', 1.35],
      ['beryl', 'Thank you.']],
  },
  {
    title: 'The smell, in whispers', seconds: 3.75, plate: 'committee-room', fallbackPlate: 'boardroom', unit: 425,
    camera: [562, 654, 1.28, 565, 649, 1.37],
    actors: [left(cast(725, 926, pose('mate/whisper', 'mate/lean-close', 0, 10))),
      cast(458, 955, loop('des/peg-idle', 'des/listen'), loop('des/peg-talk', 'des/talk-gesture-a', 2.15))],
    lines: [['mate', 'The smell.', 0.9], ['des', 'The smell.']],
  },
  {
    title: 'The handle goes back on', seconds: 5.5, plate: 'broadstreet-nohandle', unit: 365,
    plateChange: {at: 4.3, name: 'broadstreet'},
    camera: [1205, 637, 1.08, 1250, 650, 1.17],
    actors: [{...left(cast(1444, 1008, pose('workman/screw-on', undefined, 0, 11))), until: 4.3},
      cast(578, 936, 'snow/watch-quietly'), cast(410, 952, 'jayden/listen')],
    lead: 3.6, lines: [['jayden', 'They put it back?']],
  },
  {
    title: 'The thing they need', seconds: 6.75, plate: 'broadstreet', unit: 425,
    camera: [595, 661, 1.28, 624, 650, 1.35],
    actors: [left(cast(765, 945, 'snow/talk-gesture-b')), cast(450, 963, 'jayden/listen')],
    lines: [['snow', 'People don’t like being told the thing they need is the thing that’s killing them.']],
  },
  {title: 'Months later', seconds: 2, card: ['MONTHS LATER']},
  {
    title: 'Whitehead returns to Snow’s door', seconds: 19, plate: 'snow-front-door', fallbackPlate: 'broadstreet', unit: 390,
    camera: [600, 650, 1.25, 575, 644, 1.36],
    actors: [move(left(cast(825, 968, pose('whitehead/arrive-breathless', undefined, 0, 5),
      loop('whitehead/talk-earnest', undefined, 1.8))), 646, 956, 1.6),
      cast(252, 915, 'snow/listen')],
    lead: 1.5,
    lines: [['whitehead', 'I set out to prove you wrong. I went to every house again.', 0.5],
      ['whitehead', 'Number forty. A baby. The first one to fall ill.', 0.35],
      ['whitehead', 'Her mother washed the nappies and tipped the water into the cesspit by the front step.', 0.45],
      ['whitehead', 'It’s three feet from the well. The bricks are cracked.']],
  },
  {
    title: 'Craig sat on that drain the first morning', seconds: 6.5, plate: 'snowroom', unit: 400,
    camera: [1413, 670, 1.26, 1450, 682, 1.36],
    actors: [cast(1516, 984, craigWatch()), left(cast(1715, 962, 'jayden/listen', jaydenGlance(3.1))),
      cast(1128, 946, pose('snow/turn-look'))],
    lead: 3.2, lines: [['jayden', 'He sat on that drain the first morning.']],
  },
  {
    title: 'Science beat: the cracked bricks', seconds: 10, insert: 'seep',
  },
  {
    title: 'You were right', seconds: 3.5, plate: 'snow-front-door', fallbackPlate: 'broadstreet', unit: 470,
    camera: [576, 653, 1.27, 555, 640, 1.4],
    actors: [left(cast(646, 956, pose('whitehead/you-were-right-cu', 'whitehead/hat-to-chest', 0, 10))),
      cast(252, 915, 'snow/listen')],
    lead: 1.35, lines: [['whitehead', 'You were right.']],
  },
  {
    title: 'Felt like it was the smell', seconds: 9.5, plate: 'broadstreet', unit: 420,
    camera: [649, 650, 1.2, 662, 645, 1.34],
    actors: [cast(499, 962, loop('des/peg-idle', 'des/listen'), pose('des/peg-off', 'des/think', 0.8, 12),
      pose('des/felt-like-the-smell-cu', 'des/nod-yes', 7.1, 13)),
      left(cast(886, 958, 'mate/listen', pose('mate/look-up', undefined, 5.65, 11)))],
    lead: 2.35,
    lines: [['des', '…It wasn’t the smell, was it.', 0.65], ['mate', 'No, Desmond.', 1.5],
      ['des', 'Felt like it was the smell.']],
  },

  // Act 7 · The stink.
  {
    title: 'The Great Stink', seconds: 6.5, plate: 'thames-great-stink',
    caption: 'In 1858, London stank so badly that Parliament built new sewers to get rid of the smell.',
  },
  {
    title: 'New sewers carry the waste away', seconds: 7, plate: 'sewers', unit: 485,
    camera: [829, 581, 1.08, 904, 578, 1.17],
    actors: [cast(970, 945, 'group/sewer-dig')],
    caption: 'The sewers carried the waste away from the drinking water. Cholera stopped coming back to the parts of London they reached.',
  },
  {
    title: 'The brochure had a lot of rivers', seconds: 8.5, plate: 'thames-riverbank', unit: 416,
    actors: [cast(830, 950, 'mate/listen', pose('mate/droop-confused', undefined, 4.2)),
      cast(530, 984, craigWatch())],
    lines: [['mate', 'All this water. And they made it poison. At home we would…', 0.95],
      ['mate', '…The brochure had a lot of rivers.']],
  },
  {
    title: 'Snow’s map outlives him', seconds: 8, insert: 'map-legacy',
    caption: 'John Snow died in 1858, before anyone admitted he was right. Today he’s called the father of epidemiology: the science of tracking where disease comes from.',
  },

  // Tag and after-credits stinger.
  {
    title: 'A new piece for the tin', seconds: 4.5, plate: 'pod-interior', fallbackPlate: 'shed', unit: 500,
    camera: [545, 600, 1.29, 550, 623, 1.38],
    props: [prop('mint-tin-open', 514, 860, 124), prop('pump-pin', 558, 891, 31)],
    actors: [left(cast(702, 955, pose('craig/pick-up-pin', 'craig/tin-brush', 0, 8),
      loop('craig/talk', undefined, 1.95)))],
    lead: 1.95, lines: [['craig', 'Should’ve kept the handle.']],
  },
  {
    title: 'Humans put the handle back', seconds: 12.5, plate: 'pod-interior', fallbackPlate: 'shed', unit: 430,
    camera: [870, 650, 1.16, 855, 646, 1.24],
    actors: [cast(808, 958, 'mate/writing', pose('mate/turn-page', undefined, 5.5, 11),
      loop('mate/writing', undefined, 6.1)), left(cast(1110, 947, 'des/listen'))],
    lines: [['mate', '“Report, entry two. A man drew a map and found the killer. Humans put the handle back.”', 0.95],
      ['mate', '“Then they built a whole new city underneath, to get rid of a smell. It worked anyway.”']],
  },
  {
    title: 'Recommendation: more research needed', seconds: 5.5, plate: 'pod-interior', fallbackPlate: 'shed',
    unit: 460, camera: [805, 640, 1.24, 808, 622, 1.42],
    actors: [cast(801, 937, pose('mate/pen-hovers', undefined, 0, 11),
      pose('mate/cross-out', undefined, 2.7, 10), loop('mate/writing', undefined, 3.9))],
    lead: 3.2, lines: [['mate', '“More research needed.”']],
  },
  {
    title: 'Righto. Next one.', seconds: 4, plate: 'pod-interior', fallbackPlate: 'shed', unit: 385,
    camera: [1205, 622, 1.15, 1270, 627, 1.24],
    actors: [cast(1191, 865, pose('des/sniff-decide', 'des/think', 0, 10),
      loop('des/talk-gesture-a', undefined, 1.85), pose('des/fine-tune', undefined, 3.1, 7))],
    lead: 1.85, lines: [['des', 'Righto. Next one.']],
  },
  {
    title: 'Someone comes out of the pod', seconds: 8.5, plate: 'gumbowie', unit: 382,
    camera: [1315, 630, 1.25, 1245, 651, 1.29],
    actors: [
      move(left(cast(1395, 743, pose('mary/step-out', 'nurse/escort', 0, 8),
        loop('mary/idle-pot', 'nurse/escort', 2.7))), 1130, 945, 2.6, 0, 382),
      cast(833, 938, 'des/listen', loop('des/talk-gesture-a', undefined, 5.6)),
    ],
    missing: ['Open pod door facing Gumbowie'],
    lead: 2.5,
    lines: [['mary', 'I was told there’s a dinner wants cooking.', 0.65],
      ['des', 'Bowls club’s got a function Saturday!']],
  },
  {
    title: 'Jayden clocks the pot', seconds: 3.75, plate: 'gumbowie', unit: 331,
    camera: [1220, 644, 1.25, 1175, 634, 1.3],
    actors: [left(cast(1215, 946, pose('mary/idle-pot', 'nurse/escort'))),
      cast(859, 943, 'jayden/listen', jaydenGlance(2.1))],
    caption: 'Next time: the cook who never got sick.',
  },
  {
    title: 'The koala in the empty Board room', seconds: 3, plate: 'boardroom', koala: true,
    camera: [468, 504, 1.7, 667, 542, 1.12],
  },
  {title: 'End credits', seconds: 3, card: ['GERM WARS', 'Des & Mate']},
  {
    title: 'After the credits: how far is the septic from the tank?', seconds: 7.5, plate: 'gumbowie-tap-septic', fallbackPlate: 'yard-verandah', unit: 409,
    camera: [1160, 661, 1.15, 1120, 651, 1.26],
    actors: [cast(1137, 959, pose('jayden/glass-backaway', 'jayden/realisation', 0, 11),
      loop('jayden/talk-gesture-b', undefined, 4.05))],
    props: [prop('water-glass', 1239, 752, 91)],
    lead: 4.1, lines: [['jayden', '…Des, how far’s the septic from the tank?']],
  },
  {
    title: 'Des is underneath the house', seconds: 2.5, plate: 'under-house', fallbackPlate: 'under-shed', unit: 328,
    camera: [952, 706, 1.16, 980, 703, 1.27],
    actors: [cast(1075, 930, 'des/oil-hinge')],
  },
  {
    title: 'Jayden puts the glass down and backs away', seconds: 4, plate: 'gumbowie-tap-septic', fallbackPlate: 'yard-verandah',
    unit: 390, camera: [1134, 676, 1.15, 1127, 675, 1.25],
    actors: [move(cast(1106, 953, pose('jayden/glass-backaway', 'jayden/realisation', 0, 9),
      loop('jayden/walk', undefined, 1.4)), 935, 941, 3.9, 1.4)],
    props: [prop('water-glass', 1239, 752, 91)],
  },
  {title: 'Cut to black', seconds: 1},
];
