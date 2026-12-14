# COMBAT FIFTEEN: THE BOSS WIN COUNTS ONCE, AND KILL THE HANDLER (12/13/26)

*** SUPERSEDED IN PART 12/14 BY VAMILY RULE 646 (SAVE ONE, ask row 1180; records/BOHEMIA_SAVE_ONE_A_FIGHT_COUNTS_ONLY_ON_THE_MAP_12_14_26.md;
newest date wins). Paolo 12/14: 'even at the success screen that it will redo the fight... it needs to just not save my guy dying and
redo the fight'. s2's first bullet (the record turned into the win at the win, so a page that died on the loot screen kept the fight)
is what kept his dead man dead after LOOT ALL and a refresh: it is gone; a won fight whose page dies before the map is played again.
The rest of s2 stands (the boss and his robots read off the fight's own end, a won boss written the moment the end arrives, no door
asking while the shell holds a fight). ***

Ask rows 1132 (bug) and 1133 (VAMILY rule 639(a)). BUILD 12/13zb - KILL THE HANDLER, A WON BOSS STAYS WON.

Paolo 12/13, verbatim:
- 'When I do a boss battle or like the security of a boss battle, it wants me to like do the boss battle twice, bro. It doesn't
  recognize that I just won the fight. It's insane.'
- 'I told you when it comes to auto combat, if there is an enemy controlling 10 robots, our team should do as much as it can do to
  push through, especially if they have high defense, to walk through the enemies and kill the guy controlling the robots. I
  literally pushed my main character through, right? And he was almost at the filter, at the main guy controlling the robots. And he
  was like one tile away. And then I pressed auto, and then he went back to attack the robots. Bro, we need to kill the people
  managing the robots immediately.'

## s1. JOB 1, THE BOSS WIN COUNTS ONCE: MEASURED BEFORE, BY PLAY

Reproduced on the live demo at phone size (390 x 844, upright), through the one driver (tools/bohemia_drive_the_demo.js), a new game:
THE POT found, his door walked to, his card, ENGAGE, AUTO won the fight by itself (no checker), the loot screen up.

1. The plain path is sound. With LEAVE tapped and the map left to save, THE POT is down and stays down after a reopen
   (gates/the_first_boss_changes_the_map_gate.js 18/0 on main a27dddb43; my own probe: 'after LEAVE: the bell record null, fallen true').
2. THE HOLE: from the win until the map has written the fall, the fight's save at its start (engine/bohemia_fight_start.js, rule 233,
   FINISHER 11/2) still holds THE BELL: a copy of every game key as it stood before the fight. On the loot screen the record read
   {"why":"boss:THE POT"} and THE POT was not fallen. The page killed there (chrome://crash: no pagehide, no unload, no last word, the
   way a phone kills a tab) and the game opened again on the same phone: every key was put back to before the fight and the shell
   handed THE POT's fight to the map again, his card up and the fight page open, turn one:
   `REOPENED: {"fallen":false,"meet":"boss:THE POT","resumed":"boss:THE POT"} the same fight handed again: {"why":"boss:THE POT"}
   a fight page up: true`.
3. A SECOND WINDOW after LEAVE: the shell clears the bell when the map answers its save request, and the map answers it at once,
   while his fall is still 400 ms away in a timer (bohemia_his_map.js, 'after CAMP's list has the dead'). A page that dies in those
   400 ms has no bell and no fall.
4. THE SAME FOR HIS SECURITY: THE FILTER's robots (slices/bohemia_bosses.js (10), three robots on their posts round his door, each its
   own fight) and THE CLIMB's riggers: which robot's fight ended lived only in memory (MFIGHT, RFIGHT), so a page that died lost it.
5. The map knew which boss had ended only by a flag in memory (S.fighting); the fight's end message carried no name.

Why this is his bug: rule 484 (his iPhone dies going into and coming out of a fight) is measured and standing; the boss fights are
the biggest boards in the game (THE FILTER 9 against his crew). A page that dies anywhere between the win and the map's save gave
him the same boss again at turn one. Rule 233 (10/26) is about a LOST fight ('If I lose a fight badly I can close the browser,
reopen it and restart the fight'); nothing he said ever asked for a won fight to be fought twice. Newest date wins.

## s2. JOB 1, THE FIX AT THE ROOT (__A_WON_FIGHT_STAYS_WON__)

- engine/bohemia_fight_start.js: `won(at, info)`: the moment a fight is won the record turns into THE WIN (the outcome and the
  hand-over's why) and drops every bell key; `restore()` at boot never puts anything back over a won fight, sets
  __FIGHT_START_WON instead; `wonPending()`.
- slices/BOHEMIA_ALPHA_0_9.html (the shell): nfOverIn calls won() after it has kept the wounds, the levels, the dead and the cells
  (window.__WON_FIGHT_REWINDS is the gate's mutation, the before); cityFightHome now sends the hand-over's why with the end
  ('boss:THE POT', 'machine:THE FILTER:0'); a boot block hands the map the win once the map is up (the same up-test as the resume),
  asks it to save and clears the record when the save lands (4 s fall-back).
- slices/BOHEMIA_CITY_WORLD.html: BOHEMIA_FIGHT_WON_BACK puts back what the end listeners read (the job, the raid, the boss, as the
  resume does) and tells every end listener at once, synchronously, so it lands before the save that follows.
- slices/bohemia_his_map.js: the boss is read off the end's why, never only S.fighting; a won boss is written into the save the
  moment the end arrives (S.endDue), so the 400 ms window is closed; a due win the last page never landed lands at the next load; an
  end that names another fight never fells him (it lets a stale flag go: MAKE CAMP NEARBY at his card left S.fighting standing and
  his door silent); no door asks while the shell holds a fight the last page died in (measured: the reopened page put his card up two
  seconds before the win it had already won landed).
- slices/bohemia_bosses.js: his robot's and his riggers' fights are read off the why too; a won robot is down in the save the moment
  its end arrives; no robot or rigger fight starts while the shell holds a fight.

What still dies with the page: only the loot still lying on the end screen (Battle Brothers': what you do not pick up stays). The
wounds, levels, dead and cells were already kept, the boss falls, the job pays. A place's or a road event's fight (their FIGHT flags
in memory) is not handed back a win after a page death yet; it is never fought twice either (nothing is put back).

## s3. JOB 2, KILL THE HANDLER: MEASURED BEFORE

Headless on the live fight's rules (tools/bohemia_fight_headless.js), THE FILTER's band as his row hands it (the keeper is the
mechanic, his crew robots), his main man with a club and heavy armour, five robots round him, the keeper one tile past his reach,
AUTO: `attack>armored_wiederganger, attack>armored_wiederganger, end`. The keeper was not even the named man: a man in a ring never
walked out (Battle Brothers' free swings, rule 551(g)'s own reading), and nameFocus names only a man somebody can reach this round.
The mechanic's lesson (his_machines_drop, his death drops every machine) already made him worth the most; the ring hid him.
Shooters already took him first (H4 passes on the old brain too).

## s4. JOB 2, THE FIX (__KILL_THE_HANDLER__, slices/BOHEMIA_FIGHT.html)

Battle Brothers first (rule 499(h)): the necromancer's page and ai.json crew.head ('One of tactics against them is sniping'); kill
the necromancer and the dead stop (ours: his machines drop where they stand, unplug, ours.bestiary.mechanic).
- handlerOf(t): a man of theirs whose death stops others in this fight today: the last mechanic while his machines stand, a raiser
  while what he stands up is on the field, a pilot while his drones fly, and any kind the data names in kill_the_handler.commands.
  A BEASTMASTER IS NOT A HANDLER YET: THE DOGS' barbarian_beastmaster has no Crack the Whip and no stop in the fight, so killing him
  stops nothing; the commands row is empty and BESTIARY's to fill when his death does something (honest, not faked).
- He outranks everything: firstMan, nameFocus0 names him over a kept man and over KILL HIM FIRST; a ringed man's walk out to him
  counts for the naming.
- THE PUSH: a man of ours in a ring steps out of it to a tile he strikes the handler from (joinFrom's push), when the free swings'
  expected hurt is at most push_hurt_share (0.35) of his health and armour (pushOk). High defence and heavy armour are what carry it
  ('especially if they have high defense'). A free swing that lands ends the walk (Battle Brothers); he tries push_tries_a_turn (1)
  a turn, then fights where he stands.
- A blow on a handler, from where he stands, after a walk or out of a ring, is the turn over every other blow (handlerBlow), never
  traded for a rest.
- THE LANE: a heavy man of ours (body and head armour 160 or more) with no blow on the handler this turn walks toward him, out of a
  ring on the same push rule, while he is within lane_turns (2) of his walk. MEASURED on AUTO NEVER WASTES A TURN (100 bench fights):
  the first lane walked two steps out and the brain below walked him two back the same turn (G1 4 wasted turns against 0 on clean
  main), and once the brain stepped him off his tile and the lane walked him back onto it; now a man who walked the lane holds the
  ground he took when nothing is in reach, and a lane step ends nearer the handler than his turn began and never back on that tile
  (G1 0, G4 0.67 a fight by choice, the same as main, with the pushes to a handler, 0.26 a fight, counted apart and said).
- Numbers: records/target/bb/ours.json kill_the_handler (TUNING's, tuned false).

## s5. AFTER

JOB 2 (gates/kill_the_handler_gate.js, 14 passed, 0 failed): his exact case now pushes to the keeper first; through, every blow on
the keeper; 20 seeded AUTO fights of THE FILTER's band: the keeper down in round 5.89 before, 5.11 now; won 19 and 19; the fight
6.3 rounds before, 5.5 now. On the fight page at phone size (tools/bohemia_combat_fifteen_handler_clip.js, seed 3, 14 s of AUTO):
BEFORE his blows on the keeper 0, on a robot 9; NOW on the keeper 7, on a robot 0, pushed through.
records/target/combat_fifteen/COMBAT15_KILL_THE_HANDLER_BEFORE_NOW_12_13.mp4 (and _last.png).

JOB 1 (gates/a_won_boss_stays_won_gate.js, the live demo at phone size, the page crashed and opened again): 8 passed, 0 failed. W0 THE
POT won on AUTO; W1 on the loot screen the record is the win with no key of the bell; W2 the phone dies there, opened again THE POT is
down, the win handed home, no fight page, no card, the record gone; W3 off his door and back, no card; M0 THE FILTER's robot won on AUTO
(machine:THE FILTER:1); M1 opened again that robot is down ('fight'), beside it again no card and no fight; P1 the planted before hands
THE POT's fight again; C0 nothing threw. THE FIGHT SAVES AT ITS START 6/0 with S3 re-aimed (a won fight stays won) and S3b new (a lost
fight on the loot screen still restarts, rule 233 for a loss).
Pictures (records/target/combat_fifteen/): COMBAT15_THE_POT_BEFORE_NOW_PHONE_DIED_12_13.webp (left the before: opened again, THE POT's
fight at round 1, his line on top; right now: the map, the phone's feed 'THE POT is down. The lights are back on. THE KITCHEN opens.'),
0_before_the_pot_again_after_the_phone_died.webp, 1_the_pot_won_the_loot_screen.webp, 2_after_opened_again_the_pot_is_down.webp,
3_the_filters_robot_won_the_loot_screen.webp, 4_after_opened_again_the_robot_is_down.webp.

THE GATE'S REOPEN: on this box a second tab on the same browser after chrome://crash sometimes never commits its navigation (clean
main a27dddb43 hung the same way twice in three, a game with THE POT and THE TAP felled: the harness, not the game). The gate reads the
phone's storage at the moment it dies, closes that browser and opens the game on a fresh one with the storage put back before any script
runs (the driver's arm), the way his phone opens the link again.

No VOTE card: rule 580 (the VOTE tab holds only his open look-and-sound choices); this is how a thing works and lives here.

## s6. STANDING SCREEN LAWS (records/BOHEMIA_HIS_STANDING_SCREEN_LAWS_12_12_26.md)

No screen was changed: no button, word, panel or picture added to the map, the phone or the fight. The fight's push draws as the
man's own walk (no word on the board, 605(i)); the clip's top strip is the clip's, never the game's. Checked line by line against
the 16: nothing on a screen moved.

## s7. NOT DONE / NEXT

- A beastmaster whose death stops his dogs (BESTIARY): then one row in kill_the_handler.commands makes AUTO go for him.
- A place's fight and a road event's fight after a page death: they are never fought twice now, but their pay is not handed back.
- MAKE CAMP NEARBY at a boss's card still leaves his flag until another fight ends (now let go by that end).
- The loot left on the end screen when the page dies is lost (Battle Brothers' rule); a kept loot screen is UI's if he asks.
- AUTO KILLS ONE AT A TIME F9 is red on clean main too (51:e0->e8@r1, the same line before and after this build).

[bb] Battle Brothers' necromancer is the fight: the dead stand while he stands, and the player's whole plan is the lane to him.
[analog horror] the keeper's robots fall the frame he does, mid-step, on the same tape.
