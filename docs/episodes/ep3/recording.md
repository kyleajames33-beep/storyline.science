# Episode 3: the recording (31 Dec 2026)

Script v4, 166 lines, two takes of everything, then three takes of the lines that weren't clean. Sheet: `lines.py`; which take is used: `picks.py`; timing: `scenes.py` (all copied into `recording/`).

**Three lines changed while recording, because of how they sounded** (Proposed, Claude):
| Script v4 | Recorded | Why |
|---|---|---|
| You had two bowls. | You had two helpings. | In Mary's accent "bowls" sounds like "balls", at the saddest moment of the scene |
| I licked the bowl. | I licked the whole bowl. | Same problem in Jayden's voice |
| Maine was the worst. | The one in Maine was the worst. | "Maine" on its own sounds like "man" |

One line that isn't in the script: Kevin, over the fence in the last scene, "That was never in!"

| Part | Voice (ElevenLabs library) | id |
|---|---|---|
| Mary Mallon | Michelle, from Tyrone, Northern Ireland (the real Mary grew up in Cookstown, Tyrone) | C92s6vssSLlabgIln1iY |
| Doctor Moala | Kalala, a Pacific Islander woman | sxEoZ67pB0EMoWOZZ37G |
| Bev | helenrzz | U0ryXq06j9IEookC0qwV |
| Kevin | Jason Hood | SWresH2PfQg4m4UlAgKp |
| Boy | Teddy Twinkle | XjGYkUkzth8BPs29fmcV |
| Maid | Emily | suMMgpGbVcnihP1CcgFS |
| George Soper | Mitch | K3qyh1gNj6Du1xkps2Z5 |
| Laundry boss | David | Ez8ZxboSmoHXiRw1msLa |
| Cleaner | Zuri | C3x1TEM7scV4p2AXJyrp |
| Porter | Joey | EC97kjBcCeph7uIRnUPI |
| Des, Mate, Jayden, Craig | the crew's own voices, see `docs/voices.md` | |

**Checks run on every line:** the words, heard back by a machine and compared with the script; whispering (how much of the sound is really voiced); echo (how fast each line dies away), compared with the approved Episode 2 voices; loudness.
**Lesson:** the reported word times are wrong when the voice says a line twice (it does that a lot). Cut by silence and by what is heard (`cut.py`).
