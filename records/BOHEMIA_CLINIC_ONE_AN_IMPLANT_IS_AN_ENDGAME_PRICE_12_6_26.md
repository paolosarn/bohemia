# AN IMPLANT IS AN ENDGAME PRICE, AND THE DOCTOR'S SHELF SAYS WHAT EACH ONE DOES (CLINIC ONE, 12/6/26)

VAMILY rule 557 (Paolo 12/6, his screenshot records/paolo_screens/BOHEMIA_PAOLO_IMPLANTS_TOO_CHEAP_MENU_SUCKS_12_6_26.png:
'getting a successful surgery done is gonna be like some end game cost, like thousands of batteries most likely... but right off the
bat, you're allowing me to spend 140 and the menu sucks. It doesn't describe to me what happens in that implant... And that UI looks
like horse shit anyway.'). Rule 556: the research and the cooked design, written before the build; the build commit cites this page.
Rule 524 stands (on sale from day one at the better towns' clinics, money the only gate; 524(g) the risk: about 1 in 10, 15 days).

## 1. WHAT WAS WRONG (measured, his picture and the town screen at 390 x 844)
- Day 12, 564 batteries in his purse: the pacemaker 160, the ear 700, the arm 1,200, the knee 1,500. He could fit a part into a man on
  day 12 with a third of his purse. ECONOMY THREE priced each part at a REAL device's US price in median working days (34 to 2,045 days),
  at four AA a skilled day. That is what one skilled man earns; it is not what a part costs when nobody can make another one.
- The menu: five cream bars with a name and a price. A tap made the doctor say a 13-line paragraph (the part's medical description,
  the wake days, the odds), and the one perk line printed under the bar; the man list repeated the price on every man. Nothing said what
  changes in a fight with a number, nothing said what it costs to live with it, the sheet ran off the bottom of the phone.

## 2. THE REAL WORLD: A PART AND ITS SURGERY AGAINST A WAGE
- In a working economy (ECONOMY THREE, implants.json 'real'): a pacemaker fitted is about $8,200 to $11,100 (34 to 46 median US working
  days); a cochlear implant $30,000 to $51,000 (123 to 206); a powered arm $40,000 to $100,000 (82 to 412); a microprocessor knee
  $35,600 to $85,750 (206 to 494); the Argus II eye $150,000 to $497,000 (617 to 2,045).
- In a COLLAPSED one, which is ours: Venezuela after its currency died. Patients buy their own surgical supplies (90 percent of
  hospitals ask for them, Encuesta Nacional de Hospitales via Gazeta do Povo); 'those who need a pacemaker or a catheterization need at
  least 5,000 dollars for the operation' (press report found under 'marcapasos Venezuela precio', see sources); one family quoted a
  pacemaker at $4,000 (Change.org). A worker's whole income was the 'ingreso minimo integral', $130 a month from May 2024 and $160 in
  2025, almost all of it bonuses on a base wage of about $3.60 (Voz de America, El Comercio, Bloomberg Linea). So a pacemaker fitted
  cost 31 to 38 months of a worker's entire income: about three years. Pacemakers were reused out of the dead (La Patilla 2015).
- THE FINDING THAT PROVES US WRONG: priced the collapse's way, the cheapest part is not 34 working days, it is about 700 to 825 working
  days (31 to 38 months at 21.7 working days a month). At our four AA a skilled day that is 2,700 to 3,300 batteries. ECONOMY THREE's 160
  was a working-economy price in a game whose whole premise is that the economy stopped working.
- Why the spread between parts SHRINKS in a collapse: the sticker spread in a hospital is mostly R&D and the maker's margin; in a ruin
  every part is salvage that cannot be remade, and what you pay for is the same scarce things for all of them (a surgeon, power, a
  clean room, the drugs, a sealed box that is still good). So the dearer parts stay dearer but not 33 times dearer.

## 3. WHAT HIS COMPANY EARNS: DAY 12, 50, 100, IN OUR OWN NUMBERS
Instrument: tools/bohemia_clinic_one_the_earnings_curve.js (research, not a gate). Every pay is the engine's own sum
(engine/bohemia_job_pay.js sized() then offer(): the fight part paid for his company's men, x the shelves, x clout from renown.json
pay_mult 1 to 4.5 at 4,000 followers, held at job_pay.json most 2,500), on a real board job at the 75th percentile of its skull tier
(jb-hunt-goats 65, jb-road-clinic 117, jb-root-skims 174); followers from renown.json gains; the bill from nightly_bill.json (2 a man)
and backgrounds.json's median wage at ten crowns a battery, x1.1 a level. Assumed (said plainly): a start purse of 150 (the middle of
45 to 320), the roster 3 -> 6 -> 9 -> 12 -> 13 by days 1/12/20/30/50, 1.6 fights a job and a road fight every 4 days, shelves x1.1,
the spoils sold 15% of the pay, repairs and medicine 12%, a level every 9 days. THE ONE FREE NUMBER, the cadence, is calibrated on his
own screenshot: one job every 1.9 days puts day 12 at 488 followers and 570 batteries; his real day 12 was 514 and 564.

| day | men | followers | clout | a job pays | cash, buying nothing but men and the bill | net a day that week |
|---|---|---|---|---|---|---|
| 12 | 6 | 488 | x1.43 | 136 (one skull) | 570 (his: 564) | 46 |
| 25 | 9 | 1,162 | x2.02 | 366 (two skulls) | 2,048 | 151 |
| 50 | 13 | 2,695 | x3.36 | 1,096 (three skulls) | 11,162 | 519 |
| 75 | 13 | 4,408 | x4.5 | 1,515 | 27,674 | 821 |
| 100 | 13 | 6,254 | x4.5 | 1,515 | 46,220 | 814 |

A real company spends a large share of that on kit (the dearest full kit is about 3,000 a man: 690 + 1,500 + 800, the battery table's
sums), on men who die and on gear that breaks, so what he can SAVE is about half the column. Battle Brothers' own shape is the same:
the treadmill of upkeep early, the hard contracts and the famed gear late.

## 4. THE PRICES (records/target/bb/implants.json, the one table)
- THE FLOOR, 3,000: the cheapest part fitted is about three years of a skilled man's pay, the collapse's own number (2,700 to 3,300).
  At his day-12 pace (46 a day) that is 66 days of saving; with the kit he also buys it lands around day 40: a long save, as the rule asks.
- THE LADDER: each part keeps its real distance from the pacemaker, square-rooted (the collapse squeezes the spread, s2): the real
  ratios 1 : 4.1 : 6.2 : 8.8 : 33 become 1 : 2.0 : 2.5 : 3.0 : 5.8.

| part | was | real working days (US) | ratio | now |
|---|---|---|---|---|
| a salvaged pacemaker | 160 | 34 to 46 | 1 | 3,000 |
| a cochlear implant | 700 | 123 to 206 | 2.0 | 6,000 |
| a powered arm | 1,200 | 82 to 412 | 2.5 | 7,500 |
| a microprocessor knee | 1,500 | 206 to 494 | 3.0 | 9,000 |
| a camera eye | 4,000 | 617 to 2,045 | 5.8 | 17,500 |

- THE TOP OF THE GAME: the camera eye at 17,500 is the dearest thing anywhere (the dearest armour 1,500, a whole top kit about 3,000, the
  most one job ever pays 2,500: the eye is seven of the best jobs in the game). In the curve it is the money a company earns from about
  day 75 to day 100 with nothing else bought. Only a fortress's clinic carries it (implant_clinic.json, unchanged).
- Each part's price_range is the anchor's own spread (31 to 38 months: -10% / +10%) on its price. finder_share (10%) stands: a
  scavenger who pulls a pacemaker out of a dead man's house is paid 300 for it.
- Kept: who sells it (the clinic, 524(f)), where (implant_clinic.json), the odds and days (ours.json implant_fitting, TUNING's).

## 5. THE MENU: HOW THE BEST DID IT
- BATTLE BROTHERS FIRST (rule 499(h)). Its market is a grid of small item cells with the price under each, red when you cannot pay; a
  tap shows the item's card: its name, its numbers with icons, its worth. Its temple lists every wounded brother with his wound and the
  price to treat it. Our shops already copy the market (THEIR SHELF: 44 px cells, the strip under them; the hall a row a man). The
  clinic's parts should be the same shelf, not a list of bars.
- FINAL FANTASY X (the INTERFACE study, its department): the shop's item list on one side and, under it, ONE line that says what the
  item does, while the party's faces show who can use it. You never buy blind.
- FALLOUT 1 (the INTERFACE too): the character screen's card: tap a skill or a perk and a card on the side shows a picture, the name,
  and two or three plain sentences of what it does. The card is the menu's memory.
- WHAT MADE OURS BAD: a medical paragraph in the doctor's mouth instead of the game's numbers; the price repeated on every man; the
  sheet scrolled (rule 402: scrolling is illegal; a sheet that is not the screen's whole job stays under half the glass).

## 6. THE COOKED DESIGN: WHAT HE SEES, HEARS AND DOES
- 0 s: he taps the clinic at a town that carries parts. The doctor's face and two short lines: 'Nobody is hurt, thank God. Look what
  came in sealed from before.' (Wounded men still come first, the clinic's own cards, unchanged.)
- THE DOCTOR'S SHELF: one row of sealed boxes, the shops' own cells (the same size, the same gold outline when picked, the price under
  each with the battery, RED when it is more than he holds, SOLD and dimmed when the delivery is gone). In each box a small pixel
  picture of the part (a pacer can on its lead, an ear coil, a hand, a knee joint, an eye behind a lens), drawn a pixel at a time,
  steel and dried blood. Under each, its short name.
- ONE TAP on a box lights it and fills THE PART'S CARD under the shelf, in place, nothing else moves (rules 249/250, the shops' way):
    the title and the price: 'SALVAGED PACEMAKER  3,000' and what he holds ('YOU HAVE 564: 2,436 SHORT' in red, or 'YOU HAVE 9,000');
    IN A FIGHT, the perk in plain English with the game's numbers: 'Struck down, he skips the death roll where he falls (it is 1 in 5).
      Win the fight and he lives. Lose it and he rolls then.'
    TO LIVE WITH: what he gives up or waits for: 'Works the day it goes in. Its battery lasts 10 to 15 years.' (the arm: 'Swapping
      weapons costs him 1 AP more. 14 days before it works.'; the ear: 'Your own ON ME cannot reach him either. 30 days before it
      works.'; the eye: 'Only at night, only their guns. 60 days before it works.'; the knee: '14 days before it works.')
    THE SURGERY: '1 in 10 goes wrong: an Infected Wound for 15 days (-25% hitpoints, -25% max fatigue). Never death. The part stays
      in, and I can halve the days.' (the part's own rows of the injury table, with their numbers)
  Every number is read from its table (ours.json, implant_perks.json, injuries.json, implants.json), never typed into a sentence.
- THEN THE MAN: WHO GETS IT, his company as small name plates three to a row (no price on them); one tap names the man in the doctor's
  mouth ('The pacemaker in Raul, 3,000 batteries. Tap him again and I start.'), a second pays and fits. A man who already carries it
  reads HAS ONE and is shut. When he cannot pay, no men are offered: the card says how short he is. THE ONE PICKER (rule 547): UI ELEVEN
  is building slices/bohemia_man_picker.js this round; it has not landed (measured on main 1b34515c7). Until it does, the rows are the
  sheet's own act buttons in the sheet's own three-across grid, and the moment it lands WHO GETS IT draws through it with places 1
  (UI ELEVEN's table names 'the doctor's patient' as its next screen); never a second picker.
- The sound: the shelf's own tap; the fitting the existing 'equip'. Words correct English (552), draft:true in implant_clinic.json.
- Nothing under the phone (542): the town screen is a full-screen layer over the map (z 60 over the phone's 50); the gate also checks
  that nothing covers the shelf or the card on the town screen itself (the element at each box's middle is the box).
- No scrolling (402): the sheet fits on a phone upright and a laptop; the gate measures it.

## 7. THE GATE (rule 557(d)): gates/an_implant_is_an_endgame_price_gate.js
P1 every part at or over implants.json floor (3,000, sourced to this page); P2 the ladder rises with the real ratios and the eye is the
dearest price the battery table knows (over the dearest armour, kit piece and the most one job pays); P3 the one battery table holds
them and its band an_implant says so. ON THE PAGE, a phone upright and a laptop: M1 a fortress clinic's shelf shows five boxes, each
with its picture and its price; M2 one tap on each: the card says IN A FIGHT with a number, TO LIVE WITH, THE SURGERY with 1 in 10 and
15 days, and the price; M3 nothing covers a box or the card, and the sheet does not scroll; M4 short of money, no man is offered and the
card says how short; with money, the men are offered and two taps fit. PLANT: a part at 160 (P1 red), a part with no fight line (M2 red).

[bb Battle Brothers' market: small cells, the price under each, red when he cannot pay, a tap for the card with the numbers; its temple
treats a wound for a price. Ours is the temple that also fits a part, on the market's shelf]
[analog horror: the boxes are sealed hospital stock, a supplier's sticker gone grey, a date in ballpoint on the tape; the doctor reads
it before he cuts]

Sources (light research, 12/6): La Patilla 2021 'En Venezuela los pacientes que requieren una cirugia necesitan mas de 1000 dolares';
Gazeta do Povo, '90% dos hospitais da Venezuela pedem para pacientes comprar insumos'; the 'marcapasos ... al menos 5 mil dolares'
press report and the Change.org 'cotizado en 4000$' petition (search 'marcapasos Venezuela precio'); Voz de America 2024 'Gobierno de
Venezuela fija ingreso minimo integral en 130 dolares mensuales'; El Comercio 2024; Bloomberg Linea on the 2025 $160 and 2026 $240;
La Patilla 2015 'Reutilizan marcapasos'; the US prices are ECONOMY THREE's (records/BOHEMIA_ECONOMY_THREE_THE_IMPLANT_IS_BLACK_MARKET_11_27_26.md).
