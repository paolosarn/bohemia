# SCAVENGE ONE: THE SCAVENGE GAME IS PART OF THE GAME (12/13/26)

VAMILY rule 634(e) and the finds half of 634(c); his screen law 16 (ONE GAME, ONE PHONE); laws 13 to 15 checked.
Ask row 1116. Lane: SCAVENGE ONE (TOWN TWO was split into TOWN THREE and this).

## HIS WORDS (Paolo 12/13, with a screenshot)
records/paolo_screens/BOHEMIA_PAOLO_THE_SCAVENGE_GAME_IS_DISCONNECTED_12_13_26.png:
"Bro, the scavenging minigame is sucking ass too, bro. Look at this. Like, it doesn't have the phone in the correct place.
It looks like it's a different part of the game. When the phone's on the screen, I don't know why we don't incorporate it
more. It's very disheartening to just catch all this slop, disconnected slop, bro."
And earlier (rule 634): "after I'm done, you don't even put the icons of the things that we're scavenging. You just say it
out loud. It's so bad."

## PLAYED FIRST (the demo, a town's lot, 'Search the lot', phone upright 390 x 844 and sideways 844 x 390)
Shots: records/target/scavenge_one/before_upright_01..10 and before_sideways_01..10 (town, the lot's sheet, the opening,
the board, a phrase, each find, leaving, back in town). Script: records/scavenge_one/look.js.

WHAT IS DISCONNECTED, ONE BY ONE, AND THE FIX FOR EACH:

1. THE PHONE LEAVES. In the town the phone stands in its corner; the moment the game opens it slides away (the lot's sheet
   is still 'open' under the game, and the phone steps aside for any open sheet), and the game hangs ITS OWN plate in the
   phone's place: SCAVENGE / HOUSE x2 / GROUND x2 / CAR x2 / LEAVE, in a different box, a different font size, a different
   look. That is the "different part of the game".
   FIX: THE phone (slices/bohemia_phone.js, the one the map, the town and the fight wear) stays in its corner and takes a
   SCAVENGE page, added the way the WHO FIGHTS pick was added (EVENTS ONE, 12/12w): a page of the phone's own glass with its
   own header. The game's plate is deleted, not hidden.

2. THE DARK BAR WITH DOTS. Under the board a dark strip: four dots on the beat, TAP A LIT SPOT, the combo (x5), and while
   a spot plays, a drum machine's row of lamps and its cue. A second panel, its own look.
   FIX: the strip is deleted. The beat's four lamps, the combo, the phrase's row of lamps and the cue move INTO the phone's
   SCAVENGE page; the dial over the man keeps its own four lamps (the beat is still SEEN on the board).

3. THE PHONE DOES NOTHING. Even where a phone could have helped, nothing of the game is on it.
   FIX: the phone RUNS the game. Its rows are the three things on this block (a house, the ground, a car), each with a
   picture of the real thing cut from this very board and how many are left; a tap on a row sends the nearest free man to the
   nearest lit one of that kind (the same as tapping it on the board). While a spot plays, the phone's glass is a pad: a tap
   on it is a beat, judged exactly like a tap on the board (its own time stamp, moved to the game's clock). LEAVE is the
   phone's own leave icon, at the bottom of the page, and the page's back arrow is LEAVE too.

4. THE BOARD SHOWS ITS GRID. A faint black line on every tile edge (the fight bakes it in on purpose so a fighter can count
   two tiles; slices/BOHEMIA_FIGHT.html bakeBoard, rule 37f). In a game with no moves to count it is a grid laid over the
   world. And upright the board stopped short of the glass's foot, a dark band under it.
   FIX: the scavenge page asks the board with no grid (campBoard.grid === false, a one-line opt-in in the fight's bake that
   nothing else passes, so the fight and the camp keep theirs), and the view covers the whole glass (the ground may zoom, the
   man may not: he stays the fight's ~100 point man).
   NOT FIXED HERE, SAID: a template board's block seams (his screenshot's grey wash cut in straight lines) are the fight's
   own ground, the same in the fight; COMBAT TWO owns the ground's blocks. A board laid from the map (every town's lot I
   played) has no such seams.

5. THE CREW STAND IN A COLUMN. They are the fight's deployment line (a column at the board's edge), half of them off the
   glass, and only the men on the glass were kept.
   FIX: the crew GATHER like a crew: on open ground in a loose knot near the lit spots (the open tiles nearest the middle of
   the spots, a man a tile, a little off the tile's middle each), each facing a lit thing or a mate, never a line. The view
   frames the knot and the spots together.

6. THE LIT SPOTS ARE DASHED OUTLINES. A dashed amber box round a roof or a car, a dashed ellipse on the dirt: UI drawn over
   the world (law 13: no placeholder).
   FIX: the spots are REAL THINGS LIT: a torch's pool of warm light falls on the house's front (its own door and wall), on the
   dead car itself, and on a heap of junk on the dirt (the fight's own rubble pieces, slices/fight_ground/cover_rubble_*, the
   junk you dig through); the light beats with the song (brighter on the beat, the compositor's work). A searched spot's light
   goes out and the heap is dug over (drawn lower and darker). No outline, no word.

7. THE FINDS ARE WORDS. A plank on the board says 'DEAD CENTRE · MEDS', a cream chip in the plate says MEDS, and back in
   town YOU says the rest. Nothing he found is ever SHOWN.
   FIX: every find pops out of the thing as ITS ICON (the game's own supply icons, slices/supply_icons/: the same pictures as
   the top bar's counts: meds, a can of food, batteries, tape, rounds), bounces up on the beat with a struck sound, and flies
   into the phone's bag row. At the end THE HAUL lies laid out together, Battle Brothers' loot screen first (the found things in
   slots, one button takes them all: the library's 'the after-combat-report always leads the player to the loot screen'; our
   fight's own spoils screen does the same): on the phone, every find in a well, TAKE IT ALL; on the board the same things
   laid on the ground in front of the crew. TAKE IT ALL sends each one up into the top bar's own count, one a beat, each with a
   sound; then the town pays them and YOU says it (his voice stays, now over things he has seen).

8. KEPT, UNTOUCHED: the rhythm game itself (the dial's bands judge, phrases on the 120 grid, the allowance, the booked
   sounds, the combo felt and never paid), the finds table, one thing or nothing, the four hours once, the town's hand-off.
   Its gate SCAVENGE IS THE RHYTHM stays green (its LEAVE now presses the phone's).

## THE GATE LEG (new)
gates/scavenge_one_part_of_the_game_gate.js: the scavenge page draws no panel of its own (no #plate, no strip, no
dashed spot) and names the shared phone's page; on the bench and on the real demo the phone's SCAVENGE page is up while the
game is, in the phone's one rectangle, with the rows, the beat and LEAVE inside it; every find draws its icon (on the board,
in the phone's bag and in THE HAUL), and the icon is the supply's own picture; the board's grid is off; the crew is not a line.

## OWNERS NOT TOUCHED
TOWN THREE (the place screens' spots, the junk heap you tap, which places allow scavenging), PHONE ONE (the phone's look:
this adds a page the way its pages are added and restyles nothing), COMBAT / COMBAT TWO (the fight's bake: one opt-in
line), and every other lane named in the prompt.

## BUILT (BUILD 12/13k - SCAVENGE IS ON THE PHONE)
Every fix above is in the game; pictures after, the demo at phone size on a camp's junk (rule 634(c): scavenging is camp ground now,
TOWN THREE), upright and sideways: records/target/scavenge_one/after_*; the bench's glass and haul: the gate's --shots.
Checked against records/BOHEMIA_HIS_STANDING_SCREEN_LAWS_12_12_26.md line by line: 1 every press of the game is on the phone (the rows,
LEAVE, TAKE IT ALL; the board's spots are the board); 2 the phone never covers the screen; 3 the phone's own tin and wells, small; 8 the
finds pop as things, the only words on the board are the dial's cue and his timing; 12 dusk and torchlight, struck sounds; 13 no outline,
no box, the junk is the fight's own rubble, the door and the car are the board's own, lit; 14 this record; 15 the phone's page waits empty
(SCAVENGE, the beat at rest, LEAVE greyed) while the game's page loads, nothing stands in; 16 one phone, in its one rectangle, the same as in
the town (measured: the same box, never stepped aside from half a second after the press).
MEASURED: the game's own start after the warm bake 30 ms on the bench (the men's new facings are cut one a frame after the board is up,
never inside a phrase; the rows' pictures 40 ms after). THE LOT IS BAKED WHILE HE READS W1 is red on main too (press to board 1.93 s
on main, 1.97 to 2.55 s here, budget 1 s): the time is spent outside the game's start; routed to PLUMBER.
GATES: THE SCAVENGE GAME IS PART OF THE GAME 12/0 (new, registered; S4 on the demo: Homeless, the phone's row sent a man, medicine found,
up to its own count in the top bar, the camp paid it); SCAVENGE IS THE RHYTHM 41/1 in full (the one red the demo on its side, the shell's
song changed between two reads: the leg alone again 39/0); EVERY BUTTON ON THE PHONE 22/0; SEARCH THE LOT ANSWERS 16/0 on the demo upright
(its A4, A5, A7 word checks were red on main too, now read the town's words as they are; the alpha's saved-game leg S red on main the
same, untouched); THE FOURTEEN EYES FOUND F608 3/0 (lit by its torch now); DEMO BUILD 25/0; PAGES PUBLISH 31/0; TOWN THREE 23/1 (its E4
'the build stamp names it' goes red with any next ship, by design).
FINAL PASS on the pushed base (f028d1932, BUILD 12/13k, after SWEEP ONE's 12/13g and 12/13j moved strip words and the camp's map onto
the phone): THE SCAVENGE GAME IS PART OF THE GAME 12/0; SCAVENGE IS THE RHYTHM 42/0 in full (its song leg now reads both songs in one
instant); EVERY BUTTON ON THE PHONE 22/0; ONE GAME, NO FLOATING STRIP 19/0; THE PHONE 182/0 on its phone walks (its fight legs held
once a walk in two full runs by the map's own hand-over, a timing hold; green on the same code the next run); DEMO BUILD 25/0;
PAGES PUBLISH 31/0. VOTE card scavenge-one-part-of-the-game-12-13.
