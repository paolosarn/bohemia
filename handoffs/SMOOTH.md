# SMOOTH (VAMILY rule 662, ask rows 1222 and 1224) -- written only by this lane, newest first

SMOOTH ONE (session_01GKDyuwXRW9RLBomN8kSTH1): 12/15 LATEST -- BUILD 12/15zh - THE HELD MEN MOVE SMOOTH TOO: the fight's pistol and
cover idles never blended in 12/15zf (the pair looked up with its family named twice); fixed, gate leg H1 (red on the old lookup), a
live fight 117 held in-betweens (was 0). 12/15zf LIVE (pages SUCCESS f1133b00a). THE THREE GLASSES recorded from his late save, old way
then new, same screen: the glass changes a second 36 -> 60 upright, 40 -> 60 sideways, 37 -> 50 on the 1920 laptop (a town), 55 -> 57
(a fight); no ghost, no errors (the record's s6 table).

SMOOTH ONE: 12/15 -- BUILD 12/15zf - HIS MEN MOVE SMOOTH, BUILT, NOT YET SEEN BY HIM.
Paolo: 'this game is not fucking smooth and its choppy as fuck', then 'smooth a'. Record (research, design, before and after):
records/BOHEMIA_SMOOTH_ONE_HIS_MEN_MOVE_SMOOTH_12_15_26.md. No VOTE card (rule 580: his ruling built, not a look to choose).
WHAT HE SEES (TAB: RUN; a town, the camp, any fight while his men stand): a standing man no longer jumps from one drawing to the next
four to six times a breath; the last two keys before each new pose are drawn as in-betweens (the two drawn poses mixed, 24 a second,
eased) and the new pose lands on its 120 BPM key as before. His pistol men and men in cover the same, gun with body. Every face's
breath at 24 a second. The camp at rest draws the in-betweens when the phone can afford it.
THE ENGINE: engine/bohemia_idles.js __HIS_MEN_MOVE_SMOOTH__ (between, mixed; frame/gun/activity hand out in-betweens; a page whose
sheets only its own canvas draws, the fight, falls back to page canvases); the table slices/rig_idles/between.json from
tools/bohemia_smooth_one_between.py (681 pairs, 349 blend at 3 art px or under; rerun it when ANIMATION renders new idles or acts);
slices/BOHEMIA_FIGHT.html holdDraw (held idles); slices/bohemia_camp_look.js restSkip (frame-cost aware); engine/bohemia_wound_faces.js.
MEASURED: one man's breath 1.5 -> 12 new pictures a second, biggest one-frame change 323 -> 59 px; cost with the old and new way in
turns, same screen: town 47 vs 44.8 fps (slow frames 27 vs 23), fight 56.3 vs 56.8; in-betweens held under 10 MB.
GATES: HIS MEN MOVE SMOOTH 9/0 since 12/15zh (E1 no pop, H1 the held idles, E2 every pose on its key, E3 no ghost, E4 memory, E5 the film rate, L1 his town; P1 and P2
planted reds). Neighbours: EVERY FACE BREATHES 15/0; EVERY WEAPON SHOWS 8/7 (the same 7 reds on main, MEMORY ONE's note);
THE FIGHT HOLDS WHAT IT DRAWS: G1 THE BUDGET red on main itself (200.7 MB of 200 on main's own code through the overlay; 203.5 on
mine, the same swing), G3 was mine (the per-frame cap counted a frozen frame redrawn twenty times as one) and is fixed.
TOOLS: tools/bohemia_smooth_one_measure.js (every drawImage per frame, held drawings, the glass recorded), tools/bohemia_smooth_one_ab.js
(the cost, old and new in turns), tools/bohemia_smooth_one_strip.js (one man frame by frame), tools/bohemia_smooth_one_recording.js
(+ _crop.py: the glass recorded old then new, the busiest person cropped, animated webp to watch).
NEXT (in order; 12/15zh note: the melee idles live in slices/BOHEMIA_FIGHT.html meleeDraw, which GRIP ONE (ask 1225, weapons in the
hands, two-handed poses) is rebuilding now: one system, one session, so (2) waits until GRIP ONE ships): (1) STEP TWO, the rig's own in-betweens for the fight's walk (10 px between keys), aim, swing, hit (6 to 11) and fall
(44): render the clips on ONES from tools/bohemia_combat_the_fight_wears_the_rig.py render (Blender 4.2 venv), the company's looks
first, the body sheets held by facing (MEMORY ONE's NEXT) so the 200 MB budget holds; (2) the melee idles (rig_melee) through the
table; (3) the fires and lamps (6 a second: camp fireKey, the fight's camp kit, neon, freeway corners) and the march acts; (4) the
map's crowd (the map at rest draws nothing; its idles stand still).
