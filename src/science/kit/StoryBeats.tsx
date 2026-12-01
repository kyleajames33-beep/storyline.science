import React, {useId} from 'react';
import {AbsoluteFill, random} from 'remotion';
import {F} from '../../brand/fonts';
import {ramp} from '../../brand/Paint';
import {Actor, Backdrop, Canvas, gold, ink, MicroTerrain, mix, smooth, Stage, useBeat, type BeatProps} from './Stage';

const Mould: React.FC = () => {
  const id = useId();
  return <g transform="translate(436 628)">
    <defs><radialGradient id={id} cx=".39" cy=".28" r=".85">
      <stop stopColor="#bed398" /><stop offset=".45" stopColor="#658d75" /><stop offset="1" stopColor="#284e50" />
    </radialGradient></defs>
    <ellipse cy="38" rx="236" ry="82" fill="#51313c" opacity=".42" />
    <path d="M-209 54Q-224 2-166-29Q-180-64-102-71Q-104-114-41-110Q2-157 47-105Q100-118 124-75Q194-83 192-31Q253-15 222 34
      Q238 88 159 78Q118 130 56 99Q-17 131-65 101Q-135 125-157 87Q-205 91-209 54Z"
      fill={`url(#${id})`} stroke="#2c4241" strokeWidth="7" />
    {Array.from({length: 24}, (_, i) => {
      const x = -182 + random(`mould-x${i}`) * 367;
      const y = -25 + random(`mould-y${i}`) * 114 - (1 - Math.abs(x) / 230) * 42;
      const h = 28 + random(`mould-h${i}`) * 64;
      return <g key={i} transform={`translate(${x} ${y}) rotate(${(random(i) - .5) * 40})`}>
        <path d={`M0 0Q2 ${-h / 2} -5 ${-h}m6 12-17-22m16 18 13-23`} fill="none" stroke="#385d50" strokeWidth="6" strokeLinecap="round" />
        <path d={`M-5 ${-h}l-9-13m8 10 3-20m3 24 13-15`} fill="none" stroke="#d2d6a1" strokeWidth="5" strokeLinecap="round" />
      </g>;
    })}
  </g>;
};

export type WallBreakerProps = BeatProps & {dishPlate?: string; mouldAction?: string};
export const WallBreaker: React.FC<WallBreakerProps> = ({
  caption, durationInFrames, dishPlate = 'micro-petri', mouldAction = 'penicillium/release',
}) => {
  const {f, p} = useBeat(durationInFrames);
  const id = useId();
  const arriving = smooth(p, .29, .55);
  const jam = smooth(p, .49, .60);
  const fail = smooth(p, .67, .88);
  const grow = smooth(p, .08, .51);
  const releaseFrame = f - Math.round((durationInFrames ?? 210) * .25);
  return <Stage f={f} p={p} caption={caption}>
    <Backdrop name={dishPlate} f={f}><MicroTerrain kind="agar" /></Backdrop>
    <Canvas>
      <defs><radialGradient id={id} cx=".35" cy=".27" r=".81">
        <stop stopColor="#cd9baf" /><stop offset=".49" stopColor="#925b86" /><stop offset="1" stopColor="#59384e" />
      </radialGradient></defs>
      <Actor action={mouldAction} at={[436, 563]} f={releaseFrame} size={300}><Mould /></Actor>
      {Array.from({length: 18}, (_, i) => {
        const move = smooth(p, .21 + i * .007, .49 + i * .009);
        const x = 550 + move * (560 + random(i) * 105);
        const y = 554 + (random(`stream${i}`) - .5) * 235 - Math.sin(move * Math.PI) * 97;
        return <circle key={i} cx={x} cy={y} r={4 + random(`dot${i}`) * 8}
          fill="#e4e7b3" stroke="#5e8570" strokeWidth="2" opacity={Math.sin(Math.PI * move) * .9} />;
      })}
      <g transform="translate(1236 477)">
        <ellipse cy="178" rx="284" ry="48" fill="#5d3940" opacity=".35" />
        <ellipse rx={230 + 21 * grow - 34 * fail} ry={144 + 24 * grow - 24 * fail}
          fill={`url(#${id})`} stroke="#613951" strokeWidth="7" opacity={1 - .62 * fail} />
        <path d="M-124-44Q-8-116 117-39M-120 18Q3-34 136 37" fill="none" stroke="#d6acb5" strokeWidth="9" strokeLinecap="round" opacity={.65 - .42 * fail} />
        {Array.from({length: 20}, (_, i) => {
          const a = i * Math.PI / 10 - Math.PI / 2;
          const join = i % 5 !== 4;
          const built = i < 11 ? 1 : join ? smooth(p, .12 + (i - 11) * .041, .21 + (i - 11) * .041) : 0;
          const x = Math.cos(a) * (254 + fail * (24 + 31 * random(i)));
          const y = Math.sin(a) * (166 + fail * 32);
          const turn = Math.atan2(166 * Math.cos(a), -254 * Math.sin(a)) * 180 / Math.PI;
          return built > 0 && <g key={i} opacity={built * (1 - .81 * fail)}
            transform={`translate(${x} ${y - 37 * (1 - built)}) rotate(${turn + fail * (i % 2 ? 25 : -25)})`}>
            <path d="M-35-17L34-20 39 14-36 18Z" fill={i % 2 ? '#a86576' : '#ba7d89'} stroke={ink} strokeWidth="5" />
            <path d="M-27-10L25-13" stroke="#edb994" strokeWidth="4" strokeLinecap="round" />
          </g>;
        })}
        <path d="M-260 52Q-288 24-263-7M-252 82q-21 7-24 24M-245-64q-19-7-24-24"
          stroke="#e4e7b3" strokeWidth="8" fill="none" strokeLinecap="round" opacity={arriving * (1 - .62 * fail)} />
        <g opacity={jam * (1 - fail)} fill="#bcd2a5" stroke="#415e4d" strokeWidth="4">
          {[-106, -68, -30].map((y, i) => <path key={y} transform={`translate(${-263 + i * 13} ${y}) rotate(-24)`}
            d="M-15-9H15V9H-15ZM-5-9v18M5-9v18" />)}
        </g>
      </g>
    </Canvas>
  </Stage>;
};

const EraArt: React.FC<{later?: boolean}> = ({later}) => {
  const id = useId();
  return <Canvas>
    <defs><radialGradient id={id} cx=".43" cy=".28" r=".85">
      <stop stopColor={later ? '#b57357' : '#daaf73'} /><stop offset=".6" stopColor={later ? '#714758' : '#92765d'} />
      <stop offset="1" stopColor="#382736" />
    </radialGradient></defs>
    <rect width="1920" height="1080" fill={`url(#${id})`} />
    {later ? <>
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M850 ${152 + i * 131}Q1418 ${247 + i * 117} 1930 ${84 + i * 123}`}
        fill="none" stroke={i % 2 ? '#4c3541' : '#96684e'} strokeWidth={i % 2 ? 42 : 15} opacity=".77" />)}
      <g transform="translate(1520 481) rotate(9)">
        <path d="M-173 177L-142 77Q-102 24-58 17v-78H52v78q90 25 121 108v57Z" fill="#705d69" stroke="#3d2c37" strokeWidth="10" />
        <path d="M-68-104H62L65-56H-71Z" fill="#b57a63" stroke="#3d2c37" strokeWidth="9" />
        <path d="M-139 83H139V158H-139Z" fill="#d5a573" opacity=".9" stroke="#3d2c37" strokeWidth="5" />
      </g>
    </> : <>
      <path d="M0 612Q412 440 970 546V1080H0Z" fill="#6f7770" opacity=".8" />
      <path d="M0 714Q408 583 985 655M-19 803Q313 718 761 756" stroke="#ffcf91" opacity=".42" strokeWidth="14" fill="none" />
      {[30, 155, 272, 401, 543, 651, 782].map((x, i) => {
        const y = 360 - i % 3 * 45;
        return <g key={x} fill={i % 2 ? '#865e4d' : '#9a7454'} stroke="#634638" strokeWidth="6">
          <path d={`M${x} 573V${y}l52-72 52 72v${573 - y}Z`} />
          <path d={`M${x + 21} ${y + 42}h22v38h-22Zm38 0h22v38h-22Z`} fill="#d1a674" opacity=".76" />
        </g>;
      })}
      <g transform="translate(390 402) rotate(-15)">
        <path d="M-82-85L105-73 100 151-92 140Z" fill="#bc925c" stroke="#4f3937" strokeWidth="9" />
        <circle r="44" cy="-16" fill="#74675f" stroke="#5b4136" strokeWidth="14" />
        <circle r="25" cy="-20" fill="#e4c487" stroke="#926a49" strokeWidth="5" />
        <path d="M-72 96H55M-24 64V135M20 85V119" stroke="#62493d" strokeWidth="10" strokeLinecap="round" />
      </g>
    </>}
  </Canvas>;
};

export type TimelineJumpProps = BeatProps & {
  fromYear?: number; toYear?: number; fromPlace?: string; toPlace?: string; fromPlate?: string; toPlate?: string;
};
export const TimelineJump: React.FC<TimelineJumpProps> = ({
  caption, durationInFrames, fromYear = 1683, toYear = 1865, fromPlace = 'Delft', toPlace = 'Glasgow',
  fromPlate = 'delft-canal', toPlate = 'glasgow-theatre',
}) => {
  const {f, p} = useBeat(durationInFrames);
  const travel = smooth(p, .18, .77);
  const year = Math.round(mix(fromYear, toYear, travel));
  const split = mix(1420, 530, travel);
  return <Stage f={f} p={p} caption={caption}>
    <Backdrop name={fromPlate} f={f}><EraArt /></Backdrop>
    <AbsoluteFill style={{clipPath: `inset(0 0 0 ${split}px)`}}>
      <Backdrop name={toPlate} f={f}><EraArt later /></Backdrop>
    </AbsoluteFill>
    <Canvas>
      <path d={`M${split} 0l-4 333 8 327-4 420`} fill="none" stroke="#f8bf80" strokeWidth="5" opacity=".73" />
      <path d="M590 313Q945 291 1330 312L1345 655Q928 671 572 650Z" fill="#31212d" opacity=".88"
        stroke="#dba972" strokeWidth="5" />
      <path d="M608 332Q927 312 1311 332L1322 635Q957 651 593 631Z" fill="none" stroke="#a57558" strokeWidth="2" />
      <text x="960" y="526" textAnchor="middle" fontFamily={F.title} fontSize="192" fill="#ffe5ac">{year}</text>
      <path d="M686 576H1234" stroke="#8a6858" strokeWidth="6" strokeLinecap="round" />
      <path d={`M686 576H${mix(686, 1234, travel)}`} stroke={gold} strokeWidth="6" strokeLinecap="round" />
      <circle cx={mix(686, 1234, travel)} cy="576" r="11" fill={gold} stroke={ink} strokeWidth="3" />
      <text x="687" y="618" fontFamily={F.serif} fontSize="27" fill="#ffe3b1">{fromYear}</text>
      <text x="1234" y="618" textAnchor="end" fontFamily={F.serif} fontSize="27" fill="#ffe3b1">{toYear}</text>
      <text x="212" y="787" fontFamily={F.hand} fontSize="49" fill="#ffeece" stroke="#352735" strokeWidth="8" paintOrder="stroke">{fromPlace}</text>
      <text x="1714" y="787" textAnchor="end" fontFamily={F.hand} fontSize="49" fill="#ffeece" stroke="#352735" strokeWidth="8" paintOrder="stroke">{toPlace}</text>
    </Canvas>
  </Stage>;
};
