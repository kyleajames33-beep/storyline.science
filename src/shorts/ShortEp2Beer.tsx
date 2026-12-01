import {makeShort} from './kit';

export const ShortEp2Beer = makeShort({
  hook: 'In 1854, the safest place on this street was the brewery.',
  accent: '#cfe69b',
  opening: {seconds: 2, plate: 'brewery', focus: 690},
  shots: [
    {seconds: 5, plate: 'broadstreet', focus: 1270,
      caption: 'Cholera was killing people around Broad Street in London.'},
    {seconds: 6, plate: 'snowroom', focus: 980, actor: {name: 'snow/write-map', unit: 1660, top: 320},
      caption: 'Doctor John Snow marked each death on a map. They clustered around one pump.'},
    {seconds: 5, plate: 'brewery', focus: 560, move: 80,
      speaker: 'Snow', caption: "Then why aren't the brewery men dead?"},
    {seconds: 6, plate: 'brewery', focus: 1100, move: -70, actor: {name: 'craig/one-eye', unit: 2220, top: 775},
      speaker: 'Snow', caption: 'Seventy men, right next to the pump. Hardly a case.'},
    {seconds: 6, plate: 'brewery', focus: 425, move: -55,
      speaker: 'Snow', caption: 'The brewery gives them beer, so they never touch the pump water.'},
    {seconds: 6, plate: 'snowroom', focus: 880, actor: {name: 'snow/glass-to-light', unit: 1610, top: 285},
      speaker: 'Snow', caption: 'The workhouse has its own well. Five hundred people. Almost nobody sick.'},
    {seconds: 5, plate: 'broadstreet', focus: 1260, actor: {name: 'jayden/realisation', unit: 2550, top: 180},
      speaker: 'Jayden', caption: "So it's not the street. It's the water."},
    {seconds: 5, plate: 'broadstreet-glow', focus: 1310, move: -55,
      caption: 'Same neighbourhood. Different drinks. The pump was the clue.'},
  ],
});
