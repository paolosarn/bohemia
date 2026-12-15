# ARMS ONE: EVERY MAN WHOLE (12/15/26)

Lane ARMS ONE (opened by the coordinator 12/15; this session's link is in the commit). Ask row 1196.
Paolo 12/15 on his phone: 'weapons arent loading in combat'. His screen: records/paolo_screens/PAOLO_NO_WEAPONS_IN_THE_FIGHT_12_15_26.png
(a desert fight, three men with their mood faces over them, flat grey and one blood-red, no weapon in any hand).

## s1 Measured first (before anything changed)

Tool: tools/bohemia_arms_one_the_fight_in_his_hands.js. His late save (the coordinator's seed: day 52, 44,000 batteries, ten killers),
a road fight off the town, every man of his handed a real weapon (greataxe, pump shotgun, lever rifle, warbrand, snub revolver, boar
spear, light crossbow, military cleaver, pike, scoped deer rifle, falchion, two-handed mace), AUTO, 90 s. Every draw of a sheet while a
man is drawn is counted and sorted: his body (a sheet of his own look), his weapon (a gun sheet, an own gun, a melee thing's layer), or
another look's sheet (a stand-in). His phone's way: the CPU slowed 4x (the slow-phone paths switch on), the fight at night (his picture).

| 390 x 844, CPU 4x, night | melee men: draws with the weapon | gun men | another look's sheet |
|---|---|---|---|
| before MEMORY ONE's 12/14m (the whole sheets, served from git) | 82.9% | 90.5% (count without the behind-him marks) | 0 |
| main as shipped (12/14m, MEMORY ONE's held cells) | 70.4% | 99.5% | 0 |
| this build | 99.5% | 100% | 0 |

The other two glasses, the way it was (window.__ARMS_OLD: MEMORY ONE's cells as shipped), at full speed with 30% of the first asks of the
men's picture files dropped and every one 0.9 s late (a phone's lost fetch and slow decode), 60 s on AUTO: 844 x 390 melee 82.0% (10,314 of
12,577 draws with the weapon), guns 98.0%; 1920 x 1080 melee 85.4% (10,151 of 11,892), guns 98.4%; no draw from another look's sheet.
The same on this build: 100% on all three (s3, the gate).

THE CAUSE, newest suspect first:
1. MEMORY ONE 12/14m (THE FIGHT HOLDS WHAT IT DRAWS). The held, melee and idle sheets are held as cells of only the facings a man has been
   drawn in, built off the glass six at a time. A man whose facing was not built yet was held on his last cell for 400 ms and then drawn
   AS BEFORE: for a man with a blade, a club, a spear or a two-hander that is his bare fight sheet, EMPTY HANDS until the cells came. At 4x
   only 6 cells were built in the fight's first 10 s against 394 misses; and every turn back to a facing swept 10 s earlier started it
   again. Measured: 30% of a melee man's draws bare (the pike, the warbrand, the two-handed mace, the greataxe: 166 to 180 of 392 draws).
   Guns kept their gun (the as-before path draws the gun sheet), which is why it reads as 'weapons', not 'men'.
2. A file that failed once was never asked again: the held and melee tables (rig_hold.json, rig_melee.json and each look's), a look's
   idle cells (engine/bohemia_idles.js), the armour sheets (engine/bohemia_wear.js), the own guns' sheets and table, the atlas index.
   On a phone's dropped fetch that is a man bare (or out of his armour) for the whole session; on the published site a lost atlas index
   sent every man to a whole sheet the site does not ship.
3. SEEN ONE's 12/14g and MEMORY ONE's 12/14d: measured, not the cause (no man drawn without his body; the face waits with him).

THE GREY AND THE RED, measured: no man was ever drawn from another look's sheet (0 in every run, day and night, all three glasses). The
flat grey is the night's moonlight on his men (the fight's night pass: a third of his colour taken, the moon's blue, a dark man lifted;
COOK's [every enemy reads at night] and rule 73's 'night you can read'); the same picture by night on the build before 12/14m (side by side
in s4). The blood-red man is the hit's red flash (rule 145(a): ours.gore.flash_alpha 0.5 for three quarters of a beat) over a man soaked in
his own blood (the hurt shows on him at a quarter of his blood). Both are the fight as designed, caught in one frame; this lane changed
neither (a look is his to judge). What was missing was the weapon.

## s2 The build (slices/BOHEMIA_FIGHT.html __EVERY_MAN_WHOLE__, engine/bohemia_idles.js, engine/bohemia_wear.js)

- HIS KIT: every sheet a man can be drawn from as he is armed, read off the tables: his held sheet (and its guns with a gun); his melee
  keys of the group his thing needs (one hand, two hands, a shield, a bow) and each thing's sheets the way meleeDraw reads them (his own,
  his gang's, whose things his gang holds; YOU's only for a thing none of those has); his idles' set (carry with a gun, bare with nothing)
  and their guns; his gun's own fight sheet. engine/bohemia_idles.js BohemiaIdles.kit(look, set, gun) says which idle sheets.
- A FACING IS HIS ONCE EVERY SHEET OF HIS KIT HOLDS IT. Until then he is drawn in the last facing that was whole (he turns late, never
  bare); the new facing is asked on every sheet of his kit at once; the facing he is drawn in is kept from the sweep (every living
  man's, drawn this frame or not). His pose is read once a frame before his facing is decided (poseOf, kept for that frame).
- A MAN WITH NO WHOLE FACING YET WAITS, face and all (his standing screen law 15: it waits, invisible, and appears once, as itself).
  The fight's open waits behind its loading screen for every standing man's first whole facing (ARMS_OPEN_MS, 8 s at most); the tables
  are asked while the board bakes (armsWarm) and every man's first facing asked together, each sheet's file fetched the moment it is
  asked (the line serves them together), each sheet decoded once for every facing the open needs.
- DROPPED IS FETCHED AGAIN: every one of the loaders in s1 item 2 asks again after 1, 2, 4, 8 s; a cell sheet whose file failed is
  fetched again (its broken bytes never kept). A sheet that failed three times and kept him waiting 8 s is let go from his kit (he is
  drawn as before, never invisible for good). A man already on the board whose things change (the bag's swap) is never taken off it.
- MEMORY: MEMORY ONE's way, only the facings men are in. s3 has the numbers.
- window.__ARMS_OLD: the way it was (MEMORY ONE's cells as shipped). window.__ARMS_NO_RETRY (with __IDLES_NO_RETRY, __WEAR_NO_RETRY):
  no file asked again. Both are the gate's plants.
- No VOTE card (rule 580: a fix, not his look or sound choice).

## s3 After (BUILD 12/15n - EVERY MAN HOLDS HIS WEAPON)

THE SAME FIGHT, the tool, 390 x 844, CPU 4x, night, 90 s on AUTO (records in the session's scratch, numbers here):

| | melee draws with the weapon | gun draws | another look's sheet | men left waiting after the open |
|---|---|---|---|---|
| main as shipped (window.__ARMS_OLD) | 70.4% (2,861 of 4,063) | 99.5% | 0 | - |
| this build | 99.5% (4,364 of 4,385; the 21 are the tool arming his men after the open, a bag's swap) | 100% (5,635) | 0 | 0 |

THE GATE (his late save through the demo, his killers armed before the open, 30% of the first asks of the men's picture files dropped and
every one 0.9 s late, AUTO 24 s), EVERY MAN IS DRAWN WHOLE 17/0:
- W1 every draw of an armed standing man with his weapon (or behind him by the tables): 100% upright (2,668), 100% sideways (2,737),
  100% on the laptop (3,760). The open waited for every man: 2.4 s alone upright; 4.1 to 6.9 s with five browsers on this box at once.
- W4: 63 or 64 files dropped a glass, every one fetched again (4 to 9 cell builds failed first and were built again).
- P1 __ARMS_OLD (the way it was): 60.7% of draws with the weapon (2,368 of 3,903; the pike, the warbrand, the greataxe), red, his picture;
  an earlier run 50.8%. P2 __ARMS_NO_RETRY with every first ask dropped: 45.8%, red.

THE MEMORY (MEMORY ONE's win kept): THE FIGHT HOLDS WHAT IT DRAWS 6/0, G1 the people's pictures at the peak 188.9 MB against its 200 MB
budget (its ship 165.8; the whole sheets 336.1 MB in the same run): the kit holds every sheet a man may need in the facing he is in, not
only the ones drawn so far (rig_hold 53.1, rig_idles 23.0, rig_melee 18.8, fight_rig 93.7). Its 'drawn as before' 96 a minute against
the whole sheets' 300 (it was 360 against 278). At 4x by night the fight's pictures held (FIGHT_PICS, with the night's and the hurt's
cells): whole sheets 232.8 MB, MEMORY ONE 177 to 195, this build 172 to 204.

THE OTHER FIGHT GATES on this build: EVERY MAN IS SEEN 84/0, THE MEN FROM CAMP ARE DRAWN 6/0, THE FIGHT HOLDS WHAT IT SHOWS 13/0, THE ARMOUR
HE WEARS SHOWS 18/0, THE MASK COMES UP TO TALK 6/0, DEMO BUILD 25/0; A MAN IS DRAWN ONCE 14/3 run alone on this build and on main's own
fight (BOHEMIA_SERVE_OVERLAY): the same three reds both ways (M2, M3, M2n), M5 green both (77% and 60%; 107% when three gates ran at once).

## s3b BUILD 12/15q - YOUR MADE MAN HOLDS HIS WEAPON TOO

The made man (the barber's, look 'main', CHARACTER TEN) was left out of the kit in 12/15n (his body is composed on the page). The things
in his hands are YOU's sheets (laid over his own fight sheet), held per facing like everyone's, so he could still be drawn empty-handed
while YOU's facing came. Now his kit is YOU's things' sheets and his gun's sheet, the same rule as every man. THE MAN IS PARTS 18/0; MAKE
YOUR MAIN GUY 12/3, the same three reds on the fight before this lane (M3, M4, M7: the crew screen and the map, not the fight); EVERY MAN IS
DRAWN WHOLE --quick 6/0 on main with AUTO TWO's 12/15p under it (100% of 17,695 draws; the plant 77.1%).

## s4 Pictures

records/target/arms_one/: ARMS_ONE_PHONE_PORTRAIT.jpg, ARMS_ONE_PHONE_LANDSCAPE.jpg, ARMS_ONE_WIDESCREEN.jpg (this build, his late save,
pictures dropped and late: rifles, spears, the pike, the blades in their hands; the sideways one caught a blow's white flash),
ARMS_ONE_PLANT_OLD_PHONE_PORTRAIT.jpg (the way it was: the road's men standing with empty hands, his picture),
ARMS_ONE_PLANT_NORETRY_WIDESCREEN.jpg, ARMS_ONE_NIGHT_THE_SAME_BEFORE_AND_AFTER_12_14M.jpg (the same night fight on the build before
12/14m and on main: the same grey men, so the grey is the night, not the held cells).

## s5 The gate: EVERY MAN IS DRAWN WHOLE (gates/every_man_is_drawn_whole_gate.js)

His late save through the demo, his killers armed before the fight opens (the fight's orders armed as the shell hands them), the men's
pictures dropped (30% of the first asks fail) and late (every one 0.9 s), AUTO for 24 s, at 390 x 844, 844 x 390 and 1920 x 1080.
W1 every drawn armed man holds his weapon (or the tables say it is behind him) in at least 99.5% of draws; W2 never another look's sheet;
W3 every standing man drawn, the open waited for him; W4 dropped files asked again. P1 planted __ARMS_OLD red (his picture); P2 planted
__ARMS_NO_RETRY with every first ask dropped red.

## s6 Lines

- [bb the brother's sprite] Battle Brothers draws a brother as one stack (body, armour, helmet, the weapon in his hand) that is either all
  there or not drawn; a brother is never on the field without what he holds. Ours now waits for the whole stack, then holds it.
- [analog horror] A man whose hands are empty for a beat read as a tape glitch nobody meant. A frame that holds is the tape's own look:
  he turns a beat late, like a frame the deck could not read yet, and lands whole.
