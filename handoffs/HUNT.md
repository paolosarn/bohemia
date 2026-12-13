# HUNT (VAMILY rule 626, Paolo 12/12) -- written only by this lane, newest first

HUNT ONE (hunt-one-01gkdyutc): 12/12 LATEST -- VAMILY rule 626 (Paolo 12/12: 'I need you to go on the hunt for everything
that's super annoying and shouldn't be the way it should be, because it removes from playing the game. Like, now I gotta wrestle with the
game because the UI is fucked up'). Ask row 1100. BUILT, SEEN IN PICTURES, NOT YET IN HIS HANDS: BUILD 12/12x - THE HUNT, ROUND ONE
(4df191bb0). No VOTE card (rule 580: fixes, not a look choice).
Record: records/BOHEMIA_HUNT_ONE_EVERYTHING_ANNOYING_12_12_26.md (how it was played, the ranked list of 21 with shots, checked-and-fine,
Battle Brothers' conveniences, THE FIXES with before and after, ROUTED). Shots: records/target/hunt_one/*.jpg (u upright, s sideways).
HOW: the demo played end to end on a live Playwright phone driven one real tap at a time (a small HTTP 'thumb' server in the session's
scratch, not in the repo): title, crew picks, barber, town (board, job, hall, stall, bar), map, travel, ENGAGE, a fight by hand and AUTO,
spoils, the walk back, phone apps, settings, SAVE, camp, crew screen (stats, perk, bag), WHAT IS NEXT, the first boss start to finish,
reload + CONTINUE, QUIT + CONTINUE; upright 390x844 and sideways 844x390.
DONE (each gate red on the old file first, then green):
  #1 LOOT ALL STAYS PUT (spoils): a double tap on LOOT ALL made camp; now LOOT ALL stays dimmed as ALL TAKEN. gates/loot_all_stays_put_gate.js 16/0.
  #6 A HIRE KEEPS HIS PLACE (settlement hall): the hired man's row stays as HIRED till the hall closes. gates/a_hire_keeps_his_place_gate.js 11/0.
  #7 THE LAST LINE CLEARS THE PHONE (settlement): the town's last line wraps beside the phone. gates/the_last_line_clears_the_phone_gate.js 7/0.
  #11 SAVE SHOWS WHERE YOU ARE (city save panel z 61; the alpha's doSave): over a town the panel shows; in a fight SAVE says SAVED.
      gates/save_shows_where_you_are_gate.js 8/0.
  All four registered in gates/bohemia_gates.py. Pre-push also DEMO BUILD 25/0, PAGES PUBLISH 31/0, MAKE CAMP FROM THE FIGHT 11/0,
  OPTIMIZE LOOT 22/0, THE SPOILS 28/0, HIS STARS PLAINLY 10/0. SETTINGS GATE red on main as here (34x34 gear check, then a throw in the
  dead walked street): not this lane's, named in the record for the coordinator.
NOT DONE, WITH THE REASON: #2 the walk back to be paid did not open the town ONCE (right after a fight); a second come-back job (Don
  Beto's debt) opened it on the lit ring's tap: marked WATCH for the next hunt. #19 QUIT asks first: LEFT (a second tap on every quit costs
  more than a 0.8 s CONTINUE; settings_gate and stop_and_come_back_gate press QUIT once).
ROUTED (in the record, for the coordinator): PHONE ONE #3 #5 #10; BOSSES SEVEN #8 (COOK: HEAL YOUR MEN on the phone); ROSTER ONE #9 (the
  bag slides after an equip); FIGHT SCREEN SIXTEEN #18 (the boss's name on the board); CITY ONE #13 #16 #17; the coordinator #2b (WHICH
  ONE? when a job's mark sits on its town), #4 (fight tiles 36x25 px at the opening zoom), #12 (START THE CRISIS NOW (TEST) in the
  player's settings), #15 (the first town's 5 s black wait), #20 (BEGIN over the loading bar), the SETTINGS GATE red.
NEXT (rule 626(e), the hunt runs again after every big build): re-play with PHONE ONE's 12/12u in (it moved WHAT IS NEXT onto the phone;
  re-check #3), watch #2 on the first walk after a fight, then the next small ones in unowned systems: #14 (the spoils' crew panel jumps
  two columns to one after LOOT ALL), and whatever the next play finds. The thumb server recipe is in the record's HOW.
