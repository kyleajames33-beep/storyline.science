import {makeShort} from './kit';

export const ShortEp1Doors = makeShort({
  hook: 'Why women gave birth in the street instead of this hospital.',
  accent: '#f2bb79',
  opening: {seconds: 2, plate: 'hospital-exterior-night', focus: 1100},
  shots: [
    {seconds: 5, plate: 'corridor', focus: 530, actor: {name: 'anna/beg-cu', unit: 1050, top: 205},
      speaker: 'Anna', caption: 'Not that one. Please. The other one.'},
    {seconds: 6, plate: 'corridor', focus: 510, move: 74,
      detail: 'Door 1\nThe doctors', caption: 'Vienna General Hospital, 1847. Two clinics. Two very different odds.'},
    {seconds: 6, plate: 'ward', focus: 875, actor: {name: 'semmelweis/ledger-read', unit: 1550, top: 260},
      speaker: 'Semmelweis', caption: 'In Clinic 1, one mother in ten dies of childbed fever. Some months, worse.'},
    {seconds: 5, plate: 'corridor', focus: 1230, move: -25, detailTop: 700, detail: 'Door 2\nThe midwives',
      speaker: 'Semmelweis', caption: 'Next door, where the midwives work, far fewer.'},
    {seconds: 5, plate: 'ward-window-desk-night', focus: 1200, actor: {name: 'semmelweis/realisation-cu', unit: 1050, top: 250},
      speaker: 'Semmelweis', caption: 'Same hospital. Same city. Same mothers.'},
    {seconds: 6, plate: 'ward-reverse-night', focus: 1040, actor: {name: 'priest/bell-walk', unit: 1080, top: 345},
      caption: 'He sent the priest with the bell a different way. Was fear doing it?'},
    {seconds: 5, plate: 'ward-bedside-night', focus: 1230, actor: {name: 'anna/fever-cu', unit: 1170, top: 390},
      speaker: 'Semmelweis', caption: 'And they still died.'},
    {seconds: 5, plate: 'corridor-brass-closeup', focus: 925, move: -50,
      caption: 'The clue was where the doctors had been before they walked through that door.'},
  ],
});
