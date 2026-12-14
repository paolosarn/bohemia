# FONT ONE: THE LETTERS THE PEOPLE SPEAK (12/14/26)

Ask row 1165 (found answering 1164), VAMILY rule 644(f), standing screen law 18 (built to be translated).
Paolo 12/13: 'if you wanted to translate the languages would that be easy to do? ... I feel like you aren't even
prepared if we needed to translate all the languages.'

## 1. WHAT WAS WRONG, MEASURED

- The game's three faces (BohemiaROM the screen, BohemiaBody the words people say, BohemiaCasing the stamped labels)
  carried **116 glyphs each**: plain ASCII plus 21 marks (arrows, blocks, dashes, curly quotes). English only.
- The game's own words already use **93 characters outside plain ASCII** that a face must draw, measured over **764 files**
  the demo can load (new tool `tools/bohemia_every_letter_the_game_says.js`): í x172, é x118, á x113, ñ x56, ó x42,
  ú x41, ü x22, ¿ x12, Á x11, Ñ x10, Ó x8, ¡ x2, plus math and money marks (− x161, × x24, ± ÷ ≤ ≥), arrows, triangles,
  circles, the star, the skull, the heart, the gear, the check.
- Every one of those the faces lacked fell through to whatever face the browser had: 'Inspección' was nine letters of
  ours and one letter of Liberation Serif (on his phone, of Apple's). Nothing was red. The old cut, put back, turns the
  new gate red 21 ways.

## 2. WHERE THE FONTS ARE MADE

One tool draws all three: `tools/bohemia_cut_the_rom_face.py` (UI lane 11, 9/13). One 5x8 dot table `G`; the ROM face
draws each dot as a lamp with dark around it; the BODY face trims each letter to its own width and draws solid
squares; the CASING face is caps only, condensed (100 unit columns) and heavy (125 unit ink). `--embed` writes the
three woff2 files into `slices/fonts/` and inside `slices/BOHEMIA_ALPHA_0_9.html` and `slices/BOHEMIA_CITY_WORLD.html`;
the demo cut (`tools/bohemia_cut_the_demo.js`) carries them into `slices/BOHEMIA_DEMO.html`. This lane extended that
tool and nothing else; no screen, no stylesheet, no other lane's file was touched beyond the re-embed and re-cut.

## 3. WHAT WAS DRAWN: 116 -> 289 GLYPHS IN EACH FACE (173 new)

In his order:
1. **á é í ó ú ñ ü ¿ ¡** and their capitals.
2. **All of Latin-1** (U+00A0 to U+00FF, 96 of 96): every accented letter of Spanish, Portuguese, French, Italian,
   German and the Nordic languages (à â ã ä å æ ç è ê ë ì î ï ð ò ô õ ö ø ù û ý þ ÿ ß and capitals), the ordinals
   ª º, « », the money signs ¢ £ ¤ ¥, § ¶ © ®, ± × ÷, ¹ ² ³, ¼ ½ ¾, µ, the spacing accents, the no-break space.
3. **The rest of the Western set** a translator reaches for: € Œ œ Š š Ž ž Ÿ ƒ ‚ „ † ‡ ‰ ‹ › • ™ ˆ ˜, dotless ı.
4. **Every mark the game's words already put on screen** that no face had: − ≤ ≥ ∩ ⋯ ⌂, the arrows ↔ ↖ ↗ ↘ ↙ ↻ ↺ ⟳
   ⇐ ⇑ ⇒ ⇓ ⇖ ⇗ ⇘ ⇙ ⤒ ⤓ ⬇, the blocks ▁ ▃ ▅ ▇ ▌, the shapes ▣ ▤ ▲ ▴ ▶ ▸ ▼ ▾ ◀ ○ ● ◉ ◎ ◐ ◑, and ☀ ★ ☠ ♡ ♥ ⚔ ⚙
   ⛨ ✓ ✎ ✖ ✠ ✦.

The 116 old glyphs are unchanged, outline for outline and advance for advance (checked against HEAD's ttf files).

### 3a. Where an accent goes on a 5x8 cell, and why an accented capital is shorter

A capital fills rows 0 to 6 and the face's ascent ends at the top of row 0: there is no row above a capital. Hanging
the accent above the cell would poke out of the line (a chip with a fixed height cuts it off, the line above gets
touched); growing the ascent makes every line in the game taller. Both change other lanes' screens. A character-cell
display has exactly this geometry and its answer was to draw the accented capital **five rows tall** with its accent
in the two rows above, inside the cell. That is what this cut does, so **nothing on any screen moves or changes
height**; the gate checks that no ink in any face leaves the cell. Lowercase letters keep their full size: their accent
sits in rows 0 and 1, where the i's dot already lives.

### 3b. One accent, placed, never drawn sixty times

An acute is the same dots on every vowel: `accent_dots(kind, width)` places it over each letter's own inked width, so
the body face's narrower proportional a gets an accent centred on that a. `COMPOSE` maps every accented letter to its
base and its accent; `SHORT_CAP` holds the ten five-row capitals.

### 3c. Two rows of accent in the ROM face, one row in the solid faces (DRAWN AND LOOKED AT FIRST)

In the ROM face each dot is its own lamp, so an accent in row 1 sitting on a letter's top row still reads (pictured:
'¡Ayúdame!' and 'DOÑA PILI' on the real road card). In the body and casing faces the squares TOUCH, so the same accent
fused into the letter: drawn and rendered, 'Tía' read 'Tla' and 'señor' read 'sefior'. So in a solid face the accent
keeps row 1 empty and lives in row 0 alone, exactly like that face's own i dot (`accent_dots_flat`): the acute is a
short stroke right of the letter's middle, the grave left of it, the hat and the ring in the middle, the tilde across
the letter, the dots on its two shoulders. That is the old 8x8 PC fonts' convention for the same problem.

## 4. THE GATE: EVERY LETTER HAS OUR FACE (in the suite)

`gates/every_letter_has_our_face_gate.js`, 35/0, about 5 seconds:
- F1 the three cuts exist; the workshop, the walked city and the demo each carry THIS cut inside themselves, byte for byte.
- F2 his letters first in every face; F3 all 96 of Latin-1 in every face.
- F4 every one really inked, an accented letter is not its bare letter, no ink leaves the cell (cap line 875, descender -125).
- F5 THE GAME'S WORDS: every character in every string of every file the demo can load (the crawl: every string literal,
  JSON value, HTML text and attribute and CSS string, escapes decoded; comments and regexes are not words; the
  workshop's own tabs, dated proof sheets and his VOTE registry are the studio, not the game) is in all three faces.
  Colour emoji are pictures the phone draws, not letters: the 11 in the game's words today (all on studio or leftover
  surfaces: the walked city's builder drawer, the old phone slice, the workshop's dev rows) are named in the gate and
  the list can only shrink. Format marks (variation selectors, joiners) draw nothing and are skipped.
- F6 THE RENDERER AGREES: Chromium sets all 164 of those characters in each face and the DevTools protocol's own answer
  (CSS.getPlatformFontsForNode) names our face and no other.

Proved: `--plant` puts 'Ñuŋoa' (U+014B) in the game's words -> 6 red, the renderer naming Liberation Serif x1. The old
116-glyph cut put back -> 21 red. Restored -> 35/0.

## 5. THE PICTURES (screen law 17: the three sizes)

- `records/target/font_one/the_letters_{phone_portrait,phone_landscape,widescreen}.png`: 15 real lines picked from the
  game's own words (crew barks, the people's lines, the board's clients, the bosses, the road) covering every accented
  letter the game uses, in all three faces, then all 171 new printing glyphs in a row; made by
  `tools/bohemia_font_one_the_letters_sheet.js` from the shipped woff2 files.
- `records/target/font_one/game_*`: his late save (day 52, 44,000 batteries), the real road card fired from the game's own
  data: 'ev_the_water_thief' ('¡Ayúdame! They say I steal the water...') and 'ev_the_broken_truck' (DOÑA PILI), on a
  phone upright, on its side and on a 1920x1080 laptop.

## 6. WHAT THIS DOES NOT DO (routed, not built: other lanes' systems)

- The words are still partly typed into the code (rule 644(a)): a words file and ids are WORDS' job, not this lane's.
- No Cyrillic, Greek or CJK: those need a different cell (Cyrillic fits 5x8 and is the next cut if he asks for Russian;
  CJK needs at least 12x12 and is a different face). Named in 644: 'the day it is time'.
- The eleven emoji: they live on studio surfaces; whoever owns those removes them (the list only shrinks).
- The casing candidates (`BohemiaCasingCand*`, a 9/21 vote sheet) were not re-cut: they are not shipped faces.
