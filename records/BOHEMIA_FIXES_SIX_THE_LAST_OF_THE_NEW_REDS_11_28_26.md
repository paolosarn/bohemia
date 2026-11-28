# FIXES 6 -- THE LAST OF THE NEW REDS (11/28/26, FIXES 5's handoff; VAMILY rules 495, 461(c) amended)

The ask (the coordinator's VAMILY to FIXES 6): the last 17 of CAMP FOUR's 95 new reds (FIXES 5's record,
records/BOHEMIA_FIXES_FIVE_THE_REST_OF_THE_NEW_REDS_11_27_26.md, section 8), bugs he can feel first; each fix where its cause lives,
a stale check brought back to the truth, never loosened, each commit naming where the cause was; then a fresh full-suite line. Gates
in the foreground with a timeout, never in the background, nothing outside the repo. The list is rebuilt as FIXES 5 rebuilt it
(section 0 of its record): every gate off the quarantine whose description starts with an owner CAMP FOUR counted.

## 1. RUN's four (RUN 7: three were green alone for FIXES 5)

| gate | verdict | the cause, and where it lives | after |
|---|---|---|---|
| THE MAP FRAMES AROUND THE PHONE | LOAD | 260 s alone | 24/0 alone |
| THE MAP FITS YOUR JOBS | LOAD | 244 s alone | 12/0 alone |
| YOUR MAIN GUY LEADS THE WALK | REAL (the shell, not felt by a stranger) AND A STALE WAIT | Y2, Y3, Y5, Y6 'null' on the phone and the computer: MAP_DREW.youLook never written, because the map drew him as the stand-in ('cook') until his two men's sheets were in (rigAllReady's mapCrewSheetsIn), and the gate's wait asked only for his own sheet and the people's. Measured on the bench (the checkers' valley, the dark lifted): 42 s of the stand-in after the door. WHY SO LONG: the shell's FIRST PLAY (PLUMBER 6, __FIRST_PLAY_IS_LIGHT__, rule 418(a)) holds the map's people sheets until first play, and its 'the map is his first screen, 2.5 s after BEGIN' read `w.MODE === 'city'` of the map's window. The map's MODE is a top-level `let` (slices/BOHEMIA_CITY_WORLD.html), never a property of its window, so w.MODE was undefined for ever and that branch never came: a game begun on the map waited for the '45 s after BEGIN' fallback (measured 59.3 s on the page's clock, door at 17 s). A second reader of the same mode in the shell (the fight put back after a reload, BohemiaFightStart's resume) had worked round it by building a function inside the map's frame (`new cw.Function('return ... MODE')`), a second way to the same fact (rule 495(b)). | THE CAUSE, WHERE IT LIVES: the map says its mode and whether it is his screen, beside its MODE: `window.mapMode()` and `window.mapIsHisScreen()` (up, his picks in, LOOP.start, no town over it, and no new game on its way into its first town, START_TOWN, RUN THREE's rule 236); the shell's first play asks mapIsHisScreen, the fight put back asks mapMode; the cw.Function copy is gone. FIRST TRY WRONG, MEASURED: a plain 'city and no town' fired 4 s after BEGIN on a stranger's NEW GAME at 4x CPU, under the barber's chair and the squad tape, before his town opened, and FIRST PLAY IS LIGHT went red (36.9 MB in 850 files before first play against 20 MB; gang sheets before it); the dead branch had hidden that the rule as written was too loose. With START_TOWN and LOOP.start in the map's answer: the stranger's first play is 'the town he starts in' again (18.9 MB, 636 files, 5/0); the bench's is 'the map, no town' at 15 s, his men's sheets in about 3 s after (they came at 62 s). THE GATE: the legs wait for the map's own 'the 3-D people are in' (rigAllReady), 60 s at most, and say so if never; new Y0 (the bench: FIRST PLAY says the map), Y0s (a stranger's new game: FIRST PLAY is his town, never the map under the tape), Y0m PLANTED (the map's word taken away in its own frame: FIRST PLAY falls to '45 s after BEGIN', 57.3 s). AND THE INSTRUMENT'S OWN WORDS: Y3 reads 'the same frame with him left out', but drew the two frames one after the other with the map's clock running; on the computer at the opening zoom 1 pair in 6 took about 300 more pixels (930 against 620: a man's idle frame ticking between the draws) and 2 of 4 runs read a crew man's dark head as his (87,71,61). The pair is now drawn at one instant (the page's clock held across both draws): 6 of 6 read 620, the computer 3 of 3 green, the planted wrong man (Y6) still read wrong. 18/0 on the merged tree (main 9e5cda0d8) |

## 2. OTHERS RUN BECAUSE THIS DIFF TOUCHED WHAT THEY READ

| gate | result | note |
|---|---|---|
| FIRST PLAY IS LIGHT (--quick) | 5/0 | the stranger's path: first play is his town (above) |
| THE GAME STARTS IN A TOWN | 15/0 | the bench begins on the map, the strangers in their towns |
| THE FIGHT OPENS THE FIGHT | 17/0 alone | was on the quarantine (UNSURE, L1 LEVEL UP); F10, the fight put back after a reload, reads the map's mapMode now. Green alone: its line STRUCK, THE RED DEBT 391/307 -> 390/306 |
| LOADING IN PLAY | red, the same on clean main | quarantined (ALIVE STALE, a 9/15 pin): main 34.8 MB and 352 files after the door, this tree 38.1 MB and 357 (the bench's people now come in the window at 2.5 s, not at 45 s; under the 70 MB pin) |
| DEMO BUILD, SHIPPED TRUTH, ENGINE SYNC, MERGE DEBRIS, SUITE HONESTY, ACT STAMP, THE RED DEBT ONLY SHRINKS | green | |
| THE PATCH LAYERS ONLY GO DOWN | 9/1, the same on clean main | R5 pasted copies 42 against 41 (PLUMBER 9's, named by FIXES 5). R2 went red on a first draft of this fix: three comment lines carried a new __MARKER__ token, which the gate counts as a patch hook; this fix is an edit of the map's own declaration and the shell's own block, not a layer, so the comments are plain words now and R2 is level (ALPHA 361, DEMO 361, CITY_WORLD at its ratchet) |

## 3. WHAT HE WOULD MEET

BUILD 11/28x - HIS MEN ON TIME. On his own NEW GAME, nothing new: it starts in a town as before, and his people stream in behind it.
A game that begins on the map with no town (the checkers' valley, or a start where no town comes up) now has his crew drawn as
themselves within seconds, not his stand-in figure for 45. TAB: RUN on the alpha link, and the demo link.
