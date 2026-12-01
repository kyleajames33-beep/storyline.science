import {makeShort} from './kit';
import {Gut, Water} from './science';

export const ShortEp2Cholera = makeShort({
  hook: 'This bacterium can kill you by lunchtime.',
  accent: '#cfe69b',
  opening: {seconds: 2, plate: 'broadstreet-glow', focus: 1270, insert: Water},
  shots: [
    {seconds: 5, plate: 'snowroom', focus: 1070, actor: {name: 'snow/glass-to-light', unit: 1640, top: 240},
      speaker: 'Snow', caption: 'Under the microscope: a few specks. Nothing I can prove.'},
    {seconds: 6, plate: 'broadstreet-glow', focus: 1250, insert: Water,
      caption: 'Vibrio cholerae. The bacteria that cause cholera can be there even when the water looks clear.'},
    {seconds: 5, plate: 'snowroom', focus: 880, actor: {name: 'mate/pen-hovers-cu', unit: 845, top: 260},
      speaker: 'Mate', caption: 'Small villains. Very fast. Excellent swimmers.'},
    {seconds: 6, plate: 'broadstreet-glow', focus: 1310, insert: Gut,
      caption: 'Swallow the bacteria and they can reach your gut. There, they release a toxin.'},
    {seconds: 6, plate: 'broadstreet', focus: 1290, insert: Gut,
      caption: 'The toxin makes the gut release water and salts. Severe diarrhoea can drain the body fast.'},
    {seconds: 6, plate: 'snowroom', focus: 930, actor: {name: 'snow/watch-quietly', unit: 1780, top: 230},
      speaker: 'Snow', caption: 'It empties a person out. Water and salt, all of it. Well at breakfast, dead by supper.'},
    {seconds: 5, plate: 'snowroom', focus: 710, actor: {name: 'beryl/mortified-cu', unit: 3670, top: 290},
      speaker: 'Beryl', caption: 'Is it in the jug?'},
    {seconds: 5, plate: 'broadstreet-glow', focus: 1260, move: 45,
      speaker: 'Snow', caption: 'Very possibly.'},
  ],
});
