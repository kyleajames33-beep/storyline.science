# Writes the INSTRUCTIONS text for ChatGPT jobs JOB 05+ (docs/prompts/jobNN-*.txt) and the loop flags for their
# motion sheets (docs/motion/jobNN-list.json, read by scripts/ingest_motion.py).
# usage: python3 scripts/chatgpt_jobs.py            (writes every job defined below)
# Item kinds:
#   motion   12-frame action sheet, 4x3 grid, transparent  -> NNN_<who>_<view>_<action>_12f.png  (ingest as usual)
#   closeup  12-frame close-up acting sheet (head+shoulders) -> NNN_<who>_closeup_<action>_12f.png (ingest: no feet anchor)
#   mouths   12 identical close-up heads, only mouth changes -> NNN_<who>_closeup_mouths.png (cut by hand, not ingested)
#   bg       1536x1024 painted background, no characters      -> NNN_bg_<name>.png  (scripts/add_plate.py)
#   fg       1536x1024 transparent foreground layer           -> NNN_fg_<name>.png
#   prop     1024x1024 transparent prop                       -> NNN_prop_<name>.png
#   art      1536x1024 key art / thumbnail art, no text       -> NNN_art_<name>.png
import json, re, sys

MOTION_RULES = re.search(r'RULES = """(.*?)"""', open('scripts/ep1_motion_list.py').read(), re.S).group(1)

CLOSEUP_RULES = """CLOSE-UP SHEET RULES (items marked closeup or mouths):
- One image per item: a 4 by 3 grid of 12 equal cells, read left to right, top row first.
- HEAD AND SHOULDERS close-up, three-quarter view facing right, the head large in each cell (about two thirds of the cell height), same framing in every cell, as if traced on a light table.
- Transparent background (if impossible: flat pure green #00FF00). No borders, no text, no numbers.
- Match the item's REFERENCE image exactly: same face, hair, costume, colours, painterly 2D storybook style and line weight. Lighting from the upper left, warm, the same in every cell.
- MOUTH SHEETS: all 12 heads are EXACT copies; only the mouth and jaw change (eyes open and identical except where a cell says eyes closed). Cells in order: 1 rest (mouth closed, relaxed); 2 M/B/P (lips pressed together); 3 A (wide open "ah"); 4 E (teeth showing, wide "ee"); 5 I (half open); 6 O (round open "oh"); 7 U/W (small pucker "oo"); 8 F/V (top teeth on lower lip); 9 L (open, tongue tip up behind top teeth); 10 TH (tongue tip between teeth); 11 small smile, mouth closed; 12 rest mouth with BOTH EYES CLOSED (a blink).
- CLOSE-UP ACTING SHEETS: small, even changes between neighbouring frames, natural loose movement with anticipation and follow-through, like classic hand-drawn animation. Mouth closed unless the item says otherwise. Frame 1 and frame 12 are the starting and ending expressions."""

SET_RULES = """BACKGROUND / ART RULES (items marked bg or art):
- 1536x1024 landscape. The painterly 2D storybook style of the references: rich, warm, glowing light, visible brush texture, clean ink outlines. Never photographic or 3D-looking.
- No text, letters or numbers anywhere (titles and thumbnail words are added later in code).
- bg items: NO people, characters or animals; eye-level camera; clear ground in the lower middle where characters can stand.
- art items (key art, thumbnails): characters allowed and named in the item; match their REFERENCE images exactly; bold, simple, readable at phone size; one clear focal point; leave the space the item names empty for text."""

PROP_RULES = """PROP / FOREGROUND RULES:
- prop: 1024x1024 square on a FULLY TRANSPARENT background, one object only, centred, clean outline, no shadow on the ground.
- fg: 1536x1024 on a FULLY TRANSPARENT background, only the named object along the named edge, everything else transparent."""

MODEL_RULES = """CHARACTER MODEL SHEET RULES (items marked model):
- 1536x1024 landscape on a plain flat cream background. ORIGINAL cartoon characters in EXACTLY the painterly 2D storybook style, line weight, proportions-exaggeration and warm palette of the crew references in this folder (des-2d, jayden-2d), so they look like they belong in the same show.
- LEFT TWO THIRDS: a full-body turnaround in a row (front, three-quarter facing right, side facing right, back), same height, standing relaxed. RIGHT THIRD: four head close-ups, three-quarter facing right, showing four expressions named in the item.
- Every figure separate with clear gaps. No text, no labels, no numbers.
- These sheets become the REFERENCE for the later items in this list: once saved, use your saved model sheet as the exact design for that character every time."""

def fname(it):
    k, n = it['kind'], it['n']
    if k == 'motion': return f"{n:03d}_{it['who']}_{it['view']}_{it['action']}_12f.png"
    if k == 'closeup': return f"{n:03d}_{it['who']}_closeup_{it['action']}_12f.png"
    if k == 'mouths': return f"{n:03d}_{it['who']}_closeup_mouths.png"
    if k == 'model': return f"{n:03d}_model_{it['name']}.png"
    return f"{n:03d}_{k}_{it['name']}.png"

SHARED = "0 · Shared references"
def ref_text(r, num):
    if '/' in r:  # made in another job: ChatGPT opens that job's folder (that job must be done first)
        job, f = r.split('/'); return f"the saved image {f} in the folder {job.replace('JOB', 'JOB ')} (make that job's item first if it is missing)"
    if r[0].isdigit(): return f"your saved image {r}"
    return f"REFERENCE – {r} (in the folder '{SHARED}')" if num >= 13 else f"REFERENCE – {r}"

def write_job(num, slug, title, intro, items, show_rules=('motion', 'closeup', 'set', 'prop')):
    kinds = {i['kind'] for i in items}
    L = [f"JOB {num:02d} – {title} ({len(items)} images)", "Des and Mate · Season 1: Germ Wars", "",
         "HOW TO WORK THROUGH THIS LIST",
         "1. Check which numbered images are already saved in this folder. Make the next missing item, lowest number first.",
         "2. Each item names a REFERENCE image in this folder. Match it exactly (character design, or for sets the place, style and palette).",
         "3. Save each image into this folder with the exact file name given. Then carry on to the next item until the list is done.",
         "4. One image per item. Never put two items in one image."]
    if intro: L += ["", intro]
    if kinds & {'motion'}: L += ["", "ACTION SHEETS (items marked motion):", MOTION_RULES]
    if any(i.get('who') == 'fx' or i.get('view') == 'fx' for i in items):
        L += ["", "EFFECT SHEETS (items whose view is fx): these are not characters. Ignore 'same character in every frame' and 'neutral pose' above: draw the named effect changing naturally across the 12 cells, its source point (wick, spout, ground line, door edge) fixed in the same place in every cell, painterly hand-drawn shapes in the show style, transparent background, no airbrushed blur."]
    if kinds & {'closeup', 'mouths'}: L += ["", CLOSEUP_RULES]
    if kinds & {'model'}: L += ["", MODEL_RULES]
    if kinds & {'bg', 'art'}: L += ["", SET_RULES]
    if kinds & {'prop', 'fg'}: L += ["", PROP_RULES]
    L += ["", "THE LIST", ""]
    for it in items:
        tag = ' [LOOP]' if it.get('loop') else ''
        L += [f"{it['n']} · {fname(it)}  ({it['kind']}){tag}", f"    Reference: " + ", ".join(ref_text(r, num) for r in it['ref']), f"    {it['desc']}", ""]
    open(f"docs/prompts/job{num:02d}-{slug}.txt", 'w').write("\n".join(L))
    mot = [dict(n=i['n'], who=i['who'], action=i['action'], view=i.get('view', 'closeup'), loop=i.get('loop', False), desc=i['desc'])
           for i in items if i['kind'] in ('motion', 'closeup')]
    if mot: json.dump(mot, open(f"docs/motion/job{num:02d}-list.json", 'w'), indent=1)
    print(f"JOB {num:02d}: {len(items)} items -> docs/prompts/job{num:02d}-{slug}.txt")

def M(n, who, action, desc, ref, view='34R', loop=False): return dict(kind='motion', n=n, who=who, action=action, view=view, loop=loop, desc=desc, ref=ref)
def CU(n, who, action, desc, ref, loop=False): return dict(kind='closeup', n=n, who=who, action=action, loop=loop, desc=desc, ref=ref)
def MOUTH(n, who, desc, ref): return dict(kind='mouths', n=n, who=who, desc=desc, ref=ref)
def S(kind, n, name, desc, ref): return dict(kind=kind, n=n, name=name, desc=desc, ref=ref)

D, J, MA, B, C = ['des-2d.png'], ['jayden-2d.png'], ['mate-2d.png'], ['beryl-2d.png'], ['craig-2d-clean.png']
SEM, ANNA, KOL, CAST = ['C1 Semmelweis.png'], ['C3 Anna.png'], ['C4 Kolletschka.png'], ['C5 1847 cast.png']

# ---------------------------------------------------------------- JOB 05: Episode 1 finishing kit
JOB05 = [
 MOUTH(501, 'des', "Des Pickering, mouth chart. His hat on, normal outfit (muted slate grey-blue shirt). His bushy moustache moves with the mouth.", D),
 MOUTH(502, 'jayden', "Jayden Moala, mouth chart, in his sky-blue jersey.", J),
 MOUTH(503, 'semmelweis', "Ignaz Semmelweis (1847), mouth chart: tired, intense young doctor, dark frock coat and cravat. Cell 11 is a rare, small, relieved smile.", SEM),
 MOUTH(504, 'anna', "Anna, the young mother, mouth chart, in her plain nightgown and grey shawl, a little pale and tired (she is in a hospital bed, but draw only head and shoulders; a pillow edge behind her is fine).", ANNA),
 MOUTH(505, 'kolletschka', "Professor Kolletschka, mouth chart: warm, cheerful, laugh lines, neat grey beard, sleeves rolled. Cell 11 is a big warm grin (mouth open, laughing).", KOL),
 MOUTH(506, 'senior', "The stern elderly Senior Physician from the cast sheet (grey mutton-chop whiskers, very fine dark frock coat), mouth chart. Cell 11 is a smug, thin-lipped smile.", CAST),
 MOUTH(507, 'beryl', "Beryl the young kookaburra, beak chart instead of a mouth chart. Cells: 1 beak closed; 2 beak closed, cheeks puffed; 3 beak wide open; 4 beak open, slightly smiling; 5 beak half open; 6 beak open round; 7 beak barely parted; 8 beak open, tongue visible; 9 beak open, head tilted (a chirp); 10 beak half open, worried; 11 beak closed, shy smile in the eyes; 12 beak closed, BOTH EYES CLOSED (blink).", B),
 MOUTH(508, 'craig', "Craig the wombat, mouth chart (his gold glasses pushed up on his head, sleepy heavy eyelids in every cell). Keep his mouth movements small and slow-looking.", C),
 dict(kind='mouths', n=509, who='mate', desc="Mate has NO MOUTH: she acts with her seed-pod eyes, her leaves and blossoms. Draw 12 identical close-up heads of her canopy and eyes where ONLY the eyes and leaves change: 1 neutral; 2 bright curious; 3 delighted, a few white gum blossoms open; 4 confused, leaves droop; 5 alarmed, leaves fluffed out, eyes wide; 6 focused squint; 7 sad, eyes lowered, leaves hanging; 8 polite and formal, eyes half closed; 9 suspicious side-glance; 10 embarrassed, leaves curl in; 11 warm, eyes soft; 12 neutral with BOTH EYES CLOSED (blink).", ref=MA),
 CU(510, 'semmelweis', 'realisation', "Close-up: he is reading; slowly his eyes lift, the colour drains from his face, eyes widen in horror as he understands, his lips part slightly. Frame 12 holds the horrified stare.", SEM),
 CU(511, 'semmelweis', 'grief', "Close-up: holding back tears after hearing his friend has died: jaw tight, eyes glistening, one slow blink, he looks down. Very still, tiny movements.", SEM),
 CU(512, 'anna', 'fever', "Close-up, lying back on a pillow in a hospital bed: feverish, pale, damp hair stuck to her forehead, eyes flutter half open, look toward the viewer, close again. Gentle and sad, never gruesome.", ANNA),
 CU(513, 'anna', 'beg', "Close-up, standing at the clinic door, frightened: eyes wide and wet, she shakes her head, mouth open pleading \"Not that one. Please.\" (mouth open in frames 4-10).", ANNA),
 CU(514, 'des', 'double-take', "Close-up: Des glances right casually, back to camera, then snaps back right with eyes wide and hat brim lifted, moustache bristling; holds; one blink.", D),
 CU(515, 'mate', 'pen-hovers', "Close-up over her shoulder area: she looks down at her small notebook (only its top edge visible at the bottom of the cell), the pencil in her hand hovers, doesn't write; one leaf slowly droops; she glances away, thoughtful.", MA),
 CU(516, 'kolletschka', 'nick', "Close-up of head, shoulders and raised hand: he looks at a tiny cut on his fingertip, chuckles, shakes the hand once, shrugs it off cheerfully. No blood beyond a tiny dot.", KOL),
 CU(517, 'beryl', 'mortified', "Close-up: Beryl has just laughed at the wrong moment: beak snaps shut, eyes go wide, her crest flattens, feathers fluff with embarrassment, she sinks lower.", B),
 S('art', 518, 'thumb-ep1-wash', "Thumbnail key art A: Semmelweis's HORRIFIED face filling the right half of the frame, both hands raised in front of him, the hands greyish and faintly smudged, a dark hospital ward glowing behind him (one lamp). Big, bold, high contrast. Leave the LEFT THIRD empty and dark for big words to be added later.", SEM + ['ward.jpg']),
 S('art', 519, 'thumb-ep1-doors', "Thumbnail key art B: a dark 1847 hospital corridor with TWO tall wooden doors side by side: the left door glows ominous red from the gap beneath and around its edges, the right door is warm and safe. Strong, simple composition, readable at phone size. Leave the TOP THIRD empty for words. No people.", ['corridor.jpg']),
 S('art', 520, 'thumb-ep1-beryl', "Thumbnail key art C: Beryl the kookaburra's MORTIFIED face large in the foreground right (beak clamped shut, eyes huge), a dark stone morgue behind her lit by one lantern (no bodies, just a sheet-covered slab in shadow). Leave the LEFT THIRD empty for words.", B + ['morgue.jpg']),
 S('art', 521, 'key-art-crew', "Channel key art (banner): the whole crew in Des's yard at golden hour standing in front of the crashed pod, its wooden door swung open and spilling cool blue light from a misty 1847 Vienna street. Left to right: Craig sitting, Des with hands on hips, Mate holding her notebook, Jayden grinning, Beryl perched on the pod. Wide, warm, inviting. Leave a band across the TOP QUARTER empty for the channel name.", D + MA + J + B + C + ['gumbowie.jpg']),
]

# ---------------------------------------------------------------- JOB 06: Episode 2 motion list (John Snow, London 1854)
SNOW, C7 = ['C6 John Snow.png'], ['C7 1854 cast.png']
PEG = " A small wooden clothes peg is clipped on his nose (he talks through it, nasal)."
HAT = " He holds his hat clamped over his nose and mouth with one hand (the smell)."
_ep2 = [
 # John Snow
 ('motion', 'snow', 'idle', "Quiet standing idle: a serious, patient man in his forties, one slow blink, tiny breath. Dark frock coat as in the reference.", SNOW, '34R', True),
 ('motion', 'snow', 'talk-gesture-a', "Talking loop: calm, precise, one hand making small exact gestures at chest height. Mouth closed.", SNOW, '34R', True),
 ('motion', 'snow', 'talk-gesture-b', "Talking loop: patiently explaining, taps a finger down on an unseen table at waist height to his right, twice. Mouth closed.", SNOW, '34R', True),
 ('motion', 'snow', 'write-map', "Working loop: standing bent over an unseen table to his right, writing small strokes with a dip pen, dipping it once in an unseen inkwell; never looks up.", SNOW, '34R', True),
 ('motion', 'snow', 'glass-to-light', "Lifts a small glass of clear water (draw the glass) up to eye level, studies it against a light, frowns slightly, lowers it.", SNOW, '34R', False),
 ('motion', 'snow', 'hold-up-letter', "Picks up a folded letter (draw it) and holds it up for others to see, grave.", SNOW, '34R', False),
 ('motion', 'snow', 'lay-out-list', "Lays a long sheet of paper (draw it) flat onto an unseen table at waist height, smooths it with both hands, looks up, steady.", SNOW, '34R', False),
 ('motion', 'snow', 'listen', "Listening loop: hands clasped behind his back, small attentive nod. Mouth closed.", SNOW, '34R', True),
 ('motion', 'snow', 'walk', "Walk cycle in place: one full stride, measured, purposeful.", SNOW, '34R-walk', True),
 ('motion', 'snow', 'knock-door', "Knocks three times on an unseen door to his right with his knuckles, holding a small notebook in the other hand, then waits.", SNOW, '34R', False),
 ('motion', 'snow', 'watch-quietly', "Stands across the street watching something sad: arms slowly fold, jaw sets, one slow blink. Very still.", SNOW, '34R', False),
 ('motion', 'snow', 'turn-look', "Turns his head slowly to look at someone just above and to his left (a small bird), unimpressed, holds the look, turns back.", SNOW, '34R', False),
 # Whitehead
 ('motion', 'whitehead', 'walk', "Reverend Henry Whitehead (the young curly-haired clergyman with the dog collar in the cast sheet): walk cycle in place, one full stride, brisk and flustered.", C7, '34R-walk', True),
 ('motion', 'whitehead', 'knock-door', "Whitehead knocks on an unseen door to his right, holding a list of names, waits, glances at the list.", C7, '34R', False),
 ('motion', 'whitehead', 'talk-earnest', "Whitehead talking loop: kind, earnest, a little anxious, open-handed gestures. Mouth closed.", C7, '34R', True),
 ('motion', 'whitehead', 'nod-agree', "Whitehead nods hard in eager agreement, eyebrows up, finger raised (\"You can smell it!\").", C7, '34R', False),
 ('motion', 'whitehead', 'arrive-breathless', "Whitehead hurries in from the left, out of breath, stops, one hand on his chest, holding up his own small notebook.", C7, '34R', False),
 ('motion', 'whitehead', 'hat-to-chest', "Whitehead takes a low black clerical hat from his head and holds it to his chest, humble and sincere (\"You were right.\").", C7, '34R', False),
 # Lizzie
 ('motion', 'lizzie', 'pump', "Lizzie (the girl of about ten in the bonnet and patched dress from the cast sheet) works a long pump handle: both hands up and down at chest height in a steady rhythm. Do NOT draw the pump or handle, only her hands gripping as if on it.", C7, '34R', True),
 ('motion', 'lizzie', 'drink-cupped-hand', "Lizzie cups one hand, sips water from it, wipes her mouth on her sleeve, satisfied.", C7, '34R', False),
 ('motion', 'lizzie', 'squint-up', "Lizzie looks up at someone very tall on her right, squinting, head tilted, curious (\"Are you a tree?\").", C7, '34R', False),
 ('motion', 'lizzie', 'skip-off', "Lizzie skips off to the right with a full wooden bucket (draw it), water slopping, ending partly out of the right side of the cell.", C7, '34R', False),
 ('motion', 'lizzie', 'walk-bucket', "Lizzie walk cycle in place carrying an empty wooden bucket (draw it), one full stride.", C7, '34R-walk', True),
 ('motion', 'lizzie', 'empty-pump', "Lizzie pumps at a handle that isn't there (hands grip empty air), frowns, shrugs, turns away to the left.", C7, '34R', False),
 ('motion', 'lizzie', 'talk', "Lizzie talking loop: chatty, swinging her bucket a little. Mouth closed.", C7, '34R', True),
 # The Board
 ('motion', 'chairman', 'seated-talk', "The stout Board chairman in the purple coat and gold waistcoat from the cast sheet, seated in a red leather armchair (draw the armchair), talking loop, pompous small gestures. Mouth closed.", C7, '34R-seated', True),
 ('motion', 'chairman', 'seated-sigh', "The chairman seated in his armchair: a long theatrical sigh, eyes roll up, shoulders drop, a reluctant wave of the hand (\"Very well.\").", C7, '34R-seated', False),
 ('motion', 'chairman', 'seated-stare', "The chairman seated in his armchair: a long tight silent stare, drumming his fingers once on the armrest, one slow blink.", C7, '34R-seated', True),
 ('motion', 'member', 'seated-doubt', "A thin Board member (the grey-haired man holding a book in the cast sheet), seated in a red leather armchair (draw it), sceptical: raises an eyebrow, taps the book, talks down his nose. Mouth closed.", C7, '34R-seated', True),
 ('motion', 'member', 'seated-raise-hand', "The thin Board member seated in his armchair slowly, reluctantly raises one hand to vote, glancing sideways at the others.", C7, '34R-seated', False),
 ('motion', 'group', 'board-stare', "Group: four comfortable Board members side by side in red leather armchairs (draw the chairs), all staring silently at someone to their right; small fidgets: one coughs, one adjusts spectacles, one blinks. One looks up at the rafters at the end.", C7, 'wide', True),
 ('motion', 'official', 'read-report', "A dry government official in a grey coat (like the man with the book in the cast sheet but spectacled), standing reading aloud from a report (draw the pages), turning a page. Mouth closed.", C7, '34R', True),
 # Workman and extras
 ('motion', 'workman', 'unscrew-handle', "The burly workman from the cast sheet works a spanner at chest height on an unseen pump; in the last frames the long iron pump handle comes free and he holds it up (draw the handle only in frames 8-12).", C7, '34R', False),
 ('motion', 'workman', 'screw-on', "The workman fits a long iron pump handle (draw it) back onto an unseen pump at chest height and tightens it with a spanner.", C7, '34R', False),
 ('motion', 'workman', 'take-spanner', "The workman reaches to his left without looking, takes a spanner someone offers him, looks at it, nods: exactly the right one.", C7, '34R', False),
 ('motion', 'londoner', 'hurry-handkerchief', "A thin London man in a shabby coat and hat hurries past with a handkerchief pressed over his nose: walk cycle in place, one full stride, quick.", C7, '34R-walk', True),
 ('motion', 'policeman', 'cough-doorway', "PC Thomas Lewis, an 1854 London policeman in a dark tailcoat uniform and tall hat, leans in an unseen doorway and coughs weakly, unwell, pale.", C7, '34R', False),
 ('motion', 'group', 'brewery-barrel', "Group: two big cheerful healthy brewery workers in aprons and rolled sleeves roll a wooden barrel (draw it) along between them, laughing, in place.", C7, 'wide', True),
 ('motion', 'brewer', 'drink-beer', "One big healthy brewery worker in an apron raises a pewter tankard (draw it), takes a hearty swig, wipes his moustache, grins.", C7, '34R', False),
 ('motion', 'group', 'sewer-dig', "Group, 1858: three navvies in shirtsleeves and caps digging with picks and shovels in a rhythm (draw the tools, not the ground), in place.", C7, 'wide', True),
 ('motion', 'londoner', 'push-cart', "A grim London man pushes a wooden handcart (draw it) piled with something covered by a grey sheet: walk cycle in place, heavy and slow. Nothing shown under the sheet.", C7, '34R-walk', True),
 # The crew, Ep2-only moments
 ('motion', 'des', 'cupboard-emerge', "Des bent over with his head and shoulders inside an unseen cupboard to his right (only his back half visible at first), straightens up out of it, nose wrinkled at a smell.", D, '34R', False),
 ('motion', 'des', 'smell-stagger', "Des is hit by a terrible smell: staggers back a step, eyes water, hat lifts, then he snatches his hat off and clamps it over his nose, deeply impressed.", D, '34R', False),
 ('motion', 'des', 'hat-nose-idle', "Des standing idle loop." + HAT + " Breathing carefully, small blink.", D, '34R', True),
 ('motion', 'des', 'hat-nose-nod', "Des nods hard in agreement, eyes wide and sincere (\"That's what I said.\")." + HAT, D, '34R', False),
 ('motion', 'des', 'peg-idle', "Des standing idle loop, quietly pleased with himself." + PEG, D, '34R', True),
 ('motion', 'des', 'peg-talk', "Des talking loop, chatty hand gestures." + PEG + " Mouth closed.", D, '34R', True),
 ('motion', 'des', 'peg-off', "Des slowly takes the clothes peg off his nose, looks at it, thinks properly for the first time, a long slow nod.", D, '34R', False),
 ('motion', 'des', 'hand-spanner', "Des, unasked, holds out a spanner (draw it) to someone on his right, helpful, then folds his arms, satisfied.", D, '34R', False),
 ('motion', 'des', 'sniff-decide', "Des sniffs the air, pauses, sniffs again, decides not to say anything, looks innocently away.", D, '34R', False),
 ('motion', 'jayden', 'oh-no-window', "Jayden looks out of an unseen window to his right, sees something awful: hands go up to his face, \"oh no, no, no\", leaning toward the glass.", J, '34R', False),
 ('motion', 'jayden', 'breathe-out', "Jayden lets out a huge relieved breath, bends forward with hands on knees, then straightens and grins (\"Bro.\").", J, '34R', False),
 ('motion', 'jayden', 'lean-look', "Jayden leans in close over something on an unseen table to his right, eyes narrowing, then slowly widening as he realises.", J, '34R', False),
 ('motion', 'jayden', 'glass-backaway', "Jayden holds a glass of water (draw it) up to drink, stops, looks at the glass, looks off to his right, lowers the glass very gently onto an unseen surface and backs away slowly.", J, '34R', False),
 ('motion', 'mate', 'whisper', "Mate leans down to her left and whispers behind her hand, eyes darting (no mouth: just the lean and the hand).", MA, '34R', False),
 ('motion', 'beryl', 'raise-wing', "Beryl perched, timid: very slowly raises one wing as if voting, realises everyone is looking, freezes, then lowers it very, very slowly.", B, '34R-perch', False),
 ('motion', 'beryl', 'shrink', "Beryl perched shrinks down into her feathers until she is a fluffy ball with just her eyes showing.", B, '34R-perch', False),
 ('motion', 'beryl', 'thank-you', "Beryl perched gives a polite automatic little bow (\"Thank you.\"), then freezes as she realises it was the wrong moment.", B, '34R-perch', False),
 ('motion', 'beryl', 'hold-laugh', "Beryl perched trying very hard not to laugh: beak clamped, cheeks puffing, eyes watering, shoulders shaking slightly. Loop.", B, '34R-perch', True),
 ('motion', 'craig', 'pick-up-pin', "Craig noses at something tiny on the ground, picks up a small iron pin with his paw, holds it close to his eye, inspects it, tucks it away.", C, '34R', False),
 # Ep2 close-ups and mouth charts
 ('mouths', 'snow', "John Snow mouth chart (serious, patient; cell 11 is a very small, tired smile).", SNOW),
 ('mouths', 'whitehead', "Reverend Whitehead mouth chart (curly hair, dog collar; cell 11 is a warm, relieved smile).", C7),
 ('mouths', 'lizzie', "Lizzie mouth chart (bonnet, freckles; cell 11 is a cheeky grin).", C7),
 ('mouths', 'chairman', "The stout Board chairman mouth chart (purple coat, mutton chops; cell 11 is a smug smile).", C7),
 ('mouths', 'des-peg', "Des mouth chart WITH a wooden clothes peg clipped on his nose in every cell (same as his normal face otherwise).", D),
 ('closeup', 'snow', 'the-dead', "Close-up: Snow at his map, not looking up, quietly answers; then slowly lifts his eyes to the viewer, grave. Mouth closed.", SNOW, None, False),
 ('closeup', 'lizzie', 'are-you-a-tree', "Close-up: Lizzie squints up at something very tall, head tilting further and further, one eyebrow raised, curious and unafraid.", C7, None, False),
 ('closeup', 'whitehead', 'you-were-right', "Close-up: Whitehead, out of breath, swallows, his face softens; he looks down then up, humble, eyes shining.", C7, None, False),
 ('closeup', 'mate', 'she-liked-the-taste', "Close-up: Mate's eyes lower slowly, her leaves droop one by one, a blossom closes. Quiet sadness.", MA, None, False),
 ('closeup', 'des', 'felt-like-the-smell', "Close-up: Des, peg in hand, nods slowly for a long time, eyebrows rising and falling, finally accepting he was wrong but not quite.", D, None, False),
 # Added after Ep2 script v2 (map detective) — appended so earlier numbers don't move
 ('motion', 'snow', 'present-map', "Snow holds up his big street map (draw it, streets only, no marks or words) to show a room, steady and serious, then lowers it.", SNOW, '34R', False),
 ('motion', 'chairman', 'seated-sniff', "The stout Board chairman in his armchair (draw it): a long disdainful sniff down his nose, chins wobbling, then a pleased little smile at his own speech.", C7, '34R-seated', False),
 ('motion', 'official', 'wait-applause', "The official finishes reading his report (draw it) triumphantly, looks up, and waits for applause that never comes; his smile slowly fades.", C7, '34R', False),
 ('motion', 'craig', 'sit-watch', "Craig sitting very still, facing something small on the ground just to his right, watching it patiently; one slow blink. Loop.", C, '34R', True),
 ('motion', 'craig', 'lie-flat', "Craig lying flat on his belly, legs spread out, completely relaxed and asleep, as if sprawled across a tabletop (do not draw the table); slow breathing. Loop.", C, '34R', True),
 ('motion', 'mate', 'draw-asterisk', "Mate looks at her notebook (draw it), draws one small mark with her pencil, unhappy; one leaf droops.", MA, '34R', False),
 ('motion', 'jayden', 'glance-camera', "Jayden glances straight at the viewer, deadpan, holds for a beat, glances back. Just the eyes and a tiny head turn.", J, '34R', False),
 ('motion', 'beryl', 'slide-away', "Beryl perched, eyes fixed on something on her right, shuffles sideways along her perch to the left as far as she can, inch by inch.", B, '34R-perch', False),
 ('motion', 'des', 'sniff-expert', "Des sniffs the air slowly like a wine expert, eyes half closed, then nods knowingly to himself.", D, '34R', False),
 ('motion', 'mary', 'step-out', "Typhoid Mary (Mary Mallon, about 1907): a sturdy Irish cook in her late thirties, a long white apron over a dark dress, an early-1900s hat with a small brim, holding a covered cooking pot. She steps forward out of a doorway (not drawn), stops, and looks around at the dust, unimpressed. Same cartoon style as the crew references.", D, '34R', False),
 ('motion', 'mary', 'idle-pot', "Typhoid Mary (as in item 680) standing idle holding her covered pot, practical and unimpressed, one blink. Loop.", D, '34R', True),
]
JOB06 = []
for k, it in enumerate(_ep2):
    n = 601 + k
    if it[0] == 'motion': JOB06.append(M(n, it[1], it[2], it[3], it[4], view=it[5], loop=it[6]))
    elif it[0] == 'mouths': JOB06.append(MOUTH(n, it[1], it[2], it[3]))
    else: JOB06.append(CU(n, it[1], it[2], it[3], it[4], loop=it[6]))

# ---------------------------------------------------------------- JOB 07: Episode 2 sets & props
BS, SR, BR, BW, SW, SO, GU = ['broadstreet.png'], ['snowroom.png'], ['boardroom.png'], ['brewery.png'], ['sewers.png'], ['shed-open.png'], ['gumbowie.png']
_sets = [
 ('bg', 'broadstreet-reverse', "The same foggy Broad Street, 1854, camera turned to look the other way down the street: shuttered windows, chalk crosses on some doors, gas lamps glowing through thick yellow fog, wet cobbles. The pump is now behind camera (not visible).", BS),
 ('bg', 'pump-closeup', "Close-up of the Broad Street iron pump (same pump as the reference) with its long curved handle, a dribble of water from the spout, wet stone trough, fog behind. Hero object, slightly ominous.", BS),
 ('bg', 'pump-closeup-nohandle', "EXACTLY the same framing as pump-closeup, but the handle has been removed: an empty socket with a bolt hole where it was. Calm, final.", BS),
 ('bg', 'doorway-chalk', "A narrow Soho front door in the fog with a rough white chalk cross on it, a cracked doorstep, a dim lit window beside it. Room for a figure to stand at the door.", BS),
 ('bg', 'number-40', "The doorway of number 40 Broad Street in fog: an old brick house front, a small iron grating in the pavement beside the step (a cesspit cover), and the well-head of the pump a few steps away. Ordinary-looking, quietly sinister.", BS),
 ('bg', 'snowroom-map-closeup', "Close-up across Snow's candlelit desk (same room as the reference): a large hand-drawn street map spread out, a candle, an inkwell and pen, a list of names. The map shows only streets and a tiny pump symbol in the middle: NO marks, bars or words on it (they are added later).", SR),
 ('bg', 'brewery-yard', "The Lion Brewery yard on Broad Street in daylight fog: stacked barrels, a dray cart, a big arched brewery doorway with warm light. Same style and colours as the reference.", BW),
 ('bg', 'workhouse', "The Poland Street workhouse, 1854: a long plain grim brick building behind iron railings, its own small well pump in the yard, fog. No people.", BS),
 ('bg', 'hampstead-cottage', "A pretty cottage window in Hampstead, 1854, with open green fields and clean air beyond, morning sun: a bottle of water and a glass on the sill. Gentle, which makes it sadder.", GU),
 ('bg', 'boardroom-rafters', "The same Board room as the reference seen from high up in the rafters looking down on the long table and armchairs (Beryl's view), dark beams in the foreground.", BR),
 ('bg', 'boardroom-window', "The Board room's tall window seen from inside (same room as the reference), looking down onto the foggy street with the pump visible below. Room for a figure to stand at the window.", BR),
 ('bg', 'committee-room', "A plainer, colder government committee room, 1854: a long green-baize table piled with papers and reports, hard chairs, grey daylight through tall windows. Bureaucratic, not grand.", BR),
 ('bg', 'snow-front-door', "John Snow's front door in the evening, months later: a neat Georgian door with a brass knocker, a lit fanlight above, a gas lamp nearby, light rain. Room for a figure on the step.", BS),
 ('bg', 'thames-great-stink', "London, the summer of 1858: the brown, foul River Thames under a hazy yellow sun, the Houses of Parliament with heavy curtains hanging in the windows, heat haze and flies. Disgusting but beautiful painting.", SW),
 ('bg', 'pod-interior', "Inside the crashed pod (the same riveted copper pod as the reference, seen from INSIDE): a cramped round cabin with curved riveted walls, a small cupboard door hanging open, odd alien dials Des has patched with Australian bits (gaffer tape, a stubby holder), the wooden door on the right. Warm light. Room for the crew.", SO),
 ('bg', 'pod-interior-door-london', "EXACTLY the same framing as pod-interior, but the wooden door stands open onto foggy Broad Street with the pump in the gaslit fog; cold yellow fog light spills into the warm cabin.", SO + BS),
 ('bg', 'gumbowie-tap-septic', "Des's place in Gumbowie, late afternoon: an old outdoor tap on a post over a dusty patch, and a few metres away a round concrete septic tank lid in the dirt. Same palette as the reference.", GU),
 ('bg', 'under-house', "Under Des's raised weatherboard house: a low crawl space with stumps, pipes and an old oil can, sunlight in stripes through the gaps. Room for a man lying on his side.", GU),
 ('prop', 'pump-handle', "The long curved iron pump handle from the Broad Street pump, on its own.", BS),
 ('prop', 'pump-pin', "A tiny old iron pin (a short bolt with a ring head) that held the pump handle on, on its own, close up.", BS),
 ('prop', 'clothes-peg', "A plain old wooden clothes peg with a metal spring.", GU),
 ('prop', 'snow-map', "Snow's hand-drawn street map of Soho on a large sheet of paper, streets and a tiny pump symbol only. NO marks, bars or words.", SR),
 ('prop', 'water-glass', "A small 1850s drinking glass of perfectly clear water.", SR),
 ('prop', 'name-list', "A long handwritten list of names on paper (unreadable scribble), slightly curled.", SR),
 ('prop', 'spanner', "An old heavy iron spanner.", BS),
 ('prop', 'wooden-bucket', "A small wooden bucket with an iron band and rope handle, a little water slopping.", BS),
 ('prop', 'tankard', "A pewter beer tankard with foam on top.", BW),
 ('prop', 'microscope', "An 1850s brass microscope.", SR),
 ('prop', 'report-pages', "A thick government report with a red ribbon, a few loose pages fanning out (unreadable text).", BR),
 ('fg', 'broadstreet-lamppost', "Foreground layer: a black iron gas lamp post with a glowing lamp running up the LEFT edge of the frame, top to bottom, wisps of fog around it.", BS),
 ('fg', 'boardroom-chairback', "Foreground layer: the top of a red leather armchair and a decanter on a side table entering from the bottom-right corner.", BR),
 ('fg', 'brewery-barrels', "Foreground layer: two stacked wooden barrels entering from the bottom-left corner.", BW),
 ('bg', 'micro-water', "Microscopic world: inside a drop of water, a vast clear blue-green ocean with drifting specks and soft light rays. No germs (they are added separately).", SR),
 ('bg', 'micro-gut', "Microscopic world: the inside of a small intestine as a soft pink landscape of finger-like villi swaying like a strange forest, wet and glistening. No germs. Not gory.", SR),
 ('bg', 'cesspit-cutaway', "A cutaway view underground at number 40: on the left a brick cesspit with cracked bricks, on the right the brick shaft of the well, and between them soil with a thin dark trickle seeping from one to the other. Clear and diagrammatic but painterly. No germs.", BS),
 ('prop', 'vibrio', "One cartoon cholera bacterium (Vibrio cholerae): a small curved comma-shaped rod with one long whip tail, sickly yellow-green, glossy, with mean little eyes. Scientifically shaped.", SR),
 ('art', 'thumb-ep2-pump', "Thumbnail key art A: the old iron Broad Street pump glowing sickly green in thick fog, a drip from the spout falling. Bold and simple, readable at phone size. Leave the LEFT THIRD empty for words.", BS),
 ('art', 'thumb-ep2-map', "Thumbnail key art B: Snow's street map seen close, with dozens of small RED marks swarming around one pump in the middle, candlelight. No words or numbers. Leave the TOP THIRD clear.", SR),
 ('art', 'thumb-ep2-des', "Thumbnail key art C: Des holding his hat over his nose, eyes watering, face filling the right half of the frame, the foggy pump behind him. Leave the LEFT THIRD empty for words.", D + BS),
 ('bg', 'grate-closeup', "Close-up at number 40: a small cracked iron drain grate in the pavement beside a worn front step, wet cobbles, fog. Leave room beside it for a sitting wombat.", BS),
 ('prop', 'whitehead-notebook', "Reverend Whitehead's small battered black notebook, open, pages of tiny scribble.", BS),
 ('prop', 'widow-letter', "A folded letter on cream paper with a black mourning border, no readable words.", SR),
 ('bg', 'thames-riverbank', "The bank of the River Thames, 1858, eye level: grey mud and filthy brown water, rubbish, bridges in the haze, hot yellow light. Clear ground in the lower middle for characters.", SW),
]
JOB07 = [S(k, 701 + i, name, desc, ref) for i, (k, name, desc, ref) in enumerate(_sets)]

# ---------------------------------------------------------------- JOB 08: crew library, part 2 (reused every episode)
_crew = [
 # Des
 ('motion','des','front-idle',"Front view, facing the viewer: subtle standing idle, one slow blink.",D,'front',True),
 ('motion','des','front-talk',"Front view: talking loop, relaxed chatty gestures. Mouth closed.",D,'front',True),
 ('motion','des','walk-away',"Back view: walk cycle in place walking AWAY from the viewer, one full stride, easy country walk.",D,'back',True),
 ('motion','des','run',"Run cycle in place: a gangly, flappy country run, one hand holding his hat on, one full stride.",D,'34R-run',True),
 ('motion','des','sit-crate',"Sits down onto an upturned wooden crate (draw it) with a small groan, settles, hands on knees.",D,'34R-seated',False),
 ('motion','des','sit-talk',"Sitting on an upturned wooden crate (draw it): talking loop, elbows on knees. Mouth closed.",D,'34R-seated',True),
 ('motion','des','startle',"Jumps with fright: hat leaps off his head and lands back on, arms fly up, then he pretends he wasn't scared.",D,'34R',False),
 ('motion','des','gross-out',"Sees something disgusting: recoils, cheeks bulge, hand over mouth, swallows hard, gives a brave thumbs up.",D,'34R',False),
 ('motion','des','peer-door',"Leans forward to peer through an unseen doorway on his right, shading his eyes with one hand, curious.",D,'34R',False),
 ('motion','des','step-through',"Steps forward and out to the right through an unseen doorway, ducking his head, ending partly out of the right side of the cell.",D,'34R',False),
 ('motion','des','tumble-in',"Tumbles in from the left as if through a door, stumbles, catches his hat, straightens up and acts natural.",D,'34R',False),
 ('motion','des','wave',"Friendly country wave: one big slow wave, a nod, hand drops.",D,'34R',False),
 ('motion','des','proud',"Puffs his chest, thumbs in his belt, rocks on his heels, deeply pleased with himself (\"Should do. Probably.\").",D,'34R',False),
 ('motion','des','carry-toolbox',"Walk cycle in place carrying a dented metal toolbox (draw it) in one hand, one full stride.",D,'34R-walk',True),
 # Mate
 ('motion','mate','front-idle',"Front view: gentle tree-like sway, one slow blink.",MA,'front',True),
 ('motion','mate','front-talk',"Front view: talking loop (no mouth: precise little hand gestures, canopy rustles in rhythm).",MA,'front',True),
 ('motion','mate','walk-away',"Back view: walk cycle in place walking AWAY from the viewer, careful root-like steps.",MA,'back',True),
 ('motion','mate','run',"Run cycle in place: awkward, enthusiastic, roots skittering, leaves streaming back, one full stride.",MA,'34R-run',True),
 ('motion','mate','startle',"Startled: every leaf stands on end, eyes go huge, she freezes like a stick, then slowly relaxes.",MA,'34R',False),
 ('motion','mate','aussie-thumbs-up',"Proudly tries an Australian gesture: a very stiff, slightly wrong thumbs up held too long, then checks her notebook to see if she did it right.",MA,'34R',False),
 ('motion','mate','rain-delight',"Feels a drop of rain: looks up, arms open, leaves spreading wide to catch it, blossoms open, pure joy.",MA,'34R',False),
 ('motion','mate','write-fast',"Writing very fast in her small notebook (draw it), pencil flying, flips the page, keeps going.",MA,'34R',True),
 ('motion','mate','notebook-check',"Consults her notebook of English rules, finger running down the page, nods, closes it confidently.",MA,'34R',False),
 ('motion','mate','step-through',"Steps forward and out to the right through an unseen doorway, ducking her canopy, ending partly out of the right side of the cell.",MA,'34R',False),
 ('motion','mate','sit',"Settles down to sit on the ground, roots folding under her like a sitting plant; settles.",MA,'34R-seated',False),
 ('motion','mate','wilt-unwell',"Feeling unwell (for the finale): leaves pale and droop, she sways, steadies herself with one hand on something unseen, eyes heavy.",MA,'34R',False),
 # Jayden
 ('motion','jayden','front-idle',"Front view: relaxed idle, weight on one leg, one blink.",J,'front',True),
 ('motion','jayden','front-talk',"Front view: talking loop, easy confident gestures. Mouth closed.",J,'front',True),
 ('motion','jayden','walk-away',"Back view: walk cycle in place walking AWAY from the viewer, relaxed swagger.",J,'back',True),
 ('motion','jayden','run',"Run cycle in place: fast, athletic footy run, one full stride.",J,'34R-run',True),
 ('motion','jayden','sit-step',"Sits down on a step (draw a simple wooden step), elbows on knees, settles.",J,'34R-seated',False),
 ('motion','jayden','sit-talk',"Sitting on a wooden step (draw it): talking loop. Mouth closed.",J,'34R-seated',True),
 ('motion','jayden','startle',"Startled: jumps back a step, hands up, then laughs at himself.",J,'34R',False),
 ('motion','jayden','gross-out',"Grossed out: face scrunches, tongue out, shudders all over (\"Nah, that's feral\").",J,'34R',False),
 ('motion','jayden','high-five',"Offers a high five to his right, it connects, shakes his stinging hand, grins.",J,'34R',False),
 ('motion','jayden','step-through',"Steps forward and out to the right through an unseen doorway, ending partly out of the right side of the cell.",J,'34R',False),
 ('motion','jayden','kick-footy',"Drops and kicks a footy (draw it) up into the air from his hands, watches it go, pleased.",J,'34R',False),
 ('motion','jayden','phone-photo',"Holds his phone up sideways to take a photo of something to his right, tilts it, checks the screen, impressed.",J,'34R',False),
 # Beryl
 ('motion','beryl','ground-idle',"Standing on the ground (not perched): idle, shuffling her feet, one blink.",B,'34R-ground',True),
 ('motion','beryl','ground-hop',"Hop-walk cycle in place on the ground, small bouncy hops.",B,'34R-ground',True),
 ('motion','beryl','take-off',"Crouches and takes off from a perch, wings opening, rising up and out of the top right of the cell.",B,'34R-perch',False),
 ('motion','beryl','land',"Flies in from the upper left and lands on a perch (perch not drawn), wobbles, settles, fluffs her feathers.",B,'34R-perch',False),
 ('motion','beryl','flutter',"Hovering flutter in place, wings beating, anxious face.",B,'34R-fly',True),
 ('motion','beryl','laugh-into-wing',"Perched: tries to muffle a laugh by burying her beak in one wing, shoulders shaking.",B,'34R-perch',False),
 ('motion','beryl','dawn-call',"Perched: throws her head back and sings a proper kookaburra call, joyful, beak wide open.",B,'34R-perch',False),
 ('motion','beryl','startle',"Perched: startled, every feather puffs out to twice her size, then slowly deflates.",B,'34R-perch',False),
 # Craig
 ('motion','craig','yawn',"Lying down: a huge slow yawn, settles back, eyes shut.",C,'34R',False),
 ('motion','craig','scratch',"Sitting: scratches behind his ear with a back foot, slowly, contentedly.",C,'34R',False),
 ('motion','craig','roll-over',"Lying asleep, rolls slowly onto his back, paws in the air, keeps sleeping.",C,'34R',False),
 ('motion','craig','unimpressed',"Sitting: looks at someone to his right, completely unimpressed, one slow blink, looks away.",C,'34R',True),
 ('motion','craig','rump-nudge',"Backs up and gives an unseen door on his right a casual shove with his rump, then wanders off as if nothing happened.",C,'34R',False),
 ('motion','craig','sit-on-hinge',"Plonks down to sit on something low (not drawn), shifts his weight deliberately, settles, looks innocent.",C,'34R',False),
 ('motion','craig','tin-look',"Sitting: opens his small mint tin (draw it), looks inside at his treasures for a long fond moment, closes it gently.",C,'34R',False),
 ('motion','craig','run',"Run cycle in place: a surprisingly fast wombat trot, one full stride.",C,'34R-run',True),
 ('motion','craig','dry-line',"Sitting: delivers one dry line: lifts his head slightly, says it, lowers his head again. Mouth closed (mouths are added later).",C,'34R',False),
 # Groups
 ('motion','group','crew-gasp',"Group, all five crew side by side (Des, Mate, Jayden, Craig sitting, Beryl perched on Des's shoulder): all gasp together at something off to the right, then lean in.",D+MA+J+B+C,'wide',False),
 ('motion','group','crew-walk',"Group walk cycle in place, all five crew walking together to the right (Beryl perched on Des's hat), one full stride.",D+MA+J+B+C,'wide',True),
 # Front-view mouth charts
 ('mouths','des-front',"Des mouth chart, FRONT view (facing the viewer) instead of three-quarter.",D),
 ('mouths','jayden-front',"Jayden mouth chart, FRONT view (facing the viewer) instead of three-quarter.",J),
 ('mouths','craig-front',"Craig mouth chart, FRONT view (facing the viewer) instead of three-quarter, sleepy eyelids.",C),
 ('mouths','beryl-front',"Beryl beak chart (same 12 beak shapes as a mouth chart: closed, open wide, half open, etc.), FRONT view.",B),
 ('mouths','mate-front',"Mate has no mouth: 12 identical FRONT-view heads where only eyes and leaves change: neutral, curious, delighted with blossoms, confused droop, alarmed, squint, sad, formal, suspicious, embarrassed, warm, blink.",MA),
]
JOB08 = []
for k, it in enumerate(_crew):
    n = 801 + k
    if it[0] == 'motion': JOB08.append(M(n, it[1], it[2], it[3], it[4], view=it[5], loop=it[6]))
    else: JOB08.append(MOUTH(n, it[1], it[2], it[3]))

# ---------------------------------------------------------------- JOB 09: Episode 3 (Jenner & smallpox, Gloucestershire 1796)
CREWREF = D + J
JEN, JAM, SAR, PHI, BLO, FEL = ['901 model sheet (Jenner)'], ['902 model sheet (James)'], ['903 model sheet (Sarah)'], ['904 model sheet (Phipps and the Fellow)'], ['905 model sheet (Blossom)'], ['904 model sheet (Phipps and the Fellow)']
_ep3 = [
 ('model','jenner',"Dr Edward Jenner, 1796, aged 47: a country doctor and naturalist, kind, curious, a little vain; powdered grey wig tied at the back, a blue tailcoat with brass buttons, buff waistcoat, white cravat, breeches, white stockings, buckled shoes, a small notebook in his pocket. Expressions: curious delight; patient explaining; grave; quietly hurt.",CREWREF),
 ('model','james',"James Phipps, aged 8 (1796), a gardener's son: small, scruffy brown hair, big brave eyes, a too-big hand-me-down linen shirt with sleeves rolled, patched breeches, bare feet. Expressions: eyes screwed shut being brave; shy; curious; big gap-toothed grin.",CREWREF),
 ('model','sarah',"Sarah Nelmes, a sturdy, no-nonsense young milkmaid (1796), about 20: rosy cheeks, hair under a white mob cap, rolled sleeves, a brown working dress and apron, one hand wrapped in a bandage. Expressions: shrug ('everyone knows that'); sceptical; impressed eyebrow; laughing.",CREWREF),
 ('model','phipps-fellow',"Two characters on one sheet, each with front and three-quarter views only, plus two expressions each: (1) Christopher Phipps, James's father, a gardener, about 35, earth on his hands, a cloth cap held in both hands, plain working clothes, worried and humble; (2) a Fellow of the Royal Society, 1797, elderly, very grand powdered wig, black silk coat, polite and condescending (\"kindly, which is worse\").",CREWREF),
 ('model','blossom',"Blossom the cow (Gloucester breed): a placid, dignified dairy cow, dark mahogany-brown with a white tail and a white stripe along her back and belly, soft big eyes with long lashes, small horns. Turnaround (front, three-quarter right, side, back) plus four head expressions: chewing placidly; long knowing look; blissful (ears back, eyes half shut); mildly offended.",CREWREF),
 ('motion','jenner','idle',"Jenner standing idle: a little vain, adjusts his cuff, one slow blink.",JEN,'34R',True),
 ('motion','jenner','talk-a',"Jenner talking loop: patient, explaining, one hand gesturing, like a man who has explained this to many doubtful people. Mouth closed.",JEN,'34R',True),
 ('motion','jenner','talk-b',"Jenner talking loop while preparing something at an unseen table to his right, glancing up between sentences. Mouth closed.",JEN,'34R',True),
 ('motion','jenner','write-notebook',"Jenner writes quickly in his small notebook (draw it), delighted, glancing up at something to his right and back down.",JEN,'34R',False),
 ('motion','jenner','study-curious',"Jenner leans in to study something tall to his right with a naturalist's delight, head tilting, eyebrows up.",JEN,'34R',False),
 ('motion','jenner','two-cuts',"Jenner bends and makes two tiny careful scratches with a small lancet (draw it) at the height of a seated child's arm to his right (child not drawn). Calm, gentle, quick. No blood.",JEN,'34R',False),
 ('motion','jenner','take-from-blister',"Jenner gently holds an unseen hand at waist height to his right and touches the tip of his lancet (draw it) to it, careful.",JEN,'34R',False),
 ('motion','jenner','hand-over-paper',"Jenner hands a thin bound paper (draw it) to someone on his right, hopeful; then it is handed back; he takes it, his face falls, he straightens with dignity.",JEN,'34R',False),
 ('motion','jenner','walk',"Jenner walk cycle in place, one full stride, brisk country-doctor walk.",JEN,'34R-walk',True),
 ('motion','james','sit-swing',"James sitting on a plain wooden chair (draw it), legs swinging, idle loop, looking around.",JAM,'34R-seated',True),
 ('motion','james','brave',"James sitting on a wooden chair (draw it), sleeve rolled up, screws his eyes shut, holds very still and brave, then opens one eye.",JAM,'34R-seated',False),
 ('motion','james','fist-bump',"James sitting on a wooden chair (draw it): puzzled, hesitantly puts his small fist forward to his right to touch someone's fist, then smiles shyly.",JAM,'34R-seated',False),
 ('motion','james','whisper',"James standing, leans a little to his right and whispers, eyes darting to the side.",JAM,'34R',False),
 ('motion','james','eat-apple',"James sitting on a wooden chair (draw it), perfectly well, munching an apple (draw it), swinging his legs. Loop.",JAM,'34R-seated',True),
 ('motion','james','chase-chicken',"James running in place, laughing, arms out as if chasing something small on the ground ahead of him. One full stride.",JAM,'34R-run',True),
 ('motion','sarah','stool-idle',"Sarah sitting on a three-legged milking stool (draw it), bandaged hand in her lap, idle loop, unbothered.",SAR,'34R-seated',True),
 ('motion','sarah','stool-talk',"Sarah sitting on her milking stool (draw it): talking loop, matter-of-fact, a shrug. Mouth closed.",SAR,'34R-seated',True),
 ('motion','sarah','re-evaluate',"Sarah standing, arms folded, watches someone to her right; one eyebrow slowly rises, impressed despite herself.",SAR,'34R',False),
 ('motion','phipps','cap-idle',"Christopher Phipps standing by a door, twisting his cap in both hands, worried, idle loop.",PHI,'34R',True),
 ('motion','phipps','look-down',"Christopher Phipps looks down at the floor, unable to watch, cap pressed to his chest.",PHI,'34R',False),
 ('motion','fellow','hand-back',"The Royal Society Fellow takes a paper (draw it), glances at it, hands it back with a kindly, condescending smile and a pat on the arm.",FEL,'34R',False),
 ('motion','fellow','talk-kindly',"The Royal Society Fellow talking loop, polite and condescending, hands clasped. Mouth closed.",FEL,'34R',True),
 ('motion','blossom','idle',"Blossom standing side-on, three-quarter right: chewing cud placidly, tail swishing, ears flicking, one slow blink. Loop.",BLO,'34R',True),
 ('motion','blossom','lean-scratch',"Blossom leans her head into an unseen scratch behind her ear, eyes half closing in bliss, one back leg lifting slightly.",BLO,'34R',False),
 ('motion','blossom','long-look',"Blossom turns her head to give someone on her right a long, respectful look, then one slow nod.",BLO,'34R',False),
 ('motion','group','townsfolk-point',"Group: three 1797 London townsfolk (a man in a tricorn hat, a woman in a bonnet, a boy) stand at a shop window pointing and gasping in alarm, then whispering to each other.",CREWREF,'wide',False),
 ('motion','marshall','cheers',"A 1980s doctor in a white coat (dark hair, moustache, glasses), raises a glass of murky brown liquid like a toast, grins, and drinks it. Cartoon style of the references.",CREWREF,'34R',False),
 ('motion','des','scratch-cow',"Des reaches out at shoulder height to scratch an unseen cow behind the ear, finds exactly the spot, smiles modestly.",D,'34R',False),
 ('motion','des','put-tin-back',"Des picks up a small tin (draw it) from an unseen desk to look at it, hears something alarming, freezes, and very slowly puts it back down.",D,'34R',False),
 ('motion','des','study-forearm',"Des slowly turns his own forearm over and studies it very carefully, worried, as if checking for something sprouting.",D,'34R',False),
 ('motion','jayden','crouch-fistbump',"Jayden crouches down to a seated child's height on his right (child not drawn) and offers a gentle fist bump, warm.",J,'34R',False),
 ('motion','jayden','nothing-to-say',"Jayden opens his mouth to say something, can't, closes it, looks down. For once nothing to say.",J,'34R',False),
 ('motion','beryl','bow-loop',"Beryl perched, bowing politely over and over to people passing below, unable to stop. Loop.",B,'34R-perch',True),
 ('motion','beryl','dusty',"Beryl perched, eyes welling up; quickly dabs her eye with a wingtip and looks away, pretending it's dust.",B,'34R-perch',False),
 ('motion','mate','stare-map',"Mate stares at something on a wall to her right for a long time, very still, leaves slowly settling, thoughtful.",MA,'34R',True),
 ('mouths','jenner',"Jenner mouth chart (cell 11: a pleased naturalist's smile).",JEN),
 ('mouths','james',"James mouth chart (cell 11: a big gap-toothed grin).",JAM),
 ('mouths','sarah',"Sarah mouth chart (cell 11: a sceptical half-smile).",SAR),
 ('closeup','james','brave',"Close-up: James screws his eyes shut, lip trembling once, holds brave, then slowly opens his eyes.",JAM,None,False),
 ('closeup','jayden','nothing-to-say',"Close-up: Jayden's face as he realises the danger: mouth opens, closes; eyes lower; a swallow.",J,None,False),
 ('closeup','jenner','that-is-the-test',"Close-up: Jenner, grave and quiet, looks at the boy, then at his lancet, then up; his jaw sets.",JEN,None,False),
 ('bg','lane-gate',"A Gloucestershire country lane, May 1796, morning: hawthorn in blossom, a five-bar wooden gate onto a green field, a stone wall, birdsong light. Clear lane in the lower middle. No people, no animals.",['gumbowie.jpg']),
 ('bg','chantry-study',"Jenner's study at The Chantry, Berkeley, 1796: shelves of books, specimen jars, a stuffed cuckoo in a glass case, a writing desk by a sash window, a wooden chair. Warm morning light.",['gumbowie.jpg']),
 ('bg','chantry-study-summer',"EXACTLY the same study as chantry-study, but July heat: window open, curtains still, golden afternoon light, dust motes.",['gumbowie.jpg']),
 ('bg','dairy',"A stone dairy barn, 1796: a cow stall with straw, a three-legged milking stool, wooden pails, shafts of light. No animals.",['gumbowie.jpg']),
 ('bg','royal-society',"The Royal Society, London, 1797: a lofty grand room with tall windows, portraits, a long table with papers, an upper gallery. Serious and intimidating.",['gumbowie.jpg']),
 ('bg','print-shop',"A London street, 1797, in front of a print-shop window full of hanging prints and cartoons (blank, unreadable), cobbles, shop sign with no words.",['gumbowie.jpg']),
 ('bg','dorset-field',"Storybook-style painting: a Dorset farm field, 1774, a gate, a farmhouse, gentle hills. Softer and more like a picture-book illustration than the other backgrounds.",['gumbowie.jpg']),
 ('bg','hospital-1980s',"A 1980s Australian hospital corridor: harsh fluorescent tube lights, pale green walls, lino floor, a trolley, a window with bright Perth sunshine. Same painterly style, but cold colours.",['gumbowie.jpg']),
 ('bg','gumbowie-fence',"Des's place in Gumbowie, late afternoon: a wire-and-post fence at the edge of his yard with a neighbour's paddock beyond. Same palette as the reference.",['gumbowie.jpg']),
 ('prop','lancet',"A small 1790s silver-and-tortoiseshell lancet, open.",['gumbowie.jpg']),
 ('prop','snuff-tin',"A small round silver snuff-sized tin with a hinged lid, closed.",['gumbowie.jpg']),
 ('prop','cow-hair',"A small tuft of brown-and-white cow hair, tied with a thread.",BLO),
 ('prop','apple',"A small red English apple with one bite out of it.",['gumbowie.jpg']),
 ('prop','satire-print',"Our OWN period-style satirical cartoon print (1790s hand-coloured etching look): vaccinated people in a doctor's room sprouting little cow heads from their arms, the doctor beaming. Crowded, funny, no words. Drawn as a framed print on paper.",['gumbowie.jpg']),
 ('prop','cowpox-virus',"Science-beat character: a cowpox virus as a stubby rounded brick shape, pale tan, mild dopey expression, harmless-looking. Scientifically brick-shaped (poxviruses are brick-shaped).",['gumbowie.jpg']),
 ('prop','smallpox-virus',"Science-beat character: a smallpox virus with EXACTLY the same brick shape as the cowpox one but darker grey-purple, glowing red eyes, villainous.",['gumbowie.jpg']),
 ('prop','white-blood-cell',"Science-beat character: a white blood cell, round, slightly blobby, alert, determined sheriff energy (a small badge shape on it), pale lilac.",['gumbowie.jpg']),
 ('prop','antibody',"Science-beat character: a single Y-shaped antibody, bright and eager, glossy blue.",['gumbowie.jpg']),
 ('prop','wanted-poster',"A blank old-west style WANTED poster on paper with a big empty rectangle for a picture and empty space for words (no letters at all).",['gumbowie.jpg']),
 ('art','thumb-ep3-hes-8',"Thumbnail key art A: Jayden wide-eyed on the left beside little James holding out his bare arm, a doctor's lancet glinting in the foreground. Leave the TOP THIRD empty for words.",J+JAM),
 ('art','thumb-ep3-this-cow',"Thumbnail key art B: Blossom the cow, placid, in a glowing golden halo of light, Des, Mate and Jayden staring at her in awe from the foreground. Leave the TOP THIRD empty for words.",BLO+D+MA+J),
 ('art','thumb-ep3-arm',"Thumbnail key art C: Des staring at his own forearm in horror, a tiny cow horn sprouting from it, face filling the right half. Leave the LEFT THIRD empty for words.",D),
]
JOB09 = []
for k, it in enumerate(_ep3):
    n = 901 + k
    if it[0] == 'model': JOB09.append(dict(kind='model', n=n, name=it[1], desc=it[2], ref=it[3]))
    elif it[0] == 'motion': JOB09.append(M(n, it[1], it[2], it[3], it[4], view=it[5], loop=it[6]))
    elif it[0] == 'mouths': JOB09.append(MOUTH(n, it[1], it[2], it[3]))
    elif it[0] == 'closeup': JOB09.append(CU(n, it[1], it[2], it[3], it[4], loop=it[6]))
    else: JOB09.append(S(it[0], n, it[1], it[2], it[3]))

# ---------------------------------------------------------------- JOB 10: Gumbowie world + locals (every episode; Ep3 bowls club)
GU2 = ['gumbowie.jpg']; CREW = D + MA + J + B + C
def _model(n, name, desc, ref): return dict(kind='model', n=n, name=name, desc=desc, ref=ref)
_g = [
 ('bg','bowls-green',"The Gumbowie Bowls Club green on a hot afternoon: a perfectly flat lawn bowling green with white boundary markers and a few bowls resting on it, a low fibro clubhouse with a tin roof and a wide verandah behind, gum trees, a faded scoreboard (blank, no words). Same palette and outback light as the reference.",GU2),
 ('bg','bowls-clubhouse-inside',"Inside the Gumbowie Bowls Club clubhouse: wood-panelled walls covered in old team photos and trophies (no readable text), a bar with a bain-marie, laminex tables and plastic chairs, a ceiling fan, a raffle table with a meat tray (wrapped). Warm, slightly shabby, much loved.",GU2),
 ('bg','bowls-kitchen',"The bowls club kitchen: a cramped old commercial kitchen with a big steel pot on the stove, a hatch through to the clubhouse, a fridge covered in magnets and notes (no readable text), a small sink. Afternoon light.",GU2),
 ('bg','main-street',"Gumbowie main street: a quiet, fading country town, a wide empty road, a closed-down servo, a pub with an iron-lace verandah, a general store, a war memorial, a single bench, heat haze. Gently sad but warm.",GU2),
 ('bg','clinic-outside',"The Gumbowie medical clinic: a small brick country clinic with a ramp and a hand-painted sign shape (no words), a flowering bottlebrush, a ute parked out front.",GU2),
 ('bg','clinic-inside',"Inside the Gumbowie clinic: a small country GP's consulting room with an examination bed, a desk with a computer, anatomy posters (no readable text), a window onto paddocks.",GU2),
 ('bg','jayden-house',"Jayden's family's house in Gumbowie: a modest rented brick-veneer house with a footy goal made from two poles in the front yard, a Hills Hoist washing line, an electrician's ute in the drive.",GU2),
 ('bg','shed-inside',"Inside Des's corrugated-iron shed: a cluttered workbench, tools on a pegboard, jars of screws, an old radio, the framed 1989 newspaper clipping on the wall (blurred, no readable words), the pod's wooden door visible at the back. Warm dusty light through gaps in the iron.",['shed.jpg']),
 ('bg','yard-dawn',"Des's yard at dawn: exactly the framing of the reference but at first light, pink and gold sky, long shadows, mist low on the ground, a few kookaburras' silhouettes in the gum tree (tiny, distant).",GU2),
 ('bg','yard-rain',"Des's yard in a rare outback storm: exactly the framing of the reference but grey-purple sky, heavy rain, puddles in the red dirt, the shed lantern glowing.",GU2),
 ('bg','verandah-night',"Des's verandah at night: the cane chair, a flyscreen door glowing yellow, moths around a bare bulb, a starry sky over paddocks. Quiet and a little lonely.",['yard-verandah.png'] if False else GU2),
 _model(1012,'jayden-mum',"Dr Mele Moala, Jayden's mum, the town GP: Tongan-Australian, early 40s, warm and no-nonsense, practical clothes (blouse, slacks, comfortable shoes), a stethoscope round her neck, reading glasses pushed into her hair. Expressions: warm smile; tired at the end of a shift; 'don't you dare' look; laughing.",CREW),
 _model(1013,'jayden-dad',"Sione Moala, Jayden's dad, an electrician (sparky): Tongan-Australian, mid 40s, big and gentle, hi-vis work shirt, shorts, work boots, a tool belt, a cap. Expressions: big grin; concentrating; proud; mock-stern.",CREW),
 _model(1014,'bowls-regulars',"Three Gumbowie Bowls Club regulars on one sheet (front and three-quarter only, two expressions each): (1) Val, 70s, bowls whites and a sun visor, sharp and bossy, the club president; (2) Kevin, 80s, slow and kind, hearing aid, cardigan; (3) Sharon, 50s, runs the club kitchen, apron, big laugh. Original cartoon characters, Aussie country types, never mean caricatures.",CREW),
 _model(1015,'typhoid-mary',"Mary Mallon (Typhoid Mary), about 1907: a sturdy Irish-born cook in her late thirties, strong arms, hair pinned up, a long white apron over a dark dress, an early-1900s hat with a small brim, a covered cooking pot. Proud, stubborn, never thinks she's sick. Expressions: indignant; proud of her cooking; suspicious; hurt.",CREW),
 ('motion','mary','cook-stir',"Typhoid Mary (your saved 1015 model sheet) stirring a big pot on an unseen stove at waist height to her right, tasting from the spoon, satisfied. Loop.",['1015 model sheet (Typhoid Mary)'],'34R',True),
 ('motion','mary','indignant',"Typhoid Mary (1015) folds her arms, chin up, utterly indignant ('I've never been sick a day in my life').",['1015 model sheet (Typhoid Mary)'],'34R',False),
 ('motion','mary','serve-plate',"Typhoid Mary (1015) holds out a plate of food (draw it) to someone on her right with a proud smile.",['1015 model sheet (Typhoid Mary)'],'34R',False),
 ('motion','val','bowl',"Val the bowls president (1014) bends and rolls a bowl along the ground to her right with perfect technique, holds the follow-through, watches it.",['1014 model sheet (bowls regulars)'],'34R',False),
 ('motion','kevin','idle',"Kevin (1014) standing idle, leaning on a walking stick, kindly, one slow blink. Loop.",['1014 model sheet (bowls regulars)'],'34R',True),
 ('motion','sharon','laugh',"Sharon (1014) in her apron throws her head back in a big warm laugh, hand on her chest.",['1014 model sheet (bowls regulars)'],'34R',False),
 ('motion','mele','check-patient',"Dr Mele Moala (1012) listens with her stethoscope to an unseen patient's chest at her right, frowning, then nods.",['1012 model sheet (Jayden mum)'],'34R',False),
 ('motion','mele','talk',"Dr Mele Moala (1012) talking loop, calm and clear, one hand gesturing. Mouth closed.",['1012 model sheet (Jayden mum)'],'34R',True),
 ('motion','group','bowls-sick',"Group: three bowls club regulars (1014) sitting at a laminex table looking unwell: pale, one clutching his stomach, one fanning herself, one resting her head on her hand. Gentle, comic, never gross.",['1014 model sheet (bowls regulars)'],'wide',True),
 ('prop','meat-tray',"A classic Aussie raffle meat tray wrapped in cling film with a bow (no text).",GU2),
 ('prop','bowls-ball',"A single dark lawn bowl and a small white jack.",GU2),
 ('prop','potato-salad',"A big bowl of creamy potato salad with a serving spoon.",GU2),
 ('prop','cooking-pot',"Typhoid Mary's big enamel cooking pot with a lid.",GU2),
 ('prop','peach-ice-cream',"A glass dish of homemade peach ice cream (Typhoid Mary's famous dish).",GU2),
 ('art','thumb-ep3',"Thumbnail key art for Episode 3: Typhoid Mary (1015) in her apron proudly holding out a bowl of peach ice cream, while behind her the bowls club regulars look green and queasy; Jayden on the right staring at the bowl in horror. Leave the TOP THIRD empty for words.",['1015 model sheet (Typhoid Mary)']+J),
]
JOB10=[]
for k,it in enumerate(_g):
    n=1001+k
    if isinstance(it,dict): it=dict(it); it['n']=n; JOB10.append(it)
    elif it[0]=='motion': JOB10.append(M(n,it[1],it[2],it[3],it[4],view=it[5],loop=it[6]))
    else: JOB10.append(S(it[0],n,it[1],it[2],it[3]))

# ---------------------------------------------------------------- JOB 11: the germs and the immune system (science beats, all 10 episodes)
GR = ['strep-chain.png']
_m = [
 _model(1101,'strep',"Streptococcus pyogenes, the SEASON 1 FINAL BOSS: a chain of round purple-violet bacteria linked like beads (same design as REFERENCE strep-chain), glossy, with a leader at the front who has a mean, clever face and the rest of the chain as his minions. Show: the full chain from the side, the leader's face in four expressions (smug, furious, sneaking, defeated), and the chain coiled up like a snake. Scientifically shaped (spheres in chains), cartoon villain personality.",GR),
 _model(1102,'vibrio',"Vibrio cholerae (Ep2): a curved comma-shaped rod with one long whip-like tail, sickly yellow-green, glossy, fast and twitchy. Side view, front view, swimming pose, four expressions (sneaky, gleeful, startled, beaten). Scientifically shaped.",GR),
 _model(1103,'typhoid',"Salmonella Typhi (Ep3): a short rod-shaped bacterium covered in many thin wavy hair-like flagella, mustard yellow with brown spots, smug and sly (it hides in people who feel fine). Views and four expressions (innocent, smug, hiding, caught).",GR),
 _model(1104,'anthrax',"Bacillus anthracis (Ep5): long blocky rod-shaped bacteria joined end to end like a chain of boxcars, dark charcoal grey with a sinister red glow, plus its tough round spore form (an armoured little egg). Views and four expressions.",GR),
 _model(1105,'smallpox',"Variola (smallpox) virus (Ep4 and Ep8): a brick-shaped virus with a dumbbell-shaped core visible inside, dark grey-purple, red glowing eyes, heavy and menacing. Plus its harmless cousin cowpox: the same brick shape, pale tan, dopey and friendly. Both on one sheet with four expressions each.",GR),
 _model(1106,'ebola',"Ebola virus (Ep9): a long thin thread-like virus curled into a shepherd's crook / question-mark shape, pale sickly green-white, eerie and silent rather than cartoonish. Views and three expressions. Treat it with restraint: unsettling, not silly.",GR),
 _model(1107,'penicillium',"Penicillium mould (Ep7), a HERO: a fuzzy blue-green mould colony with little brush-shaped spore stalks like tiny broccoli, kind and slightly scruffy, the good guy. Views and four expressions (sleepy, brave, pleased, heroic).",GR),
 _model(1108,'immune-cast',"The immune system cast on one sheet: (1) a white blood cell (neutrophil), round, slightly blobby, determined, lilac; (2) a macrophage, big hungry blob that swallows germs; (3) Y-shaped antibodies, small, eager, glossy blue; (4) a memory cell that keeps a scrapbook of WANTED posters; (5) a red blood cell, red disc, a nervous bystander. Each in front view plus two expressions.",GR),
 ('motion','strep','chain-swim',"The Strep chain (your saved 1101) undulating through liquid like a snake, swimming to the right in place, leader in front. Loop.",['1101 model sheet (Strep)'],'34R',True),
 ('motion','strep','leader-laugh',"The Strep leader (1101) throws his head back in a villain laugh while the chain behind him wiggles with glee.",['1101 model sheet (Strep)'],'34R',False),
 ('motion','strep','split-multiply',"One Strep sphere (1101) swells and pinches in the middle and splits into two, then four, adding to the chain: binary fission, scientifically correct, gleeful.",['1101 model sheet (Strep)'],'34R',False),
 ('motion','strep','defeated',"The Strep chain (1101) sags, droops and breaks apart, the leader's face crumpling.",['1101 model sheet (Strep)'],'34R',False),
 ('motion','vibrio','swim',"Vibrio (1102) darting forward in place with its whip tail lashing, like a tadpole. Loop.",['1102 model sheet (Vibrio)'],'34R',True),
 ('motion','typhoid','hide',"Salmonella Typhi (1103) whistling innocently, then ducking behind something, then peeking out with a sly grin.",['1103 model sheet (Typhoid)'],'34R',False),
 ('motion','anthrax','spore-wake',"An anthrax spore (1104) cracks open and a rod bacterium stretches out of it like waking from a long sleep.",['1104 model sheet (anthrax)'],'34R',False),
 ('motion','smallpox','advance',"The smallpox virus (1105) floating forward menacingly, red eyes glowing, bobbing slowly. Loop.",['1105 model sheet (smallpox)'],'34R',True),
 ('motion','penicillium','release',"The Penicillium mould (1107) takes a deep breath and puffs out a soft cloud of blue-green spores and a shimmering wave (penicillin), heroic.",['1107 model sheet (Penicillium)'],'34R',False),
 ('motion','wbc','chase',"A white blood cell (1108) racing forward in place, blobby and determined, pseudopods reaching out. Loop.",['1108 model sheet (immune cast)'],'34R',True),
 ('motion','wbc','engulf',"A macrophage (1108) stretches around a small purple germ, swallows it whole, gulps, pats its belly.",['1108 model sheet (immune cast)'],'34R',False),
 ('motion','antibody','swarm',"A small cluster of Y-shaped antibodies (1108) flying forward eagerly in formation and latching onto something. Loop.",['1108 model sheet (immune cast)'],'wide',True),
 ('bg','micro-throat',"Microscopic world: the back of a sore human throat seen as a huge red, swollen cave of soft tissue with glistening mucus and inflamed tonsils like hills. Painterly, dramatic light. No germs. Not gross, more awe than disgust.",['micro-bloodstream.png']),
 ('bg','micro-skin',"Microscopic world: the surface of human skin as a landscape of overlapping flat cell 'tiles' and a deep sweat pore like a canyon, warm light. No germs.",['micro-bloodstream.png']),
 ('bg','micro-lung',"Microscopic world: inside a lung, clusters of tiny air sacs like glowing pink balloons, thin blood vessels winding around them. No germs.",['micro-bloodstream.png']),
 ('bg','micro-petri',"Microscopic world: the surface of a petri dish of agar seen up close: a golden jelly plain with cratered colonies of bacteria in the distance and a fuzzy blue-green mould forest on one side, a clear ring of empty ground between them (where the penicillin killed the bacteria).",['micro-bloodstream.png']),
 ('bg','micro-soil',"Microscopic world: grains of farm soil like boulders with tiny gaps between them, a dark, damp underworld where anthrax spores sleep for decades. No germs.",['micro-bloodstream.png']),
 ('bg','micro-wanted-wall',"The immune system's 'memory' as a place: a long gallery wall covered in old WANTED posters (blank pictures, no words), lit by warm lamps, like a sheriff's office in a body. No characters.",['micro-bloodstream.png']),
]
JOB11=[]
for k,it in enumerate(_m):
    n=1101+k
    if isinstance(it,dict): it=dict(it); it['n']=n; JOB11.append(it)
    elif it[0]=='motion': JOB11.append(M(n,it[1],it[2],it[3],it[4],view=it[5],loop=it[6]))
    else: JOB11.append(S(it[0],n,it[1],it[2],it[3]))

# ---------------------------------------------------------------- JOB 12: Season 1 historical heroes + their sets (Ep5, 7, 8, 9)
HREF = ['C1 Semmelweis.png','C6 John Snow.png'] + D
_h = [
 _model(1201,'pasteur',"Louis Pasteur, 1881, aged 58: French chemist, square greying beard, receding hair, intense deep-set eyes, a slight stiffness on his left side (from a stroke years earlier), black frock coat, waistcoat with a watch chain, a bow tie. Proud, stubborn, a showman. Expressions: confident; furious; anxious waiting; triumphant.",HREF),
 _model(1202,'koch',"Robert Koch, 1880s, aged about 38: German country doctor turned scientist, round wire spectacles, thinning hair, a full beard, neat dark suit, quietly precise and prickly. Expressions: cold stare; peering into a microscope; scornful; grudging respect.",HREF),
 _model(1203,'florey',"Howard Florey, 1941, aged 42: Australian-born Oxford professor (from Adelaide), lean, dark hair parted, a lab coat over a shirt and tie, tough, practical, dry humour, drives everyone hard. Expressions: determined; dry half-smile; exhausted; quietly devastated.",HREF),
 _model(1204,'oxford-team',"The Oxford penicillin team on one sheet (front and three-quarter, two expressions each): (1) Ernst Chain, 35, a brilliant excitable biochemist with wild dark hair and a big moustache, lab coat; (2) Norman Heatley, 30, a quiet inventive tinkerer with round glasses, sleeves rolled, holding a bedpan-shaped culture vessel; (3) one of the 'penicillin girls', a young woman lab assistant in 1940s overalls and headscarf.",HREF),
 _model(1205,'albert-alexander',"Albert Alexander, 1941, an Oxford police constable, 43, in a hospital bed in pyjamas: kind, tired face, a bandage on his face and scalp (no wounds shown). Front and three-quarter in bed, plus expressions: very ill and pale; brightening; smiling and recovering; weak again. Handle with care and dignity.",HREF),
 _model(1206,'fleming',"Alexander Fleming, 1928, aged 47: Scottish scientist, bow tie, lab coat, neat moustache, slightly messy, twinkly, a man whose untidy lab changed the world. Expressions: puzzled; delighted 'that's funny'; shrugging; smoking-pipe calm (no cigarette needed, pipe unlit).",HREF),
 _model(1207,'smallpox-hunters',"Smallpox eradication, 1970s, on one sheet: (1) a WHO vaccinator in a short-sleeved field shirt with a satchel and a bifurcated needle, (2) a local health worker in a village-appropriate outfit carrying a wanted-style reward poster (blank), (3) Ali Maow Maalin, 23, a hospital cook in Merca, Somalia, 1977, the last person to catch natural smallpox, friendly and young (he later became a polio vaccinator). Respectful, warm, accurate dress. Two expressions each.",HREF),
 _model(1208,'adadevoh',"Dr Ameyo Stella Adadevoh, 2014, aged 57: a Nigerian physician (endocrinologist) at a Lagos hospital, short natural hair, glasses, a white doctor's coat over professional clothes, calm, steely and kind. A real person who died recently: draw her with respect and dignity, never as a caricature. Expressions: focused; resolute ('He stays'); compassionate; tired but standing firm.",HREF),
 ('bg','pouilly-field',"Pouilly-le-Fort, France, May 1881: a farm field with a wooden pen of sheep (draw sheep small and distant only as part of the set), a crowd's grandstand of benches (empty), a tent, French countryside, bright spring sun. The setting for a public experiment.",['gumbowie.jpg']),
 ('bg','pasteur-lab',"Pasteur's laboratory, Paris, 1880s: wooden benches with swan-neck flasks, glassware, an incubator, a microscope, gas lamps, high windows. Warm and busy.",['gumbowie.jpg']),
 ('bg','koch-lab',"Robert Koch's small home laboratory, Wollstein, 1876: a cramped room behind his doctor's surgery, a microscope by the window, petri dishes, a curtain dividing it from the waiting room. Quiet, precise, colder light than Pasteur's.",['gumbowie.jpg']),
 ('bg','oxford-lab-1941',"The Sir William Dunn School of Pathology, Oxford, 1941: a wartime lab crammed with improvised equipment: rows of bedpan-shaped ceramic culture vessels, milk churns, bathtubs, copper tubing, a bookcase repurposed as a rack, blackout curtains. Busy, makeshift, heroic.",['gumbowie.jpg']),
 ('bg','radcliffe-ward',"The Radcliffe Infirmary, Oxford, 1941: a long wartime hospital ward with iron beds, white sheets, tall windows with blackout tape crosses, a nurse's desk. Quiet, clean, hopeful.",['gumbowie.jpg']),
 ('bg','fleming-lab',"Alexander Fleming's cluttered lab at St Mary's Hospital, London, 1928: a window over the street, a bench piled with stacked petri dishes, a microscope, a sink full of glassware. Untidy and charming.",['gumbowie.jpg']),
 ('bg','somali-village',"A Somali coastal town, Merca, 1977: whitewashed low buildings, a sandy street, a hospital gate, palms and the Indian Ocean beyond, bright sun. Respectful, accurate, warm.",['gumbowie.jpg']),
 ('bg','lagos-hospital',"A private hospital in Lagos, Nigeria, 2014: a clean modern reception and corridor with a nurses' station, plants, a security door at the end, afternoon light through blinds. Calm, professional, ordinary (the drama comes from what happens here).",['gumbowie.jpg']),
 ('prop','swan-neck-flask',"A glass swan-neck flask with clear broth inside, the long S-shaped neck, 1860s.",['gumbowie.jpg']),
 ('prop','bifurcated-needle',"A bifurcated smallpox vaccination needle (a small two-pronged steel needle), close up, plus a small vaccine vial.",['gumbowie.jpg']),
 ('prop','bedpan-vessel',"Heatley's bedpan-shaped ceramic penicillin culture vessel (flat, rectangular, with a spout), cream glaze.",['gumbowie.jpg']),
 ('prop','penicillin-bottle',"A small 1941 glass bottle of yellow penicillin with a rubber stopper and a handwritten label shape (no words).",['gumbowie.jpg']),
]
JOB12=[]
for k,it in enumerate(_h):
    n=1201+k
    if isinstance(it,dict): it=dict(it); it['n']=n; JOB12.append(it)
    elif it[0]=='motion': JOB12.append(M(n,it[1],it[2],it[3],it[4],view=it[5],loop=it[6]))
    else: JOB12.append(S(it[0],n,it[1],it[2],it[3]))

def load_items(path):
    # JOB 13+ are kept as data: docs/prompts/items/jobNN.json = {num, slug, title, intro, items:[{kind, n, who/name, action, view, loop, desc, ref}]}
    j = json.load(open(path))
    return j['num'], j['slug'], j['title'], j['intro'], j['items']

if __name__ == '__main__':
    import glob as _g
    for _p in sorted(_g.glob('docs/prompts/items/job*.json')): write_job(*load_items(_p))
    write_job(5, 'ep1-finishing-kit', 'Episode 1 finishing kit', "Ep1 needs close-up dialogue (mouth charts), close-up acting beats, thumbnail art and channel key art.", JOB05)
    write_job(6, 'ep2-motion', 'Episode 2 motion list (John Snow, London 1854)', "Episode 2: cholera in Soho, 1854. The cast sheet REFERENCE – C7 1854 cast.png shows Reverend Whitehead (curly hair, dog collar), Lizzie (girl in a bonnet), the stout Board chairman (purple coat), a grey Board member/official with a book, and a burly workman with a spanner. Views marked 34R-seated: three-quarter right, sitting in the named chair. Views marked wide: a small group, same rules.", JOB06)
    write_job(8, 'crew-library-2', 'Crew library part 2 (reused every episode)', "More everyday actions for the five crew, reused in every episode. Views: front = facing the viewer; back = facing away; 34R-ground = Beryl standing on the ground; 34R-fly = hovering; 34R-seated = sitting on the named seat; wide = a group.", JOB08)
    write_job(9, 'ep3-jenner', 'Episode 3 (Jenner & smallpox, Gloucestershire 1796)', "Episode 3: Edward Jenner and the first vaccine, 1796. Items 901-905 are CHARACTER MODEL SHEETS: make them first, then use them as the reference for every later item that names them. Backgrounds referencing gumbowie.jpg use it for STYLE and palette only.", JOB09)
    write_job(10, 'gumbowie-world', 'Gumbowie world, locals and Typhoid Mary (Ep3 and every episode)', "Des's home town, used in every episode, plus Ep3's bowls-club outbreak. Items marked model are CHARACTER MODEL SHEETS: make them first in their group and use your saved sheet as the reference for every later item that names it.", JOB10)
    write_job(11, 'germs-immune-cast', 'The germs and the immune system (science beats, all of Season 1)', "Every episode has short science beats where we shrink down and see the germs. These are the recurring villains, heroes and microscopic places. Model sheets first, then use them for the motion items.", JOB11)
    write_job(12, 'season1-heroes', 'Season 1 historical heroes and their places (Ep5, 7, 8, 9)', "Character model sheets and sets for later Season 1 episodes. These are real people: draw them accurately for their time and place, with respect, in our cartoon style.", JOB12)
    write_job(7, 'ep2-sets-props', 'Episode 2 sets & props (London 1854)', "Episode 2: cholera in Soho, 1854. Each new angle of an existing set must look like the SAME place as its reference: same buildings, materials, lamps and colours.", JOB07)
