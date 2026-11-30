import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {getInputProps} from 'remotion';
import {Camera, CamKey, Sprite, Talker, FPC, Line} from './engine';
import {Placeholder, PH} from './Placeholder';
import {RIGS} from './rigs';
import {LightMatch, plateOf} from './Plate';

// The auto-director: write a scene as a list of beats (lines, actions, captions, inserts), and it works out
// timing and coverage. Crew lines cut to the speaker's talking-rig close-up; stand-in characters get a
// close-up of their placeholder; actions play on the wide shot; inserts (science beats, title cards,
// report pages) play full-screen. Stage directions show as small italic notes so the animatic reads.

export type CastMember = {
  id: string; x: number; y: number; height: number; flip?: boolean;
  sprite?: string;                 // pose image (public/scene/<dir>/<sprite>.png) for the wide shot
  talker?: string;                 // or a talking rig in the wide shot (e.g. 'des-34' standing)
  ph?: PH;                         // or a stand-in figure
  hidden?: boolean;
};
export type Beat = {
  who?: string; text?: string; mood?: string; pause?: number; after?: string; head?: string; wide?: boolean; fpc?: number;
  action?: string; caption?: string; black?: boolean; dur?: number;
  insert?: React.FC; close?: string; expr?: string;
  pose?: Record<string, string | null>; move?: Record<string, Partial<CastMember>>; cam?: Partial<CamKey>; camTo?: Partial<CamKey>;
};
export type SceneDef = {set: React.FC<{f: number}>; spriteDir: string; sizes: Record<string, number[]>; cast: CastMember[]; beats: Beat[]; names?: Record<string, string>; lead?: number};
type Timed = Beat & {start: number; end: number};

const CLOSE: Record<string, {rig: string; height: number; y: number; x: number}> = {
  des: {rig: 'des-34', height: 2050, y: 2050, x: 900},
  mate: {rig: 'mate', height: 1050, y: 1180, x: 980},
  jayden: {rig: 'jayden-34', height: 1000, y: 1110, x: 980},
  beryl: {rig: 'beryl', height: 980, y: 1120, x: 960},
  craig: {rig: 'craig', height: 900, y: 1110, x: 960},
};

export const timeBeats = (beats: Beat[], lead = 12): Timed[] => {
  let t = lead;
  return beats.map((b) => {
    let dur = b.dur ?? 0;
    if (b.text) dur = Math.ceil(b.text.length * (b.fpc ?? FPC));
    else if (b.action && !b.dur) dur = 60;
    else if (b.caption && !b.dur) dur = Math.max(90, Math.ceil(b.caption.length * 2.6));
    const start = t, end = t + dur;
    t = end + (b.text ? b.pause ?? 10 : b.pause ?? 0);
    return {...b, start, end};
  });
};
export const sceneLength = (def: SceneDef) => {
  const T = timeBeats(def.beats, def.lead);
  return T[T.length - 1].end + (T[T.length - 1].pause ?? 20);
};

export const makeScene = (def: SceneDef): {C: React.FC; dur: number} => {
  const T = timeBeats(def.beats, def.lead);
  const dur = sceneLength(def);
  const lines: Line[] = T.filter((b) => b.text && b.who).map((b) => ({who: b.who!, text: b.text!, mood: b.mood, fpc: b.fpc, start: b.start, end: b.end}));
  const exprs = (who: string) => T.flatMap((b) => {
    const out: {from: number; to?: number; head: string}[] = [];
    if (b.who === who && b.head) out.push({from: b.start - 4, to: b.end, head: b.head});
    if (b.who === who && b.after) out.push({from: b.end, to: b.end + 45, head: b.after});
    if (b.close === who && b.expr) out.push({from: b.start, to: b.end, head: b.expr});
    return out;
  });
  // cast state (pose / position) at a given frame
  const castAt = (f: number) => {
    const cast = def.cast.map((c) => ({...c}));
    for (const b of T) {
      if (b.start > f) break;
      if (b.pose) for (const [id, sp] of Object.entries(b.pose)) { const m = cast.find((c) => c.id === id); if (m) { if (sp === null) m.hidden = true; else { m.sprite = sp; m.talker = undefined; m.hidden = false; } } }
      if (b.move) for (const [id, mv] of Object.entries(b.move)) { const m = cast.find((c) => c.id === id); if (m) Object.assign(m, mv); }
    }
    return cast;
  };
  const camAt = (f: number) => {
    let cur: CamKey = {f: 0, x: 960, y: 540, z: 1};
    for (const b of T) {
      if (b.start > f) break;
      if (b.cam) cur = {...cur, ...b.cam, f: b.start};
      if (b.camTo) {
        const k = Math.min(1, (f - b.start) / Math.max(1, b.end - b.start));
        const e = k * k * (3 - 2 * k);
        const to = {...cur, ...b.camTo};
        if (f < b.end) return {f, x: cur.x + (to.x - cur.x) * e, y: cur.y + (to.y - cur.y) * e, z: cur.z + (to.z - cur.z) * e};
        cur = {...to, f: b.end};
      }
    }
    return cur;
  };
  const Set = def.set;
  const img = (sp: string) => `scene/${def.spriteDir}/${sp}.png`;

  const Wide: React.FC<{f: number; focus?: string}> = ({f, focus}) => {
    const cast = castAt(f);
    const cam = camAt(f);
    const sp = cast.find((c) => c.id === focus);
    const k = focus && sp?.ph ? {f, x: cam.x + (sp.x - cam.x) * 0.35, y: cam.y - 20, z: cam.z * 1.18} : cam;
    return (
      <Camera keys={[k]} f={f}>
        <Set f={f} />
        <LightMatch name={plateOf(Set, {f})} f={f}>
        {cast.filter((c) => !c.hidden).sort((a, b) => a.y - b.y).map((c) => {
          if (c.ph) return <Placeholder key={c.id} p={c.ph} x={c.x} y={c.y} height={c.height} f={f} flip={c.flip} speaking={!!lines.find((l) => l.who === c.id && f >= l.start && f < l.end)} />;
          if (c.talker) return <Talker key={c.id} rig={c.talker} who={c.id} lines={lines} f={f} x={c.x} y={c.y} height={c.height} flip={c.flip} seed={c.id.length} />;
          if (c.sprite) { const s = def.sizes[c.sprite] ?? [500, 500]; return <Sprite key={c.id} src={img(c.sprite)} w={s[0]} h={s[1]} x={c.x} y={c.y} height={c.height} f={f} flip={c.flip} />; }
          return null;
        })}
        </LightMatch>
      </Camera>
    );
  };
  const CloseUp: React.FC<{f: number; who: string}> = ({f, who}) => {
    const cast = castAt(f);
    const m = cast.find((c) => c.id === who);
    const flip = m ? m.x > 960 : false;
    const bgx = m ? Math.min(1500, Math.max(420, m.x)) : 960, bgy = m ? Math.min(760, Math.max(330, m.y - 260)) : 540;
    const C = CLOSE[who] ?? (RIGS[who] ? {rig: who, height: 1000, y: 1130, x: 960} : undefined);
    return (
      <AbsoluteFill>
        <div style={{position: 'absolute', inset: 0, filter: 'blur(7px) brightness(0.92)'}}>
          <Camera keys={[{f: 0, x: bgx, y: bgy, z: 1.8}]} f={f}><Set f={f} /></Camera>
        </div>
        <LightMatch name={plateOf(Set, {f})} f={f}>
        {C ? <Talker rig={C.rig} who={who} lines={lines} f={f} x={C.x} y={C.y} height={C.height} flip={flip} expr={exprs(who)} seed={who.length * 3} />
          : m?.ph ? <Placeholder close p={m.ph} x={960} y={1500} height={1450} f={f} flip={flip} speaking={!!lines.find((l) => l.who === who && f >= l.start && f < l.end)} /> : null}
        </LightMatch>
      </AbsoluteFill>
    );
  };

  const Scene: React.FC = () => {
    const f = useCurrentFrame();
    const b = [...T].reverse().find((q) => f >= q.start) ?? T[0];
    let shot: React.ReactNode;
    if (b.insert) shot = null;
    else if (b.caption && b.black) shot = <AbsoluteFill style={{background: '#000'}} />;
    else if (b.close) shot = <CloseUp f={f} who={b.close} />;
    else if (b.text && b.who && !b.wide && (CLOSE[b.who] || RIGS[b.who] || def.cast.find((c) => c.id === b.who)?.ph)) shot = <CloseUp f={f} who={b.who} />;
    else shot = <Wide f={f} focus={b.text ? b.who : undefined} />;
    // CLEAN=1 hides captions and stage notes (clean plates for AI-video tests and thumbnails)
    const clean = !!(getInputProps() as {clean?: boolean}).clean;
    const line = clean ? undefined : lines.filter((l) => f >= l.start - 3 && f < l.end + 14).pop();
    const act = clean ? undefined : T.find((q) => q.action && f >= q.start && f < q.end + 10);
    const cap = clean ? undefined : T.find((q) => q.caption && f >= q.start && f < q.end);
    return (
      <AbsoluteFill style={{background: '#000'}}>
        {shot}
        {T.filter((q) => q.insert).map((q, i) => { const I = q.insert!; return <Sequence key={i} from={q.start} durationInFrames={q.end - q.start}><I /></Sequence>; })}
        {act && !b.insert && <div style={{position: 'absolute', left: 50, top: 36, maxWidth: 1100, fontFamily: 'Lora Italic, Georgia, serif', fontStyle: 'italic', fontSize: 30, color: '#F4E9D6', background: 'rgba(0,0,0,0.45)', padding: '8px 16px', borderRadius: 8}}>{act.action}</div>}
        {cap && (
          <div style={{position: 'absolute', left: 0, right: 0, bottom: cap.black ? 440 : 140, textAlign: 'center'}}>
            <span style={{display: 'inline-block', maxWidth: 1400, fontFamily: 'Lora, Georgia, serif', fontSize: 50, color: '#FFF4E2', background: cap.black ? 'none' : 'rgba(10,8,6,0.72)', padding: '14px 28px', borderRadius: 10, lineHeight: 1.3}}>{cap.caption}</span>
          </div>
        )}
        {line && !b.insert && (
          <div style={{position: 'absolute', bottom: 46, width: '100%', textAlign: 'center', fontFamily: 'Lora, Georgia, serif', fontSize: 46, color: '#fff', textShadow: '0 3px 8px rgba(0,0,0,0.8)'}}>
            <span style={{fontSize: 28, opacity: 0.85, letterSpacing: 2, display: 'block', marginBottom: 4}}>{(def.names ?? {})[line.who] ?? line.who.toUpperCase()}</span>
            {line.text}
          </div>
        )}
      </AbsoluteFill>
    );
  };
  return {C: Scene, dur};
};
