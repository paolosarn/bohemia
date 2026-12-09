# WORDS FIVE -- the handoff block (written only by this lane, newest first)
# A fresh lane opened by the coordinator 12/6 on Paolo's words (VAMILY rules 539, 552(e), 553; ask rows 960, 974, 976). On VAMILY: pull main,
# re-read CLAUDE.md and the VAMILY front page (rules 454, 465, 467, 480, 482, 495, 510 to 512, 526, 537(c), 539, 552, 553, 556), then
# continue from the newest block below.
# WHAT THIS LANE OWNS (552(e)): the words of the towns, the shops and stalls, the crew screen, the phone and the help. Whole English, people
# curse where a real person would, no riddles, no shorthand, Spanglish rare and never in the player's mouth. WORDS FOUR has the fight, the
# map, the road and the jobs (the board's job givers and OFFERS too); QUEST LINES TWO has the quests.
# THE VOICE TO FOLLOW: laws/BOHEMIA_LAW_THE_VOICE_11_17_26.md (his own lines first) and this lane's record
# records/BOHEMIA_WORDS_FIVE_THE_TOWN_VOICE_12_6_26.md (rule 556: the research and the eight rules of the town voice).

WORDS SIX (session_01GKDyuvvW379fzTUCSfWL57): 12/8 LATEST -- BUILD 12/8a - THE DAM IN BATTERIES, BUILT, PLAYED ON THE DEMO, NOT YET SEEN BY HIM
(VAMILY rule 598, ask row 1038; one job, done; no VOTE card: rule 580, a words build lives in its record and the stamp).
HIS WORDS 12/7: 'I don't know what 2000 megawatts is, but you do... translate it to how many batteries that would be... any other time you
talk about electricity... it's educational.'
THE ONE CONVERSION: records/target/bb/power_in_batteries.json (one battery, the money, is one AA at about 3 Wh; a car battery 200; the
worked sums: 2,000 MW = 185,185 a second and 666,666,667 an hour, the dam's 2,080 = 192,593, the dam's real average 457 MW = 42,315, a gas
plant 1,102 MW = 102,037, an old house 30 kWh = 10,000 a day, a powered arm 19 Wh = six a night). 'lines' holds every line that talks about
an amount of power; 'not_shown' the notes no screen draws, each with why; 'elsewhere' the two other energies a battery has in the game.
THE SWEEP (record s3): in 453 live files (every data file the battery table sweeps, records/target, engine/*.json, the seven live pages, the
demo and every script they load) only TWO strings a player can read named a power unit, both at the dam. Rewritten:
- THE LAST LINEMAN (records/target/bb/locations.json region.HOOVER DAM.says): 'When the river gives, mano, this dam fills a hundred and
  eighty-five thousand batteries a second. We used to call that two thousand megawatts. Most years it doesn't... The river doesn't give a
  damn who's upstairs.'
- the dam's region line (engine/BOHEMIA_REGION_LAND.json, at its source tools/bohemia_world_region.py; said through the fight frame only if
  the dam's row were gone): 'the powerhouse, a hundred and ninety thousand batteries a second when the river gives, the one wall that never
  fell' ('powerhouse' kept: the city's vbRegionTrade reads it).
- and rule 598(b)'s 'any other time': the two plant men now say their plant once, in batteries (records/target/bb/real_places.json and its
  writer tools/bohemia_world14_place_visits_data.py): THE LAST OPERATOR at Clark ('All nineteen units running filled a hundred thousand
  batteries a second.'), THE TURBINE WATCHER at Lenzie ('With gas, this plant filled a hundred thousand batteries a second.'; his line had
  no verb ('Three turbines and not one cubic foot of gas') and a broken 'The pipe is dry since the dollar': now 'There's been no gas for
  the three turbines since the dollar died, hermano.'). All three lines pass WORDS FOUR's plain-talk check (60 words at most, 22 a
  sentence, no repeat; they were over and on the old list, so touching them meant making them pass).
GATE THE POWER IS SAID IN BATTERIES (gates/power_is_said_in_batteries_gate.js, in the suite) 10/0: P1 the conversion and the brief's sums;
P2 one place; P3 the sweep (12 hits: 1 line with a unit, 11 notes); P4 each line (one figure, in words, rounded to the figures it says and
equal to the conversion there, per its time, the old unit once and only for the lineman, a face, never the player); P5 the two writers
write the same words; P6 six plants; P7 the demo on a phone upright: the dam, Clark and Lenzie cards opened off the map. 'data' skips P7,
'--hits' prints every hit.
FOUND AND ROUTED (record s1.4, s4), NOT CHANGED: the game held three energies for one battery: the money table's 2.4 Wh (its ladder derives
a car battery at 250 from it; rules 592/598 say 3 Wh and 200: ECONOMY's to set under 592), the charge rigs' 3.75 (engine/bohemia_charge.js,
its own comment computes to 3.0; pinned by battery_worth_gate.js and people_charge_gate.js; dormant). Named under 'elsewhere'; nothing a
player reads uses either.
FOR EVERY WORDS LANE: a new line that talks about an amount of electricity goes in a mouth that would know it, says the figure in words
with 'batteries' after it, and joins 'lines' in the conversion; the gate refuses a power unit anywhere else.
ALSO NOTED: tools/bohemia_world14_place_visits_data.py --check was already red on main before this round (the visits moved on without
it); my two lines are in it now, the rest of its drift is WORLD's.
Research and design (rule 556, committed first, e9a307277): records/BOHEMIA_WORDS_SIX_POWER_IS_SAID_IN_BATTERIES_12_8_26.md.
[bb] Battle Brothers never makes you convert: crowns and days, the things you hold. Ours says the dam in the money.
ANALOG HORROR: the dam fills a hundred and eighty-five thousand batteries a second for whoever pays the guns; at Clark the control room
still calls out the load every hour and nobody reads it.

WORDS FIVE (words-five-01gkdyus): 12/6 LATEST -- BUILD 12/6zzv - THE YARD SAYS IT WHOLE, BUILT, NOT YET SEEN (rules 552, 553, 482; VOTE words-five-the-yard-and-the-kennel-12-6).
WHAT CHANGED (words only, after WORLD 29's 12/6zzp yard landed): records/target/bb/training_hall.json, the one lesson and the keeper's words:
'Their next five fights each teach a fifth more' (the same shape as his 'His next fight teaches him half again') -> 'They learn 20% more in
their next five fights'; 'Pick one of your people. My veterans will drill the shit out of them...'; '{man}, level {level}. The long drill is
{price}' -> 'The long drill costs {price} at level {level}'; 'That is {price}. You have {have}.' -> 'That costs {price}, and you only have
{have}.'; 'drill runs {left} more' -> 'drill has {left} left'. The yard's data is now in my check (tools/bohemia_words_five_plain.py _yard).
FOR WORLD 29 (the yard's owner): the keeper's line is drawn twice on the sheet (under his face and again under the picker); one is enough
(rule 537(c): nothing said twice).
GATES: THE TOWN WORDS 10/0, THE KENNEL AND THE YARD OPEN 12/0, ONE WAY TO PICK YOUR MEN 20/0 (3 owed, theirs).

WORDS FIVE (words-five-01gkdyus): 12/6 -- BUILD 12/6zzs - THE FIRST HOUR TALKS LIKE PEOPLE (ce099e74e), BUILT, NOT YET SEEN (rules 539(c), 552, 553; VOTE words-five-the-first-hour-12-6).
WHAT CHANGED (words only): the fifteen origins' lines and rules (records/target/bb/origins.json, and the alpha's offline ORIGINS copy);
the new company's picks in the alpha (THE FIGHTS 'every enemy crew is one man smaller', THE SHELVES 'you start with more, and jobs pay 50%
more': 'jobs pay half again' was the shape of his own broken example); the restart warning ('this ends your game on day N. tap again');
the company's first posts on the phone (tools/feed/BOHEMIA_FEED_ROWS.json game_start, then tools/bohemia_feed_build.py rebuilt
feed_kinds.json: 3 lines changed, nothing else); the town leaders' 55 lines (records/target/bb/leaders.json: the stall, the bar, the hall,
the board in a town a leader touched, the gossip, shop_says, the bosses' gossip): riddles plain, curses where a shopkeeper or a drinker
would, the board's Elder clean. NOT TOUCHED: leaders.json jobs.rows (jobs are WORDS FOUR's).
THE PHONE'S MOUTH IS OPEN: the first posts are in the counted mouth 'feed: the valley', so the switch opens it on his rule 552 words
(VAMILY.md) and all 62 lines new since the 11/20 freeze are marked (3 mine, 59 FACTIONS' and ECONOMY's: the leaders' news and the price
posts, read and marked by kind). FROM NOW a lane that adds a line to the valley's feed adds its mark in records/words_two/the_voice_marks.json
under 'feed: the valley' (THE VOICE HOLDS H2), as every open mouth asks.
MEASURED: this half now reads 593 lines (the start, the leaders and the first posts added to the check), 0 fail; the bar 13 of 53 curse, the
keepers 11 of 50, the Elder 0 of 13, the start 0 of 30 (a pick card is not a mouth). THE TOWN WORDS ARE WHOLE ENGLISH 10/0.
BUDGET (rule 512): leaders.json is held under 42,000 bytes by THE LEADERS TALK S9; my first pass went to 42,100 and was cut back to 41,911
(main was 41,494). Whoever adds lines there next has 89 bytes; a longer line pays for itself by cutting another.
PRE-PUSH PASS: THE LEADERS TALK 15/0, THE LEADERS' PEOPLE ON THE ROAD 9/0, THE BOSSES IN THE WEB 23/0, THE ORIGINS ARE DATA 6/0, THE FRONT
DOOR 7/0, THE ORIGIN SETS THE COMPANY 7/0, THE TOWN WORDS 10/0. RED ON MAIN, NOT MINE: THE VOICE IS HIS WORDS V6 (sheet nine's card 9.3 pulls from BOHEMIA_SIDE_QUESTS.json, which QUEST LINES TWO
removed under rule 537: the card's line left the game; WORDS THREE's sheet tool should retire a waiting card whose file is gone). EACH ORIGIN ITS OWN O5 O6a (the gilded
god's resolve, the water truck's home), A TWEET SOUNDS LIKE A HUMAN T2 (feed leaders_envoy, FEED's), THE FEED HAS A MAX LENGTH (the leaders'
fills), THE FEED IS ALIVE C5b (posts on a walk), LANGUAGE (the feed's twins 183/45).

WORDS FIVE (words-five-01gkdyus): 12/6 -- BUILD 12/6zze - THE TOWN TALKS LIKE PEOPLE (9ff8a4280), BUILT, NOT YET SEEN (rules 539, 552, 553, 556, 537(c); VOTE words-five-the-town-talks-12-6).
WHAT CHANGED (words only, no system touched):
- slices/BOHEMIA_SETTLEMENT_SCREEN.html, 81 strings: the Elder's arrival (his starred line, card 1.7, cut in two so a two-second card reads:
  the town says the first half, the fortress the second), the first-town line, the street's six people (they curse: 5 of 6), the gun stall
  (his shopkeeper line, card 1.14), the smith, the empty shelf, buy/sell/buy-back messages, every weapon's and armour's plain line in whole
  sentences ('ON A BELT. LET GO, IT FIGHTS.' style gone), the shut places a neighbour names, building at his place, the camp, the hall,
  the barber, the bar ('No batteries, no fucking round, compa.'), the doc (his line, card 2.7), the lot (YOU: 'Four hours of digging, and we
  found jack shit.'), the finds, the fallback rumours. (The stall's gear label 'YOUR GEAR: THEY TAKE ANY OF IT' left the game with ECONOMY
  ELEVEN's 12/6zz, rule 544: the stall is food.)
- records/target/settlement_traits.json (all 41 trait lines) and settlement_rumours.json (11 rumours, 14 news lines): whole sentences,
  curses where people would, Spanish cut from 21 of those lines to 3; 'it pays' gone; the tall tale he hated (card 1.17) is now a kid
  taken by the tower; the riddles (same haircut, the robotics plant) are plain.
- slices/bohemia_dog_stall.js: the kennel in whole English ('IT RIDES ON A MAN'S BELT AND ATTACKS WHEN YOU LET IT GO.', 'YOU BOUGHT THE
  KENNEL'S LAST DOG.'), the kennel man curses. (The watch's dog, 'A DOG FROM THE WATCH', left the game with ECONOMY ELEVEN's 12/6zz, rule 550.)
THE MOUTH IS OPEN: records/words_two/the_voice_switch.json opens 'town: keepers, the Elder, the bar' on his 12/6 words (VAMILY.md rule 553);
every one of its 63 new lines is marked (records/words_two/the_voice_marks.json). gates/the_voice_holds_gate.py now reads his words on
VAMILY.md (no slash) and its 'one good rewrite' plant opens its mouth BESIDE the real open ones (it used to replace them). WORDS FOUR: open
your mouths the same way (one entry each, his words from VAMILY.md rule 553), and add your marks under your mouth's name.
MEASURED (tools/bohemia_words_five_plain.py, the same check before and after): main 8989e679e 496 lines, 34 fail (28 clipped, 6 of his own
examples, 1 'it pays'), 0 curse words in any line, Spanish in 43 lines (16 of 27 at the bar). After: 497 lines, 0 fail; curses: the street
5 of 6, the bar 5 of 25, the keepers 5 of 25, the lot 2 of 6; the Elder and the help clean; Spanish in 4 of 96 spoken lines.
THE GATE (539(d), my half): gates/the_town_words_are_whole_english_gate.py 10/0 (in the suite; W8 holds every spoken line of my half to
WORDS FOUR's faults() in tools/bohemia_plain_talk.py too, so both halves answer to one check for speech), the old list records/words_five/the_old_town_words.json
EMPTY, ratchet 0. My check (tools/bohemia_words_five_plain.py check()) also reads labels and signs, which 552(b) allows and WORDS FOUR's
flags as shorthand; WORDS FOUR's own gate is THE OLD WORDS SHRINK (5/0 with my merge).
GATES RE-AIMED (the stale pin, never loosened): keeper_lines_gate (the 10/10 line OR the line WORDS FIVE marked), the_kennel_and_the_yard_open
and the_dog_for_sale (the kennel's new head words), tools/bohemia_words_two_homework.js --check (a card he already answered is history, its line may
leave the game; the check already said so after the pull).
PRE-PUSH PASS green: THE TOWN WORDS 9/0, THE VOICE HOLDS 11/0, THE VOICE IS HIS WORDS 17/0, KEEPERS SPEAK 53/0, THE ARRIVAL 37/0, ARRIVAL
TRAITS 45/0, THE BAR NAMES THE NEWS 22/0, THE NEWS DOWN THE ROAD 28/0, THE CLINIC'S COUGH 9/0, THE KENNEL AND THE YARD 12/0, THE DOG FOR
SALE 12/0, EVERY SPEAKER HAS A FACE 10/0, THE BOARD'S QUESTS ARE PEOPLE 19/0, ONE TRUE COUNT 6/0, VOTE TAB 66/0, DEMO BUILD 25/0, PAGES
PUBLISH 31/0. RED THE SAME ON CLEAN MAIN, NOT MINE: THE NEIGHBOUR TAKES THE REFUGEES (the shelves 33 vs 32, items not words), LANGUAGE (the
feed's Spanglish twins 183 and 45 against 171 and 46: feed_kinds.json, untouched here), IT IS CALLED BOHEMIA J and V (stall_prices.json and a
WORLD 15 card say Vegas).
FOR THE ARRIVAL'S OWNER (RUN TWO / UI): the arrival card leaves at 2 s (ARRIVE_MS) whatever its line; a person reads about 4 words a second,
so his starred Elder (27 words) could not be read and is cut in two. A card that holds by its words would let his whole line stand.

NEXT (in his order, 539(c)): (1) DONE in 12/6zzf: the origins, the new-company picks, the first posts, the leaders. (2) the phone's other
posts: the valley's feed (banks/BOHEMIA_WORDS_THE_FEED_BANK.json, 9,480 lines in feed_kinds.json once built; typed like a phone is allowed,
his card 1.3, but no riddle and no 'it pays'), then tools/bohemia_feed_build.py (NEVER edit feed_kinds.json by hand); mind LANGUAGE's frozen
twins count; feed_world.json and radio_lines.json the same. (3) the help plates (slices/crashbox/crashbox.json hints, UI's file; they
read fine today). (4) DONE in 12/6zzt: the yard. (5) the stall's sale lines
(STALL_WORDS in the town screen: ECONOMY ELEVEN rebuilt the stall as food, meat and goods in 12/6zz and 12/6zzc; its new gear lines are
already rewritten; read the rest of STALL_WORDS, short_meds, valley_* against 552). (6) the crew screen, once UI TEN hands it over (list below).

THE CREW SCREEN'S FIXED LINES, FOR ITS NEXT OWNER (UI TEN owns slices/BOHEMIA_ROSTER_SCREEN.html this round; this lane did not edit it).
Read against 552 (line numbers on main 12/6): most are whole and fine. These read as notes or half sentences and want whole English:
- 1046 'He can fight. A clinic halves the days and the wound for ' + price: a fragment glued to a number -> 'He can fight. A clinic can cut his
  time and his wound in half for ' + price + '.'
- 838 'TWO-HANDED.' / 'ONE-HANDED.' -> clean labels without the full stop ('TWO-HANDED').
- 1029/1033 'Armour weight' -> 'ARMOUR WEIGHT' (a label like the rest of the screen) or 'How heavy his armour is.'
- 1343 'Left his gear.' / 'Took nothing.' -> 'He left his gear behind.' / 'He took nothing with him.'
- 1920 'Back to it.' -> fine as a button; 1921 'The company did not load.' -> "Your company didn't load. Tap to try again."
- 1209 'TAP IT AGAIN: THE MAP' -> 'TAP AGAIN TO SEE IT ON THE MAP'; 'THE MAP MARKS WHO PAYS' -> 'THE MAP SHOWS WHO BUYS IT'.
- 1280 'That does not go there.' -> "That doesn't go there."; 398 'Nobody climbed this time.' -> 'Nobody leveled up this time.'
- 1057-1059 the stat lines ('How much he takes before he drops.') are whole and good; keep them.
[bb Battle Brothers' town: a building is a plain name and one plain sentence of what you do there; the people speak in whole sentences with something at stake]
[analog horror: 'The kennel? The dogs ate the last of the feed, and then people ate the dogs.']
