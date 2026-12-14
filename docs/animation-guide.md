# Des & Mate animation guide (v1.1, 15 Dec 2026)

How a shot gets to the bar before Kyle sees it. The bar is **Rick and Morty**: not the drawing style, the craft —
every frame is staged on purpose, characters sit in their world, something is always alive, and the world remembers
what happened to it. Read with `docs/pipeline-v2.md` (how to build) and `docs/character-bible.md` (who they are).
Status: *Proposed by Claude from the 14 Dec pilot review; Kyle to confirm or change.*

## 1. The ten checks (every shot must pass all ten)
1. **Staged on purpose.** The eyes of whoever matters sit in the top third of the frame, with their face fully in
   shot. Nothing important is cut by the frame edge or hidden behind a prop by accident.
2. **The world remembers.** If something happened (a crash, a hole, a broken stake, a dropped torch), every later
   shot of that place shows it. A wide shot and a close-up of the same place must agree.
3. **Props stay put.** What a character holds in one shot they hold in the next, unless we see it put down.
4. **Eyelines agree.** Des faces screen-right and Mate faces screen-left for a whole scene (don't cross the line),
   and each looks at where the other actually is, including height.
5. **No dead holds.** No character holds one unchanged drawing for more than 2 seconds. Something changes: a blink,
   an eye dart, a weight shift, a nod, a leaf perk. The listener reacts too.
6. **Moves have a start, a middle and an end.** Anticipation (a small move the other way), the action, then an
   overshoot and settle. Nothing slides in at constant speed or pops on between frames.
7. **Sits in the light.** Contact shadow under the feet; a rim of light on the side facing the lamp or torch; warm
   near the porch light, cool in moonlight; outline weight matches the other characters.
8. **The plate is alive.** At least two living things in every background (smoke, moths at the lamp, stars
   twinkling, a flicker of light), and the background reacts to events (dirt flies, dust hangs, the camera shakes).
9. **Reads at phone size.** Shrink the frame to 400 px wide: you can still tell who is talking and how they feel.
   A mouth under ~3% of frame width doesn't count; go closer or act it with the body.
10. **Sound matches picture.** Every visible event has a sound, lines overlap naturally (one take), and the mix is
    one room at -16 LUFS.

## 2. Staging and cutting
- **Shot sizes.** Wide to show where we are (once, early, and again when geography changes). Medium for action.
  Close-up for the line that matters and for reactions. Dialogue lives in mediums and close-ups.
- **Never cut between two similar framings of the same character** (it reads as a glitch). Change size clearly or
  cut to the other character.
- **Cut on a change**: a look, a move, the start of a line. Let reactions breathe for 8-12 frames before the cut.
- **Shot length** 2-5 s for dialogue. One idea per shot.
- **Camera:** a slow push of 3-6% on every shot (never perfectly still). Shake only on impacts. No pans across a
  flat plate unless it has layers.
- **Two-shots:** the near character is bigger, a little darker and softer; the far one carries the light.
- **Matched close-ups.** When two characters talk, their close-ups mirror each other: same size, opposite sides,
  looking into the space between them, each over the plate that is really behind them where they stand.
- **A close-up is the same placement as the wider shot.** Keep the actor's `feet` and `height` from the wider shot
  and change only `region`; never move them to a different plate for a close-up.
- **If a move can't be drawn yet, cover it**: cut away to the other character and let sound carry it.
- **Keep a map.** Each set has one plan of where things are (for the pilot yard: house and door left, veggie bed
  centre-left by the fence, hoist centre, shed right; the crater is in the veggie bed).

## 3. Acting
- **Des:** unhurried. Small moves, long looks. He thinks before he talks (eyes up or narrowed, then the line), nods
  once when he's decided. Never frantic. Always warm.
- **Mate:** no mouth (canon). She talks with her eyes, leaves and blossoms and her whole stem: a quick rock and
  stretch on stressed words, wide eyes for surprise, eyes down when writing, leaves perk when keen and droop when
  confused, blossoms open when happy. Fast, precise, over-keen.
- **Blinks:** on a change of thought, at the end of a line, and when the eyes change direction. Not on a timer.
- **Lip sync (Des and humans):** shapes held for 2 frames, arriving 1 frame before the sound. Closed mouth on
  silences. A few clear shapes beat many mushy ones.
- **Listening is acting.** Whoever isn't talking still blinks, shifts and reacts on the key word.

## 4. Sitting characters in the world
Done in code, set per actor in the scene file: `grade` (warm/cool side light), `rim` (edge light towards the
source), contact shadow, `occluder` (things in front of them), kit `outline` (line weight match), and background
`soften` on close shots. A character lit by nothing, casting nothing, in front of everything, is a sticker.

## 5. Drawings (kits)
- One approved master per pose. Every other drawing is an **exact edit of the master** that changes one thing.
  Always edit the master, never an earlier edit.
- Run `python3 pipeline/check_kits.py` on every new drawing. Redo anything shifted more than 1 px.
- A part must be big enough to read: if the change is under ~2.5% of the drawing's width it will vanish on screen.
- Whole-body redraws drift; use them only for short hero moments (a jump, a fall), 2-6 frames.
- When a set changes (the crash), paint the change into **every** plate that shows that place.

## 6. Building a shot (order of work)
1. Read the script line and decide the one idea of the shot. Pick the size and who we're on.
2. Frame it: set `region` so check 1 passes. Make a still.
3. Place the actors on the set's map; check eyelines and props against the shots either side.
4. Block the acting on the line: where does the thought change? Put the eye change, nod or rock there.
5. Add light, shadow, rim and the living plate elements. Add sound for every visible event.
6. Contact sheet (`--contact`), fix, then the review below.

## 7. Review before Kyle sees anything
A fresh reviewer (an agent that hasn't seen the build) watches frames at 4 per second with this guide's ten checks,
scores the scene out of 10 against the Rick and Morty bar, and lists each failure as **code**, **new drawing** or
**new plate**. Fix, re-render, review again. Kyle sees it when it scores 7 or more, or when what's left needs his
call (a design choice, a new job for ChatGPT, money).
