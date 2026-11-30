# Builds the Episode 1 master motion list (docs/motion/ep1-motion-list.md + .json + the ChatGPT instructions text).
# Order = most reusable first: crew core library, then Ep1 historical cast, then Ep1 one-off story moments.
# Every item = one ChatGPT image = one 12-frame action sheet (4x3 grid), cut later by scripts/cut_action.py.
import json

REF = {
    'des': 'REFERENCE – des-2d.png', 'mate': 'REFERENCE – mate-2d.png', 'jayden': 'REFERENCE – jayden-2d.png',
    'beryl': 'REFERENCE – beryl-2d.png', 'craig': 'REFERENCE – craig-2d-clean.png',
    'semmelweis': 'REFERENCE – C1 Semmelweis.png', 'anna': 'REFERENCE – C3 Anna.png',
    'kolletschka': 'REFERENCE – C4 Kolletschka.png (design only: use his standing figure; never draw the dissection)',
    'doctor': 'REFERENCE – C5 1847 cast.png (the young doctor in a waistcoat, 3rd figure top row)',
    'student': 'REFERENCE – C5 1847 cast.png (the nervous student, 2nd figure top row)',
    'senior': 'REFERENCE – C5 1847 cast.png (the senior physician with the gold watch chain, 4th figure top row)',
    'member': 'REFERENCE – C5 1847 cast.png (the bald physician with spectacles, 1st figure bottom row)',
    'nurse': 'REFERENCE – C5 1847 cast.png (the nurse in the grey dress and apron, 2nd figure bottom row)',
    'priest': 'REFERENCE – C5 1847 cast.png (the priest with the bell, 4th figure bottom row)',
    'group': 'REFERENCE – C5 1847 cast.png (same 1847 style and costumes)',
}

items = []
def add(who, action, desc, loop=False, view='34R'):
    items.append({'n': len(items) + 1, 'who': who, 'action': action, 'view': view, 'loop': loop, 'desc': desc})

# ---------- A. CREW CORE LIBRARY (reused in every episode) ----------
# Des (approved test style)
add('des', 'idle-breathe', 'Subtle standing idle: chest rises and falls once, one slow blink around frames 6-7. Tiny movement.', True)
add('des', 'explain', 'Explaining something he is sure about: right hand lifts palm-up to chest height, earnest forward lean, two little emphasis beats, settles.')
add('des', 'point', 'Points off to the right: arm pulls back, swings out to a straight index-finger point with a slight overshoot, holds with a confident nod, drops.')
add('des', 'shrug', 'Big honest shrug: shoulders to his ears, palms up, eyebrows up, bottom lip out; holds; drops.')
add('des', 'nod-yes', 'Two slow sincere nods, eyes closed on the downbeats; the hat brim dips clearly with the head.')
add('des', 'shake-no', 'Slow gentle head shake (left, right, left, centre), mouth pulled to one side: a polite "nah".')
add('des', 'double-take', 'Glances right casually, back to front, then snaps back right with wide eyes and the hat brim lifted; holds; blinks and settles.')
add('des', 'laugh', 'Warm wheezy chuckle: shoulders bounce three times, eyes squeezed shut, moustache lifted by a grin, hand on belly.')
add('des', 'neck-scratch', 'Sheepish: hand scratches the back of his neck under the hat twice, eyes look away, small embarrassed smile.')
add('des', 'think', 'Hand to chin, two slow strokes of the moustache, eyes up to the side, small "hmm" nod, hand drops.')
add('des', 'wince', 'Recoils slightly at something gross (squash), face scrunched, one hand half-raised; holds; recovers to a polite face.')
add('des', 'turn-to-camera', 'Turns head and shoulders to look straight at the viewer, deadpan, one blink, turns back. Feet stay planted.')
add('des', 'talk-gesture-a', 'Talking loop: relaxed chatty gestures with one hand at waist height, small head bobs. Mouth closed (mouths are added later).', True)
add('des', 'talk-gesture-b', 'Talking loop: both hands open in front of him, sincere, explaining a simple fact. Mouth closed.', True)
add('des', 'listen', 'Listening loop: weight shifts slightly, small nod, hands hooked in his belt. Mouth closed.', True)
add('des', 'walk', 'Walk cycle in place (treadmill): one full stride, frames 1-6 right foot steps forward, 7-12 left foot steps forward; easy unhurried country walk, arms swinging gently.', True, '34R-walk')
add('des', 'turn-around', 'Turns from facing right to facing left in 12 drawings (3/4 right, profile, front, 3/4 left). Feet shuffle on the spot.', False, 'turn')
add('des', 'walk-toward', 'Walk cycle in place facing the viewer (front view), one full stride, relaxed.', True, 'front-walk')

# Mate
add('mate', 'idle-sway', 'Idle loop: gentle tree-like sway, leaves rustle, one slow blink of her seed-pod eyes.', True)
add('mate', 'writing', 'Writing in her small notebook with a pencil, looks down, two short scribbles, small satisfied tilt.', True)
add('mate', 'look-up', 'Looks up from her notebook with bright curious eyes, leaves perk up.')
add('mate', 'bloom-happy', 'Delighted: eyes widen, tiny white gum blossoms open across her canopy, arms lift slightly.')
add('mate', 'droop-confused', 'Confused: leaves droop one by one, eyes narrow and look at her notebook, slight head tilt.')
add('mate', 'alarmed', 'Alarmed: leaves fluff out, eyes go wide, body straightens tall and stiff; holds; slowly relaxes.')
add('mate', 'lean-close', 'Leans in very close to look at something small (to the right), eyes narrowing into a focused squint; holds.')
add('mate', 'introduce', 'Formal introduction: places one hand on her chest, small bow of her canopy ("I am Mate"), straightens proudly.')
add('mate', 'cross-out', 'Crosses something out in her notebook with a firm line, pauses, writes a new line underneath.')
add('mate', 'talk-gesture', 'Talking loop: precise little hand gestures, canopy rustles in rhythm with speech (she has no mouth).', True)
add('mate', 'listen', 'Listening loop: attentive, eyes on the speaker, occasional leaf twitch, pencil ready.', True)
add('mate', 'walk', 'Walk cycle in place: long, careful, root-like steps, slight sway, one full stride over 12 drawings.', True, '34R-walk')
add('mate', 'turn-around', 'Turns from facing right to facing left in 12 drawings. Roots shuffle on the spot.', False, 'turn')
add('mate', 'turn-page', 'Turns a page in her notebook and smooths it flat, then looks at it.')

# Jayden
add('jayden', 'idle', 'Idle loop: relaxed weight shift, hands in shorts pockets, easy half-smile, one blink.', True)
add('jayden', 'phone-scroll', 'Scrolling his phone held low, thumb flicks twice, small amused smile.', True)
add('jayden', 'look-up-phone', 'Looks up from his phone, eyebrows up, lowers the phone.')
add('jayden', 'talk-gesture-a', 'Talking loop: casual, one hand gesturing loosely, friendly head movements. Mouth closed.', True)
add('jayden', 'talk-gesture-b', 'Talking loop: both hands up, palms out, playful disbelief ("bro"). Mouth closed.', True)
add('jayden', 'grin-nod', 'Slow growing grin and a couple of small nods, genuinely impressed.')
add('jayden', 'laugh', 'Big warm laugh, head back a little, shoulders shaking, hand on his knee at the peak.')
add('jayden', 'hands-on-head', 'Worried: both hands go up onto his curly head, eyes wide; holds; hands come down.')
add('jayden', 'point', 'Points to the right casually, eyebrows up, quick nod.')
add('jayden', 'shrug', 'Easy shrug with a half-smile, palms up, unbothered.')
add('jayden', 'fist-bump-offer', 'Offers a fist bump down to someone short in front of him (waist height), holds it out hopefully.')
add('jayden', 'listen', 'Listening loop: nods along, arms loosely folded, attentive and friendly. Mouth closed.', True)
add('jayden', 'walk', 'Walk cycle in place: relaxed teenage walk, slight bounce, arms swinging, one full stride.', True, '34R-walk')
add('jayden', 'turn-around', 'Turns from facing right to facing left in 12 drawings.', False, 'turn')

# Beryl
add('beryl', 'perch-idle', 'Perched (on an unseen beam, feet gripping): feathers ruffle, head tilts, one blink.', True, '34R-perch')
add('beryl', 'nervous-titter', 'Tiny nervous titter: beak opens slightly, shoulders lift, eyes dart, quickly stops herself.', False, '34R-perch')
add('beryl', 'mortified', 'Mortified shrink: feathers flatten, head sinks into her body, eyes squeeze shut; holds.', False, '34R-perch')
add('beryl', 'cackle', 'Full uncontrollable kookaburra cackle: head thrown back, beak wide, wings out, body shaking (peak frames 5-8), then freezes, horrified.', False, '34R-perch')
add('beryl', 'warm-chuckle', 'Small warm chuckle: eyes crinkle, beak opens a little, cheeks puff, pleased.', False, '34R-perch')
add('beryl', 'head-tilt', 'Curious head tilt one way, then the other, blinks.', False, '34R-perch')
add('beryl', 'talk', 'Talking loop: beak opens and closes softly, small head movements, a little nervous.', True, '34R-perch')
add('beryl', 'hop', 'Two small hops along the perch to the right, wings flick for balance.', False, '34R-perch')
add('beryl', 'fly', 'Flight cycle: wings beating in place, body level, one full wingbeat over 12 drawings.', True, '34R-fly')
add('beryl', 'whisper', 'Leans in and whispers behind a wing, eyes darting.', False, '34R-perch')

# Craig
add('craig', 'asleep', 'Asleep lying flat, slow breathing loop (body rises and falls once), tiny ear twitch.', True)
add('craig', 'one-eye', 'Asleep, then one eye slowly opens halfway, looks, and closes again.')
add('craig', 'slow-blink', 'Awake and standing on four legs: one very slow, knowing blink.')
add('craig', 'walk', 'Walk cycle in place: a slow, heavy wombat trundle on four legs, one full stride.', True, '34R-walk')
add('craig', 'get-up', 'Gets up from lying flat onto four legs, unhurried, a small shake.')
add('craig', 'sit-up', 'Sits back on his haunches to look at something, front paws resting on his belly.')
add('craig', 'sniff', 'Lowers his broad nose and sniffs the ground twice, then looks up.')
add('craig', 'talk', 'Sitting on his haunches, one dry line: mouth closed (added later), tiny head movement, very little else.', True)

# ---------- B. EPISODE 1 HISTORICAL CAST (reused within Ep1 and any later 1840s Vienna scenes) ----------
add('semmelweis', 'idle-tired', 'Standing idle loop: tired, intense, slight stoop, one blink, breathing.', True)
add('semmelweis', 'talk-gesture-a', 'Talking loop: precise, frustrated hand gestures at chest height. Mouth closed.', True)
add('semmelweis', 'talk-gesture-b', 'Talking loop: tapping two fingers on an open ledger he holds, insistent. Mouth closed.', True)
add('semmelweis', 'ledger-read', 'Reading a ledger held in one hand, finger running down the page, frowning.', True)
add('semmelweis', 'ledger-close', 'Closes the ledger slowly and lowers it, defeated.')
add('semmelweis', 'letter-still', 'Holding a letter, very still: only breathing and one slow blink. Grief.', True)
add('semmelweis', 'realisation', 'Slowly lifts his head, then looks down at his own open hands, horrified realisation.')
add('semmelweis', 'run', 'Run cycle in place: urgent, coat tails flying, one full stride.', True, '34R-run')
add('semmelweis', 'stop-shout', 'Stops and throws a hand out flat, shouting "STOP" (mouth open wide in this one), body leaning forward.')
add('semmelweis', 'point-basin', 'Points sharply down to his right at a basin, stern: "Wash."')
add('semmelweis', 'guard', 'Standing guard by a door, arms folded, watching people pass; a small stern nod.', True)
add('semmelweis', 'smile', 'A rare warm smile breaking through, shoulders relax, a small laugh.')
add('semmelweis', 'present-numbers', 'Lays a sheet of numbers down on a table in front of him and spreads his hands over it, pleading.')
add('semmelweis', 'angry-letter', 'Seated at a desk writing furiously, stabs the full stop, crumples a page.', True)
add('semmelweis', 'walk', 'Walk cycle in place: brisk and tense, one full stride.', True, '34R-walk')
add('anna', 'plead-arm', 'Heavily pregnant, standing, grabs a nurse\'s arm (arm only partly in frame) and pleads, frightened.')
add('anna', 'bed-grip', 'Lying in a hospital bed, pale, gripping the sheet, shallow breathing.', True, 'bed')
add('anna', 'bed-talk', 'Lying in bed, turns her head and talks softly. Mouth closed.', True, 'bed')
add('anna', 'bed-half-smile', 'In bed, a tired half-smile appears.', False, 'bed')
add('anna', 'bed-fever', 'In bed with fever: restless, turns her head side to side, eyes closed.', True, 'bed')
add('anna', 'baby-rock', 'Sitting up in bed holding her newborn wrapped in a blanket, gently rocking, smiling down.', True, 'bed')
add('anna', 'grateful', 'Sitting up with the baby, looks up gratefully to someone at her right ("You stayed").', False, 'bed')
add('anna', 'sleep', 'Asleep in bed, peaceful breathing.', True, 'bed')
add('kolletschka', 'teach', 'Teaching loop, waist-up, sleeves rolled: warm, animated gestures, pointing down at an unseen table. No body shown.', True)
add('kolletschka', 'laugh', 'Big hearty laugh, head back, belly shaking.')
add('kolletschka', 'wave-over', 'Waves someone over to him, smiling: "Ignaz! Come here."')
add('kolletschka', 'finger-nick', 'Flinches at a tiny nick on his fingertip (one small red bead, no gore), shakes his hand, wipes the finger on his coat, cheerful.')
add('kolletschka', 'carry-on', 'Cheerful wave of the hand: "Carry on." Smiling.')
add('kolletschka', 'talk', 'Talking loop: friendly, chatty. Mouth closed.', True)
add('doctor', 'hurry-drying', 'Walk cycle in place: hurrying, drying his hands on his coat as he goes.', True, '34R-walk')
add('doctor', 'stop-surprised', 'Stops short, surprised, eyebrows up, looking down at someone.')
add('doctor', 'confused-talk', 'Confused, polite talking loop: "...Good evening, mate?" Mouth closed.', True)
add('doctor', 'complain', 'Grumbling while scrubbing his hands at a basin, rolling his eyes.')
add('student', 'scalpel-slip', 'Nervous, holding a small scalpel; his hand slips and he gasps, hands up (no blood, no body shown).')
add('student', 'wipe-coat', 'Wipes his hands carelessly on his coat.')
add('student', 'walk-stairs', 'Walking up stairs in place (one full stride climbing), casual.', True, '34R-walk')
add('student', 'freeze', 'Mid-step, freezes in fright, one foot raised, eyes wide.')
add('student', 'scrub-basin', 'Scrubs his hands in a basin, grimacing at the smell.', True)
add('senior', 'talk-smug', 'Talking loop: smug, superior, one hand on his lapel. Mouth closed.', True)
add('senior', 'polite-laugh', 'Polite, dismissive laugh, glancing at others.')
add('senior', 'dismiss', 'Waves a hand dismissively without looking at the papers.')
add('senior', 'lean-who', 'Leans down, peering over his spectacles: "And who is this boy?"')
add('member', 'laugh', 'Laughs behind his hand, shoulders shaking.')
add('member', 'whisper', 'Leans to his right and whispers to a colleague, smirking.')
add('nurse', 'walk', 'Walk cycle in place: brisk, practical.', True, '34R-walk')
add('nurse', 'escort', 'Guiding someone gently by the arm (other person not shown), kind but firm.')
add('priest', 'bell-walk', 'Walk cycle in place, ringing a small hand bell solemnly.', True, '34R-walk')
add('group', 'students-watch', 'Three 1847 medical students standing in a cluster watching something, small shifts and whispers.', True)
add('group', 'physicians-laugh', 'Three senior physicians around a table laughing politely together.')
add('group', 'patients-beds', 'A row of three hospital beds with women resting, gentle breathing.', True, 'wide')

# ---------- C. EPISODE 1 ONE-OFF STORY MOMENTS (script order) ----------
add('des', 'hinge-inspect', 'Crouched at a door hinge (door not drawn), screwdriver in hand, peering closely, gives it a little twist. (Act 1)')
add('des', 'jiggle-door', 'Grips an unseen door handle and jiggles it with both hands, leaning back, then it gives. (Act 1)')
add('des', 'admire-brass', 'Crouched, admiring a brass door handle (not drawn), runs a thumb over it lovingly, sighs. (Act 2)', True)
add('beryl', 'cackle-exit', 'After a cackle, mortified, she hops down and shuffles off to the right with her head lowered. (Act 3)', False, '34R-perch')
add('des', 'oil-hinge', 'Crouched, gently oiling a hinge with a small oil can, mostly to have something to do. (Act 4)', True)
add('jayden', 'realisation', 'Slow realisation: smile fades, eyes widen, hand half-raised: "Wait..." (Act 4)')
add('mate', 'urgent', 'Turns sharply to her left, leaves bristling, one hand reaching out: "Desmond." (Act 4)')
add('jayden', 'actually-did-it', 'Slow disbelieving grin spreads, shakes his head: "Bro... he actually did it." (Act 5)')
add('jayden', 'air-bump', 'Holds a fist bump down, gets no response, bumps the air near it anyway and grins. (Act 5)')
add('des', 'team-effort', 'Modest: waves the praise away with one hand, ducks his head: "Team effort." (Act 5)')
add('semmelweis', 'hang-sign', 'Nails a sign that says WASH onto a wall to his right with a few hammer taps. (Act 5)')
add('doctor', 'grudging-wash', 'Rolls his eyes and dunks his hands in a basin, grumbling. (Act 5)')
add('jayden', 'hold-chart', 'Steps forward holding up a paper chart with a falling line on it, earnest. (Act 6)')
add('des', 'hat-in-hands', 'Holds his hat against his chest with both hands, sincere, talking (mouth closed). (Act 6)', True)
add('semmelweis', 'leave', 'Turns away and walks off to the left, shoulders slumped, carrying a small case. (Act 6)')
add('craig', 'tin-brush', 'Sitting up, opens a small old mint tin, places a tiny nail brush inside, looks for a moment, closes it. (Tag)')
add('des', 'write-note', 'Crouched, writes a small note on a scrap of paper against his knee, tucks it somewhere to his right. (Tag)')
add('des', 'swap-hinge', 'Crouched at a door (not drawn), unscrews one hinge and screws in another, careful and pleased. (Tag)')
add('mate', 'pen-hovers', 'Pen hovers over her notebook page, unmoving; one leaf slowly droops; she writes a short line. (Tag)')
add('des', 'fine-tune', 'Reaches out to an unseen door and gives it a small, confident adjustment: "Righto. Next one." (Tag)')
add('des', 'dunny-exit', 'Steps out of an outhouse doorway (door not drawn) and stops, looking at something to his right. (Stinger)')
add('des', 'almost-washes', 'Looks at a small tin sink, thinks about it, slowly reaches for the tap... (Stinger)')
add('des', 'hello-hinge', 'Hears a squeak behind him, turns, pleased: "Hello." Crouches to look, wiping his hands on his shorts. (Stinger)')

json.dump(items, open('docs/motion/ep1-motion-list.json', 'w'), indent=1)

def fname(it):
    return f"{it['n']:03d}_{it['who']}_{it['view']}_{it['action']}_12f.png"

RULES = """SHARED RULES (every item):
- One image per item: a 4 by 3 grid of 12 equal cells, read left to right, top row first: 12 hand-drawn animation frames, like a page from a classic 2D animator's flipbook.
- Use the item's REFERENCE image (in this folder) as the exact character design and style: same face, proportions, costume, colours, painterly 2D storybook look and line weight.
- Transparent background (if impossible: flat pure green #00FF00). No borders, no floor, no cast shadows, no text, no props unless the item names them.
- Exactly the same character, size and proportions in every frame, as if traced on a light table.
- View: 3/4 facing right unless the item says otherwise. Same camera in every frame, no zoom.
- The body stays anchored in the same spot in every cell (feet planted; for "bed" items the bed stays still; walk/run cycles are in place, like on a treadmill).
- Small, even changes between neighbouring frames so the motion is smooth. Natural, slightly loose movement with anticipation, follow-through and overlapping action (hair, coat tails, hat brims and leaves lag a little), like classic Disney-era hand-drawn animation, never stiff puppet poses.
- Items marked LOOP: frame 12 must flow straight back into frame 1. Other items: frame 1 and frame 12 are the character's relaxed neutral pose.
- Mouths: keep the mouth CLOSED unless the item says otherwise (talking mouths are added separately).
- Lighting from the upper left, warm, the same in every frame.
- Keep it family-friendly: no gore, no bodies shown in the morgue, illness shown only through pale faces and tired eyes.
- Colours must match each character's REFERENCE image exactly. Des's shirt is a muted SLATE GREY-BLUE, exactly as in his reference (not bright or sky blue)."""

lines = [f"EPISODE 1 MOTION LIST: {len(items)} items. One ChatGPT image per item.",
         "Work down the list in order. Before starting, check which numbered files are already saved in this folder and continue from the first missing number.",
         "Save each finished image into this folder with exactly the file name shown.", "", RULES, "", "ITEMS:"]
sec = {1: 'A. CREW CORE LIBRARY (reused in every episode)'}
first_hist = next(i['n'] for i in items if i['who'] == 'semmelweis')
first_one = next(i['n'] for i in items if 'Act 1' in i['desc'])
sec[first_hist] = 'B. EPISODE 1 HISTORICAL CAST'
sec[first_one] = 'C. EPISODE 1 STORY MOMENTS (script order)'
md = ["# Episode 1 master motion list", "", f"{len(items)} sheets, one ChatGPT image each (12 drawings per sheet, {len(items)*12} drawings).",
      "Generated by `scripts/ep1_motion_list.py`; machine-readable copy `docs/motion/ep1-motion-list.json`.", ""]
for it in items:
    if it['n'] in sec:
        lines += ["", f"== {sec[it['n']]} =="]; md += ["", f"## {sec[it['n']]}", ""]
    view = {'34R': '', '34R-walk': ' (in-place cycle)', '34R-run': ' (in-place cycle)', 'turn': ' (turning)', 'front-walk': ' (FRONT view, walking toward the viewer)',
            '34R-perch': ' (perched)', '34R-fly': ' (flying, in place)', 'bed': ' (in bed)', 'wide': ' (wide group)'}[it['view']]
    tag = ' [LOOP]' if it['loop'] else ''
    lines.append(f"{it['n']:03d}. {it['who'].upper()}{view}{tag}: {it['desc']}  | Reference: {REF[it['who']]}  | Save as: {fname(it)}")
    md.append(f"{it['n']:03d}. **{it['who']}** `{it['action']}`{view}{tag}: {it['desc']}")
open('/tmp/ep1-instructions.txt', 'w').write('\n'.join(lines))
open('docs/motion/ep1-motion-list.md', 'w').write('\n'.join(md) + '\n')
from collections import Counter
print(len(items), dict(Counter(i['who'] for i in items)), 'first hist', first_hist, 'first story', first_one)
