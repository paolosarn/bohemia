# WORLD TWENTY-SEVEN: A TAP OPENS WHAT HE TAPPED, THE RAFT FIRST (12/6/26)

VAMILY rule 533(a) (Paolo 12/6: 'when I'm trying to click on the pot people or the animal shelter or the kitchen, it registers my click
to enter the not-customized settlement of the Mob Museum'), 'the same root as EYES SIX's raft'; EYES SIX
(records/BOHEMIA_EYES_SIX_THE_FULL_SWEEP_AND_THE_FIGHT_NOTES_12_05_26.md, 12/5g): 'a finger on the raft itself still opens Anarchists (the
town's tap first)'. Build: the stamp letter at the cut (see the commit). Gates: A STRANGER MEETS THE RAFT (S2 made strict), EVERY GANG AT
ITS POSTS (G11 new).

## The cause (measured)
slices/BOHEMIA_CITY_WORLD.html mapTapWhat asks mapTapWhich first, and mapTapWhich answers 'town' for a finger anywhere in a town's
building picture (t.bld, widened 2 px, within two blocks of the town) before any other drawn thing is asked (RUN's __THE_TOWN_TAKES_ITS_
OWN_TAP__, 10/26, right for a town's NAME, wrong for its wide art). A raft tied at a landing one block from Anarchists sits inside that
art, so the raft's middle opened the town. The raft's gate passed anyway: its S2 tried three corners of the raft and passed if any one
answered, so the middle was never asked. On main with S2 strict (the finger on the raft's middle, once, and the town must not open):
FAIL, '__MAP_TAP what: town, Anarchists', the town screen open; 4 passed, 3 failed.

## The fix, where the cause lives
- mapTapWhich says HOW it found the town: via 'plate' (its name) or 'bld' (its building's art).
- mapTapWhat: a town found by its NAME is the town, as before. A town found only by its building's art asks mapTapNearer first: each
  of the map's small drawn things beside a town answers hitAt(sx, sy) (the raft and the lake boat: slices/bohemia_rain_raft.js; a
  gang's post and gate guards: slices/bohemia_gang_posts.js; the leaders' people: slices/bohemia_envoys.js; a kill or a bundle:
  slices/bohemia_carcass.js) with how far the finger is from its drawn middle, read only; the nearest one whose drawn box holds the
  finger AND whose middle is nearer the finger than the building's middle takes the tap. Otherwise the town, as before.
- A STRANGER MEETS THE RAFT S2 is strict: the finger on the raft's middle, once, and the town must not open. Now 7/0 (main: 4/3).
- EVERY GANG AT ITS POSTS G11: the gate guards drawn over Anarchists' building take a finger on their middle (the post's plate), and a
  finger on Anarchists' name still opens Anarchists. 13/0.
- PLACE AGAINST PLACE (his Mob Museum and Animal Shelter, both real places with wide boxes): mapTapWhich took the LAST drawn place whose
  picture held the finger; now the one whose drawn middle is nearest the finger. G12: two overlapping places laid on a town's block, a
  finger in the overlap nearer the first one's middle opens the first (on main the loop gave the one drawn last).
- Unchanged and green after: ANY SIDE OF A TOWN IS ITS DOOR 18/0, THE TOWNS READ TRUE 11/0, THE MISSING REAL PLACES 16/0. THE PLACE IN
  THE DARK 8/2 with and without this change (its D4a, a job naming a real place on the phone, red on main: JOBS').
- Picture: tools/bohemia_world_twenty_seven_a_tap_opens_what_he_tapped_picture.js (his first rain at Anarchists, the finger on the raft's
  middle, the raftman's card, the town shut).

## Not done yet (533's other parts, this lane's next)
(b) TOO CLOSE TO TELL: a small strip asking which one when two places sit under one finger (each with its picture and name); (c) the
placer keeps a thumb's width between any two places' marks (the bosses' places, the places beside a town); (d) the Mob Museum's own
screen is COOK's; (e) a gate that taps every place on the map at the phone's zoom, upright and sideways. The bosses' places (the pot,
the kitchen, the animal shelter) are drawn by slices/bohemia_bosses.js: giving them a hitAt joins them to (a) in one line each.
Roaming parties in front of a town are still tapped off the building (RUN's 10/24 choice); under (a) they would join the same nearest
rule, to be measured first.
