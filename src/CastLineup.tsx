import React from 'react';
import {AbsoluteFill, useCurrentFrame, getInputProps} from 'remotion';
import {Plate, LightMatch} from './scene/Plate';
import {Action} from './scene/Action';

// Size check: the cast side by side at one shot zoom (`unit` = standing Des in px), sized from src/cast.json.
// --props='{"set":"crew"}' or '{"set":"1847"}'
const SETS: Record<string, {plate: string; y: number; unit: number; cast: [string, number][]}> = {
  crew: {plate: 'gumbowie', y: 960, unit: 520, cast: [['des/idle-breathe', 200], ['des/hinge-inspect', 470], ['mate/idle-sway', 760], ['jayden/idle', 1010], ['craig/walk', 1290], ['beryl/perch-idle', 1560], ['craig/talk', 1760]]},
  '1847': {plate: 'ward', y: 990, unit: 470, cast: [['semmelweis/idle-tired', 130], ['kolletschka/laugh', 330], ['doctor/stop-surprised', 520], ['student/freeze', 700], ['senior/talk-smug', 880], ['member/laugh', 1060], ['nurse/walk', 1240], ['priest/bell-walk', 1420], ['anna/bed-half-smile', 1700]]},
};
export const CastLineup: React.FC = () => {
  const f = useCurrentFrame();
  const s = SETS[(getInputProps() as {set?: string}).set ?? 'crew'];
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Plate name={s.plate} f={f} />
      <LightMatch f={f}>
        {s.cast.map(([n, x]) => <Action key={n} name={n} f={f} x={x} y={s.y} unit={s.unit} />)}
      </LightMatch>
    </AbsoluteFill>
  );
};
