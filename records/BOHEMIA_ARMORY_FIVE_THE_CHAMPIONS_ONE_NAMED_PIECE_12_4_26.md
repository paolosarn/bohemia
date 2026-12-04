# ARMORY 5 (12/4/26): THE CHAMPION'S ONE NAMED PIECE (BUILD 12/4z), AND HIS NAMED GUN IS HIS OWN GUN (BUILD 12/4zd)

The coordinator's round for ARMORY FIVE B: "do ARMORY 4's NEXT, in order, at full effort: the champion's named piece first, then the
guns" (VAMILY rules 480, 482, 495, 499(h) Battle Brothers first, 503, 510). Rule 510 (one act, the nation game later) changes nothing in
this lane. Sources: only what is in this repo (reference/library/grok/wiki/PAGES_ALL.tar.gz, bb_all/...); no repository was attached.

## PART ONE: HOW BATTLE BROTHERS DOES IT (the library, read whole)
- A champion "always has a named item" (bb_all/0363_Champions.txt), and it is ONE piece, rolled by his own page:
  - bb_all/0291_Brigand Leader (Champion).txt: "25% chance of a Named Axe... / 25% chance of an Enhanced Coat of Plates (352-400) ...
    Hardened Leather Armor (126-143) / 25% chance of a Gold and Black Turban (319-362) ... Norse Helmet (137-156) / 25% chance of a
    Dragon Kite Shield ... Bandit Kite Shield"; then "Regular items (skipped if conflicting with the named one)".
  - bb_all/1249_Master Archer (Champion).txt: 70% a Named Warbow or Named Crossbow, 30% Studded Mail Armor or Hardened Leather Armor.
  - bb_all/1502_Orc Warrior and 1499_Orc Warlord: 50 a named weapon, 50 a Named Orc Heavy Shield. bb_all/0873 Goblin Skirmisher, 0865
    Goblin Ambusher, 0090 Ancient Honor Guard, 0186 Barbarian King, 1410 Necromancer: a named weapon only. bb_all/0974 Hedge Knight and
    1464 Oathbringer: a third each weapon, armour, shield. bb_all/1128 Knight, 1444 Nomad Leader, 1481 Officer, 0842 Gladiator: a quarter
    each, their own lists. bb_all/0180 Barbarian Chosen: a third each weapon, armour, helmet. 0248 Blade Dancer 75/25, 0564 Desert Stalker
    70/30, 1917 Swordmaster 70/30, 1440 Nomad Executioner 50/50 weapon/armour, 0733 Fallen Hero 50/50 weapon/shield.
  - A shield only with a one-handed weapon (bb_all/0974: "If the weapon is one-handed, a Kite Shield or Heater Shield").
- What a named piece is: bb_all/1337_Named Armors.txt (durability x1.1 to 1.25; 3 to 9 lighter, never lighter than -8), bb_all/
  1359_Named Helmets.txt (x1.1 to 1.25; 1 to 4 lighter, vision unchanged), bb_all/1382_Named Shields.txt (two of five stats better:
  durability x1.2 to 1.6, each defence x1.2 to 1.4, weight x0.7 to 0.9, skills' fatigue -1 to -3). Each table lists every named piece's
  range and its worth (2,000 to 15,000 crowns).
- It always drops (bb_all/0363: "Named weapons, armors and helmets always drop").

MEASURED BEFORE (ours): every champion carried the named piece of his weapon's class every time (ARMORY 3 round seven, 22 pieces); no
named armour, helmet or shield existed; a full `python3 tools/bohemia_armory.py write` put ORIGINS' thirty armour rows back to ARMORY 1's
source line, key order and model buckets (so nobody could add an armour row), and copied the greatsword's own shop roll (ARMORY 4's
'shop', R 60) onto The Headliner, a piece no stall sells.

## PART TWO: WHAT SHIPPED (BUILD 12/4z)
Battle Brothers' way first, then ours (rule 499(h)); every fix where its cause lives (rule 495).
- records/target/bb/armory.json (the file a modder edits):
  - 11 body rows and 12 head rows 'named' {champion} with 'bb' {page, durability, fatigue, vision, value}: Battle Brothers' own named
    armours and helmets from the Brigand Leader's lists, each in our skin, its numbers the middle of the wiki's range, its worth the
    wiki's own. THE ARMOURS: The Bouncer (Hardened Leather, 135), The Roadie (Studded Mail, 165), The Floor Man (Named Noble Mail, 190),
    The High Roller (Black and Gold, 245), The Union Colours (Heraldic Mail Hauberk, 245), The Showgirl (Golden Scale, 280), The
    Contractor (Named Sellsword's, 305), The Coin Tray (Golden Lamellar, 335), The Big Cat (Leopard; an American lion's hide, one of the
    lab's, Tule Springs, rule 'the beasts are lab-made', 340), The Vault Door (Plated Mail Hauberk, 355), The Safe Deposit (Enhanced Coat
    of Plates, 375). THE HELMETS: The Lineman (Norse, 145), The Coyote (Wolf, 165), The Sand Rider (Named Steppe, 235), The Headdress
    (Golden Feathered, 280), The Bellhop (Red and Gold Band, 300), The Rooster (Feathered Nasal, 310), The Lab Hide (Lindwurm, 310), The
    Bomb Squad (Named Nordic, 310), The Racer (Sallet, 310), The Drum Major (Heraldic Bascinet, 330), The Riot Captain (Named Conic, 330),
    The Desert Inn (Gold and Black Turban, 340).
  - 'shields' (new key), 9 rows: Battle Brothers' named shields, each its plain shield of the same shape ('named_of': its skills, its
    look) with its TWO better stats named in 'improve' at the middle of each range (designed, never rolled, as the named weapons): The
    Dragon (Dragon Kite), The Squad Car (Metal Heater), The Spinner (Golden Round), The Billboard (Pavise), The Chapel Door (Relic
    Heater), The Neon Wing (Winged), The Checkpoint (Named Sipar), The Getaway (Bandit Heater), The Stop Sign (Bandit Kite).
  - 'champion_named' (-> ours.armory_champion): the odds 'melee' (the Brigand Leader's quarter each) and 'ranged' (the Master Archer's
    70/30 and its two light armours), 'by_kind' every one of the 21 Battle Brothers champion pages above with its own odds and lists (as
    Battle Brothers' names; the tool writes our ids; a list none of our rows carries, the barbarians', orcs' and undead's, deals from every
    named piece of that part), 'order' the fall-through.
  - Names, lines and stories draft:true (WORDS). Finishes (brass, chrome, blued, bone, blood, black) as the weapons'.
- tools/bohemia_armory.py: A FULL WRITE IS SAFE AGAIN (the root): an armour row with 'origin' is ORIGINS' (their tool writes it), kept
  whole, in its place, with its name, look and model; a weapon copied off its family no longer takes the family's 'shop' roll; named
  armour (named_armour: Battle Brothers' numbers) and named shields (named_shield: the plain shield made better in its two) written into
  armor.json, armour_names.json ('The Bouncer, a plate carrier': the object its weight makes it, rule 202(d)), armour_looks.json (class
  and feats), items.json and rig_melee shield_by_row (a shield is drawn and modelled as the object its name says, car door under 40,
  riot shield over), ours.armory_champion. Idempotent (two writes, byte for byte).
- slices/BOHEMIA_FIGHT.html (the fight's own champOn, rule 495):
  - champPiece: HIS ONE NAMED PIECE, rolled on his own die after his batteries (so no die of the fight moves), his kind's page else the
    melee or ranged odds; champPart puts it on him: the named weapon of his class and grip (as before), a named shield on a one-handed
    melee man (a two-handed man takes the first one-handed blade or club of his kind's own gear, oneHandOf, Battle Brothers' 'skipped if
    conflicting'; none, or a gun, falls to the next piece), a named coat or helmet as his armour's number. u.prize.named {part, id}.
  - namedWorn: his weight (wornRaw) reads his named coat or helmet. wornPiece (MOVED here from the page's spoilsOf, one owner): which
    armour a man of theirs wore, the named piece first; spoilsOf calls it. A named shield rides home marked named.
  - finishOf(v, 'shield'): a named shield wears its finish in his hand, as a named weapon does (meleeDraw and the laid drawing).
- engine/bohemia_champion.js prizeOf: his named coat, helmet or shield is the prize the read names, by its own name, its picture its
  object's (obj). records/target/bb/bohemia_enemies.json champions.read.prize.named_part (drafts): 'ON HER: THE CHAPEL DOOR (HER
  SHIELD) AND 12 BATTERIES. YOURS IF SHE FALLS.'
- slices/bohemia_ui_materials.js itemFromRow: a named coat, helmet or shield is drawn as a named piece (its one glint).
- records/target/bb/battery_table.json: ECONOMY's table re-seeded by its own tool (the dearest armour is now The Big Cat, 1,500; the
  dearest helmet 800; the dearest shield 150): the worked sums moved because the pieces are real, nothing loosened.

MEASURED AFTER (the fight in node, 144 champions over 48 bands of three champion kinds): the Brigand Leader 13 weapon, 7 shield, 11
armour, 17 helmet; the Orc Warrior 28 weapon, 20 shield; the Goblin Skirmisher 48 weapon (Battle Brothers: a quarter each; half and
half; a weapon only). 26 of the 32 pieces met in that sample; all 32 met over the wider sample. On the real fight page at phone size
(records/target/armory5/shots.json): BIG CHUY's The Surveyor's Pin; MAMA LOCA's The Chapel Door on her arm in its bone finish; MAMA
LOCA's The Roadie (her body armour 400 -> 165: a named piece can be lighter than a champion's top plain kit, as Battle Brothers' Hardened
Leather on a leader); LA NAVAJA's The Coyote (head 362 -> 165). Each sheet names it with its picture; no page error.

PROOF:
- THE GUNS GROW UP 36/0: its champion leg RE-AIMED to Battle Brothers' rule (it asked a named weapon on every champion): every champion
  exactly one named piece, the part his own page allows, the one his prize says; the three pages hold (the leader all four, the orc
  weapon or shield, the goblin a weapon only); planted: none, or a second named piece, read red; NEW: A NAMED PIECE ALWAYS DROPS, EVERY
  KIND (the fight's own wornPiece into the spoils' found(), every die against).
- A CHAMPION READS 10/0: C7 and C8 re-aimed (they read the prize as always his weapon): the piece the read names is the one the spoils
  carry home; a named coat is not in the weapon's well. tools/bohemia_fight_screen_the_champion.js hands the shield, body and head too.
- THE SHOP SAYS WHAT IT DOES N1 green with 255 rows (every named piece its own name with its object word); EVERY ITEM HAS AN ICON 10/0;
  THE ARMOUR HE WEARS SHOWS 18/0; THE SHELF READS THE TOWN 10/0; THE NEW GUNS PRICED 7/0; TOOL IDEMPOTENT 6/0; ENGINE SYNC zero drift;
  THE ENEMY GROWS WITH HIS COMPANY 9/0; THE BATTERY TABLE whole; PAGES PUBLISH 30/0 (the phones live only in the card).
- MAIN'S OWN REDS, the same with this change stashed: THE FIGHT READS ONLY SOURCED NUMBERS (86 typed), THE PATCH LAYERS (R2 456, R5
  99: no hook or copy added here, FIGHT 28/456/0 both ways), MARKET PACK ART (w_pistol), THE FIGHT IS CLOSE (P1 four origin vests, B1
  97 won), THE SHOP SAYS W1, OPTIMIZE LOOT (its cut of the town's sellBack misses townSellMult), EACH ORIGIN ITS OWN O6a (flaky on main:
  the Water Truck's home town is rolled, and a home with no armour shop sells none of its own armour; routed to ORIGINS since ARMORY 4).
- NOT RUN TO ITS END: THE BESTIARY FLOOR (python; past eight minutes on this box). Its champion leg reads names, which this does not touch.

## ROUTED
- WORDS: 32 names, lines and stories (draft:true), and the card's three words '(HIS ARMOUR / HELMET / SHIELD)'.
- COOK / CHARACTER: own models for the named pieces (they wear their class's look: plate carrier, riot armour, plated jacket, riot helmet
  with its spike or chain, moto helmet, welder's mask; shields the car door and the riot shield, in their finish); a finish on worn
  armour (engine/bohemia_wear.js is CHARACTER's) so a champion's named coat shows on him, not only on his card.
- ECONOMY: the named armours carry the wiki's own worth (2,000 to 15,000 crowns; 200 to 1,500 batteries), above the named weapons'
  prize_worth; the battery table's dearest rows now name them.
- TUNING: a champion's named armour can be lighter than his top plain kit (The Bouncer 135 over a leader's 400); Battle Brothers does
  the same. The fight's B1 band (won 97) is main's and was 97 before this.
- ORIGINS: the home town should be one with an armour shop (O6a).
- BESTIARY: Battle Brothers' barbarian, orc and undead named armours, helmets and shields have no skin of ours yet (by_kind falls back to
  the leader's lists for those kinds).

[bb Battle Brothers' champion carries ONE named piece, rolled by his own page; the rest of his kit plain]
[analog horror: The Safe Deposit's box numbers still stamped on the plates, a few of the little doors still hanging open]

## PART THREE (BUILD 12/4zd): THEN THE GUNS. A CHAMPION'S NAMED GUN IS HIS OWN GUN, AND EVERY NAMED WEAPON DRAWS AS ITSELF
The coordinator's order, second half: "then the guns". The two gun items left on this lane's NEXT were MEASURED ALREADY BUILT (ARMORY 3
round two: his own drone's cross is lit before he sends it, armory3_cross_lit.jpg; the burst's aim lists each round's chance, aimPress
in slices/BOHEMIA_FIGHT.html), so the round went to what was wrong with the guns already in the game (rule 482).
BATTLE BROTHERS: a named piece is its plain piece made better (bb_all/1403 Named Weapons; bb_all/1357 the Named Handgonne is a handgonne).
MEASURED BEFORE (the fight in node, 600 champions over every gun-carrying kind, and every gun row through champNamed):
- champNamed matched the FAMILY only, and in our game a pistol is a dagger row that shoots (rule 120(a), ours.pistol_shot.by_row: 16 of
  18 dagger rows). The two left out were ARMORY 3's named daggers, The Last Tip and The Eviction Notice: so 25 of 600 gun champions had
  their pistol swapped for a melee knife (ranged true -> false). Every SMG went the same way; the Ranch AR, the Kalash and the Belt-Fed
  became The Notary (a bolt rifle: no burst, no belt); the Rocket Launcher became The Last Call (a shotgun); the Charge Drone became The
  Bad Check (thrown bottles). 15 gun rows handed another kind of weapon.
- All 29 champions' named weapons drew as a PIPE in the stash, the shop, the end screen and the champion's prize picture: their name holds
  no object word and the picture is found by the name (slices/bohemia_ui_materials.js objOf). The icon cache was keyed by id and name, so a
  piece once drawn without its grip stayed a pipe.
WHERE EACH CAUSE WAS (rule 495), WHAT SHIPPED:
- tools/bohemia_armory.py: a NAMED piece of a row that is a pistol is a pistol (its base's shot in ours.pistol_shot.by_row, the same as
  every dagger row): The Last Tip is a dealer's derringer, The Eviction Notice a long pistol (their lines and stories reworded, draft).
  'draws' on a named piece made from an armory piece (The Fire Sale draws as the Kalash).
- records/target/bb/armory.json: seven named guns, each HIS OWN GUN made better (named_of; durability +40%, a third lighter, the shot 10
  surer, the damage his gun's, rule 489(d)): The Pawn Ticket (snub revolver), The Payday Loan (box SMG, burst), The Margin Call (Ranch AR,
  semi), The Fire Sale (Kalash, burst), The Closing Bell (belt-fed), The Bailout (rocket launcher), The Overdraft (charge drone). Priced by
  ECONOMY's own tool (tools/bohemia_economy_prize_worth.js: 54 to 452 batteries).
- slices/BOHEMIA_FIGHT.html champNamed: the champion's named piece of HIS weapon: the same family and grip, a gun if his is a gun, the same
  way of firing (a burst stays a burst, a belt a belt, a launcher a launcher, a drone a drone; a single shot and a semi are one way); his
  own plain piece's first, then the same fire, then the same way; none, and the roll falls to his armour or helmet (the throwaway tube, the
  scout drone). A named pistol is put in his hand as a pistol (pistolShot), loaded as one. champNamed on FIGHT._t for the gate.
- slices/bohemia_ui_materials.js: objOf: a named piece is drawn as the armory piece it was made from (draws), else the object its class
  and grip make it (the same O1/O2/OBJ_CLASS the plain pieces use, hoisted to one place); the icon cache keyed by the object and the wear
  drawn. The items that carry the facts: itemFromRow, the shop's weaponItem (slices/BOHEMIA_SETTLEMENT_SCREEN.html), the crew screen's
  itemOf (engine/bohemia_roster.js), the champion's prize (engine/bohemia_champion.js prizeOf: hands, draws) and both prize pictures
  (the fight's champPic, the phone card's, slices/bohemia_phone.js).
MEASURED AFTER: 600 gun champions, 0 handed another kind of weapon; every one of 57 guns meets a named piece that fires as it does (none
only for the throwaway tube); all 29 named weapons draw as their object (The Headliner a blade, The Fire Sale a Kalash, The Bailout a
launcher, The Last Tip a pistol).
PROOF: THE GUNS GROW UP 38/0 (NEW: A CHAMPION'S NAMED GUN IS HIS OWN KIND, every gun through the fight's own champNamed, every dagger row a
pistol; PLANTED: the old family-only match swaps 15 guns and reads red; EACH ITS OWN LOOK IN HAND now 41 pieces); EVERY ITEM HAS AN ICON
10/0; A CHAMPION READS 10/0; THE NEW GUNS PRICED 7/0; THE SHELF READS THE TOWN 10/0; ENGINE SYNC zero drift; prize worth --check clean.
Main's own reds, the same with this stashed: A TWO-HANDER WEARS ITS OWN NAME T3/T4, THE PRIZES ARE WORTH THE BLOOD W4 (THE BATTERY TABLE:
a CITY_WORLD copy, 'var AMOUNT', moved by another lane), MARKET PACK ART w_pistol.
VOTE card armory5-the-named-guns-12-4: records/target/ARMORY5_THE_NAMED_GUNS_12_4.webp (tools/bohemia_armory5_the_named_guns_card_12_4_26.js).
ROUTED: WORDS the seven guns' names and stories and the two reworded daggers (draft); ECONOMY the seven prices (its tool's, unchanged rule);
COOK own icons and models for the named pieces (they draw as their plain piece now, in the named piece's glint).
[bb a named piece is its plain piece made better: the Named Handgonne is still a handgonne]
[analog horror: The Pawn Ticket still has the pawn shop's paper tag tied to the trigger guard, the number faded]
