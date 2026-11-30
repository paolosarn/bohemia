# STAFF 3, 11/30/26: FOLLOWERS ARE EARNED, AND THE RECRUITER (BUILD 11/30, VAMILY rule 499, his note 3)
HIS WORDS: 'for people to join your retinue, you have to do certain things to unlock that type of retinue slot... the retinue guy that
helps with more people that I can get at settlements, actually have to hire 12 people'. Battle Brothers (bb_all/1940 to 1975, Blazing
Deserts): every follower has a requirement met by playing, then you may buy him; the Recruiter: 'Recruit 12 men', 3,000 crowns.
ONE UNLOCK SYSTEM (rule 497's, HOME BASE 6): every follower's 'earn' in records/target/bb/retinue.json uses the ways of
records/target/bb/home_base.json's table, judged by engine/bohemia_home.js wayMet (four kinds added: recruited, won (family beasts),
towns, jobs; wayHave says how far). The deeds are counted once each by the camp book (engine/bohemia_camp.js did/facts; a new game
clears it): a hire (the hall's hireIntoCompany), a town stood in (the arrival), a job done (slices/bohemia_job_kinds.js, beside his
place's deed), a fight won (the shell's fight end; 'beasts' when any of theirs was a beast; once a fight). opened() tells each follower
once, the moment his way is met: the hall says '{word}: {name} will work for you now. Find {him} in a town's hall.'
THE HALL: a follower not earned stands NOT YET with his price, his line is how far ('Hire twelve men... (11 of 12 hired)'), a tap says it,
TAKE ON refuses him. The Recruiter's way is Battle Brothers' exactly (12 men); the others are its requirement in deeds the game counts,
each row's 'bb' and 'why' say which and why (the game keeps no count of repairs, crafting, goods sold or provisions yet).
THE RECRUITER: his 10% off a man and his 2 to 4 more men at every post were built (FINISHER 11/2) and now come only after twelve hires;
his price is the table's (290 batteries; Battle Brothers 3,000 crowns at ten to one). TRYOUTS 50% CHEAPER: the hall has no tryout, so
there is nothing to make cheaper; not invented here.
PROOF: tools/bohemia_staff_followers_earned_on_the_phone.js F1-F3 green on the demo (Volunteers' hall: the Recruiter NOT YET at 11 of
12; the twelfth man's own Hire tapped: 'THE RECRUITER: Yolanda Reyes will work for you now'; with her the hall puts 3 more men up).
Gate FOLLOWERS ARE EARNED 6/0 (new; a way of an unknown kind reads shut). THE RETINUE 29/0 (its hall legs earn first, as his place's
gates earn its buildings). FOR HOME BASE: homeLockFacts can merge BohemiaCamp.facts() so buildings may use these deeds too.
