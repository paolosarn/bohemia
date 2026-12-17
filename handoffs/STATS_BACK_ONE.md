# STATS BACK ONE (ask row 1321, a bug under VAMILY rule 670(c); no new rule)

BUILT 12/17a, NOT YET SEEN BY HIM: HIS NUMBERS COME BACK.
- Paolo 12/17 (records/paolo_screens/PAOLO_VETERAN_BACK_WITHOUT_HIS_STATS_12_17_26.png): GARRETT "HEADSMAN" GAINES back at LEVEL 11
  with 10 perk points and BLK 0, OFF 51, HP 59, END 92, MRK 33, INI 104, AVD 1, NRV 32: 'Bro, how could you do this to me? The guys
  don't come back with their stats.'
- Root cause (read): engine/bohemia_shelter_line.js rebuild() gave the fault's man his level and his last fight's perks, no stats; the
  crew screen then rolled a level-one body (manOf) under the LEVEL 11 label and kept it. His stars were rolled by his place in the line.
- The search first: found(name) reads bohemia.climb.v1, bohemia.company.v1, bohemia.company.line.v1 bench and the bell's copies in
  bohemia.fight.start.v1 (highest level wins; never their gear; NEW GAME's bohemia.lastgame.v1 never read). On his phone none of them
  still has Garrett (the table is in the record, s2); from now a fault's man whose numbers survive comes back with exactly those.
- Nothing survived: levelsTaken() rolls every missing level-up through engine/bohemia_roster.js levelUp + raise (his star column, four
  a level, his kind's plan from the roster's ceiling), seeded by his name. New take-backs: rebuild() rolls his body and levels at once
  (def.stats, def.stars, def.levelsTaken in his hire row: the crew screen and the fight read the same man).
- Already back (Garrett and the second veteran): slices/BOHEMIA_ROSTER_SCREEN.html __HIS_LEVELS_BACK__ (levelsBack after loadClimb,
  levelsMarked after keep): a hire row that says back with no record is paid once on the numbers he has; the mark `taken` rides in his
  climb record, then `levelsTaken` and his stars on his hire row. Level and the 10 points untouched.
- A kept man (let go after 12/16o) comes back with every number, star, gear piece he walked off in, wound, mark and tally; nights take only
  the hunger on health and endurance (CREW TWO's design).
- BEFORE / AFTER, the crew screen on Garrett as he is on Paolo's phone (his late save, crew screen pressed open):
  before (records/target/stats_back_one/before_phone_portrait.jpg, the repair planted off): BLK 0, OFF 51, HP 59, END 92, MRK 33,
  INI 104, AVD 1, NRV 32, LEVEL 11, 10 POINTS. after (after_phone_portrait.jpg, after_phone_landscape.jpg, after_widescreen.jpg):
  BLK 17, OFF 86, HP 80, END 92, MRK 33, INI 104, AVD 19, NRV 32, LEVEL 11, 10 POINTS; opened again, nothing moved.
- Gate: gates/his_stats_come_back_gate.js (HIS STATS COME BACK): headless H1 to H6, live L1 to L5 on three glasses, planted P1 (levels
  never paid: H2, H5, live L1 red), P2 (the trip changes a kept man's number: H4 red), P3 (the mark ignored: H5 red).
- Record: records/BOHEMIA_STATS_BACK_ONE_HIS_NUMBERS_COME_BACK_12_17_26.md.
- Phone (rule 668), tools/bohemia_coordinator_phone_fps.js upright at 4x, second run after the build: MAP standing 25.3, dragged 16.4;
  FIGHT on AUTO 17.2 (the coordinator's last hourly before it: 21.1, 10.9, 11.4). No per-frame code; the repair runs once at the crew screen.
- Deploy: pages run for 295186a8b SUCCESS 04:26 UTC.
- Reds seen, not mine (each the same count on main's files): FOLLOWERS ARE EARNED 2, THE BAG IN HIS GAME 4 (plays the published
  site), THE PERK TREE READS 3, THE ROSTER AND THE POSTS LOOK 7, THE SCREENS PAST THE PHONE 3, THE STAFF PUSH A CART 1 (C13), TWO SCREENS
  FOR A MAN 1 (the door reaches the first town), DERIVED FRESHNESS 1 (the alpha drifts from tools/bohemia_city_chunk_tile_bank.py).

NEXT: nothing owed on row 1321. If he wants to pick his veterans' missing raises himself (Battle Brothers' way, ten levels of picks),
owedLevels could hand them as waiting rolls (m.rolls) instead of paying them; the default pays them on his kind's plan.
