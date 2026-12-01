import React from 'react';
import {Action, actionLength, actionSpriteFrame, castHeight, MotionSprite, type ActionProps} from './Action';
import {bridgeEntry, frameFile, motionLibrary} from './motionAssets';

export type PerformanceCue = {
  action: string;
  start: number;
  loop?: boolean;
  hold?: number;
  holds?: Record<number, number>;
};

const partNumber = /-p(\d+)$/;
const partsFor = (who: string, action: string) => {
  const [character, name] = action.includes('/') ? action.split('/') : [who, action];
  const stem = name.replace(partNumber, '');
  const first = Number(name.match(partNumber)?.[1] ?? 1);
  const parts: string[] = [];
  for (let i = first; motionLibrary[`${character}/${stem}-p${i}`]; i++) parts.push(`${character}/${stem}-p${i}`);
  const single = `${character}/${name}`;
  return parts.length ? parts : motionLibrary[single] ? [single] : [];
};
export const hasPerformanceAction = (name: string) => partsFor('', name).length > 0;

const authoredTransition = (from: string, to: string) => {
  const [who, source] = from.split('/');
  const target = to.split('/')[1];
  return [
    `${who}/${source}-to-${target}`,
    `${who}/${source.replace(partNumber, '')}-to-${target.replace(partNumber, '')}`,
  ].find((key) => motionLibrary[key]);
};
const sourceScale = (key: string) => castHeight(key, 500) / (motionLibrary[key].restH ?? motionLibrary[key].figureH);

const planPerformance = (who: string, actions: readonly PerformanceCue[], transitions: boolean, smooth: boolean) => {
  const cues = [...actions].sort((a, b) => a.start - b.start).map((cue) => {
    const parts = partsFor(who, cue.action).map((name) => ({name, length: actionLength(name, cue.hold, cue.holds)}));
    const length = parts.reduce((sum, part) => sum + part.length, 0);
    return {...cue, parts, length};
  });

  let previousEnd = 0;
  return cues.map((cue, i) => {
    const former = cues[i - 1];
    const formerPart = former?.parts[former.parts.length - 1];
    const from = formerPart?.name;
    const to = cue.parts[0]?.name;
    const available = (cues[i + 1]?.start ?? Infinity) - cue.start;
    const sameCharacter = from && to && motionLibrary[from].who === motionLibrary[to].who;
    const authored = transitions && sameCharacter ? authoredTransition(from, to) : undefined;
    const previousTime = formerPart ? cue.start - 1 - previousEnd + formerPart.length : -1;
    const atLast = from && previousTime >= 0 && (
      former.loop && motionLibrary[from].loop
        ? [frameFile(`motion/${from}`, motionLibrary[from].frames), frameFile(`motion-ib/${from}`, motionLibrary[from].frames * 2 - 1)]
          .includes(actionSpriteFrame(from, previousTime, former.hold, former.holds, smooth))
        : previousTime >= formerPart.length - 1
    );
    const cached = transitions && sameCharacter && atLast && !authored
      ? bridgeEntry(from, to, [sourceScale(from), sourceScale(to)]) : undefined;
    const transitionLength = authored ? actionLength(authored) : cached?.bridge.frames ?? 0;
    const duration = transitionLength < available ? transitionLength : 0;
    previousEnd = cue.start + duration + cue.length;
    return {...cue, authored, cached, duration, last: i === cues.length - 1};
  });
};

export const Performance: React.FC<Pick<ActionProps, 'f' | 'x' | 'y' | 'unit' | 'flip' | 'shadow' | 'smooth' | 'secondary'> & {
  who?: string;
  actions: readonly PerformanceCue[];
  transitions?: boolean;
}> = ({who = '', actions, transitions = true, smooth = true, unit = 500, f, ...position}) => {
  const plan = React.useMemo(() => planPerformance(who, actions, transitions, smooth), [who, actions, transitions, smooth]);
  let index = plan.length - 1;
  while (index >= 0 && plan[index].start > f) index--;
  const cue = plan[index];
  if (!cue?.parts.length) return null;
  let t = f - cue.start;
  if (t < cue.duration) {
    if (cue.authored) return <Action {...position} smooth={smooth} f={t} name={cue.authored} unit={unit} loop={false} />;
    if (cue.cached) {
      const {bridge, dir} = cue.cached;
      const height = castHeight(cue.parts[0].name, unit);
      return <MotionSprite {...position} {...bridge} scale={unit / 500} height={height} src={frameFile(dir, Math.floor(t) + 1)} />;
    }
  }
  t -= cue.duration;
  for (const [i, part] of cue.parts.entries()) {
    const final = i === cue.parts.length - 1;
    if (t < part.length || final) {
      return <Action {...position} smooth={smooth} f={f} from={f - t} name={part.name} hold={cue.hold} holds={cue.holds}
        unit={unit} loop={final && motionLibrary[part.name].loop && (cue.loop ?? cue.last)} />;
    }
    t -= part.length;
  }
  return null;
};
