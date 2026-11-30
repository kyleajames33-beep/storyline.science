// Organic tufted edges for fur and feathers: each tuft is a curled pointed shape, not a straight spike.
import {P} from './ink';
import {sample, rnd} from './CraigV2';

/**
 * Path commands (no M/Z) that walk along `pts`, replacing the edge with curled tufts.
 * side: +1 uses the normal (-dy, dx), -1 the opposite; pick whichever points outward.
 * amp: tuft length, either a number or a function of t (0..1 along the run).
 * sweep: how far tips lean along the direction of travel.
 */
export const fluffSeg = (
  pts: P[],
  opts: {amp: number | ((t: number) => number); step: number; seed: number; side?: 1 | -1; sweep?: number; jitter?: number},
): {d: string; start: P; end: P} => {
  const {step, seed, side = 1, sweep = 0.5, jitter = 0.5} = opts;
  const s = sample(pts, 24);
  // cumulative arc length
  const cum: number[] = [0];
  for (let i = 1; i < s.length; i++) cum.push(cum[i - 1] + Math.hypot(s[i][0] - s[i - 1][0], s[i][1] - s[i - 1][1]));
  const total = cum[cum.length - 1];
  const at = (len: number): {p: P; d: P} => {
    let i = 1;
    while (i < cum.length - 1 && cum[i] < len) i++;
    const a = s[i - 1];
    const b = s[i];
    const segLen = cum[i] - cum[i - 1] || 1;
    const u = Math.min(1, Math.max(0, (len - cum[i - 1]) / segLen));
    const dx = (b[0] - a[0]) / segLen;
    const dy = (b[1] - a[1]) / segLen;
    return {p: [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u], d: [dx, dy]};
  };
  let d = '';
  let pos = 0;
  let k = 0;
  const f = (n: number) => n.toFixed(1);
  while (pos < total - 1) {
    const len = Math.min(total - pos, step * (1 - jitter / 2 + rnd(k, seed) * jitter));
    const A = at(pos);
    const B = at(pos + len);
    const M = at(pos + len * (0.45 + rnd(k, seed + 7) * 0.2));
    const nx = -M.d[1] * side;
    const ny = M.d[0] * side;
    const t = (pos + len / 2) / total;
    const a = (typeof opts.amp === 'function' ? opts.amp(t) : opts.amp) * (0.55 + rnd(k, seed + 3) * 0.75);
    const tip: P = [M.p[0] + nx * a + M.d[0] * a * sweep, M.p[1] + ny * a + M.d[1] * a * sweep];
    // control points give each tuft a soft belly and a curled, pointed tip
    const c1: P = [(A.p[0] + tip[0]) / 2 + nx * a * 0.42, (A.p[1] + tip[1]) / 2 + ny * a * 0.42];
    const c2: P = [(tip[0] + B.p[0]) / 2 - nx * a * 0.05, (tip[1] + B.p[1]) / 2 - ny * a * 0.05];
    d += ` L ${f(A.p[0])} ${f(A.p[1])} Q ${f(c1[0])} ${f(c1[1])} ${f(tip[0])} ${f(tip[1])} Q ${f(c2[0])} ${f(c2[1])} ${f(B.p[0])} ${f(B.p[1])}`;
    pos += len;
    k++;
  }
  return {d, start: s[0], end: s[s.length - 1]};
};

/** Closed fluffy shape around a closed point list. */
export const fluffClosed = (pts: P[], opts: Parameters<typeof fluffSeg>[1]): string => {
  const seg = fluffSeg([...pts, pts[0]], opts);
  return `M ${seg.start[0].toFixed(1)} ${seg.start[1].toFixed(1)}${seg.d} Z`;
};
