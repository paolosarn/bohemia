# GUNS ONE: A SHOT IS FELT (12/15/26; VAMILY rule 663 (a) to (g); ask rows 1230, 1238, 1254)

## s1. His words, the rule
- 1230: 'IF MFS ARE SHOOTING AT ME AND I HAVE A SHIELD AND IT MISSES ITS BC OF MY SHIELD FUCK IT I WANT TO SEE AN ANIMATION OF THE SHIELD
  SAVING SOMEONE FROM GETTING SHOT... GUNS FEEL A LITTLE LIKE PEA SHOOTERS TO PEOPLE WITH REALLY GOOD ARMOR. MAYBE IT CAN HURT THEIR MORAL OR
  NERVE A LITTLE MORE... THINK ABOUT WHAT I SAID AND WHATS BEST FOR THE GAME'
- 1238: 'BUT DONT MAKE THE SHOTS LIKE DESTROY NERVE EITHER. JUST REALLY THINK ABOUT THE NUMBERS... HOW DID BATTLE BROTHERS DO IT RIGHT???'
- 1254: 'THE ACCURACY SHOULD DROP FOR FARTHER PEOPLE IF YOU GOT ENEMIES RIGHT IN YOUR FACE... IF I SWARM THE GUN PEOPLE WITH MY MELEE PEOPLE THEY
  SHOULDNT PRIORITIZE SOMEONE WHO IS FAR AWAY... SAME THING WORKS TH OTHER WAY AROUND TOO'
- Rule 663: (a) the shield's save seen, the shield wears; (b) armour stops the round, not the blow; (c) gunfire takes nerve, a nudge;
  (d) every number in TUNING's one table beside Battle Brothers'; (e) shown, never told, three glasses; (f) Battle Brothers sets the
  scale; (g) a gunman with a man in his face shoots the man in his face, both sides.

## s2. Battle Brothers first (the wiki in the repo: reference/library/grok/wiki/PAGES_ALL.tar.gz, bb_all/; the rows of records/target/bb/rules.json quote them)
1. THE HIT CHANCE. 'ranged skill - ranged defense' (bb_all/0424_Combat Mechanics), on a d100, never under 5 nor over 95 (bb_all/1002_Hit
   Chance: 'Hit chance for regular attacks cannot be lower than 5% and cannot go higher than 95%').
2. THE FALL A TILE. Each skill's own line: Quick Shot (a bow) -4% a tile, Aimed Shot -2% (+10), Shoot Bolt (a crossbow) -3% (+15), Fire
   Handgonne -10% (+10), the thrown weapons -10% (+20 or +30); the first tile not counted for bows and crossbows (bb_all/1614, 0039, 1782,
   0766, 0424). Ours rides the same lines: the RIFLE is the crossbow's row (-3), the SHOTGUN the handgonne's (-10), the PISTOL the thrown
   line, the scope its own band line (-1 a tile past two, TUNING s4).
3. THE SHIELD. It adds its ranged defence to his (buckler 5, wooden 15, kite 25, heater 15: bb_all/0141 and armor.json), doubled under
   Shieldwall (+5 for each man walled beside him); it has its own durability (wooden 24, heater 32, kite 48, heavy metal 72) and only Split
   Shield takes it (a weapon's shield damage: a longsword 12, a two-handed mace 20, bb_all/1853). A shot the shield turns is a plain miss
   in Battle Brothers: nothing shows it.
4. THE SPLIT OF THE DAMAGE. Armour takes damage x the weapon's armour damage %; the man takes damage x its armour-ignoring % less a tenth of
   the armour left after the blow; only when the armour is gone does the rest go through (bb_all/0504_Damage, 0424). A crossbow ignores
   50%, a handgonne 25%: against 300 plate a heavy bolt does about 0 to the man. That is the pea shooter he feels; Battle Brothers has it too.
5. ENGAGED IN MELEE. 'Bows can not be fired and crossbows not reloaded while engaged in melee' (the game's own loading tip, bb_all/0626
   Developer Posts); a man with a melee weapon, fists or teeth holds a zone of control one tile round him, a ranged weapon holds none
   (bb_all/0424, rules.json zone_of_control). So Battle Brothers' far shot with a man in your face is 0.
6. THE SHOOTER'S BRAIN. 'Being a ranged unit, they can target anyone they want and prefer to shoot at shieldless units or rookies, even when
   they are behind an obstacle' (bb_all/0294 Brigand Marksman; ai.json backline.soft); engaged, its bow skill cannot be used, so it steps
   out of melee or draws its side arm (ai.json backline.step_out_of_melee). It never shoots past the man on it: it cannot.
7. MORALE. Resolve is the chance to pass a check, at most 95 (5% always fails), 0 at least; a fail moves one rung (Confident, Steady,
   Wavering, Breaking, Fleeing). A blow of 15 hitpoints or more checks at -40 x his missing share; a friend dying checks at +20 - 0.035 x his
   worth + distance^2.4; surrounded +50 - 0.1 x worth capped +10; +3 a friend beside him, -3 a foe (bb_all/1316_Morale). Nothing checks a
   miss, and a hit under 15 checks nothing: a man in plate under a crossbow line never wavers from it.
8. STAGGERED. -50% initiative for 2 turns, from a two-handed hammer's Smite or Shatter, a polearm's Hook (bb_all/1867).

## s3. The real world
1. BEHIND-ARMOUR BLUNT TRAUMA. A round the armour defeats still deforms its back face into the man: of 90 rounds defeated by body armour in
   71 US law enforcement officers, the injuries ran from bruising to rib fractures, liver lacerations and lung contusions (BMJ Military
   Health, 'Behind armour blunt trauma', militaryhealth.bmj.com/content/162/1/8; the review in PMC12808206); the test standard allows up
   to 44 mm of back-face signature in clay and calls it a pass. So a stopped round is a blow, never nothing, and never the wound it would
   have been.
2. SUPPRESSION. The US Army's suppression studies: suppression falls off about linearly with how far the round passed (the lateral miss
   distance, within the distances fired), rises with the volume of fire, and a near miss heard and seen suppresses more than heard alone
   (DTIC AD0519874, ADA071116; ARL-TR-9277 models the crack reaching the listener). So a round past his ear moves his nerve a little, a
   wide one less, a belt of them more.
3. POINT-BLANK UNDER ATTACK. A man with someone swinging at him from arm's length cannot aim at anyone else; he can put his muzzle into the
   man on him (contact shots are the common close-quarters pistol shot; a long gun is clumsy there, which is our rifle's -10 at one tile,
   rule 187). Battle Brothers bars the bow outright; ours keeps the gun, as he asked ('a pistol at arm's length is real').

## s4. The before, measured (tools/bohemia_guns_one_a_shot_is_felt_probe.js, OFF=1 on the same tree; 60 seeded fights a setup)
His late save's twelve (the dump of a real road fight off his day-52 save: his three founders and nine hires at their levels), dressed in
the armour he says he buys (reinforced mail to coat of plates, kettle hats to full helms; the founders keep their pistols and car doors),
against bands heavy with guns (house crossbows, marksmen, the casino's shotguns, the takers' darters, brigand melee in front).
- ARMOURED: a gun's round his armour held: 900 such hits, 5.6 health each on average, 474 of them (53%) took exactly 1 (the pea shooter).
- SHIELD: 382 shots at his shield men; the earlier run of the same probe counted 39 misses in 255 that were the shield's doing (the roll
  inside the points it adds): every one a plain miss on the glass.
- ENGAGED, THEIRS: 317 shots by their gunmen with a man of his in their face; 156 (49%) at a man past him, at 51.5% on average.
- ENGAGED, HIS (AUTO): 38 shots; 16 (42%) past the man in his face, at 52.3%.
- SWARM (two of his melee placed beside each of their gunmen before round one, two of theirs beside each of his): theirs 74 of 419 past
  (18%) at 55.9%; his 300 of 751 past (40%) at 42.1%.
- Won 60 of 60; 8.3 rounds; in a won fight 0.87 of his men down, 4.35 at Wavering or worse at some point, 1.53 at Breaking or worse.

## s5. What was built (slices/BOHEMIA_FIGHT.html, __A_SHOT_IS_FELT__; every number ours.a_shot_is_felt, with its beside_bb)
| piece | ours | Battle Brothers | why |
|---|---|---|---|
| (g) far shot with a man in his face | chance x 0.25, never over 10, the floor 5 still holds | 0 (cannot fire) | his 'never zero, a pistol at arm's length'; the shot at the man in his face untouched |
| (g) every shooter's brain | the man in his face first (faceFirst in blowsHere, bestTarget, ourTarget; no volley past him) | cannot fire, steps out | both sides, his AUTO and theirs |
| (g) the board | every ring past the next tile hatched like a weak ring, no number | none | shown, never told |
| distance a tile | rifle -3, shotgun -10, pistol the thrown line, scope -1 past two, bow -4 | the same lines | checked every tile past each sweet spot's start (gate G5) |
| (b) blunt share | a gun's round the armour holds: never under 0.12 of the round | (damage x ignore) - armour x 0.1, often 0 | BABT: a rifle's 45 is 5, a close shotgun's 60 is 7 |
| (b) the armour | chewed by its Battle Brothers share (60 to 90% of the round) | the same | unchanged |
| (b) slowed | -25% initiative on the next round's order | Staggered -50% for 2 turns (a hammer) | half a hammer's blow, one round |
| (c) a hit under 15 | a check at resolve + 45 less 40 x his missing share | no check | resolve 45 holds 90 in 100; a friend dying is about resolve + 13 |
| (c) a near miss | resolve + 60 (holds 95 in 100 from resolve 35), only when the roll fell within 20 of the chance or the shield took it | nothing | suppression falls off with the miss distance |
| (c) heavy | a belt's burst or a rocket: 10 harder | none | volume of fire |
| (c) the cap | gunfire takes him down one rung a round at most | none | one volley never breaks a steady man |
| (a) the save | a ranged miss with the roll inside the shield's points | a plain miss | his 'I want to see the shield saving someone' |
| (a) the wear | 0.15 of the round off the shield (a rifle 7); at nothing it splits, off his arm for the fight, home with him | durability, only Split Shield takes it | a car door turns 3 or 4 rifle rounds, a riot shield 6 or 7 |

THE LOOK AND THE SOUND (shown, never told): on the landing's beat the man is rocked back behind his shield (the block's own rock,
wBlockLand, his shield up), a white flash and sparks fly off the steel (the car door, the crash bar) or white chips off the polycarbonate
(the riot shield) at the spot the round struck, found on the shield's own pixels; the spot keeps its mark for the fight (a punched hole in
a dent with a torn bright rim in steel, a white star in the polycarbonate), and moves with the shield on every facing. The sound is the
round's own (engine/bohemia_bullet_lands.js, real CC0 recordings): the car door is a car's steel and glass and rings (cover_car and the
ricochet's bell), the crash bar plain steel and rings, the riot shield a hard dead crack (cover_wood, the nearest real recording the sprite
holds: SOUNDS may cut a real polycarbonate one). A round the plate held is heard as the plate (its ping and the knock of the man under it),
no longer as flesh. A shield worn through comes off his arm on the beat after the round that split it.

## s6. The after (60 fights a setup, the same seeds)
- ARMOURED: 959 hits the armour held: 7.4 health each, 65 (7%) took 1 (was 53%); the armour chewed 29 a hit (28.4 before).
- SHIELD: 75 saves seen (534 shots at shield men), none split in a whole fight.
- ENGAGED: theirs 2 of 295 past the man in their face, at 10%; his 0 of 58. SWARM: theirs 2 of 367 at 9%, his 1 of 569 at 10%.
- NERVE: falls straight from gunfire 2.2 a fight among his twelve (110 hit, 24 near miss in 60). Every fall of his men's nerve: 454 -> 795.
- Won 58 of 60; 9.2 rounds (8.7 in the won ones, +5%). In a won fight: 1.26 of his men down (0.87), 5.48 at Wavering (4.35), 2.50 at
  Breaking (1.53).
- SWARMING THEIR GUNNERS NOW PAYS: the swarm setup's fights went 7.9 -> 7.3 rounds; his men's nerve falls 1,077 -> 999.
- THE TRIALS (40 fights each, kept in the row's 'tried'): nerve.hit 35 and near_miss 50 with every miss a near miss doubled every fall of
  nerve (282 -> 557); 45 and 60 took it to 414; only near misses (20 points) took gunfire's own falls 107 -> 88; hit 55 took them to 61
  but then a hit shook a man of resolve 45 no more than a near miss. Kept 45, 60, 20.
- WHAT MOVES THE REST (the same 60 fights with blunt.share 0, the nerve on): won 60 of 60, 8.2 rounds, 0.80 of his men down (0.87
  before), 2.47 at Breaking, gunfire's own falls 1.8 a fight. So the blunt blow is what makes guns hurt the plated man (more men down,
  +0.5 round, 2 fights of 60 lost to the gun-heavy bands), and the nerve is what moves Breaking by about one man of twelve a fight: from
  1.8 falls a fight straight from gunfire, the rest friends breaking beside them (Battle Brothers' own ally checks). A nudge on Battle
  Brothers' own ladder: his struck check alone (15 or more) would have failed a man at three quarters 65 times in 100.
- Fights stay quick: his 9/29 ruling (a routine fight 2 to 4 minutes, a tough one never past 15) holds at +5% rounds.

## s7. The gate: gates/a_shot_is_felt_gate.js (registered as A SHOT IS FELT, with --plants), 19 of 19
T the table; A1 the save plays; A2 the shield wears and splits (home still); A3 the look and sound wired; B1 the blow through the plate (6
of a 50 round on 320 plate, the plate 320 -> 285, he acts later); C1 300 volleys of six rifles at a steady man in plate, never more than one
rung; C2 under three rifles a round he first wavers after 3.7 rounds on average; G1 the far shot 43% -> 10% with a man in his face, the
man in his face 51% as before; G2 their brain (a volley already called past him, the man past him nearly dead) and G3 his AUTO shoot the
man in their face 12 of 12 and 20 of 20; G4 far_most moved in the table moves the shot; G5 every gun's aim falls each tile. P1 to P7 each
planted break turns its leg red.

## s8. The pictures (tools/bohemia_guns_one_the_save_on_his_glass.js: his late save, a road fight off the town, the lineup pressed, a
round turned by a shield through the fight's own strike, its frames copied off the fight's own canvas)
Looked at, all from his late save's road fight, at the board's own zoom (records/guns_one_12_16/):
- upright_the_round_on_the_riot_shield.jpg: his pistol round into their leader's riot shield (seen edge on): the yellow burst on its edge.
- upright_the_hole_it_left_in_his_car_door.jpg: his own man YOU after their arrow: the punched hole with its torn bright rim on the door.
- sideways_the_two_saves.jpg and laptop_the_two_saves.jpg: both saves on the phone on its side and on his 1920 x 1080 laptop: the sparks
  sit on the shield, never in the air beside it; the shield moves with him.
- upright_, sideways_ and laptop_the_whole_glass_after.jpg: the whole screen after: nothing popped up, no word, the phone in its corner
  at its size, the board across the laptop's width.
Against the slop list (rule 664): no words on the glass (the nerve's reason is on his card when held, from the words file: 'took a round
from X', 'pinned down by X's fire', the second fixed from 'is pinned by', which read 'YOU is wavering: is pinned by'); nothing floats (the
spark is found on the shield's own pixels); no stand-in; the strike is four tenths of a beat, drawn every frame. Said: the spark is
small at the board's zoom (a few pixels of his), it reads with the rock behind the shield and the ring of the steel; the card offers B,
bigger and longer. This box renders the fight at about seven frames a second, so its frames were copied off the fight's canvas on the
frames the strike drew.

## s9. Not done, routed, said
- GATES RE-AIMED TO THE NEWER RULE (each with its note): EVERY WEAPON HAS ITS RANGE BANDS B7 stood a club man beside the rifleman to show
  the point-blank ring, so under 663(g) every far ring hatched; the man beside him now holds a gun (rule 103, no ring) and B7 reads the
  band's own rings (15/0). THE SHIELD HOLDS H2/H3 hold the gunfire rules off in their arms: its rookie never acts under twelve rounds of
  pistol fire from the thugs' waistbands, so the nerve broke him in both arms and the ring's melee work could not show (5/0); measured
  over 60 AUTO fights of that company against three thugs, his side wins 49 with the build on, 45 off.
- FOUND (ask row 1284, FOR AUTO): AUTO PLAYS SMART H4's idle leg went red on one fight of 24 (wolves fight 1): a new path of the dice
  leaves his last man (a club, Wavering) on his tile five rounds with five wolves two to four tiles off, 'no tile nearer' (they stand
  behind a storey he cannot walk to); no gunfire nerve fired in that fight; 0 of 24 with the build off. Its H4 first leg is red on main.
- REDS SEEN THAT ARE NOT THIS BUILD (the same with ours.a_shot_is_felt off): THE FIGHT READS ONLY SOURCED NUMBERS 7/3 (typed numbers in
  lines on main), THE CELL VEST V9, A MAN'S NERVE OVER HIM and RETREAT R7 and THE BULLET LANDS' 'nothing threw in the demo' (a page error 'Converting circular structure to JSON': FOR GRIP ONE, gripBody
  keeps the man inside his own grip record, v._gripB.at = v, and something stringifies the man).
  EVERY SHOT IS FELT S6 and S8, AUTO AT 4X A2/A3, EVERY MAN ACTS ON AUTO and THE STAFF FIGHT TOO ran under a loaded box (four jobs, the
  last two hit a 7-minute cap): unmeasured here, not claimed green.
- THE WEAR GOES HOME: a shield's wear and a split live inside the fight; the company keeps the shield whole between fights (it has no
  shield durability yet). FOR CAMP: carry shieldLeft home with the armour's wear and let camp mend it.
- A REAL POLYCARBONATE CRACK: the riot shield borrows the hard door knock. FOR SOUNDS: a real recording of a struck polycarbonate sheet.
- FOR THE COORDINATOR: in the late-save tool's road fight his nine hires fight with fists and no armour (their gear is all null in the
  save it writes), so any lane checking 'armoured men' off that save sees bare men; this lane dressed them in the probe.
- An arrow saved by a shield plays the bow's miss, not the steel; the look is the same.

[bb a shot: Battle Brothers never lets the bow fire with a man in its face and never checks the nerve under 15 hitpoints; ours keeps the
pistol at arm's length, drops the far shot to a tenth, and lets the round on the plate land as a blow and a small nudge]
[analog horror: the shield's spark is a camcorder's blown white for two frames; the hole stays on the door like a stain on the tape]
