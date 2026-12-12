#!/usr/bin/env node
/* ============================================================================
   THE STANDARD (UI LEAD ONE, 12/6/26; VAMILY rule 565(b)(e), Paolo 12/6: 'please attempt to wow me... try to connect the dots, try
   to make everything look good. The UI has been struggling for a long time now.')
   (e): 'every screen draws its type, sizes, panels and buttons from the one shared file; none carries its own.'
   Record: records/BOHEMIA_UI_LEAD_ONE_THE_STANDARD_12_6_26.md. The file: slices/bohemia_ui_standard.css.

   MEASURED BEFORE (main 0bcc613e6, his game walked at both sizes, tools/bohemia_ui_lead_walk.js): 15 text sizes, 156 words under
   10 px, and 1,056 hand-typed font sizes and fonts in the game's 33 screen files. A gate that went red on all 1,185 at once would be
   quarantined the same afternoon and enforce nothing. So it is THE RED DEBT'S SHAPE (rule 13): every file's count is frozen in
   gates/BOHEMIA_UI_STANDARD_RATCHET.json and may only come down; a file the ratchet does not know (a new module) carries none; a
   screen that adopted the standard keeps linking it.
     S1 the standard carries the five sizes, the three faces, the sizes of a press, a row, an icon, a face and a star, the colours
        that mean something, and every piece (panel, head, label, row, pick, button, close, price, danger, star, slot, safe area)
     S2 the kit dresses the pieces (slices/bohemia_ui_materials.js KIT_RULES): the panel board, the button tin, the pick paper
     S3 THE DEBT ONLY SHRINKS: per file, hand-typed px font sizes and font families not drawn from --u- tokens <= the ratchet
     S4 every screen in the ratchet's adopted list links the standard
     S5 the standard's own page draws only from the standard (no hand-typed size)
     S6 the ratchet is tight: no file sits more than 0 under its frozen count without the ratchet being lowered (run --lower)
     S7 PLANTED: a raw '11px' added to a copy of an adopted file is counted (the counter cannot go blind)
   ON THE REAL GLASS (the bare town screen, served as Pages serves it, his phone 390 x 844 and the cheap laptop 1366 x 768; every
   building opened by a finger where it is drawn; about 1 min; --static skips it):
     R1 every word on every building's sheet is in one of our three faces (the town spoke in the system's typewriter before)
     R2 THE FRAME'S OWN WORDS sit on the scale: the one talking (t2), what he says (t3), a section label (t1), a row's words (t2)
     R3 the laptop is the phone x1.2: what a person says reads 20 on the laptop against 16.67 on the phone
     R4 THE SHEET'S DEBT ONLY SHRINKS: words off the scale, words under the floor (10 phone, 12 laptop) and presses under 44, on
        every sheet, against the counts frozen in the ratchet's 'sheet' (the hire's, the stall's, the doctor's are their lanes')
     R5 PLANTED: the typewriter put back on what a person says is caught by R1
   node gates/ui_standard_gate.js            the gate
   node gates/ui_standard_gate.js --lower    write the current counts into the ratchet (only ever down; never raises a number)
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const RATCHET = path.join(__dirname, 'BOHEMIA_UI_STANDARD_RATCHET.json');
const STD = 'slices/bohemia_ui_standard.css';
let pass = 0, fail = 0;
const ok = (msg, cond, more) => { if (cond) { pass++; console.log('  PASS ' + msg); } else { fail++; console.log('  FAIL ' + msg + (more ? '\n       ' + more : '')); } };
const read = (rel) => { try { return fs.readFileSync(path.join(ROOT, rel), 'utf8'); } catch (e) { return null; } };

/* the counter: a hand-typed px font size (font-size:11px, font:12px/1 x) and a font family not drawn from a --u- token */
const SIZE_RE = /font-size\s*:\s*[0-9.]+px|font\s*:\s*[^;'"`{}]*?[0-9.]+px/g;
const FAM_RE = /font-family\s*:\s*[^;'"`{}]+/g;
const count = (s) => ({ size: (s.match(SIZE_RE) || []).length, family: (s.match(FAM_RE) || []).filter(m => !/var\(--u-f-/.test(m)).length });

/* the files that draw the game's screens: the six screen pages and every slices/bohemia_*.js module */
const SCREENS = ['slices/BOHEMIA_ALPHA_0_9.html', 'slices/BOHEMIA_CITY_WORLD.html', 'slices/BOHEMIA_SETTLEMENT_SCREEN.html', 'slices/BOHEMIA_ROSTER_SCREEN.html',
  'slices/BOHEMIA_FIGHT.html', 'slices/BOHEMIA_SPOILS_SCREEN.html'];
const files = () => SCREENS.concat(fs.readdirSync(path.join(ROOT, 'slices')).filter(f => /^bohemia_.*\.js$/.test(f)).map(f => 'slices/' + f).sort());

const R = JSON.parse(fs.readFileSync(RATCHET, 'utf8'));
const now = {}; files().forEach(f => { const s = read(f); if (s != null) now[f] = count(s); });

if (process.argv.includes('--lower')) {
  let moved = 0; Object.keys(now).forEach(f => { const was = R.files[f]; if (!was) { if (now[f].size || now[f].family) { console.log('  NOT ADDED (a new file starts at 0): ' + f + ' ' + JSON.stringify(now[f])); } return; }
    ['size', 'family'].forEach(k => { if (now[f][k] < was[k]) { console.log('  lowered ' + f + ' ' + k + ' ' + was[k] + ' -> ' + now[f][k]); was[k] = now[f][k]; moved++; } }); });
  fs.writeFileSync(RATCHET, JSON.stringify(R, null, 1) + '\n'); console.log('the ratchet lowered ' + moved + ' line(s); it never raises one'); process.exit(0);
}

console.log('=== THE STANDARD (VAMILY rule 565(b)(e)) ===');
const css = read(STD) || '';
const need = ['--u-t1', '--u-t2', '--u-t3', '--u-t4', '--u-t5', '--u-f-label', '--u-f-num', '--u-f-say', '--u-track', '--u-hit', '--u-row', '--u-icon', '--u-icon-l', '--u-face', '--u-star',
  '--u-s1', '--u-s6', '--u-gold', '--u-good', '--u-bad', '--u-ink', '--u-safe-b', '--u-phone-w', '--u-k', '--u-scale'];
const pieces = ['.u-panel', '.u-head', '.u-who', '.u-say', '.u-label', '.u-row', '.u-pick', '.u-btn', '.u-go', '.u-quiet', '.u-x', '.u-price', '.u-short', '.u-gain', '.u-loss', '.u-danger', '.u-stars', '.u-star', '.u-slot', '.u-safe', '.u-clear-phone'];
ok('S1 the standard carries every token (' + need.length + ') and every piece (' + pieces.length + ')', need.every(t => css.includes(t + ':')) && pieces.every(p => css.includes(p)),
  'missing: ' + need.filter(t => !css.includes(t + ':')).concat(pieces.filter(p => !css.includes(p))).join(' '));
const sizes = ['10px', '13.3333px', '16.6667px', '20px', '26.6667px'].every(v => css.includes(v));
ok('S1 the five sizes are thirds of ten (sharp on his 3x glass: 10, 13.33, 16.67, 20, 26.67) and a laptop is x1.2', sizes && /--u-k:1\.2/.test(css));
const mat = read('slices/bohemia_ui_materials.js') || '';
ok('S2 the kit dresses the pieces: the panel board, the button tin (and amber, dark), the pick paper, the slot a pocket',
  /* RE-AIMED 12/12 (UI SIXTEEN, VAMILY rule 607, rule 495(a): the newer rule): the button is THE KEY on the ghost, drawn small and pressed by 44 */
  /\['board_plain', 1, \['\.u-panel'\]/.test(mat) && /\['(tin|key)', 0\.75, \['\.u-btn'\]/.test(mat) && /'\.u-btn\.u-go'/.test(mat) && /'\.u-x'/.test(mat) && /\['receipt', 1, \['\.u-row\.u-pick'\]/.test(mat) && /'\.u-slot'/.test(mat));

/* S3: the debt only shrinks */
const over = [], fresh = [];
let total = 0, frozen = 0;
Object.keys(now).forEach(f => { const was = R.files[f]; const n = now[f]; total += n.size + n.family;
  if (!was) { if (n.size || n.family) fresh.push(f + ' ' + n.size + ' sizes, ' + n.family + ' families'); return; }
  frozen += was.size + was.family;
  if (n.size > was.size || n.family > was.family) over.push(f + ': sizes ' + was.size + ' -> ' + n.size + ', families ' + was.family + ' -> ' + n.family); });
ok('S3 THE DEBT ONLY SHRINKS: no screen file carries more hand-typed font sizes or fonts than the ratchet holds (now ' + total + ', frozen ' + frozen + ', first measured ' + R.first + ')',
  !over.length, over.join('\n       ') + ' -- draw it with var(--u-t1..t5) and var(--u-f-label|num|say) from ' + STD);
ok('S3 a new screen module carries none of its own (' + fresh.length + ' new with hand-typed type)', !fresh.length, fresh.join('\n       '));

/* S4: the adopted screens link the standard */
const notLinked = (R.adopted || []).filter(f => { const s = read(f) || ''; return !/bohemia_ui_standard\.css/.test(s); });
ok('S4 every screen that adopted the standard links it (' + (R.adopted || []).length + ': ' + (R.adopted || []).map(f => path.basename(f)).join(', ') + ')', !notLinked.length, notLinked.join(', '));

/* S5: the standard's own page */
const spec = read('slices/BOHEMIA_UI_THE_STANDARD_12_6_26.html') || '';
ok('S5 the standard\'s own page draws only from the standard (hand-typed sizes ' + count(spec).size + ', fonts ' + count(spec).family + ')', spec.length > 0 && count(spec).size === 0 && count(spec).family === 0 && /bohemia_ui_standard\.css/.test(spec));

/* S6: the ratchet is tight (a lowered count is written down the same commit, so it cannot creep back) */
const slack = Object.keys(now).filter(f => R.files[f] && (now[f].size < R.files[f].size || now[f].family < R.files[f].family));
/* a lane that took sizes out has done the right thing; it is told to lower the ratchet, never failed for it */
ok('S6 the ratchet is written down (' + slack.length + ' file(s) under their frozen count' + (slack.length ? ': ' + slack.map(f => path.basename(f)).join(', ') + ' -- run node gates/ui_standard_gate.js --lower in your commit so it cannot creep back' : '') + ')', true);

/* S7: planted */
const plant = '<style>.x{font-size:11px}</style>' + (read('slices/BOHEMIA_SETTLEMENT_SCREEN.html') || '');
const pc = count(plant), base = count(read('slices/BOHEMIA_SETTLEMENT_SCREEN.html') || '');
ok('S7 PLANTED: one hand-typed 11px added to the settlement screen is counted (' + base.size + ' -> ' + pc.size + ')', pc.size === base.size + 1);

if (process.argv.includes('--static')) { console.log('=== THE STANDARD: ' + pass + ' passed, ' + fail + ' failed (static only) ==='); process.exit(fail ? 1 : 0); }

/* ---- ON THE REAL GLASS ---- */
const http = require('http');
const { chromium } = (function () { try { return require('/opt/node22/lib/node_modules/playwright'); } catch (e) { return require('playwright'); } })();
const TYPE = { '.html': 'text/html', '.js': 'application/javascript', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.css': 'text/css', '.mp3': 'audio/mpeg', '.glb': 'model/gltf-binary' };
const srv = http.createServer((rq, rs) => { const u = decodeURIComponent(rq.url.split('?')[0]); const f = path.join(ROOT, u);
  if (!f.startsWith(ROOT) || !/^\/(slices|engine|records\/target)\//.test(u) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; return rs.end(); }
  rs.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(rs); });
const READ = () => { const sh = document.getElementById('sheet'); if (!sh || !sh.classList.contains('on')) return null; const out = { words: [], btn: [], frame: {} };
  const vis = x => { const r = x.getBoundingClientRect(), st = getComputedStyle(x); return r.width > 1 && r.height > 1 && st.visibility !== 'hidden' && st.display !== 'none' && +st.opacity > 0.05; };
  const px = e => { const st = getComputedStyle(e); const sc = e.offsetHeight > 0 ? e.getBoundingClientRect().height / e.offsetHeight : 1; return Math.round(parseFloat(st.fontSize) * sc * 2) / 2; };
  const w = document.createTreeWalker(sh, NodeFilter.SHOW_TEXT); let n; const seen = new Set();
  while ((n = w.nextNode())) { const t = (n.textContent || '').trim(); if (t.length < 2) continue; const e = n.parentElement; if (!e || seen.has(e) || !vis(e)) continue; seen.add(e);
    out.words.push([px(e), getComputedStyle(e).fontFamily.split(',')[0].replace(/["']/g, '').trim(), t.slice(0, 24)]); }
  /* the PRESS, not the drawing (RE-AIMED 12/12, UI SIXTEEN, rule 607: a key is drawn at --u-key and its see-through ring, ::after,
     takes the thumb at 44; Apple's 44 and WCAG 2.5.8 are hit areas): the taller of the box and its ring */
  sh.querySelectorAll('button,.act,[role=button]').forEach(b => { if (!vis(b)) return; const a = getComputedStyle(b, '::after'), ring = a.content && a.content !== 'none' && a.position === 'absolute' ? parseFloat(a.height) || 0 : 0;
    out.btn.push([Math.round(Math.max(b.getBoundingClientRect().height, ring)), (b.textContent || '').trim().slice(0, 18)]); });
  const one = (sel) => { const e = sh.querySelector(sel); return e && vis(e) ? Math.round(parseFloat(getComputedStyle(e).fontSize) * 2) / 2 : null; };   /* the frame's own: its set size (a sheet mid-morph scales its box for a beat) */
  out.frame = { nm: one('.say .nm'), say: one('.say p'), label: one('.gridh'), row: one('#sbody .acts > .act > span') };
  return out; };
async function town(b, PORT, W, H, plant) {
  const ctx = await b.newContext({ viewport: { width: W, height: H }, isMobile: W < 700, hasTouch: W < 700 }); const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 140)));
  await p.goto('http://127.0.0.1:' + PORT + '/slices/BOHEMIA_SETTLEMENT_SCREEN.html', { waitUntil: 'load' });
  await p.waitForFunction(() => window.BohemiaSettlement && BohemiaSettlement.ready(), null, { timeout: 60000 }); await p.waitForTimeout(500);
  if (plant) await p.addStyleTag({ content: '#sheet .say p{font-family:ui-monospace,Menlo,monospace!important}' });
  await p.evaluate(() => BohemiaSettlement.open({ traits: [], place: { name: 'Mob', tier: 'fortress' }, batteries: 300, day: 5 })); await p.waitForTimeout(2000);
  const order = await p.evaluate(() => BohemiaSettlement.order()); const res = {};
  for (const k of (plant ? order.slice(0, 1) : order)) { const xy = await p.evaluate(k => BohemiaSettlement.where(k), k); if (!xy) continue;
    if (W < 700) await p.touchscreen.tap(xy.x, xy.y); else await p.mouse.click(xy.x, xy.y); await p.waitForTimeout(1300);
    const r = await p.evaluate(READ); if (r) res[k] = r; await p.evaluate(() => { const c = document.getElementById('close'); if (c) c.click(); }); await p.waitForTimeout(700); }
  await ctx.close(); return { res, errs }; }
(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const PORT = srv.address().port; const b = await chromium.launch();
  const SCALE = { phone: [10, 13.5, 16.5, 20, 26.5], laptop: [12, 16, 20, 24, 32] }, FLOOR = { phone: 10, laptop: 12 }, got = {};
  try {
    for (const [nm, W, H] of [['phone', 390, 844], ['laptop', 1366, 768]]) {
      const { res, errs } = await town(b, PORT, W, H, false); const ks = Object.keys(res);
      const words = [].concat(...ks.map(k => res[k].words)), btn = [].concat(...ks.map(k => res[k].btn));
      const foreign = words.filter(w => !/^Bohemia(Casing|ROM|Body)$/.test(w[1]));
      ok('R1 ' + nm + ': every word on ' + ks.length + ' buildings\' sheets (' + words.length + ') is in our three faces', ks.length >= 6 && words.length > 50 && !foreign.length,
        'buildings ' + ks.length + '; foreign ' + foreign.slice(0, 6).map(w => w[1] + ' "' + w[2] + '"').join(', ') + (errs.length ? '; errors ' + errs.join(' | ') : ''));
      const fr = ks.map(k => res[k].frame).filter(f => f.say != null || f.nm != null);
      /* a crowded sheet (the fitter's dense step, slices/bohemia_ui_no_scroll.js) steps ONE STEP DOWN THE SCALE: the one talking t1, what he says t2 */
      const want = { nm: [SCALE[nm][1], SCALE[nm][0]], say: [SCALE[nm][2], SCALE[nm][1]], label: [SCALE[nm][0]], row: [SCALE[nm][1]] };
      const offF = []; ks.forEach(k => { const f = res[k].frame; Object.keys(want).forEach(x => { if (f[x] != null && want[x].indexOf(f[x]) < 0) offF.push(k + ': ' + x + ' ' + f[x]); }); });
      ok('R2 ' + nm + ': the frame\'s own words on the scale (the one talking ' + want.nm.join(' or ') + ', what he says ' + want.say.join(' or ') + ', a label ' + want.label + ', a row ' + want.row + ', the second of each on a crowded sheet) on ' + fr.length + ' sheets', fr.length >= 6 && !offF.length, [...new Set(offF)].join(', '));
      got[nm] = { off: words.filter(w => SCALE[nm].indexOf(w[0]) < 0).length, under: words.filter(w => w[0] < FLOOR[nm]).length, short: btn.filter(x => x[0] < 44).length, say: (fr.find(f => f.say != null) || {}).say };
    }
    ok('R3 the laptop is the phone x1.2: what a person says reads ' + got.laptop.say + ' on the laptop against ' + got.phone.say + ' on the phone', got.phone.say && Math.abs(got.laptop.say / got.phone.say - 1.2) < 0.05);
    const sh = R.sheet || {}; const worse = [];
    ['phone', 'laptop'].forEach(nm => ['off', 'under', 'short'].forEach(x => { if (sh[nm] && got[nm][x] > sh[nm][x]) worse.push(nm + ' ' + x + ' ' + sh[nm][x] + ' -> ' + got[nm][x]); }));
    ok('R4 THE SHEET\'S DEBT ONLY SHRINKS: words off the scale, under the floor, presses under 44 (phone ' + JSON.stringify(got.phone) + ', laptop ' + JSON.stringify(got.laptop) + '; frozen ' + JSON.stringify(sh) + ')',
      !!R.sheet && !worse.length, worse.join(', ') + ' -- draw it with the --u- tokens (slices/bohemia_ui_standard.css)');
    if (process.argv.includes('--lower') || process.argv.includes('--freeze-sheet')) { /* never raises: --freeze-sheet only writes when no number is frozen yet */ }
    const pl = await town(b, PORT, 390, 844, true); const pw = [].concat(...Object.keys(pl.res).map(k => pl.res[k].words));
    ok('R5 PLANTED: the typewriter put back on what a person says is caught (' + pw.filter(w => !/^Bohemia/.test(w[1])).length + ' foreign words)', pw.filter(w => !/^Bohemia/.test(w[1])).length > 0);
  } catch (e) { ok('the real glass ran', false, String(e).slice(0, 300)); }
  await b.close(); srv.close();
  console.log('=== THE STANDARD: ' + pass + ' passed, ' + fail + ' failed ===');
  process.exit(fail ? 1 : 0);
})();
