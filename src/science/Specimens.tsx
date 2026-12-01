import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Dust, Grain} from '../brand/Paint';
import {F, loadFonts} from '../brand/fonts';
import {Antibody, Cholera, Pox, RedCell, Strep, WBC} from './Rigs';

loadFonts();

export const specimens = [
  {id: 'RigStrep', label: 'Streptococcus', tint: '#6c325a',
    draw: (f: number) => <Strep x={570} y={480} s={2.2} angle={-7} f={f} />},
  {id: 'RigVibrio', label: 'Vibrio cholerae', tint: '#455347',
    draw: (f: number) => <Cholera x={1050 + Math.sin(f / 28) * 200} y={490 + Math.sin(f / 15) * 70} angle={Math.cos(f / 15) * 20} s={4.6} f={f} />},
  {id: 'RigCowpox', label: 'Cowpox', tint: '#79483b',
    draw: (f: number) => <Pox x={960} y={485} s={5.5} f={f} a={Math.sin(f / 18) * 9} />},
  {id: 'RigSmallpox', label: 'Smallpox', tint: '#683346',
    draw: (f: number) => <Pox x={960} y={485} s={5.5} f={f} a={Math.sin(f / 18) * 9} evil />},
  {id: 'RigWhiteCell', label: 'White blood cell', tint: '#593c60',
    draw: (f: number) => <WBC x={960} y={485} s={2.55} f={f} look={Math.sin(f / 17) * 9} />},
  {id: 'RigAntibody', label: 'Antibody', tint: '#544139',
    draw: (f: number) => <Antibody x={960} y={470 + Math.sin(f / 14) * 22} s={9} a={Math.sin(f / 18) * 14} />},
  {id: 'RigRedCells', label: 'Red blood cells', tint: '#702e3d',
    draw: (f: number) => <>{[0, 1, 2].map((i) => <RedCell key={i} x={475 + i * 475 + Math.sin(f / 32 + i) * 60}
      y={490 + (i % 2) * 50} s={i === 1 ? 3.25 : 1.85} f={f} phase={i * 42} angle={i * 31 - 25} />)}</>},
];

export const Specimen: React.FC<{id: string; transparent?: boolean}> = ({id, transparent = false}) => {
  const f = useCurrentFrame();
  const {draw, tint, label} = specimens.find((specimen) => specimen.id === id) ?? specimens[0];
  return (
    <AbsoluteFill style={{background: transparent ? undefined : `radial-gradient(ellipse at 49% 39%, ${tint}, #221725 70%, #120e17)`}}>
      {!transparent && <Dust frame={f} />}
      <svg width={1920} height={1080} style={{position: 'absolute', filter: transparent ? undefined : 'drop-shadow(0 12px 23px #12081190)'}}>
        {draw(f)}
      </svg>
      {!transparent && <>
        <Grain opacity={0.45} />
        <div style={{position: 'absolute', top: 830, width: '100%', textAlign: 'center', fontFamily: F.hand, fontSize: 65, color: '#fbe5c8'}}>{label}</div>
      </>}
    </AbsoluteFill>
  );
};
