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

## 3. THE CAMP FOLLOWERS (town_26, town_39): BUILD 12/4zq, the debt 9 -> 7
| man | was | now |
| town_26 Marcus Bell, the Bounty Hunter (camp act 'clean') | COBALT SHIRT under a BRICK COMMA COAT | KHAKI BUTTON-UP (the step lays its collar out over the lapels) |
| town_39 Gary Lund, the Negotiator (camp act 'talk') | GREEN FLANNEL open over a WHITE TEE | SAGE FLANNEL (the same plaid cut) |
No same-cut sibling of the COBALT SHIRT reads apart from brick (FADED BLACK LONGSLEEVE is 21 of 255 off it), so town_26 takes the
button cut, whose OPTS differ only in the neck: nothing comes through the coat. MEASURED, town_39's sage on the render (not the bank):
0 pixels that loud() would call loud, against 346 in the green; the plaid's green pixels sit at a mean saturation of 0.19 (0.32 before).
Each owner's command, in order (the recipe of CHARACTER 6's record with this round's doors): RUN TWO make (faces and portrait.json main's);
his stowed rig_Anim_0 frames deleted; STAFF `one <id>` (his walk 74 s / 55 s, his six fight clips 157 s / 105 s); STAFF `pack town_26
town_39` (the new door: 508 and 320 px outside YOU's cell, as his long coat always was); main's faces_camp.webp back (his face did not
change); the fight atlas (2 stale, re-packed; 263 sheets, 0 stale); RUN TWO `words`; bake_rows on town_3 and town_4 (8 cells each, 0 px
outside); the map atlas; ANIMATION's idles person_one and people_pack (bare idles and map cells); ANIMATION's towns person_one for his ONE act and the towns pack for the two; rig_town.json put back (a
follower lives in rig_staff.json) and the two new town_joints files removed (main had none: CHARACTER 6's sixth trap). Matches: clean
0.998, talk 0.99+, idles no NO MATCH.
THE SITE IS AT ITS 900 MB CAP (PAGES PUBLISH, the publish list tools/bohemia_publish_list.js, which counts only what a page, a code
path or a VOTE card loads): main stood at 899.75 MB; this re-dress is 0.15 MB, but people_pack also ADDED both men's gun-held fight idles
(fight_person_town_26/39 and their carry sheets, 0.35 MB, which main never had: 900.24, red). Not added: a man re-dressed is the same man
in the same screens (the remake script's own rule); their carry renders kept aside. Measured and undone, said: three of 11/3's judging
sheets were moved off records/target first, and saved nothing, because the list never carried them. FOR PLUMBER 9 (rule 512): the
fleet has about a quarter of a megabyte of room; the next lane that adds a picture is red.
A RENDER KILLED BY THE CLOCK: the whole chain ran in one background job and the box stops a background job at 30 minutes; it died inside
town_39's last act. Its half-made folder (records/target/animation/towns/person_town_39.town) deleted, the act rendered again alone.

## 3b. THE DUNE RIDER AND THE WATCH MAN (the debt 7 -> 4)
| man | was | now |
| rare_9, the dune rider (HIRES: 'a rodeo rider off the old circuit') | DENIM JACKET over his dust plaid, BLUE JEANS | WORK JACKET (the jacket's own cut in brown canvas, a ranch chore coat) and BLACK DENIM |
| watch_neighbor_5 (the block watch, under the watch's hi-vis) | GREEN FLANNEL | SLATE PLAID FLANNEL (FOREST is his neighbour watch_neighbor_2's) |
The steel blue jeans were the bank's same-cut drab, but their saturation (0.28) sits under the line the cool fill pushes over: black
denim instead, darker under the brown coat. The block watch's banner IS a deep green (#006432) and the green flannel was near it, but the
nine's gang 'Neighbor' has no CH.LOOKS line, so the gate cannot know it, and teaching gang_hue every faction's banner would move every
enemy's 'own' test at once: re-dressed instead. Commands: the nine's make (his committed made.txt deleted first, the nine's own skip) and
pack (only he is packed: the face strip byte for byte); HIRES make, fight, pack (main's faces.webp back: his face did not change) and walk
(only his walk sheet moved); RUN TWO `words rare_9` (the rare men are in the people mix through the HIRES hook); the fight atlas (2).
THE HOUSE CHAMPION'S GOLD, MEASURED, NOT RE-DRESSED: the gold of his mantle and curtain cape is the CHURCH's ink in COLOUR IS TERRITORY
(engine/BOHEMIA_faction_colours.json, Church #f8d565); the House (factions.json noble_houses) has no colour of its own ('banner canon').
What colour the House wears is a call for the House's look (FACTIONS, DIRECTION), not a re-dress; the line stays in the debt, said.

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

## 7. THE IMPLANT WHERE HE MEETS IT (CHARACTER 7's NEXT (2); rules 486, 510(g) 'more scientific cyber punk vibes... Bohemian style')
MEASURED FIRST, THE ARM: the heavies' champion's powered arm (champion_heavy_1, powered_arm_right) with a planted green pack: the pack
lands on his right forearm in five of eight turns (13, 15, 17, 4 and 8 px in S, SE, E, NE, SW; 0 in N, NW, W). It reads as CHARACTER 4
wrote, a dark socket and a warm dot. Three lanes (2, 3, 4) looped the arm and the face; a fourth loop is STOP PRODUCING's tell, so the arm
stands as it is. The piece that reads at fight size is the KNEE (CHARACTER 5's, on HIRES' old guard rare_5 only), and a hire at a hall is
the one place it was ever seen.
BUILT: the knee on a man he lives with. Darnell Price, the camp's Drill Sergeant (person_town_14, retinue.json 'drill_sergeant': 'A
high-school football coach. He never stopped blowing the whistle'): a coach's bad knee, no hospital, the leg off above it, and a salvaged
microprocessor knee bought back from a back room (rule 486(b), (d)). His roll carries "implants": ["powered_knee"], the one door
(tools/bohemia_character_implants.py through the barber's build); nothing else of the module moved.
ONE FIND, AT THE MODULE'S OWN CHECK: his RANCH BOOTS have a 0.38 shaft and the module refuses a boot over the knee's housing ('the powered
knee is for a man in low boots'). He takes GREY SNEAKERS (a coach on the sideline), his BONE WIDE TROUSER kept; both written in his roll,
because the roll's legs and feet go together (one alone would lose the other to the id's dealt pair).
READ AT ONE TO ONE: one wide pale trouser leg, one thin dark shin with the orange battery, in five of eight turns of his still; in his
fight frames and his talk at the camp the same (talk match 1.0). His face and portrait main's (the head did not change).
Each owner's command, the follower's recipe (section 3): RUN TWO make; his stowed walk deleted; STAFF `one town_14` and `pack town_14`
(361 px outside YOU's cell); main's faces_camp.webp; the fight atlas (1); RUN TWO `words` (the sneakers; nothing reads an implant from
the mix); bake_rows on town_2 (0 px outside); the map atlas; ANIMATION's idles and people_pack (no new carry files: the site's cap);
ANIMATION's towns for his one act (talk) and its pack; rig_town.json put back, his new town_joints file removed.
VOTE character8-the-powered-knee-at-the-camp-12-4 (records/target/character/the_grass_coats/CHARACTER_EIGHT_THE_POWERED_KNEE_AT_THE_CAMP_TOWN_14.webp).
WHO WEARS AN IMPLANT NOW (tools/bohemia_character_implants.py list): rare_5 and town_14 the knee; champion_heavy_1 the arm (and
CHARACTER 3's two test men). Two of the valley's 156 people and one champion: the 5 percent of rule 486(e), a rumour, not a shelf.

## 8. town_7, A TOWN-CREW MAN, THE SAME ROUND (the debt 4 -> 3)
VESTMENT GOLD SHIRT (the Church's signature, SIGNATURE in the outfit step, on a town man of no church) -> BONE BUTTON-UP, the same cut: the
outfit step keeps every dice of his (the OXBLOOD JACKET open, the collar out over the lapels, the hem below the jacket). He is in the
town crew (twenty activities in four sets), the fight list, the melee and the holds, and his walk carries his own work ('battery'), so
the canonical remake fits him whole: tools/bohemia_character_the_company_dressed_remake.sh town_7 (2,301 s: make 85 s, fight 126 s, idles,
carry and work, four town sets, holds, melee). Then: his face main's; RUN TWO fight-pack (main's faces.webp back); the fight atlas;
RUN TWO walk-sheets (person_blues_4's put back, CHARACTER 7's FOUND) and ANIMATION's work_sheets (his walk with the battery, matched);
RUN TWO `words`; bake_rows on the 'town' sheet (56 cells, 0 px outside); the map atlas; ANIMATION's towns pack (all four sets 1.0;
rig_town.json put back: the pack adds four 'march' stubs, trap 3; his joints files unchanged); the holds pack for him alone; the melee
pack for him alone with main's rig_melee.json kept (trap 7; his own entry is a pointer, his json unchanged); ANIMATION's people_pack
(his bare idles, his map cells, his fight carry idles: he had them, so they are re-cut, not added).
