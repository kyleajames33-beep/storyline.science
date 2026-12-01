import React, {useId} from 'react';
import {random} from 'remotion';
import {Cholera, Pox, Strep} from '../Rigs';
import {Actor, ink, type Point} from './Stage';

export type GermKind = 'strep' | 'vibrio' | 'typhoid' | 'anthrax' | 'smallpox' | 'cowpox' | 'ebola';

const actions: Partial<Record<GermKind, string>> = {
  strep: 'strep/chain-swim',
  vibrio: 'vibrio/swim',
  typhoid: 'typhoid/hide',
  smallpox: 'smallpox/advance',
};

const OtherGerm: React.FC<{kind: 'typhoid' | 'anthrax' | 'ebola'; f: number}> = ({kind, f}) => {
  const id = useId();
  if (kind === 'ebola') {
    const thread = 'M-122 31C-59 67 43 53 78 8S77-74 28-53Q-4-40 13-19';
    return <g fill="none" strokeLinecap="round">
      <path d={thread} stroke="#35443e" strokeWidth="24" />
      <path d={thread} stroke="#a5b899" strokeWidth="16" />
      <path d={thread} stroke="#ebd9ae" strokeWidth="5" transform="translate(0 -4)" />
    </g>;
  }

  const typhoid = kind === 'typhoid';
  const body = typhoid
    ? 'M-83 36C-137 33-145-40-88-48Q0-57 80-41C142-28 126 42 75 45Q-8 55-83 36Z'
    : 'M-42-33Q-36-45 35-42L44-32 42 31Q29 39-37 39L-46 28Z';
  return <>
    <defs><linearGradient id={id} x2=".23" y2="1">
      <stop stopColor={typhoid ? '#ffe093' : '#e19072'} />
      <stop offset=".45" stopColor={typhoid ? '#b77a39' : '#77616c'} />
      <stop offset="1" stopColor={typhoid ? '#754335' : '#35303d'} />
    </linearGradient></defs>
    {typhoid && Array.from({length: 10}, (_, i) => {
      const a = i * Math.PI / 5;
      const x = Math.cos(a) * 99;
      const y = Math.sin(a) * 40;
      return <path key={i} d={`M${x} ${y} q${x / 9 + 9} ${y / 2 - 12} ${x / 4} ${y * .65}
        t${x / 4} ${y * .8 + Math.sin(f / 6 + i) * 12}`} fill="none" stroke="#efb669" strokeWidth="4" />;
    })}
    {(typhoid ? [0] : [-82, 0, 82]).map((x) => <g key={x} transform={`translate(${x} 0)`}>
      <path d={body} fill={`url(#${id})`} stroke={ink} strokeWidth="5" />
      {Array.from({length: 16}, (_, i) => <ellipse key={i} cx={(random(i) - .5) * (typhoid ? 180 : 65)}
        cy={(random(`spot${i}`) - .5) * 52} rx={3 + random(`r${i}`) * 5} ry={2.5} fill={ink} opacity=".5" />)}
    </g>)}
  </>;
};

export const Germ: React.FC<{
  kind: GermKind; at: Point; f: number; size: number; angle?: number; action?: string; beads?: number;
}> = ({kind, at: [x, y], f, size, angle = 0, action = actions[kind], beads = 3}) => {
  const pox = kind === 'smallpox' || kind === 'cowpox';
  const s = size / (kind === 'strep' || pox ? 92 : 118);
  return <Actor action={action} at={[x, y]} f={f} size={size} angle={angle}>
    {kind === 'strep' ? <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <Strep x={-(beads - 1) * 35.5 * s} y={0} f={f} s={s} beads={beads} />
    </g> : kind === 'vibrio' ? <Cholera x={x} y={y} f={f} s={s} angle={angle} />
      : kind === 'smallpox' || kind === 'cowpox' ? <Pox x={x} y={y} f={f} s={s} a={angle} evil={kind === 'smallpox'} />
      : <g transform={`translate(${x} ${y + Math.sin(f / 13) * 7}) rotate(${angle}) scale(${s})`}>
        <OtherGerm kind={kind} f={f} />
      </g>}
  </Actor>;
};
