# Building the scenes of Episode 4 (Claude, 1 Jan 2027)

The standard is scene 4: `/home/claude/w/kit/sN4.js` (code) and `/home/claude/w/ep4v/N4.mp4` (picture). Kyle: "Yep" (2:59 pm); ChatGPT: 9 out of 10, LOCK. Read `sN4.js` from top to bottom before you start; build the same way.

## What you get
- **Timing and words are locked.** `cd /home/claude/w/ep4d && python3 -c "import plan4;print(plan4.plan('S5'))"` gives lines (who, start, text), beats (what happens when nobody talks), rough pictures, length. Lips come by themselves from `lips/talk.json` (key `J5`) through `E.cast('J5',{...})`.
- **What happens:** `shots.md` (the plan; change a cut if the picture needs it, say so), `script-recorded.md` (words and directions), `storyboard/` and `/home/claude/w/up/e4/s-*.jpg` (rough pictures).
- **People:** notes in `/home/claude/w/kit/rigs-ep4/*.md`, one picture each beside them. Old crew from Episode 3: `people/desstand.js`, `matestand.js`, `moala.js`, `craigsit.js` and so on. Jayden standing is ALWAYS `people/jayrest.js`. James's cow on the form is always `cow()` in `recording/film4.py` (same lines, redrawn in code).
- **Places and things:** `rigs-ep4/R6.md`, `places/*.js`, `things4.js`.
- **Sound:** make `j<N>sound.py` with `from jsnd import *` (see the top of `jsnd.py`), starting from that scene's function in `/home/claude/w/ep4d/mix4.py`, moved to your cuts. Quiet places, real sounds, no ticking, no footstep loops, no creaks that sound like a toy.

## Rules from Kyle (his words) and how they are met
1. "Bit jumpy": **nobody changes drawing in view** unless the arm or head that changes is moving fast at that moment and everything else stays where it is. Better: one drawing per person per shot, on joints. If a person needs another drawing, it happens on a cut to something clearly different.
2. **Cuts:** two pictures in a row never show nearly the same thing: at least 30 per cent bigger or smaller, or another thing. No shot under 1.5 s. Few cuts: 4 to 6 seconds a shot is normal. Time passing or somebody sitting down happens during a picture of something else (the form, the knife, the garden).
3. "When they're talking they should both be in the shot."
4. "Hands aren't holding the objects properly": a thing in a hand is drawn in the hand's own coordinates; it is seen before it is picked up, comes out of a pocket or from off screen with the hand, and is put down in view.
5. "His walking is terrible": a planted foot stays on its spot to the pixel; the hips go over it; knees give. Work out feet in stage coordinates and give the body the rest (see `step()` and `jayIn()` in `sN4.js`).
6. "Pictures in front of pictures": people stand between layers, the light of the place falls on them (`lit`), every foot and every leg of a chair has its own soft shadow exactly under it.
7. Sizes: `A.size(y)/1.75` pixels per metre at sole line y; everybody in metres (`mu`). The same size in every shot of a place.
8. **Nobody stands stiff:** everybody in the picture breathes, blinks, looks at whoever talks 0.2 s after the line starts, shifts weight (`x`, 2 to 4 units) and does one real thing every 4 seconds at least (leans in, draws back, looks at the hand, swallows). Eyes move first, then the head, then the body.
9. Movements take time: a hand from the side to the chest .35 to .5 s, a step .5 s, sitting down .7 s, with a little settling after. `T(0,[[start,length,value,springiness]])`.
10. No slow zoom, no pulse, no wobble, no whispering, nothing childish. The jokes are played straight. The sad moments are still: nothing else moves, no music on top.

## Learned from scenes 1 and 2 (`sN1.js`, `sN2.js`: read them too, they are short)
- One voice can drive several drawings: in `E.cast('J9',{jenner:jk,...})` the key is who talks; then `put(x,otherDrawing,X.p('jenner',t,{...}),...)` for any other drawing of him.
- One function per shot, a `CUT` list, `shot(t)`. Camera `[x,y,zoom]` stays still inside a shot. Put a time test for a camera safely after the cut, never 0.4 s before it (that made a cut nobody planned).
- Before you write, draw the empty place and every pose you will use next to each other at the real size (a small test file in your own folder under /tmp), so you know where hands and doors meet.
- Standing people who have no walking drawing: change place on a cut, or take one real step with `stride()` of `people/standing.js` or `p.foot`. Nobody glides.
- What a door does is seen: Des's copper door needs an edge, a hinge and a shadow; whoever goes in goes in on the cut.
- A pose with only one arm position (a fist up, a pointing arm): start the shot with the arm already there, or keep the arm out of the frame. Don't invent an arm.

## Check before you say it is done
1. `node sN<k>.js sheet OUT.jpg t1,t2,... cols width [x:y:w:h]` for stills. Look at every movement in steps of 0.08 s, large. Look at hands, feet, necks at scale.
2. `./rend.sh N<k> FRAMES j<k>sound.py /home/claude/w/ep4v/N<k>.mp4` (FRAMES = seconds x 24, rounded; `M10` in the comment of rend.sh is Episode 3's naming). One render at a time per helper.
3. `python3 snap.py FILE`: the cuts must be the ones you planned, and "snaps []".
4. Then look at frames pulled from the finished video, one per second, and write down what an ordinary viewer would notice. Fix it before handing back.

## Hand back
File, cuts, what each shot is, what was changed against `shots.md` and why, what isn't good yet.
