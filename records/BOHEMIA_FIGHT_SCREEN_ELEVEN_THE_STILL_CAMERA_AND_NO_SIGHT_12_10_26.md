# FIGHT SCREEN ELEVEN: THE FIGHT CAMERA HOLDS STILL, AND HE SEES EVERY ENEMY THE WHOLE FIGHT (12/10/26)

VAMILY rule 588 (Paolo 12/7): 'during combat the camera be moving way too much, bro... I'm not even a big fan of the sight shit,
bro. I feel like you can see everything at all times. I don't like the distance that you can't see enemies. Fuck it, bro, you just
can see them. You don't have to make it convoluted, make it a whole statistic... In Battle Brothers that was annoying and I feel
unnecessary. I respect all the decisions why they made it like that... so starting off, seeing where everyone's at'.
(a) the camera frames the whole fight at the open and holds; it moves only when something happens off the screen, once and
slowly; his drag and pinch always win; Battle Brothers first, then calmer than that; amends 515(e) (the frame of the two front
lines stays the start). (b) no sight in a fight: every enemy drawn from the first frame to the last, no grey dark, no hidden men,
no last-seen marks, no vision number anywhere a player meets it; RULE 157 IS DEAD; an injury that took vision keeps only its other
losses; night is a colour (rule 73). (c) the map keeps its sight. (d) FIGHT SCREEN (a), COMBAT (b); the coordinator handed both to
this lane (FIGHT SCREEN ELEVEN). Rules 556 (research first, this record before the build), 499(h) (Battle Brothers first), 565
(real pictures).

This record is committed BEFORE the build commit that cites it (rule 556(d)). Section 5 is filled in with the after numbers in the
build commit.

## 1. BATTLE BROTHERS FIRST (rule 499(h)): READ, NOT RECALLED, WHERE THE NETWORK ALLOWED

Source: the Legends copy of the game's scripts (github.com/Battle-Brothers-Legends/Legends-public at
a479c3bc82642f15e869ec9c69b177ad24ea4e8b), the vanilla behaviour it carries. The vanilla scripts themselves are not public; the
Legends copy hooks them and its own new behaviours are written the vanilla way.

THE CAMERA
- Every AI act the player can see moves the camera first. Each behaviour's onExecute, on its first pass, calls
  `this.getAgent().adjustCameraToTarget(this.m.TargetTile, delay)` and returns, so the act waits a pass for the camera
  (scripts/ai/tactical/behaviors/legend_ai_corruption.nut, legend_vala_warden_ai_ranged_attack.nut: the vanilla attack pattern).
  So Battle Brothers' fight camera swings to every enemy's move, one after another.
- The game's own options carry the switch that stops that: Gameplay, 'Always Focus AI Movement'. With it off, the camera does not
  re-centre on the AI's moves (found by search: the official forum's thread 'Stuck due to change of angle' says a bug happens only
  when 'Always Focus AI Movement' is turned off, and with it on 'the camera will properly re-adjust itself'; the forum itself is
  closed to this box's network, so the exact menu text is the search result's, not read).
- The player's own camera: keys and wheel; the tactical state's 'camera movement mode' (wasInCameraMovementMode) swallows the click
  that ends a drag so a pan never walks a man (mod_legends/hooks/states/tactical_state.nut computeEntityPath, executeEntityTravel).
  The camera's level follows a man who climbs (`Tactical.getCamera().Level = tile.Level`), the only automatic move on his own turn.
- At the fight's end the camera zooms out on its own (`Tactical.getCamera().zoomTo(2.0, 1.0)`, onBattleEnded).
- The library page (reference/library/battle_brothers/10_UI_AND_FEEL.md): 'The camera is fixed isometric with zoom.'
WHAT MADE IT GOOD: the board never spins or tilts; the player's own pan and zoom are never fought. WHAT PAOLO HATED: the swing to
every move (his 12/7 words). The calmer version is Battle Brothers with 'Always Focus AI Movement' OFF, and then calmer still: no
swing to his own men's turns either.

THE SIGHT
- Battle Brothers' tactical state has a switch for no fog: `this.m.IsFogOfWarVisible`. At the start of every round
  (tactical_state.nut onRound) the engine clears visibility and, when the switch is false,
  `::Tactical.fillVisibility(::Const.Faction.Player, true)`: the whole board visible to the player. At the battle's end it sets the
  switch false and fills visibility the same way (onBattleEnded). So the engine already knows the no-fog fight; the campaign turns
  it on.
- The vision stat (library bb_all/0160_Attributes via our rule 157(c)): 7 base, helmets cut it, traits move it, night -2 unless lit,
  height adds toward lower ground. The AI's behaviours check `isHiddenToPlayer()` and `IsVisibleForPlayer` before they show an act
  or reveal themselves (setDiscovered) (legend_ai_corruption.nut, legend_vala_warden_ai_*.nut).
WHAT MADE IT GOOD (for them): an ambush reads as an ambush. WHAT PAOLO HATED: 'I don't like the distance that you can't see enemies...
you don't have to make it a whole statistic'. Ours: the switch off, both sides, the whole fight.

## 2. OURS, MEASURED BEFORE (main 5ec8b8e59, the real fight page, seed 5, the suburb, AUTO at speed 2)

Tool: tools/bohemia_fight_screen_the_still_camera.js (new), --before a copy of main's fight page.
- THE CAMERA, the cheap laptop (1366 x 768): 28 glides in 9 rounds, every one from the auto-frame (autoFrame, every frame aiming at
  the tightest frame of every man); 9 of the 28 zoomed IN (the lines drawing together), each half a beat to one beat long.
- THE CAMERA, his phone upright (390 x 844, the phone up): 100 glides in 9 rounds; 421 frames with a man off the glass (288 of them
  while a glide was taking him in).
- HIS TOUCH (laptop wheel at round 2): it moved the camera, then the auto-frame took it back at his next man's turn: the camera
  moved on 100 more frames with no new touch of his, and by round 5 it was the auto-frame's again (rule 288(c)'s give-back).
- THE SIGHT: on a day fight on AUTO the grey dark covered up to 105 tiles of the board. At night with his men on the west edge and
  theirs on the east (19 tiles at the most), 0 of 9 men of theirs were seen and 0 drawn; the picture shows the east half empty
  (records/target/fight_screen_eleven_12_10/BEFORE_NIGHT_LAPTOP.webp and BEFORE_NIGHT_PHONE.webp).
- THE WORDS: a roof's line said 'sees {n} farther' (heightSay). The injury card showed a 'SIGHT' chip for an eye wound
  (slices/bohemia_injury_card.js WORD.vision).
- Engine callers of sight: FIGHT.sideSees is read by 60 places (61 with itself) (AUTO's targets, the long click's stop, every skill's list of men
  it may pick, the ring and the corners on the board), FIGHT.shown by 21 more (drawing, sounds, the card).

## 3. THE DESIGN: WHAT HE SEES, MINUTE BY MINUTE

- THE BELL (or the board coming up on AUTO): the camera frames the whole fight, both sides and every man, the two front lines with
  room behind theirs (rule 515(e) stands as the start), as close as that frame allows (rule 288(b)'s open). Every man of theirs is
  on his tile, day or night, behind a house or in the open.
- THEN IT HOLDS. A man's turn, a swing, a shot, a fall, a new round: the picture does not move. The lines close and it does not come
  in. Nothing waits on the camera (its glide never holds a turn).
- SOMETHING OFF THE GLASS: when a man on the field, or a walk about to be played, would stand off the glass, the camera makes ONE
  glide, out only (never closer than it is), over two beats of the song (one second at 120), to the whole fight again with 12% more
  ground, so the next step past it does not ask again. A man running off the board is not chased.
- HIS FINGER: a drag, a pinch, the wheel or the keys take the camera, and it stays exactly where he left it until the fight ends.
  The pinch's far stop already holds the whole board (fitStops: the whole board in the open area, 0.85 of it). The next fight opens
  framed again.
- NO SIGHT: FIGHT.sideSees answers yes for every man, both sides. So the AI hunts with the same eyes he has, the long click is
  stopped only by a hit, the cutter and the needle keep their lurk as a WAIT (they lie still until a man comes within two or they
  strike) but are drawn the whole time, the scout drone's SPOTTED stays a hit bonus. A wall still stops a shot (the line of fire is
  a body in the way). Night costs a shot its aim (rule 73) and never hides a man. The roof's line loses 'sees farther'; an eye
  wound's card loses its SIGHT chip and keeps the rest. vision() stays in the engine DORMANT for a mod (nothing reads it).
- THE OLD WAY is kept behind one switch, window.__CAM_FOLLOWS (the auto-frame of rule 288(b)), for the gate's plant and a mod.

## 4. WHAT IT DOES TO OTHER LANES' WORK (said, not hidden)

- PERKS: the implant SEES THE FLASH did one thing, show a gunman at night through the eye; with no sight that is nothing. Its flash
  mark and its line stay; its new edge is PERKS' to give (the part brings its perk).
- COMBAT: rule 157's gate, WHAT THE CREW CAN'T SEE, goes to the graveyard with a post-mortem. THE FIGHT AS CLOSE AS IT CAN BE (rule
  288's tracking camera; red and quarantined since 11/21, ask row 689) goes with it: its legs 3 (re-fit within a beat), 5 (bigger as
  it draws together) and the touch given back are what rule 588(a) amended. THE NEW ENEMIES leg 9 (the cutter unseen four tiles off)
  and THE PART BRINGS ITS PERK P4e (the flash seen through the eye) are re-aimed to the new rule.
- Gates that read T.vision for a dormant number (THE PC PLAYTEST, THE REBUILT FIGHT PLAYS) still pass on the dormant function; COMBAT
  may retire those legs.

## 5. AFTER (filled in by the build commit)

BUILD 12/10d - THE FIGHT CAMERA HOLDS STILL, EVERY ENEMY IN SIGHT. The same tool, the same fight (seed 5, the suburb, AUTO at speed 2):

| | main before | 12/10d after |
|---|---|---|
| glides in 9 rounds, laptop | 28 (9 coming in) | 2 (both out, two beats each, round 1 as the lines walked past the frame) |
| glides in 9 rounds, phone upright | 100 | 2 (both out, rounds 6 and 7) |
| frames with a man off the glass | laptop 14, phone 421 | laptop 13, phone 18, every one while a glide was taking him in |
| snaps (a move with no glide, no touch) | 0 | 0 |
| his touch at round 2, frames it moved after with no new touch, to round 5 | 100 (given back at his next man's turn) | 0, and still his at round 5 |
| tiles under the dark, most | 105 | 0 |
| frames with a man of theirs not drawn (AUTO, day) | 0 | 0 |
| night, theirs 19 tiles off behind the houses: seen / drawn | 0 / 0 of 9 | 9 / 9 of 9 |
| his farthest pinch: tiles on the glass | laptop 300/300, phone 180/300 | the same (the far stop was not touched) |

BY HAND (seed 7, the street, the laptop): he pinched in to the near stop while setting his line and pressed FIGHT: the bell framed
every man (allFramed true at 0.369) and took his finger's hold off once; on AUTO after it one glide out at round 2 when man c9 walked
past the frame's edge (two beats at speed 2, 500 ms).

THE PICTURES: records/target/FIGHT_SCREEN_ELEVEN_EVERY_ENEMY_IN_SIGHT_12_10.webp (the laptop at night, before above, after below: the
east edge's nine men of theirs, and the turn strip's blanked face shown); records/target/fight_screen_eleven_12_10/ BEFORE_ and AFTER_
for the laptop and the phone, the AUTO fight late and the night.

WHILE HE SETS HIS LINE (before the bell) the lineup keeps its own frame, the old auto-frame with HIS LINE WHOLE (COMBAT FOUR 11/21),
moving only when he or a formation moves his men: the first cut held the camera there too and broke THE FIGHT HIS LINE WHOLE legs 1 to 3
(the frame went past the far stop and lost his line's slide); the still camera now starts at the bell. That gate's leg 4 ('centred
between the lines') is red the same on main (-41.6 points, 515(e)'s room behind them).

SAID, NOT CLAIMED: on his phone upright the farthest pinch shows 180 of the board's 300 tiles at once (12 of 20 columns): the map's
no-black ring (his eleventh votes) holds the far stop on a tall glass. Every man is framed at the open (21 men, allFramed true), and a
pan shows the rest. Widening it means a wider ring of the map drawn round the board (memory, rule 529): NEXT, not done.

GATES: THE FIGHT CAMERA HOLDS STILL (new) green; THE PART BRINGS ITS PERK 17/0 (P4e re-aimed); THE NEW ENEMIES 11/2: THE CUTTER
re-aimed and green; THE FOLD (factions missing old_order) and SIZED TO THE CREW red the same on clean main (that gate is FILED, ask row
683); THE FIGHT HIS LINE WHOLE 5/1 (leg 4 red the same on main); A FAR TILE WALKS AS FAR AS HE CAN 6/0; EVERY ACTION ON THE BEAT 8/0; THE
FORMATION IS KEPT 22/1 (red the same on main, 1 2 4 5 5); GATE REGISTRY 6/1 (main's 50 orphans); DEMO BUILD 25/0; PAGES PUBLISH 31/0;
THE RED DEBT ONLY SHRINKS 4/0 (360 named, 293 left). Retired with post-mortems: WHAT THE CREW
CAN'T SEE, THE FIGHT AS CLOSE AS IT CAN BE.
