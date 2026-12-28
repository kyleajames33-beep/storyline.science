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
