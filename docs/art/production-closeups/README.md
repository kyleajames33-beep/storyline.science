# Production close-up review

## Rigs

[Rendered rig lineup](rig-stills.jpg). Each contact sheet shows the 12 numbered
drawings in source order after registration and compression.

| Job | Rig | Contact sheet |
| --- | --- | --- |
| 501 | Des | [All expressions](rigs/des-cu.jpg) |
| 502 | Jayden | [All expressions](rigs/jayden-cu.jpg) |
| 503 | Semmelweis | [All expressions](rigs/semmelweis-cu.jpg) |
| 504 | Anna | [All expressions](rigs/anna-cu.jpg) |
| 505 | Kolletschka | [All expressions](rigs/kolletschka-cu.jpg) |
| 506 | Senior Physician | [All expressions](rigs/senior-cu.jpg) |
| 507 | Beryl | [All expressions](rigs/beryl-cu.jpg) |
| 508 | Craig | [All expressions](rigs/craig-cu.jpg) |
| 509 | Mate | [All expressions](rigs/mate-cu.jpg) |

108 frames, 5.45 MB total after dithering and palette indexing. Cells share one
palette and canvas per rig. Mate retains the drawn leaf and eye movements with
the trunk anchored. Eight source charts passed the scanner. Mate drew a
warning for low registration confidence in the raw chart. The cutter uses a lower trunk patch for the registered rig.

## Ep1Library stills

| Frame at 30 fps | Moment | Still |
| --- | --- | --- |
| 35 | Anna pleads (blink) | [View](stills/01.jpg) |
| 5032 | Kolletschka speaks after laughing | [View](stills/02.jpg) |
| 7162 | Semmelweis realises | [View](stills/03.jpg) |
| 7272 | Semmelweis connects the cases | [View](stills/04.jpg) |
| 8345 | Semmelweis calls stop | [View](stills/05.jpg) |
| 8432 | Semmelweis orders a wash | [View](stills/06.jpg) |
| 11655 | Des considers why | [View](stills/07.jpg) |
| 11803 | Des admits his mistake | [View](stills/08.jpg) |
| 13234 | Mate records the discovery (blink) | [View](stills/09.jpg) |
| 13359 | Mate records what followed | [View](stills/10.jpg) |

[Kolletschka’s laugh before the line](stills/11.jpg) at frame 4992.

## Incoming sheet QA

| Episode | Sheets | Pass | Warn | Fail | Full report |
| --- | ---: | ---: | ---: | ---: | --- |
| 1 | 161 | 143 | 15 | 3 | [Report and contact sheet](ep1/report.md) |
| 2 | 37 | 34 | 2 | 1 | [Report and contact sheet](ep2/report.md) |

| Episode | Failed sheet | Finding |
| --- | --- | --- |
| 1 | 074 Semmelweis point-basin | A separate basin and stand appear in all 12 cells. The basin is part of the action brief. |
| 1 | 075 Semmelweis guard | A separate painted door appears in all 12 cells. The door is the largest component, so it also triggers the width warning. |
| 1 | 118 Beryl cackle-exit | Beryl is still visible and crosses the right edge in cell 12. |
| 2 | 622 Lizzie skip-off | The foreground reaches the right edge of cell 12. |

The audited checkout contains Ep2 motion sheets through 637 and no Ep2 mouth
charts or `Ep2Library`. When the charts arrive, run `cut_mouths.py` and
`compress_closeups.py`, review the 12 cells, and register the manifests. When
`Ep2Library` is available, carry the `talk` option over to its shot data and
pass the selected line’s timing to `Talker`.
