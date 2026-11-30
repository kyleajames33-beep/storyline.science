# Making the characters act: options under test (2026-12-01)

Kyle: "try all options to see what is best", but only with what we have (Claude + ChatGPT) or free repos/skills.

## What the research found
- **ChatGPT can't make video any more.** OpenAI shut Sora down (app closed 26 April 2026; video removed from ChatGPT).
  So "animate it in ChatGPT" is off the table; ChatGPT is images only.
- **The "Higgsfield in Claude" skills** (robonuggets/higgsfield-skill, AKCodez/higgsfield-claude-skills, SuperCMO, Pexo,
  open-higgsfield) are free to install, but every one of them calls paid video APIs (Higgsfield credits, Kling, Seedance,
  Veo). The skill is free; the video isn't. Ruled out by Kyle's constraint.
- **Free, open video models exist and can be run for free on a GPU:** Wan 2.2 (Apache-2.0; the 5B model runs in ~8 GB
  VRAM via ComfyUI, the 14B needs 12-24 GB) and LTX-2 (needs 24-32 GB). Wan2GP is a free front end built for small GPUs.
  This workspace has no GPU, so this runs on Kyle's PC (needs an NVIDIA card) or on a free Google Colab GPU.
- **Free cut-out rigging skills:** calesthio/OpenMontage has `character-rigging` and `svg-character-animation` skills
  (data-driven 2D puppet rigs with pivots and pose libraries). Same idea as our Remotion rigs; useful patterns, not a new look.
- **Meta AnimatedDrawings** (free repo) bends a single drawing with a skeleton. That's the rubbery look Kyle already rejected
  for Des (2026-11-30), so it's low priority.

## The tests
| | Option | Uses | Status |
|---|---|---|---|
| A | **Proper cut-out puppet** (jointed head/arms/hands, swapped eyes and mouths, gestures) | ChatGPT parts sheets on a transparent background + our Remotion engine | Prompt ready: `docs/prompts/puppet-test-semmelweis.md` (also in the Drive inbox). Waiting on PT1/PT2 from ChatGPT |
| B | **Free open video model** (Wan 2.2 image-to-video) on a finished frame | Wan 2.2 5B via ComfyUI/Wan2GP on Kyle's PC or free Colab | Test frames ready: `docs/tests/frame-*.png` (no captions). Needs: does Kyle's PC have an NVIDIA GPU, and how much VRAM? |
| C | **Hybrid**: puppets for dialogue (lip-sync needs control), AI video only for wordless moments (Lizzie running, fog rolling, the pump handle) | A + B | After A and B |

## Edge fix done now (helps every option)
`scripts/decontaminate.py` re-estimates edge transparency and removes the cream colour blended into edge pixels.
Coats, faces and outlines are now clean. Pale details against the cream sheet (white hair, cream bonnets, eye whites)
can't be fully separated, so all new sheets ask ChatGPT for a **transparent background** (fallback: flat #00FF00).
The rim-light outline from light matching is now off by default (it read as a pale outline).
