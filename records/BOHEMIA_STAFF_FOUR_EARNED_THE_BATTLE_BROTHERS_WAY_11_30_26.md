# STAFF 4, 11/30/26: EARNED THE BATTLE BROTHERS WAY (BUILD 11/30s; VAMILY rule 499(h) and (k))

HIS WORDS (499(h)): 'i like what we got but we need to always think about how battle brothers did it and then we add to it.'
HIS WORDS (499(k), note 12): 'I'm getting notifications when my renown is going up and stuff, and I can have more people in my party.'

## HOW BATTLE BROTHERS DOES IT (bb_all, the coordinator's copy: reference/library/grok/wiki/PAGES_ALL.tar.gz)
Eighteen followers (1687 Retinue; 1940 to 1975, one page each). A follower is unlocked when his requirement is met, then bought once.
Slots open with renown at 250, 750, 1,400, 2,250, 3,350; each time a slot opens and stands empty an event says so (1688 Retinue Slot).
Each requirement, word for word, and ours now:

| follower | Battle Brothers | ours (records/target/bb/retinue.json earn) | as BB |
|---|---|---|---|
| Agent | Have 90 Relations (allied) with a noble house or city state | a town's bar at 90 (FACTIONS' bars, BB's own bands) | yes |
| Alchemist | Craft 15 items at the Taxidermist | 8 beasts beaten (the game makes nothing from parts yet) | NO |
| Blacksmith | Repair 5 items at the smith in a settlement | 5 pieces mended at a town's smith, armourer or GUNS AND PLATE | yes |
| Bounty Hunter | Have 3 Named or Legendary items in your possession | 3 named pieces (armory.json named_*) in the stash and on his men | yes |
| Brigand | Raid 4 caravans | 4 caravan parties chased down on the map and beaten | yes |
| Cartographer | Discover 1 of the Legendary Locations | a landmark seen (landmarks.json: Seven Magic Mountains) | yes |
| Cook | Have 8 different provisions with you | 2 towns stood in (our crews carry one food count, no kinds) | NO |
| Drill Sergeant | Retired a brother with a Permanent Injury | a man let go on the crew screen who carries a mark for life | yes |
| Lookout | Discovered 10 locations on your own | 10 towns or named places whose ground was under the fog until his walk lifted it | yes |
| Minstrel | Visit every settlement on the map | every town of the valley (the map's towns less his own place; 13 measured) | yes |
| Negotiator | Complete 15 Contracts | 15 jobs done | yes |
| Paymaster | Have a roster of 16 men | 16 men in the company at once (the Lone Wolf's 12 never, as BB's Lone Wolf) | yes |
| Quartermaster | Complete 5 Escort Caravan Contracts | 5 caravan jobs (haul-caravan) | yes |
| Recruiter | Recruit 12 men | 12 men hired | yes |
| Scavenger | Have a heart | nothing: open from the start | yes |
| Scout | Win 5 battles against Beasts | 5 fights won where any of theirs was a beast | yes |
| Surgeon | Treat 5 men with Injuries at a temple | 5 men treated at a town's clinic (BB's temple) | yes |
| Trader | Sell 25 Trade Goods | 25 trade goods sold at a stall or shop (a buy taken back is no sale) | yes |

16 of 18 are Battle Brothers' own count (STAFF 3's build: 5). The Cook and the Alchemist wait on food kinds and crafting; each
row's 'why' says so. A 'have' requirement keeps the most he has ever held (BB 'unlocks'), so a man lost later does not shut the
Paymaster again. Seven of the eighteen are still SHUT (their work is not in the game: Agent, Alchemist, Bounty Hunter, Brigand,
Cartographer, Quartermaster, Trader); their counts are real now, so the day a lane builds the work, the way in is already there.

## WHERE EACH DEED IS COUNTED (rule 495: once, where it happens, into the camp book engine/bohemia_camp.js did/most)
- the smith's MEND (slices/BOHEMIA_SETTLEMENT_SCREEN.html mendPay: the pieces), the clinic's Treat (both paths), a trade good sold
  (tradeDo, shopSell), the company's size and the valley's towns (campCounts, at every deed and every hall)
- a man let go marked for life (slices/BOHEMIA_ROSTER_SCREEN.html dismiss)
- a place found under the fog (slices/BOHEMIA_CITY_WORLD.html fogTick: fogFoundNear/fogFoundCount), a caravan beaten (the party
  chase and the fight's end), a landmark seen (slices/bohemia_region.js landmarkTick)
- named pieces held and the best town's bar read live by the camp book (the bag, the men's gear, the towns' bars)
- the one evaluator (engine/bohemia_home.js wayMet/wayHave) knows two more kinds: 'did' and 'most' ('all' against how many there are)

## OURS ON TOP
- THE END SCREEN: the fight that met a follower's way shows him under the men: his face, his trade, the hall's own line (gold).
- THE MAP (rule 499(k), slices/bohemia_camp_moments.js, new): his best man (HOME BASE's bestMan) says it in the map's voice with
  his face, and posts it on the phone's feed: his name's new rank ('OUR NAME': "They're saying it about us now: good for it."),
  a new place by the fire ('BY THE FIRE', only while one stands empty, as BB's Retinue Slot event), a follower earned on the
  map. Once each for this company; a new game starts quiet. Words: retinue.json staff.words rank and slot, draft (rule 454(a):
  the fewest words, the hall's own line reused for the follower).

## PROOF
- gates/followers_are_earned_gate.js FOLLOWERS ARE EARNED 11/0 (in the suite now: STAFF 3 never registered it): E1 BB's words
  and the as_bb floor 16, E2 the book, E3 every hook, E4 the Recruiter, E5 each BB count short then met, E6 the end screen, E7
  the map's moments, P1 planted.
- tools/bohemia_staff_followers_earned_on_the_phone.js F1-F5 green on the demo and the alpha, real taps: the hall's NOT YET lines
  count BB's things ('(1 of 13 towns)', '(4 of 5 mended)', '(0 of 10 found)'); the 12th hire opens the Recruiter; MEND IT ALL at
  a town's smith (four mended before, his body armour 30 short: both planted, said) opens the Blacksmith; past the first minute
  his best man DESI says the rank on the map with his face and it is his post on the feed.
- THE RETINUE 29/0 (its earn-first plant now plants BB's counts too). SETTLEMENT SCREEN 73/2: its hall-hire leg re-aimed to
  earn first (it cleared the camp book and tapped a follower not earned since STAFF 3's 11/30d); the two reds are the shop
  shelf's, red on clean main the same. DEMO BUILD 25/0. HIS PLACE IS EARNED 22/0, HIS PLACE HIS WAY 46/0 and YOUR PLACE IS EASY
  50/0 alone (red only when six browser gates ran at once). THE STAFF PUSH A CART 21/0. THE STAFF FIGHT TOO 38/0 in --quick
  (its full S10 sims ran past ten minutes on this box, twice; not a red, not finished). SEVEN MAGIC MOUNTAINS 11/0.
- Red, not mine, the same on clean main: ONE COMPANY, A MAN LET GO IS GONE O3 (let go at camp). THE AFTERMATH 17/3: on the
  quarantine list (RUN FOUR, ask row 578).
- NOT WALKED ON THE PHONE: the end screen's row (no road fight deals beasts, and only a beast win opens a follower at a fight's
  end); wired and gated (E6).
- SEEN: one demo game started at Cartel, where no Hire on the post was live; the proof now taps the first live Hire.

[bb Battle Brothers: each follower's page names one thing you did; you do that thing, he is yours to buy, and a slot that opens
empty is said once]
[analog horror: the line on the end screen is the same typewriter gold as a level-up, under the dead]

## 12/1, BUILD 12/1b THE NEW PLACE SAYS WHO (the coordinator's order on rule 499(k): 'the new slot points him to who he can now take on')
Battle Brothers' Retinue Slot event only reminds him a slot stands empty; ours now names who would come. When a place by the fire
opens and stands empty, his best man says "We can feed one more by the fire now." and then the first two followers whose way is
met, not with him and whose work the game does (BohemiaCamp.offer: not locked, not hired, not shut), by first name and trade:
"Dot, the scavenger, would come. Find her in a town's hall." With nobody earned: "Somebody in a town's hall would follow us."
Words: retinue.json staff.words slot, slot_who, slot_none (draft). The rank line was already the rank's own name said plainly.
PROOF: gate FOLLOWERS ARE EARNED E7 (the first place names Dot, the second Walt the blacksmith after five mends) 11/0;
tools/bohemia_staff_followers_earned_on_the_phone.js F5a on the demo and the alpha: DESI with his face, tag BY THE FIRE, the whole
line on the glass. THE RETINUE 29/0, DEMO BUILD 25/0. VOTE staff4-the-new-place-says-who-12-1.
