import {makeShort} from './kit';

export const ShortEp2Handle = makeShort({
  hook: 'He stopped an epidemic. Then they undid it.',
  accent: '#cfe69b',
  opening: {seconds: 2, plate: 'broadstreet', focus: 1250},
  shots: [
    {seconds: 5, plate: 'boardroom', focus: 1000, actor: {name: 'snow/lay-out-list', unit: 1530, top: 250},
      caption: 'John Snow asks the parish board to disable the Broad Street pump.'},
    {seconds: 5, plate: 'boardroom', focus: 1060, actor: {name: 'chairman/seated-talk', unit: 1530, top: 340},
      speaker: 'Chairman', caption: 'Very well. Remove the handle. For now.'},
    {seconds: 5, plate: 'broadstreet-nohandle', focus: 1280, move: -55,
      caption: '8 September 1854. The handle comes off.'},
    {seconds: 5, plate: 'broadstreet-nohandle', focus: 1300, actor: {name: 'lizzie/empty-pump', unit: 1460, top: 760, x: 260},
      caption: 'Cases were already falling. Taking the handle off kept people from drawing that water.'},
    {seconds: 6, plate: 'boardroom', focus: 930, move: 60,
      speaker: 'Official', caption: 'We find the outbreak was caused by… an atmosphere of a peculiar character.'},
    {seconds: 5, plate: 'broadstreet', focus: 1320, move: -55,
      speaker: 'Jayden', caption: 'They put it back?'},
    {seconds: 6, plate: 'broadstreet', focus: 1500, actor: {name: 'snow/watch-quietly', unit: 2500, top: 285},
      speaker: 'Snow', caption: "People don't like being told the thing they need is the thing that's killing them."},
    {seconds: 6, plate: 'snowroom', focus: 1090, actor: {name: 'whitehead/hat-to-chest', unit: 2420, top: 270},
      caption: "Months later, a man who set out to disprove Snow found the clue he'd missed."},
  ],
});
