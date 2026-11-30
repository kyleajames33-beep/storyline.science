# Science Story Cartoons — project plan & decision log

> **New chat? Start with `docs/HANDOVER.md`** (current status, where everything lives, what's next).
>
> Living document. Claude: read this first in every session on this project, and append to the
> **Decision log** whenever Kyle makes a decision. Keep "Decided" (Kyle's calls) separate from
> "Proposed" (suggestions not yet agreed).

## 1. What this is
Short, story-driven cartoon videos about the true stories behind science, made with Claude + Remotion
(code-drawn SVG illustration, animated in React). Inspired by Bill Bryson-style storytelling: science is
full of drama that gets lost when lessons jump straight to content.

## 2. Goals (Decided)
1. **Primary:** a YouTube channel (plus Shorts/Reels) that earns.
2. **Secondary:** lesson openers for Kyle's junior science classes (Years 7–10), and suitable for primary.
3. Light cross-promotion to HSC Science (description link, the odd HSC-relevant story) — credibility, not a funnel.

## 3. Audience & channel (Decided)
- **Separate channel**, not grouped with the HSC Science channel or tutoring brand.
- **General audience:** curious teens and adults (the Bill Bryson crowd). Teachers and kids are a bonus.
- Do **not** set videos as "made for kids" (that loses personalised ads and comments and cuts earnings).

## 3b. Niche & audience (Decided)
- **Niche:** the wildest true stories behind science, in cartoon form. Think OverSimplified meets Horrible Histories, for science.
  Not a Kurzgesagt-style explainer channel, and not a pure-learning channel.
- **Audience A:** curious 14–24, Shorts at night, loves drama, injustice, dark humour and gross facts with a wink; hates anything school-like.
- **Audience B:** curious adults 25–45, Bryson readers and podcast listeners, want the human story.
- **Bonus:** teachers and parents who share it.
- Rule: it should never feel like a lesson.
- Full role-by-role production system: `docs/team-playbook.md`.

## 4. Content strategy
**First series (Decided): disease & medicine.** Working title "Germ Wars".
Candidate stories (Proposed): Fleming & penicillin · Semmelweis & handwashing (ended up in an asylum) ·
John Snow & the Broad Street pump · Jenner & smallpox.

**Topic rule (Decided):** pick stories from the junior-science core shared by the NSW, US and UK curricula
(cells, disease, atoms, forces, energy, evolution, genetics, space). Each video is quietly mapped to a NSW
syllabus outcome for classroom use.

**How we make content people watch (Kyle wants a marketing-exec / top-creator approach):**
- Packaging first: write the title and picture the thumbnail *before* making the video. If it isn't irresistible, drop it.
  - Bad: "Fleming discovers penicillin". Good: "The doctor locked in an asylum for telling people to wash their hands".
- Find demand: study what already gets views in history/science, read the comments, make a better version.
- The first 1–3 seconds deliver the title's promise. Then keep re-opening loops ("wait, what happens next?").
- Story structure: a hero who wants something, a villain (the germ), rising stakes, a twist, a payoff.
- Let the data teach: click-through rate + retention graphs.
- Every story stays historically accurate. Invented characters (e.g. Pip) are clearly part of the fun, not fake history.

## 5. Art direction
**Decided**
- Richer, illustrated detail. Simple flat shapes look lazy and generic.
- Hybrid like studio 2D animation: detailed, painterly backgrounds and props; characters in the same ink and
  shading language but cleaner, so they can move.
- Must be **distinctive, not "Claude-default"**. Everyone else will make Claude cartoons too.

**Art direction path so far (Decided, built fork by fork, "butterfly effect" style: each choice leads to the next question)**
- Rejected: ink/etching (Ernest & Celestine, Doré), cut paper, chalk/blackboard. They don't feel immersive.
- Liked references: Hilda (right direction), The Bad Guys book characters (funky, cool attitude), Coco, Raya and the Last Dragon (immersive, glowing worlds).
- Direction: **funky, attitude-filled characters living in rich, glowing, immersive worlds** (Coco/Raya-style light and atmosphere).
  These are references for feel only. Never copy their characters or signature designs.
- **Aussie voices** (Bluey proves the world loves them). This replaces the earlier "no voice" choice.
- Cast: **a mix**: animal heroes, germ villains, real scientists as supporting cast.
- Animal heroes: **a small crew with distinct roles** (Pip later retired). Must be clearly our own, not like other animal-gang cartoons.
- Crew premise: **the Aussie crew** (e.g. quokka, bin chicken/ibis, wombat, platypus) who keep crash-landing in history, but **a mix of character types, not all animals**.
- Non-animal members: **one human with exaggerated features** + **one non-cliché alien / random being** (no little green men, no grey big-eyed aliens).
- Every character is funky and quirky, each with a clearly different personality.
- **Humour rule:** humour is a huge part of each character, but it must be subtle and come from personality and situation. Never forced gags or punchlines for their own sake.
- Human: **a quirky outback bloke**. Humour flavour like Kath & Kim (Kel) and Russell Coight's All Aussie Adventures: daggy, earnest, overconfident. Flavour only; he must be an original character, not a copy.
- **Crew-wide comedy tone:** The Castle + Carl Barron (also Kath & Kim, Summer Heights High, Russell Coight). Sincere characters who don't know they're funny, plus deadpan, rambling observation of odd everyday details. Applies to every crew member, each in their own way.
- Bloke (working version, open to change): **the accidental genius**. Sincere and earnest, his offhand common-sense observations land on exactly what the experts missed (mirrors Semmelweis/Snow), then he wanders off to admire a door.
- **Bloke's name: Des Pickering** ("Des"). The alien always calls him "Desmond", which nobody has called him since primary school.
- Bloke refined: **well-meaning but dumb** (blend of Russell Coight, Carl Barron, The Castle, Kath & Kim). Occasionally and accidentally right.
- **Mate is female** (she/her).
- **Alien's name: "Mate".** Its real name is unpronounceable, so Des just called it "mate"; it sincerely believes Mate is its official Earth name and introduces itself that way to everyone, Victorian surgeons included.
- Alien: **the overkeen tourist**. An interdimensional visitor obsessed with Australia, **intelligent but gullible**, who learns everything from the bloke and earnestly believes all of it. Gets slang sincerely wrong; shapeshifting gets stuck halfway.
- Core comedy pair: the smart, gullible alien diligently learning from the confident, well-meaning, dumb bloke.
- **Aussie-ness rule:** the bloke (and the show) must not be over-the-top Aussie. No tired clichés (beer, shrimp on the barbie, crikey, etc.). The Australian feel should be natural and understated.
- **Crew size: 4–5 total** (bloke + alien + 2–3 animals). Animals chosen one at a time.
- Genders: **the wombat is male**; **the kookaburra is female**.
- **Wombat's name: Craig.** A completely ordinary modern name on an ancient, mysterious creature; the contrast does the work.
- **Visual design (in progress):**
  - Des: **REVISED: not fat.** Kyle pictured lean-to-average builds with over-the-top cartoon *features* (Incredibles-style shape exaggeration). Feel refs: Darryl Kerrigan (The Castle), Kel (Kath & Kim), Carl Barron, Paul Kelly: weathered, sincere, a bit daggy. Capture their essence only; Des must not look like any real person. Earlier barrel concepts are superseded.
  - **Des FINAL reference: `docs/concepts/des-turnaround.png`** (front, 3/4, side and back, plus proud/confused/delighted/worried expressions). **Outfit = faded short-sleeved work shirt with chest pockets + belted work shorts** (Kyle tested the alternatives; work shirt is best). The club polo and fishing vest are superseded.
  - **Des design PICK: panel A of `docs/concepts/des-blends-v3.png`** (long, kind, weathered face, big nose, soft bushy moustache, relaxed and lovable; the most Darryl) **with the skinny legs of panel 1 of `docs/concepts/des-features-v2.png`** (solid top, skinny legs). Moustache is back (supersedes the earlier no-moustache/grin-lead decision). Outfit in these sheets: weathered Akubra-style hat, faded short-sleeved work shirt, belted work shorts, grey socks, elastic-sided boots.
  - Des's hat: **a sun-faded, weathered Akubra-style bush hat** (generic design, no branding); part of his look.
  - *Superseded Des notes (kept for history; the FINAL reference above wins: not fat, moustache, work shirt):*
    - Des status (earlier): concept rounds so far don't feel Aussie or daggy enough (they read as a generic animated dad or park ranger). Redesign in progress; see `docs/concepts/des-daggy-v1.png`.
    - Des's proportions: **strong exaggeration** (very round barrel body on short legs). Ref: `docs/concepts/des-proportion-options.png` panels 2 and 4 (4 = with the fishing vest). His size is never the joke (no punching down).
    - Des's face: **lead = the earnest grin** (wide, small gap in the teeth, round sincere eyes that never fully register how bad things are). No moustache.
    - Des's outfit: **at home, a faded, slightly-too-small club polo** (sincere small-town club, e.g. "Gumbowie Bowls Club") neatly tucked into belted shorts, with long socks and work boots. **On trips he adds an over-pocketed fishing vest** (his "expedition gear") whose pockets hold oddly specific items (tide chart, zip ties, a spare washer). Putting the vest on signals an adventure starting. The humour is sincerity, not costume gags.
  - Jayden: proportions **panel 2 pushed slightly towards panel 3** (slightly bigger eyes and hands) to match Des's exaggeration level; ref `docs/concepts/jayden-proportion-options.png`. Wears **an old, faded, worn-out sky-blue NSW-style jersey in a 2003-era design** (generic, no real logos or trademarks) that he's worn for years. Since he was born around 2011, it's a hand-me-down (from his dad or an uncle), which adds a quiet bit of heart.
  - **Final turnaround references (approved):** `docs/concepts/des-turnaround.png`, `mate-turnaround.png`, `jayden-turnaround.png`, `craig-turnaround.png`, `beryl-turnaround.png` (+ `beryl-expressions.png`). Minor notes: Craig's side view reads a little capybara-like (wombat nose is broader and flatter); Jayden's expression heads look slightly younger than his body.
  - Mate (alien): **lanky sapling**. Tall, slim, plant-like (like a young gum tree that walks). Tiny flowers bloom when happy; droops when confused. Contrasts with round Des.
  - Mate's face: **seed-pod eyes** (two big glossy gumnut-like eyes, no visible mouth). Acting via eye shape, leaves and flowers; voice seems to come from the rustle of the leaves. Ref: `docs/concepts/mate-face-options.png` panel 1.
- Animal 1: **the wombat**.
  - Role: the only competent one; quietly fixes things, finds exits, digs escape tunnels while the others talk.
  - Unhurried, unbothered, hard to read; sleeps through chaos and wakes at exactly the right moment.
  - **Speaks rarely: one dry line per episode.** Otherwise reactions (pause, slow blink).
  - Hidden depth: **a soft side (collects a tiny treasure from every era)** and **secretly the smartest scientist of the lot, who can't be bothered proving it**.
    The treasure can quietly connect to the episode's science (e.g. a bar of carbolic soap) as a closing beat.
  - Treats the bloke like an old dog treats a puppy (secretly fond); the alien thinks the wombat is a sage and records every grunt.
  - Real science: cube-shaped poo, armoured cartilage rump (a living door), ~40 km/h sprint, backward-facing pouch.
  - Look: solid, square, low silhouette; small sleepy knowing (half-lidded) eyes. **Blend of panel 3's boxy cube silhouette with panel 4's usable paws and expressive face**, so he's iconic and can still hold his tin, fix and dig. Ref: `docs/concepts/craig-proportion-options.png`.
  - Hint at his past: **tiny wire-rimmed reading glasses pushed up on his head**, never seen in use.
  - Treasures kept in **a small old tin** (vintage mint tin rather than tobacco, since teachers share these) that only appears when he adds something.
  - Science note: male wombats have no pouch, so no pouch gags for Craig.
- **Kookaburra's name: Beryl.** An unflappable old-lady name on the most flappable member of the crew.
- **Beryl is young** (named after her nan): keen, slightly flustered, the youthful energy the crew needed and the character the 14–24 audience relates to most. **No accessory**; the eye-stripe, scruffy crest and mortified face carry her.
  - Design: **panel 2** (stylised: big fluffy head, big beak, small body) as her base; **panel 4** is her signature laugh pose. Mortified/aftermath expressions approved: `docs/concepts/beryl-expressions.png`. Ref: `docs/concepts/beryl-proportion-options.png`.
- Animal 2: **the kookaburra**, the crew's nerves.
  - Bright and well-meaning, but laughs uncontrollably when things get tense (the worse it gets, the harder they laugh), and is mortified every time.
  - Humour lives in the small embarrassed reaction after the laugh, which keeps it subtle. Acts as the tension release that lets the show go dark (surgery without anaesthetic, etc.) and stay watchable.
  - Real science: the laugh is a territorial call; families laugh in chorus at dawn and dusk; kingfishers that bash snakes on branches.
  - Look: big head, huge beak, dark eye-stripe (looks permanently guilty), scruffy crest.
  - The laugh doubles as the channel's sound logo.
- **Crew (4): Des Pickering (bloke), Mate (alien), Craig (wombat), Beryl (kookaburra).** Cameo: sleepy koala.
- **5th member: a young boy from Western Sydney, the hype man.** Joyful, infectious, loyal energy inspired by the *energy* of players like Brian To'o (energy only: an original character with no resemblance, name or catchphrases borrowed). Genuinely impressed by everyone (Des included, which makes Des even more confident) and hypes up history's discoveries like a grand final try. **Name: Jayden Moala.** Born and raised in Western Sydney, full Aussie accent, **Tongan-Australian** (Islander only; Vietnamese heritage dropped). **Footy-mad** (Kyle's call). He stays distinct from any real player through his own name, age (a 14–15-year-old fan, not a player), Tongan (not Samoan) heritage, and no borrowed catchphrases, mannerisms or club specifics. **Age 14–15**, right in the core audience. Loves sport. Have someone Tongan and someone Vietnamese sanity-check his design, name and voice.
- (Earlier note:) a young Tongan-Australian boy was considered; he loves sport. Sport is one trait, not his whole identity or his role (avoid the rugby-Islander stereotype). Get a Tongan community member (colleague, student family, friend) to sanity-check his design and voice; ideally cast a Tongan-Australian voice. Indigenous characters/knowledge are not being used for now, because there's no Indigenous consultant; revisit if one becomes available.
- **Pip is retired** (a mouse isn't Aussie). There will be a recurring cameo creature instead, an Aussie Easter egg hidden in every episode.
- **Cameo: the sleepy koala**, dozing somewhere absurd in every era (a chandelier, a hat stand, a hospital curtain rail). A spot-it Easter egg; never wakes, never part of the plot.
- **Origin / premise engine (Decided so far):**
  - The crew does NOT all meet at once. They come together through a random series of separate events.
  - The **alien's tour pod crash-lands** at the bloke's place, and for no particular reason it's treated as no big deal (helped out like a neighbour with a flat tyre).
  - **Running subtle gag:** that animals and an alien can talk is acknowledged as slightly abnormal, but not *that* abnormal. Never a big deal, just the odd deadpan aside.
  - **The bloke "fine-tunes" things** (the repaired pod/contraption), which is what sends them into history. Every success is accidental.
  - **Shared history:** the bloke, the wombat and the kookaburra have always known about each other (the wombat lives under the shed, the kookaburra nests on it) but have barely acknowledged each other for years. A nod across the yard counts as friendship.
  - Working assumption: the alien mistakes the kookaburra for the local tour guide, and nobody corrects it because that would be awkward.
  - Comedy built on **misunderstandings and awkwardness** = good Aussie humour. See `docs/humour-guide.md` (dos, don'ts, line test).
  - Still open: the repaired pod / shed / old door details.
- (Done: names, visual design, travel engine = Des fine-tunes the pod door; series goal = Mate's report.)

**Concept workflow (Decided):** explore designs with ChatGPT concept sheets, pick, then translate into our own 2D ink/shading style in code. ChatGPT renders are 3D-looking references for shape and character only, not the final look. Concept images live in `docs/concepts/`.

**Proposed (to confirm)**
- Build a style bible from human artists, picture books and cartoons Kyle loves (next step: collect references).
- Put Kyle's own hand in it: his sketches, scanned paper textures, handwritten captions.
- A recurring cast and world (the crew) becomes the brand.
- Voice: a teacher's eye for the "wait, what?" moment, plus Aussie humour.

**Techniques in use** (`src/ink.ts`)
- Tapered brush strokes with variable line weight: thin on the lit side, heavy on the shadow side, slight hand wobble.
- Form shading: cylinder and cone gradients, cel shadow plus hatching that follows the form, a cool moonlight rim, and warm bounce light.
- Small construction details (screws, knurling, fabric cord, chips) sell the realism.
- Period accuracy matters (e.g. 1928 lab: brass gooseneck lamp, not an Anglepoise, which dates from 1932).

## 5b. Research foundations (Proposed reading list)
**Story craft**
- Pixar story spine: "Once upon a time… Every day… Until one day… Because of that… Until finally…". Also Pixar's 22 rules of storytelling.
- Dan Harmon's story circle: an 8-step loop, ideal for short episodes.
- Disney's 12 principles of animation (squash and stretch, anticipation, timing…): the bible for making motion feel alive.

**Learning science / psychology**
- Daniel Willingham: stories are "psychologically privileged", so they are remembered better than expository facts.
- George Loewenstein: the curiosity / information-gap theory explains why an open question keeps people watching.
- Richard Mayer: multimedia learning principles. Pair visuals and words without overload; cut extraneous detail.

**Creators to study**
- OverSimplified: cartoon history with huge views.
- Horrible Histories: gross, funny history; spot-on tone for disease.
- Kurzgesagt: a distinctive, consistent house style.

## 5c. Code-drawing test result (2026-11-30)
- Craig was built in code (`src/CraigStudy.tsx`) and compared with his concept reference (`docs/art/craig-code-test-vs-reference.png`). The code version falls well short of the reference's quality and charm (stiff limbs, flat fur, weak paw).
- Claude suggested switching to AI-image cut-out animation; **Kyle decided against it**: real-looking images with unreal movement would look weird, and per-pose image generation would be slower. **Decision: characters stay code-drawn**, and we invest the time to perfect them.
- Target clarified: not the 3D fur-render look of the concepts, but a **stylised 2D translation** of the same designs (Hilda / feature-2D quality), built as reusable rigs. Once a rig is built, every episode reuses it, so the time is a one-off per character.
- **Craig v3 in code approved as the direction** (`src/CraigV2.tsx`, `docs/art/craig-v3-vs-targets.png`). This sets the **house drawing rules for the whole crew**: clean bold base shapes (like `craig-2d-clean.png`) + tufted fur edges on the silhouette and cel-shadow boundaries + fur strokes in shadow areas + soft rim light + grain/mottle texture + hand-inked outlines with varied weight. Warm, rich palette.
- **2D style-frame targets saved for the whole crew:** `docs/concepts/craig-2d-clean.png`, `craig-2d-textured.png`, `beryl-2d.png`, `mate-2d.png`, `jayden-2d.png`, `des-2d.png`. Next: build each in code to the house rules (order: Beryl, Mate, Jayden, Des).
- Method: ask ChatGPT for **2D style frames** of each character (flat-ish, shape-based, painterly 2D) as achievable targets, then iterate the code until it matches.

## 6. Characters
**Personality, voices and running threads: `docs/character-bible.md` (read before writing any script).**
- **Pip (retired; replaced by the koala cameo)**: original mouse cat-burglar (mask, striped jumper, red neckerchief, buck teeth). 3/4 view v2 in `src/PipV2.tsx`.
  - Open fixes: sneaky pose (shhh finger + sack), less bottle-shaped body, stripes that wrap the form, bolder silhouette at Shorts size.
- Avoid copyrighted characters and look-alikes (e.g. no The Bad Guys characters); original designs only.

## 7. Workflow & tools
**Decided**
- Build in **Claude Code** (works from his phone) instead of VS Code + Codespaces (too expensive and slow).
- Do the building and test stills in Claude Code; do final full-quality renders on the home PC (free and faster).
  Cloud render reference: 41 s video ≈ 13 min.

**Proposed tool roles**
- ChatGPT images: mood boards, style exploration, character sheets, and optionally painted background plates (static PNG layers).
- ElevenLabs (connected): real sound effects and music, plus Aussie voices.
- OpenArt (subscribed): animate the odd shot code struggles with.
- YouTube Audio Library: free music. Procreate (if available): Kyle's own sketches and textures.
- Don't add more tools. The bottleneck is style decisions, not tooling.

## 8. Current assets (this folder)
**Up to date: see `docs/pipeline.md` (how everything fits) and `docs/overnight-plan.md` (latest status).** The list below is the original test assets.
- `src/ink.ts`: brush / closed-shape / bezier drawing toolkit
- `src/LampStudy.tsx`: brass gooseneck lamp illustration (the quality bar for props)
- `src/PipV2.tsx`: Pip v2 character drawing
- `src/Heist.tsx`, `src/Mouse.tsx`: v1/v2 Fleming Heist animation (old simple art style, now superseded)
- `sound.py`: procedural soundtrack (placeholder quality; replace with ElevenLabs or a library track)
- Script: "Fleming Heist", 8 shots, 41 s, captions only (in `src/Heist.tsx`, `CAPS`)

## 9. Next steps
1. Brainstorm a batch of Germ Wars titles and thumbnail concepts using the packaging-first test, then pick the first 3–5.
2. Collect style references (artists, books, cartoons Kyle loves) and lock a style bible.
3. Fix Pip (pose, body, silhouette) and build the reusable lab set to the lamp's standard.
4. Turn the pipeline into a template: script and shot list in, video out.
5. Proposed: commit to ~5 videos before judging the channel.

## 10. Open questions
- Channel name and brand? (Proposals: `docs/brand/channel-names.md`)
- Posting cadence?

## Decision log
| Date | Decision |
|---|---|
| 2026-11-30 | Goal: cartoon science-story videos; YouTube earning is the main aim, lesson openers secondary |
| 2026-11-30 | Fleming Heist test made (v1 10 s, v2 41 s with captions + synth sound, no narration voice) |
| 2026-11-30 | Art: richer illustrated detail; stopped video renders to focus on drawing quality |
| 2026-11-30 | Hybrid style approved: detailed props/backgrounds, cleaner characters in the same ink language |
| 2026-11-30 | Pip v2 (3/4 view) is "the right direction" |
| 2026-11-30 | Separate general-audience channel, not grouped with HSC Science |
| 2026-11-30 | Must look distinctive, not like everyone else's Claude cartoons |
| 2026-11-30 | Build in Claude Code; final renders on the home PC |
| 2026-11-30 | Series topics from the NSW/US/UK shared core; first series = disease & medicine ("Germ Wars") |
| 2026-11-30 | Content approach: think like a top creator (packaging first, hooks, story structure, data) |
| 2026-11-30 | Wants the concept grounded in research (storytelling, psychology, learning science) before building further |
| 2026-11-30 | Niche: wildest true stories behind science in cartoon form (not Kurzgesagt-style explainers) |
| 2026-11-30 | Audience profile: curious 14–24 (core), curious adults 25–45, teachers/parents bonus |
| 2026-11-30 | Production system defined as 12 'dream team' roles; see docs/team-playbook.md |
| 2026-11-30 | Aussie voices for narration/characters |
| 2026-11-30 | Art: funky attitude characters + immersive glowing worlds (refs: Bad Guys books, Hilda, Coco, Raya); rejected etching/cut-paper/chalk |
| 2026-11-30 | Cast = mix: animal heroes, germ villains, real scientists as supporting cast |
| 2026-11-30 | Animal heroes = small crew with distinct roles; premise must make it distinctly ours |
| 2026-11-30 | Crew premise: Aussie crew crash-landing in history; mixed character types (animals + others) |
| 2026-11-30 | Crew adds an exaggerated-feature human + a non-cliché alien/random being; all characters funky/quirky with distinct personalities |
| 2026-11-30 | Human = quirky outback bloke (Kath & Kim / Russell Coight-style daggy humour, original character) |
| 2026-11-30 | Humour is central but must be subtle, character-driven, never forced |
| 2026-11-30 | Comedy tone for the whole crew: The Castle + Carl Barron (sincere, deadpan, observational) |
| 2026-11-30 | Alien = overkeen Australia-obsessed tourist, intelligent but gullible, learns from the well-meaning dumb bloke |
| 2026-11-30 | No over-the-top Aussie clichés; crew of 4–5; choose animals one at a time |
| 2026-11-30 | First animal = wombat (quiet, unbothered, the competent one) |
| 2026-11-30 | Wombat speaks rarely (one dry line/episode); collects treasures; secretly the smartest scientist |
| 2026-11-30 | Second animal = kookaburra (nervous laugher, mortified); crew now 4 |
| 2026-11-30 | Pip retired; replaced by a recurring Aussie cameo creature (Easter egg) |
| 2026-11-30 | Cameo creature = sleepy koala hidden in every episode |
| 2026-11-30 | Origin: crew assembles over separate random events; alien crash-lands, treated as no big deal; talking-animals-is-a-bit-odd running gag; bloke 'fine-tunes' = time jumps |
| 2026-11-30 | Wombat + kookaburra always lived at the bloke's place, barely acknowledged each other; misunderstandings/awkwardness as core humour; humour guide written |
| 2026-11-30 | Bloke named Des Pickering |
| 2026-11-30 | Alien named "Mate" (misunderstanding nobody corrected) |
| 2026-11-30 | Wombat is male, kookaburra is female |
| 2026-11-30 | Wombat named Craig |
| 2026-11-30 | Kookaburra named Beryl; crew names complete |
| 2026-11-30 | Des = barrel build; the alien will be the lanky one |
| 2026-11-30 | Des: earnest gap-toothed grin + sun-faded weathered Akubra-style hat |
| 2026-11-30 | Des's outfit: too-small club polo at home + over-pocketed fishing vest for trips; Summer Heights High added as tone reference |
| 2026-11-30 | Mate's form = walking sapling (blooms when happy, droops when confused) |
| 2026-11-30 | From concept sheets: Mate = seed-pod eyes; Des = strong barrel exaggeration (panel 2), vest version panel 4 |
| 2026-11-30 | Craig: reading glasses on his head (unused); treasures in an old tin |
| 2026-11-30 | Beryl is young, named after her nan, no accessory |
| 2026-11-30 | Mate is female |
| 2026-11-30 | Indigenous character parked (no consultant available); considering a young Tongan-Australian boy from Western Sydney |
| 2026-11-30 | 5th member = Western Sydney boy, the hype man (Brian To'o-style energy, original character); heritage TBD by who can check it |
| 2026-11-30 | Hype man: mixed Tongan-Vietnamese heritage, age 14–15 |
| 2026-11-30 | Kid named Jayden Moala, Tongan-Australian; footy de-emphasised so he isn't a copy of any real player |
| 2026-11-30 | Jayden: panel 2 nudged to 3; old worn 2003-style blue NSW-style jersey (hand-me-down) |
| 2026-11-30 | Craig: cube silhouette (panel 3) + paws and face (panel 4) |
| 2026-11-30 | Beryl: panel 2 base design, panel 4 = laugh pose |
| 2026-11-30 | Des redesign: not fat; average build with exaggerated cartoon features; refs Darryl Kerrigan, Kel, Carl Barron, Paul Kelly (essence only) |
| 2026-11-30 | Des = blend panel A + skinny legs from features panel 1; moustache back |
| 2026-11-30 | Des final: turnaround approved; work shirt outfit (polo/vest dropped) |
| 2026-11-30 | All five crew turnarounds generated and saved as references |
| 2026-11-30 | Production approach: code-drawn 2D characters (not AI-image cut-outs); perfect the drawings via 2D style-frame targets |
| 2026-11-30 | Craig v3 code drawing approved; its techniques become the crew's house drawing rules |
| 2026-11-30 | Project gets its own GitHub repo: kyleajames33-beep/storyline.science (private), separate from lesson-video-generator |
| 2026-11-30 | Beryl code drawing in progress (`src/BerylV2.tsx`); latest comparison `docs/art/beryl-v4-vs-target.png`. Kyle: keep refining until it's right before moving on |
| 2026-11-30 | Format: main episodes 6–10 min (full story), plus 45–60 s Shorts cut from each episode; a recurring crew is why people subscribe |
| 2026-11-30 | Scripts get a 'table read' so Kyle can hear lines before judging them; Des's lines must be things a real sincere bloke would say, not writer jokes |
| 2026-11-30 | Table reads are free voice-call reads for now; no ElevenLabs audio until a script is properly ready |
| 2026-11-30 | Jayden's hype is bubbly and natural ("oh, that's sick", "bro… he actually did it"), not stadium cheering |
| 2026-11-30 | Kyle flagged: the script hasn't been through the 12-role playbook yet, and the crew needs a reason/goal for being in history |
| 2026-11-30 | Series goal first set as get Mate home (her half-working pod; every fine-tune tries to get her home and lands them in history). Hidden thread underneath (assumed): the door always opens onto someone right-but-ignored; Craig's tin is building to something |
| 2026-11-30 | ~~Series goal: get Mate home~~ → **REVISED: Mate is writing a report on humanity's greatest moments** (explains why the pod lands at great discoveries; each episode ends with a report entry). Supersedes the get-home engine |
| 2026-11-30 | **Mate's secret (Kyle's twist):** her planet is dying; the "report" is really her scouting whether Earth could take her people. Revealed later in the series; hinted by the blank RECOMMENDATION box. Possible long-arc payoff: she comes to love humanity and wants to bring her family |
| 2026-11-30 | Ep1 Semmelweis run through the playbook: `docs/episodes/ep1-semmelweis.md` (story card 30/30, 10 titles, thumbnails, structure, teacher note, script v2 with the hinge goal) |
| 2026-11-30 | Kyle: the show must actually teach the science (here, disease), not just the history. **Every episode gets short visual science beats** showing what nobody at the time could see (Ep1: *Streptococcus* chains travelling corpse → hands → wound → blood, then chlorine killing them), with the germs as on-screen villains |
| 2026-11-30 | Proposed: Mate's alien seed-pod eyes are the zoom device (fits her report; keeps Craig's reading glasses unused and mysterious) |
| 2026-11-30 | Table read of Ep1 v2.1: Kyle found it "heaps funny"; Des and Jayden nailed. Gender mix confirmed fine (Mate and Beryl female; Des, Jayden, Craig male) |
| 2026-11-30 | Ep1 v3 (≈8 min, mid-roll eligible, no padding): shed trimmed to ~30 s; Anna (invented mother) threads the episode and survives; Kolletschka met alive and the nick shown; crew tries to win over the doctors. Timeline compression flagged on the fact sheet |
| 2026-11-30 | Ep1 v3 table read: Kyle "heaps good". Added Kyle's idea as a post-credits stinger: Des comes out of the dunny, nearly washes, gets distracted by the door hinge and doesn't; Mate crosses "Desmond" out of the discovery entry. Proposed: a short post-credits stinger in every episode |
| 2026-11-30 | Beryl v5 (`docs/art/beryl-v5-vs-target.png`): crest rebuilt as swept strands that rise and curl back (no hard cap), cream forehead, thicker hooked beak, shorter legs, softer jaw. Still to do: bigger, more expressive eye; head slightly bigger vs body; warmer legs/feet |
| 2026-11-30 | **Background/lighting direction:** home (Gumbowie) is always sunny, dusty orange; history is darker and dramatic, with one strong motivated light source per scene (Vienna candlelight, London gas lamps through fog), Coco-style. The door jump is a big visual shift. Gumbowie set built once and reused |
| 2026-11-30 | Ep2 = John Snow & the Broad Street pump (London, 1854), already teased at the end of Ep1 |
| 2026-11-30 | Ep2 John Snow production file drafted: `docs/episodes/ep2-snow.md` (story card 28/30; Des sincerely Team Bad Air all episode, which puts the miasma misconception on screen; Lizzie invented; Whitehead's months-later discovery shown with a caption; tease for Ep3 = Jenner & smallpox, pending Kyle's OK) |
| 2026-11-30 | **Beryl's humour reworked (Kyle):** the wrong-moment laugh as a constant tic isn't funny. It's now rare (once every few episodes; kept in Ep1's morgue as her intro, cut from Ep2). Her humour = tiny, specific, polite awkwardness from trying too hard to do the right thing; nobody points it out; never at the dead. Rules in `docs/humour-guide.md`. Ep1 gains "He seemed so… nice. …Sorry. Obviously he was nice."; Ep2 gains her accidental vote at the Board and an automatic "Thank you" to the official |
| 2026-11-30 | Mate v1 in code (`src/MateV1.tsx`, `docs/art/mate-v1-vs-target.png`): seed-pod eyes, twisted-bark limbs, gum blossoms, eucalyptus canopy. First pass only; gaps: canopy reads as a wig (needs more, broader, overlapping leaves fanning out like a mop), body too stiff and straight (needs the walking S-curve and bold spiral bark), hands are twigs (target has open hands), hip join visible |
| 2026-11-30 | Mate v2 (`docs/art/mate-v2-vs-target.png`): separate scimitar leaves fanning out from a twiggy crown with drooping tips, open hands, walking S-curve. Close in silhouette; still to do: bolder spiral bark, hip join, richer leaf shading |
| 2026-11-30 | Jayden v1 in code (`src/JaydenV1.tsx`, `docs/art/jayden-v1-vs-target.png`): oversized faded jersey with shoulder bands, curly mop, big grin, socks and chunky sneakers. First pass; gaps: pose is stiff and symmetrical (target has a relaxed stance), tee is a flat panel (needs drape and folds), hands are mitts, face needs the target's warmth (eye shape, smile, jaw) |
| 2026-11-30 | Jayden v2 (`docs/art/jayden-v2-vs-target.png`): warmer grin, shirt drape, head tilt, fingers. Des v1 in code (`src/DesV1.tsx`, `docs/art/des-v1-vs-target.png`): dented weathered hat, long face, bulbous nose, moustache, work shirt with flap pockets, belt, khaki shorts, skinny legs, grey socks, elastic-sided boots. Both humans read as stiff puppets next to their targets (faces lack charm, hands blocky, poses rigid) |
| 2026-11-30 | Proposed (Claude): for the humans, trace the approved 2D style frames into clean vector shapes as the starting point, then split them into rig parts and redraw details in the house style. This is not AI cut-out animation (the frames are flat 2D, and everything moves as vector rig parts), but it's Kyle's call |
| 2026-11-30 | **Decided (Kyle): humans are built by tracing the approved 2D style frames into vector shapes**, then cutting them into rig parts and redrawing details in the house style |
| 2026-11-30 | Des and Jayden traced from their 2D frames with the background cut out: `docs/art/traced/des-traced.svg`, `jayden-traced.svg` (+ previews; copies in `public/traced/`; script `scripts/trace_frames.py`). Near pixel-perfect to the targets. Next: cut into rig parts (head, torso, upper/lower arms, hands, legs), fill in hidden areas at the joints, and run a small animation test (blink, head tilt, arm wave) |
| 2026-11-30 | **Des rig test works** (`src/DesRig.tsx`, parts in `public/rig/des/`, cut by `scripts/rig_des.py`, video `docs/art/des-rig-test.mp4`): head tilt, blink (code-drawn lids), breathing, and a wave with shoulder + round elbow joints (arm behind the shirt so the sleeve hides the shoulder; hidden skin caps fill the joints). Next: other arm, legs/walk, mouth shapes for talking, then Jayden the same way |
| 2026-11-30 | Kyle: bending one traced drawing looks wrong (sleeve stays, forearm goes rubbery). **Decided: replacement-pose rigs**: ChatGPT parts sheets in the same style (arms with sleeves in several poses, hands, head turns, mouth shapes, body poses), traced and swapped, with only small rotations between. Des arms sheet saved: `docs/concepts/des-arms-sheet.png` (pieces in `docs/concepts/des-arms/`, traced in `public/rig/des/arms/`, anchors in `src/desArms.json`, script `scripts/rig_des_arms.py`) |
| 2026-11-30 | Des rig v2 (`src/DesRig2.tsx`, `docs/art/des-rig-test-v2.mp4`): sleeveless torso + swappable arms: rest, raised wave (drawn arm with its own sleeve, gentle sway), hand on hip; plus blink, head tilt, breathing. Still to come: head/mouth sheet (Sheet 2), body/legs sheet (Sheet 3) |
| 2026-11-30 | Des Sheet 2 (heads: 4 turns, 8 mouth shapes, 6 expressions) and Sheet 3 (body: standing, weight shift, 4-frame side walk, crouch, sitting on a box, shrug) saved: `docs/concepts/des-heads-sheet.png`, `des-body-sheet.png`. Kyle: "ok but we need more". Proposed: script-driven pose sheets (every Des action in Ep1/Ep2), a 3/4-view set (most shots are 3/4, not front), an 8-frame walk, and fewer, bigger figures per sheet so tracing keeps detail |
| 2026-11-30 | Kyle's sheets 4 (3/4 view + 3/4 mouth shapes) and 5 (Ep1 poses: hinge with screwdriver, oil can, jiggling door, writing a note, modest neck rub, thinking) saved: `docs/concepts/des-34-sheet.png`, `des-ep1-poses-sheet.png` |
| 2026-11-30 | **Decided (Kyle): Claude generates sheets directly via OpenArt with GPT Image 2** (same model as ChatGPT), ~42 credits each, saved to the OpenArt project "HSC Legends SVG System" (Kyle's pick). Reference uploaded: Des 2D frame. First two made: Sheet 6 Ep2 poses (`docs/concepts/des-ep2-poses-sheet.png`) and Sheet 7 8-frame walk (`docs/concepts/des-walk-sheet.png`) |
| 2026-11-30 | Kyle: "the more the better, as realistic as possible". Des walk test (`src/DesWalk.tsx`, `docs/art/des-walk-test.mp4`, frames cut by `scripts/rig_des_walk.py`): works, but the sheet repeated one step instead of drawing the opposite leg, so the cycle alternates two strides; regenerate later with a clearer prompt (row 2 = other leg forward) |
| 2026-11-30 | Jayden sheets generated via OpenArt: arms/hands (rows labelled by side), heads/mouths/expressions, 3/4 view + 3/4 mouths, walk (`docs/concepts/jayden-*-sheet.png`). Queued: Jayden Ep poses, Mate parts/expressions, Beryl turnaround/expressions/poses, Craig turnaround/expressions/poses |
| 2026-11-30 | Batch 1 of crew sheets via OpenArt (`docs/art/crew-sheets-batch1.png`): Jayden episode poses (good; the fist bump went to a small boy instead of Craig), Mate head turns/expressions/arms (good), Beryl turnaround/expressions/poses (good), Craig turnaround/expressions/poses (Claude wrongly flagged this as drifted; it matches the approved `craig-2d-clean.png`). About 420 credits used so far |
| 2026-11-30 | Kyle: walks need more in-betweens to look natural. Batch 2 via OpenArt (`docs/art/crew-sheets-batch2.png`): Des walk redrawn as two 8-drawing steps with proper in-betweens (`des-walk-tweens-b.png` + `des-walk-step2.png`, merged into a 12-drawing cycle in `public/rig/des-walk/`), Craig redone from scratch (`craig-sheet-v2.png`, a grey 'more wombat' version; **retired 2026-11-30: Claude's unapproved redesign, see correction below**), 8-drawing walks for Craig, Mate and Jayden, Beryl flight cycle + hops + perch. Flow-based auto in-betweening was tried and rejected (limbs ghost). Crew walk test: `src/CrewWalk.tsx` → `docs/art/crew-walk-test.mp4` (reusable `src/Walker.tsx`; scripts `cut_walk.py`, `merge_walk.py`, `walk_travel.py`). About 840 credits used so far |
| 2026-11-30 | Mate and Jayden walks redone as single 8-drawing steps with in-betweens (`mate-walk-step1.png`, `jayden-walk-step1.png`); first and last drawings match, so each step loops (7 drawings per step). Crew walk v2: `docs/art/crew-walk-test-v2.mp4` |
| 2026-11-30 | **Talking (lip-sync) method:** one base head, and only the mouth area (moustache, mouth, chin) is swapped in from each mouth drawing, after aligning that drawing to the base on the stable upper face; a blink swaps the eye area the same way. Keeps the hat, hair and eyes from 'boiling' between mouth shapes. Des: 8 mouth shapes + blink from `des-heads-sheet.png` (`scripts/des_mouths.py` → `public/rig/des-talk/`), headless torso `public/rig/des/torso-nohead.png`, test `src/DesTalk.tsx` → `docs/art/des-talk-test.mp4` (mouths driven from the line's letters for now; real timing will come from the voice audio later) |
| 2026-11-30 | **OpenArt credits correction:** GPT Image 2 at *high* quality costs ~162 credits per sheet (the 42 quoted earlier was the *medium* price). All sheets so far were high, so the account is down to 125 credits. Generation paused until Kyle decides (top up / switch to medium / build from existing sheets) |
| 2026-11-30 | **Decided (Kyle): back to ChatGPT for sheets.** Claude writes the prompts (plus which reference images to attach); Kyle runs them in ChatGPT and sends the sheets back. OpenArt generation stopped (125 credits left) |
| 2026-11-30 | Kyle's ChatGPT lip-sync sheets in: Des 3/4 (body + 12 mouths, `des-lipsync-34-sheet.png`), Des front (12 big mouths, `des-lipsync-front-sheet.png`), Beryl beak (8 normal + 4 mortified, `beryl-lipsync-sheet.png`). Generic builder `scripts/lipsync.py` (configs des-front, des-34, beryl, beryl-mort) → `public/rig/<set>/<shape>.png`; code-drawn blinks from eye positions in `src/rig-<set>.json`. Three-shot test `src/TalkTest.tsx` → `docs/art/talk-test.mp4` (Beryl switches to her mortified head on 'Sorry.'). Known nit: faint extra jaw line on a few 3/4 mouths |
| 2026-11-30 | Jayden front lip-sync sheet in (`jayden-lipsync-front-sheet.png` → config jayden-front, `public/rig/jayden-front/`); added as shot 4 of `docs/art/talk-test.mp4`. Prompts sent to Kyle for Jayden 3/4, Mate acting (eyes/leaves/blossoms; she has no mouth) and Craig (mouths + slow blinks) |
| 2026-11-30 | Jayden 3/4 lip-sync (`jayden-lipsync-34-sheet.png` → jayden-34) and Mate acting sheet (`mate-acting-sheet.png` → mate: whole-head swaps lined up on her eyes and neck; talking = leaf-rustle cycle talkA/B/C; blinks, delighted, confused, alarmed, thinking, sad, listening). Both added to `docs/art/talk-test.mp4`. Craig's ChatGPT lip-sync sheet (orange) was wrongly flagged off-model here; superseded by the correction below: it IS on-model and is now `craig-lipsync-sheet.png` |
| 2026-11-30 | **Correction (Kyle): Craig = the approved orange design** (`craig-2d-clean.png`: warm orange-brown, gold round glasses on his head, mint tin; Craig v3 code drawing). Claude had wrongly called the batch-1 Craig sheet 'off-model' and generated a grey wombat redesign; that redesign (`craig-sheet-v2.png`, grey walk) is retired. Craig's assets now: `craig-parts-sheet.png` (turnaround, expressions, poses incl. asleep-in-the-sun), orange walk `craig-walk8-orange-sheet.png` → `public/rig/craig-walk/`, lip-sync `craig-lipsync-sheet.png` → `public/rig/craig/` (8 mouths) + `public/rig/craig-eyes/` (half, closed, one eye, sideways) |
| 2026-11-30 | Overnight work started (Kyle asleep): scene engine `src/scene/` (talking rigs, posed sprites, walkers, camera, captions, shot list) and Ep1 Act 1 animatic `src/scenes/Ep1Shed.tsx` → `docs/art/ep1-shed-animatic.mp4`, with a code-drawn Gumbowie yard stand-in set (`src/scenes/sets/Gumbowie.tsx`). Plan + progress: `docs/overnight-plan.md` |
| 2026-11-30 | Overnight: science beats in code (`src/science/Beats.tsx`: Ep1 scalpel, route + multiplying, chlorine; Ep2 Vibrio under the microscope, cesspit seepage), opened/closed through Mate's seed-pod eye; reel `docs/art/science-beats-reel.mp4`. Brand: GERM WARS title + episode card and Beryl laugh sting (`src/brand/TitleCard.tsx`), Mate's report page with the RECOMMENDATION box (`src/brand/Report.tsx`, Ep1 + Ep2 entries); fonts bundled in `public/fonts` (OFL) |
| 2026-11-30 | Overnight: **Ep1 full-length animatic (≈8 min 14 s)** `src/scenes/ep1/Ep1Full.tsx` → `docs/art/ep1-full-animatic.mp4` (half resolution): sting, cold open, title, all acts, science beats, report, tag, stinger. Built with the new **auto-director** `src/scene/director.tsx` (scene = list of beats: lines, actions, captions, pose changes, inserts; crew lines cut to talking-rig close-ups automatically). Historical characters are labelled stand-ins (`src/scene/Placeholder.tsx`) until their sheets exist; code-drawn stand-in sets `src/scenes/sets/Vienna.tsx` (corridor, ward with deaths board, morgue, grand room, asylum gates, Gumbowie dunny). Timing is letter-driven until voices exist |
| 2026-11-30 | Overnight (all Proposed, for Kyle to review): prompt pack for every Ep1/Ep2 sheet still needed (`docs/prompts/ep1-ep2-prompt-pack.md`); demand research (`docs/research/demand.md`: crew face + object thumbnails, Shorts for discovery / long-form for revenue); 18-card episode backlog with Barry Marshall ranked first (`docs/episodes/backlog.md`); Ep3 Jenner draft (`docs/episodes/ep3-jenner.md`, Jayden's episode, Craig's line = the Jesty twist, Ep4 tease = Marshall); Ep1 classroom pack; Ep1 sound cue sheet; pipeline README; channel-name options (lean: Storyline Science) |
| 2026-11-30 | Overnight builds: 5 thumbnail mock-ups (`src/brand/Thumbs.tsx`, `docs/art/thumbs/`), vertical Short "What was on their hands" (`src/shorts/ShortEp1Hands.tsx`), audio-driven lip-sync without external tools (`scripts/audio_cues.py`, placeholder voices `scripts/tts_espeak.py`, `src/TalkAudioTest.tsx`). Rhubarb Lip Sync was downloaded but not run (running a downloaded binary needs Kyle's OK). Des 3/4 double-jawline fixed (`scripts/lipsync.py` keep_depth + body layer without the head) |
| 2026-12-01 | Kyle on the overnight renders: **characters look great; backgrounds look bad** (the code-drawn stand-in sets) and the grey historical stand-ins look terrible. Backgrounds need far more design time before more scenes are built on them |
| 2026-12-01 | **Decided (Kyle): backgrounds = both.** ChatGPT paints the main background plates (prompts `docs/prompts/backgrounds-v2.md`, starting with a style key of the crew in the Gumbowie yard so every plate matches the characters); code adds light flicker, fog, motes, rain and camera movement on top (`src/scene/Plate.tsx`, `scripts/add_plate.py`; every stand-in set switches to its plate automatically). The grey stand-ins are replaced by ChatGPT character sheets (prompt pack A/C) |
| 2026-12-01 | Kyle shared a tip: use public-domain images (Wikimedia Commons, Library of Congress, The Met, etc.). Proposed use: accuracy references for the plate prompts and 'the real thing' inserts (Snow's 1854 map, Gillray's 1802 cow-pox cartoon, portraits), not as backgrounds (an engraving behind painted characters is the same clash). Downloading from those sites is blocked in this workspace for now; Kyle can save a few and send them |
| 2026-12-01 | **ChatGPT hand-off (Kyle):** one master prompt for every image Ep1 + Ep2 still need (`docs/prompts/chatgpt-master-batch.md`: style key, 17 backgrounds + variants, 2 prop sheets, 8 historical-character sheets incl. the koala, 2 crew pose sheets). ChatGPT can't push to GitHub (its GitHub app is read-only), so images go to the Google Drive folder **"Storyline Science – ChatGPT inbox"** (id 1jy51rpuf4fubGbJvjAwq_nvdMJFAyjnN) and Claude pulls them with the Drive connector. Public-domain 'receipt' inserts parked until after |
| 2026-12-01 | Drive hand-off set up (Kyle's idea): inbox folder holds `1 · Crew references` (6 crew images), `2 · Master prompt` (Google Doc), `3 · Finished images` (id 1oBV63Gb8JTh-Zq9cTZ6s_O0bK_lF80Bx, where ChatGPT results go). In ChatGPT: paperclip → Add from Google Drive → attach the images + doc |
| 2026-12-01 | ChatGPT batch ingested (all 33 images): 18 painted plates registered and live in Ep1–Ep3 (`docs/concepts/plates/`, `public/plates/`; yard scenes restaged to the painted layout, pod door opens via an overlay); 12 sheets saved and cut (`docs/concepts/sheets/`). Grey stand-ins replaced: full-body drawings in wide shots (`public/scene/hist/`) and auto-built talking heads for Semmelweis, Snow, Anna, Kolletschka, Whitehead and Lizzie (`scripts/lipsync_auto.py`). Kolletschka's dissection pose left out (too graphic). Preview: `docs/art/plates-and-cast-v1.png` |
| 2026-12-01 | Character light matching (`LightMatch` in `src/scene/Plate.tsx`, numbers from `scripts/plate_light.py`): each plate tints the cast to its ambient light and adds a flickering rim light from its key-light side. Koala cameos placed: Ep1 asleep on a physician's portrait in the Grand Room; Ep2 asleep in a top hat on the Board's table. Cut-out edges defringed; waist-up drawings (chairman, official) use full-body stand-ins in wide shots. Jayden 'worried' sprite cleaned (the sheet's window was attached). Note: Ep2's 1855 official scene reuses the Vienna Grand Room plate, so it needs its own London room (and that koala shows up there too) |
| 2026-12-01 | **Kyle on the preview clips (ward, Board): not good enough.** The characters read as pictures on a screen, not characters, and the cut-outs have white edges. "We either do it right or don't bother." Cause: the historical cast are single still drawings that only bob (no acting), and they were cut from cream-background sheets, which leaves a halo |
| 2026-12-01 | **Decided (Kyle): try every option and compare, using only Claude, ChatGPT and free repos/skills** (no paid video credits). Research: ChatGPT no longer makes video (Sora shut down, April 2026); the 'Higgsfield in Claude' skills all call paid APIs; free open models (Wan 2.2, LTX-2) need a GPU (Kyle's PC or free Colab). Tests set up in `docs/tests/animation-options.md`: A = proper jointed puppet from ChatGPT transparent-background parts sheets (prompt in Drive inbox), B = Wan 2.2 image-to-video on clean frames, C = hybrid. Edge halo reduced now with `scripts/decontaminate.py`; rim outline turned off |
| 2026-12-01 | Kyle: has a regular laptop (no NVIDIA card); wants more than two options, including the free Higgsfield-style repos; and asks why, if we can draw anything, the characters can't look as alive as hand-drawn Disney (Bambi, Mulan). Findings: Open Generative AI / Open-Higgsfield is free code but its video either runs through the paid Muapi key or locally via Wan2GP (needs a GPU); free GPU routes = Colab free T4 (not guaranteed, often cuts generation web UIs) and Hugging Face ZeroGPU Spaces running Wan 2.2 in the browser; free daily credits exist outside the rule (Google Flow/Veo, Dreamina, Firefly, Hailuo). Proposed answer to the Disney question: draw per shot, not per character (ChatGPT key-pose strips for each shot, drawn in that scene's light, at the same scale), with code doing holds, eases, blinks, mouths and breathing |
| 2026-12-01 | **Decided (Kyle): go the hand-drawn route.** Characters move as sequences of drawings (about 12 per 1-second action, played on twos), drawn by ChatGPT, not still pictures slid around. **Build a reusable motion library**: draw each common action once per character (idle, gestures, reactions, walks), store it in Drive `4 · Motion library` (id 1c-XiT-mXdAxRyh44PpcLrbF14KHli7d-) and reuse it across episodes, so drawing cost is front-loaded. Plan: `docs/motion-library.md`; tools `scripts/cut_action.py` (grid sheet → clean, feet-aligned frames, no halo) and `src/scene/Action.tsx` (plays frames with holds/mirroring). First test: Des hat tip, 12 frames (`docs/prompts/motion-des-hat-tip.md`, prompt also in the Drive inbox). Free in-betweening (ToonCrafter) noted as a fallback |
| 2026-12-01 | **Decided (Kyle): ChatGPT jobs are self-contained Drive folders** (`4 · Motion library / JOB NN – ...` with an INSTRUCTIONS doc and REFERENCE image copies), so Kyle just tells ChatGPT to open the folder and follow it; no attaching. JOB 01 = Des hat tip. Voice direction: Des = warm, a bit nasal, earnest country bowls-club bloke (ElevenLabs voice design when audio starts) |
| 2026-12-01 | **Voices + character depth (Kyle, voice session), recorded in `docs/character-bible.md`:** Des = warm, slightly nasal, earnest bowls-club bloke. Mate = bright, over-enunciated newsreader-who's-never-been-outside; running gag = her notebook of English rules (Jayden just says the word right and never explains; Mate invents a rule, misapplies it later, crosses it out and writes a more complicated one). Jayden = bright and warm; the cool, unintentionally smart one, confident without bragging, never mean; the crew's glue who makes Beryl and Mate braver. Beryl = soft, quick, trailing off, odd panicked chirp; the laugh is her whole range (titter/chuckle/rare cackle); she's never fitted in with her own kookaburra family because she laughs at the wrong times, so the crew is her found family (season beats: dawn chorus at home; her laugh breaking tension in a grim moment; finale dawn chorus with the crew). Craig = deep, slow, gravelly old bloke; looks like a big old bogan, is the smartest softy there; no beer/barbie jokes |
| 2026-12-01 | **Decided (Kyle): `docs/HANDOVER.md` is the start-here file for new chats**, kept updated every session (status, where things live, open threads). A paste-in prompt for new chats points to it (also saved in the Drive inbox as 'START HERE – new chat prompt'). Keep this chat going until it gets too big, then switch |
