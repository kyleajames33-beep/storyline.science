import {makeShort} from './kit';

export const ShortEp1LockedUp = makeShort({
  hook: 'They locked him up for telling doctors to wash their hands.',
  accent: '#f2bb79',
  opening: {seconds: 2, plate: 'gates', focus: 960},
  shots: [
    {seconds: 6, plate: 'ward-door-basin-dawn', focus: 670, actor: {name: 'semmelweis/hang-sign', unit: 1380, top: 300, x: 445},
      caption: 'Semmelweis puts a basin of chlorinated lime by the Clinic 1 door.'},
    {seconds: 5, plate: 'ward-board-closeup', focus: 1000, detail: '1 in 10\n↓\n1 in 100',
      caption: 'Deaths among mothers fell from about one in ten to about one in a hundred.'},
    {seconds: 7, plate: 'grandroom-reverse', focus: 950, actor: {name: 'senior/talk-smug', unit: 1900, top: 265},
      speaker: 'Senior physician', caption: "You're telling us that we, the physicians, are the cause? That a gentleman's hands are unclean?"},
    {seconds: 5, plate: 'grandroom', focus: 1120, actor: {name: 'semmelweis/present-numbers', unit: 1460, top: 300, x: 465},
      speaker: 'Semmelweis', caption: "I'm telling you to wash them."},
    {seconds: 5, plate: 'study-letters', focus: 1110, actor: {name: 'semmelweis/angry-letter', unit: 1550, top: 410},
      caption: 'He leaves Vienna. He writes letter after letter, each angrier than the last.'},
    {seconds: 6, plate: 'gates-lock-closeup', focus: 1020, move: -36,
      caption: 'In 1865, he was committed to an asylum.'},
    {seconds: 5, plate: 'gates', focus: 960, move: -25,
      caption: 'Two weeks later, he died of an infected wound.'},
    {seconds: 6, plate: 'ward-bedside-morning', focus: 830, actor: {name: 'anna/baby-rock', unit: 1530, top: 450},
      caption: 'Within decades, germ theory explained why washing hands had saved so many lives.'},
  ],
});
