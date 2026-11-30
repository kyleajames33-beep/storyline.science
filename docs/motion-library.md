# Motion library: drawn animation, Disney-style (Decided 2026-12-01)

Kyle's call: stop sliding still pictures around. Characters move the way hand-drawn films move: **every movement is a
sequence of drawings** (about 12 drawings for a 1-second action, played "on twos" at 12 drawings a second). ChatGPT draws
the sequences; code cleans, aligns and plays them, and adds mouths and blinks on top.

The big win is **reuse**. Most of what characters do (stand, breathe, look, point, shrug, nod, laugh, walk, sit, turn)
repeats in every episode. Draw each action once, file it in the library, and pull it into any scene. Early episodes
cost a lot of drawing; after the library fills up, new episodes are mostly assembly plus a few one-off actions.

## How a library action is made
1. **Prompt** (Claude writes it): one ChatGPT image = one action, 12 frames in a 4x3 grid, read left to right, top to
   bottom. Same character, same scale, same view, feet planted on the same spot in every frame, transparent background.
   The action is broken down the way animators do: anticipation, main move, overshoot, settle.
2. **ChatGPT draws it**, with the character's approved reference attached. Kyle saves it to Drive
   `Storyline Science – ChatGPT inbox / 4 · Motion library` using the file name from the prompt.
3. **Claude cuts it** (`scripts/cut_action.py`): slices the grid, removes the background (no halo), lines every frame up
   on the feet so the character doesn't jitter, and files the frames under `public/motion/<character>/<action>/`.
4. **Claude checks it**: plays it back as a clip. Frames that drift off-model get regenerated or dropped.
5. **Scenes use it** (`src/scene/Action.tsx`): `<Action who="des" name="hat-tip" ... />`, with holds, speed, mirroring for
   the other direction, and mouths and blinks layered on top for talking.

## Job folders (Kyle's workflow, Decided 2026-12-01)
Every ChatGPT job is a self-contained Drive folder inside `4 · Motion library`, named `JOB NN – <what>`, holding
`INSTRUCTIONS – ...` (the full prompt as a Doc) and `REFERENCE – ...` image copies. Kyle only pastes a short message
telling ChatGPT to open that folder, read the instructions and use the references. Results go back into the same folder.

## File naming
`<character>_<view>_<action>_<frames>f.png`, e.g. `des_34R_hat-tip_12f.png`
- character: des, mate, jayden, craig, beryl, semmelweis, snow, anna, ...
- view: `34R` (3/4 facing right; mirrored in code for facing left), `front`, `side`
- Every action starts and ends on the same **neutral pose** for that character, so any two actions can be chained.

## What goes in the library first (Proposed order)
Core set per main character, 3/4 facing right:
1. idle breathing loop (also the neutral pose every action starts and ends on)
2. talking gestures: open palm explain, point, both hands "see?", shrug
3. reactions: nod yes, shake no, double take, laugh, wince, sigh
4. look: turn head to the viewer and back
5. small business: Des's hat tip, Des scratching his neck, Mate writing in her notebook, Craig's slow blink, Beryl's mortified shrink
6. walk cycle (already have 8-drawing walks; redo at 12 with the same rules)
Then the historical cast's core set (Semmelweis, Snow, Anna, Lizzie, Whitehead), then one-off story actions per episode.

## First test: Des tips his hat (12 frames)
Prompt: `docs/prompts/motion-des-hat-tip.md` (also in the Drive inbox). If it holds together on-model across 12
drawings, this becomes the method. If not, fallbacks: fewer, bigger frames per image (6 per image), or draw keys
(frames 1, 4, 7, 10) and test free in-betweening (ToonCrafter, Hugging Face demo).
