# HANDOVER: start here (new chat)

Kept up to date during every session. If you're a new Claude chat picking this project up, read this whole file
first, then the files in "Read next". Last updated: 2026-12-01.

## What this is
**Germ Wars** (channel working name Storyline Science): story-driven cartoon YouTube videos about the wild true
stories behind science, for curious teens and adults. Made by Kyle (Australian science teacher) with Claude
(code, Remotion) and ChatGPT (images). An Aussie crew (Des, Mate, Jayden, Beryl, Craig) keeps landing in history
at great medical discoveries. Ep1 Semmelweis, Ep2 John Snow, Ep3 Jenner (draft).

## Read next (in this order)
1. `CLAUDE.md`: short current-truth brief (goals, crew, look, workflow, limits).
   Full history of decisions: `docs/decision-log.md` (read the last ~15 rows for recent context).
2. `docs/character-bible.md`: personalities, voices, running gags, season beats. Read before writing any script.
3. `docs/motion-library.md`: how characters are animated now (drawn frame sequences), job-folder workflow.
4. `docs/humour-guide.md`: comedy rules.
5. Episode files: `docs/episodes/ep1-semmelweis.md`, `ep2-snow.md`, `ep3-jenner.md`, `backlog.md`.
6. `docs/pipeline.md`: how the code fits together (scene engine, plates, rigs, renders).

## Where things live
- **Repo:** `kyleajames33-beep/storyline.science` (private). Working copy in past sessions: `/home/claude/heist` or `/home/user/storyline.science`.
  Commit and push after every task; commit messages end with the session attribution lines.
- **Google Drive inbox (ChatGPT hand-off):** "Storyline Science – ChatGPT inbox" (id `1jy51rpuf4fubGbJvjAwq_nvdMJFAyjnN`)
  - `1 · Crew references`: the five crew 2D reference images
  - `3 · Finished images` (id `1oBV63Gb8JTh-Zq9cTZ6s_O0bK_lF80Bx`): backgrounds and character sheets already used
  - `5 · Sets & props` (id `1WHLAvaF6PS0wflOBTea4Rgp_dkM3CKMY`): JOB 03 lives here
  - `4 · Motion library` (id `1c-XiT-mXdAxRyh44PpcLrbF14KHli7d-`): one `JOB NN – ...` folder per ChatGPT job, each with
    an INSTRUCTIONS doc and REFERENCE image copies. Kyle tells ChatGPT to open the folder and follow it.
- Read Drive files with the Google Drive connector (download_file_content), then copy them into the repo.

## How Kyle likes to work
- Often talks by voice. Wants clarifying questions before big work, or stated assumptions.
- Wants it done properly or not at all ("we either do it right or don't bother").
- ChatGPT makes images; Claude writes the prompts as Drive job folders so Kyle only pastes a one-line message.
- Hard limits: no ElevenLabs audio until a script is properly ready; no OpenArt generation (125 credits left);
  no paid video services; never copy copyrighted characters; stay historically accurate.

## Right now (status)
- **Animation method (Decided):** hand-drawn style. Every movement = a sequence of ~12 drawings by ChatGPT, played on
  twos, built into a reusable **motion library**. Tools ready: `scripts/cut_action.py`, `src/scene/Action.tsx`.
- **JOB 01 done (hat tip came back on-model; clip `docs/art/motion-test-des-hat-tip.mp4`). Kyle approved it ("so much better").** Next: JOB 02 = Des's 12 core actions. Was: JOB 01 (Des hat tip, 12 frames) in `4 · Motion library / JOB 01 – Des hat tip`. When the sheet
  `des_34R_hat-tip_12f.png` lands there: download it, run `python3 scripts/cut_action.py <sheet> des hat-tip 4 3`,
  play it back on the painted yard plate, render a short clip and send it to Kyle.
- **JOB 02 (motion library): all 137 sheets are ingested** (last ten, 068-074 and 135-137, done 2026-12-01; reel
  `docs/art/library-reel-068-137.mp4`). **Still waiting on ChatGPT redos:** 067 (wrong content/off-model), 080 (stray
  arm), 088 (waist-up crop), 118 (no cackle/exit), 040 (drawn larger/different style). As of this session the Drive
  copies of those five were byte-identical to the repo copies and there were no `_v2` files, so nothing was replaced.
  When redos land: save into `docs/motion/ep1/` under the exact original file name, symlink only those files into an
  empty folder, run `python3 scripts/ingest_motion.py <folder>`, then `python3 scripts/match_colour.py des shirt`.
  Optional redos from the last ten: 137 hello-hinge (came back portrait 1024x1536 on a painted brown background, no
  "turn"; the cutter keyed it cleanly so it is usable) and 136 almost-washes (a tub and tap are drawn in, instead of
  the tin sink). 074 point-basin and 136 have their furniture baked into the frames, so don't also place props 231
  or the 223 sink in the same shot. Older consistency notes stand: doctor shirt varies 094-097, Anna has no shawl
  in 081-083.
- **JOB 03 (sets & props, 201-251) is in progress in ChatGPT.** Drive `5 · Sets & props / JOB 03 – Episode 1 sets &
  props (51)` (folder id 1LsTkAJLtRhBY3PLLjm-W3LmcwG4tEd_Q; list `docs/sets/ep1-chatgpt-instructions.txt`).
  **Landed and added: 201-224** (23 backgrounds as plates in `public/plates/`, named after the file, e.g.
  `ward-reverse-night`; originals in `docs/sets/ep1/`; contact sheets `docs/art/sets-contact-201-212.jpg` and
  `sets-contact-213-224.jpg`). Foreground layer 224 is in `public/sets/fg/ward-bedend.png` (clean alpha, no halo).
  Optional redos Kyle may want: 204 (wide view, not the medium shot), 213 (two tables, the reference has one long
  table), 216 (night and heavy rain, not grey morning drizzle; the carriage has no horse because the shared rules
  ban animals, so that one is our brief's fault). 219 shows a raised timber floor that the shed reference doesn't
  have (also our brief's doing). **Still to come: 225-251** (5 fg layers, 17 props, 4 micro-worlds, strep chain).
  When they land: backgrounds via `python3 scripts/add_plate.py docs/sets/ep1/<file> <name> <preset>`, then fix the
  lamp positions by hand in `src/plates.json` (the auto-detect picks up brass, pillows and wall glow); fg layers and
  props are transparent PNGs (nowhere decided for them yet: suggest `public/sets/fg/` and `public/props/`).
- **Sizing:** place actions with `unit` (standing Des in px for the shot), not `height`; heights and pose factors
  live in `src/cast.json` (add a pose factor for any action whose first frame is not standing upright: crouch, sit,
  lying, and leaning runs: `semmelweis/run` is 0.78).
- **Preview tool:** `LibraryPreview` takes `"who/action@plate"` to stage an action on any plate.
- **Session setup notes:** a fresh cloud container needs `pip install opencv-python-headless scipy` and `npm ci`.
  Drive `download_file_content` saves each file under the session's `tool-results/` folder as an unnamed blob:
  match by byte size and *move* it into the repo (moving it is what clears the temp copy).
- **Backgrounds:** 41 painted ChatGPT plates are live in the episodes (`public/plates/`, `src/plates.json`).
  Ep2's 1855 official scene still borrows the Vienna Grand Room: needs its own London room.
- **Historical cast:** cut-out stills + auto-built talking heads exist, but Kyle rejected the look (pictures on a
  screen). They get replaced by motion-library actions too.
- **Voices:** briefs for all five crew are in the character bible. Nothing generated yet.
- **Parked:** puppet-parts test (`docs/prompts/puppet-test-semmelweis.md`), AI video tests (Wan 2.2 needs a GPU;
  Kyle has a regular laptop), public-domain "receipt" inserts.

## Open threads in conversation
- Character depth, crew by crew (in progress). Des's backstory done (widower, Gumbowie handyman, bypass, 1989 clipping; wife's name still open). Jayden's family done
  (mum the town GP, dad a sparky). Next: more depth for Mate, Beryl and Craig.
- Team roles not yet started: sound/music, packaging (titles + thumbnails), growth (channel setup, Shorts tests),
  and Kyle's science sign-off on the Ep1/Ep2 fact sheets.
