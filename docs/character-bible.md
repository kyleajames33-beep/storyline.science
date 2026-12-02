# Character bible: who they are, how they sound, what they're never allowed to do

Living document for script writing. Built from Kyle's calls (marked Decided) and Claude suggestions he agreed to.
Read this before writing any episode. Design decisions (looks) live in `CLAUDE.md` §5; this file is personality,
voice, running threads and rules. Humour rules: `docs/humour-guide.md`.

---

## The crew dynamic in one line
Five misfits who each feel slightly out of place, and are quietly more themselves together. **Jayden is the glue**:
his easy confidence makes the unsure ones (Beryl, Mate) braver. Des is confidently wrong, Craig is quietly right,
Mate is earnestly learning, Beryl is anxiously trying. Nobody is mean; the comedy is sincerity and awkwardness.

---

## Des Pickering (the bloke)
- **Voice (Decided):** warm, a bit nasal, earnest; a country bowls-club bloke. Friendly, chatty, tells you about his
  new hose fitting like it's breaking news. ElevenLabs voice design brief: "warm, slightly nasal, earnest country
  Australian man in his fifties, friendly and chatty, unhurried, sincere".
- **ElevenLabs voice (Decided 2026-12-02):** text-to-speech (not Kyle performing) with library voice **Tanksinker**
  (`YrAYvOVjAFiqVwBgB4qI`), model eleven_v4. Start every Des line with the character tag
  `[an older country Australian man, about 65, broad outback drawl, weathered and a bit gravelly, unhurried]`, then
  per-line delivery tags such as `[slowly, thinking it over]`, `[pause]`, `[quietly satisfied, completely sincere]`.
  Test: ElevenLabs flow "Des voice test 01". Note: Tanksinker is a shared library voice; a voice designed on Kyle's
  own account to match it is the option if Des must sound unique.
- Well-meaning but dumb, occasionally and accidentally right. Fixes things; "fine-tunes" the pod door. Admires doors.
- Never knows he's funny. His lines must be things a real sincere bloke would say, not writer jokes.
- **Backstory (Decided 2026-12-01, Kyle):** married and widowed. He and his wife couldn't have kids. She passed away,
  and he's carried on loving people the way they did together: by turning up and helping. He moved to the country town
  (Gumbowie) at some point (why: open, see below), and became its handyman for 30-odd years, fixing everyone's gates,
  gutters and dodgy fridges, mostly for a cuppa and a thank-you.
- **The town is fading:** the new highway **bypass** took the passing traffic, and people have been drifting away.
  Main street is quieter every year. Des keeps fixing things anyway; quietly, that's him keeping the place alive.
- **Why the pod door matters (Proposed reading of Kyle's backstory):** it's the best job he's ever had, because it
  comes with company. The crew is his found family, the same thread as Beryl's.
- **How it shows (Proposed):** never stated, never milked. Small things only: a framed photo in the shed; her cup still
  on its hook; he says "we" now and then out of habit; he waves at the empty highway. At most one quiet beat a season.
  Possible later tear-jerker episode if Kyle ever wants it. The comedy stays front and centre.
- **The 1989 clipping (Decided 2026-12-01):** Des once found the town's mystery water leak by "listening to the pipes"
  (pure luck). It made the local paper; the framed clipping hangs in his shed. He's quietly chased that feeling of
  mattering ever since. It mirrors the show's theme: Des is celebrated for being right by accident, while Semmelweis,
  Snow and co. are ignored for being right properly. Des never notices the irony; the audience does. Use sparingly
  (e.g. he mentions it when a scientist is doubted; a shot of the clipping in the shed; maybe a season payoff).
- **His wife, Lorraine (Decided 2026-12-01; name chosen by Kyle):** she was the sensible one ("Leave it, Des" whenever he started fiddling). They moved
  to Gumbowie because of her family; he stayed after she died because it's where she is. So his endless fine-tuning
  is a tiny bit of rebellion and a tiny bit of missing her.

## Mate (the alien)
- **Voice (Decided):** bright and over-enunciated, like a newsreader who's never been outside. Precise, formal,
  slightly too careful. Mispronunciations are written phonetically in the script ("pen-a-silly-um"); words she
  always gets wrong go in an ElevenLabs pronunciation dictionary.
- **ElevenLabs voice (Decided 2026-12-02):** text-to-speech with library voice **Georgia K** (`h5EerLZbdVHFXe9rEGjM`),
  model eleven_v4. Start every Mate line with `[a bright, earnest young woman, crisp Oxford English, over-enunciated,
  completely sincere]`; for her Aussie attempts add `[trying very hard to sound casually Australian]`. Test: ElevenLabs
  flow "Mate voice test 01".
- **Accent: Oxford English, trying very hard to go Aussie (Decided 2026-12-02, Kyle).** She learnt English at university
  on her home world, entirely from very proper, old-fashioned "Oxford" English, so she speaks it perfectly. Then she
  crash-landed in Gumbowie, and she is sincerely, diligently adjusting herself to sound Australian: she starts a line
  perfectly correct, then corrects it into what she believes is proper Aussie, in the same crisp accent. The irony
  (Kyle): she was right, and she's working hard to make it wrong.
  - Examples (Proposed): "Good evening, Doctor Snow." (checks her notebook) "…Evening, Snowy." · "How do you do?"
    (catches herself) "…How ya goin'." (every consonant perfect) · a notebook rule, "Shorten the word and add an O",
    so arvo is correct, then "Shall we proceed to the hospit-o?"
  - Guardrails: the joke is always her earnest, rule-bound effort, never the Aussie or English accent itself, and never a
    real culture's English (humour guide). Everyday Aussie only, no clichés (no "crikey", no "G'day" as the gag).
    Sparingly: once or twice an episode.
  - ElevenLabs brief (for when audio is allowed): "a bright, precise, old-fashioned Received Pronunciation English
    voice, like a 1950s BBC announcer, young and female, very earnest".
- **Running gag: the notebook of English rules (Decided).** English is ridiculous; Mate is logical. When she gets a
  word wrong, Jayden just says it right ("Nah, it's *rough*") and moves on. **He never explains a rule.** Mate
  invents the rule herself, writes it in her notebook, then later applies it somewhere it doesn't fit and gets it
  wrong again. She's only *a little* confused each time: she looks at her rule, crosses it out, and writes a new,
  more complicated one. The escalating rules quietly mock the English language. Never forced; it happens when a
  word naturally comes up.
  - Example chain: "sword" → Jayden: "Sord." → notebook: *Rule: W is silent.* → later she offers someone a "seet".
    → crossed out: *Rule: W is silent after S, except in sweet, swim, swan and swing, and on Tuesdays.* → crossed
    out: *Rule: ask Jayden.*
  - Good word families: -ough (rough, though, through, cough, bough), silent letters (sword, knife, knee, island),
    great/steak vs streak, wind/wind, read/read, tear/tear, lead/lead.
  - Visual: a leaf droops when the rule fails; the notebook page is a shot in itself.
- **Mate narrates (Decided 2026-12-02, Kyle):** her report doubles as the show's narrator. Instead of silent
  captions, Mate reads facts aloud in voice-over, bright and over-enunciated ("Report, entry two. London. Eighteen
  fifty-four."). **Now and then (not every episode)** the narration gets interrupted: hard cut to the real scene, a crew
  member cuts in with an everyday Aussie phrase that **Mate takes completely literally** (Kyle, 2026-12-02: make it
  funnier than a plain "one moment"). Ep2 (Kyle's final version): Jayden: "Oi, Mate. You seen Des?" / Mate, sincerely: "Yes." / beat / Jayden: "…What?" /
  Mate: "I have." Then straight back to her narration. **Kyle's rule for these:** an awkward misunderstanding of what
  the words *mean*, not a forced pun; the confusion is the subtle funny part. If it would get a rimshot, it's wrong. The joke is her
  literal mind, never the slang itself (humour-guide rule). Short on-screen cards stay only for dates and places; science labels stay small.
- Intelligent but gullible; believes everything Des tells her. Secret (Decided earlier): her planet is dying and the
  report is really a scouting mission.
- **Her planet and what the report is really asking (Decided 2026-12-01, Kyle by voice):**
  - Home is a **forest world that is drying out**; her people are walking saplings like her. That's why Earth's green
    places and rain delight her.
  - They aren't choosing between planets: **Earth is one of their only options**. The report isn't judging whether
    humans are "worth" living with. It's asking **whether humans would let them live side by side, or whether humans
    are dangerous** to them.
  - That's why the RECOMMENDATION box stays blank: every episode shows humans being both kind and frightening. Ep1
    gives her a hard case: up close a human is kind (Des treated her crash like a neighbour's flat tyre), but humans
    together locked up the man who brought them something new.
  - Liked but secondary (Proposed): her people stopped asking questions long ago, so watching how humans work things
    out is something she quietly wants to take home.

## Jayden Moala (the glue)
- **Voice (Decided):** bright and warm, a grin in his voice, quick to laugh. Western Sydney, full Aussie accent, 14-15.
- **ElevenLabs voice (Decided 2026-12-02):** a woman voicing a boy (the cartoon convention; ElevenLabs won't design
  child voices and its adult male voices sounded like "a man talking like a kid"). Text-to-speech with library voice
  **Rachel - Warm & Authentic Australian** (`U9VgC8Xinl7nnNsyDd3J`), eleven_v4. Start every Jayden line with
  `[a voice actress playing a 13-year-old boy, deeper and rougher than her normal voice, the cool kid, laid-back,
  effortlessly confident, never shrill, keeps his voice low even when worried, broad Western Sydney Aussie accent]`
  (revised after the range test: the first tag went "girly and uncool" when he panicked; he's the cool one) (13 is only a voice cue; he is still
  14-15). Test: ElevenLabs flow "Jayden voice test 01". Still include the voice in the Tongan community check.
- **Personality (Decided, revised 2026-12-01):** the cool one, and *unintentionally* smart: he just knows things from
  having heard them somewhere, and says them without trying to sound clever. Confident enough that he never needs to
  celebrate being right or brag. Happy, bubbly, fun; people like him because he's genuinely nice. Banters with
  everyone **without ever being mean**.
- **His role in the crew:** he makes everyone comfortable. Beryl and Mate light up around him and get braver.
  - Example (Claude, Kyle liked it): Beryl whispers the right answer, nobody hears. Jayden: "Yeah, what Beryl said,"
    and moves on. She sits a little taller. No fuss, no speech.
- **Family (Kyle, 2026-12-01):** big on family, as his Tongan-Australian family is; culture matters to him, shown
  naturally and specifically, **never as a stereotype**. Loves his footy. **No divorced-parents / rough-kid cliché.**
- **Why he's in Gumbowie (Decided 2026-12-01, Kyle):** his **mum is a doctor**, the GP who took on the little
  Gumbowie clinic (country towns are desperate for doctors), and his **dad is a sparky** (electrician), with plenty of
  work out there (e.g. the solar farm going in). Kyle deliberately flipped the default "mum's a nurse" gender
  stereotype. Mum is flat out and rarely home, so Jayden hasn't been *taught* things: he's absorbed them from
  overheard phone calls and dinner-table talk, which is why he "just knows" medical stuff without trying.
- Supersedes the earlier "hype man / stadium cheering" framing: his hype is natural and bubbly ("oh, that's sick",
  "bro... he actually did it"), and it comes from enjoying things, not performing.

## Beryl (the kookaburra)
- **Voice (Decided):** soft and quick, slightly breathy, speeds up when nervous and trails off at the ends of
  sentences. A tiny bird-like chirp sneaks in only at big panic moments (not every line, or it goes cartoony). Her
  voice can grow braver over a season.
- **ElevenLabs voice (Decided 2026-12-02):** text-to-speech with library voice **Milly - Cheerful Aussie Character
  Voice** (`BB9S0ZoOunfdUYSciL2X`), eleven_v4. Start every Beryl line with `[a young Australian woman, soft and quick,
  slightly breathy, anxious to be liked, trails off at the ends of sentences]`. Test: ElevenLabs flow "Beryl voice test 01".
- **The laugh is her whole emotional range (Decided):** a tiny nervous titter when anxious (most of the time); a warm
  little chuckle when genuinely happy (e.g. when Jayden backs her up); the full, uncontrollable cackle only now and
  then, at big moments. Still rare as a wrong-moment gag (see humour guide); never at the dead.
- **Her heart (Kyle's idea, Decided):** real kookaburras laugh as a family chorus at dawn and dusk. Beryl laughs at
  the wrong times as well, so she's never quite fitted in with her own kookaburra family and feels a bit ostracised.
  That's why she's so anxious to be liked.
- **The crew is her found family.** With them, the wrong-time laugh isn't a flaw, it's just Beryl; nobody shushes her.
- **Season beats (Proposed, Kyle loved them):**
  - Back in Gumbowie at dawn she can't help joining the local chorus; the one time she laughs without apologising.
  - Mid-season: the crew is in a grim spot, someone cracks, and Beryl's laugh breaks the tension; for once it's exactly
    what everyone needed. Jayden laughs with her.
  - Season finale closing image: the dawn chorus, and Beryl joins in alongside the crew instead of her family.

## Craig (the wombat)
- **Voice (Decided):** deep, slow, gravelly; an old bloke who's seen it all.
- **ElevenLabs voice (Decided 2026-12-02):** text-to-speech with library voice **The Bushfire Baritone**
  (`N7NFVAFf0wbs2119L2Ai`, deep, warm, gravelly), eleven_v4. Start every Craig line with `[an old Australian bloke
  who's seen it all, very deep, slow and gravelly, dry, deadpan, barely bothers to speak]` and use `[pause]` for his
  timing. Test: ElevenLabs flow "Craig voice test 01".
- **The juxtaposition (Kyle, Decided):** he looks and sounds like a big old bogan you'd write off as knowing nothing,
  and he's actually a big softy and the smartest one there. One dry line per episode, delivered in that rumble
  ("He was right, you know.").
- **Rule:** his blokiness comes through his voice, size and how unbothered he is, **not beer or barbecue jokes**
  (tired-cliché rule). The surprise is the brains.
- Treasure tin, unused reading glasses, sleeps through chaos and wakes at the right moment (Decided earlier).
- **His past (Decided 2026-12-01, Kyle: "sounds awesome"): a blend of two threads, never explained outright.**
  - **The researcher.** Decades ago he lived at a university field station with an old researcher who talked to him
    all day. The **gold glasses were hers**, and the **mint tin is where she kept spare screws**. That's where his
    lifetime of science came from. He quietly misses her, which mirrors Des's loss without anyone saying so.
  - **Not from now.** He came through the pod door on some earlier trip (nobody knows when) and has been waiting in
    Gumbowie ever since. That's why he seems to know how history turns out.
  - **The tin is the clue trail.** It holds small treasures from history that he has never explained, and each one is a
    tiny clue across the season. Each episode he adds one (Ep1: Semmelweis's worn nail brush). The glimpse of "older
    things" in the tin is where these clues live.
  - Open (to decide later): who she was and when; when he came through the door; how and when the season reveals it.

---

## Jayden vs Craig: the prank war (Decided 2026-12-02, Kyle)
- Jayden plays a small prank on Craig most episodes. Craig never reacts, never says a word. Underneath, Jayden is
  trying to bond with him, and the less Craig gives him, the harder Jayden tries (frustrated, a bit hurt, never mean).
- Late in the season, Craig finally gets him back: a prank so good the audience doesn't see it coming, and in the same
  moment we realise Craig was keen to bond all along. Surprise and heart at once. Jayden and Craig get their moment.
- Pranks are small, visual and often in the background (peg on an ear, a hat balanced on him while he sleeps). Never
  cruel, never about Craig's size or looks. Tracked in `docs/season-clues.md`.
- Payoff episode: to decide (Claude suggests Ep6, the door-malfunction farce: Craig, who quietly knows how the door
  works, uses it for the prank, which doubles as a clue to his past).

## How the crew map onto comedy favourites (Kyle and Claude, 2026-12-02)
- **Des is never arrogant or stubborn (Kyle, 2026-12-02).** When he's shown he's wrong, he accepts it straight away
  and graciously; the joke is in how he lets go, never in him refusing to believe it (Ep2: "Righto. So it was the
  water." pause, "Smelly water."). He thinks he's got it, he hasn't quite, and nobody corrects him: subtle, never a
  rimshot moment (Kyle).
- **Des ≈ Michael Scott, with one key difference:** Michael is confidently wrong because he needs to be liked; Des is
  confidently wrong because he genuinely wants to help. That keeps him lovable, not cringey (more Darryl Kerrigan).
- **Mate ≈ Drax** (Guardians of the Galaxy): takes everything literally, deadpan. So no other character needs that role.
- **Jayden and Craig ≈ Jim and Dwight,** as a gentle one-sided prank war (above).
- **Jayden also gets Nick's silliness (New Girl; Kyle: "his funniness is his silliness").** The cool kid in public;
  around the crew he's goofy and fully committed to it: silly voices, ridiculous made-up names for things, a terrible
  excited run, hopeless at some simple thing. Cool kids being daggy with the people they're comfortable around. Our own
  bits only, never Nick's actual gags.
- **Winston's flavour for the prank war:** Jayden is committed to his pranks but not very good at them (elaborate,
  slightly rubbish), which makes Craig's one perfect comeback land even harder.
- **A Schmidt-style recurring local (Decided, Kyle: "that's awesome"):** the Gumbowie council bloke (Val already runs
  the bowls club), trying far too hard to make the fading town "world-class", with a laminated five-year plan. Vain,
  fussy, precise, a little pompous, and fiercely loyal underneath: when it counts, he turns up for Des.
  **Name: Councillor Trevor Hammond** (Kyle, 2026-12-02).
  - **His running gag (Decided 2026-12-02, Kyle: "Yeah, I do"): he is convinced Des is a genius, purely off flukes.**
    Every episode some accident goes Des's way in front of him, and his admiration grows (he cites Des in council
    meetings, asks his advice on the five-year plan, may have started a file). Des just accepts it, totally unfazed,
    the way Homer accepts Hank Scorpio. It's an ongoing joke across the season, not a one-off (Kyle's point), which is
    why it lives with a Gumbowie local rather than a one-episode history guest.

## The pod door: how the trips work (Decided 2026-12-01, Kyle by voice: "all three are worth putting together")
- **It's Mate's pod, and it's broken.** Her craft crashed at Des's place. Des patched it with an old wooden door and his
  own hinge, and now the door opens onto moments in history, never quite reliably.
- **Des's fine-tuning steers it, by accident.** Every fiddle with the hinge or the door shifts where it opens. Nobody
  means to choose a destination; every arrival is an accident he takes credit for ("Should do. Probably.").
- **Mate won't admit it's hers (Kyle, by voice).** She tells the crew she's just a tourist on a hired tour pod, a
  passenger who doesn't know how it works. Really it's her people's scouting craft and she could explain far more,
  but that would give away why she's here. So she plays the clueless tourist and steers talk back to her report.
- **Craig is onto it.** He's been through the door before (his own past), quietly knows how it works, and sometimes
  nudges it: a shove of the door with his rump, a hinge he "happens" to sit on. Nobody notices. He never explains.
- **Why they're all at Des's (Proposed, Kyle didn't object):** it's Des's yard and Mate crashed there; Beryl nests on
  the shed and Craig lives under it (they've always been there); Jayden is the new kid in town (his mum took on the
  clinic), bored, and the pod is the most interesting thing for 200 km, so he keeps turning up after school.
  Underneath, they're all a bit lonely (Des widowed, Beryl out of place in her family, Mate far from home, Jayden new),
  and the pod gives them an excuse to hang out. Never said aloud.
- **Does Craig know Mate's secret? (Decided 2026-12-01, Kyle by voice):** not at first. He works it out himself,
  purely by being clever, from small clues Mate lets slip along the way. Later in the season the show replays the clues
  he picked up, as an Easter egg for people who've watched it all ("oh yeah, we should have picked that up"). Clue
  tracker: `docs/season-clues.md`.
- Open (to decide later): Why does it keep opening onto great, ignored moments in
  science? Can it get them home whenever they like, or only sometimes (useful for tension)?

---

## Do / don't (series-wide)
- Do: let character create the joke; one character's flaw becomes another's moment to be kind.
- Do: quiet heart beats with no speeches (the Bluey effect).
- Don't: anyone explaining the joke; anyone mean; Aussie clichés (beer, shrimp on the barbie, crikey).
- Don't: force running gags into every episode. Mate's notebook and Beryl's laugh appear when the story offers them.
