import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {loadFonts, F} from './fonts';

// Mate's report: the end-of-episode notebook page. Text writes itself in, line by line, in Mate's careful hand.
// The RECOMMENDATION box is always blank (it hides her secret). `recLetter` writes one letter into it and
// rubs it out again (Ep2's beat).
loadFonts();
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export type ReportProps = {entry: string; lines: string[]; signoff?: string; recLetter?: string; cps?: number};

export const ReportPage: React.FC<ReportProps> = ({entry, lines, signoff = '— Mate', recLetter, cps = 1.4}) => {
  const f = useCurrentFrame();
  // each line starts when the previous one has finished writing
  let t = 20;
  const starts = lines.map((l) => { const s = t; t += Math.ceil(l.length * cps) + 14; return s; });
  const recAt = t + 10;
  const shown = (l: string, s: number) => l.slice(0, Math.max(0, Math.floor((f - s) / cps)));
  const letter = recLetter ? interpolate(f, [recAt + 20, recAt + 30], [0, 1], clamp) * interpolate(f, [recAt + 60, recAt + 80], [1, 0], clamp) : 0;
  const rub = recLetter ? interpolate(f, [recAt + 58, recAt + 82], [0, 1], clamp) : 0;
  return (
    <AbsoluteFill style={{background: '#2A1D12', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{position: 'relative', width: 1180, height: 940, background: 'linear-gradient(#F7EFD9, #EFE2C2)', borderRadius: 12, boxShadow: '0 30px 80px rgba(0,0,0,0.55)', transform: `rotate(${-1.5 + Math.sin(f / 60) * 0.3}deg)`, overflow: 'hidden'}}>
        {/* spiral binding + ruled lines + margin */}
        <svg width={1180} height={940} style={{position: 'absolute'}}>
          {Array.from({length: 18}).map((_, i) => <line key={i} x1={0} x2={1180} y1={196 + i * 44} y2={196 + i * 44} stroke="#9DB7C8" strokeWidth={2} opacity={0.6} />)}
          <line x1={120} x2={120} y1={0} y2={940} stroke="#D98C8C" strokeWidth={3} opacity={0.7} />
          {Array.from({length: 14}).map((_, i) => <ellipse key={i} cx={30 + i * 82} cy={22} rx={14} ry={22} fill="none" stroke="#6E6A64" strokeWidth={6} />)}
          {/* a pressed gum blossom stuck to the corner (she brings her own) */}
          <g transform="translate(1080 120)">
            {Array.from({length: 18}).map((_, i) => <line key={i} x1={0} y1={0} x2={Math.cos(i / 2.86) * 34} y2={Math.sin(i / 2.86) * 34} stroke="#F2E3A6" strokeWidth={3} />)}
            <circle r={12} fill="#E0A64A" />
          </g>
        </svg>
        <div style={{position: 'absolute', left: 150, top: 84, fontFamily: F.serif, fontSize: 40, letterSpacing: 6, color: '#5B3A22', textTransform: 'uppercase'}}>
          Report · {entry}
        </div>
        {/* text sits on the ruled lines (44 px apart); each entry line can wrap, and the next starts on a fresh rule */}
        <div style={{position: 'absolute', left: 150, top: 160, width: 940, display: 'flex', flexDirection: 'column', gap: 44}}>
          {lines.map((l, i) => (
            <div key={i} style={{fontFamily: F.hand, fontSize: 40, lineHeight: '44px', color: '#2E3B57', minHeight: 44}}>
              {/* full text reserved invisibly so wrapping doesn't jump as it writes */}
              <span>{shown(l, starts[i])}</span><span style={{opacity: 0}}>{l.slice(shown(l, starts[i]).length)}</span>
            </div>
          ))}
          <div style={{fontFamily: F.hand, fontSize: 38, lineHeight: '44px', color: '#2E3B57', opacity: interpolate(f, [t - 6, t + 6], [0, 1], clamp)}}>{signoff}</div>
        </div>
        {/* the box */}
        <div style={{position: 'absolute', left: 150, bottom: 60, width: 880, height: 150, border: '4px solid #5B3A22', borderRadius: 6, opacity: interpolate(f, [recAt, recAt + 10], [0, 1], clamp)}}>
          <div style={{position: 'absolute', left: 18, top: 10, fontFamily: F.serif, fontSize: 30, letterSpacing: 5, color: '#5B3A22'}}>RECOMMENDATION:</div>
          {recLetter && <div style={{position: 'absolute', left: 30, top: 50, fontFamily: F.hand, fontSize: 80, color: '#2E3B57', opacity: letter}}>{recLetter}</div>}
          {rub > 0 && rub < 1 && <div style={{position: 'absolute', left: 20 + Math.sin(f * 1.3) * 30, top: 60, width: 90, height: 60, background: '#F2E8CF', borderRadius: 20, opacity: 0.9}} />}
          {rub >= 1 && <div style={{position: 'absolute', left: 26, top: 70, width: 80, height: 40, background: 'rgba(120,110,100,0.12)', borderRadius: 20}} />}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const reportDuration = (p: ReportProps) => {
  const cps = p.cps ?? 1.4;
  return 20 + p.lines.reduce((a, l) => a + Math.ceil(l.length * cps) + 14, 0) + (p.recLetter ? 140 : 70);
};

export const EP1_REPORT: ReportProps = {
  entry: 'entry one',
  lines: ['Humans have discovered that hands should be washed.', 'Humans then locked up the man who discovered it.'],
};
export const EP2_REPORT: ReportProps = {
  entry: 'entry two',
  lines: ['A man drew a map and found the killer.', 'Humans put the handle back.', 'Then they built a whole new city underneath, to get rid of a smell.', 'It worked anyway.'],
  recLetter: 'Y',
};
export const ReportEp1: React.FC = () => <ReportPage {...EP1_REPORT} />;
export const ReportEp2: React.FC = () => <ReportPage {...EP2_REPORT} />;
// Ep3 (Proposed): she writes nothing in RECOMMENDATION; the underline on "the whole planet" is the hint
export const EP3_REPORT: ReportProps = {
  entry: 'entry three',
  lines: ['A milkmaid knew. A farmer tried. A doctor wrote it down.', 'Two hundred years later, they cleaned a disease off the whole planet.', 'Together.'],
};
export const ReportEp3: React.FC = () => <ReportPage {...EP3_REPORT} />;
