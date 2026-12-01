import React, {useId} from 'react';
import {Img, random, staticFile} from 'remotion';
import {closeUpRigFor} from './closeUpRigs';
import {hasMotionFile} from './motionAssets';

export const idleBreath = (f: number, fps: number, seed: string) =>
  Math.sin(2 * Math.PI * (f / fps / 3.6 + random(seed))) * .005;

export const leafSway = (f: number, fps: number) =>
  .72 * Math.sin(f / fps * 2.15) + .28 * Math.sin(f / fps * 3.48 + 1);

// Feather the displacement into the remaining sprite so there is no visible joint.
// The flood's red/green channels encode displacement from a neutral 128.
export const SpriteWarp: React.FC<{
  width: number; height: number; band: number; dx: number; dy: number;
  children: React.ReactNode;
}> = ({width, height, band, dx, dy, children}) => {
  const id = `sprite-warp-${useId().replace(/[^a-z0-9_-]/gi, '')}`;
  const scale = Math.max(1, 2.1 * Math.max(Math.abs(dx), Math.abs(dy)));
  const channel = (value: number) => Math.round(128 - value / scale * 255);
  return (
    <div style={{position: 'absolute', inset: 0, filter: `url(#${id})`}}>
      <svg width={0} height={0} style={{position: 'absolute'}} aria-hidden="true">
        <defs>
          <filter id={id} colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse"
            primitiveUnits="userSpaceOnUse" x={-16} y={-16} width={width + 32} height={height + 32}>
            <feFlood floodColor="rgb(128,128,128)" result="neutral" />
            <feFlood x={-16} y={-16} width={width + 32} height={Math.max(1, band + 16)}
              floodColor={`rgb(${channel(dx)},${channel(dy)},128)`} result="crown" />
            <feGaussianBlur in="crown" stdDeviation={Math.max(1, height * .018)} result="feather" />
            <feComposite in="feather" in2="neutral" operator="over" result="direction" />
            <feDisplacementMap in="SourceGraphic" in2="direction" scale={scale} xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>
      {children}
    </div>
  );
};


// Eye-only crops of the aligned blink cells, with scales matched to the wide idle drawings.
const charts: Record<string, readonly (readonly [number, number, number, number, number, number])[]> = {
  des: [[155, 121, 17, 12, .40, .43], [191, 109, 10, 10, .47, .42]],
  mate: [[199, 166, 40, 38, .42, .43], [275, 164, 33, 38, .44, .42]],
  jayden: [[163, 129, 17, 13, .39, .40], [214, 127, 12, 12, .43, .43]],
  beryl: [[142, 139, 24, 18, .88, .94], [247, 126, 12, 14, .78, .88]],
  craig: [[167, 109, 35, 16, .66, .68], [297, 107, 20, 16, .72, .70]],
};

const blinkLength = (fps: number) => Math.max(1, Math.round(fps * .10));

const lastBlinkStart = (frame: number, fps: number, seed: string) => {
  let time = 0;
  let start = -Infinity;
  for (let i = 0; time <= frame; i++) {
    time += Math.round(fps * (3 + 3 * random(`${seed}:${i}`)));
    if (time <= frame) start = time;
  }
  return start;
};

export const isCloseUpBlink = (frame: number, fps: number, seed: string) =>
  frame - lastBlinkStart(frame, fps, seed) < blinkLength(fps);

export const wideBlink = (frame: number, fps: number, seed: string, eyesAt: (f: number) => number[][] | null | undefined) => {
  const start = lastBlinkStart(frame, fps, seed);
  const duration = blinkLength(fps);
  const delay = Math.round(fps * .4);
  if (frame >= start + delay + duration) return;
  for (let candidate = start; candidate <= Math.min(frame, start + delay); candidate++) {
    let offset = 0;
    while (offset < duration && eyesAt(candidate + offset)) offset++;
    if (offset === duration) {
      return frame < candidate + duration ? eyesAt(frame) : undefined;
    }
  }
};

export const BlinkEyes: React.FC<{who: string; eyes: number[][]; scale: number}> = ({who, eyes, scale}) => {
  const rig = closeUpRigFor(who);
  const blink = rig?.names.indexOf('blink') ?? -1;
  const path = rig && blink >= 0 ? `rig/${rig.dir}/${String(blink).padStart(2, '0')}.png` : undefined;
  if (!rig || !path || !hasMotionFile(path)) return null;
  return <>
    {charts[who]?.map(([cx, cy, rx, ry, relX, relY], i) => {
      const [x, y] = eyes[i];
      const sx = scale * relX, sy = scale * relY;
      return <div key={i} style={{
        position: 'absolute', left: x * scale - rx * sx, top: y * scale - ry * sy,
        width: 2 * rx * sx, height: 2 * ry * sy, overflow: 'hidden',
        maskImage: 'radial-gradient(ellipse at center, #000 65%, transparent 100%)',
      }}>
        <Img src={staticFile(path)} style={{
          position: 'absolute', left: -(cx - rx) * sx, top: -(cy - ry) * sy,
          width: rig.w * sx, height: rig.h * sy,
        }} />
      </div>;
    })}
  </>;
};
