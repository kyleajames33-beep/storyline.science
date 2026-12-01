import React, {useId} from 'react';
import {getStaticFiles, random} from 'remotion';

type Rig = {x: number; y: number; f: number; s?: number; angle?: number; phase?: number};

const propSource = (name: string) => (getStaticFiles() ?? []).find((file) => file.name === `props/${name}.png`)?.src;
const eyeShut = (f: number, phase: number) => ((f + phase + 18) % 83 + 83) % 83 < 5;

const Flecks: React.FC<{count?: number; rx: number; ry: number; color: string}> = ({count = 35, rx, ry, color}) => (
  <g fill={color}>
    {Array.from({length: count}, (_, i) => {
      const radius = Math.sqrt(random(`radius${i}`));
      return <ellipse key={i} cx={Math.cos(i * 2.4) * radius * rx} cy={Math.sin(i * 2.4) * radius * ry}
        rx={1 + random(`size${i}`) * 3} ry={0.8 + random(`tick${i}`) * 2}
        opacity={0.12 + random(`alpha${i}`) * 0.32} />;
    })}
  </g>
);

// The texture is a horizontal strip of six beads, with the lead bead on the left.
export const Strep: React.FC<Rig & {beads?: number}> = ({x, y, f, s = 1, angle = 0, phase = 0, beads = 6}) => {
  const id = useId();
  const art = propSource('strep-chain');
  const blink = eyeShut(f, phase);
  return (
    <g transform={`translate(${x} ${y + Math.sin(f / 12 + phase) * 8}) rotate(${angle}) scale(${s})`}>
      <defs>
        <clipPath id={`${id}-bead`}><circle r="41" /></clipPath>
        <radialGradient id={id} cx=".28" cy=".23" r=".84">
          <stop stopColor="#e8ad9d" /><stop offset=".39" stopColor="#a76299" /><stop offset="1" stopColor="#382047" />
        </radialGradient>
      </defs>
      {Array.from({length: beads}, (_, k) => {
        const i = beads - 1 - k;
        const bend = Math.sin(i * 0.85 + f / 10 + phase);
        const painted = i === 0 ? 120 : 449 + ((i - 1) % 4) * 149;
        return <g key={i} transform={`translate(${i * 71} ${bend * (5 + i * 2)}) rotate(${bend * 9})`}>
          <circle r="44" stroke="#2d1831" strokeWidth="4" fill={`url(#${id})`} />
          {art && <g clipPath={`url(#${id}-bead)`}>
            <svg x={-46} y={-46} width={92} height={92} viewBox={`${painted - 81} 428 162 162`}>
              <image href={art} width={1024} height={1024} />
            </svg>
          </g>}
          {!art && <Flecks rx={39} ry={39} color="#e3a687" />}
          {i === 0 && (!art || blink) && <>
            {blink && <path d="M-34 0 Q-12 -12 4 2 Q19 -10 32 -4 L27 17 L-25 19Z" fill="#663554" />}
            <path d="M-29 -1 Q-18 13 -6 5 M5 5 Q16 13 27 -3" fill="none" stroke="#2f1826" strokeWidth="5" strokeLinecap="round" />
            {!blink && <path d="M-26 2 Q-14 5 -9 8 M8 8 Q16 6 23 2" fill="none" stroke="#ffdb9f" strokeWidth="5" strokeLinecap="round" />}
          </>}
        </g>;
      })}
    </g>
  );
};

export const Cholera: React.FC<Rig> = ({x, y, f, s = 1, angle = 0, phase = 0}) => {
  const id = useId();
  const art = propSource('vibrio');
  const time = f + phase;
  const tail = Array.from({length: 12}, (_, i) => {
    const dx = i * 11;
    return `${-63 - dx} ${23 + Math.sin(time / 3 - i * 0.72) * dx * 0.18 - dx * .22}`;
  }).join(' L ');
  return (
    <g transform={`translate(${x} ${y + Math.sin(time / 9) * 6}) rotate(${angle + Math.sin(time / 7) * 6}) scale(${s})`}>
      <defs>
        <linearGradient id={id} x2=".68" y2="1">
          <stop stopColor="#f4dd8c" /><stop offset=".37" stopColor="#a4ad5d" /><stop offset="1" stopColor="#39462d" />
        </linearGradient>
      </defs>
      {art ? (
        <g transform={`skewY(${Math.sin(time / 4) * 13})`}>
          <image href={art} x={-145} y={-145} width={290} height={290} />
        </g>
      ) : <>
        <path d={`M-56 20 L ${tail}`} fill="none" stroke="#24362a" strokeWidth="7" strokeLinecap="round" />
        <path d={`M-56 20 L ${tail}`} fill="none" stroke="#ceba70" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M-72 13C-54-32 21-62 67-31 89-15 76 10 52 7 4-2-23 14-45 34-63 50-82 37-72 13Z"
          fill={`url(#${id})`} stroke="#303422" strokeWidth="6" />
        <path d="M-62 10Q-20-41 42-33M-59 16l10-11" stroke="#ffd79c" opacity=".65" strokeWidth="4" fill="none" strokeLinecap="round" />
        <Flecks rx={42} ry={9} color="#f6e091" />
        <ellipse cx={55} cy={-13} rx={10} ry={eyeShut(f, phase) ? 1 : 7} fill="#fff0b1" />
        <path d="M44-23l22 4" stroke="#342721" strokeWidth="4.5" strokeLinecap="round" />
        {!eyeShut(f, phase) && <circle cx={59} cy={-13} r="3.7" fill="#302721" />}
      </>}
    </g>
  );
};

export const RedCell: React.FC<Rig> = ({x, y, f, s = 1, angle = 0, phase = 0}) => {
  const id = useId();
  const time = f + phase;
  return (
    <g transform={`translate(${x} ${y + Math.sin(time / 14) * 11}) rotate(${angle + Math.sin(time / 22) * 25}) scale(${s} ${s * (0.72 + Math.cos(time / 27) * 0.25)})`}>
      <defs>
        <radialGradient id={id} cx=".43" cy=".37" r=".66">
          <stop stopColor="#c45b53" /><stop offset=".39" stopColor="#58202d" /><stop offset=".69" stopColor="#f27d52" /><stop offset="1" stopColor="#782033" />
        </radialGradient>
      </defs>
      <path d="M-78-3C-76-42-26-61 12-53 57-50 84-34 82 4 82 46 26 58-13 56-54 54-81 30-78-3Z"
        fill={`url(#${id})`} stroke="#5b2333" strokeWidth="6" />
      <Flecks rx={69} ry={41} color="#f78663" />
      <path d="M-63-20Q-42-47-10-43M-67-13l-3 8" fill="none" stroke="#ffa77a" strokeWidth="4" opacity=".76" strokeLinecap="round" />
    </g>
  );
};

export const poxBody = 'M-50-17Q-50-37-29-37L29-37Q50-36 51-16L51 15Q50 37 30 37L-29 36Q-51 36-51 16Z';

export const Pox: React.FC<Rig & {a?: number; evil?: boolean; hands?: number; caught?: number}> = ({x, y, f, s = 1, a = 0, evil, hands = 0, caught = 0}) => {
  const id = useId();
  const edge = evil ? '#24192b' : '#5d3d32';
  const blink = eyeShut(f, x % 60);
  return (
    <g transform={`translate(${x} ${y + Math.sin(f / 9 + x) * 3}) rotate(${a}) scale(${s})`} opacity={1 - caught * 0.38}>
      <defs><linearGradient id={id} x2=".42" y2="1">
        <stop stopColor={evil ? '#bd7e72' : '#ffe2a0'} /><stop offset=".45" stopColor={evil ? '#784957' : '#c69b66'} />
        <stop offset="1" stopColor={evil ? '#433047' : '#805c44'} />
      </linearGradient></defs>
      {hands > 0 && [-1, 1].map((side) => <path key={side} d={`M ${side * 42} 1Q ${side * 61} 11 ${side * 64} ${-57 * hands} m-4 1l-3-7m7 5v-8m3 8l4-7`}
        stroke={edge} strokeWidth="5" fill="none" strokeLinecap="round" />)}
      <path d={poxBody} fill={`url(#${id})`} stroke={edge} strokeWidth="5" />
      <path d="M-42-18q0-12 17-12h33" fill="none" stroke="#ffd49e" opacity=".58" strokeWidth="3" strokeLinecap="round" />
      <Flecks rx={44} ry={29} color={evil ? '#d88773' : '#ffe4ac'} />
      <path d="M-31 4Q-28-11-17-9Q0 3 17-9Q29-11 32 4Q28 22 16 17Q0 7-16 17Q-28 22-31 4Z"
        fill={evil ? '#a64545' : '#a97650'} opacity=".67" />
      {[-17, 17].map((eye) => <g key={eye}>
        <ellipse cx={eye} cy={-7} rx="8" ry={blink ? 1.7 : 6} fill={evil ? '#ff8562' : '#ffedbf'} />
        <path d={`M ${eye - 10} -16 l 18 ${evil ? (eye < 0 ? 6 : -6) : 2}`} stroke={edge} strokeWidth="3" strokeLinecap="round" />
        {!blink && <circle cx={eye - 2} cy={-6} r="2.7" fill={edge} />}
      </g>)}
    </g>
  );
};

export const WBC: React.FC<Rig & {look?: number}> = ({x, y, f, s = 1, look = 0, phase = 0}) => {
  const id = useId();
  const time = f + phase;
  const blink = eyeShut(f, phase);
  const membrane = Array.from({length: 48}, (_, i) => {
    const theta = i * Math.PI / 24;
    const r = 105 + Math.sin(theta * 5 + time / 14) * 5 + Math.sin(theta * 7 - time / 19) * 3;
    return `${Math.cos(theta) * r} ${Math.sin(theta) * r}`;
  }).join(' L ');
  return (
    <g transform={`translate(${x} ${y + Math.sin(time / 17) * 6}) scale(${s})`}>
      <defs><radialGradient id={id} cx=".31" cy=".22" r=".83">
        <stop stopColor="#fff5da" /><stop offset=".53" stopColor="#cfbcd5" /><stop offset="1" stopColor="#71577e" />
      </radialGradient></defs>
      <path d={`M ${membrane} Z`} fill={`url(#${id})`} stroke="#4c3858" strokeWidth="6" strokeLinejoin="round" />
      <path d="M-82-30Q-67-76-27-85" stroke="#ffe8cb" strokeWidth="4" fill="none" strokeLinecap="round" />
      <Flecks rx={89} ry={88} color="#a082b1" />
      <path d="M-31 5C-9 1-6 21 1 22 28 1 55 15 53 30 51 64 19 59 1 49-18 69-52 57-55 36-57 24-48 10-31 5Z"
        fill="#8c6b9f" fillOpacity=".78" stroke="#765583" strokeWidth="3" />
      {[-26, 26].map((eye) => <g key={eye}>
        <ellipse cx={eye} cy="-29" rx="16" ry={blink ? 2 : 18} fill="#fff3df" stroke="#503a59" strokeWidth="3.5" />
        {!blink && <circle cx={eye + 3 + look * .5} cy="-28" r="7" fill="#332539" />}
      </g>)}
      <path d="M-47-56l35 11m24 0l35-11" stroke="#503a59" strokeWidth="7" strokeLinecap="round" />
    </g>
  );
};

export const Antibody: React.FC<{x: number; y: number; a?: number; s?: number}> = ({x, y, a = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinecap="round" strokeLinejoin="round" fill="none">
    <path d="M0 24L0 0-17-19M0 0L17-19" stroke="#513832" strokeWidth="13" />
    <path d="M0 24L0 0-17-19M0 0L17-19" stroke="#d7a75e" strokeWidth="8" />
    <path d="M-2 19V1L-17-17M1-2L15-19" stroke="#ffda9a" strokeWidth="2.5" />
    <circle cx="-17" cy="-19" r="5" fill="#fff0ab" /><circle cx="17" cy="-19" r="5" fill="#fff0ab" />
  </g>
);

