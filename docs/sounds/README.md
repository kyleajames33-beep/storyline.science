# Sound effects: real recordings, chosen by ear
Two free collections, both CC0 (their own readmes say so, read 2 Jan 2027): `github.com/lavenderdotpet/CC0-Public-Domain-Sounds` (commit f2b6264f) and `github.com/wyzowl/sfx-kit`. They lie in `/home/claude/w/sfxlib/` and are not in this repo.

1. `build_reel.py` puts the candidates on one reel, each with its number on the screen (`reel.json`: number, file, cut).
2. ChatGPT (6.3 Astra Pro) listens through the Video Understanding app and says what each one really sounds like, and which is best.
3. `take.py` cuts the chosen ones out at the same loudness.

| For | Number | What ChatGPT heard |
|---|---|---|
| James spits | A5 (A11 squeaked in the film) | a small, slightly sneezy spit |
| Jayden spits | A4 | a puff from the lips, then wet drops landing |
| the clasp | B1, with B4 quietly under it | a fleshy palm slap, a wet bubble |
| the shake | nothing: every squelch was heard as something else in the film | |
| Mate writes (not used at the moment) | D2 | uneven strokes, like somebody forming words |
| bare feet on stone | nothing was good; B1, B3 and E2 in layers | |

`mk.py` puts a line together from pieces of older recordings of the same voice (tried on "Is that clean?"; it sounded right, but the line itself was wrong and is out).
