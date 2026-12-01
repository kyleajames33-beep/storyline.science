// Talking-rig registry: which folder of head drawings each rig uses, how big they are, where the eyes are
// (for code-drawn blinks), and how a line of dialogue turns into mouth shapes.
import DF from '../rig-des-front.json';
import D34 from '../rig-des-34.json';
import JF from '../rig-jayden-front.json';
import J34 from '../rig-jayden-34.json';
import BE from '../rig-beryl.json';
import MA from '../rig-mate.json';
import CR from '../rig-craig.json';
import H_SEMMELWEIS from '../rig-semmelweis.json';
import H_SNOW from '../rig-snow.json';
import H_ANNA from '../rig-anna.json';
import H_KOLLETSCHKA from '../rig-kolletschka.json';
import H_WHITEHEAD from '../rig-whitehead.json';
import H_LIZZIE from '../rig-lizzie.json';


export type ShapeKind = 'human' | 'beak' | 'leaves' | 'wombat';
export type RigInfo = {dir: string; w: number; h: number; eyes: number[][]; lids: string[]; kind: ShapeKind; rest: string; alt?: string; body?: {src: string; w: number; h: number}};

export const RIGS: Record<string, RigInfo> = {
  'des-front': {dir: 'des-front', w: DF.w, h: DF.h, eyes: DF.eyes, lids: DF.lids, kind: 'human', rest: 'rest'},
  // 3/4 Des: the head drawings cover the top of his full-body drawing, which sits underneath at the same scale
  'des-34': {dir: 'des-34', w: D34.w, h: D34.h, eyes: D34.eyes, lids: D34.lids, kind: 'human', rest: 'rest', body: {src: 'rig/des-34/body-under.png', w: 909, h: 2445}},
  'jayden-front': {dir: 'jayden-front', w: JF.w, h: JF.h, eyes: JF.eyes, lids: JF.lids, kind: 'human', rest: 'rest'},
  'jayden-34': {dir: 'jayden-34', w: J34.w, h: J34.h, eyes: J34.eyes, lids: J34.lids, kind: 'human', rest: 'rest'},
  beryl: {dir: 'beryl', w: BE.w, h: BE.h, eyes: BE.eyes, lids: BE.lids, kind: 'beak', rest: 'closed'},
  // Craig: approved orange design; `alt:` expressions (half, closed, oneeye, side) swap only his eye area
  craig: {dir: 'craig', w: CR.w, h: CR.h, eyes: CR.eyes, lids: CR.lids, kind: 'wombat', rest: 'rest', alt: 'craig-eyes'},
  // historical cast, auto-built from ChatGPT sheets (scripts/lipsync_auto.py)
  semmelweis: {dir: 'semmelweis', w: H_SEMMELWEIS.w, h: H_SEMMELWEIS.h, eyes: [], lids: [], kind: 'human', rest: 'rest'},
  snow: {dir: 'snow', w: H_SNOW.w, h: H_SNOW.h, eyes: [], lids: [], kind: 'human', rest: 'rest'},
  anna: {dir: 'anna', w: H_ANNA.w, h: H_ANNA.h, eyes: [], lids: [], kind: 'human', rest: 'rest'},
  kolletschka: {dir: 'kolletschka', w: H_KOLLETSCHKA.w, h: H_KOLLETSCHKA.h, eyes: [], lids: [], kind: 'human', rest: 'rest'},
  whitehead: {dir: 'whitehead', w: H_WHITEHEAD.w, h: H_WHITEHEAD.h, eyes: [], lids: [], kind: 'human', rest: 'rest'},
  lizzie: {dir: 'lizzie', w: H_LIZZIE.w, h: H_LIZZIE.h, eyes: [], lids: [], kind: 'human', rest: 'rest'},
  mate: {dir: 'mate', w: MA.w, h: MA.h, eyes: [], lids: [], kind: 'leaves', rest: 'neutral'},
};

// Mouth shape for character i of a line (letter-driven until real audio timings replace it).
export const humanShape = (s: string, i: number) => {
  const c = s[i].toLowerCase(), n = (s[i + 1] || '').toLowerCase();
  if (c === 't' && n === 'h') return 'th';
  if (c === 'o' && n === 'o') return 'u';
  if ('mbp'.includes(c)) return 'mbp';
  if ('fv'.includes(c)) return 'fv';
  if (c === 'l') return 'l';
  if (c === 'a') return 'a';
  if (c === 'e') return 'e';
  if ('iy'.includes(c)) return 'i';
  if (c === 'o') return 'o';
  if ('uw'.includes(c)) return 'u';
  if (/[a-z]/.test(c)) return 'i';
  return 'rest';
};
export const wombatShape = (s: string, i: number) => {
  const c = s[i].toLowerCase();
  if ('mbp'.includes(c) || !/[a-z]/.test(c)) return /[a-z]/.test(c) ? 'mbp' : 'rest';
  if (c === 'a') return 'wide';
  if (c === 'o') return 'o';
  if ('uw'.includes(c)) return 'u';
  if ('ei'.includes(c)) return 'medium';
  return 'small';
};
export const beakShape = (s: string, i: number, mort: boolean) => {
  const c = s[i].toLowerCase();
  if (mort) return 'mbp'.includes(c) || !/[a-z]/.test(c) ? 'closed' : c === 'a' || c === 'o' ? 'small' : 'parted';
  if ('mbp'.includes(c) || !/[a-z]/.test(c)) return 'closed';
  if (c === 'a') return 'wide';
  if (c === 'o') return 'medium';
  if ('ei'.includes(c)) return 'small';
  return 'parted';
};
// Rhubarb-style mouth codes (A–H, X) from audio → our shape names, used when a line has an audio timing track.
export const RHUBARB_HUMAN: Record<string, string> = {A: 'mbp', B: 'i', C: 'e', D: 'a', E: 'o', F: 'u', G: 'fv', H: 'l', X: 'rest'};
export const RHUBARB_WOMBAT: Record<string, string> = {A: 'mbp', B: 'small', C: 'medium', D: 'wide', E: 'o', F: 'u', G: 'small', H: 'small', X: 'rest'};
export const RHUBARB_BEAK: Record<string, string> = {A: 'closed', B: 'parted', C: 'small', D: 'wide', E: 'medium', F: 'parted', G: 'parted', H: 'small', X: 'closed'};
