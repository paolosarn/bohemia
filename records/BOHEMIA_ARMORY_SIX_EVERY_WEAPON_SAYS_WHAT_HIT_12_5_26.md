# ARMORY SIX, 12/5: EVERY WEAPON SAYS WHAT HIT, THE CHAMPION WEARS HIS PRIZE, EACH NAMED PIECE ITS OWN ICON, NINE PIECES IN OUR SKIN

The coordinator's round (VAMILY, ARMORY SIX): read rules 480, 482, 495, 499 ((h) Battle Brothers first) and 510 to 515; do ARMORY
FIVE B's NEXT in order at full effort; rule 515(a) wants weight between the weapon kinds: every weapon in the armory says which kind it
is (club, blade, pistol, rifle, shotgun, heavy) so SOUNDS FIVE's sounds and FIGHT SCREEN SEVEN's shake know what hit; give the list to
both lanes; rule 512, nothing grows past the gated budgets. BUILD 12/5d - EVERY WEAPON SAYS WHAT HIT.

HIS WORDS (rule 515, NOTE 14 of records/BOHEMIA_PAOLO_PLAYS_BATTLE_BROTHERS_FROM_THE_TOP_11_30_26.md): 'it doesn't feel like there's
enough weight between the weapon types. Like they don't get their own sound effects that I hear. I don't hear the people like moan and
grunt as they get hit. The screen doesn't shake a little bit.'

## PART ONE: HOW BATTLE BROTHERS DOES IT (read first, rule 499(h))
- WEIGHT: Battle Brothers gives every weapon family its own swing and its own impact, by material, and the man hit grunts
  (reference/library/battle_brothers/10_UI_AND_FEEL.md, SOUND: 'the fight has a drum, weapon impacts by material, grunts, death cries,
  the shield thud'). Ours had one swing ('swing_air', heavier for a two-hander, SOUNDS THREE 12/1) and the blow's material by its
  class (SND.blow: blunt, piercing, cutting) with no word for a gun: a pistol is a Battle Brothers dagger row that shoots by riding a
  javelin row (rule 120(a), ours.pistol_shot), so a reader of the shot's class heard a thrown javelin.
- THE CHAMPIONS' OWN PIECES (the wiki's champion pages, PAGES_ALL.tar.gz):
  - bb_all/0180 Barbarian Chosen (Champion): 'A named item: 1/3 a Named Rusty Warblade, Two-Handed Skull Hammer, Heavy Rusty Axe or
    Two-Handed Spiked Mace; 1/3 an Alloy Plate Armor (308-350), Skull and Chain Armor (209-237) or Plated Fur Armor (143-162); 1/3 a Bull
    Helmet (330-375), Nose Horned Helmet (253-287) or Skull Helmet (231-262).'
  - bb_all/1502 Orc Warrior (Champion) and bb_all/1499 Orc Warlord (Champion): '50% a Named Orc Cleaver or Named Orc Axe; 50% a Named Orc
    Heavy Shield.'
  - bb_all/0733 Fallen Hero (Champion): '50% a named weapon; 50% a Named Undead Heater Shield or Named Undead Kite Shield.'
  - bb_all/0186 Barbarian King and bb_all/0090 Ancient Honor Guard: a named weapon only (nothing new needed).
  - The numbers: bb_all/1337 Named Armors (Plated Fur 143-162, -11 to -8, 4000; Skull and Chain 209-237, -21 to -15, 5500; Alloy Plate
    308-350, -32 to -26, 9000), bb_all/1359 Named Helmets (Skull 231-262, -12 to -9, vision -2, 5000; Nose Horned 253-287, -14 to -11,
    -2, 5000; Bull 330-375, -21 to -18, -3, 8000), bb_all/1382 Named Shields (Undead Heater 32-51, 20-28, 15-21, -14 to -10, 600; Undead
    Kite 48-77, 15-21, 25-35, -16 to -11, 700; Orc Heavy 72-115, 15-21, 15-21, -22 to -15, 500).
- WHO IS WHO IN OURS (records/target/bb/roster.json families): Battle Brothers' barbarians are THE KEEPERS (the lab-breakout people who
  walk with beasts), its orcs THE HEAVIES (exo-suit men, crash-bar shields), its undead THE MECHANIC's machines.
- MEASURED BEFORE: the Keepers' champions are rolled from their faction (bohemia_enemies.json champions.by_faction.keepers) on our own
  kinds (keeper_thrall, keeper_reaver, keeper_feral, keeper_drummer), never 'barbarian_chosen_champion', so a by_kind page for the
  Barbarian Chosen was never read: 270 Keeper fights, 75 champions, every one on the Brigand Leader's four. The machines roll no champion.

## PART TWO: WHAT SHIPPED
1. EVERY WEAPON SAYS WHAT HIT (rule 515(a)). records/target/bb/armory.json 'hits_as': the six kinds, each what it sounds like and its shake
   ('small' on every hit, 'big' the heavy one's alone, his words; how many pixels and how long is FIGHT SCREEN's and TUNING's), and the
   order a row's kind is read in: its own ('by_row', the fire pot heavy), how it fires ('by_fire': belt, rocket, tube, drone, spot are
   heavy), a pistol (ours.pistol_shot: every dagger row), a whip (a row that fights with Whip or Lash: a club; its crack is SOUNDS' to lay
   on top, the row carries 'whip'), a two-handed melee row heavy, then its class (weapon_lines.json: firearm the SHOTGUN, crossbow and bow
   the RIFLE, mace hammer flail and thrown the CLUB, sword cleaver axe spear the BLADE, polearm HEAVY).
   tools/bohemia_armory.py writes 'hits_as' onto EVERY weapons.json row (229: club 57, blade 45, pistol 18, rifle 32, shotgun 12, heavy 65)
   and ours.weapon_kinds (the shake per kind and bare_hands, for the fight, which never loads armory.json); its check refuses a row with
   no kind, or a stale one. A full write is idempotent: weapons.json, ours.json and armor.json differ from main only by the new keys.
   THE ROOT IN THE FIGHT, two lines: pistolShot carries the pistol's own kind (the shot rides a javelin row and said 'club'); fistsRow
   (a beast row) carries ours.weapon_kinds.bare_hands. THE ONE READ for both lanes: (w.of && w.of.hits_as) || w.hits_as.
2. THE CHAMPION WEARS HIS PRIZE (ARMORY FIVE B NEXT (1)). A man of theirs wears numbers (armB, armH), no rows; engine/bohemia_wear.js of()
   now reads a fight unit's 'seenWearing' {head, body} when its own rows are empty (drawn only, never weighed: his weight, vision and
   spoils read what they read before); champPart sets it to his named coat or helmet. Every named piece already has a wear look
   (armour_looks.json; 23 of 23, then 29 of 29 with the six below). On the fight page at his phone's size: Saint Alkali in the Short-Face,
   Dry Tom in the Sloth Claw (the card).
3. EACH NAMED PIECE ITS OWN ICON (NEXT (2)). slices/bohemia_ui_materials.js finishIcon: a named piece is its plain piece in its OWN
   FINISH, the one it wears in his hand (armory named.finish, the fight's ours.armory_finish): a weapon's metal; an armour's or a
   helmet's shell (its plain cut's most-used colour, never its glass) and metal; a shield through. Its feats as the wear sheet draws them
   on the man: a spike, horns, a mail curtain, closed mail over the face. The bosses' prizes are cut by hand and keep their brass. The
   icon's cache key carries the finish and the feats. EVERY ITEM HAS AN ICON 10/0 (484 distinct of 484).
4. NINE PIECES IN OUR SKIN (NEXT (3)), each 'only_for' the kinds whose page names it, never on a road crew: THE KEEPERS (Barbarian Chosen,
   bb_all/0180): The Short-Face (Plated Fur Armor), The Dire Chain (Skull and Chain Armor), The Containment (Alloy Plate Armor), The Dire
   Skull (Skull Helmet), The Sloth Claw (Nose Horned Helmet), The Latifrons (Bull Helmet); THE HEAVIES (Orc Warrior, Orc Warlord): The
   Push Bar (Named Orc Heavy Shield); THE MECHANIC (Fallen Hero): The Server Door (Named Undead Heater Shield), The Hatchback (Named Undead
   Kite Shield). Numbers the ARMORY 5 way (the middle of the wiki's ranges; a shield's two named stats at the middle of theirs).
   Names, lines and stories draft:true (WORDS). champion_named.by_kind names them for their pages; 'by_faction' (new) sends a man
   rolled a champion of a family to its Battle Brothers champion page (keepers the Barbarian Chosen's, heavies the Orc Warrior's,
   machines the Fallen Hero's); champPiece reads his kind's page, else his kind's champion page, else his family's, else the leader's.
   The tool writes every part with no list as an explicit list of the pieces no other page keeps (ours.armory_champion).
   MEASURED AFTER (270 fights a faction, days 2 to 180, skulls 3): Keepers 75 champions, 50 of them in their own six (28 a coat,
   22 a helmet, 25 a weapon: Battle Brothers' third each); Heavies 59, 18 with the Push Bar; Brigands and the Old Order: none of the nine.

## THE LIST, FOR SOUNDS FIVE AND FIGHT SCREEN SEVEN (also on top of their handoffs)
Read it from the row: (w.of && w.of.hits_as) || w.hits_as; bare fists are ours.weapon_kinds.bare_hands ('club'); a beast is no row
(SND.beastOf plays the animal). The shake: ours.weapon_kinds.value.kinds[k].shake ('small' | 'big').
CLUB (57 rows; shake small)
  ours (21): crowbar, bike_lock_chain, framing_hammer, extension_cord, live_wire, barbed_wire, rodeo_bullwhip, tire_iron, golf_club, pipe_wrench, slot_handle, named_locksmith_ring, named_valve_key, named_last_hammer, named_kennel_leash, named_seven_iron, champ_flail_1, champ_hammer_1, champ_mace_1, champ_throwing_1, champ_throwing_2
  Battle Brothers' rows (36): wooden_stick, claw_club, bludgeon, nomad_mace, light_southern_mace, morning_star, heavy_southern_mace, winged_mace, gnarly_staff, tree_limb, cudgel, lute, wooden_flail, reinforced_wooden_flail, flail, three_headed_flail, thorned_whip, battle_whip, pickaxe, military_pick, warhammer, bundle_of_spiked_bolas, bundle_of_crude_javelins, bundle_of_javelins, bundle_of_heavy_javelins, bundle_of_throwing_axes, bundle_of_heavy_throwing_axes, throwing_spear, staff_sling, nomad_sling, throwing_net, reinforced_throwing_net, acid_flask, flask_of_blessed_water, smoke_pot, flash_pot

BLADE (45 rows; shake small)
  ours (14): box_cutter, broom_bayonet, pawn_katana, pool_pole_spear, bowie_knife, tomahawk, named_tooth_lancet, named_barber_razor, named_ink_needle, named_ward_knife, champ_axe_1, champ_cleaver_1, champ_spear_1, champ_sword_1
  Battle Brothers' rows (31): broken_ancient_sword, shortsword, saif, falchion, cruel_falchion, ancient_sword, scimitar, arming_sword, shamshir, noble_sword, fencing_sword, militia_spear, ancient_spear, goblin_skewer, boar_spear, fire_lance, fighting_spear, hatchet, crude_axe, handaxe, fighting_axe, head_splitter, axehammer, antler_cleaver, butcher_s_cleaver, falx, blunt_cleaver, scramasax, khopesh, military_cleaver, head_chopper

PISTOL (18 rows; shake small)
  ours (12): zip_gun, snub_revolver, switched_pistol, box_smg, pipe_smg, worn_switched_pistol, worn_box_smg, worn_snub_revolver, champ_dagger_1, champ_dagger_2, champ_pistol, champ_smg
  Battle Brothers' rows (6): knife, dagger, notched_blade, rondel_dagger, qatal_dagger, estoc

RIFLE (32 rows; shake small)
  ours (20): lever_rifle, scoped_deer_rifle, printed_carbine, ranch_ar, guard_carbine, kalash, night_sight_ar, thermal_rifle, worn_ranch_ar, worn_kalash, worn_guard_carbine, worn_thermal_rifle, worn_lever_rifle, worn_night_sight_ar, worn_scoped_deer_rifle, named_ground_glass, champ_bow, champ_crossbow, champ_ar, champ_auto
  Battle Brothers' rows (12): wonky_bow, boondock_bow, short_bow, reinforced_boondock_bow, composite_bow, hunting_bow, war_bow, masterwork_bow, light_crossbow, crossbow, heavy_crossbow, spiked_impaler

SHOTGUN (12 rows; shake small)
  ours (11): sawed_off, pump_shotgun, pipe_shotgun, auto_shotgun, worn_auto_shotgun, worn_double_shotgun, worn_sawed_off, worn_pump_shotgun, double_shotgun, named_machinist_pipe, champ_firearm
  Battle Brothers' rows (1): handgonne

HEAVY (65 rows; shake BIG)
  ours (25): splitting_maul, sign_post_halberd, belt_fed, rocket_launcher, throwaway_rocket, charge_drone, scout_drone, worn_belt_fed, worn_rocket_launcher, worn_throwaway_rocket, worn_charge_drone, worn_scout_drone, named_press_mallet, named_pruning_hook, champ_axe_2, champ_cleaver_2, champ_flail_2, champ_hammer_2, champ_mace_2, champ_polearm, champ_spear_2, champ_sword_2, champ_belt, champ_rocket, champ_drone
  Battle Brothers' rows (40): rhomphaia, warbrand, longsword, greatsword, executioner_s_sword, two_handed_spiked_mace, two_handed_mace, two_handed_flanged_mace, polemace, goedendag, warfork, spetum, woodcutter_s_axe, heavy_rusty_axe, bardiche, greataxe, man_splitter, longaxe, two_handed_wooden_flail, two_handed_flail, berserk_chain, two_handed_saif, rusty_warblade, crypt_cleaver, two_handed_scimitar, two_handed_mallet, two_handed_skull_hammer, two_handed_hammer, polehammer, pitchfork, broken_ancient_bladed_pike, hooked_blade, jagged_pike, ancient_bladed_pike, warscythe, pike, swordlance, billhook, pollaxe, fire_pot

## GATES
EVERY WEAPON SAYS WHAT HIT 9/0 (new, registered; K2, K4 x3, K5 PLANTED), THE GUNS GROW UP 38/0, A CHAMPION READS 10/0, WEAPON SHAPES 9/0,
EVERY ITEM HAS AN ICON 10/0, THE ARMOUR HE WEARS SHOWS 18/0, THE PRIZES ARE WORTH THE BLOOD 7/0, THE NEW GUNS PRICED 7/0, PAGES PUBLISH
31/0 (787 of 900 MB). RED THE SAME ON CLEAN MAIN (not this round's): THE PATCH LAYERS R2 R5 (457 hook lines, 91 copies, unchanged by this
build), THE FIGHT READS ONLY SOURCED NUMBERS (2), THE SPOILS (the walk's tap), THE FIGHT DRAWS WHAT HE WEARS H2, EACH ORIGIN ITS OWN O6a,
REPO BUDGET (a stale measurement, the projection).
RULE 512: weapons.json +5.3 KB (+428 bytes gzipped, fetched by the fight, never before the door); the cards 245 KB on the published site.

## ROUTED
- SOUNDS FIVE: the list above; one swing, hit and miss per kind; the grunt on every hit taken (rule 515(a)).
- FIGHT SCREEN SEVEN: the shake per kind from ours.weapon_kinds (small, big on heavy), off with the settings' shake switch.
- BESTIARY: the machines roll no champion (champions.by_faction has no 'machines'), so the Server Door and the Hatchback wait for one;
  the Old Order is left on the Brigand Leader's four (Battle Brothers' Honor Guard carries a named weapon only, bb_all/0090).
- CHARACTER: the wear placeholders (the dark dome on a named helmet) are the class's; COOK's own models for the 32 + 9 named pieces.
- WORDS: the nine names, lines and stories (draft).

[bb Battle Brothers gives every weapon family its own swing and impact and the man hit a grunt; a champion's named piece is his kind's own]
[analog horror: the Containment's hazard stripes still read DO NOT OPEN, upside down on his chest]
