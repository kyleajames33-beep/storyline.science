// Drawing toolkit: hand-inked strokes instead of uniform vector lines.
export type P = [number, number];

// cubic bezier point + tangent
export const bez = (p0: P, p1: P, p2: P, p3: P, t: number): {p: P; d: P} => {
  const u = 1 - t;
  const p: P = [
    u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
    u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
  ];
  const d: P = [
    3 * u * u * (p1[0] - p0[0]) + 6 * u * t * (p2[0] - p1[0]) + 3 * t * t * (p3[0] - p2[0]),
    3 * u * u * (p1[1] - p0[1]) + 6 * u * t * (p2[1] - p1[1]) + 3 * t * t * (p3[1] - p2[1]),
  ];
  return {p, d};
};

// Catmull-Rom through points -> dense samples
const sampleCR = (pts: P[], per = 14): P[] => {
  const out: P[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let k = 0; k < per; k++) {
      const t = k / per;
      const t2 = t * t;
      const t3 = t2 * t;
      out.push([
        0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
        0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3),
      ]);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
};

// tiny deterministic wobble so lines are never ruler-perfect
const jit = (i: number, seed: number) => Math.sin(i * 12.9898 + seed * 78.233) * 0.5;

/**
 * Tapered brush stroke through points. Returns a filled path `d`.
 * width: peak width; taper: 0..1 how thin the ends get; bias shifts the thick part along the stroke.
 */
export const brush = (pts: P[], width = 6, opts: {taper?: number; bias?: number; seed?: number; wobble?: number} = {}): string => {
  const {taper = 0.9, bias = 0.5, seed = 1, wobble = 0.8} = opts;
  const s = sampleCR(pts);
  const n = s.length;
  const left: P[] = [];
  const right: P[] = [];
  for (let i = 0; i < n; i++) {
    const a = s[Math.max(0, i - 1)];
    const b = s[Math.min(n - 1, i + 1)];
    let dx = b[0] - a[0];
    let dy = b[1] - a[1];
    const len = Math.hypot(dx, dy) || 1;
    dx /= len;
    dy /= len;
    const t = i / (n - 1);
    // pressure curve: thin at ends, full near bias
    const k = t < bias ? t / bias : (1 - t) / (1 - bias);
    const pressure = 1 - taper + taper * Math.sin((Math.PI / 2) * Math.min(1, k * 1.25));
    const w = (width / 2) * pressure * (1 + jit(i, seed) * 0.25);
    const off = jit(i * 0.37, seed + 3) * wobble;
    left.push([s[i][0] - dy * (w + off), s[i][1] + dx * (w + off)]);
    right.push([s[i][0] + dy * (w - off), s[i][1] - dx * (w - off)]);
  }
  const f = (p: P) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
  return `M ${f(left[0])} ` + left.slice(1).map((p) => `L ${f(p)}`).join(' ') + ' ' + right.reverse().map((p) => `L ${f(p)}`).join(' ') + ' Z';
};

// points on an ellipse arc (degrees, 0 = right, 90 = bottom)
export const arc = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, steps = 10): P[] => {
  const out: P[] = [];
  for (let i = 0; i <= steps; i++) {
    const a = ((a0 + ((a1 - a0) * i) / steps) * Math.PI) / 180;
    out.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]);
  }
  return out;
};

// smooth closed shape through points (Catmull-Rom, wrapped)
export const closed = (pts: P[], per = 10): string => {
  const n = pts.length;
  const out: P[] = [];
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    for (let k = 0; k < per; k++) {
      const t = k / per, t2 = t * t, t3 = t2 * t;
      out.push([
        0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
        0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3),
      ]);
    }
  }
  return 'M ' + out.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L ') + ' Z';
};

// a run of points from a closed shape, wrapping (for inking one side of a silhouette)
export const run = (pts: P[], i0: number, i1: number): P[] => {
  const n = pts.length;
  const out: P[] = [];
  for (let i = i0; ; i = (i + 1) % n) {
    out.push(pts[i]);
    if (i === i1 % n) break;
  }
  return out;
};
