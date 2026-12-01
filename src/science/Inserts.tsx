import React, {useId} from 'react';
import {AbsoluteFill, Easing, random, useCurrentFrame} from 'remotion';
import {Dust, Grain, ramp} from '../brand/Paint';
import {F, loadFonts} from '../brand/fonts';
import {hasPlate, Plate} from '../scene/Plate';
import {MateEye} from './Beats';
import {Cholera, RedCell, Strep} from './Rigs';
import {BeatKnowYou, BeatPosters} from './BeatsEp3';

loadFonts();

const dissolve = (f: number, a: number, b: number) => Easing.inOut(Easing.cubic)(ramp(f, a, b));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ink = '#47242b';

const World: React.FC<{name?: string; f: number; color: string; children?: React.ReactNode}> = ({name, f, color, children}) => (
  <AbsoluteFill style={{overflow: 'hidden', background: color}}>
    {name && hasPlate(name) && <Plate name={name} f={f} />}
    {children}
    <Dust frame={f} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 44%, transparent 42%, #160d18a0 100%)'}} />
    <Grain opacity={0.4} />
  </AbsoluteFill>
);

const Stage: React.FC<{children: React.ReactNode; opacity?: number}> = ({children, opacity = 1}) => (
  <svg width={1920} height={1080} style={{position: 'absolute', opacity}}>{children}</svg>
);

const Note: React.FC<{title: string; detail?: string; opacity?: number}> = ({title, detail, opacity = 1}) => (
  <div style={{position: 'absolute', left: 100, right: 94, bottom: 71, opacity, fontFamily: F.serif, color: '#fff0d7',
    textShadow: '0 3px 5px #24141d', background: 'linear-gradient(90deg,#24141deb,#24141dbb 68%,transparent)',
    padding: '17px 28px 20px', borderLeft: '3px solid #d99d65'}}>
    <div style={{fontFamily: F.hand, fontSize: 49}}>{title}</div>
    {detail && <div style={{fontSize: 29, marginTop: 5}}>{detail}</div>}
  </div>
);

export const ScalpelToBlood: React.FC = () => {
  const f = useCurrentFrame();
  const skin = dissolve(f, 117, 137);
  const blood = dissolve(f, 232, 252);
  const scrape = ramp(f, 36, 134);
  const crawl = ramp(f, 124, 241);
  const generations = 2 ** Math.min(3, Math.max(0, Math.floor((f - 273) / 41)));
  return (
    <MateEye f={f} dur={450}>
      {skin < 1 && <World name="micro-scalpel-cliff" f={f} color="#563b32">
        <Stage>
          {[0, 1, 2].map((i) => <Strep key={i} x={mix(670, 1320, scrape) + i * 114} y={mix(406, 494, scrape) - i * 76}
            angle={169 - scrape * 40 - i * 5} s={.83 - i * .11} f={f} phase={i * 14} />)}
        </Stage>
      </World>}
      {skin > 0 && blood < 1 && <AbsoluteFill style={{opacity: skin}}>
        <World name="micro-fingertip-ridges" f={f} color="#975342">
          <Stage>
            <path d="M1413 368C1462 410 1549 445 1639 418C1584 466 1482 477 1413 368Z" fill="#5b253b" stroke="#8b3b40" strokeWidth="8" />
            <path d="M1413 368C1472 445 1565 445 1639 418" fill="none" stroke="#e7986b" strokeWidth="4" opacity=".62" />
            {[0, 1, 2].map((i) => <g key={i} opacity={1 - ramp(f, 222 + i * 7, 241 + i * 7)}>
              <Strep x={mix(453 - i * 147, 1533 + i * 12, crawl)} y={mix(612 - i * 102, 427, crawl)} angle={168 + i * 12} s={.85 - i * .1} f={f} phase={i * 9} />
            </g>)}
          </Stage>
        </World>
      </AbsoluteFill>}
      {blood > 0 && <AbsoluteFill style={{opacity: blood}}>
        <World name="micro-bloodstream" f={f} color="#652b36">
          <Stage>
            {Array.from({length: 12}, (_, i) => <RedCell key={i} x={(1000 + i * 271 + f * (2 + i % 4)) % 2210 - 145}
              y={110 + (i * 161) % 795} s={.65 + (i % 4) * .34} angle={i * 37} phase={i * 9} f={f} />)}
            {Array.from({length: generations}, (_, i) => {
              const a = i * 2.4 + f / 96;
              const r = Math.sqrt(i) * 191;
              const age = i === 0 ? 1 : ramp(f, 273 + Math.ceil(Math.log2(i + 1)) * 41, 282 + Math.ceil(Math.log2(i + 1)) * 41);
              return <g key={i} opacity={age}><Strep x={960 + r * Math.cos(a)} y={520 + r * .55 * Math.sin(a)}
                s={.83 - i * .028} f={f} angle={i * 47 + f * .32} phase={i * 6} beads={4} /></g>;
            })}
          </Stage>
        </World>
      </AbsoluteFill>}
      {f < 241 ? <Note title={f < 128 ? 'Streptococcus on the blade' : 'The chains slip into the cut'}
        detail={f < 128 ? 'Bacteria too small for the eye to see.' : undefined} opacity={ramp(f, 25, 46)} />
        : <Note title="Into the bloodstream" detail="The bacteria divide and multiply." opacity={blood} />}
    </MateEye>
  );
};

const Glass: React.FC<{f: number}> = ({f}) => {
  const id = useId();
  const z = 1 + 2.8 * dissolve(f, 44, 93);
  return (
    <World name="snowroom" f={f} color="#46332a">
      <AbsoluteFill style={{background: '#2c202285'}} />
      <Stage>
        <defs>
          <linearGradient id={id} x2=".76" y2="1"><stop stopColor="#ffda9c" stopOpacity=".52" /><stop offset=".5" stopColor="#80b7ad" stopOpacity=".17" /><stop offset="1" stopColor="#39655d" stopOpacity=".75" /></linearGradient>
        </defs>
        <g transform={`translate(960 483) scale(${z})`}>
          <ellipse cy="283" rx="268" ry="38" fill="#120b15" opacity=".53" />
          <path d="M-239-218L-179 249Q0 306 179 249L239-218Q0-270-239-218Z" fill={`url(#${id})`} stroke="#ebc693" strokeWidth="7" />
          <path d="M-217-63Q0-116 217-63L179 249Q0 306-179 249Z" fill="#5e9d92" opacity=".57" />
          <ellipse cy="-63" rx="217" ry="41" fill="#a8c9aa" fillOpacity=".33" stroke="#cfe2ad" strokeWidth="4" />
          <ellipse cy="-219" rx="239" ry="36" fill="none" stroke="#fff0bd" opacity=".78" strokeWidth="8" />
          <path d="M-198-193l44 390m319-360l-17 144" stroke="#fff7d7" strokeWidth="15" opacity=".42" strokeLinecap="round" />
        </g>
      </Stage>
    </World>
  );
};

const Ocean: React.FC<{f: number}> = ({f}) => (
  <World name="micro-water" f={f} color="radial-gradient(ellipse at 43% 0%, #759583, #315d5e 42%, #13242f 88%)">
    <Stage>
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${370 + i * 285} 0h55l${-410 + i * 52} 1080h-190z`}
        transform={`translate(${Math.sin(f / 50 + i) * 34})`} fill="#ffd9a5" opacity=".073" />)}
      {Array.from({length: 21}, (_, i) => {
        const time = f + i * 33;
        const speed = 2.6 + random(`speed${i}`) * 3;
        const x = ((300 + random(`ocean-x${i}`) * 2250 + time * speed + Math.sin(time / 15) * 28) % 2330) - 205;
        const y = 88 + random(`ocean-y${i}`) * 765 + Math.sin(time / 21) * 52;
        return <g key={i} opacity={i > 14 ? .48 : .92}><Cholera x={i % 2 ? x : 1920 - x} y={y}
          angle={(i % 2 ? 0 : 180) + Math.cos(time / 21) * 28} s={i < 4 ? 1.45 : .42 + random(`ocean-s${i}`) * .51} f={f} phase={i * 8} /></g>;
      })}
    </Stage>
  </World>
);

const Gut: React.FC<{f: number}> = ({f}) => {
  const id = useId();
  const settle = dissolve(f, 300, 405);
  const toxin = ramp(f, 416, 485);
  const release = ramp(f, 505, 707);
  const villi = Array.from({length: 14}, (_, i) => ({
    x: i * 150 - 24,
    y: 522 + (i % 3) * 49 + Math.sin(i * 1.4) * 64,
  }));
  return (
    <World f={f} color="radial-gradient(ellipse at 51% 38%, #71394c, #3d263c 69%, #261b31)">
      <Stage>
        <defs>
          <linearGradient id={id} x2=".3" y2="1"><stop stopColor="#ffc098" /><stop offset=".3" stopColor="#b76163" /><stop offset="1" stopColor="#69334e" /></linearGradient>
        </defs>
        <path d="M0 0H1920V151Q1710 85 1410 147T800 133T0 147Z" fill="#5d3043" stroke="#814458" strokeWidth="10" />
        {villi.map(({x, y}, i) => {
          const sway = Math.sin(f / 25 + i) * 12;
          return <g key={i}>
            <path d={`M ${x - 91} 1100Q ${x - 61} 793 ${x - 55 + sway} ${y + 94}C ${x - 59 + sway} ${y - 14} ${x + 44 + sway} ${y - 25} ${x + 55 + sway} ${y + 78}Q ${x + 79} 820 ${x + 93} 1100Z`}
              fill={`url(#${id})`} stroke={ink} strokeWidth="7" />
            <path d={`M ${x - 34 + sway} ${y + 100}Q ${x - 42 + sway} ${y + 6} ${x + 6 + sway} ${y + 12}`}
              fill="none" stroke="#ffd0a4" strokeWidth="5" opacity=".54" strokeLinecap="round" />
          </g>;
        })}
        {[2, 4, 7, 9, 11].map((i, k) => {
          const {x, y} = villi[i];
          return <g key={i}>
            <Cholera x={x + Math.sin(f / 12 + k) * 37 * (1 - settle)} y={mix(190 + k * 38, y - 43, settle)}
              s={.72 + k * .045} angle={mix(24 + k * 19, -6, settle)} f={f} phase={k * 13} />
            {Array.from({length: 9}, (_, n) => {
              const u = ((f + n * 14 + k * 7) % 112) / 112;
              return <circle key={n} cx={x + Math.sin(n * 3 + u * 6) * (15 + u * 25)}
                cy={y - 22 + u * 157} r={4 + n % 3} fill="#ffe08e" opacity={toxin * (1 - u) * (1 - release * .65)} />;
            })}
          </g>;
        })}
        {villi.map(({x, y}, k) => <g key={k}>
          {Array.from({length: 10}, (_, n) => {
            const u = ((f * (1.05 + release * 2.4) + k * 17 + n * 27) % 278) / 278;
            const drift = Math.sin(k + n * .8) * u * 125;
            return <ellipse key={n} cx={x + drift} cy={y - u * (310 + release * 290)} rx={n % 3 ? 5 : 8} ry={n % 3 ? 8 : 13}
              transform={`rotate(${drift * .38} ${x + drift} ${y - u * (310 + release * 290)})`}
              fill={n % 3 ? '#c7f4e2' : '#88caf1'} opacity={ramp(f, 498 + k * 4 + n * 7, 540 + k * 4 + n * 7) * (1 - u * .83)} />;
          })}
        </g>)}
        <path d={`M0 ${500 - release * 340} Q450 ${450 - release * 250} 900 ${494 - release * 310} T1920 ${462 - release * 300} V1080H0Z`}
          fill="#8ed8d5" opacity={release * .13} />
      </Stage>
    </World>
  );
};

export const GlassToGut: React.FC = () => {
  const f = useCurrentFrame();
  const ocean = dissolve(f, 50, 86);
  const gut = dissolve(f, 278, 318);
  return (
    <MateEye f={f} dur={750}>
      {ocean < 1 && <Glass f={f} />}
      {ocean > 0 && gut < 1 && <AbsoluteFill style={{opacity: ocean}}><Ocean f={f} /></AbsoluteFill>}
      {gut > 0 && <AbsoluteFill style={{opacity: gut}}><Gut f={f} /></AbsoluteFill>}
      {f < 298 && <Note title="Vibrio cholerae" detail="Curved bacteria swim through the water." opacity={ramp(f, 95, 113)} />}
      {f >= 298 && f < 516 && <Note title="The bacteria reach the small intestine" detail="They attach to the lining and release a toxin." opacity={ramp(f, 313, 332)} />}
      {f >= 516 && <Note title="Chloride flows out. Water follows." detail="Water and salts pour into the gut, rapidly dehydrating the body." opacity={ramp(f, 516, 535)} />}
    </MateEye>
  );
};

const seep = 'M659 598C713 588 756 641 823 635S950 670 1039 664 1138 690 1226 677 1310 683 1392 694';
const seepPoint = (t: number) => [659 + t * 733, 598 + t * 96 + Math.sin(t * 24) * 12 * Math.sin(t * Math.PI)];

export const CesspitToWell: React.FC = () => {
  const f = useCurrentFrame();
  const flow = dissolve(f, 40, 238);
  const id = useId();
  return (
    <MateEye f={f} dur={300}>
      <World color="radial-gradient(ellipse at 48% 3%, #85755d, #414747 65%, #232e31)" f={f}>
        <Stage>
          <defs>
            <linearGradient id={`${id}-soil`} x2=".38" y2="1"><stop stopColor="#a27751" /><stop offset=".35" stopColor="#68513e" /><stop offset="1" stopColor="#322a32" /></linearGradient>
            <linearGradient id={`${id}-water`} x2="0" y2="1"><stop stopColor="#567d73" /><stop offset="1" stopColor="#1e3e46" /></linearGradient>
            <pattern id={`${id}-brick`} width="98" height="60" patternUnits="userSpaceOnUse">
              <rect width="98" height="60" fill="#84543e" /><path d="M0 4H98M0 34H98M26 4v30M75 34v26" fill="none" stroke="#4d3534" strokeWidth="5" />
              <path d="M3 9H25m7 0h53M9 39h56m17 0h14" stroke="#bd8762" strokeWidth="3" opacity=".62" />
            </pattern>
          </defs>
          <path d="M0 234Q360 202 765 229T1335 209T1920 226V1080H0Z" fill={`url(#${id}-soil)`} stroke="#332e2d" strokeWidth="11" />
          {Array.from({length: 168}, (_, i) => {
            const x = random(`rock-x${i}`) * 1920;
            const y = 255 + random(`rock-y${i}`) * 825;
            return <ellipse key={i} cx={x} cy={y} rx={3 + random(`rock-r${i}`) * 16} ry={3 + i % 6}
              transform={`rotate(${i * 31} ${x} ${y})`} fill={i % 3 ? '#302932' : '#d09c65'} opacity=".38" />;
          })}
          <path d="M226 397Q430 368 669 385L680 577 663 598 681 621 681 760Q420 809 226 762Z" fill={`url(#${id}-brick)`} stroke="#422e2e" strokeWidth="9" />
          <path d="M266 423Q468 401 635 419V729Q406 763 270 730Z" fill="#362d29" />
          <path d="M268 547Q382 511 527 548T640 539L640 731Q426 762 271 730Z" fill="#63543a" stroke="#3f3930" strokeWidth="6" />
          <path d="M640 572l28 12-16 14 19 19-21 16-19-8 14-24-16-16Z" fill="#30292b" />
          <path d="M1280 215H1599V911Q1457 967 1280 914Z" fill={`url(#${id}-brick)`} stroke="#443436" strokeWidth="9" />
          <path d="M1320 236H1558V882Q1443 925 1320 883Z" fill="#2b3136" />
          <path d="M1320 644Q1430 619 1558 645V883Q1443 925 1320 883Z" fill={`url(#${id}-water)`} stroke="#426a68" strokeWidth="5" />
          <path d="M1409 654V109Q1412 80 1441 80Q1473 77 1475 104V182H1505V105Q1500 49 1444 47Q1386 43 1376 108V654Z" fill="#3a4547" stroke="#212727" strokeWidth="8" />
          <path d="M1411 100l182-61" stroke="#292e2d" strokeWidth="21" strokeLinecap="round" />
          <path d="M659 598h-27" stroke="#c3aa70" strokeWidth="3" opacity={flow * .7} />
          {[31, 17, 6].map((width, i) => <path key={width} d={seep} pathLength={1} strokeDasharray={`${flow} 2`}
            stroke={['#baa15d', '#b09c6b', '#e7ca85'][i]} strokeWidth={width} strokeLinecap="round"
            fill="none" opacity={flow > 0 ? [.28, .32, .6][i] : 0} />)}
          {Array.from({length: 9}, (_, i) => {
            const t = ((f / 171 + i / 9) % 1) * flow;
            const [x, y] = seepPoint(t);
            return <g key={i} opacity={ramp(t, .009, .09)}><Cholera x={x} y={y} s={.24} f={f} phase={i * 9} angle={i % 3 * 8 - 8} /></g>;
          })}
          <g fontFamily={F.hand} fill="#ffe5b9" fontSize="47" textAnchor="middle" style={{paintOrder: 'stroke', stroke: '#2f2428', strokeWidth: 7}}>
            <text x="449" y="350">No. 40 cesspit</text><text x="1440" y="355">The pump well</text>
          </g>
        </Stage>
      </World>
      <Note title="The leak crossed the soil" detail="A reconstruction of how waste from No. 40 reached the well." opacity={ramp(f, 112, 138)} />
    </MateEye>
  );
};

export const Ep4WantedPosters: React.FC = () => <BeatPosters duration={1350} />;
export const Ep4WeKnowYou: React.FC = () => <BeatKnowYou duration={900} />;

export const scienceInserts = [
  {id: 'ScalpelToBlood', component: ScalpelToBlood, duration: 450},
  {id: 'GlassToGut', component: GlassToGut, duration: 750},
  {id: 'CesspitToWell', component: CesspitToWell, duration: 300},
  {id: 'Ep4WantedPosters', component: Ep4WantedPosters, duration: 1350},
  {id: 'Ep4WeKnowYou', component: Ep4WeKnowYou, duration: 900},
];
