# EVENTS ONE: AN EVENT'S FIGHT IS THE FIGHT IT PROMISED (12/12/26, VAMILY rule 631, ask row 1107)

Paolo 12/12: "there was an event where a guy was chasing me down because he heard I fought really good in the pits. And he's like,
yo, me and my brother versus 2 of your best men right now. And I'm like, okay. And then the fight starts and it's my whole squad
against 2 of his men. Like, what the fuck? Like, why weren't we able to do anything and choose, like, okay, these are the 2 best men
because that's what the event asked for? Like, you just be doing some bullshit slop, bro."

BUILD 12/12w - TWO OF YOUR BEST, ONLY TWO. TAB: the MAP (the road event and the phone's WHO FIGHTS page) and COMBAT (the board).

## 1. THE BUG, FOUND AND REPRODUCED

The event is `ev_the_pit_fighter` (records/target/BOHEMIA_ROAD_EVENTS.json, WORLD 20's row from 12/2, rule 502): a bare-chested pit
fighter with a pipe wrench, "Me and my brother will take on your best, right here", choice "Two of ours against them.", fight
`{foe: brigands, n: 2}`. ROOT: the event data could say how many of THEM (`n`) and had no way to say how many of HIS; the road's
fight door (slices/bohemia_road_events.js fightFor) handed the fight the whole company, always.

Reproduced by play on the demo at phone size, a company of six: `records/target/events_one/before_phone_portrait_1_card.png`
(the card) and `before_phone_portrait_4_the_board.png`: the board stood YOU, ROSA, TITO, DUKE, LUZ, BEAU against two brigands.
(The before is the same build with the event's new number taken out in memory, which is exactly the old door.)

## 2. THE FIX

- THE DATA SAYS IT: `fight.ours` = how many of his fight (the pit fighter: `ours: 2`). Every content writer and modder can now say
  "only N of yours" in the event file.
- THE PICK IS ON THE PHONE (rule 238): after his yes, the phone opens WHO FIGHTS (slices/bohemia_phone.js `pickMen`, a phone page like
  FEED and RELATIONS), drawn through the one picker for men (slices/bohemia_man_picker.js, rule 547): IN holds his 2 best already
  (BohemiaManPicker.best: not hurt first, then level, then gear worn, then the crew screen's order), OUT holds the rest, one tap moves
  a man, FIGHT starts it, BACK (or the page's back arrow) puts the event's question back up. The choice's chip says "A FIGHT, 2 OF
  YOURS". The pick is the meet: no second card.
- ONLY THOSE MEN STAND: the hand-over carries `only {n, men}`; the shell's `__ONLY_THE_MEN_IT_NAMED__` (slices/BOHEMIA_ALPHA_0_9.html
  nfOpts, beside the pit's own) keeps those men and nobody else: no camp follower, no dog on a belt (the dog stays with the company),
  the main man said by name so a pick without him never stands another man as him. A name the company does not know (an old save) is
  filled with his best, so the count holds. The rest of the company watches; their wounds and moods are untouched.
- WIN OR LOSE pays the event's own words (the pit tells the story; unchanged).
- No phone on the glass (a checker, a page opened alone): his 2 best at once.

After, by play at phone size, upright and sideways: `records/target/events_one/after_phone_portrait_1_card.png`,
`after_..._2_pick_in_the_phone.png` (ROSA and DUKE in, the level 6 and the level 5), `after_..._3_swapped.png` (one tap: TITO in for
DUKE), `after_..._4_the_board.png` (ROSA and TITO against two brigand thugs, the phone's line-up says EVERYONE 2). Same four for
`after_phone_landscape_*`.

Checked against records/BOHEMIA_HIS_STANDING_SCREEN_LAWS_12_12_26.md: (1) every new press is on the phone; the event card's own three
choices stay where PHONE ONE's sweep left them (its record s3, the next job there, not this lane's); THE PHONE NEVER GROWS (same box);
(2) the phone covers nothing new; (3) small type, no opaque box over the world; (7)(9) nothing new on the board; (8) nothing pops up,
the pick opens inside the phone; (10) it opens out of the phone and closes back into it.

## 3. THE SWEEP: EVERY EVENT WITH A FIGHT (24)

Read: the road (records/target/BOHEMIA_ROAD_EVENTS.json, 20 fights), the crises' road (records/target/bb/crises.json kinds.war,
3 fights), the lake (records/target/BOHEMIA_RAIN_RAFT.json, 1 fight). Camp moments (slices/bohemia_camp_moments.js) have no fights.
The envoys (slices/bohemia_envoys.js) and the gang posts (slices/bohemia_gang_posts.js) size their fight from the party on the map
(n = the men walking, plus guards), words filled from the same number: matched by construction, not changed.

Each row: the words, the data, the board (driven in node through the real door and the live fight's setup, a company of six), verdict.

| event | what the words promise | data before | board | change |
|---|---|---|---|---|
| ev_the_pit_fighter | him and his brother vs 2 of your best | n 2, his whole company | 6v2 -> 2v2 | `ours: 2`, the phone pick |
| ev_the_bend_clears | the other choice shows FIVE men walking off the overpass | n "party" (the map's count) | 6v(the map) -> 6v5 | n 5, label "the five men on the bend" |
| ev_the_brother_of_the_boss | one man ("we settle it here"), label "the brother of {boss}" | n 2 | 6v2 | words: his cousin with a rifle behind him, "me and my cousin settle it", label "the brother of {boss} and his cousin" |
| ev_the_blue_patrol | "we're one gun short, ride with us" (the Blues fight beside you) | n 3, no allies exist in the fight | 6v3 | words: three raiders in the barn, you hit the barn while the Blues get the family out the back; choice "Take the barn." |
| ev_war_ambush (crisis) | "we've got pipes and one shotgun, you in?" (the kids fight beside you) | n 3, no allies | 6v3 | words: their pipes will not stop it, you take them, they stay down in the ditch; choice "Take the patrol for them." |
| ev_war_conscription, ev_war_the_wall, ev_war_ambush | the house's men | foe noble_houses: THE FIGHT THREW AT SETUP (no mix for the Battle Brothers name) | none -> 6v3 | the road's door reads the side of ours that holds a Battle Brothers name (records/target/bb/bohemia_enemies.json road.holds_mirror: house holds noble_houses); the crisis data unchanged (its gate pins the name) |
| ev_the_drone_owners | "my friends up there come down" | n 3 | 6v3 | none |
| ev_the_toll_kids | the tollkeeper's kids | n 3 | 6v3 | none |
| ev_the_coyote_kid | the lab coyotes | coyotes n 3 | 6v3 coyotes | none |
| ev_the_water_thief | "they're coming" | n 3 | 6v3 | none |
| ev_the_radio_keeper | the radio man and his son | n 2 | 6v2 | none |
| ev_the_cave_cat | the American lion from Tule Springs | prides n 1 | 6v1 american_lion | none |
| ev_the_cartel_checkpoint | the cartel checkpoint | n 4 | 6v4 | none |
| ev_the_broken_delivery | "two guys with bats" | n 2 | 6v2 | none |
| ev_the_convoy_robbers | hold the back, the convoy's guards | n 3 | 6v3 | none |
| ev_the_robbers_remember | Ruiz and his cousin | n 2 | 6v2 | none |
| ev_the_cairn | the coyotes under the pass | coyotes n 2 | 6v2 coyotes | none |
| ev_the_rock_tax | the pass keepers | n 3 | 6v3 | none |
| ev_the_raid_wagon | the raider crew walking home | n "party" | 6v(map) | none (the crew on the map) |
| ev_the_rent_crew | the rent crew | n 2 | 6v2 | none |
| ev_the_roadblock | the roadblock of {boss} | n 3 | 6v3 | none |
| ev_the_rival_crew | the crew boss on a motorbike, "us" | n 2 | 6v2 | none |
| ev_war_the_wall | the firing line ("three of us" are the men at the wall) | n 3 | 6v3 | foe only (above) |
| rb_the_houseboat (lake) | the people on the houseboat | n 3 | 6v3 | none |

Counts hold over the game: brigands, coyotes and the lion stand the same number from day 1 to day 100 (measured). The house thins
early (3 stands as 2 before about day 70, the fight's own rule 133, a tougher side fields fewer); the war comes late, where it stands 3.

## 4. FOUND, NOT MINE (for the coordinator)

- CRISIS: the war's JOB legs carry `foe: noble_houses` too (crises.json kinds.war.foe, slices/bohemia_crisis.js line 149), through the
  job's own door (slices/bohemia_job_kinds.js legFight), which has no translation: measured headless, the fight's setup throws for
  `noble_houses` ("Cannot convert undefined or null to object" in partyFor). The war's siege and convoy fights likely never stand.
  The one-line fix is the same read (`road.holds_mirror`) at that door, or the crisis data saying `house`.
- PHONE ONE: the road card's three choices are still outside the phone (their record s3); the pick this lane added is inside it.
- The pit's own crewList (slices/bohemia_arena_town.js) could read BohemiaManPicker.company() now; left as it is (ARENA's file).

## 5. THE GATE

gates/an_events_fight_is_the_fight_it_promised_gate.js (in the suite: AN EVENT'S FIGHT IS THE FIGHT IT PROMISED, about 2 s): W the
words and the data agree in all 24; E the road's door hands their n and his `only` (his best first, the pick is the meet); F the shell's
own block then the live fight's setup stands his side and theirs as promised, and what the words name (coyotes, the lion, people);
P PLANTED the pit fighter without `ours` goes red; D the demo carries the shell's block and the pick is a phone page.
