# HARVEST ONE: THE HARVEST (12/15/26)

VAMILY rule 648, ask row 1184; with rule 388 (THE MYSTERY MEAT), rule 522 (THE MEAT SELLS FRESH) and rule 646 (A FIGHT COUNTS ONLY
ONCE YOU ARE BACK ON THE MAP). Lane HARVEST ONE. BUILD 12/15d - THE HARVEST. TAB: RUN (any fight's end screen where something
living died).

## His words

Paolo 12/15: 'anytime you kill anything that's living maybe at the end screen like there's [loot] and there's camp and like maybe there
could be like a harvest meat button... we have to show a little like harvesting meat some love real like we talked a little bit about
how people would do it so maybe that's part of the main quest like yeah the whole enchilada... maybe a harvest button is chiller... if
you just wanna harvest you don't wanna like open up the whole camp... make it awesome and don't give me ugly ass UI... make it work UI
UI UI'.

## Measured before (his late save: Church start, day 52, twelve men, the phone upright, four coyotes then two hogs, won)

- The end screen (slices/BOHEMIA_SPOILS_SCREEN.html) said THE PACK IS DOWN and offered LOOT ALL, MAKE CAMP and LEAVE. Nothing about the
  animals.
- The kill went on the map beside the fight only once he was home (slices/bohemia_carcass.js, WORLD 12 and WORLD 27), one more tap
  there and an hour. Rule 522(f)'s BUTCHER on the end screen was never built (grep: the only mention is a comment in the carcass).
- On the 1920 x 1080 laptop the end screen was a 1240 px middle column at 11 to 13 px words, LOOT ALL a gold bar 883 px long, the
  faces 48 px (WIDE ONE's leftover, handoffs/WIDE_ONE.md).

## What is built

1. HARVEST on the end screen (rule 648(a)(e)). A won fight where something living died (a beast always; a fallen man unless the
   bestiary says he gives none: carcass.json people.no_meat, the kids, the machines, the battery man, a ghost) puts HARVEST beside
   LOOT ALL: the same gold tin (what you take is gold, the ways out are tin), the market's own bowie knife icon before the word, the
   real minutes it costs under it ('50 MIN'). Once done it stays where it stood, dimmed, HARVESTED / IN THE BAG (LOOT ALL STAYS PUT's
   rule: no press ever moves under his thumb). No room in the stash: NO ROOM, and the teach line says how the stash grows.
2. The field dressing, shown (rule 648(b)): slices/bohemia_harvest_scene.js. A camcorder at night by a lantern (by the low sun on a
   day fight, the dead Strip on the horizon), 192 x 144 pixels shown whole with no smoothing (VHS was 4:3). The dead animal is its
   own fight picture: the last falling key of its packed sheet, side on, one cell decoded (MEMORY ONE's fight keeps only the cells on
   its glass, so its atlas cannot be read from the end screen), made a silhouette with the lantern's rim on its top. The man kneels at
   its belly (drawn at twice his bitmap), the knife the only bright thing in the frame. BLEED (the ground goes dark under the throat,
   never red), OPEN (the knife along the belly, the steam: body heat meeting the night), SKIN (the hide lifts off whole and is rolled),
   QUARTER (the body cut in four, each quarter into the game bag on its own half beat, the bag filling), COOL (the bag into the
   shade, the steam thins, the cold comes in blue). Two beats a step at 120 BPM: five seconds, measured 0, 1,050, 2,050, 3,050,
   4,050 ms. The tape's own faults are the only effects (the tracking band, the head jolt on the beat, the snow, the counter, the
   picture folding to a white line at the end). The step's word, five ticks and his man's face and line sit under the tape, from the
   words file (law 18: nothing he must read is drawn in the picture). The man who does it: a butcher or a hunter by trade first
   (his hires' backgrounds), else the most practised man standing. SKIP only once he has seen one (the map keeps told.harvest).
3. What it gives (rule 648(c)), engine/bohemia_harvest.js plan over records/target/bb/carcass.json: the SAME math the carcass takes a
   kill with (goodsOf, cutsOf): the meat by each animal's own share of its live weight, forty-kilo cuts, three at most; the hides by
   the whole weight (a roll a 250 kg, three at most). The minutes are real (records/target/bb/harvest.json minutes): one pair of
   hands 20 + 0.5 a kilo of live weight on each kill (a deer about an hour, Penn State and Mississippi State Extension; an elk about
   three hours by the gutless method, RMEF), at most 240, shared by the men who work, four at most, divided by hands to the 0.75 (two
   are 1.6 times as fast, four 2.8, never four); the camp's cook at her own speed. Measured: four coyotes 30 to 40 min, two hogs 50,
   a bison 85 with four hands. The cuts are FOOD THAT SPOILS: each keeps a day on its own clock (carcass.json meat_stash.keep_h),
   says FRESH then TURNING on its tile, is eaten first at nightfall (CAMP EIGHT), smoked into the wagon's food by the cook at camp
   (CAMP SEVEN), sold at any stall (ECONOMY TEN). The end screen shows them in YOUR STASH as new tiles with '24H' and a full bar.
4. THE DEAD MEN (rule 648(d), rule 388): once a fight, unnamed. One of his men, his face: 'And them?'. THEM TOO / LEAVE THEM. THEM
   TOO plays the tarp (a blue tarp under the lantern; the man kneels; the knife catches the light once; the TAPE LOSES ITS TRACKING for
   two beats; when it comes back the sacks stand by the tarp), a man who will not says so in his own words ('Not me. I'll keep
   watch.') or one who does not mind ('They fed us before.'), and the last word is 'Never the head.' (388's kuru rule). Who refuses
   is seeded by the fight: 30 in 100, 55 in a Church company (the Church refuses the meat). They remember it: engine/bohemia_mood.js
   hit, -6, 'the tarp' (the same as an unpaid week), written at the map with the fight. LEAVE THEM: 'Leave them, then.'; the tarp
   stays on the map (rule 522(d)'s own tap). Measured on his late save: four of eleven refused, their mood moved.
5. NOTHING IS WRITTEN BEFORE THE MAP (rule 646). The end screen writes no key: the plan rides to the shell (act 'harvest' and on
   LEAVE / MAKE CAMP), the shell's nfHome puts it in outcome.harvest, and the map's carcass (slices/bohemia_carcass.js
   __THE_HARVEST__ harvestTake) takes it in the same message that makes the kill, before the save that commits the fight
   (engine/bohemia_fight_start.js home): the minutes off the map's own clock (advance), the plan's cuts and hides in the bag, the
   kill gone from the map (what did not fit stays on it), told.harvest kept. Measured on his late save: on the end screen the bag 0
   and the clock 75,245 before and after the harvest; at the map 2 hog cuts (1,440 min each) and a hide, the clock +110 (the fight's
   60 and the harvest's 50), the kill gone; the page closed on the end screen after a harvest: no cut, the clock back, the fight
   handed again.
6. THE END SCREEN ON THE LAPTOP (law 17, WIDE ONE's leftover): on a computer the screen is laid out at the phone's sizes and shown at
   the glass's scale (--spz: 1920 x 1080 reads 1.42, a 1366 x 768 laptop 1.0), the men two to a row, the two columns wider, the foot's
   presses buttons not bars; the top bar (the map's own) is never scaled. The tape on the laptop is 64 percent of the width at most,
   its words 48 and 27 px.
7. THE PHONE STILL FITS: a sixth fit step (sp-d6: the men three to a row, the face 30 px, the name allowed two lines, the level-up
   under the name). Measured, twelve men: upright level 6, nothing over; on its side 8 px over (was the men under the buttons and the
   strip over YOUR STASH: the foot's presses were bars, so the strip lost its corner; now each is 112 px). Four presses in one row
   upright are 88.75 px each (MAKE CAMP's 88 floor held); with OPTIMIZE too the loot's two share two fifths at 12 px words.

## The gate

gates/the_harvest_gate.js, registered as THE HARVEST in gates/bohemia_gates.py. 9/0 on this tree (H1 to H7 and R). Planted, each red
on its own leg: --plant=button (a machine counts as living: H1), scene (the tape ends at once: H2), save (the screen writes the bag:
H4), clock (the map ignores the harvest, window.__HARVEST_AT_THE_MAP_OFF: H6). Also green alone on this tree: THE SPOILS, LOOT ALL
STAYS PUT, OPTIMIZE LOOT 22/0, THE LOOT READS, LEAVE WAITS FOR THE SCREEN, LEAVE LIGHTS ON THE GLASS 3/0, MAKE CAMP FROM THE FIGHT
11/0, THE KILL GOES IN THE STASH, THE MEAT GOES FIRST, PAGES PUBLISH, ATTEMPT, THE FIGHT'S BARS AND THE END SCREEN. GATE REGISTRY is
red on main before this (60 orphans, none of them this lane's).
Also green: A FIGHT COUNTS ONLY ON THE MAP 35/0, SCRAP IS TAPE, THE RECEIPT IS THE END SCREEN, THE COOK AT CAMP; EVERY LEVEL WAITS
12/0 and A FIGHT ON THE MAP IS KEPT 8/0 run alone (each went red once in a pack of four browsers: W2/W3 and the planted P2's timing;
both green on main's files in the same pack and green alone on this tree). RED ON MAIN'S OWN FILES TOO, NOT THIS LANE'S: THE
AFTERMATH D2 'never black' (phone fight 51, computer fight 61: mean luminance 0.007 to 0.009 with main's end screen, alpha and
carcass checked out over this tree), LANGUAGE (the settlement screen's dial and the feed's Spanglish twins 183/45 against 171/46;
this lane touched neither file).

## Battle Brothers first, then ours

[bb Battle Brothers' beasts drop a trophy by chance and the loot screen hands it over: a direwolf an Unusually Large Wolf Pelt 35 in
100 (worth 500), an Adrenaline Gland 15, Strange Meat 16.5 (bb_all/0629_Direwolf.txt); a hyena a Raging Hyena Fur 30, Acidic Saliva
20 (bb_all/1054_Hyena.txt); trophies sell for a fraction or are made into gear at the Taxidermist (bb_all/1932, 2039). Battle Brothers
shows no harvest at all. Ours: every kill gives its meat by its real weight and its hide by its size (carcass.json), the harvest is
its own press with its own minutes, and it is shown.]

[analog horror: a camcorder left running by a lantern at night, nothing a hunter would not film; for the dead men the tape itself
looks away.]

## What is next (this lane, in order)

1. THE TROPHIES (rule 648(c) 'its trophies: hide, bone, teeth', Battle Brothers first): a beast's teeth, claws, tusks or horn by
   chance (BB's 35 in 100 for the pelt-class trophy), their own items in the stash with real drawn icons (none exist: market_icons
   holds the meat, the hides, the mystery meat and a knife), sold at the stalls; ECONOMY prices them.
2. SALT (rule 648(c) 'unless smoked or salted'): smoking is the cook's at camp (CAMP SEVEN); salting is not built. A salt good, and
   a cut salted keeps days, not hours.
3. THE SOUND: the scene posts the shell's 'equip' on the bag; the knife, the hide and the tape want sounds from real material
   (SOUNDS' recipes, NO SAND).
4. A real night fight seen on the three glasses (his late save is at 06:05: the day scene was seen in the game, the night scene only
   on the screen on its own).
5. The whole enchilada's quests (rule 388): the stew vendor, the missing, the Church against it. QUESTS research and DYNASTY / WORLD.

## ROUTED

- ECONOMY: a trophy good's price when trophies land; salt.
- SOUNDS: the knife, the hide, the bag, the tape stop.
- COORDINATOR: no VOTE card (rule 580: a feature he meets playing; the scene's look is his to correct).
