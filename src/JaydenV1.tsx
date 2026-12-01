import React from 'react';
import {brush, closed, P} from './ink';
import {rnd} from './CraigV2';

// Jayden Moala: 14-15, Tongan-Australian, Western Sydney. Front view. Target: docs/concepts/jayden-2d.png (left figure).
// Feet at y = 0, about 970 units tall. House rules: clean shapes, cel shading, warm rim, grain, varied ink.
const INK = '#3A2214';
const C = {
  skin: '#C8834A', skinShade: '#A5652F', skinHi: '#E2A267', blush: '#D9775A',
  hair: '#3A2418', hairHi: '#6A4128', hairRim: '#D9A050',
  shirt: '#7F96B6', shirtShade: '#62799C', shirtHi: '#9DB1CB', navy: '#3E4A6B', cream: '#F1E3C6', creamShade: '#D8C6A2',
  shorts: '#4B382D', shortsShade: '#36271F', stripe: '#D9A54A',
  sock: '#F2E8D2', sockShade: '#D9CBAE', shoe: '#EFE0BE', shoeShade: '#CDBB95', shoeNavy: '#46557A', sole: '#E2CFA4',
  rim: '#F3C35A',
};

/** Filled shape with a hand-inked outline. */
const Shape: React.FC<{pts: P[]; fill: string; ink?: number; per?: number}> = ({pts, fill, ink = 4, per = 8}) => (
  <path d={closed(pts, per)} fill={fill} stroke={INK} strokeWidth={ink} strokeLinejoin="round" />
);

/** Clip children to a shape (for cel shading inside it). */
const Inside: React.FC<{id: string; pts: P[]; children: React.ReactNode; per?: number}> = ({id, pts, children, per = 8}) => (
  <g>
    <clipPath id={id}><path d={closed(pts, per)} /></clipPath>
    <g clipPath={`url(#${id})`}>{children}</g>
  </g>
);

const mirror = (pts: P[]): P[] => pts.map(([x, y]) => [-x, y] as P).reverse();

export const JaydenV1: React.FC = () => {
  // --- body shapes (left half where symmetric) ---
  const LEG_L: P[] = [[-100, -318], [-12, -318], [-16, -240], [-26, -170], [-30, -140], [-80, -140], [-88, -180], [-104, -250]];
  const LEG_R: P[] = mirror(LEG_L);
  const SHORTS: P[] = [[-112, -440], [112, -440], [118, -360], [116, -300], [8, -296], [0, -330], [-8, -296], [-116, -300], [-118, -360]];
  const ARM_L: P[] = [[-212, -560], [-160, -548], [-140, -460], [-132, -380], [-134, -300], [-168, -300], [-180, -390], [-198, -480]];
  const ARM_R: P[] = mirror(ARM_L);
  const SHIRT: P[] = [
    [-56, -772], [-118, -752], [-172, -716], [-202, -640], [-224, -566], [-166, -540], [-140, -600],
    [-128, -500], [-132, -420], [-60, -408], [60, -408], [132, -420], [128, -500], [140, -600], [166, -540],
    [224, -566], [202, -640], [172, -716], [118, -752], [56, -772],
  ];
  const FACE: P[] = [[-72, -902], [-58, -952], [0, -972], [58, -952], [72, -902], [72, -852], [58, -812], [26, -784], [0, -778], [-26, -784], [-58, -812], [-72, -852]];
  // hair: a curly mop round the top and sides of the head
  const curls: [number, number, number][] = [];
  // outer ring of curls round the crown and down past the temples; irregular sizes make a mop, not a helmet
  for (let i = 0; i <= 16; i++) {
    const a = Math.PI * (0.98 + (1.04 * i) / 16);
    const rr = 100 + rnd(i, 47) * 14;
    curls.push([Math.cos(a) * rr, -908 + Math.sin(a) * (rr - 4), 18 + rnd(i, 41) * 14]);
  }
  [[-62, -968], [-24, -990], [18, -992], [56, -972], [-40, -946], [0, -962], [38, -948], [-80, -930], [80, -926]].forEach(([x, y], i) => curls.push([x, y, 20 + rnd(i, 43) * 8]));
  const flicks: P[][] = [[[-112, -940], [-132, -958], [-128, -976]], [[110, -950], [130, -966], [124, -984]], [[-20, -1012], [-14, -1034], [2, -1040]], [[40, -1004], [56, -1024], [72, -1022]]];
  return (
    <g>
      <defs>
        <filter id="jGrain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves={2} seed={6} />
          <feColorMatrix values="0 0 0 0 0.3  0 0 0 0 0.16  0 0 0 0 0.06  0 0 0 0.9 -0.3" />
        </filter>
      </defs>
      <ellipse cx={0} cy={0} rx={240} ry={20} fill="#8A5A3A" opacity={0.35} />

      {/* legs */}
      {[LEG_L, LEG_R].map((leg, k) => (
        <g key={k}>
          <Shape pts={leg} fill={C.skin} />
          <Inside id={`jLeg${k}`} pts={leg}>
            <path d={brush([[k ? 0 : -14, -320], [k ? 12 : -30, -240], [k ? 20 : -40, -150]], 34, {taper: 0.2, seed: 30 + k})} fill={C.skinShade} />
            {/* knee */}
            <path d={brush([[k ? 40 : -70, -232], [k ? 56 : -56, -226], [k ? 70 : -40, -232]], 4, {taper: 0.8, seed: 32 + k})} fill={C.skinShade} />
          </Inside>
          <path d={brush(k ? [[104, -300], [100, -220], [86, -150]] : [[-104, -300], [-102, -220], [-88, -150]], 6, {taper: 0.7, seed: 34 + k})} fill={C.rim} opacity={k ? 0.25 : 0.85} />
        </g>
      ))}
      {/* socks */}
      {[-1, 1].map((s, k) => (
        <g key={k}>
          <Shape pts={[[s * 26, -148], [s * 88, -148], [s * 92, -110], [s * 90, -78], [s * 26, -78], [s * 24, -110]]} fill={C.sock} />
          <path d={brush([[s * 30, -136], [s * 86, -136]], 3, {taper: 0.4, seed: 40 + k})} fill={C.sockShade} />
          <path d={brush([[s * 30, -124], [s * 86, -124]], 3, {taper: 0.4, seed: 42 + k})} fill={C.sockShade} />
        </g>
      ))}
      {/* chunky sneakers, toes turned slightly out */}
      {[-1, 1].map((s, k) => {
        const SHOE: P[] = [[s * 18, -92], [s * 96, -96], [s * 120, -62], [s * 150, -36], [s * 152, -10], [s * 140, 2], [s * 20, 2], [s * 10, -20], [s * 12, -60]];
        return (
          <g key={k}>
            <Shape pts={SHOE} fill={C.shoe} />
            <Inside id={`jShoe${k}`} pts={SHOE}>
              <path d={closed([[s * 60, -96], [s * 120, -70], [s * 150, -40], [s * 110, -30], [s * 70, -50]], 4)} fill={C.shoeNavy} />
              <rect x={-200} y={-16} width={400} height={20} fill={C.sole} />
              <path d={brush([[s * 10, -14], [s * 150, -14]], 3, {taper: 0.2, seed: 50 + k})} fill={INK} opacity={0.6} />
              <path d={closed([[s * 12, -60], [s * 40, -96], [s * 20, -96]], 3)} fill={C.shoeShade} />
            </Inside>
            {/* laces */}
            {[0, 1, 2].map((j) => (
              <path key={j} d={brush([[s * (40 + j * 12), -80 + j * 8], [s * (70 + j * 12), -86 + j * 8]], 4, {taper: 0.3, seed: 60 + j + k * 5})} fill={C.cream} stroke={INK} strokeWidth={1.2} />
            ))}
            <path d={brush([[s * 72, -84], [s * 60, -64], [s * 70, -52]], 3.5, {taper: 0.6, seed: 66 + k})} fill={C.cream} stroke={INK} strokeWidth={1} />
          </g>
        );
      })}

      {/* shorts */}
      <Shape pts={SHORTS} fill={C.shorts} />
      <Inside id="jShorts" pts={SHORTS}>
        <path d={closed([[40, -440], [120, -440], [120, -296], [60, -296]], 4)} fill={C.shortsShade} />
        <path d={closed([[-30, -440], [30, -440], [8, -380]], 4)} fill={C.shortsShade} opacity={0.7} />
        <path d={brush([[-114, -436], [-118, -360], [-116, -300]], 10, {taper: 0.1, seed: 70})} fill={C.stripe} />
        <path d={brush([[114, -436], [118, -360], [116, -300]], 10, {taper: 0.1, seed: 71})} fill={C.stripe} opacity={0.7} />
        <path d={brush([[0, -330], [0, -400]], 3, {taper: 0.6, seed: 72})} fill={INK} opacity={0.6} />
      </Inside>

      {/* arms (behind the sleeves) and hands */}
      {[ARM_L, ARM_R].map((arm, k) => {
        const s = k ? 1 : -1;
        const HAND: P[] = [[s * 130, -314], [s * 168, -312], [s * 172, -284], [s * 168, -262], [s * 134, -262]];
        // fingers curl in slightly, thumb sits forward
        const FINGERS: P[][] = [0, 1, 2, 3].map((j) => [[s * (137 + j * 9), -270], [s * (138 + j * 9), -254 + Math.abs(j - 1.5) * 3], [s * (134 + j * 8.5), -244 + Math.abs(j - 1.5) * 5]] as P[]);
        return (
          <g key={k}>
            <Shape pts={arm} fill={C.skin} />
            <Inside id={`jArm${k}`} pts={arm}>
              <path d={brush([[s * 150, -550], [s * 134, -440], [s * 132, -300]], 24, {taper: 0.1, seed: 80 + k})} fill={C.skinShade} />
            </Inside>
            <path d={brush([[s * 202, -530], [s * 180, -420], [s * 168, -320]], 6, {taper: 0.7, seed: 82 + k})} fill={C.rim} opacity={k ? 0.3 : 0.85} />
            {FINGERS.map((f, j) => (
              <g key={j}>
                <path d={brush(f, 16, {taper: 0.15, bias: 0.3, seed: 84 + j + k * 4})} fill={INK} />
                <path d={brush(f, 11.5, {taper: 0.15, bias: 0.3, seed: 84 + j + k * 4})} fill={j === 3 ? C.skinShade : C.skin} />
              </g>
            ))}
            <Shape pts={HAND} fill={C.skin} ink={3.6} />
            <path d={brush([[s * 132, -300], [s * 124, -282], [s * 128, -262], [s * 136, -254]], 11, {taper: 0.4, seed: 90 + k})} fill={INK} />
            <path d={brush([[s * 132, -300], [s * 124, -282], [s * 128, -262], [s * 136, -254]], 7, {taper: 0.4, seed: 90 + k})} fill={C.skin} />
          </g>
        );
      })}

      {/* shirt: faded sky-blue jersey, cream collar, shoulder bands */}
      <Shape pts={SHIRT} fill={C.shirt} ink={4.5} />
      <Inside id="jShirt" pts={SHIRT}>
        {/* right-side cel shadow and folds */}
        <path d={closed([[60, -780], [200, -740], [200, -400], [70, -400], [90, -560]], 5)} fill={C.shirtShade} />
        <path d={brush([[-60, -470], [-20, -440], [30, -452]], 5, {taper: 0.8, seed: 100})} fill={C.shirtShade} />
        <path d={brush([[-110, -640], [-90, -580], [-96, -520]], 4, {taper: 0.8, seed: 101})} fill={C.shirtShade} />
        {/* shoulder bands: cream then navy, wrapping over each shoulder */}
        {[-1, 1].map((s, k) => (
          <g key={k}>
            <path d={brush([[s * 76, -768], [s * 146, -736], [s * 196, -670]], 20, {taper: 0, seed: 102 + k})} fill={C.cream} />
            <path d={brush([[s * 70, -746], [s * 140, -712], [s * 200, -640]], 16, {taper: 0, seed: 104 + k})} fill={C.navy} />
          </g>
        ))}
        <path d={closed([[-200, -420], [200, -420], [200, -396], [-200, -396]], 2)} fill={C.shirtShade} opacity={0.6} />
        {/* drape: folds from the armpits and a slack belly fold */}
        {[[[-140, -600], [-110, -540], [-90, -470]], [[-128, -560], [-80, -520], [-40, -500]], [[140, -600], [110, -540], [96, -470]], [[-70, -450], [-20, -436], [40, -446], [90, -436]], [[160, -650], [150, -600]], [[-160, -650], [-150, -600]]].map((f, i) => (
          <path key={`fd${i}`} d={brush(f as P[], 7, {taper: 0.9, bias: 0.4, seed: 112 + i})} fill={C.shirtShade} opacity={0.85} />
        ))}
        <path d={brush([[-100, -700], [-60, -690], [-30, -660]], 8, {taper: 0.9, seed: 118})} fill={C.shirtHi} opacity={0.6} />
        <rect x={-200} y={-800} width={400} height={420} filter="url(#jGrain)" opacity={0.3} />
      </Inside>
      <path d={brush([[-202, -640], [-214, -600], [-222, -568]], 6, {taper: 0.6, seed: 108})} fill={C.rim} opacity={0.85} />
      <path d={brush([[-120, -500], [-124, -440], [-122, -420]], 5, {taper: 0.6, seed: 109})} fill={C.rim} opacity={0.7} />
      {/* sleeve hems */}
      <path d={brush([[-222, -566], [-194, -552], [-166, -540]], 3.4, {taper: 0.4, seed: 110})} fill={INK} />
      <path d={brush([[222, -566], [194, -552], [166, -540]], 3.4, {taper: 0.4, seed: 111})} fill={INK} />

      {/* neck */}
      <Shape pts={[[-26, -800], [26, -800], [28, -760], [0, -720], [-28, -760]]} fill={C.skinShade} ink={3.5} />
      {/* collar and placket */}
      <Shape pts={[[-66, -778], [-28, -770], [0, -716], [-40, -730], [-74, -746]]} fill={C.cream} ink={3.6} />
      <Shape pts={mirror([[-66, -778], [-28, -770], [0, -716], [-40, -730], [-74, -746]])} fill={C.creamShade} ink={3.6} />
      <Shape pts={[[-10, -716], [10, -716], [8, -660], [-8, -660]]} fill={C.creamShade} ink={3} />

      <g transform="translate(0 -776) rotate(-4) scale(0.84) translate(0 776)">
      {/* ears */}
      {[-1, 1].map((s, k) => (
        <g key={k}>
          <Shape pts={[[s * 74, -880], [s * 98, -888], [s * 102, -858], [s * 88, -834], [s * 72, -840]]} fill={C.skin} ink={3.4} />
          <path d={brush([[s * 92, -874], [s * 88, -856], [s * 80, -848]], 3, {taper: 0.7, seed: 120 + k})} fill={C.skinShade} />
        </g>
      ))}
      {/* face */}
      <Shape pts={FACE} fill={C.skin} ink={4.2} />
      <Inside id="jFace" pts={FACE}>
        <path d={closed([[30, -980], [100, -940], [100, -780], [40, -770], [60, -860]], 5)} fill={C.skinShade} opacity={0.55} />
        <ellipse cx={-46} cy={-836} rx={18} ry={10} fill={C.blush} opacity={0.35} />
        <ellipse cx={46} cy={-836} rx={18} ry={10} fill={C.blush} opacity={0.35} />
        <rect x={-90} y={-980} width={180} height={220} filter="url(#jGrain)" opacity={0.2} />
      </Inside>
      <path d={brush([[-80, -900], [-80, -850], [-64, -808]], 5, {taper: 0.7, seed: 122})} fill={C.rim} opacity={0.8} />

      {/* eyes: big, warm, keen */}
      {[-1, 1].map((s, k) => (
        <g key={k}>
          <ellipse cx={s * 29} cy={-884} rx={15} ry={17} fill="#FBEEDC" />
          <ellipse cx={s * 29 + 1} cy={-882} rx={11.5} ry={13.5} fill="#5A3218" />
          <ellipse cx={s * 29 + 1} cy={-882} rx={7} ry={8.5} fill="#1C0E06" />
          <circle cx={s * 29 - 3} cy={-889} r={4} fill="#FFFFFF" />
          <path d={brush([[s * 12, -884], [s * 18, -898], [s * 32, -902], [s * 46, -893]], 6.5, {taper: 0.5, bias: 0.6, seed: 126 + k})} fill={INK} />
          <path d={brush([[s * 14, -874], [s * 28, -866], [s * 42, -872]], 2.4, {taper: 0.7, seed: 128 + k})} fill={INK} opacity={0.6} />
          {/* thick brows */}
          <path d={brush([[s * 12, -920], [s * 30, -930], [s * 52, -924]], 10, {taper: 0.6, bias: 0.4, seed: 130 + k})} fill={C.hair} />
        </g>
      ))}
      {/* nose */}
      <path d={brush([[-4, -872], [-12, -852], [-6, -844], [6, -844], [12, -850]], 3.4, {taper: 0.6, seed: 134})} fill={INK} opacity={0.75} />
      <ellipse cx={2} cy={-858} rx={7} ry={5} fill={C.skinHi} opacity={0.6} />
      {/* big warm grin: upturned corners, top teeth, cheeks pushing up */}
      <path d={closed([[-38, -838], [-18, -828], [0, -826], [18, -828], [38, -838], [26, -814], [0, -804], [-26, -814]], 8)} fill="#5C1E14" stroke={INK} strokeWidth={3.4} strokeLinejoin="round" />
      <clipPath id="jMouth"><path d={closed([[-38, -838], [-18, -828], [0, -826], [18, -828], [38, -838], [26, -814], [0, -804], [-26, -814]], 8)} /></clipPath>
      <g clipPath="url(#jMouth)">
        <path d={closed([[-40, -842], [40, -842], [30, -822], [0, -818], [-30, -822]], 6)} fill="#FBF3E6" />
        <ellipse cx={0} cy={-806} rx={18} ry={7} fill="#D9645A" />
      </g>
      {[-1, 1].map((s2, k) => (
        <g key={`cr${k}`}>
          <path d={brush([[s2 * 40, -846], [s2 * 46, -836], [s2 * 42, -826]], 3, {taper: 0.7, seed: 137 + k})} fill={INK} opacity={0.7} />
          <path d={brush([[s2 * 18, -868], [s2 * 30, -864], [s2 * 42, -868]], 2.6, {taper: 0.7, seed: 139 + k})} fill={C.skinShade} />
        </g>
      ))}
      {/* curly hair: ink-backed curls first, then fills, then curl marks */}
      {curls.map(([x, y, r], i) => <circle key={`o${i}`} cx={x} cy={y} r={r + 4} fill={INK} />)}
      {curls.map(([x, y, r], i) => <circle key={`f${i}`} cx={x} cy={y} r={r} fill={C.hair} />)}
      {flicks.map((f, i) => <path key={`fl${i}`} d={brush(f, 10, {taper: 0.9, bias: 0.2, seed: 160 + i})} fill={C.hair} stroke={INK} strokeWidth={3} />)}
      {/* fringe curls dropping onto the forehead */}
      {[[-50, -930, 13], [-18, -938, 12], [16, -936, 13], [48, -926, 11]].map(([x, y, r], i) => (
        <g key={`fr${i}`}>
          <circle cx={x} cy={y} r={r + 3.5} fill={INK} />
          <circle cx={x} cy={y} r={r} fill={C.hair} />
        </g>
      ))}
      {curls.map(([x, y, r], i) => (
        <path key={`c${i}`} d={brush([[x - r * 0.45, y + r * 0.15], [x - r * 0.35, y - r * 0.35], [x + r * 0.15, y - r * 0.42], [x + r * 0.3, y - r * 0.05], [x, y + r * 0.1]], 3, {taper: 0.7, seed: 140 + i})} fill={i % 4 ? C.hairHi : C.hairRim} opacity={0.55} />
      ))}
      </g>
    </g>
  );
};

export const JaydenV1Study: React.FC = () => (
  <svg width={1080} height={1350} viewBox="0 0 1080 1350">
    <defs>
      <filter id="paperBgJ" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves={2} seed={2} />
        <feColorMatrix values="0 0 0 0 0.55  0 0 0 0 0.4  0 0 0 0 0.25  0 0 0 0.25 0" />
      </filter>
    </defs>
    <rect width={1080} height={1350} fill="#F6E2BE" />
    <rect width={1080} height={1350} filter="url(#paperBgJ)" opacity={0.5} />
    <g transform="translate(540 1310) scale(1.2)">
      <JaydenV1 />
    </g>
  </svg>
);
