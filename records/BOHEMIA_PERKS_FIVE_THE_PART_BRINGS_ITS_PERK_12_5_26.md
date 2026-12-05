# PERKS 5, ROUND 1 (12/5/26): THE PART BRINGS ITS PERK (the implant card's default D, built)

VAMILY rule 509(e)(f). PERKS is a building lane for the perk tree only (CHARACTER keeps the looks).

HIS WORDS (12/3, answering the tree card perks-the-tree-12-2): 'lets try to see what sort of combination we can make. battle
brothers has good pers too dont get me wrong. but i feel like were also going to have cyberware shit going on so we can add a
perk or 2 to that type shit'.

THE CALL: the implant card perks2-the-implant-perks-12-3 (D / E / F) has no letter from him. The coordinator's VAMILY 12/5: 'The
open implant-perk card's default (D) stands until he votes; build it as the default, so he meets it in play' (EVERYTHING IS A
THUMB: decide, build, he corrects). Built: D, THE PART'S OWN BRANCH. Fit the part and its perks are his, NO LEVEL POINT, each
awake once the part has healed in. E (one slot on a row 8, paid with a point) and F (the part sharpens a perk he took) stay on the
card; a letter from him changes the one file (implant_perks.json 'way') and the engine's one reader.

## 1. WHERE EACH THING LIVES (rule 495(b): one thing, one place)

| what | where |
|---|---|
| the branch: the seven perks, each part's perks and days, who already wears a part | records/target/bb/implant_perks.json (new; written by tools/bohemia_perks5_the_part_brings_its_perk.py, never by hand) |
| every felt number | records/target/bb/ours.json perk_marches_on_it ... perk_keeps_time (7 rows, the one table, TUNING's) |
| the parts, prices, risks | records/target/bb/implants.json (ECONOMY THREE's, untouched) |
| who wears a part | the rolls a person is built from, read through CHARACTER's own module (tools/bohemia_character_implants.py worn()); the tool turns a roll id into the game's look (person_<id>, enemy_<id>) |
| when a part wakes, what he carries | engine/bohemia_roster.js partsOf, implantPerks(m, today), fitImplant(m, id, day), implantLines (his card's words) |
| into the fight | company(crew, today) hands 'implants' (the awake perk ids); the fight's crewUnit carries them; a man of theirs reads worn_by by his look |
| the fight's one test | slices/BOHEMIA_FIGHT.html IMP(u, id), block 'THE PART BRINGS ITS PERK' beside LONE WOLF; each perk read in the function that owns its move |
| the crew screen | slices/BOHEMIA_ROSTER_SCREEN.html: the map's day into company(); one line a part on his card (WAKES IN N DAYS while it heals) |

## 2. THE SEVEN (each changes what a fight asks of you, not a number)

| part (days) | perk | in the fight | the real thing | where it is read |
|---|---|---|---|---|
| microprocessor knee (14) | MARCHES ON IT | heavy armour costs him no tile of walk; its breath and initiative stay | a powered knee drives the step and the stair | walkCap (the armour class's walk_ap), the AI's steps, his card's walk words (roster weightClass) |
| microprocessor knee (14) | CAUGHT STUMBLE | a charge or a trample that lands never staggers him: he keeps his turn | the knee locks when it senses a stumble | staggers(o, by): the ONE test the charge and the trample ask (they each read 'Stun' on their own before) |
| powered arm (14) | STEADY GRIP | a burst's later rounds keep 0% of the recoil; a swap costs 1 AP more | motors hold the gun with no tired muscle; the hand opens slowly | recoilOf(a): the one recoil burstOn, the drone shot and the aim line read (three copies of the row before); swapCost/swapCostOf/the AI's swapNext add armSlow |
| powered arm (14) | WON'T LET GO | the whip's disarm still rolls; when it takes, his hand holds | a powered hand holds until told to open | whipLanded |
| camera eye (60) | SEES THE FLASH | at night a gun of theirs that fires shows to his whole crew through the next round, any distance, a line from his eye | flashes and edges, never faces | spendRound (every round a gun spends) marks the shooter; sideSees asks flashSeen first |
| cochlear implant (30) | SWITCHED OFF | no shout, no COME AT ME, no ON ME reaches him, theirs or yours | the processor off, he hears nothing | shoutHears, the taunt's targets, rallyable |
| salvaged pacemaker (0) | KEEPS TIME | struck down he does not die where he falls; won, he lives; anything else, the fall's own roll comes then | keeps a failing heart in time; no upgrade, it saves a man who would die | fall() skips the roll and marks him; heartsSettle in emit() before 'over' is said |

THREE CHANGED FROM THE CARD'S DRAFT, SAID (rule 509(f): the combination is shown, then built; the draft words were COMBAT's and
TUNING's to settle once a way was picked):
- MARCHES ON IT was 'walking costs him no breath'. MEASURED: the fight has no breath on a step at all (rules.json
  move_fatigue_per_terrain unread, PERKS 2's s3b). That perk would have been offered and done nothing, the exact bug of 12/2. The
  part's own job (the load on the leg) is the perk.
- CAUGHT STUMBLE was 'nothing shoves him or knocks him down'. The shove is BUILT LIKE A DOOR's since PERKS 4 (movable). The knock
  down, Battle Brothers' stagger off the charge and the trample, had no perk answering it; the knee takes that.
- KEEPS TIME was 'his death roll is halved', only a number. Now where the fight ends decides it: hold the field and the man with
  the box lives.

## 3. WHO HE MEETS IT ON, NOW

- THE OLD GUARD (person_rare_5, the rare hire 'old_guard', CHARACTER FIVE's BUILD 11/28ze drew his powered knee): his body wears
  the knee, so he walks in with MARCHES ON IT and CAUGHT STUMBLE awake. His card says so (CREW tab).
- THE HEAVIES' CHAMPION (enemy_champion_heavy_1, the powered arm on his right): fights his men with STEADY GRIP and WON'T LET GO.
- person_town_14 (the people roll) wears a knee too; that look is the Drill Sergeant's camp follower, who fights only as staff.
- A BACK ROOM THAT FITS ONE: NOT BUILT. fitImplant(m, id, day) is the engine's one door for it (the day counts the healing in);
  the surgeon, the price off implants.json and the risk rolls are ECONOMY's and RUN TWO's (rule 486(b)(c)). ROUTED.

## 4. THE GATE: THE PART BRINGS ITS PERK (gates/the_part_brings_its_perk_gate.js, in the suite)

P1 the file is the card's D, every part sold has one or two perks, each perk one part, the brain chip none; P1b worn_by is the
rolls' (the tool's check); P2 every implant perk read by IMP in the fight's rules with its ours.json row; P3 the engine (a fitted
knee wakes on day 14 not 13, no point or slot spent, once only; a body that wears one has it awake; company() hands the awake
ones; the crew screen says the knee carries plate); P4 the fight on his phone's profile, a to i (each perk against a man without
it, the real whip and the real fall with their rolls made sure for the leg and put back); P5 each said over the man, no page
errors. --plant: a perk nobody's IMP reads turns P2 red. 17/0, planted red.

## 5. THE CARD

VOTE perks5-the-part-brings-its-perk-12-5 (a stand-in: it shows, the letter stays on perks2-the-implant-perks-12-3).
records/target/perks5_the_part_brings_its_perk_12_5/the_part_brings_its_perk.webp: the seven with their part and days, and the
real fight at night on his phone held sideways: their rifleman six houses out in the dark, unseen; he fires (a miss on purpose);
the man of his with the camera eye catches the flash and his whole crew sees the shooter. Made by
tools/bohemia_perks5_the_part_brings_its_perk_card_12_5_26.js (PERKS 3's card look, required).

## 6. GATES RUN (rule 13: the pre-push pass)

THE PART BRINGS ITS PERK 17/0; NO PERK OFFERED DOES NOTHING 46/0; THE PERKS ARE LIVE 47/0; THE PERKS FIT 10/0; EVERY PERK A
PICTURE 5/0; HEAVY ARMOUR COSTS A TILE 8/0; EVERY MAN ACTS ON AUTO 22/0; DEMO BUILD 25/0; PAGES PUBLISH 31/0; THE WEIGHT 7/0 (site
787.1 of 870, the door 9.0 MB: rule 512 held). Main's own reds, the same on a clean main checkout: THE FIGHT READS ONLY SOURCED
NUMBERS (86 typed, leg k), THE PATCH LAYERS R2 (FIGHT 457 > 422) and R5 (91 > 90), ONE NUMBER (the fight readout line), ROSTER
SCREEN (the man's card leg). This round added no hook marker and no typed number.

## 7. NEXT

(1) the back room: fitImplant from a surgeon in a town (ECONOMY's price, the risk rolls, RUN TWO's screen), routed; (2) the
LOOK X/Y/Z waits, default Y; (3) CARGO POCKETS' gate leg when UI draws the two pockets; (4) improve what is there (rule 482): the
seven's numbers to TUNING's review; a staggered man and a lit flash are drawn only as words.

[bb Battle Brothers has no implants; its stagger (the charge, the trample) and its disarm (the whip) are the moves the parts answer,
built as it has them]
[analog horror: the camera eye's chip still shows the clinic's test pattern for a frame when it wakes; the knee logs every step to a
server that went dark with the dollar]
