# TWO FIGHTS AND TEN TOWNS (PLUMBER 11, 12/1/26 to 12/2/26)

VAMILY rule 507 (Paolo 12/1: 'this game is crashing way too fucking much now, I can't do two successful battles in a row without a
crash, and that includes leaving in and out of cities too'; amended the same hour: PLUMBER 11's job in its normal round). Rule 484(a)
as amended: on his iPhone a crash is Safari ending the tab for memory. BUILD 12/2g - TWO FIGHTS IN A ROW.

## THE INSTRUMENT

`tools/bohemia_his_path.js` (new): HIS PATH as a plan of steps, a fight (a road crew from the map, won, the spoils, the way home) and a
town (the map's own door, the town's screen up, LEAVE), with the iPhone's count every 400 ms (tools/bohemia_iphone_count.js, nothing
collected; WHO at a step's most) and, after two collections, what each step leaves behind: canvases (and who made them), documents, JS
heap; the page watched for a crash or a reload. It is TWENTY FIGHTS' loop lifted into one place and given the town step.

## BEFORE (main 98b1ef46d, the demo upright, four rounds of fight, fight, town)

| after | fight 1 | fight 2 | town 1 | fight 4 | fight 6 | fight 8 | town 4 |
|---|---|---|---|---|---|---|---|
| documents alive | 16 | 18 | 18 | 20 | 22 | 24 | 24 |
| JS heap MB | 104 | 120 | 120 | 143 | 168 | 191 | 192 |
| the iPhone's count at the step's most, MB (768 the budget) | 705 | 714 | 659 | 755 | **781** | **795** | 715 |
| canvases at the most, MB (256 the budget) | 228 | 238 | 162 | 259 | **274** | **276** | 188 |

One more document and about 11 MB more heap left behind EVERY fight: each fight's whole page stayed alive. Past the budget by the sixth
fight, and climbing: his 'two battles in a row' and a long session's crash.

## THE BISECT

The clone reaches back to 3bca2e0ac (11/28 22:46): clean (documents 18 -> 18, heap 95 -> 96 MB from fight 2 to fight 4). Bisected over
the 44 builds that touched slices/ or engine/ since, with a four-fight walk (a leak: two more documents from fight 2 to fight 4):
FIRST BAD 26f150ab0, BESTIARY 5's BUILD 11/30g THE HEALER IS MET (its parent's game files, d583fc446, clean).

## THE CAUSE, AND THE FIX WHERE IT LIVES

slices/BOHEMIA_FIGHT.html start(): `const o = window.FIGHT_OPTS` is the SHELL's object (NF.opts in the demo and the alpha, the camp
board's, the warm-up's), and the shell keeps it. 11/30g added `o.metKinds = metKinds`, an array made on the fight's page (read from the
phone's storage there). An object keeps the page that made it alive, so the fight's whole page (its document, its pictures, its heap)
stayed behind the shell after the fight closed, every fight. start() wrote one other thing into the shell's object (o.met, a number:
harmless); nothing else in the fight page writes into the orders it is handed (searched). FIX: start() reads the orders into its own
copy (`Object.assign({}, given)`) and never writes the shell's object; UI.startedWith keeps the shell's own (the shell compares it: a
fight starts once). The rule for every page, said here: a page never leaves an object it made in another page's keeping.

## AFTER (the same walk, the same box)

| after | fight 1 | fight 2 | town 1 | fight 4 | fight 6 | fight 8 | town 4 |
|---|---|---|---|---|---|---|---|
| documents alive | 16 | 18 | 18 | 18 | 18 | 18 | 18 |
| JS heap MB | 103 | 119 | 119 | 120 | 120 | 121 | 121 |
| the iPhone's count at the step's most, MB | 632 | 654 | 648 | 662 | 671 | 688 | 662 |
| canvases at the most, MB | 222 | 227 | 163 | 237 | 241 | 257 | 198 |

## THE GATE (rule 507(c))

`gates/two_fights_and_ten_towns_gate.js` (TWO FIGHTS AND TEN TOWNS, in the suite, solo, ~8 min) 6/0: his path on the demo upright,
two fights in a row, five towns, two fights in a row, five towns, the way in slowed 4x; W1 walked, C1 no crash and no reload, L1 a
second fight in a row and five towns in a row add no document, L2 the same spans at most 8 MB of heap (measured 0, 5, 0), L3 the
canvases left behind at most 12 Mpx more (measured 4.4), B1 the iPhone budget printed (755 MB of 768 at its most on its last run, the
canvases 240 of 256); PLANT (an object made on the fight's page kept by the shell, the leak's class): a fight after a fight adds a
document (19 -> 20), red.

## WHAT IS LEFT, NAMED

1. THE PEAK SITS NEAR THE LINE: 755 MB of 768 at a town visit, 742 to 750 at a fight; one earlier run read 804 and 828 at a town
   (the town's pictures landing while the map's still held). By WHO the biggest holders: the people's idle sheets DECODED TWICE (139 MB
   in the map's page and 86 MB in the town screen's, bohemia_idles.js in both), the map's people sheets (114 MB): ask row 769
   (CHARACTER, WORLD). One copy of the idle sheets for both pages would take about 86 MB off every town visit.
2. A ONE-TIME STEP: on the slowed way in, two documents and about 15 MB of heap are added at the second fight and at the first fight
   after the towns, none at the fourth or in any town (15 17 | 17 x5 | 19 19 | 19 x5); at 1x one step at the second fight then flat over
   six fights and four towns. Whether it recurs over a longer slowed walk is unmeasured.
3. The painter's tile cache keeps its own 28 MB, but a tile it lets go keeps its pixels until the browser collects it (the moment's
   count read 38 MB of tiles at the eighth fight): emptying a let-go tile is the painter's root (WORLD), once nothing else draws it.
4. TWENTY FIGHTS HOLD MEMORY FLAT still carries its own copy of the loop: it should walk tools/bohemia_his_path.js (rule 495(b)).
5. The alpha's path is not walked by the gate (rule 507(b) asks for both): the walker takes --alpha; not run this round.
