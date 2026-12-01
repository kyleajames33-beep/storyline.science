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
- **Repo:** `kyleajames33-beep/storyline.science` (private). Working copy in past sessions: `/home/claude/heist`.
  Commit and push after every task; commit messages end with the session attribution lines.
- **Google Drive inbox (ChatGPT hand-off):** "Storyline Science – ChatGPT inbox" (id `1jy51rpuf4fubGbJvjAwq_nvdMJFAyjnN`)
  - `1 · Crew references`: the five crew 2D reference images
  - `3 · Finished images` (id `1oBV63Gb8JTh-Zq9cTZ6s_O0bK_lF80Bx`): backgrounds and character sheets already used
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
- **Progress: 001-067 and 075-134 ingested (2026-12-01 13:45); 068-074 (7 Semmelweis sheets) are in Drive but not yet downloaded** (this session hit its download limit; fetch them in a fresh session, then ingest only the new files: symlink them into an empty folder and run ingest on that, so earlier actions aren't re-cut). Redo list for ChatGPT: 067 (wrong content/off-model), 080 (stray arm), 088 (waist-up crop), 118 (no cackle/exit), 040. Consistency: doctor shirt varies 094-097, Anna has no shawl in 081-083. Reel `docs/art/library-reel-043-134.mp4`. **Queued next for ChatGPT: JOB 03 – Episode 1 sets & props (51 images, 201-251)** in Drive `5 · Sets & props` (folder id 1LsTkAJLtRhBY3PLLjm-W3LmcwG4tEd_Q; list `docs/sets/ep1-chatgpt-instructions.txt`). When they land: backgrounds go in as plates (`scripts/add_plate.py`), fg layers and props as transparent PNGs. **Sizing:** place actions with `unit` (standing Des in px for the shot), not `height`; heights and pose factors live in `src/cast.json` (add a pose factor for any new crouch/sit/lying action). In progress (Kyle running it in ChatGPT): JOB 02 – Episode 1 motion list (137 sheets)** in `4 · Motion library`.
  When sheets land there: download them (Drive connector) into a folder, run `python3 scripts/ingest_motion.py <folder>`,
  check each with an onion-skin/contact sheet, flag off-model ones for a redo, then start swapping actions into the
  Ep1 scenes (`src/scene/Action.tsx`).
- **Backgrounds:** 18 painted ChatGPT plates are live in the episodes (`public/plates/`, `src/plates.json`).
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
