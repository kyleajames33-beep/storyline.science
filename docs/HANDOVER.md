# HANDOVER: start here (new chat)

> ## 2 Jan 2027: read `docs/SYSTEM.md` first, then `docs/mistakes/library.py`
> Kyle's yes to the system (7:09 am), to the story of Episode 4 in five sentences (8:05 am), and his new rule (8:22 am): **small batches first; nothing new gets made before he has seen the last batch.**
> Episode 4, script `episodes/ep4/script-v12.md` (passed), 16 new places (passed), results in `episodes/ep4/gates.md`. First batch: `episodes/ep4/batches/batch-1.mp4` = `moving-cast/sP1.js`. Places are pictures cut into layers now (`lay12.py`, `build_v12hut.py`, `places/v12hut.js`), people get the light of the place in `light12.js`.
> Batch 1 accepted (Kyle, 1:44 pm: "Yeh better"). Batch 2 (`episodes/ep4/batches/batch-2.mp4` = `moving-cast/sP2.js`, `p2sound.py`, one clock `p2time.json`): the deal, two spits, the handshake; second side of the hut (`H.door()`) in use, Jayden from behind. Mate's "Is that clean?" and Des's "No." are OUT since version 9 (Kyle, 2 Jan, 9:35 pm), with the wide shot made for them (git 8491feca, `sE`; the rig `people/shakepair2.js` waits for "Now you sign the form"). "Oh, that is feral." is not in script v12 either: Kyle was asked. Version 5 came back (arm, sounds, that line); version 6 has new arms (`build_jayarm.py`, `people/jaydeal.js`, `people/shakepair2.js`) and recorded sounds (`docs/sounds/README.md`). Blind check films need neutral names and no episode number in the link.
> Order of work when times change: `p2sound.py`, then `phones.py lips/talk.json P2`, then `rend.sh`, then `phones.py` again; then `check.py film`, `check.py timing`, `gl_log.js` + `glitch2.py`, both sides of every cut by eye, then ChatGPT (timing with sound; the look in both orders).
> Waiting: Kyle's answer on batch 2, version 9 (sent 2 Jan, night), and whether "Oh, that is feral." stays; then the next batch and its drawings (`episodes/ep4/poses-v12.md`, brief beside it), a few at a time. **ChatGPT (Kyle's plan) is out of usage until 8 January, 12:09 pm:** no film checks and no drawings there before that; never upgrade or buy credits. Voices from 5 January (ElevenLabs credits), **but no scene is recorded before `check.py lines script:N` passes** (`episodes/ep4/lines.json`; scene 8 is done and has two proposals, the other 15 are still to do). Gemini is the other way to get drawings.
> Found in Episode 2 by the way (not asked for, nothing changed): at 1:46.9 Lizzie is mirrored and the curate's head turns in one picture; she floats down the steps at 1:37; 1.8 s of nothing after "Oh, Lizzie"; Jayden's hand vanishes behind the black sleeve.
> Episode 3 still has to go through the same gates; Kyle has not seen it and should not yet.

> ## Where things are (28 Dec 2026): read this, most of the page below is from 2 December and out of date
> - **How things move is settled:** the box at the top of `CLAUDE.md`, worked example in `des-traced/`. Episodes 1 and 2 are being re-animated that way, scene by scene.
> - **Rejected by Kyle:** the shot in `characters-in-code/`. Kept for the record only; don't build on it.
> - **Episode 1 "The Best Doctor in Vienna":** script v18 and all voices are done and stay. Re-animated the traced way on 28 Dec (see below); the older bent-picture scenes are only history.
> - **Episode 2 "Best Water in London":** finished the traced way on 28 Dec, script version 7, 10 min 8, sent to Kyle (`moving-cast/clips/des-and-mate-ep2-720.mp4`). Four small-part voices he hasn't heard before: policeman, widow, old man, Mrs Lewis.
> - **29 Dec:** both episodes are having a second round from ChatGPT's reviews (`ep1-review/chatgpt-review-11.md`, `ep2-review/chatgpt-review-2.md`): mouths that close on m/b/p and stop grinning, washing, recoil, pump handle, books, Snow's reactions, captions. Lizzie's water is now for her mum (fact fix, five lines re-recorded). New joined versions (9 min 45 and 10 min 11) went to Kyle on 29 Dec, about 8:50 am; ChatGPT check next.
> - **29 Dec, later:** third round done from `chatgpt-review-12.md` (Ep 1) and `ep2-review/chatgpt-review-3.md` (Ep 2): 9 min 45 and 10 min 13, same file names, sent to Kyle. People seen from behind are now real drawings (`people/lizback.js`, `copback.js`, `backs.js`), steps are climbed with `people/climb.js`, sitting down is `people/sitter.js`. ChatGPT check of these comes next.
> - **29 Dec, afternoon:** fourth round done from `chatgpt-review-13.md` (Ep 1, 7.8) and `ep2-review/chatgpt-review-4.md` (Ep 2, 7.5): 9 min 45 and 10 min 14, same file names, sent to Kyle. After any staging change run `node vanish.js KEY`, `pops.js`, `flips.js`. ChatGPT check of these comes next.
> - **29 Dec, about 3 pm:** fifth round done (Ep 1 9 min 45, Ep 2 10 min 15), sent to Kyle, going to fresh ChatGPT 6.3 Astra chats. If they come back with nothing serious, stop changing the animation and move to titles and thumbnails: ChatGPT's own advice is to publish and carry the rest into Episode 3.
> - **29 Dec, about 4 pm:** ChatGPT (6.3 Astra) passed both: Episode 1 8.1, "Yes, I would publish it" (`ep1-review/chatgpt-review-15.md`), Episode 2 8, "Fix those four things and release it" (`ep2-review/chatgpt-review-6.md`). The sixth round (only those named fixes; Ep 1 9 min 45, Ep 2 now 10 min 18 after a longer last card, same file names) is with Kyle. Thumbnails picked by Kyle (Ep 1 B, Ep 2 A), upload text in `docs/upload-text-ep1-ep2.txt`. Now **no more general rebuilding**: next is Kyle's yes, titles and thumbnails (two each made, `moving-cast/thumb.js`), then Episode 3.
> - **31 Dec, 9:25 am:** Episode 3 "The Cook Who Never Got Sick": script accepted by Kyle (7:25 am, "Great go"), all 168 lines recorded, listen-through with 39 drawn storyboard pictures sent to him (10:49). Everything is in `docs/episodes/ep3/`: `script-recorded.md` (the words), `recording.md` (voices, ids, how it was cut), `chatgpt-listen.md` (two reviews, 8.2 then 8.7), `storyboard/` (the plan for every shot, use as a reference for every drawing), `drawing-list.md` (what to draw next), `recording/` (scripts). Working folder `/home/claude/w/ep3d`. **Waiting on Kyle:** is he happy with the voices? Then: draw everything on the list, one finished test scene, then the rest. ElevenLabs: about 9,000 credits left until 5 January.
> - **31 Dec, 11:30 am (newer than the line above):** Kyle: "If you're happy so a i" (voices are fine). All drawings for Mary, the New York people, Doctor Moala, Jayden, Des, Mate, Bev and Kevin are made in ChatGPT (`/home/claude/w/masters/ep3/people`), most places too (`…/sets`); still being drawn: the last places, the things, and list D (family, bowls club people, close-up hands). The finished test scene, scene 9 "The back step", passed ChatGPT with 9 and "LOCK" and is with Kyle (sent 11:15 am): **his okay for building the rest this way is open.** How people are made now: "twin drawings", `docs/rigging-rules.md` (last section), engine `moving-cast/twin.js`, examples `people/marystand.js`, `maryfork.js`, `moala.js`. What every scene looks like: `docs/episodes/ep3/shots.md`. Helpers are tracing the other people and the places (briefs in `/home/claude/w/ep3d/BRIEF-*.md`).
> - **29 Dec, night:** Kyle sent 40 screenshots of broken arms, hands and legs ("the main problems are just the character rigging") and asked for guidelines so it doesn't happen again. Every person was rebuilt from whole drawn poses and every scene of both episodes was staged and rendered again: story, voices, sound and lengths are the same. **The rules are in `docs/rigging-rules.md`; the checker is `node anatomy.js <scene>`; real walking is `gait.js`; Semmelweis's poses are in `semmacts.js`, the crew's in `crewacts.js`, Snow's, Whitehead's and the others' in `lonacts.js`.** `tubearm.js`, `lizhands.js` and the old `stepper.js` are out of use. Two fresh checkers then went through both films picture by picture; what they found is fixed (30 Dec, 5 am) and listed in the rules. Ep 1 is 9 min 45, Ep 2 is 10 min 18, same file names. **Next:** Kyle watches both. Then the poses on the wanted list (bottom of the rules) get drawn in Gemini and swapped in, and ChatGPT 6.3 Astra checks both episodes; both need Kyle's Chrome open. Not uploaded.
> - **30 Dec, morning:** Kyle sent six more pictures (hands, phone, washing; sitting legs, men in the river wall, Des's legs). All fixed, both episodes joined again with the same names. Still waiting: the missing poses from Gemini (Kyle said yes at 9:57 am; needs Chrome connected; prompts in `docs/pose-jobs.md`), then a fresh ChatGPT 6.3 Astra check of both episodes. Nothing is uploaded yet.
> - **30 Dec, afternoon:** all missing poses are drawn, traced and in; weak cuts fixed; ChatGPT 6.3 Astra marked the 1 pm cuts 8.5 (Ep 1) and 8 (Ep 2) and named five must-fixes, all done and rendered again under the same names. Its advice both times: publish, don't reopen. Nothing is uploaded; titles are only proposed; thumbnails are picked (Ep 1 B, Ep 2 A).
> - **31 Dec, 1 pm:** Kyle: "If you're happy so am I" about the voices. All 95 or so drawings for Episode 3 are made and most are traced (`moving-cast/people`, `moving-cast/places`). The test scene (9) passed ChatGPT with 9, LOCK, and is with Kyle (his okay for building the rest this way is open; he hasn't objected). Finished films: scenes 3, 4, 5, 7, 9, 10, 11, 14 in `docs/episodes/ep3/`. In work: 6, 8, 12, 13. Not begun: 1 and 2 (their people are drawn, being saved from ChatGPT to disk). How a scene is built: `moving-cast/ep3.js`, `rend.sh`, `ep3mix.py`; plan: `docs/episodes/ep3/shots.md`; checks: `chatgpt-scenes.md`.
> - **31 Dec, 2:30 pm (older than the 3:30 pm line below):** Kyle on the test scene, 1:27 pm: "Looks good do far". All 14 scenes of Episode 3 are built, each one checked by ChatGPT 6.3 Astra and fixed (`docs/episodes/ep3/chatgpt-scenes.md`), and joined for the first time: 10 min 53, `docs/episodes/ep3/episode-3.mp4` (720p for checking; the real files are `Des and Mate - Episode 3 (full quality).mp4` and the smaller `Des and Mate - Episode 3.mp4`). The whole-episode check is running. After it: fix what it names, send Kyle the episode, then its Shorts and thumbnail. Joining: `python3 joinep.py OUT M1=... M14=...`; scene 5 has 1.6 s put in (`ins` in `lips/talk.json`, `frame` in `sM5.js`). Nothing is uploaded; Kyle makes the YouTube, Instagram and TikTok accounts himself.
> - **31 Dec, 3:30 pm (older than the 5:25 pm line below):** ChatGPT 6.3 Astra watched the whole joined Episode 3: 7.8, "Fix the eight items, then publish" (`docs/episodes/ep3/chatgpt-episode.md`). All eight are done. On the second cut ChatGPT gave 8.3 and named the last card plus four small faults; those are done too. The third cut is 10 min 59 (`Des and Mate - Episode 3.mp4`, 1080p) and went to Kyle at about 4:05 pm; his verdict is open. `docs/episodes/ep3/episode-3.mp4` is the same cut in 720p; the `scene-NN.mp4` files beside it are the older single scenes. Nothing is uploaded; Kyle makes the accounts himself. After his okay: Episode 3 Shorts and thumbnail.
> - **1 Jan 2027 (THE CURRENT STATE, newer than everything else on this page):** Kyle said "Yep" (9:11 am) to Episode 4 script v7, "The Boy Nobody Asked" (`docs/episodes/ep4/script-v7.md`, facts and reviews beside it), and to recording the voices. **All 185 lines are recorded** (`docs/episodes/ep4/recording.md` says who speaks for whom; the scripts that cut, time, mix and film are in `docs/episodes/ep4/recording/`). **The listen-through (10 min 15, final voices, 45 rough pictures) went to Kyle at about 11:10 am**; ChatGPT 6.3 Astra: voices 8.7, sound 8.4, "Proceed to animation" (`docs/episodes/ep4/chatgpt-listen.md`). **Kyle said "Yep" to the voices at 11:14 am: they are locked and the drawings are being made.** **Test scene (scene 4, `docs/episodes/ep4/scene-04.mp4`):** version 1 went to Kyle about 12:05 pm; he said "Bit jumpy, also arm problem" (12:10). Version 2 (12:28) and version 3 (about 12:55) fix that: see `docs/episodes/ep4/chatgpt-scenes.md` (ChatGPT: 7, then 8.5). **The other 15 scenes wait for Kyle's own okay on it.** Rules learnt are in the decision log (one drawing per standing person, no cut to nearly the same picture, nothing appears from nowhere, nobody stands stiff). New standing Jayden: `moving-cast/people/jayrest.js` (never the old `rest` of `jaystand`).
> - **1 Jan 2027, 9:20 pm: CIRCUIT BREAKER (NEWEST, read this one first).** Kyle stopped everything to rethink plan, rules and checks. Read `docs/reset-2027-01-01.md`. Nothing is drawn, recorded or built until he says yes to a way of working.
> - **Episode 4, 1 Jan about 9:10 pm (older):** Kyle wants the story kept and more words, so that nothing is skipped and no line comes out of nowhere. Newest script: the highest number of `docs/episodes/ep4/script-v*.md` (lines with + have to be recorded; credits are back on 5 January). Backgrounds get drawn again: `docs/backgrounds.md`. Nothing is recorded or built before his yes to the script and to the new look. Every script passes gate 6 of `gpt-criteria.md` first.
> - **Episode 4, 1 Jan 7:07 pm (older): Kyle has seen it and it is NOT approved ("pretty bad", "needs so much work"). He has not seen Episode 3 yet. See the last entry of `decision-log.md` before doing anything.**
> - **Episode 4, 1 Jan about 7:10 pm: the finished episode is with Kyle, 10 min 27 (fourth cut).** Files: `/home/claude/w/send/Des and Mate - Episode 4 (full quality).mp4` and `Des and Mate - Episode 4.mp4`. ChatGPT: third cut 8.6 and 8.6, eleven of sixteen scenes locked; all must-fixes repaired and passed (`chatgpt-scenes.md`, with the two small things left). After his yes: two or three Shorts, three thumbnails. Scene lengths in frames: 717, 714, 889, 916, 1488, 1175, 939, 854, 1098, 1323, 907, 672, 1163, 743, 1193, 250.
> - **Episode 4, 1 Jan about 6:15 pm:** third cut joined, 10 min 25 (`docs/episodes/ep4/part-1.mp4`, `part-2.mp4`, commit 8e890457). Every fault from ChatGPT's second look is worked on (scenes 3, 5, 7, 9, 10, 13, 15; list in `chatgpt-scenes.md`); it is watching the third cut. The checklist that came out of it is at the end of `rigging-rules.md`: use it before the first cut of Episode 5 goes anywhere. Scene lengths in frames: 717, 714, 889, 916, 1488, 1175, 939, 854, 1098, 1323, 907, 672, 1163, 743, 1169, 240. Next: the episode goes to Kyle, he says yes or no; then Shorts and thumbnails.
> - **Episode 4, 1 Jan about 5:45 pm:** Kyle's "Yep" to the test scene came at 2:59 pm. All 16 scenes are built, rendered with sound and joined: 10 min 24. ChatGPT 6.3 Astra gave the first cut 8 (scenes 1 to 7) and 8.3 (8 to 16); everything it named is worked on, and the second cut is with it again (`docs/episodes/ep4/part-1.mp4`, `part-2.mp4`, commit ba2b1b49; answers and what was done: `chatgpt-scenes.md`). Code `moving-cast/sN1.js` to `sN16.js`, `j1sound.py` to `j16sound.py`, finished scenes `/home/claude/w/ep4v/N1.mp4` to `N16.mp4`, join: `python3 joinep.py OUT J1=... J16=...`. **Putting time into a scene:** three places: `frame` and END at the end of `sN<k>.js`, `ins` of `J<k>` in `lips/talk.json`, `run(..., ins=[(a,d)])` in `j<k>sound.py` (examples: scenes 1, 10, 14, 15). Helpers about people and places: `moving-cast/rigs-ep4/R1.md` to `R6.md`. Next: last faults, then the episode goes to Kyle (he has only seen the test scene), then its Shorts and thumbnails.
> - **Drawings, 1 Jan 2:05 pm: every drawing of Episode 4 is made.** 142 people pictures (plus 4 of the standing Jayden), 39 places, 23 things are saved in `/home/claude/w/masters/ep4`, with exact copies (lossless .webp) in `moving-cast/masters-ep4/` (the lists `SAVED-*.md` there say what to watch when tracing). **All are saved since 2:36 pm** (143 people, 39 places, 36 things). Full-size saving from Chrome stops after 20 to 30 minutes of saving and comes back by itself after roughly half an hour: don't ask Kyle to restart Chrome, just pause. **Next, after Kyle's okay on the test scene:** trace everybody (`BRIEF-rig.md`), build scenes 1 to 3 and 5 to 16. Mind: James's LEFT arm is cut in `cut3`, but only his right sleeve is rolled up in `james-stool` and `wrist`; take James's colours from `james.png`, Jayden's from `jay-pot.png`; soften the scars on `mother` and `mother-shift` to the tone of `marketman`.
> - **31 Dec, 5:25 pm (Episode 3, finished):** Kyle said "Yep" (4:29 pm) to Shorts and a thumbnail for Episode 3. Sent to him: Short 10 The sample (16 s), 11 Houses full of it (26 s), 12 A tiny bit (32 s) and a sheet with thumbnails A, B, C; he picked B (8:12 pm), title still open. ChatGPT's notes and what was done: `docs/episodes/shorts/chatgpt-review-shorts-3.md`; upload words: `docs/upload-text-shorts-ep3.txt`. Episode 3's file has one small change since he got it (4:20: Mary stands up straight before "Who's for ice cream?"); send it again when he has accounts or notes. How Shorts of an sM scene are made: `shorts.js` (camera `[from, x, y, size, caption height, 1, 0, [people to leave out]]`), `tall.js`, thumbnails `thumb3.js`.
> - **30 Dec, 3:30 pm:** a fresh ChatGPT spot check (`ep1-review/chatgpt-review-17.md`, covers both episodes) passed Episode 2 and found one thing to fix in Episode 1 (the wombat vanished mid-shot at 9:23). That and two one-frame faults are fixed and both episodes are with Kyle, now both 1080p. Next is Kyle's: watch them, agree the titles, upload. Then the Episode 3 script.
> - **30 Dec, 7:50 pm:** Kyle is happy with both episodes ("Ok mad") and said go on three Shorts from Episode 1. Done, checked by ChatGPT (6.3 Astra: 8.5, 7, 8; `docs/episodes/shorts/chatgpt-review-shorts-1.md`), recut from its notes and sent at about 8:50 pm: `Short 1 - The door` (49 s), `Short 2 - The priest` (25 s), `Short 3 - Downstairs` (46 s), `Short 4 - Germs` (26 s), all 1080x1920. Post in the order 1, 3, 2, 4. Episode 1 was also joined again: the cut on Jakob's finger (4:34) now sits on the finger. They are drawn again by the scenes' own code with a tall camera, not cropped: `moving-cast/tall.js` + `shorts.js` (cuts, cameras, words) + `words.py` (when each word is said) + `shorts-sound.py` + `shortcheck.py`. Titles and captions: `docs/upload-text-shorts-ep1.txt`. Kyle sets up the YouTube, Instagram and TikTok accounts himself. Next: Shorts for Episode 2, then the Episode 3 script (nothing drawn until he says yes to it).
> - **30 Dec, 11 pm:** Kyle said go on the Episode 2 Shorts (9:05 pm). Five done: 5 One drink (36 s), 6 The bottle (39 s), 7 Free beer (16 s), 8 The handle (39 s), 9 Year Nine (12 s); Short 4 is shorter (24 s) and all end cards now name the episode. ChatGPT watched the first cuts, everything on its list is done (`docs/episodes/shorts/chatgpt-review-shorts-2.md`); it hasn't seen the recuts. Titles, captions and post order: `docs/upload-text-shorts-ep2.txt`. **Episode 3 script, version 4, "The Cook Who Never Got Sick"** (`docs/episodes/ep3/script-v4.md`, reviews in `reviews.md` next to it, reading copy at https://claude.ai/artifact/HNWzCugJGm3C6LroQwpzu4) is with Kyle to read. **Nothing for Episode 3 gets drawn or recorded until he says yes to the script.** It replaces the 1 December beat sheet (no Beryl, fewer locals; Craig speaks for the first time).
> - **Kit extras since 28 Dec:** `captions.js` (words over a finished scene), `phones.py` / `phones12.py` (mouth shapes from speech sounds; run after any change to `lips/talk.json` lines), `lizhands.js`.
> - ChatGPT (GPT-6.3 Astra, never Sol) checks clips: `docs/episodes/ep1-review/chatgpt-review-*.md`. Working branch: `review/ep2-best-water-in-london`.


Kept up to date during every session. If you're a new Claude chat picking this project up, read this whole file
first, then the files in "Read next". Last updated: 2026-12-02 (evening).


> **28 Dec, afternoon:** `moving-cast/` is the working kit for re-animating both episodes (read its README). All of Episode 1 is re-animated, joined (9 min 44) and sent to Kyle at 3:10 pm (`moving-cast/clips/des-and-mate-ep1-720.mp4`; join with `moving-cast/joinep1.sh`). ChatGPT's check of that cut is in `docs/episodes/ep1-review/chatgpt-review-10.md`. Kyle then sent 15 screenshots of faults; every scene is being corrected from both lists (hands, far arms, washing, listeners, mouths), then rendered and joined again under the same name. Episode 2 (script version 7, voices recorded) is being animated the same way, scene by scene.

## What this is
**Des & Mate** (channel name chosen 2026-12-01, pending Kyle's handle checks; Season 1 is *Germ Wars*): story-driven cartoon YouTube videos about the wild true
stories behind science, for curious teens and adults. Made by Kyle (Australian science teacher) with Claude
(code, Remotion) and ChatGPT (images). An Aussie crew (Des, Mate, Jayden, Beryl, Craig) keeps landing in history
at great medical discoveries. Season 1 is locked at 10 episodes (`docs/season-arc.md`); Ep2 script v2 is the current Snow script.

## Read next (in this order)
1. `CLAUDE.md`: short current-truth brief (goals, crew, look, workflow, limits).
   Full history of decisions: `docs/decision-log.md` (read the last ~15 rows for recent context).
2. `docs/character-bible.md`: personalities, voices, running gags, season beats. Read before writing any script.
3. `docs/motion-library.md`: how characters are animated now (drawn frame sequences), job-folder workflow.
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

## Latest (2026-12-02 evening) — read this first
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
- **Animation method (Decided):** hand-drawn style. Every movement = a sequence of ~12 drawings by ChatGPT, played on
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
