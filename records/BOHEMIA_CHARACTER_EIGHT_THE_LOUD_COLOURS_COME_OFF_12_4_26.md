# THE LOUD COLOURS COME OFF (CHARACTER 8, 12/4/26; rule 159 'no rainbow', CHARACTER 7's NEXT (1); rules 480(b), 482, 495)

## THE DEBT AT THE START OF THE ROUND
gates/BOHEMIA_NO_RAINBOW_ON_A_PERSON_DEBT.json held 15 lines (CHARACTER 5 froze 19 on 11/29; the three grass coats took four). Paolo 10/24
(rule 159): 'it's an economic apocalypse... there shouldn't be so much colour'. Sorted by what a re-dress costs on this box (4 cores,
bpy 4.2 in /tmp/v):
- STANDS ONLY (stills, map cells, map idles; no fight sheet, no work): town_21 TEAL STRIPED TEE, town_24 TEAL WORK SHIRT, town_33
  SIGNAL RED SHIRT, town_35 COBALT COCOON COAT + MOB PINSTRIPE SHIRT (five lines). About 15 minutes of render a man.
- CAMP FOLLOWERS (STAFF; a fight sheet, a walk, one camp act): town_26 Marcus Bell the Bounty Hunter (COBALT SHIRT), town_39 Gary Lund
  the Negotiator (GREEN FLANNEL). About 25 minutes a man.
- TOWN CREW (rig_town.json, four activity sets): town_7 (VESTMENT GOLD SHIRT), woman_0 (CUTOFF DENIM SHORTS), woman_2 (TEAL STRIPED
  TEE). Two hours and more a person (woman_1 last round).
- ELSEWHERE: rare_9 the dune rider (HIRES: DENIM JACKET, BLUE JEANS), watch_neighbor_5 (the nine enemies: GREEN FLANNEL under the
  watch's hi-vis), champion_house_0 (the House's GOLD SHOULDER MANTLE).

## 1. A FALSE LINE, STRUCK AT THE CHECK (rule 495(a): a stale check comes back to the truth)
town_10's roll says RED SHIRT. He has never been drawn in it: the outfit step (tools/bohemia_character_the_outfit.py outfit(), rule
159's own swap since 10/23) read it as one with his OLIVE ASYM COAT (78 and 76 of 255) and wears the same cut in BONE BUTTON-UP; his
build (records/character/rig/person_town_10.json 'worn') and the people mix both say bone. The gate read the roll's first deal, not
what is drawn. NO RAINBOW ON A PERSON now reads WHAT HE WEARS: the top, the mid layer and the coat from outfit() (the one place, imported),
the trousers, shoes and kit from the roll. A new leg N5 plants both ways (a loud top kept under a coat is red; town_10's, swapped away, is
not). No other line moved by it (measured: 9 lines read the same either way). Rewriting town_10's roll to bone would change the outfit
step's dice (his coat would open, his collar come out) and need a whole town-crew re-render for a man whose pixels are already right.

## 2. THE FOUR WHO STAND, RE-DRESSED (the same cut, plain)
| man | was | now | why |
| town_21 | TEAL STRIPED TEE under an open OXBLOOD PLAID FLANNEL | STRIPED TEE (bone stripes) | the same man; the flannel's dice unchanged |
| town_24 | TEAL WORK SHIRT under a KHAKI DUSTER | CHARCOAL STRIPED TEE | dark under the light duster, the way the teal read by value |
| town_33 | SIGNAL RED SHIRT under a BRICK LONGCOAT | BONE HENLEY | the step had said red and brick read as one |
| town_35 | MOB PINSTRIPE SHIRT under a COBALT COCOON COAT | BONE BUTTON-UP under a COCOON COAT (ash) | the pinstripe is the Mob's signature, he is a town man |
LOOPS, SAID (STOP PRODUCING's count): town_24 went TATTERED TEE (read weakly against the khaki) -> WIDE SHOULDER TEE -> CHARCOAL STRIPED
TEE; town_33 went BONE SHOULDER SHIRT -> BONE HENLEY; town_35 SLATE COCOON COAT -> COCOON COAT. FOUND BY LOOKING AT 5x: the WIDE SHOULDER
TEE and the BONE SHOULDER SHIRT are THE RUNWAY CUTS with a built-in wide shoulder, and the shoulder came out THROUGH the coat (a dark
square on the duster, bone blocks on the longcoat). THE RULE FOR THE NEXT RE-DRESS: the same cut means the outfit step's own OPTS
(sleeves, neck, cut, shoulder, hood_up, fn, bib, short) equal; a sibling list is printed in section 6. The slate cocoon still rendered
a toy blue under the rig's cool fill (loud()'s own docstring measured it: a (70, 78, 89) slate renders (80, 96, 144)): ash instead.
A CACHE TRAP, AGAIN: the idles' build keeps records/character/rig/barber_person_<id>.glb; a make after a roll edit then reuses the OLD
model ('build 0s' in its line is the tell). Delete barber_person_<id>.glb and person_<id>.glb before every make after a roll edit.
Each man, each owner's own command: RUN TWO make (his face files and portrait.json main's, byte for byte: the head did not change);
RUN TWO words (new, section 4); RUN's bake_rows on his map sheet (town_2: town_21; town_3: the other three; 8 cells each, 0 px outside);
CHARACTER 3's map atlas; ANIMATION's idles person_one and people_pack (every match passed: no NO MATCH line).

## 3. THE CAMP FOLLOWERS (town_26, town_39)
(written when they ship; see the handoff)

## 4. AT THE ROOT, THREE SMALL DOORS (rule 495(a)(b): a trap folded into the owning module, never a hand edit)
- RUN TWO's tool, `words <id> ...` (tools/bohemia_run2_no_two_people_alike.py words()): writes exactly the named people's lines of the
  people mix (engine/bohemia_people_mix.js) and their map sheet's meta 'people' from who(), keeping every flag the line carried (fight,
  company, stands, rare). Four re-dresses before this wrote those lines by hand, because index() and bake() write everyone from the
  tree (an index re-run marks every camp follower fight:true, CHARACTER 7's trap 8).
- STAFF's tool, `pack <id> ...` (tools/bohemia_staff_the_camp_bodies.py): a follower re-dressed already has a sheet on the board, so
  camp_people() left him out; three re-dresses set CAMP by hand inside the file. Now the followers are named on the command line.
- The card (tools/bohemia_character_six_the_grass_coat_card.py): a man with no fight sheet shows none (it threw a KeyError); a second
  kind of card ('loud') with its own title and file names.

## 5. THE CARD
BOHEMIA_CARD_KIND=loud BOHEMIA_CARD_DAY=12-4 python3 tools/bohemia_character_six_the_grass_coat_card.py town_21 <sha> town_24 <sha> ...
records/target/character/the_grass_coats/CHARACTER_EIGHT_THE_LOUD_COLOURS_COME_OFF_<ids>.webp; VOTE character8-the-loud-colours-come-off-12-4.

## 6. THE SAME-CUT SIBLINGS LEFT FOR THE REST (the outfit step's OPTS equal, not loud)
- town_7 VESTMENT GOLD SHIRT (button, long) under OXBLOOD JACKET: KHAKI BUTTON-UP, BONE BUTTON-UP, FIELD BUTTON-UP, STORM BUTTON-UP (bone reads
  apart from oxblood; the step keeps it, collar out, hem below the jacket as now).
- woman_0 CUTOFF DENIM SHORTS: KHAKI SHORTS, CHARCOAL SHORTS, OLIVE SHORTS (the same 'short' cut).
- woman_2 TEAL STRIPED TEE under a LEATHER HALF APRON: STRIPED TEE (bone) reads apart from the leather.
- watch_neighbor_5 GREEN FLANNEL under the watch's HI-VIS VEST: SAGE, SCAVENGER, SLATE, OXBLOOD PLAID FLANNEL (FOREST is neighbour 2's).
  NOTE: the block watch's banner is a deep green (#006432, records/target/bb/factions.json) and GREEN FLANNEL is within the gate's own
  'same' of it; the nine enemies' gang 'Neighbor' has no CH.LOOKS line, so gang_hue() cannot know it. Re-dressing him is cheaper and
  safer than teaching gang_hue the factions' banners (that would move every enemy's 'own' test).
- rare_9 the dune rider DENIM JACKET over a DUST PLAID SHIRT, BLUE JEANS: the jacket's same cut WORK JACKET (a brown canvas chore coat,
  the ranch's own), and STEEL BLUE JEANS (washed denim, not loud); HIRES' design row carries the look.
- champion_house_0 GOLD SHOULDER MANTLE: the House's own gold (its CURTAIN CAPE the same); a House look line (CH.LOOKS) would own it.

[bb Battle Brothers' brothers wear brown, grey and rust from the road; colour is a banner, never a shirt.]
[analog horror: a town where the dye ran out first; the last teal shirt went to the grinder's rag pile, and nobody missed it.]
