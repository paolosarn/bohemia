/* EVERY LIMIT SAYS HOW (TEACH ONE 12/13/26, VAMILY rule 635, ask row 1115; records/BOHEMIA_TEACH_ONE_EVERY_LIMIT_AND_HOW_IT_GROWS_12_13_26.md).
   Paolo 12/13: 'How do I grow my inventory space again? You don't make it clear to the player how they can do that. It's really sad,
   bro. So many things that are like this.' MEASURED before: the bag full said 'Your stash is full.' in five places and never the cart;
   the hall never showed the company's cap; the empty meds bag never said where meds sell.
   THE RULE: every limit he can raise speaks when he hits it, one short line from one of his men's mouths with his face, the way out and
   its price, once, and again only later; wherever the limit shows, a small line under it says how it grows.
     N1 the modder's file (records/target/bb/teach_limits.json) and the engine's copy are the same (node tools/bohemia_teach_bake.js)
     N2 the voice types are the crew's own (crew_voices.json, sorted: the fight's own pick)
     N3 every limit has its moment line and its sheet line, and is wired (the screens it names) or routed (the lane named)
     N4 every wired screen loads the engine and calls the moment and draws the sheet line it names
     N5 every line filled: no key left showing, no dash, short (a moment 20 words at most, a sheet line 14), a sentence's end
     N6 in node each limit FIRES when hit, once; not again while he stays at it, not again right after he leaves it; again LATER
        (again_after_min); again when the limit itself grew
     N7 the speaker is one of his men, never the dead, never YOU while another stands; alone, YOU
     N8 NEW GAME forgets it (bohemia.teach.v1 in the alpha's and the demo's wipe list)
     N9 PLANTED: a limit with no sheet line and a line with a key left showing are caught by N3 and N5
     B  ON THE GLASS (phone upright 390 x 844 and on its side 844 x 390, real taps): the loot screen full, LOOT ALL: his man's face and
        line in the bar, the cart and its price, the line under YOUR STASH; the crew screen full, TAKE OFF: his face in the one line,
        the line under STASH; the hall at 20 of 20: his man at the top of the place, YOUR COMPANY 20 / 20 and the line under it; the
        shop, full, a piece picked: the cart line (upright); every moment on the glass; nothing threw.
   node gates/every_limit_says_how_gate.js [--node] */
'use strict';
const path = require('path'), fs = require('fs'), http = require('http');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, x) => { c ? pass++ : fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (x !== undefined ? '  [' + x + ']' : '')); };
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const FILE = JSON.parse(read('records/target/bb/teach_limits.json'));
const ENG = read('engine/bohemia_teach.js');

/* ---- N3 and N5 as functions, so N9 can plant against them ---- */
function shapeFaults(D) {
  const out = [];
  Object.keys(D.limits || {}).forEach(id => {
    const L = D.limits[id];
    if (!L.moment || !Array.isArray(L.moment.en) || !L.moment.en.length) out.push(id + ': no moment line');
    if (!L.sheet) out.push(id + ': no sheet line');
    const w = L.wire || {};
    if (!L.routed && (!(w.moment || []).length || !(w.sheet || []).length)) out.push(id + ': neither wired nor routed');
  });
  return out;
}
const CTX = { more: 12, price: 100, word: 'a hand cart', cap: 20, n: 20, left: 0, at: 250 };
function lineFaults(T, D) {
  const out = [];
  Object.keys(D.limits || {}).forEach(id => {
    const L = D.limits[id];
    const lines = [];
    Object.keys(L).filter(k => /^moment/.test(k)).forEach(k => { (L[k].en || []).forEach(t => lines.push(['m', t])); Object.values(L[k].by || {}).forEach(a => a.forEach(t => lines.push(['m', t]))); });
    Object.keys(L).filter(k => /^sheet/.test(k)).forEach(k => lines.push(['s', L[k]]));
    lines.forEach(([kind, t]) => {
      T._set(Object.assign({}, D, { limits: { x: { moment: { en: [t] }, sheet: t } } }));
      const f = kind === 'm' ? T.line('x', { name: 'DESI', look: 'cast_pack' }, CTX) : T.sheet('x', CTX);
      const words = f.split(/\s+/).filter(Boolean).length;
      if (/[{}]/.test(f)) out.push(id + ': a key shows: ' + f);
      if (/[—–]|\s-\s/.test(f)) out.push(id + ': a dash: ' + f);
      if (/undefined|NaN|null/.test(f)) out.push(id + ': ' + f);
      if (words > (kind === 'm' ? 20 : 14)) out.push(id + ': too long (' + words + '): ' + f);
      if (!/[.!?]$/.test(f)) out.push(id + ': no end: ' + f);
    });
  });
  T._set(D);
  return out;
}

(async () => {
  console.log('EVERY LIMIT SAYS HOW (TEACH ONE, rule 635)');
  /* N1 */
  const m = ENG.match(/\/\* __TEACH_LIMITS__ \*\/ ([\s\S]*?) \/\* __END_TEACH_LIMITS__ \*\//);
  let baked = null; try { baked = JSON.parse(m[1]); } catch (e) {}
  ok('N1 the engine carries the modder\'s file, the same', !!baked && JSON.stringify(baked) === JSON.stringify(FILE), baked ? Object.keys(baked.limits).length + ' limits' : 'no copy');
  /* N2 */
  const V = JSON.parse(read('records/target/bb/crew_voices.json'));
  ok('N2 the voice types are the crew\'s own, sorted', JSON.stringify(FILE.types) === JSON.stringify(Object.keys(V.types).sort()), FILE.types.length + ' types');
  /* N3 */
  const sf = shapeFaults(FILE);
  ok('N3 every limit has its moment and its sheet line, wired or routed', sf.length === 0, sf.join('; ') || Object.keys(FILE.limits).join(', '));
  const wired = Object.keys(FILE.limits).filter(id => !FILE.limits[id].routed), routed = Object.keys(FILE.limits).filter(id => FILE.limits[id].routed);
  ok('    covered this round: ' + wired.join(', ') + '; routed: ' + routed.join(', '), wired.length >= 5, wired.length + ' wired, ' + routed.length + ' routed');
  /* N4 */
  const n4 = [];
  wired.forEach(id => { const w = FILE.limits[id].wire;
    w.moment.concat(w.sheet).forEach(spec => { const [f, tok] = spec.split(' '); let src = ''; try { src = read(f); } catch (e) { n4.push(spec + ': no file'); return; }
      if (src.indexOf('../engine/bohemia_teach.js') < 0) n4.push(f + ': does not load the engine');
      const isMoment = w.moment.indexOf(spec) >= 0, n = src.split(tok).length - 1;
      if (isMoment ? n < 2 : n < 1) n4.push(spec + (isMoment ? ': not defined and called' : ': never drawn'));
      if (w.moment.indexOf(spec) >= 0 && !new RegExp("(hit|line)\\('" + id + "'").test(src)) n4.push(f + ': never asks for ' + id); }); });
  ok('N4 every wired screen loads the engine, calls the moment and draws the line', n4.length === 0, n4.join('; ') || 'all');
  /* N5 */
  global.localStorage = undefined;
  require(path.join(ROOT, 'engine/bohemia_money_words.js'));
  const T = require(path.join(ROOT, 'engine/bohemia_teach.js'));
  const lf = lineFaults(T, FILE);
  ok('N5 every line filled: no key showing, no dash, short, ends', lf.length === 0, lf.slice(0, 3).join(' | ') || 'every moment and sheet line');
  /* N6 */
  const men = [{ name: 'DESI', look: 'cast_pack' }, { name: 'RAUL', look: 'cast_cape' }, { name: 'DEAD MAN', look: 'cast_skirt', dead: true }, { name: 'YOU', look: 'you', main: true }];
  const realNow = Date.now; let clock = realNow();
  Date.now = () => clock;
  const n6 = [];
  Object.keys(FILE.limits).forEach(id => {
    T.reset();
    const c = Object.assign({}, CTX, { key: 20, men });
    const a = T.hit(id, c); if (!a || !a.line) { n6.push(id + ': did not fire'); return; }
    if (T.hit(id, c)) n6.push(id + ': said twice while at it');
    T.clear(id); clock += 60 * 1000;
    if (T.hit(id, c)) n6.push(id + ': said again right after he left it');
    T.clear(id); clock += (FILE.value.again_after_min + 1) * 60 * 1000;
    if (!T.hit(id, c)) n6.push(id + ': not said again later');
    if (!T.hit(id, Object.assign({}, c, { key: 32 }))) n6.push(id + ': not said when the limit grew');
    if (/DEAD MAN|^YOU$/.test(a.who.name)) n6.push(id + ': said by ' + a.who.name);
  });
  Date.now = realNow;
  ok('N6 each limit fires when hit, once; not while he stays; not right after; again later; again when it grew', n6.length === 0, n6.join('; ') || Object.keys(FILE.limits).length + ' limits');
  /* N7 */
  T.reset(); let dead = 0, you = 0;
  for (let i = 0; i < 40; i++) { T.reset(); const r = T.hit('bag', Object.assign({}, CTX, { key: i, men })); if (r.who.name === 'DEAD MAN') dead++; if (r.who.you || r.who.name === 'YOU') you++; }
  T.reset(); const alone = T.hit('bag', Object.assign({}, CTX, { key: 1, men: [{ name: 'YOU', look: 'you', main: true }] }));
  ok('N7 one of his men says it, never the dead, never YOU while another stands; alone, YOU', dead === 0 && you === 0 && alone && alone.who.you === true, 'dead ' + dead + ', you ' + you + ', alone ' + (alone && alone.who.name));
  /* N8 */
  const wipe = f => { const s = read(f); return /'bohemia\.teach\.v1', 'bohemia\.mood\.v1', 'bohemia\.company\.v1'/.test(s); };
  ok('N8 NEW GAME forgets it, the alpha and the demo', wipe('slices/BOHEMIA_ALPHA_0_9.html') && wipe('slices/BOHEMIA_DEMO.html'));
  /* N9 */
  const P1 = JSON.parse(JSON.stringify(FILE)); delete P1.limits.bag.sheet;
  const P2 = JSON.parse(JSON.stringify(FILE)); P2.limits.bag.moment.en[0] = 'We are out of room {nobody}';
  const p1 = shapeFaults(P1), p2 = lineFaults(T, P2); T._set(FILE);
  ok('N9 PLANTED: a limit with no sheet line, a line with no end, both caught', p1.length > 0 && p2.length > 0, p1[0] + ' | ' + p2[0]);
  if (process.argv.includes('--node')) return done();

  /* ---- B: on the glass ---- */
  const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.webp': 'image/webp', '.css': 'text/css' };
  const srv = http.createServer((rq, rs) => {
    const f = path.join(ROOT, decodeURIComponent(rq.url.split('?')[0]).replace(/^\/+/, ''));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; return rs.end(); }
    rs.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(rs);
  });
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const BASE = 'http://127.0.0.1:' + srv.address().port + '/slices/';
  const { chromium } = (function () { try { return require('/opt/node22/lib/node_modules/playwright'); } catch (e) { return require('playwright'); } })();
  const b = await chromium.launch(), errs = [];
  const plant = (hired) => { try { if (!sessionStorage.getItem('tg')) { sessionStorage.setItem('tg', 1);
    const full = []; for (let i = 0; i < 99; i++) full.push({ id: 'rag', kind: 'junk', name: 'RAG' });   /* RE-AIMED 12/15 BY CART ONE (rule 656(a)): a full bag is Battle Brothers' 99 (it was 36) */ localStorage.setItem('bohemia.bag.v1', JSON.stringify(full)); localStorage.removeItem('bohemia.teach.v1');
    if (hired) { const H = []; for (let i = 0; i < 19; i++) H.push({ name: 'MAN ' + (i + 1), look: 'person_town_' + (i + 3), backgroundId: 'b' + i }); localStorage.setItem('bohemia.hired.v1', JSON.stringify(H)); } } } catch (e) {} };
  const onGlass = (p, sel) => p.evaluate((sel) => { const e = document.querySelector(sel); if (!e) return null; const q = e.getBoundingClientRect(), st = getComputedStyle(e);
    return { x: q.left, y: q.top, w: q.width, h: q.height, in: q.width > 0 && q.left >= -1 && q.right <= innerWidth + 1 && q.top >= -1 && q.bottom <= innerHeight + 1, fs: parseFloat(st.fontSize), text: e.innerText || e.textContent, face: !!e.querySelector('canvas'), hidden: e.hidden }; }, sel);
  for (const [w, h, name] of [[390, 844, 'UPRIGHT'], [844, 390, 'SIDEWAYS']]) {
    /* B1 the loot screen */
    let ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
    await ctx.addInitScript(plant, false);
    let p = await ctx.newPage(); p.on('pageerror', e => errs.push(name + ' loot: ' + e.message));
    await p.goto(BASE + 'BOHEMIA_SPOILS_SCREEN.html');
    await p.waitForFunction(() => window.BohemiaSpoilsScreen && BohemiaSpoilsScreen.state.opened, null, { timeout: 30000 });
    await p.evaluate(() => BohemiaSpoilsScreen.open({ fight: JSON.parse(JSON.stringify(BohemiaSpoilsScreen.SAMPLE)), seed: 7 })); await p.waitForTimeout(700);
    const la = await onGlass(p, '#lootall'); if (la) await p.touchscreen.tap(la.x + la.w / 2, la.y + la.h / 2); await p.waitForTimeout(700);
    const wd = await onGlass(p, '#word[data-teach="bag"]'), sg = await onGlass(p, '#stashgrow');
    ok('B1 ' + name + ' loot screen, full, LOOT ALL: his face and the cart line in the bar, on the glass', !!wd && wd.face && wd.in && /cart|wagon|trailer/i.test(wd.text) && /100 batteries/.test(wd.text), wd ? wd.text.replace(/\s+/g, ' ') : 'no moment');
    ok('    ' + name + ' the line under YOUR STASH says how it grows, small', !!sg && !sg.hidden && /camp/.test(sg.text) && sg.fs <= 11, sg ? sg.text + ' @' + sg.fs + 'px' : 'none');
    await ctx.close();
    /* B2 the crew screen */
    ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
    await ctx.addInitScript(plant, false);
    p = await ctx.newPage(); p.on('pageerror', e => errs.push(name + ' crew: ' + e.message));
    await p.goto(BASE + 'BOHEMIA_ROSTER_SCREEN.html', { waitUntil: 'load' });
    await p.waitForFunction(() => window.BohemiaRosterScreen && BohemiaRosterScreen.state.ready, null, { timeout: 30000 }); await p.waitForTimeout(900);
    const vb = await onGlass(p, '#views button[data-view="bag"]'); if (vb) await p.touchscreen.tap(vb.x + vb.w / 2, vb.y + vb.h / 2); await p.waitForTimeout(500);
    const gs = await onGlass(p, '#card .gslot'); if (gs) await p.touchscreen.tap(gs.x + gs.w / 2, gs.y + gs.h / 2); await p.waitForTimeout(300);
    const of = await onGlass(p, '#bag .slot.off'); if (of) await p.touchscreen.tap(of.x + of.w / 2, of.y + of.h / 2); await p.waitForTimeout(700);
    const ts = await onGlass(p, '#said .tsay[data-teach="bag"]'), bg = await onGlass(p, '#baggrow');
    ok('B2 ' + name + ' crew screen, full, TAKE OFF: his face and the cart line in the one line, on the glass', !!ts && ts.face && ts.in && /100 batteries/.test(ts.text), ts ? ts.text.replace(/\s+/g, ' ') : 'no moment (TAKE OFF ' + !!of + ')');
    ok('    ' + name + ' the line under STASH says how it grows, small', !!bg && !bg.hidden && /camp/.test(bg.text) && bg.fs <= 11, bg ? bg.text + ' @' + bg.fs + 'px' : 'none');
    await ctx.close();
    /* B3 the hall at 20 of 20; B4 the shop, full, a piece picked (upright: the town on its own bench has no phone, and on its side its sheet runs under the glass) */
    ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
    await ctx.addInitScript(plant, true);
    p = await ctx.newPage(); p.on('pageerror', e => errs.push(name + ' town: ' + e.message));
    await p.goto(BASE + 'BOHEMIA_SETTLEMENT_SCREEN.html', { waitUntil: 'load' });
    await p.waitForFunction(() => window.BohemiaSettlement && BohemiaSettlement.open, null, { timeout: 30000 });
    await p.evaluate(() => BohemiaSettlement.open({ place: { name: 'BLUE DIAMOND', tier: 'town' }, traits: [], day: 1, batteries: 30000 })); await p.waitForTimeout(2500);
    const tapB = async (k) => { const hx = await p.evaluate((k) => BohemiaSettlement.where(k), k); if (hx) { await p.touchscreen.tap(hx.x, hx.y); await p.waitForTimeout(2200); } return !!hx; };
    await tapB('hall');
    const cw = await onGlass(p, '#campwarn[data-teach="company"]'), hc = await onGlass(p, '#hallco'), hg = await onGlass(p, '#hallgrow');
    ok('B3 ' + name + ' the hall at 20 of 20: his man says how to make room, his face, at the top', !!cw && cw.face && cw.in && /20/.test(cw.text), cw ? cw.text.replace(/\s+/g, ' ') : 'no moment');
    ok('    ' + name + ' the hall shows YOUR COMPANY 20 / 20 and the line under it', !!hc && /20 \/ 20/.test(hc.text) && !!hg && /Let a man go/.test(hg.text) && hg.fs <= 11, (hc ? hc.text : 'no count') + ' | ' + (hg ? hg.text + ' @' + hg.fs + 'px' : 'no line'));
    if (name === 'UPRIGHT') {
      await p.evaluate(() => { const c = document.getElementById('close'); if (c) c.click(); }); await p.waitForTimeout(7600);
      await tapB('smith');
      const tile = await p.evaluate(() => { const t = document.querySelector('#shelfgrid > *:not(.gone)'); if (!t) return null; const q = t.getBoundingClientRect(); return { x: q.left + q.width / 2, y: q.top + q.height / 2 }; });
      if (tile) { await p.touchscreen.tap(tile.x, tile.y); await p.waitForTimeout(1200); }
      const sw = await onGlass(p, '#campwarn[data-teach="bag"]'), bgr = await onGlass(p, '#baggrow');
      ok('B4 ' + name + ' the shop, full, a piece picked: his man says the cart and its price', !!sw && sw.face && sw.in && /100 batteries/.test(sw.text), sw ? sw.text.replace(/\s+/g, ' ') : 'no moment');
      ok('    ' + name + ' the line under YOUR BAG says how it grows', !!bgr && /camp/.test(bgr.text), bgr ? bgr.text : 'none');
    }
    await ctx.close();
  }
  await b.close(); srv.close();
  ok('B5 nothing threw', errs.length === 0, errs.slice(0, 3).join(' | '));
  done();
})().catch(e => { console.log('  FAIL threw: ' + (e && e.stack || e)); fail++; done(); });
function done() { console.log('\n' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); }
