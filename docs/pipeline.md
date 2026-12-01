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
  and [UCLA’s map of the original pump and brewery sites](https://epi-snow.ph.ucla.edu/Stream2_BSPoutbreak_c.html).
  The gut insert follows [the clinical description of cholera toxin and chloride secretion](https://www.ncbi.nlm.nih.gov/books/NBK526099/).
- **Key art** lives in `src/thumbs`. Add `NNN_art_thumb-*.png` directly to `docs/art/` and rebundle. The nine
  `KeyThumb*` compositions find their matching art by filename suffix (Jenner accepts Ep3 or Ep4 job naming).
  Until the art lands, they use the existing mock-ups and temporary drawn artwork. Copy follows the Packaging
  sections, including the concepts that use fewer or more than three words. Toggle `safeArea: true` to check
  the margins and timestamp position. The final export hides guides. Render each composition at two-thirds
  scale for 1280 × 720 output. The draft PR review sheets are in `docs/art/insert-review/`.

  ```bash
  npx remotion still src/index.ts KeyThumbEp2Pump out/KeyThumbEp2Pump.png --frame=0 --scale=0.6666666666666666
  ```

- **Cards** live in `src/brand/Cards.tsx`. `Ep1TitleCard` to `Ep4TitleCard` use the series title treatment.
  The Typhoid Mary title uses the Ep2 tease as its working title. End teases follow the current running order.
  Use `ThreeWeeksLater` and `MonthsLater` as intertitles, or pass another `text` to `ElapsedCard`.
  `DateCaption` accepts an optional `date` and caption `text` and has a transparent background.
## 9. Talking close-ups from mouth charts

Run `python3 scripts/cut_mouths.py <sheet.png> <name>` with Pillow, NumPy and
OpenCV (`opencv-python-headless`). Use a transparent or flat-green four-column,
three-row chart. Read left to right, top to bottom: rest, M/B/P, A, E, I, O,
U/W, F/V, L, TH, smile, blink. Mate uses the numbered eye and leaf expressions
from the job brief and the same last-cell blink. Use a name such as `mate` or
`mate-front` for that chart.

The cutter registers each drawing to cell 1 using the stable face patch (bark for
Mate) and writes `public/rig/<name>-cu/00.png` through `11.png` and
`src/rig-<name>-cu.json`. If a match is weak, rerun with
`--stable X0 Y0 X1 Y1` using first-cell coordinates around the eyes and nose, or
around stable bark for Mate. Keep the mouth out of that box.

Pass the generated manifest as `rig` to `Talker` from `src/scene/Talker.tsx`
with the character ID, a frame and optional `timeline(...)` lines from
`engine.tsx`. It uses text or the existing `{t, v}` cues (seconds and Rhubarb
A–H/X), plus seeded blinks every 3–6 seconds and a small breathing scale.
Use `expression` to hold a named drawing. Render `TalkerDemo` using the still
command above. The demo chart was assembled from the existing Des artwork to
exercise the cutter before a production mouth chart arrived.

For production cuts, install `imagequant` alongside Pillow. After reviewing the
registered drawings, run `python3 scripts/compress_closeups.py <name> [<name> ...]`.
It uses one dithered RGBA palette of up to 256 colours for all 12 frames of a
rig. Keep the original chart for recuts. The Episode 1 presets in the cutter
hold the hair and costume steady and blend only the changing mouth or eyes.
Mate registers on the trunk and retains the drawn leaf and eye acting.

In `ep1LibraryShots.ts`, `talk: {0: true}` cuts to the first line's speaker
using the same timeline as the subtitles. Use `{flip: true}` to reverse the
eyeline, `{blink: 1.2}` to blink 1.2 seconds into a line or `reaction` for a
pre-line expression. Register new chart manifests in
`src/scene/closeUpRigs.ts` before opting in their lines.

## 10. QA for incoming sheets

Run `python3 scripts/check_sheets.py docs/motion/ep1` with the same Python
dependencies. The scanner looks at `*_12f.png` and `*_mouths.png` in the
given folder and writes `report.md` and `contact-sheet.png` to
`out/sheet-qa/<folder-name>/` by default. Use `--out <directory>` to choose
another location.

Inspect WARN and FAIL tiles before ingesting. The report shows 4×3 gutters,
background, foreground-piece counts by cell, size drift, residual anchor jitter
after alignment, garment/body colour difference in Lab and edge contact.
Colour uses the approved concept where available and the historical cast cut-out
when a 2D concept is missing. An empty reference or low-confidence match is
marked as unscored. Counts estimate separate silhouettes, so attached limbs,
overlapping characters, props, and poses still need a visual check.

## 10. Smooth library playback

Run from the repository root with Python, NumPy, Pillow and OpenCV installed:

```bash
python3 scripts/inbetween_library.py
python3 scripts/inbetween_library.py des mate/idle-sway
```

The tool writes the interleaved keys and midpoints to `public/motion-ib/<who>/<action>/`, one additional
midpoint at the loop seam, and a `meta.json` with the 1-based outgoing key and reason for each rejected pair.
It uses the registered drawings in `public/motion/`. Rerun after cutting or regrading source drawings. Use
`--no-bridges` for a frame-only rebuild. The normal full run also builds the compatible same-character
bridges under `public/motion-ib/_bridges/` and updates `src/motion-inbetweens.json`.

`Action` plays the derived set automatically where its files are present. It samples on twos at the standard
30 fps timing, so a 12-key action still lasts 36 frames. A 36-frame shot can display 18 of the 23 or 24
available drawings. Explicit hold overrides keep their authored duration and show their original drawing
throughout the hold. Set `smooth={false}` for original cadence and `secondary={false}` to turn off idle breathing,
blink overlays and the small leaf, hat and crest motion. Close-up `Talker` uses the blink chart and has its own
`secondary` switch.

```tsx
<Performance who="des" actions={[{action: 'nod-yes', start: 0}, {action: 'listen', start: 42}]}
  f={frame} x={960} y={920} unit={500} />
```

Each start frame starts the cue's transition or, when there is no transition, the action itself.
A drawn `<from>-to-<to>` clip takes precedence. The fallback is a four-frame cached bridge from the outgoing
last key to the incoming first key. When a bridge fails the silhouette/detail checks or the shot cuts the
outgoing action early, the incoming action starts at the cut. Consecutive parts named `<moment>-p1`,
`<moment>-p2` and so on play through without bridges at internal seams. Set `loop: true` on a cue to keep a
registered loop cycling until the next cue, or `loop: false` to play it once. Set `transitions={false}` to cut
directly between cues. Ep1Library and Ep2Library use this player for their actor timelines.

```bash
npx remotion render src/index.ts SmoothCompare out/SmoothCompare.mp4 --scale=0.25 --concurrency=2
## 11. Motion smoothness after cutting

Run `python3 scripts/wobble_check.py` with Pillow, NumPy and SciPy. The full
run scores cut actions and writes `docs/art/wobble-report.md`,
`docs/art/wobble-worst.jpg` and `docs/prompts/redo-wobble.txt`. For a focused
run, pass action keys, character or action folders, frame paths or source sheets.
Use `--output-root out/wobble-check` to keep those reports separate from the full
run.

Open the contact sheet alongside the original sheets before commissioning
redraws. Feet alignment can introduce a jump on a foot swap, and moving wings
and props can trigger shape metrics. The calibration notes record the visual
verdicts for the reviewed cuts. Their fingerprints let new cuts receive a fresh
automatic review. Attach the original sheet named in each redraw item.

For a selected standing action, `--fix-mild` tries small scale and position
corrections toward its median height and foot position. It skips major drift
and any transform that would clip the cut canvas. Compare the paired rows in
`docs/art/wobble-fixed.jpg`. The derived PNGs go to `public/motion-fixed/`.
## 11. Science kit

Open **Reusable Inserts → Science → ScienceKitDemo** in Remotion Studio. It plays all nine
beats at 1920 × 1080, 30 fps, with seven seconds per beat. Import the components from
`src/science/kit` and wrap each one in a `Sequence` for a shot. Set
`durationInFrames` to the sequence length to retime the animation. When omitted,
the animation uses seven seconds at the current frame rate. Pass text or a React node
to `caption` to fill the shared lower caption slot.

```tsx
<Sequence from={start} durationInFrames={180}>
  <TimelineJump durationInFrames={180} fromYear={1683} toYear={1865}
    fromPlace="Delft" toPlace="Glasgow" caption="182 years later." />
</Sequence>
```

| Component | Shot controls |
| --- | --- |
| `MicroZoom` | `worldPlate`, `microPlate`, `focus` (source point), `germ`, `action` |
| `GermSpread` | `germ` (bacteria), `surfacePlate`, `locations` (one point per bacterium in birth order), `action` |
| `WantedPosterWall` | `wanted` (up to five specimens), `match`, `wallPlate`, `memoryAction` |
| `AntibodySwarm` | `germ`, `microPlate`, `germAction`, `swarmAction`, `antibodyCount` |
| `RingVaccination` | `caseAt`, `ringSize` (horizontal and vertical radii), `contacts` (count), `mapPlate` |
| `ContactTrace` | `contacts` (root first, each next node refers to an earlier parent by index), `mapPlate` |
| `FeedBagMap` | `houseAt`, `otherMarks`, `mapPlate` |
| `WallBreaker` | `dishPlate`, `mouldAction` |
| `TimelineJump` | `fromYear`, `toYear`, `fromPlace`, `toPlace`, `fromPlate`, `toPlate` |

Coordinates use the 1920 × 1080 stage. Plate and action names refer to the existing
manifests. The kit uses bundled art when available and supplies drawn stand-ins for
missing art. For the finale's pod-door version of `FeedBagMap`, use the `verandah-feedbag-topdown`
plate and set `houseAt` to the painted door's position. The diagrams are story illustrations.

```bash
npx remotion still src/index.ts ScienceKitDemo out/wanted-poster.png --frame=589 --scale=0.5
```
