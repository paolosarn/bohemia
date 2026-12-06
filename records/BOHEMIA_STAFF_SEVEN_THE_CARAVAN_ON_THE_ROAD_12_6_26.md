# STAFF 7 -- THE CARAVAN ON THE ROAD: WHICH FIGHTS HAVE THE CAMP, AND WHAT A LOSS COSTS (12/6/26)

Lane: STAFF 7 (staff7-01gkdyuz, took over from STAFF 5's block; STAFF 6 died on a tap before it built anything). Brief: VAMILY rules 480,
482, 495, 499(h), 510 to 512, 515(b) newest: 'our camp retinue people... they don't move... that's how Battle Brothers does caravans... you
kind of want to protect your caravan' (Paolo 12/5, NOTE 14 in records/BOHEMIA_PAOLO_PLAYS_BATTLE_BROTHERS_FROM_THE_TOP_11_30_26.md).
The split (CAMP SIX's record s5, BESTIARY NINE's s3): STAFF who of the camp stands in a fight and which fights have it; COMBAT (ELEVEN now)
where they stand and that they stand still; CAMP where they come from; BESTIARY who of theirs goes for them.
BUILD 12/6c - THE CAMP RIDES WITH YOU ON THE ROAD. BUILT, NOT YET SEEN. VOTE staff7-the-caravan-on-the-road-12-6.

## 1. BATTLE BROTHERS FIRST (rule 499(h))
- bb_all/0657_Donkey.txt: the caravan's donkeys 'are stationary, have no skills, and are not in the turn order'; a cart beside each is
  'only an obstacle'; 'Enemies prefer attacking donkeys over your brothers'; 'During an Escort Caravan contract, letting a donkey die halves
  your payment.'
- bb_all/0703_Escort Caravan.txt: 'Losing all Donkeys will fail the contract. Losing some, but not all Donkeys will have you poorly complete
  the contract. You gain 50% less crowns & Relation. You get the normal amount of Renown.'
- The wagons are on the field ONLY in a caravan fight (escorting one, or attacking one). When the company goes after a camp, a lair or a
  town, no wagon is there. Battle Brothers' own followers (the retinue) never fight and never die.
- Paolo widened it for ours: 'not every battle has to have the caravan, but probably like in the outdoors, you're roaming around... most
  of them will.'

## 2. WHICH FIGHTS HAVE THE CAMP (BUILT)
MEASURED BEFORE (main ab05df533): the shell's fight door handed the whole camp to every fight but the pit (BOHEMIA_ALPHA_0_9.html nfOpts:
`if(!o.arena ...) o.staff = BohemiaCamp.staff()`): a job's lair, a raid on his base, taking a seat, a building's inside and a boss's own
board all stood the cook and the doctor at the back, and each took one of his cap's places first.
THE RULE, ONE TABLE (records/target/bb/retinue.json staff.value.in_fight, a modder's; why in staff.why.in_fight):
- ROAD (the camp stands): the fight FINDS HIM ON THE MOVE: a road event (road:, the hunters' road:..:caught), a party on the map (party:),
  a street crew (crew, tapped, body, ledger), a boss's machines or riggers met on the walk (machine:, riggers:), and a job's pack, a
  haul's raiders, a patrol's band, a thief, an ambush, the gate twist and a job's leg (contract:<id>:pack|raid|band|thief|ambush|gate|leg).
- CAMP (all of them, always): a crew that finds him camped (camp, camp:fight; CAMP SIX's C2 holds it).
- DEN (the camp waits behind): HE GOES IN after someone who stays put: a job's own crew, camp, lair or guards (contract:<id>,
  contract:<id>:camp|lair|guards: exactly the still enemies the meet card offers MAKE CAMP NEARBY for), and a boss's own board (boss:).
- TOWN: a wave at a town (contract:<id>:wave), a raid on a base (raid:), taking a seat (take:).
- INSIDE: a place's fight (place:) and a building's inside (the hand-over's room).
- PIT: the arena (the pit takes only the men he picked, C1).
- A kind the table lacks is 'else' (road), and the gate goes red on it (K1), so a new kind of fight is decided, never defaulted silently.
ONE PLACE (rule 495(b)): engine/bohemia_camp.js fightKind(d) and inFight(d) read the table; the shell's door asks inFight (BOHEMIA_ALPHA_0_9
.html, the demo cut); the danger read hands the door the fight's why and reads a camp-less fight apart (slices/bohemia_job_danger.js
doorOpts(party, at, why), campTag in fightBase, the meet read's why); the meet card's YOU row is dealt with the fight's why too (slices/
bohemia_fight_opener.js), and the card says it in his ear's words (BOHEMIA_CITY_WORLD.html meetShow, .mccamp): 'Your camp's 3 stand at
the back with the carts. Keep them alive.' / 'You go in after them. Your camp waits behind.' (draft:true; nothing said with no camp).
When the camp waits behind, its places in the cap are his fighters' (THE STAFF FIGHT TOO's cap, unchanged): 14 men and a camp of 3 under
a cap of 12 stand 9 + 3 on the road and 12 at a lair.
The hall's line follows it: 'Stands at the back of your fights on the road. One of your {cap} there.'

## 3. WHAT A LOSS COSTS (BUILT)
Battle Brothers: a donkey lost halves the escort's pay, all lost fails it; its followers never die. Ours die (struck down is dead, C7), so
each camp person is a wagon and his loss has three costs, all now said on the end screen under his face:
- HIS CART'S LOAD goes over (STAFF 2's spill, built 11/22): 'HER CART WENT OVER: 20 FOOD GONE.'
- HIS HELP is gone until another of his trade is hired: each of the eighteen rows has a plain 'gone' line (retinue.json followers[].gone,
  draft:true), e.g. 'NO COOK NOW: THE CREW EATS ITS FULL SHARE AGAIN, AND A HURT MAN GETS ONE HITPOINT LESS BACK EVERY HOUR.'
- THE NEXT ONE'S PRICE in a town's hall: his job's price, the paymaster's 15% off when the paymaster is still with you (never on his own
  price): 'A TOWN'S HALL HAS ANOTHER COOK FOR 200 BATTERIES.'
engine/bohemia_camp.js lossOf(id) gives { word, trade, gone, price, rehire }; lose() keeps it on his dead row (cost); the shell hands it
(fight.staff[i].lost.gone, .rehire); slices/BOHEMIA_SPOILS_SCREEN.html drawCampGone draws it. ROOT FIX on the way: price(id) asked
row(id), which deals a NEW PERSON into a dead man's job the moment it is asked; it reads the job's row now (the price is the job's).

## 4. MEASURED
- THE PHONE (tools/bohemia_staff_the_caravan_on_the_phone.js, the demo upright, the cook, the blacksmith and the surgeon hired): Q1 a
  crew on the road: the card 'Your camp's 3 stand at the back with the carts. Keep them alive.', YOU 6 faces; Q2 a job's lair: 'You go in
  after them. Your camp waits behind.', YOU 3; ENGAGE: 0 of the camp on the board, the door handed none; Q3 the road again: all 3 at the
  back; the cook falls, won: her row says FELL, HER CART WENT OVER: 20 FOOD GONE, NO COOK NOW: ..., ANOTHER COOK FOR 200 BATTERIES; she
  is out of the retinue. Nothing threw. Pictures: records/target/staff_cart/demo_upright_the_caravan_*.png, the card
  records/target/STAFF7_THE_CARAVAN_ON_THE_ROAD_12_6.webp.
- THE LAIR, BOTH WAYS (tools/bohemia_staff_seven_the_caravan_bench.js, the live fight headless, AUTO, 40 seeds, a lair band of brigands, day
  12, the camp of 3):
    a small company, 6 fighters (the cap never binds): camp along 78% won, 2.52 of his down, 0.88 of the camp dead a fight;
                                                         camp behind 73% won, 2.85 down, 0 dead.
    a full company, 14 under a cap of 12:              9 + 3 along 65% won, 4.78 down, 1.10 of the camp dead a fight;
                                                         12 fighters 90% won, 3.92 down, 0 dead.
  The camp at the back soaks blows (BESTIARY NINE and THE STAFF FIGHT TOO saw it too: the enemy spends blows on the soft target), so a
  small crew wins a little less without it, but it paid nearly one camp person a fight for that (a cook is 200 batteries and her help).
  A full crew wins far more: the camp's three places go to fighters. That is Battle Brothers' shape: in a lair every man fights.

## 5. FOR COMBAT ELEVEN (where they stand, that they stand still): THE JOB, written where we meet
Also on the asks board (records/BOHEMIA_EVERYTHING_HE_ASKED_10_24_26.md rows 911 and 912).
(a) THEY STAND STILL (515(b), Battle Brothers' donkeys: 'stationary... not in the turn order'): in a fight that has the camp (opts.staff
    handed), the camp's people stay where they were deployed: behind his front column on the road (CAMP SIX's C4, STAFF 3's gap column)
    and each by his own piece at camp (C3, campOwnSpots). Today they walk (the staff brain: staffTile, the scared run, the cart turned to the
    gun each turn by STAFF 5's cartThreat, which can stay: turning in place is not moving).
(b) WHAT STANDING COSTS (BESTIARY NINE s3, measured with every staff turn ended where he stands): the fast camp raiders (coyotes, hogs)
    reach it twice as often (coyotes 10.9 -> 25.8% of their blows on the camp). The knobs are yours: the cart as cover, AUTO's guard
    (ai.json guards_the_camp), where they stand. If a still camp loses more than one in three to a band he beats, that is the knob first.
(c) NOTHING TO CHANGE FOR WHICH FIGHTS: the fight never needs the fight's kind; it stands whoever the door hands (opts.staff), and a fight
    with no staff is the fight as it was. The door's answer is window.__NF_CAMP_IN ({ kind, why, camp, n, says }) if a screen wants it.
(d) Keep THE CAMP IS THE CARAVAN (C2 to C5) and THE CARAVAN ON THE ROAD (K4: 9 + 3 on the road, 12 at a lair) green.

## 6. ROUTED
- JOBS: Battle Brothers' escort pay rule has no home yet: a haul's raid fight (haul-caravan, contract:<id>:raid) puts no client wagon on
  the board. Battle Brothers: each donkey lost halves the pay, all lost fails the job. Ours could carry the cargo in the camp's carts (the
  people at the back ARE the caravan in that fight): a camp person lost on a haul's raid halves the pay, all lost fails it. The pay is
  JOBS'; lossOf and the dead row's cost are there to read.
- WORDS: the six 'says' lines (in_fight.reasons) and the eighteen 'gone' lines are draft:true attempts.
- TUNING: every row of the table is draft (a row moves a kind of fight between road and den).
- FIGHT SCREEN: if the fight's own open wants to say it, the door's answer is window.__NF_CAMP_IN; not built (the meet card already says it,
  and nothing pops).

## 7. BUILD 12/6d - A JOB AT A DEN LEAVES THE CAMP BEHIND TOO (the table's own hole, found by measuring "most")
MEASURED (Paolo: 'most of them will'; records/target/BOHEMIA_JOB_KINDS.json): 24 of the 34 job kinds run as LEGS, and every leg fight
came to the camp book as 'contract:<id>:leg<i>' = road. Their own data says where each fight is: 'spot' (THE DEN of the lair kind, THE
PEN, THE RUIN, THEIR CAMP, THE TIRE YARD, THE GROW HOUSE, Chuy Lento's place, WHERE THE TRACKS END...), 'road' (the siege's roads in,
the tolls, the ambush's cut, halfway) or 'far' (the old lion); 'again' goes back to an earlier leg's place. So a 'lair' job built of legs
brought the camp into THE DEN while a 'clear-camp' job did not.
ROOT FIX: the leg's where rides with the hand-over. slices/bohemia_job_kinds.js legGo(LL, L) ('again' resolved): legFight hands it as
extra.go, fight() puts it on the message (legGo), fightsOf puts it on each leg fight (go); the danger read carries it (the read's fight
go, doorOpts(party, at, why, legGo), campTag); the meet card's YOU row deals with it (bohemia_fight_opener.js). fightKind names a leg
'contract:leg:<go>'; the table: spot = den (the camp waits behind), road and far = road. Gate K1 now reads every leg's where from the job
kinds' data (a new 'go' with no row goes red); K2 the three; K3 the wiring. Phone Q2b: a leg at a spot, the card 'You go in after them.
Your camp waits behind.', YOU 3. Gates GET IT BACK 6/0, THE ROAD AND THE LINE 7/0 (JOBS' legs), THE CARAVAN ON THE ROAD 8/0.
COUNTED (the 34 job kinds' fights, each kind once, the camp book's verdict): 13 bring the camp (a haul's raid and gate, the find's ambush,
a pack, a thief, a patrol's band, legs on a road or far: the ambush's cut, the siege's two roads, the two tolls, the turn, the old lion),
22 leave it behind (a crew, guards, a camp, a lair, and 16 legs at a spot), 1 is a town (the wave). Every fight that FINDS him on the
move (road events, parties, street crews, the hunters) brings it. How many of each a company meets in an hour of play is NOT measured:
that is the honest test of his 'most of them will', and it is this lane's next measure (a long walk of the demo counting hand-overs).

## GATES (this tree, on ab05df533)
THE CARAVAN ON THE ROAD 8/0 (new, in the suite, ~10 s; --plant K1 K2 K4 red); THE STAFF FIGHT TOO --quick 41/0 (S11a re-aimed to the
newer rule: the door asks inFight, the pit is the table's 'pit'); THE CAMP IS THE CARAVAN 6/0; THE STAFF PUSH A CART 21/0; FOLLOWERS ARE
EARNED 13/0; THE RETINUE 29/0 (one cold-start flake on R4, its hall opened empty; 29/0 again on this tree and on clean main); MEET BEFORE
YOU FIGHT 15/0; THE CARD THAT OPENS A FIGHT 8/0; DEMO BUILD 25/0; VOTE TAB 66/0.
RED THE SAME ON CLEAN MAIN, not this build's: THE PATCH LAYERS 9/2 (R2 FIGHT hooks 457 > 422, R5 a sheets helper; this build adds no
patch block: ALPHA 37/38), BUILD SIZE 13/8, REPO BUDGET 5/2. QUARANTINED (never decides a ship): THE JOB TELLS THE TRUTH, IN BLOOD (cannot
finish in 600 s on this box; the danger read was read on both phone cards with no error).
RULE 512: the alpha and the demo grew under a kilobyte each (the door's lines and the stamp); the engine about 4 KB; the card's picture 76 KB.
[bb Battle Brothers: the wagons stand only when the fight comes to the caravan; a donkey lost halves the escort's pay]
[analog horror: the cook's radio left on in the cart a block back, playing to nobody while the company goes into the lair]
