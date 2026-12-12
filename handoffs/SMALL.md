SMALL ONE (session_01GKDyuvup8APy7LUFbFvKhd), opened 12/12 by the coordinator for VAMILY rule 619 (a) to (g) (ask rows 1077, 1085);
written only by this lane. 12/12 LATEST -- BUILD 12/12m - THE COMPANY BOOK: THE PAYOFF, THE DEAD, THE NICKNAMES, THE UNPAID WALK.
BUILT, NOT YET SEEN. Record: records/BOHEMIA_SMALL_ONE_THE_COMPANY_BOOK_12_12_26.md.

HIS WORDS: 'if I dismiss someone who's been with my group a long time, do I have to pay compensation like Battle Brothers?' and 'the
most token efficient friendly things that don't require a lot but would drastically improve the game... simple but I want it to feel
so good: economic apocalypse, realistic and morbid'.

WHAT IS LIVE:
- engine/bohemia_company_book.js (BohemiaBook), one store bohemia.book.v1: joined day, days served, pay and food per man, the dead,
  the fights by day, the nickname feats, the short-night count. Words and feats: records/target/bb/company_book.json (moddable, draft).
  Numbers: ours.json the_company_book (TUNING's), each also a row in TUNING's one numbers table (small.payoff_per_day ... small.nick_days,
  records/BOHEMIA_TUNING_NUMBERS_TABLE_DRAFT_9_28_26.json, as SMALL TWO's are). Loaded by the alpha (so the demo) and the crew screen; the map
  reads the alpha's. SMALL TWO took 12/12k and 12/12l the same hour; this is 12/12m.
- (a) DISMISS offers PAY n BATTERIES (a battery a day served, Battle Brothers' 10 crowns a day; off when the purse is short), NOTHING
  (every man left -6 mood, the reason kept: BohemiaMood.hit, new) and KEEP HIM. #letgo is still the free YES (old gates click it).
- (b) the shell's fight end (nfOverIn, __THE_DEAD_GET_ONE_LINE__) writes each dead man in once and posts the longest-serving living
  man's one line on the feed.
- (c)(d) THE DEAD: N under the company (#deadrow, hidden at none); a tap opens the dead card: name, nickname, days, COST (HIRED, PAID,
  FED) and BROUGHT IN. The hall now keeps the hire price on the man (def.paid, one line in the settlement screen).
- (e) engine/bohemia_kill_tally.js line(): 'n KILLS IN n FIGHTS, BEST: ...' (the phone's face reads the same line).
- (f) a boss, ten with one kind, struck down and lived, a hundred days: the first feat names him for life, in his name on the card.
- (g) the map's crewBillNight (__THE_UNPAID_WALK__): first short night warns on the feed, second in a row walks the lowest mood (newest
  on a tie, never YOU) through BohemiaHireLock.dismiss(row, 'deserted'), his line on the feed with his name, billSpeaks with his line.
  Proven on the baked demo at phone size (RAUL walked on night two; the company YOU and DESI; no page error).

GATES: THE COMPANY BOOK (new, gates/the_company_book_gate.js) 19/0 with --plant (seven planted defects each red), in the suite as seven
rows (THE PAYOFF, THE DEAD GET ONE LINE, WHAT HE COST, THE DEAD ARE COUNTED, HIS KILLS AND HIS FIGHTS, NICKNAMES EARNED, THE UNPAID
WALK). Re-aimed: THE SURVIVOR'S WORD (rule 619(e)) 6/0. Green on this tree: ROSTER SCREEN, THE NERVE MATTERS (--fast); the rest of the
pre-push pass is listed in the commit. Red on main before and the same after (not this lane's): THE COMPANY SCREEN, BATTLE BROTHERS
SIMPLE's STATS budget (167 and 168 against 159, on main 63f76f33c too).

NEXT (if the coordinator reopens the lane): his word on the VOTE card. Open seams: the 10 crowns a day is unverified (TUNING);
Battle Brothers' Loyal and Disloyal traits are not read by leastLoyal; 'Ate tonight. 0 batteries.' still posts on a short night (RUN's
line); a fight driven to a death on the demo to see the line land (the unit leg and the wires prove it today).
