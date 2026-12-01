# JOB 03: Episode 1 sets & props master list (new camera angles, foreground layers, props, science-beat worlds).
# Writes docs/sets/ep1-sets-list.json + docs/sets/ep1-chatgpt-instructions.txt
import json
items = []
def add(kind, name, ref, desc):
    n = 201 + len(items)
    ext = 'png'
    items.append({'n': n, 'kind': kind, 'name': name, 'ref': ref, 'desc': desc, 'file': f'{n}_{kind}_{name}.{ext}'})

# --- A. New camera angles of existing sets (backgrounds: 1536x1024 landscape, no people) ---
add('bg', 'ward-reverse-night', 'ward', 'The same Clinic 1 ward at night, camera turned around: from the window end looking back down the rows of iron beds toward the ward door (marked CLINIC 1 on the outside, so here just the plain inside of the door). Lamplight near the door, moonlight behind camera.')
add('bg', 'ward-bedside-night', 'ward', 'Medium shot of one stretch of ward wall at night: peeling plaster, a small bedside table with an oil lamp and a jug, the next bed visible far left. Leave the centre and lower half EMPTY floor/wall (a bed will be placed there separately).')
add('bg', 'ward-bedside-morning', 'ward-morning', 'Exactly the same framing as 202 (ward bedside) but at sunrise: warm morning light through the window, lamp out.')
add('bg', 'ward-window-desk-night', 'ward', 'Medium shot by the tall arched ward window at night: a plain wooden desk with a stack of ledgers and an ink pot, moonlight falling across it. Clear floor space in front of the desk for a standing man.')
add('bg', 'ward-board-closeup', 'ward', 'Close-up of the ward chalkboard on its peeling wall, framed by its wooden frame, completely BLANK slate (numbers are added later). A little chalk dust on the ledge, a stub of chalk.')
add('bg', 'ward-door-basin-dawn', 'ward-morning', 'Medium shot of the inside of the ward by the door at dawn: a white enamel basin of cloudy water on a wooden stand beside the door, a hand towel on a hook, a small hand-painted sign space above it (blank board). Calm, empty.')
add('bg', 'corridor-reverse', 'corridor', 'The same gaslit hospital corridor, camera turned to look the other way: the far end where a long stone staircase goes DOWN to the morgue, wall lamps, flagstone floor, cold blue window light. Same peeling green walls and wood panelling.')
add('bg', 'corridor-brass-closeup', 'corridor', 'Close-up of the CLINIC 2 door: its handsome solid brass door handle, keyhole plate and big brass hinges glowing in the lamplight against dark old wood. Hero detail, beautiful.')
add('bg', 'hospital-exterior-night', 'corridor', 'Establishing shot: the outside of the Vienna General Hospital, 1847, at night. A long, plain, multi-storey neoclassical building around a courtyard, rows of windows (a few lit warm), gas lamps, wet cobbles, bare trees. Historically plausible, not a castle. Same painterly style.')
add('bg', 'stairwell-up', 'morgue', 'A narrow stone stairwell seen from the bottom, stairs climbing up toward a warm lit doorway at the top (the wards), cold stone and a single wall lamp at the bottom (the morgue level). Empty, room for a figure on the stairs.')
add('bg', 'morgue-reverse', 'morgue', 'The same stone morgue, camera turned around: from behind the dissecting slab looking toward a row of wooden benches where medical students stand to watch, a shelf of jars, a wall lamp. Cold, quiet, no bodies visible.')
add('bg', 'morgue-door-hinge-closeup', 'morgue', 'Close-up of the heavy arched morgue door\'s big ornate brass strap hinge, catching the lantern light. A little old oil stain beneath it. Hero detail.')
add('bg', 'grandroom-reverse', 'grandroom', 'The same grand meeting room, camera turned around: looking from the head of the long table toward the tall double doors, red velvet chairs down both sides, chandelier, rich wood panelling. Empty chairs.')
add('bg', 'grandroom-table-closeup', 'grandroom', 'Close-up across the polished table top: inkwell, quill, scattered papers and leather folders, candle light. Leave the centre of the table clear (a sheet of numbers will be placed there).')
add('bg', 'study-letters', 'grandroom', 'Semmelweis\'s small study in Budapest, 1860s, at night: a cluttered writing desk under a window, a single candle, piles of written letters and envelopes, books stacked on the floor, a sense of obsession. Empty chair. Darker and lonelier than the grand room.')
add('bg', 'vienna-street-leaving', 'gates', 'A grey early-morning Vienna street, 1849: wet cobbles, tall plain buildings, a waiting horse-drawn carriage with its door open at the kerb, drizzle. No people. Melancholy.')
add('bg', 'gates-lock-closeup', 'gates', 'Close-up of the asylum\'s iron gates: a heavy chain and old padlock across the bars, rain running off the iron, lamplight. Bleak.')
add('bg', 'yard-verandah', 'gumbowie', 'Des\'s place in Gumbowie, the opposite angle from the yard: a modest old weatherboard house with a deep verandah, an old cane chair and a little side table, a fly screen door, the dusty yard in front. Late afternoon golden light, same palette.')
add('bg', 'under-shed', 'shed', 'Low ground-level shot of the gap under the raised floor of the old corrugated-iron shed: dry dirt, a cool dark hollow where a wombat lives, a few treasures half-buried, sunlight beyond. Room for a sleeping wombat in the hollow.')
add('bg', 'pod-door-crooked-closeup', 'shed', 'Close-up of the crashed pod\'s old wooden door hanging crooked off ONE rusty broken hinge, riveted copper hull around it. Afternoon light.')
add('bg', 'pod-door-fixed-closeup', 'shed', 'Exactly the same framing as 220 but the door now hangs perfectly straight on a handsome old brass strap hinge (like the morgue door hinge). Quietly satisfying.')
add('bg', 'pod-door-open-london', 'shed-open', 'Same shed and pod as the reference, door swung open, but through the doorway: London 1854 fog, wet cobblestones and a crowd silhouetted round an iron water pump in gaslight. Cool fog light spilling into the warm shed.')
add('bg', 'dunny-sink-closeup', 'dunny', 'Close-up of the little tin sink and old brass tap beside the outdoor dunny, a crusty cake of soap, a faded towel on a nail. Late afternoon light.')

# --- B. Foreground layers (TRANSPARENT background PNG, 1536x1024, the object only along one edge) ---
add('fg', 'ward-bedend', 'ward', 'Foreground layer: the iron foot-rail of a hospital bed with a draped sheet, entering from the bottom-left corner, filling about a third of the frame width. Everything else fully transparent. Slightly darker than the background (it is nearest the camera).')
add('fg', 'ward-curtain', 'ward', 'Foreground layer: the edge of a heavy, faded cloth bed curtain hanging down the right edge of the frame, top to bottom, about a fifth of the frame wide. Everything else transparent.')
add('fg', 'corridor-doorframe', 'corridor', 'Foreground layer: a thick dark wooden door frame/edge running down the left edge of the frame, top to bottom. Everything else transparent.')
add('fg', 'morgue-slab-edge', 'morgue', 'Foreground layer: the corner of the stone dissecting slab with a draped white sheet, entering from the bottom-right corner. Everything else transparent.')
add('fg', 'grandroom-chairback', 'grandroom', 'Foreground layer: the carved top of a red velvet high-backed chair and a brass candlestick, entering from the bottom-left. Everything else transparent.')
add('fg', 'yard-gum-branch', 'gumbowie', 'Foreground layer: a hanging gum-tree branch with long leaves across the top-left corner, plus a tuft of dry grass in the bottom-right corner. Everything else transparent.')

# --- C. Props (TRANSPARENT background PNG, one object, centred, filling most of a square 1024x1024) ---
add('prop', 'wash-sign', 'ward', 'A hand-painted wooden sign reading WASH in bold old-fashioned letters, with a nail at the top. Side-on 3/4 view.')
add('prop', 'lime-basin', 'ward', 'A white enamel washing basin of cloudy chlorinated-lime water on a simple wooden stand, a scrubbing brush resting on the rim.')
add('prop', 'ledger-open', 'ward', 'A big leather-bound hospital ledger lying open, pages of tiny handwritten columns and numbers (unreadable scribble).')
add('prop', 'ledger-closed', 'ward', 'The same ledger as 232, closed, worn leather corners.')
add('prop', 'letter', 'ward', 'A folded handwritten letter on cream paper, slightly crumpled, with a broken red wax seal.')
add('prop', 'death-chart', 'ward', 'A large hand-drawn chart on paper: a line graph that is high on the left and drops steeply then stays low on the right, ink line, simple axes, NO words or numbers. Held as a single sheet.')
add('prop', 'scalpel', 'morgue', 'An 1840s surgical scalpel with a dark wooden handle and a steel blade, side view.')
add('prop', 'nail-brush', 'ward', 'A small, very worn wooden nail brush with splayed bristles.')
add('prop', 'mint-tin-closed', 'craig', 'Craig\'s small old mint tin, closed: EXACTLY the tin in the REFERENCE (green lid with the leaf emblem, gold edges), a little dented.')
add('prop', 'mint-tin-open', 'craig', 'The same mint tin, open, seen from above at an angle: inside, a few small old treasures (a smooth pebble, an old button, a tiny key, a bird feather) and space for one more. Lid open.')
add('prop', 'brass-hinge', 'morgue', 'The handsome old brass strap hinge from the morgue door, on its own, unscrewed, catching the light.')
add('prop', 'old-hinge', 'shed', 'A plain, battered, slightly rusty steel door hinge (Des\'s old one), on its own.')
add('prop', 'oil-can', 'shed', 'A small old pump oil can with a long thin spout, dented, red paint mostly worn off.')
add('prop', 'des-note', 'shed', 'A small square of paper with neat handwritten capitals reading exactly: SORRY. NEEDED THIS. LEFT YOU A GOOD ONE. — D.')
add('prop', 'mate-notebook-open', 'mate', 'Mate\'s notebook lying open: lined pages of neat handwriting (unreadable scribble), and at the bottom of the right-hand page a ruled box labelled RECOMMENDATION that is completely empty.')
add('prop', 'jayden-phone', 'jayden', 'A modern smartphone in a cheap, scuffed sky-blue case, screen dark, side 3/4 view.')
add('prop', 'hospital-trolley', 'ward', 'An empty 1840s hospital stretcher trolley: a wooden frame with a thin mattress and a folded blanket, on four iron wheels, side 3/4 view.')

# --- D. Science-beat worlds (backgrounds, 1536x1024: the tiny world Mate zooms into; germs are added separately) ---
add('bg', 'micro-scalpel-cliff', 'morgue', 'Microscopic world: the edge of a steel scalpel blade seen as a huge shining metal cliff with scratches and grooves, a faint red smear, soft dramatic light. Painterly, same style, no germs.')
add('bg', 'micro-fingertip-ridges', 'morgue', 'Microscopic world: a human fingertip seen as a rolling landscape of skin ridges and creases (like dunes or ploughed fields), warm skin tones, soft light. No germs.')
add('bg', 'micro-bloodstream', 'morgue', 'Microscopic world: inside a blood vessel, a red tunnel with drifting red blood cells (smooth discs), glowing, deep. No germs.')
add('bg', 'micro-chlorine-flood', 'ward', 'Microscopic world: the same fingertip-ridge landscape as 248 being swept by a clear, bright, bubbling wave of chlorine water. No germs.')
add('prop', 'strep-chain', 'morgue', 'A chain of 6 small round bacteria (Streptococcus) linked like beads, cartoon villain style but still scientifically shaped: purple-violet, slightly glossy, subtle mean little eyes on the front one. Side view, horizontal chain.')

REFS = {'ward': 'REFERENCE – ward.jpg', 'ward-morning': 'REFERENCE – ward-morning.jpg', 'corridor': 'REFERENCE – corridor.jpg',
        'morgue': 'REFERENCE – morgue.jpg', 'grandroom': 'REFERENCE – grandroom.jpg', 'gates': 'REFERENCE – gates.jpg',
        'gumbowie': 'REFERENCE – gumbowie.jpg', 'shed': 'REFERENCE – shed.jpg', 'shed-open': 'REFERENCE – shed-open.jpg',
        'dunny': 'REFERENCE – dunny.jpg', 'craig': 'REFERENCE – craig-2d-clean.png', 'mate': 'REFERENCE – mate-2d.png',
        'jayden': 'REFERENCE – jayden-2d.png'}
for i in items: i['refFile'] = REFS[i['ref']]
json.dump(items, open('docs/sets/ep1-sets-list.json', 'w'), indent=1)

head = f"""MASTER LIST – Episode 1 sets & props ({len(items)} images)
Storyline Science · Germ Wars · Episode 1 (Semmelweis, Vienna 1847)

HOW TO WORK THROUGH THIS LIST
1. Check which numbered images are already saved in this folder. Make the next missing item, lowest number first.
2. Each item names a REFERENCE image in this folder. Open it and match its art style, palette, line quality, texture and lighting exactly. For a new angle of a set, it must look like the SAME place (same walls, materials, lamps, colours), just seen from the new camera position.
3. Save each image into this folder with the exact file name given. Then carry on to the next item until told to stop.

SHARED RULES (every image)
- Style: the painterly 2D cartoon style of the references: rich, warm, glowing light, visible brush texture, clean ink outlines on objects. Never photographic, never 3D-render-looking.
- NO people, NO characters and NO animals in any image, except item 251 (the bacteria). Characters are added separately.
- No modern objects in 1847 scenes. Historically plausible for Vienna 1847 (gas and oil lamps, iron beds, enamel basins, quills).
- No text anywhere except where an item asks for exact words (WASH sign, Des's note, RECOMMENDATION box). No logos, no watermarks.
- BACKGROUNDS (bg): 1536x1024 landscape. Eye-level camera like the references. Leave clear floor space in the lower middle so characters can stand there.
- FOREGROUND LAYERS (fg): 1536x1024 landscape on a FULLY TRANSPARENT background. Only the named object along the named edge; everything else transparent.
- PROPS (prop): 1024x1024 square on a FULLY TRANSPARENT background, one object only, centred, clean outline, no shadow on the ground.

THE LIST
"""
lines = [f"{i['n']} · {i['file']}\n    Reference: {i['refFile']}\n    {i['desc']}\n" for i in items]
open('docs/sets/ep1-chatgpt-instructions.txt', 'w').write(head + '\n'.join(lines))
print(len(items), 'items;', sum(i['kind'] == 'bg' for i in items), 'bg,', sum(i['kind'] == 'fg' for i in items), 'fg,', sum(i['kind'] == 'prop' for i in items), 'props')
