# WIDE ONE: EVERY SCREEN ON THE LAPTOP (12/14/26) -- BUILD 12/14n - THE LAPTOP IS HELD LIKE THE PHONE

Ask rows: 1172 and 1174(a) DONE; 1181 (new, the sweep's other finds). TAB: RUN (a laptop), VOTE.

Lane: WIDE ONE (opened by the coordinator 12/14; handoffs/COORDINATOR.md queue line). Standing screen law 17 (Paolo 12/13: 'You don't
know how to serve me for my phone and then my widescreen laptop monitor'). Ask rows 1172 (the barber's man chunky on the laptop and the
empty right half) and 1174(a) (Homeless framed to one side on arrival and to the other after the lot). The coordinator's eyes 12/13
round three, L1 to L4 (records/BOHEMIA_COORDINATOR_EYES_12_13_26.md).

How it was checked: from his late save (day 52, 44,000 batteries, ten killers; the coordinator's company), never a fresh game, on five
glasses: his laptop's own browser (1917 x 863, a mouse, 1x; his shots), a 1920 x 1080 laptop, a cheap laptop's browser (1366 x 657), a
phone upright (390 x 844, 3x, touch) and on its side (844 x 390). The whole screen is shot (the top bar too). Tools:
tools/bohemia_wide_one_walk.js (every screen at one glass, its numbers in a json beside the pictures) and the gate below.

## 1. WHAT WAS WRONG, MEASURED

| # | screen | glass | measured before |
|---|---|---|---|
| L1 | the phone, every screen | his 1917 x 863 | 155 x 345 points at scale 1.25 (a computer got the iPad's size); its feed's words 6 px authored, 7.5 px on the glass, seen from arm's length: half the size to his eye of the same words on his iPhone in his hand (a laptop point 0.18 mm from about 60 cm, an iPhone point 0.16 mm from about 30 cm). DESI's line beside it 10 px. |
| 1174(a) | the town's camera, arrival | his 1917 x 863, Homeless | the town was fitted to the glass less the phone's column (1738 of 1917) and pulled to the middle of what the phone leaves: its own left edge 60 px off the glass, 240 px of empty desert on the right. It leaned left. |
| 1174(a) | the town's camera, after the lot | his 1917 x 863, Homeless | SEARCH THE LOT slid the camera 267 px right and 62 down (ox -566 to -833) and it never came back. The cause: the scavenge game's grow-out (slices/bohemia_ui_nothing_pops.js, its 'scavenge' row) asked the town BohemiaSettlement.where('lot') for where to grow from, and where() PANS the camera to centre the building (it is the driver's helper). The lot itself (SCAVENGE TWO's) was not the cause. |
| L4 | a shop, the phone | every computer | the phone stepped aside for every town sheet (Paolo 10/27), so the shop had no phone (law 16, one game, one phone). |
| L3 | the shop | his 1917 x 863 | a 1040 px middle strip, the left and right thirds the town behind the tape; STORE THREE's big cells waited for a glass 900 tall (his is 863), so the prices stood at 11 px; the bag's empty slots at 32 percent over a busy town read as faint lines, no slots. |
| L2+ | a shop, the brown band | upright 390 x 844 and on its side 844 x 390 | the coordinator's 12/13zd fixed the band on the laptop only: with a shop the whole glass tall, the walk-up still lifted the town 280 px upright and 130 sideways off its own bottom edge, a flat dark band under the bag. |
| 1172 | the barber | 1920 x 1080 and his 1917 x 863 | the man big since 12/14c but from 28 x 108 pixels of art at 8 to 1: chunky blocks. The right half: the choices at its foot, its top 680 points empty. |
| new | the crew screen | his 1917 x 863 | at NORMAL size it filled the top 64 percent of the laptop, its stat words about 10 px, the bottom third empty. |
| new | the VOTE tab (alpha) | his 1917 x 863 | one 680 px column of cards in the middle, two thirds of the glass empty paper. |

## 2. WHAT CHANGED

- THE PHONE GROWS WITH A COMPUTER'S GLASS (slices/bohemia_phone.js computerScale). On a computer (a mouse is the main pointer, the glass
  held wide, its short side at least 500) the phone takes 60 percent of the glass's height and never more than 13 percent of its width,
  never under 1.25 and never over 2: 1.87 on his 1917 x 863 (232 x 516), 2 on 1920 x 1080, 1.5 on a 1440 x 850 laptop (MEASURED: at 1.85
  there its column took 18 percent and the Church's bar door no longer fitted beside it: THE TOWN FITS THE SCREEN T1 went red; at 1.5 it
  is green), 1.42 on 1366 x 657. A phone and a tablet keep their sizes (upright 1, sideways 0.9). Every
  screen that stands round the phone already reads its rectangle (BOH_PHONE_RECT, --boh-phone-*), so the map, the town, the fight and
  the crew screen made room on their own. DESI's hint plate beside the phone grows by the same factor (slices/bohemia_ui_crashbox.js).
  The town screen's own guess before the phone speaks uses the same size. Switch: window.__PHONE_COMPUTER_SCALE_OFF.
- THE TOWN IN THE MIDDLE (BOHEMIA_SETTLEMENT_SCREEN.html frameFit, __THE_TOWN_IN_THE_MIDDLE__). On a wide glass the town is laid between
  the phone's column on BOTH sides and pulled hard to the middle of what the phone leaves; its exact middle is always one of the placings tried; the
  doors still never stand under the phone (the hard score unchanged). Homeless, Network, Mob and Church at his size: 0 px off the middle
  of what the phone leaves (section 3). Switch: window.__TOWN_NOT_IN_THE_MIDDLE.
- THE FRAME HOLDS: the grow-out asks the town where the lot stands NOW (BohemiaSettlement._at, new, never pans); where() is still the
  driver's. Homeless at his size: the camera identical on arrival, with the lot's sheet, with the scavenge game up, after it, after the
  sheet closes.
- A SHOP ON A COMPUTER (bohemia_phone.js staysForSheets; BOHEMIA_SETTLEMENT_SCREEN.html placeChrome; slices/bohemia_wide_one.js, new).
  The phone stays in its corner under a town's sheet on a computer (as UI SEVENTEEN kept it at camp); a shop, the stall and the hall take
  the whole width it leaves (1643 of 1917 at his size); a sheet of a few lines keeps the 1040 so a sentence is never a line across a
  laptop. The shop's three parts (shelf, bag, compare) each a third, the cells 60 px with 13 px prices in a dark well each, the bag's
  empty room at 60 percent; the sheet's tape stays the tape (rule 607). On a phone the phone still steps aside (10/27). Switches:
  window.__PHONE_AWAY_ON_A_COMPUTER, window.__WIDE_ONE_OFF.
- NO BAND UNDER A WHOLE-GLASS SHEET (leadLiftWant): a sheet that leaves less than a third of the glass above it has no street to walk up
  into; the town stays put. Upright and sideways the shop no longer has a dark band. Switch: window.__LIFT_UNDER_A_WHOLE_SHEET.
- THE BARBER ON A LAPTOP (engine/bohemia_main_man.js, engine/bohemia_man_kit.js frameHD, tools/bohemia_wide_one_the_mirror_at_four.py,
  slices/man_kit/hd/). The right half is the choices: the tabs on top, the tiles filling the column (the CLOTHES in two rows of big
  tiles, the faces drawn at 128), what he wears, his name and DONE at the foot. His eight standing turns are rendered at FOUR TIMES the
  kit's pixels from the same parts by the same rig (CHARACTER's kit tool and DIRECTION's master rig, --ppm 228 for 57), packed into their
  own folder and composed by the kit's own code with the same tints; the mirror and the CLOTHES tiles on a laptop draw those. A phone
  never loads a byte of them. Switch: window.__MIRROR_NO_HD.
- THE CREW SCREEN ON A COMPUTER (slices/bohemia_ui_no_scroll.js fitBody): it starts 1.3 times his UI SIZE and steps down, as LARGEST
  does, to the biggest that fits. Switch: window.__NO_LAPTOP_BOOST.
- THE VOTE TAB ON A COMPUTER (slices/BOHEMIA_VOTE_TAB.html): from 1300 wide with a mouse the cards stand two or three across.

## 3. WHAT IS NOT DONE, ON PURPOSE OR NOT YET

- HIS BREATHING IN THE MIRROR AT 4x. A 4x pass is about 6.5 s a layer on one core here; his breathing idle (29 poses x 8 facings x 61
  layers) is about eight hours of renders, so this pass is his eight standing turns: on a laptop he stands still in the mirror and turns;
  on a phone he still breathes (the 1x kit). The tool takes the idle the day a box can spend the hours (its 'main' with the IdleBare clip).
- THE TOWN'S MIDDLE IS THE MIDDLE OF WHAT THE PHONE LEAVES. Pulled to the glass's own middle first, Church (his late save's drawing) went
  219 px the OTHER way: with the grown phone (a 256 px column of his glass) the centred town put its doors and buildings under the phone
  and his 10/27 rule (plain ground behind the phone) pushed it back. Centred in what the phone leaves, with that pull four times the
  weight of a little ground under the phone: Homeless, Network, Mob and Church 0 px off that middle, 64 px of their own ground each
  side, every door clear. On the cheap 1366 x 657 the same (the town 1145 px in the 1166 the phone leaves).
- The fight's end screen on a laptop: a 1240 px middle column at 11 px words; it has its own fitter (FIXES 11/9), left for the next
  round (handoff NEXT 3). The settings card: a 920 x 690 panel at 10 px words, readable, left as UI's.
- A shop's tape over a busy town is the tape (rule 607); the cells are wells so the goods read on it.

## 4. THE GATE

gates/the_laptop_is_held_like_the_phone_gate.js (registered: THE LAPTOP IS HELD LIKE THE PHONE). Legs: P1 the phone grows on a computer,
P2 keeps its size on a phone, T1 the town in the middle, T2 the frame holds (every sheet and the lot), S1 a shop on a computer, S2 a shop
on a phone as it was, M1 the mirror at 4x on a laptop, X nothing threw. WIDE_ONE_PLANT=1 must turn P1, T2, S1 and M1 red.
gates/a_tap_never_leaves_a_card_gate.js B1 re-aimed: on a laptop the man drawn from the 4x sheet (never a blow-up of the 1x) passes on
its own terms; the phone's whole-pixel blocks unchanged (13/0; --plant still red on K6 and B1).
gates/the_walk_up_gate.js W5 re-aimed to ask row 1146 (a sheet the whole glass tall leaves the town put; a sheet with room above it still
slides the town up) and registered as THE WALK-UP (it was one of the suite's 61 orphans, red on main on W2 and W5): 8/0.

## 5. THE PRE-PUSH PASS (VAMILY rule 13(a)), on this branch and, for every red, on clean main c7a5b10b9 to see whose it is

| gate | this branch | clean main | note |
|---|---|---|---|
| THE LAPTOP IS HELD LIKE THE PHONE | 8/0 (planted 4/4: P1 T2 S1 M1 red) | n/a | new |
| A TAP NEVER LEAVES A CARD | 13/0 | | B1 re-aimed |
| THE TOWN FITS THE SCREEN | 21/0 | 21/0 | red once on T1 COMPUTER at 1.85; the width cap fixed it |
| THE WALK-UP | 8/0 | 6/2 (W2, W5) | re-aimed, registered |
| THE PHONE | 90/3 | 171/13 | the same three reds on main (BREAK CAMP, the fight's combat strike) |
| THE PHONE TURNS (an orphan) | 3/3 | 7/6 | the same reds on main (the dead speed pad and gear) |
| GATE REGISTRY | 6/1 | 6/1 | 61 orphans on main, 60 here (the walk-up registered) |
| ONE COMPARE IN THE SHOP | 90/0 | | |
| UI SEVENTEEN | 34/0 | | |
| SEARCH THE LOT ANSWERS | 14/0 | | |
| ONE DOOR ONE GROW | 3/0 | | |
| SCROLLING IS ILLEGAL | 15/22 | 12/25 | fewer reds: the laptop's crew screen legs (N5, N6 computer) went green with the 1.3x start; the rest are the same words-under-11-px reds as main |
| VOTE TAB | 63/3 | 62/4 | fewer reds; the three left are card wording, not layout |
| THE PHONE IS THE DOOR | 11/6 | 11/6 | S1 re-aimed (the grow-out reads _at, which never pans); the reds are main's (L1, L2 by frame times on this software-drawn box, they flip run to run; L6 'no lot in this town') |

## 6. PICTURES (records/target/wide_one/)
BEFORE_1920_church_phone_small, BEFORE_his_1917_homeless_leans_left; AFTER_his_1917_church_centred_phone_grown,
AFTER_his_1917_smith_beside_the_phone, AFTER_his_1917_barber_4x, AFTER_1920_barber_4x, AFTER_his_1917_crew_1_3x,
AFTER_his_1917_vote_three_across, AFTER_upright_smith_no_band, AFTER_sideways_smith_no_band, AFTER_1366_church. His own shots:
records/paolo_screens/PAOLO_HOMELESS_LEANS_LEFT_12_14_26.webp and PAOLO_HOMELESS_BACK_ON_THE_RIGHT_12_14_26.webp (the second is the
camera centred on the lot's car: the where() pan, exactly).

[bb Battle Brothers on a 1080p screen: the UI scales with the screen's height, the stash and the market both full height side by side, and
 the world map is framed on the party, never pushed to one side by a panel.]
[analog horror: the phone is a real object at a real distance from his eye; on the laptop it stands as big as it does in his hand.]
