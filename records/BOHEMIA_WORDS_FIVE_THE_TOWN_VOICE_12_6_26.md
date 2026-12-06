# WORDS FIVE -- THE TOWN VOICE: HOW THE TOWNS, THE SHOPS AND THE PHONE TALK (12/6/26)
# Rule 556's record, written BEFORE the first rewrite and cited by every build commit of this lane.
# Rules: 539 (the old words fixed, first hour first), 552 (all the broken English, WORDS FIVE takes the towns, the shops and
# stalls, the crew screen, the phone and the help), 553 (they curse in the game, now; rule 465's freeze lifted), 537(c) (plain,
# no riddles), 526 (radiant light, quest lines morbid), 9/21 (the player never speaks Spanglish), 11/3 (Spanglish about 15% at most).

## 1. HIS WORDS (the standard, nothing else is law)
- 'All the broken English in this game needs to be fixed, bro. All of it.' (552) His examples: 'ON A BELT. LET GO, IT FIGHTS.',
  'YOUR GEAR: THEY TAKE ANY OF IT, A SMALL PLACE PAYS LESS', 'A DOG FROM THE WATCH', 'THEY WILL HEAR'.
- 'People are gonna cuss. They're gonna say the F word, the D word, the E word, the C word, the A word.' (553)
- THE VOICE (laws/BOHEMIA_LAW_THE_VOICE_11_17_26.md), his own lines for the town's mouths, used as written where he wrote one:
  the shopkeeper 'Whatever you need we got it. You're lucky we deal in batteries' (card 1.14); the doc 'Let me see them least I can
  do is stop the infection. You definitely don't want that pus bomb to explode' (2.7); the Elder 'We hope your're peaceful guys.
  Were trying to restart civilization round here okay? Dont go around putting these families out of their misery alright' (1.7,
  starred); the bookie 'Look there. Them the motherfuckers you're gonna fight you down?' (2.4). His NOs: a rumour told as a tall
  tale ('I hate this', 1.17), 'it pays' (5.12, 3.11, 3.12), a mouth teaching the manual (4.6), anything he has to ask the meaning of.

## 2. HOW THE BEST DO IT (light research; Battle Brothers first, rule 499(h))
- BATTLE BROTHERS' TOWN (the wiki in reference/library/grok/wiki/CORE_WIKITEXT.md, 'Tavern'): every building is a plain name and
  one plain sentence of what you do there; the buttons are plain verbs (Hire, Buy, Sell, Repair); the people who speak (the tavern's
  rumours, the contract giver) speak in whole sentences with something at stake for them, never in notes. Its contracts are one
  paragraph: who you are, what they want, what they pay (WORDS THREE's [bb] line, 11/26).
- THE WRITER'S RULE (Elmore Leonard, 'Easy on the Adverbs...', NYT 2001): 'If it sounds like writing, I rewrite it.' And 'try to
  leave out the part that readers tend to skip'. Our shorthand is the opposite failure: it leaves out the little words a person says
  ('the', 'it's', 'you') and keeps the notes. It reads as a lane's memo, not a mouth.
- THE SIGN AND THE BUTTON (UI writing guides, uxwritinghub.com, designshack.net 'Mobile Microcopy'): a button says the action it
  does ('Buy the dog', not 'OK'); a message says what happened and what to do next, in short plain sentences, no jargon. A real
  shop sign prints a clean label and a price ('GUARD DOG: 40 BATTERIES', his own example in 552(b)), or a whole sentence.
- THE REAL WORLD: people in a collapse (the 2020s cartel towns, the Sarajevo siege interviews, the Depression oral histories) talk
  short, swear about what hurts, and talk money as a favour or a threat, never as a rule sheet. A seller sells; a doctor talks about
  the body; an old man asks you to be peaceful. That is exactly the shape of his own lines above.

## 3. THE ONE FINDING THAT PROVES US WRONG (measured, tools/bohemia_words_five_plain.py, main 8989e679e + a8adf2ccf)
Our lines were not too long. They were CLIPPED. 509 town, shop, phone and help lines read; 49 fail the plain check (43 clipped:
a sentence with no verb at all, 'Four hours. Nothing.', 'Market day.', 'Full shelves in town.'), and the keepers' greetings carry
Spanish in 44 lines (16 of 27 at the bar: 59%, four times his 15% ceiling of 11/3). And not one line in the towns curses: 0 of 509,
0% in every kind of speaker. The tone we wrote as 'gritty' was a memo with the verbs cut out and the swearing bleached.

## 4. THE TOWN VOICE (what every rewrite in this half does)
1. WHOLE ENGLISH. Every sentence has its verb and its little words. 'Four hours. Nothing.' becomes 'We searched for four hours and
   found nothing.' A label is fine when it is a clean label: 'GUARD DOG: 40 BATTERIES', 'SOLD OUT', 'BREAK CAMP'.
2. A KEEPER IS A PERSON WHO WANTS SOMETHING. A seller sells, a doc talks about the body, the Elder asks for peace, the barman tells
   you news with something at stake. One point a line. No rules recited ('Half what I charge, no haggling').
3. THEY CURSE WHERE A REAL PERSON WOULD, IN FULL. The street, the bar, the lot, the smith, the kennel man curse; a scared man curses
   about what hurts; the Elder, the doc with a patient, a kid and the help screen do not. Never for show, never every line. Never bleeped.
4. NEVER 'IT PAYS'. Say who pays and what, or nothing.
5. NO RIDDLES, NO TALL TALES. A rumour is somebody telling you something that matters to them, and why you would care.
6. SPANGLISH IS RARE AND CORRECT. A word where a person really would (a greeting, a curse: pendejo, cabrón), about one line in
   seven at most; the player's buttons are plain English, always.
7. THE HELP AND THE BUTTONS say the action and what happens: 'Tap a piece to see it on your men. Tap it twice to buy it.' The help
   never swears; it is a sign, not a mouth.
8. HIS LINES GO IN AS HE SAID THEM, with only the apostrophes and full stops a sign needs (552(b)); his words are not changed.

## 5. THE ORDER (539(c): what he meets first goes first)
Build one: the first town and every town's screen: the Elder's arrival lines, the first-town line, the street's people, the shops'
greetings (guns, smith, armourer, stall), the doc, the bar and its rumours and news, the barber, the hall's posts, the lot, the
camp, the kennel, the trait lines of every town, and the help and buttons on those screens. Build two: the phone (its first posts
and its own words). Then the yard and the stall's sale lines (WORLD TWENTY-NINE and ECONOMY ELEVEN are in those parts this round:
words only, last, rebased). The crew screen (slices/BOHEMIA_ROSTER_SCREEN.html) is UI TEN's this round: its fixed lines are listed
in handoffs/WORDS_FIVE.md for its next owner.

## 6. THE GATE (539(d), shared with WORDS FOUR)
gates/the_town_words_are_whole_english_gate.py over tools/bohemia_words_five_plain.py: every line in this half that fails the check
must be on the old list (records/words_five/the_old_town_words.json); a new failing line is refused; an old entry whose line has left
the game must come off; the count can only go down. A mouth that would curse (the street, the bar, the lot) is never all clean; no
curse is bleeped. WORDS FOUR's half carries its own list; the check (check() in the tool) is one function either half can call.

Sources: [Elmore Leonard's 10 Rules of Writing](https://www.fastcompany.com/3016163/elmore-leonards-10-simple-rules-for-writing);
[Mobile Microcopy](https://designshack.net/articles/ux-design/mobile-microcopy-design/); [Error message examples](https://uxwritinghub.com/error-message-examples/);
[Battle Brothers Dev Blog #61, contracts](https://battlebrothersgame.com/?p=7430); the Battle Brothers wiki copy in reference/library/grok/wiki.

## 7. BUILD ONE, AS IT LANDED (BUILD 12/6zze, 9ff8a4280)
The town screen, the traits, the bar's rumours and news, the kennel: 0 of 497 lines fail (34 before); curses where people would (the
street 5 of 6, the bar 5 of 25, the keepers 5 of 25, the lot 2 of 6); Spanish in 4 of 96 spoken lines (43 lines before). VOTE
words-five-the-town-talks-12-6. The new gate caught two fresh clipped lines from ECONOMY ELEVEN's stall the same hour ('Food, meat, goods.',
'The next town, maybe.', 'Not that.'), rewritten whole.

## 8. BUILD TWO: THE FIRST HOUR (539(c): what he meets first goes first)
- THE START: the fifteen origins' lines at NEW GAME (records/target/bb/origins.json, and the alpha's offline copy) in whole sentences
  ('Three of you, a debt paid off, and a name to fix.' -> 'There are three of you. You paid off the old crew's debt, and now you have to
  fix its name.'); the fights' and the shelves' picks ('jobs pay half again', the shape of his own example 'teaches him half again', ->
  'you start with more, and jobs pay 50% more'; 'every crew one man smaller' -> 'every enemy crew is one man smaller'); the restart
  warning says what it ends ('this ends your game on day N').
- THE PHONE'S FIRST POSTS: the company's own page at game start ('{company}. {origin}. {start} batteries between us. We take work.' ->
  'We're {company}. We've got {start} batteries between us, and we'll take any work you've got.'), in the feed's rows; the feed file
  rebuilt by its own tool, never by hand.
- THE TOWN LEADERS (records/target/bb/leaders.json, the stall, the bar, the hall and the board in a town a faction leader touched, and
  the gossip the bar carries): 55 lines whole, the riddles plain ('A wedding, they called it. A hostage, I call it.' -> 'They call it
  a wedding, but she's a hostage.'; 'Not with that face.' -> 'They'll shoot anybody they don't know.'; 'The vat meat stopped. The stew
  didn't.' said whole), curses where a shopkeeper or a drinker would; the board's Elder clean.
Measured with the same check: 593 lines in this half now, 0 fail; the bar 13 of 53 curse, the keepers 11 of 50, the Elder 0 of 13.
