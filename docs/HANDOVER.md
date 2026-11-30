# HANDOVER: start here (new chat)

Kept up to date during every session. If you're a new Claude chat picking this project up, read this whole file
first, then the files in "Read next". Last updated: 2026-12-01.

## What this is
**Germ Wars** (channel working name Storyline Science): story-driven cartoon YouTube videos about the wild true
stories behind science, for curious teens and adults. Made by Kyle (Australian science teacher) with Claude
(code, Remotion) and ChatGPT (images). An Aussie crew (Des, Mate, Jayden, Beryl, Craig) keeps landing in history
at great medical discoveries. Ep1 Semmelweis, Ep2 John Snow, Ep3 Jenner (draft).

## Read next (in this order)
1. `CLAUDE.md`: project plan, art direction and the full decision log (long; the last ~15 rows are the latest).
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
- **Waiting on Kyle:** JOB 01 (Des hat tip, 12 frames) in `4 · Motion library / JOB 01 – Des hat tip`. When the sheet
  `des_34R_hat-tip_12f.png` lands there: download it, run `python3 scripts/cut_action.py <sheet> des hat-tip 4 3`,
  play it back on the painted yard plate, render a short clip and send it to Kyle.
- **Ready to go once the hat tip passes:** Des's 12 core actions (`docs/prompts/motion-library-des-core.md`); turn
  each into its own JOB folder. Then core sets for Mate, Jayden, Craig and Beryl (not written yet).
- **Backgrounds:** 18 painted ChatGPT plates are live in the episodes (`public/plates/`, `src/plates.json`).
  Ep2's 1855 official scene still borrows the Vienna Grand Room: needs its own London room.
- **Historical cast:** cut-out stills + auto-built talking heads exist, but Kyle rejected the look (pictures on a
  screen). They get replaced by motion-library actions too.
- **Voices:** briefs for all five crew are in the character bible. Nothing generated yet.
- **Parked:** puppet-parts test (`docs/prompts/puppet-test-semmelweis.md`), AI video tests (Wan 2.2 needs a GPU;
  Kyle has a regular laptop), public-domain "receipt" inserts.

## Open threads in conversation
- Character depth, crew by crew (in progress). Open question: **why does Des keep fine-tuning the pod door?**
  (Can't leave things alone, or something quieter underneath?)
- Team roles not yet started: sound/music, packaging (titles + thumbnails), growth (channel setup, Shorts tests),
  and Kyle's science sign-off on the Ep1/Ep2 fact sheets.
- Possible tidy-up offered: slim `CLAUDE.md` to a short summary and move the long decision log to its own file
  (Kyle hasn't decided).
