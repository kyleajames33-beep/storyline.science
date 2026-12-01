import React from 'react';
import {Img, staticFile} from 'remotion';
import HS from '../hist-sizes.json';

// Stand-in for a historical character whose sheet doesn't exist yet: a simple period silhouette with a name tag,
// so the animatic reads clearly and nobody mistakes it for final art. Bobs a little while speaking.
export type PH = {name: string; look: 'doctor' | 'senior' | 'student' | 'mother' | 'nurse' | 'teacher' | 'girl' | 'clergy' | 'worker' | 'official' | 'boy'; tone?: string; img?: string; wideImg?: string};
const LOOKS: Record<PH['look'], {coat: string; skin: string; hair: string; h: number; w: number}> = {
  doctor: {coat: '#2C2A30', skin: '#E3B48E', hair: '#3A2A20', h: 1, w: 1},
  senior: {coat: '#1E1C22', skin: '#DDB08C', hair: '#C9C4BA', h: 1.03, w: 1.12},
  student: {coat: '#3A3328', skin: '#E8BC96', hair: '#6A4A2A', h: 0.96, w: 0.92},
  teacher: {coat: '#3B2F26', skin: '#E0AE88', hair: '#8A8070', h: 1.0, w: 1.08},
  mother: {coat: '#D9CFBE', skin: '#EEC4A0', hair: '#5A3A22', h: 0.9, w: 0.95},
  nurse: {coat: '#4A5A66', skin: '#EBC09A', hair: '#2E2018', h: 0.92, w: 0.95},
  girl: {coat: '#7A5236', skin: '#EEC4A0', hair: '#6A3E1E', h: 0.6, w: 0.72},
  clergy: {coat: '#16141A', skin: '#E6B892', hair: '#2A1E16', h: 0.98, w: 0.98},
  worker: {coat: '#5A4632', skin: '#D9A37C', hair: '#3A2A1C', h: 1.0, w: 1.15},
  boy: {coat: '#C8B898', skin: '#EEC4A0', hair: '#7A4A22', h: 0.58, w: 0.7},
  official: {coat: '#4A4A50', skin: '#DDB08C', hair: '#9A948A', h: 1.0, w: 1.05},
};
export const Placeholder: React.FC<{p: PH; x: number; y: number; height: number; f: number; speaking?: boolean; flip?: boolean; tag?: boolean; close?: boolean}> = ({p, x, y, height, f, speaking, flip, tag = true, close}) => {
  const key = !close && p.wideImg ? p.wideImg : p.img;
  const art = key && (HS as Record<string, number[]>)[key];
  if (art) {
    // real character drawing from the ChatGPT sheets (public/scene/hist), bottom-anchored like the crew sprites
    const [w, h] = art, sc = height / h;
    const bob = speaking ? Math.sin(f / 4) * 3 : Math.sin(f / 25) * 1.2;
    const sq = 1 + (speaking ? Math.sin(f / 4) * 0.006 : Math.sin(f / 30) * 0.004);
    return (
      <div style={{position: 'absolute', left: x - (w * sc) / 2, top: y - h * sc + bob, width: w * sc, height: h * sc, transform: `scaleX(${flip ? -1 : 1}) scaleY(${sq})`, transformOrigin: '50% 100%'}}>
        <div style={{position: 'absolute', left: '10%', right: '10%', bottom: -h * sc * 0.02, height: h * sc * 0.05, borderRadius: '50%', background: 'radial-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0) 70%)'}} />
        <Img src={staticFile(`scene/hist/${key}.png`)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}} />
      </div>
    );
  }
  const L = LOOKS[p.look];
  const H = 600 * L.h, W = 220 * L.w;
  const s = height / H;
  const bob = speaking ? Math.sin(f / 4) * 4 : Math.sin(f / 25) * 1.5;
  const headTilt = speaking ? Math.sin(f / 7) * 3 : 0;
  return (
    <div style={{position: 'absolute', left: x - (W * s) / 2, top: y - H * s + bob * s, width: W * s, height: H * s, transform: `scaleX(${flip ? -1 : 1})`}}>
      <svg viewBox={`${-W / 2} ${-H} ${W} ${H + 40}`} width={W * s} height={(H + 40) * s} style={{overflow: 'visible'}}>
        {/* body: long coat / dress */}
        <path d={`M ${-W * 0.42} 0 C ${-W * 0.5} ${-H * 0.4} ${-W * 0.36} ${-H * 0.66} 0 ${-H * 0.7} C ${W * 0.36} ${-H * 0.66} ${W * 0.5} ${-H * 0.4} ${W * 0.42} 0 Z`} fill={L.coat} stroke="#0E0A08" strokeWidth={5} />
        {p.look === 'clergy' && <rect x={-14} y={-H * 0.7} width={28} height={12} fill="#F4F0E6" stroke="#0E0A08" strokeWidth={2} />}
        {p.look === 'worker' && <rect x={-W * 0.28} y={-H * 0.55} width={W * 0.56} height={H * 0.52} fill="#8A7A62" opacity={0.9} />}
        {p.look !== 'mother' && p.look !== 'girl' && p.look !== 'clergy' && p.look !== 'boy' && <path d={`M -10 ${-H * 0.68} L 0 ${-H * 0.5} L 10 ${-H * 0.68}`} fill="#E8E2D4" stroke="#0E0A08" strokeWidth={3} />}
        {p.look === 'nurse' && <rect x={-W * 0.3} y={-H * 0.5} width={W * 0.6} height={H * 0.48} fill="#E8E4DA" opacity={0.85} />}
        {/* head */}
        <g transform={`rotate(${headTilt} 0 ${-H * 0.74})`}>
          <ellipse cx={0} cy={-H * 0.8} rx={W * 0.2} ry={H * 0.1} fill={L.skin} stroke="#0E0A08" strokeWidth={5} />
          <path d={`M ${-W * 0.21} ${-H * 0.82} C ${-W * 0.2} ${-H * 0.94} ${W * 0.2} ${-H * 0.94} ${W * 0.21} ${-H * 0.82} C ${W * 0.1} ${-H * 0.86} ${-W * 0.1} ${-H * 0.86} ${-W * 0.21} ${-H * 0.82} Z`} fill={L.hair} />
          {(p.look === 'senior' || p.look === 'teacher') && <path d={`M ${-W * 0.16} ${-H * 0.74} C ${-W * 0.1} ${-H * 0.66} ${W * 0.1} ${-H * 0.66} ${W * 0.16} ${-H * 0.74}`} fill={L.hair} />}
          <circle cx={W * 0.07} cy={-H * 0.81} r={4} fill="#1A120C" /><circle cx={-W * 0.05} cy={-H * 0.81} r={4} fill="#1A120C" />
          <path d={`M ${-W * 0.04} ${-H * 0.755} q ${W * 0.05} ${speaking ? 10 : 4} ${W * 0.1} 0`} stroke="#4A2A1A" strokeWidth={4} fill={speaking ? '#5A2018' : 'none'} />
        </g>
      </svg>
      {tag && (
        <div style={{position: 'absolute', left: '50%', bottom: -6, transform: `translateX(-50%) scaleX(${flip ? -1 : 1})`, fontFamily: 'Lora, Georgia, serif', fontSize: Math.max(14, 22 * s * 1.5), color: '#F3E6CF', background: 'rgba(20,14,10,0.7)', padding: '2px 10px', borderRadius: 6, whiteSpace: 'nowrap'}}>
          {p.name} <span style={{opacity: 0.6, fontSize: '0.75em'}}>(stand-in)</span>
        </div>
      )}
    </div>
  );
};
