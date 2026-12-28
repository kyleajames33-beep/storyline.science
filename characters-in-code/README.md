# Characters built in code (28 Dec 2026)
Status: **REJECTED by Kyle, 28 Dec 2026** ("that's terrible don't do that"). Kept for the record. Don't build on it.

Des has no picture behind him. He is joints and 3D curves, drawn flat with an ink outline and one shadow tone, so he turns, walks, reaches and holds things for real.

- `rig3.js`: the maths and the flat ink drawing (rings joined into shapes, two-bone limbs, camera)
- `hand3.js`: hands with four jointed fingers and a thumb, plus grips (`rest`, `open`, `flat`, `cup`, `grip`, `pinch`, `tap`)
- `des3.js`: Des. Takes one pose (feet, hips, back, shoulders, hands, head, face) and draws him from any angle
- `yard3.js`, `sandwich3.js`: the yard, tank, tap, bucket, table and sandwich as solid shapes in the same space
- `shot3.js`: the acting. `trk(start, [[time, how long, new value]])` moves something with weight; hands have a list of jobs; feet have a list of steps
- `sheet.js`, `heads.js`: Des from seven angles, and his faces
- `go.sh 0 437 out.mp4` renders (about a minute); `strip.sh` steps through a move; `check.py` finds jumps; `snd.py` makes the sound

Needs `@napi-rs/canvas`. Sound uses the Episode 1 recordings and effects, which are not in this folder.

Rules learned: hips sink only as far as the planted legs need; heel peels off before a step; the head leads a turn, then shoulders, then hips; wrists and fingers arrive late; a held thing is fixed to the hand; no constant wobble.
