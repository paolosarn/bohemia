# UI LEAD ONE: THE STANDARD (12/6/26)

VAMILY rule 565 (Paolo 12/6, the end of his long playtest): 'please attempt to wow me, blow me away, amaze me. Please don't
just do some hallucination bullshit. Please try to connect the dots, try to make everything look good. The UI has been
struggling for a long time now. Please.' Rule 556: the research and the cooked design are written before the first build
commit and cited by it. Ask row 989. Owner UI LEAD ONE (handoffs/UI_LEAD.md).

THE FILE: slices/bohemia_ui_standard.css (the --u- tokens and the .u- classes). THE SURFACES: slices/bohemia_ui_materials.js
KIT_RULES (the rendered tin, board, paper and pockets) now dress the .u- classes too. THE SPECIMEN, every piece at real size:
slices/BOHEMIA_UI_THE_STANDARD_12_6_26.html (VOTE: ui-lead-the-standard-12-6). THE WALK: tools/bohemia_ui_lead_walk.js.
THE GATE: gates/ui_standard_gate.js.

![the standard on a phone](ui_lead_12_06/00_the_standard_phone.webp)
![the standard on a cheap laptop](ui_lead_12_06/00_the_standard_laptop.webp)

## 1. MEASURED FIRST: HIS GAME, WALKED AS HE PLAYS IT (main 0bcc613e6)

tools/bohemia_ui_lead_walk.js on the stranger's kit (EYES' own, never forked; it gained one option, `dpr`, for his pictures): a
fresh game through the title and his picks, the first town and every building in it, the crew screen both ways, the settings,
the map, the phone, a job. At every stop, a TYPE CENSUS of every frame: every visible word's face, size, tracking and case,
every button's box. Twice: his phone upright (390 x 844, pictures at 2x) and the cheap laptop (1366 x 768, a mouse).

| | phone | laptop |
|---|---|---|
| words on the glass, 18 stops | 564 | 632 |
| text sizes in use | **15** (6, 6.5, 7, 7.5, 8, 8.5, 9, 10, 11, 12, 13, 14, 15, 16 px) | **15**, the same |
| words under 10 px (the floor) | **156** | **176** |
| letter spacings in use | **11** (0 to 2 px) | **12** |
| button heights in use | **12** (11 to 82 px) | **14** |
| faces | Casing 336, ROM 156, the SYSTEM monospace 72 | the same |
| sizes on one screen | 6 to 11 | 7 to 12 |

THREE THINGS THE NUMBERS SAY:
1. **There is no scale.** Fifteen sizes, a different one wherever a lane needed a line to fit. That is why no screen reads
   at a glance: a name, a price and a tag are the same size on one screen and three sizes on the next.
2. **The laptop shows phone pixels.** Every size is the same on a 1366-wide laptop as on a 390-wide phone, so the sheets are a
   band of 7 to 11 pixel words across the bottom of a big screen (see the laptop pictures). Nothing scales up.
3. **The town speaks in the system's typewriter.** The settlement screen's base font is `ui-monospace, Menlo, Consolas` (its own
   line 48): 72 words on his glass, including what the people at a building say, are not in any of our three faces.

AND WHAT IS NOT BROKEN, said out loud: the SURFACES are good. The kit (tools/bohemia_ui_crashbox_kit.py, 10/23) rendered tin,
board, paper and pockets in Blender under the world's one sun, and they are worn on every screen through one file. The slop
is the type, the sizes and the spaces between them, and the same slip of paper worn for everything (a lesson, a man, a line
of words and a price all look alike: his yard and his doctor pictures).

![before, his phone, the whole walk](ui_lead_12_06/before_phone_all.webp)
![before, the cheap laptop, the whole walk](ui_lead_12_06/before_laptop_all.webp)

His own pictures this round, the same disease: the doctor (rows of names and prices the same paper slip as the men he picks,
records/paolo_screens/BOHEMIA_PAOLO_IMPLANTS_TOO_CHEAP_MENU_SUCKS_12_6_26.png), the yard (lessons and men the same slip),
the pit's picker (lower case 'pick 3', 'Back', three faces of type), the stall (a mixed-case 'Pistol' in the dot-matrix face).

## 2. THE RESEARCH (rule 556: how the best did it, and what made the bad versions bad)

The interface departments he named: FINAL FANTASY X and FALLOUT 1 (the interface, 8/26 and 9/6: '2050 rustic'); BATTLE
BROTHERS (the campaign layer and its screens, rule 499(h)); ALL THE UI LOOKS 3-D (9/20: light and form, delivered as
pixels); ANALOG HORROR for every pixel (9/20). The phone part is the platforms' own rules, not a game.

**Battle Brothers.** Its Dev Blog #74 replaced the UI's look with 'a timber-and-metal look meant to support the game's
atmosphere', and in the same rework resized dialogs 'to reduce scrolling' (the post, reposted:
https://rpgwatch.com/forum/threads/33474/unread). Our own school (records/BOHEMIA_BB_SCHOOL_THE_INTERFACE_ROUND_ONE_9_25_26.md):
one thin bar that never leaves, a place is a panel over the map, the price sits beside the purse, the numbers live behind the
thing they explain. Its art book warns of the opposite: a repeated low-detail paper texture 'could feel dull over many hours'
(https://www.scribd.com/document/415392527/Lore-Art-Book-pdf). WHAT WE TAKE: the materials ARE the setting; one material for
one job; fit the dialog so it does not scroll. WHAT MADE THE BAD VERSION BAD: one paper slip worn for everything, which is
exactly our receipt rows.

**Fallout 1.** Leonard Boyarsky wanted the interface to feel like an object from the game's world; Interplay's industrial
designer Anthony Postma gave the Pip-Boy its tactile, three-dimensional layout, and the ridges from his first sketches 'appear
on every screen in Fallout 1 and 2' (https://www.usgamer.net/articles/history-evolution-fallout-pip-boy-obsidian-interplay-bethesda).
The look came from the 'absurd optimism of government cold war posters from the 1950s' (Tim Cain on Boyarsky,
https://www.pcgamesn.com/fallout/making-of). WHAT WE TAKE: one object, repeated on every screen, so every screen is the same
machine. A thing you press is a thing with a body.

**Final Fantasy X.** The series' menu is one window style on every screen and a pointing finger that marks the choice; Square
Enix's own team rebuilt 'blue text boxes and a pointing finger cursor' to make a later game feel faithful to the series
(https://www.square-enix-games.com/news/theatrhythm-final-bar-line-style). WHAT WE TAKE: ONE window, ONE font for the words, and
ONE mark for the choice you are on, the same in a shop, a menu and a fight. Ours is the lamp beside the word (the 3-D law's
'the lamp beside the word is on') and a gold rim.

**The phone and the laptop.** Apple: 'Create controls that measure at least 44 points x 44 points so they can be accurately
tapped with a finger' (https://developer.apple.com/design/tips); 11 points is the smallest text iOS sets (Apple's
accessibility table, mirrored at https://unpkg.com/apple-hig-mcp@1.1.3/content/accessibility.md). WebKit: the safe area is
`env(safe-area-inset-*)` with `viewport-fit=cover`, wrapped in `max()` for a floor (https://webkit.org/blog/7929/designing-websites-for-iphone-x/).
WCAG's target size (https://w3c.github.io/wcag21/understanding/target-size.html).

**THE FINDING THAT PROVES US WRONG, measured in our own fonts.** Our three faces are pixel fonts on a 10-pixel em (1,250
units, 125 a pixel; a capital is 7 pixels tall: fontTools on slices/fonts/*.ttf). A pixel font is sharp only when one font
pixel is a whole number of screen pixels. His iPhone draws 3 screen pixels to a page pixel (his screenshots are 1,170 wide
for 390), so 11, 12, 13, 14 and 15 px all put letters on fractions of a pixel; 6 to 9 px make a capital 4 to 6 pixels tall. The
sizes the fleet picked by eye are the blurry ones. The steps that land whole on his glass are thirds of ten: 10, 13.33,
16.67, 20, 26.67.

## 3. THE STANDARD (slices/bohemia_ui_standard.css)

THE FOUR RULES THAT MAKE A SCREEN READ AT A GLANCE:
1. **RAISED IS A THING YOU PRESS.** Tin keys and paper slips stand up off the board, lit top left, a hard shadow down right.
2. **FLAT IS A THING YOU READ.** Words printed straight on the board, an engraved line between rows, no box round them.
3. **SUNK IS A PLACE SOMETHING GOES.** A pocket pressed into the tin.
4. **LIT GOLD IS WHAT IS PICKED.** One gold rim and one lit lamp. Nothing else on a screen is gold.

| | token / class | phone | laptop (x1.2) |
|---|---|---|---|
| a tag: LEVEL 5, WEAPON, a section label | --u-t1, .u-tag, .u-label | 10 | 12 |
| a row's name, a button, a number in a row | --u-t2, .u-name, .u-btn, .u-val | 13.33 | 16 |
| what a person says, a panel title, a big number | --u-t3, .u-say | 16.67 | 20 |
| a screen's title | --u-t4, .u-title | 20 | 24 |
| a result, a title screen | --u-t5 | 26.67 | 32 |
| THE FACES | LABEL BohemiaCasing, capitals, tracked one font pixel (.1em); NUMBER BohemiaROM, numbers only; SAY BohemiaBody, Sentence case | | |
| spaces | --u-s1..s6 | 4 8 12 16 24 32 | x1.2 |
| a press | --u-hit | 44 | 44 |
| a row (name + tag) / one line | --u-row / --u-row1 | 52 / 44 | 62 / 53 |
| an icon beside a word / at a row's head / the one talking | --u-icon / --u-icon-l / --u-face | 24 / 36 / 56 | x1.2 |
| a star (the game's own 7 x 7 pixel star, rule 146(e): one mark, sitting on the line) | --u-star, .u-stars .u-star | 7 | 8.4 |
| THE PANEL | .u-panel (board), .u-head (face, .u-who gold, .u-say, .u-x top right) | | |
| THE BUTTON | .u-btn (bone tin), .u-go (amber tin: the one thing to do here, at most one), .u-quiet (dark tin), [disabled] (dulled, no travel) | | |
| THE ROW | .u-row (flat), .u-row.u-pick (a paper slip, the lamp at its left), .on (the gold rim, the lamp lit) | | |
| A PRICE | .u-price: the battery and the number in ROM; .u-short red when he cannot afford it | | |
| A GAIN / A LOSS | .u-gain green / .u-loss red (UI NINE's one arithmetic decides which) | | |
| A DANGER | .u-danger: one to three of the same star in RED, then its plain word (EASY, HARD, DEADLY); never skulls, never pips (rule 146(e), Paolo 10/24: 'jobs should just have stars as well') | | |
| THE SAFE AREA | --u-safe-t/b/l/r (env), .u-safe; --u-phone-w/h and .u-clear-phone(-b): the room the docked phone takes (rule 542) | | |
| COLOURS | --u-ink #e9dcc4, --u-ink-2 #a8977c (6:1 on the board), --u-ink-3 dead, --u-gold PICKED ONLY, --u-good, --u-bad, --u-paper and its inks | | |

## 4. THE COOKED DESIGN: WHAT HE MEETS, SCREEN BY SCREEN

- **A town's building** (the sheet every shop opens in): the one who is talking at the top left, face 56, the name in gold
  capitals, what they say in plain sentences big enough to read in the sun (16.67), the close a dark tin key top right.
  Under it, labels in small capitals with an engraved line; what he reads flat; what he buys on slips that stand up; the
  price at the right edge of every slip, the battery and the number, red when he is short.
- **The laptop**: the same screen, 1.2 times, so the words are a laptop's size, not a phone's.
- **Every press** is 44 tall or more. Every word is 10 or more.
- **One mark for picked**: the gold rim and the lamp. A gold outline on a whole card, a gold border on a tab and gold text on
  a heading all go: gold means picked.
- **The front screen is his and stays** (rules 127(b), 130(b): 'the front screen's font he loved'): the standard's LABEL face
  is that font.

## 5. ROUTED (rule 565(c): a screen another lane holds gets its mismatches written into that lane's handoff, with the picture)

UI TEN the crew screen (handoffs/UI_FOUR.md), UI ELEVEN the pickers (handoffs/UI_PICKER.md), UI TWELVE the hire
(handoffs/UI_HIRE.md), CLINIC ONE the doctor (handoffs/CLINIC.md), ECONOMY ELEVEN the stall (handoffs/ECONOMY_TWO.md), CAMP EIGHT
the top bar (handoffs/CAMP_THREE.md), FIGHT SCREEN NINE the fight (handoffs/FIGHT_SCREEN.md). Each note names the file, the
lines, the picture and the .u- piece to draw with.

[bb Battle Brothers: Dev Blog #74, the timber-and-metal skin, the dialogs resized to stop the scrolling]
[analog horror: one machine on every screen, the lamp beside the word still lit with nobody left to read it]

## 6. THE BUILDS, EACH WITH ITS PICTURE FROM THE LIVE BUILD AT BOTH SIZES (rule 565(d))

**BUILD 12/6zzm THE STANDARD** (eb0dec9c5): the file, the kit dressing the pieces, the specimen page, the gate (static legs), the
walk tool, the note to adopt it in seven lanes' handoffs. Picture: section 0 above (the specimen, phone and laptop).

**BUILD THE TOWN SHEET** (the frame every building opens in: the board, the bar, the smith, the armourer, the kennel, the lot,
the build, the barber, the yard; and under the other lanes' pieces, the stall, the hall, the doctor and the pit):
- The town spoke in the system's typewriter (ui-monospace 15 px, its line 48): now our SAY face at t2; what a person says at t3
  (16.67, 20 on a laptop), the one talking in gold capitals at t2, the section labels engraved at t1, a row's words t2.
- MEASURED on the real glass, every building opened by a finger (gates/ui_standard_gate.js R1 to R4): every one of 334 words on
  12 sheets is in our three faces, phone and laptop (before: 72 words in the system's typewriter on his walk); the frame's own
  words on the scale at both sizes; the laptop reads 20 where the phone reads 16.67 (x1.2; before, the same 15 on both).
- A client's name on the board was pale gold on cream paper (could not be read): now the paper's dark ink. A job's stars were
  gold on paper, near invisible: now red, the danger (rule 146(e)). The close was a bone tin plate, the loudest thing on the
  sheet: now the quiet dark key. The smith's, armourer's and gun shop's buy was a paper slip reading 'Buy it': now the amber
  key in capitals, the dark key when he cannot buy.
- THE TRAP FOUND ON THE LAPTOP, said because it is the kind a gate misses: in his game the sheet is crowded, so the no-scroll
  fitter (slices/bohemia_ui_no_scroll.js, class ns-d1) stepped every word down to TYPED sizes (13 px what a person says, 11 px
  the labels): the standard's sizes vanished exactly when the sheet was busy, and the bare-town measure did not see it. Measured
  in the demo on the laptop: '.say p' 13 px, ns-d1. Fixed at the root: the crowded step goes ONE STEP DOWN THE SCALE (t2, t1),
  so the laptop's x1.2 holds there too.
- What is left on the sheets is the other lanes' own pieces, frozen as a debt that only shrinks (the ratchet's 'sheet'): the
  hall 130 of 157 words off the scale on the phone (UI TWELVE), the stall's 9 px BUY and SELL under the floor (ECONOMY ELEVEN),
  the doctor's 11 px names and prices (CLINIC ONE), the pit's words (UI ELEVEN, ARENA THREE). Each has its note and picture.

![the town sheet, before and after, his phone and the laptop](ui_lead_12_06/01_the_town_sheet_before_after.webp)
- THE TOWN'S OWN GATES, MINE AGAINST THE SAME TREE WITHOUT THIS BUILD (a hard-linked copy, my files put back): 32 gates that read
  what this build touched. What was mine and is fixed: THE PRICE AT A GLANCE G2 (the buy key's capitals cut its words: a key's
  label now wraps), THE NARROW STRIP READS WHOLE W2 (the strip's man lines wrapped further in our narrow face: the strip is in the
  NUMBER face, as wide a letter as the old typewriter), EVERY COUNT A PICTURE on the stall (the rows' 48 px kept) and on the
  sheets' tag lines (a count's picture is 11 px and up, taller than a 10 px tag's line: THE STANDARD gains --u-lh-tag, 1.6).
  ONE RED IS MINE AND OPEN, NAMED: EVERY COUNT A PICTURE H upright, the board's sheet 10 px taller with the pictures on (247 > 257;
  equal without this build). The rest read the same red on both trees (they were red before this round).
