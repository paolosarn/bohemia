# WIDE TWO: THE TOWN FILLS THE LAPTOP (12/15/26) -- BUILD 12/15zx - THE TOWN FILLS THE LAPTOP

Ask row 1220, a bug of standing screen law 17. TAB: RUN (any town, on the laptop). Lane: WIDE TWO (opened by the coordinator 12/15).
Paolo 12/15, his screen records/paolo_screens/PAOLO_THE_TOWN_LEFT_EMPTY_ON_THE_LAPTOP_12_15_26.jpg (the Mob's town with THE PIT on his
laptop, the town about 1910 x 800): 'why is the left side of the screen so empty and my phone is on the right side hello???'

How it was checked: from his late save (day 52, 44,000 batteries, ten killers; the coordinator's company), never a fresh game, every town
the map has, at three wide glasses: his (1910 x 850, the town 1910 x 800 under the top bar, his screen's size), a 1920 x 1080 laptop and a
cheap 1366 x 768 laptop; and a phone upright (390 x 844) and on its side (844 x 390). Tool: tools/bohemia_wide_two_towns.js (every town at
one glass, the whole screen shot, its numbers in a json beside the pictures; --slow=<ms> lands the town's picture list late, as a real
connection does). The numbers come from the town screen itself (BohemiaSettlement._wideTwo, read only).

## 1. WHAT WAS WRONG, MEASURED

| what | before |
|---|---|
| his screen | the picture's left edge on the glass's left edge (ox 0 at s 0.73: the barber's block, picture x 640, stands at glass x 470); the town's own middle 365 px right of the middle of the room the phone leaves; the left 470 px (a quarter of the glass) the plain ground RUN FIVE opened on each side of every wide town (11/6, 600 px of 'the plan continued': the street and the slabs run on, a few worn patches, nothing standing); the post's crowd at the phone's edge |
| his late save at his size, arriving | the fit was right: ox -383 at 1917 x 863 (the town 0 px off the room's middle), through the arrival talk, the Pit's sheet open and shut |
| why his camera was off the fit | layout() pans to a held centre (view.cx) whenever one is held, and a held centre outlives what it was made for: the burnt-house look (a raided town opens on lookBox + 260), a centre taken on another picture or another phone geometry while the walk-up holds, the gates' own where() and lookAt(). Planted: a centre held from elsewhere, then a resize, left the town 600+ px off the fit for every town |
| on the fit, every town at his size | the room's two edges were still that plain ground: MEASURED at his size on the fit (the hold on, the old pictures): the share of the room that is plain ground top to bottom, and its longest strip: Anarchists 10% (100 px), Blues 11% (116), Caravans 0, Cartel 0, Church 1% (16), Colorful 12% (104), Homeless 14% (92), Mob 12% (136), Network 7% (56), Reds 13% (116), Remnants 0, Trades 10% (108), Volunteers 8% (72) |
| the people | the walkers' lanes stopped at the town's old 2060 frame: nobody ever walked into the room's side strips |

The exact moment his camera left the fit is not reproduced from the late save (arrival, the talk, every sheet, the Pit, a slow picture
list: all on the fit). The fix does not depend on which held centre it was: at the fit on a computer's wide glass there is no held centre.

## 2. WHAT CHANGED

- THE WIDE TOWN HOLDS ITS MIDDLE (slices/BOHEMIA_SETTLEMENT_SCREEN.html layout(), wideHold(), __THE_WIDE_TOWN_HOLDS_ITS_MIDDLE__). On a
  computer's wide glass (short side 500 or more, the phone's column beside the town), at the fit, a town (never a camp) stands on the
  fit's own middle every layout, whatever centre was held. A pinch in still looks round; a camp keeps campCompose; a phone (upright or on
  its side) keeps its own camera exactly. Switch: window.__WIDE_TWO_OFF.
- THE TOWN GOES ON (tools/bohemia_wide_two_the_town_goes_on.py, new; Blender 4.2 bpy, COOK's builders and RUN FIVE's camera). In each side's
  opened ground, the town's NEXT buildings along its own street and the things people leave about, so the room's strips are town, not
  pavement: the heart's concrete blocks continue the street wall (Church, Reds, Mob: 3 to 8 storeys at the back row's own fronts, a near-row
  shop by the seam), the fortresses' own (Cartel's storage rows and wall, Network's blank exchange block, Remnants' prison wall and tower,
  Caravans' rigs, tyres and propane), the edge's houses and sheds (Anarchists' ranch and a burnt car, Blues' hoop house and shed, Custom's
  garage and wrecks), the camps' tents, tarps and shelters (Homeless, Colorful, Trades, Volunteers), each with the town's own fill list
  (TOWN_FILL: dumpsters, barriers, crates, carts, drums...). Built with each town's own kit (its palette, its faction's faded colour, its
  night windows), the master rig's sun, fill, film and passes, at the same orthographic 45 degree camera, 42.9 px a metre, over a shadow
  catcher: each new thing lands on the shipped picture with its own shadow, day and night, the town's own pixels untouched (a shadow is
  laid only on open ground). At night the new things are lit by the town's OWN lamps and fires (where the shipped night picture has their
  pools); a new streetlight stands dark. Nothing new stands on a thing the picture draws, a door, a tap or the street (except a car or a
  lamp meant for the street). Every new thing measured roof to foot into settlement_walk.json (nobody walks through it). Placed: Anarchists 16, Blues 15, Caravans 19, Cartel 14, Church 15, Colorful 20, Custom 17, Homeless 20, Mob 17, Network 17, Reds 16, Remnants 16, Trades 18, Volunteers 16 things a town (239 measured blocks in all, day and night).
  The original pictures and walk blocks are kept beside the tool's output (records/target/wide_two/goes_on/base/, local) so a second run
  lays onto the original, never onto itself.
- ITS PEOPLE (busyLanes -> wideLanes): on a computer's wide glass the walkers' lanes run on past the town's old frame into the room, to
  the glass's edge on the side with no phone and up to the phone's ground on its side (never into it), each stopping at the first thing in
  its way.
- THE FIT NO LONGER PUSHES THE TOWN OFF THE MIDDLE FOR SCENERY: frameFit's soft cost of things under the phone reads only the town's own
  frame on a computer's wide glass (the margins' new things stand behind the phone by design; with them counted the town slid up to 62 px).
- BohemiaSettlement._wideTwo (read only): the bare share of the room, the town's middle off the room's middle, who and what stands under
  the phone, the strips and whether a lane reaches each.

## 3. AFTER, MEASURED (every town the map has; the pictures in records/target/wide_two/)

| glass | the town's middle off the room's | plain ground in the room (share / longest strip) | under the phone |
|---|---|---|---|
| his 1910 x 850 (the town 1910 x 800) | 0 px in 11 towns, -11 in Caravans and Cartel; after a held centre the same | 0 to 2 percent, strips 8 to 24 px (was 0 to 14 percent, strips to 136 px) | nobody, no door |
| 2560 x 1080 ultrawide | 0 px (Caravans -22), the town 2016 of a 2288 px room | 0 to 2 percent | nobody, no door (the run's first towns; the rest in the handoff) |
| 1920 x 1080 (16:9) | the town wider than the room (2016 at s 0.943 in 1648): the fit decides, 0 to 53 px; the camera stays on it after a held centre | 0 to 2 percent (Homeless' longest strip 36 px) | nobody; ONE DOOR: the armourer in Anarchists, Blues, Church and Reds (ask row 1276) |
| 1366 x 768 (16:9) | the same: 0 to 17 px, on its fit | 0 to 3 percent | nobody; the armourer in Blues, Church and Reds (ask row 1276) |
| a phone upright, on its side | its own camera, unchanged (hold false); the phone 1 and 0.9 | | (the 10/27 gates, unchanged) |

The walkers: a round reaches into the room's side strips in 9 of 13 towns at his size (in the other four the new things pack the strip
full, which leaves no lane). The phone: WIDE ONE's size everywhere (1.84 on his glass, 60 percent of its height; 2 on 1080, 51 percent,
its cap). Pictures: records/target/wide_two/pictures/ (AFTER_his_mob, AFTER_his_homeless, AFTER_his_church, AFTER_his_caravans,
BEFORE_THE_MARGINS_his_reds_centred, PLANTED_his_mob_his_framing_reproduced).

## 4. THE GATE

gates/the_town_fills_the_wide_glass_gate.js (registered: THE TOWN FILLS THE WIDE GLASS). W1 the town's middle within 32 px of the room's;
W2 a held centre then a re-layout puts it back (and a phone keeps its own camera); W3 at most 4 percent of the room plain ground top to
bottom, no strip over 48 px; W4 nothing that matters under the phone (no keeper, crowd, post or crew man, no door), on arrival and after a
held centre; W5 the phone keeps WIDE ONE's place and size on a computer (55 to 61 percent of the glass's height, in its corner), 1 upright
and 0.9 on its side; W6 the walkers reach the strips; X nothing threw. WIDE_TWO_PLANT=1: W2 365 px off in every town (the number measured from his screen: the plant reproduces his framing exactly, records/target/wide_two/pictures/PLANTED_his_mob_his_framing_reproduced.jpg), W4 red (Church's armourer, Network's yard and a walker under the phone), W3 red with the old walk blocks (Mob 6.5% / 92 px, Homeless 6% / 44 px); W1 red too (the old cost of scenery under the phone pushes the town up to 62 px off).

## 5. THE PRE-PUSH PASS (VAMILY rule 13(a))

| gate | result | note |
|---|---|---|
| THE TOWN FILLS THE WIDE GLASS (new) | his glass 5/0 on the merged code (W1 to W5, every town); --quick 7/0; planted 2 ok 4 fail (W1, W2, W3, W4 red as they must be) | the rest of the full run (ultrawide, the cheap browser, the two 16:9 screens, the phones) in the handoff when it lands |
| THE LAPTOP IS HELD LIKE THE PHONE | 8/0 | WIDE ONE's, the same camera |
| NOTHING TAPPABLE UNDER THE PHONE | 21/1 | N4 on its side: 'no card' (the arrival card not found at all); a phone never runs this change; not re-run on main |
| THE TOWN IS ONE PICTURE --pictures-only | 4/0 | no mirrored band in any new picture |
| EVERY TOWN SCREEN ITS OWN | 8/0 | |
| EVERY TOWN TALL AND WIDE | 10/1 | EVERY DOOR ON GROUND HE CAN WALK: Blues wide from the right, red on main's own walk file too (not this change) |
| THE PIT STANDS ON ITS OWN GROUND | green | T1 re-aimed: the walk is the plan's and this layer's measured blocks (56 of 56) |
Full suite unmeasured since this build (VAMILY rule 13).

## 6. WHAT IS NOT DONE

- The upright pictures (a phone held up) are untouched: their corner under the phone is the town's own ground by the 10/27 rule, and the
  ask keeps phones as they are. On a phone on its side the room's strips are under 40 px (the town fills it) and the new things in the
  margins stand behind the phone's column, scenery only (no door, no keeper, no tap).
- A new streetlight in the margins stands dark at night (its pool would need the ground drawn again under it; the town's own lamps light
  what stands near them).
- A FULL 16:9 SCREEN (1920 x 1080, 1366 x 768): the town's 2060 px frame, at the scale that lets its 1092 px picture cover the glass's
  height, is wider than the room the phone leaves, so one door ends under the phone (the armourer, three or four towns). Ask row 1276. The
  fix is taller wide pictures: the town's ground continued south about 240 px (as RUN FIVE continued the sides, rendered with the town in
  the scene), so the cover scale drops to about 0.77 and the frame fits the room. Next round of this lane.
- EVERY DOOR ON GROUND HE CAN WALK is red for Blues (from the right end of its street) on main's own walk file; not this change.
- The town's old frame's own bare patches (a plaza, a yard) are the town's design and are not filled.

[bb Battle Brothers' town screen is one painted panorama: its buildings run on past the menus to the frame's edge, and the camera never
 parks the town to one side of a panel.]
[analog horror: the street keeps going past what you can use, dark windows and dead cars all the way to the edge of the glass, the way a
 dead city does not stop where the shops do.]
