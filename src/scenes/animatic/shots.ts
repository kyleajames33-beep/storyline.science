export const ANIMATIC_FPS = 30;
export const frames = (seconds: number) => Math.round(seconds * ANIMATIC_FPS);

export type ActionCue = {
  name: string;
  x: number;
  y: number;
  unit: number;
  flip: boolean;
  start: number;
  shadow: boolean;
  travel?: {x: number; seconds: number};
};

export type PropCue = {
  path: string;
  x: number;
  y: number;
  width: number;
  height: number;
};

export type Stage = {
  description: string;
  plate: string;
  actions?: ActionCue[];
  props?: PropCue[];
};

type Line = [speaker: string, text: string];

type Cut = {
  at: number;
  stage?: Stage;
  right?: Stage;
  title?: string;
  lines?: Line[];
};

export type Shot = Cut & {
  scene: string;
  duration: number;
  caption?: string;
};

export const actor = (
  name: string, x: number, y = 934, unit = 380, flip = false, start = 0,
  shadow = true, travel?: ActionCue['travel'],
): ActionCue => ({name, x, y, unit, flip, start, shadow, travel});

export const prop = (name: string, x: number, y: number, width: number, height: number): PropCue =>
  ({path: `props/${name}.png`, x, y, width, height});

export const scene = (name: string, start: number, end: number, cuts: Cut[]): Shot[] => {
  const hasLines = cuts.some((cut) => cut.lines?.length);
  return cuts.map((cut, i) => ({
    ...cut,
    scene: name,
    at: frames(start + cut.at),
    duration: frames((cuts[i + 1]?.at ?? end - start) - cut.at),
    caption: hasLines || cut.title ? undefined : name,
  }));
};

export const episodeLength = (shots: Shot[]) => {
  let end = 0;
  for (const shot of shots) {
    if (shot.at !== end || shot.duration <= 0) {
      throw new Error(`Invalid animatic timing for ${shot.scene} at frame ${shot.at}`);
    }
    end += shot.duration;
  }
  return end;
};
