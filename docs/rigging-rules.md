# Rigging rules: how a drawn person becomes a moving one

> Why this exists: on 29 Dec 2026 Kyle sent 40 screenshots of broken arms, hands and legs from Episodes 1 and 2 ("the main problems are just the character rigging").
> The drawings were fine. We had bent a few hanging arms into every other pose. **Read this before building or moving anybody.**

## The one rule
**If a pose was never drawn, nobody gets bent into it.** Find the drawing, or get it drawn. A drawn arm may only move a little way from how it was drawn.

## Order of work, every time
1. **Look for a drawing of the pose first:** `masters/ep1`, `masters/ep2` (Kyle's approved set). Lizzie holding the kettle, Snow with his palm out, Whitehead sitting, Des with the kettle and the mug, Semmelweis with open palms were all there and not used.
2. **Trace the whole arm, shoulder to fingertips, with the thing it holds,** from that one drawing. Never a hand on somebody else's forearm, never a sleeve made of a tube.
3. **No drawing? Put it on the wanted list** (bottom of this page) and stage the shot so it isn't needed. Whole person each time, from the approved drawing; never loose arms.
4. **Pass the test page, then the checker, then your own eyes at full size,** before the person goes into a scene.

## Limits (checked by `node anatomy.js <scene>`)
| | furthest from the drawing |
|---|---|
| shoulder turn | 38 degrees |
| elbow bend | 48 degrees |
| wrist turn | 38 degrees |
| shoulder moved sideways | 26 units (about a finger) |
| hand sent somewhere it can't reach | never |
| knees when standing still | as drawn: straight |
Closer is better: under 20 looks drawn. If you need more, you need another drawing.

## What a body must always have
- **Shoulders:** the sleeve grows out of the coat. No black line across the shoulder, no blob on the chest, no gap. A flap of coat goes over the top of the sleeve (see `shN`, `shF` in `build_semm7.py`).
- **Far arm:** when it lifts, its shoulder and upper sleeve show. It never comes out of the middle of the chest.
- **Both arms, all the way to the fingers,** or clearly behind something. Never a cuff with nothing in it.
- **Hands:** thumb on the right side (near arm hanging: thumb forward). Hanging hands are loose, never pointing. A hand that holds something is traced together with that thing: fingers round it, thumb the other side.
- **Two people touching** (holding a wrist, helping a father through a door): one drawing with both in it.
- **Legs:** straight when standing, both feet flat, near foot lower on the page than the far one (`J.ny`). Cloth keeps its stripes and folds above and below the knee.
- **Proportions come from one full-body drawing.** Don't put one drawing's coat on another drawing's legs.

## What a second pair of eyes found on 30 Dec (check for these every time)
The body checker measures angles. It can't see a torn drawing. Every one of these passed the checker and was still wrong:
- **A sleeve cut off where something stood in front of it in the drawing.** Look for a flat patch with a straight edge and no outline. Redraw the hidden edge when tracing (`lines=` and `paint=` in `build_semm7c.py`).
- **A sleeve drawn for a hanging arm, used on a lifted one:** it thins to a thread at the shoulder. The upper sleeve has to be round and as wide as the coat (see `UP` in `people/chair.js`, `raised` in `people/navvy.js`).
- **A straight tube for a sleeve in close shots.** Use `sleeve.js`: wavy edges, folds, a dark underside.
- **An open hand in front of a tool,** or a glass standing on a fist. Fingers go round it: thing behind the fingers, in front of the palm.
- **A fist with the thumb up** reads as "thumbs up", whatever he is really doing.
- **Hands left up after their job is done** (knocking on an open door, a palm on a door that has gone). Drop them.
- **Going backwards** because the next shot has him walking away. Let him stand; cut to the walk.
So: when a scene is finished, somebody who didn't make it goes through the whole film at one picture every 0.7 seconds, big enough to see fingers, and lists what's wrong.

## What Kyle found on 30 Dec, morning (check for these first)
- **Two right hands.** Semmelweis's far arm was a copy of the near one, so both hands faced the same way. The far hand is always the other hand, traced from its own drawing (thumb towards the body). A copied or flipped-back near arm is never used.
- **An object cutting through a hand.** The phone was drawn over the whole hand. Fingers behind it, ball of the thumb and palm in front of it, as in the drawing (`build_jaybackd.py`).
- **Elbows folded across the chest.** Washing was two loose hands on bent arms. Both arms are now the two drawn ones from the full figure (`semmwash.js`): elbows out, chest clear. The body leans to bring the hands to the water; the arms only rub.
- **Legs bent into sitting.** They were bent from the standing drawings. Jayden HAS a sitting drawing (`ep1/crew/jayden-sit.png`, a notebook on his lap) and Des a crouching one (`des-day-crouch.png`); neither was used. Mate has none. They stand until all three are traced from sitting drawings. **Look through `masters/` before saying a pose was never drawn.**
- **People drawn only down to a table's edge used without the table.** They look stuck in whatever is behind them. Give them a lower body (`men()` in `sL13.js` uses the drawn frock coat, trousers and boots) and let the feet show.
- **Somebody walking right across somebody else.** Start the shot with him already past, or move the other person out of the way.
- **After breathing and swaying are added, put joined hands together again** (`p.arms()` in `s5.js`), or they slide apart.

## Walking
Use `gait.js` (`walk(...)`, then `W.dress(p,t)`): heel lands, body sinks, rises over the straight leg, the other foot passes high, heel peels off, arms swing against the legs, the coat is pushed by the knees. Measured from the drawn cycle in `public/motion-ib/semmelweis/walk`. A step is at most 0.7 of a leg and at least 0.36 s; if he has to cover more ground, start him closer or cut. Never slide anyone.

## Cuts between two pictures of the same people
A cut has to change the picture or it looks like a mistake. **Same people in both shots: at least a third bigger or smaller, or a clearly different set of people, or don't cut.** An object changing hands is hidden by a real change of size, never by a small one. Nobody half in the edge of a close shot (a stray hand or half a face): leave them out of it. Check: `python3 weakcut.py FILE` (single big differences marked WEAK are the ones to look at; runs of small ones are only movement).

## The final render is not the test picture (30 Dec)
Before a render, `smooth.js` softens every sudden hand change over three frames each side. The test pictures didn't have it, so its faults were only in the film: the chairman's glass torn in two at the table edge, Semmelweis's elbow flipping up, the nurse sinking for five frames after a cut. Now:
- `node sN.js sheet` shows exactly what the render shows (`FIX=0` turns it off). `node fixlog.js KEY` lists every place it touches.
- It never turns an upper arm more than 16 degrees or a forearm more than 24. A change of size over 3 per cent counts as a cut.
- Somebody drawn in two passes (above and below a table edge, a hand in front of a basin) gets the same smoothed pose in both.
- A hand that is ON something says so (`on:1` in the arm, or a target `w`), and is left alone.
## Taking hold of something
- The thing keeps its place and angle until the hand has it. The hand arrives open, under or behind it; the fingers close; then it moves. No hop between "on the table" and "in the hand" (`gripAt`, `breadAt` in `s12.js`; `chair.hold` in `sL7.js`).
- While a hand closes round a glass the glass is drawn between palm and fingers already, not in front of the whole hand.
- A new drawing under an old arm name breaks every reach aimed at the old fingertips (Jayden's paper, 2:50). Give a new drawing a new name, or measure its fingertips again.
- Something that falls or changes hands is drawn on every frame in between.
- Going from sitting to standing across a cut: start the new shot without him and let him walk in.

## Changing from one drawn arm to another
Swap while the arm is moving fast, when both are within the limits and the hand is in nearly the same place. Better still: swap behind a body, or on a cut.

## Who is the model
Semmelweis (`people/semm.js`, `build_semm7.py`, `build_semm7b.py`, `test-semm.js`). Everyone else gets the same treatment.

## Wanted list (poses we don't have)
**30 Dec 2026: every pose below has now been drawn** (45 pictures, Kyle's Gemini, all right first time) and is in `masters/`. `docs/pose-jobs.md` says which file is which and `docs/decision-log.md` where each one is used. The list stays as a record of what was missing; add new ones at the end.
Ready-to-paste prompts, one line per picture: `pose-jobs.md`.
Kept up to date by whoever hits the gap. Gemini first, ChatGPT if Gemini misses; always give it the approved drawing and ask for the same person, same line, plain white behind.

- **Blond student (Ep 1, scene 7, 14.6–15.4 and 29.7–30.7): sniffing his own hands,** both hands near his nose, sleeves down once and rolled up once. Give: `vienna/student1.png`. Until then he raises his palms as drawn and bends his head to them.
- **Anna and Semmelweis (Ep 1, scene 8, 40.6–49): she holds his hand to her nose,** child on her other arm, his far shoulder and whole sleeve showing, one hand simply lying in the other. Give: `depth/annasmell.png` (its hands are knotted and his arm starts under the lapel) and `vienna/semm-wash.png`. Until then: his open palm on hers.
- **Hervieux handing Pasteur the chalk (Ep 1, scene 11, 10–11.3), both men in one drawing.** Give: `depth/paris2.png`. Until then: Hervieux's drawn chalk arm to Pasteur's drawn open palm.
- **Pasteur and Hervieux with the far arm hanging (Ep 1, scene 11).** Give: `depth/paris2.png`. Until then: the blond student's far arm, dyed.
- **The old nurse standing with her hands folded in front of her (Ep 1, scene 1, 65–84).** Give: `vienna/nurse.png`.
- **Doctor Snow holding Des's wrist to feel his pulse (Ep 2, scene 6, 0–14.4), both in one drawing:** Des in the armchair, mug in his other hand. Give: `ep1/crew/des-day-crouch.png` and `ep2/people/snow.png`. Until then: they don't touch; Snow's drawn open palm, Des's hand on his knee.
- **Doctor Snow reaching up to mark the map on the wall (Ep 2, scene 3, 0–6),** pencil in his near hand, whole sleeve showing. Give: `ep2/people/snow.png`. Until then: he stands beside the map with his drawn notebook and pencil.
- **Whitehead pointing with one hand / counting on his fingers (Ep 2, scene 4, 18–26).** Give: `ep2/people/white.png`. Until then: his drawn list or his hanging arms.
- **Old Whitehead hanging the portrait with both hands (Ep 2, scene 13, 40–45),** grey hair, picture frame between his hands. Give: `ep2/people/white.png`. Until then: he holds it by the edge with one drawn hand (`frame`), cut, and it is on the wall.
- **The chairman pouring from the jug, and the chairman drinking (Ep 2, scene 7, 0–2.3, 13.5–19 and 46–48),** sitting at the table. Give: `ep2/people/chair.png` and `ep2/people/officials.png`. Until then: the glass is already full, and he holds it (`grip`) without lifting it to his mouth.
- **Whitehead and Snow half-way down to the kerb (Ep 2, scene 12, 33.3–34.6 and 39–40).** Give: `ep2/people/white-sit.png`, `ep2/people/snow-sit.png`. Until then: cut from standing to sitting.
- **Lizzie helping her father through the door (Ep 2, scene 8, 18.8–21.7), both in ONE drawing:** (a) from the front, his arm over her shoulders, her arm round him, his other hand on his stomach; (b) the same from behind, going up a step. Give: `ep2/people/cop.png` + `lizzie.png`, and `cop-back.png` + `lizzie-back.png`. Until then: she walks close in front of him holding his hand, both arms as drawn.
- **PC Lewis leaning on the wall with one hand on his stomach (Ep 2, scene 8, 12–16.5).** Give: `ep2/people/cop.png`. Until then: both arms hanging, bent forward, head down.
- **PC Lewis from the front holding a crowd back with one arm out (Ep 2, scene 8, 0–7.3).** Give: `ep2/people/cop.png`. Until then: `copback`, who is drawn with his arm out.
- **Lizzie working the pump handle (Ep 2, scene 2, 78–80.6), and Lizzie with one hand reaching for the kettle (Ep 2, scenes 6 and 11).** Give: `ep2/people/lizzie.png` and `lizzie-kettle.png` (not `lizzie-kettle2.png` or `lizzie-out.png`: those are patched copies). Until then: from behind with both drawn arms forward (`lizback`, hold `grip`); the kettle changes hands on a cut.
- **Mr Eley bending down to put the bottle on the step, and Mr Eley with both arms hanging (Ep 2, scene 5, 40–43).** Give: `ep2/people/eley.png`. Until then: he doesn't bend; his hanging far arm is his near one mirrored.
- **The London workman: arms hanging; laying a brick; one fist on a pump handle; waving his hat (Ep 2, scenes 9, 12, 13).** Give: `ep2/people/workman.png`. Until then: his drawn crowbar pose, the brewer's hanging arms and the old man's raised arm in his colours.
- **Mrs Lewis's neighbour clapping (Ep 2, scene 13, 9–12).** Give: `ep2/people/mum.png`. Until then: one hand on her shawl.
- **A brewer bending to roll a barrel, one stirring a tub with a pole, one laughing with a hand on his belly (Ep 2, scene 4).** Give: `ep2/people/brewer.png`. Until then: standing with the mug, or his drawn fist on the pole.
- **Des with both arms hanging, and Des with his near arm working (Ep 1, scenes 5, 7, 12; Ep 2, scenes 5, 8, 14):** (a) both arms hanging; (b) near thumb pointing back over his shoulder; (c) near hand raised, palm out. Give: `ep1/crew/des-day.png`. Until then: (a) and (c) are his other arm turned over (`hang`, `upN`); (b) isn't drawn: both arms hang and he nods at the door with his head and eyes (Ep 1, scene 7, 36-42).
- **Des lifting and tipping the kettle, and Des taking his hat off with one hand (Ep 2, scenes 1, 5, 11, 14).** Give: `ep2/people/des-kettle.png`, `ep1/crew/des-day.png`. Until then: `kettle` as drawn, held low, turned no more than the limits.
- **Jayden looking through his curled hand like a telescope (Ep 1, scene 3, 45.4-46.4), and Jayden pinching something between finger and thumb (scene 3, 40-44).** Give: `ep1/crew/jayden-point.png`. Until then: both hands turned out (`spreadN` + `spread`) for the microscope; the pinch is the old hand on his drawn arm.
- **Jayden holding the breathing mask to his face (Ep 2, scene 7).** Give: `ep1/fit/jay-mask.png` and the mask. Until then: arms folded (`foldN` + `foldF`), or his hand at his collar (`mask`).
- **Mate with both arms hanging, nothing in her hands (both episodes, walking).** Her near arm hanging IS drawn, in `ep2/people/mate-glass.png` (not traced yet); only the far one is missing. Give: `ep1/crew/mate.png`. Until then: she carries her pencil (`armF`) or holds the notebook to her chest (`hug`).
- **Lizzie picking her full jug up from the basin (Ep 2, scene 2, 80.6-82).** Give: `ep2/people/lizzie-jug.png`. Until then: we are close on Doctor Snow, and on the cut she has it in her arms.
- **Whitehead with a pencil in his hand over his list (Ep 2, scene 2, 70.7-72.5).** Give: `ep2/people/white-list.png`. Until then: no pencil; he lifts his hand a little towards the list and lets it sink.
- **Des, Jayden and Mate sitting side by side on a log, whole bodies, knees bent, feet flat (Ep 2, scene 14).** Jayden: use `ep1/crew/jayden-sit.png`. Des and Mate: still to draw (give `des-day-crouch.png` and `mate.png`). Until then: they stand and wait.

## Leaving a shot, and far-apart poses (30 Dec)
- Anyone drawn "until time X" must be drawn until a cut, never until a round number: use the shot's own end (`C4`), not `9`.
- If `meet()` in `semmacts.js` says two arm poses are more than about 150 apart, go through a drawn pose between them (open hand, then `ring`, then `neck`). One change alone will jump.
- When one thing passes in front of another, keep the same order on every frame of the hand-over.

## Tall films (Shorts), 30 Dec
- Never crop the wide film. `tall.js` draws the scene again with a new camera for every shot. At size 1.8 the whole height of a set (0 to 1067) fills the screen and about 600 units across, which holds two people talking.
- The floor is in the picture, so everyone needs whole legs, hands and shoes. Check seated and kneeling people first.
- Words go in the empty space above heads, never low down, where the phone app puts its own buttons and text.
- Camera changes must land on the scene's own cuts to the frame (`snap()` in `shorts.js` does it) and scene times must be whole frames. Run `shortcheck.py` on the finished file: it lists any picture that lasts one to three frames.
- Flashes and fades drawn as a 1920x1080 box are stretched to the tall picture by `tall.js`.
- Cutting a Short from an episode: one question, held to the end. Take out anything that explains the show instead of the story, and any voice whose owner has not been seen. The end card asks what the viewer still does not know.
- Look at every close-up at full size at least once: the cut beside the finger got through sixteen reviews of the wide film.

## The Episode 3 way: twin drawings (31 Dec). Use this for every new person and pose
Worked out on "The back step" (`moving-cast/sM9.js`, `people/marysit.js`, `people/craigsit.js`, `build_marysit.py`, `build_craigsit.py`). It is the quickest way so far and the first where nothing looks bent.
- **Order twins.** For everything a person does in one shot, ask for the first drawing, then in the same chat: "change ONE thing and keep everything else exactly as it is: same size, same position on the page, same head, body, feet, colours and outlines. The change: ...". Head down and head up. Paw on the step and paw at the mouth. Because the rest is identical, the parts of one drawing fit the other to the pixel (check with a 50/50 overlay; if ChatGPT moved it a little, `cv2.estimateAffinePartial2D` on SIFT matches puts it back, see `craig-mouth-warp.npy`).
- **Cut along the drawn lines** with `ft.py`: `a.part(outline, colours)`. Let the outline run 8 to 10 units OUTSIDE the drawn line where the line should come along, and through the middle of plain colour where a part is cut off. `allin=True` only for parts with an open side. Paint first (`a.paint`) what was hidden behind an arm or a chin, and never let that paint cross the outside line: it shows as a pale fringe.
- **Live, never traced:** eyes (whites traced, pupils, lids and rims drawn by `S.eye`), brows as parts of their own, the mouth (`mouth()` when open, a smooth line `sp([...])` when shut), peas, steam, anything held that changes.
- **Changing from one drawing to the other:** both are moved towards each other first (the going one turns half the way, the coming one starts there), the change falls in the middle of the movement, on a blink for a head, at full speed for an arm. An arm's in-between angles that look wrong are skipped, never shown (`mp()` in `craigsit.js`). Slow is better than fast: 0.7 to 0.85 s for a paw to the mouth.
- **A place is drawn twice**, wide and close, in the same chat, "outlines the same thickness". Never blow the wide one up: its lines get fat. Close people then sit at 0.45 to 0.6 of their drawing's size, with the camera at 1.2 to 1.6.
- **Check** at full size round every place where two parts meet: collar, shoulder, waist beside an arm, wrist, elbow while it is bent. Then every second frame of every movement.

- **A hand that carries something stays level.** When a drawing with an open hand is bent far from how it was drawn, turn the hand back at the wrist (`h` in `limb`) so its angle goes smoothly from one drawing to the next (Craig's paw, 31 Dec).
- **Anything stiff in a hand (fork, peach, spoon) belongs to one stiff piece with the hand** (`w:1`), and the sleeve is its own piece over it (`w:0`). Otherwise the bend at the elbow stretches it.
- **Eating:** mouth opens while the hand comes across, stays open until the hand covers it, shuts under the hand, chewing starts as the hand leaves.
- **A change no movement explains goes on a cut**, never in the middle of a shot.

## Added 31 Dec 2026 (from Episode 3's last check)
- A thing that changes hands: both hands are at the same spot in the frame where it changes (`arm:{F:{x,y},N:{x,y}}`, see Mary's peach in `sM2.js`).
- A thing somebody holds before a cut is in their hands or in sight after it.
- A hand that signs a number shows the number that is said.
- When a gesture ends, go to a pose with a relaxed hand; lowering the arm alone leaves the wrist bent.

## What ChatGPT found in Episode 4's first two cuts (1 Jan 2027): check these before a scene goes out
Both halves got 8 and 8.3 although every drawing was good. Nearly every fault was one of these, so go through the list with the finished scene, cut by cut:

1. **Show the action, don't cut to its result.** Somebody has a biscuit, a form, a mug, a hat: we must have seen it given, taken out, picked up, or it must have lain there before. Last frame before a cut and first frame after it side by side: same things in the same hands, same sleeve, same side of the picture.
2. **Who was in the background stays in the background.** Write down for every shot who stands where; nobody vanishes from a gap, nobody changes sides.
3. **A talk of more than 8 seconds needs something to happen:** hands come down, somebody turns round, one real close picture, or a picture of what is being told (Mate's notebook cuckoo). Two cuts in a row with the same two people at nearly the same size are one shot too many.
4. **A pose held for one line must not stay for the next** (raised fist, folded arms, both hands out).
5. **Contact is contact.** Knife and arm, hand and arm, finger and pencil: look at a crop at 3 times the size. A gap of two pixels reads as "not touched".
6. **Eyes:** the talked-to person's eyes, at his height. Small person: gaze y .8 and the head 3 to 5 degrees down.
7. **Sounds start inside the recording.** `dooropen.mp3` has its creak at .85 s, `knock.mp3` one knock at .80 s: measure, then start there. One knock on the picture, one in the sound.
8. **Falls and sitting down** start from a planted pose: weight, knees, hand, then the drop. Nobody comes in from the top of the picture.
9. **Captions:** the last line of a card stays at least 3 seconds.
10. In `T(...)`/`E.K(...)` the fourth number of a step is damping: 0 swings for seconds (Jayden slid to and fro in the door), leave it out or use `sm`.
11. **Look under everybody who sits.** In the night watch three people sat on air for three cuts, and nobody noticed until the last look: seat, contact, legs of the bench.
12. **A mirrored person swaps his hands.** When somebody turns round on a cut, his hat, knife or paper has to change sides in the picture so that it stays in the same hand of his. Write down "left hand: hat" per scene, not "right of the picture".
