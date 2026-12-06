# BOSSES FOUR, 12/6/26: THE BOSSES ARE IN THE WEB (VAMILY rule 527(d)), THE KITCHEN, AND A THUMB APART (rule 533(c))

His words (rule 527, 12/6): 'you've made a bunch of characters, but I wanna see them really interact with each other more, like the
leaders of settlements interacting with each other... this could be something to do with one of the mini bosses, the pot, the
kitchen... think about this sort of idea... I want the world to feel like it's interacting with each other too.'
And (rule 533, 12/6): 'the Mob Museum, the pot and the kitchen and an animal shelter are too close to each other, so when I'm trying
to click on the pot people or the animal shelter or the kitchen, it registers my click to enter the not-customized settlement of the
Mob Museum, it's so creepy.'

## MEASURED BEFORE
- FACTIONS TWO's leaders' web (BUILD 12/6h) shipped with `bosses.ties` EMPTY and a hook (`bossFell`) nobody called. The map fires
  `bohemia:boss-fell` at every fall (slices/bohemia_his_map.js fell()); nothing listened for the web. A boss's death changed his
  block on the map and nothing in any town.
- The tie's schema had `standing` and `debt_lifted` fields the engine never read.
- The boss placer (his_map.js bossPlace) kept a boss 4 blocks from a town's centre and NOTHING from a real place (the Mob Museum, the
  animal shelter) or another boss's place: two marks could sit on the same thumb.
- 'The pot, the kitchen' is literally boss 1: THE POT, 'keeper of the last good pot', whose place is THE KITCHEN on the strip ('Nobody
  eats on the strip unless THE POT says so'); THE VAT (22) grows the meat (rule 388: 'the Strip's stew is the Mob's clone meat').

## BATTLE BROTHERS FIRST (rule 499(h))
- Its towns carry SITUATIONS that move prices, shelves and men (bb_all/1764 Settlement situations; multiplicative, 'applied
  multiplicatively... on base price modifiers'). Every card a fall leaves here is one of its cards, quoted from the dump:
  Drought (0671) -50% food available, +100% food prices; Bread and Games (0286) +50% food available, -10% food prices; Disappearing
  Villagers (0635) +25% buying, -25% selling, -50% recruits; Sickness (1792) +100% food prices, +200% medicine, -25% recruits;
  Warehouse Burned Down (2179) +25% buying, +5% selling, -50% items; Ambushed Trade Routes (0054) +20% buying, +10% selling, -25%
  items; High Spirits (0996) -5% buying, +5% selling, +10% items; Local Holiday (1192) -5% buying, +5% selling, +50% food, -10% food
  prices; Mustering Troops (1328) +25% buying, +25% selling, -50% items, -50% recruits.
- Its noble houses' destroyed locations and their factions: a lair is never alone in the world; a contract follows a town's
  situation. OURS ON TOP: every boss sits in the leaders' web: a patron, customers, debtors; his death is felt in the towns.

## WHAT IS BUILT
1. EVERY BOSS A TIE (records/target/bb/leaders.json bosses.ties, one per boss, 22 of 22). A tie: gives (what he sells, as people
   say it), answers_to (his patron), feeds / arms (towns that buy it), owed_by (towns in his debt), standing, acts_while, supplies,
   falls {situation, owed, patron, patron_standing, acts, swing, supplied, feud_over_leftovers, days}, words. Defaults in
   bosses.falls_default (10 days; debt card; patron card 5 days).
2. THE ENGINE (engine/bohemia_leaders.js, the boss hooks): WHILE HE STANDS his circle (patron + towns he feeds or arms) stands
   closer by `standing` and `acts_while` bends his circle's acts. WHEN HE FALLS: the towns he fed or armed carry falls.situation; the
   towns that owed him THE DEBT DIED WITH HIM; his patron HE LOST HIS MAN; the patron's standing with the towns he held through him
   drops by patron_standing; falls.acts bends every town's acts from that day; falls.swing records the goods it moved
   (BohemiaLeaders.swings(W, town, day), for ECONOMY TEN's rule 528(b)); a supplier's fall reaches the boss he supplied (supplies);
   the two lowest he fed feud over the leftovers. The fall is a feed trigger with {boss} and {gives}.
3. THE MOUTHS: at(W, town, day).says is the newest act; bossSays is the boss news: a fall he was in for as long as a leader keeps
   an act in his mouth (6 days; his own man first), else a standing boss who is his ('THE POT is my kitchen. The Colonel eats there.
   The Chairman eats there. That's how you keep a peace.'). The board (slices/BOHEMIA_SETTLEMENT_SCREEN.html, one line): his news,
   then the town's own card, then the boss.
4. THE MAP (slices/bohemia_bosses.js (34) webSync): every fall the map keeps goes into the web on the map's day
   (BohemiaLeadersLive.bossFell(boss, day)); a fall the web had not loaded for (a save from before this build; the web loads only
   after NEW GAME) goes in at the next sync. A fall of the last day goes on the phone at once (the clock already posted that day).
   The phone's row (tools/feed/BOHEMIA_FEED_ROWS.json leaders_boss_fell): '{boss} is gone. {town} got its {gives} from him.'
5. THE KITCHEN (rule 527(d), 388, 525, 526): THE POT's kitchen sets the leaders' tables. His patron is the Mob (THE BOSS); his
   guests are the Remnants (the Colonel: the Mob's professional respect), the Reds (the Chairman) and the Network (the Handler);
   the Church's soup line and the Homeless eat his leftovers on credit. While he stands his circle hosts feasts 1.5 times as often;
   when he falls the three tables go cold (Drought: food double), the Mob's street eats (Tia Carmen's open kitchen: Bread and
   Games), his guests' two coldest go to war over what is left, the Boss stands 8 colder with his guests ('my guests eat at home,
   and talk at home'), and every town feasts at 0.4. THE VAT grows the meat (patron the Mob, rule 388's clone meat) for the
   Colonel's rations, the Church's soup and the Homeless; `supplies: THE POT`. The vats going dark while THE POT stands puts
   WHATEVER CAME IN (Disappearing Villagers) on THE POT's tables; THE POT gone first (the ladder's order), the Mob carries it
   ('The vats are dark. The stew still sells. Don't ask me what's in it, and I won't ask you where you were last night.'). Never
   gore: nothing is shown, the price and the people who stop coming home are the horror.
   QUEST LINES ONE's sausage maker (Wendell on the Mob's stew row) is untouched: THE POT buys no bodies; nothing here names Wendell or
   moves his 13 a body. The meeting point (for the coordinator): THE VAT's fall is where Wendell's price could rise (QUEST LINES'
   numbers, ECONOMY's table).
6. A THUMB APART (rule 533(c)): bossPlace asks crowded() of every block it tries: no town, real place (BOH_REAL_PLACES, the Mob
   Museum and the animal shelter among them) or other boss's place within boss_map.json `apart` (5 blocks). Measured on the demo
   upright (390 x 844, the zoom the game opens on): TW 18, a block steps 9 px down the glass and 18 across; 44 px (the [phone
   readable] thumb) / 9 = 5 blocks. WORLD owns the taps (533(a)(b)); this is only where a boss lands.

## EVERY TIE AND WHY (canon: engine/BOHEMIA_faction_graph.json notes)
| boss | gives | patron | feeds / arms | owed by | his fall |
|---|---|---|---|---|---|
| THE POT | hot food | Mob (controls the Strip) | Remnants, Reds, Network (the strip's dinner guests) | Church, Homeless (the soup line) | TABLE IS COLD; STREET EATS at the Mob; feud; feasts x0.4; coffee x1.5 |
| THE TAP | water | Cartel (water for who pays: predation) | Caravans (trucks fill at his pipe, prey-tax), Anarchists, Colorful | Blues, Homeless | NOTHING COMES IN (Drought); feud over the water |
| THE FILTER | clean water | Network (the plant's robots, manufactured) | Reds, Volunteers (the clinics), Blues | Church | BAD WATER (Sickness); pharmacy x1.5 |
| THE BURN | fuel | Remnants (Nellis' trucks) | Trades, Caravans, Mob | Homeless, Colorful | WHAT HE SOLD IS GONE; charcoal x2, timber x1.35 (Rebuilding Effort's +35%); feud |
| THE SURVEYOR | maps | Network (information) | Caravans, Cartel, Trades (the same map to the convoys and the men who hunt them) | Volunteers | NO MAPS (Ambushed Trade Routes); feud |
| THE CLIMB | what came down his hoist | Mob (the casino towers) | Anarchists, Reds, Colorful | Trades (hoist hire) | GONE; casino linen x1.5, runway cloth x1.3 |
| THE LOCKSMITH | locks | Remnants (law enforcement's keys) | Mob, Reds, Church (vaults, banks, church doors) | Homeless, Anarchists | GONE; pawn gold x1.3 |
| THE CHARGE | powder | Cartel | arms Anarchists, Remnants (the Colonel buys the Cartel's powder quietly); feeds Trades (blasting) | Blues | GONE |
| THE MACHINIST | pipe guns | Trades (the guild never takes a side in public; its gunsmith sells to every side) | arms Mob, Cartel, Anarchists, Remnants | Network | GONE 12 days; copper x0.7 (the pipe he bought sits unsold); feud |
| THE PLATE | plate | Network ('plate only to his own') | arms Reds, Church | Caravans | GONE; copper x0.8 |
| THE TOOTH | teeth fixed | Mob (the toll at the gates) | Colorful, Volunteers, Blues | Homeless, Caravans | NO DOCTOR; pawn gold x1.3 (no more gold out of mouths) |
| THE LENS | ground glass | Caravans (the convoys' far eyes) | arms Mob, Cartel (scopes); feeds Volunteers, Blues (glasses for the old) | Anarchists | GONE |
| THE BARBER | cuts | Network (the chair hears everything) | Mob, Anarchists, Colorful | Reds | NOBODY LISTENING (High Spirits: a fall that is good news) |
| THE INK | marks | Cartel (he marked who was whose) | none | Colorful, Homeless | the debt dies; his patron's card |
| THE DOGS | dogs | Remnants (the dog man) | Caravans, Blues, Church | Homeless | GONE; hides x1.6 |
| THE WARD | care | Volunteers (their clinic, and the man who decides who it treats) | Church, Reds | Homeless, Blues | NO DOCTOR; pharmacy x2 |
| THE CISTERN | rain water | Reds (the gated roofs' tanks) | Network, Colorful, Mob | Blues | NOTHING COMES IN; feud |
| THE SMITH | mending | Trades (the guild's forge) | arms Remnants, Caravans, Mob | Anarchists | GONE; copper x0.7 |
| THE MIDWIFE | safe births | Church (the chapel) | Colorful, Homeless, Blues | none | NO DOCTOR; no patron card (she is met, not killed: her own lines) |
| THE SOIL | greens | Blues (the collective's fenced greens) | Church, Volunteers, Homeless | Colorful | NOTHING COMES IN 14 days; coffee x1.4; feud |
| THE SEED | seed | Volunteers (the seed library is knowledge) | Blues, Church, Trades | Homeless | NOTHING COMES IN 21 days (next year's crop) |
| THE VAT | grown meat | Mob (rule 388's clone meat) | Remnants, Church, Homeless; supplies THE POT | Anarchists | NOTHING COMES IN; WHATEVER CAME IN on the Mob; feasts x0.6; hides x1.3 |

## MEASURED AFTER (gates/the_bosses_in_the_web_gate.js, 23/0)
- T2: every boss felled on day 20 of 12 campaigns: every card on every town at the card's numbers, one feed trigger each; 84 feuds
  over the leftovers; his circle stood closer while he stood in 48 of 48.
- T3: while THE POT stands his circle (4 of 13 seats, 31%) hosts 44% of the feasts; feasts days 1-30: 207, days 31-60 after he fell:
  85 (40 campaigns).
- On the demo (K7QM9X, upright, fog on): THE POT felled the map's own way on day 1; the web had it on day 1 and the phone was handed
  leaders.boss_fell; Reds' board: 'JARVIS CASTELLANOS, THE CHAIRMAN: We are at war with Remnants...' (the feud over his leftovers),
  then the town's own card, then 'THE POT is dead and the strip's table is cold. We ate with the Boss every week. Now we eat what we
  have.'; Reds carries THE TABLE IS COLD (food x2 on the screen); the Mob's stall: 'The kitchen on the strip feeds anybody now. An
  old woman runs it. Food came down.' (food x0.9); four bosses placed 11, 15, 12 and 9 blocks from the nearest town, real place or
  boss (the thumb is 5); a save opened again with the web's falls wiped got all four back on the map's day.
- A FORTRESS'S BOARD (the Mob, the Remnants) stays shut to a crew nobody knows (JOBS 4, rule 506(b)): its leader says the shut word,
  not the web's. The stall and the cards carry the news there until his name is known. Not this lane's rule.
- Budgets (rule 512): leaders.json 41,290 of 42,000 B; the engine 33,765 of 36,000; the live module 8,927 of 12,000 (THE LEADERS
  TALK S9). The card picture 170 KB.

## NOT DONE, SAID PLAINLY
- The player's own standing does not move with a fall (killing the Mob's cook does not cost him with the Mob): FACTIONS TWO's NEXT 4.
- ECONOMY TEN does not yet read swings() at the stall; the cards' food and price numbers do move the screen now.
- The bosses after THE VAT need a tie each the day they are built (T1 fails a boss with none).

[bb Battle Brothers' situations stack and move every price; ours: a boss's death is a situation in every town that bought from him]
[analog horror: the stew still sells; three people on this street stopped coming home this week]
