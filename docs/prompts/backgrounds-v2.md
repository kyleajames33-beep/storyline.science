# Background prompts v2: painted plates that match the characters

**Why v2:** the crew look great because they're painted (ChatGPT sheets); the code-drawn sets are flat shapes, so they
clash. Decided 2026-12-01: **ChatGPT paints the main backgrounds; code adds light, fog, flicker, rain and slow camera
movement on top** (`src/scene/Plate.tsx`). Grey stand-ins get replaced by character sheets (prompt pack sections A and C).

## How to run these (the order matters)
1. **Run the STYLE KEY first (K1)** and send it to me. It's one picture with the crew standing in the Gumbowie yard. If you
   like it, that image becomes the reference attached to every other plate, so they all share one look.
2. Then run each plate in the same ChatGPT chat (it keeps the style), **attaching the approved style key every time**.
3. Choose **landscape** in ChatGPT (it gives 1536×1024). I crop it to 16:9, so the prompts keep important things
   away from the very top and bottom edges.
4. For variants (night, door open, handle off), reply in the same chat with the short "same image, but…" line under
   each plate. Edits keep everything else identical, which is what we need.
5. Send them back in any order. Each one drops in with one command (`scripts/add_plate.py`); scenes switch from the
   code set to the painted plate automatically.

**Rules baked into every plate prompt** (keep them if you edit one):
- same 2D painterly cel-shaded cartoon style, line weight and warm palette as the attached references
- eye-level camera (about 1.6 m), straight-on or slightly angled, like a theatre stage
- an open, empty floor area across the lower third, where characters will stand
- no people, no animals (unless asked), no text or letters except where specified
- one strong, named light source, with Coco/Raya-style glow and atmosphere
- painted detail and texture (wood grain, brick, grime, cloth), not flat shapes

---

## K1 · STYLE KEY: the crew in the Gumbowie yard ⭐ run first
[Attach: `crew-lineup-v2.png` (or the five `*-2d.png` style frames), `des-2d.png`]
```
A wide 3:2 landscape illustration in exactly the same 2D painterly cel-shaded cartoon style, line weight and warm palette as the attached character references. Setting: a sunny, dusty-orange outback Australian backyard in late afternoon, in a small country town. Left of centre: an old corrugated-iron shed with an open front, rust streaks, a cluttered dim workbench inside with tools and tins, and one roof beam sticking out past the edge. Right of centre: a crashed, dented, round copper-coloured tour pod half sunk in red dirt, with rivets, one round porthole glowing faint teal, and an old weathered wooden door fitted crookedly as its hatch. Red dirt yard with sparse dry grass and a few rocks, two pale gum trees, low hills, a big warm sun low on the right, long soft shadows, heat haze. Rich painted texture everywhere (corrugations, rust, wood grain, dirt). Standing in the yard, small, in the lower third: the five attached characters exactly as designed (the man in the bush hat, the tall walking-sapling alien, the teenage boy in the faded sky-blue jersey, the kookaburra perched on the shed's roof beam, the orange wombat asleep in the shade). Eye-level camera. Glowing, immersive light like a feature animation background. No text.
```
**Then, same chat:** `Same image exactly, but with all five characters removed. Keep everything else identical.`
(That empty version is the Gumbowie plate; the first version proves the style fits the crew.)

---

## Ep1 · Vienna General Hospital, 1847
Attach the approved style key to each.

### P1 · Clinic corridor at night
```
Wide 3:2 painted background in the same style as the attached reference. A long stone hospital corridor in Vienna, 1847, at night. On the left wall a tall dark wooden double door with a small painted sign reading "CLINIC 1"; further right a second identical door reading "CLINIC 2". Worn flagstone floor running towards the viewer with an open empty strip across the lower third. Peeling green-grey plaster, a wooden dado rail, three wall-mounted gas lamps each throwing a warm pool of light, deep blue-black shadows between them. Cold, tense, a little eerie. Painted texture on stone and plaster. Eye-level camera. No people, no other text.
```
Variant: `Same image, but the "CLINIC 1" door is slightly open with a thin line of cold blue light coming out.`

### P2 · Clinic 1 ward at night
```
Wide 3:2 painted background in the same style as the attached reference. A long 1847 hospital maternity ward at night: two rows of narrow iron beds with white sheets receding into darkness, a single oil lamp glowing warm on a table in the foreground, a tall window at the far end letting in cold blue moonlight, a small blackboard on the right wall (blank), a washstand by the door on the left, a wooden floor with an open empty area across the lower third. Sad, quiet, dramatic light with deep shadows. Eye-level camera. No people, no text.
```
Variant: `Same image, but morning: soft grey-gold daylight through the window, a basin of water by the door.`

### P3 · Morgue / dissection room
```
Wide 3:2 painted background in the same style as the attached reference. A cold stone basement dissection room in 1847 Vienna: a stone slab table in the middle distance with a body under a white sheet (nothing graphic visible), a single oil lamp hanging above it on a chain, an instrument tray, buckets, a heavy wooden door on the right with two big polished brass hinges catching the light. Stone walls, a drain in the floor, an open empty floor area across the lower third. Deep shadows, one strong pool of lamplight. Eye-level camera. No people, no text.
```

### P4 · The grand room (senior physicians)
```
Wide 3:2 painted background in the same style as the attached reference. A grand 1840s Viennese meeting room: a long polished table with papers and ink stands, tall oil portraits of stern old doctors in gilt frames, dark wood panelling, a tall window of grey daylight on the right, a red patterned carpet. Imposing, stuffy, a little pompous. Open floor in front of the table in the lower third. Eye-level camera. No people, no readable text.
```

### P5 · Asylum gates in the rain, 1865
```
Wide 3:2 painted background in the same style as the attached reference. Tall wrought-iron gates of a 19th-century asylum, closed, between stone gateposts; a gravel drive and a bleak building beyond; heavy rain at grey-blue dusk; one dim lamp on a gatepost. Bleak, still, quiet. Eye-level camera. No people, no text.
```

### P6 · Gumbowie dunny (stinger)
```
Wide 3:2 painted background in the same style as the attached reference, same backyard and late-afternoon light as the Gumbowie style key. An outdoor Australian corrugated-iron dunny (outhouse) on the left, its wooden door on spring hinges slightly ajar; beside it a small tin sink with a single tap on a wooden post and a towel on a nail; red dirt, a gum tree, the corner of the shed in the background. Open space on the right half of the lower third. No people, no text.
```

### P7 · Inside the shed: the pod door close-up (Act 1)
```
Wide 3:2 painted background in the same style as the attached reference. Close view inside the corrugated-iron shed from the Gumbowie style key: the old weathered wooden door fitted crookedly into the copper pod's hatch, its rusty hinge clearly visible, a workbench with an oil can, screwdrivers and tins on the left, dusty sunbeams slanting through gaps in the iron. Warm, homely clutter. Open floor in the lower third. No people, no text.
```
Variant: `Same image, but the wooden door is open and through it we see a dark 1847 stone corridor lit by gas lamps, cold blue light spilling into the warm shed.`

---

## Ep2 · London, 1854

### L1 · Broad Street and the pump, in fog ⭐
```
Wide 3:2 painted background in the same style as the attached reference. A narrow Soho street in London, 1854, early morning, thick yellow-green fog. Centre-right: a tall cast-iron street water pump painted dark green, with a long curved iron handle and a spout over a stone trough. Brick terraces on both sides with shuttered windows, some doors marked with chalk crosses, a brewery gate far down the street, gas lamps glowing as soft halos in the fog, wet cobblestones with an open empty area across the lower third. Eerie, beautiful, dramatic. Eye-level camera. No people, no text.
```
Variants (same chat): `Same image, but the pump's long handle has been removed; only the empty socket remains.` · `Same image, but a faint sickly green glow around the pump and its spout.`

### L2 · John Snow's study at night
```
Wide 3:2 painted background in the same style as the attached reference. A cramped Victorian doctor's study at night, London 1854: a desk covered in papers and ledgers, a brass microscope, a single candle, and on the wall a large hand-drawn street map with many small black bars clustered around one spot (no readable words). Bookshelves, a small window with fog outside. Warm candlelight against deep shadow. Open floor in the lower third. No people, no readable text.
```

### L3 · The Lion Brewery yard
```
Wide 3:2 painted background in the same style as the attached reference. A busy Victorian brewery yard on a London street, 1854: stacked wooden barrels, a big wooden gate, a brick brewhouse with steam from a vent, sacks of malt, warm light from an open doorway, a little fog drifting in from the street. Cheerful and warm compared with the foggy street. A painted sign reading "LION BREWERY" over the gate. Open cobbled yard in the lower third. No people.
```

### L4 · Board of Guardians room
```
Wide 3:2 painted background in the same style as the attached reference. A parish Board of Guardians meeting room, London 1854: a long table covered in green baize, high-backed chairs, top hats and papers on the table, a large wall clock, a tall sash window with grey daylight, a gallery rail with wooden rafters above (somewhere a small bird could perch). Stuffy and official. Open floor in front of the table in the lower third. No people, no readable text.
```

### L5 · The Great Stink and the new sewers, 1858
```
Wide 3:2 painted background in the same style as the attached reference. A huge new brick sewer tunnel under construction in London, 1858: a great curved brick arch receding into darkness, scaffolding, lanterns, shovels and wheelbarrows, a few puddles reflecting lamplight. Warm lantern glow against deep brown shadow. A sense of scale and achievement. No people, no text.
```

---

## Ep3 · Berkeley, 1796 (only if Jenner is OK'd)
Same pattern: country lane with a gate and a placid brown-and-white cow at golden-hour morning mist; Jenner's study
(window light, bookshelves, a stuffed cuckoo in a glass case); a dairy barn by lantern light; the Royal Society room;
a print-shop window. I'll write these out in full once Ep3 is confirmed.

---

## Foreground props (for depth): one sheet per era
These go **in front of** the characters (a bed end, a barrel, a lamp post), which is what makes a scene feel deep.
```
Prop sheet in the same 2D painterly style as the attached reference, each object separate with clear gaps, plain flat cream background, no text: [Ep1] the foot of an iron hospital bed with a white sheet; a washstand with a basin and jug; a wooden chair; a hanging oil lamp; a stone slab corner; a bucket. [Ep2] a cast-iron gas lamp post; a stack of three barrels; a wooden handcart; a stone horse trough; a top hat on a chair; a wooden bucket.
```
