# The system: how a Des and Mate video gets made (1 Jan 2027, night)
Kyle, 1 Jan, 9:32 pm: "we need to create a formula or systems, I don't want to have to catch out every little mistake, I want you and chat to do that, we need to have guidelines guardrails tips dos donts etc so that we make a system that can make these without requiring me to edit and watch 3 hours per video". **This page replaces every other rule file. Older files are reference only. Proposed by Claude until Kyle says yes.**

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
| 2 | **Script** | `check.py script`: every scene says where, when, who wants what, what changes and why the next one comes, and somebody says it aloud | `words-ab`: next to the script of Episode 2, twice, the second time with A and B swapped. Must be the easier one to follow, or as easy, both times |
| 3 | **Voices** | no hum, no echo, no dull recordings (`recording.md`) | Which voice sounds like another room, whispers, or doesn't answer the line before? |
| 4 | **Drawings**: places and people | `check.py picture` for every background, before it is traced | `hands` on every pose (`hands_sheet.py`), before anybody moves |
| 5 | **One minute**, finished | `check.py film`, `glitch2.py` = no hand, arm or head exchanged in one frame | `look` against a minute of Episode 2 → **Kyle 2** |
| 6 | **The rest, two minutes at a time** | the same for every piece | `hands` for new poses; every cut on a sheet (`cuts_sheet.py`) |
| 7 | **The whole film** | `check.py film` | `film`, cold, whole → **Kyle 3** |

## Do
- **Story:** one question, asked in the first minute. Told in order. One main place. Ten places at most, four new ones at most after the answer.
- **Every scene ends by sending us to the next one:** "You won't find either." Next scene: they look for it. This is what Episode 2 does best.
- **Say every turn out loud:** every yes, every deal, every "we're going there", every "seven weeks later". A line that needs explaining gets more words, not fewer.
- **Let people talk past each other.** They dodge, mishear, get embarrassed. Nobody asks a question only so that somebody can teach.
- **Two people who talk are both in the picture.** Shots last four to five seconds on average.
- **Show the whole action:** reach, take, hold, put down. Hands meet when a thing changes hands.
- **Everybody in the picture is doing something.**
- **Places:** bold rough ink lines as thick as the people's, flat muted colours, a few big marks of age, one clear light, something close, something far. Two camera heights for each place. Order them with the finished frames `film-a`, `film-b`, `film-c`.
- **People:** traced from whole drawings. A turn or a new arm comes over several frames.
- **Sound:** real rooms, real steps, or silence.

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

## The test of the system
It has to pass Episodes 1 and 2, which Kyle likes, and fail Episode 4, which he doesn't. Every check that couldn't tell them apart was thrown out.
| Check | Episode 1 | Episode 2 | Episode 3 | Episode 4 |
|---|---|---|---|---|
@@TABLE@@

## Every kind of mistake Kyle has had to find, and who finds it now
| Kyle found | Now found by |
|---|---|
| Hands backwards, both hands the same, hand not holding, hand in the phone, elbows, wrong thumbs | `hands_sheet.py` + Chat `hands`, before anything moves |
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
| Echo, distant voices, whispering, clocks and steps | recording check, Chat with the sound. **Weak spot:** Chat hears less well than Kyle |
| Jokes that don't land | nobody can measure this. Chat says which fell flat; Kyle decides |

## The commands
`python3 check.py film FILM.mp4 [REASONS.json]` · `check.py picture PICTURES` · `check.py script SCRIPT.md` · `hands_sheet.py FILM OUT OFFSETS.json LOGS` · `cuts_sheet.py FILM OUT` · `node gl_log.js LOG.json sN1 ...` then `glitch2.py EVENTS.json LOG.json`. All in `moving-cast/`. REASONS.json lists the times of jumps that are meant (a light goes out, a card fades), each looked at by eye.
