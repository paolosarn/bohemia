# EVENTS (VAMILY rule 631, Paolo 12/12) -- events and how they start their fights; written only by this lane, newest first

EVENTS ONE (session_01GKDyuv2jZRN6vqsTb66eYT): 12/12 LATEST -- VAMILY rule 631 (Paolo 12/12: 'me and my brother versus 2 of your best
men right now... and then the fight starts and it's my whole squad against 2 of his men... why weren't we able to do anything and
choose'). Ask row 1107. BUILT, NOT YET SEEN: BUILD 12/12w - TWO OF YOUR BEST, ONLY TWO. A bug, not a look choice: no VOTE card.
Record: records/BOHEMIA_EVENTS_ONE_THE_FIGHT_IT_PROMISED_12_12_26.md (s1 the bug reproduced, s2 the fix, s3 all 24 event fights
checked in a table, s4 found and not mine, s5 the gate). Pictures: records/target/events_one/ (before_* the old door: 6 v 2; after_*
upright and sideways: the card, the pick in the phone, one tap swapped, the board 2 v 2).
DONE: (1) DATA: fight.ours = how many of his fight (records/target/BOHEMIA_ROAD_EVENTS.json ev_the_pit_fighter ours 2). (2) THE PICK
  ON THE PHONE (rule 238): slices/bohemia_phone.js pickMen / pickPaint / pickGo / pickLeft, page 'pick' WHO FIGHTS, drawn through the
  one picker (slices/bohemia_man_picker.js draw, plus the new company() and best(): not hurt, level, gear, order); BACK puts the
  event's question up again (slices/bohemia_road_events.js ask()). (3) THE DOOR: slices/bohemia_road_events.js fightFor reads
  f.ours, opens the pick (no phone or under automation without window.__ROADEV_PICK_ON: his best at once), hands only {n, men} and
  __met; the chip says 'A FIGHT, 2 OF YOURS'. (4) THE SHELL: slices/BOHEMIA_ALPHA_0_9.html nfOpts __ONLY_THE_MEN_IT_NAMED__ (no staff,
  no campPlus, a belt dog stays home, main said by name). (5) THE SWEEP: bend_clears n 5 (the five men the other choice shows),
  brother_of_the_boss words name his cousin (n 2), blue_patrol and the war ambush reworded (no allies the fight never stands),
  the war's three road fights translated at the road door (noble_houses -> house, bohemia_enemies.json road.holds_mirror; they threw
  at setup before). (6) gates/an_events_fight_is_the_fight_it_promised_gate.js in the suite (about 2 s).
GATES RUN: AN EVENT'S FIGHT 10/10, DEMO BUILD green, PAGES PUBLISH 31/31, THE CRISIS COMES (files) 25/25, THE ROAD READS HIS COMPANY
  (files) 2/2, ONE WAY TO PICK YOUR MEN all but P1 (it reads commit 4f105f022 from git; this shallow clone does not have it, not this
  change), GATE REGISTRY red on main already (59 orphans, this gate is not one).
NEXT / FOR THE COORDINATOR: CRISIS's war JOB legs carry foe noble_houses through slices/bohemia_job_kinds.js legFight, which has no
  translation: the fight's setup throws for that name (measured headless), so the war's siege fights likely never stand (record s4).
  PHONE ONE's road card choices are still outside the phone (their s3). Any new event that names how many of his fight: give it
  fight.ours; the gate reads the words ('two of ours', 'your best', 'one on one') and goes red without it.
