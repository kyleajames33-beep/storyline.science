import React, {useId} from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {Grain, ramp} from '../../brand/Paint';
import {F, loadFonts} from '../../brand/fonts';
import houses from './snow-houses.json';

loadFonts();

const pump = {x: 648, y: 406};
const roads = [
  {d: 'M0 98Q406 107 759 95L1230 89', width: 47},
  {d: 'M0 407Q500 409 825 407L1230 409', width: 48},
  {d: 'M0 691L366 709L748 702L909 725L1230 718', width: 41},
  {d: 'M217 99L222 240L218 409L234 701', width: 38},
  {d: 'M522 95L531 285L530 409L545 708', width: 39},
  {d: 'M641 406L684 700', width: 43},
  {d: 'M895 97L894 409L907 725', width: 50},
  {d: 'M1154 91L1155 408L1154 716', width: 36},
  {d: 'M218 240L523 222', width: 30},
  {d: 'M537 515L657 501', width: 30},
  {d: 'M677 565L1152 565', width: 43},
  {d: 'M367 406L376 706', width: 32},
  {d: 'M908 249L1155 234', width: 34},
];

const streetLabels = [
  ['Great Marlborough Street', 438, 105, 0], ['Broad Street', 413, 413, 0], ['Poland St.', 900, 309, -90],
  ['Cambridge St.', 674, 554, 82], ['Peter Street', 991, 572, 0], ['Brewer Street', 952, 723, 0],
  ['Marshall St.', 535, 315, -90], ['Carnaby St.', 226, 305, -90], ['Berwick St.', 1160, 311, -90],
  ['Silver St.', 1027, 246, -3], ['King St.', 365, 235, -4],
] as const;

const blocks = [
  [31, 127, 164, 257], [249, 128, 251, 78], [245, 262, 264, 116], [552, 125, 306, 251],
  [927, 117, 207, 97], [927, 265, 207, 112],
  [27, 439, 170, 213], [252, 445, 94, 231], [390, 445, 119, 235], [553, 440, 73, 51],
  [566, 544, 77, 127], [717, 444, 150, 96], [737, 600, 147, 80],
  [934, 443, 192, 95], [938, 596, 194, 93],
] as const;

type Variant = 'fill' | 'reveal' | 'thumbnail';

const PaperPlan: React.FC<{clock: number; highlight: number; f: number; thumbnail?: boolean}> = ({clock, highlight, f, thumbnail}) => {
  const id = useId();
  return (
    <svg width={1200} height={760} viewBox="0 0 1200 760" style={{position: 'absolute', inset: 0}}>
      <defs>
        <pattern id={`${id}-hatch`} width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(41)">
          <path d="M0 0V10" stroke="#825d42" opacity=".29" strokeWidth="2" />
        </pattern>
        <radialGradient id={`${id}-paper`} cx=".48" cy=".44" r=".74">
          <stop stopColor="#f3dfb0" /><stop offset=".62" stopColor="#e3c18a" /><stop offset="1" stopColor="#9a603e" />
        </radialGradient>
        <radialGradient id={`${id}-glow`}>
          <stop stopColor="#fff0a7" stopOpacity=".7" /><stop offset="1" stopColor="#fca047" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1200" height="760" fill={`url(#${id}-paper)`} />
      {Array.from({length: 23}, (_, i) => <ellipse key={i} cx={random(`paper-x${i}`) * 1200} cy={random(`paper-y${i}`) * 760}
        rx={3 + random(`paper-r${i}`) * 40} ry={2 + i % 6 * 5} fill="#8f5333" opacity=".09" />)}
      <path d="M421 0Q417 240 423 478T418 760M0 499Q334 497 635 502T1200 499" fill="none" stroke="#986647" opacity=".33" strokeWidth="2" />
      <path d="M423 0Q419 240 425 478T420 760M0 501Q334 499 635 504T1200 501" fill="none" stroke="#fff6d2" opacity=".46" strokeWidth="2" />
      {roads.map(({d, width}) => <path key={d} d={d} stroke="#8b6648" strokeWidth={width + 4} fill="none" opacity=".64" />)}
      {roads.map(({d, width}) => <path key={d} d={d} stroke="#f3dba9" strokeWidth={width} fill="none" opacity=".96" />)}
      {blocks.map(([x, y, w, h], i) => (
        <g key={x + '-' + y} stroke="#815e41" opacity=".6">
          <path d={`M${x} ${y}l${w} ${(i % 3 - 1) * 4} -3 ${h} -${w - 4} -3Z`} fill={`url(#${id}-hatch)`} />
          {Array.from({length: Math.floor(w / 20)}, (_, n) => <path key={n} d={`M${x + 9 + n * 20} ${y + 1}l${n % 3 - 1} 18m-1 ${h - 42}l${n % 3 - 2} 20`} strokeWidth="1.1" />)}
        </g>
      ))}
      <path d="M273 528h59v100h-59z" fill="#a9a176" stroke="#6c6046" strokeWidth="2" />
      <text x="301" y="568" textAnchor="middle" fill="#493e2f" fontFamily={F.serif} fontSize="13"><tspan x="301">Golden</tspan><tspan x="301" dy="17">Square</tspan></text>
      <path d="M747 449h114v75H746z M928 142H1027V212H927Z" fill="#ad9b6c" stroke="#654d38" strokeWidth="2" />
      <g fill="#342921" fontFamily={F.serif} fontSize="15" textAnchor="middle">
        <text x="803" y="480"><tspan x="803">Lion Brewery</tspan><tspan x="803" dy="20" fontSize="12">50 Broad St.</tspan></text>
        <text x="976" y="174"><tspan x="976">Workhouse</tspan><tspan x="976" dy="20" fontSize="12">50 Poland St.</tspan></text>
      </g>
      <g fill="#533b2b" fontFamily={F.serif} fontSize={17} fontWeight={600} textAnchor="middle" style={{paintOrder: 'stroke', stroke: '#f2d9aa', strokeWidth: 3.5}}>
        {streetLabels.map(([label, x, y, a]) => <text key={label} x={x} y={y} transform={`rotate(${a} ${x} ${y})`}>{label}</text>)}
      </g>
      {highlight > 0 && <ellipse cx={pump.x} cy={pump.y} rx="295" ry="205" fill={`url(#${id}-glow)`} opacity={highlight} />}
      {houses.map(({frontage, x, y, angle, count, start}) => {
        const distance = Math.hypot(x - pump.x, y - pump.y);
        const emphasis = thumbnail ? 1 : 1 - highlight * .72 * ramp(distance, 130, 440);
        return <g key={frontage} transform={`translate(${x} ${y}) rotate(${angle})`} opacity={emphasis}>
          {Array.from({length: count}, (_, i) => <rect key={i} x="-6" y={-4 - i * 4.65} width="12" height="3.25" rx=".5"
            fill="#241812" opacity={ramp(clock, start + i * 6, start + i * 6 + 3)} />)}
        </g>;
      })}
      <path d="M613 320l13 0 19 78" fill="none" stroke="#6f4a34" strokeWidth="1.7" />
      <text x="608" y="325" textAnchor="end" fill="#543529" stroke="#eed29d" strokeWidth="3" style={{paintOrder: 'stroke'}} fontFamily={F.hand} fontWeight="600" fontSize={21}>No. 40</text>
      {highlight > 0 && <circle cx={pump.x} cy={pump.y} r={21 + (f % 58) * .64} fill="none" stroke="#ac412b" strokeWidth="3.2" opacity={highlight * (1 - (f % 58) / 58)} />}
      <circle cx={pump.x} cy={pump.y} r={thumbnail ? 22 : 15 + highlight * 5} fill="#a23c2b" stroke="#f9e4ac" strokeWidth={3} />
      <path d={`M${pump.x - 4} ${pump.y + 7}v-11q0-7 7-7h4m-11 6h-7v4m8 8h7`} stroke="#ffeed1" fill="none" strokeWidth="2.3" strokeLinecap="round" />
      <path d="M13 22V13H1187V746H13V738" fill="none" stroke="#764b34" opacity=".75" strokeWidth="2" />
    </svg>
  );
};

export const SnowMap: React.FC<{variant?: Variant}> = ({variant = 'fill'}) => {
  const f = useCurrentFrame();
  const thumbnail = variant === 'thumbnail';
  const highlight = variant === 'reveal' ? ramp(f, 28, 100) : thumbnail ? .97 : 0;
  const zoom = 1.11 + highlight * .18;
  const clock = variant === 'fill' ? Math.max(0, f - 10) : 999;
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: 'radial-gradient(ellipse at 58% 42%, #694833, #281b20 72%, #170f17)', color: '#ffe4b8'}}>
      <div style={{position: 'absolute', left: thumbnail ? 307 : 548, top: thumbnail ? 119 : 99, width: 1200, height: 760, overflow: 'hidden',
        transform: `rotate(${thumbnail ? -6 : -3 + highlight * 2}deg) scale(${thumbnail ? 1.33 : zoom})`, transformOrigin: '50% 50%',
        boxShadow: '0 49px 80px #130a11bf, 0 3px 12px #170c16', borderRadius: '4px 9px 8px 6px'}}>
        <PaperPlan clock={clock} highlight={highlight} f={f} thumbnail={thumbnail} />
        <Grain opacity={0.61} />
        <AbsoluteFill style={{background: 'radial-gradient(ellipse at 53% 42%, transparent 55%, #782e223b)'}} />
      </div>
      {!thumbnail && <div style={{position: 'absolute', top: 205, left: 95, width: 389}}>
        <div style={{fontFamily: F.serif, fontSize: 28, color: '#e3ae72'}}>Soho, London · 1854</div>
        <div style={{fontFamily: F.title, fontSize: 88, lineHeight: 1.04, margin: '12px 0 24px', textShadow: '0 6px #322026'}}>Broad Street</div>
        <div style={{width: 202, height: 2, background: '#b27951', marginBottom: 31}} />
        <div style={{fontFamily: F.serif, fontSize: 27, lineHeight: 1.58}}>
          <div><b style={{display: 'inline-block', width: 32, color: '#f3cc9d'}}>━</b> One cholera death</div>
          <div><b style={{display: 'inline-block', width: 32, color: '#e89973'}}>●</b> Broad Street pump</div>
        </div>
        {variant === 'reveal' && <div style={{fontFamily: F.hand, fontSize: 36, marginTop: 39, opacity: highlight, color: '#f2bf8d'}}>The heaviest losses cluster around the pump.</div>}
      </div>}
      <div style={{position: 'absolute', bottom: 47, left: 96, fontFamily: F.serif, fontSize: 25, color: '#f4d7aa', textShadow: '0 2px 5px #281b20'}}>
        Illustrative reconstruction · approximate house counts and timing
      </div>
      <Grain opacity={0.35} />
    </AbsoluteFill>
  );
};
