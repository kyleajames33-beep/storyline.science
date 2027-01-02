# The system: how a Des and Mate video gets made (1 Jan 2027, night)
Kyle, 1 Jan, 9:32 pm: "we need to create a formula or systems, I don't want to have to catch out every little mistake, I want you and chat to do that, we need to have guidelines guardrails tips dos donts etc so that we make a system that can make these without requiring me to edit and watch 3 hours per video". **This page replaces every other rule file. Older files are reference only. Agreed by Kyle, 2 Jan 2027, 7:09 am ("Yep").**

## Kyle's part: about 15 minutes for each episode
1. **The story, in five sentences.** Yes or no.
2. **One finished minute,** next to a minute of Episode 2, with every new voice in it. Yes or no.
3. **The finished film,** once. Yes or no.
He never gets anything that hasn't passed every gate below, and never a list of things to check. If he still finds a mistake, that is a hole in the system: it goes into the table at the end, with a check that would have caught it, before the film is fixed.

## The line: seven stations, each with a gate
Nothing moves on with a FAIL. **Two fails at the same gate: go back one station and make it new; no patching.** Claude makes, the programs measure, Chat (6.3 Astra Pro, fresh chat, fixed wording in `gpt/prompts/`) looks with other eyes. Claude writes down his own answers before he reads Chat's.

| | Station | Gate, by program | Gate, by Chat |
|---|---|---|---|
| 1 | **Story** in five sentences, one question | | Would you click? What do you want to know? → **Kyle 1** |
| 2 | **Script** | `check.py lines script:N` for every scene, before anything is recorded. `check.py script`: a form, so that no scene is written without an answer to where, when, who wants what, what changes, why the next one comes | `words-ab`: next to the script of Episode 2, twice, the second time with A and B swapped. Must be the easier one to follow, or as easy, both times |
| 3 | **Voices** | no hum, no echo, no dull recordings (`recording.md`) | Which voice sounds like another room, whispers, or doesn't answer the line before? |
| 4 | **Drawings**: places and people | `check.py picture` for every background, before it is traced | `look-stills`: the places with people on them, blind next to Episodes 1 and 2. `hands` on every pose (`hands_sheet.py`), before anybody moves |
| 4b | **A small batch: 20 seconds**, finished, two camera positions | `check.py lines`, `check.py film`, `glitch2.py`; Claude looks at the frames on both sides of every cut | `look` with question 5 (every glitch in A) → **Kyle sees it before anything else is made** (his rule, 2 Jan) |
| 5 | **One minute**, finished | `check.py lines`, `check.py film`, `glitch2.py` = no hand, arm or head exchanged in one frame | `look` against a minute of Episode 2 → **Kyle 2** |
| 6 | **The rest, two minutes at a time** | the same for every piece, and `cut_log.py` = nobody changes pose or side while the picture cuts | `hands` for new poses; `cuts`: both sides of every cut on sheets (`cuts_sheet.py`) |
| 7 | **The whole film** | `check.py lines`, `check.py film` | `film`, cold, whole → **Kyle 3** |

## Do
- **Somebody does something in every twenty seconds** (2 Jan, batch 1): walks in, steps back, sits, hands over, bites, writes. Planned in the scene before the voices. Whoever only listens leans, looks, shifts. Steps: `pace.js`.
- **Timing is a gate of its own** (2 Jan: Kyle stopped batch 1 with "the timing is off"; the look check had been told to leave the sound alone). `python3 check.py timing KEYS`: the middle pause at most .85 s, three out of four under 1.6 s, somebody speaks at least 48% of the time (Episodes 1 and 2: .76 and .52 s, 51 and 56%). Then ChatGPT with `gpt/prompts/timing.txt`, which measures every pause, movement and sound. A longer pause needs something to look at. Words, movements and sounds read one file of times (`p1time.json`).
- **The look check is always asked twice, in both orders, in two fresh chats,** with neutral file names (`docs/look/`). ChatGPT called the first film cheaper three times out of three, whichever it was.
- **Story:** one question, asked in the first minute. Told in order. One main place. Ten places at most, four new ones at most after the answer.
- **Every scene ends by sending us to the next one:** "You won't find either." Next scene: they look for it. This is what Episode 2 does best.
- **Say every turn out loud:** every yes, every deal, every "we're going there", every "seven weeks later". A line that needs explaining gets more words, not fewer.
- **Let people talk past each other.** They dodge, mishear, get embarrassed. Nobody asks a question only so that somebody can teach.
- **Two people who talk are both in the picture.** Shots last four to five seconds on average.
- **Nothing happens during a cut.** Who sits still sits in the next picture, who holds something still holds it, on the same side, in the same coat. To sit down, hand over, turn, put away: film it, or look at somebody else for a second or more first. This is where most of "it skips moments" came from.
- **Show the whole action:** reach, take, hold, put down. Hands meet when a thing changes hands. What the story hangs on (a handshake, a yes) gets its own second.
- **Everybody in the picture is doing something.**
- **Places:** bold rough ink lines as thick as the people's, flat muted colours, a few big marks of age, one clear light, something close, something far. Two camera heights for each place. Order them with the finished frames `film-a`, `film-b`, `film-c`.
- **People:** traced from whole drawings. A turn or a new arm comes over several frames.
- **Sound:** real rooms, real steps, or silence. **Every effect is a recording, never built from noise** (2 Jan, Kyle: "the sound effects aren't great"). Put five to ten recordings for each sound on one numbered reel (`sfxlib/build_reel.py`, all CC0), ChatGPT listens and names the best, `sfxlib/take.py` cuts them out. Claude can't hear: no sound goes in that nobody has listened to.
- **The mirror test for every new arm** (2 Jan, Kyle: "his arm is weird when he spits and shakes"). Before a drawing is traced: would your own arm go there, and would you hold it like that? If not, order it again. **What ChatGPT says about how a hand or an arm is drawn is never repaired by moving it: the drawing goes back.** It had written "sharp bend at the wrist" and "elbows straight", and both went to Kyle anyway.
- **ChatGPT has a weekly limit, and it is Kyle's own plan** (2 Jan: used up until 8 January by about ten film checks and a dozen drawings in one day). Two film checks for a batch at most, everything in one request; what Claude can see in the pictures is repaired before asking, not after.
- **People who touch stand close,** elbows bent at their sides.
- **Five questions for every line** (Kyle, 2 Jan, 9:35 pm, on Mate's "Is it clean?" and Des's "No.": "subtle things aren't quite said right"). Answered in writing, looking at the picture, in the episode's `lines.json`:
  1. Would this character say it right now, in these words?
  2. Is it clear what "it", "that" or "this" means? Write down everything else it could be: that list has to be empty.
  3. Does it answer or push against the line before?
  4. Does someone react to it?
  5. Is it in the approved script? If not, it goes through the script check first. An old recording lying ready is no reason.
  `python3 check.py lines script:8 SCRIPT.md lines.json` for a scene **before it is recorded**, `check.py lines P2 ...` for what is really spoken in a film, **before Kyle gets it**. A line that fails 1 to 4 is written again or goes; changing one word is not a repair.

## Don't
- No bright green, no candy colours, no empty lawn or wall, no "simple shapes, no texture". No painted texture behind drawn people either.
- No row of people with hanging arms. No same camera height all the time. No slow zoom, no pulsing faces.
- No drawing swapped for another in one frame. No pose bent out of a drawing that doesn't have it.
- Nothing floats, rises by itself, changes hands or appears by itself. Nobody stands in or through things.
- No whispering, no ticking clocks, no loose footsteps.
- No lesson voice, no joke explained, nothing for small children.
- No score out of ten, ever. No "fixed, looks good" from the one who fixed it.
- No new rule without a check that tests it. No limit moved to let a film through.
- No whole episode in one day.

## The test of the system (1 Jan, 10:30 pm)
It should like Episodes 1 and 2, which Kyle likes, and stop Episodes 3 and 4. The limits for the look were taken FROM Episodes 1 and 2, so those two passing proves nothing; that it stops 3 and 4 does.
| Check | Episode 1 | Episode 2 | Episode 3 | Episode 4 |
|---|---|---|---|---|
| Look and movement, 8 measures (`check.py film`) | 8 pass | 8 pass | 7 fail | 8 fail |
| Big one-frame jumps | 3, all meant (`episodes/reasons-ep1.json`) | 1 real one: the policeman appears out of nowhere at 5:45 | 4 | 5 |
| Backgrounds alone (`check.py picture`) | | | | 36 of 39 fail |
| Chat, scripts side by side: easier to follow | easier than 4 | easier than 4 | | harder than 1 and 2 |
| Chat, film cold: childish? | | no | | yes |
| Chat, every pose once (`hands`) | | | | 33 of 117 flagged, 10 of them "certain" |
| Chat, both sides of every cut (`cuts`), first half | | | | 32 of 98 certain, 22 likely |
| People in another pose after a cut (`cut_log.py`) | can't be measured, people built another way | same | | 26 in 175 cuts, and 4 changed sides |

**Thrown out, because they could not tell a liked film from a rejected one:**
- Any number ChatGPT counts. Film, cold: lost 10 and 8, skipped actions 28 and 28, glitches 12 and 9 (Episode 2 and Episode 4). Its LIST is worth a lot, its count nothing. Same for the words check that said "107 lines", then "3 lines".
- Every score out of ten (8.5, 8, 8.6).
- The last word of "MOVEMENT = good or off" (2 Jan). Thirteen seconds of Episode 2, which Kyle likes, got TIMING = off and MOVEMENT = off from the same question. Keep the question for its LIST with times (it found a boy who stood up during a cut, a hand that flipped, a body that jumped): repair everything marked "a viewer of 14 would see it", then stop.
- "Is the reason for the next scene said aloud?" Filled in blind by a helper: not said in 5 of 11, 7 of 13 and 6 of 15 scene changes for Episodes 1, 2 and 4. It stays as a form, not as a gate.

**What is still weak:** the new Episode 4 script (v11) beat Episode 2 both times, in both orders: easier to follow, and the one Chat would hear to the end. But both times Episode 2 sounded more like real people. And Episode 2 is not clean either: Chat found 28 skipped actions there too. The new rules are stricter than the films they come from.

**All mistakes, with pictures, cause and rule: `mistakes/library.py`** (run it after every change; it makes the page Kyle reads and `mistakes/checker.txt`, which goes into every request to ChatGPT that looks at pictures or film). A mistake goes in on the day it is found, whoever finds it.

## Every kind of mistake Kyle has had to find, and who finds it now
| Kyle found | Now found by |
|---|---|
| Hands backwards, both hands the same, hand not holding, hand in the phone, elbows, wrong thumbs | `hands_sheet.py` + Chat `hands`, before anything moves |
| "We just jump between moments", "drawings skip moments" | `cut_log.py`, Chat `cuts`, Chat `film` |
| Jumpy, drawing to drawing, head or hat flips | `gl_log.js` + `glitch2.py`, every frame |
| Somebody appears, vanishes, things change between two shots | `glitch.py`, `cuts_sheet.py` |
| Feet slide, walking through the ground, legs in the slab | `glitch2.py` (slides), `anatomy.js`, Chat `film` |
| Mower floats, sandwich rises, hand print next to the trousers, things held wrongly | `cuts_sheet.py`, Chat `film`. **Weak spot:** no program measures it yet |
| Eyes crossed or looking past somebody | Chat `hands`. **Weak spot:** only one picture of every pose is looked at |
| Backgrounds terrible, flat, like pictures, don't fit the people | `check.py picture` and `film`, Chat `look` |
| Zooms, face pulses, nothing moves, flat scenes | `check.py film` (still seconds, shot length), Chat `look` |
| Too quick cuts, only one of two speakers in the picture | `check.py film` (shot length); who is in the picture: Claude, on the cut sheets |
| Confusing lines, skipped moments, lines out of nowhere | `check.py script`, Chat `words-ab` and `film` |
| Childish | Chat `look` and `film` |
| An arm folded back, arms stretched stiff | the mirror test, Claude, at full size, before tracing. **Weak spot:** by eye only |
| Effects that sound made by a computer | the numbered reel, ChatGPT chooses by ear |
| Small lines that aren't quite right, "it" that could be three things, a line nobody reacts to | `check.py lines`, the five questions. **Weak spot:** the program knows that they were answered, not that the answers are true; ChatGPT called "Is that clean?" good (2 Jan) |
| Lines that aren't in the approved script | `check.py lines`, word for word, scene by scene |
| Echo, distant voices, whispering, clocks and steps | recording check, Chat with the sound. **Weak spot:** Chat hears less well than Kyle |
| Jokes that don't land | nobody can measure this. Chat says which fell flat; Kyle decides |

## The commands
`python3 check.py film FILM.mp4 [REASONS.json]` · `check.py picture PICTURES` · `check.py script SCRIPT.md` · `check.py lines PIECE SCRIPT.md LINES.json` · `hands_sheet.py FILM OUT OFFSETS.json LOGS` · `cuts_sheet.py FILM OUT` · `node gl_log.js LOG.json sN1 ...` then `glitch2.py EVENTS.json LOG.json`. All in `moving-cast/`. REASONS.json lists the times of jumps that are meant (a light goes out, a card fades), each looked at by eye.
