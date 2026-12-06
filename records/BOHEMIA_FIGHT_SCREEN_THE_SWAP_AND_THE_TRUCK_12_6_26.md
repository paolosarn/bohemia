# FIGHT SCREEN 8: THE SWAP SAYS SWAP, A HIT SAYS WHAT IT DID (12/6/26)

Lane: FIGHT SCREEN 8 (fight-screen-eight-01gkdyuv). VAMILY rules 520(a), 517(a) (ask row 926), 515(c) and (a) (EYES SIX's notes),
521(d) (ask row 931); 480, 482, 495, 499(h), 512. What this lane owns: what the glass draws over the fight; never the fight's brain
(COMBAT ELEVEN's) or the pool's rules (AMMO ONE's).

## 1. THE SWAP SAYS SWAP (BUILD 12/6g, 9a2b117b8; rule 520(a))
HIS WORDS (12/6): 'Is it easy to switch weapons mid combat or is it painful or is it some tiny ass button?'

MEASURED BEFORE (BUILD 12/6e, the demo, the phone upright, tools/bohemia_fight_screen_the_swap.js with BEFORE=8baf52e01): a weapon in a
man's bag showed on the phone as one of the skills' 24-point squares, the bag's picture and '4 AP'. Its word SWAP and the weapon's name
lived only in the square's hover title ('SWAP: PISTOL'), which a phone never shows. The start crew's bags are empty (the crew screen hands
gear.bag = []), so the fight shows nothing, and no screen said how to pack one: the crew screen's empty bag slot said '-'.

WHERE THE CAUSE WAS: the fight's bag square (slices/BOHEMIA_FIGHT.html, the bar's THE BAG) carried its words only in title, and the
phone (slices/bohemia_phone.js) reads the fight's own squares. Fixed there:
- the fight's square carries data-word SWAP and data-what (bagName: 'PISTOL', 'PIPE', 'CAR DOOR'), the same way COMBAT ELEVEN's row 875
  made the car door's SHIELD WALL say its word;
- the phone's P.abilities reads them (kind 'bag', word, what); the big row takes the swap after the weapon's own (drone, RELOAD, STRIKE,
  the sweeps, the dog, the kit's wall: Battle Brothers lays a weapon's skills first), a well as big as STRIKE: SWAP, the weapon's name
  under it, its AP in the corner;
- a swap the big row has no room for (three of the weapon's own already) is a wide well in the skills, two squares wide: its picture,
  SWAP and the name, the AP on the picture's corner; the wide wells go last in the grid so every square before them keeps its own column
  (the reach's edge rule counts columns), its reach one column each side;
- a man with nothing in his bags shows nothing (kept);
- THE CREW SCREEN SAYS HOW TO PACK ONE (slices/BOHEMIA_ROSTER_SCREEN.html): an empty bag slot says '+ SPARE' in gold (its label 'tap to
  pack a spare'), and a tap on it says: 'Pack a spare weapon or a car door here. In a fight, one tap on SWAP takes it in hand for 4 AP
  (Quick Hands: the first swap a turn is free).' The 4 is rules.json ap.swap_item (Battle Brothers' own, the dev blog's Quick Hands
  note), read off the rules the screen already loads (C.load()'s D.rules). draft:true.

AFTER (the same walk): upright, RELOAD 32x50 | STRIKE 32x50 | SWAP PISTOL 4 AP 32x50; the second bag a wide well SWAP SLEDGE 50x24; on its
side the same at 28.8x45 and 45x21.6; a finger on the big SWAP: light_crossbow -> dagger (his pistol), AP 9 -> 5, 'RAUL swaps the rifle
for the pistol from the bag. 4 AP.'

GATE: THE SWAP SAYS SWAP (gates/the_swap_says_swap_gate.js, registered, ~3 min) 11/0: W1 empty bags show nothing, W2 one swap is a big well
as big as STRIKE (or the wide well when the big row holds three of his own: measured on its side, YOU with RELOAD, STRIKE and SHIELD WALL),
W3 a second swap says it too, W4 a finger on SWAP swaps for rules.json ap.swap_item, upright and on its side; C1 the crew screen; errors;
planted (SWAP_PLANT: the name, the wide well and SPARE taken off) W2 W3 C1 red.

## 2. A HIT SAYS WHAT IT DID (BUILD 12/6n; rule 517(a), ask row 926)
HIS WORDS (12/5): 'in Battle Brothers you're not seeing like a -12 damage done... I'm seeing -6, -12, that's not how Battle Brothers is...
getting hit feels like you're getting hit by a truck.'

MEASURED BEFORE (BUILD 12/6g, BEFORE=9a2b117b8 on tools/bohemia_fight_screen_the_hit_says.js): the tag over a struck man (#num, numTag)
said '-' + e.hp, the health alone. Three blows laid on the fight's own queue at one man: into his helmet (armour 45, health 12) the tag
said '-12'; into his vest (30, 6) '-6'; into bare skin (0, 9) '-9'. The attack event carried the armour all along (e.armour, COMBAT
ELEVEN's hitDamage, which now reads the armour LEFT the way Battle Brothers' Case 2 does); only the line under the board said both.

BATTLE BROTHERS: its combat log writes both halves of a blow, the health ('hits X in the head for 12 damage') and the piece ('X's helmet
is hit for 45 damage'); the bars under the man drop both.

BUILT (slices/BOHEMIA_FIGHT.html, numTag and hitInto, in the tag's own place; no marked block, no hook): the attack's tag is handed the
event's own numbers {hp, armour, head}; hitInto lays the armour torn off with its piece's picture (a steel helmet drawn in SVG on a head hit,
the vest, stat_icons/armour.png, on a body hit) in steel, then the heart (stat_icons/hp.png) and the health in his blood's colour; a blow
into bare skin says the heart alone, never '-0'. The tag stays 1.8 beats from the LANDING (it was 1.8 from the swing, 1.35 after the
landing), so both numbers can be read. The pictures are fetched at boot, so the tag never shows a number without its picture. The tag's
numbers sit on it as data (data-armour, data-hp, data-head), cleared when the next tag starts. No word on the ground (46f): numbers and
pictures only.

AFTER (the same walk): '[helmet] -45 [heart] -12', '[vest] -30 [heart] -6', '[heart] -9'. On AUTO to the end, upright: 12 hit tags against
13 landed blows, 10 with the armour, 0 unmatched ('-33 -14', '-23 -11', '-20 -22'); on its side 11 against 11, 10 with the armour.

GATE: A HIT SAYS WHAT IT DID (gates/a_hit_says_what_it_did_gate.js, registered, ~3 min) 10/0: H1 the helmet, H2 the body, H3 bare skin,
H4 on AUTO every tag is an attack event's numbers in S.log, upright and on its side; errors; planted (HIT_PLANT: the health alone) H1 H2 H4
red. THE REBUILT FIGHT PLAYS' tag leg (quarantined STALE, COMBAT's) re-aimed to the truth of 517(a): '-30 -6' or '-9', numbers only.

FOUND ON THE WAY (not changed, routed): the board's weak-ring tapes (bandLabels, 'THE FIGHT SAYS WHAT IS WEAK') write a lone '-12' or
'-7' on the ground (the shot's points lost at that ring) and '50%' (the share of damage that arrives); on the phone they stand a tile from
the hit tag and read like damage. One of the '-12's he saw may be one of these. For COMBAT / WEAPONS: a crosshair or 'HIT' cell glyph on
the chance tapes would tell them apart.

ALSO FIXED ON THE WAY: WORLD 27's naming commit (38fe3152e) set every 'sha: PENDING' in the VOTE registry to its own 62933da7e (34 other
cards, this lane's swap card among them). Put back as their owners wrote them; the swap card names 9a2b117b8. WORLD 27's own card carries
no sha field (its commit names 62933da7e).

## 3. EYES SIX'S THREE: THE PHONE'S SHAKE, TAB, THE SWITCH (BUILD 12/6r; rule 515(a), (c))
EYES SIX (records/BOHEMIA_EYES_SIX_THE_FULL_SWEEP_AND_THE_FIGHT_NOTES_12_05_26.md, 12/5s walk): 'THE PHONE'S UNCHANGED: 7.6 px upright and
7.0 sideways... the shake scales with the glass (glass_scale 0.8 to 1.6), so the phone he plays on shakes about as it did. The settings'
switch not walked.' And: 'TAB STILL DOES NOTHING'.

THE SHAKE, WHERE THE CAUSE WAS: shakeAt scaled every shake by the glass's short side in points (min(W, H) / 500, held to 0.8 to 1.6). His
phone's 390 points sit under the floor, so it shook at 0.8: 2 points for a scratch, 4 for a heavy blow, the glass's whole jolt capped at
7.2 (the old kick alone already reached that, which is why EYES read 7.6 before and after). The laptop's 768 shook at 1.54. But a phone's
point is bigger to his eye than a laptop's pixel: an iPhone point is 0.156 mm held at about 30 cm, a 14-inch laptop's pixel 0.214 mm read
at about 55 cm, so one point is 1.34 pixels to the eye. FIXED IN ONE PLACE (slices/BOHEMIA_FIGHT.html shakeScale, used by shakeAt and by
kickAt's cap, which had its own copy of the formula): a touch glass (a phone either way, a tablet: the fight's own screen class) shakes at
least ours.the_hit_shakes.touch_floor = 1.15 (the laptop's 1.54 over 1.34), so the same blow is the same size to his eye on both; a
computer keeps its short side. The phone: 2.9 points light, 5.75 heavy, the cap 10.35. MEASURED (THE HIT SHAKES THE GLASS, the phone
upright, four of his on AUTO): shakes 3.7 to 5.75 points, peak 10.44 (was 7.18 with the floor taken off); the laptop unchanged (1.536,
peak 14.32). Drafts for TUNING (tuned:false).

THE SWITCH, WALKED BY HIS FINGER (tools/bohemia_fight_screen_the_shake.js switch): the real demo on a phone upright, a road fight: a finger
on the phone's SETTINGS, on SHAKE (it says OFF, BOHEMIA_SETTINGS.shake() false), on BACK TO THE GAME; three blows laid on the fight's own
queue: 0 of 194 frames moved. The same fingers turn it ON: three blows, 38 frames moved, peak 10.35 points. (The fight reads the switch once
a second, so a blow inside the first second after the card closes keeps the old setting; nobody is in a fight that fast.)

TAB, MEASURED, NOT CHANGED: THE FIGHT'S KEYS AND THE PHONE'S THREE 12/0 on today's build: on the laptop, the focus on the game's page, Tab
opens YOU's sheet, Tab again RAUL's, Shift+Tab YOU's, the camera goes with it (0,0 -> 680,735), the browser's focus never walks.
EYES SIX's walk counted Tab as doing nothing because it read whose TURN it was before and after ('YOU -> YOU'). Battle Brothers' Tab is
the character screen's next brother, not a turn (Grok ask 105, the wiki's keyboard page: 'Tab or D selects the next character' in the
inventory; on the tactical map C or I opens the acting man's inventory), and ours is that: C or I opens his sheet, Tab walks his men.
FOR EYES: read the sheet (#drawer, its name) after Tab, not the turn.

GATE: THE HIT SHAKES THE GLASS 12/0 (S8 his phone shakes as big to his eye: a touch glass at touch_floor or more, every phone shake at least
light_px times it, the laptop on its short side; S9 the switch by his finger in a real fight; planted S8, the phone's floor taken off,
red); S1 to S7 as FIGHT SCREEN 7 built them, S3's cap now the page's own shakeScale.

## 4. THE COMPANY'S ROUNDS ON THE BAR (BUILD 12/6zb; rule 521(d), ask row 931)
HIS WORDS (12/6): 'how the fuck do I have the ability to shoot, why are my people shooting when I have no ammo... Each bullet that I buy
matches that I shoot... with a gun's rapid shoot, each round of shooting is one ammo.'

MEASURED BEFORE (BUILD 12/6r): AMMO ONE's BUILD 12/6f made the company's rounds the only ammo (FIGHT.pool(): left, start, low at
ours.gun_rounds low_at 12, dry) and nothing on the fight's bar or the phone showed the count; the man's card showed his own gun's share.

BUILT (slices/BOHEMIA_FIGHT.html, the bar's own section beside tickShot; nothing in AMMO ONE's block but one word on the export line,
'pooled', the way AMMO ONE exported 'pool'):
- #pool beside the round on the fight's bar: a cartridge (market_icons/s_rounds.png, the crew screen's AMMO picture) and ONE number;
- SHOT BY SHOT: the rules spend a whole burst the moment it is pressed, so tickPool (every frame, writing only on a change) shows the pool
  plus his rounds still in the air: an attack of his whose landing has not played yet (the press at 0.45 of its beat, each burst round a
  quarter beat after it), its cost FIGHT.pooled (a rocket its own price). A shotgun's spread and a shot gone astray are the same round,
  not more. The fight over, the number is the pool's;
- THE WARNING: at low_at (12) amber with LOW, flashing twice on the beat the moment it crosses; at none red with DRY (every gun slung, 478);
- a board with no company count (a test board) shows nothing;
- THE LOOK LAYER (slices/bohemia_ui_materials.js fightNoTop, UI's): it moves the round, the order and AUTO into the bottom bar's turn row
  and hides the top strip, so the count rides with them ('pool' in that list) on the round's own tin;
- THE PHONE (slices/bohemia_phone.js): P.man reads the bar's #pool; the phone's top line shows a brass case and the number, LOW and DRY the
  same, in the card's repaint key.

MEASURED AFTER (tools/bohemia_fight_screen_the_pool.js): the company at 14, four gunmen (a pistol, a lever rifle, a box SMG, a pump
shotgun) on AUTO: 14 changes, 13 12 11 ... 1 0, each one round, never up, three bursts among them; LOW flashed at 12, DRY at 0; 14 of 14
fired. At 30 on a laptop: 20 changes to 10, the pool's 10 at the end. The demo's road fight: the pool 80, the bar 80, the phone 80; staged
to 11: '11 LOW' on both; to 0: '0 DRY' on both.

TWO MORE FOUND ON THE MERGED TREE (after COMBAT ELEVEN's 12/6t): (1) ONE TAG, TWO BLOWS: the hit tag is one element; when two blows
overlapped, the first blow's landing (its timer) wrote its numbers into the tag the second blow had already taken, over the second man
(A HIT SAYS WHAT IT DID's H4 saw one '-22 -19' that was no blow at that man). numTag now gives each tag a token and a landing writes only if
its tag is still the newest. (2) The bar's count ran inside the frame's one long try, behind the board's own draws; it has its own try at
the frame's start now, so nothing else in the frame can hold it back.
GATE: THE COMPANY'S ROUNDS ON THE BAR (gates/the_company_rounds_on_the_bar_gate.js, registered, ~3 min) 8/0: B1 the bar shows the pool,
B2 shot by shot, B3 the warning, B4 dry, B5 a test board shows nothing, B6 the phone says it too; errors; planted (POOL_PLANT: the bar never
drawn) B1 B2 B6 red.

## 5. STRIKE SHOWS WHAT HE WILL HIT WITH (BUILD 12/6zd; ask row 943, FOUND BY EYES 7; rule 521(c))
EYES 7 (12/6, records/eyes_seven_12_06/hour_phone_12_6i/19): with the pool dry his fists are up, but the phone's big STRIKE square still showed
a pistol. THE CAUSE: the fight's STRIKE square (the phone's big STRIKE well is a copy of its canvas) drew JOB_ICON[his job]; his job stays when
the gun is slung (his perks, his card), so the picture said pistol. FIXED THERE (slices/BOHEMIA_FIGHT.html strikePic): the picture is what
is in his hands: bare fists the arm (BRAWNY's picture, the strength in a bare blow), a weapon by its own kind (the bag's club a mace's), his
job only when nothing else says (a beast's attack). MEASURED (tools/bohemia_fight_screen_the_pool.js zero phone: the company at no rounds,
every gun slung at the deal): RAUL (box SMG slung), DESI (lever rifle), CHUY (pump shotgun), YOU (pistol): all four BRAWNY; with the old
picture (STRIKE_PLANT) dagger_mastery, crossbow_mastery, crossbow_mastery, dagger_mastery. Gate THE COMPANY'S ROUNDS ON THE BAR B7 (10/0 with it).

## 6. A MAN'S NERVE OVER HIM (BUILD 12/6zj; FIGHT SCREEN 6's and 7's NEXT (1); the routine of 12/1)
MEASURED BEFORE (BUILD 12/6zd): a man's morale showed as one word popped when it changed ('wavering', pop) and a fleeing man drawn at 0.7;
a man three rounds into wavering looked like any other. BATTLE BROTHERS keeps each man's morale state on him in the fight, his and theirs
(its status icon at his bars; recalled, to be checked against the Legends copy's overlay files): a wavering man of theirs is the one to push,
a breaking man of his the one to pull back. BUILT (slices/BOHEMIA_FIGHT.html NERVE_MARK, in the bars' own block beside the champion's skull,
the cover shield, the locked car door and the tent): while he is not STEADY a mark right of his bars, after the others: CONFIDENT a filled
arrow up (green), WAVERING one arrow down (amber), BREAKING two (orange), FLEEING a white flag on a red rim; cells, never a word (46f).
MEASURED AFTER (tools/bohemia_fight_screen_the_nerve.js): staged, every man drawn with his bars wore his own state's mark, a STEADY man none,
upright and on a laptop; on AUTO 40 s: 1,501 frames, 2,072 man-frames off STEADY (Wavering 834, Confident 931, Breaking 257, Fleeing 50),
every one marked right, none on a STEADY man. Gate A MAN'S NERVE OVER HIM 4/0 (planted: the mark never drawn, red).

## PROOF
On 12/6zj: A MAN'S NERVE OVER HIM 4/0.
On 12/6zd: THE COMPANY'S ROUNDS ON THE BAR 10/0 (B7 new).
On 12/6zb: THE COMPANY'S ROUNDS ON THE BAR 8/0.
On 12/6r: THE HIT SHAKES THE GLASS 12/0, THE FIGHT'S KEYS AND THE PHONE'S THREE 12/0.
Pre-push on 12/6g: THE SWAP SAYS SWAP 11/0, VOTE TAB 66/0, DEMO BUILD 25/0, PAGES PUBLISH 31/0, F527 16/0, THE BAG AND THE MAN 22/0, THE
MAN'S CARD ON THE PHONE 18/0 in the part that ran. On 12/6n: A HIT SAYS WHAT IT DID 10/0, VOTE TAB 66/0, DEMO BUILD 25/0, THE FIGHT'S
WEIGHT 7/0 (alone; three legs red under four parallel boots, a load flake). Red the same on clean main, not this lane's: THE PATCH LAYERS
R2 (FIGHT 456 > 422) and R5 (92 > 90), BUILD SIZE 13/8 (the inventory 57 days stale). Rule 512: the fight page +3.6 KB, the phone +1.4 KB,
the crew screen +1.2 KB; two VOTE pictures 61 KB and 176 KB.

[bb Battle Brothers' log writes the health and the piece apart; its bag swap is 4 AP, Quick Hands the first free; ours says both on the tag and SWAP on the button]
[analog horror: the receipt over the man itemises what came off him, steel first, then blood]
