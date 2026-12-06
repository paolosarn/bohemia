# BOSSES FIVE, 12/6/26: NOTHING DRAGS HIM, AND THE FIGHT WAITS FOR HIM (VAMILY rule 560; ask row 984)

The research and the cooked design before the build (rule 556). The build commit cites this file.

His words (12/6): 'when I start the game, you automatically force me to walk to the pot or the kitchen, and then it wants
me to do a battle. But if I run away from the battle and try to do it like 20 days later or something, it won't allow me
to. I keep pulling up to the kitchen, to the pot, and it's not letting me start combat. It's so fucking awkward, bruh.'

## 1. WHAT IS REALLY HAPPENING (measured on the demo and the alpha, a new game, phone upright)

- A NEW GAME, NO INPUT: the party never moved on its own (150 s on the demo, 120 s on the alpha). What he calls being
  walked there is a CHAIN OF CARDS, each one's first button a walk:
  1. 36 s after he leaves the first town, standing still, TIA CARMEN's card pops up over the map (the clock stops):
     'I'll read the flyer.' / 'Not my problem.' It came on a timer (60 s after the page loaded), wherever he was, whatever
     he was doing. (slices/bohemia_bosses.js talkTick, asker.)
  2. Her yes opens a second card with ONE button, GO, and GO walks the party to the flyer (walkTo). No way to say not now.
  3. At the flyer the camera swoops to THE KITCHEN, then one of his men reads it out: GO TO HIS PLACE (first, lit) or
     LATER. GO TO HIS PLACE walks the party to the boss's door (walkTo), and the door is the fight's card.
  Three cards, two of them drive the party, starting a minute into the game. The flyer itself sat 2 to 7 blocks from where
  he stood (it is placed in sight of him on purpose), so the first card always came.
- RUN FROM THE FIGHT, COME BACK ANY DAY: reproduced. ENGAGE, RETREAT at the lineup, home as 'withdrew'; walk 5 blocks
  off and back to his door: NO CARD, NO FIGHT, ever. The map's fall-back hold (RUN's __FALL_BACK_HOLDS__ /
  __A_RETREAT_GETS_HIM_AWAY__, slices/BOHEMIA_CITY_WORLD.html meetBackHolds) kept 'boss:THE POT' for 1,000,000,000
  steps, and lets a held thing fight again only if 'his own walk aimed at them' is still flagged (window.__WALK_ARRIVING).
  That flag lives only inside the walk's last step; the boss's door is handed over by the map's tick a frame LATER (he
  must be standing on it, still: slices/bohemia_his_map.js), so the flag is always gone and the hold always refuses.
  Measured: MEET_BACK.held 0 -> 1 on the second arrival, the door disarmed, nothing said. The same trap holds every boss
  (all 22 that fight), THE FILTER's machines at their posts, and a card's FALL BACK as much as a RETREAT.

## 2. BATTLE BROTHERS FIRST (rule 499(h); the library, reference/library/grok/wiki)

- THE START IS YOURS. 'A New Company' and the other origins open with text and then the map. Even 'Rebuilding a Company',
  the one with a villain at the start, says 'Can choose to do the Hoggart mission' (1651_Rebuilding a Company). The
  party never moves unless you click the map. A contract marks where to go; you go when you want.
- AN EVENT ON THE ROAD may stop the party: a picture, a face, two or three answers. None of the answers moves the party.
- A PLACE ASKS EVERY TIME YOU ARRIVE. Legendary locations: 'Upon first approaching any such place, an event will be
  triggered' (Dev Blog 106). The Black Monolith's card: 'Go in' or 'Fall back. (nothing happens)' (0243_Black Monolith).
  A camp or a lair you retreat from STAYS on the map with the men who lived; click it again any day and the same
  'Attack! / Leave' card comes. It is gone only when it is destroyed, and then the map shows it gone.
- Retreat is a tool, not a lock: 'If you can not win, retreat to fight another day' (the loading-screen tips). Retreating
  costs renown; it never shuts the place.

## 3. THE REAL WORLD AND OUR OTHER DEPARTMENTS

- A flyer on a pole does not walk you anywhere. A woman sitting on the curb asks you when you walk past her, not when you
  are across the street minding your business. A place you ran from is still there tomorrow.
- VALHEIM (the map, rule 243): the sign marks the boss on your map; you go when you are ready.
- OUR OWN LAW: the second votes (9/23): 'A person who wants something STANDS THERE and can be walked past; an ask is a
  person in a place, never a stop.' The 9/24 overworld law: events may stop the party ON THE ROAD (a face, 2 or 3
  choices, never in the first minute). Rule 537(d): nothing pops up; the road event stays, plain.
- WHAT MADE THE BAD VERSION BAD: the ask came on a clock instead of from his walk, and the yes turned into a walk he did
  not tap. A card that walks you is the game playing itself.

## 4. THE COOKED DESIGN: WHAT HE SEES, MINUTE BY MINUTE

- 0:00, a new game: the first town, as now. He leaves when he wants.
- On the map: THE POT's flyer blinks on its pole a few blocks off (pointed out), the radio's rumour is on the phone's
  feed (a line from a person). Nobody stops him. If he never touches the screen, nothing happens: the party stands, the
  clock runs, no card, no fight.
- He walks somewhere (his tap). Once the first minute is over, and only while HIS OWN WALK is under way within sight of
  the flyer (the fog's own sight radius, so she is someone he could see), TIA CARMEN on the curb calls out: the road
  card, her face, her line, two answers. YES: 'Gracias. Look for the black smoke...' and one button, GOT IT. NO: her line
  and GO ON. Both close the card and his own walk carries on where HE was going. Nothing walks him to the flyer.
- If his walk passes the flyer, it is read (as now): the camera shows THE KITCHEN (pointed out), then one of his men reads
  it out, ONE button, GOT IT, under it the place's name. His place is a skull on his map; he taps it when he wants to go.
- At the door: his face, his title, his tip, ENGAGE or FALL BACK (as now; Battle Brothers' 'Attack! / Leave').
- He runs (RETREAT) or FALLs BACK: he is stepped two blocks off as now (the get-away of rule 413 stands for everything that
  comes AFTER him: crews, packs, hunters, THE CLIMB's riggers). A BOSS AT HIS DOOR NEVER COMES AFTER HIM, so it never holds:
  any day he walks back onto the door, the same card, the same choice. THE FILTER's machines stand their posts the same way.
- Only a fallen boss is gone, and the map says so: his place painted AFTER, his name grey, the place's door (as now).
  No boss moves or dies without him today (measured: nothing but the player's fight calls the map's fell()).

## 5. WHERE EACH FIX LIVES (rule 495: at the root)

- The ask on a timer and the two GO buttons: slices/bohemia_bosses.js (this lane's file): the asker is met on his walk in
  sight of the flyer; walkTo() is deleted (no card of this file can walk the party any more).
- The hold that never lets go of a still enemy: the encounter now SAYS what it is. A boss's door (slices/bohemia_his_map.js
  startFight) and a machine at its post (slices/bohemia_bosses.js machineFight) are sent with `waits: true` (it stands where
  it is; only his walk reaches it). RUN's meetBackHolds (slices/BOHEMIA_CITY_WORLD.html) reads it as aimed: one marked line
  in the hold that owns the rule, no flag faked, no timer, nothing switched off. A crew that hunts him (riggers, packs,
  hunters, raiders) carries no such word and is held exactly as rule 413 says.
- THE GATE (560(d)): gates/nothing_drags_him_gate.js, the demo, phone upright, played as he plays: a new game, the minute in
  the first town, LEAVE, a minute on the map untouched (the party has not moved, no card, no fight, no walk); his own walk
  near the flyer (she asks, no button walks him); the flyer read (no button walks him); THE POT engaged and RETREATED on day
  1; the clock to day 20; his own walk back: his card, his face, ENGAGE and FALL BACK; FALL BACK and back again: the card
  again; ENGAGE: his fight with him in it; every boss's door message through RUN's own hold after a retreat: none held;
  planted fails (a party that moved, a door sent without the word) turn their checks red.

## 6. THE CLIMB AND THE SURVEYOR, READ AGAINST 560 (BOSSES FOUR's NEXT as the coordinator named it)

- THE SURVEYOR: his hole only puts his side back under the static (the fog); his door is still a skull on the map and the
  map's walk still reaches it. His door's message goes through the same fix (E1 lists him). Nothing else to change.
- THE CLIMB: measured by reading slices/bohemia_bosses.js (13): his RIGGERS come off the hoist and hunt the crew in sight.
  After a RETREAT (riggersEnded does nothing unless they lost) or a FALL BACK (they only stand off a step), the same crew
  re-arms three blocks out and walks back onto him; RUN's get-away hold (rule 413, rightly, they hunt him) refuses their
  fight every time, so they tail him forever and never fight again: the 'crawling up my ass' of rule 413 (Paolo 11/6), and
  THE CLIMB's hunt is dead for the rest of the game, a boss locked by a retreat.
- BATTLE BROTHERS: a party you retreat from goes about its business; its camp keeps sending new parties out on its clock.
  OURS: the crew he got away from goes back up the hoist with its wounded (the 'down' a beaten crew already has) and never
  comes at him; the next day ('back_days', the row's own number) A NEW CREW comes down and hunts as before, under its own
  name in the fight's word ('riggers:THE CLIMB:<crew>'), so RUN's hold keeps only the crew he escaped.

[bb Battle Brothers never moves your company for you and never shuts a place you ran from: the camp is there tomorrow with the men who lived]
[analog horror: the flyer is still stapled to the pole the next day, and the day after that, and the smoke never stops]
