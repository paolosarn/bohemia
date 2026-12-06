# THE SAUSAGE MAKER, COOKED AS A MAIN QUEST (QUEST LINES TWO, 12/6/26)

VAMILY rules 555 (his quest lines are MAIN quests, tracked, cooked before built), 556 (research how awesome it can be, then the record, then the build), 525 (his idea: "the ability to make human sausages or whatever, some crazy shit like that, that's a quest line idea for sure"), 526 (morbid realistic, never gore, never a lecture), 388 and 522(d) (the mystery meat, more accepted than taboo), 537(c), 552 and 553 (plain talk, real English, they curse), 51 and 228 (one main quest and two jobs; the phone keeps the main quest's slot), 510 (one act).

This page is written whole BEFORE a line of it is built (rule 556(b)). The build commit cites it. The data is `records/target/BOHEMIA_QUEST_LINES.json` once built; every word below is that file's word.

## 1. THE RESEARCH (how awesome it can be)

**Battle Brothers first (rule 499(h)).** Battle Brothers has no main quest log: its long arcs are the late-game crises (a war, an invasion) and the company's AMBITIONS, one at a time, picked on a screen and tracked as one plain line ("Have 12 men"). Its events remember a choice and come back days later. What we take: ONE thing at a time, said in one plain line, and a world that moves on without you (a crisis does not wait). What we add: people with faces in places, and a turn.

**How the best games TRACK a main quest.** The Witcher 3 keeps one TRACKED quest: its objective is one plain line on the screen, its place is a marker on the map, and its journal entry is the STORY SO FAR in a narrator's voice that grows as you play. Red Dead Redemption 2's journal is the same idea written in the hero's hand. Disco Elysium's task list keeps every open thread as a short line with its place. What made them great: you can stop for a week and come back and know where you were in ten seconds. What made bad ones bad: a list of twenty objectives and a map full of white dots (his own 11/20 complaint, rule '14 white points on my map'), and a log written as a recap of what you already read.

**How the best games build a great DARK quest line** (the quest library, rule 35: `questbook/`):

- questbook/BOHEMIA_QUESTBOOK_133_THE_TASTE_OF_DEATH.md W2 (the escalation is upholstered in routine: every step is a verb the game already taught; here selling a sack, then three, then fresher, then HIRING a man at the bus yard, the company's own verb) and W3 (the exit is first: no at the stall is free; every step after costs more to leave)
- questbook/BOHEMIA_QUESTBOOK_133_THE_TASTE_OF_DEATH.md W4 and W8 (the client becomes the cargo; the rescue at maximum awkwardness: 'Kid, run.' at Wendell's own counter, after he paid)
- questbook/BOHEMIA_QUESTBOOK_02_BEYOND_THE_BEEF.md W5 and W7 (the villain route is a whole road with its own pay; the ending is a branch: the Mob, the Church or Wendell himself gets the book)
- questbook/BOHEMIA_QUESTBOOK_148_DEADLY_DELIGHTS.md W1 (the fee locks before the truth: he has sold Wendell the dead three times before Wendell names a certain kind)
- questbook/BOHEMIA_QUESTBOOK_110_THE_CANNIBAL_CAGE.md (the world runs on it as logistics, not as a cutscene: the drum, the notebook, the bus yard's schedule) and Battle Brothers' events (the world moves on without him: a deadline he misses has its own ending)

What made the great ones great: (1) the horror arrives through a verb the game already taught you (selling, then HIRING); (2) the first exit is free and every later exit costs more; (3) the villain route is a whole road with its own pay, never a fail state; (4) the ending is a choice of WHO gets the truth, and each one changes the world; (5) nothing is explained that should stay unexplained (Wendell never says the word). What made bad versions bad: a lecture, gore, a monster who is only a monster, a choice that does not matter, and (his 537) people who talk in riddles and counts.

**The real floor (rule 526: morbid realistic; the 388 attitude).** Carried from QUEST LINES ONE's research, checked:

- KARL DENKE, Muensterberg, Silesia, arrested 1924: a landlord the town called 'Papa Denke', who pumped the organ at his church and was trusted by everybody. He took in beggars and drifters who came asking for work. When police searched his house they found pickled meat and a ledger: names and the weights of the bodies, about thirty of them. Whether he sold the meat at the Breslau market was suspected and never proved. (The ledger is the thing our line finds.)
- FRITZ HAARMANN, Hanover, 1918 to 1924: during the hunger after the war and the hyperinflation of 1923 (the mark died, like the dollar did here) he traded in black-market meat and in clothes, and he was a police informant. His victims were young men he met at the railway station, people from out of town nobody came asking about. Their clothes were sold at the market. He was caught when skulls washed up in the river Leine. Whether his meat was theirs is rumour, never proven. (The clothes on the rack are our line's clue.)
- GEORG GROSSMANN, Berlin, arrested 1921: a man said to have sold meat at the Silesian railway station during the post-war hunger. Rumour again, never proven; the shape is the fact: in a famine with dead money, a trusted meat man near the station.
- LENINGRAD, 1941 to 1944, the Haymarket (Sennaya): a black market where meat patties of no stated kind were sold, and people knew which stalls not to buy from. The NKVD sorted those arrested into two kinds, corpse-eating and person-eating; the second was murder (records/BOHEMIA_DYNASTY_THE_MYSTERY_MEAT_11_6_26.md s1). Our line is rule 3 of the stew: found is food, taken is murder.

And the survivors' one rule from rule 388: NEVER THE HEAD (kuru). Wendell's "Heads go in the drum. Never in the grinder." is that rule in a butcher's mouth.

## 2. WHAT HE SEES, HEARS AND DOES (the cooked design)

**It is a MAIN quest, not a radiant job (rule 555(a)).** One main quest at a time; the two radiant contracts stay as they are. From day 2 the phone's main-quest slot (the top of the job column, rule 228(c), never taken by a job) shows **THE SAUSAGE MAKER** and its next step in one plain line. A tap on the slot opens the MAIN QUEST page on the phone: the story so far (one plain sentence per thing he did), the next step (one line per open thread), and the people in it with their faces. The town where the next person waits gets a ring on the map; a tap on the ring walks there. It is saved with the campaign and survives a reload; a new game forgets it.

**The people** (every face is a real portrait on disk):

- **WENDELL** (person_mob_7): makes the links on the Mob's stew row. The line calls him Papa Wendell.
- **CURTIS** (person_mob_5): Wendell's nephew. He meets the buses.
- **SAL** (person_mob_3): the Mob's man on the stew row. Every stall pays him.
- **INES** (person_homeless_1): a mother from the tunnels, at the back of Wendell's line
- **DORIS** (person_mob_0): sells used clothes two stalls down from Wendell
- **BROTHER AMOS** (person_church_2): digs the graves in the chapel yard. A cloth over his mouth.
- **YOUR BEST MAN** ({best_look}): your best man

**The places:** WENDELL'S LINKS, ON THE STEW ROW (the Mob's town); THE BACK OF WENDELL'S LINE (the Mob's town); SAL'S TABLE, AT THE END OF THE STEW ROW (the Mob's town); DORIS'S CLOTHES RACK (the Mob's town); BEHIND WENDELL'S STALL (the Mob's town); THE BUS YARD (the Mob's town); THE CHAPEL YARD (the Church).

**How it opens:** "A sausage maker on the Mob's stew row sent word: he wants to buy the meat off the people you kill."

**The steps** (the step line is what the phone says; the words are what the person says; each choice adds its sentence to the story so far):

### OFFER: WENDELL, at WENDELL'S LINKS, ON THE STEW ROW
- STEP: Talk to Wendell at his sausage stall on the Mob's stew row.
- SAYS: "You're the crew fighting out on the road, right? You leave a lot of bodies out there. Bag them and bring me the meat inside a day. I pay what the stew pot pays."
  - **"We'll bring them."** -> "Inside a day. It turns fast in this heat." | story: Wendell asked to buy the meat off the people you kill. You said yes.
  - **"Find somebody else."** -> "Everybody eats, man. Even you." | story: Wendell asked to buy the meat off the people you kill. You said no.

### ASK_AGAIN: WENDELL, at WENDELL'S LINKS, ON THE STEW ROW
- STEP: Wendell wants another answer. He's at his stall on the stew row.
- SAYS: "Still making that face? Your men look hungry as hell. Bring me the meat and I pay you. Simple."
  - **"Fine. We'll bring them."** | story: You went back and told Wendell yes.
  - **"No. Never."** -> "Then somebody else will. Somebody always does." | story: You told Wendell no for good. Somebody else sells to him now.

### FIRST_SALE: WENDELL, at WENDELL'S LINKS, ON THE STEW ROW
- STEP: Win a fight against people, bag the meat, and sell it to Wendell inside a day.
- NEEDS: 1 fresh sack(s) of mystery meat, inside 24h of the fight. Until then, once: "You got nothing on you. Bag them after a fight. Bring the meat inside a day."
- SAYS: "Good. You took the heads off, right? Heads go in the drum. Never in the grinder. Everybody knows that."
  - **"Pay us."** -> "Pleasure. Come back any time." | story: You sold Wendell your first sack of the dead.
  - **"Pay us in links."** -> "Smart. Batteries don't fill you up." | story: You sold Wendell your first sack of the dead and took it in sausage.

### MORE: WENDELL, at WENDELL'S LINKS, ON THE STEW ROW
- STEP: Bring Wendell three sacks at once, each inside a day of its fight.
- NEEDS: 3 fresh sack(s) of mystery meat, inside 24h of the fight. Until then, once: "Three sacks, man. One sack doesn't keep my line going."
- SAYS: "Three sacks. Damn, you're good at this. The line goes round the block now."
  - **"Pay us."** | story: You sold Wendell three sacks at once. His line got longer.
  - **"Pay us in links."** | story: You sold Wendell three sacks at once and took it in sausage.

### FRESHER: WENDELL, at WENDELL'S LINKS, ON THE STEW ROW
- STEP: Sell Wendell meat inside six hours of the fight.
- NEEDS: 1 fresh sack(s) of mystery meat, inside 6h of the fight. Until then, once: "Six hours, I said. That one's been sitting. It tastes like the drum."
- SAYS: "Six hours old. That's the good stuff. People can taste the difference."
  - **"Pay us."** | story: Wendell paid for meat six hours fresh. A woman at the back of his line was asking about her son.
  - **"Pay us in links."** | story: Wendell paid for meat six hours fresh, in sausage. A woman at the back of his line was asking about her son.

### KIND: WENDELL, at WENDELL'S LINKS, ON THE STEW ROW
- STEP: Wendell has a new ask. He's at his stall.
- SAYS: "Here's the thing. Some people pay triple for a certain kind. Young. Lean. Not from here. Nobody comes looking for those."
  - **"How do we find them?"** -> "Curtis meets the buses. He'll show you." | story: Wendell asked for young men from out of town. You asked how to find them.
  - **"No. Not that."** -> "Your call. I can find a crew that says yes." | story: Wendell asked for young men from out of town. You said no.

### BUS: CURTIS, at THE BUS YARD
- STEP: Meet Curtis at the bus yard in the Mob's town.
- SAYS: "That one. Got off the Barstow bus this morning looking for work. Nobody's waiting on him. Tell him you're hiring."
  - **"Tell him we're hiring."** -> "Easy. They always say yes." | story: At the bus yard you told a boy from Barstow you had work for him.
  - **"Tell him to get back on the bus."** -> "Fucking waste of a morning." | story: At the bus yard you told a boy to get back on the bus. Curtis spat on the ground.

### PARTNER_SALE: WENDELL, at WENDELL'S LINKS, ON THE STEW ROW
- STEP: Walk the boy to Wendell's stall.
- SAYS: "Good. Leave him with me and go get a drink. Here's your money. Triple, like I said."
  - **"Same time next week."** | story: You left a boy from Barstow with Wendell and took triple. Now you bring him one a week.
  - **"Kid, run."** -> "You fucking coward. Get away from my stall." | story: At Wendell's counter you told the boy to run. He ran. Wendell called you a fucking coward.

### INES_ASKS: INES, at THE BACK OF WENDELL'S LINE
- STEP: A woman at the back of Wendell's line wants to talk to you.
- SAYS: "You're the crew that sells to him. My son Teo went to the bus yard for work nine days ago. He's sixteen. Green jacket. Have you seen him?"
  - **"We'll look for him."** -> "Thank you. Please. Anything." | story: Ines asked you to find her son Teo. Sixteen, green jacket, last seen at the bus yard.
  - **"Who would know?"** -> "The woman with the clothes rack. Everybody's things end up there." | story: Ines asked you to find her son Teo. You asked who would know. She sent you to the clothes rack.

### INES_ASKS_NO: INES, at THE BACK OF WENDELL'S LINE
- STEP: A woman at the back of Wendell's line wants to talk to you.
- SAYS: "You're the crew that told Wendell no. My son Teo went to the bus yard for work nine days ago. He's sixteen. Green jacket. Have you seen him?"
  - **"We'll look for him."** -> "Thank you. Please. Anything." | story: Ines asked you to find her son Teo. Sixteen, green jacket, last seen at the bus yard.
  - **"Who would know?"** -> "The woman with the clothes rack. Everybody's things end up there." | story: Ines asked you to find her son Teo. You asked who would know. She sent you to the clothes rack.

### RACK: DORIS, at DORIS'S CLOTHES RACK
- STEP: Ask Doris at the clothes rack about Teo's green jacket.
- SAYS: "Green jacket, kid's size? Yeah, it's on the rack. Wendell's nephew brings me clothes at night. I don't ask, and you don't either."
  - **"Sell us the jacket."** -> "Shit. It's his, isn't it. Don't tell me." | story: Teo's green jacket was on Doris's rack. Wendell's nephew sold it to her. You bought it.
  - **"Who brings you the clothes?"** -> "His nephew. Through the back of Wendell's stall. Now get lost." | story: Doris had a green jacket on her rack. She said Wendell's nephew brings her clothes through the back of his stall.

### BACK: YOUR BEST MAN, at BEHIND WENDELL'S STALL
- STEP: Look behind Wendell's stall.
- SAYS: "Boss. There's a cold room back here. A drum of heads. And a notebook with names and weights. Thirty-one rows. The last one says Teo, fifty-one kilos."
  - **"Take the notebook."** -> "Let's get the fuck out of here." | story: Behind Wendell's stall you found a drum of heads and a notebook. Thirty-one names and weights. The last one is Teo.
  - **"Put it back. We were never here."** | story: Behind Wendell's stall you found his notebook and put it back. Somebody saw you leave.

### SAL_BOOK: SAL, at SAL'S TABLE, AT THE END OF THE STEW ROW
- STEP: Decide who gets Wendell's notebook: Sal on the stew row, Brother Amos at the Church, or Wendell.
- SAYS: "Wendell's book? Let me see. Shit. Thirty-one. He paid me to look the other way, and I fucking did."
  - **"It's yours. Do what you do."** -> "Now get off my row. And keep your mouth shut about the stew." | story: You gave Sal the notebook. The Mob read it out on the stew row and shut Wendell down. The stew pots still cook.
  - **"Not yet."** -> "Then why the hell are you showing me?" | stays on this step

### AMOS_BOOK: BROTHER AMOS, at THE CHAPEL YARD
- STEP: Decide who gets Wendell's notebook: Sal on the stew row, Brother Amos at the Church, or Wendell.
- SAYS: "Thirty-one names. We'll find what we can and bury it whole. Every name gets a row. Bring the mother."
  - **"Bury them."** | story: You gave Brother Amos the notebook. The Church dug thirty-one short rows. Teo has a name on a stone.
  - **"Not yet."** -> "The dead can wait. The mother can't." | stays on this step

### WENDELL_BOOK: WENDELL, at WENDELL'S LINKS, ON THE STEW ROW
- STEP: Decide who gets Wendell's notebook: Sal on the stew row, Brother Amos at the Church, or Wendell.
- SAYS: "Curtis says you were behind my stall. I want my book back. I'll pay you every week, same as I pay Sal."
- DEADLINE: 72 hours, then: You held the notebook too long. Wendell and Curtis ran in the night.
  - **"Pay us every week."** -> "Pleasure doing business. Same as always." | story: You sold Wendell his notebook back. He pays you every week. Ines stopped coming to the line.
  - **"Go to hell."** -> "We'll see who goes where." | stays on this step

### RAN: SAL, at WENDELL'S LINKS, ON THE STEW ROW
- STEP: Wendell's stall is empty. Sal is waiting there.
- SAYS: "Wendell's gone. Him and Curtis, last night. Took the grinder. Whatever you were holding, it's worth shit now."
  - **"Burn the notebook."** | story: Wendell ran. You burned his notebook.
  - **"Give it to the Church anyway."** | story: Wendell ran. You gave his notebook to the Church anyway.

## 3. THE ENDINGS (when it ends, the world is different)

- **partner**: You bring Wendell a boy from the bus yard every week.
- **read_in_the_row**: The Mob read Wendell's book on the stew row. The stew still cooks.
- **buried**: The Church dug thirty-one short rows. Teo has a stone.
- **hush**: Wendell pays you every week. People still go missing.
- **he_ran**: Wendell ran in the night with his grinder.

The feed posts that follow, days later (the world keeps talking):

- {best}: "Boss, I'm not eating anything off that row. Not a fucking bite."
- BROTHER AMOS: "Don't bring your company to the chapel yard again. We know what you sell."
- @thebusyard: "Another kid off the Barstow bus, asking for work. He asked for your company by name."
- SAL: "Wendell read his own book out loud on the stew row tonight. Then we shut his stall for good."
- @thestewrow: "The line at the stew pots is back to normal. Nobody asks what's in them."
- BROTHER AMOS: "Thirty-one short rows in the chapel yard. Ines sat by the last one all day."
- DORIS: "Ines hasn't been in Wendell's line all week. There's a grey coat on my rack. I didn't ask."
- @thestewrow: "Wendell's stall is empty. Him and his nephew left in the night with the grinder."

Every ending moves a town (Battle Brothers' relation acts): the partner road turns the Church against him; the Mob ending pleases the Mob; the Church ending pleases the Church and costs him with the Mob; the hush and the partner roads pay every week. Wendell is gone from the stew row in four of six endings.

## 4. THE NUMBERS (every one with its why; the sale prices are the economy's own, never typed)

- **kind_times** = 3 times what the stew pot pays for the same sack: his own word, triple: three times what the town's stew pot pays for a sack of the same weight (ECONOMY TEN's price, engine/bohemia_stall_prices.js meatPays at his town; about 31 for a man's sack at the Mob's fortress pot), so a fight of the right kind is worth more than a three-skull board job (temptation with a real number on it, questbook #148 W8)
- **links_a_battery** = 0.6 nights of food in links for each battery his price would be: a battery buys half a night at the stall's food price of 2 (stall_prices.json goods.food.buy); links at what they cost him to make are worth a little more to a hungry company: 0.6
- **boy_pay** = 117 batteries for a whole young man: his own word, triple: three times what the Mob's stew pot pays for a fresh 51 kg sack at its fortress (39, engine/bohemia_stall_prices.js meatPays over records/target/bb/stall_prices.json meat.mystery, measured 12/6); 51 kilos is the last row in his book
- **partner_week** = 39 batteries a week from Wendell: one fresh 51 kg sack at the Mob's fortress pot (39), every week: you supply, he grinds, he pays the pot's price
- **jacket** = 30 batteries for the green jacket on the rack: a used jacket at a stall: the armour shelf's cheapest coat is in the 20s and 30s (records/target/bb/armory.json); she prices it like she knows it is wanted
- **ledger_mob** = 80 batteries the Mob gives for the book: the book is proof; the Mob pays for proof like a three-skull job (jb-bid-hall-mob 90) less what the row will never earn again (QUEST LINES ONE's sal_book_bounty)
- **hush_week** = 28 batteries a week from Wendell: what one of your fresh 37 kg sacks paid him at the Mob's fortress pot (28): he pays you for silence what he paid you for meat

## 5. HOW IT TIES INTO THE ONE ACT (rule 510)

Bohemia is one act and keeps going; how you played it decides your nation later (510(d)). This quest's ending is saved with the campaign as ONE FACT the nation game can read when it is built: **partner** (your company fed the valley on the dead: a nation whose food law is the stew and whose Church stands against the state), **read_in_the_row** (the strong punish in public and keep the stew), **buried** (the dead belong to the Church), **hush** (people vanish and nobody asks), **he_ran** (nobody answered in time; the grinder moved on). Nothing of the nation game is built here (rule 510(j): research first).

## 6. THE VOICE (rules 537(c), 552, 553), AND NO WAY TO REFUSE IT (ruling R14, 8/3, LOCKED)

**R14: MAIN QUESTS CANNOT BE REFUSED** (records/BOHEMIA_RULINGS_FROM_THE_QUESTION_ROUND_8_3_26.md; nothing newer replaces it). Every no in this quest TURNS the story instead of ending it: no to Wendell twice and the mother still finds you; no to the certain kind, no at the bus yard and "Kid, run." each close Wendell's thread while the mother's goes on; putting the notebook back makes Wendell run a day later. Every road ends on a real ending; none ends because he said no. The gate walks every choice to prove it.

Short, plain, one point a line, eighth-grade. Nobody counts out loud, nobody repeats himself, nobody talks in riddles. People curse where a real person would: Sal and Curtis the most, Wendell lightly, Doris once, Ines and Brother Amos never (a mother asking for her son, a gravedigger). The player's own choices are plain English (9/21: the player does not speak Spanglish); no Spanish in this line (rule 355).

## 7. THE TRACKER, BUILT TO THIS PAGE (rule 555(c))

- engine/bohemia_quest_lines.js: a line marked `main` begins only when no other main line is running (one main quest at a time); every beat carries `step` (one plain line), every choice that moves carries `story` (one plain sentence); a line has an `opening` sentence and a `quiet_end` (when every thread is closed and nothing ended it); a deadline writes its `missed` sentence; `tracker()` answers the main quest: its title, the story so far, the next steps with each person's name, face and town, the people met, and the ending.
- slices/bohemia_quest_lines_map.js: the tracker with each face's file; the ring on the map; a tap on the ring walks to the town.
- slices/bohemia_phone.js: the main quest's slot at the top of the job column shows the title and the next step; a tap opens the MAIN QUEST page (story so far, next step with faces, people).
- QUEST LINES ONE's two thin lines leave the live game (rule 555(b)): TWELVE HANDS (git keeps it; it can come back cooked as a main quest), and the thin WENDELL BUYS THE SACKS version is replaced by this one.
- The gate: gates/the_quest_lines_gate.js holds the file, the voice (plain talk, cursing), every ending reached by his own choices, the numbers, one main quest at a time, and the tracker on his phone.


[bb Battle Brothers keeps one ambition at a time in one plain line; its events come back days later.]
[analog horror: the notebook is neat. The handwriting never changes, from the first row to the thirty-first.]
