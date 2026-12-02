# Motion tests (started 2026-12-02 evening)

**Why:** Kyle watched the first 58 s of the Ep1 animatic (`Ep1Library`, render `out/ep1-opening-preview.mp4`, not in
git) and said it was "so bad… the sizing, the movement, the quality… so far from ok". He asked whether the project is
worth continuing. Agreed answer: the characters, backgrounds, voices and scripts are strong; the animation method is the
unknown, so test it before spending more time.

## What's wrong with the current animatic
1. **Staging/sizing:** almost every shot is a wide with tiny characters in a big painted set; scale between crew, props
   and sets is inconsistent (Des barely taller than the workbench); no contact shadows, so figures look pasted on.
2. **Movement:** ChatGPT 12-cell sheets give near-identical poses; Des's robe walk legs never pass each other, so he
   glides (Kyle: like The Polar Express). Figures also shift up to ~75 px between cells (registration), which shows as
   jitter.
3. **Quality:** each frame is only ~340 px tall (12 cells per image), so closer shots are upscaled and soft; frames in
   `public/motion` are 256-colour dithered (originals in `public/motion/_orig` are lossless but the same size); plain
   serif title cards.

## Tests
- **Test 0 (done):** the same robe-walk drawings re-staged: 820 px figure, frames aligned on the hat, ground shadow,
  lossless originals, background scrolling, 24 fps on twos. Kyle: "a little bit better, I can get my head around that",
  but the walk is still wrong (feet never pass). Strip: `docs/tests/motion-tests/test0-staging-strip.png`.
  Code was a throwaway PIL script (frames from `public/motion/_orig/des/robe-walk`, plate `yard-night-crashed`, plate
  scaled ×1.35, figure placed by hat-centre x and lowest pixel y).
- **Test A (queued, JOB 38):** ChatGPT draws each frame on top of the last, large, real walk poses.
- **Test B (blocked):** ToonCrafter in-betweening (free, open source). The Hugging Face demo `Doubiiu/ToonCrafter`
  (ZeroGPU) refused anonymous calls from the cloud container (quota). Needs Kyle's free Hugging Face login, or a GPU.
  Key frames prepared: `docs/tests/motion-tests/tooncrafter-keys.png` (robe-walk f01 and f07 on the yard plate).
- **Test C (queued, JOB 38):** a careful cut-out rig of Des from parts sheets. An earlier quick rig attempt was rejected
  (whole drawings swapped, white edges); Kyle: "if we do it properly, if it's good, then it's worth it".

## Decision rule
If A or C (or both) look good to Kyle, rebuild the motion approach around the winner (and re-stage every shot with
closer cameras, consistent scale from `src/cast.json`, contact shadows and lossless frames). If neither works, fall back
to limited animation (OverSimplified-style held poses, camera moves, mouths and blinks).
