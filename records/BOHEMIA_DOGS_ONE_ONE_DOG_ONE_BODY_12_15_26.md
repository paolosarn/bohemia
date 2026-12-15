# DOGS ONE -- ONE DOG, ONE BODY (12/15/26)

Ask row 1205. Paolo: 'also the dogs are weird bro they look like a coyote but when they attack they look like a dog its buggy and
ugly asf man'. A bug: a fix and its ask row, no new rule. Gate: ONE DOG, ONE BODY (gates/one_dog_one_body_gate.js, in the suite).
Tool: tools/bohemia_dogs_one_one_dog_one_body.py. Tab: RUN (any fight with his dogs), and the camp, the kennel, his stash.

## 1. REPRODUCED FROM HIS LATE SAVE (before anything changed)

tools/bohemia_coordinator_late_save_eyes.js (day 52, ten killers, 44,000 batteries), a road fight (step F), the guard dog put on a
man and let go through the fight's own Unleash, then AUTO. Every time the fight drew the dog, the sheet it came from was logged
(the fight's own poseOf / idleDraw / BohemiaIdles.frame, wrapped in the page: gates/one_dog_one_body_hook.js):

| move | drawn from | how many draws |
|---|---|---|
| stand (its idle) | slices/rig_idles/beast_feral_dog_shepherd_beast.webp | 317 |
| stand (the still, before its idles were in) | slices/fight_rig/beast_feral_dog_shepherd.webp | 8 |
| walk | slices/fight_rig/beast_feral_dog_shepherd.webp | 28 |
| hit | slices/fight_rig/beast_feral_dog_shepherd.webp | 45 |
| fall | slices/fight_rig/beast_feral_dog_shepherd.webp | 920 |

(the bite is the same fight sheet's columns 7 to 12; it was killed before it bit in that run.)

TWO MODELS IN ONE DOG. The two sheets are not the same animal:
- slices/rig_idles/beast_feral_dog_shepherd_beast.webp was ANIMATION's [everybody idles] of 10/23, rendered from
  reference/models/bohemia/feral_dog_shepherd.glb, the OLD dog: the Khronos Fox's own mesh stretched (BEASTS 2 measured it 11/3:
  'every beast was the Khronos Fox's own mesh, stretched'). Tan and grey, big upright ears, a low bushy tail: a coyote.
- slices/fight_rig/beast_feral_dog_shepherd.webp was BEASTS 2's re-render of 11/3 from its OWN body
  (reference/models/bohemia/own_body/feral_dog_shepherd.glb): a black-and-tan mutt, one ear flopped, the tail up.
BEASTS 2 re-rendered the fight sheets and never the idles. So the dog stood as a coyote and moved as a dog, exactly his words.
Measured in pixels (the idle's resting pose laid on the standing picture by the feet, every facing): silhouette overlap 0.18 to
0.50, coat gap 36 to 55 (out of 255). The same hole sat under the DIRE WOLF (overlap 0.29 to 0.60) and the CAVE HYENA (0.49 to 0.58).

AND HIS DOG WAS THE WILD PACK'S. The fight builds his dog as kind 'wardog' (hounds.json enemy_row), and ours.beast_rig_looks sends
wardog, armored_wardog and warhound to beast_feral_dog_shepherd: the same sheet as THE FERAL DOGS he fights (bohemia_enemies
'dogs'). In a fight against the pack his dog and theirs were the same picture.

Reproduced on the other two glasses from an untouched copy of main (8729040ba), same steps: phone on its side, standing 547 draws
from the old idle, walk 10 / hit 41 / fall 14 from the mutt; laptop, standing 227 from the old idle, walk 18 / hit 15 / fall 160 from
the mutt. Pictures: records/target/dogs_one/one_body/BEFORE_*.jpg, and the one to look at first,
BEFORE_LEFT_AFTER_RIGHT_his_dog_standing_laptop_and_phone_on_its_side.jpg: the same tile, the same camera, a tan coyote with a bushy
grey brush on main, his brindle catch dog in this build.

## 2. THE FIX AT THE SOURCE

HIS DOG IS ITS OWN ANIMAL, AND EVERY PICTURE OF IT COMES OUT OF ONE MODEL.

A real working dog of this valley (research, both angles):
- Texas A&M's feral hog guidance (feralhogs.tamu.edu/hunting-with-dogs): hog hunters run bay dogs to find the pig and CATCH DOGS to
  hold it, and the catch dogs are usually pit bulls and their mixes (the American Bulldog the taller cousin); they wear cut vests
  and cut collars against the tusks, sold in blaze orange so the dog is seen in the brush (the Hog Dog Cut Vest, 1000-denier
  Cordura, orange or black).
- Las Vegas: pit-type dogs top Nevada's adoption listings (Petfinder, April 2025: Pit Bull Terrier first, the mixes in the top
  ten); the Animal Foundation, the valley's big shelter, is full of the mixed dogs people call pit bulls; Metro's K9 runs
  shepherds and Malinois (the shepherd look was rejected here on purpose: a sable or tan shepherd with its ears up and its tail
  low is the closest a real dog gets to a coyote at phone size).
- Battle Brothers' wardog: a heavy dark dog, let go with Unleash; the numbers stay its (hounds.json, rule 603).
So his dog is a CATCH DOG: a pit-and-bulldog cross, 0.54 m at the shoulder (the model measures 0.55), 30 to 34 kg, compact and
wide, a broad skull and short wide muzzle, a thick short neck, a deep chest, a tucked waist, BOTH ears small and rose-folded, a
THIN tail carried level, a dark reverse-brindle coat (fawn flecks through dark), white chest and forefeet, a faded blaze-orange
cut collar with a brass plate, an old pale scar on the left shoulder. Every shape a coyote has (big upright ears, a low bushy
brush, a narrow muzzle, long thin legs, a tan-grey coat) it does not, and it is not the wild pack's black-and-tan mutt with one ear
up and its tail in a sickle. Analog horror at the source: the sun-faded hunter's orange, the dirt on its edges, the scar; never gore.

THE PIPE (no new drawing code; BEASTS 2's, ANIMATION's, CAMP FIVE's, run on one more animal):
1. tools/bohemia_beasts_every_beast_its_own_body.py: 'war_dog' in BEASTS (its measurements), its coat in paint(), its stride;
   `flop='both'` and `flop_pose` (both ears rose-folded; the mutt keeps its one flop). model -> reference/models/bohemia/own_body/
   war_dog.glb; pose, render, pack -> slices/fight_rig/beast_war_dog.webp (stand, walk, bite, hit, fall, eight facings, 92 x 93).
2. tools/bohemia_dogs_one_one_dog_one_body.py idles war_dog: ANIMATION's beast idles (sniff, pant, shake; pose_beast) laid on the
   SAME posed model and rendered by the same master rig, camera and length; packed the idle tool's way (its cut, its palette from
   the fight sheet, its rim) and MERGED into slices/rig_idles (the idle tool's own pack wipes the folder and repacks from local
   renders that are not in git: run here it would have deleted every man's idles). -> slices/rig_idles/beast_war_dog_beast.webp.
3. tools/bohemia_camp5_the_dog_at_rest.py --dog war_dog pose|render|pack: the dog by the fire (lying head up, asleep head down)
   from the same model; its pack now keeps every dog's row. -> slices/camp_dog/beast_war_dog_rest.webp.
4. tools/bohemia_camp5_the_dog_icon.py: the icon (shop, stash, ACCESSORY slot, the fight's turn strip) is the war dog's own
   standing frame. -> slices/market_icons/a_guard_dog.png.
5. records/target/bb/hounds.json: the guard dog's look.fight is slices/fight_rig/beast_war_dog.webp, look.model the one model,
   look.breed what it is (draft:true).
6. slices/BOHEMIA_FIGHT.html __ONE_DOG_ONE_BODY__: dogLook(): a dog of his wears its own row's look (rigBeast, bodyK); the dog on a
   man's belt has its sheet asked for with the men's (standingSheets), so it is drawn the moment it is let go. A row with no look of
   its own falls back to its kind as before.

THE WILD ONES TOO (the same root, the same step): `idles feral_dog_shepherd,dire_wolf,cave_hyena` re-rendered their idles from
their own bodies. Overlap now 0.96 to 1.00, coat gap 1 to 8. No animal in the fight changes body when it stops.

THE MAP draws no dog (measured: nothing on the map reads a dog's picture; his dogs are in his CREW and stash as the icon). The
camp, the fight and the icon are every place his dog is drawn, and all three are now the one model.

## 3. PROOF

Pictures: records/target/dogs_one/one_body/ (jpg): the whole sheet beside the idles beside the coyote and the wild mutt; the camp
and the icon; and his late save's road fight with the dog let go on all three glasses (phone upright 390x844, phone on its side
844x390, laptop 1920x1080 'widescreen'), BEFORE and AFTER.

AFTER, his late save, every draw of his dog by sheet (see section 5 for the run's numbers).

## 4. GATES

ONE DOG, ONE BODY (new, in the suite): 7/0. D1 his dog's own look, every move, never a wild animal's; D2 one model under the fight
sheet, the idles and the camp; P1 the pixels (his dog: resting idle overlap 0.95 to 0.98, coat gap 5.5, camp 4.8, icon 0.4; the wild
three 0.96 to 1.00); L1 his late save, LET GO, AUTO, every draw from its own two sheets. PLANTED: --plant wild 4/3 (D1, D2 and the
LIVE L1 red: 1,036 draws named off the wild mutt's two sheets), --plant coyote (D1, D2, P1 red), --plant idle (P1 red: overlap 0.13,
coat 67.8).

The pre-push pass. After the last rebase (BUILD 12/15r on 5b363a56e, AUTO TWO's dogs-wait in the same fight file): ONE DOG, ONE BODY 7/0
(live leg: 933 idle, 7 still, 44 walk, all its own), DEMO BUILD 25/0, PAGES PUBLISH 31/0, THE SHEETS ARE PACKED 4/0. Before it (12/15p on
423c68191, the same dog work):
DEMO BUILD 25/0, PAGES PUBLISH 31/0, THE SHEETS ARE PACKED 4/0, A SHEET IS READ ONCE 4/0, THE FIGHT HOLDS WHAT IT DRAWS 6/0 (alone; 5/1 when three browsers shared the box: its G3 caught his man's
turn mid-tear), THE DOG FOR SALE 12/0 (alone; 11/1 under the same load), EVERYBODY IDLES 39/2 (main 38/3; the two reds are men's
idles: P1 the 24 beasts and the men with none, R5 four rolled men's feet on the map), THE PACKERS MERGE 4/0, THE BEAST IN EIGHT 26/0,
THE DOG BY THE FIRE 10/1 (red on main too, the same leg: D6 DESI's night watch off the sideways glass at -46 of 844; CAMP's, not the
dog), THE DOG FIGHTS LIKE BATTLE BROTHERS 14/0 (alone; 12/2 under the load, its second and third fights never came up). Full suite unmeasured since the last SUITE LINE (main d97cecd3); none of its listed reds are this lane's.

## 5. NUMBERS FROM THE RUNS

AFTER, his late save, a road fight, the guard dog let go by the man whose turn it was, then AUTO; every draw of his dog by sheet:

| glass | stand (still) | stand (idle) | walk | hit | fall | from any other sheet |
|---|---|---|---|---|---|---|
| phone upright 390x844 | 23 fight_rig/beast_war_dog | 881 rig_idles/beast_war_dog_beast | 22 | 31 | (alive at the end) | 0 |
| phone on its side 844x390 | 16 | 333 | 39 | 21 | 574 | 0 |
| laptop 1920x1080 | 20 | 678 | 58 | 24 | 228 | 0 |
| the gate's own run, upright | 19 | 989 | 57 | | | 0 |

Every move of his dog in all four runs came out of its own two sheets, both from reference/models/bohemia/own_body/war_dog.glb. The
bite never fired in these runs (the dog was hit and went down first, or stood while AUTO held it); its six columns are the same
fight sheet (D1 checks every clip is there, P1 the pixels).

In the fight, at the glass's own size, it reads as a dog: a stocky brindle catch dog, blocky head, small folded ears, a thin level
tail, the orange collar, white feet (records/target/dogs_one/one_body/AFTER_*_glass.jpg). The fight's daylight lifts the dark coat to a
warm grey-brown on the board; the shape, not the colour, is what keeps it from ever reading as a coyote.
