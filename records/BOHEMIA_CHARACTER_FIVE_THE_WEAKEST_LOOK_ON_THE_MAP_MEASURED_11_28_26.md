# THE WEAKEST LOOK ON THE MAP, MEASURED (CHARACTER 5, 11/28/26; the routine's 'the next weakest look the fight, the map or his place shows'; rules 159, 482)

MEASURED, NOT BUILT (the re-make of six men through every set they are drawn in is a round of its own; named for the next CHARACTER).

## THE MEASUREMENT
Every person on the map's people sheets (slices/rig_mix/*.json, 17 sheets, 156 people), his S still at one to one on the ground's
colour: records/target/character/the_champions/CHARACTER_FIVE_THE_MAPS_156_PEOPLE_11_28.webp. Two kinds stand out, counted:

1. LOUD GREEN (rule 159, Paolo 10/24, LOCKED: 'adding grass and greens... it's an economic apocalypse... there shouldn't be so much
   colour'). Grass-green pixels (G over R by 28 and over B by 18, G over 95) in the S still; six men wear a GRASS coat, 400 to 1,025
   such pixels each (a quarter to a half of the man):
     person_remnants_6   GRASS WRAP COAT (and OLIVE SHORTS)        1,025 of 2,312
     person_colorful_4   GRASS WRAP COAT, GRASS DROP TROUSER       805 of 2,368
     person_town_23      GRASS WRAP COAT                           751 of 2,153
     person_woman_1      GRASS WRAP COAT                           661 of 2,141
     person_remnants_7   GRASS CAR COAT                            492 of 2,539
     person_town_28      GRASS CAR COAT                            429 of 2,153
   and smaller: GRASS DROP TROUSER (colorful_0 293, remnants_4 170), GRASS BOOTS (remnants_5), GRASS SNEAKERS (remnants_3,
   colorful_2), MOSS GREEN SHIRT (colorful_6, remnants_2). The cause is the outfit step's 10/23 colour swap (CHARACTER 4 found the
   same on person_town_43, the brigand, and re-dressed him: records/BOHEMIA_CHARACTER_FOUR_THE_BRIGAND_IS_ONE_MAN_11_28_26.md).
2. THE TYRE: four men in a PONCHO are 50 px wide in the S still against a median of 28 (OXBLOOD PONCHO: person_anarchists_1,
   person_reds_6, person_town_18; DUST PONCHO: person_trades_0): a rigid disc round the chest that reads as a ring, not cloth.

## THE ROAD (for the next CHARACTER; the rule 495 way)
- AT THE ROOT FIRST: the outfit step and the roll never deal a GRASS cloth again (rule 159): find where the outfit's colour swap
  draws its colours (tools/bohemia_character_the_outfit.py) and the barber's book's cloth list, take grass out of what a roll can
  draw (the bank keeps the cloth for act three, rule 159's 'maybe in act three things get better').
- THEN EACH MAN: his roll line re-dressed in the drab layers that read apart (the brigand's way: an ash or soot coat over a bone or
  steel shirt), and tools/bohemia_character_the_company_dressed_remake.sh <id> (each owner's one-man command) plus the owners' packs
  as that script's header says; check his face against main's after (a re-make re-renders it).
- THE PONCHO: OUTER's poncho cut (tools/bohemia_character_garments_outer.py): measure its hang (it should fall from the shoulders, not
  stand out as a ring at the chest), one fix in the cut re-makes all four.

[bb Battle Brothers' brothers wear brown, grey and rust; the colour on a man is his house's banner, never his trousers.]
[analog horror: six people on the map in the green of a lawn nobody has watered for thirty years.]

## CORRECTED 11/29 (CHARACTER 5, the routine 'CHARACTER 5: the queued looks'): THREE, NOT SIX, AND NOW A GATE
Measured with the outfit step's own two tests (tools/bohemia_character_the_outfit.py loud() and gang_hue(); COLOUR IS TERRITORY: a gang
wears its own colour): the GRASS coats on remnants_6, remnants_7 and colorful_4 are their gangs' own green (gang_hue true for the
Remnants and the Colorful), so they are territory, not rainbow. The three that break rule 159 are TOWN people with no gang colour:
town_23 (GRASS WRAP COAT), town_28 (GRASS CAR COAT), woman_1 (GRASS WRAP COAT over the Church's gold shirt).
Across every roll a person is built from (237 people) the same test finds 19 loud cloths outside their wearer's gang colour (teal,
cobalt and red tops on town men, the three grass coats, a watch neighbour's green flannel, the House champion's gold mantle, the rare
road knight's denim). NEW GATE: gates/no_rainbow_on_a_person_gate.py (NO RAINBOW ON A PERSON, in the suite): no new loud cloth; the 19
are a frozen debt (gates/BOHEMIA_NO_RAINBOW_ON_A_PERSON_DEBT.json) that may only shrink; planted, a town man in a grass coat is red and
a Remnants man in it is not. The root: the rolls were dealt before rule 159 (RUN TWO's roll, 10/23); the outfit step has refused to
swap TO a loud cloth since 10/25; nothing guarded the rolls until this gate.
The re-make order for the next CHARACTER: the three town grass coats first (the map's loudest), then the teal, cobalt and red tops on
town men; the four ponchos (a cut fix in OUTER, then their re-makes) after. Strike each line from the debt file in the same commit.
