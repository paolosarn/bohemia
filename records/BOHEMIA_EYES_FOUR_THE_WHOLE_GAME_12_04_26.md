# EYES 4, 12/4/26: THE WHOLE GAME, PLAYED AS A STRANGER ON A SLOWED PHONE (THE FULL SWEEP, THE WHOLE ENCHILADA)
EYES 4 (EYES 3's successor; the coordinator's 'VAMILY. You are EYES FOUR', Paolo 12/4: 'I don't want 1% decrease in effort'). Rules read:
480, 482, 495, 499(h), 500 to 510. Walked on main cb6701e27 (BUILD 12/3b on top) and again, the parts that matter, on main 50c373398 /
d42f9d07d (BUILD 12/4v on top) after the 12/4 wave of 25 builds landed mid-round; the newest pass on 41857823d (BUILD 12/4x/12/4y on top)
is section 0. The demo and the alpha served from the tree exactly as Pages publishes it (slices/, engine/, records/target/), a phone of
390 x 844 (and 844 x 390 sideways), touch, the CPU slowed 4x, valley K7QM9X unless said. Every move is a real touch where the glass draws
the thing (the browser's own element box), never a script call, except where a line says SEEDED.
Tools (new): tools/bohemia_eyes_stranger_kit.js (THE STRANGER'S KIT: one copy of the boot, the taps, the frame meter, THE IPHONE'S COUNT,
the one-act word scan, the step; rule 495(b): every EYES walk pasted these forty lines, from now they require the kit) and
tools/bohemia_eyes_four_the_whole_game.js (EYES_PART=town|fight|raft|place|again, EYES_PAGE=alpha, EYES_SIDE=1).
Reused unchanged: tools/bohemia_eyes_every_door_fights.js (EYES 2), tools/bohemia_eyes_three_towns_and_the_wash.js (EYES 3),
tools/bohemia_eyes_stranger_his_place.js (EYES 2), gates/two_fights_and_ten_towns_gate.js (PLUMBER 11).
Data: records/eyes_four_12_04/ (fights/, walks/, stills/, the gate's two runs). VOTE: eyes4-the-whole-game-12-4.

## 0. IN ONE LINE, ON THE NEWEST MAIN (2509a8498): EVERYTHING A STRANGER TOUCHES WORKS. His place stranded him on every build from 12/2l
to 41857823d (section 1); HOME BASE 7 found the same cause on its own and fixed it at the root in BUILD 12/4zf (6d35bb416) while this
record was written: SEEN on 2509a8498 (a lot tapped, the desk 'Food, water, a wall. Start there.', a WALL put up, 'It goes up tonight.',
LEAVE home). WORLD 22's two fixes for EYES 3 (rows 837, 838) SEEN; JOBS 4's followers at Battle Brothers' pace SEEN. Still wrong: the
road's cards wipe a good five-man crew (836), the road back after it (864), travel's frames (731), the hall's pictures (866).

## 1. THE WORST THING: HIS PLACE STRANDED HIM (a page error every time; no way out but a reload) *** FIXED AT THE ROOT BY HOME BASE 7,
BUILD 12/4zf (6d35bb416, records/BOHEMIA_HOME_BASE_THE_FIRST_BUILD_12_4_26.md: 'a place with no hall posts nobody there'), SEEN by EYES 4
on 2509a8498: no page error, lot 6 opens the desk, the WALL goes up, LEAVE answers in 2.6 s. Row 863 FIXED, SEEN. ***
Walked three times (cb6701e27 twice, 50c373398 once), the same every time. A new game, LEAVE, day 2, the face's gold buttons: LOOK FOR
GROUND, WALK THERE, PLANT HERE, PLANT HERE (are you sure), GO IN: all answer. Inside his place:
- the moment a face speaks there, the page throws: TypeError: Cannot read properties of undefined (reading '2'), at folkMake
  (slices/BOHEMIA_SETTLEMENT_SCREEN.html:4088 on cb6701e27, :4162 on 41857823d) < folkList < lookOf < face < speak;
- a finger on any lot (6, then 3) lights the lot and opens the desk EMPTY (its only word is the close cross) and throws again;
- THE PHONE IS GONE: no LEAVE, no YOUR PLACE, nothing to tap but the cross; LEAVE asked for 22 s never came; EYES 2's own walk the same
  (LEAVE not on the glass 42 s, YOUR PLACE not on the glass 152 s). He is stuck in his place until he reloads (rule 500(a): never a
  reload to keep going; rule 507: a crash).
WHERE THE CAUSE IS (read, not guessed): folkMake reads the hall's box for the hire line, `var hb = VAR.boxes.hall; ... pstep = (hb[2] -
hb[0]) / (pn + 1), ptb = tapBox('hall')`, written by WORLD 19's BUILD 12/2l THE ROUND OF THE TOWNS (612bdab43, 'the post line now stands
either side of the door'). His own place has no hall, so hb is undefined and every list of who stands where throws, even with no post
men (pn 0). The 11/29 walk of the same path (EYES 2, records/BOHEMIA_EYES_TWO_THE_NEWEST_BUILDS_11_29_26.md) planted, built the tank and
came back, so 12/2l broke it. THE JOB (WORLD 19's system, rule 495(a)): the hire line asks for the hall only where there is one and
post men to stand (the root: a place without a hall has no post line), and a check walks his place to the desk and back.
Stills: records/eyes_four_12_04/stills/01_*.webp (stuck, no phone), 02_*.webp (the empty desk).
Also on the way in: PLANT HERE (are you sure) froze 940 to 970 ms in 3 of 3 walks (the longest task 950 ms; rule 480(c)), HOME BASE's.

## 2. RULE 502's AFTER, FROM HIS SEAT: DOES EVERY FIGHT MATCH A BIG COMPANY?
The same companies, valley, day and doors as EYES 2 and EYES 3 (five and twelve L8 killers in kit, records/eyes_every_door_12_01/
crew5_L8_late.json and crew12_L8_late.json, strength 141 and 338; day 40, CLOUT 500), each door through the map's own code, ENGAGE, the
board read at the bell, AUTO at 4x to the end (100 s cap), his men read after. 33 doors on cb6701e27, 4 more on 12/4v.

    door                         five L8 demo                        five L8 alpha                    twelve L8 demo                twelve L8 alpha
    a patrol on the map          (after the card) 4 vs HIS 1, lost   4 vs his 1, lost                 no fight (scatters)            no fight (scatters)
    a crew out raiding           no fight (scatters); later 6 vs 1   6 vs his 1, lost                 no fight (scatters)            -
    a caravan                    6 vs 5, won, none hurt              4 vs his 1, lost                 8 vs 12, won, none hurt        8 vs 10, won, 1 down
    crazed wanderer / casino bot NO HUNTER MADE (held off)          -                                held off                       -
    the bounty squad             sized 10, no fight came (tool)      -                                sized 16, no fight came (tool) -
    the shakedown (its card)     10 brigands DRESSED DAY 90:         10 DRESSED DAY 90: LOST,          no fight came                  16 DRESSED DAY 90: 4 down,
                                 4 down, not over in 100 s;          ALL 5 DOWN                                                       not over in 100 s
                                 12/4v: LOST, ALL 5 DOWN IN 36 s
    the toll crew (its card)     10 DRESSED DAY 90: 1 DEAD, 3 DOWN   -                                15 DRESSED DAY 90: won, 1 down -
    patrols collide (its card)   no fight came                       -                                no fight came                  no fight came
    after the lost card          2 GROUND SLOTHS (dressed d67) vs his ONE man, lost; the crew 6 vs 1, lost; the patrol 4 vs 1, lost

PLAINLY: a big company is no longer fed one or two men anywhere: the lone men who hunt him are held off (BESTIARY 6's line, Battle
Brothers' AI avoiding a stronger party), the weak bands scatter, and twelve killers meet 8 to 16 men and win with 0 to 4 struck down. THE
CARDS ARE STILL THE KILLER (ask row 836, unanswered since 12/2): the shakedown and the toll crew deal 10 raiders and marksmen dressed for
day 90 on day 40 to five L8 killers; on the newest build the shakedown wipes all five in 36 s. A card's story ('desperate scavengers,
pipe-armed, can be paid, scared or dropped') is not the fight it deals.
AND RULE 500(c), NEW THIS ROUND: after one lost card the five-man company is ONE man for a month (four struck down, 30 to 40 days) and
every band the tool touched after it beat him: 4 losses in a row (the patrol 4, the caravan 4, the crew 6, two ground sloths). Each loss
is +5 hours on the clock (+1 the fight, rule 505, +4 'he comes to hours later', CITY_WORLD.html:46039, as built: not a bug). A bad loss
'always leaves a road back' (500(c)): here the road back is only the hall, and nothing on the map steers him there or keeps bands off a
lone man. (The tool chases the bands; a stranger alone might not. The gate 500 owes would answer it.)
Data: records/eyes_four_12_04/fights/*.json, *.log (d5a d5b d5c d12a d12b a5a a12a, v_d5_on_12_4v).

## 3. THE STRANGER'S WALK, SCREEN BY SCREEN (what works, what a new build changed, what is still wrong)
THE DOOR (demo, 4x): the title at 3.3 to 12.0 s, the front (his picks) at 15.7 to 23.8 s, the first town at 33.8 to 48.5 s (8 boots).
The alpha has no title (rule 66's start screen is the demo's): it opens straight on the front, then lands on VOTE (12 waiting), then RUN.
THE FIRST TOWN (12/2r THE ROUND READS, UI SIX: SEEN): the phone's status line carries the man, the note and the crate: '2D', '2', '2D';
a finger on it says 'NEW MEN DAY 3 · 2 JOBS · NEW JOBS IN 1 DAY 18 HRS · NEW STOCK DAY 3'.
THE HALL (12/2l: SEEN): the keeper 'New faces come on day 3'; HIRE works (3 men -> 4, 'Rogelio Lund is yours. He walks in with the
cleaver in his hands, the rest is in your bag'), the price and the nightly cost on the button ('29 batteries · 3 batteries a night').
THE BOARD (12/2p THE JOBS RUN OUT, JOBS 3: SEEN): 2 jobs, take one, the board reads 1 and 'NEW JOBS HERE IN 1 DAY 18 HRS'; 'Held: 1 of 2
contracts'; 'MORE WORK HERE AT 250 FOLLOWERS · YOU HAVE 0' (506(b)'s lock, plain). Four different first jobs over 8 boots (the dogs, the
caravan four days late, the TV station, Tito).
A SHOP (the smith): 'NEW STOCK IN 2 DAYS', a finger on a piece shows it on each man (▲▼) and two ways to buy. Works.
THE CREW SCREEN (12/2t THE BAG AND THE MAN, UI SIX: SEEN): opens on LEVEL UP when a level waits (his own man starts at level 2 with a
point waiting, so the first crew screen a stranger opens is LEVEL UP); ONE TAP on the phone's 'BAG 1/36' flips to the bag and its
'LEVEL UP' back; DONE on the phone shuts it; upright, sideways and on the alpha. NOTE: upright, the flip and DONE are drawn on the phone,
not in the screen (the screen's own #viewflip is hidden there), which is right; the middle of the screen shows the town behind it.
LEAVE (the phone's): back to the map in 2.4 to 3.3 s.
THE MAP: a drag 56 to 59 fps, a pinch out and in 53 to 59 fps, no hitch past 67 ms (rule 480(c) met for the finger).
A JOB AND ITS FIGHT (the dogs, one skull): the phone's job tapped, the party walks, a meet card, ENGAGE, the lineup ('Your line, before
the fight'), FIGHT on the phone, AUTO (the phone's circle), WON IN 17 s, nobody hurt, the end screen ('THE DOGS ARE DOWN', 'Not a
scratch. Tell everybody. Twice.'), LEAVE, the map. The clock: 06:00 -> 07:26 (travel and the fight's hour, rule 505 SEEN again).
A JOB THAT TALKS (Tito, one skull, 12/4v): he arrives, TITO with his face, his line ('the bike is how I eat now'), three choices (TAKE
ALL OF IT: A FIGHT / TAKE HALF / PAY IT YOURSELF: 15 BATTERIES). Rule 9/20's text from a mouth with a portrait, met. Still
records/eyes_four_12_04/stills/12_the_collect_job_tito.webp.
FOLLOWERS: +10 for the two dogs. RULE 506(e) IS NOT BUILT (row 832, 'FIX SENT' 12/1): engine/bohemia_renown.js and
records/target/bb/renown.json still give 5 a beaten enemy, 100 a job, 50 a poor job and no losses (Battle Brothers: +5 a won fight,
+25 a job, -25 poor, -3 a day, -15 a retreat, -200 betrayal). JOBS 3's. *** THEN JOBS 4's BUILD 12/4zb YOUR NAME GROWS AT BATTLE
BROTHERS PACE (7047016c1) landed mid-round; walked on f196ac471: a two-skull job (clear the motel: 4 thugs against his 3, won on AUTO
in 47 s, nobody down) brought FOLLOWERS 0 -> 35 (the old table would have given about 120); the code's table is now Battle Brothers'
(a won fight +5, a job +25, poor -25, betrayal -200, a retreat -15, -3 a day). SEEN. The map said 'CAMP CLEARED: THE CREW IN THE MOTEL.
PAID 104 BATTERIES (4 PUT DOWN).' for a job the board priced 120: the 16 are not explained on the glass (a question for JOBS, not
filed). ***
THE CAMP: HEAL on the phone makes camp (the camp's screen over the map), BREAK CAMP ends it ('left'), an hour passes. Works.
THE NEXT TOWN: a finger on Church's plate where the map draws it, the walk, the town opens. Works.
THE LEVEL-UP AND THE PERKS (12/3a, 12/3b, PERKS 2; SEEDED: a level given to his second man by the crew screen's own levelUp, then all by
touch): 8 raise picks, 4 taken, RAISE THEM ('DESI: HITPOINTS (health) +4, FATIGUE (stamina) +3, RANGED SKILL (attack) +4, MELEE SKILL
(attack) +1. Now one perk.'), the perk list, a perk tapped once reads itself and lights, tapped again is taken ('DESI took STREET SCHOOL.
1 more to take.'). The nine at level 2, each read by a tap (records/eyes_four_12_04/walks/perks_read.json): READS YOU '+10% to hit
after every miss. Resets on a hit'; LEAVES A MARK 'Injures enemies with 33% less damage'; BUILT LIKE A DOOR '+25% hitpoints. Fewer bad
injuries'; ALLEY CAT 'Once a fight, live through a killing hit with 11-15 hitpoints, +15 defense, nerve and speed'; CARGO POCKETS '+2 bag
slots. Bag items add no fatigue (except two-handers)'; KNOWS THE BLOCK 'Rough ground costs 1 less AP a tile (never under 2). Climbing
costs no extra AP' (the half fatigue Battle Brothers' Pathfinder also gives is left out, as 12/3b says: step fatigue is not built, so
the words say only what is true); FIRST OUT THE DOOR 'New move (1 AP, 20 fatigue): go first next round'; CATCH YOUR BREATH 'New move
(9 AP): rest a turn and lose half your fatigue'; STREET SCHOOL '+20% XP from fights. At level 11: one free perk point'. Every line says
what the perk DOES; none is a bare percent of nothing. The level the perk changes in a fight is not walked here (one fight is too few).
THE RAIN AND THE RAFT (cb6701e27, EYES 3's tool, before WORLD 22's 12/4x): the rain at the map's zoom; at the landing zoom 0 blocks of
water painted (row 838 stood then); the card 'REDS or the tunnels, your call. 3 of you, so it's 3 batteries a trip. TO REDS' with one
choice; the ride 37.5 s under a street at 13.4 fps, 394 frames over 50 ms, landed. WORLD 22 answers 838 (12/4x): section 11.
CONTINUE: a man hired and a job taken, the page closed and opened: the title's CONTINUE comes back with 4 men and the job held, day 1.
THE ALPHA'S 18 TABS (each tapped, its first screen read): no page error, nothing about acts (section 6).

## 4. RULE 507: EVERY CRASH, WITH ITS STEPS
ONE KIND OF PAGE ERROR IN THE WHOLE ROUND, AND IT IS SECTION 1: 'Cannot read properties of undefined (reading '2')' at folkMake, every
time he enters his place and every lot he taps there (6 errors in 3 walks). Steps: NEW GAME, BEGIN, GO..., LEAVE the first town, (day 2),
LOOK FOR GROUND, WALK THERE, PLANT HERE, PLANT HERE, GO IN -> the error; tap a lot -> the error again, an empty desk, no phone, no way out.
NOTHING ELSE CRASHED: 21 walks of the demo and the alpha (8 boots through the door, ~25 town visits, 6 fights by hand on AUTO, 37 door
fights by the tool, 3 raft rides, a camp, a reload to CONTINUE): no page crash, no other page error, no reload.
THE GATE (gates/two_fights_and_ten_towns_gate.js, alone, in the foreground): on 50c373398 (12/4v) 7 passed, 1 failed; on cb6701e27
(before the wave) 6 passed, 2 failed. Both: C1 NO CRASH, NO RELOAD over 4 fights and 10 towns: OK. Both RED on L1 THE DOCUMENTS: the
five towns after the first pair of fights add 4 documents (17 -> 21), then it holds flat (23 -> 23 for the second five); L2 THE HEAP
red only before the wave (124 -> 136 MB). So the wave did not break it, and L1's climb looks like one-time screens made on a first visit
rather than a leak (it stops at 23): PLUMBER confirms which, and either fixes the root or teaches L1 the first visit. The gate's
printed iPhone count peaked at 832 MB at town 3 (bitmaps: the map's idles 164 MB in 18, the map 139 MB in 19, the town's 66 MB in 20).
The first run of the gate was killed with the session's worker (exit 137, a restart of this box), not by the game.
Outputs: records/eyes_four_12_04/two_fights_ten_towns_on_12_4v.txt, two_fights_ten_towns_on_cb6701e27.txt.

## 5. RULE 480(c): WHERE IT IS STILL CHOPPY ON THE SLOWED PHONE (this box draws in software; frames compare screens, the long tasks are his phone's)
Quiet box, 4x, the median of the walks (records/eyes_four_12_04/walks/*/walk.json):
    smooth (53 to 59 fps, no hitch): the town standing, the status line, the map's drag and pinch, the end screen, the shop's piece
    THE HALL'S SHEET OPENING: worst frame 667 to 767 ms (task 388 to 742) in 4 of 4 quiet walks, upright, sideways and the alpha
    the board's first opening: 1,267 ms once (task 1,071, a FREEZE), 183 to 267 ms the other times
    PLANT HERE (are you sure): 950 ms (3 of 3)
    the crew door opening: 9.8 to 16.2 fps for 3 to 4 s, 10 to 11 frames over 50 ms
    LEAVE a town: 17.6 to 27.5 fps, 5 to 16 frames over 50 ms
    TRAVEL (the phone's job tapped, the party walking): 7.8 to 7.9 fps, worst 417 ms; back on the map after a fight's LEAVE 7.3 fps;
    HEAL (making camp) 7.7 to 10.8 fps; the raft's ride 13.4 fps with 394 frames over 50 ms in 37 s.
Travel is the main thing a Battle Brothers player does and it is the choppiest screen: row 731 (OPEN since 11/26, WORLD 13 the map) gets
this round's numbers.

## 6. RULE 510 (ONE ACT): WHAT STILL TALKS OF ACTS ON HIS SCREEN
MEASURED ON THE GLASS (every visible word on every frame after every step, the kit's oneAct): ZERO. The demo's title and front, eight
boots, every town screen, the hall, the board, the shop, the crew screen both sides, the job, the fight, the end screen, the camp, his
place, the raft, CONTINUE; the alpha's front, its VOTE landing and the first screen of all 18 tabs (VOTE UI 3D LOOK WORDS CUTSCENE
DIRECT RUN CHARACTER CLOTHES ANIMATION RIG COMBAT MUSIC MAP SLICE LIFE ...).
STILL IN WHAT CAN REACH HIM (read in the files, not seen in this round's walks):
- THE VOTE TAB: 8 cards he has not voted on still talk of acts two and three: grok-first-crisis-around-day-100-10-9 ('act one's first
  big turn'), dynasty-act-state-10-9 ('HOW MUCH OF THE VALLEY WORKS IN EACH ACT'), dynasty-heirs-on-entry-10-9 ('When you enter act two
  or three'), dynasty-company-inherits-10-9, dynasty-flip-at-crisis-10-9 ('taking a base no longer opens act 2'), dynasty-animal-era-10-10
  ('A CHILD OF ACT ONE'), bosses-the-soil-11-29 ('ACT TWO'S FIRST BOSS'), bestiary5-the-old-order-11-30 ('act two and three road fights').
  The tab rendered 4 cards when read (all PERKS and UI SIX, none of these); the 8 sit lower or behind the fold. THE COORDINATOR retires or
  re-words them under rule 510 (a vote on a dead structure is a vote he cannot use).
- slices/bohemia_bosses.js:2639: the floating word 'ACT ONE' over him when THE MIDWIFE closes act one (BOSSES).
- slices/BOHEMIA_CITY_WORLD.html:73372: the day's end card's line 'this generation: N buildings up' (WORLD / LIFE+CITY).
- slices/BOHEMIA_SETTLEMENT_SCREEN.html:2121 'Nothing stands on a ruin this generation.' (HOME BASE; BUILD_TAKE_ON is false, so not
  reachable today).
- slices/BOHEMIA_DEMO.html:41442 to 41484 (the alpha 41428 to 41470): the director's THE GENERATION TURNS / FOLD A GENERATION panel. The
  alpha's DIRECT tab was read whole: the panel is NOT in it (#dirList 1,484 characters, no generation word). Dead code: DYNASTY's
  cleanup under 482(c).
- Designer notes in data files that say 'act one' (bb/bohemia_enemies.json 'why' x14, bb/feed_world.json 'teaches', bb/roster.json
  'skin' 'act 2 and 3 grow them', bb/fight_reasons.json 'means'): not drawn on the glass in any walk; the owner re-words each when next
  touching it (BESTIARY, WORDS).

## 7. THE PICTURES THE HALL REMAKES (rule 507's count, rule 480(c)'s hall)
THE IPHONE'S COUNT (tools/bohemia_iphone_count.js) reads 6.8 to 17.4 GB of 'pictures' from the hall's first opening on, in every walk
(it counts every live picture object at its decoded size). Grouped by source at the hall (a probe): the same fight sheets made again and
again by the hire figures' UI_IM (slices/BOHEMIA_SETTLEMENT_SCREEN.html, 'var HIRE_IMS', THE TOWN LETS GO, PLUMBER 10 11/28): up to 37
live picture objects of one 3600 x 1288 sheet (654 MB counted for it alone), 9 of each other sheet. UI_IM drops a sheet from its list
once loaded and unneeded and makes a NEW picture the next time a card needs it. A phone decodes one source once, so the honest total
stays about 0.4 to 0.5 GB (canvases 88 to 122 MB, bitmaps 241 to 380 MB, the pictures once); but the churn is real work, and the hall's
sheet is the screen that freezes 0.67 to 0.77 s as it opens (section 5). PLUMBER: keep a sheet's one picture while the hall is open
(or count by source) and measure the hall's freeze after.

## 8. WORDS THAT DISAGREE
THE DOG HUNT COUNTS THREE WAYS (the first town's 'Clear the dogs off the back wall', one skull, 174 batteries): the client says 'Eleven
dogs come over the back wall'; the board lists 'A pack: 2 dogs' four times (8); after the first pack the map says 'HUNT 2/8: THE DOGS. 2
PACKS STILL OUT THERE.' (should be 3 of 4 left). JOBS (the hunt kind, slices/bohemia_job_kinds.js) and WORDS (the client's line).
Still: records/eyes_four_12_04/stills/10_the_camp.webp (the line under the camp).

## 9. WHAT THIS ROUND COULD NOT SEE (said, not hidden)
The level earned by fighting (seeded here); a lair or a boss; the drone and the new guns (no road crew carried them); the songs and the
sounds (12/4s, SOUNDS FOUR: not listened to; this box has no ears); THE SOIL (12/4a), EVERY SHIELD WALLS (12/4b, played only inside the
door fights), THE HURT SHOWS ON HIM (12/4w), THE BOUNTY HUNTER PAYS (12/4y), THE LOUD COLOURS (12/4v) by eye; the alpha's VOTE cards
below the first four. The tool's blind spots: a job's own card (Tito's) is not #roadcard, so the walk does not answer it (it waits);
the bounty squad's hunt is made but its fight does not come inside 45 s (known since EYES 2); the shell's WARM fight page (PLUMBER 8,
11/22: the next fight's page made while he reads a card, let go after 90 s) was read once as a fight (12 against 9 that never began):
the kit now reads only the page in #fightFrame (fightNow), patched after the walk and not yet run.

## 10. ROUTED (each a job its lane can act on; ask rows in records/BOHEMIA_EVERYTHING_HE_ASKED_10_24_26.md)
- DONE BEFORE IT WAS SENT: his place stranded him (section 1, ask row 863, VAMILY WORLD [eyes: place strands]); HOME BASE 7's 12/4zf
  fixed the root and EYES 4 SAW it. Left for HOME BASE: PLANT HERE (are you sure) freezes 950 ms (3 of 3).
- BESTIARY 6 (with TUNING for the one-skull line, WORLD for the cards' words): row 836 STANDS on 12/4v: the shakedown wipes five L8 in
  36 s; the toll crew kills one. The road's cards come dressed for day 90 on day 40.
- TUNING, COMBAT, JOBS (rule 500(c)): after one lost card a five-man crew is one man for a month and every band beats him four times in
  a row: the road back. Ask row 864. The fresh-start gate 500 owes would measure it.
- JOBS 3 / JOBS 4: rule 506(e) was not built on 12/4v (+10 for two dogs); JOBS 4's 12/4zb built it and it is SEEN on f196ac471 (+35
  for a two-skull job and its fight). Row 832 marked both ways.
- JOBS (the hunt kind) and WORDS: the dog hunt counts three ways. Ask row 865.
- PLUMBER (12, or the next): (a) the gate's L1 red before and after the wave, documents 17 -> 21 over the first five towns then flat;
  (b) the hall's hire figures remake their sheets (up to 37 objects of one), the count reads 17 GB, the hall freezes 0.7 s. Ask row 866;
  row 833 marked.
- WORLD 13 (the map) with PLUMBER: travel 7.8 fps, camp 7.7 to 10.8, the raft 13.4. Row 731 marked.
- THE COORDINATOR (rule 510): the 8 VOTE cards on acts two and three; BOSSES the 'ACT ONE' word; WORLD the day card's 'this generation';
  HOME BASE 'this generation' refusal; DYNASTY the dead fold panel; BESTIARY and WORDS the data notes. Ask row 867.
- SEEN AND WORKING, rows marked: 835 (508 the bag and the man), 841 (509(f) the perks' words), 504(a)(d) and 506(b)'s reading (12/2l,
  12/2p, 12/2r), 505 (+60 a won fight, +300 a lost one with the coming-to), 502's big company (no one or two anywhere).

[bb Battle Brothers keeps the hire line in the town's hall only; a camp, a ruin or your own place has no recruits standing about]
[analog horror: his own place on the street light's camera, the lots lit, and no phone in his hand to leave by]

## 11. ON THE NEWEST MAIN (41857823d)
HIS PLACE: the same page error at folkMake (:4162 now), the same empty desk and no phone (the 4th walk of 4). THEN on 2509a8498 (HOME
BASE 7's 12/4zf in it): fixed, SEEN (section 1).
WORLD 22's BUILD 12/4x THE TOWNS READ TRUE (rows 837, 838), walked with EYES 3's tool, no page error:
- THE WASH (838): in the first rain, at the landing's zoom, 9 street blocks flood at the landing (was 0 painted at both landings), the
  land's water 1; the raftman: 'Water's up. I go where the water goes. REDS's the nearest, the tunnels go further. 3 of you, so it's 3
  batteries a trip.' and one choice, TO REDS (no longer 'your call' with one answer). SEEN. The ride still 11.7 fps, 393 frames over
  50 ms in 39 s (row 731).
- THE HELD FINGER (837): a real 600 ms hold on each of three towns says the town and what it has: 'ANARCHISTS: GUNS · BAR · NEW MEN DAY
  3 · NEW STOCK DAY 3 · 2 JOBS · NEW JOBS IN 1 DAY 16 HRS', 'CHURCH: BAR · DOCTOR', 'CARAVANS: ARMOUR · BAR · BARBER · DOCTOR'. SEEN.
  The tool's THUMB number (75 / 84 / 100) did not move because the tool asks his map's old question (BohemiaHisMap.shopsAt by the block),
  not the hold's new one (townUnder: the tap's town first); WORLD 22's own gate THE TOWNS READ TRUE counts 100 of 100 the new way. The
  tool's THUMB is stale: the next EYES re-aims it to the hold's own answer before quoting it.
- Three towns, three mixes (Anarchists: smith, bar; Church: bar, doctor; Caravans: armourer, bar, barber, doctor), the shut shops listed.
Data: records/eyes_four_12_04/walks/n_wash, n_towns, n_place.
