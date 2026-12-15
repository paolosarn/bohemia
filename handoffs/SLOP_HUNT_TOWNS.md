# SLOP HUNT TOWNS (ask row 1226), the live block

Paolo 12/15: 'BRO IS IT POSSIBLE YOU JUST FR HUNT DOWN ALL THE DOGSHIT AI SLOP IN THE GAME TO CLEAN IT UP'. This lane's area: every
settlement screen (the thirteen main towns, the smaller places, his place). Scorecard: records/BOHEMIA_SLOP_HUNT_TOWNS_12_15_26.md.
Gate: gates/slop_hunt_towns_gate.js (THE SLOP HUNT, TOWNS), one leg per class fixed, each with a planted red.

SHIPPED: BUILD 12/15za - NOBODY IN A TOWN STANDS IN A T-POSE (find 1, ask row 1230): a town never deals the stretch idle.
SHIPPED: BUILD 12/15zb - A KEEPER SAYS IT LIKE A PERSON (finds 8, 9, asks 1239, 1240): no town has a daughter; keepers count days.
SHIPPED: BUILD 12/15zk - THE KENNEL HAS ITS DOG (find 4, ask 1233): the kennel's dog lies at the kennel (kennelDogItems).
SHIPPED: BUILD 12/15zs - NOTHING ON A STICK, NOTHING THROUGH A TENT (finds 3, 5; asks 1232, 1234): COOK EIGHT's dress hangs no post sign; the clinic's medic crate; the crane's block up; Trades upright re-rendered and laid in.
IN FLIGHT: the other towns' pictures. tools/bohemia_slop_hunt_towns_region_render.py <Town> tall wide --signs (--crane for Trades) renders only the changed rectangles into $SLOP_OUT (bpy 4.2 venv); then python3 tools/bohemia_slop_hunt_towns_lay_regions.py <render dir> <slug> lays them in (refuses a region whose edge band does not match). Still to lay: Trades wide (re-run: the wide's regions are offset by its whole.ext, fixed after Colorful's run started, so Colorful wide re-runs too), Colorful, Homeless, Volunteers, Anarchists, Blues, Cartel, Caravans, Mob, Network, Remnants. Church and Reds have no post signs.
FIND 2 WAS A MISREAD: the Church 'slab' is a junk mattress on the plaza behind the tower.
WALK WITH FOG ON: the late-save walker runs fog off, and then no town rolls its shops (every pictured shop open, kennels empty). Put FOG.on=true in the o: step before loopOpenTown.
KEPT ON PURPOSE (find 10): boss names in capitals inside a sentence are the game's one way to mark a boss; tried and reverted.
RULE 664: before every push, open the change in his late save on all three glasses, look, name the pictures in the commit.

NEXT (mine): lay the other towns' pictures (IN FLIGHT above); then the keepers'
words, the hall, the barber, the clinic, the bar, the prizefighter, the pit, scavenging's way in and his place's night camera.
ROUTED: find 6 (the bar on the freeway deck) FOR BOWL THREE (ask 1235); find 1b (the stretch's own key) FOR SMOOTH ONE / ANIMATION.

HOW I WALK: tools/bohemia_coordinator_late_save_eyes.js <profile> <outdir> <steps.json>; open every town with
o:(function(){try{loopClose()}catch(e){};var b=ctBases()['Caravans'];loopOpenTown({name:'Caravans',x:b.x,y:b.y,tier:mapTierOf('Caravans')});return 1})()
The town frame's own variables are not on its window: read it through window.BohemiaSettlement (_cam, _sheet, _at) or wrap
window.BohemiaIdles as the gate's T3 does.
