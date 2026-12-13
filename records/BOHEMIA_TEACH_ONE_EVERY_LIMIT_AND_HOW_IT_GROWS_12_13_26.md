# TEACH ONE: EVERY LIMIT, AND HOW IT GROWS (12/13/26)

VAMILY rule 635, ask row 1115. Paolo 12/13, LOCKED: 'How do I grow my inventory space again? You don't make it clear
to the player how they can do that. It's really sad, bro. So many things that are like this.'

THE RULE IN ONE BREATH: (a) THE LIMIT MOMENT: every limit he can raise speaks when he hits it, one short line from one of
his men's mouths with his face, the way out and its price, once, and again only if he hits it later. (b) THE SHEET SAYS
IT: wherever the limit shows, a small line under it says how it grows, no box, no popup. (c) FIND THEM ALL, by play and
by reading the code, Battle Brothers first for how it tells you.

HOW THIS LIST WAS MADE: the demo's screens opened at phone size (390 x 844 upright, 844 x 390 on its side) with the limit
planted (a full bag of 36 on the loot screen and the crew screen; pictures in records/target/teach_one/before_*.png),
and a code sweep of slices/BOHEMIA_ALPHA_0_9.html, the town/camp screen, the crew screen, the loot screen, the map and
engine/*.js for every cap, every refusal and every word that already says (or does not say) how it grows.

## HOW BATTLE BROTHERS TELLS YOU (the library: reference/library/grok/wiki/PAGES_ALL.tar.gz bb_all/)

Battle Brothers never puts a tutorial box over the game. It tells you a limit THROUGH YOUR MEN, as an AMBITION the
company asks for, in their voice, with the price:
- The Cart ambition (bb_all/0351_Cart.txt): '"We can barely carry any more equipment or spoils of war. Let us save up
  7,500 crowns to buy us a cart and relieve our backs!"' Reward: 27 more inventory slots.
- The Wagon (bb_all/2166_Wagon.txt): '"A cart to carry our things is fine and all, but it won't do. Let's save up 15,000
  crowns and buy us a real wagon!"'
- Hire Follower (bb_all/0997_Hire Follower.txt): '"There are cooks, scouts and many more who can support us off the
  battlefield. We'll hire one that suits our needs best!"'
- Renown (bb_all/0948_Have 2750 Renown.txt): '"Already we are known in some parts of the land, yet we are still far from
  being a legendary company. We shall increase our renown further!"'
- Roster of 12 (bb_all/1707_Roster of 12.txt): '"We shall get the company strength to a dozen men!"'
- The cart's own upgrade sits where it is bought, at the campfire's retinue screen, with its cost and '27 more inventory
  slots' (bb_all/0352_Cart (Upgrade).txt); a locked follower slot says the renown it opens at (the Retinue page).
- Medical supplies 'can be bought at a Marketplace' (bb_all/1253_Medical Supplies.txt); the count sits on the top bar.

THE FINDING THAT PROVES US WRONG: Battle Brothers' men SAY THE LIMIT AND THE PRICE. Ours said 'Your stash is full.' in
five places and never once said the cart. The only place the cart was named was the cart's own sheet at camp, which you
only find if you already know.

OUR WAY (rule 635, our swag, never a copy): the moment the limit bites (not a menu of goals), one of HIS men, his own face
and name, one short line with the price; and one small line under every count. The words are draft:true in
records/target/bb/teach_limits.json, a modder's file; engine/bohemia_teach.js is the one place that decides who says it
and when (the memory: bohemia.teach.v1, wiped by NEW GAME).

## THE LIST

Each line: THE LIMIT | HOW IT GROWS | WHERE IT SHOWS NOW | WHAT IT SAID WHEN HIT (before) | COVERED BY THIS ROUND.

### Raisable, covered (moment + sheet line)
1. THE BAG (the stash). 36 slots (engine/bohemia_camp.js BASE_SLOTS). GROWS: THE CART at camp, four steps of 12: a hand
   cart 100, a pickup bed 200, a box truck 350, a trailer 500 batteries (buyCart; the camp screen's campSheet('cart')); 84
   at the most. SHOWS: the shop's YOUR BAG n / N, the loot screen's YOUR STASH n / N, the crew screen's STASH n/N, the camp
   crew. BEFORE: 'Your stash is full.' (shop, stall, crew screen), 'Your stash is full (36 of 36). Put one back, or leave
   it.' (loot), nothing about the cart anywhere. NOW: the moment on the loot screen (the bar's own mouth), the crew screen
   (the one line) and the shop and stall (the top of the place, the camp's line); the sheet line under all three counts:
   'More room: a hand cart at camp, 12 more for 100 batteries.' At the trailer: 'The biggest cart. Sell to make room.'
2. THE COMPANY. Its cap is the origin's (records/target/bb/origins.json roster_cap: 20; 25 watch and debt; 18 promise;
   12 pit and wolf), his camp's people count in it (rule 468). GROWS: NEVER (Battle Brothers' own: fixed by origin); the
   way out is to let a man or a follower go. SHOWS: the crew screen's YOUR COMPANY n / cap, the origin card, the map's
   crew tag; THE HALL, where you hire, did not show it. BEFORE: 'No room: your company is 20 of 20.' NOW: the moment at the
   hall's HIRE (who to let go, where); the sheet line under the crew screen's count and in the hall: how many more can join
   and, when full, how to make room.
3. THE RETINUE'S PLACES. 0 to 5 places by the company's FOLLOWERS (clout; engine/bohemia_renown.js slots(): 250, 750,
   1,400, 2,250, 3,350, Battle Brothers' own table). GROWS: followers come from jobs done (+50, +15 a skull past the first),
   fights won (10 to 40 by who stood against you, +15 a champion, +50 a boss), a place destroyed (+10), a kind choice
   (+12); they fade 3 a day past 250. SHOWS: the hall and the camp's '0 OF 1 PLACE THE NEXT AT 250 FOLLOWERS'. BEFORE: 'No
   place left by the fire.' / 'Nobody follows a crew with no name.' NOW: the moment at TAKE ON (the next place's mark and how
   followers come); the sheet line under the places count.
4. A MAN'S PERK POINTS. One a level to 11, one more at 12 (rules.json; engine/bohemia_roster.js pointsFor), eleven in all;
   +1 for the main character's main quest; +1 from Student. SHOWS: the crew screen's tree, 'N POINTS TO SPEND'. BEFORE: 'No
   point to spend: one comes with every level.' (already said the half of it). NOW: the moment from the man himself when he
   has none; the sheet line under the tree's count.
5. MEDICINE. No cap; the limit is having none: men down on hit points and no MEDS stop the camp's clock (CAMP EIGHT, rule
   564). GROWS: every town's stall sells meds, a battery a dose (records/target/bb/stall_prices.json; three times that in a
   town short of medicine); loot carries some. SHOWS: the map's supply read, the camp's heal button. BEFORE: 'Bag's empty,
   jefe. Nobody heals till we buy meds.' (never where). NOW: the camp's own line says where they sell and the price.

### Raisable, ROUTED (another lane is mid-rebuild on that screen; the line is written in the file for them)
6. THE STOREHOUSE (the shed at his place): 12 / 30 / 72 by its rank (home_base.json). Already says 'The shed is full. Make
   it bigger.' HOME BASE TWELVE is rebuilding his place: ROUTED.
7. HIS PLACE'S LOTS: 4 open at planting, 4 more each time every open lot is built, 12 in all. Already says 'That's all the
   ground we can work for now. When it's built, we'll open more.' HOME BASE TWELVE: ROUTED.
8. HIS PLACE'S RANKS (yard, forge, lookout, shed, roof, I to III, 100 to 500 batteries, 2 to 4 days). Says 'AS BIG AS IT
   GETS' and the price. HOME BASE TWELVE: ROUTED.
9. THE STAFF'S CARTS (shopping cart, utility cart, wagon; 20 / 35 / 60 held), offered only at the home forge. HOME BASE
   TWELVE and STAFF: ROUTED.
10. THE DOG'S BELT. One dog a man, in the ACCESSORY slot (records/target/bb/hounds.json one_a_man). More dogs need more
   men. The kennel is DOGS' (STORE ONE owns the shop): ROUTED, the line is in the file (dog).
11. A MAN'S BAG SLOTS (two, BAG + SPARE; the Bags and Belts perk adds two). The shop says 'His bag is full'. STORE ONE owns
   the shop: ROUTED, the line is in the file (manbag).

### Fixed (nothing to raise; said or now said)
12. A MAN'S LEVEL: 33 at the most (rules.json). Nobody reaches it in the demo; no moment.
13. THE FIGHT'S PLACES: 12 (16 for watch and debt), the rest in the reserve; the fight already says '{n} wait in the
    reserve: {cap} is the most that fight.' Fixed by Battle Brothers' rule.
14. CONTRACTS HELD AT ONCE: 2 (the map's LOOP_MAX). Already says 'Two contracts already. Finish one first.'
15. JOBS BY FOLLOWERS: fortress jobs at 1,050, three-skull town and camp jobs at 250, siege and root-out at 1,500. The board
    already says 'THE BOSSES TALK AT {need} FOLLOWERS · YOU HAVE {have}'.
16. JOBS BY A TOWN'S MOOD: one job at hostile, one more from friendly. Said on the board by its keeper.
17. LOCKED BUILDINGS AT HIS PLACE (a beaten boss, clout 100, a job kind, a follower): homeLockSay already says how and
    pins where. The best pattern in the game; HOME BASE TWELVE keeps it.
18. SUPPLY CAPS (meds 100/150, tools 150/200, rounds 300/500, the quartermaster's +50/+100): written in
    stash_rates.json, NOTHING LIVE ENFORCES THEM, and the quartermaster's hire is shut. Not a limit he can hit today.
19. MONEY, FOOD: no cap.

## BUGS FOUND ON THE WAY (not this lane's to fix; routed with file and line)
- HIRING CAN OVERFILL THE BAG: a new hire's kit goes into the stash with no room check (BOHEMIA_SETTLEMENT_SCREEN.html
  hireIntoCompany). Then the next screen that loads the bag cuts it to the cap and the overflow is DELETED SILENTLY
  (settlement bag load, crew screen load, loot screen load: '.slice(0, BAG_SLOTS)'). -> FIXES / STORE ONE.
- A ROAD EVENT CAN ADD A MAN PAST THE COMPANY CAP (slices/bohemia_road_events.js manIn, no cap check). -> EVENTS ONE.
- THE PAYMASTER asks for 16 men at once, so a 12-cap origin (pit, wolf) can never earn him (engine/bohemia_camp.js). -> STAFF.
- TWO campSay FUNCTIONS IN THE TOWN/CAMP SCREEN: campSay(body, line) (RUN THREE, his own face over a sheet) and campSay(w, hook) (CAMP
  SEVEN, the line at the top of the camp) are both top-level declarations in BOHEMIA_SETTLEMENT_SCREEN.html, so the second wins and every
  two-argument call (the cart's 'Everything we own rides on this cart...', the retinue's 'Get our name out there first.', the tent's
  lines) draws an empty line at the top with YOU's face and the words never show. -> CAMP / FIXES (rename one).

## ROUTED
- HOME BASE TWELVE: storehouse, lots, ranks, staff carts (lines 6 to 9): their screen is mid-rebuild; each already says
  how in its own words; keep that when the rebuild lands.
- STORE ONE: a man's bag slots (11) and the hire overfilling the bag (bugs).
- DOGS / STORE ONE: the dog's belt (10).
- EVENTS ONE: a road event's man past the cap.
- FIXES: the silent cut of an overfilled bag.
- STAFF: the Paymaster for a 12-cap origin.
- PERKS ONE (ask row 1117, the perk tree redesign, queued): the perk points' moment and its one line under the tree's
  count (line 4) are this lane's; keep the line under the count when the tree is redrawn (BohemiaTeach.sheet('perks')).

## THE GATE
gates/every_limit_says_how_gate.js (in the suite as EVERY LIMIT SAYS HOW): every limit in teach_limits.json has its
moment line and its sheet line, each wired in the screens it names, each fires once in node when hit and again only
later, no line runs long, no dash, no key left showing; on the loot and crew screens at phone size, a full bag makes one
of his men say it with his face, and the line under the count says how it grows.

## WHAT SHIPPED (BUILD 12/13c - YOUR MEN TELL YOU HOW)
- engine/bohemia_teach.js: the one place that picks who of his men says it (never the dead, YOU only alone; his voice type the fight's own
  pick), fills the price, and remembers (bohemia.teach.v1; once, again only after he left the limit and 20 real minutes went by, or the
  limit grew; NEW GAME wipes it). records/target/bb/teach_limits.json: the words, draft:true, 7 limits (5 wired, 2 routed);
  tools/bohemia_teach_bake.js copies them into the engine.
- THE LOOT SCREEN (after a fight): the bag full, LOOT ALL or a piece tapped: one of the men from that fight says the cart and its price in
  the bar's own mouth (where the survivor's word sits), his face and name; under YOUR STASH n / N the small line.
- THE CREW SCREEN: TAKE OFF or a swap with the bag full: his man's face and line in the screen's one line; under STASH n/N the small line;
  a perk tapped with no point: the man himself says how points come; under the tree's count, 'A point every level up to 11, one more at
  12.'; a full company: the line under YOUR COMPANY n / cap.
- THE TOWN: a piece picked in a shop with the bag full (BUY is shut): his man at the top of the place (the camp's own line) says the cart;
  under YOUR BAG n / N the small line; THE HALL now shows YOUR COMPANY n / cap with how many more can join or, full, how to make room, and
  his man's line when full; the people by the door with every place by the fire taken: the next place's mark and how followers come, and
  the line under the places count (the camp's retinue sheet too).
- THE CAMP: the empty-bag line ('Bag's empty, jefe...') now says where meds sell and the price; the tent shows MEDS 0 and where they sell
  when men are hurt with none.
- Gate EVERY LIMIT SAYS HOW 25/0 (new, in the suite). DEMO BUILD 25/0, PAGES PUBLISH 31/0, LOOT ALL STAYS PUT 16/0, A HIRE KEEPS HIS PLACE
  11/0, THE CREW SCREEN SHOWS FACES 40/0, ALL THE UI IS A TAPE 43/0. THE CREW SCREEN READS THE STASH (a 38 px slot) and SETTLEMENT SCREEN
  (the face maker, 'good claymore') are red on main without this change too, the same lines.
- PICTURES: records/target/teach_one/before_*.png and after_*.png, phone upright 390 x 844 and on its side 844 x 390: the loot screen, the
  crew screen (stash and perks), the hall at 20 of 20, the shop with a full bag. Checked against his standing screen laws: text from a
  mouth with a face (8), nothing pops up and nothing takes a finger (the line fades in 6.5 to 7 s), no new box (3; the lines are 9 to 10 px
  text under the counts), no placeholder or old art (13, 15: his men's own rendered faces). The shop sideways on the town's own bench has
  no phone, so its sheet runs under the glass: checked upright; in the game the sheet is the phone's.
