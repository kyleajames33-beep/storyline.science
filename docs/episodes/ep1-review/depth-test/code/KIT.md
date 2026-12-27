# Moving-parts kit (28 Dec). Kyle: "way better", now do it in every scene of both episodes
Goal: nobody ever swaps from one whole drawing to another while on screen. Arms, hands, heads and bodies move as separate parts made from the DRAWN art.
## Shared files: read only, only the lead edits them
- puppet.py: Spring, Act(keys,T0,T1,rest=) (targets followed late, with overshoot), headim, turn() (slide a face round the head), limb, arc, stamp, cutp, pmask, _ink, over4
- parts2.py: semm2(d,T,M,p,keys) Semmelweis standing (OG/OH face). hands: 'rest' 'palm' 'point'. Low = drawn lower arm as a 2-bone mesh, lift() = pull a sleeve/hand out of a drawing with its ink, sleeve() = coat sleeve merged into the shoulder, REST
- jaypup.py: jay2 (Jayden, hands 'rest' 'open'), des3 (Des with the sandwich), skinlift(), RESTJ
- scale.py fitcam(room,eye,ppu,Zc,X=,zoom=): puts the room's horizon at a grown man's eyes. ppu = pixels from his eyes to his feet = drawing's eye-to-floor x scale (Semm 986-1010, Des 1222, in the office drawings). Zc about 2.4 to 3.2. People sitting on the floor: use what a standing man's ppu would be at that scale and put the horizon at HIS eye height.
- ptest.py = worked example of a whole shot. Semmelweis palm angles: hand = forearm-33 (far side), +33 (near side, flipped).
## Rules
- Work on a COPY of your scene file (pN.py) and put new parts in your own file. Never edit a file others import. Never touch cut/ files that exist; new cut files get new names.
- EVERY python job that draws goes through ./q.sh (two at a time on this machine, 3 GB each). No other way. Scratch pictures: /tmp/<your letter>-*.jpg, never /tmp/s.jpg, /tmp/z.jpg, /tmp/y.jpg.
- Keep every shot's start, length, words, mouth timing and sound exactly as they are: frame counts must not change. Keep story props and actions.
- Moves: small wind-up, late start, overshoot, settle; forearm trails upper arm, hand trails both; hand drawings change only mid fast move. Listeners react (head, shoulders) but don't fidget. Planted feet stay planted.
- Hands really hold things; nothing moves by itself; nobody overlaps or touches a neighbour by accident; thumbs on the right side; no angry Des; flat colour only (no glow, texture, soft 3D).
- Look at full-size crops of every join, and step through every fast move frame by frame, before calling a shot done.
- Do not render the whole scene: the lead renders. A short render of a tricky move is fine.
- No Gemini, ChatGPT, ElevenLabs, browser, git, messages to Kyle.
