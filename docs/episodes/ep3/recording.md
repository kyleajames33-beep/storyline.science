# Episode 3: the recording (31 Dec 2026)

Script v4, 168 lines as recorded, two takes of everything, then three takes of the lines that weren't clean. Sheet: `lines.py`; which take is used: `picks.py`; timing: `scenes.py` (all copied into `recording/`).

The words as recorded: `script-recorded.md`. What changed from the accepted v4, all for the ear or so nobody gets lost (Proposed, Claude; most from ChatGPT's notes, `chatgpt-listen.md`):
| Script v4 | Recorded | Why |
|---|---|---|
| And that is Desmond. | It is 1907. And that is Desmond. | says when we are |
| Are you staff? | Do you work here? | in her accent "staff" sounds like "stuff" |
| a girl there with a headache / The girl. | a wee girl / The wee girl. | so she's remembered six minutes later |
| She's gone, Mary. | She... she died in the night, Mary. | no doubt what happened |
| One in ten, once. | It used to be one in ten. | easy to mishear |
| Three weeks, usually. | A fever's three weeks, usually. | sounded like the pie |
| Maine was the worst. | The one in Maine was the worst. | "Maine" alone sounds like "man" |
| I licked the bowl. / You had two bowls. | I licked the whole bowl. / You had two helpings. | "bowls" sounds like "balls" |
| They lock her up. | I found her. They lock her up. | how he knows |
| This time, twenty-three years. | This time, they kept her on the island for twenty-three years. | says what the number is |
| It hasn't changed. / No. | They still locked her up. / Yeah. | says what hasn't changed |
| (nothing) | 1915. A hospital in New York. | the jump was missed by ear |
| (nothing) | The new cook called herself Mrs Brown. It was Mary. | she broke her promise |

One line that isn't in the script: Kevin, over the fence in the last scene, "That was never in!"

| Part | Voice (ElevenLabs library) | id |
|---|---|---|
| Mary Mallon | Clodagh, north of Ireland (the real Mary came from Cookstown, Tyrone). First recorded with Michelle, dropped: nothing above 7.5 kHz, so she sounded like a bad microphone | 9f9KY15dSvN8oi5shT8z |
| Doctor Moala | Kalala, a Pacific Islander woman | sxEoZ67pB0EMoWOZZ37G |
| Bev | helenrzz | U0ryXq06j9IEookC0qwV |
| Kevin | Jason Hood | SWresH2PfQg4m4UlAgKp |
| Boy | VALF (Teddy Twinkle sounded like an adult) | loY1uopAz31XyhAEhNSa |
| Maid | Emily | suMMgpGbVcnihP1CcgFS |
| George Soper | Mitch | K3qyh1gNj6Du1xkps2Z5 |
| Laundry boss | David | Ez8ZxboSmoHXiRw1msLa |
| Cleaner | Zuri | C3x1TEM7scV4p2AXJyrp |
| Porter | Joey | EC97kjBcCeph7uIRnUPI |
| Des, Mate, Jayden, Craig | the crew's own voices, see `docs/voices.md` | |

**Checks run on every line:** the words, heard back by a machine and compared with the script; whispering (how much of the sound is really voiced); echo (how fast each line dies away), compared with the approved Episode 2 voices; loudness.
**Lesson:** the reported word times are wrong when the voice says a line twice (it does that a lot). Cut by silence and by what is heard (`cut.py`).
