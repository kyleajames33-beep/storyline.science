# AGENTS.md — guide for Codex (and any other agent) working on Des & Mate

You're joining a project Kyle (an Australian science teacher) has been building with Claude and ChatGPT. Everything that
matters is in this repo. Google Drive holds the ChatGPT image job folders and some docs; when something important was
only in Drive, it has been copied into `docs/` (Drive ids are noted so you can find the originals).

## Read first (in this order)
1. `docs/HANDOVER.md`: the "Latest" section at the top is the current state; then "Right now (status)".
2. `CLAUDE.md`: the short current-truth brief (goals, crew, look, workflow, hard limits). It applies to you too.
3. `docs/decision-log.md`: every decision Kyle has made, oldest first. Read the last ~30 rows.
4. `docs/character-bible.md` (personalities, voices incl. exact ElevenLabs voice ids and tags), `docs/humour-guide.md`,
   `docs/comedy-study.md` (what Kyle finds funny and what he doesn't).
5. `docs/motion-tests.md`: **the animation problem being solved right now.**
6. `docs/pipeline.md`: how the Remotion code fits together.

## What the show is
**Des & Mate**: cartoon YouTube videos about the wildest true stories behind science. Season 1 "Germ Wars" (disease and
medicine), 10 episodes (`docs/season-arc.md`). Crew: Des Pickering (well-meaning outback handyman), Mate (alien sapling,
Oxford English, writing a report on humanity), Jayden Moala (14–15, Tongan-Australian, Western Sydney, the cool one),
Beryl (young anxious kookaburra), Craig (wombat, one dry line per episode). Comedy: sincere characters who don't know
they're funny; "everyone in the show thinks it's normal except the viewer"; misunderstandings, never puns or forced gags.

## Current priorities (2026-12-02)
1. **Fix the animation method.** The drawn-frame motion library (12-frame ChatGPT sheets cut into `public/motion/`)
   produced an animatic Kyle rejected (tiny frames, jitter, gliding walks, wide shots with tiny characters). Tests:
   Test 0 done (re-staging helps), Test A (ChatGPT chained frames) and Test C (proper Des cut-out rig) are queued as
   ChatGPT JOB 38 (`docs/prompts/job38-motion-tests.md`). Build Test A and Test C when the images land, render short
   clips at full quality, and let Kyle judge. Do not assemble more episode animatics until this is settled.
2. **Scripts:** Ep1 table read in progress on `docs/scripts/ep1-semmelweis-v6.md`. Ep2 must be merged:
   `docs/scripts/ep2-snow-v2.6.md` lists Kyle's evening calls that v2.6 is missing.
3. **Voices** are locked (all five crew; ElevenLabs text-to-speech). Historical characters (Semmelweis, Kolletschka,
   Anna, the senior physician, Snow, Whitehead, Lizzie…) still need voices. No audio until a script is locked.

## Image jobs (ChatGPT, or you if you generate images)
Jobs are Drive folders under `Storyline Science – ChatGPT inbox / 4 · Motion library / JOB NN – …` with an INSTRUCTIONS
doc and REF images; text copies live in `docs/prompts/`. Character references: `docs/concepts/*-turnaround.png`,
`*-2d.png`. Rules: transparent backgrounds, exact on-model designs, same scale across a set, no text in images, never copy
copyrighted characters. Original sheets stay in Drive (not committed); cut, compressed frames go in `public/motion/`.
Ingest with `scripts/ingest_motion.py` / `scripts/ingest_job.py`; colour-match Jayden and Des with
`scripts/match_colour.py`; sizes come from `src/cast.json` (place actions with `unit`, not `height`).

## Working rules
- Commit and push after every task; keep `docs/HANDOVER.md` current and add Kyle's decisions to `docs/decision-log.md`
  (mark your own ideas as Proposed until Kyle agrees).
- Kyle often works by voice from his phone. Ask clarifying questions before big work, or state your assumptions.
  Show choices three at a time. He wants things done properly or not at all.
- Hard limits: no OpenArt generation, no paid video services, no running downloaded binaries without Kyle's OK, no
  ElevenLabs audio before a script is locked, stay historically accurate, never copy copyrighted characters or jokes.
- Renders: Remotion 4, `--browser-executable=/usr/bin/google-chrome`; cloud renders at `--scale=0.5 --concurrency=2`
  for previews; Kyle does final renders on his home PC. Judge quality on full-scale stills, not 0.4-scale previews.
