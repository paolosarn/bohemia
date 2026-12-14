# FONT (ask row 1165, VAMILY rule 644(f), screen law 18) -- written only by this lane, newest first

FONT ONE (session_01GKDyuwUdpHPiYph5XvouqR): 12/14 LATEST -- ask row 1165 (found answering 1164; Paolo 12/13: 'if you wanted to
translate the languages would that be easy to do?'). BUILD 12/14e - THE ACCENTS IN OUR OWN LETTERS, ON MAIN, SEEN IN PICTURES AT THE
THREE SIZES (his late save, the real road card), NOT YET IN HIS HANDS. No VOTE card (rule 580: a bug fix).
Record: records/BOHEMIA_FONT_ONE_THE_LETTERS_THE_PEOPLE_SPEAK_12_14_26.md. Pictures: records/target/font_one/ (the_letters_<size>.webp:
15 real game lines in all three faces plus every new glyph; game_water_thief_<size>.webp '¡Ayúdame!', game_dona_pili_<size>.webp DOÑA PILI).
DONE:
- tools/bohemia_cut_the_rom_face.py (the one tool that makes all three faces) extended: 116 -> 289 glyphs in BohemiaROM, BohemiaBody,
  BohemiaCasing. His letters first (á é í ó ú ñ ü ¿ ¡ and capitals), all 96 of Latin-1, the Western set (€ Œ œ Š š Ž ž Ÿ ƒ low quotes
  daggers per-mille guillemets bullet TM), and every mark the game's words already used (− ≤ ≥ arrows blocks triangles circles ★ ☠ ♥ ⚙ ✓...).
  The 116 old glyphs are unchanged outline for outline.
- Accents are placed, not drawn per letter (accent_dots / accent_dots_flat, COMPOSE, SHORT_CAP). An accented CAPITAL is drawn five rows
  tall with its accent inside the cell (the character-cell display's own answer), so no ink leaves the line and no screen moves. ROM
  face: two-row accents (its dots are lamps). Body and casing (solid squares): one-row accent with a gap row, like their own i dot,
  because two-row accents fused ('Tía' read 'Tla'; drawn and looked at before choosing).
- tools/bohemia_every_letter_the_game_says.js: the one measurement of every character the game can put on screen (764 files crawled
  from the demo; JS strings with escapes decoded, JSON values, HTML text and attributes, CSS strings; comments and regexes skipped;
  the workshop's tabs, dated sheets and his VOTE registry are the studio, not the game).
- tools/bohemia_font_one_the_letters_sheet.js: the proof sheet at the three sizes from the shipped woff2.
GATES: EVERY LETTER HAS OUR FACE (new, in the suite) 35/0 (--plant 6 red; the old cut put back 21 red). DEMO BUILD 25/0, PAGES PUBLISH
  31/0, SCREEN FACE and CASING FACE re-run on the merged tree (see the commit).
NEXT (not this lane's, routed in the record s6): the words into a words file by id (644(a), WORDS); Cyrillic would fit the 5x8 cell if
  he asks for Russian, CJK needs another face; the 11 colour emoji on studio surfaces (the gate's list only shrinks).
TAB: RUN (any road event or bark with Spanish in it: '¡Ayúdame!', DOÑA PILI, 'Ándale, hit him again!'). The sheet: NOT IN A TAB YET.
