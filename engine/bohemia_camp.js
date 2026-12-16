/* BOHEMIA CAMP -- the company's camp: its cart and its retinue (RUN TWO [the camp and the retinue], rule 151(d), 10/25/26).
   PAOLO 10/24: 'if you want time to speed along, there should be a camp button: wherever you're posted up you make a camp and
   upgrade your camp... with the cabin and all your members; and you can hire people to join you, Battle Brothers calls it a
   retinue'. Battle Brothers' own retinue screen IS a campfire with tents (the wiki's Retinue page, File:Campfire_tents_01):
   the followers you hire there and the cart you upgrade there for more room in the stash. This file keeps both; the camp
   screen (slices/BOHEMIA_SETTLEMENT_SCREEN.html, camp mode) shows them, the map reads what they do.
     THE CART (CART ONE 12/15, VAMILY rule 656, ask rows 1201, 1202; Paolo: 'i need you to understand how many storage spaces battle
       brothers starts off with and why you are justifying it not being the same starting amount'): Battle Brothers' own numbers,
       read off its wiki (reference/library/grok/wiki/PAGES_ALL.tar.gz): bb_all/0658_Donkey (Upgrade): 'This is your donkey. You start
       with 99 inventory slots. More or less depending on the chosen Origin.' (the Lone Wolf and the Gladiators 90, the Poachers 81,
       the Militia and the Manhunters 108: origins.json stash); then three buys at the campfire, each '27 more inventory slots':
       0352_Cart (Upgrade) 5,000 crowns, 2167_Wagon (Upgrade) 10,000, 0236_Big Wagon (Upgrade) 20,000; at ten crowns a battery
       (origins.json crowns_per_battery) 500, 1,000 and 2,000 batteries. 99, 126, 153, 180. THE 36 IS DEAD: a 10/5 comment on the
       settlement screen said 'Battle Brothers' stash: 36 slots to start' (it is 99) and the cart was cut to a third to match it.
       OUR SKIN, the realism (rule 656(b)): the stash IS the cart and somebody always moves it. The start is a scrounged SHOPPING CART
       (its Donkey) one man pushes; A PICKUP BED on a tow bar (its Cart) takes two on the bar, A TRAILER (its Wagon) three, A DEAD
       CAR pulled on ropes (its Big Wagon; the Depression's Hoover wagon) four. Alone the main man pushes it; with men, a porter
       (Battle Brothers' Caravan Hand) or else the lowest in the line takes the handles, never the main man while one of his can;
       too few hands for the cart he has and the party goes slower (pace: hands over need, the work a man can do).
     THE RETINUE: PEOPLE's followers (engine/bohemia_followers.js: the wiki's roles, bought once, no wage, rule 56), one to a
       slot, the slots opened by the company's CLOUT (engine/bohemia_renown.js, the wiki's table: 250, 750, 1,400, 2,250, 3,350).
       Only the ones whose help the game can really give are offered (LIVE below); a slot is freed by letting one go.
     BohemiaCamp.state()               { cart, retinue: [ids] }
     BohemiaCamp.stashSlots()          the stash's size with the cart: THE ONE NUMBER every screen reads (99 + 27 a step; the origin's own)
     BohemiaCamp.baseSlots()           the stash's start for this game's origin (Battle Brothers' own: 99, or the origin's)
     BohemiaCamp.cart()                { level, now, rolling, next: { id, word, slots, price, hands } | null, levels }
     BohemiaCamp.hands()               how many men the cart he has takes (1, 2, 3, 4)
     BohemiaCamp.pushers(line)         who is at the handles: { need, have, who: [men of the line], main, pace, cart }; line = his men
                                       in their line (the main man not in it), each { look, name, background }
     BohemiaCamp.buyCart()             the next cart step (the price is the screen's to take), its new state
     BohemiaCamp.retinue()             the hired ids, in the order they came
     BohemiaCamp.has(id)               a follower is with you
     BohemiaCamp.hired()               { id: true } for the followers module's own calls (hirePrice, travelMultiplier)
     BohemiaCamp.offer()               every follower the camp can offer, with his price now and what he does, in plain words
     BohemiaCamp.hire(id) / letGo(id)  in or out (a slot and the price are the screen's to check)
     BohemiaCamp.LIVE                  what each live follower changes, the numbers the map reads
     BohemiaCamp.MORE / NUMS           CAMP TWO (rule 270): Battle Brothers' other twelve, each a person of the valley, his price, what he
                                       will do, his numbers (read by mult / plus like the live six) and the lane whose screen does his work
     BohemiaCamp.scavenge(armour, rounds, roll)  the Scavenger's share of a fight (rule 271(a)), for RUN FOUR's loot
     BohemiaCamp.fightPlus()           STAFF 5 (rule 499(h)): what the camp adds to a fight, for the door to hand the fight page (which
                                       keeps no camp book) as opts.campPlus: { champions } the Bounty Hunter's share; null with nobody
     BohemiaCamp.word(key, o, else)    STAFF 5 (rule 495(b)): the camp's line (retinue.json staff.words) with each {key} filled from o
     BohemiaCamp.bounty(heads, rnd)    STAFF 5: the Bounty Hunter's pay for this many champions slain, one roll of rnd() a head:
                                       { batteries, heads, each: [..] }; nothing without him
     BohemiaCamp.row(id) / rows()      RETINUE 11/7 (rule 425(c)): the follower's row of records/target/bb/retinue.json (a modder's
                                       file): name, was, look (his face and body), price, does, nums, ask, joins, reads, shut, work
     BohemiaCamp.workOf(id)            STAFF 3 (rule 495(b)): his trade, ANIMATION's camp act by name (the row's work), or null
     BohemiaCamp.price(id)            his price now (the paymaster's 15 percent off everybody else)
     BohemiaCamp.inTown(place, week)   the few of the eighteen in that place's hall this week (never one with you, never a shut one)
     BohemiaCamp.meet(id, place)       he was met there (the camp says where); looks() the faces with you, dealt to nobody else
     BohemiaCamp.look()                THE CAMP'S LOOK in one call (rule 239, for UI's camp behind the crew screen): the fire (and
                                       whether the company is camped now), the cart he has grown to, each follower by his word, a
                                       tent a head, the stash's room
   Kept in localStorage bohemia.camp.v1 (a new game clears it). */
(function (root) {
  'use strict';
  /* ==== __THE_CART_IS_THE_STASH__ (CART ONE, rule 656): Battle Brothers' start and its three steps (the header has the quotes);
     the words are drafts, the numbers are its. CART_V marks a save made after: a save from before held four steps of 12 (a hand
     cart, a pickup bed, a box truck, a trailer), each moved down one so the hand cart is the start and every save keeps its items
     (the old most was 84, under the new start) */
  var KEY = 'bohemia.camp.v1', BASE_SLOTS = 99, CART_V = 2;
  var START = { id: 'shopping_cart', word: 'A SHOPPING CART', slots: 0, price: 0, hands: 1, bb: 'Donkey', crowns: 0, on: 'ONE MAN PUSHES IT' };
  var CART = [
    { id: 'pickup', word: 'A PICKUP BED', slots: 27, price: 500, hands: 2, bb: 'Cart', crowns: 5000, on: 'TWO MEN ON THE BAR' },
    { id: 'trailer', word: 'A TRAILER', slots: 27, price: 1000, hands: 3, bb: 'Wagon', crowns: 10000, on: 'THREE MEN ON THE BAR' },
    { id: 'deadcar', word: 'A DEAD CAR', slots: 27, price: 2000, hands: 4, bb: 'Big Wagon', crowns: 20000, on: 'FOUR MEN ON THE ROPES' }
  ];   /* on: who moves it, the camp's line under the buy (draft:true) */
  /* the origin's own start (records/target/bb/origins.json stash; `node tools/bohemia_cart_one_bake.js` writes this copy and
     gates/the_bag_starts_at_battle_brothers_gate.js holds them equal); an origin not here starts at BASE_SLOTS */
  var STASH_BY_ORIGIN = /* __STASH_BY_ORIGIN__ */ {"watch":108,"scav":81,"debt":108,"pit":90,"wolf":90} /* /__STASH_BY_ORIGIN__ */;
  /* the porter (rule 656(b) 'the lowest in the line or a porter'): Battle Brothers' Caravan Hand works the carts
     (bb_all/0347_Caravan Hand, 0350_Caravan Hand Cart); one of these takes the handles before the lowest in the line */
  var PORTERS = { caravan_hand: 1 };
  /* ==== /__THE_CART_IS_THE_STASH__ ==== */
  /* ==== __THE_RETINUE_DATA__ (RETINUE, rule 425(c), ask line 206, 11/7: 'each follower a real person of a dead Las Vegas... data in a
     file a modder can edit'). THE EIGHTEEN LIVE IN records/target/bb/retinue.json: who he is, who he was, his face and body (a person
     of the valley's id), his price, his one effect and its numbers, what he says, where the game does his work, or why his hire is
     shut. ROWS below is that file's copy, the same rows (gates/the_retinue_gate.js holds them equal; `node tools/bohemia_retinue_bake.js`
     writes it from the file); the file is read again at load, so a modder's edit to it is the game's after a reload. LIVE, MORE,
     NUMS, WORD and READY are built from the rows, the shapes every other screen already reads. ==== */
  var ROWS = /* __RETINUE_ROWS__ */ [
    {"id":"cook","bb":"The Cook","name":"Graciela Ochoa","look":"person_woman_0","sex":"f","price":200,"was":"Ran the night line at a Fremont Street buffet for twenty-two years. She can feed forty off one burn barrel.","does":"The crew eats for less, a hurt man gets a hitpoint more back every hour, a kill is butchered in twenty minutes, and at camp she smokes meat that is turning into food that keeps.","gone":"No cook now: the crew eats its full share again, a hurt man gets one hitpoint less back every hour, a kill takes the hour again, and meat that turns goes in the ditch.","nums":{"food":0.85,"heal":1,"butcher":0.333,"smoke":1},"ask":"I fed the whole Strip once. I can feed your crew on half of what you are wasting.","joins":"Graciela puts her pot on your fire.","reads":"engine/bohemia_condition.js (the hour's healing), the nightly bill (the food), and slices/bohemia_carcass.js (CAMP SEVEN 12/6, VAMILY rule 522(e): butcher x the butcher number, 60 minutes to 20; smoke, at camp each hour she smokes every cut that is turning into the wagon's food)","shut":null,"work":"cook","earn":{"by":[{"kind":"towns","n":2}],"how":"Two towns, and I know you eat like a crew. Then I cook for you. ({have} of {need} towns)","bb":"Have 8 different provisions with you","as_bb":false,"why":"NOT YET BATTLE BROTHERS' COUNT: the valley's crews carry one food count (bohemia.supplies.v1), no kinds of provisions to have eight of; two towns stood in stands in until food has kinds"}},
    {"id":"scout","bb":"The Scout","name":"Danny Nguyen","look":"person_town_42","sex":"m","price":250,"was":"Drove a cab nineteen years. He still knows every back way across the valley, and which ones flood.","does":"The roads go by quicker: a block on the map costs 15% less time.","gone":"No scout now: the roads are slow again, every block at its old time.","nums":{"travel":0.85},"ask":"Nineteen years in a cab. I know the way around everything that is blocking you.","joins":"Danny rides up front now. The roads go by quicker.","reads":"the map's travel time a block (BohemiaCamp.mult('travel'))","shut":null,"work":"loot","earn":{"by":[{"kind":"won","family":"beasts","n":5}],"how":"Beat five packs of the lab's beasts and I'll drive you round the rest. ({have} of {need} won against beasts)","bb":"Win 5 battles against Beasts","as_bb":true,"why":"Battle Brothers' own: a fight won where any of theirs was a beast"}},
    {"id":"lookout","bb":"The Lookout","name":"Earl Pruitt","look":"person_town_29","sex":"m","price":250,"was":"Sat in a casino's eye in the sky, forty screens at once. Some nights the dark ones still show him something.","does":"Sees one block further down a street, a quarter further over open ground, and a camp is warned two blocks sooner.","gone":"No lookout now: you see less down a street and over open ground, and nobody warns the camp early.","nums":{"street":1,"open":1.25,"warn":2},"ask":"I watched forty screens a shift. I will see them coming before you hear them.","joins":"Earl takes the high spot. Nothing gets close without him saying so.","reads":"the map's sight and the camp's warning (BohemiaCamp.plus('street'), mult('open'), plus('warn'))","shut":null,"work":"smoke","earn":{"by":[{"kind":"did","what":"discovered","n":10}],"how":"Find ten places yourself, before anybody tells you where. Then I'll watch for you. ({have} of {need} found)","bb":"Discovered 10 locations on your own","as_bb":true,"why":"Battle Brothers' own: a location found on his own: a boss's place by reading its sign on his walk (Battle Brothers' locations are its camps, ruins and lairs), or a town or a named place whose ground was under the fog until his walk lifted it (the map's fogTick; never one the REVEAL THE TOWNS pick or a rumour on the road showed first)"}},
    {"id":"paymaster","bb":"The Paymaster","name":"Hector Salas","look":"person_town_36","sex":"m","price":350,"was":"Counted the cage at a downtown casino. He can weigh a brick of bills in his hand and tell you if it is short.","does":"The hired men take 15% less pay a night, and every other follower costs 15% less.","gone":"No paymaster now: the hired men want their full pay again, and every follower costs full price.","nums":{"wage":0.85},"ask":"Every battery you spend, I count twice. You will pay less for everybody.","joins":"Hector opens his ledger. Everybody costs a little less now.","reads":"engine/bohemia_wages.js (the night's pay) and this file's prices","shut":null,"work":"stall","earn":{"by":[{"kind":"most","what":"roster","n":16}],"how":"Sixteen men with you at once and you'll need somebody counting. ({have} of {need} men)","bb":"Have a roster of 16 men","as_bb":true,"why":"Battle Brothers' own: the most men in the company at once (the hall's count, him included); a company capped under sixteen (the Lone Wolf, the pit, as Battle Brothers' Lone Wolf's twelve) never gets him"}},
    {"id":"blacksmith","bb":"The Blacksmith","name":"Walt Hensley","look":"person_town_23","sex":"m","price":290,"was":"Ran a body shop on Boulder Highway. Now he welds car doors into armour.","does":"Armour gets mended a fifth quicker, and it eats a fifth less tape.","gone":"No blacksmith now: armour mends slower again and eats more tape.","nums":{"repair":1.2,"tape":0.8},"ask":"Bring me a car door and an hour. I will make it stop a bullet.","joins":"Walt sets up by the cart. The armour gets mended quicker.","reads":"engine/bohemia_condition.js (the hour's mending)","shut":null,"work":"repair","earn":{"by":[{"kind":"did","what":"mend","n":5}],"how":"Pay a town's smith to mend five of your pieces. Then you'll want one who travels with you. ({have} of {need} mended)","bb":"Repair 5 items at the smith in a settlement","as_bb":true,"why":"Battle Brothers' own: a piece mended at a town's smith, armourer or a camp's GUNS AND PLATE (MEND, rule 277)"}},
    {"id":"surgeon","bb":"The Surgeon","name":"Alan Cho","look":"person_town_44","sex":"m","price":350,"was":"An ER doctor at the county hospital until the power went. He still washes his hands before he cuts.","does":"A man struck down heals his fresh wound a day sooner.","gone":"No surgeon now: a man struck down keeps his fresh wound a day longer.","nums":{"injuryDays":1},"ask":"I worked the ER the night the lights went out. Nothing your men bring me will scare me.","joins":"Doc Cho lays out what is left of his kit.","reads":"engine/bohemia_condition.js (laid up a day less)","shut":null,"work":"tend","earn":{"by":[{"kind":"did","what":"treat","n":5}],"how":"Take five hurt men to a clinic. Then you'll know you need me. ({have} of {need} treated)","bb":"Treat 5 men with Injuries at a temple","as_bb":true,"why":"Battle Brothers' own: a man treated at a town's clinic (Battle Brothers' temple, the wound's days halved)"}},
    {"id":"agent","bb":"The Agent","name":"Ines Baptiste","look":"person_woman_3","sex":"f","price":390,"was":"Ran a temp agency's phone bank. She still knows every board in the valley.","does":"Every town's jobs and what is going on there, from anywhere on the map.","gone":"No agent now: you see a town's jobs only when you stand in it.","nums":{"boards":1},"ask":"I placed half this valley in jobs once. I still know who is hiring, everywhere.","joins":"Ines is with you. She knows every board in the valley.","reads":null,"shut":"RUN TWO and UI TWO: the town card and the phone read BohemiaCamp.has('agent')","work":"talk","earn":{"by":[{"kind":"most","what":"bar","n":90}],"how":"Get one town to call you family. Then every board talks to me about you. ({have} of {need}, your best town)","bb":"Have 90 Relations (allied) with a noble house or city state","as_bb":true,"why":"Battle Brothers' own: a town's bar (FACTIONS' relations, 0 to 100, Battle Brothers' own bands) at 90, Allied"}},
    {"id":"alchemist","bb":"The Alchemist","name":"Felix Amari","look":"person_town_19","sex":"m","price":250,"was":"A pharmacist at an all-night drugstore on the Strip. Now he cooks down what the lab beasts leave behind.","does":"A quarter of the time, what he makes costs none of its parts.","gone":"No alchemist now: everything made costs all of its parts again.","nums":{"craftFree":0.25},"ask":"Bring me what is left of those things from the lab. I can make something out of it.","joins":"Felix is with you. He wants the next beast's body.","reads":null,"shut":"nobody yet: the game has no crafting","work":"tend","earn":{"by":[{"kind":"won","family":"beasts","n":8}],"how":"Bring down eight of the lab's beasts. I need what they leave behind. ({have} of {need} won against beasts)","bb":"Craft 15 items at the Taxidermist","as_bb":false,"why":"NOT YET BATTLE BROTHERS' COUNT: the game makes nothing from parts yet (no taxidermist, no crafting); eight beasts beaten, what he would cook down, stands in until it does"}},
    {"id":"bounty_hunter","bb":"The Bounty Hunter","name":"Marcus Bell","look":"person_town_26","sex":"m","price":390,"was":"A skip tracer for a downtown bail bondsman. He still carries the bills, and the faces on them.","does":"More of the hard ones turn up, and he pays 30 to 75 batteries a head for them.","gone":"No bounty hunter now: fewer of the hard ones turn up, and nobody pays for their heads.","nums":{"champions":0.03,"champPayLo":30,"champPayHi":75},"ask":"Some of the people out there still have a price on them. I know which ones.","joins":"Marcus is with you. He keeps the bills in his coat.","reads":"the fight's champion roll (the door hands BohemiaCamp.fightPlus() as opts.campPlus: Battle Brothers' +3 on every man's own chance, slices/BOHEMIA_FIGHT.html champRoll) and the end screen's pay for every champion slain on a field he held (BohemiaCamp.bounty, slices/BOHEMIA_SPOILS_SCREEN.html)","shut":null,"work":"clean","earn":{"by":[{"kind":"most","what":"named","n":3}],"how":"Carry three of the champions' pieces. Then the hard ones are worth my time. ({have} of {need} named)","bb":"Have 3 Named or Legendary items in your possession","as_bb":true,"why":"Battle Brothers' own: named pieces held at once (armory.json 'named_*', the champions' and the lairs' prizes) in the stash and on his men"}},
    {"id":"brigand","bb":"The Brigand","name":"Rusty Kogan","look":"person_town_43","sex":"m","price":250,"was":"Sold what he heard on a police scanner. The scanner still talks, and some nights nobody is left to be talking.","does":"Some caravans stay on your map wherever they go.","gone":"No brigand now: the caravans drop off your map again once you lose sight of them.","nums":{"caravans":1},"ask":"I hear where the trucks go. I will tell you before anybody else does.","joins":"Rusty is with you. His scanner hisses all night.","reads":"the map: every caravan on the road drawn past his sight (slices/BOHEMIA_CITY_WORLD.html mapSeesParty, BohemiaCamp.has('brigand'))","shut":null,"work":"drink","earn":{"by":[{"kind":"did","what":"raid","n":4}],"how":"Hit four caravans on the road. Then I'll tell you where the trucks go. ({have} of {need} caravans)","bb":"Raid 4 caravans","as_bb":true,"why":"Battle Brothers' own: a caravan party he chased down on the map and beat (the map's party chase, agenda 'caravan')"}},
    {"id":"cartographer","bb":"The Cartographer","name":"Ken Takeda","look":"person_town_28","sex":"m","price":250,"was":"A transit planner. He carries the dead city's bus maps in a tube and marks what is still there.","does":"He pays you 10 to 40 batteries for every place you find on your own.","gone":"No cartographer now: nobody pays you for the places you find.","nums":{"placePayLo":10,"placePayHi":40,"placeFar":24},"ask":"Every place you find that is not on my maps, I will pay you for it.","joins":"Ken is with you. He unrolls a bus map on the fire's crate.","reads":"the map: a place found on his own walk (a boss's place by its sign, slices/bohemia_his_map.js; a town or named place under the fog, slices/BOHEMIA_CITY_WORLD.html cartographerPay, BohemiaCamp.placePay), a landmark seen (slices/bohemia_region.js) double","shut":null,"work":"sit","earn":{"by":[{"kind":"did","what":"legendary","n":1}],"how":"Find one of the places people tell stories about. Then I'll pay you for the ones off my maps. ({have} of {need} found)","bb":"Discover 1 of the Legendary Locations","as_bb":true,"why":"Battle Brothers' own: a landmark of the region seen for the first time (landmarks.json, Seven Magic Mountains)"}},
    {"id":"drill_sergeant","bb":"The Drill Sergeant","name":"Darnell Price","look":"person_town_14","sex":"m","price":350,"was":"A high-school football coach. He never stopped blowing the whistle.","does":"New men learn a fifth faster, two in a hundred less each level after.","gone":"No drill sergeant now: new men learn at the old pace.","nums":{"xpFirst":1.2,"xpLessEach":0.02},"ask":"Give me your new guys. Two weeks and they will learn faster than you ever did.","joins":"Coach Price is with you. The whistle goes at dawn.","reads":"the shell's fight end (nfOverIn, BohemiaCamp.xpDrill)","shut":null,"work":"talk","earn":{"by":[{"kind":"did","what":"retire_hurt","n":1}],"how":"Let a man go who's marked for life. Then you need somebody to make the new ones men. ({have} of {need} let go)","bb":"Retired a brother with a Permanent Injury","as_bb":true,"why":"Battle Brothers' own: a man he let go on the crew screen who carries a mark for life (the wiki's permanent injuries, engine/bohemia_condition.js marks)"}},
    {"id":"minstrel","bb":"The Minstrel","name":"Chuy Morales","look":"person_town_17","sex":"m","price":200,"was":"A wedding DJ with one speaker left. He plays your fights back to every town you walk into.","does":"Everything you do gets talked about: your name grows 15 percent faster.","gone":"No minstrel now: nobody tells the story, and your name grows slower.","nums":{"renown":1.15},"ask":"One speaker, one battery, and the whole valley knows your name.","joins":"Chuy is with you. The speaker crackles on.","reads":"engine/bohemia_renown.js add","shut":null,"work":"flirt","earn":{"by":[{"kind":"most","what":"valley_towns","all":true}],"how":"Every town in the valley. Then I've got a song about you everywhere. ({have} of {need} towns)","bb":"Visit every settlement on the map","as_bb":true,"why":"Battle Brothers' own: every town on the map stood in (the map's towns, less his own place); never met while the count is unknown"}},
    {"id":"negotiator","bb":"The Negotiator","name":"Gary Lund","look":"person_town_39","sex":"m","price":290,"was":"Sold cars on Boulder Highway for twenty years. He can make a grudge sound like a deal.","does":"A town's good word for you fades slower, and a grudge mends faster.","gone":"No negotiator now: a town's good word fades faster, and a grudge stays.","nums":{"relFade":0.85,"relMend":1.15},"ask":"Nobody stays mad at you if I am the one talking. Twenty years selling cars.","joins":"Gary is with you. He shakes every hand in town.","reads":"the town's relations at dawn (slices/BOHEMIA_SETTLEMENT_SCREEN.html relDawn, engine/bohemia_relations.js dawn)","shut":null,"work":"talk","earn":{"by":[{"kind":"jobs","n":15}],"how":"Fifteen jobs done. Then somebody's mad at you and you need me. ({have} of {need} jobs)","bb":"Complete 15 Contracts","as_bb":true,"why":"Battle Brothers' own: fifteen jobs done"}},
    {"id":"quartermaster","bb":"The Quartermaster","name":"Tony Arce","look":"person_town_9","sex":"m","price":290,"was":"A warehouse night manager. Everything has a shelf, and he knows what is on every one.","does":"Room for 50 more tape, 50 more meds and 100 more rounds.","gone":"No quartermaster now: the extra room for tape, meds and rounds goes with him.","nums":{"tapeRoom":50,"medsRoom":50,"roundsRoom":100},"ask":"Your stuff is everywhere. Give me a cart and a marker and you will carry more.","joins":"Tony is with you. Everything gets a shelf.","reads":null,"shut":"ECONOMY: the counts get their caps and read plus('tapeRoom')","work":"unpack","earn":{"by":[{"kind":"job","plays":"haul-caravan","n":5}],"how":"Take five caravans through. Then you'll have stock worth a shelf. ({have} of {need} caravans)","bb":"Complete 5 Escort Caravan Contracts","as_bb":true,"why":"Battle Brothers' own: five caravan jobs done (JOBS 2's haul-caravan)"}},
    {"id":"recruiter","bb":"The Recruiter","name":"Yolanda Reyes","look":"person_woman_1","sex":"f","price":290,"was":"A casino floor manager on the Strip. She hired thousands and fired more.","does":"Men cost a tenth less to hire, and two to four more stand at every post.","gone":"No recruiter now: men cost full price to hire again, and fewer stand at each post.","nums":{"hire":0.9,"tryout":0.5,"postLo":2,"postHi":4},"ask":"I hired thousands. I will find you better men and get them cheaper.","joins":"Yolanda is with you. Every post has more men now.","reads":"the hall: hallPrice and recruitsHere","shut":null,"work":"flirt","earn":{"by":[{"kind":"recruited","n":12}],"how":"Hire twelve men. Then I'll know you're serious, and I'll find you better ones. ({have} of {need} hired)","bb":"Recruit 12 men","as_bb":true,"why":"Battle Brothers' own: twelve men hired"}},
    {"id":"scavenger","bb":"The Scavenger","name":"Dot Kowalski","look":"person_woman_2","sex":"f","price":290,"was":"Walks the field after a fight, a shopping bag in each hand, and does not look at the faces.","does":"After a fight she brings back tape off the broken armour and some of the rounds you fired.","gone":"No scavenger now: nobody walks the field after a fight, so no tape off their armour and no rounds picked back up.","nums":{"scavTapeLo":0.005,"scavTapeHi":0.01,"scavTapeCap":60,"scavRoundsLo":0.1,"scavRoundsHi":0.2},"ask":"After you are done, I go through what is left. You would be surprised what comes back.","joins":"Dot is with you. She brings her bags.","reads":"the end screen (slices/BOHEMIA_SPOILS_SCREEN.html open): the tape; the rounds wait on the fight counting rounds fired","shut":null,"work":"loot","earn":{"by":[],"how":"","bb":"Have a heart","as_bb":true,"why":"Battle Brothers' own: 'Have a heart' asks nothing, so she is open from the start (a place by the fire and her price are all she needs)"}},
    {"id":"trader","bb":"The Trader","name":"Memo Gallardo","look":"person_town_18","sex":"m","price":350,"was":"The swap meet's king. He knows who makes what, and who will pay for it.","does":"One more trade good for sale wherever it is made.","gone":"No trader now: the extra trade good is gone from the stalls.","nums":{"tradeGoods":1},"ask":"I know every stall in the valley. I will find you goods worth carrying.","joins":"Memo is with you. He already has a buyer in mind.","reads":"the stall's trade goods: one more of each good a place makes (engine/bohemia_stall_prices.js tradeStock ctx.more, BohemiaCamp.plus('tradeGoods'))","shut":null,"work":"stall","earn":{"by":[{"kind":"did","what":"sell_trade","n":25}],"how":"Sell twenty-five trade goods. Then I know who'll buy what you carry. ({have} of {need} sold)","bb":"Sell 25 Trade Goods","as_bb":true,"why":"Battle Brothers' own: a trade good sold at a stall or a shop (a buy taken back the same visit is no sale)"}}
  ] /* /__RETINUE_ROWS__ */;
  /* the six Battle Brothers ships every company (GROK_121's six, RUN TWO 10/25): LIVE; the other twelve: MORE (CAMP TWO, rule 270) */
  var SIX = { cook: 1, scout: 1, lookout: 1, paymaster: 1, blacksmith: 1, surgeon: 1 };
  var LIVE = {}, WORD = {}, MORE = [], NUMS = {}, READY = {}, BY = {};
  function index(rows) {
    var k; for (k in LIVE) delete LIVE[k]; for (k in WORD) delete WORD[k]; for (k in NUMS) delete NUMS[k]; for (k in READY) delete READY[k]; for (k in BY) delete BY[k];
    MORE.length = 0;
    (rows || []).forEach(function (r) {
      if (!r || !r.id) return;
      var nums = {}; for (var n in (r.nums || {})) if (typeof r.nums[n] === 'number') nums[n] = r.nums[n];
      BY[r.id] = r; WORD[r.id] = 'THE ' + String(r.id).toUpperCase().replace(/_/g, ' ');
      if (SIX[r.id]) { var L = { says: r.does }; for (var q in nums) L[q] = nums[q]; LIVE[r.id] = L; return; }
      MORE.push({ id: r.id, price: r.price, who: r.was, says: r.does, nums: nums, waits: r.shut || null }); NUMS[r.id] = nums;
      if (!r.shut) READY[r.id] = r.reads || 'its screen';
    });
  }
  index(ROWS);
  function row0(id) { return BY[id] || null; }
  /* __THE_STAFF_FIGHT_TOO__: the row as the person who does the job now (after a death, a new person: his name and face, none of the
     dead one's words) */
  function row(id) { var r = row0(id); if (!r) return null; if (!lostOf(state(), id)) return r; var p = person(id);
    return Object.assign({}, r, { name: p.name, look: p.look, sex: p.sex || null, was: '', ask: '', joins: '', person: p.n, draft: true }); }
  function rows() { return ROWS.slice(); }
  /* his trade (STAFF 3 11/27, VAMILY rule 495(b), one thing one place): the job's work, ANIMATION's camp act by name (the file's 'work',
     records/target/bb/retinue.json), the same for the camp by the fire and his place's footage; null, he stands and watches. The job's,
     not the person's: a new person in the job does the same work */
  function workOf(id) { var r = row0(id); return r && typeof r.work === 'string' && r.work ? r.work : null; }
  /* the file, again at load (a modder's rows over the copy; a row with no id is skipped, a bad file changes nothing) */
  var LOADED = { asked: false, read: false }, PER_PLACE = 3;
  /* __THE_STAFF_FIGHT_TOO__ (STAFF, VAMILY rule 468): the camp's people in a fight, the file's staff block (records/target/bb/retinue.json
     staff; the copy below is that block, `node tools/bohemia_retinue_bake.js` writes it, gates/the_staff_fight_too_gate.js holds them equal) */
  var STAFF = /* __STAFF_RULES__ */ {"stats":{"hp":[40,50],"resolve":[25,40],"melee_skill":[47,57],"ranged_skill":[32,42],"melee_defense":[0,5],"ranged_defense":[0,5],"initiative":[95,105],"fatigue":[90,100]},"level":1,"xp":false,"traits":["clumsy","craven","fainthearted","fragile","hesitant"],"weapon":"box_cutter","arms":{"one_handed_only":true,"by_trade":{"blacksmith":"pickaxe","scout":"snub_revolver","bounty_hunter":"snub_revolver"},"else":"box_cutter","refuse_class":["bow","crossbow","firearm","throwing","throwable_item"],"given":"STAFF 3 11/27 (rule 471(b), the crew screen): a one-handed weapon from the stash handed to a camp person rides in his hand instead of his trade's (BohemiaCamp.giveArms); kept with the job as the cart is (a rehire in the job holds it), back to the stash when he hands it back, gone with him when he falls and his side lost the field. refuse_class: the fight's ranged classes (slices/BOHEMIA_FIGHT.html RANGED, held equal by gates/the_staff_push_a_cart_gate.js C18) and a thrown item: he pushes a cart, so never a bow, a long gun or a throw; a pistol rides a dagger's row, so it is held"},"cart":{"kinds":[{"id":"shopping_cart","word":"A SHOPPING CART","melee_defense":8,"ranged_defense":3,"fatigue":-6,"ap_per_tile":1,"holds":20,"price":0,"tape":0},{"id":"utility_cart","word":"A STEEL UTILITY CART","melee_defense":11,"ranged_defense":5,"fatigue":-8,"ap_per_tile":1,"holds":35,"price":150,"tape":20},{"id":"wagon","word":"A WAGON","melee_defense":14,"ranged_defense":7,"fatigue":-10,"ap_per_tile":1,"holds":60,"price":300,"tape":40}],"front_arc":1,"built_at":"forge","stock":{"cook":"food","surgeon":"meds","alchemist":"meds","blacksmith":"tape","scavenger":"tape","quartermaster":"rounds","bounty_hunter":"rounds"},"kept_when_he_falls":"won"},"armour":false,"starts":"Wavering","top":"Steady","struck_down":"dead","shakes_fighters":true,"shakes_staff":true,"in_the_pit":false,"rehire_price":"the same","in_fight":{"by_kind":{"camp":"camp","road":"road","party":"road","crew":"road","tapped":"road","body":"road","ledger":"road","machine":"road","riggers":"road","contract:pack":"road","contract:raid":"road","contract:band":"road","contract:thief":"road","contract:ambush":"road","contract:gate":"road","contract:leg":"road","contract:leg:road":"road","contract:leg:far":"road","contract:crew":"den","contract:camp":"den","contract:lair":"den","contract:guards":"den","contract:leg:spot":"den","boss":"den","contract:wave":"town","raid":"town","take":"town","place":"inside","room":"inside","arena":"pit"},"else":"road","reasons":{"road":{"camp":true,"says":"Your camp's {n} stand at the back with the carts. Keep them alive."},"camp":{"camp":true,"says":"They found your camp. All {n} of your camp are here."},"den":{"camp":false,"says":"You go in after them. Your camp waits behind."},"town":{"camp":false,"says":"Your camp waits inside the walls."},"inside":{"camp":false,"says":"No room for the carts in there. Your camp waits outside."},"pit":{"camp":false,"says":"The pit takes only the men you picked. Your camp waits outside."}}},"words":{"take":"Stands behind your line in a fight. Nobody touches your camp while one of your fighters still stands.","full":"No room: your company is {n} of {cap}.","camp":"CAMP","cart":"Pushes {cart}. One hand only.","hand":"In {his} hand: {weapon}.","only":"ONE HAND ONLY","pick":"Tap a piece in the stash to put it in {his} hand.","given":"{name} takes the {weapon}. The {tool} goes in the cart.","swap":"{name} takes the {weapon}. The {old} goes back in the stash.","back":"{name} hands the {weapon} back. It is in the stash.","none":"Nothing in the stash {he} can hold in one hand.","stash_full":"Your stash is full.","give_back":"HAND IT BACK","opened":"{word}: {name} will work for you now. Find {him} in a town's hall.","opened_self":"I'll work for you now. Find me in a town's hall.","rank":"They're saying it about us now: {band}.","slot":"We can feed one more by the fire now.","slot_none":"Somebody in a town's hall would follow us.","slot_who":"{names} would come. Find {them} in a town's hall.","place_paid":"{name} paid us {n} batteries for {place}. It's not on any of his maps.","bounty_paid":"{n} batteries for {who}'s head.","bounty_paid_more":"{n} batteries for {heads} heads.","rehire":"A town's hall has another {trade} for {price} batteries.","rehire_none":"A town's hall has another {trade}.","dog_home":"{dead}'s dog came back without {him}. It's in the stash, if somebody wants it on a belt.","dog_left":"{dead}'s dog won't leave {him}. No room in the stash to bring it.","dog_tag":"THE DOG","let_go":"DISMISS","let_go_q":"LET {first} GO?","let_go_lv":"LEVEL {level} · {role}","let_go_says":"{He} goes back to the towns' halls. A hall can hire {him} again.","let_go_yes":"YES","let_go_keep":"KEEP {HIM}","let_go_done":"{name} is out of the camp. {He} went back to the halls.","let_go_back":"{name} is out of the camp. The {weapon} is back in the stash.","let_go_kept":"{name} is out of the camp. The stash was full: {he} walked off with the {weapon}.","let_go_feed":"{name} is out of the camp, back to the halls."}} /* /__STAFF_RULES__ */;
  function readFile(j) {
    var v = j && j.followers && (j.followers.value || j.followers); if (!Array.isArray(v) || !v.length) return false;
    if (j.met_per_place && typeof j.met_per_place.value === 'number') PER_PLACE = Math.max(0, j.met_per_place.value | 0);
    if (j.staff && j.staff.value && typeof j.staff.value === 'object' && j.staff.value.stats) STAFF = j.staff.value;   /* __THE_STAFF_FIGHT_TOO__: a modder's staff line */
    ROWS = v; index(ROWS); LOADED.read = true; return true; }
  try {
    if (typeof module !== 'undefined' && module.exports && typeof require === 'function') {
      var fs0 = require('fs'), path0 = require('path'); readFile(JSON.parse(fs0.readFileSync(path0.join(__dirname, '../records/target/bb/retinue.json'), 'utf8')));
    } else if (typeof fetch !== 'undefined') {
      LOADED.asked = true;
      fetch((root.BOHEMIA_RETINUE_BASE || '../records/target/bb/') + 'retinue.json').then(function (r) { return r.ok ? r.json() : null; }).then(readFile).catch(function () {});
    }
  } catch (e) {}
  /* ==== /__THE_RETINUE_DATA__ ==== */
  function xpDrill(level) { if (!has('drill_sergeant')) return 1; var n = NUMS.drill_sergeant; return Math.max(1, n.xpFirst - n.xpLessEach * Math.max(0, (level | 0 || 1) - 1)); }
  function moreOf(id) { for (var i = 0; i < MORE.length; i++) if (MORE[i].id === id) return MORE[i]; return null; }
  /* THE SCAVENGER'S SHARE (rule 271(a), Battle Brothers' own numbers: 'the number of tools recovered is equal to 0.5-1% of maximum
     durability of destroyed enemy armor... capped at 60'; 'Recovers 10-20% of spent ammo'), for RUN FOUR's loot to call: what she
     brings back from a fight where the enemy armour destroyed had this much whole durability and this many rounds were fired.
     roll is 0..1 (the fight's own die), so the loot stays the fight's. Nothing without her. */
  function scavenge(armourMax, rounds, roll) {
    if (!has('scavenger')) return { tape: 0, rounds: 0 };
    var n = NUMS.scavenger, r = Math.max(0, Math.min(1, roll == null ? 0.5 : +roll));
    var tape = Math.min(n.scavTapeCap, Math.floor((+armourMax || 0) * (n.scavTapeLo + (n.scavTapeHi - n.scavTapeLo) * r)));
    var back = Math.floor((+rounds || 0) * (n.scavRoundsLo + (n.scavRoundsHi - n.scavRoundsLo) * r));
    return { tape: Math.max(0, tape), rounds: Math.max(0, back) };
  }
  /* THE BOUNTY HUNTER (STAFF 5 12/4, VAMILY rule 499(h): 'always think about how battle brothers did it and then we add to it'). Battle
     Brothers' own (bb_all/1948_The Bounty Hunter (Follower), bb_all/0363_Champions): 'Significantly increases the chance of encountering
     Champions (+3%)', a modifier added to every man's own chance like the skulls' and the day's; 'Pays between 300 and 750 crowns for
     every Champion slain', 30 to 75 batteries at ten crowns a battery (records/target/bb/retinue.json nums). The fight page keeps no camp
     book, so the door hands it fightPlus() (a share: 0.03 is three points on a man's chance); the end screen asks bounty() what the heads
     pay, off its own die. A dead or taken Bounty Hunter pays nothing (has() reads the retinue). */
  function fightPlus() { var c = plus('champions'); return c > 0 ? { champions: c } : null; }
  /* THE CAMP'S WORDS, FILLED (STAFF 5 12/4, rule 495(b), one thing one place): the camp's line (records/target/bb/retinue.json staff.words,
     a modder's) with each {key} from o; a key the file lacks says its caller's own fallback, and a {key} o lacks stays as it is. The map's
     moments, the end screen and the hall read the words through here, never a copy of this */
  /* ECONOMY NINE 12/6 (ECONOMY SEVEN's NEXT (a), rule 495(b)): the filling is THE ONE LINE FILLER (engine/bohemia_money_words.js fill),
     so a count of batteries in a camp line agrees with its number ('{n} batteries for {who}'s head.' says '1 battery' for one); this
     body was a fourth copy of it. Node gates require it beside this file; every page that loads this book loads it first (gates/
     one_battery_gate.js D5), so a line is never said unfilled */
  function moneyWords() { var M = root.BohemiaMoneyWords; if (!M && typeof module !== 'undefined' && module.exports && typeof require !== 'undefined') { try { M = require('./bohemia_money_words.js'); } catch (e) {} } return M || null; }
  function word(key, o, fallback) {
    var W = (STAFF && STAFF.words) || {}, t = typeof W[key] === 'string' ? W[key] : String(fallback || ''), M = moneyWords();
    return M ? M.fill(t, o) : t;
  }
  function bounty(heads, rnd) {
    var out = { batteries: 0, heads: 0, each: [] }, n = has('bounty_hunter') ? NUMS.bounty_hunter : null, k = Math.max(0, heads | 0);
    if (!n || !k) return out;
    var lo = Math.max(0, n.champPayLo | 0), hi = Math.max(lo, n.champPayHi | 0);
    for (var i = 0; i < k; i++) { var r = typeof rnd === 'function' ? +rnd() : 0.5; r = r >= 0 && r < 1 ? r : 0.5;
      var pay = lo + Math.floor(r * (hi - lo + 1)); out.each.push(pay); out.batteries += pay; out.heads++; }
    return out;
  }
  /* ==== /__ALL_EIGHTEEN__ ==== */
  function state() {
    var s = null, had = false; try { var raw = root.localStorage.getItem(KEY); had = raw != null; s = JSON.parse(raw || 'null'); } catch (e) {}
    if (!s || typeof s !== 'object') s = {};
    if (typeof s.cart !== 'number') s.cart = 0; if (!Array.isArray(s.retinue)) s.retinue = [];
    if (s.cv !== CART_V) {   /* __THE_CART_IS_THE_STASH__: a save from before the steps were Battle Brothers': each step down one */
      var was = s.cart | 0; s.cart = had ? Math.max(0, Math.min(CART.length, was - 1)) : Math.min(CART.length, was); s.cv = CART_V;
      if (had) { s.cartWas = was; save(s); }
    }
    return s;
  }
  function save(s) { try { root.localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} return s; }
  /* __THE_CART_IS_THE_STASH__: the origin's start, then 27 a step */
  function originId() { try { var k = JSON.parse(root.localStorage.getItem('bohemia.origin.roll.v1') || 'null'); return k && k.origin ? String(k.origin) : null; } catch (e) { return null; } }
  function baseSlots(origin) { var o = origin === undefined ? originId() : origin, n = o != null ? STASH_BY_ORIGIN[o] : null; return typeof n === 'number' && n > 0 ? n : BASE_SLOTS; }
  function stashSlots() { var c = state().cart, n = baseSlots(); for (var i = 0; i < c && i < CART.length; i++) n += CART[i].slots; return n; }
  function rolling() { var c = state().cart | 0; return c > 0 && CART[c - 1] ? CART[c - 1] : START; }
  function cart() { var c = state().cart; return { level: c, now: c ? CART[Math.min(c, CART.length) - 1] : null, rolling: rolling(), start: START, next: CART[c] || null, levels: CART.slice() }; }
  function buyCart() { var s = state(); if (s.cart < CART.length) s.cart++; return save(s); }
  function hands() { return rolling().hands | 0 || 1; }
  /* who is at the handles: a porter first, then the lowest in the line (its last), as many as the cart takes; the main man only when
     the line is short of hands. pace: the work a man can do, so half the hands is half the speed (never under a quarter) */
  function pace(have, need) { return need > 0 ? Math.min(1, Math.max(0.25, have / need)) : 1; }
  function pushers(line) {
    var men = (Array.isArray(line) ? line : []).filter(function (m) { return m && !m.main && !m.dead; }), need = hands(), who = [];
    for (var i = men.length - 1; i >= 0 && who.length < need; i--) if (PORTERS[men[i].background]) who.push(men[i]);
    for (var j = men.length - 1; j >= 0 && who.length < need; j--) if (who.indexOf(men[j]) < 0) who.push(men[j]);
    var main = who.length < need, have = who.length + (main ? 1 : 0);
    return { need: need, have: have, who: who, main: main, pace: pace(have, need), cart: rolling() };
  }
  function retinue() { return state().retinue.slice(); }
  function has(id) { return state().retinue.indexOf(id) >= 0; }
  function hired() { var o = {}; state().retinue.forEach(function (id) { o[id] = true; }); return o; }
  /* __THE_RETINUE_DATA__: his price now (the file's, a hired paymaster's 15 percent off everybody else, rounded) */
  function price(id, h) {
    var r = row0(id); if (!r) return 0; h = h || hired();   /* STAFF 7: the job's price (the row's), never the person's: asking it never deals a new person */
    var pay = (h.paymaster && id !== 'paymaster' && LIVE.paymaster && typeof LIVE.paymaster.wage === 'number') ? LIVE.paymaster.wage : 1;
    return Math.round((+r.price || 0) * pay);
  }
  /* every follower the camp can offer, the ones whose work the game does first, then the ones still shut (soon: the lane that
     does it), each with who he is, his face and his words (the file's rows; RUN TWO's shape kept: word, price, says, hireSays, soon) */
  function offer() {
    var h = hired(), met = state().met || {}, F = facts();   /* __FOLLOWERS_ARE_EARNED__: what he has done, once for the list */
    var all = ROWS.filter(function (r) { return r && r.id; }).map(function (r0) { var r = row(r0.id) || r0;   /* __THE_STAFF_FIGHT_TOO__: the person now */
      return { id: r.id, word: WORD[r.id], name: r.name || WORD[r.id], was: r.was || '', look: r.look || null, price: price(r.id, h), says: r.does || '',
        ask: r.ask || '', line: r.ask || '', hireSays: r.joins || (WORD[r.id] + ' is with you.'), hired: !!h[r.id], soon: r.shut ? (r.shut || undefined) : undefined,
        who: r.was || '', met: met[r.id] || null,
        locked: !h[r.id] && !r.shut && !earned(r.id, F) ? true : undefined, how: earnOf(r.id) ? earnLine(r.id, F) : '' }; });   /* __FOLLOWERS_ARE_EARNED__ */
    return all.filter(function (o) { return !o.soon; }).concat(all.filter(function (o) { return o.soon; }));
  }
  /* WHO IS IN THIS TOWN (RETINUE 11/7, rule 425(c): 'hired in a settlement'; Battle Brothers hires its retinue in a town): the hall
     of a place holds a few of the eighteen each week, dealt by the place's name and the week (the file's met_per_place), never one
     already with you and never one whose work no screen does; the same hand all week at that place */
  function seedOf(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0; return h; }
  function inTown(place, week, n) {
    var h = hired(), pool = ROWS.filter(function (r) { return r && r.id && !r.shut; }).map(function (r) { return r.id; });   /* dealt from all, then the ones with you stepped out: the rest of the hand stays */
    var x = seedOf('retinue:' + place + ':' + (week | 0)), rnd = function () { x = (Math.imul(x ^ (x >>> 15), 2246822507) + 0x6d2b79f5) >>> 0; return (x >>> 8) / 16777216; };
    for (var k = pool.length - 1; k > 0; k--) { var j = Math.floor(rnd() * (k + 1)), t = pool[k]; pool[k] = pool[j]; pool[j] = t; }
    return pool.slice(0, n == null ? PER_PLACE : n).filter(function (id) { return !h[id]; });
  }
  /* he was met in a town (the camp's row says where), and the looks of the ones with you (dealt to nobody else: ONE ID, ONE WHOLE PERSON) */
  function meet(id, place) { var s = state(); s.met = s.met || {}; if (row(id) && !s.met[id]) { s.met[id] = String(place || ''); save(s); } return s; }
  function looks() { var o = {}; retinue().forEach(function (id) { var r = row(id); if (r && r.look) o[r.look] = id; }); return o; }
  function hire(id) { var s = state(); if (s.retinue.indexOf(id) < 0) s.retinue.push(id); return save(s); }
  function letGo(id) { var s = state(); s.retinue = s.retinue.filter(function (x) { return x !== id; }); return save(s); }
  /* the numbers the map reads, multiplied over the retinue (1 with nobody) */
  function mult(k) { var m = 1; retinue().forEach(function (id) { var L = LIVE[id] || NUMS[id]; if (L && typeof L[k] === 'number') m *= L[k]; }); return m; }
  function plus(k) { var n = 0; retinue().forEach(function (id) { var L = LIVE[id] || NUMS[id]; if (L && typeof L[k] === 'number') n += L[k]; }); return n; }
  /* THE CAMP'S LOOK (CAMP, rule 239, NOTE on CAMP's board: 'UI draws his camp behind the crew screen; give it the camp's look and
     what it has grown (the fire, the followers, the wagon) as one call'): read off what the camp already keeps, nothing new */
  function look() {
    var c = cart(), r = retinue(), on = false;
    try { var M = root.BohemiaMapCamp || (root.parent && root.parent !== root && root.parent.BohemiaMapCamp); on = !!(M && M.on()); } catch (e) {}
    return { fire: true, camped: on, cart: c.now ? c.now.id : null, cartWord: c.now ? c.now.word : null, cartLevel: c.level, cartMax: CART.length,
      followers: r.map(function (id) { return { id: id, word: WORD[id] || id.toUpperCase() }; }), tents: 1 + r.length, stash: stashSlots() };
  }
  /* ==== __THE_STAFF_FIGHT_TOO__ (STAFF, VAMILY rule 468, Paolo 11/21: 'maybe they are forced to being in combat, they're roaming around
     with you, and the game becomes more about protecting your staff... if your staff permanently dies you gotta get new people at different
     settlements... they're not gonna have the best traits... they try to run away way quicker'; the design:
     records/BOHEMIA_RESEARCH_THE_STAFF_FIGHT_TOO_11_21_26.md section C). Every follower with you stands in every fight, as the person he is:
       BohemiaCamp.staffRules()      the file's staff block (the Indebted's stat line, the five bad traits, the knife, Wavering at the bell)
       BohemiaCamp.person(id)        who does this job now: the file's own person, or, after one died, a NEW person of the valley (a face
                                     nobody of yours wears and nobody dead wore, a name rolled for him, the same job, numbers and price)
       BohemiaCamp.staff()           the followers with you as the fight's people: id, name, look, his rolled numbers and his one bad trait,
                                     rolled once when he joined (from his id and which person he is) and kept, the same person every fight
       BohemiaCamp.lose(id, why, at) he died (or was taken): out of the retinue, his help gone with him (has/mult/plus read the retinue), his
                                     face on the dead list for good; the kind goes back in the town deal as a new person
       BohemiaCamp.dead()            the dead and the taken, newest last
       BohemiaCamp.deadLooks()       { look: id } every face that died, dealt to nobody again
     A new game clears it with the camp (one key). Words are drafts (rule 454(a)). */
  function staffRules() { return STAFF; }
  function lostOf(s, id) { return ((s.lost || {})[id]) | 0; }
  function deadLooks() { var o = {}; (state().dead || []).forEach(function (d) { if (d && d.look) o[d.look] = d.id; }); return o; }
  /* the faces in use: his company (the crew screen's hand-over and the men hired since), the man he made, every follower's own face (so
     a new cook never wears the scout's, hired or not), the camp's people now, and the dead */
  function facesTaken(s) {
    var o = {}; ROWS.forEach(function (r) { if (r && r.look) o[r.look] = 1; });
    try { ['bohemia.company.v1', 'bohemia.hired.v1'].forEach(function (k) { (JSON.parse(root.localStorage.getItem(k) || '[]') || []).forEach(function (m) { if (m && m.look) o[m.look] = 1; }); }); } catch (e) {}
    try { var mm = JSON.parse(root.localStorage.getItem('bohemia.main.v1') || 'null'); if (mm && mm.look) o[mm.look] = 1; } catch (e) {}
    var P = (s.persons || {}); for (var k in P) if (P[k] && P[k].look) o[P[k].look] = 1;
    (s.dead || []).forEach(function (d) { if (d && d.look) o[d.look] = 1; });
    return o;
  }
  /* a new person for a kind whose person died: a valley person whose body is on the fight's board and whose face is drawn (the people
     mix's fight people, the same pool the hall's post hires from, the place's own first), the first by this kind's own deal nobody wears */
  function newPerson(s, id, n) {
    var M = root.BOHEMIA_PEOPLE_MIX || (root.parent && root.parent !== root && root.parent.BOHEMIA_PEOPLE_MIX), taken = facesTaken(s), r = row0(id) || {};
    var ppl = M && M.people ? M.people.filter(function (p) { return p && p.fight && !p.company && !taken[p.look]; }) : [];
    var key = function (p) { return seedOf('staff:' + id + ':' + n + ':' + p.look); };
    ppl.sort(function (a, b) { return ((a.gang === 'town' ? 0 : 1) - (b.gang === 'town' ? 0 : 1)) || (key(a) - key(b)); });
    var p = ppl[0] || null, look = p ? p.look : (r.look || null), sex = p && p.sex === 'f' ? 'f' : 'm';
    var N = root.BohemiaNames || (root.parent && root.parent !== root && root.parent.BohemiaNames), name = null;
    try { if (N && N.roll) { var q = N.roll('staff:' + id + ':' + n, { sex: sex, look: look }); name = q && q.full; } } catch (e) {}
    if (!name) { var F = ['RAY', 'LINDA', 'TERRY', 'DONNA', 'LUIS', 'PAM', 'CARL', 'ROSA', 'DALE', 'JUNE'], L = ['MOORE', 'ORTIZ', 'HAYES', 'KIM', 'BAKER', 'SOTO', 'REED', 'LANE'];
      var h = seedOf('staffname:' + id + ':' + n); name = F[h % F.length] + ' ' + L[(h >>> 8) % L.length]; }
    return { n: n, name: name, look: look, sex: sex, draft: true };
  }
  /* who does this job now (the row's own person until one died) */
  function person(id) {
    var r = row0(id); if (!r) return null; var s = state(), n = lostOf(s, id);
    if (!n) return { id: id, n: 0, name: r.name, look: r.look, was: r.was, ask: r.ask, joins: r.joins, own: true };
    s.persons = s.persons || {};
    var P = s.persons[id];
    if (!P || P.n !== n) { P = s.persons[id] = newPerson(s, id, n); save(s); }
    return { id: id, n: n, name: P.name, look: P.look, sex: P.sex, was: '', ask: '', joins: '', own: false, draft: true };
  }
  /* his numbers, rolled once (his id and which person he is) and kept: the Indebted's ranges, one of the five bad traits on top */
  function staffRoll(s, id) {
    var R0 = STAFF || {}, ST = R0.stats || {}, n = lostOf(s, id); s.staffRoll = s.staffRoll || {};
    var k = s.staffRoll[id]; if (k && k.n === n && k.stats) return k;
    var x = seedOf('staffroll:' + id + ':' + n), rnd = function () { x = (Math.imul(x ^ (x >>> 15), 2246822507) + 0x6d2b79f5) >>> 0; return (x >>> 8) / 16777216; };
    var stats = {}; Object.keys(ST).forEach(function (q) { var a = ST[q]; stats[q] = a[0] + Math.floor(rnd() * (a[a.length - 1] - a[0] + 1)); });
    var TR = R0.traits || [], t = TR.length ? TR[Math.floor(rnd() * TR.length)] : null, eff = (R0.trait_effects || TRAIT_EFFECT)[t] || null;
    if (eff) for (var q2 in eff) if (typeof stats[q2] === 'number') stats[q2] += eff[q2];
    k = s.staffRoll[id] = { n: n, stats: stats, trait: t }; save(s); return k;
  }
  /* the five bad traits' flat numbers (records/target/bb/traits.json effects, each at_the_post), keyed by the fight's stat names */
  var TRAIT_EFFECT = { clumsy: { melee_skill: -5 }, craven: { resolve: -10 }, fainthearted: { resolve: -5 }, fragile: { hp: -10 }, hesitant: { initiative: -10 } };
  function staff() {
    var s = state(), R0 = STAFF || {};
    return s.retinue.filter(function (id) { return !!row0(id); }).map(function (id) {
      var p = person(id), k = staffRoll(state(), id);
      return { id: id, staff: true, name: p.name, look: p.look, sex: p.sex || null, role: WORD[id] || String(id).toUpperCase(), person: p.n,
        stats: Object.assign({}, k.stats), trait: k.trait, traits: k.trait ? [k.trait] : [], weapon: armsOf(id), starts: R0.starts || 'Wavering',
        top: R0.top || 'Steady', level: R0.level || 1, shakes: !!R0.shakes_fighters, cart: cartOf(id) };   /* __THE_STAFF_PUSH_A_CART__: his trade's one-hander, his cart */
    });
  }
  function lose(id, why, at) {
    var s = state(); if (s.retinue.indexOf(id) < 0) return null;
    var p = person(id), spilt = spill(id, why, at); s = state();   /* __THE_STAFF_PUSH_A_CART__: his cart goes over first (what it held is gone) */
    s.retinue = s.retinue.filter(function (x) { return x !== id; });
    s.dead = s.dead || []; s.lost = s.lost || {};
    var r0 = row0(id), d = { id: id, name: p ? p.name : id, look: p ? p.look : null, why: String(why || 'dead'), at: at || null, n: p ? p.n : 0, spilt: spilt,
      word: r0 && (r0.word || r0.bb) ? String(r0.word || r0.bb).toUpperCase() : null, sex: p && p.sex ? p.sex : (r0 && r0.sex) || null };   /* STAFF 2 (rule 482): his trade and his sex for the screens that mourn him */
    if (!d.sex && d.look) { var MX = root.BOHEMIA_PEOPLE_MIX || (root.parent && root.parent !== root && root.parent.BOHEMIA_PEOPLE_MIX), ml = MX && MX.people ? MX.people.filter(function (x) { return x && x.look === d.look; })[0] : null;
      if (ml && (ml.sex === 'f' || ml.sex === 'm')) d.sex = ml.sex;
      var NM = root.BohemiaNames || (root.parent && root.parent !== root && root.parent.BohemiaNames), fr = null;
      try { if (!d.sex && NM && NM.faceReads) { fr = NM.faceReads(d.look); if (fr === 'f' || fr === 'm') d.sex = fr; } } catch (e) {}
      try { if (!d.sex && NM && NM.sexOf) { fr = NM.sexOf(d.name); if (fr === 'f' || fr === 'm') d.sex = fr; } } catch (e) {} }   /* the row's own person: his body's sex, off the people's mix, else the face's read, else his given name's */
    s.dead.push(d); s.lost[id] = (s.lost[id] | 0) + 1;
    if (s.staffRoll) delete s.staffRoll[id];
    if (s.met) delete s.met[id];
    d.cost = lossOf(id, s);   /* STAFF 7 (rule 515(b)): what his loss costs the company from now on, kept on his dead row */
    save(s); return d;
  }
  function dead() { return (state().dead || []).slice(); }
  /* ==== __THE_CARAVAN_ON_THE_ROAD__ (STAFF 7 12/6, VAMILY rule 515(b); Paolo 12/5, NOTE 14: 'our camp retinue people... they don't
     move... that's how Battle Brothers does caravans... you kind of want to protect your caravan... not every battle has to have the
     caravan, but probably like in the outdoors, you're roaming around... most of them will'). WHICH FIGHTS HAVE THE CAMP, one table
     (records/target/bb/retinue.json staff.in_fight, a modder's): Battle Brothers' wagons stand on the field only when the fight comes
     to the caravan (bb_all/0657_Donkey.txt, 0703_Escort Caravan.txt); ours stand when the fight finds him on the move and at camp, and
     wait behind when he goes in after someone who stays put, into a town, a building, a boss's den or the pit. COMBAT owns where they
     stand on the board; this decides who comes. The shell's door and the meet card ask here, never a copy of the table.
       BohemiaCamp.fightKind(d)  the fight's kind from its hand-over: its arena, camp, room or boss field, else its why's head ('road',
                                 'party', 'contract:lair' ..., a job leg with its where: 'contract:leg:spot'), else 'else'
       BohemiaCamp.inFight(d)    { kind, why, camp, n, says }: do the camp's people stand in this fight (why: road, camp, den, town,
                                 inside, pit), how many of them, and the line his ear hears ({n} filled)
     WHAT A LOSS COSTS: Battle Brothers' escort pays half for a donkey lost and nothing when all are lost (bb_all/0703); his followers
     never die. Ours do, so each camp person is a wagon: his cart's load goes over (spill), his help is gone until another of his trade
     is hired (his row's 'gone'), and the next one costs his job's price in a town's hall:
       BohemiaCamp.lossOf(id)    { id, word, trade, gone, price, rehire }: what his death costs, for the screens that mourn him (lose()
                                 keeps it on his dead row as cost) ==== */
  function inFightRules() { return (STAFF && STAFF.in_fight && STAFF.in_fight.by_kind) ? STAFF.in_fight : null; }
  function fightKind(d) {
    d = d || {};
    if (d.arena) return 'arena';
    if (d.camp && Array.isArray(d.camp.pieces)) return 'camp';
    if (d.room) return 'room';
    if (d.boss) return 'boss';
    var w = String(d.why || ''); if (!w) return 'else';
    var mc = /^contract:[^:]+(?::([a-z-]+))?/.exec(w);   /* a leg's 'leg2' is 'leg' (and its where, the hand-over's legGo: 'contract:leg:spot'); no part: the job's own crew */
    if (mc) return 'contract:' + (mc[1] || 'crew') + (mc[1] === 'leg' && d.legGo ? ':' + String(d.legGo) : '');
    return w.split(':')[0];
  }
  function inFight(d) {
    var R = inFightRules(), k = fightKind(d), n = state().retinue.filter(function (id) { return !!row0(id); }).length;
    var why = R ? (R.by_kind[k] || R.else || 'road') : (k === 'arena' ? 'pit' : 'road'), Z = (R && R.reasons && R.reasons[why]) || {};
    var camp = R ? Z.camp !== false : why !== 'pit';
    return { kind: k, why: why, camp: camp, n: n, says: n && Z.says ? String(Z.says).replace(/\{n\}/g, String(n)) : '' };
  }
  function lossOf(id, s) {
    var r = row0(id); if (!r) return null;
    var wd = WORD[id] || ('THE ' + String(id).toUpperCase().replace(/_/g, ' ')), trade = wd.replace(/^THE /, ''), h = {};
    (s || state()).retinue.forEach(function (x) { if (x !== id) h[x] = true; });   /* the company as it is without him: his own price never his own discount */
    var p = price(id, h);
    return { id: id, word: wd, trade: trade, gone: r.gone ? String(r.gone) : '', price: p,
      rehire: p > 0 ? word('rehire', { trade: trade, price: p }, 'A town\'s hall has another {trade} for {price} batteries.') : word('rehire_none', { trade: trade }, 'A town\'s hall has another {trade}.') };
  }
  /* ==== /__THE_CARAVAN_ON_THE_ROAD__ ==== */
  /* ==== /__THE_STAFF_FIGHT_TOO__ ==== */
  /* ==== __THE_STAFF_PUSH_A_CART__ (STAFF 2, VAMILY rule 471, Paolo 11/22: 'they're forced to forever carry instead of a shield... it's like
     it's a shopping cart... maybe it could never be removed, maybe it could be upgraded... these characters can only use one-handed weapons,
     so either a pistol or like a one-handed melee... that shopping cart does reflect in the combat, like you'll see it'). The file's staff
     block (records/target/bb/retinue.json staff.cart and staff.arms, a modder's; numbers draft, TUNING's):
       BohemiaCamp.cartOf(id)       the cart his job pushes: its kind's row (word, the two defences from the front, fatigue, AP a tile, what it
                                    holds), its level, and what is in it now (stock kind and count, and the load the picture shows)
       BohemiaCamp.cartNext(id)     the next better cart and its price (batteries and tape), or null at the wagon
       BohemiaCamp.upgradeCart(id)  his job's cart one step up (the screen takes the price), its new cart
       BohemiaCamp.armsOf(id)       his one weapon by his trade: one-handed (a pistol or a one-handed blow), never two hands, never a shield
       BohemiaCamp.canHold(item)    STAFF 3: a stash item he may be handed (a weapon, one hand, no class of staff.arms.refuse_class)
       BohemiaCamp.giveArms(id, it) STAFF 3: he holds it instead of his trade's ({ ok, back }); takeArms(id) hands it back (the item)
       BohemiaCamp.armsItem(id)     STAFF 3: the stash item in his hand, or null (his trade's: tradeArms(id))
       BohemiaCamp.cartLoad(id)     what his cart holds of the company's count: { kind, n } (the camp's order: the first of a kind fills first)
     The cart is his job's, kept by the camp's book under his job's id (a new person in the job pushes the same cart); when he falls (lose) it
     goes over: what it held leaves the company's count (bohemia.supplies.v1), and the cart is kept only when his side held the field. ==== */
  function cartRules() { return (STAFF && STAFF.cart && Array.isArray(STAFF.cart.kinds) && STAFF.cart.kinds.length) ? STAFF.cart : null; }
  function cartLevel(id) { var C = cartRules(); if (!C) return 0; var v = ((state().carts || {})[id]) | 0; return Math.max(0, Math.min(C.kinds.length - 1, v)); }
  function supplies() { try { var w = JSON.parse(root.localStorage.getItem('bohemia.supplies.v1') || 'null'); return w && typeof w === 'object' ? w : {}; } catch (e) { return {}; } }
  function stockKind(id) { var C = cartRules(); return C && C.stock && C.stock[id] ? String(C.stock[id]) : null; }
  function cartLoad(id, sup) {
    var C = cartRules(), k = stockKind(id); if (!C || !k) return { kind: null, n: 0 };
    var w = sup || supplies(), left = Math.max(0, (k === 'food' && typeof w.water === 'number' ? Math.ceil(((w.food | 0) + (w.water | 0)) / 2) : (w[k] | 0)));
    var ret = state().retinue, n = 0;
    for (var i = 0; i < ret.length; i++) { if (stockKind(ret[i]) !== k) continue;
      var take = Math.min(left, (C.kinds[cartLevel(ret[i])] || {}).holds | 0); if (ret[i] === id) { n = take; break; } left -= take; }
    return { kind: k, n: n };
  }
  function cartOf(id) {
    var C = cartRules(); if (!C) return null;
    var lv = cartLevel(id), K = C.kinds[lv], ld = cartLoad(id);
    return { id: K.id, word: K.word, level: lv, top: C.kinds.length - 1, melee_defense: +K.melee_defense || 0, ranged_defense: +K.ranged_defense || 0,
      fatigue: +K.fatigue || 0, ap_per_tile: +K.ap_per_tile || 0, holds: +K.holds || 0, front_arc: C.front_arc == null ? 1 : +C.front_arc,
      stock: ld.kind, n: ld.n, load: ld.kind ? (ld.n > 0 ? ld.kind : 'empty') : 'gear', draft: true };
  }
  function cartNext(id) { var C = cartRules(); if (!C) return null; var K = C.kinds[cartLevel(id) + 1]; return K ? { id: K.id, word: K.word, price: +K.price || 0, tape: +K.tape || 0, level: cartLevel(id) + 1 } : null; }
  function upgradeCart(id) { var s = state(); if (s.retinue.indexOf(id) < 0 || !cartNext(id)) return null; s.carts = s.carts || {}; s.carts[id] = cartLevel(id) + 1; save(s); return cartOf(id); }
  function tradeArms(id) {
    var A = (STAFF && STAFF.arms) || null, w = A && A.by_trade && A.by_trade[id] ? A.by_trade[id] : (A && A.else) || STAFF.weapon || 'box_cutter';
    return String(w);
  }
  /* STAFF 3 11/27 (rule 471(b), the crew screen): a one-handed weapon handed to him from the stash rides in his hand instead of his
     trade's (records/target/bb/retinue.json staff.arms.given). The rule is the file's: a weapon, one hand, never a class in
     staff.arms.refuse_class (the fight's ranged classes and a thrown item; a pistol rides a dagger's row, so it is held). The fight
     still checks it on the board (staffArms). Kept with the job, as his cart is */
  function canHold(it) {
    var A = (STAFF && STAFF.arms) || {}, no = Array.isArray(A.refuse_class) ? A.refuse_class : [];
    return !!it && typeof it === 'object' && it.kind === 'weapon' && !!it.id && (it.hands | 0) === 1 && no.indexOf(String(it.cls || '')) < 0;
  }
  function armsItem(id) { var it = (state().arms || {})[id]; return canHold(it) ? it : null; }
  function armsOf(id) { var it = armsItem(id); return it ? String(it.id) : tradeArms(id); }
  /* hand him one: { ok, back } (back: what he held before, for the stash), or { ok: false, why: 'hands' | 'nobody' } */
  function giveArms(id, it) {
    var s = state(); if (s.retinue.indexOf(id) < 0) return { ok: false, why: 'nobody' }; if (!canHold(it)) return { ok: false, why: 'hands' };
    s.arms = s.arms || {}; var back = canHold(s.arms[id]) ? s.arms[id] : null; s.arms[id] = it; save(s); return { ok: true, back: back };
  }
  /* he hands it back: the item, for the stash (null when he held only his trade's) */
  function takeArms(id) { var s = state(), it = (s.arms || {})[id] || null; if (!it) return null; delete s.arms[id]; save(s); return canHold(it) ? it : null; }
  /* his cart goes over (he died, or was taken with the field): what it held leaves the company's count; the cart stays with his job only if
     his side held the field (at.held, the fight's won), else it is gone with the field and the next one in his job starts on the first cart */
  function spill(id, why, at) {
    var C = cartRules(); if (!C) return null;
    var w = supplies(), ld = cartLoad(id, w), kept = !!(at && at.held) && String(why || 'dead') !== 'taken', lv = cartLevel(id), out = { kind: ld.kind, n: 0, cart: (C.kinds[lv] || {}).id || null, kept: kept };
    if (ld.kind && ld.n > 0) {
      if (ld.kind === 'food' && typeof w.water === 'number') { w.food = Math.ceil(((w.food | 0) + (w.water | 0)) / 2); delete w.water; }
      w[ld.kind] = Math.max(0, (w[ld.kind] | 0) - ld.n); out.n = ld.n;
      try { root.localStorage.setItem('bohemia.supplies.v1', JSON.stringify(w)); } catch (e) {}
    }
    if (!kept && lv > 0) { var s = state(); s.carts = s.carts || {}; delete s.carts[id]; save(s); }
    if (!kept) { var s2 = state(); if (s2.arms && s2.arms[id]) { out.arms = s2.arms[id].name || s2.arms[id].id; delete s2.arms[id]; save(s2); } }   /* STAFF 3: the weapon he was handed goes with the field */
    return out;
  }
  /* ==== /__THE_STAFF_PUSH_A_CART__ ==== */
  /* ==== __FOLLOWERS_ARE_EARNED__ (STAFF 3 11/30, VAMILY rule 499, his note 3: 'in Battle Brothers, for people to join your retinue, you
     have to do certain things to unlock that type of retinue slot... the retinue guy that helps with more people that I can get at
     settlements, actually have to hire 12 people'). Battle Brothers' followers each carry a requirement met by playing, then he may buy
     him (bb_all/1940 to 1975; the Recruiter: 'Recruit 12 men'). Each follower's row of records/target/bb/retinue.json carries 'earn':
     its ways in (the one table's kinds, judged by HOME BASE's one evaluator, BohemiaHome.wayMet: no second unlock system) and the line
     a face says. THE DEEDS are counted here, once each by their key, for this company (a new game clears the camp book):
       BohemiaCamp.did(kind, key, more)  'recruit' (a man hired, his id), 'won' (a fight won, its key; more 'beasts' when any of theirs
                                         was a beast), 'town' (a town stood in, its name), 'job' (a job done, its id; more its kind)
       BohemiaCamp.facts(extra)          { recruited, won, wonBy, towns, jobs, plays, clout }: the deeds, his CLOUT, plus the caller's
       BohemiaCamp.earned(id, f)         every way of his met? (a row with no 'earn' is open)
       BohemiaCamp.earnLine(id, f)       the face's line with how far he has come ('{have} of {need}')
       BohemiaCamp.opened(f)             the followers whose way was met since the last ask, once each: the moment it opens
       BohemiaCamp.openedRows(f)         STAFF 5 (rule 495(b)): the same, as rows to say: { id, name, look, sex, word, line, says, self } ==== */
  function did(kind, key, more, count) {
    var s = state(); s.did = s.did || { n: {}, keys: [] }; var D = s.did; if (!D.n) D.n = {}; if (!Array.isArray(D.keys)) D.keys = [];
    var k = key == null ? null : String(kind) + ':' + String(key), by = count == null ? 1 : Math.max(0, Math.floor(+count) || 0);
    if (!by) return false;   /* STAFF 4: a count of nothing is no deed (a mend of 0 pieces) */
    if (k) { if (D.keys.indexOf(k) >= 0) return false; D.keys.push(k); if (D.keys.length > 3000) D.keys = D.keys.slice(-3000); }
    D.n[kind] = (D.n[kind] | 0) + by; if (more) D.n[kind + ':' + more] = (D.n[kind + ':' + more] | 0) + by;
    save(s); return true;
  }
  /* STAFF 4 11/30 (VAMILY rule 499(h)): Battle Brothers asks some followers' requirement as a thing HELD AT ONCE ('Have a roster of 16
     men', 'Have 3 Named or Legendary items in your possession', 'Have 90 Relations (allied) with a noble house or city state'). The
     camp book keeps the most he has ever held of each (a requirement met once stays met: Battle Brothers 'unlocks' a follower), read
     live where the game keeps the thing (the stash and his men's gear, the towns' bars) and handed in by the page that counts the
     rest (the hall's company: most('roster', n)). */
  function most(what, n) {
    n = Math.floor(+n || 0); var s = state(); s.most = s.most || {};
    if (!(n > (s.most[what] | 0))) return false; s.most[what] = n; save(s); return true;
  }
  function isNamed(it) { if (!it) return false; if (typeof it === 'string') return /^named_/.test(it); return /^named_/.test(String(it.id || '')) || it.tier === 'named' || it.kind === 'named'; }
  function heldNamed() {   /* the champions' pieces (records/target/bb/armory.json 'named_*') in the stash and on his men: a slot is a piece */
    var n = 0, add = function (it) { if (isNamed(it)) n++; };
    try { var bag = JSON.parse(root.localStorage.getItem('bohemia.bag.v1') || '[]'); if (Array.isArray(bag)) bag.forEach(add); } catch (e) {}
    try { var cl = JSON.parse(root.localStorage.getItem('bohemia.climb.v1') || '{}') || {}; Object.keys(cl).forEach(function (nm) { var m = cl[nm]; if (!m || m.dead || !m.gear) return; var g = m.gear; (Array.isArray(g) ? g : Object.keys(g).map(function (k) { return g[k]; })).forEach(add); }); } catch (e) {}
    return n;
  }
  function bestBar() {   /* the best a town thinks of him (FACTIONS' bars, bohemia.relations.v1, 0 to 100; Battle Brothers' Allied is 90) */
    var best = 0; try { var R = JSON.parse(root.localStorage.getItem('bohemia.relations.v1') || 'null'); var b = R && R.bars; if (b) Object.keys(b).forEach(function (k) { if (+b[k] > best) best = +b[k]; }); } catch (e) {}
    return Math.floor(best);
  }
  function facts(extra) {
    most('named', heldNamed()); most('bar', bestBar());
    var st = state(), N = ((st.did || {}).n) || {}, plays = {}, M = {}, A = {};
    Object.keys(N).forEach(function (k) { if (k.indexOf('job:') === 0) plays[k.slice(4)] = N[k]; });
    Object.keys(st.most || {}).forEach(function (k) { M[k] = st.most[k]; });
    if (st.all) Object.keys(st.all).forEach(function (k) { A[k] = st.all[k]; });
    var f = { recruited: N.recruit | 0, won: N.won | 0, wonBy: { beasts: N['won:beasts'] | 0 }, towns: N.town | 0, jobs: N.job | 0, plays: plays, clout: 0, did: N, most: M, all: A };
    try { var RN = root.BohemiaRenown || (root.parent && root.parent !== root && root.parent.BohemiaRenown); if (RN && RN.score) f.clout = +RN.score() || 0; } catch (e) {}
    if (extra) for (var q in extra) f[q] = extra[q];
    return f;
  }
  /* STAFF 4 12/1 (VAMILY rule 499(h)): THE CARTOGRAPHER'S PAY, Battle Brothers' own ('Pays you between 100 and 400 crowns for every
     location you discover on your own. The further away from civilization, the more you're paid. Legendary Locations pay double',
     bb_all/1950) at ten to one: placePayLo to placePayHi batteries by how far the place is from the nearest town (far blocks, the most at
     placeFar), double for a landmark; 0 while he is not with the company */
  function placePay(far, legendary) {
    if (!has('cartographer')) return 0; var r = row0('cartographer') || {}, n = r.nums || {}, lo = +n.placePayLo || 10, hi = +n.placePayHi || 40;
    var t = Math.max(0, Math.min(1, (+far || 0) / (+n.placeFar || 24))), pay = Math.round(lo + (hi - lo) * t);
    return legendary ? pay * 2 : pay;
  }
  /* STAFF 4 11/30 (VAMILY rule 499(k)): a thing the camp tells him when it RISES (his name's rank, a new place by the fire), kept with
     this company so a reload never says it twice and a new game starts quiet: the first look stores it and says nothing */
  function seen(key, value) {
    var v = +value || 0, s = state(); s.seen = s.seen || {}; var had = Object.prototype.hasOwnProperty.call(s.seen, key), prev = had ? +s.seen[key] : null;
    if (had && prev === v) return { rose: false, prev: prev, now: v };
    s.seen[key] = v; save(s); return { rose: had && v > prev, prev: prev, now: v };
  }
  /* the names a keyed deed was counted by (the towns he has stood in), for a page that measures them against its own list */
  function doneKeys(kind) { var D = state().did, p = String(kind) + ':'; return D && Array.isArray(D.keys) ? D.keys.filter(function (k) { return k.indexOf(p) === 0; }).map(function (k) { return k.slice(p.length); }) : []; }
  /* how many of a thing there are in all (the map's towns, for the Minstrel's 'every settlement'): the page that knows hands it in */
  function allOf(what, n) { n = Math.floor(+n || 0); if (!(n > 0)) return false; var s = state(); s.all = s.all || {}; if (s.all[what] === n) return false; s.all[what] = n; save(s); return true; }
  function judge() { var H = root.BohemiaHome; try { if (!H && root.parent && root.parent !== root) H = root.parent.BohemiaHome; } catch (e) {} return H && H.wayMet ? H : null; }
  function earnOf(id) { var r = row0(id); return r && r.earn && Array.isArray(r.earn.by) && r.earn.by.length ? r.earn : null; }
  function earned(id, f) { var e = earnOf(id); if (!e) return true; var H = judge(); if (!H) return false; f = f || facts(); return e.by.some(function (w) { return H.wayMet(w, f); }); }
  function earnLine(id, f) {
    var e = earnOf(id); if (!e) return ''; var H = judge(); f = f || facts();
    var hv = H && H.wayHave ? H.wayHave(e.by[0], f) : { have: 0, need: e.by[0].n || 1 };
    if (!(hv.need > 0)) { var w0 = e.by[0]; hv = { have: +(((w0.kind === 'most' ? f.most : f.did) || {})[w0.what]) || 0, need: '?' }; }   /* STAFF 4: all of them, before the page has said how many */
    return String(e.how || '').replace('{have}', String(hv.have)).replace('{need}', String(hv.need));
  }
  function opened(f) {
    var s = state(); s.told = s.told || {}; f = f || facts(); var out = [];
    ROWS.forEach(function (r) { if (!r || !r.id || r.shut || s.told[r.id] || !earnOf(r.id) || s.retinue.indexOf(r.id) >= 0) return; if (earned(r.id, f)) { s.told[r.id] = 1; out.push(r.id); } });
    if (out.length) save(s); return out;
  }
  /* THE MOMENT IT OPENS, SAID ONE WAY (STAFF 5 12/4, rule 495(b), one thing one place: the hall, the map's moments and the alpha's and the
     demo's fight end each built this line by hand, four copies): opened()'s followers as rows to say, each told once: his name, face, sex,
     trade word, the hall's whole line ('THE SCOUT: Danny Nguyen will work for you now. Find him in a town's hall.', staff.words.opened)
     and the same line without its word, for a voice whose tag already says it */
  function openedRows(f) {
    return opened(f).map(function (id) { var r = row(id) || {}, fm = r.sex === 'f', wd = WORD[id] || ('THE ' + String(id).toUpperCase().replace(/_/g, ' '));
      var line = word('opened', { word: wd, name: r.name || id, him: fm ? 'her' : 'him', his: fm ? 'her' : 'his' }, '{name} will work for you now.');
      return { id: id, name: r.name || id, look: r.look || null, sex: r.sex || null, word: wd, line: line, says: line.replace(wd + ': ', ''),
        self: word('opened_self', {}, '') || null }; });   /* his own mouth, where his face says it (the fight's end screen) */
  }
  /* ==== /__FOLLOWERS_ARE_EARNED__ ==== */
  root.BohemiaCamp = { READY: READY, xpDrill: xpDrill,
    /* __THE_STAFF_PUSH_A_CART__ */ cartOf: cartOf, cartNext: cartNext, upgradeCart: upgradeCart, armsOf: armsOf, cartLoad: cartLoad, cartLevel: cartLevel,
    /* __FOLLOWERS_ARE_EARNED__ (STAFF 3, rule 499) */ did: did, facts: facts, earned: earned, earnLine: earnLine, earnOf: earnOf, opened: opened, openedRows: openedRows,
    /* STAFF 4 (rule 499(h)): Battle Brothers' own requirements */ most: most, allOf: allOf, doneKeys: doneKeys, heldNamed: heldNamed, bestBar: bestBar, seen: seen, placePay: placePay,
    /* STAFF 3 (rule 471(b)): the crew screen hands him a one-hander */ canHold: canHold, armsItem: armsItem, tradeArms: tradeArms, giveArms: giveArms, takeArms: takeArms,
    /* __THE_CARAVAN_ON_THE_ROAD__ (STAFF 7, rule 515(b)) */ fightKind: fightKind, inFight: inFight, lossOf: lossOf,
    /* __THE_STAFF_FIGHT_TOO__ */ staffRules: staffRules, person: person, staff: staff, lose: lose, dead: dead, deadLooks: deadLooks, KEY: KEY, BASE_SLOTS: BASE_SLOTS, CART: CART, LIVE: LIVE, WORD: WORD, state: state, stashSlots: stashSlots, cart: cart, buyCart: buyCart,
    /* __THE_CART_IS_THE_STASH__ (CART ONE, rule 656) */ START: START, CART_V: CART_V, STASH_BY_ORIGIN: STASH_BY_ORIGIN, PORTERS: PORTERS, baseSlots: baseSlots, originId: originId, rolling: rolling, hands: hands, pushers: pushers, pace: pace,
    retinue: retinue, has: has, hired: hired, offer: offer, hire: hire, letGo: letGo, mult: mult, plus: plus, fightPlus: fightPlus, bounty: bounty, word: word, look: look, MORE: MORE, NUMS: NUMS, moreOf: moreOf, scavenge: scavenge,
    /* __THE_RETINUE_DATA__ (RETINUE 11/7) */ row: row, rows: rows, workOf: workOf, price: price, inTown: inTown, meet: meet, looks: looks, LOADED: LOADED,
    get PER_PLACE() { return PER_PLACE; } };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.BohemiaCamp;
})(typeof window !== 'undefined' ? window : this);
