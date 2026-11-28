# HOME BASE 6 -- HIS PLACE IS EARNED (11/28/26): VAMILY rule 497, ask row 791

PAOLO 11/28: 'How are buildings in my settlement unlocked... are they tied to killing like the bosses around town... I definitely
don't want it [where] you just have all buildings unlocked at the very start of the game.'

## MEASURED BEFORE
- All twelve of his builds (wall, tank, shed, pump, garden, solar, stall, roof; the training yard, the forge, the lookout, the
  grinder) could go up from the first night for their tape, a battery and a day. Only three things came from bosses (THE POT's
  kitchen, THE TAP's main, THE FILTER's purifier), and those stand on back lots as prizes, not on the BUILD list.

## HOW IT WAS DONE (rule 497(d): the games he named, for this department only)
- VALHEIM (the world's shape and progression): a new recipe opens the moment you pick up its material (a piece of wood opens the
  workbench; Game8 'How to Unlock Recipes', Supercheats and TechRaptor's crafting guides: 'you unlock recipes by picking up the
  materials'); a boss's trophy opens the next tier (Eikthyr drops Hard Antler, the antler makes the pickaxe, the pickaxe opens
  copper and tin, the next tier: PC Gamer's progression guide). What we take: what he brings home opens what needs it, and a boss
  hands over what he ran.
- BATTLE BROTHERS (the campaign layer, the company): the retinue (Beasts & Exploration; GameBanshee's dev blogs #127 and #128):
  each follower joins the camp when the company meets his condition and pays his fee, and each does one job for the company (the
  blacksmith mends armour, the cook feeds, the scout speeds the road); the drill sergeant comes from a brother you retire after a
  bad wound. What we take: a person who joins opens the place he would run, and a man of ours let go comes home to drill the new ones.
- STARDEW VALLEY (your own place that changes because of you, rule 343): Robin's shop builds what you can pay for, but the big
  pieces of the farm come back by what you do in the valley (the greenhouse is restored by finishing the Community Center's pantry
  bundles, Stardew Valley Wiki 'Greenhouse', 'Bundles'); the plaque counts what is done. What we take: the progress is seen, a count
  of what is open on his own desk.

## THE RULING, BUILT (realism first)
- A FEW BASICS AT THE START (497(a)): the garden, the wall, the water tank, the shed: what a crew puts up on bare ground with tape and
  what it carries.
- EARNED, EACH ONE ANY OF ITS WAYS (497(b)), the table in records/target/bb/home_base.json 'unlocks' (a modder's table, words draft):

  | building | a boss beaten (the thing he ran) | a person who joins | what he did |
  |---|---|---|---|
  | pump | THE TAP, THE FILTER, THE CISTERN | | |
  | solar | THE CLIMB (the towers' panels), THE LOCKSMITH | | (two panels found: ready, nothing hands them yet) |
  | stall | | Memo the trader | 100 CLOUT, a caravan run |
  | roof | | | somebody comes to live there (four sheets of roofing found: ready, nothing hands them yet) |
  | training yard | | Darnell the drill sergeant | a man of his he let go lives there |
  | forge | THE SMITH, THE PLATE, THE MACHINIST | Walt the blacksmith | |
  | lookout | THE LENS, THE SURVEYOR | Earl the lookout | a patrol walked |
  | grinder | THE POT | Graciela the cook | a hunt done |

  The bosses are their verbs (slices/bohemia_bosses.js grant); the people are the camp's followers (retinue.json, BohemiaCamp.hired);
  the jobs are the board's own kinds (haul-caravan, hunt-kind: HOME BASE's seam in bohemia_job_kinds.js now keeps the job's kind on
  the deed it pins at his place); CLOUT is BohemiaRenown.
- EVERY LOCKED BUILDING SHOWN (497(c)): on the BUILD list it stands darkened with its way in bright gold ('BEAT THE SMITH', '100
  CLOUT', 'A VETERAN LIVES HERE'); a tap on it has the desk's face say the whole line ('No forge without somebody who knows metal.
  Beat THE SMITH, THE PLATE or THE MACHINIST, or take on Walt the blacksmith.'). Nothing goes up, nothing is spent. A locked building
  says how to earn it first, whatever plot is open (a different plot would not help).
- THE MAP REFUSES IT TOO: the map's build and pay calls say LOCKED (nothing reaches around the list).
- THE PROGRESS IS SEEN (497(e)): '4 OF 12 BUILDINGS OPEN' on his desk, and what he builds stands on the footage. Chains happen on
  their own: the forge brings its apprentice to live there, and somebody living there opens the roof (6 of 12).

## ONE TABLE OF THE WAYS IN
- ECONOMY FIVE priced the same ruling (records/target/bb/home_worth.json: the four basics, seven earned, each with one way, a line,
  a cost and a give). The ways in live in ONE place, home_base.json 'unlocks' (the coordinator's word: 'the unlock table is data
  (home_base.json)'); ECONOMY's reachable ways are folded in (THE CISTERN's pump, the patrol's lookout, the panels and the roofing).
  home_worth.json keeps what each costs and gives. Its gate's H7 (info) reads earned_by on the build rows and so says 0 of 7: the
  ways are in 'unlocks' (all 8 earned rows carry them); a note for ECONOMY is in handoffs/HOME_BASE.md.

## WHERE IT LIVES (rule 495)
- engine/bohemia_home.js: locks(facts) and isOpen (pure; the ways boss, lives_there, clout, job, hired, found).
- records/target/bb/home_base.json: 'unlocks' (the data, no code).
- slices/BOHEMIA_CITY_WORLD.html, inside the __HOME_BASE__ block: homeLockFacts (what he did: the bosses' verbs, who lives there,
  CLOUT, the jobs' kinds, the camp's followers), homeLocks; homePayGoods and homePlaceBuild refuse what is not earned; homeState
  hands the locks to his place; BohemiaHomeMap.locks / lockFacts.
- slices/BOHEMIA_SETTLEMENT_SCREEN.html: inside the BUILD list's own code (no new block, no hook): homeLock, homeEarned, the row's
  lock look and its tap; the plot-fit greying leaves a locked row alone.
- slices/bohemia_job_kinds.js: HOME BASE's seam (rule 453(3)) passes plays: job.plays.
- tools/bohemia_home_earned.js: for gates and cards that set up his place with his own buildings: earns them the way a player
  does (THE SMITH, THE LENS, a hunt; a man he let go) before building; the older gates and cards (HIS PLACE HIS WAY, ONCE EVERYWHERE,
  ONE CAMERA, SHARP AND WALKING, YOUR PLACE PLANTED, the staff on the phone) now earn before they build.

## PROOF (pre-push pass on the tree)
- HIS PLACE IS EARNED (new): data 4/0 (E1 the table, E2 the engine, P0 P1), the demo 9/0 upright and 9/0 sideways (D0 a new game opens
  the four, D1 the list greyed with each way and 4 OF 12, D2 a real tap on the FORGE: the face says how, nothing built, D3 the map
  says LOCKED, D4 THE SMITH beaten: forge open, 5 OF 12, a tap puts it up, D5 no page error; P2 P3 P4 planted).
- ONE CAMERA, AND IT BUILDS 23/0 (O4 amended: a building not earned reads its way first); HIS PLACE, HIS WAY 46/0; HIS PLACE, SHARP
  AND WALKING 13/0; ONCE, EVERYWHERE 12/0; YOUR PLACE IS EASY 43/0; THE STAFF PUSH A CART 21/0; YOUR PLACE, PLANTED 150/1 upright
  (D22 only, ask row 787, red on main; D13 amended: a building not earned is greyed by its lock and a tap says how).
- VOTE card home-base-his-place-is-earned-11-28: a clip, upright then sideways, a new game by real taps: the list, the tap on the
  forge, THE SMITH beaten, the forge open and up (tools/bohemia_home_base_earned_card_11_28_26.js --only <profile>, once each way).

## NOT DONE, NEXT
- 497(b) A MATERIAL FOUND: the engine reads 'found' (a material and a count) and the table carries ECONOMY FIVE's two (the solar's two
  panels, the roof's four sheets of roofing), but nothing in the game hands a material yet: the finds of a search are the six counts
  (food, meds, batteries, tape, rounds, water). When SCAVENGE or LOOT hands one, it counts with nothing more from this lane but the map
  reading it in homeLockFacts (f.found). The forge's 'an anvil AND a smith' needs an all-of way; today any one way opens it.
- 497(c) 'WITH ITS PICTURE' and 'THE MAP CAN POINT TO WHERE': the rows are words, no picture of the building yet (open rows have none
  either); a tap on a locked row could mark the boss's lair or the follower's town on the map (BOSSES' lairs, the camp's offers).
- STAFF 3: the camp's followers already open their places through BohemiaCamp; a hired worker at his place (STAFF 3's people) could
  open more (a medic a clinic) when his place has a clinic.

[bb Battle Brothers' retinue: a follower comes when the company has earned him, and he does one job; his place's buildings come the same way]
[analog horror: a greyed slab on the desk, BEAT THE SMITH stencilled across it in gold, and the forge plot empty on the night camera]
