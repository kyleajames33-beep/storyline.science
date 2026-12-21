# HANDOVER: start here (new chat)

Kept up to date during every session. If you're a new Claude chat picking this project up, read this whole file
first, then the files in "Read next". Last updated: 2026-12-20 (decisions copied in from Drive on 2026-12-12).

## What this is
**Des & Mate** (channel name chosen 2026-12-01, pending Kyle's handle checks; Season 1 is *Germ Wars*): story-driven cartoon YouTube videos about the wild true
stories behind science, for curious teens and adults. Made by Kyle (Australian science teacher) with Claude
(code, Remotion) and ChatGPT (images). An Aussie crew (Des, Mate, Jayden, Beryl, Craig) keeps landing in history
at great medical discoveries. Season 1 is locked at 10 episodes (`docs/season-arc.md`); Ep2 script v2 is the current Snow script.

## Read next (in this order)
1. `CLAUDE.md`: short current-truth brief (goals, crew, look, workflow, limits).
   Full history of decisions: `docs/decision-log.md` (read the last ~15 rows for recent context).
2. `docs/character-bible.md`: personalities, voices, running gags, season beats. Read before writing any script.
3. `docs/motion-library.md`: the drawn-frame-sequence method and job-folder workflow. Since 5 Dec rigging is the
   main method and drawn sequences are for hero moments only (see "Latest (2026-12-09)" below).
4. `docs/humour-guide.md`: comedy rules.
5. Episode files: `docs/episodes/ep1-semmelweis.md`, `ep2-snow.md`, `ep3-jenner.md`, `backlog.md`.
6. `docs/pipeline.md`: how the code fits together (scene engine, plates, rigs, renders).

## Where things live
- **Repo:** `kyleajames33-beep/storyline.science` (**public on purpose**, so GitHub Actions minutes are free). Working copy in past sessions: `/home/claude/heist` or `/home/user/storyline.science`.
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

## Latest (2026-12-20) — read this first
- **Scripts are the blocker now.** Kyle rejected the v5 draft of the first 20 seconds of the meeting scene: not funny,
  lines sound written, still not a conversation, no point to the scene. "You need to spend way more time on script writing."
- **`docs/script-bible.md` (v1, Proposed):** expert research turned into eight laws, how real talk works, a staged
  writing process with gates, a nine-question scene card and a per-line check. Waiting on Kyle's read.
- Kyle said go ahead on the bible (20 Dec). **Stages 0 to 2 for the meeting are in
  `docs/scripts/pilot-meeting-scene-card.md`:** the scene card (stand-alone Short; Mate drives, both Kyle's calls) and
  three beat outlines (A ceremony cracks, B we start with Mate, C ceremony never cracks). **Waiting on Kyle's pick.**
- **Kyle picked outline B (20 Dec).** `docs/scripts/pilot-meeting-B-readthrough-draft1.md` is the draft for his table
  read (bible stage 6): about 60 s, 29 short turns, each with its job and what the listener is doing. It is not the
  script until he has read it and it is locked. Stage 3 used the fallback (no voice call; Kyle is not a confident
  voice actor), and the cold read was Claude's own. Nothing recorded.
- Kyle on that draft: "Great that's way better" (20 Dec). **Waiting on:** his OK to lock it, and his sign-in to
  elevenlabs.io in Chrome on the laptop (signed out when checked). Then record one Text to Dialogue take, three versions.
## 22 Dec, morning: Kyle's notes on v3 and the v4 fix
**Kyle on v4: "Ok that's awesome."** Ep1 is still Semmelweis; finish the Short first. **Waiting on Kyle:** (1) title ending A (sky) or B
(notebook), `pipeline/endcard_meeting_B.py`; (2) OK to spend about 2,700 ElevenLabs credits on three music options (price per track in the
decision log); (3) the first Ep1 test scene, `docs/scripts/ep1-semmelweis-brief.md`; (4) @DesAndMate checks on Instagram and TikTok.

Kyle: Des never changes position, his eyes never move, every word has the same mouth. v4 (`out/Meeting_B_full_v4.mp4`):
three Des poses (torch / stand / crouch, swapped only on cuts; `KITS`, `DES_SHOTS`, `TWO_SHOTS` in `meetingB_des.py`),
eye looks between lines (`LOOKS`), and word-based lip-sync for both characters (`desmate/lipsync.py`,
`word-times.json`). Not done yet: more mouth drawings (only A, E, O, M exist), eye-direction redraws, music, title.

## Overnight 21-22 Dec: ALL DONE AND DELIVERED (01:30, 22 Dec)
Sent to Kyle in chat: `out/Meeting_B_full_v3.mp4` (whole Short, 61 s) and `out/Meeting_B_full_v3_captions.mp4` (same
with burned-in captions, an option). v3 = v1 plus two-shots, the rattle cutaway, and the fixes from two reviewer passes
(decision log, 22 Dec). **Waiting on Kyle's reaction to v3; he has not commented on any whole-Short version yet.**
Still not in it: music, title/end card, a drawn wreck. Nothing else is queued; a scheduled check-in that finds this
note has nothing to do.

- **21 Dec, evening. Kyle approved the first 20 seconds (v2) and picked v1.1 take 2 for the rest. The whole Short is
  animated: `out/Meeting_B_full_v1.mp4` (61 s). Render: `python3 pipeline/shot_meeting_B_full.py render` (about 14 min
  on 2 cores). Waiting on his view of it.** Not in it yet: any shot of the wreck, an insert of the notebook page
  (`B4-notebook-page.png` exists), music, title/end card, captions.
- **21 Dec, 2pm. Kyle: first 20 seconds "great except the outline". Fixed in v2 (`out/Meeting_B_first20_v2.mp4`): no
  outline added in code any more, Mate's plate cleaned, soil edges softened (decision log). Waiting on his OK and his
  pick of v1.1 take.**
- **21 Dec, afternoon. First 20 seconds animated: `out/Meeting_B_first20_v1.mp4`** (render: `python3
  pipeline/shot_meeting_B_first20.py render`, about 5 min). Kyle liked the takes and asked for one script change (Des
  acknowledges her "Yes."): script v1.1, re-recorded (`dialogue-v1.1-take1/2.mp3`). **Waiting on Kyle:** his view of the
  first 20 s, and which v1.1 take for the rest. **Next:** the remaining 40 s (Margaret, she sits down to wait, the rattle
  and the thruster, the name) on the same two set-ups; the timeline lives in `meetingB_des.py` (who speaks when, cuts).
- **21 Dec, morning. Kyle signed in to ElevenLabs and left the shape to Claude: the Short is 9:16 (`FMT=tall`).**
  The conversation is recorded: four one-take versions in `assets/audio/pilot-meeting-B/dialogue-take1..4.mp3`
  (how: decision log, 21 Dec). Sound check of the first 20 s: `python3 pipeline/cut_meeting_B_first20.py <take>`.
  **Waiting on Kyle:** which take (by ear), and any line that sounds wrong (listen to Des's "Oh, good."). Then: rewrite
  and re-record if needed (the script is still in the ElevenLabs editor in Chrome), then shots B to D on the rig.
- **20 Dec, afternoon. Kyle said "Continue".** Script locked for recording: `docs/scripts/pilot-meeting-B-script-v1.md`
  (script table + a paste-ready Text to Dialogue recording sheet with tags and a per-take checklist).
- **Shot A v1 is built** (`pipeline/shot_meeting_B_a.py`; `out/Meeting_B_shotA_v1.mp4` and `..._tall.mp4`; 11.2 s): Mate
  alone, from the mound to the freeze when the torch lands. Her whispered rehearsal is real audio (Georgia K, connector,
  take 3 of 3 in `assets/audio/pilot-meeting-B/`). `FMT=tall` renders 9:16 from the same scene.
- **Still waiting on Kyle:** (1) sign-in to elevenlabs.io in Chrome on the laptop for the one-take conversation (the
  connector and vidIQ cannot do it with his two voices; see decision log); (2) wide or tall as the Short's master shape;
  (3) his view of shot A.
- **Next shots of the first 20 s (need the conversation audio first):** B = her too-loud "Greetings, human!" into the
  light; C = first sight of Des (des-torch kit, already rigged: arms from master minus plate, head, 8 face variants);
  D = two-shot for "I come in peace" to "...Yes", with the page check readable (probably an insert of the notebook page).
- Decided 19 Dec: scene one = Des finds Mate; tighten v4's idea, not a fresh premise; Mate has a mouth when she talks;
  Kyle will sign in to elevenlabs.io in Chrome for the one-take recording once a script is locked.

## Earlier (2026-12-19)
- **Kyle restarted the animation work (paused 15 Dec). Direction: rig everything, South Park is the minimum bar**
  (simple drawings are fine, but movement must be continuous; no swapped whole drawings, no "jumpy frames").
- **Rig test v1** (`pipeline/shot_mate_rig_climb.py`): Mate climbs out of the crater on the 7 Dec bone rig.
  Kyle: "definitely a step in the right direction".
- **Rig test v2** (`pipeline/shot_mate_rig_climb2.py`, render `Mate_rig_climb_test_v2.mp4` in the Drive test folder,
  id `1Iyg32wWUf--xsOOp_vjTql-a_eY30hiq`): the same climb with **separately drawn parts**. Waiting on Kyle's verdict.
  - Parts are Gemini (Nano Banana 3) exact edits of the mate-crater master on flat pink: bare head, each leaf alone,
    flowers alone, each arm alone, no arms (`assets/kits/mate-crater/parts-src/`). `python3 pipeline/build_mate_parts.py`
    lines them up (they land within 1 px), cuts each part out as "only this part" minus "no parts", and writes
    `assets/kits/mate-crater/parts/` (+ bald master/plate/face variants, check sheet `out/mate_parts_check.jpg`).
  - `pipeline/desmate/partsrig.py`: `Strip` (bendy part on a 2-3 bone chain, drawn as a smooth mesh), `add_limb`
    (arm split at the elbow), `swing` (pendulum physics driven by how the head and shoulders move). Leaves, flowers
    and arms are not keyed by hand; they lag, flop and settle on their own.
  - A part that tucks behind something (leaf B behind the head) needs one more edit with the character removed
    (`head-leafB-whole.jpg`), or it has a bite out of it.
- **Gemini web UI changed (19 Dec):** download is now the image's "..." (More options) menu, then Download. Output for a
  4:3 upload is 1152x864. Ten or eleven images in one session was fine on the free tier.
- Not done yet: Blender (cloud Blender is too slow; the rig runs in the Python renderer), legs/feet parts, a second
  pose, Des. Still open with Kyle: Mate mouth vs canon (renders use no mouth), ElevenLabs sign-in for one-take dialogue.

## Earlier (2026-12-14)
- **New production path: `docs/pipeline-v2.md`.** Kits (`assets/kits/<pose>/` master + exact redraws + `kit.json`),
  plates (`assets/backgrounds/`), scene files (`scenes/*.json`), renderer `python3 pipeline/render_scene.py`.
  `scenes/pilot-shots-1-8.json` renders pilot shots 1-8 (30.4 s, -16 LUFS) and matches the hand-built v3.
- QA: `python3 pipeline/check_kits.py`. The 7 Dec rig code is in `pipeline/desmate/` (+ `legacy-7dec/`); closes the
  `scripts/rigging/` TODO below.
- Gemini exact edits are proven (method in `docs/pipeline-v2.md`); Drive test folder `4 · Motion library / TEST – Gemini edit frames (Des) 14 Dec`.
- Waiting on Kyle: Mate mouth vs canon (decision log, 14 Dec); his sign-in to elevenlabs.io in Chrome for the one-take dialogue.
- Kyle's bar is now Rick and Morty. **`docs/animation-guide.md`** = the ten checks every shot must pass + the review loop.
- Pilot shots 1-8 **v5** (15 Dec): dirt burst + shake on Mate's rise, matched close-ups, rim light, outline match, moths/stars,
  speech-driven acting for Mate (no mouth). Render: Drive test folder `Des_Mate_pilot_shots1-8_v5.mp4`. Self-scored ~6/10.
- **Next: `docs/gemini-jobs.md`** (crashed-yard plate first). Needs Chrome on Kyle's PC awake with the Claude extension.

## Earlier (2026-12-09)

**Gap in the repo:** 3–8 Dec work happened in chats that could not attach this repo, so it lives in Drive (ChatGPT
inbox): "PLAN – Des rig pipeline and road to TV quality (5 Dec 2026)" (id `1mLmNFLRbQ54ZUiGM-3oeHmGVamtzt__CRnZ3545uW0U`),
"Storyline Science Rigging Queue: Episode 1 and Reusable Cast" (id `1Y6YaoTdx666yOiXSbyguNSkHGRKoiBUiCj9NriywDuw`) and
`Des-rig-tests-source.zip` (rig scripts + parts). The plan asks for that zip to go into `scripts/rigging/`; not done yet.
The 2 Dec sections below are history where they disagree with this one.

### Direction
- Rigging stays the production spine (same method as Bluey, Rick and Morty, Archer). **Rick and Morty is the quality
  reference going forward.**
- Fully drawn frame sequences only for short hero moments. Side test pending: Kyle running a 12-frame Des arm-raise in
  Gemini Nano Banana 3 (each frame an edit of the master); Claude to line the frames up and check for shimmer.
- Pose method (7 Dec, unchanged): every pose is one approved master drawing; ChatGPT does "exact redraws" of it that
  change only what's listed. Never ask for separate body-parts sheets or for a drawing split into layers.

### Priorities (Drive PLAN doc, section "UPDATE 9 DEC 2026")
1. **Des face set:** JOB 42 done (blink, half, surprised, happy, mouths A/E/O/M). JOB 50 created in `4 · Motion library`
   ("JOB 50 – Des face set part 2 (more mouths, expressions, head turns)", folder id `1Tl3UK9Ak6mbrDMGRH8byBmk7mBL2lA3W`):
   5 more mouths (B, F, G, H, rest-smile), 4 expressions (thinking, worried, amused, deadpan), 2 head positions (down,
   front). Same exact-redraw method from the torch MASTER. Des must always read as warm and kind.
   Note: a second, older folder also uses the number, "JOB 50 – Episode 1 historical cast (simplified style masters)"
   (7 Dec, id `1GxOcZ9Q7w5uGZzZF18olSFUb8ihqI8Q6`). Check which is which before ingesting; number the next job 51+.
2. **Timing/acting in code:** holds, anticipation, overshoot and settle.
3. **Hand swaps** (open, point, fist, relaxed).
4. **Integration in code** (fix "pictures in front of a picture"): contact shadows, light matched to scene, foreground
   overlap pieces, parallax. Future background jobs should be delivered in near/mid/far layers.

### Script
- Pilot Short dialogue rewritten: "PILOT SHORT – dialogue v4 (Des and Mate meet)" in Drive
  (id `1pYHod1xYZ4rhN8JOdIhiDHxXdE-a9ACj5nwpb14-cVI`) replaces v3. Engine: Mate's rehearsed formal first contact vs Des
  treating it like a breakdown; Des names the "magnetoplasmadynamic thruster" deadpan; "G'day, mate" gives her the
  name; ends on Mate's first report entry. ~40 s.
- Writing rules: every line answers the one before; each scene has a point (something changes or we learn about a
  character); one clear comic engine per scene, not many small gags; no written-in "um/uh"; "Righto" only when Des
  decides to get on with something.
- Voicing: record the whole scene as ONE ElevenLabs Text to Dialogue take (Des = Tanksinker, Mate = Georgia K), short
  tags only. If "magnetoplasmadynamic" trips the voice, hyphenate it.

### Next steps
1. Kyle records v4 in Text to Dialogue.
2. Kyle runs JOB 50 (Des face set part 2) in ChatGPT.
3. Re-rig the Pilot Short to the new audio with the face set, timing pass and contact shadows from the start.

## Earlier (2026-12-02 evening)
- Des walk revision: Kyle liked the jointed prototype and asked for a lower gait, a more natural left arm and a fix for the black eyes. The updated renderer lowers swing-foot clearance, shortens the stride, relaxes both elbow/wrist arcs and preserves the original eye whites during paper removal. The revised clip awaits review.
- Kyle rejected the earlier arm-swap rig and asked for more joints. A four-second walking prototype uses the approved Des style drawing, two-bone legs, planted feet and articulated arms. Run `python3 scripts/des_joint_walk.py` (Pillow, NumPy, FFmpeg). Output: `out/motion-tests/des-jointed-walk.mp4`. Review the crossover and cut edges with Kyle. JOB 38 C1/C2 and the facial rig are still outstanding.
- **Motion test takeover:** JOB 38 still contains only references and instructions. Image generation hit its quota
  on A-02. The existing staging control has a repeatable full-resolution clip, and the Test A render command is ready
  for the six walk frames. See `docs/motion-tests.md` for render commands, review criteria and the Test C handoff.
- **Voices: all five locked** (ElevenLabs TTS, library voice + a character tag per line; see the character bible and `docs/voices.md`).
  Credits ~28.6k left until the 5 Dec reset; voicing waits for the merged scripts.
- **Scripts:** the newest scripts were in Drive only; now copied in: `docs/scripts/ep1-semmelweis-v6.md` (table read in
  progress: cold open approved; "Germ Wars" stays on the title card; crash 0:20–0:31 kept, to be judged in animation)
  and `docs/scripts/ep2-snow-v2.6.md` (must be merged with Kyle's evening calls in `docs/episodes/ep2-snow.md`; the
  file lists them). Older `docs/episodes/*.md` §5 scripts are history.
- **Animation is the big open problem.** Kyle saw the Ep1 animatic and called it "so far from ok". Diagnosis, tests and
  the decision rule: `docs/motion-tests.md`. JOB 38 (`docs/prompts/job38-motion-tests.md`) is out to ChatGPT. Don't
  assemble more episode animatics until the motion method is settled.
- **Codex** has its own guide: `AGENTS.md` at the repo root.

## Right now (status)
- **Animation method (Decided 2026-12-01, superseded 2026-12-05: rigging is now the spine, drawn sequences for hero
  moments only):** hand-drawn style. Every movement = a sequence of ~12 drawings by ChatGPT, played on
  twos, built into a reusable **motion library**. Tools ready: `scripts/cut_action.py`, `src/scene/Action.tsx`.
- **JOB 01 done (hat tip came back on-model; clip `docs/art/motion-test-des-hat-tip.mp4`). Kyle approved it ("so much better").** Next: JOB 02 = Des's 12 core actions. Was: JOB 01 (Des hat tip, 12 frames) in `4 · Motion library / JOB 01 – Des hat tip`. When the sheet
  `des_34R_hat-tip_12f.png` lands there: download it, run `python3 scripts/cut_action.py <sheet> des hat-tip 4 3`,
  play it back on the painted yard plate, render a short clip and send it to Kyle.
- **JOB 02 (motion library): all 137 sheets are ingested** (reel `docs/art/library-reel-068-137.mp4`).
  **Redos queued for ChatGPT** (Drive doc "REDO LIST – JOB 02 motion sheets (7)" in the JOB 02 folder; copy in
  `docs/prompts/redo-job02.txt`): 040, 067, 080, 088, 118, 136, 137. 080 and 088 were the *brief's* fault (it asked
  for a nurse's arm in frame and a waist-up crop); the redo brief fixes both. 136 must not draw a sink (the dunny
  plate already has one) and 137 must be landscape on transparent. Redos come back as `NNN_..._12f_v2.png`.
  **To ingest a redo:** save it into `docs/motion/ep1/` under the ORIGINAL name (drop `_v2`, replacing the old
  sheet; `ingest_motion.py` only matches names ending `_12f.png`), symlink only the redone files into an empty
  folder, run `python3 scripts/ingest_motion.py <folder>`, then `python3 scripts/match_colour.py des shirt`.
  Recheck pose factors in `src/cast.json` for 080 and 088 (088 `kolletschka/teach` 0.6 was for the waist-up crop
  and must be removed once the full-body redo is in) and 137 (`des/hello-hinge` crouches only at the end, so no
  factor). Consistency notes still open: doctor shirt varies 094-097, Anna has no shawl in 081-083.
- **JOB 03 (sets & props, 201-251): all 51 in.** 45 plates live (`public/plates/`, named after the file, e.g.
  `ward-reverse-night`); 6 foreground layers in `public/sets/fg/`; 18 props in `public/props/` (all transparent,
  clean edges); originals in `docs/sets/ep1/`. Contact sheets: `docs/art/sets-contact-201-212.jpg`,
  `sets-contact-213-224.jpg`, `sets-contact-redos-fg-micro.jpg`, `props-contact-230-251.jpg`. ChatGPT already
  redid 213 (now one long table) and 214. **One redo queued:** 247 micro-scalpel-cliff (drew a giant knife in a
  normal room, not a microscopic world; Drive doc "REDO LIST – JOB 03 sets & props (1)", copy
  `docs/prompts/redo-job03.txt`). Optional, Kyle's call: 204 (wide not medium), 216 (night downpour, no horse
  because the shared rules ban animals). New plates: `add_plate.py`, then set lamp positions by hand in
  `src/plates.json` (auto-detect picks up brass, pillows, wall glow; micro-worlds have no lamps).
- **JOB 04 (Ep1 crash cold open + season clues, 10 images, 301-310) is queued for ChatGPT.** Drive folder
  `4 · Motion library / JOB 04 – Episode 1 crash & clue moments (10)` (id 1jDfoGs45jOcVhowH6xDyu1s6KtIWZkBs) with an
  INSTRUCTIONS doc and REFERENCE copies; text copy `docs/prompts/job04-ep1-crash-clues.txt`, loop flags
  `docs/motion/job04-list.json` (`ingest_motion.py` now reads every `docs/motion/*-list.json`). Covers what the story
  session decided needs new art: night yard empty and crashed (301-302), veggie patch (303), Des in a dressing gown
  with a torch (304-306), Mate dazed after the crash (307), Des hosing (308), Mate's leaf-reach (309) and
  hand-to-hull (310). Craig's reactions reuse 058 one-eye and 059 slow-blink. The crash streak and impact are code.
  When they land: backgrounds into `docs/sets/ep1/` + `add_plate.py` (night yard: preset `none`, set the shed lamp by
  hand); sheets into `docs/motion/ep1/` + symlink-ingest as usual (then `match_colour.py des shirt`; check the gown
  isn't pulled toward slate blue).
- **Big ChatGPT push queued 2026-12-01 (Kyle's ChatGPT plan had ~13 h left; Kyle picked all four options).**
  All job text is generated by `scripts/chatgpt_jobs.py` (edit the lists there, re-run, re-upload the doc).
  | Job | Drive folder | Items | What |
  |---|---|---|---|
  | 05 | 4 · Motion library / JOB 05 – Episode 1 finishing kit (21) | 501-521 | mouth charts (8 + Mate's eyes), Ep1 close-up acting, 3 thumbnails, channel key art |
  | 06 | 4 · Motion library / JOB 06 – Episode 2 motion list | 601-670 | Snow, Whitehead, Lizzie, Board, workman, extras, crew Ep2 moments, Ep2 mouths + close-ups |
  | 07 | 5 · Sets & props / JOB 07 – Episode 2 sets & props | 701-739 | new Broad St angles, pod interior, props, fg, micro-worlds, 3 thumbnails |
  | 08 | 4 · Motion library / JOB 08 – Crew library part 2 (62) | 801-862 | front/back views, runs, sits, startles, door actions, Craig's nudges, groups, front mouths |
  | 09 | 4 · Motion library / JOB 09 – Episode 3 Jenner (68) | 901-968 | model sheets first (Jenner, James, Sarah, Phipps + Fellow, Blossom), then motion, mouths, sets, props, science-beat characters, thumbnails |
  **Pulled in 2026-12-01 ~09:00:** JOB 02 redos (all 7, best of each pair; sheets replaced in `docs/motion/ep1/`
  and re-cut), 247 redo (micro-scalpel-cliff plate replaced), JOB 04 all 10 (plates `yard-night`,
  `yard-night-crashed`, `veggie-patch`; Des robe and hose actions; Mate crash-dazed, leaf-reach, hand-to-hull),
  JOB 05 501-516 (7 close-up acting sheets cut into `public/motion/<who>/<action>`; 9 mouth charts kept as originals
  in `docs/motion/ep1/50x_*_closeup_mouths.png`, waiting on a cutter: Codex prompt 2 builds `scripts/cut_mouths.py`),
  JOB 06 601-615 (Snow and Whitehead, sheets in `docs/motion/ep2/`). Contact sheet
  `docs/art/library-contact-redos-jobs04-06.jpg`, reel `docs/art/library-reel-redos-jobs04-06.mp4`.
  Notes: redo sheets came on a painted background, the cutter keyed them cleanly anyway; Des's mouth chart has him
  looking up in every cell (fine for reactions); Mate's crash-dazed sheet is a slightly greener/chunkier style.
  **Pulled 2026-12-01 ~09:20:** 517 (cut as `beryl/mortified-cu`), 518-521 key art in `docs/art/keyart/` (three
  Ep1 thumbnails and the crew banner; in the banner Craig's mint tin is drawn without its lid, fine for a banner),
  616-626 (Whitehead nod/arrive/hat, all 7 Lizzie actions, chairman seated-talk). **Close-ups are named `<action>-cu`**
  (e.g. `des/double-take-cu`): the first batch had silently overwritten four full-body actions with same-named
  close-ups (des/double-take, mate/pen-hovers, semmelweis/realisation, beryl/mortified); all four restored from
  history. `ingest_motion.py` now adds `-cu` itself and refuses to overwrite an action cut from a different sheet.
  **Frames are compressed (2026-12-01):** every cut frame in `public/motion` is a dithered 256-colour PNG
  (238 MB -> 52 MB). Run `python3 scripts/compress_frames.py` after each ingest (`match_colour.py` already calls it).
  Source sheets in `docs/motion/` and `public/motion/_orig/` stay lossless, so any action can be re-cut at full
  quality. All close-up actions are named `<action>-cu` (semmelweis/grief-cu, anna/fever-cu, anna/beg-cu,
  kolletschka/nick-cu renamed too; no code used the old names).
  **Merged from Codex:** PR 5 (`scripts/cut_mouths.py`, `src/scene/Talker.tsx`, `scripts/check_sheets.py`) and PR 6
  (`Ep1Library` composition: the whole Ep1 animatic from the motion library and plates).
  **Pulled ~09:25:** 627-637 (chairman sigh/stare, Board member doubt/raise-hand, group board-stare, official, workman x3,
  londoner, policeman). **Pulled ~09:50:** 638-658 (brewery barrel, brewer, sewer dig, push-cart; Des cupboard/stagger/hat-nose/peg/spanner/sniff;
  Jayden oh-no/breathe-out/lean-look/glass-backaway; Mate whisper; Beryl raise-wing/shrink/thank-you). Still to pull:
  659-681, JOB 07, 08, 09 (still none of 07-09 in Drive at 09:50).
  **Pulled ~10:50:** JOB 06 659-670 (beryl/hold-laugh, craig/pick-up-pin; close-ups snow/the-dead-cu,
  lizzie/are-you-a-tree-cu, whitehead/you-were-right-cu, mate/she-liked-the-taste-cu, des/felt-like-the-smell-cu;
  mouth charts 661-665 for Snow, Whitehead, Lizzie, chairman, Des-with-peg kept in `docs/motion/ep2/`).
  JOB 07 701-718 are now plates: `broadstreet-reverse`, `pump-closeup`, `pump-closeup-nohandle` (handle removed),
  `doorway-chalk`, `number-40`, `snowroom-map-closeup`, `brewery-yard`, `workhouse`, `hampstead-cottage`,
  `boardroom-rafters`, `boardroom-window`, `committee-room` (the 1855 official's London room), `snow-front-door`,
  `thames-great-stink`, `pod-interior`, `pod-interior-door-london`, `gumbowie-tap-septic`, `under-house`.
  JOB 10 1001-1005 are plates too: `bowls-green`, `bowls-clubhouse-inside`, `bowls-kitchen`, `main-street`, `clinic-outside`.
  Lamp positions were auto-detected, not hand-set (a few hit the trough water or the map paper; flicker is subtle).
  **Flags for Kyle:** `pod-interior*` has a beer bottle in a kangaroo stubby holder on the console (the no-beer
  rule; crop or redo); `clinic-outside`'s sign is a red cross on white, the protected Red Cross emblem (redo as a
  green cross or a plain "CLINIC" sign before release). Still to pull: 671-681, 719+, JOB 08, 09, 11, 12, rest of 10.
  `ingest_motion.py` now accepts 4-digit sheet numbers (JOB 10-12 use 1001+).
  **Pulled ~11:00:** 82 files. JOB 08 801-830 (sheets in `docs/motion/crew/`): Des front-idle/front-talk/walk-away/run/
  sit-crate/sit-talk/startle/gross-out/peer-door/step-through/tumble-in/wave/proud/carry-toolbox, Mate front-idle/
  front-talk/walk-away/run/startle/aussie-thumbs-up/rain-delight/write-fast/notebook-check/step-through/sit/wilt-unwell,
  Jayden front-idle/front-talk/walk-away/run (Des shirt colour-matched). Rest of JOB 10 1006-1030 (`docs/motion/gumbowie/`):
  plates `clinic-inside`, `jayden-house`, `shed-inside`, `yard-dawn` (sun), `yard-rain` (rain), `verandah-night` (candle);
  actions mary/cook-stir/indignant/serve-plate, val/bowl, kevin/idle, bev/laugh, mele/check-patient/talk,
  group/bowls-sick; props `meat-tray`, `bowls-ball`, `potato-salad`, `cooking-pot`, `peach-ice-cream` (faint fringe
  pixels cleared); Ep3 thumbnail `docs/art/keyart/1030_art_thumb-ep3.png`; model sheets for Jayden's mum and dad, the
  bowls regulars and Typhoid Mary in `docs/art/models/`. All of JOB 11 1101-1126 (`docs/motion/germs/`): model sheets
  strep, vibrio, typhoid, anthrax, smallpox, ebola, penicillium, immune cast; actions strep/chain-swim/leader-laugh/
  split-multiply/defeated, vibrio/swim, typhoid/hide, anthrax/spore-wake, smallpox/advance, penicillium/release,
  wbc/chase/engulf, antibody/swarm; plates `micro-throat`, `micro-skin`, `micro-lung`, `micro-petri`, `micro-soil`,
  `micro-wanted-wall` (preset none; the wanted posters are blank, ready for overlays). JOB 12: only 1201 Pasteur model
  sheet so far. New heights and pose factors in `src/cast.json` (guesses: germs 55-72, wbc 85, locals 88-95).
  Contact sheet: `docs/art/contact-batch-1100.jpg`. **Flags:** nothing off-limits seen (no beer, logos, Red Cross or
  gore). `mary/cook-stir` is a waist-up mid-shot cut off at the pot (pose 0.6; use as a close shot, not full-body);
  `mary/indignant` starts holding the pot, which vanishes from frame 2; `antibody/swarm` attacks a cell drawn clipped at
  the frame edge (the first frames leave empty canvas on the left); `smallpox/advance` barely moves (an idle, really);
  `wbc/chase` is a pointing stance rather than a chase; `typhoid/hide` and `group/bowls-sick` carry their own tissue/
  table; `mate/aussie-thumbs-up` ends holding the notebook; `shed-inside` has a framed newspaper with blurred
  pseudo-text; Jayden's jersey here reads slate grey-blue with white stripes rather than sky-blue (check against the
  turnaround). Still to pull: 831-857 (rest of JOB 08), JOB 09, 1202-1220 (rest of JOB 12).
  **Pulled ~11:50:** 106 files. Rest of JOB 06 671-681 (`docs/motion/ep2/`; JOB 06 now complete): snow/present-map,
  chairman/seated-sniff, official/wait-applause, craig/sit-watch/lie-flat, mate/draw-asterisk, jayden/glance-camera,
  beryl/slide-away, des/sniff-expert, mary/step-out/idle-pot. JOB 08 831-854 (`docs/motion/crew/`): Jayden sit-step/
  sit-talk/startle/gross-out/high-five/step-through/kick-footy/phone-photo, Beryl ground-idle/ground-hop/take-off/land/
  flutter/laugh-into-wing/dawn-call/startle, Craig yawn/scratch/roll-over/unimpressed/rump-nudge/sit-on-hinge/tin-look/run.
  All of JOB 09 901-952, Ep4 Jenner 1796 (`docs/motion/ep4-jenner/`): model sheets jenner, james (Phipps), sarah (Nelmes),
  phipps-fellow, blossom; actions jenner/idle/talk-a/talk-b/write-notebook/study-curious/two-cuts/take-from-blister/
  hand-over-paper/walk, james/sit-swing/brave/fist-bump/whisper/eat-apple/chase-chicken, sarah/stool-idle/stool-talk/
  re-evaluate, phipps/cap-idle/look-down, fellow/hand-back/talk-kindly, blossom/idle/lean-scratch/long-look,
  group/townsfolk-point, marshall/cheers, des/scratch-cow/put-tin-back/study-forearm, jayden/crouch-fistbump/
  nothing-to-say, beryl/bow-loop/dusty, mate/stare-map; close-ups james/brave-cu, jayden/nothing-to-say-cu,
  jenner/that-is-the-test-cu; mouth charts 941-943 (jenner, james, sarah) kept as originals beside the sheets (not cut
  into rigs: `cut_mouths.py` needs hand-set expression boxes, and the Ep2 charts 661-665 are not cut yet either);
  plates `lane-gate`, `chantry-study` (candle), `chantry-study-summer`, `dairy`, `royal-society` (candle), `print-shop`
  (gaslamp). Rest of JOB 12 1202-1220: model sheets koch, florey, oxford-team, albert-alexander, fleming,
  smallpox-hunters, adadevoh; plates `pouilly-field`, `somali-village`, `lagos-hospital` (sun), `pasteur-lab`,
  `koch-lab`, `oxford-lab-1941`, `radcliffe-ward`, `fleming-lab` (gaslamp); props `swan-neck-flask`,
  `bifurcated-needle`, `bedpan-vessel`, `penicillin-bottle` (faint fringe cleared). New heights in `src/cast.json`:
  jenner 100, james 62, sarah 90, phipps 98, fellow 100, blossom 80, marshall 100 (guesses), plus pose factors for the
  seated/lying/running starts. JOB 06 sheets came on flat green (keyed fine); 919 james/eat-apple, 926 fellow/hand-back,
  940 mate/stare-map came on opaque pale backgrounds and 936 jayden/crouch-fistbump on a noisy half-transparent one:
  those four were keyed by flood fill/alpha clean-up before cutting (the sources in `docs/motion/` are the untouched
  originals). Contact sheet: `docs/art/contact-batch-1150.jpg`. **Flags:** `dairy` (1796 Gloucestershire) shows a gum
  tree and Australian-looking hills through the door, and `pouilly-field` (France 1881) has a gum tree on the left: both
  off-period (crop or redo); `smallpox-hunters` model sheet has a WHO emblem on the satchel (a real logo: redo or
  paint out); `royal-society` portraits look rather like George Washington (fine for a background, but check);
  `print-shop` (London 1796) has a lit street lamp, which reads as gas lighting a decade early; Fleming's sheet shows a
  pipe (period-true, just noting). No beer, Red Cross, gore or letters seen. Jayden's jersey again reads slate
  grey-blue with white stripes across every new sheet, not sky-blue; Des's shirt was colour-matched. `jayden/high-five`
  is drawn on a taller canvas (figure ~25% bigger than his other actions before sizing). `fellow/hand-back` is a
  two-shot (the Fellow and Phipps together). Plate lamp positions are auto-detected again (several sit on windows).
  Still to pull: JOB 08 855-857 (craig/dry-line, group/crew-gasp, group/crew-walk).
  **Pulled ~12:45:** 16 files, the end of JOB 09 953-968 (Ep4 Jenner; JOB 09 now complete). Plates `dorset-field`
  and `gumbowie-fence` (sun), `hospital-1980s` (daylight; the old Marshall tease, not needed for Ep4, kept for the
  Marshall episode: Perth skyline and river through the window, which fits Marshall). Props in `public/props/`
  (all came transparent; alpha<40 fringe cleared): `lancet`, `snuff-tin`, `cow-hair`, `apple`, `satire-print`,
  `cowpox-virus`, `smallpox-virus` (red eyes), `white-blood-cell` (sheriff hat and badge), `antibody`,
  `wanted-poster` (blank, no lettering). Thumbnail art in `docs/art/keyart/`: 966 "HE'S 8" (Jayden with James and
  the lancet), 967 "THIS COW" (Mate, Des, Jayden, Blossom), 968 arm (Des with a cow horn sprouting from his forearm).
  **Flags:** `dorset-field` (Dorset 1774) has a smooth, mottled, peeling-bark tree on the left that reads as a gum
  tree (same problem as `dairy`; crop or redo); `satire-print` has a brass hypodermic syringe on the table, which is
  half a century early for 1798 (paint out; otherwise period-true, no text); 968 arm is a mild body-horror gag
  (horn poking out of the skin, a little redness), fine for the audience but check it reads as funny at thumbnail
  size; Jayden's jersey reads blue-and-white hooped in 966/967, not plain sky-blue. No logos, Red Cross, letters or
  gore seen.
  **Pulled ~19:20:** 25 files, the rest of JOB 07 719-743 (Ep2 John Snow; JOB 07 now complete; its Drive folder is
  `5 · Sets & props / JOB 07`, not `4 · Motion library`). Plates `micro-water` and `micro-gut` (none),
  `cesspit-cutaway` (candle: cracked cesspit seeping through the soil into the pump's brick well, street above),
  `grate-closeup` (gaslamp), `thames-riverbank` (sun). Props in `public/props/` (all came transparent; alpha<40
  fringe cleared; no name clashes): `pump-handle`, `pump-pin`, `clothes-peg`, `snow-map` (blank street map with the
  pump, no dots or lettering), `water-glass`, `name-list` (scribble, no legible text), `spanner`, `wooden-bucket`,
  `tankard` (foaming beer: the brewery workers' beer is a plot point, fine), `microscope`, `report-pages`, `vibrio`
  (scowling comma with one flagellum), `whitehead-notebook` (scribble), `widow-letter` (blank black-bordered
  mourning letter). Foreground layers in `public/sets/fg/`: `broadstreet-lamppost`, `boardroom-chairback` (with a
  brandy decanter), `brewery-barrels`. Thumbnail art in `docs/art/keyart/`: 737 pump (green-glowing drip), 738 map
  (red death dots clustered on the pump), 739 Des (hat over his nose, teary).
  **Flags:** `thames-riverbank` shows the finished Elizabeth Tower (Big Ben) and the completed Palace of Westminster,
  which were not finished until 1859-60 (period error for 1854 and for the 1858 Great Stink; crop the right side or
  redo with scaffolding); `report-pages` has the UK royal coat of arms on the cover (period-correct Victorian arms
  with the Irish harp, a government emblem rather than a logo; fine for a Board of Health report, just noting);
  739 Des has long shaggy grey hair spilling out (off-model: he is normally under the hat, but here the hat is off;
  check against the turnaround) and no moustache visible behind the hat; plate lamp positions on the micro plates are
  spurious auto-detections (highlights, not lamps; flicker is subtle). No logos, Red Cross, legible text or gore seen.
  **Pulled ~20:20:** 176 files (contact sheet `docs/art/contact-batch-2020.jpg`). JOB 08 855-862 (JOB 08 now
  complete): `craig/dry-line`, `group/crew-gasp`, `group/crew-walk`, plus front-view mouth charts cut to rigs
  `public/rig/{des,jayden,craig,beryl,mate}-front-cu` + `src/rig-*-front-cu.json` (originals kept in
  `docs/motion/crew/`). JOB 21 2101-2174 (74 actions: side walks/runs, back runs, turns, stand-ups, front listen/point/
  laugh, doors, wash-hands, closeup smile/worry/eye-roll/realise sets for all crew) and JOB 23 2301-2336 (36 Des and
  Jayden transitions `<from>-to-<to>`, plus `des/reach-take`, `des/hand-over`); sources in `docs/motion/crew/`. Ingested
  with `scripts/ingest_job.py` (needs `pip install imagequant` for the mouth rigs); Des shirt colour-matched; pose
  factors added in `src/cast.json` for the crouch/kneel/seated/leaning-run first frames. JOB 29 fixes applied: redraws
  of `group/sewer-dig`, `beryl/cackle`, `beryl/thank-you` replaced the old cuts (sources in `docs/motion/fixes/`);
  plates `dairy`, `pouilly-field`, `dorset-field`, `clinic-outside` (sun) and `pod-interior`,
  `pod-interior-door-london` (candle) redone under the same names (no gum trees, no beer stubby, the clinic sign is
  now a green cross, no Red Cross); `2910_model_smallpox-hunters.png` replaces `1207_…` (no WHO emblem). JOB 30
  multiplane: 24 far layers registered as plates `<set>-far` / `<set>-portal-far` (preset none, lights cleared) and 24
  foreground layers in `public/sets/fg/` (`<set>-ground/-mid/-near`, `broadstreet*-pump`; all came transparent, no
  keying). **The far layers are drawn with the scene in the central 1280 px of 1536 (20% extra width for parallax);
  add_plate centre-cropped them to 16:9, so scale far layers 1.2x in code.**
  **Flags:** Jayden's jersey in all JOB 21 sheets (2142-2161) is slate grey with white collar/sleeve stripes, not plain
  sky-blue (JOB 23 2320-2336 is plain mid-blue, closer; 856/857 and 859 are right); `mate/listen-nod` (2129) has a
  pale halo box around every frame (sheet had no clean transparency) and she holds a notebook; Mate's leaves turn
  bright green in `mate/wash-hands` (2135); `mate/smile-cu` and `beryl/smile-cu` end in a golden glow (fine if meant as
  the bloom); 855/856/857 and the front mouth charts have a red/brown fringe of semi-transparent speckle around the
  figures (856 `crew-gasp` worst; check the cut edges); `broadstreet-nohandle-mid` has a whitish fog veil where
  `broadstreet-mid` is yellow-green; `bowls-clubhouse-inside-far` shows beer taps on the bar (paint out if it reads);
  the broadstreet fg doors carry painted white X marks (plague marks, period-plausible). No logos, Red Cross, legible
  text, gore or out-of-place gum trees seen. Nothing missing.
  **Pulled ~21:10:** 98 files (contact sheet `docs/art/contact-batch-2110.jpg`). JOB 21 2175-2198 (24: `beryl/realise-cu`;
  Craig front/back/side walks, turns, `front-sit-idle`, lie-down, listen, laugh, nose-point, flinch, sad, celebrate,
  wash-paws, closeup smile/worry/eye-roll/realise; group wide `crew-walk-toward`, `crew-enter-door`, `crew-idle`,
  `crew-laugh`, `crew-celebrate`) **JOB 21 is now complete**. JOB 23 2337-2363 (27: `jayden/reach-take`,
  `jayden/hand-over`; 19 Mate transitions `idle-sway-to-*`/`*-to-idle-sway` incl. walk, talk-gesture, listen/writing, run,
  bloom-hold, droop-hold, surprised-hold, look-left; 6 Beryl perch/fly/ground transitions). JOB 30 3049-3095 (47 fg
  layers in `public/sets/fg/` `<set>-ground/-mid/-near` for morgue, morgue-reverse, chantry-study-summer, pod-interior,
  pasteur-lab, lane-gate, gumbowie-fence, ward-reverse-night, ward-bedside-night (ground+mid), grandroom, bowls-kitchen,
  bowls-clubhouse-inside, corridor, oxford-lab-1941, gumbowie, yard-night-crashed; all came transparent, no keying; no
  far layers in this batch) **JOB 30 is now complete**. Motion sources in `docs/motion/crew/`; no Des actions, so no
  shirt colour-match was needed; frames compressed. Pose factors added in `src/cast.json` for `craig/lie-down`,
  `craig/sad`, `craig/side-walk`, `mate/run-to-idle-sway`, `beryl/fly-to-perch-idle`, `beryl/ground-hop-to-ground-idle`.
  **Flags:** `pod-interior-mid` (3059) has a **beer bottle in a stubby holder with a kangaroo** on the console (beer +
  cliché; paint out or redo); `corridor-mid`/`corridor-near` (3085/3086) carry **legible English signs "CLINIC 2" /
  "CLINIC 1"** (story-useful for Vienna's two clinics, but English text in 1847 Vienna; keep or swap for German
  "I./II. Gebärklinik"); `bowls-clubhouse-inside-mid` (3082) has a meat-tray raffle (sausages + barrel), borderline
  Aussie cliché; Jayden in all five JOB 21 group wide shots (2194-2198) again wears the **slate grey-blue jersey with
  white collar/sleeve stripes**, not sky-blue (2337/2338 are sky-blue, right); `mate/idle-sway-to-run` (2346) has a
  **pale halo box around every frame** (sheet had no fully transparent pixels) and `mate/idle-sway-to-look-left` (2356)
  and `mate/run-to-idle-sway` (2347) have a faint grey haze; Mate holds a notebook/tablet in `group/crew-idle`; Beryl
  2358/2360/2361 have the **red speckle fringe** around the figures (check cut edges); `ward-reverse-night-mid` (3071)
  has a soft grey fog veil in its alpha. No logos, Red Cross, gore or out-of-place gum trees seen (gums only in Gumbowie
  sets). Nothing missing.
  **Pulled ~21:30:** 15 files (contact sheet `docs/art/contact-batch-2130.jpg`). JOB 23 2364-2378: 10 Beryl transitions
  (`ground-idle-to-fly`, `fly-to-ground-idle`, `fly-to-flutter`, `flutter-to-fly`, `flutter-to-perch-idle`,
  `perch-idle-to-surprised-hold`, `surprised-hold-to-perch-idle`, `perch-idle-to-look-left`, `look-left-to-perch-idle`,
  `turn-to-back`) and 5 Craig (`stand-to-walk`, `walk-to-stand`, `walk-to-sit`, `sit-to-walk`, `sit-to-asleep`).
  Sources in `docs/motion/crew/`; frames compressed. Pose factors 0.71 added in `src/cast.json` for
  `beryl/fly-to-ground-idle`, `fly-to-flutter`, `flutter-to-fly`, `flutter-to-perch-idle` (flying first frames).
  **Flags:** every sheet except 2373 carries the **red low-alpha speckle fringe** in the source (cut frames look clean on
  white; worst on 2370 and Craig 2374-2376); `beryl/turn-to-back` (2373) is drawn in a slightly cleaner, heavier-line
  style than the other Beryl sheets; `beryl/look-left` (2371/2372) turns the head with the beak flipping to screen left
  rather than a true look-over, fine for a quick glance. All on model (Craig glasses on head, Beryl no accessory).
  Nothing missing.
  **Codex round 2 prompts:** `docs/prompts/codex-round2.md` (Ep2Library animatic, Ep1+Ep2 Shorts, mouth rigs +
  talking close-ups in the animatics). Open Codex PRs at that time: #8 (reusable inserts) and #10 (Ep1 art integration).
  **Round 3 (queued ~09:55):** JOB 10 Gumbowie world, locals & Typhoid Mary (1001-1030: bowls club, main street,
  clinic, Jayden's house, shed interior, yard dawn/rain/night; Jayden's mum and dad, three bowls regulars, Typhoid Mary
  model sheets and actions; Ep3 thumbnail), JOB 11 germs & immune cast (1101-1126: model sheets for Strep (finale boss),
  Vibrio, Typhi, anthrax, smallpox/cowpox, Ebola, Penicillium (hero), immune cells; actions; micro-world plates),
  JOB 12 Season 1 heroes & places (1201-1220: Pasteur, Koch, Florey, the Oxford team, Albert Alexander, Fleming, smallpox
  hunters incl. Ali Maow Maalin, Dr Adadevoh; their labs/wards/places; key props). All in `4 · Motion library`.
  These were chosen because they don't depend on unwritten scripts. Names approved by Kyle 2026-12-02: Jayden's parents Dr Mele and Sione Moala; bowls regulars Val, Kevin and **Bev** (was
  Sharon; renamed everywhere in the repo, `public/motion/bev`). **The JOB 13 instructions already in Drive still say
  Sharon:** sheets may come back named `*_sharon_*`; rename them to `bev` before ingesting.
  **Ingesting:** Run `python3 scripts/ingest_job.py <downloads> --job NN --dry-run` to review the routes,
  then rerun without `--dry-run` to cut and register the assets. The job wrapper checks source ownership
  before replacing an asset and writes `docs/art/contact-jobNN.jpg` for review. Run
  `python3 scripts/art_status.py` to refresh the JOB 05–22 checklist in `docs/art-status.md`.
- **JOB 13-22 queued (2026-12-01 ~10:30), 982 images:** one job per episode from the beat sheets (13 Ep3 Typhoid
  Mary, 14 Ep4 Jenner, 15 Ep5 Pasteur, 16 Ep6 Two Hinges, 17 Ep7 Florey, 18 Ep8 smallpox, 19 Ep9 Ebola, 20 Ep10 finale),
  21 crew library part 3, 22 Ep1/Ep2 extra coverage. Items live as data in `docs/prompts/items/jobNN.json` (rendered by
  `chatgpt_jobs.py`). Their reference images are in ONE Drive folder, `4 · Motion library / 0 · Shared references`
  (64 files), not copied per job; cross-job references name the other job's folder, so JOB 09-12 must finish first.
  Codex round 3 prompts: `docs/prompts/codex-round3.md`.
- **Status 2026-12-01 ~14:00 (all PRs merged):** art made 310 of 1,333 items in JOBs 05-22 (`docs/art-status.md`,
  regenerate with `python3 scripts/art_status.py`); JOBs 13-28 not started; ChatGPT idle since 12:02. Codex round 3/4
  merged: `scripts/ingest_job.py` (one-command ingest) + `art_status.py` (#20), plate regrades + `LightsCheck` (#22),
  smooth in-betweens + `Performance` blending + `SmoothCompare` (#23), science kit (#24), Ep3-Ep10 animatics that fill in
  as art lands (#25, `npx tsx scripts/animatic_coverage.ts`), wobble checker (#26, `docs/art/wobble-report.md`, 3 redraws
  in `docs/prompts/redo-wobble.txt`). Jayden's jersey: checked 2026-12-02, the approved reference itself is a faded slate grey-blue with white/navy shoulder stripes, so the slate sheets were right; all Jayden frames are now colour-matched to it (`match_colour.py jayden jersey`, re-run after each Jayden ingest; hooped-pattern sheets are a drawing issue, not colour). Other open flags: gum trees
  in `dairy`, `pouilly-field`, `dorset-field`; WHO emblem on `1207_model_smallpox-hunters`; beer stubby in `pod-interior*`;
  Red Cross sign on `clinic-outside`.
- **Original sheets are NOT committed (from 2026-12-01 23:45, Kyle):** every source sheet (`NNNN_who_view_action_12f.png`,
  mouth charts, model sheets) stays in its Drive job folder; the file name is the sheet number, so it can always be found
  and re-cut. `docs/motion/**/*.png` is gitignored and untracked; ingest still copies them locally to cut, but only the
  cut, compressed frames in `public/motion/` go into git. Run `python3 scripts/compress_layers.py` after each ingest.
- **Sizing:** place actions with `unit` (standing Des in px for the shot), not `height`; heights and pose factors
  live in `src/cast.json` (add a pose factor for any action whose first frame is not standing upright: crouch, sit,
  lying, and leaning runs: `semmelweis/run` is 0.78).
- **Preview tool:** `LibraryPreview` takes `"who/action@plate"` to stage an action on any plate.
- **Session setup notes:** a fresh cloud container needs `pip install opencv-python-headless scipy` and `npm ci`.
  Drive `download_file_content` saves each file under the session's `tool-results/` folder as an unnamed blob:
  match by byte size and *move* it into the repo (moving it is what clears the temp copy).
- **Backgrounds:** 45 painted ChatGPT plates are live in the episodes (`public/plates/`, `src/plates.json`).
  Ep2's 1855 official scene can now use `committee-room` (was borrowing the Vienna Grand Room).
- **Historical cast:** cut-out stills + auto-built talking heads exist, but Kyle rejected the look (pictures on a
  screen). They get replaced by motion-library actions too.
- **Voices: all five LOCKED 2026-12-02** (ElevenLabs text-to-speech, eleven_v4, library voice + a character tag at the start of every line): Des = Tanksinker, Mate = Georgia K, Jayden = Rachel (a woman voicing a boy), Beryl = Milly (character voice), Craig = The Bushfire Baritone. Exact tags and voice ids in the character bible; test history in `docs/voices.md`. Next: voice the full Ep1/Ep2 scripts. Lessons: Kyle performing and the voice changer were rejected (keeps his timing, swaps his voice); ElevenLabs voice design comes out English and refuses child voices; the older model (multilingual_v2) is ~5x cheaper but ignores tags. Library voices are shared, not unique to the channel.
- **Parked:** puppet-parts test (`docs/prompts/puppet-test-semmelweis.md`), AI video tests (Wan 2.2 needs a GPU;
  Kyle has a regular laptop), public-domain "receipt" inserts.

## Latest scripts live in Drive, not the repo (found 2026-12-02 19:45)
Another session (Codex/other chat, 2 Dec ~13:10-15:30) took the scripts further in Drive (Storyline Science folder
`1TpwgFkpivX8HCbVdLulKlwVFC4hiMtpR`). **The repo files `docs/episodes/ep1-semmelweis.md` (v3) and `ep2-snow.md` (v2.3+) are behind.**
- Ep1: script v4 (`1subZ3209WvqiANii9lIMuOttRef0sijDweXrilauqDY`, applies Kyle's 2 Dec decisions: new title "They Locked Up
  the Doctor Who Told Them to Wash Their Hands"; Mate V.O. promise line; crash cold open ~13 s, Gumbowie ~35 s total; the full
  crash origin moves to the channel trailer / a Short) -> v5 -> **v6** (`1w-au4xqAjTsV63Be5QuV8Xpm6rYPLFJ3PMH07aXb_R4`, ~6:50).
- Ep2: v2.4 (`1uKxJ4cgZVoFPQwJVYiPVB8yUIRLwARyXjL2ttRmBYWU`) -> v2.5 -> **v2.6** (`1k5-eRI5GBtKNXJKqAUOFxc3aL9tZ6BLBaNE2kZC3PtI`, ~7:30).
- Reviews (simulated viewer panels): Humour review (`13QznZEvfRaytrRcEP_lB46hdOkTUVQSlOmbAn38ia6Y`), Round 2
  (`1LbfGJoBWwzHN1kqQ5FJ7i25uETAAlubBU2zlZUHb7DE`), re-reviews (`13mijZ2u8xP9SQDZo0osD8hzqJre7nfI71-guOtYEqMU`,
  `1yeD9n1oVj5KL2UJ1yYRzVU5O1IIKkP9Z7Lu3Rs-tg9U`). All six panel perspectives would take Ep1 v6 / Ep2 v2.6 to the table read.
- **Divergence to merge before voicing:** Ep2 v2.6 predates Kyle's evening table-read calls in the repo (Des's acceptance is
  "Righto. So it was the water. ... Smelly water." -- v2.6 still has "Felt like it was the smell", which Kyle rejected as arrogant;
  "Yes. Once. Bowls club. 2004."; prank-war beats; Mate's "Evening, Snowy" / C-H rule). Merge v2.6 + repo calls into one script.
  v4 refers to `docs/research/ep1-semmelweis-facts.md`, `ep2-snow-facts.md` and `docs/scripts/table-read-ep1-ep2.md`, which are not in the repo.

## Open threads in conversation
- Character depth, crew by crew (in progress). Des's backstory done (widower, Gumbowie handyman, bypass, 1989 clipping; wife's name: Lorraine). Jayden's family done
  (mum the town GP, dad a sparky). Next: more depth for Mate, Beryl and Craig.
- Team roles not yet started: sound/music, packaging (titles + thumbnails), growth (channel setup, Shorts tests),
  and Kyle's science sign-off on the Ep1/Ep2 fact sheets.
