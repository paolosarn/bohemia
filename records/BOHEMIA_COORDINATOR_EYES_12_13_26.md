# THE COORDINATOR'S OWN EYES, 12/13/26 (ask rows 1126, 1127)

Paolo 12/13: "you cannot trust your own chats... You have to verify. You have to see what's going on." So the coordinator played
the build itself: Playwright, iPhone size 390x844, the demo served from main (the live host is blocked from the coordinator's
container; the deployed sha 1e9d4ad30 is inside main). A new game, start to the first town, the crew screen, the smith.
Screens: records/target/coordinator_eyes/.

## WHAT I SAW WORKING
- The title: the night water pictures rotate (the fountain, the intake). Clean. (a0_open, a1)
- The first town (REMNANTS / CARTEL): real things, no signs on sticks: a man at a burn barrel with a WORK sign, a bar of bottles;
  the phone in its corner with LEAVE. (a6)
- The crew line: bare faces, one crop, every slot the same size, one mark at most. (a7_crew)

## WHAT I SAW BROKEN (each routed below)
1. THE PHONE IS GONE IN THE SHOP (screen law 16): the smith's sheet covers the whole screen; BUY IT sits outside any phone (238).
   (a7) -> SWEEP TWO (the town frame: the sheet beside the phone, the phone never leaves) and STORE THREE (inside the shop).
2. THE SHOP'S LAYOUT: an empty bag of 36 slots fills the middle; the compare band is an empty block at the bottom; the hint
   'More room: a hand cart at camp...' shows at 0/36, not only when full (635(b) says under the limit; at 0 it is noise). (a7)
   -> STORE THREE (layout), TEACH line -> SWEEP TWO (teach timing).
3. A HOVER CARD STUCK OVER THE CREW SCREEN: one tap on the phone's CREW key opened the screen AND left the key's hover card
   ('CREW: Your men: their gear, their wounds, their perks.') sitting over the perk tree. On a phone a tap is not a hover. (a7_crew)
   -> not in a running lane; PATROL ONE or the next UI lane.
4. THE PERK TREE AND STATS ARE SEE-THROUGH OVER A BUSY TOWN: the lower perk rows are faint against people and buildings behind;
   hard to read upright. (a7_crew) -> UI SEVENTEEN (the one look: data over a low-opacity backing must still read).
5. NEW GAME MOVES: on the fountain title it sits at y 613, on the intake title at y 410; the one button jumps between pictures.
   (a0_open, a1) -> UI SEVENTEEN (the title).
6. THE BARBER'S BODY IS BLURRY: the big figure in the middle of the character maker is smeared and low-res next to the sharp
   face portrait. (a5) -> not in a running lane; ASSETS (old or stretched art, screen law 15).
7. THE NEW-GAME WAIT: about a minute headless from BEGIN's screen to ready ('PUTTING PEOPLE ON IT 5 OF 6'), and the WAIT box sits
   on top of the HINTS row. (a2) -> UI SEVENTEEN (overlap); the wait itself to the next PLUMBER/speed lane.
8. THE MONEY: FULL SHELVES is the default ('you start with more, and jobs pay 50% more'), one reason a day-52 company holds 40K
   batteries. (a2) -> ENDGAME ONE (the money).

## ROUND TWO: A LIVE GAME, PLAYED STEP BY STEP (the coordinator, 12/13 18:30)
Paolo: "What do you mean you played the game? ... You haven't took a single contract. You haven't hired one killer." He was right:
round one only clicked through the opening. Round two kept one game alive and played it. What was actually done and seen:
- HIRED a man at the hall (Xiomara, 21 batteries: 290 -> 269). Hiring works. (b2_hire)
- 9. THE HALL OPENS WITH A LINE OVER IT: on opening, YOU says 'No place by the fire for him. At 250 followers another opens...'
  on top of the hall keeper's line, before anything was hit (a teach line firing on open). And 'Hire at a town hall.' is said
  inside the hall. No phone in the hall (law 16). (b2_hire) -> SWEEP TWO (teach timing) and the town frame.
- 10. THE MAP STARTS DARK (THE DARK is the default) and the town's name 'VOLUNTEERS' prints through the phone over STOPPED. (b5_map)
  -> MAP TWO (names through the phone).
- BOUGHT a hard hat at the armourer with BUY IT AND WEAR IT (16 batteries: 290 -> 274). (L1, L2)
- 11. DOUBLE TAP DOES NOT BUY: it only picks the piece and opens the compare at the very bottom under 36 empty bag slots. (L2)
  -> STORE THREE (already its job; confirmed broken on main).
- 12. I COULD NOT LEAVE THE SHOP: the X at the top-left is painted on the town canvas (elementFromPoint = CANVAS#cv), not a
  button; the real close button (#close) sits at y 851 in an 798-tall frame, below the screen at 390x844; a tap on it in code and
  a tap on the strip above the sheet did nothing. It may differ on his phone's height, but at iPhone 390x844 the shop is a trap.
  -> STORE THREE and SWEEP TWO (the sheet's close inside the screen, the phone's LEAVE always there).
- NOT DONE: a contract, travel, a fight. Tapping every building in four towns found the smith, armourer, doctor (implants 3,000
  to 17,500), stall, hall, bar, kennel; THE BOARD (contracts) was not found by tapping, and nothing in the town says which
  building it is. -> SWEEP TWO / TOWN: the board must read as the board. The next coordinator round starts from a save at the
  board and plays a contract to its end.

## CORRECTION (Paolo 12/13, ask row 1137: 'you couldn't even find the contract for it... I've never had an issue with that... so inefficient, wasting my tokens')
Items 12 (could not leave the shop) and the note that THE BOARD could not be found came from the coordinator's own clumsy
harness (blind coordinate taps on a canvas, a close button read from the wrong layer), not from the game: he closes shops and
takes contracts without trouble. NO LANE ACTS ON THEM. They are withdrawn. The coordinator does not report a finding from its own
play unless it is sure the game, not its harness, is at fault.

## ROUND THREE: HIS WIDESCREEN LAPTOP, FROM HIS DAY-52 SAVE (ask rows 1139, 1140; standing screen law 17)
What I did, exactly: loaded the demo at 1920 x 1080 (a mouse, no touch), put the company in his late state (day 52, 44,000
batteries, ten men at killer levels, 2,700 followers) with no new game played first, and looked at three screens: the map, the
town (Church), and the smith. Build on screen: BUILD 12/13l. Tool: tools/bohemia_coordinator_late_save_eyes.js (anyone can rerun it).
Pictures: records/target/coordinator_eyes/wide_1920_map_day52.png, wide_1920_town_day52.png, wide_1920_smith_day52.png.

Sure findings (read straight off the screenshots, not from my taps):
- L1 THE PHONE IS PHONE-SIZED ON A LAPTOP. On the map and in the town the phone is about 150 x 340 px in the bottom right of a
  1920 x 1080 screen, under a tenth of the width. Its feed lines are about 6 px tall and cannot be read at arm's length. It should
  grow with the screen (law 17: the phone reads the same on the laptop as on the phone).
- L2 THE SHOP LEAVES A BLACK BAND. With the smith open, the town picture stops about 745 px down and the bottom 290 px of the
  laptop screen is flat black.
- L3 THE SHOP IS A NARROW COLUMN WITH EMPTY SPACE. The shop sits in a 1040 px middle strip: a shelf of eleven small items at the
  top, 36 empty bag slots, then a big empty box, then BUY IT at the very bottom edge. The prices are about 9 px tall. The left and
  right thirds of the laptop are just the town behind dark glass. (STORE THREE is rebuilding this screen under rule 625(d) right now.)
- L4 NO PHONE IN THE SHOP (already found on the phone, round one; still true at 12/13l on the laptop).
What is good on the laptop: the map and the town both fill the whole width with no stretching and no black side bars.
NOT checked on the laptop yet: the crew screen, the fight, an event, his place, the perk tree, scavenging.

## ROUND THREE, AGAIN AFTER STORE THREE's 12/13o (on build 12/13q, the same day-52 save, 1920 x 1080, the smith only)
Picture: records/target/coordinator_eyes/wide_1920_smith_day52_12_13q.png. On the laptop: the shelf is now a left column of big
slots with readable prices (better). Still wrong on the laptop: L2 the bottom 300 px of the screen is still flat black; the panel is
see-through, so the town's people and buildings show through the bag, which reads as faint lines with no slots drawn; the phone is
still not in the shop. For WIDE ONE (queued). The phone-size check of 12/13o is the patrol's.

## ROUND FOUR: HIS TWO LAPTOP COMPLAINTS, FIXED BY THE COORDINATOR (BUILD 12/13zd; ask rows 1146, 1147)
Paolo: 'on the laptop mode the top bar doesn't go all the way to the right and there's a fucking huge chunk of brown at the bottom of
the screen when you're in the settlement going through the stores.' I had reported the band (L2) but missed the bar: my screenshots
cut off the top 44 px (d.shot clips to the game frame). The tool now shoots the whole screen.
- THE BROWN BAND. Measured at 1920x1080 with the smith open: the town picture fits the screen exactly (ph 1036 = H 1036) and the
  walk-up (LEAD.lift, 'the town above the sheet') still lifted it 302 px, so 302 px of the screen's bottom had no picture. The walk-up
  is for a sheet across the whole bottom (the phone upright); when the sheet is narrower than 90% of the screen (laptop, phone on its
  side) the town now stays put (leadLiftWant, slices/BOHEMIA_SETTLEMENT_SCREEN.html). After: the town fills the screen at 1920x1080,
  1366x657, 1536x730 and 844x390.
- THE TOP BAR. The readouts sat in the left 400 px of a 1904 px bar and the clock's margin-left:auto took the rest. From 1000 px wide
  they are bigger (38 px icons, 18 px numbers) and spread edge to edge, the clock last (slices/bohemia_ui_materials.js). Phones (390
  upright, 844 sideways) unchanged.
Pictures: wide_1920_BEFORE_brown_band.png, wide_1920_AFTER_12_13w.png, wide_1366_AFTER_12_13w.png, side_844_AFTER_12_13w.png.
Still for WIDE ONE: the phone is phone-sized on the laptop (L1); the shop panel is see-through over a busy town; no phone in the shop.
