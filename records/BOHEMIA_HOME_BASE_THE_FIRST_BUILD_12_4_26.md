# HOME BASE 7 -- THE FIRST BUILD: THE LOTS BREATHE, THE DESK IS THREE, YOUR PLACE ON THE PHONE (12/4/26): BUILD 12/4zf, plans F, G and H

VAMILY rules 492(a) (the coordinator's 'build the easy shit'), 480/482 (improve what is there, never choppy), 495 (at the root), 343/347
(his place), 499(h) (Battle Brothers first, then ours). The plan is HOME BASE 5's stranger's walk,
records/BOHEMIA_HOME_BASE_YOUR_PLACE_WALKED_AS_A_STRANGER_11_27_26.md, moments 9, 10, 11 and 12; HOME BASE 6 built A to E, A2 and H's
way back; this round is the rest: F, G, H's record door.

## FOUND FIRST, AND FIXED FIRST: HIS PLACE'S DESK NEVER OPENED (on main since 12/2l)
MEASURED on the demo, a new game, his place planted, a real tap on an empty lot: `TypeError: Cannot read properties of undefined
(reading '2')` at folkMake, and the BUILD sheet stayed 16 px tall with nothing in it. WORLD 19's BUILD 12/2l (rule 504(a)) moved the
posted men's line to either side of the hall's tap spot and read the hall's box (`hb[2] - hb[0]`) before asking whether there was a hall;
his place has no hall, so every sheet there (`speak` -> `face` -> `lookOf` -> `folkList`) threw. Nothing could be built at his place for
two days of builds. THE ROOT: in slices/BOHEMIA_SETTLEMENT_SCREEN.html folkMake, a place with no hall posts nobody there (`pn` 0 and the
line skipped); a town with a hall is the same line as before, to the pixel. YOUR PLACE IS EASY's Y7 was red on main for it.
NOTE FOR WORLD 19: nothing of yours changed in a town; the guard is three `hb ?` in your line.

## F. THE EMPTY LOTS BREATHE ONCE (moment 9: inside, nothing said 'tap an empty lot' and nothing showed which)
- As the glass's face says 'Tap an empty lot to build.', every empty lot he can build on takes ONE breath on his camera: survey paint
  filled and lit like MOVE's brackets, the front row first and the rows behind a beat after, two beats a lot, one bar in all at 120 BPM,
  then back to its own slow breathing. Once each time the line is said (a sheet opening over it and closing is not a new line). His
  'still motion' setting: lit the bar through, no rise and fall.
- WHERE: the glass (slices/bohemia_your_place.js paint) asks the map (BohemiaHomeMap.cue, slices/BOHEMIA_CITY_WORLD.html __HOME_BASE__)
  to hand the cue to the screen that owns the lots (a BOHEMIA_HOME_CUE message); the screen draws it (hfCueAt in homeFeedPlots). Read
  hooks: `__HOME_PLOTS_DRAWN().cue / .cues / .cueLog` (the breath as painted, frame by frame), `BohemiaHomeMap.cues()`.
- FOUND ON THE WAY (measured in the gate's walk, one run in two): the place's screen is made the FIRST time he goes in, and the map
  called him 'inside' 131 ms after that page began, before its scripts ran: 'Tap an empty lot' was said over a screen still coming up,
  and the breath went to a page that was not listening yet. THE ROOT: homeFlowFacts counts a place's screen that is not ready
  (BohemiaSettlement.ready()) as not his to tap yet, like a sheet over it; the face waits for the lots to be on the glass. And a cue that
  comes while his camera is still turning on starts with its first painted frame.

## G. THE FIRST DESK SHORT (moments 10 and 11: twelve builds and his own buildings, a cost row and a gives row each, the chips, the bill,
## NAME IT: 'a lot to read for a first build; nothing says which one first or why'; and the sheet covered the lot, so he never saw it go up)
- Until his first build is booked, the desk opened on a lot shows THREE: GARDEN BED (food), WATER TANK (water), WALL, and MORE. The line
  says it: 'Food, water, a wall. Start there.' No bill, no chips, no count. MORE (gold on dark tin, '10 MORE') is the whole desk, the
  same as before, until the sheet closes; a tap on a lot again is the three again until one is bought. After the first build, the whole
  desk every time.
- A build bought at his place: THE SHEET STEPS ASIDE at once, the camera shows the lot taped off, and the glass's face says 'It goes up
  tonight.' (it already said it once the desk was closed; now the desk closes itself, every build: the desk was for that lot, and the lot
  is taken).
- WHERE: engine/bohemia_home.js `firstDesk(L, booked)` (pure: the three home_base.json flow.first_desk.show names that are open, filled
  from the cheapest open build if a modder shuts one, never a row that is not a build; null once anything is booked); the map hands it
  in homeState (`firstDesk`, `firstWords`, its booked count is homeFlowFacts' own); the screen's buildSheet draws it (no new wrapper).
  Words draft:true in flow.first_desk.
- ALSO FIXED (480(b), his place's desk on its side): THE SOIL's fields (BOSSES 11/29) made thirteen builds, a third row on its side, and
  the camera was left 49 px tall above the desk (HIS PLACE, LAID OUT LIKE THE TOWNS L2 red). Thirteen or fourteen now sit seven across in
  two rows, every word whole at 8.4 px; the desk 213 px of 310.
- A FRONT LOT, MEASURED: the front row holds only what is low enough (ONE CAMERA, 11/28): of the four a new game opens, only the wall
  stands there, so on a front lot the three show the garden and the tank greyed 'GOES FURTHER BACK'. Kept on purpose: it is the true
  reason, and it teaches where food and water go.

## H. YOUR PLACE ON THE PHONE (moment 12, the record's door)
- Once planted, on the map, the phone's band (where LEAVE is in a town and HIT THE ROAD in camp) is YOUR PLACE with his place's own
  name and the glass's red pennant; a tap opens the phone's YOUR PLACE page, the record (planted day, the night's bill, who lives there,
  what stands); its back puts it away. A boss's verb where it works still takes the band. The way home stays the glass's 48 px YOUR
  PLACE button (plan H's first half, BUILD 11/28d): one button, one job, no button twice.
- WHERE: slices/bohemia_phone.js, the band's markup and its paint (`.hm`, `.bpctx.home`), next to LEAVE, HIT THE ROAD and the verb.

## HOW BATTLE BROTHERS DID IT (rule 499(h)), AND WHAT IS OURS
Battle Brothers has no home of its own (rule 343(e)); its town screen shows the few buildings a town has, each one tap, and the world
map says what a town has on the map itself. Our answer stays the same shape: his place is one picture with its lots on it (rule 498),
the desk opens on the lot he tapped, and the first one asks for three things, not thirteen (Stardew Valley's 'one thing at a time',
rule 133). The phone's band is the one context button Battle Brothers' town screen has in its LEAVE.

## ROOM ON THE SITE (rule 482(c); PAGES PUBLISH read 900.9 MB of its 900 cap on main before this build)
His place's two dead cameras (ONE CAMERA since 11/28: the screen builds every name from HF_CAM, 1) shipped 1,512 files, 1.11 MB, and a
judged card's still (vote_all_twelve.webp) 0.53 MB, because the screen names the folder. Both are off the publish list now
(tools/bohemia_publish_list.js DEAD_KINDS, each with its tell: a published page naming a second camera goes red), on the disk for the
pipeline and home_settlement_gate.py; a still a card can still draw stays (vote_intimate.webp). The card's clip is made at crf 35 (0.50
MB). The list: 899.4 MB before the card, about 899.9 with it.

## PROOF (pre-push pass; full suite unmeasured since PLUMBER 8's line)
- YOUR PLACE IS EASY 39/0 upright, 40/0 sideways (new legs G1, P5, F1 + P, G2, G3, H3 + P; engine 11/0).
- Amended to the new first desk by a real tap on MORE (tools/bohemia_home_desk.js, one place): HIS PLACE IS EARNED 22/0; ONE CAMERA,
  AND IT BUILDS 23/0; HIS PLACE, LAID OUT LIKE THE TOWNS 7/0 (L2 green again); YOUR PLACE, PLANTED 250/2 (D22 SELLING IT both ways,
  ask row 787, as before).
- Green, untouched: THE PHONE 268/0; HIS PLACE, HIS WAY 46/0; SHARP AND WALKING 13/0; HEARD 16/0; EVERY COUNT A PICTURE 15/0; ONCE
  EVERYWHERE 12/0; HIT THE ROAD 13/0; THE CLOCK UP TOP 22/0; NOTHING TAPPABLE UNDER THE PHONE 22/0; A RAID ON YOUR BASE 18/0; CAMP AND
  HIS PLACE THE IPHONE'S WAY 14/0.
- Red and already on the quarantine list, not mine: THE UI MORPHS (MOTION 3, ask row 681), HOME + PHONE (RUN, stale).

[bb Battle Brothers' town screen asks for one tap on a building and shows what it holds; his place's first desk asks for one of three]
[analog horror: the survey paint on the night camera swells once, front to back, like something under the lot took a breath]
