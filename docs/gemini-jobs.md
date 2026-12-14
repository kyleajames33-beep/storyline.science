# Gemini drawing jobs waiting (from the 14 Dec review)

Chrome on Kyle's PC wasn't reachable overnight, so these weren't made. Method: `docs/pipeline-v2.md` ("Making a new
part"): new chat per image, attach the named master, one change only, download full size, then
`python3 pipeline/check_kits.py`. Listed biggest gain first.

| # | Type | Attach | Ask for (one change only; keep everything else identical) | Fixes |
|---|---|---|---|---|
| 1 | Plate | `assets/backgrounds/pilot-yard/B1-yard-wide.png` | The raised veggie bed has been hit by a small crash: a shallow smoking crater in the middle of the bed, the tomato plants around it flattened outwards, two stakes snapped and one leaning, loose soil thrown onto the ground in front of the bed. Same night light, same painting style, nothing else changes. Save as `B1-yard-wide-crashed.png` | Check 2: the bed is untouched behind Des and Mate in shots 1, 2, 5, 6, 7 while the close-ups show a crater |
| 2 | Drawing | `assets/kits/des-stand/master.png` | He is holding the brass torch (as in `des-torch/master.png`) loosely in the hand on our left, pointing at the ground, switched on. Save as `P1j-torch.png` | Check 3: his torch vanishes after shot 2 |
| 3 | Drawing | `assets/kits/des-stand/master.png` | Change only his eyes: looking level to the right (at someone his own height), not down. Save as `P1k-look-level.png` | Check 4: in the two-shot he looks at the ground, not at Mate |
| 4 | Drawing | `assets/kits/des-stand/master.png` | Change only the arm on our right: hand off his hip, raised to chest height, palm up, a small "well, obviously" gesture. Save as `P1l-gesture.png` | Check 5: Des never gestures; gives line 5 a move |
| 5 | Drawing | `assets/kits/mate-crater/master.png` | Change only her leaves: all perked up and spread wide (keen). Save as `M11-leaves-perk.png` | Mate acts with leaves (no mouth) |
| 6 | Drawing | `assets/kits/mate-crater/master.png` | Change only her leaves: all drooping down (confused). Save as `M12-leaves-droop.png` | Same |
| 7 | Drawing | `assets/kits/mate-stand/master.png` | Change only her eyes: looking up and to the left (at Des's face). Save as `P3k-look-up-left.png` | Check 4, two-shot |
| 8 | Drawings (2-3) | `assets/kits/mate-stand/master.png` | Hero move, whole body: Mate stepping over the low timber edge of the veggie bed (1: one leg over; 2: both feet down, knees bent). | Covers her getting from the crater to the yard; today it's covered by sound only |

After #1 arrives: point the `bg` of shots 1, 2, 5, 6, 7, 8 at the crashed plate and remove the stand-in soil scatter.
