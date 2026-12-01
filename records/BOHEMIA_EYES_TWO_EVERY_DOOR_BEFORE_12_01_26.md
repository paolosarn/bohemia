# EYES 2, 12/1/26: EVERY DOOR INTO A FIGHT, FROM HIS SEAT -- THE BEFORE (VAMILY rule 502(c); main 7287e547b; BESTIARY 6 not shipped)
Paolo 11/30: 'I'm just getting a bunch of killers, racking them up, getting more and more, and then I'm still facing like one or two
enemies, are you fucking insane?'

## HOW (tools/bohemia_eyes_every_door_fights.js; data records/eyes_every_door_12_01/)
The page he plays (the demo, and the alpha for the second company), 390x844, a new game through the door (NEW GAME, BEGIN, GO), the
first town; then his company swapped for killers made by the crew screen's own climb (tools/bohemia_eyes_five_killers.js --company-out:
grant, raise on the plan, a killer's perks, TUNING's late kit: reinforced mail, bascinet, winged mace, two-handed hammer, heavy
crossbow), both clocks at day 40, CLOUT 500, valley K7QM9X. Each door through the MAP'S OWN CODE, the fight it hands over entered
(ENGAGE) and its board read at the bell (FIGHT.S.units): how many of theirs stand, their kinds, their blood and armour; then AUTO at
4x to the end. Doors: a band on the map he chases (PARTY_CHASE, mapContact, partySizeOf); a road event that comes for him (huntSpawn:
the forced events); a road event he takes on from its card (roadContactFight). A job and a lair are read from the page's own math
(tools/bohemia_eyes_every_door.js under EYES_EVAL: partyMath and the danger reader's roll, the fight's own setup run in the page),
not entered this round.

## THE TABLE (theirs at the bell against his)

    door (the map's own code)                five L8 killers (str 141), the demo     twelve L8 killers (str 338), demo | alpha
    A BAND ON THE MAP: a patrol              8 brigands (leader, 3 raiders, marksman) 10 brigands | 10 brigands
    A BAND ON THE MAP: a crew out raiding    8 brigands                               10 brigands | --
    A BAND ON THE MAP: a caravan             4 (the map sized 6; dealt 1 horn kid,    5 keepers (sized 8) | 6 House men (sized 8)
                                             3 goblin skirmishers)
    AN EVENT THAT HUNTS HIM: crazed wanderer 2 (a watch captain, a watch siren)      2 (the same) | 2 (the same)
    AN EVENT THAT HUNTS HIM: casino bot      2 brigand raiders                        (no fight came) | --
    AN EVENT THAT HUNTS HIM: bounty squad    (no hunter made; one run sized 8,        --
                                             no fight came)
    AN EVENT FROM ITS CARD: shakedown        8 brigands                               2 short-faced bears | 2 short-faced bears
    AN EVENT FROM ITS CARD: patrols collide  7 (a necromancer, 5 armoured dead,       --
                                             a battery man)
    AN EVENT FROM ITS CARD: toll crew        (no fight came, twice)                   --
    A JOB (the page's math, read not fought) 1 skull 7, 2 skulls 11, 3 skulls 13,     (BESTIARY 4's growth; five L11 at day 60:
                                             dressed day 90                           three skulls 13 with over 1.38, 11/28)
    A LAIR (fixed, BOSSES 11/28zc)           8 to 12 round the boss, dressed day 60   the same: a lair does not grow

Every fight his killers won on AUTO that was played to its end (the patrol, the caravan, the wanderer, the bot).

## WHAT THE TABLE SAYS
1. THE ONE OR TWO HE MEETS ARE THE ROAD'S LONE-MAN EVENTS: the crazed wanderer and the casino's bot hunt him with 2 men against five
   killers AND against twelve (slices/BOHEMIA_CITY_WORLD.html huntSpawn: 'if(P && P.n === 1 && !P.lo) n = Math.min(n, 2); /* a lone man
   is one or two, never a crowd */'; ROAD_PARTY: scavenger_shakedown, crazed_wanderer and casino_security_bot are n:1). Three of the
   road's six events are a lone man; the two forced ones are the ones that come for him without a card.
2. THE SAME CARD DEALS 8 MEN OR 2 BEARS: scavenger_shakedown from its card (roadContactFight, the road's count) met five killers with
   8 brigands and twelve killers with 2 short-faced bears (the ground picks who, a beast's own count rides).
3. A CARAVAN IS SIZED, THEN THINNED: the map sized it 6 and 8, the fight dealt 4, 5 and 6 (the faction's count_scale), so the bigger
   company met a smaller band than the map named.
4. THE MAP'S BANDS HARDLY GROW: a patrol or a crew was 8 for five killers and 10 for twelve (strength 141 -> 338: +2 men); Battle
   Brothers keeps roaming bands small too, but does not feed them to a strong company as its fights (rule 502(f)).
5. THE JOBS GROW (BESTIARY 4, 11/28): 7, 11 and 13 men by skulls for five L8. A lair is fixed at 8 to 12.
VERDICT, BEFORE: a crew of killers STILL MEETS TWO MEN through two doors (the lone-man events that hunt him, the shakedown's beasts), and
a band smaller than the map named through a third (the caravan). Row 825 (BESTIARY 6).

## THE CAMP FEARS GUNS (STAFF 4 BUILD 12/1a), seen
tools/bohemia_staff_fear_guns_on_the_phone.js on the demo (the bounty squad's three pistols, the camp's cook, surgeon and scout behind
their carts): 15 camp turns, 1 in the open, 5 behind cover, no shot on them at the turn's end; won in 5 rounds; the camp's step 9 ms at
worst. Row 822 SEEN on the demo.

## THE AFTER (owed): when BESTIARY 6 ships its fix (handoffs/BESTIARY.md), the same tool, the same two companies, the same valley and
doors: EYES_KILLERS=records/eyes_every_door_12_01/crew5_L8_late.json (and crew12_L8_late.json) EYES_WORLD=K7QM9X EYES_DOORS=band:patrol,
band:crew,band:caravan,hunt:crazed_wanderer,hunt:casino_security_bot,card:scavenger_shakedown,card:patrols_collide, both pages.
[bb Battle Brothers' lone wanderer events are a talk, a trade or a duel; its fights against a strong company come as a party sized to it]
[analog horror: two men walk out of the dark at twelve armed killers, and nobody asks why they were sent]
