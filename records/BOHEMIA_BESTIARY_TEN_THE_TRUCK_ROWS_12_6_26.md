# BESTIARY TEN -- THE TRUCK'S ROWS, AND EVERY LEADER'S LESSON (12/6/26)

Lane: BESTIARY TEN (session_01GKDyurz3FiWRVUbmHURELC). Asked by the coordinator's VAMILY 12/6: rule 517 (THE HIT IS A TRUCK) the
bestiary's side, rule 516(b) the leaders' rows, rule 522 the meat, then BESTIARY NINE's NEXT. Rules 480, 482, 495, 499(h), 510-512, 526.
Build: BUILD 12/6w - A GOAT IS A GOAT (THE TRUCK'S ROWS). VOTE card bestiary10-the-truck-rows-12-6.

## s1 His words

Paolo 12/5 (rule 517): 'even the strongest enemies, if you got a good weapon and good armor, you can get them down in four or five hits
maximum... I'm confused why the damage is the way it is compared to the health and the armor... that makes the fights longer than they
need to be and I hate that feeling.' The coordinator's brief: 'Every enemy's health and armour against Battle Brothers' own rows for the
same archetype. Our weapons and our hit formula are already Battle Brothers', so if an enemy is fatter than its row, the hits drag. COMBAT
ELEVEN builds the hits-to-kill table; give it your rows.' Rule 516(b): 'every champion and leader kind has its lesson row (ours.lessons).'

## s2 Measured first: every kind, as the live fight makes it

New tool tools/bohemia_bestiary_ten_the_truck_rows.js builds every kind the fight can deal (86: every mix of ours.enemy_tiers with the
bestiary file folded in, every head, every champion kind and swap) through the live fight's enemyUnit on days 1, 10, 30 and 70 (six of
each, rolled ranges averaged), and puts each beside the Battle Brothers row of its archetype: a wiki kind its own row; one of ours the
wiki row it rides on (its `from`); a beast of ours its own day-1 body (the wiki row it rides on carries only its lesson). Then hits to kill
on day 70 with his two-handed hammer and Battle Brothers' greataxe: ours through the live hitDamage (perks stripped, and as made), and
Battle Brothers' formula (COMBAT ELEVEN's bbBlow) on the row's middle and on its heaviest roll. 1,500 kills a cell, seeded. 3.5 seconds.

MAIN 9a2b117b8: 57 faults. The days moved HIT POINTS and every BEAST's body toward the wiki row each rides on:

| kind | day 1 | day 30 | day 70 | his hammer, day 70 |
|---|---|---|---|---|
| Harrington's goat (60-80 kg, rides the unhold) | 80 | 290 | 500 | 6.65 blows |
| ice age horse (300-400 kg) | 240 | 370 | 500 | 6.50 |
| large-headed llama | 200 | 350 | 500 | 6.47 |
| stilt-legged horse (200 kg) | 170 | 335 | 500 | 6.49 |
| camelops | 320 | 410 | 500 | 6.47 |
| shrub-ox | 300 | 400 | 500 | 6.77 |
| coyote (10-18 kg, rides the wolf) | 50 | 70 | 90 | 1.76 |
| keeper feral (a man, rides the orc berserker) | 110 | 180 | 250 | 4.38 |
| heavy bruiser (a man, rides the orc berserker) | 140 | 195 | 250 | 4.37 |
| columbian mammoth (8-10 t) | 900 | 700 | 500 | 6.47 |
| sabre-tooth | 220 | 175 | 130 | 2.91 |
| american lion | 260 | 195 | 130 | 2.77 |

and the cats' hides grew to the serpent's scales (mountain lion 10 -> 40), the hog's cartilage shield shrank to the hyena's (40 -> 20).
The game itself said it on the glass (frame, s6): 'Your sledge barely hurts him. 7 hits to drop him.' on a 500/500 goat.

Plus two rows fatter than their Battle Brothers row from day 1: the House sergeant wore 40-80 on his head where the wiki's Sergeant wears
NOTHING (head 0, bb_all/1754_Sergeant.txt, and its tip is the lesson: 'use flails to hit their unprotected heads... at least you won't
have to break the armor'), until the days took it back to 0 at day 60; the battery man rolled to 40/80 where the engineer wears 30/60.

## s3 Battle Brothers first: the days give KIT, never hit points

The library: the Marauder's heavy lamellar (255) and closed-mail helms 'only after day 60' (bb_all/0293); the Raider's 'melee skill is 65
before day 40, 70 after' (bb_all/0297); the Reaver's 'Relentless after day 60' (bb_all/0189); the Honor Guard's 'Polearm Mastery after day
100' (bb_all/0089); the Armored Unhold's damage after day 90 (bb_all/0146). No unit page in the library gains hit points by day (searched:
no Hitpoints line with a day). A beast never moves: the late beasts are other units (the frenzied wolf and hyena). BESTIARY 4's kit_tier
(11/28) was right for the act's lightened men's KIT and wrong in two ways: hp sat in its keys, and nothing kept the beasts out (their
rows carry oursStats like the men's, so a goat's body was treated as an act-one man's light armour).

## s4 Built, at the root

- records/target/bb/bohemia_enemies.json numbers.kit_tier: `hp` out of keys; `beasts: false`; its `bestiary10` why (the numbers above).
- slices/BOHEMIA_FIGHT.html kitTier: one line, `if (K.beasts === false && R('ours.beast_looks')[r.id]) return r;` (the same beast test
  strapOf and champRoll use). No __MARKER__ block, so no patch-layer hook.
- house_sergeant stats.armor_head 0 (Battle Brothers' bare head) with its why; machine_battery_man 20-30 / 40-60 (never past the
  engineer's 30 / 60; the days still grow him to it).

AFTER: 0 faults. Every kind the same health on all four days; every beast its body; no man past his row's top on any day. His hammer on
day 70: the goat 1.54 blows, the ice age horse 3.42, the llama 2.88, the stilt horse 2.58, the camel 4.32, the shrub-ox 4.31, the keeper
feral 2.61, the heavy bruiser 2.95, the coyote 1.00; the other way (their real size kept all game): the mammoth 11.25 (it was 900 health
on days 1 to 19 already; the giant is one, Paolo 11/4; Battle Brothers' own unhold takes about 6.5 of the same blows and its lindwurm 1,100
with 200/400 armour), the long-horned bison 8.87, the ancient bison 6.69, the sabre-tooth 3.31, the lion 4.29, the jaguar 3.06.

THE ROWS FOR COMBAT ELEVEN (banks/BOHEMIA_BESTIARY_TEN_THE_TRUCK_ROWS_12_6_26.json, every kind, before and after, the hammer and the
greataxe, ours plain / as made / BB middle / BB heaviest roll; the tool's rows() for its table): on day 70 no man or machine needs more
of his hammer's blows than Battle Brothers' formula on his row's heaviest roll. The most: the orc warrior (the HEAVY) 5.05, the lower orc
warrior 4.85, the marauder 3.03, the heavy bruiser 2.95, the brigand leader 2.49: his '4 to 5' holds for every man on the day-70 board,
the HEAVY at Battle Brothers' own row. Above it: the champions (Battle Brothers' x1.35 and top kit: the orc warrior champion 8.15, the
brigand leader champion 5.12) and the giants (s4 above). AS MADE, Battle Brothers' own perks on Battle Brothers' own rows double some
(Nimble: the House sergeant 2.28 -> 4.72, the duelist 2.0 -> 3.73, the doorman and the smoker 2.0 -> 3.85): the same in Battle Brothers
(its Sergeant, Swordmaster and Assassin carry Nimble); TUNING's to weigh, not a fat row.

## s5 Rule 516(b): every kind its lesson, every leader KILL HIM FIRST

MEASURED: 60 of the 86 kinds the fight deals had no row in ours.lessons: every kind of the bestiary file (the House, the Watch, the
keepers, the water, the flock, the hired guns, the takers, the casino, the Old Order, the 20 beasts) and four wiki dogs and the frenzied
hyena. The AUTO gate's F5 reads only ours.json's six old mixes, never the bestiary's folded in at ownEnemies, so it never saw them; AUTO
read the Watch's captain, the keepers' head, the House's sergeant and the Old Order's priest as any man. And two rows COMBAT ELEVEN's own
note names as leaders did not carry it: brigand_leader ('the band's leader (brigand_leader and his champion)'; his row held leads alone)
and the mechanic, the machines' head (since COMBAT ELEVEN's 12/6t, firstMan reads his own his_machines_drop as
the first man, so his row keeps its two lessons and B8 counts that mark).

BUILT (records/target/bb/ours.json lessons.kinds, its `bestiary10` why): each row read off the kind's own data, no new lesson and no new
reader: Battle Brothers' Captain on its wiki row leads (the militia captain); horrific_scream in racial_skills.json breaks_nerve (the Old
Order's priest); a brain that prefers the soft man shoots_the_soft (the crossbows, bows, slingers, the needle, the darter, the casino's
gun and spotter, the drone man); a brain that goes round for the weakest runs_round (the coyote, the pride, the stalkers, the dogs, the
frenzied hyena, the water's cutter, the flock's faithful, the keeper feral); else blows; KILL HIM FIRST on every faction's head (the
Watch's captain, the keepers' feral, the Old Order's priest; the mechanic by his own lesson, COMBAT ELEVEN's firstMan), the House's sergeant (Battle Brothers: 'priority targets
because of their threat') and the brigand leader. A rolled champion and a boss still take it from the man (lessonsOf).

AUTO KILLS ONE AT A TIME (COMBAT ELEVEN's gate, 100 fights + 20) on this tree: 12/0. Hurt and standing 1.58 (COMBAT ELEVEN's tree 1.50,
the bar 1.71; the leader chased harder), the named man 81.5% of blows, the leader in reach 390 of 467 blows, the mechanic 108 of 127,
won 68 (the brain before COMBAT ELEVEN 66), our men down 214 (211), rounds 814 (856).

## s6 The frame (the VOTE card)

tools/bohemia_bestiary_ten_the_truck_frames.js <tag>, run on a worktree of main and on this tree: the fight page at phone size, his man
with a two-handed hammer on day 70, a real finger on the goat. Before: 'A hit: -75 health. Your sledge barely hurts him. 7 hits to drop
him.', the card 500/500. Now: 'A hit: -75 health', the card 80/80, two blows. The keeper feral: 250 -> 110 health, 4 -> 2 blows.
Sheet: records/target/BESTIARY10_THE_TRUCK_ROWS_12_6.webp (85 KB).

## s7 Gates

New: THE BESTIARY IS NO FATTER THAN BATTLE BROTHERS (gates/the_bestiary_no_fatter_than_battle_brothers_gate.js, ~10 s, in the suite)
8/0: B1 health never moves with the days, B2 a beast is its body, B3 no armour past its row, B4 a man no fatter than his row (or Battle
Brothers' thinnest man, the peasant's 50, over a goblin's row: the needle), B5 the rows never drag (day 70, both weapons, BB's heaviest
roll + 0.15), B6 every kind is made, B7 the data says it, B8 every kind its lesson and every leader KILL HIM FIRST. --plant (the old kit)
reds B1 B2 B7.

Re-aimed: THE ENEMY GROWS G6 read 'skulls: f.skulls | 0 }, f.at);' and STAFF 7 (12/6c) handed doorOpts two more (f.why, f.go): the anchor
is 'skulls: f.skulls | 0 }, f.at' (the stars are what it reads). 9/0.

Green on this tree: THE HIT IS A TRUCK 3/0, AUTO KILLS ONE AT A TIME 12/0, THE ENEMY GROWS 9/0, A BEAST BITES LIKE A BEAST, the rest in
the handoff block.

RED THE SAME ON MAIN 9a2b117b8, not this build's: THE GIANTS ARE ONE A6 (eight L7, their three-skull job dressed for day 84: won 10 in
100, 5.3 down). BISECTED: 50 won on 5fea5c43c, 10 from COMBAT ELEVEN's 8e3c7dde5; with only its armour-left reading put back, 40. So the
truck (Battle Brothers' own order) makes every late blow land harder on BOTH sides, and the late band the math sizes for a middling
company now beats it. That is this lane's next (the band's size against his company, Battle Brothers' contract budget, measured with the
truck in). THE NEW ENEMIES THE FOLD (old_order) and SIZED (house) red the same on main (COMBAT ELEVEN's handoff names them).

## s8 Routed

- COMBAT ELEVEN: the rows (the bank and rows()); your F5 reads only ours.json's six mixes: widen it to the folded bestiary (my B8 holds
  the 86 meanwhile); kill_him_first now on the brigand leader as your note says (the mechanic by your firstMan).
- TUNING: the champions and the giants above his line (s4); Nimble's doubling (s4); kill_him_first_rounds with eight more leaders.
- WORLD TWENTY-SEVEN (522): carcass.json kinds.kg and the bestiary's size_kg disagree on two beasts (the ancient bison 900 against
  1,000-1,600; the ice age horse 450 against 300-400): one weight, one place (the meat rows, next build).
- PLUMBER: rule 512: bohemia_enemies.json +1.6 KB, ours.json +6 KB, the fight +0.2 KB, the card 85 KB.

## s9 BUILD 12/6zc - NO MEAT OFF A CHILD: THE MEAT (rule 522(f): 'BESTIARY (meat per beast and per man)'; WORLD TWENTY-SEVEN's ask after its 12/6m: 'the meat per
## beast (meat_share and the kinds' kg in carcass.json; the people's kg_a_man)')

BATTLE BROTHERS FIRST (bb_all/1608_Provisions.txt and the unit pages): a kill gives STRANGE MEAT (a direwolf 16.5 in 100, a hyena 16.5,
an unhold 33, a donkey always: bb_all/0629, 1054, 2071, 0657), the cheapest food (worth 50 against Smoked Ham's 95) and the one that turns
fastest ('most commonly will have only a day or two before spoiling'); the developer put it on orcs and goblins: 'I'll leave it to your
imagination what animal that might be from' (bb_all/0626), and its Black Market sells it (bb_all/0242). The Cook makes provisions last 3
days more (bb_all/1952). Ours, rule 522: every kill gives meat by the animal's real weight (WORLD 27 built the butcher, 12/6m).

MEASURED on WORLD 27's 12/6m: (1) two weights in two files disagreed: carcass.json kinds.kg against the bestiary's size_kg (the ancient
bison 900 against 1,000-1,600; the horse 450 against 300-400; six more a little off); (2) one share for every beast and for a man (0.45);
(3) every body that was not a beast counted as a man, so a won fight against the KIDS (children), the robots or the Old Order's machines
left a bundle under a tarp and gave 'meat in a sack'.

BUILT (records/target/bb/carcass.json, its why on each; three lines in slices/bohemia_carcass.js, WORLD's module, each reading the data):
- kinds' kg = the middle of the bestiary's size_kg for all 20 of ours (8 moved: the lion 300 -> 325, the mountain lion 65 -> 63, the
  sloth 250 -> 300, the bison 900 -> 1,300, the horse 450 -> 350, the bull 700 -> 800, the hog 90 -> 105, the cheetah 75 -> 78).
- meat_share 0.45 -> 0.40: the boneless meat a butcher takes off a big grazer (beef dresses 60-64% of live, Nebraska BeefWatch, Penn
  State 63; boneless cuts 55-62% of the carcass, Kansas State MF3394, Wisconsin Extension 62: 34 to 40% of the live animal; a deer about
  40). The hog its own: kinds.feral_hog.share 0.47 (K-State: 285 lb live, 72% dressing, about 133 lb boneless). goodsOf sums each kind's
  own share.
- people.meat_share 0.35 (a man's muscle: about 38% of an adult man, Janssen et al. 2000; Cole 2017, Scientific Reports 7:44707: about
  32,000 kcal of skeletal muscle in a 65 kg man, about 650 kcal a pound against a boar's 1,800, so about 22 kg): 70 kg -> 25 kg, a sack.
  kg_a_man stays 70 (a valley man after the crash, leaner than today's 90).
- people.no_meat: the KIDS (the stew pots never buy a child and the game never asks), the machines (the robots, the Old Order's suits),
  the battery man (his blood is acid) and a ghost: 14 kinds; fightHome counts a man only off that list.

THE MEAT A KILL GIVES (kg): coyote 6, mountain lion 25, hog 49, camel 320, bull 320, bear 300, sloth 120, sabre-tooth 88, lion 130,
bison 520, horse 140, teratorn 8, cheetah 31, goat 28, stilt horse 80, jaguar 54, llama 100, long-horned bison 760, shrub-ox 240, mammoth
3,600; a man 25. In cuts of 40 kg, three at most (WORLD 27's): every beast of 300 kg and up is three cuts.

THE FRAME (tools/bohemia_bestiary_ten_the_meat_frames.js, the demo upright, WORLD 27's fightHome): two men and a bison leave the bison
and a tarp (three cuts of bison meat, three rolls of hides, a sack); three kids and a bison leave the bison only (three cuts, three rolls,
no sack). Sheet records/target/BESTIARY10_THE_MEAT_12_6.webp.

GATES: THE BESTIARY IS NO FATTER THAN BATTLE BROTHERS 10/0 (B9 one weight in both files; B10 no child, machine or ghost gives meat, the
butcher reads it); THE KILL GOES IN THE STASH 13/0 (WORLD's). NOT RUN: BESTIARY's two hour-long fight sweeps (WORLD 27 re-aimed a line
each to cuts; my change moves only the kg). ROUTED: ECONOMY TEN prices it (Battle Brothers' Strange Meat at about half its ham);
WORDS the stew vendor's lines; WORLD 27: the kids' rule in your module is three lines, each reading carcass.json.

[bb Battle Brothers' days give the kit, never the hit points; a beast is the same beast on day 100]
[analog horror: the tape's caption under the goat says the same weight it said in week one]
