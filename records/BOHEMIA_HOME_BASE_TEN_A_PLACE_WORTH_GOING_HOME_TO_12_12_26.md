# HOME BASE TEN: A PLACE WORTH GOING HOME TO (12/12/26)
# VAMILY rule 611 (and 568, 566(b) for the upgrades' prices, 584(c) for the storehouse). Research first (rule 556), written before the
# first build commit. Paolo 12/12, his words: 'The settlement building is so ass, it does not make me wanna participate in it, and it's
# not fun. When the people are on screen they still have color on them, it's very awkward, instead of it being that night vision stuff:
# night vision at night, maybe regular vision during the day. Nothing about the settlement building makes me wanna stop playing the
# regular combat, job hunting, mercenary building game to just take a little relaxation break at my settlement. It's so dog shit, so
# maybe you should do some research on how to make that better: things that I can get upgraded over time.'

## 1. MEASURED FIRST (the demo, a new game, his place planted, phone upright, day 1 06:00)

- THE CAMERA IS ALWAYS NIGHT. Every picture of his place (records/target/home_settlement/plates_hi, near_hi, pieces_hi) was rendered
  once, under sodium and the infrared ring, and baked mono green. At 06:00, at noon, at 3 pm: the same night-vision footage.
- THE PEOPLE ARE IN COLOUR ON HIS PHONE, AND IT IS NOT A TASTE PROBLEM, IT IS A BUG. The screen tints every person (and every boss
  thing drawn as a picture) with the canvas `filter` property (hfLit, hfGraded in slices/BOHEMIA_SETTLEMENT_SCREEN.html: 'grayscale(.92)
  sepia(.28) hue-rotate(52deg)...'). Chrome honours it, so every screenshot a lane ever took showed green men. iPhone Safari does not:
  caniuse lists CanvasRenderingContext2D.filter as unsupported on iOS through 17.7 and 'disabled by default' from 18.0 to 26.3. On his
  phone the filter is ignored and the men are drawn in their full clothes over green footage. That is exactly 'they still have color on
  them'. Every lane's picture was true and his phone was true; the lie was the browser.
- NOTHING GROWS. 12 builds and 4 buildings of his own, each one of a kind, each standing the next day for 1 battery and 1 to 4 tape. No
  building has a second step. Once the yard stands it is the same yard on day 300.
- NOTHING TO DO IN A VISIT BUT BUILD. A visit is: tap a lot, buy, leave. TRAIN, PRESS, GRIND and WATCH exist on four sheets; nothing
  calls him home, nothing waits for him there, nothing he did on the road shows up there.
- A BOSS'S HOARD NEVER GOES HOME (rule 568, measured by BOSSES SIX's handoff and again here): slices/bohemia_bosses.js lairFell credits
  the purse on the spot. Nothing of the hoard is at his place.
- PRICES: a whole building for 1 battery (rule 566(a)'s complaint), against a company that holds 564 to 648 batteries by day 12 (his
  own top bar) and pays 2 a man a night (nightly_bill.json). The camp's cart already climbs 100, 200, 350 (engine/bohemia_camp.js CART).

## 2. WHAT THE BEST DID, IN THE DEPARTMENTS HE NAMED

STARDEW VALLEY (named for the FEEL, rule 133, and for YOUR OWN SETTLEMENT THAT CHANGES BECAUSE OF YOU, rule 343; nothing of its farming,
art or calendar). What makes going home to the farm pull, from the design write-ups (PC Gamer, the MDA reading, the psychology pieces):
1. Something is WAITING for you. The crops grew while you were in the mine; the shipping bin paid out overnight. You go home because
   the place did work without you and it is yours to collect. (The pull is the harvest, not the chore.)
2. You SEE the change. The farmhouse grows a kitchen, then a nursery, then a cellar; Robin's upgrades take a few days and then the house
   is visibly bigger. Waiting days for it is part of it: you leave, you come back, it is done.
3. Small RITUALS you set yourself: water, collect, pet, ship. Each is a tap, each pays a little, together they make two calm minutes.
4. PEOPLE notice. The town reacts to what you built and did; the place has a memory.
5. A CALM SOUND and low pressure: nothing at home can kill you; the music drops.
The criticism worth keeping (the Melbourne and Springer papers, NPR's 'chore simulator'): when the ritual becomes a duty, it is a chore.
So nothing at home is ever lost for not going home; going home only ever pays.

POCKET CITY 2 (named only as a CHECKLIST OF BUILDING KINDS, rule 409). His place against its eight groups: water (tank, pump, main,
purifier) yes; power (solar) yes; services (the roof's clinic, the lookout) yes; education (the yard) yes; resources (garden, field,
forge, grinder) yes; financial (the stall) yes; TRANSPORT none; RECREATION none. The two holes go to the next round (section 6).

BATTLE BROTHERS (the campaign layer, rule 499(h)) HAS NO HOME. What it has instead is the RETINUE (Blazing Deserts, the library's
reference/library/grok/wiki/CORE_WIKITEXT.md 'Retinue'): non-combat followers who sit at the campfire and each give one passive edge on
the road (the Drill Sergeant: more experience; the Blacksmith: gear mended; the Scout and the Lookout: you see further; the Quartermaster:
more carried; the Surgeon: the wounded live and heal; the Recruiter: better men to hire), bought with crowns once renown opens a slot
(Recognized 250 one slot ... Fabled 3350 five); and the CART, upgraded donkey, cart, wagon, big wagon, each more stash. What makes it
good: every purchase is felt on the road the next fight. What it lacks, and what ours adds: you never SEE them. They are icons round a
fire. OUR VERSION puts the retinue's edges in a place he owns, on the ground, under his camera, and lets each one GROW in steps he pays
for and waits for: the Drill Sergeant is his yard, and he watches it get bigger.

VALHEIM (named for the world's shape and PROGRESSION): its workbench gains add-ons one at a time, each a thing standing beside it that
raises what the bench can make. Progression you can walk round. The same shape as a rank you can see.

THE REAL WORLD (morbid realistic, rule 526). A homestead in a collapse grows by the same few steps everywhere (FEMA's and the extension
services' long-term-storage guides, the Las Vegas valley's own ranch lots): a shed becomes a dry store, then a locked depot with shelving
(the first thing a household loses is what it cannot keep dry and guarded); a sick bed under a roof becomes a sick room with a lamp and
clean water, then a ward with a door that shuts; a scrap fire becomes a forge with a hood and an anvil; a ladder on a roof becomes a
tower with a light. Every step costs real money and days of work, and you see it go up.

THE ONE FINDING THAT PROVES US WRONG: every lane before this one checked the people's colour on Chrome, where the canvas filter works.
His phone never ran that filter. A look that depends on a browser feature the phone lacks is not a look, it is a hope. The fix is to do
the tint in the pixels ourselves, once per picture, the way the pipeline already bakes the footage.

## 3. WHAT MAKES A TWO-MINUTE VISIT SATISFYING (the bar this round builds to)

1. Something waits for him (a boss's hoard; a building finished while he was away).
2. He sees it changed (a rank standing on the camera that was not there).
3. He has two or three one-tap things to do (take the hoard, drop off the junk, start the next rank, TRAIN, PRESS).
4. Every one pays on the road (more XP, more rounds per tape, seeing further, more carried, cheaper healing).
5. The people there say what he did.
6. It looks like the world: night vision at night, a sunlit tape in the day, the people in the same grade.
And never a chore: nothing rots for staying away.

## 4. THE COOKED DESIGN (what he sees, hears and does)

A. THE LOOK.
- Day (06:00 to 18:00 on the game's clock, the screen's own `view.night`): the same one camera rendered UNDER THE SUN: the valley's
  afternoon, a pale sky, the shadows short; baked through the same tape at the source, in colour (the starred feeds' scene A: the luma
  soft across, the colour smeared right and washed to 0.8, warm, 32 levels, the PS1 size's dither). New folders plates_hi_day,
  near_hi_day, pieces_hi_day, the manifest's hi.day. Night keeps the IR footage exactly as it is.
- People and every drawn thing: by night, the whole composed footage goes through one mono infrared pass in the pixels (no browser
  filter), so nothing on it can carry colour; by day, each person is put through the same tape grade as the day pictures, in the pixels,
  once per size. Safari draws what Chrome draws.
- The camera's text says IR by night, as a real camera's does.

B. THE RANKS (Battle Brothers' retinue on his ground). Five of his things grow in three ranks. Rank I is the thing as built. Rank II and
III each cost batteries (never under 100: rule 566(b)'s floor) and take days to go up; while it goes up the building wears the site's
tape on the camera; it stands when he comes back.
| thing | edge on the road (BB's follower) | I | II (cost, days) | III (cost, days) |
|---|---|---|---|---|
| TRAINING YARD | Drill Sergeant: XP for the next fights | +35%, 3 fights | +50%, 4 fights (150, 2) | +75%, 5 fights (400, 4) |
| FORGE | Blacksmith: rounds from tape | 2 tape -> 6 | 2 tape -> 9 (120, 2) | 2 tape -> 12 (350, 3) |
| LOOKOUT | Scout: who is coming | 10 blocks | 16 blocks (100, 2) | 24 blocks (300, 3) |
| SHED -> STOREHOUSE | Quartermaster and the cart: room | holds 12 | holds 30 (150, 2) | holds 72 (450, 4) |
| ROOF -> SICK BAY | Surgeon: the wounded heal | clinic price x1 | x0.6 (200, 2) | x0.3 (500, 4) |
Prices: a rank II is about a quarter of what he holds on day 12, a rank III about what a good week earns: it hurts a little and pays
back over weeks (rule 566(b)). Every number lives in records/target/bb/home_base.json `ranks`, TUNING's to change, with its feel line.
What he SEES: rank II hangs a work lamp on a pole and stacks crates by the building; rank III adds a second lamp and a pennant on a
mast. At night the lamps bloom white in the IR; by day they are dark heads on grey poles. The camera's bracket says the rank (YARD II).

C. THE STOREHOUSE (rule 584(c), the mechanic it rests on). The shed holds what the crew drops there. On its sheet: DROP IT OFF (one tap:
everything in the company's stash he is not wearing goes in, as much as fits) and TAKE per item. What is in the storehouse is safe at
home and frees the road's stash. Its room is its rank.

D. THE HOARD GOES HOME (rule 568). A boss's hoard, when he has a place, does not go to the purse on the spot: it waits at his gate, a
crate on the camera with the boss's name on the bracket, until he goes home and takes it (one tap, the purse). With no place yet it is
paid as before (there is nothing to land in).

E. THE VISIT. On arrival his best man says the one thing worth saying, in this order: a hoard waiting ('THE TOOTH's hoard is at the
gate.' TAKE IT); a rank finished while he was away ('The yard's bigger now.'); stash to drop off ('Drop the junk in the shed.' DROP IT
OFF); a rank he can afford ('The forge could go to II. 120.'); else the old lines. The people who live there tell it after: the story
keeps 'made the yard bigger on day 12', said in their mouths (rule 412).

## 5. A GATE

gates/home_base_ten_a_place_worth_going_home_to_gate.js: the ranks data (five things, three ranks, costs never under 100, days >= 1,
every number with a feel line); the engine's rank rules (pay, wait, stand; no skipping; no rank while one goes up); the storehouse (drop,
room, take back); the hoard (to the place when planted, to the purse when not); the live screen by day and by night: the day footage
drawn by day and the IR by night, no person pixel with colour at night, a person by day graded (not raw), no canvas `filter` left on
the home footage's people; a rank bought on the screen taped, then standing with its lamp drawn.

## 6. ROUTED / NEXT

- RECRUITS at home (Battle Brothers' Recruiter): a man at his gate asking for work each few days, the lookout's rank deciding how good:
  the next round of HOME BASE.
- Pocket City 2's two holes at his place: TRANSPORT (a motor pool: the camp's cart parked at home) and RECREATION (a fire pit with
  chairs where his men sit when he is home: the calm sound): next.
- Rule 566's prices for the BUILDS (1 battery each) are still under the floor; the ranks are priced right this round, the builds next.
- Other screens that tint with the canvas filter fail the same way on his phone: a sweep for `.filter =` on canvases goes to UI SIXTEEN.

Sources: PC Gamer 'Why Stardew Valley needs to be discovered, not beaten'; PopSci 'The psychology of why video game farming is so
satisfying'; Medium 'The Harmonious MDA of Stardew Valley'; NPR 2025 on Stardew's legacy; Game Developer 'An examination of the home
base game system'; caniuse 'CanvasRenderingContext2D API: filter' and WebKit bug 198416; Battle Brothers dev blogs #127 and #128 (the
Retinue) and the library's CORE_WIKITEXT 'Retinue' page.

## 7. BUILT (the same round; the gate's numbers on the demo, a phone held upright)

- THE LOOK. Day: the one camera rendered again under the sun (tools/bohemia_home_settlement_pipeline_11_3_26.py, BOHEMIA_HOME_DAY=1:
  the rig's own sun and sky fill, a camera-only desert sky, the sodium heads dark, no IR ring, no haze glow), baked with the new look
  'day' (the feeds' colour tape, scene A, plus a faint interlace) into plates_hi_day/, near_hi_day/, pieces_hi_day/ and the manifest's
  hi.day. The screen picks day or night from the MAP'S OWN CLOCK (isNight; a town's open message carries the minute only), so dusk turns
  his camera to infrared while he watches; the camera's text says IR by night and has a black edge all round so it reads on a sunlit sky.
- THE PEOPLE. hfLit and hfGraded tint in the pixels (hfGradePx), never the canvas filter. Measured: where the people stand, 0 of 2,389
  pixels carry colour the infrared cannot; with the tint switched off (as his phone drew them before), 358 of 2,408 do. A whole-frame
  infrared pass was tried and measured at 37 ms a frame on the gate's phone profile, six frames a second: dropped, the tint is made where
  the colour comes in.
- THE RANKS: engine/bohemia_home.js rank* (pure), records/target/bb/home_base.json ranks (every number with its feel line), the map's
  __HIS_PLACE_GROWS__ (BohemiaHomeMap.rank, rankUp, rankSeen, rankEff), the yard's TRAIN reads its rank (mult, fights), the forge's PRESS
  its rounds, the lookout's WATCH its reach, the clinic at his place its heal price (clinicPrice and the doctor's patch). On the screen a
  row on the yard's, forge's and lookout's sheets and on the shed's and roof's shop sheets (MEND, HEAL): MAKE IT <next>, its batteries,
  days and what it does; GOING UP and the days left; AS BIG AS IT GETS. On the camera: rank II a work lamp and crates, rank III a second
  lamp and a pennant, a small plate II / III under the lamp; going up, the site's tape round its plot.
- THE MONEY'S ONE WRITER: measured, while his place's screen is open every action it posts carries its battery count and the map takes
  it (loopSettleBats), so a debit on the map's side was undone by the screen's next word. The rank is paid on the screen's purse, the
  map only records it; the glass's TAKE IT asks the screen to take the hoard in.
- THE STOREHOUSE (584(c)): the shed's shop sheet carries DROP IT OFF (the stash in, meat and a dog stay on the road, as many as its rank
  holds: 12, 30, 72) and a TAKE row per kind held. The glass's DROP IT OFF asks the screen (the stash's one writer while open).
- THE HOARD (568): bohemia_bosses.js lairFell hands a boss's hoard (790 to 1,150 batteries, THE PLATE to THE COLD) to his gate when he has
  a place; the card says 'AT YOUR PLACE'; battery crates and a sign with the boss's name stand by his gate until he takes it.
- THE VISIT: engine visit() through the glass (slices/bohemia_your_place.js): the hoard (TAKE IT), a rank that finished ('Look. THE
  DEPOT. It's done.'), four or more things to drop (DROP IT OFF), a rank he can afford; the people tell 'made it THE DRILL GROUND on day
  N' from the place's story.
- EVERY BOSS'S REWARD, WHERE IT LANDS NOW (568(c), measured from records/target/bb/boss_act_one.json and the handoffs): THE POT, THE TAP,
  THE FILTER: their verbs stand at his place as the kitchen, the main, the purifier (rule 343(b)); THE CLIMB's people move in
  (BohemiaHomeMap.give); THE SOIL, THE SEED, THE VAT, THE COLD, THE CISTERN, THE SMITH earn his place's field, seed store, vat, cold room,
  pump, forge (rule 497); the hoards of THE PLATE to THE COLD (14 bosses) now wait at his gate. No boss's reward is a map effect.
