# ECONOMY SEVEN -- THE SHELF FOLLOWS THE CLOCK, AND ONE BATTERY IS ONE BATTERY (12/4/26)

BUILD 12/4zg - THE SHELF FOLLOWS THE CLOCK, ONE BATTERY. Session session_01GKDyusf5GN5iQMsdwVTWqo, ECONOMY SIX's heir.
The coordinator's round: VAMILY front page rules 480, 482, 495, 499(h), 503, 504, 510; ECONOMY SIX's NEXT in order, the restock clock first;
EYES 3's '1 batteries' (ask row 838): 'if it is a price label, it is yours. Fix it at the root.'
VOTE card: economy7-the-shelf-follows-the-clock-12-4 (ui, STAND-IN). Gate: THE ONE BATTERY (gates/one_battery_gate.js).

## 1. THE RESTOCK CLOCK, FIRST (rule 504(a))

Paolo 12/1: 'make it clear to the player that it takes a certain amount of time for... settlements to get new [stock]... you plan your
route'; and of Battle Brothers' jobs, 'or I guess you could camp there for like 3 days'. Waiting a town out is the Battle Brothers way.

MEASURED (scratch probe, then the gate's P2): a town's gun shop (MOB, day 5, its delivery on day 6), NEW STOCK TOMORROW over this delivery's
roll. He rests in the town into day 6 (the map's rest clock, BOHEMIA_CAMP_TIME, what the map sends while he heals in a town). The shop's head
said NEW STOCK TODAY and the shelf was THE OLD ROLL (rondel_dagger, scimitar, slot_handle, warfork, worn_scout_drone, woodcutter_s_axe,
night_sight_ar). Walking out and back in on day 6 showed another shelf (scout_drone, bundle_of_spiked_bolas, charge_drone, ...). The sign
lied for as long as he stayed, exactly in the case the clock exists for.

WHERE THE CAUSE WAS (rule 495(e)): slices/BOHEMIA_SETTLEMENT_SCREEN.html rolled the shelf (restock()) only when the town opened; the one
place the day moves while he stands in a town (townRest, the rest clock) moved S.mapDay and the stall's day and never the shelf.

THE FIX: the roll knows its delivery (S.stockKey = soldKey(), the place and the shops' clock's period) and shelfOnTheClock() rolls it
again the moment the clock is past it; the sheet asks it before it draws a shelf (shopSheet) and the rest clock asks it while a shop is open
(and redraws that shop). The picked piece follows to the new roll's copy or is let go (FIXES' rule 364 code, unchanged).

AND HIS MAP (slices/BOHEMIA_CITY_WORLD.html loopClose): the visit was stamped only at the walk-in (WORLD 19's loopOpenTown), so after a rest
across the delivery the plate called the stock he stood beside NEW STOCK. The visit is stamped again with the day he leaves (any close of a
town, not his camp). Gate P4: Anarchists, in on day 1, its stock came on day 3 while he was there, out that day: the plate 'ANARCHISTS', no
NEW STOCK; three days on, news again (men, stock). WORLD 19's own check (THE ROUND OF THE TOWNS P2) closes the town the day it opens it and
is untouched by this.

## 2. ONE BATTERY (EYES 3, ask row 838; rule 495(a)(b))

EYES 3 heard the boatman tell a man alone: '1 of you, so it's 1 batteries a trip'. The line is a price label: ECONOMY's.

MEASURED: nothing in the game said a count of batteries in one place. Seven hand-made 'n === 1 ? battery : batteries' helpers sat in the
pages (moneyWord, battWord, cbBatt, the world voice's bat, the start card's, the roster's wage, the restitution row), about fifty lines
glued a value to ' batteries' with no singular at all (the shop's 'Sold. 1 batteries.', a night's bill '-1 batteries', the clinic, the
arena's purse, the retinue, the phone board, the injury card, a road event's '+1 BATTERIES', every job kind's 'Paid N batteries', the wage
due at noon, the spoils' sell price), two said the singular always ('Paid 120 battery: ...' on the map's won job, 'burns 3 battery from
the purse' in the fight), and every data line with '{price} batteries' in it was filled by one of four copies of one line filler (the
bosses', the camp moments', the ui materials' and the raft's: THE PATCH LAYERS R5's newest red, 'fill', pasted in three files).

THE FIX, ONE PLACE: engine/bohemia_money_words.js (BohemiaMoneyWords):
- bat(n, style): '1 battery', '3 batteries'; 'one' ('one battery'), 'a' ('a battery'), 'caps', 'signed' ('+1 BATTERY');
- noun(n, caps); agree(t, o): '{k} batteries' made to agree with o[k], the {k} left for its filler;
- fill(t, o): the one line filler, the money noun agreeing first (the body the three pasted copies carried).
Every page that asks it loads it before the module that asks (the map, the town, the fight, the alpha and the demo, the crew screen, the
spoils and stash screens, the ridge page). The raft: WORLD 22 fixed the same row in the same hour (BUILD 12/4x, its own priceLine
with 'one battery' and 'Just you' as words in the raft's file); merged at the rebase so its words stand (price_line, price_line_alone,
draft) and the count is said by the one rule (bat(p, 'one'): 'one battery', '3 batteries'), its two hand-made count words gone from the
file; its gate THE TOWNS READ TRUE loads the module into its box the way the map does. 'You don't have {price} batteries.' (was 'You
don't have 3.'). The camp moments' copy of the filler went with STAFF 5 (12/4y: the camp book fills its own words). A fifth copy of the old
filler sat in slices/bohemia_crew_camp.js (STAFF 3's camp row on the crew screen): it asks the one fill now too.

THE REAL PAGE (gate P1, the demo, THE LONE WOLF): 'Lake's flat. I take you across, it costs what it costs. Just you, so it's one battery
a trip.' at CALLVILLE BAY (TO BOULDER BEACH 1 BAT, TO ECHO BAY 2 BAT), three docks, every fare line right.

LEFT, COUNTED, NOT CHANGED (gate D3, held at 11 when written, 7 after PLUMBER 9 loaded the economy's modules by src the same hour; may
only go down): four engine modules that already say the one case in prose ('a
battery', 'one of your buildings made a battery': feed stream, owing, own power, power build) and their pasted copies in the city page,
plus the city's 'One of them made you a battery.' They are right; they are copies. PLUMBER 9's road (load those modules by src) takes the
pasted copies out; then they can ask bat(n, 'a').

## 3. ECONOMY SIX'S NEXT, IN ORDER

(a) HIS PLACE, EARNED, PRICED: HOME BASE 6 has wired 1 of the 8 earned builds (the field, THE SOIL's: tape 3, food 3 a day, 2 worked),
and it is exactly home_worth.json's row. H7 is a CHECK now (was an info line): every wired build costs, gives and is worked for what the
file prices it at; planted (the field at tape 4) it goes red. The other seven are reported until HOME BASE wires them.

(a) THE ONE TABLE'S TOP OF ONE JOB: job_at_the_top left ECONOMY FIVE's men raise out (rule 491(b), 11/28) and job_pushed_twice summed
PUSH THE PAY, killed by his vote (rule 466(c), 'Doing way too much I don't like it'; graveyarded by JOBS 11/21; the haggle survives only
on the dead day card). MEASURED with the engine's own sums (BohemiaJobPay.sized at the party math's most, 13 men, then offer): the dearest
killing job (jb-ring-solar, 248 for its base 8 men, 399 for 13) on full shelves (x1.5) at the top of CLOUT (x4.5) in a family town (x1.15)
pays 3,105, and 4,657 with the valley short of what it brings (x1.5). The table's own ceiling for one job is 2,500 ('ten car batteries:
a crew can carry it', ECONOMY TWO 11/18) and never saw it.
BATTLE BROTHERS FIRST (rule 499(h); bb_all/0827_Game Guide.txt 'How much do they pay?'): renown's multiplier stops at 2.7 (4,256 renown);
its dearest contract type is 2,000 (find artifact), x1.1 at best, the hard skulls 1.48^1.3, x2.7: about 9,900 crowns, about 990 of ours at
ten to one. Ours already paid about twice Battle Brothers' best before the men raise.
DECIDED: the one sum (engine/bohemia_job_pay.js offer) never pays over job_pay.json most (2,500, the table's band for one job, a where-row
in the one table, the tool checks the two are the same). Under it nothing moves: THE PAY FOLLOWS THE MEN Z4, 400 random offers, 399 the
old sum part for part, 1 at the ceiling. The sums now say it: job_at_the_top '...: 3105, held at the ceiling 2500'; job_short_at_the_top
'...: 4657, held at the ceiling 2500: the most one job can ever pay' (job_pushed_twice gone; its dead haggle arithmetic out of the tool).
FOR TUNING (research): our CLOUT's x4.5 against Battle Brothers' renown cap 2.7 is the real outlier; the ceiling holds only the corner.

(b) a lone man's slack: TUNING's (unchanged, routed again).

(c) attached places: none are rolled yet (no S.place.attached on the map, none in town_mix.json; WORLD 19's NEXT (3)). Nothing to check;
THE SHOP BY SIZE D3 holds the engine (three make a fortress 1.19).

(d) BATTLE BROTHERS' MARKET (bb_all/1763_Settlement buildings.txt, Marketplace): 'Buy all sorts of things including tools, medicine, food,
weapons and armor. Weapons and armor below full durability are sold here as well (at reduced prices, proportional to remaining
durability).' Every Battle Brothers place has a market (records/BOHEMIA_BATTLE_BROTHERS_THE_TOWN_MIX_12_1_26.md: recruits and market
always), so a village with no weaponsmith still sells a few, often worn, weapons and armour. Ours: a town without the gun shop or the
armour shop (rule 503's mix) sells no gear at all; the camp's one stall does. ROUTED to ARMORY (the shelf's pick) and RUN TWO (the stall's
screen): a town's stall carries a few worn pieces from the band its size allows; the price is ECONOMY's and already one place (gearBuy at
the market's 1, the worn rows at the one worn share; a piece's own durability, if ARMORY gives shelf pieces one, multiplies its worth).

## 4. GATES

New, in the suite: THE ONE BATTERY 10/0 (11/0 with --plant: agree() a no-op turns D1 and D6 red, the rest without the clock's check turns
P2 red). D2 sweeps 376 live files; D3 7 (held 7); D4 4 of 4 fillers the one, no old body in slices/; D6 fills 191 counted-battery
templates in 13 data files with 1.
Re-aimed, reasons in comments: HIS PLACE, EARNED, PRICED H7 (a check); THE PAY FOLLOWS THE MEN Z4 (held at the ceiling); THE BATTERY IS
REAL T6 (the honest top); FOLLOWERS ARE EARNED E7 and THE TOWNS READ TRUE S4 (each loads the module the map loads, into its own box).
Run on the merged tree (main 359d5cec5 + this): THE ONE BATTERY 10/0, THE SHOP BY SIZE 11/0, THE ROUND OF THE TOWNS green, THE RAIN RAFT
16/0 (one run 15/1: L2 the alpha sideways drew no boat in the dry, green on the re-run: a flake), THE WATER FARE 7/0, THE TOWNS READ TRUE
S4 green, THE BATTERY IS REAL data 5/0, THE PAY FOLLOWS THE MEN data 6/0, HIS PLACE EARNED PRICED 7/0, FOLLOWERS ARE EARNED 12/0, THE SOIL
12/0, THE ROAD READS HIS COMPANY 7/0, THE STAFF PUSH A CART 21/0, DEMO BUILD 25/0, VOTE TAB 66/0, NO TOP BAR IN THE FIGHT 61/1 (its own
plant leg), the one table green (757 numbers in 21 files, 165 typed copies). THE PATCH LAYERS R5 97 under its 98 (main was red at 99): its
--tighten refuses while R2 (the fight's hooks, not this lane's) is red; lower it to 97 when R2 is green.
RED, THE SAME WITH MAIN'S FILE SWAPPED IN (not this change): EVERY JOB KIND F5 (a find job not paid back at Colorful; 36/1 as on the
quarantine's 11/6 line), THE PHONE'S BOARD 7/11, THE ARENA F3-F5 and E2 (E2's pattern does not match main's page either), JOBS FIT THE
COMPANY T2/T3, THE NEW KINDS N4's last check (the board shelf), THE NEW ENEMIES (factions missing old_order).
NOT RE-RUN (timed out at 400 s in a four-wide pack, browser walks over the job file whose only change is its money words): A NAME FADES,
EVERY FIGHT WON COUNTS, THE HUNT FITS THE CREW. Full suite unmeasured since the suite line.

## 5. GROK'S ROUND FIVE, READ (rule 510(m); the pages marked PASSED FILTER WITH A WARNING, checked against the live game)

reference/library/grok/GROK_ASK_53_SETTLEMENT_SCREEN_SWEEP_2026_12_03.md, _JOBS_SWEEP_, _COMPANY_AND_HIRING_SWEEP_: written against the master
file, not the live game (the coordinator's warning). Against main: 'no situations that change prices' is not so (the town's card, traitMult,
settlement_traits.json, moves every price, ECONOMY THREE's valley card on top); 'no renown-to-reward formula' is not so (renown.json
pay_mult x1 to x4.5, BohemiaRenown.payMult in the one sum). What stands and is ours to watch: attached places that change stock and
recruits (WORLD 19's NEXT (3); the price half is built, townMult's +0.03 a place) and Battle Brothers' renown cap at 2.7, which this round's
ceiling meets from the price side (section 3 (a)). Nothing in the three pages asks ECONOMY to build.

## 6. LINES

[bb Battle Brothers' shops restock on each town's own 3-day clock and you can wait a town out; its market always sells a few worn pieces;
its renown stops paying more at 2.7]
[analog horror: the smith chalks the next truck's day on the shutter; you sleep on his floor and wake to new crates and his chalk rubbed out]
