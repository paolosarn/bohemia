# HARVEST (VAMILY rule 648, ask row 1184) -- written only by this lane, newest first

HARVEST THREE: 12/15 LATEST -- ask row 1218, a bug of VAMILY rule 655 with (b)(c)(e)(f) (Paolo 12/15: 'how come i can harvest some people
but not all'). BUILD 12/15zd - TEN MEN GIVE TEN MENS MEAT, BUILT, SEEN FROM HIS LATE SAVE ON THE THREE GLASSES, NOT YET IN HIS HANDS. No
VOTE card (rule 580: a fix he meets playing). Record: records/BOHEMIA_HARVEST_THREE_NO_FLAT_CAP_12_15_26.md.
DONE: no flat cap in the data or the code (meat_stash.most, people.stash.most, work.most_cuts, people_each gone; engine/bohemia_harvest.js
cutsFor makes as many bags as the meat needs); the dead men on the same hours as any carcass (work() covers beasts and THEM in one
schedule; refusers on watch); THE SPOIL CLOCK (harvest.json work.spoil.open_h = 4, at night over keep.night_loss): a body or kill nobody
reaches in time turns; HARVEST says what died, the kilos, the hours, what fits; the card for every harvest with THEM (the quiet ask moved
onto the card), NO MEAT / WHY? (carcass.json people.no_meat_why, words why_*), the card's own face strip saying what is left; the end strip
says what is left in one line; the map keeps the bodies he left under the tarp; THE END SCREEN'S NEW MARK NO LONGER DELETES THE MEAT'S
CLOCK (markNew; it threw all his meat in the ditch after every fight); the map's one tap: every cut that fits, an hour a cut.
GATE: gates/the_take_is_the_hours_the_heat_and_the_room_gate.js 13/0 (N1 to N10), planted cap/data/flat/silent/why/tarp/leave red.
Re-aimed green: THE HARVEST H5 (the ask on the card), THE KILL GOES IN THE STASH K2 (an hour a cut), PRICES SWING HARD S10 (one cut under
the top job; the whole bison printed). Red on main too, not this lane's: THE SPOILS 'LOOT ALL (a real tap)', OPTIMIZE LOOT S1.
NEXT (this lane, in order): (1) ECONOMY: a town's appetite a day, the real limit on a whole bison's worth (1,287 at one stew pot);
(2) the map's kill and tarp keep 48 h whatever the heat, the harvest's spoil clock is 4 h unopened: make them one clock (WORLD's file);
(3) the map's one tap on the harvest's own hours (load the engine there) instead of an hour a cut; (4) HARVEST TWO's NEXT (1), (3) to (5).
CHECK FROM HIS LATE SAVE: node tools/bohemia_harvest_three_many_dead_eyes.js <profile> <outdir> [men] [mix 0|1] [night 0|1] [full 0|1].

HARVEST TWO: session_01GKDyutZXRb3xzM5QenbSSx, 12/15 LATEST -- VAMILY rules 654 with (e) and 655 with (f), ask rows 1197 to 1200 (Paolo
12/15: 'very early in the game you should be able to get a meat harvesting kit... some real research'; 'the timing of the meat harvesting
should be dynamic very long for one person... if you have a squad of 12 its not as long'; 'remember we are in an economic apolcolypse';
'if your inventory is full it wont allow you to harvest or something maybe'). BUILD 12/15m - THE KIT AND THE HOURS, BUILT, SEEN ON THE
THREE GLASSES (a fresh start's first town, Church, day 1: the stall's roll; his late save: a hog fight, the card, the map), NOT YET IN
HIS HANDS. No VOTE card (rule 580: a feature he meets playing). Record: records/BOHEMIA_HARVEST_TWO_THE_KIT_AND_THE_HOURS_12_15_26.md
(the research with sources, Battle Brothers first, the build).
DONE: THE KIT (records/target/bb/field_kit.json, engine/bohemia_field_kit.js): the scrounged ROLL (kitchen knife, whetstone, bedsheet
game bags, dish gloves, baling twine in a drop cloth), one slot, its own icon (slices/market_icons/k_field_kit.png) and every piece drawn
(slices/harvest_kit/, tools/bohemia_harvest_two_the_kit.py); each piece does one real thing; it wears (edge by the live kilos opened, the
stone hones it, the cloth wears with the meat). THE STALL (slices/bohemia_kit_stall.js, KIT_STALL in the town screen): under the trade
goods, 14 batteries with the town's knob, every town has one the first four days, then camp 35 / town 55 / fortress 70 in 100 a delivery.
A butcher or hunter (any skilled trade) carries his own roll (no slot; its wear in bohemia.fieldkit.v1). A gut hook or hacksaw is a find
off a dead man (6 in 100, WHAT THEY LEFT). THE HOURS (engine/bohemia_harvest.js work, harvest.json work): 5.56 x kg^0.68 min for one
practised man a whole animal; cap per carcass; n^0.9; the crew splits over the carcasses (an event sim); pace by trade; the kit's edge;
the watch; the heat on the keep; SALT IT (a salt sack salts 3 cuts for 4 days, its slot freed); the open ground (dogs, birds, a crew).
THE CARD on the end screen (HARVEST says hours, men, cuts or BAG FULL and what fits; a tap opens the card: the kit on its cloth, HOURS and
ALONE, MEN and CUTS steppers, ROOM, KEEPS, OPEN GROUND, MAKE ROOM / EAT A SHARE / LEAVE IT / START). The map's carcass writes the clock,
each cut's keep, the salt, tonight's food, the rolls' wear and the meat left on the kill, with the fight (rule 646).
GATE: gates/the_kit_and_the_hours_gate.js (THE KIT AND THE HOURS), 10/0; planted early, hands, kit, room, clock each red on its leg.
gates/the_harvest_gate.js re-aimed (the card first), 9/0. RED ON MAIN'S OWN STALL FILE, NOT THIS LANE'S (the same with the roll's line
taken out): THE STALL BUYS AND SELLS G1 G2 P1, TAPE AT EVERY STALL S5 (the Mob), TRADE GOODS CARRIED L4 L7 (the Mob). Routed: COORDINATOR.
NEXT, in order: (1) a crew drawn by a long harvest starts a real map fight (now: a cut or two taken unless two men watch); (2) the dead
men's part on the same hours (still HARVEST ONE's 40 min a man); (3) the recruit hall says 'carries his own roll'; (4) a gut hook or
hacksaw by TRADE (hides for it at a stall; the find is built); (5) HARVEST ONE's trophies and sounds.
ROUTED: CART ONE (rule 656) owns the stash's size: the harvest reads BohemiaCamp.stashSlots(), the one number, and needs nothing more.
ECONOMY: the roll's 14 and the finds' worth (field_kit.json). TUNING: harvest.json work is one table.

HARVEST ONE (harvest-one): session_01GKDyutoQrANkYv14YBGAkt, 12/15 LATEST -- VAMILY rule 648, ask row 1184 (Paolo 12/15: 'anytime you
kill anything that's living maybe at the end screen like there's [loot] and there's camp and like maybe there could be like a harvest
meat button... make it awesome and don't give me ugly ass UI... make it work UI UI UI'). BUILD 12/15d - THE HARVEST, BUILT, SEEN FROM
HIS LATE SAVE ON THE THREE GLASSES (a hog fight, four coyotes, a hog and a man), NOT YET IN HIS HANDS. No VOTE card (rule 580: a
feature he meets playing). Record: records/BOHEMIA_HARVEST_ONE_THE_HARVEST_12_15_26.md.
DONE: HARVEST beside LOOT ALL on the end screen when something living died (slices/BOHEMIA_SPOILS_SCREEN.html __THE_HARVEST__); the
field dressing on a camcorder tape (slices/bohemia_harvest_scene.js: bleed, open, skin, quarter, cool on the beat; the animal its own
fight picture in silhouette; never gore; SKIP once seen); the plan (engine/bohemia_harvest.js over records/target/bb/carcass.json and
records/target/bb/harvest.json: the carcass's own meat and hides, real minutes by size and hands); the cuts in YOUR STASH with a day
on their clock; the dead men once a fight, unnamed ('And them?', THEM TOO plays the tarp with the tape losing its tracking, refusers
in their own words, their mood remembers 'the tarp'); NOTHING WRITTEN BEFORE THE MAP: the shell's nfHome hands outcome.harvest, the
map's carcass harvestTake takes it with the kill before the save that commits the fight (rule 646); the end screen on a laptop at the
glass's scale (--spz); the phone's sixth fit step (the men three to a row); the raw cut's own picture, a muslin game bag
(tools/bohemia_harvest_one_game_bag.py, slices/market_icons/g_game_bag.png; carcass.json meat_stash.icon).
TRIED AND SHELVED: trophy pictures drawn in code at 48 px (teeth, claws, horns, tusks): flat and crude beside the pack's 96 px goods; not shipped. Make them as
3-D renders the way the coordinator's reels are (Blender 4.2 venv), then the pack's pixel pass.
GATE: gates/the_harvest_gate.js (THE HARVEST in the suite), 9/0, planted button/scene/save/clock each red.
NEXT, in order: (1) THE TROPHIES, Battle Brothers first (teeth, claws, tusks, horn by chance; drawn icons; ECONOMY prices); (2) SALT
(a salted cut keeps days); (3) the sounds from real material (SOUNDS); (4) a real night fight on the three glasses; (5) the whole
enchilada's quests (rule 388; research lanes).
