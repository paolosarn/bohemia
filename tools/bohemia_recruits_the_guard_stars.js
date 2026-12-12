#!/usr/bin/env node
/* ==========================================================================
   THE GUARD STARS, MEASURED  (RECRUITS ONE, 12/12/26; VAMILY rule 610)
   PAOLO: 'when I'm recruiting people, I wanna see like a 10 or 15% increase in people that have stars in their ranged defense and
   melee defense category, especially if they're gonna be the best recruit of the settlement.'
   Record: records/BOHEMIA_RECRUITS_ONE_THE_GUARD_STARS_12_12_26.md. The numbers: rules.json experience.talent_star_lean.

   Every door that deals a man his three stars, rolled over seeded men, and how often a man has a star in MELEE DEFENCE, in RANGED
   DEFENCE, and in either:
     crew     engine/bohemia_roster.js manOf (the crew's own men; the roster screen's hand-over)
     origin   engine/bohemia_origin_start.js roll (every origin's door block, the men it rolls stars for; the Lone Wolf's are his own)
     road     BohemiaRoster.talents (a man who joins on the road, slices/bohemia_road_events.js)
     mend     BohemiaRoster.talents (an old road man mended once, engine/bohemia_hire_lock.js)
     hall     THE REAL HALL (slices/BOHEMIA_SETTLEMENT_SCREEN.html in a browser, its own BohemiaSettlement.open and recruits()): every
              common man's roll; the hall's BEST man (its BEST order: rank, ceiling, place); the rare men (their stars are written
              in records/target/bb/rare_recruits.json, never rolled) apart
   Three ways to deal, each over the same seeds:
     fair     the one roll with no lean (every weight one, no second chance): Battle Brothers' own 'completely randomly assigned'
     table    rules.json talent_star_lean as it stands (what ships)
     before   (the hall only, --before) the old hall roll, read from the commit before this lane (git show), for the record
   node tools/bohemia_recruits_the_guard_stars.js [--n 1000] [--halls 3000] [--json out.json]
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.join(__dirname, '..');
const J = p => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
const STATS = ['hp', 'fatigue', 'resolve', 'initiative', 'melee_skill', 'ranged_skill', 'melee_defense', 'ranged_defense'];
const FAIR = { weights: {}, best: {} };

/* ---------------- the count ---------------- */
function tally(list) {
  const c = { n: list.length, melee_defense: 0, ranged_defense: 0, either: 0, three: 0, stat: {} };
  STATS.forEach(k => { c.stat[k] = 0; });
  list.forEach(st => {
    const ks = Object.keys(st || {}).filter(k => (st[k] | 0) > 0), a = ks.indexOf('melee_defense') >= 0, b = ks.indexOf('ranged_defense') >= 0;
    c.melee_defense += a; c.ranged_defense += b; c.either += (a || b); c.three += ks.length === 3 && new Set(ks).size === 3;
    ks.forEach(k => { c.stat[k]++; });
  });
  const pc = x => c.n ? Math.round(1000 * x / c.n) / 10 : null;
  return { n: c.n, melee_defense: pc(c.melee_defense), ranged_defense: pc(c.ranged_defense), either: pc(c.either), three: c.three,
    stat: Object.fromEntries(STATS.map(k => [k, pc(c.stat[k])])) };
}

/* ---------------- the engine's doors, in node ---------------- */
let ENG = null;
function engineLoad() {
  if (ENG) return ENG;
  const rules = J('records/target/bb/rules.json');
  const RO = require(path.join(ROOT, 'engine/bohemia_roster.js')).BohemiaRoster;
  const D = RO.data; D.xp = JSON.parse(JSON.stringify(rules.experience)); D.rules = rules; D.ours = J('records/target/bb/ours.json');
  D.backgrounds = J('records/target/bb/backgrounds.json'); D.armor = J('records/target/bb/armor.json'); D.weapons = J('records/target/bb/weapons.json');
  D.ceiling = J('records/target/bb/recruit_ceiling.json');
  const OS = require(path.join(ROOT, 'engine/bohemia_origin_start.js')).BohemiaOriginStart;
  const O = OS.data; O.origins = J('records/target/bb/origins.json'); O.bgs = D.backgrounds; O.xp = JSON.parse(JSON.stringify(rules.experience)); O.tiers = {};
  (J('records/target/bb/perks.json').rows || []).forEach(r => { O.tiers[r.id] = r.tier; }); O.crew = []; O.ready = true;
  const GB = require(path.join(ROOT, 'engine/bohemia_goodbros.js'));
  return (ENG = { RO, OS, GB, rules, table: rules.experience.talent_star_lean.value, gbBuilt: Object.assign({}, GB.STAR_LEAN) });
}
function engineLean(L) {
  const E = engineLoad();
  E.RO.data.xp.talent_star_lean = { value: L }; E.OS.data.xp.talent_star_lean = { value: L };
  Object.keys(E.GB.STAR_LEAN).forEach(k => { delete E.GB.STAR_LEAN[k]; }); Object.assign(E.GB.STAR_LEAN, (L && L.weights) || {});
}
function engineDoors(L, n) {
  const E = engineLoad(); engineLean(L);
  const BG = ['farmhand', 'messenger', 'butcher', 'brawler', 'thief', 'militia', 'sellsword', 'retired_soldier'];
  const crew = [], origin = [], road = [], mend = [];
  for (let i = 0; i < n; i++) crew.push(E.RO.manOf({ name: 'CREW ' + i, background: BG[i % BG.length] }, i).stars);
  const withDoor = E.OS.data.origins.origins.filter(o => o.door && Array.isArray(o.door.men));
  for (let s = 1; origin.length < n; s++) withDoor.forEach(o => { const men = E.OS.roll(o.id, Math.floor(E.RO.rngOf('origin seed ' + s + ':' + o.id)() * 4294967295)) || [];   /* a game's seed is any 32 bits (freshSeed) */
    men.forEach((m, i) => { const spec = o.door.men[i]; if (spec && !spec.stars && m && m.stars && origin.length < n) origin.push(m.stars); }); });
  for (let i = 0; i < n; i++) road.push(E.RO.talents(E.RO.rngOf('road:r' + i)));
  for (let i = 0; i < n; i++) mend.push(E.RO.talents(E.RO.rngOf('road-stars:h' + i + ':MAN ' + i)));
  engineLean(E.table);
  return { crew: tally(crew), origin: tally(origin), road: tally(road), mend: tally(mend) };
}
/* the one roll worked exactly (no sampling): the share of men a stat is starred in, for weights W, three picks of eight without
   putting back, each weighed */
function exactShare(W, k) {
  const w = s => (W && W[s] != null && W[s] >= 0 ? +W[s] : 1);
  let p = 0;
  const go = (pool, left, prob) => {
    if (!left) return;
    const t = pool.reduce((a, s) => a + w(s), 0);
    pool.forEach(s => { const q = prob * w(s) / t; if (s === k) p += q; else go(pool.filter(x => x !== s), left - 1, q); });
  };
  go(STATS.slice(), 3, 1);
  return Math.round(1e4 * p) / 100;
}

/* ---------------- the hall, on the real page ---------------- */
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.css': 'text/css' };
function server(over) {
  return http.createServer((rq, rs) => {
    const u = decodeURIComponent(rq.url.split('?')[0]);
    if (over && over[u] != null) { rs.setHeader('content-type', TYPE[path.extname(u)] || 'text/plain'); return rs.end(over[u]); }
    const f = path.join(ROOT, u.replace(/^\/+/, ''));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; return rs.end(); }
    rs.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(rs);
  });
}
const PLACES = [['BLUE DIAMOND', 'town'], ['NELLIS GATE', 'fortress'], ['DRY WELL', 'camp'], ['GOODSPRINGS', 'town'], ['PAHRUMP', 'fortress'], ['JEAN', 'camp']];
/* in the page: H halls (the six places in turn, a new roll of men each time), every man's stars as the page deals them */
function inPage(a) {
  const S = BohemiaSettlement, RO = BohemiaRoster, GB = BohemiaGoodBros, st = S.state;
  if (a.lean) { RO.data.xp.talent_star_lean = { value: a.lean }; if (GB.STAR_LEAN) { Object.keys(GB.STAR_LEAN).forEach(k => { delete GB.STAR_LEAN[k]; }); Object.assign(GB.STAR_LEAN, a.lean.weights || {}); } }
  const starsOf = tal => { const o = {}; (tal || []).forEach(x => { if (x && x.k && x.n > 0) o[x.k] = x.n; }); return o; };
  const out = { roll: [], best: [], rare: [], all: [], halls: 0, picks: 0, fell: [], notTop: [], notThree: [], rareBest: 0 };
  for (let h = 0; h < a.halls; h++) {
    const pl = a.places[h % a.places.length], day = 1 + Math.floor(h / a.places.length) * 2;
    S.open({ place: { name: pl[0], tier: pl[1] }, traits: [], day, batteries: 5000 });
    st.postKey = null; st.pickKey = null;   /* a fresh deal of this hall's roll under the lean handed in */
    const men = S.recruits(); if (!men.length) continue; out.halls++;
    const sc = men.map((r, i) => { const c = S.ceilingOf(r); return { r, i, v: c ? c.rank : -1, t: c ? c.value : -1, st: starsOf(S.talentsOf(r)) }; })
      .sort((x, y) => y.v - x.v || y.t - x.t || x.i - y.i);
    /* the roll as dealt, before the best man's second chance (his moved star put back), and every man as the hall shows him */
    const dealt = x => { if (!x.r.guard) return x.st; const o = Object.assign({}, x.st); delete o[x.r.guard.to]; o[x.r.guard.from] = x.r.guard.n; return o; };
    sc.forEach(x => { out.all.push(x.st); (x.r.rare ? out.rare : out.roll).push(dealt(x)); if (Object.keys(x.st).length !== 3) out.notThree.push(pl[0] + ' ' + day + ' ' + x.r.id); });
    out.best.push(sc[0].st); if (sc[0].r.rare) out.rareBest++;
    const g = sc.find(x => x.r.guard);
    if (g) { out.picks++; if (g !== sc[0]) out.notTop.push(pl[0] + ' ' + day + ' ' + g.r.id);
      if (g.t < g.r.guard.before - 1e-6) out.fell.push(pl[0] + ' ' + day + ' ' + g.t + ' < ' + g.r.guard.before); }
  }
  return { halls: out.halls, picks: out.picks, rareBest: out.rareBest, fell: out.fell, notTop: out.notTop, notThree: out.notThree, roll: out.roll, best: out.best, rare: out.rare, all: out.all };
}
async function hall(opts) {
  opts = opts || {};
  const over = Object.assign({}, opts.over || {});   /* a file served in place of the one on disk (a gate's plant) */
  if (opts.before) {   /* the old hall roll, from the commit before this lane: its page and its two engine files */
    const cp = require('child_process'), at = opts.before;
    for (const f of ['slices/BOHEMIA_SETTLEMENT_SCREEN.html', 'engine/bohemia_goodbros.js', 'engine/bohemia_roster.js'])
      over['/' + f] = cp.execFileSync('git', ['show', at + ':' + f], { cwd: ROOT, maxBuffer: 1 << 28 }).toString();
  }
  const srv = server(over); await new Promise(r => srv.listen(0, '127.0.0.1', r));
  let chromium; try { chromium = require('playwright').chromium; } catch (e) { chromium = require('/opt/node22/lib/node_modules/playwright').chromium; }
  const b = await chromium.launch(), errs = [];
  try {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    const p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message));
    await p.goto('http://127.0.0.1:' + srv.address().port + '/slices/BOHEMIA_SETTLEMENT_SCREEN.html', { waitUntil: 'load' });
    await p.waitForFunction(() => window.BohemiaSettlement && BohemiaSettlement.ready() && window.BohemiaRoster, null, { timeout: 30000 });
    await p.evaluate(() => { localStorage.clear(); BohemiaSettlement.open({ place: { name: 'BLUE DIAMOND', tier: 'town' }, traits: [], day: 1, batteries: 5000 }); BohemiaSettlement.recruits(); });
    await p.waitForFunction(() => BohemiaSettlement.ceilReady() && BohemiaSettlement.rareOn() && BohemiaRoster.data.xp, null, { timeout: 30000 });
    const table = await p.evaluate(() => { const v = BohemiaRoster.data.xp.talent_star_lean; return v ? v.value : null; });
    const runs = {};
    for (const [name, lean] of Object.entries(opts.leans || { table: null })) {
      const r = await p.evaluate(inPage, { halls: opts.halls || 3000, places: PLACES, lean: lean === 'table' ? table : lean });
      runs[name] = { halls: r.halls, picks: r.picks, rareBest: r.rareBest, fell: r.fell, notTop: r.notTop, notThree: r.notThree,
        roll: tally(r.roll), best: tally(r.best), rare: tally(r.rare), all: tally(r.all) };
    }
    /* THE LIST STILL PUTS THE BEST MAN ON TOP: the hall opened by a real tap, its first card the man the page ranks first, his stars on
       the card the stars the roll dealt him */
    let shown = null;
    if (opts.shown) {
      shown = [];
      for (let h = 0; h < opts.shown; h++) {
        const pl = PLACES[h % PLACES.length], day = (opts.startDay || 3) + h * 2;
        await p.evaluate(o => { const c = document.getElementById('close'); if (BohemiaSettlement.state.open && c) c.click();
          BohemiaSettlement.open({ place: { name: o.n, tier: o.t }, traits: [], day: o.d, batteries: 3000 }); }, { n: pl[0], t: pl[1], d: day });
        await p.waitForTimeout(300);
        const hx = await p.evaluate(() => BohemiaSettlement.where('hall'));
        if (hx) await p.touchscreen.tap(hx.x, hx.y);
        await p.waitForFunction(() => BohemiaSettlement.state.open === 'hall' && (BohemiaSettlement.recruits().length === 0 || document.querySelectorAll('#sheet.on .hire .hceil').length > 0), null, { timeout: 15000 }).catch(() => {});
        await p.waitForTimeout(120);
        shown.push(await p.evaluate(() => { const S = BohemiaSettlement, R = S.recruits();
          const sc = R.map((r, i) => { const c = S.ceilingOf(r); return { r, i, v: c ? c.rank : -1, t: c ? c.value : -1 }; }).sort((x, y) => y.v - x.v || y.t - x.t || x.i - y.i);
          const cards = [...document.querySelectorAll('#sheet.on .hire')], first = cards[0], top = sc[0] && sc[0].r;
          const want = top ? (S.talentsOf(top) || []).reduce((a, x) => a + (x.n | 0), 0) : 0;
          return { men: R.length, first: first ? first.dataset.id : null, top: top ? top.id : null, guard: !!(top && top.guard),
            marks: first ? first.querySelectorAll('.hstats .star, .bst-st .star, [data-stars] .star').length : 0, want,
            rows: first ? [...first.querySelectorAll('[data-stat][data-stars]')].reduce((a, e) => a + (+e.dataset.stars || 0), 0) : 0 }; }));
      }
    }
    return { runs, shown, errs, table };
  } finally { await b.close(); srv.close(); }
}

async function measure(opts) {
  opts = opts || {};
  const n = opts.n || 1000, E = engineLoad();
  const out = { n, table: E.table, exact: {}, engine: {} };
  out.exact.fair = { melee_defense: exactShare({}, 'melee_defense'), ranged_defense: exactShare({}, 'ranged_defense'), other: exactShare({}, 'hp') };
  out.exact.table = { melee_defense: exactShare(E.table.weights, 'melee_defense'), ranged_defense: exactShare(E.table.weights, 'ranged_defense'), other: exactShare(E.table.weights, 'hp') };
  out.engine.fair = engineDoors(FAIR, n); out.engine.table = engineDoors(E.table, n);
  if (opts.halls !== 0) {
    const h = await hall({ halls: opts.halls || 3000, leans: { fair: FAIR, table: 'table' }, shown: opts.shown || 0 });
    out.hall = h.runs; out.shown = h.shown; out.pageErrors = h.errs; out.pageTable = h.table;
    if (opts.before) { const hb = await hall({ halls: opts.halls || 3000, before: opts.before, leans: { before: null } }); out.hall.before = hb.runs.before; out.pageErrors = out.pageErrors.concat(hb.errs); }
  }
  return out;
}
function rel(a, b) { return a == null || !b ? null : Math.round(1000 * (a / b - 1)) / 10; }
function table(r) {
  const L = [], row = (door, f, t) => L.push(('  ' + door).padEnd(24) + ['melee_defense', 'ranged_defense', 'either'].map(k => (f[k] + ' -> ' + t[k] + ' (' + (rel(t[k], f[k]) >= 0 ? '+' : '') + rel(t[k], f[k]) + '%)').padEnd(26)).join(''));
  L.push('  door (men)'.padEnd(24) + 'MELEE DEF'.padEnd(26) + 'RANGED DEF'.padEnd(26) + 'EITHER');
  L.push('  exact, the one roll'.padEnd(24) + (r.exact.fair.melee_defense + ' -> ' + r.exact.table.melee_defense).padEnd(26) + (r.exact.fair.ranged_defense + ' -> ' + r.exact.table.ranged_defense).padEnd(26) + '(any other stat ' + r.exact.fair.other + ' -> ' + r.exact.table.other + ')');
  ['crew', 'origin', 'road', 'mend'].forEach(d => row(d + ' (' + r.engine.table[d].n + ')', r.engine.fair[d], r.engine.table[d]));
  if (r.hall) {
    if (r.hall.before) { L.push('  -- the hall today (the old roll) against the hall now --');
      row('hall roll (' + r.hall.table.roll.n + ')', r.hall.before.roll, r.hall.table.roll); row('hall BEST (' + r.hall.table.best.n + ')', r.hall.before.best, r.hall.table.best); }
    L.push('  -- the hall, the fair roll against the leaning roll --');
    row('hall roll (' + r.hall.table.roll.n + ')', r.hall.fair.roll, r.hall.table.roll); row('hall BEST (' + r.hall.table.best.n + ')', r.hall.fair.best, r.hall.table.best);
    row('hall rare (' + r.hall.table.rare.n + ')', r.hall.fair.rare, r.hall.table.rare);
    L.push('  second chances: ' + r.hall.table.picks + ' of ' + r.hall.table.halls + ' halls; a rare man on top in ' + r.hall.table.rareBest);
  }
  return L.join('\n');
}
module.exports = { measure, table, tally, exactShare, engineDoors, engineLoad, hall, FAIR, STATS, rel };

if (require.main === module) {
  const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
  (async () => {
    const r = await measure({ n: +arg('--n', 1000), halls: +arg('--halls', 3000), shown: +arg('--shown', 0), before: arg('--before', null) });
    console.log(table(r));
    const out = arg('--json', null); if (out) fs.writeFileSync(out, JSON.stringify(r, null, 1));
  })().catch(e => { console.error(e); process.exit(1); });
}
