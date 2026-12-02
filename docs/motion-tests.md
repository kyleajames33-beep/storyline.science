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

## Current handover

The JOB 38 folder contained the instructions and four references only when checked. ChatGPT Image Generation returned
an account quota error on A-02, with the reset reported as 3 December 2026 at 10:59 am Sydney time. Tests A and C still
need their source art.

A repeatable 1920 × 1080 review render is ready. It uses the same yard plate, 820 px reference figure height, horizontal
hat registration, common boot baseline, scrolling plate and contact shadow for both tests. It plays the drawings at
12 exposures per second, held for two frames in the 24 fps video. Each clip uses one scale to preserve the drawn bob.

```bash
# Requires Pillow and FFmpeg. Run from the repo root.
python3 scripts/render_motion_tests.py 0
python3 scripts/render_motion_tests.py A --frames /path/to/downloaded/job38
```

The clips and full-resolution stills go to `out/motion-tests/0` and `out/motion-tests/A`. Test A starts from the original
A1 reference and plays through A-07 once. The bookend holds make the end poses easy to inspect without pretending
A-07 loops back to A1. Check the source drawings in order and the staged clip. Track which leg supports the weight
through contact, down, passing and up, and make sure the swinging leg overtakes it before the opposite-foot contact.
Check for foot slide, hat jitter, apparent costume or torch changes, and whether the new art holds up at shot size.

For Test C, wait for the actual C1 and C2 sheets before measuring attachment points. Cut lossless parts, register the
near and far limbs separately, and build the Remotion hierarchy from pelvis to torso/head, shoulders to wrists,
and hips to boots. Check a planted-foot pass and overlap at the most flexed poses. Use the same framing, cadence
and plate as the drawn tests. Exercise eye, brow and mouth swaps in a brief subtitle-timed pass without audio.
Bring the full-size clips to Kyle before choosing a method.

## Decision rule
If A or C (or both) look good to Kyle, rebuild the motion approach around the winner (and re-stage every shot with
closer cameras, consistent scale from `src/cast.json`, contact shadows and lossless frames). If neither works, fall back
to limited animation (OverSimplified-style held poses, camera moves, mouths and blinks).
