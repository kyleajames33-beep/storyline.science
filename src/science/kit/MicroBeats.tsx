import React, {useId} from 'react';
import {AbsoluteFill, random} from 'remotion';
import {ramp} from '../../brand/Paint';
import {F} from '../../brand/fonts';
import {Antibody, WBC} from '../Rigs';
import {Germ, type GermKind} from './Germ';
import {Actor, Backdrop, Canvas, gold, ink, MicroTerrain, mix, smooth, Stage, useBeat, type BeatProps, type Point} from './Stage';

const Table: React.FC<{focus: Point}> = ({focus: [x, y]}) => {
  const id = useId();
  return <Canvas>
    <defs><radialGradient id={id} cx=".41" cy=".26" r=".81">
      <stop stopColor="#cd9664" /><stop offset=".54" stopColor="#845746" /><stop offset="1" stopColor="#352534" />
    </radialGradient></defs>
    <rect width="1920" height="1080" fill={`url(#${id})`} />
    {[92, 288, 491, 721, 927].map((row) => <path key={row} d={`M0 ${row} Q850 ${row + 42} 1920 ${row - 26}`}
      stroke="#482f2c" strokeWidth="9" opacity=".52" fill="none" />)}
    <g transform={`translate(${x} ${y}) rotate(-19)`}>
      <path d="M-375-122Q-184-147 111-101L388-141 364 119Q113 117-94 141L-384 103Z" fill="#dbc294" stroke="#533941" strokeWidth="9" />
      <path d="M-319-68Q-95-55 94-66M-311 75Q166 35 313 48" fill="none" stroke="#97745b" strokeWidth="5" opacity=".54" />
      <path d="M321 28Q290-29 220-28L-69-29Q-209-24-275 17Q-229 49-67 46L222 48Q281 61 321 28Z" fill="#8a9289" stroke={ink} strokeWidth="8" />
      <path d="M-263 19L195 4" stroke="#ffe2a5" strokeWidth="6" strokeLinecap="round" />
    </g>
  </Canvas>;
};

export type MicroZoomProps = BeatProps & {
  worldPlate?: string; microPlate?: string; focus?: Point; germ?: GermKind; action?: string;
};
export const MicroZoom: React.FC<MicroZoomProps> = ({
  caption, durationInFrames, worldPlate = 'dunny-sink-closeup', microPlate = 'micro-scalpel-cliff',
  focus = [826, 343], germ = 'strep', action,
}) => {
  const {f, p} = useBeat(durationInFrames);
  const push = smooth(p, .08, .62);
  const reveal = smooth(p, .37, .66);
  const radius = reveal * Math.hypot(Math.max(focus[0], 1920 - focus[0]), Math.max(focus[1], 1080 - focus[1]));
  const worldScale = 1 + 2.1 * push;
  return <Stage f={f} p={p} caption={caption}>
    {reveal < 1 && <AbsoluteFill style={{transformOrigin: `${focus[0]}px ${focus[1]}px`, transform: `scale(${worldScale})`}}>
      <Backdrop name={worldPlate} f={f}><Table focus={focus} /></Backdrop>
    </AbsoluteFill>}
    {reveal > 0 && <AbsoluteFill style={{clipPath: reveal === 1 ? undefined : `circle(${radius}px at ${focus[0]}px ${focus[1]}px)`}}>
      <AbsoluteFill style={{transform: `scale(${1.15 - .15 * reveal})`}}>
        <Backdrop name={microPlate} f={f}><MicroTerrain /></Backdrop>
        <Canvas>
          <Germ kind={germ} action={action} f={f} at={[mix(640, 920, reveal), 466]} size={162} angle={-14} />
          <Germ kind={germ} action={action} f={f + 17} at={[1350, 645]} size={97} angle={22} />
          <Germ kind={germ} action={action} f={f + 23} at={[493, 665]} size={67} angle={-23} />
        </Canvas>
      </AbsoluteFill>
    </AbsoluteFill>}
    {reveal < 1 && <Canvas><circle cx={focus[0]} cy={focus[1]} r={27 + 27 * push + radius}
      stroke={gold} strokeWidth={4 + reveal * 7} opacity={smooth(p, .12, .3) * (1 - reveal)}
      fill="none" style={{filter: 'drop-shadow(0 0 10px #ffd897)'}} /></Canvas>}
  </Stage>;
};

const colony: Point[] = [
  [953, 482], [694, 549], [1244, 495], [525, 325],
  [880, 282], [1512, 326], [1119, 696], [405, 669],
  [756, 737], [1479, 659], [310, 405], [588, 300],
  [1049, 298], [1301, 329], [1619, 499], [1325, 750],
];

export type GermSpreadProps = BeatProps & {
  germ?: Exclude<GermKind, 'smallpox' | 'cowpox' | 'ebola'>;
  surfacePlate?: string;
  locations?: readonly Point[];
  action?: string;
};
export const GermSpread: React.FC<GermSpreadProps> = ({
  caption, durationInFrames, germ = 'strep', surfacePlate = 'micro-skin', locations = colony, action,
}) => {
  const {f, p} = useBeat(durationInFrames);
  const generations = Math.max(1, Math.ceil(Math.log2(locations.length)));
  const interval = .66 / generations;
  const positioned = locations.map(([x, y], i) => {
    if (i === 0) return {at: [x, y] as Point, born: 1};
    // Each doubling puts a daughter beside a different cell from the previous generation.
    const generation = Math.floor(Math.log2(i));
    const parent = i - 2 ** generation;
    const origin = locations[parent];
    const start = .17 + generation * interval;
    const born = smooth(p, start, start + interval);
    return {at: [mix(origin[0], x, born), mix(origin[1], y, born)] as Point, born};
  });
  return <Stage f={f} p={p} caption={caption}>
    <Backdrop name={surfacePlate} f={f}><MicroTerrain /></Backdrop>
    <Canvas>
      {positioned.map(({at: [x, y], born}, i) => born > 0 && <g key={i} opacity={Math.min(1, born * 4)}>
        <ellipse cx={x} cy={y + 26} rx={64 * born} ry={19} fill="#492539" opacity=".36" />
        <Germ kind={germ} action={action} f={f + i * 7} at={[x, y]} size={(i === 0 ? mix(124, 95, smooth(p, .15, .57)) : 58 + random(i) * 27) * mix(.47, 1, born)}
          angle={i === 0 ? -9 : (random(`angle${i}`) - .5) * 113} beads={i === 0 ? 3 : 2} />
      </g>)}
    </Canvas>
  </Stage>;
};

const posterSlots: ReadonlyArray<readonly [Point, number]> = [
  [[289, 415], -7], [[610, 385], 5], [[964, 375], -2], [[1319, 403], 6], [[1644, 427], -5],
];

const Gallery: React.FC = () => {
  const id = useId();
  return <Canvas>
    <defs><radialGradient id={id} cx=".5" cy=".16" r=".87">
      <stop stopColor="#c19065" /><stop offset=".49" stopColor="#835444" /><stop offset="1" stopColor="#372631" />
    </radialGradient></defs>
    <rect width="1920" height="1080" fill={`url(#${id})`} />
    <path d="M0 145Q950 157 1920 128M0 685Q880 698 1920 673M0 723Q980 731 1920 710"
      fill="none" stroke="#43292c" strokeWidth="13" opacity=".72" />
    {Array.from({length: 12}, (_, i) => <path key={i} d={`M${i * 181 - 12} 140q-13 263 4 548`}
      fill="none" stroke="#e9ac71" strokeWidth={i % 3 === 0 ? 5 : 2} opacity=".22" />)}
    <path d="M0 818Q960 753 1920 817V1080H0Z" fill="#4e3134" opacity=".78" />
  </Canvas>;
};

export type WantedPosterWallProps = BeatProps & {
  wanted?: readonly GermKind[]; match?: GermKind; wallPlate?: string; memoryAction?: string;
};
export const WantedPosterWall: React.FC<WantedPosterWallProps> = ({
  caption, durationInFrames, wanted = ['strep', 'typhoid', 'cowpox', 'anthrax', 'vibrio'],
  match = 'smallpox', wallPlate = 'micro-wanted-wall', memoryAction = 'memorycell/pin-poster',
}) => {
  const {f, p} = useBeat(durationInFrames);
  const visible = wanted.slice(0, posterSlots.length);
  const exact = visible.indexOf(match);
  const found = exact < 0 && match === 'smallpox' ? visible.indexOf('cowpox') : exact;
  const glow = smooth(p, .60, .76);
  const arriving = smooth(p, .40, .68);
  const id = useId();
  return <Stage f={f} p={p} caption={caption}>
    <Backdrop name={wallPlate} f={f}><Gallery /></Backdrop>
    <Canvas>
      <defs><linearGradient id={id} x2=".33" y2="1"><stop stopColor="#ffe1a8" />
        <stop offset=".55" stopColor="#dfb57b" /><stop offset="1" stopColor="#b78259" /></linearGradient></defs>
      {posterSlots.slice(0, visible.length).map(([[x, y], angle], i) => {
        const pinned = smooth(p, i * .045, .20 + i * .045);
        const lit = i === found ? glow : 0;
        const page = 'M-115-155L116-150 119 151Q35 145-118 157Z';
        return <g key={i} transform={`translate(${x} ${y + 54 * (1 - pinned)}) rotate(${angle * pinned})`} opacity={pinned}>
          {lit > 0 && <ellipse rx="183" ry="229" fill={gold} opacity={.65 * lit} style={{filter: 'blur(34px)'}} />}
          <path d={page} transform="translate(9 11)" fill="#2f1d29" opacity=".69" />
          <path d={page} fill={`url(#${id})`} stroke={ink} strokeWidth="5" />
          <path d="M-102-138L101-134 103 134-103 139Z" fill="none" stroke="#795138" strokeWidth="2" />
          <text y="-79" textAnchor="middle" fill={ink} fontFamily={F.title} fontSize="54">WANTED</text>
          <Germ kind={visible[i]} action="" at={[0, 7]} f={0} size={46} beads={2} />
          <path d="M-73 80h146M-55 101h110" stroke="#856044" strokeWidth="4" opacity=".73" />
          <circle cy="-147" r="11" fill="#71352e" stroke={ink} strokeWidth="4" />
          <circle cx="-2" cy="-150" r="3" fill={gold} />
          {lit > 0 && <path d={page} fill="none" stroke="#ffefb3" strokeWidth={5 + 3 * lit} opacity={lit} />}
        </g>;
      })}
      <g opacity={ramp(p, .32, .46)}>
        <Germ kind={match} at={[mix(1860, 1220, arriving), 712]} size={125} f={f} angle={-12} />
      </g>
      <Actor action={memoryAction} at={[600, 694]} f={f} size={160}>
        <WBC x={600} y={694} f={f} s={.93} />
        <path d="M574 738q43-18 93 1l-4 54q-43-16-89-1Z" fill="#c89262" stroke={ink} strokeWidth="5" />
        <path d="M618 731v52m-34-29 22-4m23 2 23 6" fill="none" stroke="#694736" strokeWidth="3" />
      </Actor>
    </Canvas>
  </Stage>;
};

export type AntibodySwarmProps = BeatProps & {
  germ?: GermKind; microPlate?: string; swarmAction?: string; germAction?: string; antibodyCount?: number;
};
export const AntibodySwarm: React.FC<AntibodySwarmProps> = ({
  caption, durationInFrames, germ = 'smallpox', microPlate = 'micro-bloodstream', swarmAction = 'antibody/swarm',
  germAction, antibodyCount = 9,
}) => {
  const {f, p} = useBeat(durationInFrames);
  const count = Math.max(1, Math.min(16, Math.floor(antibodyCount)));
  const approach = smooth(p, .18, .70);
  const pulse = smooth(p, .65, .78);
  const retreat = smooth(p, .80, .97);
  const x = mix(1175, 1000, approach);
  const y = 455;
  return <Stage f={f} p={p} caption={caption}>
    <Backdrop name={microPlate} f={f}><MicroTerrain kind="tissue" /></Backdrop>
    <Canvas>
      <ellipse cx={x} cy={y} rx={220 + pulse * 70} ry={154 + pulse * 50} fill="none" stroke="#acdde3" strokeWidth="6"
        opacity={pulse * (1 - retreat) * .68} style={{filter: 'blur(3px)'}} />
      <g opacity={1 - .18 * retreat}>
        <Germ kind={germ} action={germAction} at={[x, y]} size={266 - 27 * pulse} f={f} angle={-9 + 9 * pulse} />
      </g>
      <g opacity={ramp(p, .08, .28)}>
        <Actor action={swarmAction} at={[mix(250, x - 110, approach), y]} f={f} size={315}>
          {Array.from({length: count}, (_, i) => {
            const angle = i * Math.PI * 2 / count + .13;
            const move = smooth(p, .16 + i * .012, .58 + i * .012);
            const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
            const ax = x + cos * mix(672, 176, move);
            const ay = y + sin * mix(344, 137, move);
            return <g key={i}>
              {move > 0 && move < 1 && <path d={`M${ax + 85 * cos} ${ay + 61 * sin} Q${ax + 40 * cos} ${ay + 42 * sin} ${ax} ${ay}`}
                stroke="#b9ece5" strokeWidth="6" opacity={Math.sin(move * Math.PI) * .49} fill="none" strokeLinecap="round" />}
              <Antibody x={ax} y={ay} a={angle * 180 / Math.PI - 90} s={1.48} />
            </g>;
          })}
        </Actor>
      </g>
    </Canvas>
  </Stage>;
};
