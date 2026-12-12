# SMALL ONE -- THE COMPANY BOOK (12/12/26), VAMILY rule 619 (a) to (g)

HIS WORDS: 'if I dismiss someone who's been with my group a long time, do I have to pay compensation like Battle Brothers?' (ask row
1077) and 'the most token efficient friendly things that don't require a lot but would drastically improve the game... I don't need
overhauls... simple but I want it to feel so good: economic apocalypse, realistic and morbid', then 'Go' (ask row 1085). Morbid realistic
(rule 526): never gore, never a lecture. Every word is an attempt, draft:true. NPCs may speak Spanglish; the player never does.

ONE NEW FILE does the bookkeeping: engine/bohemia_company_book.js (BohemiaBook), one store (localStorage bohemia.book.v1), its words and
feats in records/target/bb/company_book.json (a modder edits it), its numbers in TUNING's table, ours.json the_company_book. Everything
else is a short marked block on a screen that already exists. No new screen, no new system.

## WHAT WAS THERE (measured before)
- DISMISS was free and nobody minded (slices/BOHEMIA_ROSTER_SCREEN.html __A_DISMISS_BUTTON__: 'this company has no mood yet'). The
  company HAS a mood since 12/10 (COMBAT FOURTEEN, engine/bohemia_mood.js), so the comment was stale.
- The night's bill already moved mood for a night unpaid (-6) and hungry (-5) (BOHEMIA_CITY_WORLD.html crewBillNight -> BohemiaMood.night),
  and the fight already starts a man's nerve from his mood (Battle Brothers' start chance and cap). So (g)'s first half, hunger and no
  pay on the faces before a fight, was live; what was missing was the walk.
- Nobody walked over the bill since rule 295 (Paolo 10/27: 'make sure every time you hire someone it's locked in and it's not some ghost
  mystery accidental bullshit'): BILL.walks 0, and the hire lock brings back any man the bill walked.
- A man's kills, fights and best foe were kept (WORDS, rule 316), but his sheet's line said fights only when he had no best foe.
- A hire's day was kept (def.day); his price was not. Nothing kept his pay, his food, his days, the dead as a list, or a nickname.

## BATTLE BROTHERS FIRST (rule 499(h))
- COMPENSATION: Battle Brothers' dismiss dialog offers to pay a brother off by the days he served, 10 crowns a day (at least one).
  The library holds no page for the figure (reference/library/grok/wiki/CORE_WIKITEXT.md has only the Mood page's line), so the 10 a day
  is the game's dialog as remembered: UNVERIFIED, marked so in ours.json. Batteries are crowns at ten to one (engine/bohemia_wages.js),
  so OURS IS ONE BATTERY A DAY SERVED. A man of 112 days costs 112 to let go fairly.
- NOT PAYING: the wiki's Mood page names 'dismissed men without compensation' among the common moods that sink the company. Ours: every
  man left loses 6 (the same as a night unpaid: they see what their own goodbye is worth), the reason kept ('saw Rafa let go with
  nothing'), shown by the face beside every name on the crew screen and the mood line on his card, and it lowers the nerve he starts
  the next fight with.
- DESERTION: unpaid and unfed men lose mood; an angry man may desert in the night (Mood, Game Mechanics; TUNING's 10/10 record and his
  'a couple of days'). Ours, the dispatch's: the SECOND night in a row the bill goes short, the least loyal man walks (the lowest mood;
  the newest on a tie; never YOU). The FIRST short night is warned on the phone ('Nobody got paid tonight. Somebody is already packing a
  bag.'). Rule 295 holds: he is let go through the hire lock's one write (dismissed:true, why 'deserted'), so no screen brings him back
  as a ghost, and he says why with his name on the phone, his face at the foot of the map when he has one, and the day's log.
- THE SHEET: a brother's sheet keeps his battles and his kills; ours now always says both: '9 KILLS IN 4 FIGHTS, BEST: THE POT'S FOREMAN'.

## WHAT IS LIVE (BUILD 12/12m)
(a) THE PAYOFF. DISMISS says 'RAUL has been with you 112 days. Pay him off, 112 batteries, or let him go with nothing and the others see
    it... His wage stops.' The confirm asks 'LET RAUL GO?  112 DAYS WITH YOU' with PAY 112 BATTERIES (off when the purse cannot cover
    it), NOTHING and KEEP HIM. PAY is debited from the map's purse ('paid off: RAUL'), the bar repaints; NOTHING drops every man left.
    The feed says which: 'RAUL is out. Paid off, 112 batteries.' or 'You let him go with nothing.'
(b) THE DEAD GET ONE LINE. When a fight ends, every man of his who died goes in the book once, and the man who served beside him longest,
    alive, says one plain line on the phone's feed under his own handle: 'Rafa. 112 days with us. He still owed me 4 batteries.' Seven
    lines, seeded by the man and the day (no gore, one Spanglish line).
(c) WHAT HE COST. His bill: HIRED (the hall's price, now kept on the hire as def.paid), PAID (his share of every night's wages actually
    paid), FED (his share of the food the bill actually bought) against BROUGHT IN (his share of every job paid on a day he fought: the
    purse's contract pay, split by everyone who fought that day). It is on his line in the dead list.
(d) THE DEAD ARE COUNTED. Under the company, THE DEAD: N (nothing while nobody has died). A tap lists every one of them: the name, the
    nickname, the days, the bill. The next touch closes it. A man the climb file already kept dead (an old save) is written in once.
(e) THE KILL TALLY. The line under his level: kills and fights always, the best foe after them. The phone's crew face reads the same line.
(f) NICKNAMES EARNED. Four feats, in this order: a boss put down (THE RECEIPT, HEADSMAN, BIG GAME), ten kills with one kind of weapon (the
    kind's own word: CLEAVER, SHIV, PIPE, BUCKSHOT...), struck down to one and lived (NOT YET, STILL WARM, THE COUGH), a hundred days with
    the company (OLD MONEY, FURNITURE, THE DEPOSIT). The first feat he earns names him for life: 'RAFA "NOT YET" REYES' on his card and
    the phone's face; a tap on the name says why. Never YOU. Weapon kind is what was in his main hand when the fight ended (the fight's
    home row carries no weapon; the crew screen reads it off his slot).
(g) THE UNPAID WALK. As above. Checked on the real demo (the baked BOHEMIA_DEMO.html, phone size): purse emptied, wagon empty, two
    nights: night one {unpaid 1, warn}, the feed '@thecrew Nobody got paid tonight. Somebody is already packing a bag.'; night two
    {unpaid 2, desert}: RAUL walked, '@raul Two nights, no pay. I'm gone before you wake up. Don't come looking.', the walked list
    {RAUL, dismissed, why deserted}, the company YOU and DESI. No page error.

## NUMBERS (ours.json the_company_book, where the game reads them; each also a row small.<name> in TUNING's one numbers table, records/BOHEMIA_TUNING_NUMBERS_TABLE_DRAFT_9_28_26.json; TUNING owns them)
payoff_per_day 1, payoff_min 1, payoff_skipped_mood -6, desert_after_unpaid_nights 2, warn_after_unpaid_nights 1, nick_boss 1,
nick_kills_one_kind 10, nick_lived_at_one 1, nick_days 100.

## GATE
THE COMPANY BOOK (gates/the_company_book_gate.js), in the suite as seven rows, one a job: THE PAYOFF (a), THE DEAD GET ONE LINE (b),
WHAT HE COST (c), THE DEAD ARE COUNTED (d), HIS KILLS AND HIS FIGHTS (e), NICKNAMES EARNED (f), THE UNPAID WALK (g, with T: the module's
copies equal the table and the words file). Each leg has a planted defect that turns it red (--plant). (a), (d) and (f) also run on the
real crew screen in a browser at his phone's size (390 x 844): PAY 112 BATTERIES takes 112, short it is off, NOTHING costs every man
left 6 with the reason; THE DEAD: 2 inside the glass, its card inside the glass at 11 px, closed by the next touch; the nickname in
his name. Re-aimed: THE SURVIVOR'S WORD (WORDS' gate) now wants '9 KILLS IN 4 FIGHTS, BEST: ...' (rule 619(e), newest wins).

## NOT DONE, SAID
- The 10 crowns a day is unverified (no library page). If TUNING finds the real figure, it is one number.
- Battle Brothers' Loyal and Disloyal traits (half or twice as likely to desert) are not read: the least loyal is the lowest mood. One
  line in leastLoyal if a lane wants it.
- 'Ate tonight. 0 batteries.' still posts on a short night (the bill's old line, RUN's); the warning and the walk post beside it.
- The death line is posted by the shell when a fight ends; it was proven by the gate's unit leg and its wires, not by a fight driven to a
  death on the demo.
