#!/usr/bin/env node
/* ============================================================================
   GATE: THE COMPANY BOOK (SMALL ONE, 12/12/26; VAMILY rule 619 (a) to (g); Paolo: 'if I dismiss someone who's been with my group a
   long time, do I have to pay compensation like Battle Brothers?' and 'the most token efficient friendly things that don't require a
   lot but would drastically improve the game... simple but I want it to feel so good: economic apocalypse, realistic and morbid').
   One file, a leg a job (the suite runs each with --only):
     A  THE PAYOFF: DISMISS offers Battle Brothers' compensation, a battery a day served (112 days, 112); PAY takes it from the purse
        (refused when it cannot cover it); NOTHING is free and every man left loses mood with the reason said; on the real crew screen
     B  THE DEAD GET ONE LINE: a dead man is written in the book once; the man who served beside him longest says one plain line with
        his name and his days; the shell posts it on the phone's feed when the fight ends
     C  WHAT HE COST: his bill is his hire, his pay and his food against his share of every job paid on a day he fought
     D  THE DEAD ARE COUNTED: THE DEAD: N under the company (nothing while nobody died); a tap lists names, days and bills, inside the glass
     E  THE KILL TALLY: his sheet's line carries his kills AND his fights
     F  NICKNAMES EARNED: the four feats (a boss, ten with one kind, struck down to one and lived, a hundred days), the first earned kept
        for life, in his name on the crew screen; the feats and words a data file a modder edits
     G  THE UNPAID WALK: the night's short bill counts, the first warns, the second in a row walks the least loyal man (never YOU) by
        the hire lock's one write (dismissed, why deserted: rule 295's lock never brings him back), his line on the phone
     T  THE NUMBERS ARE THE TABLE: the module's copies equal ours.json the_company_book and records/target/bb/company_book.json, and
        every number is a row in TUNING's one numbers table (small.<name>)
   --plant: each leg A to G re-run on a planted defect in the module (no payoff, no line, a bill without the hire, no dead list, a kill
   line without fights, no nickname, nobody walks): each must go red.
   Run: node gates/the_company_book_gate.js [--only a,b,...] [--plant] [--fast]   (--fast skips the browser; about 40 s with it)
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), http = require('http');
const ROOT = path.join(__dirname, '..');
const arg = k => { const i = process.argv.indexOf(k); return i >= 0 ? process.argv[i + 1] : null; };
const ONLY = (arg('--only') || 'a,b,c,d,e,f,g,t').toLowerCase().split(',');
const PLANT = process.argv.indexOf('--plant') >= 0, FAST = process.argv.indexOf('--fast') >= 0;
const has = k => ONLY.indexOf(k) >= 0;
let pass = 0, fail = 0;
const ok = (c, name, msg) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + name + (msg ? '  [' + msg + ']' : '')); return !!c; };
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const BOOK = rd('engine/bohemia_company_book.js'), TALLY = rd('engine/bohemia_kill_tally.js'), MOOD = rd('engine/bohemia_mood.js'), LOCK = rd('engine/bohemia_hire_lock.js');

/* a fresh world: the modules in one context with their own storage */
function world(src, extra) {
  const store = {}, ctx = { console, Math, JSON, Object, Array, String, Number, Date, isFinite, parseInt, parseFloat, setTimeout, clearTimeout };
  ctx.window = ctx; ctx.localStorage = { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } };
  ctx.addEventListener = () => {};
  vm.createContext(ctx);
  vm.runInContext(MOOD, ctx); vm.runInContext(TALLY, ctx); vm.runInContext(LOCK, ctx);
  vm.runInContext((src || {}).book || BOOK, ctx);
  if (extra) Object.assign(ctx, extra);
  ctx.store = store; return ctx;
}
const MOODT = JSON.parse(rd('records/target/bb/ours.json')).morale_moves.value;

/* ---------- the legs, each on a world, true when green ---------- */
function legA(W, quiet) {
  const B = W.BohemiaBook; W.store['bohemia.hired.v1'] = JSON.stringify([{ name: 'RAFA REYES', day: 1, paid: 40 }]);
  const d = B.days('RAFA REYES', false, 113), p = B.payoff(d), p1 = B.payoff(1), p0 = B.payoff(0);
  return (quiet ? x => x : ok)(d === 112 && p === 112 && p1 === 1 && p0 >= 1, 'A THE PAYOFF: a battery a day he served (Battle Brothers\' 10 crowns a day)', '112 days -> ' + p + ', one day -> ' + p1 + ', never under ' + p0);
}
function legB(W, quiet) {
  const B = W.BohemiaBook; W.store['bohemia.hired.v1'] = JSON.stringify([{ name: 'RAFA REYES', day: 1 }, { name: 'TITO', day: 50 }, { name: 'NENO', day: 9 }]);
  const rec = B.died({ name: 'RAFA REYES' }, { day: 113 }), again = B.died({ name: 'RAFA REYES' }, { day: 140 }), sp = B.speaker([{ name: 'TITO' }, { name: 'NENO' }, { name: 'RAFA REYES', dead: true }, { main: true, name: 'YOU' }], rec);
  const ln = B.deadLine(rec, 'x'), lines = new Set(); for (let i = 0; i < 40; i++) lines.add(B.deadLine(rec, i));
  const g = !!rec && again === rec || (again && again.day === 113);
  const good = g && B.dead().length === 1 && rec.days === 112 && sp && sp.name === 'NENO' && /^Rafa\. 112 days with us\. /.test(ln) && ln.length <= 120 && lines.size >= 3 && !/\{/.test([...lines].join(''));
  return (quiet ? x => x : ok)(good, 'B THE DEAD GET ONE LINE: written once, the longest-serving man alive says it, his name and his days, several lines', JSON.stringify(ln) + ' by ' + (sp && sp.name) + ', ' + lines.size + ' lines');
}
function legC(W, quiet) {
  const B = W.BohemiaBook; W.store['bohemia.hired.v1'] = JSON.stringify([{ name: 'RAFA REYES', day: 1, paid: 40 }]);
  B.night({ men: [{ name: 'YOU', main: true }, { name: 'RAFA REYES', wage: 3 }, { name: 'TITO', wage: 0 }], food: 6, share: 1, short: false, day: 2 });
  B.night({ men: [{ name: 'YOU', main: true }, { name: 'RAFA REYES', wage: 3 }, { name: 'TITO', wage: 0 }], food: 6, share: 0.5, short: true, day: 3 });
  B.fought(3, [{ name: 'RAFA REYES' }, { name: 'TITO' }, { main: true, name: 'YOU' }]);
  const purse = { entries: [{ amount: 90, currency: 'electricity', kind: 'source', ref: 'contract:j1:0', reason: 'contract: the pump', day: 3 }, { amount: 50, currency: 'electricity', kind: 'source', ref: 'contract:j2:1', reason: 'contract: x', day: 7 }, { amount: 30, currency: 'electricity', kind: 'source', ref: 'start:x', reason: 'the crew starts', day: 3 }] };
  const b = B.bill('RAFA REYES', false, { today: 10, purse });
  return (quiet ? x => x : ok)(b.hire === 40 && b.wages === 5 && b.fed === 3 && b.cost === 48 && b.earned === 30 && b.days === 9, 'C WHAT HE COST: hired, paid and fed against his share of the jobs paid on a day he fought', JSON.stringify(b));
}
function legD(W, quiet) {
  const B = W.BohemiaBook; B.died({ name: 'A ONE' }, { day: 4 }); B.died({ name: 'B TWO' }, { day: 9 }); B.died({ main: true, name: 'YOU' }, { day: 9 });
  const L = B.dead(), src = rd('slices/BOHEMIA_ROSTER_SCREEN.html');
  const wires = /id="deadrow"/.test(src) && /function drawDead\(\)/.test(src) && /BohemiaBook\.deadCard\(document, L/.test(src) && /drawDead\(\);\s*\n\s*drawCard\(\);/.test(src);
  return (quiet ? x => x : ok)(L.length === 2 && L[0].name === 'A ONE' && wires && typeof B.deadCard === 'function', 'D THE DEAD ARE COUNTED: the dead kept in order (never YOU), the crew screen draws THE DEAD: N and its card', L.length + ' dead, wires ' + wires);
}
function legE(W, quiet) {
  const K = W.BohemiaKillTally; let t = K.add(null, { kills: 3, best: { name: 'THUG', xp: 150 } }); t = K.add(t, { kills: 0 }); const z = K.add(null, { kills: 0 });
  const a = K.line(t), b = K.line(z), c = K.line(null), wired = /BohemiaKillTally\.line\(tt0\)/.test(rd('slices/BOHEMIA_ROSTER_SCREEN.html'));
  return (quiet ? x => x : ok)(a === '3 KILLS IN 2 FIGHTS, BEST: A THUG' && b === '0 KILLS IN 1 FIGHT' && c === 'NO KILLS YET' && wired, 'E THE KILL TALLY: his sheet says his kills and his fights (the crew card and the phone read the one line)', [a, b, c].join(' | '));
}
function legF(W, quiet) {
  const B = W.BohemiaBook, T = B.table(); W.store['bohemia.hired.v1'] = JSON.stringify([{ name: 'TITO', day: 1 }, { name: 'RAFA REYES', day: 1 }, { name: 'NENO', day: 1 }, { name: 'LALO', day: 1 }]);
  B.feat('TITO', false, { down: true, kills: 0 }, 'mace');
  for (let i = 0; i < T.nick_kills_one_kind - 1; i++) B.feat('RAFA REYES', false, { kills: 1 }, 'cleaver');
  const before = B.nick('RAFA REYES', false, 20); B.feat('RAFA REYES', false, { kills: 1 }, 'cleaver');
  B.feat('NENO', false, { kills: 1, best: { name: 'THE FOREMAN', boss: true } }, 'sword');
  const n1 = B.nick('TITO', false, 20), n2 = B.nick('RAFA REYES', false, 20), n3 = B.nick('NENO', false, 20), n4 = B.nick('LALO', false, 50), n5 = B.nick('LALO', false, 101);
  B.feat('TITO', false, { kills: 1, best: { name: 'X', boss: true } }, 'mace'); const kept = B.nick('TITO', false, 200), you = B.nick('YOU', true, 500);
  const F = B.words().feats, src = rd('slices/BOHEMIA_ROSTER_SCREEN.html');
  const good = before === null && F.find(f => f.id === 'one_hp').nicks.indexOf(n1) >= 0 && n2 === 'CLEAVER' && F.find(f => f.id === 'boss').nicks.indexOf(n3) >= 0 && n4 === null && F.find(f => f.id === 'hundred').nicks.indexOf(n5) >= 0
    && kept === n1 && you === null && B.named('RAFA REYES', 'CLEAVER') === 'RAFA "CLEAVER" REYES' && /BohemiaBook\.named\(m\.name, nk\)/.test(src) && /BohemiaBook\.feat\(m\.name/.test(src);
  return (quiet ? x => x : ok)(good, 'F NICKNAMES EARNED: a boss, ten with one kind, struck down and lived, a hundred days; the first kept for life; never YOU; in his name', [n1, n2, n3, n4, n5, kept].join(' | '));
}
function legG(W, quiet) {
  const B = W.BohemiaBook, M = W.BohemiaMood; M.setTable({ mood: MOODT.mood });
  W.store['bohemia.hired.v1'] = JSON.stringify([{ name: 'OLD HAND', day: 1 }, { name: 'NEW GUY', day: 30 }, { name: 'SAD SACK', day: 20 }]);
  const men = [{ name: 'YOU', main: true }, { name: 'OLD HAND', hired: true }, { name: 'NEW GUY', hired: true }, { name: 'SAD SACK', hired: true }];
  M.hit([{ name: 'SAD SACK' }], -20, 'test', 1);
  const n0 = B.night({ men, food: 6, share: 1, short: false, day: 31 }), n1 = B.night({ men, food: 6, share: 0.2, short: true, day: 32 }), n2 = B.night({ men, food: 6, share: 0, short: true, day: 33 });
  const who = B.leastLoyal(men, M.of), tie = B.leastLoyal([{ name: 'YOU', main: true }, { name: 'OLD HAND' }, { name: 'NEW GUY' }], () => 50), alone = B.leastLoyal([{ name: 'YOU', main: true }], M.of);
  W.BohemiaHireLock.dismiss({ name: who.name, hired: true, day: 33 }, 'deserted'); B.deserted(who.name, 33);
  const walked = JSON.parse(W.store['bohemia.walked.v1'] || '[]'), row = walked.find(x => x.name === who.name);
  const n3 = B.night({ men, food: 6, share: 0, short: true, day: 34 }), n4 = B.night({ men, food: 6, share: 1, short: false, day: 35 });
  const city = rd('slices/BOHEMIA_CITY_WORLD.html'), wires = /BKn\.night\(\{ men: menK\.map/.test(city) && /BohemiaHireLock\.dismiss\(rowK, 'deserted'\)/.test(city) && /FK\.push\(\{ who: '@' \+ BKn\.first\(whoK\.name\)/.test(city) && /billSpeaks\(rowK, dlK\)/.test(city) && /nK\.warn/.test(city);
  const good = !n0.warn && !n0.desert && n1.warn && !n1.desert && n2.desert && who.name === 'SAD SACK' && tie.name === 'NEW GUY' && alone === null && row && row.dismissed && row.why === 'deserted'
    && n3.unpaid === 1 && !n3.desert && n4.unpaid === 0 && wires && /^saw /.test(B.line('skipped_why', { first: 'Rafa' }));
  return (quiet ? x => x : ok)(good, 'G THE UNPAID WALK: the first short night warns, the second walks the lowest mood (the newest on a tie, never YOU) through the hire lock (dismissed, why deserted), the count starts again', 'walked ' + (who && who.name) + ', tie ' + (tie && tie.name) + ', wires ' + wires);
}
function legT() {
  const B = world().BohemiaBook, ours = JSON.parse(rd('records/target/bb/ours.json')).the_company_book, file = JSON.parse(rd('records/target/bb/company_book.json'));
  const same = JSON.stringify(B.TABLE) === JSON.stringify(ours && ours.value), sameW = JSON.stringify(B.WORDS.lines) === JSON.stringify(file.lines) && JSON.stringify(B.WORDS.feats) === JSON.stringify(file.feats);
  const draft = file.draft === true && /draft:true/.test(file._about);
  /* and every one of them a row in TUNING's one numbers table, as SMALL TWO's are (records/BOHEMIA_TUNING_NUMBERS_TABLE_DRAFT_9_28_26.json) */
  const tt = JSON.parse(rd('records/BOHEMIA_TUNING_NUMBERS_TABLE_DRAFT_9_28_26.json')), ids = tt.rows.map(r => r.id), missing = Object.keys(B.TABLE).filter(k => ids.indexOf('small.' + k) < 0);
  /* the dispatch's rules: NPCs may speak Spanglish, the player never does (no line is YOU's); no gore words */
  const all = JSON.stringify(file.lines), gore = /\b(blood|guts|brains|gore|entrails|decapitat)/i.test(all);
  return ok(same && sameW && draft && !gore && !missing.length && ours.source && /619/.test(ours.source), 'T THE NUMBERS ARE THE TABLE AND THE WORDS A FILE: the module\'s copies equal ours.json the_company_book and company_book.json (draft:true, no gore)', 'table ' + same + ', words ' + sameW + ', gore ' + gore + ', not in the tuning table ' + (missing.join(' ') || 'none'));
}
const LEGS = { a: legA, b: legB, c: legC, d: legD, e: legE, f: legF, g: legG };
/* the planted defects: one line of the module changed, the leg must go red */
const PLANTS = {
  a: { book: ["function payoff(d) { var t = table(); return Math.max(t.payoff_min | 0, Math.round((d | 0) * t.payoff_per_day)); }", 'function payoff(d) { return 0; }'] },
  b: { book: ['function deadLine(rec, sd) {', 'function deadLine(rec, sd) { return ""; '] },
  c: { book: ['cost: hire + wages + fed', 'cost: wages + fed'] },
  d: { book: ['function dead() { return get().dead.slice(); }', 'function dead() { return []; }'] },
  e: { tally: [" + (t.fights ? ' IN ' + t.fights + (t.fights === 1 ? ' FIGHT' : ' FIGHTS') : '');", ";"] },
  f: { book: ['if (r && r.nick && r.nick.word) return r.nick.word;', 'return null;'] },
  g: { book: ["desert: !!o.short && dn > 0 && s.unpaid >= dn", 'desert: false'] }
};
function planted(k) {
  const p = PLANTS[k], src = {}; let b = BOOK, t = TALLY;
  if (p.book) { if (b.indexOf(p.book[0]) < 0) return 'plant text missing'; b = b.split(p.book[0]).join(p.book[1]); }
  if (p.tally) { if (t.indexOf(p.tally[0]) < 0) return 'plant text missing'; t = t.split(p.tally[0]).join(p.tally[1]); }
  src.book = b;
  const W = world(src); if (p.tally) vm.runInContext(t, W);
  try { return LEGS[k](W, true) ? 'still green' : 'red'; } catch (e) { return 'red (threw)'; }
}

/* ---------- on the real crew screen (a browser, his phone upright) ---------- */
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.webp': 'image/webp', '.woff2': 'font/woff2', '.css': 'text/css', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
function serve() {
  const srv = http.createServer((rq, rs) => {
    const u = decodeURIComponent(rq.url.split('?')[0]), f = path.join(ROOT, u.replace(/^\/+/, ''));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; return rs.end(); }
    rs.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(rs);
  });
  return new Promise(r => srv.listen(0, '127.0.0.1', () => r(srv)));
}
async function browser() {
  const { chromium } = require('playwright');
  const srv = await serve(), port = srv.address().port, b = await chromium.launch(), errs = [];
  try {
    const pg = await b.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    pg.on('pageerror', e => errs.push(String(e.message || e)));
    await pg.addInitScript(() => {
      /* the map's purse, as the crew screen finds it up its windows: 150 batteries */
      window.__P = { bal: 150, log: [] };
      window.loopBats = () => window.__P.bal; window.purseGet = () => window.__P;
      window.BohemiaPurse = { debit: (p, cur, n, why) => { if (p.bal < n) return { applied: false }; p.bal -= n; p.log.push([cur, n, why]); return { applied: true }; } };
      try { localStorage.clear(); } catch (e) {}
    });
    await pg.goto('http://127.0.0.1:' + port + '/slices/BOHEMIA_ROSTER_SCREEN.html', { waitUntil: 'load' });
    await pg.waitForFunction(() => window.BohemiaRosterScreen && BohemiaRosterScreen.state.ready && window.BohemiaBook, null, { timeout: 30000 });
    await pg.evaluate(() => { BohemiaBook.setTable(BohemiaBook.TABLE); BohemiaRosterScreen.open({ day: 113 }); });
    await pg.waitForTimeout(300);
    /* A: the payoff, paid and refused and free */
    const A = await pg.evaluate(async () => {
      const S = BohemiaRosterScreen.state, R = {}, i = S.crew.findIndex(m => !m.main && !m.dead), m = S.crew[i], others = S.crew.filter(x => x !== m && !x.main).map(x => x.name);
      const tap = id => { const e = document.getElementById(id); if (e) e.click(); return !!e; };
      S.sel = i; S.ask = null; BohemiaRosterScreen.open({ day: 113, select: m.name });
      tap('dismiss'); const pb = document.getElementById('payoff'); R.label = pb ? pb.textContent : null; R.ask = (document.querySelector('.ask b') || {}).textContent || ''; R.said = document.getElementById('said').textContent;
      R.disabled = pb ? pb.disabled : null; const moodsBefore = others.map(n => BohemiaMood.of(n, false));
      tap('payoff'); R.paid = window.__P.bal; R.gone = !S.crew.some(x => x.name === m.name); R.d1 = window.__DISMISSED;
      R.moodSame = others.every((n, k) => BohemiaMood.of(n, false) === moodsBefore[k]);
      /* refused: the purse at 5 */
      window.__P.bal = 5; const j = S.crew.findIndex(x => !x.main && !x.dead), m2 = S.crew[j]; BohemiaRosterScreen.open({ day: 113, select: m2.name }); tap('dismiss');
      R.offWhenShort = document.getElementById('payoff') && document.getElementById('payoff').disabled; R.stillThere = S.crew.some(x => x.name === m2.name);
      /* nothing: everyone left drops, the reason said */
      const left = S.crew.filter(x => x !== m2 && !x.main && !x.dead).map(x => x.name), mb = left.map(n => BohemiaMood.of(n, false));
      tap('letgo'); R.cold = window.__DISMISSED; R.drop = left.map((n, k) => +(BohemiaMood.of(n, false) - mb[k]).toFixed(1)); R.why = BohemiaMood.why(left[0], false)[0];
      R.bal2 = window.__P.bal; return R;
    });
    ok(A.label === 'PAY 112 BATTERIES' && /112 DAYS WITH YOU/.test(A.ask) && /wage stops/i.test(A.said) && A.paid === 38 && A.gone && A.d1 && A.d1.paid === 112 && A.moodSame
      && A.offWhenShort === true && A.stillThere && A.cold && A.cold.cold && A.bal2 === 5 && A.drop.length > 0 && A.drop.every(x => x === -6) && A.why && /let go with nothing/.test(A.why.what),
      'A ON THE CREW SCREEN: PAY 112 BATTERIES takes 112 from the purse and nobody minds; short, it is off; NOTHING costs every man left 6 mood with the reason', JSON.stringify({ label: A.label, ask: A.ask, paid: A.paid, short: A.offWhenShort, drop: A.drop, why: A.why && A.why.what }));
    /* D and F: the dead line and its card; a nickname in his name */
    const D = await pg.evaluate(async () => {
      const S = BohemiaRosterScreen.state, R = {}; R.hiddenFirst = !document.getElementById('deadrow').classList.contains('on');
      const live = S.crew.filter(x => !x.main && !x.dead); BohemiaBook.died({ name: live[0].name }, { day: 100 });
      /* one dead in the climb file from before the book (an old save): the screen writes him in once */
      const cl = JSON.parse(localStorage.getItem('bohemia.climb.v1') || '{}'); [live[0], live[1]].forEach(m => { cl[m.name] = Object.assign({}, cl[m.name] || {}, { dead: true }); }); localStorage.setItem('bohemia.climb.v1', JSON.stringify(cl));
      BohemiaBook.feat(live[2].name, false, { down: true, kills: 0 }, null);
      BohemiaRosterScreen.open({ day: 113, select: live[2].name });
      const row = document.getElementById('deadrow'), b = document.getElementById('deadln'); R.on = row.classList.contains('on'); R.text = b.textContent;
      const r = b.getBoundingClientRect(); R.inGlass = r.top >= 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth && r.height >= 20;
      b.click(); await new Promise(f => setTimeout(f, 50)); const c = document.getElementById('bkb-card'); R.card = c ? c.textContent : null;
      if (c) { const q = c.getBoundingClientRect(); R.cardIn = q.top >= 0 && q.bottom <= innerHeight && q.left >= 0 && q.right <= innerWidth; R.cardPx = Math.min.apply(null, [...c.querySelectorAll('.bkb-n,.bkb-d')].map(e => parseFloat(getComputedStyle(e).fontSize))); }
      document.body.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); await new Promise(f => setTimeout(f, 30)); R.closed = !document.getElementById('bkb-card');
      R.nm = (document.querySelector('#card .nm') || {}).textContent || ''; R.nick = BohemiaBook.nick(live[2].name, false, 113); return R;
    });
    ok(D.hiddenFirst && D.on && D.text === 'THE DEAD: 2' && D.inGlass && D.card && /THE DEAD: 2/.test(D.card) && /COST \d+ \(HIRED \d+, PAID \d+, FED \d+\)\s+BROUGHT IN \d+/.test(D.card) && /DAYS?/.test(D.card) && D.cardIn && D.cardPx >= 10 && D.closed,
      'D ON THE CREW SCREEN: nothing while nobody died; THE DEAD: 2 inside his phone; a tap lists names, days and bills inside the glass; the next touch closes it', JSON.stringify({ text: D.text, card: (D.card || '').slice(0, 110), px: D.cardPx }));
    ok(D.nick && D.nm.indexOf('"' + D.nick + '"') >= 0, 'F ON THE CREW SCREEN: the nickname rides in his name', D.nm);
    ok(!errs.length, 'nothing thrown on the crew screen', errs.slice(0, 2).join(' | '));
  } finally { await b.close(); srv.close(); }
}

(async () => {
  console.log('=== THE COMPANY BOOK GATE (SMALL ONE, VAMILY rule 619) ===');
  ['a', 'b', 'c', 'd', 'e', 'f', 'g'].forEach(k => { if (has(k)) LEGS[k](world()); });
  if (has('t')) legT();
  if (PLANT) ['a', 'b', 'c', 'd', 'e', 'f', 'g'].forEach(k => { if (!has(k)) return; const v = planted(k); ok(v === 'red' || v === 'red (threw)', 'PLANT ' + k.toUpperCase() + ' a planted defect turns its leg red', v); });
  if (!FAST && (has('a') || has('d') || has('f'))) { try { await browser(); } catch (e) { ok(false, 'the crew screen in a browser', String(e && e.message || e).slice(0, 200)); } }
  console.log('=== THE COMPANY BOOK: ' + pass + ' passed, ' + fail + ' failed ===');
  process.exit(fail ? 1 : 0);
})();
