# WORLD TWENTY-SEVEN: EVERY GANG AT ITS POSTS (12/6/26)

VAMILY rule 520(b), 499(h), 495(b), 512. Build: BUILD 12/6i - EVERY GANG AT ITS POSTS.
Module slices/bohemia_gang_posts.js; data records/target/BOHEMIA_GANG_POSTS.json; the drawer slices/bohemia_map_traffic.js tollDraw
(grown: a faction and a kit); five one-line asks in slices/BOHEMIA_CITY_WORLD.html. Gate gates/every_gang_at_its_posts_gate.js (12/0,
in the suite). Picture tool tools/bohemia_world_twenty_seven_every_gang_at_its_posts_picture.js. VOTE world27-every-gang-at-its-posts-12-6.

## His words (12/6)
'wouldn't it be nice if there would be security groups of whatever faction, could you see them, that you would see their post where
they ask people and other things bro, like it could be more'. The coordinator's reading (520(b)): patrols like Battle Brothers' patrols
and militia; posts (a checkpoint on a road into their ground, a gate at their town) where they stop people, ask who you are and your
business, take a toll, warn, post who is wanted, offer work; what they do with him reads his standing with them.

## Measured first (the demo, valley of 13 towns, 28 parties)
- Every town already sends a PATROL to its own border and back (engine/bohemia_parties.js, WORLD 9/11), drawn in its gang's rig.
- Meeting one was ALWAYS a fight: his chase (the second tap) went to mapContact, which handed every party as 'brigands' whatever he
  was to them. No gang stood anywhere on the map. His standing with a town (the 0 to 100 bar, records/target/bb/relations.json, kept
  by the town screen in bohemia.relations.v1 and read by BohemiaJobKinds.standing) never reached the road.
- The towns' military places were already rolled once a game, Battle Brothers' odds (engine/bohemia_town_mix.js posts(): CAMP FIVE,
  WORLD 24) and used only for the war dog on the market. On this valley 5 of 13 towns rolled one or two (Caravans a wooden
  watchtower and a militia camp; Cartel a fortified outpost and a stone watchtower; Mob a stone watchtower; Network a militia camp and
  a wooden watchtower; Remnants a stone watchtower).

## Battle Brothers first
A settlement's guards are its attached military places standing beside it on the world map (a wooden watchtower by a village, a stone
watchtower and a fortified outpost by a fort, a militia camp by a large village; records/BOHEMIA_BATTLE_BROTHERS_THE_TOWN_MIX_12_1_26.md
s5), and its patrols walk its ground. Its parties are friendly while relations hold and attack at Hostile; attacking a party you are
not at war with costs 'Attacking Them -30' (bb_all/1670_Relations.txt). Battle Brothers takes no toll at a post: the toll is ours,
from his words.

## Built
- THE POSTS: each military place a town rolled stands a CHECKPOINT (at most 2) on a road into its ground: the town's ground is the
  blocks nearer it than any other town within 10; a checkpoint is a paved, walkable block of it, 3 or more out, off every town's yard,
  the road going on out of it, the k-th on the k-th nearest town's side, never two within 3. Every town has its GATE GUARDS at its door.
  This valley: 8 checkpoints for those 5 towns, 13 gates. Drawn by the one barrier drawer (BohemiaTraffic.tollDraw), now in the gang's
  own clothes (the rig, two of the gang), its colours on a pole, and its post's kit from the fight's cover kit (a wooden watchtower
  pallets and a barrel; a stone watchtower a jersey barrier and sandbags; a fortified outpost a burned car across the road and
  sandbags; a militia camp a barricade and tyres; the gate a sandbag wall). Counted apart from a job's toll crews.
- THE READ (his bar with that town, its band): Friendly and up they wave him through (a post on his phone, no stop); Open they ask
  and let him by (a post); Neutral they stop him and ask a toll by the town's size (camp 2, town 4, fortress 6 batteries); Cold and
  Unfriendly the toll doubles and they warn him; Threatening it triples and the sheet on the post is his face; at or below FACTIONS'
  guard line (relations.json guards.draw_at_or_below, 9) they draw: pay them off (six tolls), fight, back off.
- THE PLATE: a tap on a post reads it ('CARTEL POST · TOLL 6', '... · THEY WAVE YOU THROUGH', '... · THEY WILL DRAW') and its skulls
  for its men against his company; a second tap walks there. A patrol's plate reads too: 'ON THE BORDER · AT WAR WITH YOU', '· THEY
  KNOW YOUR FACE', '· FRIENDS'.
- THE STOP: his walk through a checkpoint (the post on his way, a block from him), his walk into a town whose gate would draw, or a
  patrol at war that reaches him: one mouth card, the road's own (BohemiaRoadEvents.card), the gang's own head talking: up to three
  ways: WE'RE ON YOUR JOB (free, when he holds one of theirs) or PAY; ANY WORK? (their board's first job named, and he walks to their
  town free); TURN BACK; PUSH THROUGH with room left (a fight with the post's men by the town's size, 3/4/5, through the one door, and
  the town hears it: attack_them on its bar). The sheet: a real crew walking at them ('WANTED, THE CARAVANS CREW WALKING AT US. Paid
  on proof.') or him. A post he paid, talked or fought past lets him by the rest of the day. A patrol that has heard of him (Cold to
  Threatening) warns him on his phone, never a stop.
- HIS CHASE OF A PATROL he is not at war with now talks (JUST PASSING / ANY WORK? / ATTACK THEM) instead of the brigands fight; at
  war it is the fight, as before.
- Never in the first minute; a scripted browser meets a post only when it asks (window.__POSTS_ON), the road events' own rule. Nothing
  saved: the posts are rolled from the valley, the bar is the town's.

## Gate (12/0)
G1 the lay on a made valley; G2 one thing one place (no felt number typed in the module, the data's numbers marked ours, the words
draft and whole, the page's five asks, the one drawer); G3 the valley (a gate at every door, the checkpoints each its roll's own, on
paved walkable ground off the yards) and seen up close with its plate at three bands; G4 the first minute; G5 a real walk at
Neutral (stop at the post, the gang's face, PAY takes exactly the fortress's 6, the walk goes on and arrives, no second stop); G6
Friendly (no card, waved on the phone, arrives); G7 Unfriendly (12 and the warning); G8 Hostile (36, fight handed with 5 men, the town
hears attack_them); G9 the patrol (talks at Neutral, the fight at war, its plate); P1 planted (posts off: walks straight through);
G10 nothing threw. Also green after: THE TOLL CREWS STAND ON THE ROAD 5/0, THE WAITS STAND TOO 13/0, THE BANDS KEEP CLEAR 10/0.
THE PATCH LAYERS identical to main (R2, R5 red on main from other lanes; a copied fetch helper of mine caught and removed).

## Not done, routed
- FACTIONS (520(b) 'who guards what'): which gang guards which road beyond its own roll; the posts read the town mix's roll only.
- BESTIARY: the post's men in the fight are handed as the road's people (foe 'brigands', the fight's own dressing); the gang's own
  look in the fight is BESTIARY's and COMBAT's.
- JOBS: the wanted sheet names a real crew; a bounty paid on proof (beat that crew, the gang pays) is JOBS' work and the wanted's.
- WORDS: every line draft, a little Spanglish in the guards' mouths ('Mira quién es').
- TUNING: the tolls (2/4/6), the bribe (x6), the men (3/4/5), the cap (2), the reach (10) are ours, marked so in the data.
- Gate guards are drawn and draw on him only at war; a friendly gate says nothing (no noise at every town); the gate's own talk
  (wanted, work) at a tap is the next step if he wants more.

[bb] the attached watchtower and outpost beside a settlement; a patrol friendly until Hostile; Attacking Them -30.
[analog horror] a jersey barrier with a flag nobody washed; two men who look at you too long; a wanted sheet in marker; the toll
counted twice.
