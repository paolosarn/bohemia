# FIGHT SCREEN 6 -- BUILD 12/4w THE HURT SHOWS ON HIM (12/4/26)

The coordinator's round (VAMILY. You are FIGHT SCREEN SIX): FIGHT SCREEN 5's NEXT, in order, at full effort; rules 480, 482, 495, 499(h), 510.
FIGHT SCREEN 5's routine of 12/1: 'make a 10 to 13 man fight read clear and punchy on a phone (who is who, who is hurt, whose turn)'.
12/2k answered whose turn and the big blade; this build answers WHO IS HURT. Rule 145, Paolo 10/24: 'when an enemy gets hurt, or even
your own player... I wanna see blood'. Rule 499(h), Paolo 11/30: 'we need to always think about how battle brothers did it and then we
add to it'.

## NEXT (1): THE FAR OPENING, ANSWERED, NOT CHANGED
FIGHT SCREEN 5 asked whether the first framing of a big fight should open nearer on his line. Rule 288(b) (Paolo 10/26, LOCKED) already
answers it: 'from the map into combat we always want everyone, the enemies to the crew, as zoomed in as possible until we start touching
and moving the camera'. The camera keeps the tightest frame holding every fighter; at twelve a side that is the far stop (0.27). The camera
is not this lane's and his ruling stands, so nothing was sent to COMBAT. The glass has to read at 0.27 instead, which is NEXT (2).

## MEASURED FIRST (the real demo, twelve a side, the walk tool's 'big' band)
- At the far stop each man stands about 40 points tall on the phone (55 on the bare fight page's 6 a side). His bars are 18 by 3 points.
- WHO IS HURT was told by those bars alone: a 3-point line of green or red, packed twelve deep with the bars of the men behind.
- The turn strip of faces cannot carry it: Paolo 11/2 note 9 killed it ('I don't think anyone gives a fuck about which character is next...
  as a visual I think it's just a waste'), so FIGHT SCREEN 5's idea of a hurt man's blood on the strip is dead by his ruling.

## HOW BATTLE BROTHERS DID IT (light research, read in the source)
Battle Brothers' actors have onUpdateInjuryLayer: an 'injury' sprite (blood on the face and the body) is laid on the man himself once his
hitpoints are at or under half (`if (p > 0.5) injury.Visible = false; else injury.Visible = true`, the hexe's override in the Legends mod's
copy, github.com/Battle-Brothers-Legends/Legends-public, scripts/entity/tactical/enemies/legend_hexe_leader.nut); its vampire grades it
twice (two thirds and a third, mod_legends/hooks/entity/tactical/enemies/vampire.nut). It reads at any zoom because it is the man, not a bar.
Its overlay bars (hitpoints and armour) are a separate toggle (Alt, and the options menu). A web search did not settle whether its bars
hold their size as the map zooms out; nothing here relies on that.

## BUILT (slices/BOHEMIA_FIGHT.html, beside the night's cell cache: one module, no new marked block, hook or copy)
THE HURT SHOWS ON HIM. At or under ours.the_hurt_shows.bloodied_at (0.5, Battle Brothers' own line) of his blood a man wears blood on his
face and chest, with a run from each and a spatter; at or under soaked_at (0.25) most of his front is soaked, the belly, an arm, a thigh, and
it runs to the knees (stage two is laid over stage one, so going from one to two only adds). His men and theirs alike; machines and ghosts
never. In the gore's own reds (GORE_COL.blood) with a wetter core, whole art pixels, one of four stainings chosen by his id (mirrored by it).
- HOW: a HurtSheet wraps the sheet a man is drawn from, the way the night's NightSheet does. sheetDraw sends a HurtSheet to hurtDraw, which
  reads his feet and height off the draw itself (hurtAt, set once by blitManNow before his first draw, in the units his draws are laid in)
  and asks hurtCell for that cell stained: the cell drawn as it is (packed, or darkened by the night), the staining laid source-atop so it
  lands on his pixels only, kept in ONE cache with a ceiling (HURT_CELLS_MB 16, the oldest let go first, made a bitmap). The man's picture
  keeper (MANC) treats a HurtSheet as a still sheet, so a hurt man is still drawn once and kept.
- WHERE IT IS LAID: his body (blitManNow), his idles (idleDraw), his held and swung keys (holdDraw, meleeDraw), his crawl (crawlDraw) and his
  armour and helmet (wearOver's tint, so a man in a riot jacket and a football helmet still shows it). Never his gun, his shield or what he
  carries. The hit's red, the punch and the tear on the man you control are drawn off the plain sheet as before.
- THE NUMBERS: records/target/bb/ours.json the_hurt_shows {bloodied_at 0.5, soaked_at 0.25}, tuned:false, for TUNING.
- THE METER: FIGHT_PICS() counts the stained cells (hurt, hurtCells) into held; hurtHeld() for the gates.

## GATE: THE HURT SHOWS ON HIM (new, registered; gates/the_hurt_shows_gate.js, about 4 minutes) 7/0
tools/bohemia_fight_screen_the_hurt_shows.js: the real fight page bare on a phone upright, a crew of six in riot jackets and football helmets
against brigands; two of his and two of theirs at 40%, two of each at 20%, two left whole.
- H1 THE OUTLINE: a cell of each staged man drawn plain and stained: alpha against alpha, 0 pixels off on every man; bloodied reddens 10.1 to
  11.1% of his pixels, soaked 24.3 to 28.0%.
- H2 ON THE GLASS: each hurt man redder on the glass than himself whole, at the fight's zoom (0.29) and the far stop (0.27): bloodied +533 to
  +1,150 device pixels, soaked +1,266 to +1,693.
- H3 the whole stay at level 0. H4 AT NIGHT the outline holds and his crew shows it (theirs stood unseen in the dark).
- H5 IT COSTS NO FRAMES: twelve a side at the far stop, the CPU slowed four times, eight of each side hurt against all whole, alternating three
  times on the same board: 17.4 fps whole, 17.2 hurt (the gate's run 14.7 and 14.1); the stained cells 101, 1.2 MB of the 16 MB ceiling.
- Planted (HURT_PLANT: the fight's hurtOf hands back the plain sheet): H1 and H2 red.
OTHER GATES ON THIS TREE: AUTO AT 4X NEVER CRASHES 7/0 (16 against 30 at 4x, the night cell by cell, the night's same pixels, the demo's
door); EVERY ENEMY READS AT NIGHT 4/0; THE FIGHT DRAWS WHAT HE WEARS 18/1 (H2 headless, '0 wrong of 0 men', not drawing); A MAN IS DRAWN
ONCE 12/3 on this tree and 12/3 on clean main (P8, M3, M7 the same reds); THE PATCH LAYERS: FIGHT 28/456/0 with and without this build
(R2 and R5 red on main, other lanes' hooks and the pasted 'fill').

## THE BIG FIGHT ON A SLOWED PHONE, SAID PLAINLY (rule 480, not this build's cause)
The walk on the demo, twelve a side, the CPU slowed four times (FRAMES=1): the fight on AUTO ran 22 to 27 frames a second (26.6 on the build
before this one, 22.3 after, two different random fights), the worst frame 200 to 250 ms. The controlled bench above shows the blood is not
the difference. The whole twelve-a-side board at 4x is 15 to 17 fps bare: the board's drawing and the glass's hud() (7 to 8 ms a call at 4x,
552 calls in the walk) are where a big fight's frames go. hud() is this lane's: NEXT.

## THE SECOND BUILD OF THE ROUND: AND ON HIS FACE (BUILD 12/4zt - THE FACE BLEEDS TOO)
MEASURED: the face on his card (and the phone's card, which copies the fight's #face canvas when its key changes), the bell's, the
veteran's and the crew's call never showed a wound; the man on the board bled while his face on the card stayed clean.
HOW BATTLE BROTHERS DID IT: its bust in the bar is the man's own sprite layers, so the injury layer is on it too.
BUILT (slices/BOHEMIA_FIGHT.html): faceBlood(g, S, level, seed, ground) after his face is drawn in drawPortrait: at bloodied a split at the
brow running down the cheek and a mark on the cheekbone, at soaked the mouth and the other brow too; whole portrait pixels (S/48), the
gore's reds, one of four by his id; laid only on his face and helmet, never the frame's ground (a pixel within 10 of the ground's colour is
ground). Drawn once a change: the card's face key now carries his level (hud: fkey), so the phone's card redraws once when his blood
crosses a line. Beasts, machines, ghosts and an unseen man never.
GATE: THE HURT SHOWS ON HIM, H6 added: a bloodied man's 144-pixel face changed on 333 to 359 pixels, a soaked one's on 798 to 930, a whole
man's on 0; planted (faceBlood draws nothing), H6 red with H1 and H2. 8/0.
THE PHONE 268/0 on the final tree. SAID PLAINLY: four runs went red at the computer's first fight (the phone's combat start not seen in 12 s,
then the walk lost the frame) and the next five on the same code went green, with no page error and no exception caught from the level read
(stored and read back: none). Named a flake under load; if it comes back on the computer's first fight, look there first.
THE MAN'S CARD ON THE PHONE (the real part) 15/0; MAKE CAMP FROM THE FIGHT 11/0 (the camp draws the same men).

## WHERE A BIG FIGHT'S FRAMES GO (tools/bohemia_fight_screen_the_hud_profile.js, measured, routed)
Twelve a side on AUTO, the bare fight page, the phone upright, the CPU slowed four times, 12 s, a CPU profile: 8.6 to 9.5 frames a second.
Of 12.6 s: the frame loop 7.1 to 8.2 s, the board's draw() 6.4 to 7.6 s; the glass's hud() 0.35 to 0.4 s (19 to 21 calls, 19 to 21 ms each at
4x). Inside draw(): the browser's drawImage 3.0 s (sheetDraw 1.6 s, blitMan 0.35 s) and save() 2.1 to 2.3 s, all of it from mkOn (the marks'
layer: one save and restore per man per mark group). On this box the canvas draws on the CPU, so a save() takes the raster of everything
queued before it; a phone draws on its GPU (A MAN IS DRAWN ONCE's own measure says the same). FOR COMBAT AND PLUMBER: the marks' save/restore
per man is the first cut (one mkOn for all the marks of a frame, or the marks drawn in device pixels without the save); the glass is not
the cost of a big fight.

## THE SHEET ON ITS SIDE AT 4X (FIGHT SCREEN 5's NEXT (3)), MEASURED, NOT THE GLASS
The profile tool, the phone on its side (844 x 390), twelve a side, his turn held, the CPU slowed four times, 12 s: 13.9 fps with the sheet
shut, 14.9 with his sheet held open (SHEET=1): the sheet costs nothing. hud() 1.3 ms a call (29 to 40 calls). The board's draw() 9.6 of 12.5 s,
of it drawImage 6.7 s from the plain pictures' draw (the ground's tiles at the device's pixels, 2,532 x 1,170 on its side). Routed with the
AUTO numbers above (COMBAT for the board, PLUMBER for the frame walk); this lane's part of a big fight's frames is under a twentieth.

## NOT DONE, NAMED
- A man's nerve (wavering, breaking, fleeing) shows only as a word when it changes; Battle Brothers keeps a morale icon by the man (its
  checkMorale shows one in the log; whether its board keeps one over the head was not confirmed in the source this round): NEXT, read first.
- The bars themselves are unchanged (18 by 3 points at the far stop); the blood is the read now. If he wants the bars bigger at the far stop,
  that is a floor in drawMan's bars.
- A dead man keeps the blood he fell with (drawBody draws through blitMan); a beast's staining is laid in a standing man's frame, so it lands
  on the middle of a low beast and less of it shows.
[bb Battle Brothers lays an injury sprite on the man himself at half his hitpoints; ours stains him at half and soaks him at a quarter, his men and theirs]
[analog horror: the men you sent out come back wearing it, and the tape shows it before any number does]
