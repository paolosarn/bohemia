/* ============================================================================
   EVERY LETTER HAS OUR FACE  (FONT ONE, 12/14/26) -- ask row 1165, VAMILY rule 644(f), screen law 18.

   Paolo 12/13: 'if you wanted to translate the languages would that be easy to do? ... I feel like you aren't even
   prepared.' Measured the same turn: the three faces (BohemiaROM, BohemiaBody, BohemiaCasing) carried 116 glyphs each,
   English only, while the people already speak Spanglish ('Inspección', 'señor', '¿no?', '¡Muchachos!'). Every accent
   fell through to whatever face the browser had: a second typeface in the middle of one word. Nothing was red.

   tools/bohemia_cut_the_rom_face.py now draws the accents in each face's own dots (289 glyphs each). This gate is the
   question that would have caught it, asked of the game's own words and of the renderer, never of a list somebody
   remembered:
     F1  the three cuts exist (ttf and woff2), and every page that carries a face inside itself (the workshop, the walked
         city, the demo) carries THIS cut, byte for byte, not an older one
     F2  his order first: á é í ó ú ñ ü ¿ ¡ and their capitals, in every face
     F3  ALL of Latin-1 (U+00A0 to U+00FF), in every face
     F4  every glyph in F2 and F3 is really drawn: it has ink (no empty glyph standing in for coverage), an accented letter
         is not its bare letter (á is not a), and no ink leaves the cell (nothing above the cap line, nothing below the
         descender: an accent that pokes out of the line gets cut off by a chip and touches the line above)
     F5  THE GAME'S WORDS: every character in every string of every file the demo can load
         (tools/bohemia_every_letter_the_game_says.js, required not copied) is in all three faces. A colour emoji is a
         picture the phone draws, not a letter, and no pixel face carries one: the ones the game has today are named
         below and the list can only shrink. Format marks (variation selectors, joiners) draw nothing and are skipped.
     F6  THE RENDERER AGREES: Chromium sets every one of those characters in each face, and the DevTools protocol's own
         answer to 'which fonts drew this node' names our face and nothing else (CSS.getPlatformFontsForNode). A face
         whose cmap says yes and whose woff2 the browser cannot use is a face that is not there.

   PLANTED (--plant): one Spanglish word with a letter no face carries ('Ñuñoa' with an n-with-a-hook, U+014B) is put in
   the game's words: F5 and F6 go red.

     node gates/every_letter_has_our_face_gate.js [--plant]
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.dirname(__dirname);
const PLANT = process.argv.includes('--plant');
const LETTERS = require(path.join(ROOT, 'tools', 'bohemia_every_letter_the_game_says.js'));

let pass = 0, fail = 0;
const ok = (m, g, extra) => {
  if (typeof g === 'string') throw new Error('GATE BUG: ok(message, condition)');
  g ? pass++ : fail++;
  console.log((g ? '  ok   ' : '  FAIL ') + m + (extra ? '  [' + extra + ']' : ''));
};
const done = () => { console.log('\nEVERY LETTER HAS OUR FACE: ' + pass + ' ok, ' + fail + ' failed');
  process.exit(fail ? 1 : 0); };

/* THE PICTURES. Colour emoji in the game's words today, every one on a studio or leftover surface (the walked city's
   builder drawer, the old phone slice, the workshop's dev rows that the demo keeps inert). Named so the number can only
   go down: a new emoji in a player's line is a picture where a letter should be, and it goes red here. */
const PICTURES_TODAY = new Set(['\u{1F44D}', '\u{1F44E}', '\u{1F457}', '\u{1F45F}', '\u{1F4AC}', '\u{1F4F1}', '\u{1F4F5}',
  '\u{1F500}', '\u{1F512}', '\u{1F6B6}', '✅']);
const isPicture = ch => /\p{Emoji_Presentation}/u.test(ch);
const drawsNothing = ch => /\p{Default_Ignorable_Code_Point}/u.test(ch) && ch !== '­';

/* ---- a TrueType reader: just enough to ask a face what it carries and where its ink is ---------- */
function readTTF(file) {
  const b = fs.readFileSync(file);
  const n = b.readUInt16BE(4), T = {};
  for (let i = 0; i < n; i++) { const o = 12 + i * 16; T[b.toString('latin1', o, o + 4)] = { off: b.readUInt32BE(o + 8), len: b.readUInt32BE(o + 12) }; }
  const cmap = new Map();
  const c0 = T.cmap.off, nsub = b.readUInt16BE(c0 + 2);
  for (let i = 0; i < nsub; i++) {
    const so = c0 + b.readUInt32BE(c0 + 4 + i * 8 + 4), fmt = b.readUInt16BE(so);
    if (fmt === 4) {
      const segX2 = b.readUInt16BE(so + 6), ends = so + 14, starts = ends + segX2 + 2, deltas = starts + segX2, ranges = deltas + segX2;
      for (let s = 0; s < segX2 / 2; s++) {
        const end = b.readUInt16BE(ends + s * 2), start = b.readUInt16BE(starts + s * 2);
        const delta = b.readInt16BE(deltas + s * 2), ro = b.readUInt16BE(ranges + s * 2);
        for (let cp = start; cp <= end && cp !== 0xFFFF; cp++) {
          let g;
          if (ro === 0) g = (cp + delta) & 0xFFFF;
          else { const gi = b.readUInt16BE(ranges + s * 2 + ro + (cp - start) * 2); g = gi ? (gi + delta) & 0xFFFF : 0; }
          if (g) cmap.set(cp, g);
        }
      }
    } else if (fmt === 12) {
      const ng = b.readUInt32BE(so + 12);
      for (let k = 0; k < ng; k++) { const go = so + 16 + k * 12, s = b.readUInt32BE(go), e = b.readUInt32BE(go + 4), g0 = b.readUInt32BE(go + 8);
        for (let cp = s; cp <= e; cp++) cmap.set(cp, g0 + cp - s); }
    }
  }
  const head = T.head.off, locFmt = b.readInt16BE(head + 50), upm = b.readUInt16BE(head + 18);
  const hhea = T.hhea.off, asc = b.readInt16BE(hhea + 4), desc = b.readInt16BE(hhea + 6);
  const loca = T.loca.off, glyf = T.glyf.off;
  const at = g => locFmt ? b.readUInt32BE(loca + g * 4) : b.readUInt16BE(loca + g * 2) * 2;
  const glyph = g => { const s = at(g), e = at(g + 1);
    if (e <= s) return { contours: 0 };
    const o = glyf + s;
    return { contours: b.readInt16BE(o), xMin: b.readInt16BE(o + 2), yMin: b.readInt16BE(o + 4), xMax: b.readInt16BE(o + 6), yMax: b.readInt16BE(o + 8),
             bytes: b.slice(o, glyf + e).toString('hex') }; };
  return { cmap, glyph, asc, desc, upm };
}

const FACES = ['BohemiaROM', 'BohemiaBody', 'BohemiaCasing'];
const FONTS = path.join(ROOT, 'slices', 'fonts');
const hex = cp => 'U+' + cp.toString(16).toUpperCase().padStart(4, '0');

(async () => {
  /* ---- F1. THE CUTS EXIST, AND EVERY PAGE CARRIES THIS ONE ------------------------------------ */
  const ttf = {};
  for (const f of FACES) {
    const t = path.join(FONTS, f + '-Regular.ttf'), w = path.join(FONTS, f + '-Regular.woff2');
    ok(f + ': the cut exists as a ttf and a woff2', fs.existsSync(t) && fs.existsSync(w),
       fs.existsSync(w) ? fs.statSync(w).size + ' bytes woff2' : 'missing');
    if (fs.existsSync(t)) ttf[f] = readTTF(t);
  }
  if (Object.keys(ttf).length !== 3) done();
  for (const page of ['BOHEMIA_ALPHA_0_9.html', 'BOHEMIA_CITY_WORLD.html', 'BOHEMIA_DEMO.html']) {
    const s = fs.readFileSync(path.join(ROOT, 'slices', page), 'utf8');
    for (const f of FACES) {
      const m = s.match(new RegExp("@font-face\\{ font-family:'" + f + "';[\\s\\S]*?base64,([A-Za-z0-9+/=]+)\\)"));
      const same = !!m && Buffer.from(m[1], 'base64').equals(fs.readFileSync(path.join(FONTS, f + '-Regular.woff2')));
      ok(page + ' carries THIS cut of ' + f + ' inside itself, byte for byte', same,
         m ? (same ? '' : 'an older cut: re-run tools/bohemia_cut_the_rom_face.py --embed, then the demo cut') : 'no face found');
    }
  }

  /* ---- F2, F3. HIS ORDER FIRST, THEN ALL OF LATIN-1 --------------------------------------------- */
  const HIS = [...'áéíóúñü¿¡ÁÉÍÓÚÑÜ'].map(c => c.codePointAt(0));
  const LATIN1 = []; for (let cp = 0xA0; cp <= 0xFF; cp++) LATIN1.push(cp);
  for (const f of FACES) {
    const miss = HIS.filter(cp => !ttf[f].cmap.has(cp));
    ok(f + ' draws his letters first: á é í ó ú ñ ü ¿ ¡ and the capitals', !miss.length, miss.map(c => String.fromCodePoint(c)).join(' '));
    const missL = LATIN1.filter(cp => !ttf[f].cmap.has(cp));
    ok(f + ' draws ALL of Latin-1, ' + (LATIN1.length - missL.length) + ' of ' + LATIN1.length, !missL.length,
       missL.slice(0, 12).map(hex).join(' '));
  }

  /* ---- F4. REALLY DRAWN, AND INSIDE THE CELL ---------------------------------------------------- */
  const SPACES = new Set([0xA0, 0xAD]);
  const BARE = { 'á':'a','é':'e','í':'i','ó':'o','ú':'u','ñ':'n','ü':'u','Á':'A','É':'E','Í':'I','Ó':'O','Ú':'U','Ñ':'N','Ü':'U',
                 'à':'a','ç':'c','Ç':'C','ã':'a','õ':'o','ê':'e','ô':'o','ä':'a','ö':'o','å':'a','è':'e','ì':'i','ò':'o','ù':'u' };
  for (const f of FACES) {
    const t = ttf[f], cps = [...new Set([...HIS, ...LATIN1])].filter(cp => t.cmap.has(cp) && !SPACES.has(cp));
    const empty = cps.filter(cp => !(t.glyph(t.cmap.get(cp)).contours > 0));
    ok(f + ': every one of those ' + cps.length + ' glyphs has ink (none is an empty box standing in for coverage)', !empty.length,
       empty.map(c => String.fromCodePoint(c)).join(' '));
    const same = Object.keys(BARE).filter(a => { const x = t.cmap.get(a.codePointAt(0)), y = t.cmap.get(BARE[a].codePointAt(0));
      return x && y && t.glyph(x).bytes === t.glyph(y).bytes; });
    ok(f + ': an accented letter is not its bare letter (á is drawn, not mapped to a)', !same.length, same.join(' '));
    const out = []; for (const [cp, g] of t.cmap) { const G = t.glyph(g); if (G.contours > 0 && (G.yMax > t.asc || G.yMin < t.desc)) out.push(String.fromCodePoint(cp)); }
    ok(f + ': no ink leaves the cell (cap line ' + t.asc + ', descender ' + t.desc + '): every accent sits inside the line', !out.length, out.join(' '));
  }

  /* ---- F5. THE GAME'S WORDS ---------------------------------------------------------------------- */
  const t0 = Date.now();
  const files = LETTERS.gameFiles();
  const found = LETTERS.letters(files);
  if (PLANT) found.push({ ch: 'ŋ', cp: 0x14b, n: 1, files: new Set(['(planted) records/target/BOHEMIA_ROAD_EVENTS.json']), example: 'Bienvenidos a Ñuŋoa, primo' });
  ok('the crawl reached the game: ' + files.length + ' files from the demo, ' + found.length + ' letters outside plain ASCII ('
     + ((Date.now() - t0) / 1000).toFixed(1) + ' s)', files.length > 300 && files.includes('slices/BOHEMIA_CITY_WORLD.html')
     && files.includes('engine/bohemia_spanglish.js'));
  const letters = found.filter(e => !isPicture(e.ch) && !drawsNothing(e.ch));
  const pictures = found.filter(e => isPicture(e.ch));
  for (const f of FACES) {
    const miss = letters.filter(e => !ttf[f].cmap.has(e.cp));
    ok(f + ' draws every letter the game says (' + letters.length + ')', !miss.length);
    for (const e of miss.slice(0, 12)) console.log('         ' + hex(e.cp) + ' ' + e.ch + '  x' + e.n + '  ' + [...e.files][0] + '  | ' + e.example.slice(0, 70));
  }
  const newPics = pictures.filter(e => !PICTURES_TODAY.has(e.ch));
  ok('no new colour emoji in the game\'s words (' + pictures.length + ' today, all named in this gate; the list only shrinks)', !newPics.length,
     newPics.map(e => e.ch + ' ' + [...e.files][0]).join(', '));

  /* ---- F6. THE RENDERER AGREES ------------------------------------------------------------------- */
  let chromium;
  try { chromium = require('/opt/node22/lib/node_modules/playwright').chromium; }
  catch (e) { try { chromium = require('playwright').chromium; } catch (e2) { ok('playwright is available to ask the renderer', false); done(); } }
  const SITE = require(path.join(ROOT, 'tools', 'bohemia_serve_the_site.js'));
  const srv = await SITE.serve(0);
  const b = await chromium.launch();
  try {
    const p = await b.newPage({ viewport: { width: 390, height: 844 } });
    await p.goto(SITE.url(srv, 'fonts/'), { waitUntil: 'commit' }).catch(() => {});
    const text = [...new Set([...letters.map(e => e.ch), ...LATIN1.map(c => String.fromCodePoint(c)), ...[...'áéíóúñü¿¡']])]
      .filter(ch => ch !== ' ' && ch !== '­').join('');
    const base = 'http://127.0.0.1:' + srv.address().port + '/slices/fonts/';
    await p.setContent('<!doctype html><meta charset="utf-8"><style>' +
      FACES.map(f => "@font-face{font-family:'" + f + "';src:url(" + base + f + "-Regular.woff2) format('woff2');font-display:block}" +
        '#' + f + "{font-family:'" + f + "';font-size:20px;white-space:pre-wrap;word-break:break-all}").join('') +
      '</style>' + FACES.map(f => '<div id="' + f + '"></div>').join(''));
    await p.evaluate(([F, T]) => { for (const f of F) document.getElementById(f).textContent = T; }, [FACES, text]);
    await p.evaluate(async F => { for (const f of F) await document.fonts.load("20px '" + f + "'"); }, FACES);
    await p.waitForTimeout(300);
    const cdp = await p.context().newCDPSession(p);
    await cdp.send('DOM.enable'); await cdp.send('CSS.enable');
    const { root } = await cdp.send('DOM.getDocument');
    for (const f of FACES) {
      const { nodeId } = await cdp.send('DOM.querySelector', { nodeId: root.nodeId, selector: '#' + f });
      const { fonts } = await cdp.send('CSS.getPlatformFontsForNode', { nodeId });
      const others = fonts.filter(x => x.familyName !== f);
      const ours = fonts.filter(x => x.familyName === f).reduce((s, x) => s + x.glyphCount, 0);
      ok('the renderer sets all ' + [...text].length + ' of them in ' + f + ' and in no other face (' + ours + ' glyphs ours)', !others.length && ours >= [...text].length,
         others.map(x => x.familyName + ' x' + x.glyphCount).join(', '));
    }
  } finally { await b.close(); srv.close(); }
  done();
})().catch(e => { console.log('  FAIL the gate itself threw: ' + String(e).slice(0, 300)); fail++; done(); });
