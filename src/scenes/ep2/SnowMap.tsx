import React, {useId} from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {Grain, ramp} from '../../brand/Paint';
import {F, loadFonts} from '../../brand/fonts';
import houses from './snow-houses.json';

loadFonts();

// Clockwise rotation of the 1855 parish map, with secondary alleys simplified.
const pump = {x: 618, y: 406};
const roads = [
  {d: 'M0 38L209 40L727 42', width: 39},
  {d: 'M411 411Q630 403 725 393L967 379', width: 42},
  {d: 'M967 379L1107 367', width: 26},
  {d: 'M0 627L193 594L413 556L646 526L775 524L956 520', width: 31},
  {d: 'M207 42L199 146L237 382L289 575', width: 33},
  {d: 'M404 139L411 411L432 551', width: 33},
  {d: 'M642 404L655 526L714 754', width: 33},
  {d: 'M730 0L722 156L716 393', width: 36},
  {d: 'M955 153L967 379L978 577L1010 760', width: 30},
  {d: 'M1100 0L1107 367L1106 692', width: 34},
  {d: 'M724 155L1102 143', width: 32},
  {d: 'M775 395L781 616L980 591L1105 579', width: 27},
  {d: 'M23 338L240 304L409 299', width: 27},
  {d: 'M190 600L229 720L401 686L365 566', width: 24},
  {d: 'M526 539L576 760', width: 24},
  {d: 'M535 402L534 266', width: 18},
  {d: 'M797 319L921 311', width: 18},
];

const streetLabels = [
  ['Great Marlborough Street', 425, 49, 0], ['Broad Street', 532, 411, -2], ['Poland St.', 724, 258, -88],
  ['Cambridge St.', 691, 653, 76], ['Peter St.', 878, 616, -8], ['Silver St.', 513, 550, -7],
  ['Marshall St.', 419, 210, 89], ['Carnaby St.', 236, 243, 81], ['Berwick St.', 977, 474, 85],
  ['Wardour St.', 1112, 566, 90], ['Portland Street', 856, 159, -2], ['Dufours Pl.', 542, 338, -90],
] as const;

const blocks = [
  [22, 67, 155, 228], [231, 67, 169, 65], [257, 155, 133, 125], [435, 65, 252, 176],
  [438, 273, 82, 113], [552, 263, 143, 113], [748, 177, 192, 104], [753, 336, 188, 32],
  [1125, 211, 114, 141], [987, 169, 100, 177],
  [30, 365, 184, 208], [273, 334, 114, 198], [449, 440, 171, 65],
  [674, 427, 77, 77], [796, 421, 146, 87], [1000, 401, 77, 150],
  [248, 601, 119, 55], [438, 570, 68, 183], [566, 571, 79, 174],
  [809, 542, 128, 39], [801, 638, 163, 112], [1024, 604, 61, 137],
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
      <path d="M219 700l160-31 16 71-155 28Z" fill="#a9a176" stroke="#6c6046" strokeWidth="2" />
      <text x="306" y="710" textAnchor="middle" fill="#493e2f" fontFamily={F.serif} fontSize="13"><tspan x="306">Golden</tspan><tspan x="306" dy="17">Square</tspan></text>
      <path d="M792 414l91-5 3 111-90 1Z M466 103H668L664 227H464Z" fill="#ad9b6c" stroke="#654d38" strokeWidth="2" />
      <g fill="#342921" fontFamily={F.serif} fontSize="15" textAnchor="middle">
        <text x="838" y="454"><tspan x="838">Lion</tspan><tspan x="838" dy="17">Brewery</tspan><tspan x="838" dy="18" fontSize="11">50 Broad St.</tspan></text>
        <text x="567" y="156" fontSize="20"><tspan x="567">Workhouse</tspan><tspan x="567" dy="25" fontSize="14">50 Poland St.</tspan></text>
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
      <path d="M590 503l28 0 6-64" fill="none" stroke="#6f4a34" strokeWidth="1.7" />
      <text x="584" y="510" textAnchor="end" fill="#543529" stroke="#eed29d" strokeWidth="3" style={{paintOrder: 'stroke'}} fontFamily={F.hand} fontWeight="600" fontSize={21}>No. 40</text>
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
  const zoom = 1.08 + highlight * .14;
  const clock = variant === 'fill' ? Math.max(0, f - 10) : 999;
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: 'radial-gradient(ellipse at 58% 42%, #694833, #281b20 72%, #170f17)', color: '#ffe4b8'}}>
      <div style={{position: 'absolute', left: thumbnail ? 307 : 573, top: thumbnail ? 119 : 99, width: 1200, height: 760, overflow: 'hidden',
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
          <div><b style={{display: 'inline-block', width: 32, color: '#211815', background: '#e8ca98', lineHeight: 1.05, textAlign: 'center', marginRight: 5}}>━</b> One cholera death</div>
          <div><b style={{display: 'inline-block', width: 32, color: '#e89973', textAlign: 'center', marginRight: 5}}>●</b> Broad Street pump</div>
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
