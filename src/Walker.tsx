import React from 'react';
import {Img, staticFile} from 'remotion';

// Plays a traced walk cycle (cut by scripts/cut_walk.py) and moves the character at a steady speed
// that matches the stride, so the feet don't skate. Drawings are held for `hold` video frames each.
export type WalkRig = {w: number; h: number; ground: number; cx: number; order: number[]; cycle: number; frames: {height: number}[]};
export const Walker: React.FC<{
  name: string; rig: WalkRig; frame: number; startX: number; groundY: number; height: number;
  hold?: number; phase?: number; shadow?: boolean; midX?: number; midFrame?: number;
}> = ({name, rig, frame, startX, groundY, height, hold = 3, phase = 0, shadow = true, midX, midFrame = 0}) => {
  const ref = Math.max(...rig.frames.map((f) => f.height));
  const s = height / ref;
  const n = rig.order.length;
  const t = frame + phase * hold;
  const k = rig.order[Math.floor(t / hold) % n];
  const speed = (rig.cycle * s) / (n * hold); // screen px per video frame
  const x = (midX !== undefined ? midX - midFrame * speed : startX) + frame * speed;
  return (
    <div style={{position: 'absolute', left: x - rig.cx * s, top: groundY - rig.ground * s, width: rig.w * s, height: rig.h * s}}>
      {shadow && (
        <svg width={rig.w * s} height={rig.h * s} style={{position: 'absolute', overflow: 'visible'}}>
          <ellipse cx={rig.cx * s} cy={rig.ground * s} rx={rig.w * s * 0.32} ry={10 * s + 4} fill="#5A3A1E" opacity={0.25} />
        </svg>
      )}
      <Img src={staticFile(`rig/${name}/w${k}.svg`)} style={{position: 'absolute', width: rig.w * s, height: rig.h * s}} />
    </div>
  );
};
