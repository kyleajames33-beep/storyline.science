import {getStaticFiles} from 'remotion';
import LIB from '../motion-library.json';
import GENERATED from '../motion-inbetweens.json';

export type MotionGeometry = {w: number; h: number; footX: number; footY: number};
type Entry = MotionGeometry & {
  who: string; action: string; frames: number; figureH: number; restH?: number;
  loop: boolean; sheet: string; view?: string;
};
type SmoothEntry = {frames: number; skipped: Record<string, string>; source: unknown[]; head?: number[][]; eyes?: (number[][] | null)[]};
type Bridge = MotionGeometry & {frames: number; sources: unknown[][]; scales: number[]};

export const motionLibrary = LIB as Record<string, Entry>;
const generated = GENERATED as {actions: Record<string, SmoothEntry>; bridges: Record<string, Bridge>};
const signature = (entry: Entry) => [
  entry.sheet, entry.frames, entry.w, entry.h, entry.footX, entry.footY,
  entry.loop, entry.view, entry.restH, entry.figureH,
];
const matches = (entry: Entry, stored: unknown[]) => JSON.stringify(signature(entry)) === JSON.stringify(stored);
export const frameFile = (dir: string, index: number) => `${dir}/f${String(index).padStart(2, '0')}.png`;

let staticFiles: ReturnType<typeof getStaticFiles> | undefined;
let names = new Set<string>();
export const hasMotionFile = (path: string) => {
  const files = getStaticFiles() ?? [];
  if (files !== staticFiles) {
    staticFiles = files;
    names = new Set(files.map(({name}) => name));
  }
  return names.has(path);
};

export const smoothEntry = (name: string) => {
  const entry = generated.actions[name];
  if (entry && motionLibrary[name] && matches(motionLibrary[name], entry.source)) return entry;
};

export const bridgeEntry = (from: string, to: string, scales: number[]) => {
  const key = `${from}/${to.split('/')[1]}`;
  const bridge = generated.bridges[key];
  const dir = `motion-ib/_bridges/${key}`;
  if (bridge && scales.every((scale, index) => Math.abs(scale - bridge.scales[index]) < 1e-7)
    && matches(motionLibrary[from], bridge.sources[0]) && matches(motionLibrary[to], bridge.sources[1])
    && Array.from({length: bridge.frames}, (_, i) => i + 1).every((i) => hasMotionFile(frameFile(dir, i)))) {
    return {bridge, dir};
  }
};
