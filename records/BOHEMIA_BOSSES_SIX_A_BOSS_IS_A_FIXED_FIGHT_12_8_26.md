# BOSSES SIX, 12/8/26: A BOSS IS A FIXED FIGHT, AND THE LADDER CLIMBS (VAMILY rule 599; ask rows 1039, 1040)

HIS WORDS (12/7): 'for the Valheim-like mini-bosses, that you kill them and the stuff goes in your settlement, I think those will
always be a fixed amount of enemies... ascending by how difficult it is... they don't have to be radically a lot of them... the first
boss, the pot, is like 3 enemies, and then the next one is like 9, I don't know, whatever you think is best... I hope you're keeping
track of the combat strength of companies.'

Rules read: 493(c) (bosses as the hard places a strong company goes looking for), 495 (no duct tape, one thing one place), 499(h)
(Battle Brothers first, then ours), 502 (his men rise with your name: DEAD for bosses by 599), 529 (big fights never choppy), 554
(what you are told is what you fight), 556 (research before the build: this page, committed before the build commit), 568 (a boss's
reward goes to his settlement), 569 (no dev text), 599 (this job).

## 0. IN PLAIN WORDS

Every boss is now the same fight every time: the same men, dressed for the same day, whatever his crew's strength or the calendar.
THE POT is 3. THE TAP is 9. After that each boss has as many men as the one before or more, about one more every second boss, up to
17 at THE COLD. What climbs with them is who they are: the early bosses are thugs and militia, the later ones carry champions,
heavies and gunmen dressed for later days. Before he goes, his place on the map shows one to three skulls and his count on his name
plate, the card one of your men reads at his sign says 'THREE OF THEM, FIVE OF US. WE OUTGUN THEM.', and his rumour on the phone
says it too. The skulls are the fight played against his real crew, not a guess.

## 1. MEASURED FIRST (before any change, main 6dc2a9b0e)

records/target/bb/boss_act_one.json and slices/bohemia_bosses.js dress() / risesFor(), read and run:

| # | boss | band at a fresh crew | band at a strong crew | the day his men are dressed for |
|---|------|---------------------|-----------------------|---------------------------------|
| 1 | THE POT | 4 | up to 12 (rises max 8) | the company's (partyMath: its strength and the calendar) |
| 2 | THE TAP | 5 | up to 13 | the company's |
| 3 | THE FILTER | 5 | up to 17 | the company's |
| 4-9 | THE BURN to THE MACHINIST | 4 | up to 10 to 12 | the company's |
| 10-18, 20-23 | THE PLATE to THE COLD (lairs) | 8 to 12, fixed | the same | day 60, fixed (lair.days) |
| 19 | THE MIDWIFE | met, never fought | | |

So the ladder did not climb: THE POT could stand 12 and THE TOOTH, the eleventh, 8. The first nine were also dressed for the day his
company stood at, so even their kit moved with him. And any band with no champion written in it could roll one (the fight's
champRoll, seeded off the band and the day, plus his camp's Bounty Hunter).

## 2. HOW BATTLE BROTHERS DID IT (the studio's library first: reference/library/grok/wiki/PAGES_ALL.tar.gz)

- bb_all/1161_Legendary locations.txt: 'unique locations scattered over the world... While less remote locations are usually safe, the
  ones further away from civilization are more dangerous and can involve challenging battles'; Update 1.5.1's Abandoned Village is
  'suitable in difficulty for mid-game companies'.
- EVERY LEGENDARY FIGHT IS A FIXED LIST, written on its page, never scaled to the company or the day:
  Icy Cave (bb_all/1057): ONE man, your most experienced brother alone against the Barbarian Madman (a duel; it opens the Hunting Ground).
  Artifact Reliquary (bb_all/0148): 12 and 10 Flesh Cradles (4 golems, 4 Fault Finders, 3 Greater Golems, The Grand Diviner).
  Abandoned Village (bb_all/0006): 14 (6 Flesh Golems, 5 unarmed, 3 Fault Finders): 'mid-game'.
  Witch Hut (bb_all/2223): 19 (4 Hexen, 7 direwolves, 3 Webknechts, 2 Unholds, 3 Nachzehrers).
  Sunken Library (bb_all/1896): 26 (The Lorekeeper, 10 Phylacteries, 3 Lost Treasure Hunters, 12 Honor Guards).
  Black Monolith (bb_all/0243): 47 (15 Legionaries, 6 Necrosavants, 22 Honor Guards, 3 Priests, The Conqueror).
  Rul'gazhix, the goblin city (bb_all/1717): 47 (16 skirmishers, 13 ambushers, 3 overseers, 4 shamans, 11 wolfriders).
- THE CHOICE: every one opens on a card with two answers, go in or fall back ('Go in.' / 'Fall back.', 'To battle!' / 'Let's get out of
  here!'); falling back costs nothing and the place waits. So the player measures himself against a fixed thing and comes back when
  ready. (Ours already does this: his card first, ENGAGE or FALL BACK, rule 437(a); the fight waits for him, rule 560(b).)
- THE COMPANY'S STRENGTH (bb_all/0827_Game Guide.txt L228-238): 'The roster strength rates the power of the 12 or 14 strongest
  characters... Each character is valued at 10 + (level - 1) x 2'; the contract multiplier 94% x (strength/100)^0.89, held between 0.75
  and 5; 'The maximum number and type of enemies is limited by the spawn list used'. Contracts scale with the company; the legendary
  places do not. 'Renown has no effect on enemy strength' (L139). Ours keeps the same number (BohemiaJobKinds.strength(), the 12
  strongest at 10 + 2 a level, with each man's armour in it), and it still sizes the road and the jobs; it no longer touches a boss.
- HOW THE DANGER IS SAID: Battle Brothers says a contract's danger in one to three skulls, on the company's strength (bb_all/0827 L210-225:
  'Contract difficulty scales with: difficulty rating (skulls), roster strength, combat difficulty'). Ours already plays a job's fights
  against the crew and paints one to three stars and blood (slices/bohemia_job_danger.js, rule 208, rule 254); a boss's skulls are the
  same reader played on his fixed band.

## 3. VALHEIM, IN ITS OWN DEPARTMENT (the world's shape and progression, rules 7/31, 8/4, 10/26)

- Its bosses are a fixed ladder found by a stone (the Vegvisir, records/BOHEMIA_WORLD_TWO_THE_BEST_OF_BOTH_MAPS_10_26_26.md s1.5) in a
  fixed order of biomes: Eikthyr, the Elder, Bonemass, Moder, Yagluth, the Queen, Fader (allthings.how, PC Gamer's boss guide).
- THE CURVE: health 500, then 2,500, then 'a steady 2,500 per boss' (a Steam player's count, 2024:
  steamcommunity.com/app/892970/discussions/0/6760518612030334695; Eikthyr the exception), Fader 25,000 (bamboogaming's boss
  comparison), the last boss 47,000 in three phases (Mobalytics). THE SHAPE: a huge first step (x5), then even steps that are a
  smaller share each time (x2, x1.5, x1.33...). That is his 3 then 9: a big jump off the first boss, then a steady climb.
- A boss never grows with your gear or your days (recall: only the number of players near him raises his health, in a group game; we
  are one player). What a boss gives goes home: his trophy hangs at the stones and gives a power (rule 568, ours: his settlement).
- (recall, not verified this round) numbers above from search summaries; the SHAPE is what we take, not the numbers.

## 4. THE CREW A PLAYER HAS AT EACH RUNG (measured in our own fights)

The anchors, all ours or Battle Brothers': most origins start 3 men at level 1 or 2 (records/target/bb/origins.json; the Lone Wolf 1 at
level 4, the Block Watch 12); TUNING's stages (tools/bohemia_tuning_the_whole_grid.js STAGES: day 1 own kit, day 30 level 5 the town
shelf, day 80 level 9 the city shelf; 'Battle Brothers' company is level 4 to 6 around day 30 and 8 to 11 past day 80'); his own game
(records/BOHEMIA_DIFFICULTY_ROUND_1_THE_CURVE_11_3_26.md: 'I'm at day 20 with like 10 super soldiers'); the field cap of 12 (rule 378).
A boss is a place he chooses to go into (section 2), so the crew is the one a player has WHEN HE IS READY for that rung, not the first
day he could walk there. Each rung's crew is made by the crew screen's own code (tools/bohemia_eyes_five_killers.js: its men levelled
by the fight's XP table, raised on their plan, perks spent, dressed from the shop rows; 'start' is each man's own kit, 'middle' the
town shelf, 'late' the city shelf, 'endgame' its top) and written on the boss's row (fixed.against), so a modder sees what he was sized for.

THE RUNG TABLE (the crew when he is ready; written on each row as fixed.against):

| # | boss | men | his day | the crew he meets it with | the anchor |
|---|------|-----|---------|---------------------------|------------|
| 1 | THE POT | 3 | 3 | 3 men, level 1, own kit | most origins' start (3 at level 1 to 2) |
| 2 | THE TAP | 9 | 8 | 8 men, level 3, own kit | a week of jobs after THE POT |
| 3 | THE FILTER | 9 | 12 | 8, level 3, own kit | |
| 4 | THE BURN | 10 | 14 | 8, level 4, own kit | |
| 5 | THE SURVEYOR | 10 | 18 | 8, level 4, the town shelf | his 'day 20 with like 10 super soldiers' |
| 6 | THE CLIMB | 11 | 22 | 8, level 4, town shelf | |
| 7 | THE LOCKSMITH | 11 | 28 | 9, level 5, town shelf | TUNING's day 30: level 5, the town shelf |
| 8 | THE CHARGE | 12 | 32 | 10, level 5, town shelf | Battle Brothers: level 4 to 6 round day 30 |
| 9 | THE MACHINIST | 12 | 36 | 10, level 6, town shelf | |
| 10 | THE PLATE | 12 | 42 | 11, level 6, town shelf | |
| 11 | THE TOOTH | 13 | 48 | 12, level 7, town shelf | the field cap, 12 |
| 12 | THE LENS | 13 | 54 | 12, level 7, town shelf | |
| 13 | THE BARBER | 13 | 60 | 12, level 8, the city shelf | the late kinds' day (ours.enemy_tiers late from 60) |
| 14 | THE INK | 14 | 66 | 12, level 8, city shelf | |
| 15 | THE DOGS | 14 | 72 | 12, level 9, city shelf | |
| 16 | THE WARD | 14 | 78 | 12, level 9, city shelf | TUNING's day 80: level 9, the city shelf |
| 17 | THE CISTERN | 15 | 84 | 12, level 10, city shelf | Battle Brothers: 8 to 11 past day 80 |
| 18 | THE SMITH | 15 | 90 | 12, level 10, city shelf | |
| 19 | THE MIDWIFE | met | | | never fought |
| 20 | THE SOIL | 16 | 100 | 12, level 10, city shelf | the dress stops at day 100 (day_cap) |
| 21 | THE SEED | 16 | 100 | 12, level 10, city shelf | |
| 22 | THE VAT | 17 | 100 | 12, level 11, city shelf | |
| 23 | THE COLD | 17 | 100 | 12, level 11, city shelf | |

THE CURVE, AND WHY: his two numbers first (3, then about 9: Valheim's shape, one big step off the first boss); then one more man
about every second boss to 17 (the shape after Valheim's first step: even steps, a smaller share each time); the top stays under 20,
the fight PLUMBER EIGHTEEN measured fitting a phone's memory (12, 20 and 33 a side: 559, 565 and 628 MB against 768, rule 529), and the
frames there are COMBAT's drawing core (ask row 993), never made worse by a boss bigger than the road's. 'They don't have to be
radically a lot': past the first two steps the climb is in WHO stands there (the day his men are dressed for, the kinds, a champion
written in the band), not in more bodies.

## 5. THE LADDER, MEASURED (tools/bohemia_bosses_lair_odds.js --rungs --all: each boss against the crew at his rung, both sides on
## AUTO, the fight's own rules and brain, seeded; 24 fights a boss)

THE ROUNDS IT TOOK (each 24 fights a boss; trial rows in the scratchpad, never in the game):
- ROUND 1 (the curve with the old kinds, each boss against a lighter crew than the table above): THE POT 63 won in 100; THE TAP 0,
  THE BURN 0, THE SURVEYOR 0, THE CLIMB 4 (nine thugs and raiders against six men of level 2 in their own kit is a wipe); THE CHARGE
  100, THE MACHINIST 92, THE BARBER to THE COLD 79 to 100 (twelve veterans walk through fourteen of the old kinds). The early crews
  were too light for the bosses he chose, and the late bosses too soft for a full company.
- ROUND 2: the softest kinds Battle Brothers' brigands have (thugs and poachers) and the boss at plain health: THE TAP 8 won against
  six men of level 2 whatever the mix. THE FINDING THAT PROVES US WRONG: a fixed nine is not a fight for the crew a player has the
  first day he could walk there; it is a fight for the crew he has a week later. That is Battle Brothers' legendary place exactly
  (section 2): the card says fall back, the place waits. So the rung's crew is the crew WHEN HE IS READY, and the warning (section 6)
  is what tells him when that is.
- ROUND 3 and 4: THE TAP 38 against eight men of level 3; THE BURN 50; THE SURVEYOR 75; the late lairs set with the heavier kinds of
  their own people (executioners for the nomads, chosen for the barbarians, knights and sergeants for THE WARD and THE SEED) until each
  sat between 50 and 85.
- ROUND 5 and 6: THE FILTER was a walkover (96) because his robots drop when he falls and he fell in two blows; a fallen hero made it a
  fight (58) but broke rule 554 (his card says machines; a fallen hero is one of the dead), so it is six armoured robots and the man at
  four times his health (75). THE DOGS took two armoured giants (83) but the fight draws a giant as a person: struck; five chosen (75).

THE MINUTES (a model on the fight's own clock, rule 274: every action starts on a beat, 500 ms at 120 BPM): on AUTO an action is a beat;
by hand each of his men's turns adds 3 s of his choosing. Every boss on the table above is 1 to 7 minutes on AUTO and 2 to 16.5 by hand
(the median; THE TOOTH the one past 15); the worst single fight of 20 by hand runs to 46 minutes (THE TOOTH: an AUTO-against-AUTO stand-off of 40-odd rounds; a man
playing ends it sooner, but it is named). THAT LENGTH
IS HIS OWN TWELVE'S TURNS, which every fight with a full company shares, and it is for TUNING (the gambits, AUTO): routed in the handoff.

THE FINAL TABLE (THE LAIRS ARE WORTH IT, re-aimed, 20 fights a boss, the data as built; 10 passed, 0 failed):

    1 THE POT           3 stood d3  won  60  down 1.4  dead 0.25  rounds 10.4  1 min on AUTO, 2.1 by hand (worst 3.4)
    2 THE TAP           9 stood d8  won  35  down 5.65  dead 0.85  rounds 12.7  2.8 min on AUTO, 5.8 by hand (worst 8.9)
    3 THE FILTER        9 stood d12  won  75  down 2.95  dead 0.2  rounds 8.6  2.5 min on AUTO, 5.3 by hand (worst 8.6)
    4 THE BURN         10 stood d14  won  45  down 4.05  dead 1.4  rounds 12.6  3 min on AUTO, 6 by hand (worst 9)
    5 THE SURVEYOR     10 stood d18  won  70  down 2.85  dead 0.4  rounds 14.9  3.7 min on AUTO, 8.1 by hand (worst 12.4)
    6 THE CLIMB        11 stood d22  won  50  down 4.1  dead 0.95  rounds 22  4.7 min on AUTO, 10.1 by hand (worst 15.7)
    7 THE LOCKSMITH    11 stood d28  won  45  down 5.25  dead 0.7  rounds 20.4  4.3 min on AUTO, 10.1 by hand (worst 14.9)
    8 THE CHARGE       12 stood d32  won  65  down 3.7  dead 1.25  rounds 14.4  4.2 min on AUTO, 9.2 by hand (worst 14)
    9 THE MACHINIST    12 stood d36  won  40  down 5.4  dead 1.05  rounds 14.3  4.7 min on AUTO, 9 by hand (worst 16)
    10 THE PLATE        12 stood d42  won  45  down 5.65  dead 0.95  rounds 18.9  5 min on AUTO, 11.1 by hand (worst 22.2)
    11 THE TOOTH        13 stood d48  won  60  down 5.4  dead 1.25  rounds 24.3  6.8 min on AUTO, 16.5 by hand (worst 45.9)
    12 THE LENS         13 stood d54  won  55  down 5.5  dead 1.2  rounds 17.9  5.4 min on AUTO, 12.8 by hand (worst 22.3)
    13 THE BARBER       13 stood d60  won  70  down 3.35  dead 0.6  rounds 14.1  5 min on AUTO, 11.7 by hand (worst 17.1)
    14 THE INK          14 stood d66  won  55  down 4.45  dead 1.6  rounds 16.8  5.9 min on AUTO, 11.6 by hand (worst 18.3)
    15 THE DOGS         14 stood d72  won  75  down 2.8  dead 0.55  rounds 13.9  4.5 min on AUTO, 10.2 by hand (worst 20.1)
    16 THE WARD         14 stood d78  won  60  down 4.05  dead 1.5  rounds 17.9  6.4 min on AUTO, 13.9 by hand (worst 22.6)
    17 THE CISTERN      15 stood d84  won  75  down 3.75  dead 0.55  rounds 17.1  5.2 min on AUTO, 12.6 by hand (worst 19.6)
    18 THE SMITH        15 stood d90  won  70  down 4.2  dead 0.6  rounds 18.3  6.6 min on AUTO, 13.4 by hand (worst 30)
    20 THE SOIL         16 stood d100  won  75  down 3.7  dead 0.8  rounds 16.9  6.6 min on AUTO, 14.8 by hand (worst 21)
    21 THE SEED         16 stood d100  won  50  down 5.05  dead 1.5  rounds 16.4  6.4 min on AUTO, 12.9 by hand (worst 21.8)
    22 THE VAT          17 stood d100  won  65  down 3.75  dead 1.05  rounds 20.3  7.1 min on AUTO, 14.4 by hand (worst 30.6)
    23 THE COLD         17 stood d100  won  55  down 4.65  dead 1.35  rounds 16.6  7.2 min on AUTO, 14.5 by hand (worst 24.9)

Every boss is won 35 to 75 in 100 on AUTO by the crew at his rung, every one costs 1.4 to 5.7 of his men struck down, every band
stands as written. By hand (the model) THE TOOTH's median is 16.5 minutes, the one past 15: twelve men of the town shelf against his
caravan guards' mail takes 23 rounds. NEXT for this lane: THE TOOTH's guards a little lighter in armour (fewer rounds, the same
odds), measured, or TUNING's gambits make his twelve quicker; named, not hidden.

## 6. OURS, BUILT (BUILD 12/8d)

- THE DATA (records/target/bb/boss_act_one.json, a modder's): each row's men are boss.kind, crew, lair.guards (count each), in that
  order; 'rises' is gone from every row; 'fixed' {days, against {men, level, kit}, why} on every boss who fights; lair.days folded into
  fixed.days (one place); the file's 'warn' block holds the warning's words; THE FILTER at four times his health (hp_x 4.0); THE POT's
  rumour says 'Two men guard a saucepan' (it said ten).
- THE FIGHT (slices/bohemia_bosses.js (3) __A_BOSS_IS_A_FIXED_FIGHT__): menOf(row) is the one band (dress() and the warning read it);
  dress() sets the party's day to fixed.days, sets over 1 and drops cal (nothing of the company's math rides), and marks msg.boss.fixed;
  risesFor() is deleted. BOHEMIA_FIGHT.html champRoll: a fixed boss rolls no champion (his champion is written in his band), so even
  his camp's Bounty Hunter does not change who stands there. Rule 502's growth stays for the road and the jobs (BohemiaJobKinds.strength()).
- HE CAN TELL BEFORE HE GOES (slices/bohemia_bosses.js (35) __HE_CAN_TELL_BEFORE_HE_GOES__): warnRead(n) counts his band, reads the
  company's men (BohemiaJobKinds.strength().men) and plays his band against the crew the door would hand over, through the job board's
  and the meet card's own reader (slices/bohemia_job_danger.js readParty + read: the same key as his meet card, so the card and the map
  agree, and it reads again when the crew or the day changes). One skull: we win clean on AUTO; two: it costs men; three: the deepest.
    * HIS MARK ON THE MAP (slices/bohemia_his_map.js, the found boss's mark only): one to three skulls side by side, his plate 'THE POT · 3'.
    * THE CARD AT HIS SIGN (one of yours reads it out, a mouth with a face): 'THREE OF THEM, THREE OF US. WE OUTGUN THEM.' under his words;
      if the read lands while the card is up the line fills in.
    * HIS RUMOUR ON THE PHONE (the bosses with a rumour, one to twelve): 'Three of them at his door. Your crew outguns them.' after his
      post; it waits up to 45 s for the read, then posts with the count alone. The quiet bosses (rule 454(a): no line until his voice is
      written) say it on the map and the card only.
  No ranges, odds, percents or rule numbers (rule 569); the count is said in words.
- GATES: A BOSS IS A FIXED FIGHT (new, 22/0, about 3 minutes: the ladder off the data, every door the same men on the same day for a
  fresh and a strong crew on the demo, the warning on THE POT's mark, card and rumour, planted fails). THE LAIRS ARE WORTH IT re-aimed
  (every boss against the crew at his rung, 20 to 92 in 100, blood, stood as his row says, under 15 minutes on AUTO). THE HARD PLACES
  D1 re-aimed (how many is the ladder's). NO BOSS A SURE WIN retired to graveyard/ (POSTMORTEM_NO_BOSS_A_SURE_WIN_12_8_26.txt): rule 599
  killed the rises it guarded.
- TOOLS: tools/bohemia_bosses_lair_odds.js --rungs (each boss against his rung's crew; turns and minutes); tools/bohemia_eyes_five_killers.js
  kits 'start' and 'middle' (TUNING's grid rows); the whole-ladder walk records his days, not a rise.

PICTURES (records/target/bosses_six/): the_ladder_before_and_after.png (men at each boss: before, how far they grew with your crew; now,
the same every time), the_map_before_and_after.png (THE POT's mark: one skull and his name, then two skulls and 'THE POT · 3'),
the_card_at_his_sign.png (RAUL at the flyer: 'THREE OF THEM, THREE OF US. IT WILL COST US.'). No VOTE card: numbers, not a look.

## 7. NOT THIS LANE'S, NAMED

- RULE 568 IS NOT LIVE (measured: no code names it): a boss's hoard goes to the purse (BohemiaPurse.credit), his verb is a button on the
  phone used on the map (SOW, CULTURE, CHILL at your place or his), his REACH gives food at a stop, his map changes are map changes.
  HOME BASE TEN with BOSSES: each into his settlement (rule 568(c)'s list is this paragraph).
- THE LENGTH OF A FULL COMPANY'S FIGHT BY HAND (section 5): TUNING (the gambits, AUTO), not the boss's count.
- THE FRAMES OF A BIG FIGHT: COMBAT's drawing core (ask row 993); the top boss (17) stays under the 20 PLUMBER EIGHTEEN measured.

[bb Battle Brothers never grows a legendary place for your company; it shows you the door, you look, you fall back, you come back]
[analog horror: somebody wrote the count on his flyer in marker, and on day ninety it is the same count, in the same hand, still wet]
