import React from 'react';
import {brush, closed, P} from './ink';
import {rnd} from './CraigV2';

// Des Pickering: lanky, weathered, sincere outback bloke. Front view. Target: docs/concepts/des-2d.png (left figure).
// Feet at y = 0, about 975 units tall. Solid top, skinny legs, big nose, bushy moustache, weathered hat.
const INK = '#3A2214';
const C = {
  skin: '#E29A62', skinShade: '#BE7744', skinHi: '#F2B27E', nose: '#E28A62', noseHi: '#F2A57C',
  hair: '#8F877B', hairShade: '#655D53', hairHi: '#B9B1A4',
  tache: '#7E5C3E', tacheShade: '#5A3E28', tacheHi: '#A98560',
  shirt: '#5E6B8C', shirtShade: '#4A5674', shirtHi: '#7886A6', button: '#B98A4E',
  belt: '#5A3720', buckle: '#C8B07A', shorts: '#C8A46A', shortsShade: '#A6844E',
  sock: '#9C978C', sockShade: '#79746A', boot: '#94602F', bootShade: '#6E4420', bootDark: '#4E2E16', sole: '#3E2A1A',
  hat: '#C89A46', hatShade: '#A4762E', hatStain: '#8E6428', band: '#5A3A20',
  rim: '#F3C35A',
};

const Shape: React.FC<{pts: P[]; fill: string; ink?: number; per?: number}> = ({pts, fill, ink = 4, per = 8}) => (
  <path d={closed(pts, per)} fill={fill} stroke={INK} strokeWidth={ink} strokeLinejoin="round" />
);
const Inside: React.FC<{id: string; pts: P[]; children: React.ReactNode; per?: number}> = ({id, pts, children, per = 8}) => (
  <g>
    <clipPath id={id}><path d={closed(pts, per)} /></clipPath>
    <g clipPath={`url(#${id})`}>{children}</g>
  </g>
);
const mirror = (pts: P[]): P[] => pts.map(([x, y]) => [-x, y] as P).reverse();

export const DesV1: React.FC = () => {
  const SHIRT: P[] = [
    [-34, -742], [-96, -722], [-136, -696], [-160, -650], [-170, -604], [-118, -594], [-112, -630],
    [-104, -560], [-100, -510], [0, -506], [100, -510], [104, -560], [112, -630], [118, -594],
    [170, -604], [160, -650], [136, -696], [96, -722], [34, -742],
  ];
  const SHORTS: P[] = [[-98, -500], [98, -500], [100, -440], [96, -378], [10, -374], [0, -416], [-10, -374], [-96, -378], [-100, -440]];
  const FACE: P[] = [[-54, -884], [-40, -914], [0, -922], [42, -914], [56, -884], [58, -832], [50, -786], [34, -746], [8, -728], [-14, -730], [-36, -748], [-50, -788], [-58, -834]];

  return (
    <g>
      <defs>
        <filter id="dGrain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves={2} seed={8} />
          <feColorMatrix values="0 0 0 0 0.3  0 0 0 0 0.16  0 0 0 0 0.06  0 0 0 0.9 -0.3" />
        </filter>
      </defs>
      <ellipse cx={0} cy={0} rx={220} ry={18} fill="#8A5A3A" opacity={0.35} />

      {/* skinny legs with knobbly knees */}
      {[-1, 1].map((s, k) => (
        <g key={k}>
          <path d={brush([[s * 52, -380], [s * 46, -300], [s * 44, -230], [s * 46, -160]], 38, {taper: 0.2, bias: 0.3, seed: 10 + k})} fill={INK} />
          <path d={brush([[s * 52, -380], [s * 46, -300], [s * 44, -230], [s * 46, -160]], 31, {taper: 0.2, bias: 0.3, seed: 10 + k})} fill={C.skin} />
          <path d={brush([[s * 58, -378], [s * 54, -300], [s * 52, -230], [s * 54, -162]], 10, {taper: 0.4, seed: 12 + k})} fill={C.skinShade} opacity={k ? 0.9 : 0.5} />
          {/* knee */}
          <path d={brush([[s * 34, -312], [s * 46, -318], [s * 58, -310]], 3, {taper: 0.7, seed: 13 + k})} fill={C.skinShade} />
          <path d={brush([[s * 36, -304], [s * 46, -298], [s * 54, -304]], 2.6, {taper: 0.7, seed: 14 + k})} fill={C.skinShade} />
          {/* leg hair */}
          {Array.from({length: 6}).map((_, j) => (
            <path key={j} d={brush([[s * (36 + rnd(j, 15 + k) * 18), -360 + j * 30], [s * (38 + rnd(j, 15 + k) * 18), -352 + j * 30]], 1.6, {seed: 16 + j})} fill={C.skinShade} />
          ))}
          <path d={brush([[s * -0 + (k ? 0 : -66), -370], [k ? 0 : -62, -280], [k ? 0 : -60, -170]], 5, {taper: 0.7, seed: 20})} fill={C.rim} opacity={k ? 0 : 0.8} />
        </g>
      ))}
      {/* grey ribbed socks */}
      {[-1, 1].map((s, k) => (
        <g key={k}>
          <Shape pts={[[s * 24, -170], [s * 68, -170], [s * 72, -140], [s * 70, -116], [s * 24, -116], [s * 22, -140]]} fill={C.sock} ink={3.6} />
          {[0, 1, 2, 3, 4].map((j) => (
            <path key={j} d={brush([[s * (30 + j * 9), -166], [s * (30 + j * 9), -146]], 2.2, {taper: 0.4, seed: 22 + j})} fill={C.sockShade} />
          ))}
        </g>
      ))}
      {/* elastic-sided work boots */}
      {[-1, 1].map((s, k) => {
        const BOOT: P[] = [[s * 18, -124], [s * 76, -128], [s * 80, -66], [s * 118, -44], [s * 136, -24], [s * 136, 0], [s * 8, 0], [s * 4, -30], [s * 12, -80]];
        return (
          <g key={k}>
            <Shape pts={BOOT} fill={C.boot} ink={4.2} />
            <Inside id={`dBoot${k}`} pts={BOOT}>
              <path d={closed([[s * 30, -124], [s * 62, -124], [s * 58, -70], [s * 34, -70]], 4)} fill={C.bootDark} />
              <path d={closed([[s * 70, -130], [s * 140, -40], [s * 140, 0], [s * 90, -10], [s * 76, -60]], 4)} fill={C.bootShade} opacity={0.7} />
              <rect x={-200} y={-14} width={400} height={20} fill={C.sole} />
              <path d={brush([[s * 20, -60], [s * 70, -50], [s * 110, -36]], 6, {taper: 0.8, seed: 30 + k})} fill={C.rim} opacity={0.35} />
              <rect x={-200} y={-140} width={400} height={140} filter="url(#dGrain)" opacity={0.35} />
            </Inside>
            {/* pull tab */}
            <path d={brush([[s * 50, -122], [s * 52, -140]], 8, {taper: 0.2, seed: 34 + k})} fill={C.bootDark} stroke={INK} strokeWidth={2} />
          </g>
        );
      })}

      {/* khaki shorts with cuffs */}
      <Shape pts={SHORTS} fill={C.shorts} />
      <Inside id="dShorts" pts={SHORTS}>
        <path d={closed([[40, -500], [110, -500], [110, -374], [60, -374]], 4)} fill={C.shortsShade} />
        <rect x={-120} y={-396} width={240} height={4} fill={C.shortsShade} />
        <path d={brush([[0, -420], [0, -490]], 3, {taper: 0.5, seed: 40})} fill={INK} opacity={0.6} />
        <path d={brush([[-80, -490], [-60, -470], [-40, -488]], 3, {taper: 0.6, seed: 41})} fill={C.shortsShade} />
        <rect x={-120} y={-500} width={240} height={130} filter="url(#dGrain)" opacity={0.3} />
      </Inside>
      <path d={brush([[-110, -398], [-12, -392]], 3.4, {taper: 0.3, seed: 42})} fill={INK} />
      <path d={brush([[12, -392], [110, -398]], 3.4, {taper: 0.3, seed: 43})} fill={INK} />

      {/* long lanky arms and big hands */}
      {[-1, 1].map((s, k) => {
        const arm: P[] = [[s * 140, -610], [s * 150, -520], [s * 156, -430], [s * 154, -380]];
        const HAND: P[] = [[s * 132, -392], [s * 178, -394], [s * 186, -350], [s * 180, -312], [s * 160, -296], [s * 140, -304], [s * 132, -340]];
        return (
          <g key={k}>
            <path d={brush(arm, 46, {taper: 0.3, bias: 0.6, seed: 50 + k})} fill={INK} />
            <path d={brush(arm, 39, {taper: 0.3, bias: 0.6, seed: 50 + k})} fill={C.skin} />
            <path d={brush(arm.map(([x, y]) => [x - s * 8, y] as P), 12, {taper: 0.3, seed: 52 + k})} fill={C.skinShade} opacity={0.7} />
            {Array.from({length: 5}).map((_, j) => (
              <path key={j} d={brush([[s * (140 + rnd(j, 53 + k) * 16), -580 + j * 34], [s * (142 + rnd(j, 53 + k) * 16), -572 + j * 34]], 1.6, {seed: 54 + j})} fill={C.skinShade} />
            ))}
            {[0, 1, 2, 3].map((j) => {
              const f: P[] = [[s * (142 + j * 11), -324], [s * (144 + j * 11), -306 + Math.abs(j - 1.5) * 3], [s * (140 + j * 10.5), -292 + Math.abs(j - 1.5) * 5]];
              return (
                <g key={j}>
                  <path d={brush(f, 18, {taper: 0.1, bias: 0.3, seed: 60 + j + k * 4})} fill={INK} />
                  <path d={brush(f, 13.5, {taper: 0.1, bias: 0.3, seed: 60 + j + k * 4})} fill={j === 3 ? C.skinShade : C.skin} />
                </g>
              );
            })}
            <Shape pts={[[s * 134, -394], [s * 176, -396], [s * 186, -354], [s * 184, -320], [s * 136, -318], [s * 130, -352]]} fill={C.skin} ink={3.8} />
            <path d={brush([[s * 134, -370], [s * 126, -346], [s * 130, -324], [s * 138, -314]], 13, {taper: 0.4, seed: 66 + k})} fill={INK} />
            <path d={brush([[s * 134, -370], [s * 126, -346], [s * 130, -324], [s * 138, -314]], 8.5, {taper: 0.4, seed: 66 + k})} fill={C.skin} />
          </g>
        );
      })}

      {/* faded short-sleeved work shirt: rolled sleeves, two flap pockets, button placket */}
      <Shape pts={SHIRT} fill={C.shirt} ink={4.4} />
      <Inside id="dShirt" pts={SHIRT}>
        <path d={closed([[30, -750], [180, -700], [180, -500], [60, -500], [70, -620]], 5)} fill={C.shirtShade} />
        {/* rolled sleeve cuffs */}
        {[-1, 1].map((s, k) => (
          <path key={k} d={closed([[s * 118, -616], [s * 172, -626], [s * 172, -596], [s * 118, -588]], 3)} fill={k ? C.shirtShade : C.shirtHi} stroke={INK} strokeWidth={3} />
        ))}
        {/* pockets with flaps and buttons */}
        {[-1, 1].map((s, k) => (
          <g key={k}>
            <path d={closed([[s * 18, -660], [s * 78, -660], [s * 76, -590], [s * 20, -590]], 3)} fill="none" stroke={INK} strokeWidth={2.8} />
            <path d={closed([[s * 16, -664], [s * 80, -664], [s * 78, -640], [s * 48, -634], [s * 18, -640]], 3)} fill={k ? C.shirtShade : C.shirtHi} stroke={INK} strokeWidth={2.8} />
            <circle cx={s * 48} cy={-640} r={4} fill={C.button} stroke={INK} strokeWidth={1.4} />
          </g>
        ))}
        {/* placket and buttons */}
        <path d={brush([[0, -712], [0, -506]], 3, {taper: 0.1, seed: 70})} fill={INK} opacity={0.7} />
        {[-680, -630, -580, -530].map((y, j) => <circle key={j} cx={-8} cy={y} r={4} fill={C.button} stroke={INK} strokeWidth={1.4} />)}
        <path d={brush([[-90, -560], [-60, -530], [-20, -520]], 5, {taper: 0.9, seed: 72})} fill={C.shirtShade} />
        <path d={brush([[-130, -680], [-100, -640]], 5, {taper: 0.9, seed: 73})} fill={C.shirtShade} />
        <rect x={-200} y={-760} width={400} height={260} filter="url(#dGrain)" opacity={0.3} />
      </Inside>
      <path d={brush([[-160, -650], [-168, -620], [-170, -604]], 5, {taper: 0.6, seed: 74})} fill={C.rim} opacity={0.85} />
      <path d={brush([[-104, -560], [-100, -520]], 5, {taper: 0.6, seed: 75})} fill={C.rim} opacity={0.7} />

      {/* belt with buckle */}
      <rect x={-102} y={-516} width={204} height={22} fill={C.belt} stroke={INK} strokeWidth={3.6} />
      <path d={closed([[-16, -520], [16, -520], [16, -490], [-16, -490]], 2)} fill="none" stroke={C.buckle} strokeWidth={5} />
      <path d={closed([[-16, -520], [16, -520], [16, -490], [-16, -490]], 2)} fill="none" stroke={INK} strokeWidth={1.4} />

      {/* sinewy neck and open collar */}
      <Shape pts={[[-24, -762], [24, -762], [26, -722], [0, -690], [-26, -722]]} fill={C.skin} ink={3.6} />
      <path d={brush([[-8, -756], [-4, -718]], 2.6, {taper: 0.7, seed: 80})} fill={C.skinShade} />
      <path d={brush([[10, -756], [8, -716]], 2.6, {taper: 0.7, seed: 81})} fill={C.skinShade} />
      <Shape pts={[[-40, -748], [-22, -736], [0, -690], [-36, -704], [-62, -726]]} fill={C.shirtHi} ink={3.4} />
      <Shape pts={mirror([[-40, -748], [-22, -736], [0, -690], [-36, -704], [-62, -726]])} fill={C.shirtShade} ink={3.4} />

      {/* tousled grey hair: a few fluffy clumps flaring out under the brim, curling at the ends */}
      {[-1, 1].map((s, k) => (
        <g key={k}>
          {[[-890, 40, 22, -0.3], [-866, 46, 24, 0.1], [-840, 38, 22, 0.4], [-816, 28, 17, 0.7]].map(([y0, len, w, curl], j) => {
            const pts: P[] = [[s * 40, y0], [s * (48 + len * 0.55), y0 - 8 + curl * 6], [s * (44 + len), y0 + 6 + curl * 14], [s * (34 + len * 0.95), y0 + 20 + curl * 16]];
            return (
              <g key={j}>
                <path d={brush(pts, w + 6, {taper: 0.9, bias: 0.3, seed: 94 + j + k * 10})} fill={INK} />
                <path d={brush(pts, w, {taper: 0.9, bias: 0.3, seed: 94 + j + k * 10})} fill={j % 2 ? C.hair : C.hairHi} />
                <path d={brush(pts.slice(0, 3).map(([x, y]) => [x, y + w * 0.22] as P), w * 0.35, {taper: 0.9, bias: 0.3, seed: 120 + j})} fill={C.hairShade} opacity={0.8} />
              </g>
            );
          })}
        </g>
      ))}
      {/* long, kind, weathered face */}
      <Shape pts={FACE} fill={C.skin} ink={4.2} />
      <Inside id="dFace" pts={FACE}>
        <path d={closed([[24, -930], [80, -900], [80, -740], [20, -740], [40, -840]], 5)} fill={C.skinShade} opacity={0.5} />
        {/* weathered lines: forehead, crow's feet, cheek folds */}
        {[[[-30, -892], [0, -896], [30, -892]], [[-24, -880], [0, -883], [24, -880]]].map((l, j) => (
          <path key={j} d={brush(l as P[], 2.4, {taper: 0.7, seed: 100 + j})} fill={C.skinShade} />
        ))}
        {[-1, 1].map((s, k) => (
          <g key={k}>
            <path d={brush([[s * 46, -852], [s * 54, -846], [s * 58, -838]], 2.2, {taper: 0.7, seed: 104 + k})} fill={C.skinShade} />
            <path d={brush([[s * 46, -842], [s * 54, -834]], 2.2, {taper: 0.7, seed: 106 + k})} fill={C.skinShade} />
            <path d={brush([[s * 28, -808], [s * 38, -790], [s * 40, -768]], 3, {taper: 0.7, seed: 108 + k})} fill={C.skinShade} />
          </g>
        ))}
        {/* stubble dots on the long chin */}
        {Array.from({length: 22}).map((_, i) => (
          <circle key={i} cx={-30 + rnd(i, 110) * 64} cy={-752 + rnd(i, 111) * 20} r={1.3} fill={C.skinShade} opacity={0.7} />
        ))}
        <rect x={-80} y={-930} width={160} height={200} filter="url(#dGrain)" opacity={0.25} />
      </Inside>
      <path d={brush([[-64, -870], [-66, -830], [-58, -792]], 5, {taper: 0.7, seed: 112})} fill={C.rim} opacity={0.8} />

      {/* droopy, sincere eyes under worried brows */}
      {[-1, 1].map((s, k) => (
        <g key={k}>
          <ellipse cx={s * 22} cy={-858} rx={11} ry={12} fill="#FBF0DE" />
          <ellipse cx={s * 22 + 2} cy={-856} rx={7.5} ry={9} fill="#4A2E1A" />
          <circle cx={s * 22 + 2} cy={-855} r={4.5} fill="#160A04" />
          <circle cx={s * 22 - 1} cy={-859} r={2.4} fill="#FFFFFF" />
          {/* heavy drooping upper lid */}
          <path d={closed([[s * 9, -862], [s * 16, -872], [s * 30, -872], [s * 36, -862], [s * 22, -866]], 3)} fill={C.skinShade} stroke={INK} strokeWidth={2.6} />
          <path d={brush([[s * 14, -848], [s * 22, -844], [s * 38, -850]], 2.2, {taper: 0.7, seed: 114 + k})} fill={INK} opacity={0.5} />
          {/* bags */}
          <path d={brush([[s * 16, -842], [s * 22, -836], [s * 38, -842]], 2, {taper: 0.7, seed: 116 + k})} fill={C.skinShade} />
          {/* brows: thick, grey, tilted up in the middle (earnest/worried) */}
          <path d={brush([[s * 6, -882], [s * 20, -888], [s * 42, -884]], 10, {taper: 0.6, bias: 0.35, seed: 118 + k})} fill={C.hairShade} />
        </g>
      ))}

      {/* big bulbous nose */}
      <path d={closed([[-6, -866], [8, -866], [12, -840], [26, -822], [34, -804], [28, -786], [8, -780], [-14, -784], [-22, -800], [-14, -822], [-8, -842]], 6)} fill={C.nose} stroke={INK} strokeWidth={3.6} strokeLinejoin="round" />
      <ellipse cx={10} cy={-806} rx={11} ry={8} fill={C.noseHi} opacity={0.8} />
      <path d={brush([[-12, -790], [-4, -786]], 2.4, {taper: 0.5, seed: 120})} fill={INK} opacity={0.6} />
      <path d={brush([[18, -788], [26, -790]], 2.4, {taper: 0.5, seed: 121})} fill={INK} opacity={0.6} />

      {/* the moustache: soft, bushy, drooping past the mouth */}
      <path d={closed([[-52, -756], [-40, -778], [-14, -786], [8, -778], [30, -786], [54, -778], [62, -754], [52, -746], [30, -760], [8, -756], [-16, -760], [-42, -746]], 6)} fill={C.tache} stroke={INK} strokeWidth={3.6} strokeLinejoin="round" />
      {Array.from({length: 14}).map((_, i) => {
        const x = -40 + i * 7;
        return <path key={i} d={brush([[x, -780], [x + (x < 8 ? -3 : 3), -760]], 2.4, {taper: 0.7, seed: 122 + i})} fill={i % 2 ? C.tacheHi : C.tacheShade} />;
      })}
      {/* small, kind mouth under it */}
      <path d={brush([[-8, -742], [6, -739], [18, -742]], 3, {taper: 0.6, seed: 140})} fill={INK} />

      {/* sun-faded, weathered bush hat: brim upturned at the sides, stained crown */}
      <Shape pts={[[-82, -914], [-76, -952], [-52, -982], [-18, -976], [0, -990], [20, -978], [54, -984], [78, -952], [84, -914]]} fill={C.hat} ink={4.2} />
      <Inside id="dCrown" pts={[[-82, -914], [-76, -952], [-52, -982], [-18, -976], [0, -990], [20, -978], [54, -984], [78, -952], [84, -914]]}>
        <path d={closed([[20, -990], [90, -960], [90, -900], [40, -910]], 4)} fill={C.hatShade} />
        <path d={brush([[-20, -986], [0, -970], [24, -986]], 8, {taper: 0.8, seed: 150})} fill={C.hatShade} />
        {Array.from({length: 6}).map((_, i) => (
          <ellipse key={i} cx={-60 + rnd(i, 151) * 120} cy={-970 + rnd(i, 152) * 50} rx={8 + rnd(i, 153) * 10} ry={5 + rnd(i, 154) * 6} fill={C.hatStain} opacity={0.4} />
        ))}
        <rect x={-100} y={-930} width={200} height={20} fill={C.band} />
        <rect x={-100} y={-1000} width={200} height={100} filter="url(#dGrain)" opacity={0.35} />
      </Inside>
      <Shape pts={[[-182, -914], [-160, -922], [-100, -926], [0, -928], [100, -926], [162, -924], [184, -916], [150, -894], [70, -886], [0, -890], [-70, -886], [-150, -892]]} fill={C.hat} ink={4.2} />
      <Inside id="dBrim" pts={[[-182, -914], [-160, -922], [-100, -926], [0, -928], [100, -926], [162, -924], [184, -916], [150, -894], [70, -886], [0, -890], [-70, -886], [-150, -892]]}>
        <path d={closed([[-170, -886], [170, -886], [170, -870], [-170, -870]], 2)} fill={C.hatShade} />
        <path d={brush([[-140, -910], [-60, -920], [0, -922]], 6, {taper: 0.8, seed: 156})} fill={C.rim} opacity={0.5} />
        {Array.from({length: 5}).map((_, i) => (
          <ellipse key={i} cx={-140 + rnd(i, 157) * 280} cy={-904 + rnd(i, 158) * 14} rx={10 + rnd(i, 159) * 10} ry={4} fill={C.hatStain} opacity={0.4} />
        ))}
      </Inside>
    </g>
  );
};

export const DesV1Study: React.FC = () => (
  <svg width={1080} height={1350} viewBox="0 0 1080 1350">
    <defs>
      <filter id="paperBgD" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves={2} seed={2} />
        <feColorMatrix values="0 0 0 0 0.55  0 0 0 0 0.4  0 0 0 0 0.25  0 0 0 0.25 0" />
      </filter>
    </defs>
    <rect width={1080} height={1350} fill="#F6E2BE" />
    <rect width={1080} height={1350} filter="url(#paperBgD)" opacity={0.5} />
    <g transform="translate(540 1310) scale(1.28)">
      <DesV1 />
    </g>
  </svg>
);
