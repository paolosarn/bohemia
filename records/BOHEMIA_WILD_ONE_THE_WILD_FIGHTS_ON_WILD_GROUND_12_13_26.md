# WILD ONE: THE WILD FIGHTS ON WILD GROUND, SEES FARTHER, AND HITS AS HARD AS YOU ARE STRONG (12/13/26)

VAMILY rule 637 (a), (b), (c); ask rows 1122, 1123, 1124. Owner WILD ONE.

> **PAOLO 12/13:** "now I'm outside the city visiting all the little settlements, quote unquote settlements, the more like event areas
> where I can get extra contracts or whatever. But tell me why, like, bro, I'm battling and like, bro, like the map tile underneath us
> is like a bunch of like suburb houses, bro. Like, no, bro, like I thought you had maps that were for the outside of like Bohemia...
> I feel like when you're outside the city, your default visibility probably should go up because there's less buildings in the way.
> And maybe when you're inside the city, the visibility is shrunken just a little bit because there are buildings in the way. But yeah,
> like, I just don't feel like you have all of the combat events, you know, scaling up to the power level of our team. You know, like,
> I'm still going around killing one cheap ass lion or something. Like, bro, like, have it like the strongest lion fucking humanly
> possible or something, like, or 2 of them or 3 of them, I don't know, but like, you're not scaling the fights to like have it be worth
> it for real."

Pictures: records/target/wild_one/ (before_*, after_*, the run logs), the VOTE card's picture records/target/WILD_ONE_THE_WILD_FIGHTS_ON_WILD_GROUND_12_13.webp.
Gates: THE WILD FIGHTS ON WILD GROUND (gates/the_wild_fights_on_wild_ground_gate.js), A STRONG COMPANY NEVER MEETS A LONE WEAK BEAST
(gates/a_strong_company_never_meets_a_lone_weak_beast_gate.js).

## s1. Reproduced by play (the demo, a phone 390 x 844, his kind of trip)

A company of six men of level 7 in the town shelf's kit (made by the crew screen's own code, tools/bohemia_eyes_five_killers.js --levels 7
--kit middle --men 6: strength 150), day 45, out past the valley's edge to the region's places (the 38 of slices/bohemia_region.js) and
their fights (the place visit's own choose, then ENGAGE on the meet card), the road crews by six places (the map's one door,
cityHandOver, as a road crew sends it), the valley's own open ground, and the wild bands' beasts (BohemiaWild.contact, then ENGAGE).
Logs: records/target/wild_one/before_settlements.log, before_roads_and_bands.log.

| fight | the map cell | the board it dealt | them |
|---|---|---|---|
| RED ROCK (the lion) | region, by Red Rock | ruin + strip (the city family) | ONE mountain lion, 110 hp |
| SANDY VALLEY | region | strip + ruin + lots | ONE mountain lion |
| MT CHARLESTON LODGE | region | ruin + lots | ONE short-faced bear, 450 hp, plain |
| GYPSUM CAVE | region | ruin + suburb + lots + culdesac | ONE ground sloth, plain |
| APEX LANDFILL (hogs) | region | suburb + lots + ruin + culdesac | 4 hogs |
| GOODSPRINGS | region | works + ruin + suburb | 5 coyotes |
| CORN CREEK | region | ruin + strip + lots | 5 bison |
| road by BOULDER CITY, HOOVER DAM, RAILROAD PASS, LAKE BOHEMIA, BOULDER BEACH, BOHEMIA BAY | region | strip / culdesac / ruin / works / lots / suburb, every one | 9 to 13 brigands |
| hogs and horses bands out past the edge | region | suburb + ruin + works; main + ruin + lots + freeway | 7 hogs; 8 horses |
| the valley's mountain, water, desert, solar, farm, wash | valley | pass + canyon; shore + basin; desert; desert; golf + wash; the flood tunnels | as the math sends |

**13 fights of 13 past the valley's edge dealt the city's blocks. The valley's own wild cells were right.** The pay: Red Rock's lion 135
batteries, the lodge's bear 251, though the job's math (partyMath 'job', the pay's own P.men) wanted EIGHT men for this company.

## s2. Why (a): the door read the ground off the valley's grid

The map's one door (slices/BOHEMIA_CITY_WORLD.html cityHandOver) named a fight's district off `om.at(x, y)`, the valley's 96 x 96 grid;
the region around it (496 x 496 blocks, slices/bohemia_region.js) has no record there, so a fight out there went to the fight with
`district: null` and no ground; the shell's nfKind(null) is 'ruin', and a 'ruin' with no district is dealt from the city's own family
(strip, lots, ruin, suburb houses). Also: the valley's roads out over the rim are mountain cells the region rewrote to 'arterial'
(passWas) and fought as a suburb's mile street.

## s3. Why (c): one animal whatever his company

Three holds made the lone animal:
1. **The place's own count.** records/target/bb/locations.json gives Red Rock, Sandy Valley, the lodge and Gypsum Cave `n: 1`; the
   place visit (slices/bohemia_place_visits.js fightAt) handed that one, while the pay beside it was the math's eight.
2. **pack_max.** The bestiary caps a mountain lion at two, every slow lab giant at one (rule 389, Paolo 11/4), and the wild bands clamped
   the map's count to it before the roll.
3. **count_scale.** The band maker thins a beast band by its worth in men (a lion 0.15 a man: 6.7 men a lion). That reads the body and
   never the turns: six men swing six times for its one. Battle Brothers buys a beast band out of the contract's one budget, so a strong
   company meets MORE of them (bb_all/0828: roster strength has a very significant impact on troop size and composition) and the late game
   sends the Frenzied kind of the same animal (bb_all/0815_Frenzied Direwolf.txt: 150 hp to 130, resolve 70 to 50, x1.25 damage, its own
   token): the beasts' answer to the champion every non-beast faction carries (bb_all/0599_Dev Blog 121).

## s4. (b) Sight: what "visibility" is now, and the call made

**The fight has no sight.** Rule 588(b), Paolo 12/7: "I'm not even a big fan of the sight shit, bro. I feel like you can see everything at
all times... you just can see them." Every man on the board is seen by both sides; the vision function is dormant. Bringing a fog back
into the fight would break his own standing call, so it is NOT brought back. What follows the ground in a fight is the ground itself: a
wild board stands no houses between his men and theirs (the line of fire is open across the desert, the canyon's fins and boulders are
the only cover), which (a) gives.

**The map's circle is how far the company sees**, and it is what he sees "outside the city". MEASURED BEFORE: 15 blocks on open ground
(past the edge and on the valley's own desert) by day, the same on a peak, half at night; the streets 6 round him and 4 down the street,
nothing past a corner. Battle Brothers first (bb_all/0853_Global Map.txt; records/BOHEMIA_FACTIONS_HOW_FAR_A_COMPANY_SEES_ON_BATTLE_BROTHERS_MAP_10_18_26.md):
the terrain table multiplies the circle, hills x1.25, mountains x2, every other ground x1; night reduces it. NOW (records/target/bb/party_math.json
wild.sight, TUNING's table, the numbers as shapes): **open 20** (up a third, "should go up"), **hills x1.25**, **mountain x2**, night x0.5 (the
map's own, now read from the table); the city's streets as they were (already a third of the open circle: "shrunken just a little bit").
Measured after: by Red Rock (a peak) 40, at the Mt Charleston lodge (its road) 20, in the city 6.

## s5. What changed

**(a) THE GROUND**
- `records/target/bb/wild_ground.json` (new, a modder's file): the region's codes to the valley's wild districts (open ground and roads the
  desert, rough the mountain, peaks the mountain, the lake water), 22 places' own ground (Red Rock, the Valley of Fire, Blue Diamond and the
  Spring Mountain Ranch the red canyon; the lodge, the Railroad Pass, Gass Peak and Gypsum Cave the pass; the Hoover Dam the lake's bathtub
  ring; Lake Mead's beaches and bays the marina; the intake the reservoir's mud; the Apex landfill a landfill), the wild districts a rim road
  may keep, the city's block families (the gate's list), and `in_the_wild_instead`: the valley wash's concrete (THE CULVERT, THE CHANNEL,
  THE BANK) swapped for the natural wash out there (seen on the page: Red Rock's canyon dealt the culvert's concrete box).
- `engine/bohemia_wild_ground.js` (new): `at(x, y, W)` names the ground; node and the page.
- `slices/BOHEMIA_CITY_WORLD.html`: loads it; `wildGroundStamp(msg)` runs FIRST in cityHandOver (before the band's roll reads the district)
  and in doorStampsTheCell; the ground stamp reads it and never a valley lane or track off a region cell.
- `slices/BOHEMIA_ALPHA_0_9.html` nfOpts (and the demo cut): a wild fight goes with `inside: false` (no drains, garages or casino floors under
  the desert) and `wildGround` (its swaps).
- `slices/BOHEMIA_FIGHT.html`: `wildBlocks` in `dealt` (the one sink every deal goes through), the laid ring (housesIn's surround) and the
  drawn ring (surround) swap the concrete for the natural wash.

**(b) SIGHT** `slices/BOHEMIA_CITY_WORLD.html` fogRadius reads the table's open, night, hills and mountain (wildSightGround: the region's
code 2 or 4, the valley's mountain and canyon ground); `records/target/bb/party_math.json` wild.sight.

**(c) THE FIGHT SCALES** (`records/target/bb/bohemia_enemies.json` numbers.wild_scale, the fight's `__THE_BEAST_GROWS_WITH_YOU__`):
1. **The pack reads his company:** never fewer animals than one for every 3 men the math sends, up to the kind's own cap; the mountain lion's
   grows to THREE ('or 2 of them or 3 of them' amends its pair); the slow lab giants stay ONE (the map's own list,
   BOHEMIA_JOB_KINDS.json giants.kinds, rule 389: the sabre-tooth, the bear, the sloth, the American lion, the camel, the cheetah, the
   jaguar, the long-horned bison, the mammoth).
2. **The champion of its kind** (the strongest lion humanly possible): when the animals still face more than 2.5 of the math's men each
   (from 5 men; never in the first week, rule 120(a)), the strongest is its kind's champion, one more for each 2.5 again, up to 3: Battle
   Brothers' champion numbers (hp x1.35, skill x1.15, defences x1.25, resolve x1.5), a name and title of its own (champions.by_faction,
   24 beast factions: the lab's tag is its name, 'TAG 0417, the lab's oldest cat'; drafts for WORDS), drawn 1.2 times bigger with the
   champion's gold mark, its prize batteries (paid by the spoils when it is dead: engine/bohemia_spoils.js; no named weapon or armour
   on an animal, engine/bohemia_champion.js names no bite as its prize).
3. **The doors carry what the math sent:** a place asks a beast at the math's count (bohemia_place_visits.js), a wild band rolls at its
   unclamped count (bohemia_wild_bands.js), the map's roll keeps `want` (bohemia_job_danger.js rollInto), the shell hands it.
4. **The pay grows with the fight:** a place's fight already paid by the math's men (engine/bohemia_locations.js fightPay: 71 for three
   men, 88 for eight on a two-skull place), now the fight stands that many; each beast champion adds its 6 to 12 batteries.

## s6. Proof by play (the same trip after)

Logs: records/target/wild_one/after_settlements.log, after_roads_and_bands.log; pictures after_*.webp (upright and sideways).

| fight | the board now | them now |
|---|---|---|
| RED ROCK | canyon + wash (the red rock place) | SPECIMEN NINE, the lab's oldest cat (champion, 149 hp, skill 81) and two mountain lions |
| SANDY VALLEY | desert + pass | the champion and two lions |
| MT CHARLESTON LODGE | pass + canyon + scrub | TAG 9, the pen's last bear (champion, 608 hp) |
| GYPSUM CAVE | pass + scrub | THE SLEEPER, the cave's old one (champion, 675 hp) |
| APEX LANDFILL | dump + scrub (the landfill) | 4 hogs |
| GOODSPRINGS | pass + desert + scrub | 5 coyotes |
| CORN CREEK | shore + wash + scrub | 5 bison |
| road by BOULDER CITY | desert + wash | 13 brigands |
| road by HOOVER DAM | lakebed + pass (the lake's ring) | 13 |
| road by RAILROAD PASS | pass + canyon + scrub | 13 |
| roads by LAKE BOHEMIA, BOULDER BEACH, BOHEMIA BAY | basin + wash; shore + basin + marina; wash + basin | 11 to 13 |
| hyenas, llamas past the edge | desert; pass | 5 hyenas; 7 llamas |

Every one on wild ground. A young company (two men day 5, three men day 10) still meets the one plain lion; the first week never a champion.

Checked against the standing screen laws (records/BOHEMIA_HIS_STANDING_SCREEN_LAWS_12_12_26.md), the fight screen upright and sideways at
phone size: 1 every button on the phone (nothing new pressed outside it); 2 the phone never covers; 3 nothing new on the board; 7 the face
over every man and beast unchanged, the champion's gold mark the existing one; 9 nothing on the fight screen but what he needs (no new
word); 12 analog horror: the champion is the lab's tag ('TAG 9', 'SPECIMEN NINE'), morbid realistic, never gore; 13 no placeholder: every
block is the game's own art; 15 no old asset; 16 one phone. NOT CHECKED: the 1920 x 1080 widescreen (screen law 17 landed on main while
this ran; the coordinator's own late-save tool can be pointed at a region fight).

## s7. Gates

- THE WILD FIGHTS ON WILD GROUND 5/0 (W1 data, W2 engine, W3 the live fight's deal on every wild district x 16 cells: no city block and
  none of the concrete channel, W3p planted no district: 14 of 16 city boards, W4 the door); `--page` W5 the demo on a phone.
- A STRONG COMPANY NEVER MEETS A LONE WEAK BEAST 8/0 (C1 data bound to the map's giants, C2 every beast faction against six of level 7
  and the endgame, C2r Red Rock, C3 nothing forced early, C4 the champion beast, C5 the pay, C6 the doors, C7 planted).
- Re-aimed: THE GIANTS ARE ONE A2 (a mountain lion pack at most its grown pack, three, rule 637(c); the giants still one) 7/0.
- Ran green: THE WILD IS FULL OF BANDS 11/0, WHAT YOU ARE TOLD IS WHAT YOU FIGHT 23/0, THE BESTIARY 10/0, EVERY BEAST ITS OWN WORD 6/0,
  NO MINI SETTLEMENTS 21/0 (one run red at R3 on the phone, the arcade's prize not yet in the bag; green on the rerun: a flake of the
  phone run's timing, a human fight in the valley this diff does not touch).
- Red on main before this diff, not this lane's: A CHAMPION READS C4, C6, C8 (the human champion's card and sheet on the phone; the same
  three red with this diff stashed, on dc68dcd0f).

## s8. ROUTED

- **COORDINATOR:** the giants stay one by rule 389 (Paolo 11/4) and are their kind's champion against a strong company; his 12/13 words
  ('or 2 of them or 3 of them') were taken for the mountain lion only. If he means every big animal comes two or three, it is one number
  per kind in numbers.wild_scale.pack_grown.
- **TUNING:** the shapes are yours to move: wild_scale (men_per_beast 3, champ_ratio 2.5, champ_from_men 5, champ_max 3, draw_x 1.2) and
  wild.sight (open 20, hills 1.25, mountain 2, night 0.5).
- **WORDS:** the 24 beast champions' titles and names (champions.by_faction, draft:true); the two lion places' win lines still say 'The lion
  is down' when two or three fell.
- **FIGHT SCREEN:** the champion beast reads through the existing champion read (the gold mark, its name, the bell); its read's prize line
  now names only its batteries.
- **WORLD:** the valley's 'farm' still deals golf blocks (its board_grounds row); not past the edge, so not this lane's.
