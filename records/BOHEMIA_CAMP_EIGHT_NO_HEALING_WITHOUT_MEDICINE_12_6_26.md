# CAMP EIGHT: NO HEALING WITHOUT MEDICINE, AND THE TOP BAR WARNS HIM (12/6/26)

VAMILY rule 564 (Paolo 12/6, the last note of his long playtest): 'the medical shit that I buy... actually literally mean nothing...
I'm in a camp, I'm healing up, and I'm not seeing my medical supplies go down at all. It's not tied to anything... My people, anyone
cannot heal unless they have medical supplies in their inventory that it drains and takes from, bro.' And (c): 'you need to do a
better job at that top UI when I'm in the map screen... it has to alert you, or it's in the red, maybe you'll know how your last 3
days have been, and you'll do some math'. Rule 556: research first, this page, then the build; the build commits cite it.

## 1. MEASURED FIRST (rule 564(b), main 1b34515c7): HE WAS RIGHT, NOTHING EVER SPENT MEDICINE

Every place a man of his heals, and what it spent:

| where | file | what heals | what it spent |
|---|---|---|---|
| the map's clock (the road, and the camp: the same clock an hour a beat) | engine/bohemia_condition.js elapse(), called by BOHEMIA_CITY_WORLD.html advance() | hit points (5 an hour, 10 camped, +5 the cook); a fresh wound's days | TAPE for armour; **no medicine** |
| the clinic (Battle Brothers' temple) | BOHEMIA_SETTLEMENT_SCREEN.html clinic, BohemiaCondition.treat | a fresh wound's days halved | batteries |
| THE COOK's verb (a boss's) | slices/bohemia_bosses.js condHeal | 8 hours of blood, written straight into the store | **nothing** |
| THE PURIFY verb | bohemia_bosses.js condWounds | every wound 2 days sooner | **nothing** |
| THE TREAT verb ('his bag') | bohemia_bosses.js treatAll | all blood back, every wound halved | **nothing** |
| THE FIX verb | bohemia_bosses.js fixTooth | the worst wound closed | **nothing** |
| the crew screen's own wound clock | BOHEMIA_ROSTER_SCREEN.html healToToday | a second countdown of the same days (the condition overwrites it after) | nothing |
| in a fight | BOHEMIA_FIGHT.html | only beasts regenerate or feed; his men never heal in a fight | - |

The medicine count (bohemia.supplies.v1 `meds`: the origin's 10/20/30, the stall's dose for one battery) was read by the bar and
nothing else. engine/bohemia_stash.js has Battle Brothers' 'one a day per injury' as a function, and it is node-only: no page loads it.
Four of the six heal paths wrote the condition store with their own copy of the healing (rule 495(b): one thing, one place).

## 2. BATTLE BROTHERS FIRST (rule 499(h))

- bb_all/1253_Medical Supplies: 'One point of Medical Supplies is required each day for every injury to improve and ultimately heal.
  Lost hitpoints heal on their own. Running out of Medical Supplies will leave your men unable to recover from Temporary Injuries.'
  Worth 200 crowns for a stack of 20 (ours: a dose is one battery, stall_prices.json). Carry 100 (150 on Beginner).
- bb_all/0160_Attributes: hit points come back 1 an hour on the march, 2 camped (ours x5, condition.json, TUNING's measured clock).
- The Surgeon: every injury one day shorter (ours already: surgeon_injury_days).
- The temple treats an injury for crowns, its own medicine, never the company's.
- The map's top bar (reference/library/battle_brothers/01_WORLDMAP.md, 10_UI_AND_FEEL.md): crowns, FOOD AS DAYS, tools, medicine,
  ammo; only food is said in days.

What makes it great in Battle Brothers: medicine is the hidden cost of a hard fight. You win, and three men carry injuries that eat a
point a day each for a week; a run of hard contracts drains the stack and the next town's market matters. What makes bad versions bad
(games where a potion is a button): the cost is paid once, at the moment of drinking, so the player never feels the week.

HIS RULING GOES FURTHER AND WINS (564(a)): in Bohemia the hit points cost medicine too, not only injuries.

## 3. THE REAL WORLD

- A soldier's first-aid kit holds one or two dressings; a medic's bag holds about twenty: a dressing per wound, changed daily, plus a
  course of antibiotics (seven to ten days) for a wound that can turn. Untreated, a deep wound does not close; it festers. So: a
  wound's every day of healing costs a dose, and a beaten man needs several dressings, more blood lost, more dressings.
- Armies count supply in DAYS OF SUPPLY (the logistics status report): what is on hand divided by the daily consumption, the 'burn
  rate', averaged over the last few days because one day lies. Green, amber, red by days on hand; three days is the classic line
  where a unit starts asking for resupply. This is exactly his (c): 'how your last 3 days have been... do some math'.

## 4. THE COOKED DESIGN (what he will see, hear and do)

THE ONE DOOR (rule 495): engine/bohemia_condition.js is the only place a man heals, and every heal draws doses from the company's
`meds` count (bohemia.supplies.v1), the way armour already draws tape:
- **A dose heals 20 hit points** (`hp_per_dose`, condition.json, the one table TUNING reads). A man beaten to one hit point (the median
  57) costs 3 doses; a won fight that leaves the company 100 hit points down costs 5.
- **A fresh wound costs one dose a day it heals** (`wound_dose_per_day` 1): Battle Brothers' own floor. A struck-down man's 6 to 8
  days cost 6 to 8 doses on top of his blood.
- Healing runs in hours, so the doses are drawn as they are earned (a debt counted in fractions, a whole dose taken off the count each
  time one is used up), the tape's own way: every hour of healing drains the count, he watches it fall in camp.
- **SHORT**: what the bag holds is shared out evenly; every man heals the same share of his hour. **AT ZERO NOBODY HEALS**: no hit
  point, no wound day. The cook still makes them faster per hour (same doses per hit point); the surgeon still takes a day off a wound
  (one dose less).
- THE CLINIC stays the doctor's own shelf, paid in batteries (Battle Brothers' temple); she says so: 'My medicine, not yours.' What
  is left of the wound after her still heals on his doses.
- THE FOUR BOSS VERBS (COOK, PURIFY, TREAT, FIX) heal through the same door: what they heal they pay for in doses; with none, the
  company's post says 'No medicine. Nobody heals.' (not 'nobody was hurt').
- THE CREW SCREEN reads the one clock (the condition) for a man it knows; its own countdown only runs for a man the condition never
  saw (a screen opened alone), so it can never say a wound closed when the condition says it did not.
- THE CAMP: while men are hurt and the bag is empty, the camp's clock STOPS (no food eaten for nothing, no hours burned), and one of
  his men says it at the top of the camp with his face: 'Bag's empty, jefe. Nobody heals till we buy meds.' Same for tape and broken
  armour. A stall is the way out; the camp stands until he leaves.

THE TOP BAR (564(c)): engine/bohemia_burn.js is the one ledger of what the company USED (never what it sold or bought): the night's
food, the night's batteries (the bill and the wages), the camp's doses and tape, the rounds the last fight fired. Each supply on the
map's bar (BATTERIES, FOOD, TAPE, MEDS, ROUNDS) carries a small second number, the DAYS it lasts at the last three game days' burn
(used in the window over the hours of the window, times 24; a game younger than three days counts the hours it has). The batteries'
days are the bill's own nights (the bill knows tonight's exact cost, better than history). A supply nobody used in three days shows
its count and no days. UNDER 3 DAYS: the chip goes red and pulses (a slow beat, 120 BPM's half, never a flash). AT ZERO: the chip says
what stops, in his words: MEDS 'NOBODY HEALS', TAPE 'NO REPAIRS', ROUNDS 'GUNS DRY', FOOD 'BUYING FOOD' (the bill pays in batteries),
BATTERIES 'NOBODY PAID'. The numbers are on the bar itself, not behind a hold: 564 is newer than 151(a)'s hold and asks for it on the
glass. Nothing under the phone (rule 542): the bar is the top; the phone keeps the bottom corner.

## 5. NUMBERS, SIZED (rule 564(b): 'a hard week really eats a kit')

Our clock fights about 5 times a day (TUNING 10/26: a 4.6-hour gap) and heals 5 times faster, so a 'week' in Battle Brothers' sense
is about 7 fights. A hard fight leaves about 100 hit points missing and one man struck down in two: 5 doses of blood plus half of 7
wound-days = about 8.5 doses. Seven hard fights: about 60 doses. The origins start with 30 (FULL), 20 (THIN), 10 (BARE): a hard week
eats the fullest kit twice; an easy week (2 doses a fight) is 14. At one battery a dose against a fight's pay of 26 to 90 batteries,
medicine is a tenth to a fifth of the pay of a hard fight: Battle Brothers' own share (a hard contract's medicine is about a tenth of
its crowns) leaning harder, because his ruling makes the blood cost too. TUNING owns both numbers in condition.json.

## ROUTED
- TUNING: hp_per_dose 20 and wound_dose_per_day 1 are in condition.json with their why; move them there, nowhere else.
- ECONOMY: the medicine carry cap (Battle Brothers' 100) is still not enforced anywhere; the stall's dose price stays one battery.
- BOSSES: your four healing verbs now call BohemiaCondition.cure(); the verbs' words for 'no medicine' are drafts.
- UI: the bar's days and the red pulse live in slices/bohemia_ui_materials.js hudParts (the one HUD), read from BohemiaBurn.

[bb Battle Brothers: one point of medicine a day for every injury, or it never heals; the top bar says food in days]
[analog horror: the medic's bag on the cart, unzipped, empty, and the men sitting round the fire not getting better]
