/* ==========================================================================
   THE STARS LEAD THE LEVEL-UP  (PERKS SEVEN, 12/6/26; VAMILY rule 541(a)(b)(e))
   PAOLO 12/6: 'do you even have the code set up to where the amount of stars next to a certain skill, you get more, right?...
   for the most part the skills with no stars go up by like 1 or 2, or not as much as if they were starred... you have this
   completely broken.'
   Research and design: records/BOHEMIA_PERKS_SEVEN_THE_STARS_LEAD_THE_LEVEL_UP_12_6_26.md (rule 556).
   MEASURED BEFORE (tools/bohemia_perks7_the_stars_in_play.js, 354 level-ups on the game's own pages): the roll is Battle Brothers'
   and the stars lead it, BUT a man who joins on the road had no stars (he climbed on the no-star column for life), and with no
   body of his own the name fixer renamed him on every open of the crew screen (his climb could go back with an old name).

   LEGS
   E  THE ENGINE (node, engine/bohemia_roster.js over the game's own files):
      E1 over 4,000 men levelled 1 to 11 through grant() on every star column, every stat's mean gain sits on its column's middle
         (within 0.05), rises with every star, and no roll leaves its column (rules.json experience.stat_gains_by_stars)
      E2 THE ONE TALENT ROLL: talents() always gives exactly three stats, its 1/2/3-star shares at rules.json talent_star_odds
         (within 1.5 points over 30,000 men), and the origin door's roll (engine/bohemia_origin_start.js talents) deals the same
         shares; manOf (the crew's own men) still deals a seeded man the same three as before the roll moved into talents()
      E3 rollRange(k, stars) is the table's own low and high for every stat and star count (what the level-up screen says beside
         each pick, rule 541(c))
      E4 freshLook gives a man's fight body nobody in the company or the hired wears, the same for the same key
   G  IN PLAY (the tool, the game's own pages: the origin door, the hall's Hire tapped, the road's join, an old save's road man,
      the tab closed and opened again; every level through the crew screen's afterFight, read off the glass):
      G1 at least 300 level-ups read, from every door (origin, hired, road, reload)
      G2 SHOWN = ROLLED: every pick's stars on the LEVEL UP are the stars his record rolled on, and the amount shown is the amount
         rolled
      G3 no rolled amount outside the column of the stars shown beside it
      G4 THE DOOR'S STARS ARE HIS FOR LIFE: the origin's roll, the hall card, the road's join and an old road man's mend all reach
         the crew screen unchanged, and the same after a reload; no man's level goes back across a reload
      G5 EVERY MAN HAS BATTLE BROTHERS' THREE: every man from every door, the road's included, three starred stats
      G6 in play, each stat's mean rises with its stars wherever both columns hold 8 rolls or more
      G7 nothing threw
      G8 ON ONE SHEET (RE-AIMED 12/7, PERKS NINE, VAMILY rule 577: the table is one footing now, a star lifts the whole roll;
         records/BOHEMIA_PERKS_NINE_A_STAR_DOUBLES_THE_ROLL_12_7_26.md): on the glass, a starred row out-rolls an unstarred row of the
         same level-up at least 80 times in 100 and loses at most 5 (Paolo 12/7: 'I can have 3 stars next to my stats, and it's the
         same increase compared to the other shits'); on Battle Brothers' old table it won 57 and lost 18
   E1 reads the table live, so its middles are the new ones (no star 2, one star 3.5, two stars 4, three stars 4.5); the per-stat
   doubling, one footing and the ceiling are gates/a_star_doubles_the_roll_gate.js's.
   --plant: the road's old empty stars, a level-up that ignores the stars, a level-up screen that shows no stars, a road man with
   no body of his own: each must turn a G leg red.
   node gates/the_stars_lead_the_level_up_gate.js [--plant]
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.dirname(__dirname);
const T = require(path.join(ROOT, 'tools/bohemia_perks7_the_stars_in_play.js'));
const J = p => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined && x !== '' ? '  [' + String(x).slice(0, 500) + ']' : '')); return g; };

/* ---------------- E: the engine in node, over the game's own files ---------------- */
function engine() {
  const rules = J('records/target/bb/rules.json');
  const R = require(path.join(ROOT, 'engine/bohemia_roster.js')).BohemiaRoster || global.BohemiaRoster;
  const D = R.data; D.xp = rules.experience; D.rules = rules; D.perks = J('records/target/bb/perks.json'); D.perkRows = J('records/target/bb/perk_translation.json').rows;
  D.ours = J('records/target/bb/ours.json'); D.backgrounds = J('records/target/bb/backgrounds.json'); D.armor = J('records/target/bb/armor.json'); D.weapons = J('records/target/bb/weapons.json');
  const STATS = T.STATS, col = T.colOf;
  /* E1 */
  const sums = {}; STATS.forEach(k => { sums[k] = [0, 1, 2, 3].map(() => [0, 0]); });
  let outside = [];
  for (let s = 0; s <= 3; s++) for (let i = 0; i < 1000; i++) {
    const st = {}; STATS.forEach(k => { st[k] = 50; }); const stars = {}; STATS.forEach(k => { stars[k] = s; });
    const m = { name: 'E' + s + '_' + i, level: 1, xp: 0, points: 0, stats: st, stars, perks: [] };
    R.grant(m, R.xpFor(11));
    (m.rolls || []).forEach(rl => STATS.forEach(k => { const g = rl.gains[k], [lo, hi] = col(k, s); if (g < lo || g > hi) outside.push(k + ' ' + s + '* +' + g); const c = sums[k][s]; c[0] += g; c[1]++; }));
  }
  const off = [], flat = [];
  STATS.forEach(k => { const mean = sums[k].map(([a, n]) => a / n);
    mean.forEach((v, s) => { const [lo, hi] = col(k, s); if (Math.abs(v - (lo + hi) / 2) > 0.05) off.push(k + ' ' + s + '*: ' + v.toFixed(3) + ' vs ' + (lo + hi) / 2); });
    for (let s = 1; s <= 3; s++) if (!(mean[s] > mean[s - 1])) flat.push(k + ' ' + (s - 1) + '*->' + s + '* ' + mean[s - 1].toFixed(2) + '->' + mean[s].toFixed(2)); });
  ok('E1 over 4,000 men levelled 1 to 11 through grant(): every stat\'s mean on its column\'s middle, rising with every star, no roll outside its column',
    off.length === 0 && flat.length === 0 && outside.length === 0, (off.concat(flat, outside.slice(0, 3)).join('; ')) || 'melee no star ' + (sums.melee_skill[0][0] / sums.melee_skill[0][1]).toFixed(2) + ', three stars ' + (sums.melee_skill[3][0] / sums.melee_skill[3][1]).toFixed(2));
  /* E2 */
  const odds = rules.experience.talent_star_odds.value, N = 30000;
  const share = roll => { const c = { 1: 0, 2: 0, 3: 0 }; let three = 0; for (let i = 0; i < N; i++) { const t = roll(i); const ks = Object.keys(t).filter(k => t[k] > 0); if (ks.length === 3) three++; ks.forEach(k => c[t[k]]++); }
    const tot = c[1] + c[2] + c[3]; return { three, p: [c[1] / tot, c[2] / tot, c[3] / tot] }; };
  const a = share(i => R.talents(R.rngOf('e2:' + i)));
  const OS = require(path.join(ROOT, 'engine/bohemia_origin_start.js')).BohemiaOriginStart || global.BohemiaOriginStart;
  OS.data.xp = rules.experience;
  const b = share(i => OS.talents(R.rngOf('e2o:' + i)));
  const near = s => Math.abs(s.p[0] - odds['1']) < 0.015 && Math.abs(s.p[1] - odds['2']) < 0.015 && Math.abs(s.p[2] - odds['3']) < 0.015;
  /* manOf's seeded man is the same three as before the roll moved: the old inline loop, worked here */
  const def = (J('records/target/bb/ours.json').crew.value || [])[1] || { name: 'DESI', background: 'militia' };
  const man = R.manOf(def, 1);
  const seedF = str => { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const rngF = s => { let x = s >>> 0 || 1; return () => { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; return ((x >>> 0) % 100000) / 100000; }; };
  const RR = rngF(seedF((def.name || 'man') + ':1')); STATS.forEach(() => RR());
  /* RE-AIMED 12/12 (RECRUITS ONE, VAMILY rule 610): each pick is weighed by rules.json talent_star_lean (the defences a little over
     one); with every weight one it is the old Math.floor(R() * pool.length) exactly */
  const LW = (rules.experience.talent_star_lean || { value: { weights: {} } }).value.weights || {}, wOf = k => (LW[k] != null && LW[k] >= 0 ? +LW[k] : 1);
  const pickW = (u, pool) => { let x = u * pool.reduce((a, k) => a + wOf(k), 0); for (const k of pool) { x -= wOf(k); if (x < 0) return k; } return pool[pool.length - 1]; };
  const pool = STATS.slice(), old = {}; for (let s = 0; s < 3; s++) { const k = pickW(RR(), pool), q = RR(); pool.splice(pool.indexOf(k), 1); old[k] = q < odds['1'] ? 1 : q < odds['1'] + odds['2'] ? 2 : 3; }
  ok('E2 THE ONE TALENT ROLL: always three stats, ' + (odds['1'] * 100) + '/' + (odds['2'] * 100) + '/' + (odds['3'] * 100) + ' over ' + N + ' men (roster ' + a.p.map(x => (x * 100).toFixed(1)).join('/') + ', the origin door ' + b.p.map(x => (x * 100).toFixed(1)).join('/') + '); a crew man seeded the same three as before',
    a.three === N && b.three === N && near(a) && near(b) && JSON.stringify(man.stars) === JSON.stringify(old), JSON.stringify(man.stars) + ' vs ' + JSON.stringify(old));
  /* E3 */
  const bad3 = []; STATS.forEach(k => [0, 1, 2, 3].forEach(s => { const r = R.rollRange(k, s), [lo, hi] = col(k, s); if (!r || r.lo !== lo || r.hi !== hi) bad3.push(k + s); }));
  ok('E3 rollRange(stat, stars) is the table\'s low and high for all 32 (what the level-up says beside each pick, rule 541(c))', bad3.length === 0, bad3.join(','));
  /* E4 */
  const store = {}; global.localStorage = { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } };
  global.window = global; require(path.join(ROOT, 'engine/bohemia_people_mix.js'));
  const MIX = global.BOHEMIA_PEOPLE_MIX; if (R.data) { /* the roster reads root.BOHEMIA_PEOPLE_MIX: its root in node is its module, so hand it there */ }
  const rosterRoot = require(path.join(ROOT, 'engine/bohemia_roster.js')); rosterRoot.BOHEMIA_PEOPLE_MIX = MIX; rosterRoot.localStorage = global.localStorage;
  const l1 = R.freshLook('road:x1'), l1b = R.freshLook('road:x1');
  store['bohemia.hired.v1'] = JSON.stringify([{ name: 'A', look: l1 }]);
  const l2 = R.freshLook('road:x1'), P = MIX.people.find(p => p.look === l1) || {};
  ok('E4 freshLook: a fight body, a man\'s, nobody\'s in the company or the hired, the same for the same key (' + l1 + '), another once it is taken (' + l2 + ')',
    !!l1 && l1 === l1b && !!P.fight && P.sex !== 'f' && !!l2 && l2 !== l1);
}

(async () => {
  console.log('THE STARS LEAD THE LEVEL-UP (rule 541)');
  try { engine(); } catch (e) { ok('E the engine legs ran', false, e.stack); }
  const r = await T.measure({ quick: true });
  console.log(T.table(r).split('\n').map(l => '      ' + l).join('\n'));
  const doors = Object.keys(r.byDoor);
  ok('G1 ' + r.levelUps + ' level-ups read off the glass, from every door (' + doors.map(k => k + ' ' + r.byDoor[k]).join(', ') + ')', r.levelUps >= 300 && ['origin', 'hired', 'road', 'reload'].every(d => r.byDoor[d] > 0) && r.errors.length === 0, JSON.stringify(r.errors.slice(0, 2)));
  ok('G2 SHOWN = ROLLED: every pick\'s stars and amount on the LEVEL UP are what his record rolled', r.bad.shownVsRoll.length === 0 && r.bad.glass.length === 0 && r.bad.notRaised.length === 0, r.bad.shownVsRoll.concat(r.bad.glass, r.bad.notRaised).slice(0, 3).join(' | '));
  ok('G3 no rolled amount outside the column of the stars shown beside it', r.bad.outside.length === 0, r.bad.outside.slice(0, 3).join(' | '));
  ok('G4 THE DOOR\'S STARS ARE HIS FOR LIFE: origin ' + r.doors.origin.length + ', hired ' + r.doors.hired.length + ', road ' + r.doors.road.length + ', an old road man mended ' + r.doors.mended.length + ', ' + r.doors.reload.length + ' men through a reload: the crew screen shows what the door gave, the same after, no level lost',
    r.doorBad.length === 0 && r.doors.hired.length >= 6 && r.doors.road.length >= 3 && r.doors.mended.length === 1 && r.doors.reload.length >= 10, r.doorBad.slice(0, 3).join(' | '));
  ok('G5 EVERY MAN HAS BATTLE BROTHERS\' THREE starred stats, from every door, the road\'s included', r.noStars.length === 0, r.noStars.slice(0, 4).join(' | '));
  const flatIn = []; T.STATS.forEach(k => { const c = r.means[k]; for (let s = 1; s <= 3; s++) { const a = c[s - 1], b = c[s]; if (a.n >= 8 && b.n >= 8 && !(b.mean > a.mean)) flatIn.push(k + ' ' + (s - 1) + '*->' + s + '* ' + a.mean + '->' + b.mean); } });
  ok('G6 in play, each stat\'s mean rises with its stars (melee skill no star ' + r.means.melee_skill[0].mean + ', 2 stars ' + r.means.melee_skill[2].mean + ')', flatIn.length === 0, flatIn.join('; '));
  ok('G7 nothing threw', r.pageErrors.length === 0, r.pageErrors.slice(0, 3).join(' | '));
  const sh = r.sheets || { pairs: 0 }, pc = x => sh.pairs ? (100 * x / sh.pairs).toFixed(1) : '-';
  ok('G8 ON ONE SHEET (rule 577): on the glass a starred row out-rolls an unstarred row of the same level-up ' + pc(sh.won) + '% of ' + sh.pairs + ' pairs, ties ' + pc(sh.tied) + '%, loses ' + pc(sh.lost) + '% (at least 80, at most 5)',
    sh.pairs >= 500 && sh.won / sh.pairs >= 0.80 && sh.lost / sh.pairs <= 0.05);

  if (process.argv.indexOf('--plant') >= 0) {
    const plants = [
      ['the road\'s old empty stars', { '/slices/bohemia_road_events.js': [['stars: RO ? RO.talents(R) : {}', 'stars: {}']] }, x => x.doorBad.length > 0 || x.noStars.length > 0],
      ['a level-up that ignores the stars', { '/engine/bohemia_roster.js': [["[m.stars[k] || 0], R)", '[0], R)']] }, x => x.bad.outside.length > 0],
      ['a level-up screen that shows no stars', { '/slices/BOHEMIA_ROSTER_SCREEN.html': [['delta:rl.gains[k], stars:m.stars[k] | 0', 'delta:rl.gains[k], stars:0']] }, x => x.bad.shownVsRoll.length > 0],
      ['a road man with no body of his own', { '/engine/bohemia_roster.js': [['return ppl.length ? ppl[0].look : null;', 'return null;']] }, x => x.doorBad.length > 0]
    ];
    for (const [name, plant, red] of plants) {
      const src = Object.keys(plant)[0], txt = fs.readFileSync(path.join(ROOT, src), 'utf8');
      if (plant[src].some(([a]) => txt.indexOf(a) < 0)) { ok('PLANT ' + name + ': its line is in the file (else the plant is BLIND)', false, src); continue; }
      const x = await T.measure({ tiny: true, plant });
      ok('PLANT ' + name + ' turns a G leg red', red(x), 'doorBad ' + x.doorBad.length + ', noStars ' + x.noStars.length + ', outside ' + x.bad.outside.length + ', shown ' + x.bad.shownVsRoll.length);
    }
  }
  console.log('\nTHE STARS LEAD THE LEVEL-UP: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
