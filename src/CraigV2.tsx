import React from 'react';
import {brush, closed, P} from './ink';

// Craig v2: front view. Target: docs/concepts/craig-2d-clean.png (base shapes) + craig-2d-textured.png (tufts, texture).
// Feet at y = 0. Warm key from the front-right, orange back-rim on the left edges.
const INK = '#3A2214';
const F = {hi: '#EFA45C', light: '#DD853F', mid: '#C9702F', dark: '#A2551F', deep: '#7A3D16', rim: '#FFBE62'};
const NOSE = {hi: '#A86A52', mid: '#7A4430', dark: '#4E2818'};

export const rnd = (i: number, s = 1) => {
  const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

// sample a Catmull-Rom curve through points into a dense polyline
export const sample = (pts: P[], per = 12): P[] => {
  const out: P[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let k = 0; k < per; k++) {
      const t = k / per, t2 = t * t, t3 = t2 * t;
      out.push([
        0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
        0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3),
      ]);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
};

// fur-tufted edge: replaces a smooth boundary with little pointed tufts (the key "fur" read in 2D cel shading)
export const tufted = (pts: P[], amp: number, step: number, seed: number, dir = 1): P[] => {
  const s = sample(pts, 20);
  const out: P[] = [];
  let acc = 0;
  let k = 0;
  for (let i = 1; i < s.length; i++) {
    const [x0, y0] = s[i - 1];
    const [x1, y1] = s[i];
    const seg = Math.hypot(x1 - x0, y1 - y0);
    acc += seg;
    if (acc >= step * (0.7 + rnd(k, seed) * 0.6)) {
      acc = 0;
      const nx = -(y1 - y0) / (seg || 1);
      const ny = (x1 - x0) / (seg || 1);
      const a = amp * (0.5 + rnd(k, seed + 3) * 0.8) * dir;
      // tuft tip slightly swept along the direction of travel
      out.push([x1 + nx * a + (x1 - x0) * 1.2, y1 + ny * a + (y1 - y0) * 1.2]);
      out.push([x1, y1]);
      k++;
    }
  }
  return out;
};

export const poly = (pts: P[]) => 'M ' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L ') + ' Z';

// short fur strokes scattered in an area
export const strokes = (n: number, box: [number, number, number, number], color: string, seed: number, angle: number, len: number, w: number, op: number) =>
  Array.from({length: n}).map((_, k) => {
    const x = box[0] + rnd(k, seed) * (box[2] - box[0]);
    const y = box[1] + rnd(k, seed + 1) * (box[3] - box[1]);
    const a = ((angle + (rnd(k, seed + 2) - 0.5) * 30) * Math.PI) / 180;
    const L = len * (0.6 + rnd(k, seed + 4) * 0.7);
    return (
      <path
        key={`${seed}-${k}`}
        d={brush([[x, y], [x + Math.cos(a) * L * 0.5, y + Math.sin(a) * L * 0.5], [x + Math.cos(a) * L, y + Math.sin(a) * L]], w, {taper: 0.95, bias: 0.35, seed: k})}
        fill={color}
        opacity={op}
      />
    );
  });

// ---------- shapes ----------
const BODY: P[] = [
  [-200, -585], [0, -598], [200, -585], [262, -540], [282, -420], [285, -250], [282, -110],
  [262, -52], [200, -36], [0, -32], [-200, -36], [-262, -52], [-284, -110], [-288, -250], [-284, -420], [-264, -540],
];

const Ear: React.FC<{x: number; flip?: boolean}> = ({x, flip}) => {
  const s = flip ? -1 : 1;
  const outer: P[] = [[x - 58 * s, -560], [x - 54 * s, -616], [x - 20 * s, -650], [x + 26 * s, -646], [x + 52 * s, -606], [x + 50 * s, -560]];
  const inner: P[] = [[x - 34 * s, -572], [x - 30 * s, -612], [x - 6 * s, -632], [x + 22 * s, -626], [x + 34 * s, -596], [x + 30 * s, -568]];
  return (
    <g>
      <path d={closed(outer)} fill={F.mid} />
      <path d={closed(inner)} fill={F.deep} opacity={0.75} />
      <path d={closed(inner)} fill="#B9603F" opacity={0.4} transform="translate(4 4)" />
      <path d={brush(outer.slice(0, 6), 5, {taper: 0.6, seed: x})} fill={INK} />
    </g>
  );
};

export const CraigV2: React.FC = () => (
  <g>
    <defs>
      <radialGradient id="c2Body" cx="0.6" cy="0.3" r="0.85">
        <stop offset="0" stopColor={F.light} />
        <stop offset="0.6" stopColor={F.mid} />
        <stop offset="1" stopColor={F.dark} />
      </radialGradient>
      <radialGradient id="c2Nose" cx="0.38" cy="0.3" r="0.8">
        <stop offset="0" stopColor={NOSE.hi} />
        <stop offset="0.55" stopColor={NOSE.mid} />
        <stop offset="1" stopColor={NOSE.dark} />
      </radialGradient>
      <linearGradient id="c2Tin" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#DCE8BE" />
        <stop offset="1" stopColor="#A9C08A" />
      </linearGradient>
      <filter id="c2Grain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves={2} seed={7} result="n" />
        <feColorMatrix in="n" values="0 0 0 0 0.25  0 0 0 0 0.12  0 0 0 0 0.05  0 0 0 0.9 -0.25" />
      </filter>
      <filter id="c2Mottle" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves={3} seed={3} />
        <feColorMatrix values="0 0 0 0 0.55  0 0 0 0 0.28  0 0 0 0 0.12  0 0 0 0.55 -0.12" />
      </filter>
      <clipPath id="c2Clip"><path d={closed(BODY)} /></clipPath>
    </defs>

    {/* ground shadow */}
    <ellipse cx={0} cy={-4} rx={330} ry={28} fill="#8A5A3A" opacity={0.45} />

    {/* back feet peeking out */}
    {[-236, 222].map((x, i) => (
      <ellipse key={i} cx={x} cy={-22} rx={48} ry={24} fill={F.deep} />
    ))}

    <Ear x={-176} />
    <Ear x={176} flip />

    <path d={closed(BODY)} fill="url(#c2Body)" />

    <g clipPath="url(#c2Clip)">
      <rect x={-300} y={-620} width={600} height={620} filter="url(#c2Mottle)" opacity={0.7} />
      {/* light face/chest area with a tufted lower edge */}
      <path d={poly([[-300, -620], [300, -620], [300, -300], ...tufted([[290, -300], [180, -232], [0, -205], [-180, -232], [-300, -300]], 18, 22, 21)])} fill={F.light} opacity={0.75} />
      {/* lower body cel shadow, tufted top edge */}
      <path d={poly([...tufted([[-300, -170], [-150, -140], [0, -132], [150, -146], [300, -190]], 20, 22, 31, -1), [300, 0], [-300, 0]])} fill={F.dark} opacity={0.9} />
      {/* left side shadow band */}
      <path d={poly([[-300, -620], ...tufted([[-210, -600], [-226, -440], [-232, -280], [-240, -100]], 16, 24, 41, -1), [-300, 0]])} fill={F.dark} opacity={0.7} />
      {/* fur texture: dark strokes in shadows, light strokes in lights */}
      {strokes(120, [-290, -180, 290, -40], F.deep, 51, 100, 26, 3, 0.45)}
      {strokes(60, [-290, -560, -200, -60], F.deep, 52, 100, 24, 3, 0.45)}
      {strokes(90, [-200, -560, 240, -260], F.hi, 53, 80, 20, 2.5, 0.5)}
      {/* warm key glow, front-right */}
      <ellipse cx={120} cy={-420} rx={180} ry={150} fill={F.hi} opacity={0.18} />
      {/* grain over everything */}
      <rect x={-300} y={-620} width={600} height={620} filter="url(#c2Grain)" opacity={0.35} />
    </g>

    {/* left silhouette: the outline itself is tufted, with a warm rim band just inside */}
    {(() => {
      const L: P[] = [[-140, -595], [-228, -570], [-270, -512], [-286, -420], [-290, -300], [-288, -180], [-276, -92], [-248, -44]];
      const tf = tufted(L, 16, 34, 11, 1);
      return (
        <g>
          <defs>
            <filter id="c2Soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={6} /></filter>
          </defs>
          {/* only the tufts outside the smooth edge get filled, so there is no visible inner seam */}
          <path d={closed([...tf, ...[...L].reverse()], 4)} fill={F.mid} />
          <path d={brush(L.map(([x, y]) => [x + 14, y] as P), 22, {taper: 0.5, seed: 201})} fill={F.rim} opacity={0.55} filter="url(#c2Soft)" />
          <path d={brush(tf, 3.5, {taper: 0.2, seed: 203, wobble: 0.3})} fill={INK} />
        </g>
      );
    })()}
    <path d={brush([[-200, -585], [0, -598], [200, -585], [262, -540]], 4, {taper: 0.4, seed: 72})} fill={INK} />
    <path d={brush([[262, -540], [282, -420], [285, -250], [282, -110], [262, -52], [200, -36]], 7, {taper: 0.4, bias: 0.6, seed: 73})} fill={INK} />
    <path d={brush([[-200, -36], [0, -30], [200, -36]], 7, {taper: 0.3, seed: 74})} fill={INK} />

    {/* front feet */}
    {[-150, 140].map((x, i) => (
      <g key={i}>
        <path d={closed([[x - 78, -10], [x - 70, -46], [x, -58], [x + 70, -46], [x + 78, -10], [x, 0]], 8)} fill={F.dark} />
        <path d={brush([[x - 74, -8], [x, 2], [x + 74, -8]], 6, {taper: 0.4, seed: 80 + i})} fill={INK} />
        {[-36, 0, 36].map((o, j) => (
          <path key={j} d={brush([[x + o, -40], [x + o + 2, -14]], 3.5, {seed: 90 + i * 3 + j})} fill={INK} opacity={0.8} />
        ))}
      </g>
    ))}

    <g transform="translate(0 24)">
    {/* eyes: half-lidded, unbothered */}
    {[-100, 100].map((x, i) => (
      <g key={i}>
        <path d={`M ${x - 40} -414 Q ${x} -398 ${x + 40} -414 Q ${x} -436 ${x - 40} -414 Z`} fill="#F3E3C6" />
        <ellipse cx={x + (i ? -4 : 4)} cy={-412} rx={14} ry={9} fill="#5A3018" />
        <ellipse cx={x + (i ? -4 : 4)} cy={-411} rx={7} ry={6} fill="#1E100A" />
        <circle cx={x + (i ? -1 : 7)} cy={-414} r={2.6} fill="#FFF4E0" />
        {/* heavy lid */}
        <path d={`M ${x - 46} -414 Q ${x} -450 ${x + 46} -414 Q ${x} -418 ${x - 46} -414 Z`} fill={F.mid} />
        <path d={brush([[x - 48, -412], [x - 10, -420], [x + 30, -419], [x + 48, -410]], 9, {taper: 0.45, seed: 100 + i})} fill={INK} />
        <path d={brush([[x - 30, -404], [x, -398], [x + 30, -404]], 2.5, {taper: 0.8, seed: 102 + i})} fill={INK} opacity={0.7} />
        <path d={brush([[x - 36, -452], [x, -458], [x + 34, -450]], 3, {taper: 0.9, seed: 104 + i})} fill={F.deep} opacity={0.8} />
        {/* under-eye bag */}
        <path d={brush([[x - 22, -392], [x + 18, -390]], 2.5, {taper: 0.9, seed: 106 + i})} fill={F.deep} opacity={0.5} />
      </g>
    ))}

    {/* nose: big, broad, leathery */}
    <g transform="translate(0 -338) scale(0.84 0.8) translate(0 338)">
    {(() => {
      const N: P[] = [[-78, -392], [0, -408], [78, -392], [106, -340], [92, -290], [40, -266], [0, -274], [-40, -266], [-92, -290], [-106, -340]];
      return (
        <g>
          <path d={closed(N)} fill="url(#c2Nose)" />
          {Array.from({length: 40}).map((_, k) => (
            <circle key={k} cx={-80 + rnd(k, 110) * 160} cy={-396 + rnd(k, 111) * 110} r={1.8} fill={NOSE.dark} opacity={0.35} />
          ))}
          <path d={brush([[-50, -382], [-10, -392], [30, -388]], 9, {taper: 0.8, seed: 112})} fill="#C68A70" opacity={0.6} />
          <path d="M -60 -300 q 14 -22 34 -10 q -6 16 -34 10 Z" fill={NOSE.dark} />
          <path d="M 60 -300 q -14 -22 -34 -10 q 6 16 34 10 Z" fill={NOSE.dark} />
          <path d={brush([...N.slice(5), N[0], N[1], N[2], N[3], N[4], N[5]], 5, {taper: 0.3, seed: 113})} fill={INK} />
        </g>
      );
    })()}
    </g>

    {/* mouth: faint knowing smile */}
    <path d={brush([[0, -270], [0, -248]], 3.5, {seed: 120})} fill={INK} />
    <path d={brush([[-74, -256], [-40, -238], [0, -246], [40, -238], [74, -256]], 5, {taper: 0.8, seed: 121})} fill={INK} />
    <path d={brush([[-78, -262], [-72, -252]], 3, {seed: 122})} fill={INK} />
    <path d={brush([[78, -262], [72, -252]], 3, {seed: 123})} fill={INK} />

    {/* whiskers */}
    {[
      [[-96, -300], [-170, -318], [-232, -312]],
      [[-96, -290], [-174, -290], [-236, -276]],
      [[96, -300], [170, -318], [232, -312]],
      [[96, -290], [174, -290], [236, -276]],
    ].map((w, i) => (
      <path key={i} d={brush(w as P[], 2.5, {taper: 0.95, bias: 0.15, seed: 130 + i})} fill="#FBE7C8" opacity={0.85} />
    ))}

    </g>
    {/* reading glasses on his head */}
    <g>
      {[-50, 50].map((x, i) => (
        <g key={i}>
          <circle cx={x} cy={-606} r={30} fill="none" stroke={INK} strokeWidth={11} />
          <circle cx={x} cy={-606} r={30} fill="#FFF3D8" fillOpacity={0.15} stroke="#E0A93C" strokeWidth={6} />
          <path d={`M ${x - 14} -624 q 10 -6 20 -2`} stroke="#FFF6DC" strokeWidth={3} fill="none" />
        </g>
      ))}
      <path d="M -20 -610 Q 0 -624 20 -610" stroke={INK} strokeWidth={9} fill="none" />
      <path d="M -20 -610 Q 0 -624 20 -610" stroke="#E0A93C" strokeWidth={5} fill="none" />
      <path d="M -80 -606 L -118 -596 M 80 -606 L 118 -596" stroke={INK} strokeWidth={8} />
      <path d="M -80 -606 L -118 -596 M 80 -606 L 118 -596" stroke="#E0A93C" strokeWidth={4} />
    </g>

    {/* raised arm + tin */}
    <g>
      <path d={closed([[200, -150], [262, -170], [300, -240], [296, -300], [262, -320], [226, -300], [226, -240], [196, -200]], 8)} fill={F.mid} />
      <path d={poly(tufted([[300, -240], [296, -300]], 10, 14, 140))} fill={F.mid} />
      <path d={closed([[200, -150], [262, -170], [300, -240], [296, -300], [262, -320], [226, -300], [226, -240], [196, -200]], 8)} fill={F.dark} opacity={0.35} transform="translate(6 6)" clipPath="url(#c2Clip)" />
      {strokes(18, [220, -300, 296, -180], F.deep, 141, 110, 18, 2.5, 0.45)}
      <path d={brush([[300, -240], [300, -280], [290, -310]], 6, {taper: 0.4, seed: 142})} fill={INK} />
      <path d={brush([[204, -196], [228, -244], [226, -296]], 4, {taper: 0.6, seed: 143})} fill={INK} opacity={0.8} />

      <g transform="translate(262 -382) rotate(-9)">
        <rect x={-84} y={-58} width={168} height={112} rx={20} fill="#9C7424" stroke={INK} strokeWidth={6} />
        <rect x={-84} y={-58} width={168} height={112} rx={20} fill="none" stroke="#E6C16A" strokeWidth={2} opacity={0.7} transform="translate(-2 -2)" />
        <rect x={-76} y={-52} width={152} height={98} rx={16} fill="url(#c2Tin)" />
        <rect x={-76} y={-52} width={152} height={98} rx={16} fill="none" stroke="#E7C462" strokeWidth={4} />
        {/* rust patches, irregular */}
        {[[-60, -38, 14], [56, 30, 17], [-56, 32, 10], [62, -36, 9], [14, 40, 7], [-20, -46, 6]].map(([x, y, r], i) => (
          <path key={i} d={closed([[x - r, y], [x - r * 0.4, y - r * 0.9], [x + r * 0.5, y - r * 0.7], [x + r, y + r * 0.1], [x + r * 0.3, y + r * 0.9], [x - r * 0.6, y + r * 0.6]], 5)} fill={i % 2 ? '#A0521F' : '#C26B2C'} opacity={0.8} />
        ))}
        {/* scratches + worn paint */}
        {[[-40, -10, 30, -22], [20, -30, 60, -12], [-66, 10, -30, 22], [30, 20, 52, 34]].map(([x1, y1, x2, y2], i) => (
          <path key={i} d={`M ${x1} ${y1} L ${x2} ${y2}`} stroke="#F4F7E4" strokeWidth={2} opacity={0.6} />
        ))}
        <path d="M 76 -52 q -6 10 0 22" stroke="#7A5A1E" strokeWidth={4} fill="none" />
        <path d="M -4 14 C -34 6 -30 -26 -6 -24 C -2 -10 -2 2 -4 14 Z" fill="#5E9A48" stroke="#2F5A26" strokeWidth={2.5} />
        <path d="M 2 14 C 30 8 30 -22 8 -24 C 4 -10 4 2 2 14 Z" fill="#6FAE55" stroke="#2F5A26" strokeWidth={2.5} />
        <path d="M -60 -40 L 30 -44" stroke="#FFFFFF" strokeWidth={4} opacity={0.6} strokeLinecap="round" />
      </g>
      {/* paw wrapped around the bottom of the tin */}
      <path d={closed([[208, -318], [236, -346], [276, -352], [312, -336], [318, -306], [290, -290], [240, -292]], 8)} fill={F.light} />
      {[226, 254, 282].map((x, i) => (
        <path key={i} d={brush([[x, -346 + i * 2], [x + 4, -326]], 3.5, {seed: 150 + i})} fill={INK} opacity={0.8} />
      ))}
      <path d={brush([[208, -318], [236, -346], [276, -352], [312, -336], [318, -306], [290, -290]], 5, {taper: 0.4, seed: 154})} fill={INK} />
    </g>
  </g>
);

export const CraigV2Study: React.FC = () => (
  <svg width={1080} height={1080} viewBox="0 0 1080 1080">
    <defs>
      <filter id="paperBg" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves={2} seed={2} />
        <feColorMatrix values="0 0 0 0 0.55  0 0 0 0 0.4  0 0 0 0 0.25  0 0 0 0.25 0" />
      </filter>
    </defs>
    <rect width={1080} height={1080} fill="#F6E2BE" />
    <rect width={1080} height={1080} filter="url(#paperBg)" opacity={0.5} />
    <g transform="translate(520 930) scale(1.25)">
      <CraigV2 />
    </g>
  </svg>
);
