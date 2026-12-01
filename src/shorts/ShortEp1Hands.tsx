import {makeShort} from './kit';
import {Blade, Blood, Skin, Wash} from './science';

export const ShortEp1Hands = makeShort({
  hook: 'Doctors in 1847 had THIS on their hands.',
  accent: '#dec0ff',
  opening: {seconds: 2, plate: 'micro-fingertip-ridges', focus: 930, insert: Skin},
  shots: [
    {seconds: 5, plate: 'morgue', focus: 1340, actor: {name: 'kolletschka/nick-cu', unit: 1010, top: 240},
      caption: "A student's scalpel slips. It nicks the doctor's finger."},
    {seconds: 6, plate: 'micro-scalpel-cliff', focus: 860, insert: Blade,
      caption: 'Streptococcus. Bacteria that can form chains. Nobody in the ward knew they were there.'},
    {seconds: 5, plate: 'stairwell-up', focus: 950, actor: {name: 'student/wipe-coat', unit: 1500, top: 340},
      caption: 'Students went from handling bodies in the morgue to examining mothers upstairs.'},
    {seconds: 5, plate: 'micro-fingertip-ridges', focus: 1100, move: -45, insert: Skin,
      speaker: 'Jayden', caption: 'Are they… holding hands?'},
    {seconds: 6, plate: 'micro-bloodstream', focus: 970, insert: Blood,
      caption: 'Through wounds left by childbirth, the bacteria can get into the blood and multiply.'},
    {seconds: 5, plate: 'ward-door-basin-dawn', focus: 605, actor: {name: 'student/scrub-basin', unit: 1400, top: 365},
      caption: 'Semmelweis makes them scrub with chlorinated lime.'},
    {seconds: 6, plate: 'micro-chlorine-flood', focus: 1170, move: -53, insert: Wash,
      speaker: 'Mate', caption: 'He chose it for the smell. It works for a reason he cannot see.'},
    {seconds: 5, plate: 'ward-board-closeup', focus: 1000, detail: '1 in 10\n↓\n1 in 100',
      caption: 'The death rate fell from about one mother in ten to about one in a hundred.'},
  ],
});
