# THE COORDINATOR'S OWN EYES, 12/13/26 (ask rows 1126, 1127)

Paolo 12/13: "you cannot trust your own chats... You have to verify. You have to see what's going on." So the coordinator played
the build itself: Playwright, iPhone size 390x844, the demo served from main (the live host is blocked from the coordinator's
container; the deployed sha 1e9d4ad30 is inside main). A new game, start to the first town, the crew screen, the smith.
Screens: records/target/coordinator_eyes/.

## WHAT I SAW WORKING
- The title: the night water pictures rotate (the fountain, the intake). Clean. (a0_open, a1)
- The first town (REMNANTS / CARTEL): real things, no signs on sticks: a man at a burn barrel with a WORK sign, a bar of bottles;
  the phone in its corner with LEAVE. (a6)
- The crew line: bare faces, one crop, every slot the same size, one mark at most. (a7_crew)

## WHAT I SAW BROKEN (each routed below)
1. THE PHONE IS GONE IN THE SHOP (screen law 16): the smith's sheet covers the whole screen; BUY IT sits outside any phone (238).
   (a7) -> SWEEP TWO (the town frame: the sheet beside the phone, the phone never leaves) and STORE THREE (inside the shop).
2. THE SHOP'S LAYOUT: an empty bag of 36 slots fills the middle; the compare band is an empty block at the bottom; the hint
   'More room: a hand cart at camp...' shows at 0/36, not only when full (635(b) says under the limit; at 0 it is noise). (a7)
   -> STORE THREE (layout), TEACH line -> SWEEP TWO (teach timing).
3. A HOVER CARD STUCK OVER THE CREW SCREEN: one tap on the phone's CREW key opened the screen AND left the key's hover card
   ('CREW: Your men: their gear, their wounds, their perks.') sitting over the perk tree. On a phone a tap is not a hover. (a7_crew)
   -> not in a running lane; PATROL ONE or the next UI lane.
4. THE PERK TREE AND STATS ARE SEE-THROUGH OVER A BUSY TOWN: the lower perk rows are faint against people and buildings behind;
   hard to read upright. (a7_crew) -> UI SEVENTEEN (the one look: data over a low-opacity backing must still read).
5. NEW GAME MOVES: on the fountain title it sits at y 613, on the intake title at y 410; the one button jumps between pictures.
   (a0_open, a1) -> UI SEVENTEEN (the title).
6. THE BARBER'S BODY IS BLURRY: the big figure in the middle of the character maker is smeared and low-res next to the sharp
   face portrait. (a5) -> not in a running lane; ASSETS (old or stretched art, screen law 15).
7. THE NEW-GAME WAIT: about a minute headless from BEGIN's screen to ready ('PUTTING PEOPLE ON IT 5 OF 6'), and the WAIT box sits
   on top of the HINTS row. (a2) -> UI SEVENTEEN (overlap); the wait itself to the next PLUMBER/speed lane.
8. THE MONEY: FULL SHELVES is the default ('you start with more, and jobs pay 50% more'), one reason a day-52 company holds 40K
   batteries. (a2) -> ENDGAME ONE (the money).
