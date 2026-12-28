# The real Des, traced and jointed (28 Dec 2026)
Status: **approved by Kyle, 28 Dec 2026 ("Yes way better").** This is the method for both episodes.

Des is traced from his approved drawing (`des-day.png`) into separate flat shapes, and the sandwich hand comes from the approved crew drawing. Nothing is made up and nothing is 3D. Joints move the points of the shapes, so lines stay clean: hips, back, shoulders, elbows, wrists, knees, boots, neck, hat, hair, brows, eyelids, eyes, moustache and jaw.

- `build.py` traces the drawing and finishes the hidden edges (writes `des.json`)
- `des2d.js` the joints and the drawing order
- `scene.js` the acting (walk from planted boots, bite, getting caught); `go.sh 238 v.mp4` renders it
- `snd.py` sound, from the Episode 1 recordings

Known limit: one drawing means one angle. A proper turn of the head or body needs another approved drawing, traced the same way.
