# TOWN ONE: NOBODY ASKS 'WHO ARE YOU?', AND SCAVENGE IS IN SIGHT (12/12/26)

VAMILY rules 627 and 629. BUILD 12/12zc. Tab: RUN (any town, any camp). Gate: TOWN ONE (gates/town_one_gate.js); ASK THE CROWD re-aimed.

Paolo 12/12: "we can get rid of the mechanic of asking people who they are. You know, obviously we don't know anyone's names. So I
don't want to just like instantly like, you know who the fuck everyone is. But yeah, like, so fucking annoying. I don't know how much
data that's taking up playing it live, trying to track who you said hi to and who you asked their name, but like that shit is so
retarded. And also we had a mini game where it was the Deadshot dial, and you can go scavenging for supplies and shit. What's up with
that?"

## RULE 627: NOBODY ASKS

Before: a tap on somebody in a town's crowd opened SOMEBODY ON THE STREET with a 'Who are you?' button; pressing it wrote the name
into a list on the phone (localStorage bohemia.met.v1, one row per place and spot), told the game (a 'met' post) and the game's save
could hand the list back on every open.

After (slices/BOHEMIA_SETTLEMENT_SCREEN.html, __NOBODY_ASKS__):
- The button, askCrowd, the list (METKEY, metRec, metSave, S.met), the 'met' post and the save hand-back are deleted. The old key is
  swept off the phone on load.
- A stranger reads as what he is, by what he wears (CROWD_IS, draft:true): THE COOK (apron), A SCRAPPER (bare arms), A HAULER, A
  DRIFTER, A FIELD HAND, A RUNNER, A MECHANIC, A TRADER, A WANDERER, A TRAVELLER, A MAN WITH NO HOME, ONE OF THE <FACTION>, else A MAN
  ON THE STREET.
- A tap and he talks at once. About one line in three (seeded by the place, his spot and the day) he says his name in it, unasked
  ("Name's Ruben Ortiz. I'm out here most days, by the stall, if you need something."), the same one roll as before
  (engine/bohemia_names.js, keyed by the place and spot, reading as his face). From then he wears it: p.told, on the person, and
  nowhere else. Hire, deal and job names were already the people's own (the post's men, the keepers).
- Measured sideways (records/target/town_one/MEASURE_after_side.json): the tap opened A MAN ON THE STREET talking at once, no button
  under him, nothing in the phone's storage.

FOUND, NOT TOUCHED (CITY ONE's file): slices/BOHEMIA_CITY_WORLD.html still loads two old lists of who you met and know
(localStorage boh.city.met and boh.city.known, CT_MET and KNOWN, the 8/3 city talk of the walked city, dead since 9/28). They are the
same kind of tracking he hates. Routed to CITY ONE.

## RULE 629: SCAVENGE IS EASY TO FIND

(a) MEASURED BY PLAY before (records/target/town_one/MEASURE_before.json, tools/bohemia_town_one_measure.js, phone upright 390 x 844):
all 26 places carry the lot (the scavenge door; the Dead Shot Dial game behind 'Search the lot'), every lot had 6 things, but the lot
hung no sign: it named itself SCAVENGE only under a finger already on it, so a player who did not know never found it. The camp had
no lot at all (the code for a camp's own block lot was there, keyed by the block, but no door). Upright, 18 of 26 lots sit off the
glass at the fit (the town pictures are wider than an upright phone).

(b) After (__SCAVENGE_IN_SIGHT__):
- The lot hangs its own plate like the post and the bar: one hand-painted word, SCAVENGE, flickering on the beat with the same
  dropout. With nothing left it says PICKED CLEAN, dim and unlit (the one short line). The dead of a fight still count as something
  to search. Rule 629 is newer than rule 133's 'no words on the picture', so this one plate carries a word.
- A plate wholly off the glass is pinned at that edge at its own height, kept off the phone, with an arrow to the lot; a tap on it pans
  to the lot and opens its sheet.
- The camp gets a lot: a patch of open ground beside the supplies (else the cart, else the tent), the first of five sides that lies on
  no other piece, inside the picture and off the walk's blocks (rule 444(b): nothing of the camp on a building). Its plate stands on a
  pole. Its sheet is the town's lot sheet; the game plays the camp's own block (scavAsk already read S.place.block).
- Measured after: SCAVENGE on the glass at 26 of 26 places and the camp, upright and sideways.

(c) PLAYED END TO END at phone size upright (tools/bohemia_town_one_play.js, records/target/town_one/PLAY.json): HENDERSON (from the
edge plate) and the camp: plate, sheet, 'Search the lot', the game on the block's board, all six spots tapped on the beat, the game
over, YOU says what came back, the lot 6 -> 0, exactly what was paid, no page error. Nothing broke.

## THE STANDING SCREEN LAWS, CHECKED (records/BOHEMIA_HIS_STANDING_SCREEN_LAWS_12_12_26.md)
1. Every button on the phone: nothing new floats; the plate is the lot's sign, a part of the town's building (pressed outside the
   phone like any building). 'Who are you?' is gone, one less button.
2. The phone never covered: the edge plate is moved off the phone's rect.
3. Small, clean, one VHS look: the plate is the size of the post's and the bar's (about 77 x 62 on an upright phone), the same dark
   plate and flicker.
4. The map says less: not touched.
6. No shutters, no red X: none.
8. Nothing pops up; text comes from a mouth: the stranger's line from his face, YOU's line from YOU's face.
10. Every screen opens out of the phone: unchanged.
12. Analog horror: the plate's tube drops out on the beat; picked clean, the tube is off.

[bb settlements] Battle Brothers names a settlement's buildings on their own art and never asks a townsperson's name: the people you
deal with have names, the street does not. Our stranger reads as his trade and names himself only when he says it.
[ah plate] The SCAVENGE plate is a flickering tube on a dark board that drops out now and then; picked clean, it is a dead tube.

## ROUTED
- CITY ONE: boh.city.met and boh.city.known in slices/BOHEMIA_CITY_WORLD.html (the dead walk's met lists).
- DIRECTION: the plate's lettering is draft (BohemiaCasing on the dark plate), to golden when it reviews town signs.

## FOUND BY PLAY AFTER THE FIRST CUT, FIXED THE SAME ROUND
- THE PLATE STOLE TWO DOORS: tapping every other door where the screen puts it (26 places, both shapes, 396 taps), 2 opened the lot
  (the Church's hall upright, Indian Springs' clinic sideways): the tier pictures' plates were placed with no thought for the other
  buildings, and the edge plate sat over a door near the edge. Now the lot's plate keeps off every other door in every picture, the
  edge plate slides along the edge to a clear place (or stays over the lot itself), and a tap on the plate that lands on another door
  goes to that door. 0 of 396 after. Gate TOWN ONE B2, B5.
- THE NAME'S DIE MOVED THE STREET LINES: the tell roll drew from the street line's own die, so every stranger's line shifted by one; a
  street speaker in the town got 'You're new here, huh?', whose first six sounds are all one mouth shape, and EVERY SPEAKER HAS A FACE
  saw a still mouth. The tell now has its own die; every line that is not a name is the line it always was. EVERY SPEAKER HAS A FACE
  10 of 10.

## THE GATES RUN
Green on the final tree: TOWN ONE 19/0, ASK THE CROWD 40/0, DEMO BUILD, PAGES PUBLISH, THE KENNEL AND THE YARD OPEN, SETTLEMENT PEOPLE,
THE NAMES WIRED IN, THE TOWN FITS THE SCREEN, THE PHONE NEVER COVERS THE SCREEN, SETTLEMENT SIDEWAYS, THE RETINUE, THE CAMP IS PITCHED
ON THE BOARD, CAMP HOLDS UNTIL HE ENDS IT, EVERY SPEAKER HAS A FACE 10/0.
Red, and red the same way on main's own town screen (measured by swapping main's file in) or in another lane's code:
- SETTLEMENT SCREEN: the barber's sheet (2 acts expected) and 'good claymore' on the shelf (main the same).
- THE CAMP IS HIS OWN: K6 (the cook's door never joins after the hire), K7 (the compass), K8 (the map peek), main 11 red to our 9.
- THE LOT IS BAKED WHILE HE READS W1: the press to the board 1.2 to 2.1 s against 1 s on this machine (main 2.0 s).
- SEARCH THE LOT ANSWERS: its A4/A5 regexes want 'Nothing left' and 'Off one of the dead', the lines have said 'There's nothing left
  on this lot' and 'We took it off one of the dead' since before this round (lotWhyNot, FIND_SAYS, untouched); it also ran out of time.
- THE PHONE IS THE DOOR L1 (SETTINGS, PHONE ONE's); its L6 (THE SCAVENGE grows out of the lot) is green.
- EVERY BUTTON ON THE PHONE B6 (the fight's line-up), THE SETTLEMENT LABELS (the shop's receipt lines), THE FOURTEEN EYES FOUND (the
  jobs board, the fight's boards, and its barber leg crashed like SETTLEMENT SCREEN's).
