# Des & Mate · Episode 1 rigging board

Build the five recurring crew rigs once. Prove them against the Episode 1 v6 script, alongside its historical cast, then reuse them in later episodes. Rigging can proceed with joint markers, flat silhouettes and temporary hand shapes while artwork arrives. Episode 2 can reuse signed-off rigs once its revised script fixes the shot requirements.

**Working branch** `ep1-rig-contact-study`. Start here and in [the beat-by-beat movement plan](../episode-1-movement.md). Check [the script](../scripts/ep1-semmelweis-v6.md) for the dramatic intention of each action. The separate [JOB 38 motion tests](../motion-tests.md) retain their own file names and approval process.

## Current painted shot review

[Play the four-shot review reel](previews/episode-1-painted-scenes.mp4). These silent shots were rendered separately. The running order is for review. The sleeve-grab drawing, Beryl's door exit, the ledger turn toward Jayden and integration into the episode edit remain open.

| Reel time | Source in scripts/rigging | Beat |
|---|---|---|
| 0:00 | clinic_continuity.py | One uninterrupted tracking shot. Anna holds the bedding as the nurse gestures. The foreground jamb passes first. Intermediate paintings, premultiplied resizing and local edge-colour cleanup reduce stepping and pale fringes. |
| 0:08 | mate_notebook.py | In the pod, Mate lifts her pencil over the notebook and leaves the box blank. |
| 0:12.17 | ward_ledger.py | Semmelweis follows the figures down the ledger before showing it to Jayden. |
| 0:17.17 | beryl_morgue.py | Beryl grips the timber perch, recoils and settles after her involuntary cackle. |

From the repository root run `python scripts/rigging/clinic_continuity.py`. The other three scripts accept the repository root and an output MP4 path, e.g. `python scripts/rigging/mate_notebook.py . mate-notebook.mp4`. These use Pillow, NumPy, SciPy and FFmpeg. Include public/motion-ib, public/motion, public/plates and the referenced trolley prop in sparse checkouts.

## What runs today

| Deliverable | Where to find it | Level reached |
|---|---|---|
| Ten named bind poses | `docs/rigging/cast.json`, `scripts/rigging/cast.py` | Editable parent chains for humans, sapling, bird and wombat. Proportions are provisional. No facial performance or character sign-off. |
| Joint and artwork binding | `scripts/rigging/puppet.py` | Fixed-length two-link solve, planted-foot trajectory and two-pin RGBA segment replacement. |
| Clinic grip | `scripts/rigging/clinic.py` | Five seconds on the painted corridor and wheeled trolley. Nurse walks and holds the handle. Anna braces, rises, reaches, holds the moving sleeve and releases. |
| Painted clinic staging | [Nine-second preview](previews/clinic-multiplane.mp4), `scripts/rigging/clinic_multiplane.py` | Existing bed-grip, escort and pleading drawings; tracking shot with near jamb, restrained lamp variation, eyeline close-up and hinged door. Prefer this visual direction for review. The sleeve grab still needs a matching drawing. |
| Full cold-open layout | `scripts/rigging/clinic_opening.py` | Silent 20-second proof: reach, plea hold, release, threshold crossing, closing painted doors and title hold. Side-on threshold blocking needs a three-quarter turn in the production shot. |
| Shed transfer | `scripts/rigging/shed.py` | Six seconds on the painted shed interior. Jayden hands over one screwdriver, Des already holds another, both go back to Jayden. |
| Prop inserts | `scripts/rigging/inserts.py` | Five three-second cues on existing sets: ledger turn, basin rim, chart slide, brush into tin, missed tap. Isolated grips; no complete acting shots. |
| Five crew in four cues | `scripts/rigging/crew_cues.py` | Wrist-led torch and gaze, anchored claw to release, supported notebook and pen hover, missed fist bump and seated shift. Uses the cast bind data on four painted sets. |
| Historical cast and gates | `scripts/rigging/ward_cues.py` | Kolletschka coat wipe, Semmelweis letter-to-hands beat and two gate leaves closing on the original exterior. Proxy bodies and temporary gate backing. |
| Episode cut | Current Remotion scene engine | The studies run outside the edit. Integration, finished character drawings, refined staging and timed dialogue are outstanding. |

From the repo root, run each Python file in the table using Python 3 with Pillow and FFmpeg available. Outputs go to `out/motion-tests/`. In a sparse checkout include `scripts/rigging`, `docs/rigging`, `public/plates` and `docs/sets/ep1`. See [review exports](previews/) for the rendered studies. Run `python scripts/rigging/check_contacts.py` for numeric checks on foot plants, grips, handovers, rigid bone lengths and two-pin artwork replacement.

## Shared rig and set conventions

1. **Make a bind pose.** Start with the corresponding `src/rig-*.json`, close-up rig, turnaround and `src/cast.json` scale. Pick the required view. Place the pelvis or animal body root, spine, chest, neck and head. Place limb pivots inside the visible joint. Keep near and far chains distinct. Match the approved silhouette before producing a full set of skins.
2. **Author the performance.** Body motion belongs to the character. Feet target the floor during stance, grips target the prop or another actor, and the eye aims at the thing being watched. Author anticipation, loaded contact, hold, release and settle as distinct beats. Review at actual speed and by stepping the contact frames.
3. **Build an interactive set.** For each shot record plate file, framing, floor plane, support points and near masks. Register a contact point in prop-local coordinates. Give every moving prop exactly one owner at any instant. A second hand can constrain an object without owning it. During a pass, both hands meet at the same world point before ownership changes.
4. **Composite the layers.** Typical order is far plate, floor shadow, far limbs, furniture, body, near grip, near rail or jamb, light and atmosphere. Choose the order for each shot. Keep shadows attached to the surface receiving them. Camera movement must move the floor, contacts and masks together. A foreground edge should hide a hand only when the hand actually passes behind it.
5. **Swap artwork.** Supply transparent segment images and proximal/distal pins in source pixels. Map the pins to the same named joints and preserve the existing timing. Keep a few pixels of hidden overlap at elbows, hips and wrists. Make separate open, gripping and foreshortened hand drawings; protect eyes and teeth when extracting alpha. Two-pin binding works for rigid limb pieces. Faces, folded wings and strong foreshortening need dedicated drawings.
6. **Integrate after review.** Bring the reviewed poses, anchors, prop ownership and layer order into the existing Remotion scene/rig path. Check differences against the Python reference frames. Render the same held, extreme and passing frames over the real plate. Record the before/after, source files, frame numbers and any unresolved contact. A proxy proof, skinned shot and accepted episode shot are three distinct milestones.

## Parallel work packages

The IDs below are stable assignments other chats can pick up. Start a topic branch from the working branch, e.g. `rig/ep1-bird`. Claim one ID in your PR title, check for an existing claim, and keep edits under the package path. Put handoff notes in `docs/rigging/jobs/<ID>.md`. Return a short clip, paths to editable source, contact-frame numbers and what remains. The integration chat owns changes to shared files, the episode composition and this board.

| ID and working area | Deliverable | Review that closes the package |
|---|---|---|
| CORE · shared joints | Carry bind data, skin pins, floor targets, mirror direction and per-shot layer order into Remotion. Reuse `src/scene/rigs.ts`, `Plate.tsx` and existing cast scale. Own shared schema changes here. | Same pinned wrist and foot in both renderers. Swap an arm PNG without retiming. |
| CLINIC · Anna, nurse, trolley and doors | Refine the 20-second layout with a three-quarter trolley and nurse turn into Clinic 1, facial plea and final title staging. | Nurse hand keeps the handle; Anna’s hand releases before separation; wheel, jamb and door conceal actors in the right order. |
| DES · handyman | Refine the walk, crouch and finger-point; add wrist-led torch, hat lift, tool hands and wipe. Map lids, pupils, mouth swaps and gown overlap. | Foot plants, low passing knee, relaxed counter-swing, eye whites visible on dark plate, hat transfers to hand cleanly. |
| MATE · sapling | Foot placement, leaf reach/retract, blossom open/close, notebook brace, pen tip and gaze. Start with `src/rig-mate*.json`. | Pen tip stays on the moving page; the recommendation box stays blank on the hover beat. No mouth. |
| JAYDEN · teen | Tool transfer, ledger gaze, turn chart, missed fist bump and settle onto bench. | Two tools return, miss has a visible air gap, body weight lands where the bench supports him. |
| BERYL · kookaburra | Claw grip, head lead, wing fold, flinch, launch and landing. Use existing bird/flight rigs and the episode's shelf and stair rail. | Toes retain contact until takeoff and wrap the rail on landing; perch foreground conceals rear toes. |
| CRAIG · wombat | Four paw chains, eyelids, shoulder shift, threshold crossing, seated scoot and tin grip. Use current approved Craig face. | Paw contacts alternate; the scoot makes room for Jayden; brush disappears behind the near lip. |
| WARD · historical cast and extras | Semmelweis, Kolletschka, senior physician, student, second physician, background ward staff, bed-bound Anna, newborn and Glasgow patient. Reuse human hierarchy; add infant support, coat-wipe, letter, curtain and divergent gaze controls. | Letter grip, bedside stop, student curtain grasp, supported infant, senior physician watches speaker while colleague looks at figures. |
| SETS · mechanics and atmosphere | Hinge, portal, gate leaves, curtain, basin, tap, wheel hubs, desk/paper, tool handles, pump; register world anchors and foreground masks per plate. Light torch from wrist; attach wheel shadows to floor. | Every required moving object has pivot, grip, layer and a render on its plate. No duplicate baked-in door or handle under moving artwork. |
| EDIT · scene assembly | Consume reviewed packages by scene, add spatial continuity, eye-line reverses, cutaways, title hold and existing science inserts. | Each shot clears its contact checks below, then plays at normal speed in context. Voice timing waits for script/audio approval. |

## Scene-by-scene queue

| Script time | Next concrete work | Dependencies |
|---|---|---|
| 0:00–0:20 · clinic | Refine the turn through the threshold and align the changing wheel contact plane. Replace proxy faces for the plea. Hinged leaves, jamb, close and hold are in the layout. | CLINIC, SETS |
| 0:20–0:31 · crash | Impact settles the patch. Des sweeps torch onto Mate. Her blink precedes opening the notebook. | DES, MATE, SETS |
| 0:31–0:55 · shed | Connect reviewed exchange to hose, leaf, rain pause, hinge jiggle, hull touch and Craig stepping through. | Five crew, SETS |
| 0:55–1:54 · clinic and ward | Two doors, coat wipe, crouch and hinge trace. Move chair under Mate; ledger turns towards Jayden. Close flowers on crib look. | DES, MATE, JAYDEN, WARD |
| 1:54–2:38 · morgue | Covered slab, point, nick, coat wipe. Hold Beryl's flinch and let Jayden operate door. Match blade angle into micro insert. | BERYL, JAYDEN, WARD, SETS |
| 2:38–3:37 · fever | Letter to hands eyeline, oil hinge, student climbs, Beryl launches, Semmelweis brakes at curtain. Match fingertip insert. | DES, BERYL, MATE, WARD, SETS |
| 3:37–4:32 · basins | Submerge hands behind rim, isolate liquid insert, support baby, open blossom, fist-bump miss, seat shift, board-to-figures cut. | Five crew, WARD, SETS |
| 4:32–5:27 · meeting and aftermath | Slide figures, angle chart, remove hat, split physician eyelines. Stage notebook, journal, carriage, book and angry letter. | DES, JAYDEN, MATE, WARD, SETS |
| 5:27–6:04 · gates | Pivot both leaves, hold outside in rain, cut to supported bandaged leg in Glasgow. | SETS, WARD |
| 6:04–6:34 · hinge | Finish brush/tin, hinge/note insert, pen hover, portal and working pump beyond the doorway. | CRAIG, MATE, DES, SETS |
| 6:34–6:49 · stinger | Des misses tap, turns to hinge, wipes shorts. Mate strikes through the earlier entry. | DES, MATE, SETS |

## Handoff prompt

> Open `kyleajames33-beep/storyline.science` on branch `ep1-rig-contact-study`. Read AGENTS.md and docs/rigging/README.md. Take package **[ID]**. Branch from the current working branch, build its reusable rig and first real-set interaction, and render the review clip. Use existing drawings where suitable and replaceable shapes elsewhere. Include the prop grip, floor/support contact and foreground occlusion the shot calls for. Open a PR back to ep1-rig-contact-study with the package ID, clip, editable source, checked frames and outstanding work.

Start independent chats with **Beryl**, **Mate**, or **Sets**. For Sets, start with the clinic threshold and hinged door. Leave shared solver changes to CORE.
