# FIGHT SCREEN 7 -- THE KEYS, THE CAMERA, THE SHAKE (12/5/26)

BUILD 12/5s - THE KEYS, THE CAMERA, THE SHAKE. VAMILY rule 515 (c), (e), (a), Paolo 12/5 playing Battle Brothers' fight, NOTE 14 in
records/BOHEMIA_PAOLO_PLAYS_BATTLE_BROTHERS_FROM_THE_TOP_11_30_26.md. Rules 480, 482, 495, 499(h), 145, 512 held.

## HIS WORDS
'cycling through the combat is really annoying in my game because when I play on the laptop on my shit, I can press spacebar, I can
press R to end the round once everyone I wanted to do anything. So that's the first thing, and we gotta find a way to do that on
phone.' / 'I don't care about the camera being on the backline, people. The camera can just focus on the main battle part... you
don't give a lot of back room to behind the enemy's lines to the right side.' / 'The screen doesn't shake a little bit.'

## 1. THE KEYS (rule 515(c))
MEASURED FIRST on the demo, a laptop (1366 x 768), a road fight, the focus on the game's page (where a tap on the phone leaves it):
space waited the man, R twice ended the round, Enter ended the turn: Battle Brothers' keys were already in (COMBAT 10/24 keyPress;
UI's __BATTLE_BROTHERS_KEYS__ hands a key from the shell into the fight). MISSING: Tab did nothing in the fight (the browser walked
the focus); END ROUND was a key only, no button anywhere; the phone had END TURN (the big button) and WAIT, no END ROUND.
BUILT (slices/BOHEMIA_FIGHT.html, slices/bohemia_phone.js):
- endRound(via): ONE door for R, the fight's own bar's new END ROUND (#bround) and the phone's. The first press asks once ('End the
  round? ... Press R again.' or '... Tap again.'), a second press of any of them while it stands ends the round (roundSkip). The
  button is lit while it asks; on the phone it says AGAIN?.
- Tab / Shift+Tab: tabMan(by). Battle Brothers' Tab is its character screen's (the next brother; A the one before). In the fight his
  sheet opens on the next of his men (fighters, never the camp) in the round's order and the camera goes to him (camOn, which Shift
  uses too); on the lineup it picks the next man to place. It only looks; the turn stays the fight's. Esc now shuts the sheet too.
- sheetUp(): the sheet lies as a grid ('block' never matched it; the phone's P.peek had the same slip, fixed).
- THE PHONE: under END TURN one row of five, WAIT, END ROUND (a new icon, app_round: two runs forward into a red stop, rendered
  through the rig by tools/bohemia_ui2_phone_apps.py like every phone icon), RETREAT, AUTO and the speed; the icons 25 -> 21 points,
  the speed's tin 25 -> 15.4 (4 x 21 + 15.4 leaves the same 0.65 gaps the reach's 0.33 a side meets), the reach taller to fill the
  row. TRIED FIRST: the speed in the apps' row between CREW and SETTINGS; F527 (A FINGER'S REACH) caught it: there the speed was the
  only press near the sixth ability's foot and the browser's own touch snapping gave it a finger meant for the well.
- HIS FACE ON THE CARD (found on the way, the man's card is this lane's): RAUL's card was an empty frame all fight on the demo. The card
  was painted at the first frame, before his face strip had arrived, and its key (man, nerve, blood) never changed after. faceCell(v)
  is now the one place a man's face is found (drawPortrait reads it) and the card's key carries whether the strip has arrived.
GATE: THE FIGHT'S KEYS AND THE PHONE'S THREE 12/0 (gates/the_fight_keys_gate.js; tools/bohemia_fight_screen_the_keys.js): K1 space,
K2 Tab, K3 Esc, K4 R, K5 Enter on a laptop; P1 the phone's three, P2 END ROUND by a finger, P3 WAIT, P4 END TURN, P5 his face lit
(0.63, was 0.31); planted (Tab unbound, the round never asks, the face never redrawn, no END ROUND) red.
THE PHONE gate's command row now reads go, wait, round, flee, auto, speed.

## 2. THE CAMERA (rule 515(e))
MEASURED BEFORE (the fight page, a phone upright, six of his and three of his camp from the camp's own book against a road crew): the
frame held the camp behind his line (all three whole) and left 0.69 of a tile behind their rearmost man; on the laptop 2.34 (the wide
glass gave it, not the frame).
BUILT: campInFight(v): a camp follower is framed only while a man of theirs stands within camp_in_fight_tiles of him (the caravan being
hit is the fight). roomBehindThem(): the frame keeps room_behind_them_tiles of ground past their rearmost man, on their side of his line.
Both in ours.the_camera_on_the_fight (2 and 2, drafts for TUNING). fitBoth and everything that frames (the open, each round, follow,
keepAll) read it; a camp man acting off the glass never pulls the camera.
NOW: phone 2.71 tiles behind them, the camp off the glass, every fighter whole (zoom 0.223 against 0.235: the room costs a little on
the narrow glass); laptop 4.09 tiles. A man of theirs beside the camp: that camp man framed whole.
GATE: THE CAMERA ON THE MAIN FIGHT 6/0 (gates/the_camera_on_the_fight_gate.js; tools/bohemia_fight_screen_the_camera.js); planted (the
old frame, window.__CAM_FRAMES_THE_CAMP) C2 and C3 red.

## 3. THE SHAKE (rule 515(a), this lane's part: the shake and its switch)
MEASURED BEFORE (the fight page, a laptop, four of his on AUTO for 25 s): COMBAT's punch kick moved the glass on 14 stretches, ten of
them 1 to 3 points for 50 ms, along the blow only. Nothing reads as a shake. And every jolting frame was drawn from scratch: the jolt
was laid into every drawn position, so every cached layer keyed on it (twelve a side at the far stop at 4x: 145 ms a frame against 48
still, a pan 163).
BUILT:
- shakeAt(land, sev, B): every landed blow he sees (punchLand, the punch's own severity) also shakes the glass every way, light_px for a
  scratch up to heavy_px for a blow that drops a man, for light_beats to heavy_beats, stepped through steps (a tape losing its lock),
  dying away, the whole jolt (kick and shake) never past cap_px, all at a 500-point glass scaled by its short side
  (ours.the_hit_shakes). COMBAT's hit event (COMBAT TEN) shakes through the same door.
- THE WEAPON'S WEIGHT (ARMORY 6's hits_as, landed the same hour, its note on this handoff): shakeAt reads what struck (hitKind: the piece,
  then its row) and a kind ours.weapon_kinds calls 'big' (the heavy two-handers, the belt-fed, the rockets) shakes at least as a blow of
  big_floor (0.7). The same 3-health blow: his longsword 6.5 points for 170 ms, an axe 4.1 for 107.
- THE GLASS MOVES, THE PICTURE IS NOT DRAWN AGAIN: the jolt now slides the canvas on the compositor (glassJolt, the CSS translate),
  sx/sy no longer carry it, the three cache keys dropped it; taps still read through the slid canvas (wx, wy). The tags over the men
  stay put (the HUD holds still). window.__KICK_REDRAWS is the old way.
- THE SWITCH: the settings card's SHAKE row (ON / OFF), saved with the others; LESS motion says OFF too. The fight asks
  BOHEMIA_SETTINGS.shake() (or the saved settings on the bench) once a second; off, the glass never moves for a blow (the shake, the
  kick, the fall's thud).
NOW: a scratch 2.5 to 4.8 points for 124 ms, a killing blow 4 to 7.7 points for 200 ms, the longest jolt 366 ms, the peak 7.2 points on
a phone and 14 on a laptop; SHAKE off: 0 of 1,484 frames moved; a shaking frame drawn in 59 ms against 58 still (the old way 142).
GATE: THE HIT SHAKES THE GLASS 8/0 (gates/the_hit_shakes_gate.js; tools/bohemia_fight_screen_the_shake.js, parts fight, off, card,
bench, clip); planted (shakeAt lays nothing) S1 and S2 red.

## 4. HOW MUCH BLOOD SHOWS, ON HIS PHONE (FIGHT SCREEN 6's NEXT; tools/bohemia_fight_screen_the_blood_on_his_phone.js)
The demo on a phone upright, a road crew, the fight's own zoom: 0.223, a man 49 points tall. Every man set whole, bloodied (40%),
soaked (20%), the blood-red device pixels in his box against himself whole: bloodied 310 to 626 (1.7 to 3.5% of his box), soaked
1,026 to 1,601 (5.7 to 8.9%). A soaked man reads red at a glance; a bloodied one is light at this zoom.
THE GROUND, AUTO at 2x to the end (22 s, three down): blood on 0.01% of the glass at 4 s, 0.11% at 8 s, 0.15% at 17 s, 0.22% at the end
(the men masked out). The drops are one or two of the board's cells at 0.22 to 0.41 and the pools read as specks: FOR COMBAT TEN (rule
145 is COMBAT's: ours.gore, goreHit, the pools), not changed here while COMBAT TEN builds the hit event.

## FOR THE NEXT LANES
- COMBAT TEN: shake through shakeAt(land, sev, B) from your hit event if you move the moment a blow lands; the glass's jolt is the
  compositor's now (glassJolt), never sx/sy. The ground blood on his phone is specks (section 4).
- SOUNDS FIVE: the shake lands on the blow's own land time (the punch's), so a hit sound booked on that moment lands with it.
- UI: the settings card has SHAKE under MOTION (BOHEMIA_SETTINGS.shake, setShake); one row, the same tin button.

[bb Battle Brothers' fight keys are space or End to wait, Enter or F to end the turn, R to end the round, its character screen's Tab the
next brother; ours are the same on a laptop and three buttons on the phone]
[analog horror: a blow knocks the tape off its lock for a moment, and the picture jumps]
