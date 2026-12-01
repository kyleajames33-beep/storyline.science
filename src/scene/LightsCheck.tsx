import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import plates from '../plates.json';
import {getPlateLights, type PlateInfo} from './Plate';

const entries: [string, PlateInfo][] = Object.entries(plates);
const framesPerPlate = 60;
export const LIGHTS_CHECK_FRAMES = entries.length * framesPerPlate;

export const LightsCheck: React.FC<{source: 'effective' | 'registered'}> = ({source}) => {
  const index = Math.floor(useCurrentFrame() / framesPerPlate);
  const [name, plate] = entries[index];
  const lights = source === 'registered' ? plate.lights ?? [] : getPlateLights(name);

  return (
    <AbsoluteFill style={{backgroundColor: '#171717', fontFamily: 'sans-serif'}}>
      <Img src={staticFile(plate.src)} style={{width: '100%', height: '100%'}} />
      <svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}}>
        {lights.map(({x, y, r}, i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={r} fill="none" stroke="#67f5ff" strokeWidth={2} strokeDasharray="8 8" opacity={0.6} />
            <circle cx={x} cy={y} r={14} fill="none" stroke="#141414" strokeWidth={7} />
            <circle cx={x} cy={y} r={14} fill="none" stroke="#67f5ff" strokeWidth={3} />
            <text x={x > 1860 ? x - 20 : x + 20} y={y < 35 ? y + 30 : y - 18}
              textAnchor={x > 1860 ? 'end' : 'start'} fill="#fff" stroke="#171717" strokeWidth={5}
              paintOrder="stroke" fontSize={32} fontWeight={700}>
              {i + 1}
            </text>
          </g>
        ))}
      </svg>
      <div style={{position: 'absolute', bottom: 26, right: 26, padding: '10px 16px',
        background: '#171717', color: '#ffffff', fontSize: 28}}>
        {index + 1}/{entries.length} · {name} · {lights.length} {lights.length === 1 ? 'light' : 'lights'} · {source}
      </div>
    </AbsoluteFill>
  );
};
