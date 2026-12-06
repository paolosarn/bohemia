#!/usr/bin/env node
/* THE ONE BATTERY, AND THE SHELF FOLLOWS THE CLOCK (ECONOMY SEVEN, 12/4/26).
   EYES 3 (12/2, ask row 838): the boatman told a man alone '1 of you, so it's 1 batteries a trip'. The coordinator's round: 'if it is a
   price label, it is yours. Fix it at the root.' MEASURED: nothing in the game said a count of batteries in one place (seven hand-made
   helpers, about fifty lines gluing a number to ' batteries' with no singular, four copies of one line filler). Rule 495(a)(b).
   VAMILY rule 504(a) (Paolo 12/1: 'it takes a certain amount of time for... settlements to get new [stock]... you plan your route'; 'or I
   guess you could camp there for like 3 days'): the restock clock comes first. MEASURED: rest in a town into its delivery day and the gun
   shop said NEW STOCK TODAY over the old roll; walking out and in showed another shelf; his map then called it news.
   Record: records/BOHEMIA_ECONOMY_SEVEN_THE_SHELF_FOLLOWS_THE_CLOCK_AND_ONE_BATTERY_12_4_26.md.

   THE RULE (no browser, engine/bohemia_money_words.js):
     D1 ONE IS SINGULAR: bat(1) '1 battery', bat(0) / bat(2) / bat(1.5) plural, 'one', 'a', 'caps', 'signed' styles; agree() makes
        '{k} batteries' agree with o[k] and leaves {k}; fill() fills, keeps a key it does not have, agrees the money first
     D2 NO HAND-GLUED MONEY: every live page and script (the five big pages, the roster, spoils and stash screens, slices/*.js, engine/*.js)
        has no line that glues a value to ' batteries' (or a value to ' battery') without saying the one case; the one named exception is
        the keeper's list of three pays ('three 90 batteries': the noun covers the list)
     D3 THE HAND-MADE SINGULARS ONLY GO DOWN: lines outside the module that say the one case by hand (correct, but a copy) are counted:
        the four engine modules that say 'a battery' in prose (feed stream, owing, own power, power build) and what is left of their
        copies in the city page (PLUMBER 9 loaded them by src 12/4: 11 -> 7); the count is held at HELD and may only go down
     D4 ONE LINE FILLER: the boss, ui-materials, raft and crew-camp fillers call BohemiaMoneyWords.fill (the camp moments' copy went with
        STAFF 5 12/4), and the camp book's own word() fills through it (ECONOMY NINE 12/6); no copy of the old body is left in slices/
     D5 EVERY PAGE LOADS IT BEFORE IT IS ASKED: each page that loads a module calling it, or calls it itself, loads
        engine/bohemia_money_words.js before that module and before its own first script block
     D6 THE DATA'S LINES: every '{k} batteries' template in the live data (records/target), filled with k = 1, says '1 battery'
   THE REAL PAGES:
     P1 THE BOATMAN (the demo, upright, THE LONE WOLF, one man): his card's fare line says 'Just you' and agrees with its first price
        ('1 battery' / 'N batteries'), never '1 batteries' or '1 of you'
     P2 THE SHELF FOLLOWS THE CLOCK (slices/BOHEMIA_SETTLEMENT_SCREEN.html, a phone upright): a town's gun shop the day before its delivery;
        he rests there into the delivery day (the map's rest clock, BOHEMIA_CAMP_TIME); the shelf is the delivery's new roll, the same
        roll a walk-in that day sees, and its head says NEW STOCK TODAY; with the gun shop OPEN while he rests, the open shelf turns too
     P4 HIS MAP AFTER A REST IN A TOWN (the demo): he walks into a town the day before its delivery and is still there on the day; when he
        leaves, his map keeps the day he left (the map's loopClose), so the plate does not call the stock he stood beside NEW STOCK; three
        days on it is news again
     P3 nothing threw
   PLANT (--plant): agree() made a no-op turns D1 and D6 red; the town's rest without the clock's check turns P2 red.
   node gates/one_battery_gate.js [--plant]      About 3 minutes. */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.dirname(__dirname);
const { chromium } = (function () { try { return require('/opt/node22/lib/node_modules/playwright'); } catch (e) { return require('playwright'); } })();
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x ? '  [' + String(x).slice(0, 420) + ']' : '')); return g; };
const PLANT = process.argv.includes('--plant');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const MWSRC = read('engine/bohemia_money_words.js');
function loadMW(src) { const box = {}; const m = { exports: {} }; new Function('module', 'require', 'window', 'globalThis', src)(m, require, undefined, box); return m.exports; }
const MW = loadMW(MWSRC);
const MWP = loadMW(MWSRC.replace('function agree(t, o) {', 'function agree(t, o) { return String(t == null ? "" : t);'));
const HELD = 2;   /* 11 -> 7 (12/4): PLUMBER 9 loaded the economy's modules by src, their pasted copies in the city page went; 7 -> 2 (ECONOMY NINE 12/6): the feed stream, owing and own power ask bat(); the two left count buildings in prose (power build say(), the city's prodLine), WORDS' */   /* D3: the hand-made singulars outside the module (12/4): may only go down */

/* ---------------- THE RULE ---------------- */
function d1(M) {
  const b = [M.bat(1), M.bat(0), M.bat(2), M.bat(1.5), M.bat(1, 'one'), M.bat(3, 'one'), M.bat(1, 'a'), M.bat(1, 'caps'), M.bat(12, 'caps'), M.bat(1, 'signed'), M.bat(-3, 'signed caps')];
  const want = ['1 battery', '0 batteries', '2 batteries', '1.5 batteries', 'one battery', '3 batteries', 'a battery', '1 BATTERY', '12 BATTERIES', '+1 battery', '-3 BATTERIES'];
  const a = [M.agree("it's {price} batteries a trip", { price: 1 }), M.agree('{n} BATTERIES', { n: 1 }), M.agree('{n} battery', { n: 4 }), M.agree('{x} batteries', {})];
  const aw = ["it's {price} battery a trip", '{n} BATTERY', '{n} batteries', '{x} batteries'];
  const f = [M.fill("Just you, so it's {price} batteries a trip.", { price: 1 }), M.fill('{pay} batteries, like we said. {who}', { pay: 30 }), M.fill('{a}', { a: 0 })];
  const fw = ["Just you, so it's 1 battery a trip.", '30 batteries, like we said. {who}', '0'];
  return { ok: b.join('|') === want.join('|') && a.join('|') === aw.join('|') && f.join('|') === fw.join('|'), got: b.concat(a, f).join(' | ') };
}
{
  const r = d1(MW);
  ok('D1 ONE IS SINGULAR: ' + r.got.slice(0, 260), r.ok, r.got);
}
const LIVE = ['slices/BOHEMIA_CITY_WORLD.html', 'slices/BOHEMIA_SETTLEMENT_SCREEN.html', 'slices/BOHEMIA_FIGHT.html', 'slices/BOHEMIA_ALPHA_0_9.html', 'slices/BOHEMIA_DEMO.html',
  'slices/BOHEMIA_ROSTER_SCREEN.html', 'slices/BOHEMIA_SPOILS_SCREEN.html', 'slices/BOHEMIA_STASH_SCREEN.html']
  .concat(fs.readdirSync(path.join(ROOT, 'slices')).filter(f => /^bohemia_.*\.js$/.test(f)).map(f => 'slices/' + f))
  .concat(fs.readdirSync(path.join(ROOT, 'engine')).filter(f => /\.js$/.test(f) && f !== 'bohemia_money_words.js').map(f => 'engine/' + f));
const GLUED = /(\+\s*['"]\s?(batteries|BATTERIES)\b)|([\w\])]\s*\+\s*['"]\s?(battery|BATTERY)\b)/;
const ONECASE = /[=!]==?\s*1\b|\b1\s*[=!]==?/;
const KEEPER = /One skull pays ' \+ BOARD_PAY_BY_SKULLS\[1\]/;   /* the keeper's list of three: the noun covers the list */
const MONEYWORD = /\b(battery|BATTERY)\b/;
{
  const bad = [], hand = [];
  LIVE.forEach(f => { if (!fs.existsSync(path.join(ROOT, f))) return; read(f).split('\n').forEach((L, i) => {
    if (/BohemiaMoneyWords/.test(L) && !GLUED.test(L.replace(/BohemiaMoneyWords\.[a-z]+\([^)]*\)/g, ''))) return;
    if (GLUED.test(L) && !ONECASE.test(L) && !KEEPER.test(L)) bad.push(f + ':' + (i + 1) + ' ' + L.trim().slice(0, 90));
    if (ONECASE.test(L) && MONEYWORD.test(L)) hand.push(f + ':' + (i + 1));   /* says the one case by hand */
  }); });
  ok('D2 NO HAND-GLUED MONEY: ' + LIVE.length + ' live files, ' + bad.length + ' lines glue a value to the money with no singular', !bad.length, bad.slice(0, 4).join(' || '));
  ok('D3 THE HAND-MADE SINGULARS ONLY GO DOWN: ' + hand.length + ' (held ' + HELD + ': the engine\'s prose singulars and what is left of their copies in the city page)' + (hand.length < HELD ? ' -- LOWER HELD to ' + hand.length : ''),
     hand.length <= HELD, hand.join(', '));
}
{
  const OLD = /function fill\(t, [oc]\) \{ return String\(t/;
  const four = { 'slices/bohemia_bosses.js': 'root.BohemiaMoneyWords.fill(t, o)',
                 'slices/bohemia_ui_materials.js': 'window.BohemiaMoneyWords.fill(t, o)', 'slices/bohemia_rain_raft.js': 'root.BohemiaMoneyWords.fill(t, c)',
                 'slices/bohemia_crew_camp.js': 'root.BohemiaMoneyWords.fill(t, o)',
                 'engine/bohemia_camp.js': 'M ? M.fill(t, o) : t' };   /* the camp moments' copy went with STAFF 5 12/4 (the camp book fills its own words); the camp book's own fill is the one from ECONOMY NINE 12/6 */
  const miss = Object.keys(four).filter(f => { const s = read(f); return OLD.test(s) || s.indexOf(four[f]) < 0; });
  fs.readdirSync(path.join(ROOT, 'slices')).filter(f => /^bohemia_.*\.js$/.test(f) && !four['slices/' + f] && /function fill\(t, o\) \{ return String\(t \|\| ''\)\.replace/.test(read('slices/' + f))).forEach(f => miss.push('slices/' + f + ' (a copy of the old body)'));
  ok('D4 ONE LINE FILLER: the boss, ui-materials, raft, crew-camp and camp-book fillers call the one (' + (Object.keys(four).length - Object.keys(four).filter(f => miss.indexOf(f) >= 0).length) + ' of ' + Object.keys(four).length + '), the old body nowhere', !miss.length, miss.join(', '));
}
{
  const callers = fs.readdirSync(path.join(ROOT, 'slices')).filter(f => /^bohemia_.*\.js$/.test(f) && /BohemiaMoneyWords\./.test(read('slices/' + f)))
    .concat(fs.readdirSync(path.join(ROOT, 'engine')).filter(f => /\.js$/.test(f) && f !== 'bohemia_money_words.js' && /BohemiaMoneyWords\b/.test(read('engine/' + f))).map(f => '../engine/' + f));   /* ECONOMY NINE 12/6: an engine book that fills through it (the camp's words) */
  const pages = ['BOHEMIA_CITY_WORLD', 'BOHEMIA_SETTLEMENT_SCREEN', 'BOHEMIA_FIGHT', 'BOHEMIA_ALPHA_0_9', 'BOHEMIA_DEMO', 'BOHEMIA_ROSTER_SCREEN', 'BOHEMIA_SPOILS_SCREEN', 'BOHEMIA_STASH_SCREEN', 'BOHEMIA_OVER_THE_RIDGE_10_18_26'];
  const bad = [];
  pages.forEach(p => { const f = 'slices/' + p + '.html'; if (!fs.existsSync(path.join(ROOT, f))) return; const s = read(f);
    const at = s.indexOf('<script src="../engine/bohemia_money_words.js"></script>');
    const needs = callers.filter(c => s.indexOf('<script src="' + c + '"') >= 0);
    const inline = /BohemiaMoneyWords\./.test(s.replace(/<script src="[^"]*"><\/script>/g, ''));
    if (!needs.length && !inline) return;
    if (at < 0) { bad.push(p + ': not loaded (' + needs.join(', ') + (inline ? ', its own code' : '') + ')'); return; }
    needs.forEach(c => { if (s.indexOf('<script src="' + c + '"') < at) bad.push(p + ': ' + c + ' before it'); });
    const firstInline = s.search(/<script>/); if (inline && firstInline >= 0 && firstInline < at && /BohemiaMoneyWords\./.test(s.slice(firstInline, at))) bad.push(p + ': a script block before it calls it');
  });
  ok('D5 EVERY PAGE LOADS IT BEFORE IT IS ASKED (' + callers.length + ' modules call it: ' + callers.join(', ') + ')', !bad.length, bad.join('; '));
}
function d6(M) {
  const hits = [], bad = [];
  (function walk(d) { fs.readdirSync(path.join(ROOT, d)).forEach(n => { const p = d + '/' + n, st = fs.statSync(path.join(ROOT, p));
    if (st.isDirectory()) return walk(p); if (!/\.json$/.test(n) || st.size > 4e6) return;
    const s = fs.readFileSync(path.join(ROOT, p), 'utf8'), re = /"([^"\\]*(?:\\.[^"\\]*)*\{(\w+)\}\s+(?:batteries|battery|BATTERIES|BATTERY)\b[^"\\]*(?:\\.[^"\\]*)*)"/g; let m;
    while ((m = re.exec(s))) { const o = {}; o[m[2]] = 1; const out = M.fill(m[1], o); hits.push(p); if (/\b1 (batteries|BATTERIES)\b/.test(out)) bad.push(p + ': ' + out.slice(0, 80)); } }); })('records/target');
  return { hits, bad };
}
{
  const r = d6(MW);
  ok('D6 THE DATA\'S LINES: ' + r.hits.length + ' templates with a counted battery in ' + new Set(r.hits).size + ' data files, each filled with 1 says "1 battery"', r.hits.length >= 5 && !r.bad.length, r.bad.slice(0, 3).join(' || '));
}

/* ---------------- THE REAL PAGES ---------------- */
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.webp': 'image/webp', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.mp3': 'audio/mpeg', '.jpg': 'image/jpeg' };
function serve(plant) {
  const srv = http.createServer((rq, rs) => { const u = decodeURIComponent(rq.url.split('?')[0]); const f = path.join(ROOT, u.replace(/^\/+/, ''));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; return rs.end(); }
    rs.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream');
    if (plant && plant[u]) { let t = fs.readFileSync(f, 'utf8'); plant[u].forEach(([a, b]) => { if (t.indexOf(a) < 0) console.log('  (plant did not find: ' + a.slice(0, 60) + ')'); t = t.split(a).join(b); }); return rs.end(t); }
    fs.createReadStream(f).pipe(rs); });
  return new Promise(r => srv.listen(0, '127.0.0.1', () => r(srv)));
}
const SP = require(path.join(ROOT, 'engine/bohemia_stall_prices.js'));
const F = JSON.parse(read('records/target/bb/stall_prices.json'));
async function town(b, plant) {
  const srv = await serve(plant), port = srv.address().port;
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true }), p = await ctx.newPage(), errs = [];
  p.on('pageerror', e => errs.push(e.message));
  const out = {};
  try {
    await p.goto('http://127.0.0.1:' + port + '/slices/BOHEMIA_SETTLEMENT_SCREEN.html', { waitUntil: 'load' });
    await p.waitForFunction(() => window.BohemiaSettlement && BohemiaSettlement.ready(), null, { timeout: 30000 });
    const READ = () => { const S = BohemiaSettlement.state, h = document.getElementById('newstock');
      return { open: S.open, day: S.mapDay, items: (S.stock.smith || []).filter(it => !it.yours).map(it => it.id).join(','), head: h ? h.textContent : null,
               drawn: [].map.call(document.querySelectorAll('#shelfgrid .slot'), t => t.dataset.id || '').filter(Boolean).sort().join(',') }; };
    const tapShop = async k => { const hx = await p.evaluate(k => BohemiaSettlement.where(k), k); if (!hx) return false;
      for (let t = 0; t < 3; t++) { await p.touchscreen.tap(hx.x, hx.y); await p.waitForTimeout(800); if (await p.evaluate(k => BohemiaSettlement.state.open === k, k)) return true; } return false; };
    const shut = async () => p.evaluate(() => { const c = document.getElementById('close'); if (BohemiaSettlement.state.open && c) c.click(); });
    const openAt = async (name, day) => { await shut(); await p.evaluate(a => BohemiaSettlement.open({ place: { name: a.name, tier: 'town' }, traits: [], day: a.day, min: 600, batteries: 3000 }), { name, day }); await p.waitForTimeout(600); };
    const rest = async (name, day) => { await p.evaluate(a => window.postMessage({ type: 'BOHEMIA_CAMP_TIME', town: a.name, day: a.day, min: 600, hours: 24, night: false }, '*'), { name, day }); await p.waitForTimeout(700); };
    const n = ['MOB', 'CHURCH', 'REDS', 'BLUE DIAMOND'].find(x => !SP.shopClock(F, x, 4).today) || 'MOB', dIn = SP.shopClock(F, n, 4).next, dBefore = dIn - 1;
    out.n = n; out.dIn = dIn;
    /* (a) the shop shut while he rests, then opened */
    await openAt(n, dBefore); out.tapA = await tapShop('smith'); out.before = await p.evaluate(READ);
    await shut(); await rest(n, dIn); out.tapB = await tapShop('smith'); out.rested = await p.evaluate(READ);
    /* (b) the shop OPEN while he rests */
    await openAt(n, dBefore); out.tapC = await tapShop('smith'); await rest(n, dIn); out.restedOpen = await p.evaluate(READ);
    /* the walk-in on the delivery day */
    await openAt(n, dIn); out.tapD = await tapShop('smith'); out.walk = await p.evaluate(READ);
  } catch (e) { out.err = e && e.message; }
  await ctx.close(); srv.close(); return { out, errs: errs.filter(e => !/ResizeObserver/.test(e)) };
}
function judgeTown(o) {
  return !!(o.tapA && o.tapB && o.tapC && o.tapD && o.before && o.walk && o.before.items && o.walk.items && o.before.items !== o.walk.items &&
    o.rested.items === o.walk.items && /TODAY/.test(o.rested.head) && o.restedOpen.open === 'smith' && o.restedOpen.items === o.walk.items &&
    o.restedOpen.drawn === o.walk.drawn && /TODAY/.test(o.restedOpen.head) && /TOMORROW/.test(o.before.head));
}
(async () => {
  console.log('THE ONE BATTERY, AND THE SHELF FOLLOWS THE CLOCK (rows 838, rule 504(a), rule 495)');
  const b = await chromium.launch(), errs = [];
  const T = await town(b, null); errs.push(...T.errs); const o = T.out;
  ok('P2 THE SHELF FOLLOWS THE CLOCK (' + o.n + '\'s gun shop, day ' + (o.dIn - 1) + ' then rested into ' + o.dIn + '): before "' + (o.before || {}).head + '"; rested, shut: "' + (o.rested || {}).head + '" the delivery\'s roll ' + (o.rested && o.walk && o.rested.items === o.walk.items) +
     '; rested with the shop open: ' + (o.restedOpen && o.walk && o.restedOpen.drawn === o.walk.drawn) + '; the old roll gone ' + (o.before && o.walk && o.before.items !== o.walk.items), judgeTown(o), o.err || JSON.stringify({ b: o.before, r: o.rested, ro: o.restedOpen, w: o.walk }).slice(0, 400));
  /* P1 the boatman on the demo, the Lone Wolf */
  let p1 = null, p4 = null;
  try {
    const Dr = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
    const d = await Dr.open({ profile: 'phone_portrait', fog: false, keepCards: true, engage: true,
      arm: "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = 'wolf'; localStorage.setItem('bohemia.start', JSON.stringify(s)); localStorage.setItem('bohemia.world.next.v1', 'K7QM9X'); } catch (e) {}" });
    const fr = d.fr, P = d.page; P.on('pageerror', e => errs.push(String(e).slice(0, 200)));
    await fr.waitForFunction(() => window.LOOP && LOOP.start && typeof crewCount === 'function' && window.BohemiaRainRaft && BohemiaRainRaft.data && window.BohemiaRoadEvents && window.BohemiaMoneyWords, null, { timeout: 300000 });
    await P.waitForTimeout(2500);
    p1 = await fr.evaluate(() => {
      const RR = BohemiaRainRaft, out = { men: crewCount(), origin: LOOP.start.origin, lines: [] };
      try { loopSettleBats(Math.max(loopBats(), 400), 'the gate'); } catch (e) {}
      const docks = RR.stops().filter(s => s.kind === 'boat');
      for (let r = 0; r < 2; r++) docks.forEach(s => { RR.rides = r; if (!RR.offer(s.id)) return; const el = document.getElementById('roadcard'); const t = el ? el.textContent : '';
        out.lines.push({ dock: s.name, first: (RR.offered.dests[0] || {}).price, text: t.slice(0, 400) }); try { BohemiaRoadEvents.close(); } catch (e) {} });
      RR.rides = 0; return out; });
    /* P4 his map after a rest in a town across its delivery: walked in the day before, still there on the day, then out */
    p4 = await fr.evaluate(async () => {
      const A = ctBases(), F = TOWN_CLOCK.data, C = BohemiaTownClock, d0 = loopDay();
      const nm = Object.keys(A).find(n => n !== 'Custom' && C.next(F, 'stock', n, d0) - d0 >= 1); if (!nm) return { none: true };
      const b = A[nm], dIn = C.next(F, 'stock', nm, d0); try { loopClose(); } catch (e) {}
      loopOpenTown({ name: nm, x: b.x | 0, y: b.y | 0, tier: mapTierOf(nm) }); await new Promise(r => setTimeout(r, 1500));
      const inAt = (BohemiaHisMap.state().visited[nm] || {}).day;
      DAY.day = dIn; const whileIn = townNewSince(nm); loopClose(); const out = { nm, d0, dIn, inAt, outAt: (BohemiaHisMap.state().visited[nm] || {}).day, whileIn, after: townNewSince(nm), plate: townPlateText(nm) };
      DAY.day = dIn + 3; out.later = townNewSince(nm); DAY.day = d0; return out; });
  } catch (e) { p1 = p1 || {}; p1.err = String(e && e.message || e).slice(0, 300); }
  const fare = ((p1 && p1.lines) || []).filter(l => /a trip/.test(l.text));
  const good = fare.filter(l => /Just you, so it's (one battery|\d+ batteries) a trip/.test(l.text) && !/\b1 batteries\b|\b1 of you\b/.test(l.text) &&
    (l.first === 1 ? /it's one battery a trip/.test(l.text) : new RegExp("it's " + l.first + " batteries a trip").test(l.text)));   /* WORLD 22's words: 'one battery' (bat(p, 'one')) */
  ok('P1 THE BOATMAN (the demo, upright, ' + ((p1 && p1.origin) || '?') + ', ' + ((p1 && p1.men) || '?') + ' man): ' + fare.length + ' fare lines heard at ' + new Set(fare.map(l => l.dock)).size + ' docks, ' + good.length + ' say it right' +
     (fare[0] ? ': "' + (fare[0].text.match(/Just you[^.]*\.|\d+ of you[^.]*\./) || [''])[0] + '"' : ''),
     !!p1 && p1.men === 1 && fare.length >= 1 && good.length === fare.length && fare.some(l => l.first === 1), (p1 && p1.err) || JSON.stringify(fare.slice(0, 2)));
  ok('P4 HIS MAP AFTER A REST IN A TOWN (' + ((p4 && p4.nm) || '?') + ', in on day ' + ((p4 && p4.inAt) != null ? p4.inAt : '?') + ', its stock came on day ' + ((p4 && p4.dIn) || '?') + ' while he stood there, out that day): the visit kept as day ' +
     ((p4 && p4.outAt) != null ? p4.outAt : '?') + ', the plate "' + ((p4 && p4.plate) || '') + '" (no NEW STOCK); three days on it is news again (' + ((p4 && p4.later) || []).join(',') + ')',
     !!p4 && !p4.none && p4.inAt === p4.d0 && p4.outAt === p4.dIn && p4.after.indexOf('stock') < 0 && !/STOCK/.test(p4.plate) && p4.later.indexOf('stock') >= 0, JSON.stringify(p4));
  ok('P3 nothing threw', !errs.length, errs.slice(0, 3).join(' | '));
  if (PLANT) {
    const r1 = d1(MWP), r6 = d6(MWP);
    const TP = await town(b, { '/slices/BOHEMIA_SETTLEMENT_SCREEN.html': [['  try{ if(shelfOnTheClock() && SHOP_KEYS[S.open]) openB(S.open); }catch(e){}', ''], ['  shelfOnTheClock();   /* a delivery that came', '  /* a delivery that came']] });
    ok('PLANT agree() a no-op turns D1 red (' + !r1.ok + ') and D6 red (' + r6.bad.length + ' lines say "1 batteries"); the rest without the clock\'s check turns P2 red (' + !judgeTown(TP.out) + ')',
       !r1.ok && r6.bad.length > 0 && !judgeTown(TP.out));
  }
  await b.close();
  console.log('THE ONE BATTERY: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
