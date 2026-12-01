# Pipeline: how to make things in this repo

For Kyle and for future Claude sessions. Read with `CLAUDE.md` (decisions) and `docs/overnight-plan.md` (latest status).

## 0. The big picture
```
ChatGPT sheet (Kyle runs Claude's prompt)  →  docs/concepts/<sheet>.png
   → cut / align with a script (scripts/*.py)  →  public/rig/<name>/*  +  src/rig-<name>.json
   → scene definition (beats) in src/scenes/…  →  Remotion composition in src/Root.tsx
   → still frames to check  →  render (animatic here at half size; final renders on the home PC)
```
Characters are **replacement-pose rigs**: whole drawn poses and mouth/eye drawings swapped in, with small code-driven
movement (bob, tilt, blink, camera). Nothing is bent or warped (Kyle's call: bending looked wrong).

## 1. Commands
```bash
# a still (check a frame)
npx remotion still src/index.ts <Composition> out/x.png --frame=N --scale=0.5 \
  --browser-executable=/usr/bin/google-chrome --log=error
# a render (this machine has 2 cores: --concurrency=2 max; run long ones in the background with a log)
npx remotion render src/index.ts <Composition> docs/art/<name>.mp4 --scale=0.5 --concurrency=2 \
  --browser-executable=/usr/bin/google-chrome --log=error
# the studio (home PC)
npx remotion studio
```
Commit + push after each finished piece: `git -c push.negotiate=true push`.

## 2. Getting a new sheet from ChatGPT
1. Write the prompt in the style of `docs/prompts/ep1-ep2-prompt-pack.md`: same style line, **plain flat cream
   background, figures separate with clear gaps, no text or numbers**, and name the reference images to attach.
2. For talking heads: ask for **EXACT copies of the same head where only the mouth changes**, three-quarter view
   facing right, 8–12 shapes (rest, M/B/P, A, E, I, O, U/W, F/V, L, TH, smile, shout). Big heads cut better.
3. Save the returned sheet to `docs/concepts/<character>-<what>-sheet.png`.

## 3. Cutting sheets
| Job | Script | Output |
|---|---|---|
| Any sheet → separate drawings (poses, props, heads) | `python3 scripts/cut_parts.py <sheet> <outdir> <count> <rows>` | `<outdir>/pNN.png` (transparent) + an index printout; look at it to see which number is which |
| Walk / fly cycle → aligned frames | `python3 scripts/cut_walk.py <sheet> <name> <count> [rows] [feet\|nose]` | `public/rig/<name>/wK.svg`, `src/rig-<name>.json` `{w,h,ground,cx,frames}` |
| Join two walk sheets (step 1 + step 2) | `python3 scripts/merge_walk.py <out> <set:k,…> …` | merged rig |
| Walk speed | set `cycle` in the rig json by eye (feet mustn't slide): Des 320, Jayden 120, Mate 200, Craig 330 | |
| Talking head → lip-sync rig | add a config to `scripts/lipsync.py`, then `python3 scripts/lipsync.py <config>` | `public/rig/<config>/<shape>.png` + `src/rig-<config>.json` `{w,h,scale,eyes,names,lids}` |

**Lip-sync config fields** (pixel coordinates in the base drawing): `base` (the head everything aligns to), `srcs`
(each mouth drawing), `names` (shape names in order), `stable` (a box over brows/eyes/nose that doesn't change, used
for ECC alignment), `mouth` (centre x, centre y, radius x, radius y of the feathered ellipse that gets swapped),
`eyes` (x, y, r per eye for code-drawn blinks), `hat_rows`/`src_hat_rows` (rows above the face used for the first
box fit), `rest_is_base` (when the base already shows the rest mouth), `whole: True` (Mate: whole heads swap).
After building, set the **lid colour** per rig (skin tone) in `src/scene/rigs.ts`.

Then register the rig in `RIGS` in `src/scene/rigs.ts` (which shape set it uses: `humanShape`, `wombatShape`,
`beakShape`, Mate's `leaves`; any `alt:` expression sets).

## 4. Building a scene (the auto-director)
A scene is **data**: a set, a cast and a list of beats. `makeScene(def)` (`src/scene/director.tsx`) works out timing,
cuts and camera, and returns `{C, dur}`. Example shape (see `src/scenes/ep1/Ep1Full.tsx`):
```ts
const ACT = makeScene({
  set: Ward,                                  // a code-drawn set (src/scenes/sets/*) or, later, a painted plate
  spriteDir: 'ep1', sizes: SIZES, names: NAMES,
  cast: [
    {id: 'des', x: 1290, y: 900, height: 450, talker: 'des-34', flip: true},   // talking rig in the wide
    {id: 'mate', x: 1060, y: 905, height: 520, sprite: 'mate-stand'},          // posed drawing
    {id: 'anna', x: 600, y: 900, height: 420, ph: {name: 'Anna', look: 'mother'}}, // labelled stand-in
  ],
  beats: [
    {action: 'Clinic 1: a long ward of beds.', dur: 100, cam: {x: 700, y: 560, z: 1.25}},
    {who: 'des', text: 'Something\'s crook in here.'},          // crew line → auto close-up on the talking rig
    {who: 'anna', text: 'Not that one. Please.', pause: 20},     // stand-in line → stand-in close-up
    {who: 'mate', text: '…', close: 'mate', expr: 'sad'},        // force a close-up + expression
    {action: 'The student freezes.', pose: {des: 'des-think'}},  // change a pose
    {insert: BeatScalpel, dur: 450},                             // full-screen insert (science beat, report…)
    {caption: 'In 1847…', black: true, dur: 150},                // story caption on black
  ],
});
```
**Beat fields:** `who/text` (a line; timing from letter count until voices exist), `mood` (e.g. Beryl `'mort'`),
`pause`, `wide` (keep the line on the wide shot), `action` (stage direction shown as an italic overlay; use `dur`),
`caption` (+`black`), `insert` (a component + `dur`), `close` + `expr` (close-up with expression; Craig's eyes use
`alt:half` etc.), `pose` (swap sprites; `null` hides), `move` (change a cast member's x/y/height…), `cam`/`camTo`
(camera keyframes `{x, y, z}` in the 1920×1080 world; the engine clamps so the frame never leaves the set).

Close-up framing per crew member is the `CLOSE` map in `director.tsx`. Posed drawings have faces baked in, so lines
cut to the talking rigs; actions play on the wide shot.

**Episode assembly:** list parts in order (`PARTS` in `Ep1Full.tsx`), each `{id, C, dur}`, and register the composition
in `src/Root.tsx` with the summed duration.

## 5. Other building blocks
- **Science beats:** `src/science/Beats.tsx` (`MateEye` iris wipe, `StrepChain`, `Coccus`, `Vibrio`, captions, motes). Copy a Beat component for a new one.
- **Brand:** `src/brand/TitleCard.tsx` (`GermWarsTitle`, `BerylSting`), `src/brand/Report.tsx` (`ReportPage`; an episode's report is an `entry` + `lines` + optional `recLetter`), fonts via `loadFonts()` in `src/brand/fonts.ts`.
- **Sets:** `src/scenes/sets/Gumbowie.tsx`, `Vienna.tsx` (stand-ins until painted plates arrive; a plate replaces a set by drawing an `<Img>` of the same 1920×1080 size).
- **Walkers:** `src/Walker.tsx` (`startX`, `midX`, `midFrame`, `hold`, `phase`).
- **Placeholders:** `src/scene/Placeholder.tsx` (`looks`: doctor, senior, student, teacher, mother, nurse).

## 5b. Painted background plates
1. Kyle runs a prompt from `docs/prompts/backgrounds-v2.md` (style key K1 first) and sends the image.
2. `python3 scripts/add_plate.py <image> <name> <preset>`: crops to 16:9, saves `public/plates/<name>.jpg`, finds the lamps/candles/windows, registers it in `src/plates.json`. Presets: candle, gaslamp, fog, sun, daylight, rain, none.
3. Every code set is wrapped with `withPlate` (`src/scene/Plate.tsx`), so scenes switch to the plate automatically. Names: gumbowie, corridor, ward, morgue, grandroom, gates, dunny, broadstreet, broadstreet-nohandle, broadstreet-glow, snowroom, brewery, boardroom, sewers, lane, study, dairy, printshop.
4. Code adds life on top: flickering light pools at the detected lights, drifting fog, dust motes, rain, heat haze.

## 6. Swapping a stand-in for a real character
1. Kyle runs the turnaround + talking-heads prompt (prompt pack A1/A3/A4/C1/C2).
2. `cut_parts.py` the sheet; pick the base head and mouths; add a `lipsync.py` config; build.
3. Register the rig in `rigs.ts` and a close-up framing in `CLOSE`.
4. In the scene, change the cast member from `ph: {...}` to `talker: '<rig>'` or `sprite: '<pose>'`. Lines then cut to
   the new rig automatically.

## 7. Audio (later)
Lines are timed from their text for now. When voices exist: Rhubarb (or a fallback) turns each line's audio into mouth
cues, `RHUBARB_*` maps in `rigs.ts` turn Rhubarb's A–H/X shapes into each rig's mouths, and the engine reads `cues`
instead of letters. The sound cue sheet is `docs/sound/ep1-sound-plan.md`.

## 8. House rules (from CLAUDE.md)
Original designs only (no look-alikes of existing characters) · historically accurate, with invented bits flagged
in each episode file's fact sheet · no ElevenLabs or OpenArt spending without Kyle's OK · commit + push after each task.

## 9. Reusable episode inserts

Open **Reusable Inserts** in Remotion Studio. These compositions are 1920 × 1080 at 30 fps. Drop the exported
component into a `Sequence`, or add it to the director as `{insert: Component, dur: frames}`.

- **Science** lives in `src/science`. `ScalpelToBlood` (450 frames) uses the three painted Ep1 micro plates.
  `GlassToGut` (750) and `CesspitToWell` (300) illustrate the cholera mechanism and the historical clue.
  `Ep4WantedPosters` (1350) and `Ep4WeKnowYou` (900) follow the Jenner script. The seven `Rig*` compositions
  preview the reusable SVG rigs. Set `transparent: true` to render just the specimen, or use the rig directly
  inside a scene's SVG. The Strep rig samples the beads in `props/strep-chain.png`. Cholera picks up
  `props/vibrio.png` when it is in Remotion's public files. Both have SVG fallback artwork.
- **Snow map** lives in `src/scenes/ep2/SnowMap.tsx`. Use `SnowMapFilling` (245 frames), `SnowMapReveal` (150),
  or `SnowMapThumbnail` (one frame). `snow-houses.json` defines each frontage, its local ink-bar direction,
  count, and first bar's frame. The drawing is a simplified period map. The counts and timing are illustrative.
  The street layout and landmarks refer to [Snow's 1855 map](https://wellcomecollection.org/works/uxgfjt62)
  and [Koch's discussion of the original map and two institutions](https://www.ph.ucla.edu/epi/snow/cartographica39%284%291_14_2004.pdf).
  The gut insert follows [the clinical description of cholera toxin and chloride secretion](https://www.ncbi.nlm.nih.gov/books/NBK526099/).
- **Key art** lives in `src/thumbs`. Add `NNN_art_thumb-*.png` directly to `docs/art/` and rebundle. The nine
  `KeyThumb*` compositions find their matching art by filename suffix (Jenner accepts Ep3 or Ep4 job naming).
  Until the art lands, they use the existing mock-ups and temporary drawn artwork. Copy follows the Packaging
  sections, including the concepts that use fewer or more than three words. Toggle `safeArea: true` to check
  the margins and timestamp position. The final export hides guides. For each composition, render at two-thirds
  scale or use the matching exports in `docs/art/insert-review/thumbnails/`.

  ```bash
  npx remotion still src/index.ts KeyThumbEp2Pump out/KeyThumbEp2Pump.png --frame=0 --scale=0.6666666666666666
  ```

- **Cards** live in `src/brand/Cards.tsx`. `Ep1TitleCard` to `Ep4TitleCard` use the series title treatment.
  The Typhoid Mary title uses the Ep2 tease as its working title. End teases follow the current running order.
  Use `ThreeWeeksLater` and `MonthsLater` as intertitles, or pass another `text` to `ElapsedCard`.
  `DateCaption` accepts an optional `date` and caption `text` and has a transparent background.
