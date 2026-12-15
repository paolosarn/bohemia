# SMOOTH ONE: HIS MEN MOVE SMOOTH (12/15/26)

VAMILY rule 662, ask rows 1222 and 1224. Paolo: 'this game is not fucking smooth and its choppy as fuck!!!!!! do you have any
fucking clue???', then, on the fork A smooth / B twelve a second / C keep six: 'smooth a'. Session session_01GKDyuwXRW9RLBomN8kSTH1 (SMOOTH ONE).
TAB: RUN (everywhere a man stands: the fight, a town, the camp).

This record is the research and the design (rule 556), written before the first build commit and cited by it.

## s1. MEASURED FIRST: EVERY CLOCK THAT HOLDS A DRAWING

The ruler: `tools/bohemia_smooth_one_measure.js <profile> <surface> <out> [secs] [--rec]` wraps every `drawImage` in every document
(the shell, the map, the fight, the settlement screen) from his late save (day 52, 44,000 batteries, ten killers), follows each
moving thing frame to frame by its sheet and place, and says how long one drawing is held and whether its place moved every frame.
It also records the glass with the browser's own screencast. (This box has no graphics chip: its frame rate is the box, never the
game. The holds are the game's own clock and do not depend on it.)

BEFORE, phone upright (390 x 844), his late save:

| surface | what moves | one drawing held (median) | longest hold | glass drawn |
|---|---|---|---|---|
| the fight, 23 men on AUTO | men standing, breathing, holding | 586 to 680 ms | 3.7 to 5.1 s | every frame |
| a town | 33 people at their acts | 381 ms | 2.0 s | every frame |
| the camp at night | his men by the fire | 431 ms | 1.4 s | once a key at rest (6 a second) |
| the map at rest | nothing redraws | (a still picture) | | 0 draws in 1.5 s |

And one man's breath alone, the real engine, 60 frames a second of the clock (`tools/bohemia_smooth_one_strip.js`): **1.5 new
pictures a second, and each change flips 323 pixels of his silhouette in one frame** (a pop).

The clocks, in the code (every one that holds a drawing):

| clock | where | keys a second | what it is |
|---|---|---|---|
| the idles and acts | engine/bohemia_idles.js `at`, `townAt` (3 keys a beat) | 6, each pose held 1 to 8 keys | every standing man in the fight, every town person, the camp, the aftermath, the map crowd |
| the fight's body | slices/BOHEMIA_FIGHT.html `poseOf` (fight_rig: walk 6 a beat, aim, swing 3 over the blow, hit 2, fall 3 a beat) | walk 12, the rest 6 | the walk, the blow, the fall |
| the fight's held and melee idles | `holdIdle` (rig_hold), `meleeDraw` (rig_melee), 3 a beat | 6 | a man with a pistol or in cover, a man with a club |
| the reload | `holdReload`, 3 a beat, 4 keys | 6 | his hands on the gun |
| the crawl | engine/bohemia_crawl.js, 3 a beat | 6 | a struck-down man dragging himself; his slide is tied to the drawing |
| the fires and lights | slices/bohemia_camp_look.js `fireKey`, the fight's camp kit, slices/bohemia_neon_pieces.js, slices/bohemia_freeway_corners.js | 6 | flames, neon flicker, hazard lamps |
| the lash, the ripple, the cell vest | slices/BOHEMIA_FIGHT.html | 6 to 12 | the whip's cord, a splash, a vest's light |
| the faces' breath | engine/bohemia_wound_faces.js `KEY_MS` setInterval | 6, the breath rounded to half a pixel | every talking face |
| the march acts | engine/bohemia_march_acts.js | 6 | a man mending as the party walks the map |
| the camp at rest | slices/bohemia_camp_look.js `restSkip` | the whole camp drawn 6 times a second | |
| the old street body | slices/BOHEMIA_ALPHA_0_9.html `POSEHOLD` 12 keys a bar | 6 | the dead walk's body (9/28), not on his surfaces |

What already moves every frame (rule 662(a) already holds): a man's place in the fight (`walkAt` on the frame's own clock, eased),
the fight's camera, the knock and the lunge (`knockOf`), the run off the board, the map's party and every roaming party's glide
(`cityGlideAt`, `partyGlidePos`, drawn every animation frame while anything glides). On this box one whole map draw takes 176 ms, so
the recording here shows the map stepping; that is the box (no graphics chip), and SPEED ONE's (ask row 1221), not a clock.

## s2. THE RESEARCH: HOW GAMES BUILT FROM 3-D RENDERS GET SMOOTH

- **Film's own rule.** At 24 frames a second animators draw 'on ones' (24 drawings a second) for fast action and 'on twos' (12) for
  slow; 'twos are too slow to convey a quick movement' and a fast move goes back to ones (Disney's Snow White: mostly twos, ones to
  accent fast moves). Ours was on FOURS (6 a second): below what any film uses for motion. Sources: Wikipedia, Frame rate; iD Tech,
  'What does animating on ones, twos and threes mean'.
- **Pre-rendered 3-D sprites (the studios that did what our rig does).** Dead Cells models and animates every character in 3-D and
  renders EVERY FRAME of it into a small pixel sprite: the frame costs a render, not a drawing, so they could afford many ('a
  pipeline that could give us great looking pixel art, without having to hand draw each and every retake', Thomas Vasseur). Diablo
  II played its pre-rendered sprites at its 25 frames a second; its remaster kept the 25 a second timing and drew at 60. Donkey Kong
  Country (the first famous pre-rendered game) likewise. THE LESSON: when the pictures come from a rig, more drawings are cheap to
  MAKE; the cost is MEMORY, and the studios kept it by drawing only what the screen needs.
- **Battle Brothers (the reference for the company and the map, rule 9/24).** Its men are layered still pictures (body, head,
  armour, helmet) and every motion is a transform played at the screen's own rate: the slide between tiles, the lunge, the recoil,
  the fall's tip. It has no drawn walk at all and still reads smooth, because nothing on the glass is a held drawing that pops.
  (Observed from the game; not a developer's source.)
- **Where blending is honest (the finding that proves the easy answer wrong, measured against our repo).** A cross-dissolve between
  two drawings reads as motion only while the body moves a little between them; past that it reads as two bodies. MEASURED on our
  own sheets (`tools/bohemia_smooth_one_between.py`, the 95th percentile of how far every pixel of one silhouette has to travel to
  reach the other):
  - the fight's body keys: the walk **10 px** between two drawn keys, the swing **11**, the hit 8, the aim 6, the fall **44** (a 98 px
    man): a blend there is a ghost. THOSE NEED IN-BETWEENS RENDERED FROM THE RIG.
  - the idles and acts: a breath **1.2 to 2.6 px**, a look 1.4, a sip 2.6; a roll 6.4, a stretch 26. 335 of 657 pose pairs (81
    bodies sampled) move 3 px or less: those blend honestly. 3 art px is three percent of the man and nine device pixels on his
    phone, the size of a breath.

## s3. THE DESIGN (what he sees)

1. **Nothing pops.** Where two drawn poses are close, the last two keys before the next pose lands are drawn as in-betweens: the
   two poses mixed (the exact linear mix, premultiplied: the first laid at 1 - t, the second added at t), a new in-between every
   1/24 s (the film rate), eased in and out. The next pose still LANDS ON ITS KEY, on the 120 BPM grid: the rhythm is kept, only the
   pop is gone (rule 662(b)). A man breathing now leans from one leg to the other instead of jumping. Strip:
   records/target/smooth_one/strip_breath_before_after.png (top: before, bottom: after, every third frame at his phone's pixels).
2. **Everywhere the idles are drawn, at once**: the change is inside the one engine every screen draws its standing people from
   (engine/bohemia_idles.js `frame`, `gun`, `activity`), so the fight's standing men and their guns, every town person at his act,
   the camp's people and the aftermath get it with no screen of their own changed.
3. **A screen that only redraws on a change draws every in-between**: the camp at rest drew once a key; while anyone by the fire is
   between two poses it now draws at each in-between (24 a second), else once a key as before.
4. **What does NOT blend keeps its key** (a pair over 3 px: the stretch, the roll, the shake, the fight's walk and blow and fall):
   no ghost is ever drawn.
5. **The claymation stays in the look** (rule 662(c)): the models, the one hard light, the texture, the analog pass are untouched;
   an in-between is made of the two drawn poses' own pixels.

## s4. THE BUDGET (rule 662(d), rules 400 and 529, MEMORY ONE)

- No sheet is bigger and none more is loaded. An in-between is a small canvas the size of the two cells' box (about 80 x 130 px, 40
  KB), made once and kept by what it shows in a cache held under 10 MB (`BohemiaIdles.smooth()` says made, hit, dropped, MB); a
  screen that lets its sheets go lets its in-betweens go with them.
- The fight keeps a man in his own small canvas and repaints it only when his picture changes (`__A_MAN_IS_DRAWN_ONCE__`): a man
  mid in-between is repainted at 24 a second instead of 6 for those two keys; measured before and after in s6.

## s5. STEP TWO (next, the rig's own in-betweens)

The fight's walk, aim, swing, hit and fall move 6 to 44 px between drawn keys: only drawings rendered from the same rig make them
smooth. The plan, with numbers: render the fight clips on ONES at 120 BPM (walk 12 keys a beat for 24 a second; aim, swing and hit
6 over the blow; fall 6 a beat) from `tools/bohemia_combat_the_fight_wears_the_rig.py render` (DIRECTION's master rig, the same
camera, sun and colours), the company's own looks first (the player, the twelve cast). A body sheet goes from 25 to 46 columns; it
is held BY FACING the way MEMORY ONE holds the idle, held and melee sheets (only the facings a man is drawn in are unpacked), so
the decoded weight on the glass stays inside the 200 MB budget. Then the held (rig_hold) and melee (rig_melee) idles through the
same table (the held idles are DONE in this build, s6), the melee idles, the fires (6 a second), the march acts.

## s6. AFTER: WHAT SHIPPED IN BUILD 12/15x AND WHAT IT MEASURED

BUILT (the files): engine/bohemia_idles.js `__HIS_MEN_MOVE_SMOOTH__` (between, mixed, the table loader; frame, gun and activity hand
out the in-betweens), slices/rig_idles/between.json (the table: 681 pose pairs measured over 98 bodies, 349 blend, 332 keep their
key), slices/BOHEMIA_FIGHT.html holdDraw (the pistol at rest and the three cover holds, his body and his gun between the same two
keys), slices/bohemia_camp_look.js restSkip (the camp at rest draws each in-between when a drawn frame fits the glass's frame, every
other one when it fits two, once a key on a slow phone), engine/bohemia_wound_faces.js (every face's breath at 24 a second, to an
eighth of a pixel; the blink, the eyes and the wince still on the keys).

MEASURED (the real engine, one man's breath, 60 frames a second of the clock; gates/his_men_move_smooth_gate.js E1, P1):
**before 1.5 new pictures a second, each change a 323-pixel pop; after 12 a second, the biggest one-frame change 59 pixels**; 24
in-betweens a second while he moves between two poses (E5); every pose still lands on its key of the 120 BPM grid, 18 of 18 changes
(E2); no pair over 3 px ever blended in 7,425 in-betweens over 13 men and 30 s (E3).

THE COST, measured in one session with the old way and the new in turns (tools/bohemia_smooth_one_ab.js, phone upright, his late
save; this box has no graphics chip, so read the difference, not the number):
- a town, 33 people at their acts, warmed: old way 47 frames a second (median of 4 turns), new 44.8; frames over 33 ms 27 against 23
  (inside the box's own swing). FIRST TRY COST MORE (49 against 45, 14 against 20 slow frames): every in-between was a new page
  element; now it is an off-screen canvas, and no frame makes more than six new ones (a man asked past six gets his in-between a frame
  later, never a slow frame). The in-betweens held: 10 MB at the most (the cap), about 150 made a second, the rest from the cache.
- a fight, his men waiting for his order, warmed: old 56.3, new 56.8 frames a second, one frame over 33 ms each way; 753 of 899
  in-betweens from the cache.
- twelve faces breathing at 24 a second: frame time as with none (EVERY FACE BREATHES E6, 15/0).
- FOUND AND FIXED ON THE WAY: the fight's packed and held sheets are drawn only by the fight's own canvas drawing, which an off-screen
  canvas does not use; the first off-screen in-between threw in the fight and none were made. A page where that happens now makes
  its in-betweens on page canvases from then on (measured in a live fight: 96 made in 3 s, 0 failed).

LIVE (gates/his_men_move_smooth_gate.js L1): his late save, a town opened: 300 in-betweens made in 3 s, 4.6 MB held.

THE THREE GLASSES (screen law 17), his late save, the glass recorded by the browser itself with the old way and then the new, the
same screen seconds apart (tools/bohemia_smooth_one_recording.js; this box has no graphics chip):
| glass | screen | glass changes a second, old way | new way | in-betweens made | errors |
|---|---|---|---|---|---|
| phone upright 390 x 844 | a town | 36.3 | 60 | 1,126 | none |
| phone sideways 844 x 390 | a town | 39.8 | 59.8 | 2,105 | none |
| laptop 1920 x 1080 | a town | 37 | 50.1 | 2,246 | none |
| phone upright | a fight, his men waiting | 55.5 | 57.5 | 1,016 | none |
Looked at frame by frame (the busiest person cropped, top old, bottom new): no ghost, no see-through body; the faint walkers in both
rows are the town's own.

FOUND BY THE RECORDING AND FIXED (BUILD 12/15zh): the fight's held idles (the pistol at rest, the cover holds) never blended in 12/15zf:
the table's pair was looked up with its family's name twice ('hold:CoverBare:0>hold:CoverBare:1'). Fixed; the gate's new leg H1 is red
on the old lookup and green on the fix; a live fight: 117 held in-betweens in a few seconds (was 0).

NOT YET (named, the next round's): the fight's walk, blow and fall (s5, the rig's own in-betweens), the melee idles (rig_melee),
the fires and lamps (6 a second), the march acts, the map's crowd (the map at rest draws nothing, so its idles stand still).
