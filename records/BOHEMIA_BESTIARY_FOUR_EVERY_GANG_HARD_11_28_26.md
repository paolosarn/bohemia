# BESTIARY 4 -- EVERY GANG IS HARD (BUILD 11/28n), 11/28/26

The routine 'BESTIARY 4: every gang hard for killers' (rules 482, 491, 493, 495): 'the House, the hired guns, the heavies and the takers are
still easy for five killers; make each hard the Battle Brothers way (kit tier, roles, champions; never just more bodies), measured in a
table for a weak, a middling and a strong company.' Follows records/BOHEMIA_BESTIARY_FOUR_THE_ENEMY_GROWS_AND_CHAMPIONS_11_27_26.md.

## WHERE THE CAUSE WAS (rule 495(e))
Two things, both in this lane's data and the fight's enemy math (slices/BOHEMIA_FIGHT.html partyFor, enemyUnit):
1. THE KIT NEVER GREW. FACTIONS made act one's men lighter than the wiki soldier each rides on (bohemia_enemies.json rows[].stats, the
   House's why: 'the wiki's footman is a mid-game soldier... the House's first men are recruits... the low end of the armour'), and nothing
   let them grow back: on day 90 a House shield man wore armour 20-60 / 40-80 where the wiki's footman wears 80-230 / 115-150; a hired gun
   20-60 / 40-90 against the mercenary's 0-230 / 80-260.
2. THE THINNING NEVER MOVED. Each faction's count_scale was set in its first phase against that phase's brigands (thugs, XP 150: the House
   0.55 is a thug over a House man, 150 / 272); the brigands grow by phase (XP 207 middle, 262 late) and these mixes do not, so late a
   thinned faction fielded 30 to 55 in 100 of a brigand band's worth.
MEASURED, each alone (the bench, tools/bohemia_bestiary_four_five_killers.js): the thinning alone (11/27, reverted) and the kit alone (this
round) each left five killers winning 100 in 100 of every three-star job of these gangs. Together they bite.

## BUILT (the enemy math, no new block, no new hook, no typed number)
- kitTier(r) (FIGHT, beside the enemy math): each stat the act lightened (rows[].stats, kept on the folded row as oursStats) moves toward
  the wiki row it rides on by the band's phase: numbers.kit_tier.by_phase (first 0, early 0, middle 0.5, late 1); ranges move end by end;
  the two ends are the act's and the wiki's, so no number is typed. Battle Brothers: the days give the kit (the Marauder's heavy lamellar
  and closed-mail helms after day 60, bb_all/0293; the Raider's +5 at day 40, bb_all/0297).
- phaseWorth(f, phase): a faction's count_scale moves with the brigands' growth over its own (numbers.kit_tier.thinning_follows:
  'brigands'), both read off the mixes by the wiki's XP (Battle Brothers' own unit worth): unchanged in the first phase; never past the
  job's most (the brigands' 13). The House 0.55 -> 0.70 middle -> 0.89 late; the hired guns 0.35 -> 0.45 -> 0.57.
- champOn reads the same tiered row (FOUND: a late champion's 'armour at the top' had read his act-one row, so he wore less than his squad).

## MEASURED (banks/BOHEMIA_BESTIARY_FOUR_EVERY_GANG_HARD_{BEFORE,AFTER}_11_28_26.json; main fe64954eb; the bench, AUTO both sides, 8 fights a
cell; the companies' stats grown the crew screen's way; won in 100, before -> after; brigands unchanged, for reference)

    WEAK: 3 men, level 2, their own kit, day 10 (dressed day 3)     1 star     2 stars    3 stars
      brigands                                                   100 -> 100  63 -> 63   38 -> 38
      the House / hired / heavies / takers / casino              unchanged at every star (first phase: nothing moves)
    MIDDLING: 9 men, level 5, mail, day 50 (dressed day 60)
      brigands                                                    88 -> 88   63 -> 63    0 -> 0
      the House                                                  100 -> 100 100 -> 88  100 -> 25
      the hired guns                                             100 -> 88  100 -> 63  100 -> 0
      the heavies                                                100 -> 100 100 -> 88  100 -> 25
      the takers                                                 100 -> 100 100 -> 100 100 -> 75
      the casino                                                 100 -> 100 100 -> 100 100 -> 88
    FIVE KILLERS: 5 men, level 11, the city shelf, day 90 (dressed day 100)
      brigands                                                    88 -> 88   50 -> 50    0 -> 0
      the House                                                  100 -> 100 100 -> 100 100 -> 50
      the hired guns                                             100 -> 100 100 -> 63  100 -> 13
      the heavies                                                100 -> 100 100 -> 100 100 -> 75
      the takers                                                 100 -> 100 100 -> 88  100 -> 63
      the casino                                                 100 -> 100 100 -> 88  100 -> 38

A gang's three-star job is now a sweat for five killers and for the middling company, as the brigands' already were; one-star jobs stay easy;
the weak company meets exactly what it met. A band never outnumbers the brigands' (13). ON THE PAGE (tools/bohemia_bestiary_four_champion_proof.js
hired; records/bestiary_proof/champion_hired_proof.json): five killers against a three-star hired-guns band on day 90, its champion TWO-TONE
(the hired guns' top gun, health 122, armour 230 / 260): the company LOST in 32 rounds; no page error.
NOT DONE (the routine's 'roles'): the roles left from BESTIARY 3's research (the machine gunner, the rocket man, the breacher, the medic) are
the next job; the brigands' three-star job is lost by five killers and the middling company every time (0 in 100, as on main): TUNING's.

## GATES
THE ENEMY GROWS WITH HIS COMPANY 9/0 (two new legs: G8 the days give the kit, G9 every gang is hard; --plant kit and thin both red; G4 now
checks the champion against his own squad's kit); THE FIGHT READS ONLY SOURCED NUMBERS 8/2 (85 typed, main's own); EVERYBODY IS STRAPPED 5/0;
THE BESTIARY 10/0; THE PATCH LAYERS ONLY GO DOWN 9/1 (R5 pasted copies 42 > 41: main's own, the same on a clean checkout).

[bb Battle Brothers' noble footmen start in padded coats and end in mail: the days give the kit]
[analog horror: the men who wore car doors in spring come back in the autumn wearing riot plate]
