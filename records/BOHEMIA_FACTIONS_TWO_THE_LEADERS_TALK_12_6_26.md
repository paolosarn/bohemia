# THE LEADERS TALK (FACTIONS TWO, 12/6/26) -- VAMILY rule 527

His words, 12/6: "you've made a bunch of characters, but I wanna see them really interact with each other more, like the
leaders of settlements interacting with each other... this could be something to do with one of the mini bosses, the pot,
the kitchen... I want the world to feel like it's interacting with each other too." With rule 526 (MORBID REALISTIC, LOCKED):
"a deal can be a debt of bodies, a marriage a hostage, a feast the famine's other side".

BUILD 12/6h - THE LEADERS TALK TO EACH OTHER. Gate THE LEADERS TALK (gates/the_leaders_talk_gate.js).

## 1. Measured before (rule 12)

- The thirteen towns on the map are the faction seats (ctBases: Anarchists, Blues, Caravans, Cartel, Church, Colorful,
  Homeless, Mob, Network, Reds, Remnants, Trades, Volunteers; Custom is his own). Their people stood alone:
  engine/bohemia_war.js says which banners are hostile and never changes; nothing any town did ever reached another town.
- The man at every town's board was "THE ELDER" with no name (slices/BOHEMIA_SETTLEMENT_SCREEN.html KEEPERS.board.name), his
  face a stand-in dealt from the place's people (stand()).
- The arrival card that would speak a line on entering is never opened by the map (no caller passes arrival: true), so the
  board is where a town's leader can talk.
- The phone's feed had no row for one town doing something to another (73 kinds, none of them leader to leader).
- The bar's free rumour read only raids and the dice (slices/bohemia_bar_news.js); no line carried one town's business to the
  next.

## 2. Battle Brothers first (rule 499(h)), from the wiki dump (reference/library/grok/wiki/PAGES_ALL.tar.gz, bb_all/)

- 0724 Factions and Relations: "Each noble house comes with a unique coat of arms, description and set of procedurally
  generated leaders"; houses "changed allegiance and fought and schemed against each other"; settlements "spawn caravans who
  trade goods with the other towns"; fortified settlements "spawn patrols, which secure the streets between the settlements".
- 1146 Late Game Crises: the War of the Noble Houses: they "take over rival settlements reducing those settlements
  supply/wealth"; "Sea travel routes between Noble Houses are severed during conflict".
- 1764 Settlement situations: a situation moves a town's prices, items and recruits, and "an indicator of which type of
  contract this settlement is likely to have available". The cards used, with their numbers: Well Supplied (2199), Safe Roads
  (1727), Preparing Feast (1603), Short on Food (1787), Mustering Troops (1328), Ambushed Trade Routes (0054), Disbanded
  Troops (0638).
- 1931 Tavern Rumors: one rumour free a visit; rumours reach 30 tiles of a 140 map.
- 1670 Relations: the nine bands, start 50, 0.25 a dawn toward 50 (our relations.json, read, never copied); Betrayal on a
  contract -100.
- 0389 Civilwar Hungry Hamlet: "The leader of a hamlet is begging for food."

What Battle Brothers does NOT do, and ours adds: its houses only go to war all at once (the crisis), its leaders never meet
on screen, and nothing they do to each other lands in a town you walk into. Ours: thirteen leaders, one a town, each with a
temper read off the faction graph's canon note, meeting two at a time about once a day, and every meeting leaves a mark.

## 3. What was built

ONE FILE A MODDER EDITS: records/target/bb/leaders.json (draft:true)
- seats: the thirteen, each a title (THE BOSS, THE COLONEL, EL PATRÓN, THE CONVOY BOSS, THE PASTOR, THE HANDLER, THE CHAIRMAN,
  THE SPEAKER, THE LOUDEST, THE HOST, THE KING HOBO (his canon's own name for the Homeless' leader), THE COORDINATOR, THE
  FOREMAN), the gang his face is dealt from, how often he acts, and a temper per act, each quoting the graph's note.
- standing: where two leaders start (the graph's own words: permanent-war 6, prey-tax 24, professional-respect 68, adjacent 64,
  hands-off 46, the rest 50 give or take 16); no_peace for the permanent war (the Remnants and the Cartel never shake); a
  marriage holds the pair at 35 or above.
- acts (nine): trade, envoy, marry (a hostage), feast (the famine's other side), debt_of_bodies (a debt paid in men), threaten
  (tribute), feud (the road cut, men on the wall), make_peace, betray (only across a tie: the deal, the bride or the work gang).
  Each: the bands it happens in, its standing change, how long it lasts, its cards, its shop, its road, its parties, its job.
- situations (eleven cards in the town screen's own shape): A CONVOY CAME IN, SAFE ROADS, A FEAST, SHORT ON FOOD, MEN SENT AWAY,
  MORE HANDS, PAYING TRIBUTE, MUSTERING, THE ROAD IS CUT, PEACE, BETRAYED; each a Battle Brothers card's numbers, quoted.
- mouth (what a leader says, as the one who did it or the one it was done to), gossip (what the bar and stall carry), shop_says,
  jobs.rows (three board offers for a betrayed town, kinds the map plays: recover-return, clear-crew, free), bosses.ties (EMPTY:
  BOSSES FOUR's).

THE ENGINE: engine/bohemia_leaders.js (28 KB, pure). The history is a function of the campaign's code and the day, walked a day
at a time from day 1, so the valley he comes back to went on without him and a reload is the same valley. web(), run(),
leader(), standing(), acts(), at(), mix(), parties(), roads(), jobs(), events(), ties(), bossFell().

THE MAP: slices/bohemia_leaders_live.js (8 KB), one script tag in BOHEMIA_CITY_WORLD.html; it loads the engine, the file and
the faces only once a game has started (never before NEW GAME, rule 512). Every two seconds it fires what happened since he
last heard (the last four at most) through the feed's one function, and the town's open message carries visit(name).

THE TOWN: BOHEMIA_SETTLEMENT_SCREEN.html __THE_LEADERS_TALK__: the board's keeper is the town's leader (the web's face and
name: "EFRAIN ZAMORA, THE LOUDEST"), and the first tap on the board each visit he says what he did lately, from his own
mouth; the web's cards stand with the town's situations (prices, shelves, men through the screen's own traitMult); the bar's
free rumour leads with the newest meeting it heard of; the stall's first line is a price the leaders moved; a deal opens the
first gear shop the town's picture draws and keeps shut (its keeper says who sent the goods), a feud shuts the weaker town's
gear shop (never its last door; the neighbour at the shut shop says why).

THE FEED: ten rows in tools/feed/BOHEMIA_FEED_ROWS.json (leaders_trade ... leaders_betray, leaders_boss_fell), built into
records/target/bb/feed_kinds.json by FEED's own tool (83 kinds). Spanglish twins for the people; the player never.

THE BOARD: slices/bohemia_board_shelf.js: the shelf takes leaders.json's job rows; a betrayed town asks first (before its sick
spell and its market day) and names the town that betrayed it as {crew}; the map's places carry the betrayal.

## 4. Measured after

- 40 games x 60 days: 1.10 meetings a day; a feud in 40 games, a betrayal in 33, a feast in 40, a marriage in 40; the
  Remnants and the Cartel made peace 0 times; the Volunteers were 3 of 489 hostile targets.
- Every act's card on its town the day it happens at the file's numbers; roads open and cut; two patrols a feud; a job a
  betrayal; a peace ends the war's cut road. Every mouth, card and gossip line in 40 games fills; a near town hears a meeting
  no later than a far one, 800 of 800.
- On the demo (K7QM9X, phone upright, fog on): thirteen leaders, each a rolled person's face and a name, no surname twice; ten
  days an hour at a time posted the leaders on the phone ("armed men from Mob rode into Anarchists to talk about 'safety'. ten
  percent of everything now."); at Anarchists' board EFRAIN ZAMORA, THE LOUDEST said "Deshawn Zamora's convoy came up the road"
  with A CONVOY CAME IN and PAYING TRIBUTE on the town, and the deal opened its armourer.
- Sizes: engine 28 KB, file 31 KB, live 8 KB, all after the door.

## 5. Not built, said plainly

- The map does not DRAW the envoys, caravans and patrols yet: parties(day) hands them (kind, from, to, depart, arrive, act) and
  roads(day) the roads open or cut; WORLD TWENTY-SEVEN draws them (the coordinator's split). A cut road raises prices and
  shuts a shop; it does not block the march on the map yet.
- A leader is met at his board; he does not walk to another town in person yet (the envoy is a party in the data).
- The bosses' ties ship empty: BOSSES FOUR writes them (leaders.json bosses.ties; bossFell(boss) from the map's
  BohemiaLeadersLive.bossFell when a boss falls).
- The arrival card would say the leader's line too, but the map never opens it; the board is where he speaks.

## 6. Routed

- WORLD TWENTY-SEVEN: draw BohemiaLeadersLive.parties() (caravan, envoy, patrol) and roads() on the map; a cut road may block.
- BOSSES FOUR: leaders.json bosses.ties for each boss (feeds, owed_by, falls); call BohemiaLeadersLive.bossFell(id) when he falls.
- JOBS: the three betrayal rows are drafts with kinds you play; yours to tune or take.
- WORDS: the mouth, gossip and feed lines are attempts (draft:true); yours to take.
- TUNING: pace (first_act_chance 0.85, second 0.3, pair rest 4 days), act weights, standing deltas: one table, leaders.json.
- DYNASTY: how the web runs for years (rule 527(f)).
