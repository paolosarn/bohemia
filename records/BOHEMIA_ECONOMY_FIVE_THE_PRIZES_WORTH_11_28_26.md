# ECONOMY FIVE: THE PRIZES ARE WORTH THE BLOOD (11/28/26)

VAMILY rule 493(c) ('a prize only the hard thing gives (gear no stall sells, a battery haul, a man who joins) so it is worth the
blood'); ECONOMY FOUR's handoff job 2 (the champions' drops and the lairs' gear against the one price table). Gate THE PRIZES ARE WORTH
THE BLOOD (gates/the_prizes_are_worth_the_blood_gate.js) 7/0. On the real fight: BOSSES' THE HARD PLACES 6/0, THE PLATE's fall pays
'HIS WAGON'S STRONGBOX: +830 BATTERIES'. VOTE card economy5-the-prizes-worth-11-28.

## s1 MEASURED BEFORE

- THE ONE TABLE WAS RED, 27 faults, from this hour's ships: JOBS 2's six caravan jobs (11/27zzd) never seeded; the champion's pocket
  (BESTIARY 4, bohemia_enemies.json numbers.champion.value.prize_batteries, 6 to 12) with no place in the table; the dearest weapon 350 ->
  1,050 (ARMORY 3's 11/28p champion bow).
- A CHAMPION'S NAMED PIECE (ARMORY 3, 22 of them) was its plain piece x3 flat: 90 to 1,050 AA. The champion's bow (The Quiet Limb) at
  1,050 was the dearest thing in the game, over the catalog's band (1,000).
- A BOSS'S HOARD (BOSSES, boss_act_one.json bosses[9..17].lair.haul) was 300 to 540, not in the table. For the company the late bosses are
  built for (rule 493(d): five men at their best, strength 180), a three-skull killing job deals 13 men and at the top of CLOUT (x4.5)
  the 22 three-skull killing jobs pay 626 to 1,787, the median 822. Every lair paid LESS than an ordinary hard job.
- NEW GUNS PRICED G4 red on main: ARMORY 3 wrote three of its six new worn pieces at 50% of the clean one, the one table's worn share is
  55% (gun_street.json worn_share, sourced from ARMORY's own first 55).

## s2 HOW BATTLE BROTHERS DID IT

- Named weapons, the wiki's Worth column (reference/library/grok/wiki/PAGES_ALL.tar.gz bb_all/1403_Named Weapons.txt, all 50): 1,400 to
  5,000 crowns. Against their plain pieces they sit 1.3 to 4.7 times, median 1.81; the dear pieces carry the smallest markup (Named
  Sword 4,200 over a Noble Sword 3,200; Named Warbow 4,600). A flat x3 over-prices exactly the pieces a champion of the late phase carries.
- Champions 'always have a named item' and it always drops (bb_all/0363, 0291): BESTIARY 4 and ARMORY 3 built that; this round prices it.
- Locations do not scale with the roster (bb_all/0828_Game Mechanics.txt L107): a hoard is fixed by who he is, never by the company.

## s3 BUILT (data, the 495 way: one file, one tool, the one table)

- records/target/bb/prize_worth.json (new, sourced): named_wiki (the 50 worths), twins (each plain piece's named twin, why), floor_x 1.25
  (a named piece never under a quarter over its plain one: the wiki's Named Estoc reads like its plain one), scope (the champions'
  pieces; a boss's own piece is the legendary kind and keeps ARMORY 3's x3, so THE SMITH's Last Hammer 690 stays over a champion's
  Named Warhammer 420), lair (the company, the median three-skull job at the top of CLOUT, the ladder's own step 30).
- tools/bohemia_economy_prize_worth.js (--table / write / --check): a champion's piece into weapons.json (value, value_by: the armory
  tool keeps a later lane's price), a hoard into the one table's rows, then the table's own stamp carries it to boss_act_one.json.
- records/target/bb/battery_table.json: band a_hoard (300 to 2,500); where-rows for every hoard (owner BOSSES) and the champion's pocket
  (owner BESTIARY, band prize); JOBS 2's caravan jobs seeded. THE TABLE: 711 numbers in 19 files, every one the table's.
- The three worn pieces at the one worn share (55%): the throwaway rocket 94 -> 103, the charge drone 15 -> 17, the scout drone 30 -> 33
  (weapons.json value_by; armory.json value_pct 50 -> 55 so the source agrees).
- tools/bohemia_economy_job_pay.js exports dealt(skulls, strength): the probes' one copy of the map's party math.

## s4 NUMBERS

| prize | before | now |
|---|---:|---:|
| a hoard, THE PLATE to THE SMITH | 300 to 540 | 830 to 1,070 (the hard job 822) |
| The Quiet Limb (bow) | 1,050 | 460 (Named Warbow) |
| The Notary (crossbow) | 960 | 440 (Named Crossbow) |
| The Showman / The Headliner | 960 / 960 | 420 / 460 (Named Sword, Named Greatsword) |
| The Pitchfork (spetum) | 225 | 280 (Named Spetum) |
| The Bad Check (throwing axes) | 90 | 140 (Named Throwing Axes) |
| The Last Call (auto shotgun, no twin) | 885 | 533 (x1.81) |
| The Slingshot Kid (sling, no twin) | 90 | 54 (x1.81) |
| the dearest weapon in the game | 1,050 (a champion's bow) | 690 (THE SMITH's Last Hammer) |

A lair is one fight against the boss and seven of his, a champion among them: its hoard now pays more than the hard job a company like
his is offered, and it hands over a champion's named piece (280 to 460) and the boss's own (up to 690) that no stall sells.

## s5 ROUTED

- BOSSES: the hoards moved through the one table (their where-row names BOSSES the owner); the fall card reads the file (H1 830).
- ARMORY 3: a champion's piece is priced off prize_worth.json (twins); a new champion class needs a twin row or takes the median. A new
  worn piece takes gun_street.json worn_share, never its own.
- TUNING: floor_x, the hoard's step and the company the hoard is measured for are felt numbers.
- JOBS 2: a new board job is seeded into the one table in the same commit (the six caravan jobs were not).

## s6 CHECKED

THE PRIZES ARE WORTH THE BLOOD 7/0; THE HARD PLACES 6/0 (a real fight); THE BATTERY IS REAL 53/0; THE GUNS GROW UP 32/0; THE NEW GUNS
PRICED 7/0 (was 6/1 on main). Full suite unmeasured since PLUMBER's line.

[bb Battle Brothers' named weapons are worth 1,400 to 5,000 crowns, about 1.8 times their plain piece, less for the dear ones; its locations never follow the roster.]
[analog horror: a strongbox off a wagon, a cache under a lookout, a kennel's take: the hoard is what they hoarded, counted out loud on the card.]
