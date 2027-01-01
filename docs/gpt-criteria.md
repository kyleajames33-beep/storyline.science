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
**Fail:** more than 5 such shots, or more than 15% still seconds.

## Gate 4: are moments missing, is anything broken?
In pieces of 60 to 90 seconds, each in its own chat. Every action whose result we see but not the action itself (sat down, arrived, holding something, gone). Every fault in bodies, hands, feet, things, sizes, overlaps.
**Fail:** any missing action that matters for the story; any fault a viewer sees at normal speed.

## Gate 5: would you keep watching?
Whole film, as a 16-year-old who found it by accident. At which second do you click away, and why? Which jokes made you smile, which fell flat? What was it about, in one line you'd tell a friend?
**Fail:** gone before the end; fewer than 3 jokes that land; no clear line.

## Order
Script: gates 1 and 5 on the text, before any voice. Rough pictures with voices: gates 1 and 5 again. One finished scene: gates 2, 3 and 4, then Kyle. Finished film: all five, then Kyle.
