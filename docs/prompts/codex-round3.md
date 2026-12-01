# Codex prompts, round 3 (2026-12-01)

Paste each into its own Codex task on kyleajames33-beep/storyline.science. They touch different files, so all four can
run at once. Before sending them, merge PR #18 (the beat sheets, `docs/episodes/beats/`) and the JOB 13-22 PR
(`docs/prompts/items/job*.json`, `docs/prompts/job*.txt`, `docs/motion/job*-list.json`), because prompts 7 and 8 read them.

Shared rule for all four: do NOT edit src/motion-library.json, src/plates.json, src/cast.json, public/motion/**,
public/plates/**, public/props/**, public/sets/**, docs/HANDOVER.md, docs/decision-log.md, scripts/ingest_motion.py,
scripts/chatgpt_jobs.py, scripts/compress_frames.py or docs/prompts/items/** (Claude ingests new art into these all day).
Read them freely.

## 7 · Animatics for Ep3-Ep10 straight from the beat sheets
```
Repo: kyleajames33-beep/storyline.science (Remotion + TypeScript). Read CLAUDE.md, docs/HANDOVER.md, docs/pipeline.md,
then docs/episodes/beats/TEMPLATE.md and all eight beat sheets docs/episodes/beats/ep03-*.md ... ep10-*.md. Study how
src/scenes/ep1/Ep1Library.tsx + ep1LibraryShots.ts and src/scenes/ep2/Ep2Library.tsx build an episode from a shot list.

Goal: one reusable episode-animatic system plus eight compositions Ep3Animatic ... Ep10Animatic (registered in src/Root.tsx),
each covering its whole beat sheet scene by scene at the timings in the scene headings.
- Write src/scenes/animatic/EpisodeAnimatic.tsx (generic player) and one shot file per episode
  (src/scenes/ep03/ep03Shots.ts etc.). A shot names: plate, actions (who/action, x, unit, flip, start), props, caption/subtitle.
- Art is being drawn right now by ChatGPT. The expected file names are listed per item in docs/prompts/items/jobNN.json
  (JOB 13 = Ep3 ... JOB 20 = Ep10; JOB 09-12 and 21 also hold Ep3-10 art). In each shot, reference the FINAL name the art
  will have once ingested: actions as who/action (the key in docs/motion/jobNN-list.json), plates as the bg item's name,
  props as public/props/<name>.png. Write a small resolver: if the action/plate/prop exists (src/motion-library.json,
  src/plates.json, public/props/), use it; otherwise draw a labelled Placeholder card in its place (name + one-line
  description). So the animatics fill in by themselves as art lands, with no code change.
- Subtitles: the beat sheets' "Key lines" only (no full dialogue yet). Caption scenes without lines with the scene name.
- Add scripts/animatic_coverage.ts (or .py): for each episode, print how many shots are fully real vs placeholder and list
  the missing assets. Put the current output in the PR body.
- Verify: render 10+ stills per episode (--concurrency=2) and check nothing floats, faces the wrong way or overflows.
New branch, commit often, draft pull request.
```

## 8 · One-command ingest for a whole ChatGPT job + art status report
```
Repo: kyleajames33-beep/storyline.science. Read CLAUDE.md, docs/HANDOVER.md (the Ingesting paragraph), docs/pipeline.md,
scripts/chatgpt_jobs.py (item kinds and file names), scripts/ingest_motion.py, cut_action.py, cut_mouths.py,
add_plate.py, match_colour.py, compress_frames.py, check_sheets.py. Do not change those scripts' behaviour; wrap them.

Goal A: scripts/ingest_job.py <folder of downloaded images> [--job NN] [--dry-run]. Routes every file by its name pattern:
 NNNN_<who>_<view>_<action>_12f.png -> ingest_motion.py rules (loop flags from docs/motion/jobNN-list.json; closeup view
 -> <action>-cu, no feet anchor); *_closeup_mouths.png -> cut_mouths.py; *_model_*.png -> docs/art/models/;
 NNNN_bg_<name>.png -> add_plate.py with a preset guessed from the item description in docs/prompts/items/jobNN.json
 (night/lamp/candle -> candle or gaslamp, fog -> fog, rain -> rain, sun/day -> sun, micro -> none);
 NNNN_fg_<name>.png -> public/sets/fg/<name>.png; NNNN_prop_<name>.png -> public/props/<name>.png;
 NNNN_art_<name>.png -> docs/art/keyart/. For fg/prop: if the background is not transparent, key out flat green or the
 flat border colour (reuse decontaminate.py) and warn. Afterwards: match_colour.py des shirt if any Des sheet came in,
 compress_frames.py on what changed, and write a contact sheet docs/art/contact-jobNN.jpg of everything ingested.
 --dry-run prints the plan and changes nothing. Never overwrite an existing action/plate/prop from a different source
 file without --force (same guard as ingest_motion.py).
Goal B: scripts/art_status.py -> docs/art-status.md: one table per job (05-22) of every item: made (ingested into the
 repo) / missing, with totals per job and per episode. Read src/motion-library.json, src/plates.json, public/props,
 public/sets/fg, docs/motion/**, docs/art/**.
Test both on a temp copy of the repo with a few existing sheets from docs/motion/ep2/ renamed into a fake job folder.
New branch, commit often, draft pull request with the dry-run output and the current docs/art-status.md.
```

## 9 · Plate variants and hand-set lamp positions
```
Repo: kyleajames33-beep/storyline.science. Read CLAUDE.md, docs/pipeline.md, src/scene/Plate.tsx, src/plates.json,
scripts/add_plate.py and scripts/plate_light.py.

Goal A: scripts/regrade_plate.py <plate> <variant> making a new plate from an existing one without redrawing:
 night (cool blue, darker, lit windows and lamps kept warm), dawn (pink-gold low light), dusk, sickly (green-yellow tint,
 for illness scenes), sepia (flashbacks), and "storm". Output public/plates/<plate>-<variant>.jpg and print the JSON
 entry to add (do not edit src/plates.json yourself; write the entries to docs/plates-pending.json instead).
 Show a before/after contact sheet for 6 plates in the PR.
Goal B: lamp positions. add_plate.py auto-detects lights and sometimes hits water, paper or windows. Make
 src/plate-lights-overrides.json (plate name -> lights array) that Plate.tsx prefers over plates.json when present,
 plus a Remotion composition LightsCheck that shows every plate with its light points drawn as numbered circles, so a
 human can spot wrong ones. Then fill overrides for these plates by looking at them: broadstreet-reverse, pump-closeup,
 pump-closeup-nohandle, doorway-chalk, number-40, snowroom-map-closeup, workhouse, boardroom-window, snow-front-door,
 pod-interior, pod-interior-door-london (only real lamps, lanterns, candles and lit windows).
New branch, commit often, draft pull request with the LightsCheck stills before and after.
```

## 10 · Science-beat kit (the germ scenes every episode reuses)
```
Repo: kyleajames33-beep/storyline.science. Read CLAUDE.md, docs/pipeline.md, the beat sheets in docs/episodes/beats/
(search each for "science beat"), src/science/ and src/ReusableInserts.tsx (what exists), and docs/prompts/job11-*.txt
(the germ and immune-cell characters being drawn: strep, typhoid, smallpox, anthrax, ebola, penicillium, white cells,
antibodies, memory cells, the wanted-poster wall).

Goal: a kit of parameterised Remotion components in src/science/kit/, each a short reusable beat with a caption slot,
using motion-library actions and plates when they exist and clean code-drawn stand-ins when they don't:
 MicroZoom (push from a real-world plate into a micro-world plate), GermSpread (a germ multiplying across a surface,
 count curve driven by a prop), WantedPosterWall (immune memory: posters pinned, one lights up on a match),
 AntibodySwarm, RingVaccination (map dots: a case, then a ring of vaccinated dots that stops the spread),
 ContactTrace (Ep9: a contact web growing from one case and being closed off), FeedBagMap (Ep10: dots on a hand-drawn
 map clustering on one house), WallBreaker (penicillin stopping a bacterium building its wall), TimelineJump (year
 counter between two eras, e.g. 1683 -> 1865).
Make a composition ScienceKitDemo that plays each one for 6-8 s with sample captions. Keep the look: painterly storybook,
warm, no gore. Verify with stills of every component. New branch, commit often, draft pull request with the stills.
```

# Codex prompts, round 4: smooth motion (2026-12-01)
Same shared rule as above (read but never edit src/motion-library.json, src/plates.json, src/cast.json, public/motion/**
originals, public/plates/**, public/props/**, docs/HANDOVER.md, docs/decision-log.md, scripts/ingest_motion.py,
scripts/chatgpt_jobs.py, scripts/compress_frames.py, docs/prompts/items/**).

## 11 · In-betweens, action blending and automatic secondary motion
```
Repo: kyleajames33-beep/storyline.science (Remotion + TypeScript). Read CLAUDE.md, docs/pipeline.md, docs/motion-library.md,
src/scene/Action.tsx, src/scene/Talker.tsx, src/scene/engine.tsx, scripts/inbetween.py (an existing optical-flow
in-betweener used for Des's walk), scripts/cut_action.py and src/motion-library.json (each action = 12 drawn frames played
on threes at 30 fps, ~10 drawings a second, which reads as "drawings moving").

Goal: make every library action play smoother without new drawings, and stop actions popping into each other.
1. scripts/inbetween_library.py [who[/action] ...]: for each action, generate one in-between drawing between every pair
   of neighbouring drawings (and between 12 and 1 for loops) into public/motion-ib/<who>/<action>/fNN.png (23 or 24
   frames), using inbetween.py's optical-flow warp + blend. Skip pairs whose flow is too large or whose silhouettes
   differ too much (a big pose jump), and record skips in public/motion-ib/<who>/<action>/meta.json so the player falls
   back to holding the drawing there. Quality bar: no ghosting/double edges; check by eye on a contact sheet.
   Compress outputs like scripts/compress_frames.py does (256-colour dithered PNG). Run it on the whole library.
2. Action.tsx: an opt-in `smooth` prop (default true once the in-betweens exist): plays the in-between set on twos
   (15 drawings a second at 30 fps, same total duration as now). Keep the old path when no in-betweens exist.
3. Blending between actions: a `Performance` component that takes a list of actions with start times for one character
   and, at each change, (a) uses a transition action <from>-to-<to> from the library if it exists (JOB 23 is drawing
   these now), else (b) generates a 3-4 frame optical-flow bridge from the last drawing of A to the first drawing of B,
   cached in public/motion-ib/_bridges/. Also plays linked hero sequences <moment>-p1, -p2, ... back to back as one
   action.
4. Automatic secondary motion layered in code: subtle breathing scale on idle holds, random natural blinks for the crew
   (reuse the blink cell of the mouth charts where it exists), Mate's leaves/blossoms sway, Des's hat brim and Beryl's
   crest overlap a few frames late on head moves (small sprite warp, no new art). All subtle and switchable.
Verify: a composition SmoothCompare showing the same 10 actions old vs new side by side, plus a 0.25-scale render.
New branch, commit often, draft pull request with stills and the before/after compare.
```

## 12 · Wobble checker: find drawings that boil and list redraws
```
Repo: kyleajames33-beep/storyline.science. Read CLAUDE.md, docs/pipeline.md, scripts/check_sheets.py (existing sheet
screening), scripts/cut_action.py and src/motion-library.json; frames live in public/motion/<who>/<action>/fNN.png, the
untouched colour-match originals in public/motion/_orig, source sheets in docs/motion/**.

Goal: catch the ChatGPT sheets whose character changes shape, size, colour or costume from cell to cell ("boiling"),
which makes animation read as drawings, and produce a redraw list.
- scripts/wobble_check.py [paths]: per action, measure between neighbouring frames: silhouette area and bounding-box
  height change, head size/position drift (top 30% of the silhouette), colour histogram distance per costume region,
  edge-map jitter after aligning on the feet anchor, and "identity" drift (frame N vs frame 1 with a simple perceptual
  hash/SSIM on the aligned figure). Combine into a 0-100 smoothness score and flag specific bad frames.
- Output docs/art/wobble-report.md (worst first: action, score, the bad frame numbers and why) and a contact sheet
  docs/art/wobble-worst.jpg of the 30 worst actions with the bad frames outlined in red.
- Also output docs/prompts/redo-wobble.txt: a ready-to-paste ChatGPT redo list in the same item format as
  docs/prompts/job*.txt (file name, reference = the original sheet, desc = what went wrong and must stay consistent).
- Optional auto-fix for mild cases: per-frame scale/position normalisation of the figure to its median, written to
  public/motion-fixed/... (never overwrite the originals) with a before/after compare.
Calibrate thresholds by looking at 10 good and 10 bad examples by eye, and say which in the PR. New branch, commit
often, draft pull request with the report summary and the contact sheet.
```

# Codex prompts, round 5: depth and life (2026-12-01)

## 13 · Multiplane camera + living crowds
```
Repo: kyleajames33-beep/storyline.science (Remotion + TypeScript). Read CLAUDE.md, docs/pipeline.md, src/scene/Plate.tsx,
src/plates.json, src/scene/Action.tsx and the Performance/smoothing work from PR #23, and docs/prompts/items/job30.json
(multiplane layers being drawn: <plate>-far as a plate, <plate>-mid / -near / -ground as transparent layers in
public/sets/fg/) and job31.json (background extras per era: walk loops, chat pairs, crowds).

Goal A, multiplane: a MultiplanePlate component that, when layers for a plate exist, stacks far / mid / ground /
characters / near and moves them at different rates for every camera move (pan, push-in, truck, slow drift), Disney
multiplane style, with optional depth-of-field blur on far and near layers and atmospheric haze on far. Falls back to the
flat plate when layers don't exist. Make Plate.tsx use it automatically so every existing shot gains depth without edits.
Add a `camera` prop to shots (pan/push/truck with start/end and easing) and give every Ep1Library/Ep2Library shot a
gentle default drift. Composition MultiplaneDemo showing 4 plates flat vs layered.

Goal B, living backgrounds: a Crowd component that scatters background extras (any motion-library actions under the era's
who-names) at depth on a plate: walkers crossing at varied speeds and scales (smaller and hazier further back), idle chat
pairs, queues; seeded random so renders are stable; never overlapping the lead characters' area (a keep-clear box per
shot). An `extras: {era, density}` shot option. Demo composition CrowdDemo.

Verify with stills and a 0.25-scale render. Do NOT edit src/motion-library.json, src/plates.json, src/cast.json,
public/motion/**, public/plates/**, public/props/**, docs/HANDOVER.md, scripts/ingest_motion.py, scripts/chatgpt_jobs.py
or docs/prompts/items/** (read them freely). New branch, commit often, draft pull request with before/after stills.
```

## 14 · Generic cast recolouring (one drawing -> dozens of people)
```
Repo: kyleajames33-beep/storyline.science (Remotion + TypeScript). Read CLAUDE.md, docs/pipeline.md, src/scene/Action.tsx,
scripts/cut_action.py, scripts/compress_frames.py and docs/prompts/items/job36.json: JOB 36 draws generic people whose
clothing regions are flat KEY COLOURS (coat #FF0000, trousers/skirt #0000FF, hat #00FF00, hair #FF00FF,
apron/scarf #FFFF00, shoes #00FFFF) with ink outlines and normal skin, cut into the motion library as generic-<type>/<action>.

Goal: a recolour system so each generic figure becomes many distinct period characters.
1. scripts/key_masks.py: for every generic-* action frame, build per-key masks robust to anti-aliasing and the 256-colour
   compression (nearest-key classification in Lab space with a tolerance, edge pixels blended), saved next to the frames.
   Report any frame where a key region is missing or bleeds.
2. src/scene/Outfit.ts + a GenericPerson component: props {type, action, outfit, seed}. An outfit maps each key to a
   colour plus simple cloth shading (soft top-left light, darker toward the bottom, a little texture noise), so it doesn't
   look flat. Hat key can be hidden (no hat) or recoloured.
3. src/scene/wardrobes.ts: period wardrobes per era (Vienna 1847, London 1854, Gloucestershire 1796, France 1881,
   Delft 1683, Glasgow 1865, Oxford 1941, Bangladesh 1975, Somalia 1977, Lagos 2014, Gumbowie today), each a list of
   believable outfit palettes (muted period dyes, workwear vs gentry), so `wardrobe: 'london1854'` picks varied outfits by seed.
4. Hook into the Crowd component from PR for prompt 13 if merged (or make Crowd accept generic people), so crowds mix
   era extras (JOB 31) and recoloured generics.
5. Composition GenericCastDemo: every type in 6 outfits from 3 eras, walking.
Do NOT edit src/motion-library.json, src/plates.json, src/cast.json, public/motion/** originals, public/plates/**,
docs/HANDOVER.md, scripts/ingest_motion.py, scripts/chatgpt_jobs.py or docs/prompts/items/** (read them freely).
New branch, commit often, draft pull request with stills of the demo.
```
