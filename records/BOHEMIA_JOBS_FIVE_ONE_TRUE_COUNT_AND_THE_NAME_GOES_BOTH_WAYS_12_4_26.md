# JOBS 5: ONE TRUE COUNT FOR THE HUNT, AND THE NAME GOES BOTH WAYS (12/4/26)

Two findings EYES 4 routed to JOBS (records/BOHEMIA_EYES_FOUR_THE_WHOLE_GAME_12_04_26.md s8 and s3; ask rows 865 and 832), done
Battle Brothers first (VAMILY rule 499(h)), each fix where its cause lives (rule 495), nothing grown past rule 512's budgets (two
small pictures, no new load).
Build: BUILD 12/4zzq - ONE COUNT FOR THE DOGS. VOTE: jobs5-one-count-for-the-dogs-12-4 and jobs5-the-name-goes-under-zero-12-4.
Gates: ONE TRUE COUNT (new), THE NAME GOES BOTH WAYS (new).

## 1. THE DOG HUNT COUNTED THREE WAYS (ask row 865)

EYES 4: 'the client says Eleven dogs come over the back wall; the board lists A pack: 2 dogs four times (8); after the first pack the
map says HUNT 2/8: THE DOGS. 2 PACKS STILL OUT THERE.'

MEASURED, three causes, one per count:
- THE WORDS: the client's line typed 'Eleven' (the row's need, 11) while the job asks the contract's count, which grows and shrinks
  with his company and the beast's cost (__THE_CONTRACT_IS_THE_BUDGET__): 8 for a new crew of three. The wolves' line ('Seven of
  them') the same.
- THE GROUND: the count the hunt asks and the packs it puts down were rolled apart and never added up: 8 asked, 3 packs of 2 put down
  (6). The card padded the gap by listing the last pack again (4 x 2); the map counted the packs that were really there (2 left).
- A FOURTH, FOUND WHILE MEASURING (the demo, a new crew of three, one boot per hunt): a pack of 2 dire wolves, 2 hyenas or the show's
  2 lions met ONE animal in its fight, every time; 2 dogs met 2. Two tables shrank the same beasts twice: the hunt's own
  (party_math.json job_contract.beast_cost, wolves 0.45) sized the pack in animals, then the fight's (bohemia_enemies.json
  count_scale, wolves 0.35, lions 0.15) shrank it again. The roll of a band (the fight's own partyFor through the danger reader):
  wolves, hyenas and lions always 1 at day one whatever the count; dogs and coyotes 1, 2, 3, 4.

Battle Brothers' hunts (roaming_beasts_contract.nut) send him after the beasts that are there; the job is done when they are down.

BUILT (slices/bohemia_job_kinds.js __ONE_TRUE_COUNT__):
- keepCount: the packs on the ground always add up to what is left to kill. More packs come until they cover it (the newest made
  smaller to fit, a straggler of one at the least); after a fight that leaves fewer than the job still asks (some ran) more come,
  farther out only once none are left; if the ground cannot hold them, the count is what stands. Its own dice (the job's id), so no
  other roll of the job moves. A hunt saved before this is made whole on its next step.
- bandPack: each pack is rolled once through the fight's own band maker (BohemiaJobDanger.roll, the hand-over's own roll, rule 208(e))
  and carries that band: the ground counts it, the card reads it (slices/bohemia_job_danger.js fightsFor reads a pack's band as it
  stands), and the fight is dealt it as rolled (fight() hands party.band; rollInto keeps a band it is handed). Kept per pack and day
  (a roll is 6 ms on this box).
- The map's line: 'Hunt 2/8: the dogs. 6 more out there, in 3 packs.' (was 'N packs still out there').
- The words: '{N} dogs come over the back wall...' and '{N} of them, big as ponies...' (the shelf and its baker); BohemiaJobKinds.says
  fills {n}/{N} from the card's own count (asks().need) with the one filler; engine/bohemia_money_words.js count() says a count as a
  word ('Eight'). The town screen's mouth, the line under it and the map's card all read one function (offerWords).
- THE VOICE HOLDS: the two lines are on the freeze's let_go with the why (a number made a {N}, every other word stands); the gate's
  plants assumed let_go empty and a mouth's first line frozen, both re-aimed so they test what they say (11/11 before and after).

MEASURED AFTER (gate ONE TRUE COUNT, the demo):
- 936 hunts planned (every hunt, every town, eight days): 0 put down a count other than they ask; 117 cards, 0 list packs that do
  not add up (was 615 and 50 on the first run of the leg). EYES 5 (ask row 865, the same hour) found the coyotes the same way
  ('Kill three of them', the board 'A pack: 2 coyotes' twice): that row keeps its own count (pack_size), so the job asks 3 and the
  packs now add up to 3 at every town (N2); its words were already the job's number. Counted in this leg at every town.
- Anarchists, the dogs' client: 'Eight dogs come over the back wall after dark...'; the card: A pack: 2, 3, 2, 1 dogs (8).
- Played: taken asking 8 in packs [2,3,2,1]; the first pack (2) fought and won; the map: 'Hunt 2/8: the dogs. 6 more out there, in
  3 packs.'; out there [3,2,1].
- The wolves (qd-ae10): asks 2, packs of 1 and 1, the fight deals 1 dire wolf, 1 left after. One count.

## 2. THE RENOWN TABLE, FINISHED TO BATTLE BROTHERS' NUMBERS (ask row 832)

JOBS 4 made the gains Battle Brothers' table (SEEN by EYES 4 on f196ac471: +35 for a two-skull job and its fight) and named two rows
still unbuilt (its record s5, findings 1 and 2). Battle Brothers first:
- bb_all/1679_Renown: Treacherous -500, Incompetent -250, Unreliable -100 under Unknown 0; asset_manager.nut's add has no floor (JOBS
  4's read of the script); the daily -3 only while above 0, never under it.
- bb_all/1966 The Minstrel: 'Makes you earn 15% more Renown with every action' (the script multiplies whatever it is handed).

OURS BEFORE: the score floored at 0 (a nobody who sold out his first client stood level with one who never worked) and the minstrel
raised gains only.

BUILT (engine/bohemia_renown.js __THE_NAME_GOES_BOTH_WAYS__, records/target/bb/renown.json):
- The debt is kept. Three bands under zero, reached going DOWN as Battle Brothers' are (-75 is still NOBODY): FLAKES at -100 or
  worse, A JOKE at -250, RATS at -500 (ours, draft:true).
- The minstrel's rate on every change, a loss too (+100 -> 115; a failed job then -> 29).
- fade(n): the day's -3 only while above 0, never under it, no minstrel on it (A NAME FADES asks it).
- have(): what a screen says he has: the count, or '0 · FLAKES' for a debt. A debt opens no slot and pays x1, never under it.
- Said the same way everywhere: the bar on top reads FLAKES, the phone's company page '0 FOLLOWERS · FLAKES', the town's line YOU
  HAVE 0 · FLAKES (it read -200 on the bar before this round's last fix, caught in the picture).
- Gates re-aimed to the newer rule: THE NAME AT BATTLE BROTHERS PACE R2 ('never under 0' -> a company of 50 sold out stands at
  -150); R3's head-paid wording (bats(n) since ECONOMY SEVEN, red on main); CLOUT IS FOLLOWERS F1 (the bar's and the phone's lines).

NOT BUILT, FOR TUNING: Battle Brothers' pay by renown (contract.nut getReputationToPaymentMult; JOBS 4 read pow(0.003 x renown,
0.39)). The exact clamp is not written anywhere in this repo and the script was not re-read this round, so renown.json pay_mult
stays TUNING's x1 to x4.5 by 4,000. Nor the origins' starting renown (Battle Brothers -100 to 200 by origin; the wiki does not list
each).

MEASURED AFTER (gate THE NAME GOES BOTH WAYS, the demo upright): a new company that sold out its first client (-200) walks into
Caravans: the line under the board 'MORE WORK HERE AT 1050 FOLLOWERS · YOU HAVE 0 · FLAKES', the bar on top FLAKES, no slot, x1.

## 3. FINDINGS (not built)
1. THE BOARD'S QUESTS ARE PEOPLE is red on main, 3 legs (a fortress's 3 people, its new board after three days, the phone's list): the
   fortress holds one job and waits for a name since JOBS 4's 506(b). Stale against 506(b); re-aim next round.
2. The patch-layer ratchet on the settlement screen stands at 404 against 399 from other lanes' marked lines (this round adds none:
   the logic lives in the job module and the renown engine). JOBS 4's own __THE_BIG_HOUSES_WAIT_FOR_A_NAME__ line there is one to
   fold next.
3. Two tables still describe a beast's cost (job_contract.beast_cost for the kill count, count_scale for the fight). The hunt now
   reads the fight's band, so the count is true; whether the kill budget should read count_scale too is BESTIARY's and TUNING's.

[bb Battle Brothers' roaming_beasts_contract.nut: the beasts that are there are the job; its renown has three ranks under zero and the minstrel lifts every change.]
[analog horror: the board says eight, and he counts eight collars after.]
