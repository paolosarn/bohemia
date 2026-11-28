# THE BRIGAND IS ONE MAN (CHARACTER 4, 11/28/26; STAFF's routed row, handoffs/STAFF.md (c); rules 482, 495; ONE ID, ONE WHOLE PERSON)

BUILD 11/28u - THE BRIGAND IS ONE MAN. VOTE character4-the-brigand-redressed-11-28. Tabs: RUN (his place: the brigand; a fight he
stands in; the map where the place's people walk).

## 1. MEASURED (STAFF, and again here)
The brigand at his place is person_town_43 (records/target/bb/retinue.json). His still (10/23) wore a GRASS WRAP COAT: the outfit step
(tools/bohemia_character_the_outfit.py) found his roll's SHOULDER LONGLINE and ASH WRAP COAT read as one garment (72 and 70 of 255) and
swapped the coat to the same cut in grass, the one colour of it that read apart. From 10/24 rule 159 taught the outfit to refuse grass,
cobalt, teal and signal red, so every build since came out in another coat: his fight sheet (STAFF's 11/22) was grey, his still and his
map cell green, and STAFF's towns pack refused his 'drink' (a Stand that does not match the still keeps nothing: shape 0.988, colour
25.6 against 5). One id, three looks.

## 2. THE FIX, AT THE SOURCE
His roll (records/run2/BOHEMIA_RUN2_THE_PEOPLE_ROLL.json): the top is a BONE SHOULDER SHIRT under the same ASH WRAP COAT, so the two
read apart (rule 129, layers that show) and the outfit has nothing to swap (its note now: 'the sleeve ends short of the cuff under
it'). Re-made through every set he is drawn in, each owner's own command:
- the street pass and his faces (RUN TWO's make), his fight renders (RUN TWO's fight-make), his idles and carry (ANIMATION's
  person_one), his walk for the fight sheet (STAFF's camp bodies walk: the committed walk frames were green and were re-rendered);
- packed by each owner's pack: STAFF's camp bodies pack (his fight sheet in YOU's cell; his face tile on faces_camp.webp, which the
  pack now cuts again for a man of its run already on the strip: before this it kept the old tile, 7 green px of collar);
  ANIMATION's people_pack (his bare idles, his map idle cells on map_town_4, the cells of the other eleven cut back from the committed
  sheet); the fight's carry idles were added (fight_person_town_43: 82 rolled men had them, he did not);
- THE MAP'S SHEET (slices/rig_mix/town_4.png, RUN TWO's bake of twelve men): the other eleven men's renders are not on this box
  (.gitignore'd), so a whole bake would need all twelve re-rendered. NEW in the bake's own module (tools/bohemia_bake_the_rig_cast.py
  bake_rows): one man's rows re-laid with bake()'s own rule (the picture's middle on the cell's middle, his eight standing turns'
  lowest painted row on the cell's ground line), the sheet held to 256 colours as bake() holds it (the other eleven's pixels move by
  at most 2 of 255, the requantize a whole bake also does); then CHARACTER 3's map atlas and the fight's atlas.
MEASURED AFTER: his still, his fight frame, his map cell and his idles are one man (the card); ANIMATION's pack matched his Stand to
his still (it keeps a man's still on a mismatch, and packed him).

## 3. FOR STAFF (routed back)
His Stand now matches his still: render his 'drink' (ANIMATION's person_one), pack it, put him in rig_staff.json and give the brigand
"work": "drink" in the one table, as STAFF's handoff planned.

## 4. GATES
THE MAP'S PEOPLE ARE PACKED 9/0; EVERYBODY IDLES 37/4 (main's four: P1's list is every nine-enemies, boss and champion look without
idles, ANIMATION's; C3 three beasts; R5 and W4 other rolled men; nothing of town_43); PAGES PUBLISH, DEMO BUILD, HANDOFF, VOTE TAB
in the commit.

## 5. THE IMPLANT WHERE IT READS (the routine's second job): MEASURED, NOT BUILT
The powered arm reads at the fight's size only on a bare forearm (CHARACTER 3's loops; on champion_heavy_1 it reads as a dark socket
and a warm dot). Every one of the fourteen rare recruits (person_rare_0 to 13, the men a player can hire) wears long sleeves or a coat,
so the arm would sit under a sleeve; nobody else is a fit without a new man. The real second piece that reads at 112 px is the LEG
(implants.json powered_knee: a socket, a knee unit, a pylon and a foot): a man with one trouser leg cut off at the knee shows a metal
shin as a silhouette. It is a body-model job (the shin under the socket must go), named for the next round, with the man who wears it
chosen with HIRES (a hire who comes back from a debilitating injury, rule 486(d), when COMBAT FIVE's rule lands).

[bb Battle Brothers' brothers keep the same face and kit on the world map, the tavern and the battle; ours now does too.]
[analog horror: the same man in three places, and for a month one of them was wearing a different coat.]
