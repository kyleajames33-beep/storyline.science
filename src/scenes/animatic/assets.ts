import motion from '../../motion-library.json';
import plates from '../../plates.json';
import type {Shot} from './shots';

export type MotionEntry = {
  frames: number;
  w: number;
  h: number;
  footX: number;
  footY: number;
  figureH: number;
  restH?: number;
};
const actions: Record<string, MotionEntry> = motion;
const backgrounds: Record<string, {src: string}> = plates;

export type Asset = {kind: 'plate' | 'action' | 'prop'; name: string};

export const assetResolver = (files: ReadonlySet<string>) => {
  const readyActions = new Set(Object.entries(actions).filter(([key, entry]) => {
    if (entry.frames < 1) return false;
    for (let i = 1; i <= entry.frames; i++) {
      if (!files.has(`motion/${key}/f${String(i).padStart(2, '0')}.png`)) return false;
    }
    return true;
  }).map(([key]) => key));

  return {
    plate: (name: string) => Object.hasOwn(backgrounds, name) && files.has(backgrounds[name].src),
    action: (name: string) => readyActions.has(name) ? actions[name] : undefined,
    prop: (path: string) => files.has(path),
  };
};

export const shotAssets = ({stage, right}: Shot): Asset[] =>
  [stage, right].flatMap((panel) => panel ? [
    {kind: 'plate', name: panel.plate},
    ...(panel.actions ?? []).map(({name}) => ({kind: 'action' as const, name})),
    ...(panel.props ?? []).map(({path}) => ({kind: 'prop' as const, name: path})),
  ] : []);
