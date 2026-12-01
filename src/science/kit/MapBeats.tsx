import React, {useId} from 'react';
import {random} from 'remotion';
import {ramp} from '../../brand/Paint';
import {Backdrop, Canvas, gold, ink, mix, smooth, Stage, useBeat, type BeatProps, type Point} from './Stage';

const centre: Point = [960, 477];
const red = '#a53e37';
const teal = '#2c7067';
const cream = '#ffe3a6';

const PaperMap: React.FC<{fabric?: boolean; children?: React.ReactNode}> = ({fabric, children}) => {
  const id = useId();
  return <Canvas>
    <defs>
      <radialGradient id={id} cx=".44" cy=".32" r=".8"><stop stopColor={fabric ? '#e9c591' : '#f3d8a6'} />
        <stop offset=".66" stopColor={fabric ? '#b58355' : '#d7a872'} /><stop offset="1" stopColor="#8a5646" /></radialGradient>
      <pattern id={`${id}-weave`} width="11" height="10" patternUnits="userSpaceOnUse">
        <path d="M1 0v10m3-10v10" stroke="#6c4939" opacity=".3" />
        <path d="M0 6h11m-11 3h11" stroke="#ffeeaa" opacity=".55" />
      </pattern>
    </defs>
    <rect width="1920" height="1080" fill="#503335" />
    <path d="M-32 19Q839-3 1933 20L1941 1057Q1037 1083-24 1055Z" fill={`url(#${id})`} stroke={ink} strokeWidth="8" />
    {fabric && <><rect width="1920" height="1080" fill={`url(#${id}-weave)`} opacity=".66" />
      <path d="M42 58Q26 516 50 1026M1878 54Q1898 544 1870 1025" stroke="#724b3b" strokeWidth="5"
        strokeDasharray="13 10" fill="none" /></>}
    {Array.from({length: 13}, (_, i) => {
      const y = 80 + i * 79;
      return <path key={i} d={`M-20 ${y} C258 ${y - 112} 390 ${y + 168} 620 ${y + 48}
        S968 ${y - 94} 1186 ${y - 22} 1535 ${y + 120} 1950 ${y - 45}`} opacity=".25"
        fill="none" stroke="#815b41" strokeWidth={i % 4 === 0 ? 3 : 1.5} />;
    })}
    {children}
  </Canvas>;
};

const House: React.FC<{at: Point; angle?: number; s?: number; active?: boolean}> = ({at: [x, y], angle = 0, s = 1, active}) => (
  <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${s})`}>
    <path d="M-52 50l98 4 23 13-105 8Z" fill="#6f423c" opacity=".30" />
    <path d="M-49-15L50-12 51 52-51 49Z" fill={active ? '#e3b465' : '#c39262'} stroke={ink} strokeWidth="5" strokeLinejoin="round" />
    <path d="M-64-12L-4-65 65-13 50-3-53-3Z" fill={active ? '#a74f37' : '#7c5142'} stroke={ink} strokeWidth="5" strokeLinejoin="round" />
    <path d="M-52-15l48-38 53 40" fill="none" stroke="#e9b785" opacity=".77" strokeWidth="3" />
    <path d="M-39 14h18v15h-18Zm52 35V13h19v36" fill="#f2ce86" stroke={ink} strokeWidth="4" />
  </g>
);

const village: Point[] = [[350, 230], [570, 347], [390, 720], [700, 708], centre, [1200, 269], [1410, 400], [1440, 677], [1630, 575]];
const Village: React.FC<{fabric?: boolean; houseAt?: Point}> = ({fabric, houseAt}) => <PaperMap fabric={fabric}>
  <path d="M-30 443Q478 388 621 439T914 567Q1152 612 1420 499T1940 502M721-20Q765 123 711 246T775 538Q841 664 759 1100"
    fill="none" stroke="#8f603f" strokeWidth="18" opacity=".62" />
  <path d="M-30 443Q478 388 621 439T914 567Q1152 612 1420 499T1940 502M721-20Q765 123 711 246T775 538Q841 664 759 1100"
    fill="none" stroke="#e7c593" strokeWidth="12" strokeDasharray="8 16" />
  {village.filter((at) => !fabric || at !== centre).map((at, i) => <House key={i} at={at} angle={-6 + (i * 13) % 17} s={i === 4 ? 1.2 : .63} />)}
  {houseAt && <House at={houseAt} angle={-4} s={1.45} active />}
  {Array.from({length: 27}, (_, i) => {
    const x = 105 + random(`tree-x${i}`) * 1700;
    const y = i % 2 === 0 ? 152 + random(i) * 55 : 777 + random(i) * 78;
    return <path key={i} d={`M${x} ${y}l-14 19h29Z m0 19v11`} stroke="#625b48" strokeWidth="3" fill="#858059" opacity=".71" />;
  })}
</PaperMap>;

const Pin: React.FC<{at: Point; size?: number; color?: string; state?: 'protected' | 'watched' | 'isolated'}> = ({
  at: [x, y], size = 19, color = red, state,
}) => <g transform={`translate(${x} ${y}) scale(${size / 19})`}>
  <ellipse cy="9" rx="21" ry="15" fill="#513331" opacity=".3" />
  <circle r="19" fill={color} stroke={ink} strokeWidth="4" />
  <path d="M-12-8q6-8 16-6" fill="none" stroke={cream} strokeWidth="3" opacity=".8" strokeLinecap="round" />
  {state === 'protected' && <path d="M-9 1l6 6L9-6" fill="none" stroke={cream} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />}
  {state === 'watched' && <circle r="5" fill={cream} />}
  {state === 'isolated' && <path d="M-8-8L8 8M-8 8L8-8" stroke={cream} strokeWidth="4" strokeLinecap="round" />}
</g>;

const polar = (origin: Point, rx: number, ry: number, angle: number): Point => [
  origin[0] + rx * Math.cos(angle), origin[1] + ry * Math.sin(angle),
];

export type RingVaccinationProps = BeatProps & {
  caseAt?: Point; ringSize?: Point; contacts?: number; mapPlate?: string;
};
export const RingVaccination: React.FC<RingVaccinationProps> = ({
  caption, durationInFrames, caseAt = centre, ringSize: [rx, ry] = [402, 258], contacts = 12, mapPlate,
}) => {
  const {f, p} = useBeat(durationInFrames);
  const count = Math.max(4, Math.min(24, Math.floor(contacts)));
  const vaccine = smooth(p, .20, .52);
  const wave = smooth(p, .42, .76);
  const settled = ramp(p, .75, .93);
  const pulse = 1 + 4 * Math.sin(ramp(p, .08, .35) * Math.PI);
  return <Stage f={f} p={p} caption={caption}>
    <Backdrop name={mapPlate} f={f}><Village /></Backdrop>
    <Canvas>
      <ellipse cx={caseAt[0]} cy={caseAt[1]} rx={rx} ry={ry} fill="#7fbd94" fillOpacity={vaccine * .16}
        stroke={teal} strokeWidth="8" strokeDasharray="17 13" opacity={vaccine * .85} />
      <ellipse cx={caseAt[0]} cy={caseAt[1]} rx={Math.max(22, (rx - 33) * wave)} ry={Math.max(22, (ry - 33) * wave)}
        fill="#bd5840" fillOpacity=".12" stroke={red} strokeWidth="6" opacity={ramp(p, .42, .5) * (1 - settled)} />
      <circle cx={caseAt[0]} cy={caseAt[1]} r="45" fill="none" stroke={red} opacity=".61" strokeWidth="5" />
      <Pin at={caseAt} size={28 + pulse} />
      {Array.from({length: count}, (_, i) => {
        const a = i * 2 * Math.PI / count - Math.PI / 2;
        const at = polar(caseAt, rx, ry, a);
        const vaccinated = ramp(vaccine, i / count * .75, i / count * .75 + .24);
        const contact = polar(caseAt, (rx - 32) * wave, (ry - 32) * wave, a);
        return <g key={i}>
          <Pin at={at} size={18} color="#8e705c" />
          <g opacity={vaccinated}><Pin at={at} size={24} color={teal} state="protected" /></g>
          <g opacity={ramp(p, .5, .58) * (1 - settled)}><Pin at={contact} size={12} /></g>
        </g>;
      })}
    </Canvas>
  </Stage>;
};

export type Contact = {at: Point; parent: number; symptomatic?: boolean};
const network: readonly Contact[] = [
  {at: centre, parent: -1, symptomatic: true},
  {at: [720, 340], parent: 0},
  {at: [1190, 335], parent: 0, symptomatic: true},
  {at: [1250, 660], parent: 0},
  {at: [696, 664], parent: 0},
  {at: [395, 280], parent: 1},
  {at: [470, 421], parent: 1},
  {at: [1493, 236], parent: 2},
  {at: [1530, 419], parent: 2, symptomatic: true},
  {at: [1570, 699], parent: 3},
  {at: [1119, 794], parent: 3},
  {at: [465, 737], parent: 4},
  {at: [288, 410], parent: 6},
  {at: [1694, 326], parent: 8},
];
export type ContactTraceProps = BeatProps & {contacts?: readonly Contact[]; mapPlate?: string};
export const ContactTrace: React.FC<ContactTraceProps> = ({
  caption, durationInFrames, contacts = network, mapPlate,
}) => {
  const {f, p} = useBeat(durationInFrames);
  const isolated = smooth(p, .62, .86);
  return <Stage f={f} p={p} caption={caption}>
    <Backdrop name={mapPlate} f={f}><PaperMap /></Backdrop>
    <Canvas>
      {contacts.map(({parent, at: [x, y]}, i) => {
        if (parent < 0 || parent >= i) return null;
        const [sx, sy] = contacts[parent].at;
        const start = .08 + .39 * i / contacts.length;
        const grow = smooth(p, start, start + .15);
        const ex = mix(sx, x, grow);
        const ey = mix(sy, y, grow);
        return <g key={i} opacity={(1 - isolated * .27) * ramp(grow, 0, .1)} fill="none">
          <path d={`M${sx} ${sy}Q${(sx + ex) / 2 + 18 * grow} ${(sy + ey) / 2 - 27 * grow} ${ex} ${ey}`}
            stroke={ink} strokeWidth="7" />
          <path d={`M${sx} ${sy}Q${(sx + ex) / 2 + 18 * grow} ${(sy + ey) / 2 - 27 * grow} ${ex} ${ey}`}
            stroke={cream} strokeWidth="2" strokeDasharray="5 11" />
        </g>;
      })}
      {contacts.map(({at, symptomatic}, i) => {
        const show = i === 0 ? 1 : ramp(p, .18 + .39 * i / contacts.length, .23 + .39 * i / contacts.length);
        const alert = i === 0 ? 1 : symptomatic ? ramp(p, .54, .64) : 0;
        return <g key={i} opacity={show}>
          <Pin at={at} size={i === 0 ? 30 : 22} color={teal} state="watched" />
          <g opacity={alert}><Pin at={at} size={i === 0 ? 30 : 22} /></g>
          {(i === 0 || symptomatic) && <g opacity={isolated}>
            <circle cx={at[0]} cy={at[1]} r={i === 0 ? 59 : 47} fill="none" stroke="#863d36" strokeWidth="7" strokeDasharray="9 6" />
            <Pin at={at} size={i === 0 ? 30 : 22} state="isolated" />
          </g>}
        </g>;
      })}
    </Canvas>
  </Stage>;
};

const marks: Point[] = [[353, 327], [608, 604], [411, 673], [1259, 315], [1438, 547], [1548, 662], [700, 360]];
export type FeedBagMapProps = BeatProps & {houseAt?: Point; otherMarks?: readonly Point[]; mapPlate?: string};
export const FeedBagMap: React.FC<FeedBagMapProps> = ({
  caption, durationInFrames, houseAt = centre, otherMarks = marks, mapPlate = 'verandah-feedbag-topdown',
}) => {
  const {f, p} = useBeat(durationInFrames);
  const spotlight = smooth(p, .67, .85);
  const pin = smooth(p, .80, .94);
  return <Stage f={f} p={p} caption={caption}>
    <Backdrop name={mapPlate} f={f}><Village fabric houseAt={houseAt} /></Backdrop>
    <Canvas>
      <ellipse cx={houseAt[0]} cy={houseAt[1] + 56} rx="216" ry="193" fill="#ffeeb1" opacity={spotlight * .33}
        style={{filter: 'blur(30px)'}} />
      <path d={`M${houseAt[0] - 172} ${houseAt[1] + 5}c54-129 315-138 361 2s-55 233-239 204-186-106-125-195`}
        fill="none" stroke="#8f3c31" strokeWidth="8" strokeLinecap="round" pathLength="1"
        strokeDasharray={`${spotlight} 1`} opacity={spotlight} />
      {otherMarks.map((at, i) => <g key={i} opacity={ramp(p, .08 + i * .23 / otherMarks.length, .12 + i * .23 / otherMarks.length) * (1 - spotlight * .32)}>
        <Pin at={at} size={13} color="#83534a" />
      </g>)}
      {Array.from({length: 14}, (_, i) => {
        const angle = i * 2.4;
        const radius = 41 + Math.sqrt(i) * 28;
        const at: Point = [houseAt[0] + Math.cos(angle) * radius, houseAt[1] + 104 + Math.sin(angle) * radius * .49];
        const entry = smooth(p, .27 + i * .027, .33 + i * .027);
        return <g key={i} opacity={entry}><Pin at={at} size={12 + i % 3} /></g>;
      })}
      <g opacity={pin} transform={`translate(${houseAt[0] + 116} ${houseAt[1] + 4 - (1 - pin) * 93})`}>
        <path d="M0-77C-47-77-47-21 0 22 47-21 47-77 0-77Z" fill="#a23f35" stroke={ink} strokeWidth="7" />
        <circle cy="-48" r="12" fill={gold} stroke={ink} strokeWidth="3" />
      </g>
    </Canvas>
  </Stage>;
};
