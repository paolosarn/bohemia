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

## 12/1 (CHARACTER 7, the successor of CHARACTER 6): woman_1, THE THIRD OF THREE. The grass coats are done.
Yolanda Reyes (person_woman_1, the Recruiter of the camp, records/target/bb/retinue.json; a Body woman of the town crew) wore a
GRASS WRAP COAT over a VESTMENT GOLD SHIRT, two debt lines: the lawn green, and the Church's gold on a woman of no church (the outfit's
own SIGNATURE says the vestment is the Church's). THE ROLL: the same cuts, plain: an ASH WRAP COAT over a BONE BUTTON-UP (the gold
shirt's own cut, a button shirt with long sleeves, in bone). The outfit step keeps both (apart: 70 against 154 of 255). Her trousers
(WIDE PLEAT TROUSER, grey) and her PATINA SCARF stay: the scarf is now the one colour on her, at the neck, where a face is read.
The rainbow debt 17 -> 15 (both her lines struck in the same commit).
EVERY PLACE SHE IS DRAWN, each owner's own command, in order (they share her model file, so never two at once; 4 cores):
 1. RUN TWO's make (135 s; build 43, render 92). Her head did not change: her face files and portrait.json are main's, byte for byte
    (the re-render moved 25% of the 128 face's pixels, all of it the coil crown's curls; measured, not assumed).
 2. RUN TWO's fight-make (194 s) and fight-pack (she is in its fight list: the women after every man); main's faces.webp put back (the
    pack re-encodes the whole 16,256 px strip though her tile is the same face); the fight atlas (1 stale, re-packed; 262, 0 stale).
 3. Her walk sheet: RUN TWO's walk-sheets (6 made; her sheet kept, person_blues_4's put back: see FOUND below).
 4. Her map cells: bake_rows on town_5 (56 cells, 0 px outside), the meta's words from RUN TWO's own who(), CHARACTER 3's map atlas (1).
 5. ANIMATION's idles: person_idles and carry_one called alone (person_one would also render a work she never had, job_of() deals one
    to everyone; her walk sheet has none), 434 s; people_pack (her bare idles, her cells on map_town_5, her fight carry idles).
 6. ANIMATION's holds (365 s) and melee (335 s), each packed for her alone.
 7. ANIMATION's towns, her four sets whole (they are exactly her twenty acts): town 754 s, after 441 s, camp, pitch; the towns pack.
FIXED AT THE ROOT (rule 495(a)), IN ANIMATION'S IDLES PACK (tools/bohemia_animation_everybody_idles.py people_pack): her new idles
read NO MATCH against her new still (0.939 against 0.98) and the pack kept her OLD GREEN idles on the map. The two renders agree to the
pixel; the master rig put both grounds at 152.5 px (the still 152.50095, the idles 152.49525), each rounded its own (153 and 152), and
the pack laid the idles a pixel low. It now lays the two grounds on each other from the master rig's own float (ground_screen), rounded
once; a render without it keeps the pixels' way. Her match 0.995. The towns pack already searched a few pixels either way.
TRAPS NEW THIS ROUND (for the next re-dress):
 7. ANIMATION's melee pack rebuilds slices/rig_melee/rig_melee.json's weapon rows from its source and DROPS the 25 rows ARMORY's tool
    (tools/bohemia_armory.py) writes into that index after it (named weapons, champions' weapons, the drones). Her look's own entry did not
    change: keep main's index (git checkout) and commit only her sheets. ARMORY or ANIMATION: the rows belong in the source.
 8. RUN TWO's index (engine/bohemia_people_mix.js) re-run from the tree today would also mark ten camp people fight:true (they are on
    fight_rig.json since STAFF's camp pack), and the hall may hire a fight:true man. Not this lane's call: only the four re-dressed
    people's words were written (town_23, town_28, town_43 had been left in their old coats' words since 11/28 to 12/1; woman_1), from who().
FOUND, NOT MINE: person_blues_4's walk sheet is a pixel shorter than his stowed frames (RUN TWO's walk-sheets remakes it 124 tall).
THE OUTFIT BOOK (records/target/character/BOHEMIA_THE_OUTFITS.json, this lane's) was written before the women and before 27 men were
re-rolled: written again from its own tool (156 people). Nothing reads it but the tool; it is true again.
THE SAME ROUND, AFTER THE BUILD (rule 461(c), PLUMBER 9's two routed reds for this lane, records/BOHEMIA_PLUMBER_NINE_THE_PUBLISHERS_READ_11_27_26.md
s10): the hall's stars block folded into hallBars and its stylesheet (THE PATCH LAYERS R1 settlement 58 -> 57, 8d74b1572); the map's
people sheets say their own size in their meta (tools/bohemia_bake_the_rig_cast.py stamp()), so the map sends no HEAD and reads no 404
(THE SITE SERVES WHAT THE GAME LOADS L4 green, 6347e35b1). The handoff's (bi) carries the proofs.
