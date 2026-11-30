# Overnight plan (Kyle asleep, 2026-11-30 → 2026-12-01)

Kyle's brief: do as much productive work as possible with the remaining weekly tokens (they reset tomorrow);
have a fail-safe if the 5-hour usage limit hits. Kyle (21:38): "I don't think that's enough work, we need more
planned", so the list below is deliberately long: keep going down it until the tokens run out.
No questions to Kyle tonight: take the most reasonable reading and note assumptions below.
Rules still in force: no ElevenLabs credits, no OpenArt generation (125 credits left), never copy copyrighted
characters, historical accuracy, commit + push after every finished task.

## Fail-safe
- Every task ends with a commit + push and this table updated, so a cut-off loses at most one task.
- Scheduled resume messages for this session at ≈02:55 and ≈08:15 Sydney time. On waking from one: read this file,
  skip tasks marked done, continue from the first unfinished task.

## Tasks (priority order)
| # | Task | Status | Notes |
|---|---|---|---|
| 1 | Scene engine: data-driven scenes (talking rigs, posed sprites, walkers, camera, captions, shot list) | done | src/scene/engine.tsx, rigs.ts |
| 2 | Ep1 Act 1 "The Shed" animatic (wide, hinge insert, close-ups, door opens on 1847, Craig walks through) | done | src/scenes/Ep1Shed.tsx, set src/scenes/sets/Gumbowie.tsx |
| 3 | Science beat animations in code (no art sheets needed): Ep1 Streptococcus chains corpse → hands → wound → blood; chlorine wash killing them; Ep2 Vibrio cholerae in pump water → gut. Germs as on-screen villains | done | src/science/ |
| 4 | GERM WARS title card + channel sting (animated logo, Beryl-laugh placeholder beat), episode title cards | done | |
| 5 | Mate's report graphic: reusable "Report, entry N" notebook overlay with the blank RECOMMENDATION box | done | used at every episode end |
| 6 | Ep1 full-episode animatic skeleton: every scene in order with available rigs; historical characters as labelled placeholder cards until their sheets exist; captions for all lines; true running time | done (render: docs/art/ep1-full-animatic.mp4) | biggest single deliverable |
| 7 | Thumbnails: 3 thumbnail mock-ups for Ep1 and 2 for Ep2 from rigs + sets (packaging-first) | done | src/brand/Thumbs.tsx → docs/art/thumbs/ (1280×720 + review.png with feed-size row) |
| 8 | A vertical Short (9:16) cut from Ep1: hook + science beat + Des line, captions | done | src/shorts/ShortEp1Hands.tsx (≈48 s, 1080×1920) → docs/art/short-ep1-hands.mp4 (renders after Ep1Full) |
| 9 | Lip-sync from real audio: Rhubarb Lip Sync (or fallback) → cue tracks the engine already reads (`cues`) | done (own audio→cues script) | scripts/audio_cues.py + scripts/tts_espeak.py (placeholder voices) → src/TalkAudioTest.tsx → docs/art/talk-audio-test.mp4. Rhubarb's Linux binary was downloaded but NOT run: running a downloaded executable needs Kyle's OK (or run it on the home PC) |
| 10 | Fix nits: faint extra jawline on 3/4 Des mouths; walk foot slide; tidy stale CLAUDE.md lines (old Des barrel/polo, Pip) | done (2 of 3) | Des 3/4 double jawline fixed (staged in public/rig/des-34-fixed, swapped in after tonight's renders); CLAUDE.md stale Des/Pip lines marked superseded. Walk foot slide left as is (speeds already hand-tuned) |
| 11 | Prompt pack for Kyle: exact ChatGPT prompts for everything Ep1 and Ep2 still need (painted set plates, Anna, Semmelweis, Kolletschka, doctors, midwives, John Snow, Whitehead, Lizzie, props, extra crew poses, koala cameo) | done | docs/prompts/ep1-ep2-prompt-pack.md |
| 12 | Demand research: what science/history cartoon titles get views; competitor notes (OverSimplified, Horrible Histories, etc.); title/thumbnail lessons for Germ Wars | done | docs/research/demand.md |
| 13 | Episode backlog: 15–20 future story cards (rest of Germ Wars + next series) scored with the packaging test | done | docs/episodes/backlog.md (18 cards, ranked) |
| 14 | Ep3 Jenner & smallpox production file draft (Proposed; Kyle hasn't OK'd the teaser yet) | done (Proposed draft v1) | docs/episodes/ep3-jenner.md: Jayden episode; Craig's line is the Jesty twist; Ep4 tease = Marshall |
| 15 | Classroom pack for Ep1: lesson-opener notes, questions, mapping to NSW Stage 4/5 outcomes, agar handprint prac link | done | docs/classroom/ep1-semmelweis-classroom.md |
| 16 | Sound plan: cue sheet of SFX/music per Ep1 scene (to generate later when credits are OK'd) | done | docs/sound/ep1-sound-plan.md (44 cues, sound identity, mix targets) |
| 17 | Pipeline README: how to make a new scene / add a rig / cut a sheet, for future sessions | done | docs/pipeline.md |
| 18 | Channel name + brand options (open question) | done | docs/brand/channel-names.md (Proposed: Storyline Science + "Through the Shed Door" motif) |
| 20 | Extra: Ep2 full animatic (`src/scenes/ep2/Ep2Full.tsx`, London sets `src/scenes/sets/London.tsx`) | done | docs/art/ep2-full-animatic.mp4 |
| 21 | Extra: Ep3 science beats in code (`src/science/BeatsEp3.tsx`) | done | Proposed (Ep3 not OK'd yet) |
| 22 | Extra: Ep2 classroom pack | done | docs/classroom/ep2-snow-classroom.md |
| 23 | Next if time allows: Ep2 vertical Short ("The beer drinkers who survived" or "She liked the taste") in the ShortEp1Hands format | done | src/shorts/ShortEp2Taste.tsx ("She liked the taste", ≈41 s) → docs/art/short-ep2-taste.mp4; shared Short pieces in src/shorts/kit.tsx |
| 24 | Next if time allows: Ep2 sound cue sheet (same format as Ep1) | done | docs/sound/ep2-sound-plan.md (43 cues) |
| 25 | Next if time allows: Ep3 animatic skeleton (Proposed; uses BeatsEp3 + stand-ins), only if Kyle hasn't said otherwise | done (Proposed) | src/scenes/ep3/Ep3Full.tsx (≈6:38 letter-timed; real voices will lengthen it) with code-drawn Berkeley sets (lane, Jenner's study, dairy + cow, print shop, world map) → docs/art/ep3-full-animatic.mp4 |
| 26 | Next if time allows: 2 thumbnail mock-ups for Ep3 (Proposed) in src/brand/Thumbs.tsx (Jayden + lancet "HE'S 8"; Des + cow-sprout print "TURNED INTO COWS?") | on hold | Kyle (05:44): backgrounds look bad, characters great; fix backgrounds first. Do NOT build more on the code-drawn sets |
| 27 | Next if time allows: Ep1 second Short "Door 1 or Door 2?" (cold open + Act 2 hook) in the shared Shorts kit | on hold | Kyle (05:44): backgrounds look bad, characters great; fix backgrounds first. Do NOT build more on the code-drawn sets |
| 19 | Morning summary for Kyle (what's done, files to watch, decisions needed) | done | docs/morning-summary.md |

## Assumptions made tonight
- Ep3 animatic built as Proposed (Kyle hadn't vetoed it); it's cheap to drop if he picks a different Ep3. Stand-in name tags made smaller (applies to future renders).
- Lip-sync from audio: built our own loudness + text cue maker (no external binary) that outputs Rhubarb-style A–H/X codes, so Rhubarb can be swapped in later with no engine changes. Test voices are robotic espeak-ng placeholders, never for publishing.
- Ep2 report: the one letter Mate writes then rubs out in RECOMMENDATION is 'Y' (script didn't say which letter; Y quietly hints 'Yes'). Easy to change in src/brand/Report.tsx.
- Science beat captions kept deliberately general where exact numbers vary by source (e.g. 'they double, and double again' rather than a doubling time).
- Craig is the approved ORANGE design (Kyle, 21:40); the grey redesign is retired. Craig rig built from Kyle's lip-sync sheet.
- Posed drawings (e.g. Des at the hinge) have faces baked in, so dialogue cuts to the talking rigs; action uses poses.
- The code-drawn Gumbowie yard is a stand-in until a painted background plate exists.
