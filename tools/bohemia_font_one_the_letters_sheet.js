#!/usr/bin/env node
/* ============================================================================
   THE LETTERS SHEET (FONT ONE, 12/14/26) -- ask row 1165, VAMILY rule 644(f), screen laws 17 and 18.

   The proof for his eyes that the three faces now draw the people's own words: every accented letter the game's words
   use, each shown inside a REAL line the game already says (picked from the game's own files by
   tools/bohemia_every_letter_the_game_says.js, never typed here), in all three faces, then every new glyph of the
   cut in a row, at the three sizes of screen law 17 (phone upright 390x844, on its side 844x390, a 1920x1080 laptop).
   The faces are the shipped woff2 files, loaded the way the game loads them, so the picture is the cut he plays.

     node tools/bohemia_font_one_the_letters_sheet.js [outdir]     (default records/target/font_one)
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.dirname(__dirname);
const OUT = process.argv[2] || path.join(ROOT, 'records', 'target', 'font_one');
const LETTERS = require(path.join(ROOT, 'tools', 'bohemia_every_letter_the_game_says.js'));
const SITE = require(path.join(ROOT, 'tools', 'bohemia_serve_the_site.js'));

const OLD = new Set([...' !"#$%&\'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~',
  ...'·°▮■█▓▒░→←↑↓✕◆—–…‘’“”']);

/* the real lines: every string of the game's words that reads like a sentence or a name and carries a letter outside
   English, then a greedy pick so every accented letter the game uses shows up in at least one of them */
const ACCENTED = /[¡¿À-ÖØ-öø-ÿ]/;     /* a Latin-1 letter, or the turned ! and ? (never the times and divide signs) */
function realLines() {
  const files = LETTERS.gameFiles(), lines = new Map();
  for (const f of files) {
    let s; try { s = LETTERS.stringsOf(f); } catch (e) { continue; }
    for (const x of s) {
      const t = x.replace(/\s+/g, ' ').trim();
      if (t.length < 8 || t.length > 120 || !ACCENTED.test(t) || /[{}<>=;|\\_]|https?:/.test(t) || !/^[\p{L}\p{P}\p{Zs}\d’“”…]+$/u.test(t)) continue;
      if (!lines.has(t)) lines.set(t, f);
    }
  }
  const want = new Set(); for (const t of lines.keys()) for (const ch of t) if (ACCENTED.test(ch)) want.add(ch);
  const pick = [], have = new Set();
  const order = [...lines.keys()].sort((a, b) => a.length - b.length);
  for (const must of 'áéíóúñü¿¡ÁÉÍÓÚÑÜ') {
    if (have.has(must)) continue;
    const t = order.find(l => l.includes(must) && l.length > 24) || order.find(l => l.includes(must));
    if (t) { pick.push([t, lines.get(t)]); for (const ch of t) have.add(ch); }
  }
  for (const ch of want) if (!have.has(ch)) { const t = order.find(l => l.includes(ch)); if (t) { pick.push([t, lines.get(t)]); for (const c of t) have.add(c); } }
  return { pick, want, lines: lines.size };
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const R = realLines();
  const spec = require('child_process').execFileSync('python3', ['-c',
    "import importlib.util,json;s=importlib.util.spec_from_file_location('c','" + path.join(ROOT, 'tools', 'bohemia_cut_the_rom_face.py') + "');" +
    "c=importlib.util.module_from_spec(s);s.loader.exec_module(c);print(json.dumps(sorted(c.G.keys())))"]).toString();
  const NEW = JSON.parse(spec).filter(ch => !OLD.has(ch) && ch !== ' ' && ch !== '­');
  let chromium;
  try { chromium = require('/opt/node22/lib/node_modules/playwright').chromium; } catch (e) { chromium = require('playwright').chromium; }
  const srv = await SITE.serve(0);
  const base = 'http://127.0.0.1:' + srv.address().port + '/slices/fonts/';
  const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const mark = s => esc(s).replace(/[¡-ÿŒœŠšŸŽž]/g, m => '<b>' + m + '</b>');
  const FACES = [['BohemiaROM', 'THE SCREEN (the phone glass)'], ['BohemiaBody', 'THE BODY (what people say)'], ['BohemiaCasing', 'THE CASING (stamped on the machine)']];
  const html = '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>' +
    FACES.map(([f]) => "@font-face{font-family:'" + f + "';src:url(" + base + f + "-Regular.woff2) format('woff2');font-display:block}").join('') +
    "html,body{margin:0;background:#0c0b09;color:#d9d2bf}body{padding:14px 16px 24px;box-sizing:border-box}" +
    "h1{font:400 14px/1.3 'BohemiaCasing';letter-spacing:1px;color:#e0b25a;margin:0 0 4px}" +
    ".sub{font:400 11px/1.4 'BohemiaBody';color:#9d9583;margin:0 0 12px}" +
    ".faces{display:grid;grid-template-columns:repeat(auto-fit,minmax(330px,1fr));gap:12px}" +
    ".face{border:1px solid #2c2820;padding:10px 12px;background:rgba(255,255,255,0.02)}" +
    ".face h2{font:400 10px/1.3 'BohemiaCasing';letter-spacing:1px;color:#8fb7c9;margin:0 0 8px}" +
    ".ln{font-size:14px;line-height:1.45;margin:0 0 3px;overflow-wrap:anywhere}.ln b{color:#f0c46a;font-weight:400}" +
    ".ln i{font:400 8px/1 'BohemiaROM';color:#5f594c;font-style:normal;margin-left:6px}" +
    ".all{font-size:18px;line-height:1.5;letter-spacing:2px;margin-top:8px;overflow-wrap:anywhere;color:#e9e3d2}" +
    "@media (min-width:1200px){.ln{font-size:16px}.all{font-size:22px}}" +
    '</style><h1>THE LETTERS THE PEOPLE SPEAK</h1><div class="sub">' + R.pick.length + ' real lines from the game\'s own words cover every accented letter it uses (' +
    R.want.size + '); then all ' + NEW.length + ' new letters of the cut. Each face is the woff2 the game loads.</div><div class="faces">' +
    FACES.map(([f, name]) => '<div class="face"><h2>' + esc(name) + ' &middot; ' + f + '</h2>' +
      R.pick.map(([t, src]) => '<div class="ln" style="font-family:\'' + f + '\'">' + mark(t) + '<i>' + esc(src.split('/').pop()) + '</i></div>').join('') +
      '<div class="all" style="font-family:\'' + f + '\'">' + esc(NEW.join('')) + '</div></div>').join('') + '</div>';
  const page = path.join(OUT, 'the_letters_sheet.html');
  fs.writeFileSync(page, html.split(base).join('../../../slices/fonts/'));   /* on the site, beside the faces it shows */
  const b = await chromium.launch();
  const shots = [];
  for (const [name, w, h] of [['phone_portrait', 390, 844], ['phone_landscape', 844, 390], ['widescreen', 1920, 1080]]) {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
    await p.goto(SITE.url(srv, 'fonts/'), { waitUntil: 'commit' }).catch(() => {});   /* the site's own origin: a font is fetched like the game fetches it */
    await p.setContent(html);
    await p.evaluate(async () => { for (const f of ['BohemiaROM', 'BohemiaBody', 'BohemiaCasing']) await document.fonts.load("16px '" + f + "'"); });
    await p.waitForTimeout(400);
    const file = path.join(OUT, 'the_letters_' + name + '.png');
    await p.screenshot({ path: file, fullPage: true });
    try {   /* the site publishes records/target: a webp is a fifth of the png */
      require('child_process').execFileSync('python3', ['-c', "import sys;from PIL import Image;Image.open(sys.argv[1]).convert('RGB').save(sys.argv[2],'WEBP',quality=88)", file, file.replace(/\.png$/, '.webp')]);
      fs.unlinkSync(file); shots.push(file.replace(/\.png$/, '.webp'));
    } catch (e) { shots.push(file); }
    await p.close();
  }
  await b.close(); srv.close();
  console.log('real lines: ' + R.pick.length + ' (of ' + R.lines + ' that carry a letter outside English), covering ' + R.want.size + ' letters');
  for (const [t, src] of R.pick) console.log('  ' + t + '   <- ' + src);
  console.log('new letters: ' + NEW.length);
  shots.forEach(s => console.log('wrote ' + path.relative(ROOT, s)));
})();
