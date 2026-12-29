# Moving cast and moving places (the method Kyle approved, 28 Dec 2026)

Everything on screen is flat shapes made of points, so anything can move. No picture is ever bent, zoomed or swapped.

**People:** `build_<name>.py` traces one approved drawing into body parts (`art/<name>.json`). `cast.js` holds each person's joints.
`biped.js` moves them (hips, curved spine, legs that stay planted, arms, wrists, head). `lab.py` numbers the shapes in a drawing, `sheet1.js` / `show.js` show the parts.
**Places:** `bg.py` + `build_yard.py` turn a painted background into flat layers (sky, clouds, land, leaves, tank, tap, table). `place.js` makes them move: clouds drift, leaves and grass blow.
**Stage:** `stage.js` is the camera, shadows, preview sheets and rendering. `sNN.js` is a scene, `sndNN.py` its sound, `./go.sh NN "Name.mp4"` makes the clip (30 seconds of film takes about a minute).
Preview: `node s12.js sheet out.jpg 1,5,9 3 640`.

Rules learnt: one drawing gives one angle (facing the other way = flipped, on a cut). When a hand changes shape, bring the old and new hand to the same place and angle first (`dirs`, `wrist` in `stage.js`).
Keep Des's lids and brows kind when his head tips. Pencils, sandwiches and books belong to the hand that holds them.
`people/NAME.js` holds each guest character. `acting.js` is ready-made talking, listening, blinking and chewing. `office.js` is the hospital office and blackboard. `mux.sh` puts an approved sound under a scene, `join.sh` joins scenes. Finished scenes, small size: `clips/`.
The paths inside point at Claude's workspace (`/home/claude/w`); the approved drawings are the masters in `masters/ep1/`.

## Before you render (29 Dec 2026)
- `smooth.js` runs by itself at every render: it takes one-frame snaps out of hands and bodies. `node pops.js L6` lists the jumps in a scene; `FIX=1 node pops.js L6` lists what is left after smoothing; `FIX=1 node sL6.js sheet ...` previews with it on.
- `captions.js` lays dates, names and the map key over finished scenes.
- `phones.py` (and `phones12.py` for Episode 1's last scene) shape mouths from speech sounds. Run after any line in `lips/talk.json` is added or moved.

## Before you build or move a person (29 Dec 2026, night)
Read `docs/rigging-rules.md` first. In short: if a pose was never drawn, nobody gets bent into it.
- `node anatomy.js s8` lists every arm bent too far from its drawing, every hand that can't reach and every bent standing knee. Must be clean, or each line looked at and written down.
- `gait.js` is the walk. `semmacts.js`, `crewacts.js` and `lonacts.js` are ready-made poses made of whole drawn arms, with the changes between them worked out (`acts([[time,'pose',howlong],...])`).
- `wholearm.py`, `rigtrace.py`, `ft.py` and `rigcut.py` trace a whole arm with what it holds out of one drawing; `tidy.py` pulls stray colour back inside the lines.
- Not used any more: `tubearm.js`, `lizhands.js`, the old walk.
