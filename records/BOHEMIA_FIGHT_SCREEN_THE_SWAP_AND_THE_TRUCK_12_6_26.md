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

## PROOF
Pre-push on 12/6g: THE SWAP SAYS SWAP 11/0, VOTE TAB 66/0, DEMO BUILD 25/0, PAGES PUBLISH 31/0, F527 16/0, THE BAG AND THE MAN 22/0, THE
MAN'S CARD ON THE PHONE 18/0 in the part that ran. On 12/6n: A HIT SAYS WHAT IT DID 10/0, VOTE TAB 66/0, DEMO BUILD 25/0, THE FIGHT'S
WEIGHT 7/0 (alone; three legs red under four parallel boots, a load flake). Red the same on clean main, not this lane's: THE PATCH LAYERS
R2 (FIGHT 456 > 422) and R5 (92 > 90), BUILD SIZE 13/8 (the inventory 57 days stale). Rule 512: the fight page +3.6 KB, the phone +1.4 KB,
the crew screen +1.2 KB; two VOTE pictures 61 KB and 176 KB.

[bb Battle Brothers' log writes the health and the piece apart; its bag swap is 4 AP, Quick Hands the first free; ours says both on the tag and SWAP on the button]
[analog horror: the receipt over the man itemises what came off him, steel first, then blood]
