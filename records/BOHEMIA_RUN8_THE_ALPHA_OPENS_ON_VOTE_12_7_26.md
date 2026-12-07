# RUN EIGHT: THE ALPHA OPENS ON VOTE (12/7/26, VAMILY rule 579, ask row 1005)

His words (12/7): 'I'm trying to open the alpha so I can do some of the voting shit, and it keeps opening up the game. Why is it
loading the game? If I want to play the game, I'll play the fucking demo, bro. Why is the game in the alpha?'

Build: BUILD 12/7e - THE ALPHA OPENS ON VOTE (commit 4c3b26cd2 before the push; the card names the sha that landed). Tab: VOTE (the alpha opens on it); the game is behind the alpha's RUN tab and in the demo.
Picture: records/target/RUN_EIGHT_THE_ALPHA_OPENS_ON_VOTE.webp (before, now, RUN tapped, and the laptop), registered in the VOTE tab
as run8-the-alpha-opens-on-vote-12-7.

## 1. MEASURED BEFORE (main 1afbfcc0, served like Pages, a phone 390 x 844 with touch and a laptop 1366 x 768)

Sampled at 0.5, 1.5, 3, 6, 10 and 15 s after the page started:

| visit | what was on the glass | the game behind it | VOTE |
|---|---|---|---|
| phone, fresh | the door: the picks (crew name, origin, fights, shelves) and BEGIN | city frame built at 1.5 s; 14 game files (CITY_WORLD at 1.6 s, then the tiles and props) | never, in 15 s |
| phone, a save | the title: NEW GAME / CONTINUE over the camera feed | city frame built by 1.5 s; 14 game files from 0.7 s | never, in 15 s |
| laptop, fresh | the door | the same, from 0.65 s | never |
| laptop, a save | the title | the same, from 0.67 s | never |

THE CAUSE, three places in slices/BOHEMIA_ALPHA_0_9.html: (1) `__loadKick` ran `__loadStart` at the page's load, which tapped the RUN
tab behind the loading screen (the city iframe is built inside that tab's handler); (2) the title's boot (`__THE_ALPHA_SAYS_CONTINUE__`,
UI FIVE 11/26) showed CONTINUE / NEW GAME over a save, else the door's picks and BEGIN stood; (3) the door's click handler tapped VOTE
only after BEGIN (the 9/20 and 9/22 landing). Two more things ran for the game on open: the world's warm-up fetched the city's 12 tile
files 2 s after load, and the settings gear treated a hidden door as 'the game is up'.

## 2. THE FIX, AT THE ROOT (rule 495)

ONE OWNER: engine/bohemia_workshop.js (new, loaded first in the alpha's `<body>`, after the demo's flag in the head). `BOH_WORKSHOP`:
- `on` is true only in the workshop (`!__BOHEMIA_DEMO_BUILD`); in the demo every method is a no-op, so the demo is untouched by
  construction (its cut carries the script tag and nothing changes).
- it marks `<html class="workshop">`; CSS hides `#front` (the door) and shows `#app` from the first paint until the game is asked
  (`workshop-game`).
- `land()` (called once, right after `#app` closes, before the 4 MB of scripts below it): VOTE's tab and panel lit, `#voteFrame` given
  its `data-src`, and a capture listener on the RUN tab: his first tap asks for the game and only that (`stopImmediatePropagation`), so
  the game's own boot taps RUN itself down the one path it has always booted down.
- `ask(why)`: the game is asked; runs what waits for it (`then(fn)`).
- `resting()`: the workshop with no game asked. The places that used to boot or show the game on open ask it.
- A NEW GAME over a save reloads the page from inside the game (the title's forget, sessionStorage `bohemia.title` = `new`); the owner
  reads that mark and asks for the game again, so the reload lands on the new game's door, not on VOTE.

THE CALL SITES (each names the owner, none carries its own rule):
- `__loadKick`: resting, it builds the shell's UI once (`__buildUIOnce`, so a later boot does not wire every tab twice) and boots no
  game; the page's boot registers itself with `BOH_WORKSHOP.then` (kicked when he taps RUN and the page is whole; a page still arriving
  is kicked by its own load).
- the title's boot: resting, it waits (`then(boot)`); after RUN it runs exactly as before (the title over a save, the picks and BEGIN
  without one).
- the door's click handler: the VOTE tap after BEGIN is gone; he asked for the game, so BEGIN leaves him on RUN.
- the world's warm-up: resting, it fetches nothing.
- the settings gear: resting is not 'the game is up' (measured: the gear stood over the VOTE page's first line).

AND ONE THING THE NEW LANDING EXPOSED (rule 480(c), 'never choppy'): the CHARACTER tab's three boards (hair, family, the thirteen
outfits) were built on timers 1.2 to 2.4 s into the boot (OFF THE BOOT PATH, 8/19, when the boot sat behind the door). On VOTE that was
one frozen task right after the cards drew: on a phone profile with the CPU slowed four times, 2.7 to 3.2 s (outfitBuild 3.0 s of it,
CPU profile). They are now built on the CHARACTER tab's first opening, the way its handler already built the outfits ('built on first
sight'). After the cards draw the worst task is 145 ms at 4x (was 3,244). The old alpha had 35 long tasks in the first 25 s (worst
5,377 ms) and never reached VOTE; the new one has 16 (worst 462 ms, during the page's own parse, before the cards).

The patch census (tools/bohemia_publisher_read.js, gate THE PATCH LAYERS ONLY GO DOWN): the alpha reads 37 blocks / 358 hook lines,
exactly main's; this change adds none (the owner is a module, not a marked block; the call sites name the module).

## 3. MEASURED AFTER (the same visits)

| visit | 0.5 s .. 10 s | game frames | game files | after RUN | through the door |
|---|---|---|---|---|---|
| phone, fresh | VOTE lit, p-vote, the queue in its frame, 12 cards | none | 0 | the picks and BEGIN, city frame built | BEGIN: RUN, the city, play begun |
| phone, a save | the same | none | 0 | the title with CONTINUE | CONTINUE: RUN, the city, day 5 |
| laptop, fresh | the same | none | 0 | the picks and BEGIN | RUN |
| laptop, a save | the same | none | 0 | the title with CONTINUE | RUN |

Light share of the glass at 4 s (the VOTE page's paper): 0.73 on the phone, 0.83 on the laptop (the door reads under 0.1).
The CHARACTER tab tapped: its boards build at once (11 hair, 8 family, 26 outfit pictures).

## 4. THE GATE AND THE CHECKERS

gates/the_alpha_opens_on_vote_gate.js (new, in the suite as THE ALPHA OPENS ON VOTE, through the one driver): V1 VOTE lit at 0.5,
1.5, 4 and 10 s (read inside the page on its own clock, from the driver's arm); V2 no game frame, no game file on the wire, no load
started; V3 no title, no door drawn, no NEW GAME / CONTINUE / BEGIN, no game gear; V4 the cards drawn; V5 a real picture's light share;
V6 RUN tapped by a finger brings the game's door and the city; V7 through it he stays on RUN; V8 no page error; D the demo still opens
on its own title; P PLANT: the owner switched off (the old boot) turns V1, V2 and V3 red. 31 passed, 0 failed.

THE FINGER, SHARED: tools/bohemia_open_the_game.js `openTheGame(page)` taps RUN the way a thumb does (scrolls the tab bar to it, taps
its middle, a mouse where there is no touch; the tab's own click as the belt); a no-op on the demo. Wired into the two shared
procedures (tools/bohemia_through_the_title.js `throughTheTitle`, 139 files call it; tools/bohemia_drive_the_demo.js after its goto
and its warm-up reload, 85 files ask it for the alpha, `d.openedTheGame()` says what it did) and, one line after the page opens (190
lines), into every checker that opens the alpha and goes on to the game by itself: 163 JavaScript checkers and tools and 34 Python
ones (their embedded scripts). The rest open the alpha only to call the bench's drawing code, which needs no game, and are left as they are.
tools/bohemia_faction_picture.js opens the CHARACTER tab before it reads the outfit board.

Checkers run on the finished tree (main 1afbfcc0 plus this change; the landing, VOTE, demo and census ones again after the rebase onto
0b5ca8d9c, the same):
- THE ALPHA OPENS ON VOTE 31/0.
- VOTE TAB 65/1: the landing leg (now at open, no door, no game) and the gear's VOTE door green; the one red is the registry's three
  WORLD 29 cards with kind 'art', not one of the tab's kinds (red on main, WORLD 29's).
- THE VOTE CARDS PLAY 16/0 (the card reached the way he reaches it now: open the link, find the card).
- THE VOTE TAB IS NEVER CHOPPY 7/0.
- DEMO BUILD green (the demo is exactly the cut), THE DEMO BOOTS LIGHT 12/0, A FRESH PHONE SEES THE DOOR 9/0, THE FRONT DOOR 7/0,
  ALPHA LOADS 20/0, HAIR 39/0, PAGES PUBLISH 31/0, HANDOFF 10/0, THE DRIVER SAYS WHAT IT OPENED 6/0.
- The same as main (named, not mine): THE PATCH LAYERS ONLY GO DOWN 8/3 (the city world and the fight pages, CAMP EIGHT and COMBAT
  THIRTEEN; the alpha at main's count), ONE DRIVER 2/1 (244 on a baseline of 215 on main; this gate goes through the driver, so it adds
  none), FACTION COLOUR 29/9 (quarantined), ONE WORLD TAB's 36 silent-skip reds (quarantined; tools/bohemia_eyes_every_door_fights.js's
  RUN click, hidden from it on main by a comment-stripping quirk and exposed by this change, is made loud), FRONT DOOR (frontdoor_gate,
  quarantined, crashes on load as on main), TIME PASS 30/2 (quarantined, its recorded line).
- The suite table: row WHAT YOU ARE TOLD IS WHAT YOU FIGHT (BESTIARY ELEVEN) had no `slow` field, so the gate table refused to run any
  gate at all; given True (a 3-minute browser walk).
- Full suite: unmeasured since 0b5ca8d9c (the browserless tier alone did not fit a 10-minute run here: 200 of its rows in 590 s).

The stopwatch (rule: RUN re-runs it with a cut): THE DEMO (BUILD 12/7e, demo dd4e9f32), title 1.5 s, the door 16.7 s on the 4x phone
profile, median of 5 (16.4 to 25.8); 8.3 MB before the door.

## 5. ROUTED (not this lane's this round)

- WORLD 29: three VOTE cards (world29-the-yard-is-a-building-12-6, world29-caravans-and-the-mob-get-their-gyms-12-6,
  world29-the-cartel-gets-its-gym-12-6) carry kind 'art', which the VOTE TAB gate's list of kinds does not hold: one red on main.
- THE BUILD STAMP lives in the door, which the alpha no longer shows on open: in the alpha it is seen after RUN (the demo shows its own
  stamp on its title). A stamp on the workshop's bench would be the UI LEAD's (rule 565) if he wants one.
- The new-build banner's key (buildKey) packs the letters into the day's slot: 12/6zzzu reads larger than 12/7a to 12/7e, so a page on the last
  12/6 build would not call any of them newer. PLUMBER's or RUN's next round.

[bb Battle Brothers: the game is its own program; the tools you build it with are not in it. The workshop is the tools.]
[analog horror: nothing. The workshop is a desk with paper on it, and the paper is what you see.]
