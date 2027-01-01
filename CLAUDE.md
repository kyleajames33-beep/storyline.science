# Des & Mate (Season 1: Germ Wars): project brief

> **New chat? Read `docs/HANDOVER.md` first** (status, where everything lives, what's waiting).
> This file is the **current truth** in short form. History and reasons: `docs/decision-log.md`
> (append every new decision of Kyle's there, oldest first; mark Claude ideas as Proposed until Kyle agrees).
> Full pre-tidy version: `docs/archive/CLAUDE-full-2026-12-01.md`.
> **How an episode gets made and checked: `docs/SYSTEM.md`** (1 Jan 2027, proposed, waiting for Kyle's yes). Nothing goes to Kyle that hasn't passed its gates.

> ## HOW EVERYTHING MOVES (settled 28 Dec 2026): read before animating anything
> **Decided (Kyle, 28 Dec 1:35 pm, on `des-traced/`):** "Yes way better, we need to re animate the rest of ep 1 and 2 so the
> background and people can move better." This overrides every older animation method in this file and in `docs/`.
> - **People:** traced from their approved drawings into separate flat shapes on joints (`des-traced/`). Never made up from
>   scratch, never 3D, never a finished picture bent or swapped. The whole body moves, not just the arms.
> - **Backgrounds:** real layers with parts that move by themselves, and people walk between them. Not one flat painting.
> - **Before building or moving any person, read `docs/rigging-rules.md`** (29 Dec). If a pose was never drawn, nobody gets bent into it. Every scene must pass `node anatomy.js <scene>`.
> - No slow zooms, face pulses or constant wobble. One drawing gives one angle; a real turn needs a second approved drawing.
> - **Rejected:** finished pictures bent by code (Episode 1 up to 28 Dec), and Des made from scratch as 3D shapes (`characters-in-code/`).
> - Episode 1's story, voices, sound and timing stay. Episode 2 needs its version 7 voices first.

## What it is
Story-driven cartoon YouTube videos about the wildest true stories behind science: "OverSimplified meets Horrible
Histories, for science", never a lesson. Made by Kyle (Australian science teacher) with Claude (code, Remotion) and
ChatGPT (images). Main episodes 6–10 min plus 45–60 s Shorts cut from each.
- **Goals:** a YouTube channel that earns (primary); lesson openers for Kyle's Years 7–10 classes (secondary); light
  HSC Science cross-promotion. Separate general-audience channel; never set as "made for kids".
- **Audience:** curious 14–24 (core: drama, injustice, dark humour, gross facts with a wink); curious adults 25–45
  (Bryson readers); teachers and parents as a bonus.
- **Series 1 "Germ Wars" (disease & medicine):** 10 episodes, locked 2026-12-01 (`docs/season-arc.md`):
  Semmelweis, Snow, Typhoid Mary at the bowls club, Jenner, Pasteur, door malfunction, Florey, smallpox, Ebola, finale. Topics come from the junior-science core shared by NSW/US/UK; each episode is quietly mapped
  to a NSW outcome. Backlog: `docs/episodes/backlog.md`.
- **Content rules:** packaging first (title + thumbnail before making it); first seconds deliver the title's promise;
  hero, villain (the germ), rising stakes, twist, payoff; every episode has short **science beats** showing what nobody
  at the time could see (germs as villains); historically accurate; invented characters are clearly part of the fun.
- **Series vs episode (Decided 2026-12-01):** weighted to the episode. Most viewers land mid-season from a thumbnail, so
  every episode is one complete wild true story. The season arc (Mate's secret, Craig's tin, Beryl's family) moves a few
  seconds per episode as a reward for regulars (the Simpsons/Bluey model). Newcomers never need it.
- Production roles: `docs/team-playbook.md`.

## The crew (full personalities, voices, running gags: `docs/character-bible.md`)
An Aussie crew who keep landing in history through **Des's pod door**: he "fine-tunes" the repaired pod of a crashed
alien and it opens onto great (and ignored) moments in science. **Series goal:** Mate is writing a report on humanity's
greatest moments; her **secret** (revealed later) is that her planet is dying and the report is a scouting mission
(hinted by the blank RECOMMENDATION box).
- **Des Pickering:** quirky outback bloke, gold-hearted, well-meaning, confidently wrong and occasionally,
  accidentally right. Lean-to-average build with exaggerated features, long kind weathered face, big nose, bushy
  moustache, sun-faded Akubra-style hat, faded short-sleeved slate grey-blue work shirt, belted khaki shorts, skinny legs, grey
  socks, elastic-sided boots. Flavour refs (essence only, never copied): Darryl Kerrigan, Kel, Carl Barron, Russell Coight.
- **Mate:** female alien, a walking sapling with gumnut seed-pod eyes and no mouth; acts with eyes, leaves and blossoms
  (bloom = happy, droop = confused). Overkeen Australia-obsessed tourist, intelligent but gullible; thinks "Mate" is her
  Earth name; calls Des "Desmond".
- **Jayden Moala:** 14–15, Tongan-Australian, Western Sydney, footy-mad (one trait, not his identity); old hand-me-down
  2003-style sky-blue jersey, so faded it reads slate grey-blue, with white-and-navy shoulder stripes (no real logos;
  all his frames are colour-matched to the reference: `python3 scripts/match_colour.py jayden jersey`). The crew's warm, cool, quietly smart glue. Get a Tongan community member
  to sanity-check his design and voice.
- **Beryl:** young female kookaburra (named after her nan), big fluffy head, eye-stripe, scruffy crest, no accessory.
  Anxious to be liked; the laugh is her whole emotional range; the crew is her found family.
- **Craig:** male wombat, orange-brown, cube silhouette, gold reading glasses on his head (never used), mint tin of
  treasures. Looks like a big old bloke, is the smartest softy there; one dry line per episode.
- **Cameo:** a sleepy koala hidden somewhere absurd in every era (Easter egg; never wakes). Pip the mouse is retired.
- **Comedy:** The Castle / Carl Barron / Kath & Kim / Russell Coight: sincere characters who don't know they're funny,
  misunderstandings and awkwardness, never forced gags, never mean, no tired Aussie clichés (beer, barbie, crikey).
  Rules: `docs/humour-guide.md`; worked examples from other shows: `docs/comedy-study.md`. Talking animals and an alien are "a bit odd, not that odd".

## Look
- Funky, attitude-filled characters in rich, glowing, immersive worlds (feel refs: Hilda, Coco, Raya, The Bad Guys
  books; never copy). Must be distinctive, not "Claude-default".
- **Home (Gumbowie)** is sunny, dusty orange. **History** is darker and dramatic with one strong motivated light per scene.
- **Backgrounds:** painted by ChatGPT as plates; code adds flicker, fog, motes, rain and camera moves
  (`src/scene/Plate.tsx`, `src/plates.json`, `scripts/add_plate.py`). 45 plates live.
- **Characters move as drawn frame sequences** (Decided 2026-12-01): ~12 ChatGPT drawings per 1-second action, played
  on twos, built into a reusable **motion library** (`docs/motion-library.md`). Mouths and blinks layered on top for
  talking. Approved character references: `docs/concepts/*-turnaround.png`, `*-2d.png`.
- Still-image cut-outs with bobbing were rejected ("pictures on a screen"). Edges must be clean: new sheets on
  transparent backgrounds.

## Voices (briefs in the character bible)
Aussie voices via ElevenLabs voice design, **but no audio until a script is properly ready**. Table reads happen on
free voice calls. Des (locked 2026-12-02): Tanksinker text-to-speech with an older-country character tag (see the character bible). Mate (locked 2026-12-02): Georgia K text-to-speech, bright over-enunciated Oxford English, earnestly trying to sound Aussie. Jayden (locked 2026-12-02): Rachel text-to-speech, a woman voicing a boy, scruffy Western Sydney. Beryl (locked 2026-12-02): Milly text-to-speech, soft, quick, trailing off. Craig (locked 2026-12-02): The Bushfire Baritone text-to-speech, deep, slow, gravelly. All voices are ElevenLabs text-to-speech: library voice + a character tag at the start of every line (exact tags and voice ids in the character bible; history in `docs/voices.md`).

## Workflow and tools
- Build in Claude Code; Kyle does final full-quality renders on his home PC (only 2 CPU cores in the cloud).
- **ChatGPT jobs** are self-contained Drive folders: `Storyline Science – ChatGPT inbox / 4 · Motion library /
  JOB NN – ...` with an INSTRUCTIONS doc and REFERENCE image copies. Kyle pastes a one-line message; results come back
  to the same folder; Claude pulls them with the Google Drive connector.
- **Off-limits:** OpenArt generation (125 credits left), paid video services, ElevenLabs audio before scripts are
  ready, running downloaded binaries without Kyle's OK, copyrighted characters.
- Commit and push after every task; keep `docs/HANDOVER.md` current; log decisions in `docs/decision-log.md`.
- How the code fits together: `docs/pipeline.md`.

## Open questions
Channel name **Des & Mate** (written with the ampersand, singular "Mate") chosen 2026-12-01; not locked until Kyle
checks YouTube, the @DesAndMate handle,
Instagram and TikTok are free; posting cadence.
