# THE GRASS COAT COMES OFF (CHARACTER 6, 11/30/26; rule 159 'no rainbow', CHARACTER 5's queue (bb) NEXT (1))

## THE DEFECT (CHARACTER 5, records/BOHEMIA_CHARACTER_FIVE_THE_WEAKEST_LOOK_ON_THE_MAP_MEASURED_11_28_26.md, CORRECTED 11/29)
Three TOWN people (no gang colour) wear a lawn-green coat: town_23 (GRASS WRAP COAT), town_28 (GRASS CAR COAT), woman_1 (GRASS WRAP
COAT). Paolo 10/24 (rule 159): 'there shouldn't be so much colour'. The rolls were dealt before rule 159; the gate NO RAINBOW ON A
PERSON (gates/no_rainbow_on_a_person_gate.py) froze them as a debt that may only shrink (gates/BOHEMIA_NO_RAINBOW_ON_A_PERSON_DEBT.json).

## THIS ROUND: town_23, END TO END (the other two are measured and named for the next round)
town_23 is a camp follower (STAFF: he pushes the wagon with the tape, records/target/bb/retinue.json; tools/bohemia_staff_the_cart.py),
so he is drawn in more places than a street man. THE ROLL (records/run2/BOHEMIA_RUN2_THE_PEOPLE_ROLL.json): GRASS WRAP COAT ->
LEATHER WRAP COAT, the same cut in brown leather over his STEEL WORK SHIRT (the outfit step kept it: 'STEEL WORK SHIRT under LEATHER
WRAP COAT', nothing swapped). Every place he is drawn, each owner's own command, unedited:
1. HIS STREET STILLS AND PORTRAIT STILLS: RUN TWO's make (tools/bohemia_run2_no_two_people_alike.py make town_23, 83 s on 4 cores).
   His HEAD did not change, so his face files and portrait.json are main's, byte for byte (the re-render moved 2,400 of 16,384 face
   pixels by render noise only; CHARACTER 5's rule: put main's back).
2. HIS FIGHT SHEET: RUN TWO's fight-make (192 s), his WALK through STAFF's camp bodies walk (his stowed walk frames deleted first, or
   the walk step skips him; 103 s), then STAFF's camp pack with its list set to him (a follower already on the board is not in its own
   list: tools/bohemia_staff_the_camp_bodies.py, CAMP = ['town_23']); RUN TWO's own fight-pack leaves him out (he is not in its fight
   list). His face tile on faces_camp.webp is the same face, so that strip is main's, byte for byte. Then the fight's atlas
   (tools/bohemia_run_the_sheets_packed.py: 1 stale, re-packed; --check 262 sheets, 0 stale).
3. HIS MAP CELL: the town_2 sheet's eight rows re-laid with bake()'s own rule (tools/bohemia_bake_the_rig_cast.py bake_rows, 8 cells,
   0 px outside his cells), its meta's coat words; CHARACTER 3's map atlas (1 packed).
4. HIS IDLES: ANIMATION's everybody idles person_one (440 s) and people_pack (his bare idles, his cells on map_town_2; the other eleven
   men's cells re-laid on the re-packed sheet with their index, as with CHARACTER 4's brigand; his fight carry idles added, as 82 rolled
   men had them).
5. HIS WORK AT THE CAMP (repair, the wagon): the towns' person_one for that ONE activity (person_one person_town_23 repair). MEASURED:
   the remake script's four sets render every town activity (drink, flirt, ...) for him at about 25 minutes a set and would have ADDED
   behaviours he never had (his town file holds only 'repair'); a man re-dressed is the same man in the same screens, nothing more.
THE DEBT: 19 -> 18 lines (town_23's struck in the same commit); NO RAINBOW ON A PERSON 4/0.

## 12/1: town_28 (Ken Takeda, the camp follower who sits), THE SAME RECIPE
GRASS CAR COAT -> BRICK CAR COAT over his PATINA PLAID FLANNEL (the outfit kept it). make 111 s (his face and portrait.json main's),
fight-make 188 s, STAFF's walk 99 s (his 48 stowed walk frames deleted first), STAFF's camp pack with CAMP = ['town_28'] (fight_rig.json
unchanged, faces_camp.webp main's), the fight atlas (1 stale), bake_rows on town_3 (8 cells, 0 px outside) and its meta's coat words,
the map atlas (1), ANIMATION's idles person_one and people_pack, his one town activity alone (person_one person_town_28 sit) and the
towns pack with rig_town.json put back (he lives in rig_staff.json). The rainbow debt 18 -> 17. A SIXTH TRAP: his 'sit' is a
'town'-set act, so the render wrote a NEW records/animation/town_joints/person_town_28.json and THE TOWN'S ACTIVITIES E1 then wanted every
town activity posed for him; main had no joints file for him, so it stays out. That gate also reads this box's own render folders
(records/target/animation/towns/<look>): move them aside before trusting a red there. Gates as town_23's, all his legs green.
woman_1 IS THE BIG ONE, MEASURED: she is in the town crew (rig_town.json looks) with 20 activities across all four sets (drink, smoke,
talk, flirt, sit, stall, loot, tend, bind, breath, lie, sleep, mend, repair, cook, clean, rise, unpack, stake, light), a melee sheet, a
hold sheet, four walk sheets, her face on the fight's main face strip, ANIMATION's her body (records/target/animation/BOHEMIA_HER_BODY.json),
map sheet town_5. At about 25 minutes a set, her four sets alone are near two hours of render: a round of its own.

## FOR THE NEXT ROUND (written 11/30; town_28 is done, 12/1 above): woman_1
town_28: BRICK CAR COAT over his PATINA PLAID FLANNEL (read apart); drawn in run2 stills, faces, fight sheet, idles, two town files,
map sheet town_3. woman_1: ASH WRAP COAT, and her VESTMENT GOLD SHIRT (the Church's signature on a Body woman, a second debt line) a
plain top; drawn in all of the above plus 21 town files, melee, hold and walk, map sheet town_5. Check first whether each is a camp
follower (records/target/bb/retinue.json) and which town activities their files hold; render only those.

## THE TRAPS, MEASURED THIS ROUND (for the two left)
1. The remake script (tools/bohemia_character_the_company_dressed_remake.sh) renders the towns' four SETS whole: every activity, about
   25 minutes a set, and its pack then gives him activities he never had. Render only the activities his slices/rig_town/<look>.json
   holds: person_one <look> <act> (town_23: repair, 283 s).
2. A camp follower's fight walk is STAFF's: delete his stowed rig_Anim_0_* frames (records/run2/people/<look>) or the walk step skips
   him; then STAFF's camp pack with CAMP = [his id] (RUN TWO's fight-pack leaves him out: 'nothing rendered on this box changed').
3. A camp follower's work lives in slices/rig_town/rig_staff.json (STAFF 3), so the towns pack must not add him to rig_town.json; it
   also writes four 'march' activity stubs the committed index lacks (ANIMATION's, not packed there): put rig_town.json back.
4. ANIMATION's people_pack keeps a fight carry file newer than its sources: after his fight sheet changes, move his
   fight_<look>.json and _carry.webp aside first, or the carry idles keep the old sheet's colours (EVERYBODY IDLES C3: +58).
5. His face did not change: put main's face files, portrait.json and faces_camp.webp back (render noise moves 15% of the pixels).

## THE CARD
tools/bohemia_character_six_the_grass_coat_card.py town_23 <sha before>: his still in four turns at twice the street's size, the
fight's stand, walk and aim at one to one, his two map cells, his work at the camp, before above now.

[bb Battle Brothers dresses its brothers in brown, grey and rust; colour on a man is his house's banner.]
[analog horror: a coat of a lawn nobody has watered for thirty years, gone; the leather is cracked where his arms bend.]
