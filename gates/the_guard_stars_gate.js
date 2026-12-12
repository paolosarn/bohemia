/* ==========================================================================
   THE GUARD STARS  (RECRUITS ONE, 12/12/26; VAMILY rule 610)
   PAOLO: 'when I'm recruiting people, I wanna see like a 10 or 15% increase in people that have stars in their ranged defense and
   melee defense category, especially if they're gonna be the best recruit of the settlement.'
   Record: records/BOHEMIA_RECRUITS_ONE_THE_GUARD_STARS_12_12_26.md. Numbers: rules.json experience.talent_star_lean (weights: the
   one roll's lean; best: the hall's best man's second chance), its 'measured' block the before and after.
   Instrument: tools/bohemia_recruits_the_guard_stars.js.

   'The rise' is always counted over the BETTER of the game before this lane (rules.json talent_star_lean.measured.*.before) and the
   fair roll (the one roll with no lean, Battle Brothers' own, three of eight at random: 37.5), so fixing the hall's old lean
   against ranged defence is never counted as the lean itself.

   LEGS
   E  THE ENGINE (node, over the game's own files)
      E1 ONE ROLL, ONE TABLE: talent_star_lean is in rules.json next to talent_star_odds with a weight on each defence and a chance
         on each for the best man; the roster's built-in LEAN_DEF, the origin door's and goodbros' STAR_LEAN are the table's numbers;
         the origin door's lean(), starPick() and talents() are the roster's lines word for word, goodbros' starPick() too
      E2 THE ROLL, WORKED EXACTLY: a star in melee defence and in ranged defence each 10 to 15 in 100 more likely than the fair roll;
         every other stat keeps at least nine tenths of its fair share
      E3 EVERY DOOR DEALS IT: 20,000 seeded men at each of the crew, the origins, the road and a mended road man: three stars each,
         each defence within 1.2 points of the exact share, the fair roll on the same seeds within 1.2 of 37.5
      E4 THE COUNT IS STILL BATTLE BROTHERS' 60/30/10 (within 1.5 points, every door's stars together)
      E5 THE SECOND CHANCE (guardPick, 20,000 made men): never lowers his ceiling, never moves his kept star or a defence's, never
         moves into a defence he has, three stars before and after, the count of the moved star kept
   H  THE REAL HALL (slices/BOHEMIA_SETTLEMENT_SCREEN.html in a browser at phone size, its own open() and recruits(), 6,000 halls)
      H1 EVERY RECRUIT: the roll as dealt (before the best man's second chance), each defence within 1.2 points of the exact share,
         and its rise over the better of before and the fair roll on the same halls 10 to 15 in 100
      H2 *** THE BEST RECRUIT ***: the hall's BEST man (its own BEST order), each defence's rise over the better of before and the
         fair roll on the same halls 25 to 30 in 100
      H3 every man three stars; the man who got the second chance is the hall's top and his ceiling did not fall
      H4 THE LIST STILL PUTS THE BEST MAN ON TOP: the hall opened by a real tap, its first card the page's best man, the stars on his
         card his stars; at least two such tops had the second chance
      H5 nothing threw
   --plant: the roster's roll without its lean (E3 and H1 go red); the hall without the second chance (H2 goes red)
   node gates/the_guard_stars_gate.js [--plant]
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.dirname(__dirname);
const T = require(path.join(ROOT, 'tools/bohemia_recruits_the_guard_stars.js'));
const J = p => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined && x !== '' ? '  [' + String(x).slice(0, 600) + ']' : '')); return g; };
const G = ['melee_defense', 'ranged_defense'], NAME = { melee_defense: 'melee defence', ranged_defense: 'ranged defence' };
const RULES = J('records/target/bb/rules.json'), XP = RULES.experience, LEAN = XP.talent_star_lean, MEAS = LEAN && LEAN.measured;
const HALLS = 6000;

/* a function's own lines out of a file, by its name (to its closing brace at the same indent) */
function fnSrc(src, name) {
  const at = src.indexOf('function ' + name + '('); if (at < 0) return null;
  let i = src.indexOf('{', at), d = 0;
  for (; i < src.length; i++) { if (src[i] === '{') d++; else if (src[i] === '}' && --d === 0) break; }
  return i >= src.length ? null : src.slice(at, i + 1).replace(/\s+/g, ' ');
}
const base = (before, fair) => Math.max(before == null ? 0 : before, fair);
const rise = (after, b) => b ? (after / b - 1) * 100 : null;
const inBand = (x, lo, hi) => x != null && x >= lo - 1e-9 && x <= hi + 1e-9;

function engine(E) {
  /* E1 */
  const roster = fs.readFileSync(path.join(ROOT, 'engine/bohemia_roster.js'), 'utf8'), origin = fs.readFileSync(path.join(ROOT, 'engine/bohemia_origin_start.js'), 'utf8');
  const goodbros = fs.readFileSync(path.join(ROOT, 'engine/bohemia_goodbros.js'), 'utf8');
  const V = LEAN && LEAN.value, keys = Object.keys(XP), at = keys.indexOf('talent_star_lean');
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const words = ['lean', 'starPick', 'talents'].map(f => [f, fnSrc(roster, f), fnSrc(origin, f)]);
  ok('E1 ONE ROLL, ONE TABLE: rules.json experience.talent_star_lean right after talent_star_odds (' + JSON.stringify(V) + '); the roster\'s, the origin door\'s and goodbros\' built-in numbers are the table\'s; the origin door\'s lean, starPick and talents and goodbros\' starPick are the roster\'s lines word for word',
    !!V && at === keys.indexOf('talent_star_odds') + 1 && G.every(k => V.weights[k] > 1 && V.best[k] > 0 && V.best[k] <= 1)
      && same(E.RO.LEAN_DEF, V) && same(E.OS.LEAN_DEF, V) && same(E.GB.STAR_LEAN, V.weights)
      && words.every(([, a, b]) => a && a === b) && fnSrc(goodbros, 'starPick') === fnSrc(roster, 'starPick'),
    words.filter(([, a, b]) => !a || a !== b).map(w => w[0]).join(', ') || 'roster ' + JSON.stringify(E.RO.LEAN_DEF) + ', origin ' + JSON.stringify(E.OS.LEAN_DEF) + ', goodbros ' + JSON.stringify(E.GB.STAR_LEAN));
  /* E2 */
  const fair = {}, lean = {}; T.STATS.forEach(k => { fair[k] = T.exactShare({}, k); lean[k] = T.exactShare(V.weights, k); });
  const others = T.STATS.filter(k => G.indexOf(k) < 0), low = others.filter(k => lean[k] < 0.9 * fair[k]);
  ok('E2 THE ROLL, WORKED EXACTLY: ' + G.map(k => NAME[k] + ' ' + fair[k] + ' -> ' + lean[k] + ' (+' + rise(lean[k], fair[k]).toFixed(1) + '%)').join(', ') + '; every other stat ' + fair.hp + ' -> ' + lean.hp + ' (at least nine tenths)',
    G.every(k => inBand(rise(lean[k], fair[k]), 10, 15)) && low.length === 0, low.join(', '));
  return lean;
}
function doors(E, exact, roll) {
  const N = 20000, f = T.engineDoors(T.FAIR, N), t = T.engineDoors(LEAN.value, N), names = ['crew', 'origin', 'road', 'mend'];
  const bad = [];
  names.forEach(d => { if (t[d].three !== t[d].n) bad.push(d + ' three ' + t[d].three + '/' + t[d].n);
    G.forEach(k => { if (Math.abs(t[d][k] - exact[k]) > 1.2) bad.push(d + ' ' + k + ' ' + t[d][k] + ' vs ' + exact[k]); if (Math.abs(f[d][k] - 37.5) > 1.2) bad.push(d + ' fair ' + k + ' ' + f[d][k]); }); });
  ok('E3 EVERY DOOR DEALS IT, ' + N + ' seeded men each: ' + names.map(d => d + ' ' + f[d].melee_defense + '->' + t[d].melee_defense + ' / ' + f[d].ranged_defense + '->' + t[d].ranged_defense).join(', ') + ' (melee / ranged, fair -> now)',
    bad.length === 0, bad.join('; '));
  /* E4: the count, every door's stars together (the roll's own count: talents() on the doors' seeds) */
  const odds = XP.talent_star_odds.value, c = { 1: 0, 2: 0, 3: 0 };
  for (let i = 0; i < 30000; i++) { const st = roll(i); Object.keys(st).forEach(k => { c[st[k]]++; }); }
  const tot = c[1] + c[2] + c[3], p = [c[1] / tot, c[2] / tot, c[3] / tot];
  ok('E4 THE COUNT IS STILL 60/30/10: ' + p.map(x => (100 * x).toFixed(1)).join('/') + ' over ' + tot + ' stars',
    Math.abs(p[0] - odds['1']) < 0.015 && Math.abs(p[1] - odds['2']) < 0.015 && Math.abs(p[2] - odds['3']) < 0.015);
  return t;
}
function second(E) {
  const RO = E.RO, STATS = T.STATS, bad = []; let moved = 0;
  for (let i = 0; i < 20000; i++) {
    const R = RO.rngOf('guard gate ' + i), st = {}; STATS.forEach(k => { st[k] = 30 + Math.floor(R() * 80); }); st.melee_defense = Math.floor(R() * 15); st.ranged_defense = Math.floor(R() * 15);
    const stars = RO.talents(R), keep = Object.keys(stars)[Math.floor(R() * 3)], man = { stats: st, stars: Object.assign({}, stars), level: 1 + Math.floor(R() * 3) };
    const before = RO.ceiling(man).value, mv = RO.guardPick(man, R, keep), after = RO.ceiling(man).value, ks = Object.keys(man.stars);
    if (!mv) { if (JSON.stringify(man.stars) !== JSON.stringify(stars)) bad.push(i + ' moved with no move'); continue; }
    moved++;
    if (after < before - 1e-9) bad.push(i + ' ceiling ' + before + ' -> ' + after);
    if (mv.from === keep || G.indexOf(mv.from) >= 0) bad.push(i + ' moved ' + mv.from);
    if ((stars[mv.to] | 0) > 0 || G.indexOf(mv.to) < 0) bad.push(i + ' into ' + mv.to);
    if (ks.length !== 3 || man.stars[mv.to] !== stars[mv.from]) bad.push(i + ' stars ' + JSON.stringify(man.stars));
  }
  ok('E5 THE SECOND CHANCE: over 20,000 made men it moved ' + moved + ' stars, never lowering a ceiling, never his kept star or a defence\'s, only into a defence he lacked, three stars and the count kept',
    moved > 1000 && bad.length === 0, bad.slice(0, 4).join('; '));
}
async function hallLegs(over) {
  const h = await T.hall({ halls: HALLS, leans: { fair: T.FAIR, table: 'table' }, shown: 0, over });
  return h;
}
async function shownLeg() {
  /* the hall opened by a real tap until two tops with the second chance were seen (40 halls at most) */
  let tops = 0, all = [], guard = 0;
  for (let round = 0; round < 4 && guard < 2; round++) {
    const h = await T.hall({ halls: 1, leans: {}, shown: 10, startDay: 3 + round * 20 });
    all = all.concat(h.shown || []); guard = all.filter(x => x.guard && x.first === x.top && x.rows === x.want).length; tops = all.length;
    if (h.errs.length) return { all, errs: h.errs };
  }
  return { all, errs: [] };
}

(async () => {
  console.log('THE GUARD STARS (rule 610)');
  const E = T.engineLoad();
  let exact = null;
  try { exact = engine(E); doors(E, exact, i => E.RO.talents(E.RO.rngOf('count:' + i))); second(E); }
  catch (e) { ok('E the engine legs ran', false, e.stack); }

  let H = null;
  try { H = await hallLegs(); } catch (e) { ok('H the hall ran', false, e.stack); }
  if (H && exact) {
    const f = H.runs.fair, t = H.runs.table, B = MEAS || {};
    const bRoll = (B.hall_every_man_roll || {}).before || {}, bBest = (B.hall_best_man || {}).before || {};
    const r1 = G.map(k => ({ k, before: bRoll[k], fair: f.roll[k], now: t.roll[k], base: base(bRoll[k], f.roll[k]) }));
    ok('H1 EVERY RECRUIT, the hall\'s roll over ' + t.roll.n + ' men in ' + t.halls + ' halls: ' + r1.map(x => NAME[x.k] + ' ' + x.before + ' before, ' + x.fair + ' fair -> ' + x.now + ' (+' + rise(x.now, x.base).toFixed(1) + '%)').join('; '),
      t.halls >= HALLS * 0.95 && r1.every(x => Math.abs(x.now - exact[x.k]) <= 1.2 && inBand(rise(x.now, x.base), 10, 15)));
    const r2 = G.map(k => ({ k, before: bBest[k], fair: f.best[k], now: t.best[k], base: base(bBest[k], f.best[k]) }));
    ok('*** H2 THE BEST RECRUIT ***, the hall\'s BEST man in ' + t.best.n + ' halls: ' + r2.map(x => NAME[x.k] + ' ' + x.before + ' before, ' + x.fair + ' fair -> ' + x.now + ' (+' + rise(x.now, x.base).toFixed(1) + '%)').join('; ') + '; either ' + (bBest.either || '?') + ' -> ' + t.best.either + '; second chances ' + t.picks,
      r2.every(x => inBand(rise(x.now, x.base), 25, 30)));
    ok('H3 every man three stars (' + t.all.three + ' of ' + t.all.n + '); the second chance\'s man is the hall\'s top every time (' + t.picks + ') and his ceiling never fell',
      t.all.three === t.all.n && f.all.three === f.all.n && t.notTop.length === 0 && t.fell.length === 0 && t.notThree.length === 0, t.notTop.concat(t.fell).slice(0, 3).join('; '));
    const S = await shownLeg(), opened = S.all.filter(x => x.first), right = opened.filter(x => x.first === x.top && x.rows === x.want), g = right.filter(x => x.guard);
    ok('H4 THE LIST STILL PUTS THE BEST MAN ON TOP (a real tap, phone size): ' + right.length + ' of ' + opened.length + ' halls opened show the page\'s best man first with his own stars on his card; ' + g.length + ' of them had the second chance',
      opened.length >= 8 && right.length === opened.length && g.length >= 2, opened.filter(x => !(x.first === x.top && x.rows === x.want)).slice(0, 3).map(x => JSON.stringify(x)).join(' '));
    ok('H5 nothing threw', H.errs.length === 0 && S.errs.length === 0, H.errs.concat(S.errs).slice(0, 3).join(' | '));
  }

  if (process.argv.indexOf('--plant') >= 0) {
    const roster = fs.readFileSync(path.join(ROOT, 'engine/bohemia_roster.js'), 'utf8'), page = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_SETTLEMENT_SCREEN.html'), 'utf8');
    const A = "W = lean().weights, pool = STATS.slice()", A2 = "W = {}, pool = STATS.slice()";
    const P = "if(!RO || !RO.guardPick) return null;", P2 = "return null;";
    if (roster.indexOf(A) < 0 || page.indexOf(P) < 0) ok('PLANT lines are in the files (else the plant is BLIND)', false);
    else {
      /* the roll without its lean: the roster run in a sandbox, and the page served with it */
      const sb = {}; vm.runInNewContext(roster.replace(A, A2), sb);
      const R2 = sb.BohemiaRoster; Object.assign(R2.data, E.RO.data);
      let s = 0; for (let i = 0; i < 20000; i++) if ((R2.talents(R2.rngOf('plant ' + i)).melee_defense | 0) > 0) s++;
      const h1 = await T.hall({ halls: 1500, leans: { table: 'table' }, over: { '/engine/bohemia_roster.js': roster.replace(A, A2) } });
      ok('PLANT the roster\'s roll without its lean: the engine\'s doors fall to ' + (s / 200).toFixed(1) + ' (E3 red) and the hall\'s roll to ' + h1.runs.table.roll.melee_defense + ' / ' + h1.runs.table.roll.ranged_defense + ' (H1 red)',
        Math.abs(s / 200 - exact.melee_defense) > 1.2 && Math.abs(h1.runs.table.roll.melee_defense - exact.melee_defense) > 1.2);
      const h2 = await T.hall({ halls: 3000, leans: { table: 'table' }, over: { '/slices/BOHEMIA_SETTLEMENT_SCREEN.html': page.replace(P, P2) } });
      const bBest = (MEAS.hall_best_man || {}).before || {}, fb = H ? H.runs.fair.best : {};
      ok('PLANT the hall without the second chance: the best man\'s melee defence ' + h2.runs.table.best.melee_defense + ' (H2 red)',
        !inBand(rise(h2.runs.table.best.melee_defense, base(bBest.melee_defense, fb.melee_defense)), 25, 30));
    }
  }
  console.log('\nTHE GUARD STARS: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
