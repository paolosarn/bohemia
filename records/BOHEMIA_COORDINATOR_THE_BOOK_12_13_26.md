# THE BOOK: THE FIGHT'S SECOND LOADING SCREEN (the coordinator, 12/13/26)

VAMILY rule 641, ask rows 1161 to 1163. His words, of THE LAST POLICE DRONE:

> 'OK, the combat loading page is decent. I like it. Your screenshot isn't as HD as I would like to hope that's just an accident
> because of screenshot purposes try to make one more in a completely different direction. Still try to impress me. You did a lot
> and I do like it so I do like that loading screen for combat.'

Then: 'Wheres the second combat loading screen' (it was not made yet when he asked; the computer was held by the gate suite; the
coordinator stopped the suite and made it, and runs the suite once at the end for everything).

## THE HD ANSWER (ask row 1162)

It was not only the screenshot. THE LAST POLICE DRONE was drawn at the feeds' 432 x 768 and his phone (1170 pixels across) stretched
it 2.7 times. Both reels are now drawn at twice that: 1536 x 864 a key wide, 864 x 1536 tall, laid in a grid (twelve HD keys in one
strip would pass WebP's 16,383-pixel limit), the codec's blocks lighter. The page asks only for the reel the next fight will show, in
the shape of the glass, a few seconds after the game is up.

## THE BOOK, THE DRONE'S OPPOSITE

Warm, crowded, inside, money. A dead casino's sportsbook still takes bets on real fights, and tonight the fight is yours.

- The wall of screens is dead but one, and that one shows THE LAST POLICE DRONE's feed of your street, key for key: the two reels are
  one night, seen from the sky and from the room where the city bets on it.
- The odds are chalked on a slate under a work lamp: THE NEW CREW v THE HOUSE 3 - 1; FIRST MAN DOWN: THE NEW CREW, EVEN; HOW MANY DEAD,
  OVER 3 1/2, 2 - 1; WHO WALKS OFF WITH THE BATTERIES 5 - 2; THE NEW CREW RUNS 9 - 1; PAID IN BATTERIES. NO CREDIT. NO REFUNDS FOR THE
  DEAD. Last night's fight struck through: THE DOGS v THE LOCKSMITH, PAID. (Morbid realistic, rule 526; the slate is the world's own
  sign, rule 644 (d).)
- The crowd stands in the dark between the sportsbook's carrels with its back to you, lit by the screen. When the screen flashes with
  the gunfire the whole room flashes with it; on your shots one man throws his arm up.
- At the cashier's cage a man pays his bet in a car battery and sets it on the stack on the beat (the three of the bar); the bookie
  behind the gold bars. Candles and battery lamps on the counters.
- The medium: a second-generation VHS dub, the copy of a copy (his word on the VHS UI, 12/13: 'I like a copy of the copy'): the colour
  smeared right, the deck's edge ring, the tracking band drifting up the bottom across the bar, the head-switching tear, warm lifted
  blacks; HD underneath.
- The sound (CC0 only): a crowd made of ESC-50's laughing, coughing, breathing and footsteps, slowed and far back; the drone's own
  sound through a television's small speaker; on the three the battery set down (a door knock, slowed, on marble) and a short cheer
  of hands after your shots; the cage's clock.
- The words the page draws: chalk, BETS IN and a tally that fills as the fight really loads (never a timer), then a red BOOK CLOSED
  stamp on the last key, and the fight.

## HOW THE TWO PLAY

Each fight rolls one of the two, never the same twice running (window.__FIGHT_LOAD_REEL holds one). His VOTE card for THE BOOK asks:
keep both rolling, only the book, only the drone, or another stab.

## THE FILES

- tools/bohemia_coordinator_the_book.py (render and post), tools/bohemia_coordinator_the_book_sound.py
- slices/crashbox/fight_book_wide.webp, fight_book_tall.webp, fight_book.mp3, fight_book.json
- slices/bohemia_fight_drone.js now rolls the reels (REELS = drone, book)
- gates/the_fight_has_its_own_loading_screen_gate.js checks both reels, their HD grids, and a live road fight for each
