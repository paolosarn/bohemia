# CAMP SEVEN: THE COOK SMOKES WHAT TURNS (BUILD 12/6y), 12/6/26

VAMILY rule 522(e) ('AT CAMP the cook butchers it faster (rule 515(b)'s camp, STAFF's cook)'), with 535(a) (the straw trick, the cook's
line), 499(h) (Battle Brothers first, then ours), 495 (one thing, one place), 512 (nothing grows past a gated budget).
Paolo 12/6: 'maybe getting meat takes an hour or something... maybe take it to camp'.

## 1. How Battle Brothers does it

- The Cook (bb_all/1952): 'A good warm meal goes a long way towards healing body and mind. The Cook makes sure that no provisions go
  to waste... Makes all Provisions last 3 extra days. Increases hitpoint healing rate by 1 per hour.'
- Provisions (bb_all/1608): every food spoils on its own clock (Strange Meat, looted from beasts, 4 days at best, 'most commonly only a
  day or two'); the company eats the one that spoils first; 25 units a stack, a man eats 2 a day.
- Ours had the cook's food cut (0.85) and her hour of healing (+1) since 10/26; WORLD 27 (12/6m) made the kill an hour with the knives
  and the cut a trade good that turns in 24 hours. Nobody in the camp did anything with the meat.

## 2. What is built (ours on top of theirs)

- HER KNIVES CUT THE HOUR. With the cook in the camp (she rides with the caravan, rule 515(b)), butchering a beast is 20 minutes on the
  map's clock, not 60: her row's own number (records/target/bb/retinue.json cook nums.butcher 0.333, read through BohemiaCamp.mult like
  her food and her heal) times the data's hour (carcass.json meat_stash.butcher_mins). She says it from her own mouth with her face
  (the map's one voice, tag THE COOK): '20 minutes, jefe. That's one cut of coyote in the stash. Sell it inside 24 hours.'
- THE SACK STAYS THE MEN'S HOUR. She handles the kinds her data names (meat_stash.smoked.kinds: the beasts' meat); a bundle of people
  is still 'An hour nobody talks about.' The radiant stays light (rule 526(a)); a modder may add 'mystery'.
- TAKE IT TO CAMP. Every hour of a camp at the fire (BOHEMIA_CITY_WORLD.html campCook, called by campHour before the hour runs; never a
  town's rest, which has no fire), the cook:
  - butchers any kill within reach of the fire where it lies (a camp made off a fight's end stands on its board, the kill beside it),
    inside the camp's own hour; when the camp's clock has stopped (everyone whole), her own 20 minutes run instead;
  - smokes every cut that is TURNING (under 6 hours) into the wagon's FOOD (bohemia.supplies.v1, which never spoils): 5 nights a cut
    (meat_stash.smoked.nights_a_cut, draft: what the cut was worth fresh at the counter, 10 / 2 a night, so selling fresh and keeping
    stay level; Battle Brothers' stack would be 12 nights, our food is dearer: ECONOMY's call). A fresh cut she leaves for the stall.
  - Her line goes to the top of the camp with her face (the camp screen's campSay, the same box a warning uses, one face at a time):
    '20 minutes, jefe. That's one cut of hog in the stash. Sell it inside 24 hours. That bighorn was turning, so I smoked it. 5 more
    nights of food in the wagon.'
- THE STRAW TRICK (rule 535(a)): the first time she butchers for him she says, once: 'Next time, a Ziploc and a straw. Suck the air out
  and it keeps longer. Not in this heat, though. Somewhere cool.' Realism first: it slows spoiling, it does not stop it in the heat.
  SEAL IT (535(b)) is WORLD's and ECONOMY's.
- Her row's 'does' and 'gone' say it in the hall and on the crew screen.

## 3. Where it lives (rule 495)

- The meat's own module does the meat: slices/bohemia_carcass.js butcherMins, cook, smoke, atCamp (WORLD 27's file; where we meet,
  ask row 949 for WORLD). take(id, o) takes { clock: false, quiet: true } for the camp's hour.
- The camp's hour calls it: BOHEMIA_CITY_WORLD.html campCook (CAMP's). The camp screen shows it: BOHEMIA_SETTLEMENT_SCREEN.html campSay
  (campWarnSay now calls it; a warning keeps __CAMP_WARN, the rest __CAMP_SAID). No new patch block in any big page.
- The cook's numbers: records/target/bb/retinue.json (baked into engine/bohemia_camp.js by tools/bohemia_retinue_bake.js). The meat's
  numbers and words: records/target/bb/carcass.json meat_stash.smoked and words.cook_*.

## 4. Measured

- gates/the_cook_at_camp_gate.js --plant, the demo upright, real taps: 10/0 (B0 the hour without her 60; B1 her 20 and her face; B3 the
  straw once; B2 the sack 60; C1 a kill at his feet butchered at camp, the turning bighorn smoked, the wagon +5, the fresh elk and the
  sack kept, the stopped camp's clock +20; C2 her line and face at the top of the camp; C3 a hurt camp: a cut with 6.5 h left is smoked
  in the second hour, never spoiled; C4 no cook, nothing smoked; the plants (her butcher number gone, her smoke number gone) each red).
- THE KILL GOES IN THE STASH 14/0 with plants (WORLD's, after the change to take); THE RETINUE 29/0; CAMP HOLDS UNTIL HE ENDS IT 14/0
  (the warning through campSay); DEMO BUILD 25/0; PAGES PUBLISH 31/0 (806 MB of 900); THE WEIGHT 9/0 (the door 6.3 MB of 10).
- Red the same on clean main (compared on a worktree of c90282e90): BUILD SIZE 13/8, REPO BUDGET 5/2; PATCH LAYERS R1 R2 R5 (UI NINE's
  SELL block, COOK NINE's fight hooks, the copies): this build adds no block, hook or copy.
- Rule 512: carcass.js +6 KB, the city world +1 KB, the settlement screen +0.5 KB; the alpha and the demo by their stamp only.

## 5. Routed

- WORLD TWENTY-SEVEN (ask row 949): the seam in take() (butcherMins, o.clock, o.quiet, the cook's line, the straw flag in the kills'
  own state); WORLD's own took_meat starts its second sentence lowercase ('An hour with the knives. one cut of coyote...'): the cook's
  line says 'That's {cuts}'; SEAL IT (535(b)) belongs beside butcherMins in take().
- ECONOMY TEN / TUNING: nights_a_cut 5 (value-neutral against the counter); Battle Brothers' 12.
- WORDS: cook_took, cook_smoked, cook_smoked_n, cook_straw (draft).
- FIGHT SCREEN: BUTCHER on the end screen (BOHEMIA_BUTCHER) gets her 20 minutes for free through take().
- Battle Brothers eats the meat that spoils first (bb_all/1608): ours could eat a turning cut at nightfall before the wagon (522(c)),
  RUN TWO's bill; not built.

[bb] Battle Brothers' Cook makes sure no provisions go to waste and makes them last 3 days longer.
[analog horror] a trail camera at the fire at 3 a.m.: the smoke hangs low over the strips of meat on the cart's wire, and somebody's
hand turns them without a face in the frame.
