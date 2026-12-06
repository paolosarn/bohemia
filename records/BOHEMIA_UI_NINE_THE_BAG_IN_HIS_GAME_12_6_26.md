# UI NINE: THE BAG IN HIS GAME, AND THE DOG HE CAN FIND (12/6/26)

VAMILY rule 519 (Paolo 12/6: 'Bro sos the inventory level up shit is broken rn its insane'; 'I bought a dog idk how to equip it';
'I told u to fix that shit', his note 5, rule 499(f)). Rules 495 (the fix at the root), 512 (nothing grows past the budgets),
480(c), 482. Build: BUILD 12/6g - THE BAG IN HIS GAME. VOTE card ui9-the-bag-in-his-game-12-6 (ui, STAND-IN).

## s1 WHY A CLEAN CREW SHOWED NOTHING

The coordinator opened the crew screen alone with a clean crew (12 men, a dog and a bat in the stash) and it worked; THE BAG AND
THE MAN (UI SIX) was green: it gives one man a level by hand and puts ONE piece in the stash. So this lane played his game first,
the way he plays it, on a phone (390 x 844, a real touch where the glass draws each thing; the published site served as Pages
serves it, tools/bohemia_eyes_stranger_kit.js): NEW GAME, the first town's kennel, the dog bought with a thumb's double tap, the
board's job, the road, the fight on AUTO to its end, LOOT ALL, LEAVE, twice; then the crew screen through the phone's CREW. Then
his save resumed through CONTINUE with a level waiting (the fight queue's XP, the shell's own door) and the stash full (36, the
roster's own rows, kept the screen's way) and every move he makes there, each photographed.

## s2 WHAT WAS BROKEN, MEASURED

1. HIS NUMBERS OVER HIS BODY (the break). With the stash full the BAG side ran past the glass, so the fitter
   (slices/bohemia_ui_no_scroll.js fitBody) took its fourth step: his eight 'in the open middle of his paper doll'. In the game
   that middle is HIM: since UI 7 (rule 369(b), html.bm-camp-live) the town or the camp draws his body there, under the screen.
   Measured upright: his eight at [80,170,310,291] over where he stands [78,103,312,291]; 230 px wide, so the stat words were cut
   ('63', '84' with no name), the arrows loose to their right. The old look (a bare screen, the gates' host) has a small canvas
   there; the game's look does not.
2. THE STASH FOUR ACROSS IN NINE ROWS. The phone's gap (slices/bohemia_phone.js, #stash padding-right upright) took the phone's
   whole width off the stash from its top to its foot: 36 pieces in 4 columns, 414 px tall, while the 140 x 224 px beside them
   ABOVE the phone stood empty. That is why the page ran over and the fitter reached step four at all.
3. A WEAPON'S CARD UNDER THE PHONE. A weapon in the stash tapped put its card (slices/bohemia_ui_weapon_card.js) at 8..368 px
   across; the phone stands at 256..380 over the frame, so the card's right third (the answers to HITS, REACHES, STAFF) was under it.
4. THE DOG: the kennel's buy put the dog on a man's belt with no step of his; the dog man said 'You keep the Guard Dog on your
   belt' and nothing named WHO; the crew screen called the belt ACCESSORY (the word belt nowhere on the glass); a dog in the stash
   took two taps like a gun.
5. FOUND ON THE WAY: a crew screen opened OVER a building's sheet (the crew door from the town screen) had no DONE: the phone
   steps aside while a sheet is open (bohemia_phone.js 'away'), and it carries that screen's DONE. No way out.
6. NOT BROKEN, CHECKED: the LEVEL UP side with a level waiting (8 raise picks, RAISE THEM, the perks, two taps a perk) fit the
   glass and covered nothing; the flip both ways; every gear slot's tap; a two-hander refused with 'Your stash is full' when it
   needs two places (the gun and the door go out, one comes in): right, Battle Brothers' own.

## s3 WHAT WAS BUILT, EACH WHERE ITS CAUSE LIVES (rule 495)

- slices/bohemia_ui_no_scroll.js __THE_STASH_GOES_ROUND_THE_PHONE__: the stash's grid spans the glass and only the cells the phone
  really covers are held back: one hidden cell (#bag > i.ns-hole) placed in the grid where the phone stands, from the first row the
  phone's top reaches, as many rows as the pieces need; the grid's own placement flows the pieces round it. Run before every
  measure of the fit (over()). And in the game's look his eight never go over him: placeStats() refuses the doll's middle when
  html.bm-camp-live; the last step there stands them in two short columns under the doll (ns-st2). A checker's bare screen keeps
  its old steps.
- slices/bohemia_ui_weapon_card.js __THE_CARD_CLEAR_OF_THE_PHONE__: where the card would meet the phone it takes the side of the
  glass the phone leaves (narrower, the words wrap), where it was.
- slices/BOHEMIA_ROSTER_SCREEN.html __THE_DOG_HE_CAN_FIND__: the slot says BELT (DOG);; a dog on
  it says its name; ONE tap on a dog in the stash puts it on the man shown; the line says who has it ('DESI has the Guard Dog on
  his belt. In a fight, LET GO sets it on them.'); open() takes o.say and o.slot (the slot lit until his next tap).
- slices/bohemia_dog_stall.js (CAMP's module, NOTE on CAMP's board): the buy says WHO by name; the kennel's man says his own word
  ('Sold. He knows the belt, and he knows the bite.') and the man who got it says it from his own face under him ('I have the
  Guard Dog on my belt'); then HOST.crewOn opens the crew screen on that man, his belt lit.
- slices/BOHEMIA_SETTLEMENT_SCREEN.html DOG_STALL: manSays (his face, his name, his line: the screen's own mouth and face) and
  crewOn (the one crew door, as campMan opens it on a man at camp).
- engine/bohemia_crew_door.js: hands the screen say and slot with select.
- slices/bohemia_phone.js: a company screen up keeps the phone even over a sheet (it carries DONE).
Every word draft:true. No new file is loaded; nothing grows (rule 512).

## s4 AFTER, MEASURED (the same save, upright)

- BAG with 36: the fit's third step (was the fourth), his eight full width under the doll [12,297,378,420] clear of him, the
  stash eight across above the phone and five beside it, every piece on the glass, none under the phone, the page 844 of 844.
- on its side: the second step, the stash eight across beside his numbers, the card clear of the phone.
- the weapon's card [8,262,382,449] upright, clear of the phone (it stood under it).
- the kennel: BUY twice -> the crew screen on the man with the dog, BELT (DOG) GUARD DOG lit, the phone up with DONE; DONE -> the
  kennel, the man's face saying he has it.

## s5 THE GATE

gates/the_bag_in_his_game_gate.js, THE BAG IN HIS GAME, in the suite: a new game through the door, the kennel's buy (D1, D2), the
dog moved by one tap (D3), a real fight (F1), the level waiting (L1, L2), the full stash (S1, S2), nothing thrown (S3); then his
save on its side (S1, S2); PLANTED: the fitter as it was goes red (his eight over his body, fit step 4). About seven minutes.

## s6 NEIGHBOURS RUN (pre-push pass; the full suite unmeasured since PLUMBER's line)

See the commit message for the list and their counts.

[bb Battle Brothers: the character screen keeps the paperdoll, the stats beside it and the stash grid apart; the hound rides in the
accessory slot and goes on with a right click]
[analog horror: a pawn shop's back room, the shelves round the door, a man's photo clipped to his locker, the dog's leash on its hook]
