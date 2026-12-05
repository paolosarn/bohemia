# HOME BASE 8 -- WHAT A SPOT GIVES, AND WHERE IT IS EARNED (12/5/26)

HOME BASE SEVEN's NEXT, in order (handoffs/HOME_BASE.md), under VAMILY rules 480, 482, 495, 499(h), 343, 497(c), 510 to 515 and 512
(nothing grows past the gated budgets).

## (1) PLAN A2'S REST: SCRAP, FOOD, JOBS (rules 492(a), 343, 495)

THE PREMISE MEASURED FIRST (rule 12): HOME BASE 6 left scrap and food 'when the map has a per-block count'. The map already had one, two
ways: every block's kind (om.at) and the dealt valley's own state per block (WORLD 7's world state: burned, looted, reclaimed,
unfinished; BohemiaWorldState.stateAt). Nothing needed waiting for.

BUILT, each in its owning place:
- records/target/bb/home_base.json grade.scrap and grade.food (a modder's data, draft): which kinds give it (scrap: industrial, warehouse,
  storage, railyard, boneyard, landfill, truckstop, hardware, fueldepot, robofactory, speedway, airport; food: farm, granary, the
  reclaimed wash, the springs), which valley states add it (an unfinished tower is steel and rebar) or take it (a looted block is picked
  clean; a burned field gives nothing this year), the reach (4 blocks) and the steps to one, two, three pips (scrap 1/3/6 blocks, food
  1/2/4: food is scarcer in the desert). Realism first: salvage follows industry and freight; a looted strip gives the next man little.
- slices/BOHEMIA_CITY_WORLD.html homeProbe COUNTS them in the loop it already ran (homeCounters: the lookups made once per data and per
  valley, the probe runs for hundreds of blocks when the spots are sought); the three distance marks' checks were also made cheaper.
- engine/bohemia_home.js grade(): tally() steps the counts; food and scrap count once each in the spot's score; gives() names food and
  scrap after water, a road and power, three at most (the 40-letter line); a grade from old data has none (four marks, as before).
- slices/bohemia_your_place.js: SIX marks (a bent girder for SCRAP, a can for FOOD), wrapping to two rows on a narrow panel; the town chip
  says '· 2 JOBS' once he has been in that town (his map's visited book, WORLD 19), the board's own count (townJobsPick, split out of
  townJobsLine so the line and the count are one deal). Battle Brothers reads a town's contracts on its board, never from across the map.

MEASURED ON THE DEMO (YOUR PLACE IS EASY Y4e, both ways): at 50,49 SCRAP 3 (7 scrap blocks counted), FOOD 1 (1 block); Church's chip ''
before he went in, '⌂CHURCH 3 BLOCKS · 2 JOBS' after (its board: 2).

## (2) ROWS 794, 799, 804

ROW 804 (EYES 2: 'a locked building names a man and no place'), rule 497(c) 'the map can point to where': homeEarnWhere(id, pin) in the
map's __HOME_BASE__ block says WHERE the nearest of a locked building's ways in can be met, from what he and the map already know, the way
Battle Brothers' tavern tells it (who, how far, which way): a boss he has FOUND (his sign read; never a hidden one: rule 243, the place is
found by a sign), the sign about him if it is up, a follower in a town's hall this week (BohemiaCamp.inTown, the hall's own deal) or where
he met him, a visited town whose board has that kind of work now (BohemiaJobKinds.kindOf). His map gets a 'word' pin there with the
building's name (his own Valheim pin: he can lift it). Nothing known: 'Nobody's said where yet. Ask on the road.' The settlement screen's
locked rows (both kinds) say how, then where (homeLockSay, one place); its two map accessors folded into one. Words home_base.json
flow.where, draft. HIS PLACE IS EARNED D2b: THE SMITH found beside his place -> 'THE SMITH is right next door. On your map.' and a FORGE
pin on his block; hidden -> no pin, no where (Walt's hall said instead).

ROW 794 (EYES 2: the second PLANT HERE freezes 0.6 s at 4x). NAMED BY A PROFILE (the demo upright, CPU 4x, the press through the panel):
the press was 857 to 897 ms, all of it the map's render inside homePlant: 447 ms the territory map (engine/bohemia_towns.js turf(): its
draft scanned every block of the valley, and every block it touches, for every faction, for every pick, about 131 ms a call on a desktop),
229 ms the painter's input (vbCityInput: the valley's house lanes 74, the desert tracks 68, the place templates 42, re-laid because his
outfit's base joined the towns' key), the rest the frame's ordinary drawing. FIXED AT THE ROOT, the draft: the same picks made from each
faction's frontier (the free blocks touching ground it holds, kept as it grows): 131 -> 12 ms a call on a desktop, 447 -> 71 ms in the
press at 4x; 48 of 48 valleys and seat sets owner for owner the same as the old body, held by the new gate THE TURF DRAFT IS THE SAME
(the plain rule written out as the ruler). The press now 730 ms at 4x. NOT FIXED, ROUTED: the painter's lanes and tracks (WORLD's
vbLanesValley / landTracks) are re-laid whole when one base is added; they do depend on the towns' squares, so the honest fix is laying
them on the painters' pool, or re-laying only round the new square: WORLD's. Every other turf recompute (a raid, a taking, a boss's fall)
gets the same 11x.

ROW 799 (PLUMBER 10: the hidden settlement screen held 78 to 99 MB after his place): PLUMBER 13's 12/4 let-go fixed it; measured again
this round (camp_and_his_place_the_iphones_way_gate.js B1): upright 356 -> 367 MB (+11, the ratchet 24).

ALSO FOR ROW 794'S FAMILY, WORLD TWENTY-THREE'S NOTE FOR HOME BASE ('the spot search on every walked block'): before he plants,
homeState searched for better ground on EVERY block he walked through (homeChoose + homeBetter, 625 probes a step; WORLD measured 0.26 to
0.61 s of every 6 s of travel on the slowed phone). It now waits until he stops, like the marks already did. MEASURED (the demo, a walk of
about ten blocks, probes counted by wrapping homeProbe): main 6,875 probes while walking; now 0 while walking and one search of 625 where
he stops. And the probe itself: the three distance marks read their kinds from sets, and the counted marks only look inside their own
reach, so one search with scrap and food counted is no slower than main's without them (625 probes: 29 to 53 ms here, 43 to 56 ms on
main, unthrottled, with other gates running beside it).

## (3) THE DEAD CAMERAS OFF THE SITE: NOT NEEDED THIS ROUND

PAGES PUBLISH reads 787 of 900 MB (PLUMBER 15 and NINE took it down from 898). 'When the site needs room': it does not; left for when it
does.

## (5) ROW 787 (D22 SELLING IT)

MEASURED: the valley's card (ECONOMY FOUR, rule 485(b)) had his place's stall short of food that week ('They need it here: 1 more at this
price'), and a hungry town never asks where the sausage came from (rule 469(c), the engine's own G6): the leg sold into a famine and
nobody found out. The game was right; the leg's setup was stale. Now the leg plays it as he would: it sells into the hungry town until its
need is met (each of those sales: nobody asks, checked on the screen), then sells to the fed town, and they find out.

## GATES (pre-push pass, the files this diff touches; VAMILY rule 13)
YOUR PLACE IS EASY 74/0 (both ways; A2b, Y4e new); HIS PLACE IS EARNED 26/0 (both ways; D2b new); YOUR PLACE, PLANTED 254/0 (both ways;
D22 green for the first time since 11/27, D3 reads six marks); HIS PLACE, HIS WAY 26/0 sideways alone (H7, a frame-timing leg, read 8
frames over 50 ms with a second browser running beside it, 1 alone), upright green; ONE CAMERA 23/0; HIS PLACE, LAID OUT LIKE THE TOWNS
7/0; CAMP AND HIS PLACE THE IPHONE'S WAY 14/0 (B1 +11 MB both ways); THE TURF DRAFT IS THE SAME 3/0 (new, in the suite); INLINED FRESH
3/0; DEMO BUILD green; PAGES PUBLISH 31/0 (787 of 900 MB, the clip 0.48 MB at crf 35). THE PATCH LAYERS 9/2: R2 (the fight page) and R5
(one copied helper of bohemia_sheets.js) are other lanes', the same on main before this diff. Full suite unmeasured since PLUMBER's line.

THE CARD: home-base-what-it-gives-12-5, a clip by real taps both ways (tools/bohemia_home_base_what_it_gives_card_12_5_26.js): the six
marks and a town's jobs, his place planted, THE SMITH found, the greyed FORGE saying where, the FORGE pin on his map. Seen in the frames on
the way: the town chip first broke 'CARTEL / 2 / BLOCKS / ·' (the chips' span rule reached the new text holder): the jobs now sit on
their own line under the town ('CARTEL 2 BLOCKS / NO JOBS').

[bb Battle Brothers' town tooltip shows what a place makes by its attached sites; his best man now counts the scrap yards and the farms
round a spot, and a tavern-style 'where' for what is locked]
[analog horror: SCRAP, three pips, a bent girder; and a gold pin on the night map with one word on it, FORGE]
