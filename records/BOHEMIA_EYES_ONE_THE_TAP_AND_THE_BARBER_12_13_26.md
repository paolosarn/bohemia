# EYES ONE: THE TAP THAT LEFT A CARD, AND THE BARBER'S BLURRY MAN (12/13/26)

The coordinator's own eyes (records/BOHEMIA_COORDINATOR_EYES_12_13_26.md), items 3 and 6, handed to EYES ONE.
Paolo 12/13: "you cannot trust your own chats... You have to verify. You have to see what's going on."
Pictures: records/target/eyes_one/ (before_*, after_*). Gate: gates/a_tap_never_leaves_a_card_gate.js (A TAP NEVER LEAVES A CARD, in the suite).

## 1. THE CARD THAT STUCK (item 3; VAMILY rule 618: hover on a computer, press-and-hold on the phone, gone on release)

MEASURED BEFORE, on the demo at 390 x 844 on a touch glass (the coordinator's own size), a new game in its first town:
- A click on the phone's CREW key opened the crew screen and 1.4 s later 'CREW: Your men: their gear, their wounds, their perks.'
  stood over the perk tree. Every time, upright and sideways (before_crew_tap_card_up.webp, before_crew_tap_card_up_sideways.webp).
  The same coordinator picture (a7_crew.png), same words.
- A real finger tap on CREW did NOT leave it (the finger's lift reached the shell and cancelled the hold). The coordinator's tap was
  the mouse click a phone-sized browser sends, and some real phones do the same (a stylus, a mouse on a tablet).

THE ROOT: the card was not HOVER ONE's card (slices/bohemia_hover_card.js). It was the older held-finger tooltip from UI 4
(slices/bohemia_ui_nothing_pops.js, #bptip), which also had a resting-mouse path:
1. the move that comes with a click armed a 650 ms 'mouse resting' timer, and NOTHING cancelled it (not the press, not the click);
   650 ms after the crew screen opened, the timer fired and put CREW's card over it;
2. the held-finger timer was cancelled only by a lift in its own page, so a lift that landed in a screen that had opened under the
   finger would have left it running;
3. a held card stayed after the finger lifted, until the next touch (rule 618, newer, says gone on release);
4. HOVER ONE's card had the same shape in its mouse path (the look waits a frame, so a click's press could land before the timer
   was even set).

THE FIX (both modules, nobody else's code):
- a glass with no input that hovers (a phone: `(any-hover: hover)` false) never shows the resting-mouse card;
- a press, a lift or the wheel anywhere in the game cancels every page's waiting card (each page's timers ride on that page's own
  entry in the watched list, so a page that is gone takes them with it: PLUMBER 15's no-leak rule);
- a card shows only if its thing is still the top thing under the pointer when the wait ends, through every frame up to the glass
  (a screen that opened over it says no);
- a held card goes the moment the finger lifts (the lift is still not a press: the click after it is eaten, as before);
- the four-a-second watcher puts away a card whose thing a screen has covered since it came up;
- HOVER ONE's card: the same 'still on top' check on both its timers, no mouse card on a glass that cannot hover, and a lift
  anywhere in its page ends the finger's wait.

WHERE THE CARD HOOKS, EACH TAPPED (gate K1 to K6): the phone's keys (PLAY, CREW, RELATIONS, SETTINGS, and HEAL last on the map), the
map's towns and his company (no band was on the glass on this seed; the band card's own leg is HOVER ONE's M3), the crew screen's men
and stash pieces, the fight's men, and a page of the gate's own where a key's screen opens over it. A finger and a click on each: no
card. A held CREW still shows its card and letting go ends it with nothing opened.

AFTER: after_crew_tap_upright.webp, after_crew_tap_sideways.webp: the crew screen, no card.

## 2. THE BARBER'S BLURRY MAN (item 6; the 9/21 law THE GROUND MAY ZOOM, THE PERSON MAY NOT)

MEASURED BEFORE (before_barber_up.webp, before_barber_side.webp): his art is a soft 3-D render 28 x 108 pixels (the kit's body box,
slices/man_kit/kit.json). The chair (engine/bohemia_main_man.js) drew it at 3 of the page's points for one of his upright and 2
sideways, on a canvas the page's size, so a phone at 3x stretched it again: 9 of the phone's own pixels for one of his. Smoothing was
already off, so it was blocks of a soft picture: the smear next to the sharp face. (The face is sharp because it is a separate
128-pixel head render drawn smaller than itself.)

NO SHARPER ART EXISTS IN THE REPO: the kit's source models (*.glb) are ignored by git and the render needs Blender's Python, so a
bigger render of him is a CHARACTER / ASSETS job (tools/bohemia_character_the_kit.py render at a higher 'res'), not this round's.

THE FIX: he never grows past his own pixels.
- the mirror's canvas is the glass's own pixels (its page size times the device's), so the browser never stretches it;
- he is drawn at a whole number of the glass's pixels for one of his (3 on a 3x phone, 1 on a 1x laptop), never more than one of the
  page's points for one of his, smoothing off (__MAIN_MAKER.body says it: dz, dpr, canvas, smooth);
- upright, the mirror is as tall as he and its buttons need (172 points) instead of a dark well over a small man; the rows below take
  the room it gave back: the five CLOTHES tiles stand 3 + 2, centred, each tile the size he fills at his own pixels;
- the CLOTHES tiles' man is capped the same way (never more than one point for one of his).
Sideways and on the laptop the layout is unchanged; he is sharp and the same size as the tiles.

AFTER: after_barber_upright.webp, after_barber_sideways.webp, after_barber_laptop.webp.

## 3. THE GATE (A TAP NEVER LEAVES A CARD, gates/a_tap_never_leaves_a_card_gate.js, about 4 min)
K1 every phone key tapped by a finger: no card. K2 the same keys clicked: no card. K3 a held CREW shows its card, let go gone in
0.4 s, nothing opened. K4 the map: a town, his company, HEAL: no card. K5 the crew screen's man and stash piece, the fight's man: no
card. K6 a key whose screen opens over it: no card on a touch glass or a laptop; a resting mouse's card goes when a screen covers it;
a held card goes on the lift. B1 the barber's man at a whole number of the glass's pixels, never past one point, smoothing off, every
block of him one colour (upright 3x, sideways 3x, laptop 1x). B2 the CLOTHES tiles' man never past his own pixels. B3 upright he fills
at least half the mirror. E1 nothing threw. --plant (the old tooltip and the old 3x mirror served in memory): K6 and B1 red (4 red).
First run: 12 passed, 0 failed; planted: 3 passed, 4 failed (the four it must).

RE-AIMED: gates/nothing_pops_voices_clear_gate.js N4 on RELATIONS read the card 600 ms AFTER the finger lifted (its 11/2 premise: 'the
next touch anywhere puts it away'); rule 618 (12/12, newer) says gone on release, so it now reads the card while the finger holds it and
adds 'let go, it is gone'. Before the re-aim, with the fix: 2 red (the two 'stands clear of the phone' reads, nothing to measure after
the lift); after: 40 ok, 0 failed.

NEIGHBOUR GATES THIS ROUND: THE CARD UNDER THE FINGER 13/0, THE MAKER PLAYERS LOVE 18/0, MAKE YOUR MAIN GUY 15/0, THE BARBER'S DOOR 8/0,
THE PERK TREE READS 29/0, NOTHING POPS (re-aimed) 40/0, DEMO BUILD 25/0, PAGES PUBLISH 31/0, A TAP NEVER LEAVES A CARD 12/0 on the
merged tree (main ba47feb49 + this). ONE COMPARE IN THE SHOP: 72 ok, 18 red on the tree before the rebase; every red is the shop's own
layout (rows reached, the compare strip, pieces under ss-facts), none reads a card; STORE THREE's 12/13o rebuilt that screen since.

## 4. ROUTED (not this lane's systems)
- CHARACTER / ASSETS: a sharper render of the main man's kit for the mirror (the real fix for a BIG sharp man; this round made him
  honest, not bigger).
- UI SEVENTEEN: the coordinator's item 4 (the perk tree reads faint over a busy town) is still true in after_crew_tap_upright.webp.

[bb] Battle Brothers' tooltip comes from the pointer resting and goes the moment it moves or clicks; a click is never a hover.
[analog horror] nothing new drawn; the card keeps its tape.
