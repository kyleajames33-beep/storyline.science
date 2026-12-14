# Pipeline v2: kits + scene files (Python) — 14 Dec 2026

The production path for dialogue scenes from 14 Dec. The older Remotion pipeline (`docs/pipeline.md`, `src/`) still
works and stays for titles, inserts and legacy scenes. Renderer choice is **Proposed** (Kyle said "whatever you think
is best"); see the decision log.

```
ChatGPT / Gemini exact redraws of one master  →  assets/kits/<pose>/  (+ kit.json)
painted background plates                     →  assets/backgrounds/<set>/
voice takes (one Text to Dialogue take/scene) →  assets/audio/<scene>/
scene file (shots, who, faces, moves, light)  →  scenes/<name>.json
python3 pipeline/render_scene.py scenes/<name>.json out/<name>.mp4
```

## Layout
| Path | What |
|---|---|
| `assets/kits/<pose>/` | `master.png` + variant drawings + `kit.json` (part names, slots, regions, lens, head pivot). |
| `assets/backgrounds/` | Painted plates (pilot yard: B1 wide, B2 back door, B3 veggie patch / crater, B4 notebook page). |
| `assets/audio/` | Dialogue takes and sound effects. `pilot-temp-lines/` are single-voice temp lines (not the one-take recording). |
| `pipeline/desmate/kit.py` | Kit loading, change-only compositing (no shimmer), QA checks. |
| `pipeline/desmate/stage.py` | Background stage, actors, contact shadows, night grade, torch light, smoke, crater-rim occluder, camera push. |
| `pipeline/desmate/audio.py` | Silence trim, cutting lines out of a one-take recording, mouth shapes from audio, scene mix (-16 LUFS). |
| `pipeline/desmate/scene.py` | Reads a scene file and renders frames + mix. |
| `pipeline/desmate/rig2d.py`, `masterrig.py` | 7 Dec bone rig (limbs bend from a master + clean plate). Not yet wired into scene files. |
| `pipeline/rig-configs/` | The 7 Dec rig configs (paths inside still point at the old Drive layout). |
| `pipeline/legacy-7dec/` | The 7 Dec shot scripts as they were, for reference only. |
| `pipeline/check_kits.py` | QA every kit. |
| `pipeline/render_scene.py` | Render, stills or a contact sheet. |
| `scenes/pilot-shots-1-8.json` | Worked example: pilot shots 1-8 (dialogue lines 1-6). |

## How a kit works
A kit is ONE approved master drawing plus exact redraws that change one thing (a blink, a mouth, an arm). The code never
shows a redraw whole: it finds what changed against the master, keeps only that area (optionally inside a region box),
feathers the edge and pastes it on the master. So the rest of the drawing never shimmers, and parts in different places
stack on one frame (arm + mouth + blink). Slots stack in the order `whole → arm → eyes → mouth`. A part listed in
`whole` (e.g. Mate writing, Des mid-jump) replaces the drawing instead.

Gemini returns 832x1248 for a 1024x1536 master: the kit rescales it. Run the QA after adding any drawing:
```bash
python3 pipeline/check_kits.py                 # all kits
python3 pipeline/check_kits.py assets/kits/des-torch
```
It flags drawings that shifted (>1 px: redo), edits that changed nothing, changes too small to read on screen, and big
changes that should be marked `whole`.

**Making a new part (Gemini, proven 14 Dec):** new chat per frame; attach the master; ask for one change only, e.g.
"Edit this image: change only his mouth to an open 'ah' shape. Keep everything else exactly the same: same pose, same
three-quarter side view (do NOT turn him towards the viewer), same size and position, same colours, same line weight,
same white background." Always edit the master, never the previous frame. Download full size.

## Scene files
Positions and heights are in **background pixels** (the plate's own pixels), so a shot is reframed by changing only its
`region` [x, y, w, h]. Times are seconds from the start of the shot, or expressions: `line+0.3`, `line+60%`,
`end-0.2` (line end), `shot-0.5` (shot end). A shot with a `line` lasts `pre` + the line + `post`.

```jsonc
{"id": "S5 Des thinks", "bg": "assets/backgrounds/pilot-yard/B1-yard-wide.png", "region": [210,320,780,439],
 "soften": 2.5,              // blur the background on close shots (depth)
 "push": [1.0, 1.035],       // slow camera push over the shot
 "line": 3, "pre": 0.1, "post": 0.35,
 "actors": [{"kit": "des_stand", "feet": [600,990], "height": 640, "grade": "warm-left",
   "speaks": 3,                                   // mouths follow line 3
   "track": [{"part": "think", "from": "line-0.17", "to": "line+1.25"}],
   "nods": [{"at": "line+1.25", "deg": -2, "dur": 0.33}],
   "blinks": ["line+1.33"],                       // or "auto"
   "moves": [{"what": "dy", "keys": [[0, 560], [1.4, 0]], "ease": "back"}],   // dx, dy, rot, head
   "idle": {"breath": 0.004, "sway": 0.5},
   "torch": {"angle": 32, "length": 900, "pool": [300,-8,120,30]}}],
 "lights": [], "smoke": [], "occluder": {"cx":768,"cy":705,"rx":340,"ry":100},
 "sfx": [{"file": "assets/audio/sfx/pencil-scratch.mp3", "at": "line", "vol": 0.45}]}
```

**One-take dialogue (Kyle's rule, 9 Dec):** record the whole scene as one ElevenLabs Text to Dialogue take, then cut it
into lines with `audio.cut(take, out, start, end)` (or list each line's `file` + times) and point `lines` at the cuts.
The temp pilot lines were recorded one voice at a time because the connector has no Text to Dialogue; they get a shared
room tone in the mix so they sit together, but the real take will sound more connected.

## Commands
```bash
pip install --break-system-packages opencv-python-headless numpy   # once
python3 pipeline/render_scene.py scenes/pilot-shots-1-8.json --contact          # 1 frame/s sheet: out/<work>/contact.jpg
python3 pipeline/render_scene.py scenes/pilot-shots-1-8.json --stills 120,300   # chosen frames
python3 pipeline/render_scene.py scenes/pilot-shots-1-8.json out/pilot.mp4      # full render (30 s ≈ 90 s on 2 cores)
```

## Known gaps (next)
- Mouths on Mate conflict with canon (no mouth); the kits have them and v3 used them. Waiting on Kyle.
- Mate's mouths and Des's O mouth are ~25 px wide on the master: they vanish in anything wider than a close-up.
- The 7 Dec bone rig (`masterrig.py`) is not yet an actor type in scene files; arm moves today come from drawn parts.
- No one-take dialogue recording yet (needs Kyle signed in to elevenlabs.io in Chrome).
- Final full-quality renders on Kyle's PC: same command, `--crf 16`.
