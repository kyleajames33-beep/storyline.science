import {makeShort} from './kit';

export const ShortEp2Taste = makeShort({
  hook: "She died miles from the outbreak. Here's why.",
  accent: '#cfe69b',
  opening: {seconds: 2, plate: 'snowroom', focus: 930, prop: {file: 'letter', width: 660, top: 350, rotate: -8}},
  shots: [
    {seconds: 5, plate: 'broadstreet', focus: 1250,
      caption: 'London, 1854. Most cholera deaths nearby clustered around the Broad Street pump.'},
    {seconds: 5, plate: 'snowroom', focus: 960, actor: {name: 'snow/hold-up-letter', unit: 1750, top: 250},
      speaker: 'Snow', caption: 'A widow. Hampstead. Miles from here. Clean air, open fields.'},
    {seconds: 5, plate: 'snowroom', focus: 830, move: 62, soften: true,
      prop: {file: 'letter', width: 805, top: 290, rotate: -8},
      speaker: 'Snow', caption: 'She died of cholera last week.'},
    {seconds: 4, plate: 'snowroom', focus: 1480, actor: {name: 'jayden/realisation', unit: 1790, top: 255},
      speaker: 'Jayden', caption: 'How?'},
    {seconds: 6, plate: 'broadstreet', focus: 1270, move: -55,
      speaker: 'Snow', caption: "She used to live on Broad Street. She liked the taste of that pump's water so much…"},
    {seconds: 6, plate: 'snowroom', focus: 1040, actor: {name: 'snow/talk-gesture-a', unit: 1760, top: 270},
      speaker: 'Snow', caption: '…she had a cart bring her some every day.'},
    {seconds: 5, plate: 'snowroom', focus: 710, actor: {name: 'mate/pen-hovers-cu', unit: 845, top: 250},
      speaker: 'Mate', caption: 'She liked the taste.'},
    {seconds: 7, plate: 'broadstreet-glow', focus: 1320, move: -65,
      caption: "The widow lived well outside the outbreak. Her drinking water came from the middle of it."},
  ],
});
