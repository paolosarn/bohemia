# STAFF 4, 12/2/26: THREE MORE OF THE CAMP WORK (BUILD 12/2f; VAMILY rule 499(h))

THE ORDER (the coordinator's round, 12/1): 'every Battle Brothers follower matched and earned the Battle Brothers way'. MEASURED
BEFORE: 7 of the 18 could never be hired, because nothing in the game did their work (retinue.json 'shut'). Three of them now do it,
Battle Brothers' way (bb_all, the follower pages), at ten to one:

| follower | Battle Brothers | ours now |
|---|---|---|
| Cartographer | 'Pays you between 100 and 400 crowns for every location you discover on your own. The further away from civilization, the more you're paid. Legendary Locations pay double.' | 10 to 40 batteries for every place found on his own walk, by how far from the nearest town (the most at 24 blocks), a landmark double; said on the map by his best man ('Ken paid us 25 batteries for The Pot. It's not on any of his maps.') and on the feed |
| Trader | 'Increases the amount of Trade Goods for sale by 1 for each location that produces them' | one more of each good a place makes on its stall (Church's candles 2 -> 3) |
| Brigand | 'Makes you see the position of some caravans at all times and even if outside your sight radius' | every caravan on the road is drawn past his sight (never under the fog: nobody walks where he has not been) |

THE LOOKOUT AND THE CARTOGRAPHER'S PLACES, MEASURED ON THE DEMO: a new game picked REVEAL THE TOWNS lifts the fog off every town and
named place at the start, so a walk found nothing (0 places in 180 s). Battle Brothers' 'locations' are not its settlements anyway:
they are its camps, ruins and lairs. Ours: a boss's place, found by reading its sign on his own walk (slices/bohemia_his_map.js; a
sign told on the road is not his find), now counts for the Lookout's ten and is paid by the Cartographer, as is a town or named
place still under the fog in a game without the pick.

STILL SHUT, EACH SAYING WHY (retinue.json): the Agent (no town card that reads from anywhere), the Alchemist (no crafting), the
Bounty Hunter (the champions' roll and the end screen's pay are the fight's: the +3% and the 30 to 75 a head need COMBAT's door to
hand them over), the Quartermaster (the counts have no carry caps to raise: engine/bohemia_stash.js carryCap is read by nothing).

WHERE (rule 495): BohemiaCamp.placePay (engine/bohemia_camp.js, the pay's numbers in retinue.json nums: placePayLo, placePayHi,
placeFar); the map's cartographerPay and mapSeesParty (slices/BOHEMIA_CITY_WORLD.html: one test now for all three party draws, which
each repeated mapSees); the boss place (bohemia_his_map.js) and the landmark (bohemia_region.js) call cartographerPay; tradeStock's
ctx.more (engine/bohemia_stall_prices.js) from the stall's tradeCtx; the camp's voice (bohemia_camp_moments.js tell). Words: staff.words
place_paid (draft).

PROOF: gates/followers_are_earned_gate.js E8 (the pay 10, 25, 40, 40 for 0, 12, 24, 60 blocks, 80 for a landmark, 0 without him;
the shelf 2 -> 3; the wiring; still shut: agent, alchemist, bounty_hunter, quartermaster) 12/0. tools/bohemia_staff_the_camp_works_on_the_phone.js
C1-C3 green on the demo and the alpha (real map travel to the Pot's sign: found, 25 paid, 290 -> 315 in the purse, DESI says it; 5
of 5 and 3 of 3 caravans past his sight drawn with the Brigand, 0 without; the maker's shelf one more). THE RETINUE 29/0, HIS MAP
42/0, TRADE GOODS CARRIED 26/0 (red once beside the phone proof, green alone), DEMO BUILD 25/0. SIGHT DOWN THE STREET V5 red, the
same on clean main ('0 drawn, 0 out of sight': the check finds no party).

[bb Battle Brothers: the Cartographer's purse is why you walk off the road]
[analog horror: Ken unrolls the bus map on the cart and writes THE POT where the routes stop]
