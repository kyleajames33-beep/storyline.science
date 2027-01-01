# How ChatGPT checks an episode (new, 1 Jan 2027)
Kyle, 1 Jan 2027, 7:16 pm, after Episode 4: "We need better criteria for gpt if w can't catch out that crap". The old way gave Episode 4 an 8.6. Why it failed: it was asked about slips (hats, hands, papers) at times we named; it gave scores that only ever went up; it was told what had been fixed; the last cut was seen only as a reel of repairs; nobody asked "can you follow it", "is it as good as the first two", "would you keep watching".

## Rules
1. **Pass or fail. No scores out of 10.** One failed gate = it does not go to Kyle.
2. **A fresh chat for every gate, 6.3 Astra Pro.** It gets no script, no list of what we fixed, no places to look at, no hint that we like the film.
3. **The whole finished film,** the same file Kyle gets. A reel of repairs never counts.
4. **Compared with something Kyle likes** (Episodes 1 and 2), as A and B, without saying which is newer.
5. Claude watches too, and answers the same questions in writing BEFORE reading ChatGPT's answer.
6. **The test of the test:** these gates must fail the Episode 4 of 1 January 2027. If a gate lets it through, the gate is wrong and gets rewritten.

## Gate 1: can a stranger follow it?
Whole film, no script. Retell the story in ten sentences. For every change of place or time: where are we, when, how did we get there, who told us (a line, a caption, nobody)? Every moment you were lost, with time. Every line whose point you didn't get.
**Fail:** the retelling misses or twists a main turn; or more than 2 moments of being lost; or any change of place that only the pictures explain.

## Gate 2: does it look as good as Episodes 1 and 2?
A reel: one minute of an approved episode and one minute of the new one, as A and B. Which looks better drawn, which looks cheaper, and why: backgrounds, light, shadows, faces, bodies, depth?
**Fail:** the new one is called the cheaper one.

## Gate 3: is it alive?
Every shot longer than 2 seconds in which only mouths and eyes move. Every row of people standing side by side with hanging arms. Every cut to nearly the same picture. Backed by our own count (`still.py`): seconds in which less than half a percent of the picture changes.
**Fail:** more than 5 such shots, or more than 18% still seconds (Episode 2 has 18%, Episode 1 has 9%).

## Gate 4: glitches (Kyle, 1 Jan, 7:40 pm: "ani.atio s blunders or glitches ... they are what ets me")
GPT sees about one picture a second, so it can't be the one who finds a jump that lasts one frame. Three checks together:
- **4a. Our own, every frame** (code in `moving-cast/`): `node gl_log.js LOG.json sN1 ...` writes down which drawings every person is made of in every frame; `python3 glitch2.py EVENTS.json LOG.json...` lists every moment one drawing is exchanged for another, a part leaps, a foot slides, somebody appears; `python3 glitch_sheet.py VIDEO EVENTS.json DIR` puts two frames before and one after side by side; `glitch.py` does the same from the finished picture alone, for things that aren't people. Claude looks at every row. The old `snap.py` and "0 hand snaps" are not proof of anything: they only see the whole picture.
- **4b. Every cut:** last frame before and first frame after, side by side: same people, same hands, same things, same places? Who sat down, arrived or put something away while nobody was looking?
- **4c. GPT in pieces of 50 to 60 seconds,** one fresh chat each, asked to go frame by frame: bodies, hands, feet, shadows without a body, overlaps, sizes, things in the wrong hand.
**Fail:** any arm, hand or head that changes its drawing in one frame in plain sight; anything in 4b or 4c that a viewer sees at normal speed.

## Gate 6: does every line make sense? (Kyle, same message: "the dialogue confusions")
Only what a viewer hears, numbered, no stage directions (`gpt/d1.txt` is the pattern), to a fresh chat. For EVERY line: does it follow from the line before? is it clear who or what "it", "he", "that" is? does it lean on something never said? can the joke be got from the words? does something important happen between two lines without anybody saying it? A complete list, not the worst few. **This runs on the script, before any voice is recorded,** and again on the finished film.
**Fail:** any line that is the only carrier of a turn of the story and can't be understood; more than 1 in 20 of the other lines.

## Gate 5: would you keep watching?
Whole film, as a 16-year-old who found it by accident. At which second do you click away, and why? Which jokes made you smile, which fell flat? What was it about, in one line you'd tell a friend?
**Fail:** gone before the end; fewer than 3 jokes that land; no clear line.

## Order
Script: gates 1, 5 and 6 on the text, before any voice. Rough pictures with voices: gates 1 and 5 again. One finished scene: gates 2, 3 and 4, then Kyle. Finished film: all six, then Kyle.

## The test of the test, 1 Jan 2027, 7:20 to 7:40 pm: it works
The same Episode 4 that got 8.6 the old way, same model (6.3 Astra Pro), two fresh chats:
- **Gates 1 and 5, whole film: FAIL.** Lost five times (1:16 why nobody minds he is in 1796; 3:17 the escape and the wheelbarrow; 5:21 seven weeks; 7:02 "home" and then a year later; 9:40 Mate's box). Would have clicked away at 7:07. Most changes of place are told by "picture only". About 50 skipped actions. Jokes: enough worked. Worst: the escape makes no sense; "home" is promised and broken; the shed, the door and the tree arrive unexplained; the deal between the boys can't be seen; the smallpox cut is over in two seconds; cuckoos while a child may be dying; 22 orphans in under 30 seconds. **Keep:** the grown-up James scene, "probably the best scene in the entire video".
- **Gate 2, 50 seconds of Episode 2 (A) against 50 seconds of Episode 4 (B): FAIL.** "A is better drawn, more alive and more effective at telling its story. B looks substantially cheaper." The garden looks "aimed at primary-school children". 30 of 50 seconds are the same two garden views. The stable is the one place that holds up.
- **Gate 3, our own count, still seconds:** Episode 1 9%, Episode 2 18%, Episode 3 39%, Episode 4 32%. Mean shot: 4.5, 4.4, 4.2, 3.2 s. Limit set to 18%.
The tool sees about one picture a second unless asked for single frames: very quick things can look "skipped" that are there. Gate 4 in short pieces is for that.
- **Gate 4a on Episode 4: FAIL.** 118 events; 60 times an arm or hand is exchanged in one frame, 24 times a head flips: one visible jump about every 7 seconds. Hardly any single mistake: it is how all our people are built (two drawings, changed half way). Counted the same way from the picture alone, Episode 1 has 56 such places, Episode 2 96, Episode 4 67: **the fault is in every episode** and was never looked for. Reel of the 40 worst: `send/Episode 4 glitches in slow motion.mp4`.
- **Gate 4b on Episode 4: FAIL.** About 50 skipped actions, found by ChatGPT watching the whole film cold (gate 1).
- **Gate 6 on Episode 4: FAIL.** 107 of 185 lines can't be understood from what is said, 28 lines are missing altogether, among them the boys' yes to their deal and James's yes to the smallpox (`episodes/ep4/chatgpt-dialogue.md`). This would have stopped the script on the morning of 1 January, before a single voice was recorded.
