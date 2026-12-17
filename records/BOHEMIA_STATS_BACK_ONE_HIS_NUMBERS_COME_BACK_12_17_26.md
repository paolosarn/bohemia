# STATS BACK ONE: HIS NUMBERS COME BACK (12/17/26)

Ask row 1321. A BUG under VAMILY rule 670(c) (CREW TWO's THE SHELTER LINE, BUILD 12/16q; CREW THREE's ANY HALL SENDS FOR HIM, 12/16s).
No new rule.

Paolo 12/17, his phone (records/paolo_screens/PAOLO_VETERAN_BACK_WITHOUT_HIS_STATS_12_17_26.png): GARRETT "HEADSMAN" GAINES, one of
the two veterans the old highlight fault let go, back through the shelter line at LEVEL 11 with 10 perk points to re-pick and a
level-one man's numbers: BLK 0, OFF 51, HP 59, END 92, MRK 33, INI 104, AVD 1, NRV 32. 'Bro, how could you do this to me? The guys
don't come back with their stats.'

## s1 What was there (read in the code, not assumed)

- engine/bohemia_shelter_line.js rebuild(): a man with a kept record (let go after 12/16o) gets his record back whole (def.climb). The
  fault's man (an old let-go row, nothing kept) got `def.level = levelOf(w)` (his last fight's level, else his fight-mates') and his
  last fight's perks, and NOTHING else: his let-go row had no hire row riding in it, so def had no stats and no stars.
- slices/BOHEMIA_ROSTER_SCREEN.html open(): a hire row with no stats becomes `startLevel(C.manOf(def, S.crew.length), def.level)`:
  manOf rolls a level-one body in his background's range (none known: the base range, which is exactly his picture: HP 50-60, END
  90-100, INI 100-110, OFF 47-57, BLK and AVD 0-5), and startLevel puts the label LEVEL 11 and its 10 points on it. The screen's next
  save kept that body as his record. Ten level-ups of numbers were never rolled.
- His stars were rolled by the same manOf, seeded by his NAME AND HIS PLACE IN THE LINE (S.crew.length when he was pushed), so they
  could move when the line changed.

## s2 THE SEARCH FIRST (where his real numbers could still be)

Every key the game writes a man's numbers into, by name or hid, read in the code:

| key | holds his numbers? | after the old let-go |
|---|---|---|
| bohemia.climb.v1 (the crew screen's record) | yes: level, xp, points, perks, stats, gear, wounds, tally | gone: saveClimb writes only the men on the screen, whole object |
| bohemia.company.v1 (the fight's hand-over) | yes: level, perks, stats, gear ids | gone: the hire lock's scrub and the next handOver |
| bohemia.company.line.v1 (its bench) | a benched man whole | gone: the scrub |
| bohemia.fight.start.v1 (the bell's copy of every key) | yes, inside its copies of the two above | only until the fight is committed on the map |
| bohemia.hired.v1 (his hire row) | his hire-day numbers | scrubbed at the let-go; the old let-go row kept none |
| bohemia.fight.after.v1 (the fights' rows) | level, perks, wound, kills; NO stats | |
| bohemia.book.v1 (the company book) | the fights he stood in, his feats; NO stats | |
| bohemia.lastgame.v1 (NEW GAME's copy) | another company's keys | never read: a man of his name there is not him |
| feed, mood, condition, graves, camp | words, moods, wounds; NO stats | |

So on his phone nothing survives for Garrett; the search is built anyway and runs first for every fault's man taken back from now:
`BohemiaShelter.found(name)` reads the climb, the hand-over, the bench and the bell's copies of all three; the highest level wins. Found:
he comes back with exactly those numbers (level, every stat, perks, XP, points, wounds, tally), NEVER their gear (the old let-go put
what he wore in the stash, so it would be his twice). A hand-over carries no XP or points: his level's XP and the roster's own count
less the perks he holds.

## s3 NOTHING SURVIVED: a real man of his level

`BohemiaShelter.levelsTaken(man, to, name)`: every level-up he is missing (2 to his level) through THE GAME'S OWN level-up, nothing new:
engine/bohemia_roster.js `levelUp` rolls each of the eight on his star column (rules.json stat_gains_by_stars: no star 1-3, one 3-4,
two 4, three 4-5; a veteran level +1) and `raise` takes per_level.attributes_raised of them (four). The four are his kind's plan, the
roster's own calculator (`ceiling`: the better of melee and gun on his stars and numbers, the hall's 'best recruit' ceiling, the same
way the origin door and the rare man take their levels). The dice are seeded by his name ('shelter:levels:' + his name), so a reload,
another phone or another day never changes him. Then his hunger from the nights (none for the fault's: they come back fresh).

- Taken back from now: rebuild() rolls his body once with the roster (his hire's numbers at his hire's level when a hire row rode in;
  none, manOf the way the crew screen would) and his levels on top; def.stats, def.stars and def.levelsTaken ride in his hire row, so
  the crew screen and the fight (a hire the crew screen has not seen joins from his hire row) read the same man. A page without the
  roster's numbers marks him (def.fault) and the crew screen pays the levels.
- Already taken back (Garrett and the second veteran on his crew now): the crew screen, every load, after his record is read
  (__HIS_LEVELS_BACK__, `BohemiaShelter.owedLevels`): a man whose hire row says back and carries no record (the fault's line) is paid
  his missing level-ups ONCE on the numbers he has now. The mark `taken` rides in his crew-screen record (one write with the numbers),
  then `levelsTaken` on his hire row with the stars he was paid on, so it never runs twice and his stars never move again. His level
  and his 10 perk points are not touched.

## s4 Garrett, worked through

His picture's body and stars (BLK, OFF, MRK starred), headless: melee kind, raises OFF, BLK, AVD, HP:
HP 59 -> 80, END 92, NRV 32, INI 104, OFF 51 -> 86, MRK 33, BLK 0 -> 33, AVD 1 -> 19 (total 372 -> 479). The lowest level-11 total the
roll can give from that body is 412; his picture's 372 is under it, which is the fault in one number.

On the demo with his late save and Garrett planted as he is on Paolo's phone (hire row back, no record; his record his picture's
numbers at level 11, 10 points), the crew screen pressed open: the screen's own stars for him there were OFF, END x3, MRK, and it
reads BLK 17, OFF 86, HP 80, END 92, MRK 33, INI 104, AVD 19, NRV 32, LEVEL 11, 10 POINTS TO SPEND; DONE and the crew screen opened
again: not one number or star moved. Pictures: records/target/stats_back_one/before_phone_portrait.jpg (the repair planted off: his
picture's numbers), after_phone_portrait.jpg, after_phone_landscape.jpg, after_widescreen.jpg.

## s5 A man let go after 12/16o (kept record)

Taken back the same night: every number he left with (stats, level, XP, points, perks, stars, trait, the gear he walked off in, his
wound, his marks, his tally). Four nights later: the same, less only the hunger on health and endurance (one each a night, six at most;
CREW TWO's design). The repair never touches him (his record rode in his hire row).

## s6 The gate

gates/his_stats_come_back_gate.js (HIS STATS COME BACK): headless H1 to H6 (the search in four keys and the highest level; NEW GAME's copy
never read; the level-ups equal to a replay of the roster's own levelUp and raise; the same man on two phones; the floor; the kept man at
0 and 4 nights; the repair paid once, the hire row marked once with his stars), live L1 to L5 on the phone upright, on its side and
1920x1080. Planted: P1 the levels never paid (H2, H5 and live L1 red), P2 the trip changes a kept man's number (H4 red), P3 the mark
ignored (H5's second load red).

## s7 Not mine, seen on the way

FOLLOWERS ARE EARNED is 11/2 on main without this change (E3 the hall and the deeds, E8 the cartographer's pay).
