# BOSSES, 11/28/26: THE LAIRS WORTH IT (rules 493(c), 493(d), 495; the routine 'BOSSES: the lairs worth it'; ask row 785)

The routine: 'Bosses 10 to 18 and their lairs are in; EYES 2 measured five killers at 0 to 100 of 100 across the lairs. YOUR NEXT: even
the lairs out so each is a real fight for five killers at their best, each guarding its prize (ARMORY 3's gear), each found by a sign on
the map; then bosses 19 and up toward the 60.'

## WHAT WAS WRONG (EYES 2, records/BOHEMIA_EYES_TWO_FIVE_KILLERS_AND_THE_JOB_KINDS_11_27_26.md; and measured again here)
Five killers at their best (EYES' company: level 14, TUNING's late kit, the crew screen's own code) against the nine lairs, AUTO both
sides, won in 100: THE PLATE 88, THE TOOTH 38, THE LENS 100, THE BARBER 38, THE INK 50, THE DOGS 100, THE WARD 50, THE CISTERN 88,
THE SMITH 0. Two walkovers, one never won, and the ladder did not climb (the 13th harder than every lair after it but the last).
Measured again on main fe64954eb with the lair's own fixed day (n 12): 67, 17, 100, 8, 33, 42, 92, 92, 0. The same story.

Battle Brothers first (records/BOHEMIA_BOSSES_THE_HARD_PLACES_11_27_26.md cites the library: bb_all/1160_Legendary Locations.txt, the
Monolith, the Sunken Library): a legendary place is a fixed fight far bigger than an ordinary one, chosen on purpose, guarding a prize no
shop sells; it is hard, never hopeless for the company it is made for, and the later ones are harder. Ours is measured the same way.

## HOW IT WAS EVENED (measured, never guessed)
tools/bohemia_bosses_lair_odds.js (new, BOSSES): the nine lairs as the map hands them (him, his crew, his lair's guards, the row's own
data), on the lair's own day, the fight's own rules and brain both sides (the same engine EYES' tool loads), seeded, on four cores at
once (about 1.7 fights a second; EYES' single process ran 216 fights in 7 min 49 s, this runs 360 in 3 min 10 s). The company is made
by EYES' own tool (--company-out), never built here. A trial file may carry a lair's variants after the ladder (a row's 'variant').
Eight trials, 15 variants at most a trial, 16 to 48 fights each, fresh seeds each trial; the picks pooled over 80 to 230 fights.
- What decided each lair was a few men, not the count: THE TOOTH's blade-dancer champion (melee defence 78) and THE BARBER's two
  executioners made those lairs near hopeless; THE LENS's all-bow lair and THE CISTERN's slingers could not hold five men in plate.
- THE SMITH WAS NEVER HIS LAIR'S FAULT ALONE: with no lair at all, five killers beat him 96 and 100 in 100; with seven of any kind round
  him (even six billmen) they won 0 to 6. His own crew of three heavies and the knight with The Last Hammer hold the line while the lair
  surrounds. Four guards (two billmen, a footman, an officer champion) put him at 33 to 43.

## THE NINE, NOW (records/target/bb/boss_act_one.json, each row's 'lair'; draft)
    lair            his lair's guards                                                     men  blood  won in 100 at L14 (pooled)
    10 THE PLATE    3 raiders, a marauder, 2 marksmen, the brigand leader champion         11   2.0    about 80
    11 THE TOOTH    3 caravan guards, a mercenary, 2 marksmen, a gladiator champion        11   1.6    about 70
    12 THE LENS     2 master archers, 3 mercenaries, a bounty hunter, the archer champion  11   1.8    about 74
    13 THE BARBER   2 cutthroats, 3 outlaws, an executioner, the nomad leader champion     11   2.8    about 70
    14 THE INK      4 thralls, a drummer, the chosen champion                              10   1.3    about 70
    15 THE DOGS     2 warhounds, a wardog, 3 reavers, the chosen champion                  12   2.0    about 69
    16 THE WARD     3 men-at-arms, 3 footmen, the officer champion                         12   1.8    about 55
    17 THE CISTERN  2 archers, 3 outlaws, an executioner, the nomad leader champion        11   1.8    about 51
    18 THE SMITH    2 billmen, a footman, the officer champion                              8   1.6    about 40
Every lair now stands on its own day (lair.days 60): slices/bohemia_bosses.js dress() hands the fight msg.party.days from the row, so
the same men stand whatever day he comes (before, they were dressed by the day he walked in). THE BARBER's blood 2.2 to 2.8 (his razor
cut weaker than the rondel), THE INK's 1.6 to 1.3.

THE GATE'S OWN RUN (seed 6600, 40 fights a lair, level 14): 90, 65, 75, 75, 68, 83, 55, 53, 43; again on main 59993d57a after the
rebase (ARMORY 3's champions' named pieces in): 85, 65, 75, 75, 68, 83, 55, 53, 43 (THE SMITH's 43 on the four guards; 23
with five). Level 11 (24 a lair, same seeds): 63, 46, 75, 75, 96, 54, 50, 58, 25 (THE INK 75 at L11 and 73 at L14 on another 40). Every
lair costs men: 1.0 to 3.5 struck down a fight. Said plainly: the middle five sit close together (65 to 83 at L14) inside the noise of
40 fights (about 7 either way); the climb is the first three against the last three (77 against 50).

## EACH GUARDS ITS PRIZE (ARMORY 3's gear)
ARMORY 3 (BUILD 11/27zy, records/BOHEMIA_ARMORY_THREE_THE_GUNS_GROW_UP_AND_THE_DRONE_11_27_26.md) made eight named prizes, each a boss's
own weapon made his, never on a shelf, always dropped when he falls (engine/bohemia_spoils.js found()). Six of the nine lairs had one
(THE PLATE's Press Mallet, THE TOOTH's Lancet, THE LENS's Ground-Glass Rifle, THE DOGS' Kennel Leash, THE CISTERN's Valve Key, THE
SMITH's Last Hammer). THE BARBER, THE INK and THE WARD guarded nothing but their hoard. Made the ARMORY way (rule 495: its spec, its
tool, its icons file), three more, draft:true:
- THE BARBER'S RAZOR (the Box Cutter made his, a cleaver: the cut keeps bleeding): 'A straight razor off his chair, the strop still on
  the handle. Every man on the strip sat under it once and said thank you.'
- THE INK NEEDLE (the Broom Bayonet made his, a spear): 'His tattoo machine's needle bar, welded to a pool cue. Every mark in the parlor
  came off the end of it.'
- THE WARD'S KNIFE (the Bowie Knife made his, a short sword): 'The amputation knife off the clinic's last clean tray. He kept the steel
  spotless and the line outside long.'
records/target/bb/armory.json (three spec lines), tools/bohemia_armory.py write weapons (weapons.json, the model families in
reference/models/bohemia/items.json, slices/rig_melee/rig_melee.json by_row: only the three added); three icons cut by hand in
slices/bohemia_ui_materials.js in ARMORY's hand (brass where he kept them). Each boss now holds his (boss_act_one.json 'weapon').
FOUND FOR ARMORY: the tool's write also rewrites records/target/bb/weapon_shapes.json from armory.json's fire_shapes and drops the 'aim'
lines a later lane added to Traverse and Fire Rocket there; that file was put back as main has it (not ours to change) and the gap is on
ARMORY's handoff line below.

HIS CARD SAYS IT BEFORE ENGAGE (slices/bohemia_bosses.js onCard; the row's lair.guards_card, draft): 'HE GUARDS THE PRESS MALLET AND
830 BATTERIES' (the hoard is the one table's now, ECONOMY FIVE's BUILD 11/28y: 830 up to 1,070). Battle Brothers' legendary places are sought for what they hold; a prize he cannot see before he chooses is no reason to
choose. Seen on the demo upright at 390 x 844: the card still fits, ENGAGE where it was (records/target/bosses_the_lairs_worth_it_11_28/).

## FOUND BY A SIGN
Unchanged and checked: every lair is its boss's place, found by his sign after the one before him falls (rule 243), the camera led to it
(BUILD 11/27d). Walked this round: THE PLATE and THE BARBER, each found by his sign, his card, 11 men, his fall, his hoard and his prize
('HIS RAZOR IS YOURS'), 0 page errors.

## THE GATES
- THE LAIRS ARE WORTH IT (new, gates/the_lairs_are_worth_it_gate.js, about 3 min): G1 every lair guards its prize (his own weapon a
  named piece guarded by him, a hoard, a fixed day, said on his card); O1 every lair won 20 to 92 in 100 by five killers at their best;
  O2 the ladder climbs (first three 15 in 100 over the last three); O3 every lair costs blood; O4 every boss stood. Planted fails. 10/0.
- THE HARD PLACES amended to the truth (a lair's count is now set by measuring it: four to seven guards, eight to twelve men) and a new
  leg C1: THE PLATE's card says 'HE GUARDS THE PRESS MALLET AND 830 BATTERIES' before ENGAGE, played for real. 8/0. ONE RUN OF TWO THE
  WALK NEVER REACHED HIS CARD (8 min, no meet; my own walk between them 2.6 min and the next run 8/0); not chased, said.

## NOT DONE, NAMED
- A MAN WHO JOINS (493(c)'s third prize): still HIRES' path (engine/bohemia_company.js computes the company from the world's records).
- EYES' tool (tools/bohemia_eyes_five_killers.js --bosses) dresses the lairs by the company's day, not the lair's own day; this lane's
  tool reads lair.days. EYES' next measure should read the row's day.
- Bosses 19 and up toward the 60: THE MIDWIFE (19) is act one's close (met, never fought). Act two's ladder is next for this lane.

[bb Battle Brothers' legendary locations are fixed fights sized for a company that has outgrown the map, each guarding a prize no shop
sells; ours are sized by playing five killers against them, and each one now says what it guards before you choose]
[analog horror: the prize is named on the tape before the fight, the way a recording tells you what is in the room before you go in]
