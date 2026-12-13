# PATROL (written only by the PATROL lane; newest block on top)

## PATROL ONE (session_01GKDyuvZyGVDWYTwoRJfing), 12/13 LATEST -- ask row 1126, his eyes on the live build
HIS WORDS (12/13): 'I need you to do a full sweep of all this AI slop that is annoying me and pissing me off... I tell you so often
what's annoying, what's not working now, what's ugly, and you don't give a shit... you're not helping me fight against the slop.'

THE SCORECARD: records/BOHEMIA_PATROL_ONE_THE_SCORECARD_12_13_26.md (committed ca4245611 before any fix). Every ask row 1000 to 1125
and his 13 newest screenshots re-played. 126 rows, after the fixes and a second pass: PASS 57 (9 by data), FAIL 8 (1 still wrong and handed: the fight's face pop;
7 never built), PARTLY 7, OPEN 26 (on running lanes), NOT REPLAYED 10, NOT A SCREEN 16, SUPERSEDED 2. New slop met while playing: 12 (N1 to N12).
Pictures: records/target/patrol_one/ (up_ upright, side_ on its side; T town, C crew, F fight, M map, E event, N new game, V vote,
FIX the fixes re-played, scav/ the scavenge game replayed by its own gate).

HOW IT PLAYS (reuse it): the box cannot open github.io, so the patrol plays the commit the site serves (check the `pages` run for
your sha is SUCCESS and nothing under slices/engine/records/target moved since), served stripped like the deploy
(drive.open({stripped:true})). His late game: gates/fixtures/patrol_one_late_save.json (day 52, 43,956 batteries, supplies
110/241/27/115, 12 men hired with real taps at the Colorful and Blues halls, three of them RAUL). Load it with an init script before the
page, press CONTINUE ([data-k=continue], the title's real button; [data-k=new]/[data-k=cont] on #title are 0x0 copies). Lift the fog
with localStorage 'bohemia.fog.off' = '1' for map shots (a day-52 player has walked it). Under a script the road event's WHO FIGHTS pick
is skipped (window.__ROADEV_PICK_ON shows it). The scripts live in this lane's scratch; gates/patrol_one_gate.js carries the boot.

FIXED AND RE-PLAYED (BUILD 12/13m - THE TIP STAYS ON THE MAP, NO TWO RAULS):
- N1 DESI's map tip ('Tap anywhere on the map and we walk there') rode into towns and lay over the perk tree on CREW.
  slices/bohemia_ui_crashbox.js __THE_HINT_STAYS_WHERE_IT_WAS_SAID__: elsewhere() on the 120 ms watcher steps the plate aside when the
  phone's place is not the one it spoke for or CREW is up (the phone's own roster test, rosterUp); no line starts under CREW.
- N2 three tiles read RAUL on CREW (a regression of his 11/3 'three of them are named the same': full names were made unique, the 12/12
  tile shows first names). slices/bohemia_crew_tile.js label(): RAUL, RAUL B., RAUL C.; the crew screen and the line-up picker hand the
  tile their company.
- 1000 (his 'How am I supposed to do this?'): a won fight against people leaves a bundle on the map (measured: nine men, 221 kg) and
  one tap bags it; nothing said so. The Sausage Maker's step and Wendell's wait now say 'tap the bundle they leave on the map'
  (records/target/BOHEMIA_QUEST_LINES.json first_sale). Seen on the phone's MAIN line in Mob.
- N11 'Anarchists pays us to stay away' -> 'Money from {other} keeps us away' (records/target/bb/leaders.json).
- SWEEP FOUR's record (12/13) took F6 (the Sausage Maker's how) and N11 from the first scorecard: both already fixed and live in
  12/13m; gate N3 asks only that the step and the wait name the tap and the map, so SWEEP FOUR may reword freely.
- Gate PATROL ONE (gates/patrol_one_gate.js, registered): 11/0. Code legs, label() over hard companies, the wiring, Wendell's words,
  the demo from his late save (CREW's tiles all their own; the tip off the glass within 500 ms of CREW reaching the glass, and within
  700 ms of a town); four planted fails caught.
- Pre-push: DEMO BUILD 25/0, PAGES PUBLISH 31/0, NO TWO MEN SHARE A NAME 9/0, THE CREW SCREEN SHOWS FACES 40/0. Two reds NOT MINE,
  measured: ONE WAY TO PICK YOUR MEN P1 reads commit 4f105f022 from git (a shallow clone does not hold it); NO FACE FROM A BODY taps the
  lot in a TOWN-tier place, and since TOWN THREE (12/13e, rule 634(c)) only camps have a lot, so where('lot') is null and it crashes
  (stale since 12/13e; its owner or PLUMBER re-aims it at a camp).

HANDED (inside running lanes, not touched): F1 the face pop (FIGHT SCREEN SEVENTEEN); F2 LOOK FOR GROUND/LATER off the phone and the
empty DESI box after LATER (HOME BASE THIRTEEN), road-event and quest cards' choices off the phone (UI SEVENTEEN); F3 the martini and
dog-silhouette boards on sticks, one man two faces on the board (N3), sheets sending the phone away (N4), the kennel's cut line
(SWEEP TWO); the compare and the empty box under the shop (STORE THREE); the stall's two units (PRICES ONE); the fight's talking cards
(1057/1062) and twelve faces over a tight block (FIGHT SCREEN SEVENTEEN, WILD ONE). Never built, for the coordinator: 1010, 1013,
1018, 1019, 1021, 1022, 1029 (the car-battery icon past 2,000).

SECOND PASS (same session): the dismissal payout (1077) PASS; a dog bought at the camp kennel (1007/1028) PASS, but the double tap
puts it straight on YOUR belt with no word of whose belt and the bag still reads 7/36 (handed to STORE THREE: the double tap's answer).
NEXT (a second patrol): the rows NOT REPLAYED (a hurt man's sheet 1008, the dog in a fight 1050, the hover card 1086, the crisis 1064, planting his place 1109/1113), sideways for the fight and the map, and every
OPEN row again the moment its lane says shipped.
