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

## 5. THE SWEEP, MEASURED BEFORE (main 5e59cdfd3; tools/bohemia_ui_sixteen_sweep.js; pictures records/target/ui16_sweep_12_12/)
(filled in below by the build commits, with the before and after counts)
