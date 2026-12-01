# Codex prompts, round 2 (2026-12-01)

Paste each into its own Codex task on kyleajames33-beep/storyline.science.
Shared rule for all three: do NOT edit src/motion-library.json, src/plates.json, src/cast.json, public/motion/**,
public/plates/**, public/props/**, docs/HANDOVER.md, docs/decision-log.md, scripts/ingest_motion.py,
scripts/chatgpt_jobs.py, scripts/compress_frames.py (another agent is updating them). Read them freely.

## 4 · Ep2 library animatic (`Ep2Library`)
```
Repo: kyleajames33-beep/storyline.science (Remotion + TypeScript). Read CLAUDE.md, docs/HANDOVER.md, docs/pipeline.md and docs/episodes/ep2-snow.md (script v2, the "map detective" version) first. Then study src/scenes/ep1/Ep1Library.tsx, ep1LibraryShots.ts and ep1LibraryInserts.tsx: you are building the same thing for Episode 2.

Goal: a new composition `Ep2Library` (src/scenes/ep2/Ep2Library.tsx + ep2LibraryShots.ts, registered in src/Root.tsx) that animates the whole of Ep2 script v2 from the drawn motion library and painted plates, in the same shot-list style as Ep1Library. Do not modify Ep2Full.tsx.
- Cast: Snow, Whitehead, Lizzie, the chairman, the Board member, the official, the workman, the londoner and the policeman are in src/motion-library.json (snow/*, whitehead/*, lizzie/*, chairman/*, member/*, official/*, workman/*, londoner/*, policeman/*, group/board-stare). Crew actions are des/*, mate/*, jayden/*, beryl/*, craig/*. Size with `unit`, never `height`; heights and pose factors are in src/cast.json.
- Plates: broadstreet, broadstreet-nohandle, broadstreet-glow, snowroom, brewery, boardroom, sewers, shed, shed-open, gumbowie (src/plates.json). More Ep2 plates and props (pod interior, grate close-up, Thames bank, micro-worlds, cesspit cutaway, the pump handle and pin) are being drawn now; check src/plates.json and public/props/ when you start and again before you finish, and use whatever exists. Use a labelled Placeholder card for anything still missing.
- Where an action doesn't exist yet (e.g. des/peg-*, des/hat-nose-*, craig/sit-watch, jayden/glance-camera, beryl/slide-away, mary/step-out), reuse the closest existing action and list the substitution in the PR.
- Science beats and Snow's map: reuse the compositions from the reusable-inserts work if PR #8 has merged (src/science/, src/scenes/ep2/SnowMap.tsx); otherwise placeholder cards with the beat's caption.
- Subtitles for every line, timed like Ep1Library. 1920x1080, 30 fps, about 8 minutes.
- Verify: render and look at 40+ stills across the episode and a 0.25-scale preview of the first 90 s with --concurrency=2. Fix anything floating, wrongly sized, facing the wrong way or off-plate.
Do NOT edit these (another agent is updating them right now): src/motion-library.json, src/plates.json, src/cast.json, public/motion/**, public/plates/**, public/props/**, docs/HANDOVER.md, docs/decision-log.md, scripts/ingest_motion.py, scripts/chatgpt_jobs.py, scripts/compress_frames.py. Read them freely. Work on a new branch, commit often, open a draft pull request. PR body: a shot table (shot, plate, actions, seconds), the stills you checked, and every placeholder and substitution.
```
## 5 · Ep1 and Ep2 Shorts (vertical 1080x1920)
```
Repo: kyleajames33-beep/storyline.science (Remotion + TypeScript). Read CLAUDE.md, docs/HANDOVER.md, docs/pipeline.md, and section 6 "Shorts to cut" of docs/episodes/ep1-semmelweis.md and docs/episodes/ep2-snow.md. Look at src/scenes/ep1/Ep1Library.tsx and the existing vertical Shorts (ShortEp1Hands, ShortEp2Taste in src/Root.tsx).

Goal: every Short listed in those two section-6 lists as its own 1080x1920, 30 fps composition, 45 to 60 seconds each, built from the drawn motion library and plates (not the old cut-out look):
- Hook in the first 2 seconds, exactly as written in section 6, as big on-screen text.
- Reframe the 16:9 material for vertical: tight crops and slow camera moves on the plates, characters sized with `unit` so they fill the frame; close-up actions (`<who>/<action>-cu`) for faces.
- Burned-in captions for every line (large, high-contrast, safe from the bottom 20% where YouTube's UI sits).
- End card: channel name "Des & Mate" and "Full episode on the channel".
- Put them in src/shorts/ (one file per Short) plus a ShortsReel composition that plays them back to back for review.
- Verify each Short with at least 6 stills (`npx remotion still`) and look at them; render one Short fully at 0.5 scale with --concurrency=2.
Do NOT edit these (another agent is updating them right now): src/motion-library.json, src/plates.json, src/cast.json, public/motion/**, public/plates/**, public/props/**, docs/HANDOVER.md, docs/decision-log.md, scripts/ingest_motion.py, scripts/chatgpt_jobs.py, scripts/compress_frames.py. Read them freely. Work on a new branch, commit often, open a draft pull request. PR body: a table of the Shorts (id, length, hook, scenes used) and the stills.
```
## 6 · Talking close-ups wired into both animatics + mouth rigs for every chart
```
Repo: kyleajames33-beep/storyline.science (Remotion + TypeScript, Python tools). Read CLAUDE.md, docs/HANDOVER.md and docs/pipeline.md, then scripts/cut_mouths.py, src/scene/Talker.tsx and scripts/check_sheets.py (you or another Codex task built these in PR #5).

Goal 1, mouth rigs for every chart: run scripts/cut_mouths.py on every *_closeup_mouths.png in docs/motion/ep1/ and docs/motion/ep2/ (Des, Jayden, Semmelweis, Anna, Kolletschka, the Senior Physician, Beryl's beak chart, Craig, Mate's eyes-and-leaves chart, and the Ep2 charts for Snow, Whitehead, Lizzie, the chairman and Des-with-peg as they land). Check every cut by eye with a contact sheet; fix alignment so the head never jitters between shapes. Compress the output PNGs to 256 colours with dithering (see scripts/compress_frames.py for the method; write your own copy for public/rig/<name>-cu).

Goal 2, talking close-ups in the animatics: add a `talk` option to the Ep1Library shot format so a line can cut to a Talker close-up of whoever is speaking, driven by that line's text timing, with blinks. Use it for the big emotional lines in Ep1 (Anna's "Not that one. Please.", Semmelweis's realisation and his "Wash." lines, Kolletschka's laugh, Mate's report lines, Des's sincere lines). Do the same in Ep2Library if it exists when you start; otherwise leave a short note in the PR on how to apply it.

Goal 3, QA every incoming sheet: run scripts/check_sheets.py over docs/motion/ep1 and docs/motion/ep2 and add the report to the PR; list any sheet that FAILs with the reason.

Verify with stills of every new rig and of 10 talking moments in Ep1Library. Do NOT edit these (another agent is updating them right now): src/motion-library.json, src/plates.json, src/cast.json, public/motion/**, public/plates/**, public/props/**, docs/HANDOVER.md, docs/decision-log.md, scripts/ingest_motion.py, scripts/chatgpt_jobs.py, scripts/compress_frames.py. Read them freely. Work on a new branch, commit often, open a draft pull request.
```
