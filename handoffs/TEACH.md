TEACH ONE (teach-one-01gkdyuvte): 12/13 LATEST -- VAMILY rule 635, ask row 1115 (Paolo 12/13: 'How do I grow my inventory
space again? You don't make it clear to the player how they can do that. It's really sad, bro. So many things that are like this').
BUILD 12/13c - YOUR MEN TELL YOU HOW, BUILT, SEEN IN PICTURES, NOT YET IN HIS HANDS. TABS: the loot screen after a fight, the crew screen,
a town's hall and shops, the camp.
DONE: the list first (records/BOHEMIA_TEACH_ONE_EVERY_LIMIT_AND_HOW_IT_GROWS_12_13_26.md: 19 limits, how each grows, where it shows, what it
said before, how Battle Brothers tells you: its men say the cart and the price as an ambition). Built: engine/bohemia_teach.js + the words
in records/target/bb/teach_limits.json (draft:true). Five limits speak and show their line: the bag (the cart at camp and its price; loot
screen, crew screen, shops), the company (the hall now shows YOUR COMPANY n / cap; full, how to make room), the retinue's places (the next
mark, how followers come), perk points (the man himself), medicine (where it sells). Gate EVERY LIMIT SAYS HOW 25/0.
NEXT (in order): (1) the map's own bag-full spots (the carcass's meat, the map kennel, a road event's loot) through the map voice
(BohemiaMaterials.ten.say, slices/bohemia_ui_materials.js) with BohemiaTeach.hit('bag'); (2) the stall's BUY shut by a full bag (its row is
disabled, so nothing fires there yet); (3) when STORE ONE / DOGS take them: hit('dog') and hit('manbag'), lines already in the file;
(4) when HOME BASE TWELVE lands: keep the shed, lots and ranks' own how-lines (they already say it).
ROUTED (in the record): two campSay functions in the town/camp screen (the second wins; the cart's, retinue's and tent's two-argument lines
show empty) -> CAMP/FIXES; hiring overfills the bag and the overflow is cut silently -> FIXES/STORE ONE; a road event's man past the cap ->
EVENTS ONE; the Paymaster unreachable at a 12 cap -> STAFF; the perk line under the tree -> PERKS ONE keeps it in the redesign.
