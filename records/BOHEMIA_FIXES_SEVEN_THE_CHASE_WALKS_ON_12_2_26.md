# FIXES SEVEN: THE CHASE WALKS ON, AND A RETREAT STEPS AWAY FROM EVERYONE (12/2/26)

The coordinator's routine of 12/1 23:31 UTC, handed whole from FIXES SIX: the suite's reds on main at the root (rule 495), bugs he can
feel first; BESTIARY 6 named MEET BEFORE YOU FIGHT (9/6), EVERYONE IN THE FIGHT HOLDS (E2) and THE PATCH LAYERS' census. Rule 461(c)
amended: every gate in the foreground with a timeout; nothing that waits on a tap.

BUILD 12/2n - THE CHASE WALKS ON. Main 68767db27 under it.

## 1. EVERYONE IN THE FIGHT HOLDS (RUN SEVEN's gate, not in the suite file; run by hand by lanes)

The gate runs past the 10-minute foreground window whole (killed at 580 s), so it was walked in --only= pieces, each in the real
order (two legs need the ones before them: the map holds back hunters for its first sixty seconds of page time, and the roaming
parties leave their seats only once map time has passed; run alone they fail at setup, not in the game).

### 1a. REAL: E2 on 'job crew / the lineup' (his 11/6 'on my ass' picture)
MEASURED (the demo, phone upright, the bench valley; deterministic, twice): a job's crew at 43,37, the toll crew out on the road four
blocks north at 43,33 (the gate's 'hunters near, not their fight'). RETREAT at the lineup: the two-block step (meetFallBack) stepped
him away from the crew he fought ONLY, north to 44,35, two blocks from the hunters; the walk away then passed beside their count
(on him 4 looks; 'hunt 4' at one block).
WHERE THE CAUSE WAS: slices/BOHEMIA_CITY_WORLD.html meetFallBack's step read one point (from); the hold beside it (retreatHoldAll)
already knew everyone in or near the fight, in its own loop.
FIXED AT THE ROOT, ONE LIST: retreatEveryone(from) is who is in or near the fight and where each stands (a held job's bands, its
holders, packs within RETREAT_NEAR, the hunters). retreatHoldAll holds that list (same holds, same keys, same order as before);
meetFallBack's step, on a get-away, goes away from all of them: the nearest of them first, then all of them, then the crew he fought.
With nobody else near it is the old step exactly (one point: blocks x 10 + the walk, the same order). The before (__RETREAT_ALL_OFF)
is the old step too. AFTER: the same fight steps him south to 44,39; E2 clean; B (the before) still reproduces his bug.

### 1b. STALE, RE-AIMED: Q (the quiet half day) and F (two days camped)
Since CAMP FOUR's rule 472(a) (11/22: 'the hours run only while a man of his is under 99 percent... a camp made with everybody whole
stops the moment it stands') a whole company's camp stands on one minute. Q and F (11/7) pass time camped with a whole company: Q's
quiet never ended ('after' false), F read 0 game hours. Re-aimed, never loosened: a retreat leaves wounds, so the gate hurts his company
the condition store's own way (HURT_KEPT, the shape the camp gates use) and keeps a man under the mend line each look, so the camp's
hours run; what is read (the hold, the cards, the raiders leaving after half a day) is unchanged. AFTER: Q ok, F 48 game hours, 0
cards, the raiders left 12 game hours after; S ok.

ALL LEGS GREEN (pieces): raiders, thieves, road crew, beasts, job crew, hunters, party, street crew (lineup and mid-fight), B, Q, F,
S, C. Re-run after the rebase on 68767db27: job crew + B 7/0.

## 2. MEET BEFORE YOU FIGHT (the suite, RUN's, ~70 s now): 9/6 -> 15/0

A checker run from outside gates/ meets a random valley and the dark (the driver lifts the fog and pins the bench valley only for
gates/); the debug copies below were run from gates/ so they read the suite's valley.

### 2a. REAL: M6, and M9/M11 after it: A CHASE THAT ENDS SHORT STANDS FOREVER, AND A STALE CHASE STEERS HIS NEXT WALK
MEASURED: FALL BACK from the Church patrol (1 -> 3 blocks), then the chase again: they stepped a block away with each of his; his walk
ended where they had stood, two blocks short, beside the Church; the arrival opened the town 250 ms later (a walk that ends beside a
town opens it: loopArrived's loopTownAt(x, y, 1)), and the town's open stopped the walk; mapStepWorld's re-aim only ran 'if (TRAVEL &&
TRAVEL.to ...)', and TRAVEL is null on the step that ends a walk, so it never re-aimed. The chase stayed on with no word and no clock
to end it (the four-hour end reads map time, which only passes when he moves). His NEXT walk, to Blues for the hunt, was turned back
onto the patrol at every step (the re-aim turns any walk whose end is not on them) and met THEIR card ('MEN · A FEW') instead of the
pack's. contact_stops_him_dead_gate.js had already let the chase go by hand ('or every walk re-aims at the party beside him').
WHERE THE CAUSE WAS: the chase (PARTY_CHASE) was never told apart from his own walks.
FIXED AT THE ROOT (slices/BOHEMIA_CITY_WORLD.html, the map's travel, no patch block, no hook, census unchanged): A WALK IS HIS CHASE OR
HIS ORDER, read from where it ends: chaseAt() (where the chased party or crew stands), chaseWalk(to) (the walk ends within two blocks
of them), chaseLetGo(). travelPath marks a walk TRAVEL.chase; his own other walk (a town, the ground, a job, the phone) lets the
chase go, as Battle Brothers' party follows the last place clicked. The chase's walk ending short of them is no arrival anywhere
(travelSteppedCore returns before loopArrived: no town opens in passing, nothing is touched there), and travelTo's 'beside him is an
arrival' shortcut is not taken for the chase's own step. mapStepWorld(walked): on his own step (travelStepped; never the camp's hour)
a chase whose walk has ended short walks on, through the re-aim that was already there. The chase still ends the three ways it did:
met (the card), into a town ('They made it into X'), lost ('Lost them.').
AFTER: M6 ok (party:Church:patrol:39,42 through the one door), and M9, M10, M12 meet the pack.

### 2b. STALE, RE-AIMED (the gate): M6's fight left up; M11's 'before'; M13's moved thing
- M6 green opens a real fight over the map (red, it never had); every leg after walked a map under a fight and met nothing. The gate
  now leaves it the player's way (RETREAT at the lineup, LEAVE on the end screen) and starts the next leg with no retreat's quiet.
- M11 (10/26) switched off only the card's hold (MEET_BACK.steps 0); since rule 413 (11/7) a get-away is also the hold everyone keeps
  and the quiet half day (window.__RETREAT_ALL_OFF), which M10's FALL BACK had set on the same pack. M11 now switches both off and
  undoes what M10 left (as packMeet undoes its lost scent). And its walk: FALL BACK stepped him to the town's side of the pack (Church's
  edge, the pack held off the town's ground), so the walk to the town could not tell on from off (0 cards either way); M11 now walks
  on PAST the pack (four blocks beyond it). Planted: without the switches M11 reads red ('no meet').
- M13 (a still enemy): 'Get it back' now has JOBS' 'they moved it' (11/21): the first place is empty and the job's next place moves.
  The leg follows the job's next place when it moves, as his map does. M13, M14, M15 green.

## 3. CHECKED BEFORE THE SHIP (one pass, on the rebased tree)
TWO FIGHTS AND TEN TOWNS 6/0 (rule 507(c), 285 s); DEMO BUILD 25/0 (re-cut); MEET BEFORE YOU FIGHT 15/0; EVERYONE IN THE FIGHT HOLDS
(pieces, all green; job crew + B 7/0 after the rebase); CONTACT STOPS HIM DEAD 18/0; A RETREAT GETS HIM AWAY 14/0; NO CAP ON A ROAD
FIGHT 7/0; TAP A QUEST, YOUR PEOPLE GO 10/0; A TOWN IS ALWAYS A DOOR 7/0 twice (once 6/1 under load: K2's 10 s wait for the catch;
main's code 7/0 once; named, a wait, not this fix); THE PATCH LAYERS: the city page 160/1761/16 unchanged (its three reds are below).

## 4. THE PATCH LAYERS (the census), NOT FOLDED THIS ROUND, WHY
NOW on main: R2 the fight page 455 > 422 (COMBAT SEVEN's THE_DOG_ON_HIS_BELT +22, THE_GOOD_TILE +5, THE_WAY_OUT +4; COMBAT 8's
THE_SHIELD_HOLDS +3 and THE_SHOOTERS_COVER +4: their lanes in the census read 'ARMORY 3 54b747aa8' because the clone's history starts
there, git blame's floor, not the author); R5 'fill' copied into bohemia_bosses.js, bohemia_camp_moments.js, bohemia_ui_materials.js
(PLUMBER 9: STAFF 4's); R1 the settlement screen was folded by CHARACTER 7 (8d74b1572) this hour.
The fight page's hooks are COMBAT 8's live file this round (12/2c, 12/2j landed this hour): folding 38 hook lines there is the same
system as a running lane (ONE SYSTEM, ONE SESSION) and is handed to COMBAT 8 in its own lines; the 'fill' copy is next on this lane's
list (a module none of them is editing).

## 5. A WALK IN STEPS (c4e3dcdba; FIXES SIX's section 11 'b', built in the runner)
gates/bohemia_gates.py _run_all: BOHEMIA_SUITE_STEP=<s> makes one run one step of a walk over BOHEMIA_SUITE_DONE (quick first by
BOHEMIA_SUITE_TIMES, solos after the pool, nothing started that cannot finish in what is left, each gate capped at what is left; a start
written; a cut gives no answer; started twice, or its own time longer than a step: OVER THE WINDOW, named; the confirm-alone answer
written after the pack's). Unchanged without the step. SUITE HONESTY 31/0 (A22 new, planted with BOHEMIA_SUITE_STEP_PLANT_OLD).
THE WALK'S ONE COMMAND (each call under the 10-minute window, foreground; the book is the state, commit a slim copy each few steps):
  BOHEMIA_SUITE_DONE=<book.jsonl> BOHEMIA_SUITE_STEP=520 BOHEMIA_SUITE_TIMES=records/BOHEMIA_FIXES_SIX_THE_SUITE_11_28_26.json \
    timeout -k 10 590 python3 gates/bohemia_gates.py
  (pip install -r gates/requirements.txt first: without PIL/fontTools eight python gates fail for that alone)
The book: records/BOHEMIA_FIXES_SEVEN_SUITE_DONE_12_2_26.jsonl (slim: name, ok, secs, started, alone, note; a later line for a name is
its verdict). Continue it by copying it to a scratch path and pointing BOHEMIA_SUITE_DONE at the copy.

## 6. BUILD 12/2q - THE FIELDS ON THE MAP (f15632b2d): the walk's first reds at the root
- TOOL IDEMPOTENT: BOSSES 11/29's FIELDS lot (engine/bohemia_lotbuild.js, THE SOIL's reward) was never resynced into the map page's
  inlined copy: resynced (the tool's own change). TOOL IDEMPOTENT 6/0; ENGINE SYNC holds.
- THE NAMES WIRED IN ('armsWord is not defined', alone): keeperName calls armsWord since ARMORY 4's 12/2b; the gate lifts both. 66/0.
- NO AMMO, NO SHOT N7: FIGHT SCREEN 5 folded the card's writer into cardSays (11/28); re-aimed there and to the phone's M.carry. 12/0.
- Green alone (load in the pack): THE CROWD 16/0, DOOR SWING 11/0, HEAVY ARMOUR COSTS A TILE 8/0, FACTION MEMBERSHIP.
- TWO FIGHTS AND TEN TOWNS 8/0, DEMO BUILD 25/0 on the ship.

## 7. THE WALK SO FAR (c4e3dcdba, then f15632b2d: the same game but the four fixes above)
615 answered of ~1,278: 462 green, 153 red = 147 quarantined + 6 NEW, each with its owner:
| gate | owner | the line |
|---|---|---|
| THE TEXTURE SET | CHARACTER FIVE | FIXES SIX's: DUST RANCHER HAT on the rail, not in the set (re-run tools/bohemia_cook_the_texture_set.js) |
| PAGES PUBLISH | PLUMBER | the publish list over its 900 MB cap (PLUMBER 9: 902 of 900, PLUMBER 8's) |
| THE VOICE IS HIS WORDS | WORDS TWO | V6: homework sheet 09's waiting cards are OFF THE DATA (words-two-hw09-06, -08, ...): the sheet's lines are not in the words data |
| FACING MEASURED | WORLD | red alone: 133 road cells with no decided direction against its ceiling 115 (arterial 119, freeway 10, interchange 4): the ceiling grew past, find the change |
| THE PATCH LAYERS ONLY GO DOWN | COMBAT 8 (R2), PLUMBER 9 (R5) | section 4 |
| BLOCK STRIKES | WORLD 16's heir | FIXES SIX's: its one leg reads walked-street bodies (re-aim at the map or retire) |
NOT YET ANSWERED: ~660, nearly all browser gates of minutes each (about 20 a step now): the walk goes on from the book.

## 8. WHERE THE WALK STOPPED THIS ROUND, AND THE FASTER WAY ON
After step 5: 621 answered (463 green, 158 red: 151 quarantined, 6 NEW as in section 7, CONVERSATION green alone 39/0); OVER THE
WINDOW 2 so far (THE FIGHT IS CLOSE, TILES ARE LEGOS: started twice, never answered; their owners split them, TUNING and COMBAT TWO).
The ~655 left are nearly all browser gates of 3 to 8 minutes, three at a time on this box: 5 to 20 answered a step, about 100 steps
for one session. THE WAY ON IS SHARDS: the runner's --shard k/n splits the table, so n sessions each walk one shard on its own book
(BOHEMIA_SUITE_DONE=<book_k.jsonl> ... python3 gates/bohemia_gates.py --shard k/n), started from a copy of this book (answered gates
are skipped in every shard); the line is the union of the books. Four sessions: about a quarter of the wall time.
