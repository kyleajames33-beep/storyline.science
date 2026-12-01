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
