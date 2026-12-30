# Voices (ElevenLabs)

## Voice-design test, 2026-12-02 (Kyle approved spending credits)
Designed from the character-bible briefs with `creative_design_voice` (model eleven_ttv_v3). Kyle picks one preview per
character; then save it with `creative_save_designed_voice` and record the saved voice_id here. Preview ids may expire;
if they have, read them back with `creative_get_voice_design_previews` or design again (costs credits).

| Character | Description used | Test line | Preview ids (0, 1, 2) | Pick | Saved voice_id |
|---|---|---|---|---|---|
| Des | Warm, slightly nasal Australian man in his early sixties from a small country town; sincere, gold-hearted bowls-club bloke; unhurried, earnest, a bit daggy; natural broad accent, not cartoonish | "Now that… is a smell. Lorraine reckoned I could smell a blocked drain from the highway. That's three drains. Minimum. In '89 I found the whole town's water leak by listening to the pipes. Made the paper." | NH02awXKyTL1qGHt9E4j, rQwWQG9zxa5QXbFqtWPf, ZFFzIjAV5SsQpMelvWrw | (Kyle to pick) | |
| Mate | Bright, precise, old-fashioned Received Pronunciation, like a 1950s BBC announcer; young woman; earnest, polite, formal, crisp, over-enunciated | "Report, entry two. London. Eighteen fifty-four. On this street, the most dangerous thing… was a drink of water. Good evening, Doctor Snow. Evening, Snowy." | TiaYfLHBFAdyXD1U9qC0, qB0AqcnhI7sNf5iYmh0r, 4EvIZEgcFbdRHYSXmBIb | (Kyle to pick) | |

Account (2026-12-02): Creator tier, ~41,700 of 121,009 characters left this month.

**Kyle's verdict on the designed previews (2026-12-02): "shocking".** Des came out English in nearly every one, and
Mate sounded like a 1950s radio announcer (too literal a reading of the brief). Voice design struggles with a real
Australian accent, so the next step is real voices from the ElevenLabs library (previews are free to listen to):

| For | Library voice | voice_id | Why |
|---|---|---|---|
| Des | Tanksinker (Australian man, 67, "ordinary voice") | YrAYvOVjAFiqVwBgB4qI | real older country-sounding bloke |
| Des | Stevo ("mature Australian") | AARiXzu8Ro3EGpsbEJ6d | older, plain |
| Des | Tom ("Australian bloke… warmth, sincerity, a touch of humour") | DYkrAHD8iwork3YSUBbs | warm, sincere, middle-aged |
| Mate | Emily E. (natural, warm British English) | HBDoL4wkcalemIO0nUAu | modern, believable, not old-fashioned |
| Mate | Georgia K. (gentle, friendly British) | h5EerLZbdVHFXe9rEGjM | warm and sweet |
| Mate | Elowen (light, bright, crisp English diction) | 3bMMFnv44fDwVPsFtKwZ | crisp and precise (described as sassy, so may need reining in) |

Mate's brief, revised from Kyle's reaction: proper, polished English (learnt at university), but **modern and natural,
not a 1950s announcer**.

**Round 2 (Kyle: all of round 1 "pretty bad", Tanksinker "okay"):** broader Aussie character voices from the library.
| For | Library voice | voice_id |
|---|---|---|
| Des | Aussie Bruce ("genuinely ocker, middle-aged bloke… up for a yarn", studio quality) | hk6wpUusj7FFV03U5LvR |
| Des | Brucey, Classic Aussie Bloke (mid-50s, warm, dry humour; made for comedy and animation) | XhFOpLwnwwb2q0fyeuXf |
| Des | Jimbo, thick Australian accent | YLbQE9U7P1K6rBNJWNSv |

**Fallback (Decided 2026-12-02, Kyle):** if no library voice is right, Kyle records the lines himself (he has a strong
Aussie accent) and the ElevenLabs voice changer turns his performance into each character's voice, keeping his accent,
timing and delivery. If a friend's voice is cloned, only with their permission.

**Kyle (2026-12-02):** best library option is Aussie Bruce (hk6wpUusj7FFV03U5LvR); the other two "pretty silly". Kyle is
leaning to his own voice so the show doesn't sound like a stock ElevenLabs voice and he owns the sound.

### Using Kyle's own voice: how it works and what it costs (checked 2026-12-02)
- **Voice Changer** (Kyle performs, the voice changes, his accent, timing and acting stay): 1,000 credits per minute of
  audio, max 5 minutes per clip. An episode has roughly 3-5 minutes of dialogue, so ~3,000-5,000 credits (~10,000 with
  retakes). His Creator plan gives 121,000 credits a month: plenty, no extra cost.
- **Professional Voice Clone of Kyle** (only needed if he wants to *type* lines in his own voice): included in Creator
  (1 slot, unused). Needs at least 30 minutes of clean recording (about 3 hours is ideal). Instant clone also included
  (1-5 minutes of audio), lower quality.
- **Recommended setup (Proposed):** Kyle performs Des, Jayden, Craig and the Aussie locals himself. Des can simply be
  Kyle's own voice, and the others go through the voice changer into custom voices designed only for this account
  (so they're not recognisable stock voices). The accent comes from Kyle's performance, which fixes voice design's
  English-accent problem. Mate isn't Aussie, so her polished English is best from a performer with that accent, or
  from text-to-speech with a British voice. Beryl may suit a female performer (a friend or family member) through
  the voice changer.
- Commercial use of generated audio is allowed on paid plans; check the ElevenLabs terms before release.

## Own-voice test 01 (2026-12-02)
- Kyle recorded Des's Ep2 line "Righto. So it was the water. Smelly water." (`audio/voice-tests/des-test-01.m4a`, 5.1 s).
- Technical check: peak -2.2 dB (no clipping), speech about -18 dB, gaps about -80 dB (very clean, likely app noise suppression), slight room noise in the first second (trim). Pauses about 0.8 s between phrases, which suits Des.
- File came through a Meta app; for real takes use the phone's own recorder app (less compression).
- Voice changer test: Kyle's take → Aussie Bruce (`hk6wpUusj7FFV03U5LvR`), eleven_multilingual_sts_v2, 85 credits. ElevenLabs flow "Des voice test 01" (`N18HlwMdo4sqH67xWRGz`). Kyle to compare by ear.
- Kyle: Aussie Bruce is **too young** for Des. Round 2 (older targets, same take, 85 credits each): Tanksinker (`YrAYvOVjAFiqVwBgB4qI`, 67, ordinary), Jason - Classic Australia (`EvSDmyGtGwzs67NleuPP`, older, country), Brucey - Classic Aussie Bloke (`XhFOpLwnwwb2q0fyeuXf`, mid-50s). Other older options if these miss: Stevo (`AARiXzu8Ro3EGpsbEJ6d`), Mike (`SmImNUWZKFguazCM8lqE`, slow, deep), Stephen J N (`kdW6CDutGqpjwCpviBac`, senior but softer).
- Kyle picked **Tanksinker** from round 2. Insight: his raw voice sounds best, but the library voices' timing/delivery is better, so the voice changer keeps the wrong half (it keeps his timing and swaps his voice). Next test: Tanksinker text-to-speech of the same line (eleven_v4 with pause/delivery tags, 2 takes, 262 credits) to compare AI timing.
- Kyle: **text-to-speech beats the voice changer**; keep Tanksinker if he can sound older and more country. Test 3: eleven_v4 with a character tag ("older country Australian man, about 65, broad outback drawl, weathered, gravelly, unhurried"), 2 takes, 476 credits.
- Fallback if tags aren't enough: design an own-account voice from a written description (uniquely ours), using Tanksinker as the target sound.
- **LOCKED (Kyle, "way better"): Des = Tanksinker text-to-speech, eleven_v4, with the older-country character tag** (exact tag in the character bible). Kyle's own voice and the voice changer route are dropped for Des.

## Mate voice test 01 (2026-12-02)
- Same Ep2 line for each, eleven_v4: "[a bright, earnest young woman, crisp Oxford English, over-enunciated, completely sincere] Report, entry two. London. Eighteen fifty-four. [pause] Good evening, Doctor Snow. [pause] [trying very hard to sound casually Australian] Evening, Snowy."
- Candidates (2 takes each, 245 credits a take): **Melissa** (`56AXTUrP5111zTiNzpK0`, clear, articulate, measured), **Georgia K** (`h5EerLZbdVHFXe9rEGjM`, sweet, joyful animation character), **Elowen** (`3bMMFnv44fDwVPsFtKwZ`, light, bright, crisp diction, made for animation). ElevenLabs flow "Mate voice test 01" (`I5IPzrHGOguFhhc4DyR7`).
- Backups: Alexandra (`SjZGz6bYYlXxjpoTl3ns`, polished, articulate), Freya (`oCVEcg1JIxxSs7Udi5Gi`, lively, humorous), Clara V (`0ggs85h7hrWz8ExXnsBc`, intelligent, knowing).
- **LOCKED (Kyle): Mate = Georgia K** text-to-speech with the Oxford-English tag (exact tag in the character bible).

## Jayden voice test 01 (2026-12-02)
- Ep2 lines, eleven_v4: "[a 14-year-old boy from Western Sydney, broad everyday Aussie accent, warm, relaxed, a grin in his voice] Oi, Mate. You seen Des? [pause] [confused] ...What? [long pause] [slowly, working it out] They're all around the pump. [pause] [breathing out, quietly amazed] Bro."
- Candidates (2 takes each, 269 credits a take): **Sam J Pro** (`bJ16cQjCYy5FnkzW6Dof`, 19, Sydney, punchy), **Charlie** (`IKne3meq5aSn9XLyUdCD`, premade, young, energetic), **Ziggy** (`fjgAVa6FpNYGo4UpjqML`, cute, quirky animation character). Flow "Jayden voice test 01" (`sxqjDO4zYB61pbe5g8Dt`).
- Library has no true 14-15 voices; adult voices may read too old. Fallback: design a voice on Kyle's account. Still get a Tongan-Australian community check on the final voice.
- Kyle picked **Ziggy**, asked for younger with a Western Sydney / Tongan-Samoan flavour. Test 2 tag: "[a young teenage boy, about 13, voice not broken yet, born and raised in Western Sydney, a Tongan-Australian kid, natural Western Sydney accent with a light Pacific Islander lilt, warm, relaxed, a grin in his voice]" (2 takes, 379 credits each). Keep the lilt light (avoid caricature) and include the voice in the Tongan community check.
- Ziggy test 2: Kyle says it sounds like "a man talking like he's a kid". Library voices are all adults.
- Tried designing a 14-year-old voice: **ElevenLabs blocked it** (safety guidelines; it won't design child voices). Not worked around. Options put to Kyle: (1) a real Tongan-Australian teen voice actor, with family consent, which also covers the community check; (2) the animation convention of a woman voicing a boy (Bart Simpson-style), via a female library voice or performer; (3) make Jayden older (17-18) so adult voices fit.
- Kyle: Jayden must stay 14; go with a woman voicing him, designed as a Samoan girl's voice and then tuned. Voice design round 1 (eleven_ttv_v3): "young woman in her early twenties from Western Sydney, Samoan-Australian, natural Western Sydney Aussie accent with a light Pacific Islander lilt; low, slightly husky, boyish voice, like a voice actress who plays teenage boys in cartoons; bright, warm, grin in her voice, quick to laugh, relaxed". Previews: `Z6rRGF2Vv9iveaouoYCv`, `z6q7m3l7rm2fzMaIrDGT`, `ef9VxuxXlmIDaoqJtWWQ`. Save Kyle's pick with creative_save_designed_voice.
- Round 1 designs came out **English** (the same problem the Des designs had). Round 2: accent first ("Strong, broad Australian accent, NOT British... Western Sydney... like a Pacific Islander kid from Mount Druitt"), guidance_scale 20. Previews: `F5MQVcoM3QjrQlRwjoTt`, `TYMqjAQlfk0imrdWBgjl`, `ArDPglNI88aJeLxBucNg`. If still English: use a female Australian library voice (accent built in) with a boyish tag instead.
- Round 2 designs were "even more English". Voice design can't do Australian; stop using it for accents.
- Jayden round 3: female Australian library voices playing a boy (eleven_v4 tag "[a voice actress playing a teenage boy in a cartoon, low boyish voice, broad Western Sydney Aussie accent, relaxed and cool, a grin in his voice]"): **Milly - Cheerful Aussie Character Voice** (`BB9S0ZoOunfdUYSciL2X`, kids' animation), **Rachel** (`U9VgC8Xinl7nnNsyDd3J`, warm, authentic, relaxed), **Sunny** (`VyyyOgRmsqOzaZXnKWnI`, casual, confident). 2 takes each, 309 credits a take.
- Kyle: round 3 "great"; picked **Rachel**, asked to say he's 13. Test: tag "[a voice actress playing a 13-year-old boy in a cartoon, boyish voice, broad Western Sydney Aussie accent, relaxed and cool, a grin in his voice]" (2 takes, 309 credits each).
- Kyle: shorter clips, and push Rachel further towards a teenage boy. Test: "[a voice actress playing a 13-year-old boy, deeper and rougher than her normal voice, scruffy and a bit mumbly, lazy casual teenage-boy delivery, not polished, broad Western Sydney Aussie accent] Oi, Mate. You seen Des? [pause] Bro." (232 credits a take; the tags count towards cost).
- **LOCKED (Kyle, "I like it"): Jayden = Rachel** with the scruffy-boy tag (exact tag in the character bible). Range test (rising panic "Oh no, no, no!" + whisper "Not that one", 282 credits a take) to check the voice holds when loud or quiet.
- Lesson for the cast: library voice + a character tag at the start of every line works; voice design can't do Australian accents.
- Range test result: "a bit girly and uncool" when panicking. Jayden is the cool one. Revised tag: "...the cool kid, laid-back, effortlessly confident, never shrill, keeps his voice low even when worried..." with low, flat worry for panic lines (320 credits a take). Character bible updated with the revised tag.
- Kyle OK'd the cool-Jayden tag ("yeh ok cool").

## Beryl voice test 01 (2026-12-02)
- Short Ep2 line, eleven_v4: "[a young Australian woman, soft and quick, slightly breathy, anxious to be liked, trails off at the ends of sentences] [tiny] Oh. Sorry. I thought it was... [nervous titter] sorry."
- Candidates (2 takes each, 180 credits a take): **Gabby** (`7AT99iuMA9sXzwoSxG9H`, soft young Australian), **Ruby Roo** (`b8gbDO0ybjX1VA89pBdX`, sweet, sunny, made for animation), **Milly - Character** (`BB9S0ZoOunfdUYSciL2X`, playful cartoon voice). Flow "Beryl voice test 01" (`DYo4Edjkn4NFypQfwW09`).
- **LOCKED (Kyle): Beryl = Milly - Character** with the soft/anxious tag.

## Craig voice test 01 (2026-12-02)
- Ep2 line, eleven_v4: "[an old Australian bloke who's seen it all, very deep, slow and gravelly, dry, deadpan, barely bothers to speak] Should've kept the handle."
- Candidates (2 takes each, 139 credits a take): **Mike** (`SmImNUWZKFguazCM8lqE`, slow, deep), **Stevo** (`AARiXzu8Ro3EGpsbEJ6d`, mature Australian), **Ben Callisto** (`nQrhhugoT2bDFBfb4NDd`, mature, husky, measured pauses). Flow "Craig voice test 01" (`8ALjaSA4BDogik4WdSS9`). Must sound clearly different from Des (Tanksinker).
- Kyle likes **Mike** but the audio quality sounds bad (the voice's own training recordings). Test: Mike on eleven_multilingual_v2, plain line with no tags (26 credits a take vs 139 on v4). If still rough: run it through the ElevenLabs voice isolator, or pick a cleaner deep voice.
- Mike on the older model didn't fix it. Kyle: try **Stevo, slower and lower**. Test: "[an old Australian bloke who's seen it all, much lower and deeper than usual, very slow, gravelly, dry, deadpan, long pauses, barely bothers to speak] Should've... [pause] kept the handle." (188 credits a take).
- Stevo slower/lower: "suck". Craig round 2 (same tag + "Should've... [pause] kept the handle.", 150 credits a take): **Laz - Husky Australian Male** (`V9nqzC5CH3k65H4HrO1D`, deep, croaky, hoarse, tired, made for dry absurd humour), **The Bushfire Baritone** (`N7NFVAFf0wbs2119L2Ai`, deep, warm, gravelly), **Australian Farmer (Scotty)** (`7QoDxbTwBuOlgOCahTNI`, 56).
- **LOCKED (Kyle): Craig = The Bushfire Baritone** (Laz briefly picked, then changed). **All five crew voices locked 2026-12-02.**

## Episode 3 guests (31 Dec 2026)
Full table with ids: `docs/episodes/ep3/recording.md`. Mary Mallon is **Clodagh** (`9f9KY15dSvN8oi5shT8z`, north of Ireland), Doctor Moala is **Kalala** (`sxEoZ67pB0EMoWOZZ37G`, a Pacific Islander woman).
**How to cast from now on:** measure four things on the free sample before paying for anything: hiss between words, echo after words, how much is whispered, and **how high the voice goes**. A voice with nothing above 8 kHz sounds like an old phone next to the others (that is what was wrong with the first Mary, and probably with the first Jayden).
**How to record:** short groups, one feeling per line in the direction, never the word "whisper" or "quiet" (write "low voice" or "normal speaking voice"). Two takes, then again only for lines that fail. Listen back by machine for words that turn into other words in an accent ("bowls", "staff", "Maine").

