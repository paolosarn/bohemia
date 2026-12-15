# SLOP HUNT SCREENS (ask row 1226), the live block

Paolo 12/15: 'BRO IS IT POSSIBLE YOU JUST FR HUNT DOWN ALL THE DOGSHIT AI SLOP IN THE GAME TO CLEAN IT UP'. This lane's area: every
menu and screen that is not the map, a town or a fight (the title and first minutes, the loading screens, the crew screen with its
stats, perks, bag and dismiss, the phone and its pages, camp sheets, settings, save and load, level-up, VOTE, tooltips, portraits and
talking faces). Scorecard: records/BOHEMIA_SLOP_HUNT_SCREENS_12_15_26.md. Gate: gates/slop_hunt_screens_gate.js (THE SLOP HUNT,
SCREENS), one leg per class fixed, each with a planted red in the source and on the live demo upright. Rule 664 binds: look at the
real game on three glasses against records/BOHEMIA_THE_SLOP_LIST_12_15_26.md before every push.

SHIPPED: BUILD 12/15zc - NO DASH, NO GHOST WORDS (finds S1 to S5, ask rows 1241 to 1245): the stash line readable over the camp; an
empty gear slot shows its faint shape, never '-'; the brightness picture in the BRIGHT row; the main quest says a giver once; the new
company's door and settings say the same fights (the door's 'one man smaller' was a number nothing reads).
SHIPPED: BUILD 12/15zo - ONE SETTINGS CARD (find S10, ask row 1250): the settings card on the laptop is one card with the keys as a
band (no holes, BACK beside SAVE and QUIT).
SHIPPED: BUILD 12/15zt - ROUND THE FIRE (find S12, ask row 1273): the camp's sitters a half-circle facing the fire upright (was a flat
row of backs), an arc down its left on the laptop (was men in each other's laps); engine/bohemia_camp_life.js GEO ring numbers.

NEXT (mine, in order): S9 the fat ground offer upright (1249): TRIED at 10 px and held back, the panel's placement (beside the phone,
by its 20 px size, slices/bohemia_your_place.js row 792) put LATER under the phone sideways; change the size and the placement
together and run YOUR PLACE IS EASY alone (it is timing-sensitive under load); S11 the save card floats free and talks like a programmer (1268); S8 camp people under the paper doll (1248);
S13 the camp's tape flashes 'STOP NOBODY HURT' over the world (1274, slices/bohemia_camp_look.js tapeDraw);
S7 the body drawn in the wrong hat (1247; the slot is right, the body is not); S6 the mush faces (1246, the biggest: every face is a
128 px render stretched 4 to 5 times on the tile; render them bigger at the source, tools/bohemia_portrait_the_head_from_the_model.py). Not yet walked: the loading screens, the level-up, the perk tree's pick, DISMISS, the camp's sheets,
save and load, the VOTE tab (alpha), tooltips (the hover card is MAP's), the feed's posts at volume.
ROUTED: the main quest's errand said four times FOR SAY LESS TWO (scorecard).
KNOWN REDS NOT MINE: DERIVED FRESHNESS's NEW DRIFT in the alpha is the city chunk warm-up list (tools/bohemia_city_chunk_tile_bank.py
splices it from BOHEMIA_CITY_WORLD.html's chunks; this lane never touched that file), seen 12/15 after MARKERS ONE's zq, FOR PLUMBER;
THE CAMP GATE C2 C4 C5 C7 red on main; every_limit_says_how B1 B2 B4 (expects the cart's old '100 batteries', since CART ONE 12/15o); settings_in_our_
materials sliders and BRIGHT taps (red on main without this diff too).

HOW I WALK: tools/bohemia_coordinator_late_save_eyes.js <profile> <outdir> <steps.json> with
e:(window.BohemiaPhone&&BohemiaPhone.isHost)?BohemiaPhone.press('crew'):'no' then w:9000 (the crew screen is slow under load),
t:INVENTORY, t:DONE; BohemiaPhone.open('feed'|'relations'|'home'|'main'|'track'|'settings'). A fresh start: a small playwright script
that loads slices/BOHEMIA_DEMO.html, waits for window.__LOAD_READY, taps NEW GAME and waits 8 s before the picture.
