# CRISIS ONE: THE DOOR FROM BOHEMIA TO THE NATION GAME (VAMILY rule 612(c); rule 510; DESIGN ONLY, NOTHING BUILT)

For the coordinator. Part (d) of the job: the moment the one act (Bohemia, Battle Brothers) hands off to the nation game
(rule 510: Civilization V on a phone, 'exactly like five' first, the Terra map, the eight; rule 510(o): it starts in 2050,
after the crash). What the company has earned by then, how he chooses to cross, and what carries into the nation. Nothing
here is built; the one cheap thing worth building early is named in s7.

## 0. HIS WORDS (Paolo 12/12)
'I'm on day 250. I did two endgame crises and it was just so much fun, but this is around the time I would feel like OK, the
max benefits, before I enter Civilization 5 mode would be awesome.'
Read plainly: the crossing comes at the PEAK of the company, right after the crises, and it should feel like CASHING IN
everything he built ('the max benefits'), never like starting over.

## 1. BATTLE BROTHERS FIRST (rule 499(h)): HOW IT CLOSES A CAMPAIGN
From the library (reference/library/grok/wiki/PAGES_ALL.tar.gz):
- Every crisis ends with an OUTRO event at the top of the table: 'The war has ended. You can choose to retire or continue':
  'The company needs their commander!' or 'It's time to retire from mercenary life. (End Campaign)' (bb_all/0391, 0916, 2062).
  The choice is offered at the high point, never forced, and only then.
- RETIREMENT (bb_all/1692_Retirement): five endings. Lessons Learned (lost), Early Retirement (before Make Nobles Aware),
  Bitter End (renown 1,100+), LEAVING A MARK (one crisis ended), LEAVING A LEGACY (renown 6,000+ AND two crises ended). Only in
  the last two 'the company carries on after the captain has left' and the men 'have a promising future'.
- THE SCORE: + item value x 0.002, + 25 a named item, + 100 a legendary one, + (renown - 100) x 0.25, x 1.25 for every crisis
  ended, / the days it took, x 10. Battle Brothers itself measures 'how far you got' by what you hold, your name, the crises,
  and how fast.
His day 250 with two crises ended is LEAVING A LEGACY exactly. That is the moment the door should feel biggest.

## 2. THE NATION SIDE (Civilization V, how it plays; Grok's round five pages on main: GROK_ASK_44 to 57, 48, 49, OWN_TRANSFER)
- A Civilization V game can start in a later era (its advanced setup's starting era): a later start hands the player more
  cities' worth of settlers and workers, the earlier eras' techs, gold and policies (recall; the Grok pages confirm the menu,
  the exact grants are its wiki's, to be read before the build). Rule 510(o)'s 2050 start IS a late-era start: the eight rebuild
  from the crash. So 'the max benefits' has a real slot to go into: the size of the late-era start.
- Social policy trees (Tradition, Liberty, Honor, Piety, Patronage, Commerce, Rationalism, Aesthetics, Exploration) and the
  three ideologies (Freedom, Order, Autocracy) are how Civilization V says a nation's government and society (GROK_ASK_48).
- CITY-STATES (maritime, mercantile, militaristic, cultured, religious) with influence you earn or lose (GROK_ASK_49 victories
  and city-states page).
- GREAT PEOPLE (general, engineer, merchant, scientist, artist, prophet) and GREAT WORKS and artifacts (GROK_ASK_51).
- GOLDEN AGES (GROK_ASK_51 happiness).

## 3. WHAT THE COMPANY HAS EARNED BY THEN (every one is a fact the game already counts, or will once the crisis ships)
| What | Where it lives now |
|---|---|
| His name, his face, his origin, the difficulty | LOOP.start, the portrait, BohemiaDifficulty |
| FOLLOWERS (renown) and its rank (16 ranks, records/target/bb/renown.json) | engine/bohemia_renown.js |
| The crises ended, each: which, how long, by him or the world, the side he took, who won, towns turned | engine/bohemia_crisis.js history (this round) |
| Every town's bar (who loves him, who shoots on sight) | relations (BohemiaJobPay.board, the camp book's bars) |
| His home base and what stands in it, the bosses' trophies (rule 568) | engine/bohemia_homebases.js, HOME BASE TEN |
| The company: men, backgrounds, levels, perks, the dead | the hall's one company, the roster |
| Named and legendary pieces held | BohemiaCamp.heldNamed |
| Batteries banked | the purse |
| The deeds: jobs by kind, raids, razed places, people found and freed, beasts | the camp book (BohemiaCamp.facts) |
| The bosses killed and the verbs they handed him | engine/bohemia_bosses + his map |
| Days played | the day loop |

## 4. HOW HE CROSSES (the door, minute by minute)
- THE DOOR OPENS AT THE FIRST CRISIS'S END (rule 85's spirit, 'you can't even flip until it's unlocked in the first endgame
  crisis', carried into the one act: the flip is dead, the door to the nation is its heir). Before that there is no door at all.
- AT EVERY CRISIS'S OUTRO (Battle Brothers' own moment): after 'It's over...' his best man's face, two answers on the glass,
  the second votes' rules (nothing forced, never in the first minute, never in a fight):
  'THE COMPANY NEEDS ITS BOSS' (keep playing) or 'BUILD SOMETHING THAT LASTS' (cross). Draft words.
- ANY TIME AFTER, from the phone (one quiet line on the phone's FEED page, never a button on the glass): the same door.
- CROSSING IS THE END OF THIS COMPANY (Battle Brothers' retirement: 'End Campaign'). The Bohemia save is sealed as a LEGACY
  (the profile, s5); the nation game opens on the Terra map in 2050. He can start a new company any time and found another
  nation from it. Default under realism first (you found a nation once; a founder does not go back to being a sellsword), his to
  correct with one word.
- THE EPILOGUE before the map: Battle Brothers' ending text in our way, a few lines from the best man's mouth about what became
  of the men (the veterans, the dead, the towns), morbid realistic (rule 526), and the legacy's size in words, never a number:
  A NAME IN THE VALLEY / A MARK ON THE VALLEY / A LEGACY (the three good endings, s1).

## 5. WHAT CARRIES INTO THE NATION (the conversion; how it plays is Civilization V's, the mapping is ours)
| From Bohemia | Into the nation | Why (real) |
|---|---|---|
| The legacy's size: the crises ended (x 1.25 each, Battle Brothers' own multiplier), FOLLOWERS, named and legendary pieces | THE START'S SIZE: how many cities' worth of settlers and workers, how many of the earlier eras' techs, the gold | 'the max benefits': Battle Brothers' score already ranks a company this way |
| HIM: name, face, origin | THE LEADER of the nation (his portrait leads the diplomacy screen) | the founder leads |
| His veterans (alive, by background and level) | the first GREAT PEOPLE: a soldier a Great General, a mechanic an Engineer, a trader a Merchant, a preacher a Prophet, a medic a Scientist | real nations were founded by the men who survived the war |
| The dead of the company | a memorial in the capital (a Great Work: the names) | morbid realistic, never a lecture |
| His home base and what he built there (rule 568) | THE CAPITAL and its first buildings (the clinic a hospital, the armory barracks, the garden a granary, the bosses' trophies its museum) | the place he built is the place the nation grows from |
| The valley's houses and their bars with him | the CITY-STATES around his capital, their influence his bars: the Caravans mercantile, the Remnants militaristic, the Church religious, the Colorful cultured, the Trades maritime (a draft mapping, FACTIONS' to fix); a house he took towns from starts hostile | Civilization V's city-states are exactly 'the factions around you that like you or not' |
| THE CRISES and how he ended them | the GOVERNMENT (rule 510(d)): a war he won for a side by taking towns leans AUTOCRACY / Honor; sieges he broke and towns he saved lean FREEDOM / Liberty; the people he fed, housed and freed (his home base's people, rule 568) lean ORDER / Tradition; trade and banked batteries lean Commerce | GROK_ASK_48's three ways, made sharper by the crisis's one real choice: did he take towns or save them |
| Each crisis ended | a GOLDEN AGE's turns at the start (two crises: the nation opens in a golden age) | Battle Brothers' crisis multiplier, said Civilization V's way |
| Batteries banked | starting gold | the money is the money |
| Named and legendary pieces | GREAT WORKS / artifacts in the capital | Civilization V's archaeology turns relics into great works |
| What does NOT carry | hit points, gear numbers, levels as numbers, the fight's perks | a nation game does not fight with them; the men carry as people, not as stats |
- WHERE: Bohemia is the Las Vegas of the eight (510(f)); his nation is America with Vegas as its capital, until he answers
  510(f)'s open fork (Vegas alone, each of the eight its own city, or one city of all eight).
- ACTS TWO AND THREE'S WORK FOLDS IN HERE (510(a)): the heirs and the generations become the nation's later leaders and great
  people across its eras; the dynasty is the nation's ruling family.

## 6. WHAT MAKES IT FEEL LIKE 'THE MAX BENEFITS' (the bar)
- He SEES the trade before he makes it: the door shows, in words, what his company becomes (his men as named founders, his base
  as the capital, the houses as the city-states, 'the nation opens in a golden age'). Never a spreadsheet.
- More is always better and never a trap: a third crisis is still worth waiting for (x 1.25 again), and the door never closes.
- The men are the payoff: seeing his own veterans' faces as the nation's generals and engineers is the moment.

## 7. ROUTED AND WHAT TO BUILD FIRST (when the coordinator opens it; this lane built none of it)
- CHEAP AND SAFE NOW: THE LEGACY PROFILE as a data file a Bohemia save can write (every fact in s3, one JSON, versioned), and
  its reader, with no nation game behind it yet. Everything in s3 already exists; the crisis's history ships this round.
- THE DOOR at the crisis's outro (slices/bohemia_crisis.js 'outro' is the hook): built only when the nation game has a first
  screen to open; until then the outro says only 'It's over' and the company goes on.
- NATION (research, Grok round five): the exact late-era start grants from the Civilization V wiki; the city-state types; the
  great people's kinds; then the conversion table's numbers.
- FACTIONS: the houses-to-city-states mapping. DYNASTY: the heirs as the nation's later leaders. PORTRAIT: his face as the leader.
- Sources: s1 (Battle Brothers wiki, the library), s2 (Grok's Civilization V pages on main), rule 510 and its record
  records/BOHEMIA_PAOLO_ONE_ACT_AND_CIVILIZATION_FIVE_12_4_26.md, the crisis research
  records/BOHEMIA_CRISIS_ONE_THE_RESEARCH_FIRST_12_12_26.md.
