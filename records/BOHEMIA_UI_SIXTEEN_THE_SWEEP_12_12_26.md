# UI SIXTEEN: THE SWEEP (VAMILY rule 607; rules 565, 597(f), 542, 403, 556)
# Research first (rule 556): sections 0 to 4 written and committed BEFORE the first build commit, which cites this file.

## 0. HIS WORDS (12/12)
'I want a full suite, but I want you to organize things, clean things up, make the aesthetic of many things very similar. You haven't
done the full VHS UI vibe when I play on my phone. The clock at the top right corner is out of space. You can literally just screenshot
anything and see something that's going wrong... A lot of things aren't looking clean... A lot of the text is like old text: watch out
for elements that are part of past UI updates that shouldn't be involved anymore. When in doubt I don't need things covering the screen:
if you have data to show, just have some VHS horseshit behind it at a low opacity, so the things behind are still around. I'm always
going for this minimalistic aesthetic and you ruin that sometimes. The incredible organization of things on the screen, not taking up so
much of the screen, is my favorite direction... I'm tired of these fat-ass buttons, I like it smaller than you do... in our settings we
have a change UI thing for a reason.'

THE LANE'S BOUNDS (rule 607(c)): every screen except the fight board and its overlays (FIGHT SCREEN FOURTEEN), the map's place labels,
town marks and the tracker button (WORLD THIRTY-TWO), the moves between screens (TRANSITIONS ONE), the home base's building screen
(HOME BASE TEN). Their findings are written in section 6 for the coordinator, never touched.

## 1. HOW THE BEST PHONE GAMES KEEP A DENSE GAME SMALL AND READABLE (cited)
- PACK IT AND KEEP IT LEGIBLE. Clash Royale is the industry's example of 'the more information you can pack into a small area and still
  retain legibility, the better'; the rest of the screen is the game (https://gamedeveloper.com/audio/6-examples-of-ui-design-that-every-game-developer-should-study).
  Epic's phone guidance: 'Keep scene clutter minimal: less on screen, not more', high contrast holds up in sunlight
  (https://dev.epicgames.com/documentation/fortnite/designing-for-mobile-in-fortnite).
- ONE LOOK REUSED. Unity's mobile UI team: 'The most important thing is to be consistent... reuse small animations or transitions that
  are common throughout your UI' (https://blog.unity.com/en/games/mobile-ui-design-best-practices-part-1).
- SPLIT, DON'T STACK. Too much for one glass goes into small chunks or pages, never a wall (https://www.packtpub.com/en-cy/learning/how-to-tutorials/mobile-game-design-best-practices).
- WHERE THE PORTS WENT WRONG, AND RIGHT. Into the Breach on the iPhone: the port itself took under a month; the work was 'revisiting and
  tweaking every UI element' for the phone (https://www.pocketgamer.biz/interview/79115/subset-games-matthew-davis-into-the-breach-netflix/).
  Slay the Spire's phone port was a '1 for 1 copy/paste, PC to iOS' layout and the complaints were exactly ours: 'a UI for ants', the
  worst offenders 'anything on the top of the screen' (https://www.androidcentral.com/slay-spire-android-game-week,
  https://toucharcade.com/2020/06/15/slay-the-spire-ios-review-iphone-ipad-performance-icloud-megacrit-humble-games/). A fan fix for its
  sequel is one line: 'keeps important UI elements away from screen edges (useful for rounded corners)' (https://www.nexusmods.com/slaythespire2/mods/192).
  The top edge of a phone is the worst real estate there is: the notch, the rounded corners, the status bar.
- THE KEY YOU SEE AND THE KEY YOU PRESS ARE TWO SIZES. Apple's floor is a 44 pt TAPPABLE AREA, not a 44 pt drawing; WCAG 2.2's 2.5.8 is
  24 CSS px and it measures the hit region, not the graphic: 'padding: 4px on an element that measures 16x16 pixels invisibly increases
  its bounding box to 24x24', and an undersized target passes on spacing (a 24 px circle round it touches no other)
  (https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html, https://docs.deque.com/devtools-mobile/2025.7.2/en/ios-touch-target-size,
  https://www.nngroup.com/articles/touch-target-size/). So a key can be DRAWN small and still take a thumb: the press reaches out past
  the drawing, invisibly, as far as the neighbours allow.
- BATTLE BROTHERS (rule 499(h)): the world map's top is one thin strip of small numbers with small icons; the screens (the hire list, the
  market, the stash) are fixed grids of small cells and slim buttons on a dark parchment that lets the map be felt around it. Nothing
  is a fat key. Dev Blog #74 resized the dialogs so they stop scrolling: small enough, not bigger.

## 2. HOW A VHS / ANALOG HORROR INTERFACE STAYS LEGIBLE (cited, with UI FIFTEEN's research: records/BOHEMIA_UI_FIFTEEN_ALL_THE_UI_IS_A_VHS_TAPE_12_8_26.md)
- THE CAMERA'S OSD WAS NEVER A BOX. The chips laid white letters with a hard black edge straight over the picture, the background
  TRANSPARENT (NEC uPD6464A; Maxim MAX7456: each pixel black, white or see-through). The picture behind always showed. That is his
  sentence almost word for word: 'data... with some VHS horseshit behind it at a low opacity, so the things behind are still around'.
- WHEN THE PICTURE IS BUSY, A GHOST BOX. Broadcast subtitles: no background where it would hide the action, a 'ghost box' only where
  the letters need it (https://design.shelter.org.uk/digital-framework/video-captioning); the opacity in use runs 50 percent (Te Papa,
  https://dls.tepapa.govt.nz/_pages/patterns/video/) to 75 (Leeds and Shelter, for white text at 4.5:1 over ANY video,
  https://digitalaccessibility.leeds.ac.uk/guidance/digital-audio-and-video/captions/); the BBC asks players to render the box at a range
  of opacities and to let it run past the words (https://lists.w3.org/Archives/Public/public-pfwg-comments/2014OctDec/0003.html).
  So the ghost box is what lets us go LOW: the letter carries its own black edge (UI FIFTEEN's --u-osd-shadow), so the box only has to
  calm the picture, not hide it. 20 to 40 percent of black, under scan lines, behind edged letters, reads in the sun.
- A REPEATED PATTERN OVER 40 PERCENT OF THE GLASS IS A TRIGGER (https://gameaccessibilityguidelines.com/avoid-flickering-images-and-repetitive-patterns/):
  the scan lines stay faint and only on the backing under data, never a full-screen layer (DIRECTION's bible rule 8, DIEGETIC OR DEAD).
- AN INDIE ANALOG HORROR DEV'S LESSON: 'A distracting UI is a bad UI after all' (https://itch.io/post/7913433); the scanline is a texture on
  the UI's own surface, the dread is in the words (https://info.umkc.edu/sosland_journal/wp-content/uploads/2023/08/Long_AnalysisOfAnalogHorror.pdf).

## 3. THE FINDING THAT PROVES US WRONG
THE STANDARD (rule 565, UI LEAD ONE 12/6) set 'a press 44' as the size of a key, and 75 gates read 44 as a drawn box. Apple's 44 is the
area a thumb may land on, not the drawing; WCAG measures the hit region. We drew every key the size of its hit area, which is exactly
the fat button he named. THE FIX IS NOT SMALLER HIT AREAS (that costs him mis-taps on a phone, the worst bug a phone game has): the hit
area stays at 44, the DRAWN key drops to 32 (--u-key), the press reaching out invisibly round it. And UI FIFTEEN made every board the
tape's OPAQUE black (#0f1013 to #1a1b20, section 7 of its record): the tape look, wrongly as a wall. The camera's own screen was see-through.

## 4. THE COOKED DESIGN: WHAT HE SEES
- THE GHOST BOX. Every panel that shows data (the town's sheets, the settings card, the bar, the phone's held words) stands on THE GHOST:
  black at 34 percent (--u-ghost-a, 20 to 40 by his word), faint scan lines every third pixel, a soft tape smear (the colour a few pixels
  late along the top edge), the head-switching band along the foot, fading out at its edges so it never reads as a box. The town, the map
  and the people stay in sight behind it. Every word on it is the camera's white with its hard black edge (the letter is legible on its
  own; the ghost only calms the picture). Light keys (bone white, black letters) keep their own light: the letters never change size.
- THE KEY. Drawn 32 px tall at NORMAL (--u-key), the words in the label face at --u-t1/--u-t2, a hairline frame, no fat amber slab:
  THE ONE THING TO DO keeps the amber, every other key is a dark key with a thin white frame (the OSD's own). The press reaches 44 round it
  (a see-through ring, ::after), so a thumb never misses. The close X is a 28 px corner mark, not a 44 px tile.
- THE BAR. One thin strip at the top, under the notch (the safe area is the bar's padding, rule 542): the six counts, FOLLOWERS, and the
  clock that ALWAYS fits: the clock's box never shrinks (it is measured first), and when the numbers grow (21,310 batteries, 4,061
  followers, his own screenshot of 12/7 with 01:3 cut off) the bar steps down by itself: the sun dial goes, then the gaps close, then the
  pictures a size smaller, then the big numbers in thousands (21.3K) with the whole number on a held finger. At every UI SIZE, upright and
  on its side.
- EVERY UI SIZE FITS. SMALL, NORMAL, LARGE and LARGEST: nothing cut off, nothing over anything, nothing in the notch, at 390 x 844
  upright with the island's safe area and 844 x 390 on its side.
- NOTHING OLD. Words that taught a screen that has since changed come off the glass and out of the code: the lines that explain how to
  press ('Tap a price to see it. Tap it twice to buy or sell.'), the leftovers of rounds that moved on (section 5 lists each one found).

## 5. THE SWEEP, MEASURED BEFORE (main 5e59cdfd3; tools/bohemia_ui_sixteen_sweep.js, his iPhone upright 390 x 844 with the island's
## safe area 59 top / 34 foot, and on its side 844 x 390, at SMALL, NORMAL, LARGE, LARGEST; plus tools/bohemia_ui_lead_walk.js)
EVERYTHING WRONG, SCREEN BY SCREEN (his words: cut off, overlaps, fat buttons, panels over the world, old words, screens unlike the rest):
- THE BAR (map, town, camp, the fight's top): his own screenshot of 12/7 (records/paolo_screens/BOHEMIA_PAOLO_THE_TOP_BAR_IS_A_VHS_TAPE_12_7_26.png):
  21310 batteries, 4061 followers, DAY 34: the clock's '01:39' cut at the '9' (the six, FOLLOWERS and the clock wider than the pane;
  nothing stepped down). The bar 60 tall with a 13 px foot; the counts on a tray inside a board: two boxes for one strip of numbers.
- THE TOWN'S SHEETS: every board the tape's OPAQUE black (#0f1013-#1a1b20) over the town; every printed row (a job, a stall line, an
  errand, a hire's eight) bone paper, the brightest box on the glass; the close X a 44 tile; the hall's BEST / BEST FOR THE PRICE two
  44-tall slabs (one amber); the smith's 'Buy it' 182 x 44; the lot's 'Search the lot' a 370 x 44 slab. CUT: the hall cuts its men
  at the foot at every size (10 words at SMALL upright, 33 at LARGEST: Esteban, his ceiling, his rifle, his trait), on its side the
  last row (Rogelio, Esteban) runs past the glass. OFF: the hall's last row and the board's 'They show on your map.' inside the home
  bar's safe area (the sheets did not pad for it). OLD WORDS: 'Tap a price to see it. Tap it twice to buy or sell.' (the stall) and
  'Tap a piece to see it on your men. Tap it twice to buy it.' (the smith, the dogs): a how-to line on the glass for good, nobody's mouth.
- THE SETTINGS: one opaque card over the whole glass; 41 keys 44 tall (FAT 41 at NORMAL); 'SLIDE UNTIL YOU CAN JUST SEE HIM' wrapped
  four lines deep into the BRIGHT row's foot; the card's SETTINGS title inside the notch's safe area (OFF 2); the phone rows' arrows
  44 bone tiles.
- THE CREW SCREEN: the header 'CLARK COUNTY WORKFORCE OFFICE · SKILLS' cut and drawn over '1 POINT TO SPEND' (CUT 2, OVER 1); the perk
  tree a bright cream plate the width of the glass; DONE a fat amber slab on the phone.
- THE PHONE: its RELATIONS page cuts its words at the foot (NETWORK, REDS, 'never met', NEUTRAL 50: CUT 8 at every size, the page
  taller than the phone's glass); the dock's PLAY and HEAL 50 x 50 tiles.
- THE MAP (sideways): the pack line 'Anarchists came through here just now...' runs past the glass's left in the town's frame.
- NOT MINE THIS ROUND, WRITTEN FOR THE COORDINATOR (rule 607(c)): the fight's board was not walked (FIGHT SCREEN FOURTEEN); the map's
  labels and marks (WORLD THIRTY-TWO); the warm fight page's 'LOADING THE GROUND' sits 11,800 px off the glass while a town is open
  (harmless, measured only because the sweep reads every frame).
THE COUNTS (the gate's R3 sample: the town, every building, the settings; SMALL and LARGEST; upright and on its side; a list that MOVES, the hall's men by rule 558, is not cut where it runs on below), BEFORE on the
same sample: cut 119, off 43, over 0, FAT 41 on the settings alone and every town key; AFTER BUILD 12/12e: cut 118, off 43, over 0,
FAT 0 (R2), the clock fits at 24 looks with the worst numbers planted (R1). Counted honestly (a moving list's rows below its edge are a
finger away, not cut; the first counts read them as cut), on main fed4be101 with this build: cut 47, off 7, over 0, frozen in
gates/BOHEMIA_UI_SIXTEEN_RATCHET.json. The worst left: the smith at LARGEST (13 words cut), the hall at LARGEST (4).

## 6. BUILD 12/12e: THE CLOCK FITS, THE TAPE SEE-THROUGH, THE KEYS SMALL (where the cause lived, rule 495(e))
THE CAUSE: one function draws every surface (kit() in slices/bohemia_ui_materials.js, from THE STANDARD's tokens), so the fix is there:
- THE GHOST (THE STANDARD: --u-tape-ghost, --u-ghost-a .40, --u-tape-ghost-bar, --u-tape-slip, --u-tape-keyghost, --u-osd-halo): every
  board_plain the kit dresses (the map's bar, a town's sheet, the settings, the crew screen's card, the notes, .u-panel) is the
  see-through tape now; 'board' (the fight's own bar) is FIGHT SCREEN's and was left. The words on it wear the camera's edge and a
  soft dark halo; the one talking has a caption's band under his lines.
- THE PAPER IS A SLIP: every printed row of a town's sheet (#sheet .act, the hall's .u-row.u-pick and each hire's eight) turned like a
  negative (invert, hue turned back half a circle), its paper a light see-through so it lands a dark see-through slip; faces, icons
  and the blood turned back so they keep their colours. One rule, no ink rewritten (a hundred inks live in those rows).
- THE KEY (--u-key 32, --u-key-s 26, the press a see-through ::after ring to 44): the town's close (a 28 mark), the hall's sort, a
  shop's buy and to-the-stash keys, the settings' keys, their level bars (26) and the phone rows' arrows; the kit's 'tin' (bone) on
  those is the dark key with a thin white frame, the one thing to do stays amber.
- THE BAR (TOPBAR_CSS stays; the sweep's layer over it): the tray gone (the counts the camera's white on the picture), the pane 34 tall,
  its foot 6; tbFit() measures the pane whenever its words change length, the glass or the UI size changes, and steps down while the
  clock would run past it: (1) the sun's dial goes, (2) the gaps close, (3) the pictures a size smaller, (4) the figures a size
  smaller, (5) the pane's margins in and FOLLOWERS by its number alone. The clock's box never shrinks.
- THE SAFE AREA: a town's sheet pads for the home bar and the sides; the settings' wrap for the notch and the home bar.
- OLD WORDS GONE FROM THE CODE: the stall's and the smith's how-to lines (S2 holds them out); the calibration's four lines of words (the
  dark figure is the instruction, its words kept as the picture's aria-label).
PICTURES (BEFORE on top, AFTER under, NORMAL): records/target/ui16_sweep_12_12/BUILD_E_PHONE_UPRIGHT.webp (the town, the hall, the board,
the stall, the bar, the smith, the kennel, the lot, the settings), BUILD_E_PHONE_SIDE.webp (on its side).
GATES (rule 13): THE SWEEP (new, gates/ui_sixteen_sweep_gate.js) GREEN, planted R1 red as it must be; ALL THE UI IS A TAPE 43/0 (green on
main too; three legs RE-AIMED to rule 607: the bar's pane may be bare, the planted kit picture outranks the sweep's layer, the ink read
through a turned row and beside each line's end); THE STANDARD 13/3, the same three reds as main (S3 1043 = main's 1043, S3 'one new
module' main's, R4 main's: mine moved phone off 220 -> 200, under 22, short 2 -> 0; S2 and R4's presses RE-AIMED: the button is THE KEY,
a press is the drawing and its ring); SETTINGS IN OUR MATERIALS 9/6, the six main carries (its THUMB leg RE-AIMED to the press; the sun
label 2.99 on main -> 3.9); ONE HUD EVERYWHERE 57/5 = main's 57/5 (a first run on mine missed one leg by timing, the rerun matched);
THE CLOCK UP TOP 22/0; DEMO BUILD 25/0; PAGES PUBLISH 31/0. THE TOP IS ONLY RESOURCES 65/2: its road fight, red the same on main.

## 7. BUILD 12/12f: EVERY SIZE FITS, THE TREE A SLIP, NO OLD WORDS
- THE MEASURE WAS WRONG AT THE LARGER SIZES, MINE (said plainly): the sweep read a zoomed box's client size in its own pixels and its
  words on the glass, so at LARGE and LARGEST it counted the right tenth of every zoomed screen as cut. Fixed (tools/bohemia_ui_sixteen_sweep.js:
  a box's client sizes times its zoom). Counted right, what was really wrong at LARGEST was THE SETTINGS IN THE NOTCH: the card fitted
  itself to the whole height (slices/bohemia_ui_no_scroll.js settingsCard's sized()), so SETTINGS stood under the island and GAME on the
  home bar. Now the card takes what the safe area leaves (the wrap's own padding).
- THE CREW SCREEN: the perk tree (the widest paper left on the glass) is a slip on the ghost, the same turn as the town's rows; on a phone
  its head says the company and the points only (the struck-out office's name was cut and drawn over '1 POINT TO SPEND'); the phone's
  DONE the small amber key (32, pressed by 44); the phone's LEAVE in a town the dark key, not the bone tin.
- OLD WORDS: the board's 'They show on your map.' (Held: N of M stays, drawn as its slabs); S2 holds all three out.
- THE COUNT, every screen of the sample (the town at rest, the hall, the board, the stall, the bar, the smith, the kennel, the lot, the
  settings), SMALL and LARGEST, upright with the island's safe area and on its side: CUT 0, OFF 0, OVER 0, FAT 0, the clock 24/24. The
  ratchet frozen at zero (two of slack for the town's walking people).
- PICTURES: records/target/ui16_sweep_12_12/BUILD_F_PHONE.webp (the crew screen, the settings at LARGEST, the board; BEFORE on top).
- GATES: THE SWEEP GREEN at zero; ALL THE UI IS A TAPE 43/0; THE STANDARD 13/3, the same three as main (S3 1046 on main and on mine);
  SETTINGS IN OUR MATERIALS 9/6, main's six; THE PHONE 258/10, every red the same on main (the fight's strip, RELOAD's size, the settings
  icon's hit test: main 214/10 with its walk not finishing); DEMO BUILD 25/0; PAGES PUBLISH 31/0. RE-AIMED: THE ROSTER AND POSTS LOOK
  (on the quarantine) reads the tree's ink through the turn and its ground as dark.
- FOR THE COORDINATOR (not mine this round, rule 607(c)): the map's band line ('ANARCHISTS CAME THROUGH HERE JUST NOW. A PATROL, AND THEY
  ARE CLOSE.') stands in a dark box mid-glass on the map (WORLD's); the camp opened on HEAL shows DESI's map hint ('Tap anywhere on the
  map and we walk there') over a town picture, a hint in the wrong place (whoever owns the hints); the phone's RELATIONS page words are
  6.5 to 8.5 px (UI LEAD ONE's note, still open; the phone's own pages).
