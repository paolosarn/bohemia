# FIGHT SCREEN 4: THE WAY IN IS CLEAR (BUILD 11/28v)

VAMILY rules 482, 495; the coordinator's routine 'FIGHT SCREEN 4: the next unclear thing' (11/28 19:26): 'the next thing on the fight
screen that is not clear and punchy yet (play five fights on a slowed phone, upright and sideways, and fix what a new player would
miss), and fold this lane's marked blocks into its module where PLUMBER 9's gate names them'. draft:true, STAND-IN until he votes.

## THE FIVE FIGHTS (tools/bohemia_fight_screen_the_walk.js, the demo, first second to end screen, the glass read at every still)

| fight | what a new player meets that is wrong |
|---|---|
| road crew, upright | 0.3 to 3.5 s: the map's way in (slices/bohemia_motion.js, the dive) burns REC and its running timecode over the glass's top corner, and the fight's first sentence types UNDER it: 'D1 06:05:06:08' across 'Leave the ba...', REC on the speaker's face. By 5 s the overlay is gone and the sentence half-read. |
| road crew, on its side | the same; and twice in one fight a hit's chance over a man near the top edge stood 3 to 6 points off the glass ('29%', '45%' at y -3, -6) |
| beasts, upright | clean (his man says why; two BITE tags stack over one man and read) |
| beasts, on its side | clean |
| a champion's crew (tools/bohemia_fight_screen_the_champion.js, the round before) | clean after 11/28c |

## WHERE THE CAUSES WERE, AND THE FIXES (rule 495(e))

1. THE FIRST SENTENCE UNDER THE TIMECODE. Cause: the fight's open clock (UI.t0, UI.openUntil) starts when the board is baked behind the
   dive, not when he can see it; the why line waited for the clock, never for the way in. Fix where the line is owned (slices/BOHEMIA_FIGHT.html,
   the why line's own section): `wayInOver()` asks the dive itself (BohemiaMotion.dive.state() is 'off' only after REC has faded) and
   whyOpen waits for it (UI.whyWaited keeps how long). A fight with no dive (the bare page, a camp) has nothing to wait for. The lesson and
   the crew's calls already wait for the sentence, so they follow. Measured after: REC alone for its 2.3 s, then the sentence on a clear top
   (3.5 s still), every 100 ms sample of 69 upright and on its side.
2. A TAG OFF THE GLASS. Cause: four placers each laid their tag over a man's head with the same two copied lines and no edge (the landed
   number, the breath back, the wind taken, the hurt tags). Fix: one placer, `tagOver(el, v, gap, k)`: centred over his head, the k'th of a
   stack above that; where the glass has no room above him it stands under his feet, and never past either side. The four call it.

## THE FOLD (rule 495(c), PLUMBER 9's census)

The man's sheet was a builder (`drawer`) REASSIGNED TWICE by wrappers (UI THREE's eight bars, then THE MAN'S SHEET's fit and its
rebuild-only-on-change), and `weaponCard` once (the newest copy silently winning; the census's 'overrides'). Now drawer() is one function
in the same order (the signature check at its head, UI THREE's fightBars and sheetLayout at its end) and weaponCard lets the sheet go at its
own head; the wrapper block (__THE_MANS_SHEET__, THE WRAPPER) and UI THREE's wrapper are gone. The fight page: blocks 29 -> 28, overrides
3 -> 0, hook lines 427 (the ratchet tightened). THE MAN'S SHEET 7/0, STATS ARE BARS AND ARROWS 38/0, ICONS NOT NUMBERS 8/0, A CHAMPION
READS 9/0 (its sheet leg both ways) hold it.

## ALSO: A CHAMPION'S NAMED PIECE SAID BY ITS NAME

ARMORY 3's BUILD 11/28p (the champions' pieces) swaps a champion's weapon for his named piece at the deal, before the champion's read: the
read said it by its plain kind ('HIS BLADE'). engine/bohemia_champion.js prizeOf now says a named piece (armory.json 'named') by its own
name (champions.read.prize.named '{name}'): on the real fight 'ON HIM: THE REPO MAN AND 7 BATTERIES. YOURS IF HE FALLS.'; A CHAMPION
READS C1 holds it (9/0).

## GATE

`gates/the_way_in_is_clear_gate.js` THE WAY IN IS CLEAR (registered) 5/0, upright and on its side: W1 the first sentence never up while
REC shows, read every 100 ms for 7 s (the walk's new sampler, `W.wayIn`), and said after; W2 every tag over a man on the glass; W3 the glass
as a whole clean; errors; planted (the sentence not waiting for the way in, WAYIN_PLANT): W1 red (6 samples under REC, 1.8 to 2.3 s).
Also green on the rebased tree: THE WHY IS A TAPE 5/0, THE WHY LINE 20/0, DEMO BUILD 25/0, PATCH LAYERS R1-R3 (R5 42/41 red on main: the
copied hz/rngOf in four board files, another lane's); GEAR NEVER VANISHES 5/1 is its quarantined V1 (11/10, a man laid up or dead).

## FOR OTHERS

- BOSSES: bohemia_boss_entrance.js has its own onGlass() (elementFromPoint in the parent) for the same question, 'is the fight on the
  glass yet'; the dive's own state (BohemiaMotion.dive.state() 'off') answers it once REC has gone, and the fight page now has
  wayInOver() for it: one place, if the entrance wants it.
- MOTION / COMBAT SIX: the fight's open clock (UI.openUntil) still starts behind the dive; AUTO, the haunting and the calls count their
  first second from the bake, not from what he sees.

[bb Battle Brothers opens a fight with the board and nothing over it; ours lets the tape's REC finish before the first man speaks]
[analog horror: the camera finishes recording before anybody says a word]
