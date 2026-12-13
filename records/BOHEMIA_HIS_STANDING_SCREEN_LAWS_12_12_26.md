# HIS STANDING SCREEN LAWS (coordinator, 12/12/26)

Paolo 12/12: 'every time I have to clean one little thing, that's something you should already know.'
Every lane that puts anything on a screen reads this page FIRST and checks its work against every line before it ships.
The full text of each rule is in VAMILY.md; this page is the short list, newest first. Newest date wins.

1. EVERY BUTTON LIVES ON THE PHONE (rule 238, 10/26, said again 12/12 in 238(h)). Anything he presses on the map, in a
   town, in camp and in the fight sits on the phone in his corner, tinier if it must be. Not beside it, not under it,
   not floating on the map (the map's YOUR PLACE button broke this; the fight's line-up broke this). Only the board's
   tiles, a town's buildings, the map itself and the hover card are pressed outside the phone. THE PHONE NEVER GROWS.
   Before turn one of a fight, the phone's screen is the line-up. Gate: gates/every_button_on_the_phone_gate.js.
2. THE PHONE NEVER COVERS THE SCREEN (rule 542).
3. SMALL, CLEAN, ONE VHS LOOK (rule 607, 597(f), 565). Smaller buttons than you think; data floats over a 20 to 40%
   VHS backing, never an opaque box over the world; everything fits every step of the UI size setting; old words and
   leftover UI are deleted, never hidden.
4. THE MAP SAYS LESS (rule 608). No labels for off-screen places; one tiny mark per town; no extra text.
5. NO BOSS TROPHY ON THE PHONE OR THE MAP (rule 568, 568(b)). Every beaten boss's benefit lands at his settlement
   as something he sees and uses there; passive where it can be; no 'COOK: HEAL YOUR MEN' style buttons anywhere.
6. NO SHUTTERS AND NO RED X'S (rule 620). A shop a town lacks is a plain dark building.
7. THE FIGHT FACE (rule 605, newest (m)). A rounded-square pixel face over each man. Its WHOLE fill is the data
   colours, nothing else: three thick horizontal bands for his men (stamina, armour, health), two for enemies
   (armour, health). The eyes and mouth are drawn on top of the bands and carry the mood. No mood colour, no neutral
   area. No numbers and no words on the board (605(i)).
8. NOTHING POPS UP; TEXT COMES FROM A MOUTH (9/20 law). Nothing forced in the first second (second votes).
9. NOTHING ON THE FIGHT SCREEN BUT WHAT HE NEEDS (605(k)).
10. EVERY SCREEN OPENS OUT OF THE PHONE AND BACK INTO IT (rule 609).
11. THE STATS SPELL BOHEMIAN, in that order, everywhere (rule 615).
12. ANALOG HORROR FOR EVERY PIXEL AND EVERY SOUND (9/20 law); the night water he loves is the bar (617).
13. NO PLACEHOLDER EVER (rule 634, Paolo 12/13: 'You can't just fucking put like a black sign with a black stick
   underneath and call it a day for our game... It can never happen like this ever again, bro. Ever.'). Every spot he
   can tap in a place is a REAL THING in that world, drawn with thought: the men looking for work, the bar, the junk
   you can dig through, each its own object you would see on that street. Never a dark box with a word, never a
   generic sign on a stick, never a silhouette icon standing in for a thing. If you could not show it to him proudly,
   it is not done.
14. A FEATURE IS A DESIGN, NOT A BUTTON (rule 634(b)): who gets it, where, why, and what he sees when it pays out.
   Scavenging is a low-tier place's thing, and what you find shows as the things themselves, not words.
15. NO OLD ASSET, NO STAND-IN WHILE LOADING (Paolo 12/13, a screenshot of a band on the map drawn with the first
   3-D test mannequins pulling a wagon: 'What's up with these old ass ugly assets... I see these guys load in before
   some of the other shit too'). Nothing on screen is drawn with superseded art, and nothing shows an old stand-in
   while the real art loads: it waits, invisible, and appears once, as itself.
16. ONE GAME, ONE PHONE (Paolo 12/13, a screenshot of the scavenge game with its own panel where the phone should be:
   'it doesn't have the phone in the correct place. It looks like it's a different part of the game. When the
   phone's on the screen, I don't know why we don't incorporate it more'; the first votes: one game mode, same
   screen, same buttons). Every screen, minigames included, has THE phone in its one place, the same phone; a
   minigame's controls and readouts live inside it. No screen gets its own panel, its own bar, or its own look.

17. EVERY SCREEN ON HIS PHONE AND ON HIS WIDESCREEN LAPTOP (Paolo 12/13: 'You don't know how to serve me for my
   phone and then my widescreen laptop monitor'). Every screen is checked at three sizes before it ships: a phone held
   upright (390x844), a phone on its side (844x390), and a widescreen laptop (1920x1080). On the laptop the game uses the
   width: nothing stretched, nothing tiny in a corner, no phone-shaped strip in the middle of a black screen, the phone
   in its one place and the same size it reads on the phone. If one of the three is broken, you are not done.

18. BUILT TO BE TRANSLATED (rule 644, Paolo 12/13: 'build the UI in the right way so that way when it's time to implement... we'll be
   able to do so'). Every word he reads comes from a words file by its id, never typed into the code; a sentence is one whole line
   with slots, never glued from English pieces; every box grows, wraps or scrolls and must survive words 40 percent longer with
   nothing cut; no word he must read is baked into a picture; numbers and money through one formatter.

Before you ship: screenshot every screen you touched at phone size, upright and sideways, AND on a 1920x1080 laptop, and check it against this
list line by line. If a line is broken, you are not done.
