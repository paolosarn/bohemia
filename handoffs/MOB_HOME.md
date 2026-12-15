MOB HOME ONE (mob-home-one), 12/15 LATEST. VAMILY rule 653, ask rows 1187 and 1192 (Paolo 12/15: 'For the mobs base whatever u
think is best prob touching the strip idgaf whatever to help it not feel cluttered with other nearby settlements. I just feel it
should touch the strip tho').

SHIPPED: BUILD 12/15j - THE MOB ON THE STRIP. BUILT, NOT YET SEEN BY HIM.
The Mob's seat is worked out at every boot (never saved, so his old saves open with it in its new home): its 4 x 4 ground touches the
Strip's casino row (a 'strip' block with a resort, casino or Strip landmark within two blocks across) along two blocks or more,
never on the boulevard, a freeway, water, a peak, a BIG landmark or the Strip's mall, its seat ground; of those spots the one with the
most open blocks to the nearest other town's ground, then nearest the Strat, then most touching, then a roll of the code; kept 3
blocks off his planted place. Only the Mob moves.
WHERE: slices/BOHEMIA_CITY_WORLD.html, the block __THE_MOB_ON_THE_STRIP__ right after the seed block (mobStripPick, mobStripSeat,
mobStripBases, mobStripRows); hooked in ctBases() (both returns) and powerSeats() (the turf, parties, ledger). The bench's answer is
baked (MOB_STRIP_BENCH, 41,38, 8 open blocks) by tools/bohemia_mob_strip_bake.js; RE-RUN IT if the bench valley or CT_BASES_BAKED
changes (the gate's M6 goes red until you do). slices/bohemia_bar_news.js reads the map's live towns (window.parent.ctBases) for
the keeper's rumours.
GATE: THE MOB ON THE STRIP (gates/the_mob_on_the_strip_gate.js) 18/0, planted: the bench's old 41,29 (0 open blocks) and K7QM9X's
old 71,67 (off the Strip). A NEW VALLEY EVERY GAME re-aimed (N2, N6, N7 compare every seat but the Mob's). THE BAR NAMES THE NEWS
18/4 with and without this change (its 4 reds were already red on main).
Record records/BOHEMIA_MOB_HOME_ONE_THE_MOBS_HOME_TOUCHES_THE_STRIP_12_15_26.md; pictures records/target/mobhome1/ (BEFORE and AFTER,
phone upright and sideways, the 1920 laptop, the Mob's town with the pit).
HOW I LOOK: node tools/bohemia_coordinator_late_save_eyes.js <profile> <out> <steps> with an aim step that puts the crew 3 blocks
west and 3 south of ctBases().Mob (the camera follows the crew) and setZoomAt(zoomBounds()[0]*9), a 7 s wait; open the town with
loopOpenTown({name:'Mob', ...}) and give the 1920 laptop 20 s for its picture.
NEXT ONLY IF ASKED: a rolled game whose casino row is crowded gives the Mob only 3 open blocks (K7QM9X, the Reds); the rule could move
a neighbour instead, but every other seat standing still was the safer promise for his saves.
TAB: RUN (the map, the Strip; the Mob's town).
