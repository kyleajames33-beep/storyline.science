import {makeShort} from './kit';

export const ShortEp1Manners = makeShort({
  hook: "I'd want a bit of a rinse first. Just out of manners.",
  accent: '#f2bb79',
  opening: {
    seconds: 2, plate: 'morgue-door-hinge-closeup', focus: 970,
    actor: {name: 'des/double-take-cu', unit: 875, top: 135},
  },
  shots: [
    {seconds: 5, plate: 'morgue', focus: 850, actor: {name: 'kolletschka/teach', unit: 1430, top: 285},
      caption: 'Vienna, 1847. Jakob Kolletschka is teaching students in the morgue.'},
    {seconds: 6, plate: 'morgue', focus: 1170, actor: {name: 'kolletschka/nick-cu', unit: 1000, top: 250},
      speaker: 'Kolletschka', caption: 'Occupational hazard. Carry on.'},
    {seconds: 5, plate: 'morgue-reverse', focus: 1030, actor: {name: 'beryl/cackle', unit: 3450, top: 270, hold: 12},
      caption: '[Beryl cackles. The room goes quiet.]'},
    {seconds: 4, plate: 'morgue-reverse', focus: 1130, actor: {name: 'beryl/mortified-cu', unit: 3800, top: 265},
      speaker: 'Beryl', caption: "I'm going to wait outside."},
    {seconds: 6, plate: 'morgue-door-hinge-closeup', focus: 1200, actor: {name: 'semmelweis/grief-cu', unit: 1070, top: 240},
      speaker: 'Semmelweis', caption: 'Jakob is dead. Fever. The same fever as the mothers.'},
    {seconds: 5, plate: 'stairwell-up', focus: 960, actor: {name: 'student/wipe-coat', unit: 1500, top: 330},
      caption: 'The students wipe their hands on their coats and go straight up to the ward.'},
    {seconds: 6, plate: 'morgue-door-hinge-closeup', focus: 845, actor: {name: 'des/double-take-cu', unit: 1050, top: 230},
      speaker: 'Des', caption: "I'd want a bit of a rinse first. Just out of manners."},
    {seconds: 8, plate: 'morgue', focus: 1120, actor: {name: 'semmelweis/realisation-cu', unit: 1120, top: 250},
      speaker: 'Semmelweis', caption: 'Something from the bodies. Particles. On our hands. Jakob got it from a blade. The mothers get it from us.'},
  ],
});
