# Motion smoothness report

211 actions · 2,532 readable frames · 45 actions measured from untouched cuts · 15 actions with flagged frames · 3 redraw candidates

[Worst 30 contact sheet](wobble-worst.jpg) · [Redraw prompts](../prompts/redo-wobble.txt)

Lower scores indicate larger measured changes. Feet alignment uses the bottom 12% of the silhouette. Close-ups use the crop baseline. Three central foreground bands approximate costume regions. Identity is local SSIM distance against the first aligned frame. Geometry and edge measurements also respond to planned acting, props and foot swaps. Redraw candidates need a design signal. A red border marks a measured or visually confirmed finding. The visual notes apply only to the cuts reviewed for calibration.

| Action | Smoothness | Frame findings | Source sheet | Redraw candidate | Visual review |
|---|---:|---|---|---|---|
| des/cupboard-emerge | 44 | silhouette area (f01, f02, peak 50%) · figure height (f01, f02, f03, peak 23%) · head size (f01, f02, peak 40%) · head position (f01, f02, f03, peak 16%) · edge jitter (f01, f02, peak 3%) · identity vs first (f02, f03, peak 95%) | [642_des_34R_cupboard-emerge_12f.png](../../docs/motion/ep2/642_des_34R_cupboard-emerge_12f.png) | — | Keep. The brief hides the head and shoulders in f01. The low score reflects that planned reveal. |
| beryl/fly | 59 | figure height (f03, f04, f07, f08, peak 13%) · head size (f03, f04, peak 12%) · head position (f07, f08, f09, f10, peak 63%) · headwear/face colour (f03, f04, peak 4%) · edge jitter (f07, f08, f09, f10, peak 22%) · identity vs first (f07, f08, f09, f10, peak 80%) · visual review (f07, f08, f09, f10) | [055_beryl_34R-fly_fly_12f.png](../../docs/motion/ep1/055_beryl_34R-fly_fly_12f.png) | — | Recut. Beryl’s whole body jumps sideways as the wings sweep down and up. The feet band is picking up moving feathers. Align on the torso for this flight cycle. |
| group/sewer-dig | 62 | figure height (f01, f05, f06, f12, peak 18%) · head size (f05, f06, peak 29%) · head position (f05, f06, peak 23%) · identity vs first (f05, f06, f12, peak 93%) · visual review (f01, f02, f03, f05, f06, f07, f12) | [640_group_wide_sewer-dig_12f.png](../../docs/motion/ep2/640_group_wide_sewer-dig_12f.png) | Yes | Redraw. The left worker’s head and shirt and the middle worker’s cap change as the group snaps between the raised-pick and bent poses. Keep the same three faces, garments, builds and individual tools in the same order. Add in-betweens through f02–f03 and f05–f07 and carry the loop smoothly from f12 to f01. |
| beryl/hop | 66 | figure height (f01, f02, f05, f06, peak 14%) · head position (f01, f02, f05, f06, peak 13%) · identity vs first (f02, f05, f06, peak 87%) | [054_beryl_34R-perch_hop_12f.png](../../docs/motion/ep1/054_beryl_34R-perch_hop_12f.png) | — | — |
| beryl/cackle-exit | 67 | silhouette area (f11, f12, peak 14%) · figure height (f07, f08, peak 9%) · head size (f11, f12, peak 14%) · head position (f07, f08, peak 10%) · identity vs first (f07, f08, f11, f12, peak 90%) · visual review (f11, f12) | [118_beryl_34R-perch_cackle-exit_12f.png](../../docs/motion/ep1/118_beryl_34R-perch_cackle-exit_12f.png) | — | Recut. The planned exit clips Beryl at the right edge, and the cut adds a stray piece on the left in f12. Inspect the last two cell bounds before redrawing. |
| jayden/breathe-out | 67 | figure height (f08, f09, peak 12%) · head position (f08, f09, peak 11%) · identity vs first (f08, f09, peak 91%) | [652_jayden_34R_breathe-out_12f.png](../../docs/motion/ep2/652_jayden_34R_breathe-out_12f.png) | — | — |
| beryl/cackle | 69 | silhouette area (f08, f09, peak 25%) · identity vs first (f08, f09, peak 81%) · visual review (f08, f09) | [050_beryl_34R-perch_cackle_12f.png](../../docs/motion/ep1/050_beryl_34R-perch_cackle_12f.png) | Yes | Redraw. Between f08 and f09 both spread wings snap flat against the body. Draw an intermediate wing fold, preserving the wing length, blue feather patches and cream chest throughout the laugh. |
| lizzie/skip-off | 72 | visual review (f05, f06, f10, f11) | [622_lizzie_34R_skip-off_12f.png](../../docs/motion/ep2/622_lizzie_34R_skip-off_12f.png) | — | Recut. The head and pail jump together at the two airborne steps. Preserve the skip while anchoring the figure relative to its hips. |
| mate/crash-dazed | 72 | figure height (f02, peak 11%) · head position (f02, peak 9%) · identity vs first (f02, peak 93%) | [307_mate_34R_crash-dazed_12f.png](../../docs/motion/ep1/307_mate_34R_crash-dazed_12f.png) | — | — |
| beryl/shrink | 73 | figure height (f06, peak 8%) · head position (f06, peak 9%) · identity vs first (f06, peak 86%) | [657_beryl_34R-perch_shrink_12f.png](../../docs/motion/ep2/657_beryl_34R-perch_shrink_12f.png) | — | — |
| beryl/thank-you | 73 | visual review (f04, f05, f06, f07, f08, f09, f10, f11, f12) | [658_beryl_34R-perch_thank-you_12f.png](../../docs/motion/ep2/658_beryl_34R-perch_thank-you_12f.png) | Yes | Redraw. From f04 the beak shrinks into the expanding breast feathers and the standing bird turns into a ball. Keep the beak, legs, body proportions and blue wing patch visible through a small bow and embarrassed freeze. |
| jayden/hold-chart | 74 | visual review (f03, f04) | [127_jayden_34R_hold-chart_12f.png](../../docs/motion/ep1/127_jayden_34R_hold-chart_12f.png) | — | Recut. The whole figure shifts sideways on the foot swap, while head and jersey remain on model. Preserve the planned forward step with a stable root. |
| semmelweis/run | 74 | visual review (f07, f08) | [072_semmelweis_34R-run_run_12f.png](../../docs/motion/ep1/072_semmelweis_34R-run_run_12f.png) | — | Recut. The entire coat and face jump sideways when the anchoring foot changes. Register the run on the torso while keeping the leg motion. |
| beryl/mortified | 75 | — | [049_beryl_34R-perch_mortified_12f.png](../../docs/motion/ep1/049_beryl_34R-perch_mortified_12f.png) | — | — |
| craig/get-up | 75 | — | [061_craig_34R_get-up_12f.png](../../docs/motion/ep1/061_craig_34R_get-up_12f.png) | — | — |
| des/hello-hinge | 75 | — | [137_des_34R_hello-hinge_12f.png](../../docs/motion/ep1/137_des_34R_hello-hinge_12f.png) | — | — |
| des/smell-stagger | 75 | — | [643_des_34R_smell-stagger_12f.png](../../docs/motion/ep2/643_des_34R_smell-stagger_12f.png) | — | — |
| craig/sniff | 76 | — | [063_craig_34R_sniff_12f.png](../../docs/motion/ep1/063_craig_34R_sniff_12f.png) | — | — |
| jayden/laugh | 76 | — | [039_jayden_34R_laugh_12f.png](../../docs/motion/ep1/039_jayden_34R_laugh_12f.png) | — | — |
| semmelweis/stop-shout | 76 | — | [073_semmelweis_34R_stop-shout_12f.png](../../docs/motion/ep1/073_semmelweis_34R_stop-shout_12f.png) | — | — |
| snow/walk | 76 | visual review (f06, f07, f10, f11) | [609_snow_34R-walk_walk_12f.png](../../docs/motion/ep2/609_snow_34R-walk_walk_12f.png) | — | Recut. The head and coat snap sideways at the boot swaps. Keep the stride and check torso registration before requesting a redraw. |
| jayden/hands-on-head | 77 | — | [040_jayden_34R_hands-on-head_12f.png](../../docs/motion/ep1/040_jayden_34R_hands-on-head_12f.png) | — | — |
| mate/introduce | 77 | — | [026_mate_34R_introduce_12f.png](../../docs/motion/ep1/026_mate_34R_introduce_12f.png) | — | — |
| beryl/mortified-cu | 78 | — | [517_beryl_closeup_mortified_12f.png](../../docs/motion/ep1/517_beryl_closeup_mortified_12f.png) | — | Keep. The crest flattens and the head sinks as scripted. Plumage markings stay consistent. |
| mate/lean-close | 78 | — | [025_mate_34R_lean-close_12f.png](../../docs/motion/ep1/025_mate_34R_lean-close_12f.png) | — | — |
| mate/talk-gesture | 78 | — | [028_mate_34R_talk-gesture_12f.png](../../docs/motion/ep1/028_mate_34R_talk-gesture_12f.png) | — | — |
| des/hand-spanner | 79 | — | [649_des_34R_hand-spanner_12f.png](../../docs/motion/ep2/649_des_34R_hand-spanner_12f.png) | — | — |
| mate/writing | 79 | — | [020_mate_34R_writing_12f.png](../../docs/motion/ep1/020_mate_34R_writing_12f.png) | — | — |
| semmelweis/present-numbers | 79 | — | [077_semmelweis_34R_present-numbers_12f.png](../../docs/motion/ep1/077_semmelweis_34R_present-numbers_12f.png) | — | — |
| whitehead/hat-to-chest | 79 | — | [618_whitehead_34R_hat-to-chest_12f.png](../../docs/motion/ep2/618_whitehead_34R_hat-to-chest_12f.png) | — | — |
| des/hinge-inspect | 80 | — | [115_des_34R_hinge-inspect_12f.png](../../docs/motion/ep1/115_des_34R_hinge-inspect_12f.png) | — | — |
| londoner/hurry-handkerchief | 80 | — | [636_londoner_34R-walk_hurry-handkerchief_12f.png](../../docs/motion/ep2/636_londoner_34R-walk_hurry-handkerchief_12f.png) | — | — |
| semmelweis/leave | 80 | — | [129_semmelweis_34R_leave_12f.png](../../docs/motion/ep1/129_semmelweis_34R_leave_12f.png) | — | — |
| snow/lay-out-list | 80 | — | [607_snow_34R_lay-out-list_12f.png](../../docs/motion/ep2/607_snow_34R_lay-out-list_12f.png) | — | — |
| anna/plead-arm | 81 | — | [080_anna_34R_plead-arm_12f.png](../../docs/motion/ep1/080_anna_34R_plead-arm_12f.png) | — | — |
| des/jiggle-door | 81 | — | [116_des_34R_jiggle-door_12f.png](../../docs/motion/ep1/116_des_34R_jiggle-door_12f.png) | — | — |
| des/robe-walk | 81 | — | [304_des_34R-walk_robe-walk_12f.png](../../docs/motion/ep1/304_des_34R-walk_robe-walk_12f.png) | — | — |
| jayden/lean-look | 81 | — | [653_jayden_34R_lean-look_12f.png](../../docs/motion/ep2/653_jayden_34R_lean-look_12f.png) | — | — |
| mate/look-up | 81 | — | [021_mate_34R_look-up_12f.png](../../docs/motion/ep1/021_mate_34R_look-up_12f.png) | — | — |
| des/robe-torch-call | 82 | — | [305_des_34R_robe-torch-call_12f.png](../../docs/motion/ep1/305_des_34R_robe-torch-call_12f.png) | — | — |
| des/walk | 82 | — | [016_des_34R-walk_walk_12f.png](../../docs/motion/ep1/016_des_34R-walk_walk_12f.png) | — | — |
| jayden/glass-backaway | 82 | — | [654_jayden_34R_glass-backaway_12f.png](../../docs/motion/ep2/654_jayden_34R_glass-backaway_12f.png) | — | — |
| jayden/walk | 82 | — | [045_jayden_34R-walk_walk_12f.png](../../docs/motion/ep1/045_jayden_34R-walk_walk_12f.png) | — | — |
| lizzie/empty-pump | 82 | — | [624_lizzie_34R_empty-pump_12f.png](../../docs/motion/ep2/624_lizzie_34R_empty-pump_12f.png) | — | — |
| lizzie/walk-bucket | 82 | — | [623_lizzie_34R-walk_walk-bucket_12f.png](../../docs/motion/ep2/623_lizzie_34R-walk_walk-bucket_12f.png) | — | — |
| mate/leaf-reach | 82 | — | [309_mate_34R_leaf-reach_12f.png](../../docs/motion/ep1/309_mate_34R_leaf-reach_12f.png) | — | — |
| semmelweis/walk | 82 | — | [079_semmelweis_34R-walk_walk_12f.png](../../docs/motion/ep1/079_semmelweis_34R-walk_walk_12f.png) | — | — |
| whitehead/arrive-breathless | 82 | — | [617_whitehead_34R_arrive-breathless_12f.png](../../docs/motion/ep2/617_whitehead_34R_arrive-breathless_12f.png) | — | — |
| whitehead/walk | 82 | — | [613_whitehead_34R-walk_walk_12f.png](../../docs/motion/ep2/613_whitehead_34R-walk_walk_12f.png) | — | — |
| brewer/drink-beer | 83 | — | [639_brewer_34R_drink-beer_12f.png](../../docs/motion/ep2/639_brewer_34R_drink-beer_12f.png) | — | — |
| policeman/cough-doorway | 83 | — | [637_policeman_34R_cough-doorway_12f.png](../../docs/motion/ep2/637_policeman_34R_cough-doorway_12f.png) | — | — |
| snow/hold-up-letter | 83 | — | [606_snow_34R_hold-up-letter_12f.png](../../docs/motion/ep2/606_snow_34R_hold-up-letter_12f.png) | — | — |
| beryl/whisper | 84 | — | [056_beryl_34R-perch_whisper_12f.png](../../docs/motion/ep1/056_beryl_34R-perch_whisper_12f.png) | — | — |
| des/laugh | 84 | — | [008_des_34R_laugh_12f.png](../../docs/motion/ep1/008_des_34R_laugh_12f.png) | — | — |
| des/write-note | 84 | — | [131_des_34R_write-note_12f.png](../../docs/motion/ep1/131_des_34R_write-note_12f.png) | — | — |
| doctor/complain | 84 | — | [097_doctor_34R_complain_12f.png](../../docs/motion/ep1/097_doctor_34R_complain_12f.png) | — | — |
| lizzie/drink-cupped-hand | 84 | — | [620_lizzie_34R_drink-cupped-hand_12f.png](../../docs/motion/ep2/620_lizzie_34R_drink-cupped-hand_12f.png) | — | — |
| mate/turn-page | 84 | — | [032_mate_34R_turn-page_12f.png](../../docs/motion/ep1/032_mate_34R_turn-page_12f.png) | — | — |
| nurse/walk | 84 | — | [109_nurse_34R-walk_walk_12f.png](../../docs/motion/ep1/109_nurse_34R-walk_walk_12f.png) | — | — |
| senior/lean-who | 84 | — | [106_senior_34R_lean-who_12f.png](../../docs/motion/ep1/106_senior_34R_lean-who_12f.png) | — | — |
| des/hat-nose-nod | 85 | — | [645_des_34R_hat-nose-nod_12f.png](../../docs/motion/ep2/645_des_34R_hat-nose-nod_12f.png) | — | — |
| des/hat-tip | 85 | — | [des_34R_hat-tip_12f.png](../../docs/motion/des_34R_hat-tip_12f.png) | — | Keep. The hat lifts while the body proportions and costume stay consistent. |
| des/turn-around | 85 | — | [017_des_turn_turn-around_12f.png](../../docs/motion/ep1/017_des_turn_turn-around_12f.png) | — | — |
| des/wince | 85 | — | [011_des_34R_wince_12f.png](../../docs/motion/ep1/011_des_34R_wince_12f.png) | — | — |
| doctor/grudging-wash | 85 | — | [126_doctor_34R_grudging-wash_12f.png](../../docs/motion/ep1/126_doctor_34R_grudging-wash_12f.png) | — | — |
| doctor/stop-surprised | 85 | — | [095_doctor_34R_stop-surprised_12f.png](../../docs/motion/ep1/095_doctor_34R_stop-surprised_12f.png) | — | — |
| jayden/oh-no-window | 85 | — | [651_jayden_34R_oh-no-window_12f.png](../../docs/motion/ep2/651_jayden_34R_oh-no-window_12f.png) | — | — |
| lizzie/pump | 85 | — | [619_lizzie_34R_pump_12f.png](../../docs/motion/ep2/619_lizzie_34R_pump_12f.png) | — | — |
| mate/hand-to-hull | 85 | — | [310_mate_34R_hand-to-hull_12f.png](../../docs/motion/ep1/310_mate_34R_hand-to-hull_12f.png) | — | — |
| mate/walk | 85 | — | [030_mate_34R-walk_walk_12f.png](../../docs/motion/ep1/030_mate_34R-walk_walk_12f.png) | — | — |
| semmelweis/angry-letter | 85 | — | [078_semmelweis_34R_angry-letter_12f.png](../../docs/motion/ep1/078_semmelweis_34R_angry-letter_12f.png) | — | — |
| student/scalpel-slip | 85 | — | [098_student_34R_scalpel-slip_12f.png](../../docs/motion/ep1/098_student_34R_scalpel-slip_12f.png) | — | — |
| student/walk-stairs | 85 | — | [100_student_34R-walk_walk-stairs_12f.png](../../docs/motion/ep1/100_student_34R-walk_walk-stairs_12f.png) | — | — |
| whitehead/nod-agree | 85 | — | [616_whitehead_34R_nod-agree_12f.png](../../docs/motion/ep2/616_whitehead_34R_nod-agree_12f.png) | — | — |
| beryl/head-tilt | 86 | — | [052_beryl_34R-perch_head-tilt_12f.png](../../docs/motion/ep1/052_beryl_34R-perch_head-tilt_12f.png) | — | — |
| des/dunny-exit | 86 | — | [135_des_34R_dunny-exit_12f.png](../../docs/motion/ep1/135_des_34R_dunny-exit_12f.png) | — | — |
| des/oil-hinge | 86 | — | [119_des_34R_oil-hinge_12f.png](../../docs/motion/ep1/119_des_34R_oil-hinge_12f.png) | — | — |
| des/peg-off | 86 | — | [648_des_34R_peg-off_12f.png](../../docs/motion/ep2/648_des_34R_peg-off_12f.png) | — | — |
| des/shrug | 86 | — | [004_des_34R_shrug_12f.png](../../docs/motion/ep1/004_des_34R_shrug_12f.png) | — | — |
| jayden/turn-around | 86 | — | [046_jayden_turn_turn-around_12f.png](../../docs/motion/ep1/046_jayden_turn_turn-around_12f.png) | — | — |
| mate/alarmed | 86 | — | [024_mate_34R_alarmed_12f.png](../../docs/motion/ep1/024_mate_34R_alarmed_12f.png) | — | — |
| mate/droop-confused | 86 | — | [023_mate_34R_droop-confused_12f.png](../../docs/motion/ep1/023_mate_34R_droop-confused_12f.png) | — | — |
| mate/urgent | 86 | — | [121_mate_34R_urgent_12f.png](../../docs/motion/ep1/121_mate_34R_urgent_12f.png) | — | — |
| mate/whisper | 86 | — | [655_mate_34R_whisper_12f.png](../../docs/motion/ep2/655_mate_34R_whisper_12f.png) | — | — |
| snow/glass-to-light | 86 | — | [605_snow_34R_glass-to-light_12f.png](../../docs/motion/ep2/605_snow_34R_glass-to-light_12f.png) | — | — |
| student/wipe-coat | 86 | — | [099_student_34R_wipe-coat_12f.png](../../docs/motion/ep1/099_student_34R_wipe-coat_12f.png) | — | — |
| workman/unscrew-handle | 86 | — | [633_workman_34R_unscrew-handle_12f.png](../../docs/motion/ep2/633_workman_34R_unscrew-handle_12f.png) | — | — |
| des/nod-yes | 87 | — | [005_des_34R_nod-yes_12f.png](../../docs/motion/ep1/005_des_34R_nod-yes_12f.png) | — | — |
| kolletschka/carry-on | 87 | — | [092_kolletschka_34R_carry-on_12f.png](../../docs/motion/ep1/092_kolletschka_34R_carry-on_12f.png) | — | — |
| kolletschka/finger-nick | 87 | — | [091_kolletschka_34R_finger-nick_12f.png](../../docs/motion/ep1/091_kolletschka_34R_finger-nick_12f.png) | — | — |
| kolletschka/teach | 87 | — | [088_kolletschka_34R_teach_12f.png](../../docs/motion/ep1/088_kolletschka_34R_teach_12f.png) | — | — |
| kolletschka/wave-over | 87 | — | [090_kolletschka_34R_wave-over_12f.png](../../docs/motion/ep1/090_kolletschka_34R_wave-over_12f.png) | — | — |
| londoner/push-cart | 87 | visual review (f11, f12) | [641_londoner_34R-walk_push-cart_12f.png](../../docs/motion/ep2/641_londoner_34R-walk_push-cart_12f.png) | — | Recut. The wheel and the man shift together at the final foot swap. Use the cart axle as a stable registration reference. |
| mate/idle-sway | 87 | — | [019_mate_34R_idle-sway_12f.png](../../docs/motion/ep1/019_mate_34R_idle-sway_12f.png) | — | — |
| mate/listen | 87 | — | [029_mate_34R_listen_12f.png](../../docs/motion/ep1/029_mate_34R_listen_12f.png) | — | — |
| member/laugh | 87 | — | [107_member_34R_laugh_12f.png](../../docs/motion/ep1/107_member_34R_laugh_12f.png) | — | — |
| senior/dismiss | 87 | — | [105_senior_34R_dismiss_12f.png](../../docs/motion/ep1/105_senior_34R_dismiss_12f.png) | — | — |
| anna/baby-rock | 88 | — | [085_anna_bed_baby-rock_12f.png](../../docs/motion/ep1/085_anna_bed_baby-rock_12f.png) | — | — |
| beryl/perch-idle | 88 | — | [047_beryl_34R-perch_perch-idle_12f.png](../../docs/motion/ep1/047_beryl_34R-perch_perch-idle_12f.png) | — | — |
| des/almost-washes | 88 | — | [136_des_34R_almost-washes_12f.png](../../docs/motion/ep1/136_des_34R_almost-washes_12f.png) | — | — |
| des/explain | 88 | — | [002_des_34R_explain_12f.png](../../docs/motion/ep1/002_des_34R_explain_12f.png) | — | — |
| des/peg-talk | 88 | — | [647_des_34R_peg-talk_12f.png](../../docs/motion/ep2/647_des_34R_peg-talk_12f.png) | — | — |
| des/point | 88 | — | [003_des_34R_point_12f.png](../../docs/motion/ep1/003_des_34R_point_12f.png) | — | — |
| des/robe-listen | 88 | — | [306_des_34R_robe-listen_12f.png](../../docs/motion/ep1/306_des_34R_robe-listen_12f.png) | — | — |
| des/swap-hinge | 88 | — | [132_des_34R_swap-hinge_12f.png](../../docs/motion/ep1/132_des_34R_swap-hinge_12f.png) | — | — |
| doctor/hurry-drying | 88 | — | [094_doctor_34R-walk_hurry-drying_12f.png](../../docs/motion/ep1/094_doctor_34R-walk_hurry-drying_12f.png) | — | — |
| jayden/listen | 88 | — | [044_jayden_34R_listen_12f.png](../../docs/motion/ep1/044_jayden_34R_listen_12f.png) | — | — |
| jayden/point | 88 | — | [041_jayden_34R_point_12f.png](../../docs/motion/ep1/041_jayden_34R_point_12f.png) | — | — |
| mate/bloom-happy | 88 | — | [022_mate_34R_bloom-happy_12f.png](../../docs/motion/ep1/022_mate_34R_bloom-happy_12f.png) | — | — |
| member/whisper | 88 | — | [108_member_34R_whisper_12f.png](../../docs/motion/ep1/108_member_34R_whisper_12f.png) | — | — |
| official/read-report | 88 | — | [632_official_34R_read-report_12f.png](../../docs/motion/ep2/632_official_34R_read-report_12f.png) | — | — |
| semmelweis/point-basin | 88 | — | [074_semmelweis_34R_point-basin_12f.png](../../docs/motion/ep1/074_semmelweis_34R_point-basin_12f.png) | — | — |
| whitehead/knock-door | 88 | — | [614_whitehead_34R_knock-door_12f.png](../../docs/motion/ep2/614_whitehead_34R_knock-door_12f.png) | — | — |
| anna/bed-fever | 89 | — | [084_anna_bed_bed-fever_12f.png](../../docs/motion/ep1/084_anna_bed_bed-fever_12f.png) | — | — |
| anna/beg-cu | 89 | — | [513_anna_closeup_beg_12f.png](../../docs/motion/ep1/513_anna_closeup_beg_12f.png) | — | — |
| beryl/talk | 89 | — | [053_beryl_34R-perch_talk_12f.png](../../docs/motion/ep1/053_beryl_34R-perch_talk_12f.png) | — | — |
| des/hose-water | 89 | — | [308_des_34R_hose-water_12f.png](../../docs/motion/ep1/308_des_34R_hose-water_12f.png) | — | — |
| des/listen | 89 | — | [015_des_34R_listen_12f.png](../../docs/motion/ep1/015_des_34R_listen_12f.png) | — | — |
| des/neck-scratch | 89 | — | [009_des_34R_neck-scratch_12f.png](../../docs/motion/ep1/009_des_34R_neck-scratch_12f.png) | — | — |
| des/talk-gesture-b | 89 | — | [014_des_34R_talk-gesture-b_12f.png](../../docs/motion/ep1/014_des_34R_talk-gesture-b_12f.png) | — | — |
| des/think | 89 | — | [010_des_34R_think_12f.png](../../docs/motion/ep1/010_des_34R_think_12f.png) | — | — |
| jayden/grin-nod | 89 | — | [038_jayden_34R_grin-nod_12f.png](../../docs/motion/ep1/038_jayden_34R_grin-nod_12f.png) | — | — |
| kolletschka/laugh | 89 | — | [089_kolletschka_34R_laugh_12f.png](../../docs/motion/ep1/089_kolletschka_34R_laugh_12f.png) | — | — |
| mate/turn-around | 89 | — | [031_mate_turn_turn-around_12f.png](../../docs/motion/ep1/031_mate_turn_turn-around_12f.png) | — | — |
| senior/polite-laugh | 89 | — | [104_senior_34R_polite-laugh_12f.png](../../docs/motion/ep1/104_senior_34R_polite-laugh_12f.png) | — | — |
| snow/knock-door | 89 | — | [610_snow_34R_knock-door_12f.png](../../docs/motion/ep2/610_snow_34R_knock-door_12f.png) | — | — |
| student/freeze | 89 | — | [101_student_34R_freeze_12f.png](../../docs/motion/ep1/101_student_34R_freeze_12f.png) | — | — |
| beryl/nervous-titter | 90 | — | [048_beryl_34R-perch_nervous-titter_12f.png](../../docs/motion/ep1/048_beryl_34R-perch_nervous-titter_12f.png) | — | — |
| craig/sit-up | 90 | — | [062_craig_34R_sit-up_12f.png](../../docs/motion/ep1/062_craig_34R_sit-up_12f.png) | — | — |
| des/admire-brass | 90 | — | [117_des_34R_admire-brass_12f.png](../../docs/motion/ep1/117_des_34R_admire-brass_12f.png) | — | — |
| des/hat-in-hands | 90 | — | [128_des_34R_hat-in-hands_12f.png](../../docs/motion/ep1/128_des_34R_hat-in-hands_12f.png) | — | — |
| des/sniff-decide | 90 | — | [650_des_34R_sniff-decide_12f.png](../../docs/motion/ep2/650_des_34R_sniff-decide_12f.png) | — | — |
| des/team-effort | 90 | — | [124_des_34R_team-effort_12f.png](../../docs/motion/ep1/124_des_34R_team-effort_12f.png) | — | — |
| des/walk-toward | 90 | — | [018_des_front-walk_walk-toward_12f.png](../../docs/motion/ep1/018_des_front-walk_walk-toward_12f.png) | — | — |
| group/brewery-barrel | 90 | — | [638_group_wide_brewery-barrel_12f.png](../../docs/motion/ep2/638_group_wide_brewery-barrel_12f.png) | — | — |
| group/students-watch | 90 | — | [112_group_34R_students-watch_12f.png](../../docs/motion/ep1/112_group_34R_students-watch_12f.png) | — | — |
| kolletschka/nick-cu | 90 | — | [516_kolletschka_closeup_nick_12f.png](../../docs/motion/ep1/516_kolletschka_closeup_nick_12f.png) | — | — |
| lizzie/talk | 90 | — | [625_lizzie_34R_talk_12f.png](../../docs/motion/ep2/625_lizzie_34R_talk_12f.png) | — | — |
| semmelweis/ledger-close | 90 | — | [069_semmelweis_34R_ledger-close_12f.png](../../docs/motion/ep1/069_semmelweis_34R_ledger-close_12f.png) | — | — |
| semmelweis/ledger-read | 90 | — | [068_semmelweis_34R_ledger-read_12f.png](../../docs/motion/ep1/068_semmelweis_34R_ledger-read_12f.png) | — | — |
| semmelweis/realisation | 90 | — | [071_semmelweis_34R_realisation_12f.png](../../docs/motion/ep1/071_semmelweis_34R_realisation_12f.png) | — | — |
| semmelweis/talk-gesture-a | 90 | — | [066_semmelweis_34R_talk-gesture-a_12f.png](../../docs/motion/ep1/066_semmelweis_34R_talk-gesture-a_12f.png) | — | — |
| snow/watch-quietly | 90 | — | [611_snow_34R_watch-quietly_12f.png](../../docs/motion/ep2/611_snow_34R_watch-quietly_12f.png) | — | — |
| workman/take-spanner | 90 | — | [635_workman_34R_take-spanner_12f.png](../../docs/motion/ep2/635_workman_34R_take-spanner_12f.png) | — | — |
| anna/bed-talk | 91 | — | [082_anna_bed_bed-talk_12f.png](../../docs/motion/ep1/082_anna_bed_bed-talk_12f.png) | — | — |
| craig/asleep | 91 | — | [057_craig_34R_asleep_12f.png](../../docs/motion/ep1/057_craig_34R_asleep_12f.png) | — | — |
| des/fine-tune | 91 | — | [134_des_34R_fine-tune_12f.png](../../docs/motion/ep1/134_des_34R_fine-tune_12f.png) | — | — |
| jayden/fist-bump-offer | 91 | — | [043_jayden_34R_fist-bump-offer_12f.png](../../docs/motion/ep1/043_jayden_34R_fist-bump-offer_12f.png) | — | — |
| jayden/shrug | 91 | — | [042_jayden_34R_shrug_12f.png](../../docs/motion/ep1/042_jayden_34R_shrug_12f.png) | — | — |
| jayden/talk-gesture-b | 91 | — | [037_jayden_34R_talk-gesture-b_12f.png](../../docs/motion/ep1/037_jayden_34R_talk-gesture-b_12f.png) | — | — |
| kolletschka/talk | 91 | — | [093_kolletschka_34R_talk_12f.png](../../docs/motion/ep1/093_kolletschka_34R_talk_12f.png) | — | — |
| lizzie/squint-up | 91 | — | [621_lizzie_34R_squint-up_12f.png](../../docs/motion/ep2/621_lizzie_34R_squint-up_12f.png) | — | — |
| priest/bell-walk | 91 | — | [111_priest_34R-walk_bell-walk_12f.png](../../docs/motion/ep1/111_priest_34R-walk_bell-walk_12f.png) | — | — |
| semmelweis/talk-gesture-b | 91 | — | [067_semmelweis_34R_talk-gesture-b_12f.png](../../docs/motion/ep1/067_semmelweis_34R_talk-gesture-b_12f.png) | — | — |
| senior/talk-smug | 91 | — | [103_senior_34R_talk-smug_12f.png](../../docs/motion/ep1/103_senior_34R_talk-smug_12f.png) | — | — |
| student/scrub-basin | 91 | — | [102_student_34R_scrub-basin_12f.png](../../docs/motion/ep1/102_student_34R_scrub-basin_12f.png) | — | — |
| workman/screw-on | 91 | — | [634_workman_34R_screw-on_12f.png](../../docs/motion/ep2/634_workman_34R_screw-on_12f.png) | — | — |
| anna/grateful | 92 | — | [086_anna_bed_grateful_12f.png](../../docs/motion/ep1/086_anna_bed_grateful_12f.png) | — | — |
| beryl/raise-wing | 92 | — | [656_beryl_34R-perch_raise-wing_12f.png](../../docs/motion/ep2/656_beryl_34R-perch_raise-wing_12f.png) | — | — |
| beryl/warm-chuckle | 92 | — | [051_beryl_34R-perch_warm-chuckle_12f.png](../../docs/motion/ep1/051_beryl_34R-perch_warm-chuckle_12f.png) | — | — |
| chairman/seated-sigh | 92 | — | [627_chairman_34R-seated_seated-sigh_12f.png](../../docs/motion/ep2/627_chairman_34R-seated_seated-sigh_12f.png) | — | — |
| craig/walk | 92 | — | [060_craig_34R-walk_walk_12f.png](../../docs/motion/ep1/060_craig_34R-walk_walk_12f.png) | — | — |
| des/double-take | 92 | — | [007_des_34R_double-take_12f.png](../../docs/motion/ep1/007_des_34R_double-take_12f.png) | — | — |
| des/double-take-cu | 92 | — | [514_des_closeup_double-take_12f.png](../../docs/motion/ep1/514_des_closeup_double-take_12f.png) | — | — |
| des/peg-idle | 92 | — | [646_des_34R_peg-idle_12f.png](../../docs/motion/ep2/646_des_34R_peg-idle_12f.png) | — | — |
| des/turn-to-camera | 92 | — | [012_des_34R_turn-to-camera_12f.png](../../docs/motion/ep1/012_des_34R_turn-to-camera_12f.png) | — | — |
| doctor/confused-talk | 92 | — | [096_doctor_34R_confused-talk_12f.png](../../docs/motion/ep1/096_doctor_34R_confused-talk_12f.png) | — | — |
| jayden/air-bump | 92 | — | [123_jayden_34R_air-bump_12f.png](../../docs/motion/ep1/123_jayden_34R_air-bump_12f.png) | — | — |
| jayden/idle | 92 | — | [033_jayden_34R_idle_12f.png](../../docs/motion/ep1/033_jayden_34R_idle_12f.png) | — | — |
| mate/cross-out | 92 | — | [027_mate_34R_cross-out_12f.png](../../docs/motion/ep1/027_mate_34R_cross-out_12f.png) | — | — |
| nurse/escort | 92 | — | [110_nurse_34R_escort_12f.png](../../docs/motion/ep1/110_nurse_34R_escort_12f.png) | — | — |
| semmelweis/grief-cu | 92 | — | [511_semmelweis_closeup_grief_12f.png](../../docs/motion/ep1/511_semmelweis_closeup_grief_12f.png) | — | — |
| semmelweis/hang-sign | 92 | — | [125_semmelweis_34R_hang-sign_12f.png](../../docs/motion/ep1/125_semmelweis_34R_hang-sign_12f.png) | — | — |
| semmelweis/realisation-cu | 92 | — | [510_semmelweis_closeup_realisation_12f.png](../../docs/motion/ep1/510_semmelweis_closeup_realisation_12f.png) | — | — |
| snow/listen | 92 | — | [608_snow_34R_listen_12f.png](../../docs/motion/ep2/608_snow_34R_listen_12f.png) | — | — |
| craig/tin-brush | 93 | — | [130_craig_34R_tin-brush_12f.png](../../docs/motion/ep1/130_craig_34R_tin-brush_12f.png) | — | — |
| des/hat-nose-idle | 93 | — | [644_des_34R_hat-nose-idle_12f.png](../../docs/motion/ep2/644_des_34R_hat-nose-idle_12f.png) | — | — |
| des/shake-no | 93 | — | [006_des_34R_shake-no_12f.png](../../docs/motion/ep1/006_des_34R_shake-no_12f.png) | — | — |
| des/talk-gesture-a | 93 | — | [013_des_34R_talk-gesture-a_12f.png](../../docs/motion/ep1/013_des_34R_talk-gesture-a_12f.png) | — | — |
| group/board-stare | 93 | — | [631_group_wide_board-stare_12f.png](../../docs/motion/ep2/631_group_wide_board-stare_12f.png) | — | — |
| jayden/actually-did-it | 93 | — | [122_jayden_34R_actually-did-it_12f.png](../../docs/motion/ep1/122_jayden_34R_actually-did-it_12f.png) | — | — |
| jayden/look-up-phone | 93 | — | [035_jayden_34R_look-up-phone_12f.png](../../docs/motion/ep1/035_jayden_34R_look-up-phone_12f.png) | — | — |
| jayden/talk-gesture-a | 93 | — | [036_jayden_34R_talk-gesture-a_12f.png](../../docs/motion/ep1/036_jayden_34R_talk-gesture-a_12f.png) | — | — |
| semmelweis/idle-tired | 93 | — | [065_semmelweis_34R_idle-tired_12f.png](../../docs/motion/ep1/065_semmelweis_34R_idle-tired_12f.png) | — | — |
| snow/talk-gesture-a | 93 | — | [602_snow_34R_talk-gesture-a_12f.png](../../docs/motion/ep2/602_snow_34R_talk-gesture-a_12f.png) | — | — |
| craig/talk | 94 | — | [064_craig_34R_talk_12f.png](../../docs/motion/ep1/064_craig_34R_talk_12f.png) | — | — |
| des/idle-breathe | 94 | — | [001_des_34R_idle-breathe_12f.png](../../docs/motion/ep1/001_des_34R_idle-breathe_12f.png) | — | — |
| jayden/realisation | 94 | — | [120_jayden_34R_realisation_12f.png](../../docs/motion/ep1/120_jayden_34R_realisation_12f.png) | — | — |
| mate/pen-hovers-cu | 94 | — | [515_mate_closeup_pen-hovers_12f.png](../../docs/motion/ep1/515_mate_closeup_pen-hovers_12f.png) | — | Keep. Eye acting and pen movement preserve the canopy and neck proportions. |
| member/seated-raise-hand | 94 | — | [630_member_34R-seated_seated-raise-hand_12f.png](../../docs/motion/ep2/630_member_34R-seated_seated-raise-hand_12f.png) | — | — |
| semmelweis/smile | 94 | — | [076_semmelweis_34R_smile_12f.png](../../docs/motion/ep1/076_semmelweis_34R_smile_12f.png) | — | — |
| whitehead/talk-earnest | 94 | — | [615_whitehead_34R_talk-earnest_12f.png](../../docs/motion/ep2/615_whitehead_34R_talk-earnest_12f.png) | — | — |
| anna/bed-grip | 95 | — | [081_anna_bed_bed-grip_12f.png](../../docs/motion/ep1/081_anna_bed_bed-grip_12f.png) | — | — |
| anna/fever-cu | 95 | — | [512_anna_closeup_fever_12f.png](../../docs/motion/ep1/512_anna_closeup_fever_12f.png) | — | — |
| anna/sleep | 95 | — | [087_anna_bed_sleep_12f.png](../../docs/motion/ep1/087_anna_bed_sleep_12f.png) | — | — |
| chairman/seated-talk | 95 | — | [626_chairman_34R-seated_seated-talk_12f.png](../../docs/motion/ep2/626_chairman_34R-seated_seated-talk_12f.png) | — | Keep. Chair, coat and body scale hold through the small gestures. |
| group/physicians-laugh | 95 | — | [113_group_34R_physicians-laugh_12f.png](../../docs/motion/ep1/113_group_34R_physicians-laugh_12f.png) | — | — |
| jayden/phone-scroll | 95 | — | [034_jayden_34R_phone-scroll_12f.png](../../docs/motion/ep1/034_jayden_34R_phone-scroll_12f.png) | — | Keep. Jersey stripes, stance and body proportions stay steady. |
| mate/pen-hovers | 95 | — | [133_mate_34R_pen-hovers_12f.png](../../docs/motion/ep1/133_mate_34R_pen-hovers_12f.png) | — | — |
| semmelweis/guard | 95 | — | [075_semmelweis_34R_guard_12f.png](../../docs/motion/ep1/075_semmelweis_34R_guard_12f.png) | — | — |
| snow/idle | 95 | — | [601_snow_34R_idle_12f.png](../../docs/motion/ep2/601_snow_34R_idle_12f.png) | — | — |
| snow/turn-look | 95 | — | [612_snow_34R_turn-look_12f.png](../../docs/motion/ep2/612_snow_34R_turn-look_12f.png) | — | — |
| anna/bed-half-smile | 96 | — | [083_anna_bed_bed-half-smile_12f.png](../../docs/motion/ep1/083_anna_bed_bed-half-smile_12f.png) | — | Keep. Bed rails, blanket and head scale hold through the smile. |
| chairman/seated-stare | 96 | — | [628_chairman_34R-seated_seated-stare_12f.png](../../docs/motion/ep2/628_chairman_34R-seated_seated-stare_12f.png) | — | — |
| craig/one-eye | 96 | — | [058_craig_34R_one-eye_12f.png](../../docs/motion/ep1/058_craig_34R_one-eye_12f.png) | — | Keep. The eye opens and closes without a change in body mass or coat colour. |
| group/patients-beds | 96 | — | [114_group_wide_patients-beds_12f.png](../../docs/motion/ep1/114_group_wide_patients-beds_12f.png) | — | — |
| member/seated-doubt | 96 | — | [629_member_34R-seated_seated-doubt_12f.png](../../docs/motion/ep2/629_member_34R-seated_seated-doubt_12f.png) | — | — |
| semmelweis/letter-still | 96 | — | [070_semmelweis_34R_letter-still_12f.png](../../docs/motion/ep1/070_semmelweis_34R_letter-still_12f.png) | — | — |
| snow/talk-gesture-b | 96 | — | [603_snow_34R_talk-gesture-b_12f.png](../../docs/motion/ep2/603_snow_34R_talk-gesture-b_12f.png) | — | — |
| snow/write-map | 96 | — | [604_snow_34R_write-map_12f.png](../../docs/motion/ep2/604_snow_34R_write-map_12f.png) | — | Keep. The head and coat hold scale as the writing arm moves. |
| craig/slow-blink | 98 | — | [059_craig_34R_slow-blink_12f.png](../../docs/motion/ep1/059_craig_34R_slow-blink_12f.png) | — | Keep. The glasses and outline stay fixed through the blink. |
