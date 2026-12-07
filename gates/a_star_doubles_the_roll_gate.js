/* ==========================================================================
   A STAR DOUBLES THE ROLL  (PERKS NINE, 12/7/26; VAMILY rule 577(c))
   PAOLO 12/7, his screenshot of a level-up where three 3-star stats rolled +3, +4, +3 beside no-star stats at +4, +4, +4
   (records/paolo_screens/BOHEMIA_PAOLO_STARS_DO_NOTHING_12_7_26.jpg): 'it feels like the stars next to their name literally do
   nothing and mean nothing towards how many points you get when leveling up... No variation, no deviation. It's insane. I can
   have 3 stars next to my stats, and it's the same increase compared to the other shits.'
   Research and design: records/BOHEMIA_PERKS_NINE_A_STAR_DOUBLES_THE_ROLL_12_7_26.md (rule 556).
   THE TABLE: records/target/bb/rules.json experience.stat_gains_by_stars, one footing: every stat no star 1-3, one star 3-4,
   two stars 4, three stars 4-5 (Battle Brothers' old table kept beside it as 'bb').
   MEASURED BEFORE, on Battle Brothers' table: a 3-star stat gained 1.38 to 1.76 times a no-star one; on one sheet a starred row
   beat an unstarred row 57% of the time and lost 18%; the biggest number sat only on starred rows on 39% of sheets.

   LEGS (A1 to A6 through the engine's own level-up, engine/bohemia_roster.js grant() and raise(), tools/bohemia_perks9_a_star_doubles.js)
   A1 DOUBLE: per stat, over 4,000 men levelled 1 to 11, the 3-star mean is about twice the no-star mean (1.8 to 2.6)
   A2 EVERY STAR COUNTS: per stat the means rise with every star, each step at least a quarter point
   A3 ONE FOOTING: all eight stats roll on the same four columns (a star on melee means what a star on stamina means)
   A4 NO BLANK ROLL AND THE PLAIN ROLL IS THE WIDEST: no roll under +1 (Fire Emblem's lesson), and the no-star column spreads wider
      than every starred one (low and high both happen)
   A5 ON ONE SHEET: over 20,000 men born the engine's way (talents(): three of eight at 60/30/10), one level-up each, a starred row
      out-rolls an unstarred row of the same sheet at least 80 times in 100 and loses at most 5; the starred rows' average leads on
      at least 95 sheets in 100
   A6 THE KILLER-COMPANY CEILING (TUNING 10/25, banks/BOHEMIA_TUNING_THE_KILLER_COMPANY_10_25_26.json four|any|11): TUNING's twelve,
      four picks, level 11: a plain man (his stars off his plan) is under the line on all eight plan stats; a starred man (his three
      on his plan) is at or over it on every stat he is starred in
   A7 EVERY READER ON THE ONE TABLE: the roster's level-up, its rollRange, its ceiling's middles and the Gifted perk, the origin
      door's roll and the hall's hire roll (it fetches rules.json) read stat_gains_by_stars; the bars' most possible
      (records/target/bb/stat_max.json, engine/bohemia_stats.js DATA) carries the table's own tops and middles; none of those files
      keeps a column of its own
   A8 IN PLAY, ON THE GLASS (tools/bohemia_perks7_the_stars_in_play.js, the crew screen's own LEVEL UP after a fight's XP, the Lone
      Wolf's door, the hall's Hire, the road's join): every rolled amount inside the column of the stars shown, and a starred row
      out-rolls an unstarred row at least 75 times in 100 and loses at most 5
   --plant: Battle Brothers' table back, a no-star roll that can show +0, a star that only lifts the floor, a no-star roll as big as
   a star's, and the old no-star column served to the live crew screen: each must turn a leg red.
   node gates/a_star_doubles_the_roll_gate.js [--plant]
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.dirname(__dirname);
const P = require(path.join(ROOT, 'tools/bohemia_perks9_a_star_doubles.js'));
const T7 = require(path.join(ROOT, 'tools/bohemia_perks7_the_stars_in_play.js'));
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined && x !== '' ? '  [' + String(x).slice(0, 500) + ']' : '')); return g; };
const pc = x => (100 * x).toFixed(1) + '%';
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

/* the engine legs on a table; returns which legs went red (quiet) or prints them */
function engineLegs(T, quiet, sizes) {
  sizes = sizes || {};
  const red = [], say = (id, m, g, x) => { if (!g) red.push(id); if (!quiet) ok(id + ' ' + m, g, x); };
  const M = P.means(T, sizes.means || 1000), S = P.sheets(T, sizes.sheets || 20000), C = P.ceiling(T, sizes.ceiling || 1500);
  const ratio = k => M[k][3].mean / M[k][0].mean;
  const offR = P.STATS.filter(k => !(ratio(k) >= 1.8 && ratio(k) <= 2.6));
  say('A1', 'DOUBLE: per stat the 3-star mean is about twice the no-star mean (' + P.STATS.map(k => k + ' ' + ratio(k).toFixed(2) + 'x').join(', ') + ')', offR.length === 0, offR.join(', '));
  const flat = []; P.STATS.forEach(k => { for (let s = 1; s <= 3; s++) if (!(M[k][s].mean - M[k][s - 1].mean >= 0.25)) flat.push(k + ' ' + (s - 1) + '*->' + s + '* ' + M[k][s - 1].mean + '->' + M[k][s].mean); });
  say('A2', 'EVERY STAR COUNTS: the means rise with every star (melee skill ' + M.melee_skill.map(c => c.mean.toFixed(2)).join(' / ') + ')', flat.length === 0, flat.join('; '));
  const cols = P.STATS.map(k => JSON.stringify(T[P.STAT_KEY[k]])), one = cols.every(c => c === cols[0]);
  say('A3', 'ONE FOOTING: all eight stats roll on the same four columns (' + (one ? JSON.parse(cols[0]).join(' / ') : 'they differ') + ')', one, one ? '' : P.STATS.map((k, i) => k + ' ' + cols[i]).join(', '));
  const lowest = Math.min.apply(null, P.STATS.map(k => Math.min.apply(null, M[k].map(c => c.lo))));
  const width = (k, s) => { const [lo, hi] = P.colOf(T, k, s); return hi - lo; };
  const narrow = P.STATS.filter(k => [1, 2, 3].some(s => !(width(k, 0) > width(k, s))));
  say('A4', 'NO BLANK ROLL, THE PLAIN ROLL THE WIDEST: the lowest roll anywhere +' + lowest + ', the no-star column wider than every starred one', lowest >= 1 && narrow.length === 0, narrow.join(', '));
  say('A5', 'ON ONE SHEET (' + S.n + ' level-ups): a starred row against an unstarred row won ' + pc(S.wonShare) + ', tied ' + pc(S.tiedShare) + ', lost ' + pc(S.lostShare) + '; the starred average led on ' + pc(S.avgAheadShare) + ' of sheets; the biggest number only on starred rows on ' + pc(S.topStarredShare),
    S.wonShare >= 0.80 && S.lostShare <= 0.05 && S.avgAheadShare >= 0.95);
  const show = role => C.plan[role].slice(0, C.picks).map((k, i) => k + ' ' + C.plain[role][k] + ' < ' + C.line[role][k] + (i < 3 ? ' <= ' + C.starred[role][k] : ' (unstarred)')).join(', ');
  say('A6', 'THE KILLER-COMPANY CEILING at level 11, four picks: front ' + show('front') + '; back ' + show('back') + ' (plain < the line <= starred; ranged defence is the fourth pick, unstarred in both)',
    C.plainOver.length === 0 && C.starredUnder.length === 0, C.plainOver.concat(C.starredUnder).join('; '));
  return red;
}

function readers() {
  const T = P.table(), roster = read('engine/bohemia_roster.js'), origin = read('engine/bohemia_origin_start.js'), town = read('slices/BOHEMIA_SETTLEMENT_SCREEN.html');
  const statsSrc = read('engine/bohemia_stats.js'), file = JSON.parse(read('records/target/bb/stat_max.json'));
  const S = require(path.join(ROOT, 'engine/bohemia_stats.js')).BohemiaStats;
  const want = [
    ['the roster\'s level-up reads the column of his stars', /range\(D\.xp\.stat_gains_by_stars\.value\[STAT_KEY\[k\]\]\[m\.stars\[k\] \|\| 0\], R\)/.test(roster)],
    ['the roster\'s rollRange reads the table', /function rollRange\(k, stars\) \{\s*var c = D\.xp && D\.xp\.stat_gains_by_stars/.test(roster)],
    ['the roster\'s ceiling middles read the table', /function gainMean\(k, stars\) \{ return rollMean\(D\.xp\.stat_gains_by_stars\.value/.test(roster)],
    ['the Gifted perk reads the no-star column', /cols = D\.xp\.stat_gains_by_stars\.value/.test(roster)],
    ['the origin door rolls on the table', /D\.xp\.stat_gains_by_stars\.value\[STAT_KEY\[k\]\]\[stars\[k\] \|\| 0\]/.test(origin)],
    ['the hall fetches rules.json and rolls on it', /fetch\('\.\.\/records\/target\/bb\/rules\.json'\)[\s\S]{0,120}RARE_XP = j && j\.experience/.test(town) && /RARE_XP\.stat_gains_by_stars\.value/.test(town)]
  ];
  const mid = (k, s) => { const [lo, hi] = P.colOf(T, k, s); return (lo + hi) / 2; }, top = (k, s) => P.colOf(T, k, s)[1];
  const bars = P.STATS.filter(k => JSON.stringify(file.mid_roll[k]) !== JSON.stringify([0, 1, 2, 3].map(s => mid(k, s))) || JSON.stringify(file.best_roll[k]) !== JSON.stringify([0, 1, 2, 3].map(s => top(k, s)))
    || JSON.stringify(S.DATA.mid_roll[k]) !== JSON.stringify(file.mid_roll[k]) || JSON.stringify(S.DATA.best_roll[k]) !== JSON.stringify(file.best_roll[k]) || S.DATA.max[k] !== file.max[k]);
  want.push(['the bars\' most possible and the tick carry the table\'s tops and middles (stat_max.json and the engine\'s own copy)', bars.length === 0, bars.join(',')]);
  /* no column of its own: a list of two or more 'a-b' strings in a reader is a copied table */
  const copied = [['engine/bohemia_roster.js', roster], ['engine/bohemia_origin_start.js', origin], ['engine/bohemia_stats.js', statsSrc], ['slices/BOHEMIA_SETTLEMENT_SCREEN.html', town], ['slices/BOHEMIA_ROSTER_SCREEN.html', read('slices/BOHEMIA_ROSTER_SCREEN.html')]]
    .filter(([, t]) => /\[\s*['"]\d+-\d+['"]\s*,\s*['"]\d+(-\d+)?['"]/.test(t)).map(([f]) => f);
  want.push(['no reader keeps a column of its own', copied.length === 0, copied.join(', ')]);
  const bad = want.filter(w => !w[1]);
  ok('A7 EVERY READER ON THE ONE TABLE: ' + want.length + ' checks (the roster\'s level-up, rollRange, ceiling, Gifted; the origin door; the hall; the bars; no copy)', bad.length === 0, bad.map(w => w[0] + (w[2] ? ' (' + w[2] + ')' : '')).join('; '));
}

async function inPlay(plant) {
  const r = await T7.measure({ tiny: true, plant });
  const s = r.sheets || { pairs: 0 };
  return { r, won: s.pairs ? s.won / s.pairs : 0, lost: s.pairs ? s.lost / s.pairs : 1, pairs: s.pairs, sheets: s.n, top: s.n ? s.topStarred / s.n : 0 };
}

(async () => {
  console.log('A STAR DOUBLES THE ROLL (rule 577)');
  try { engineLegs(P.table(), false); } catch (e) { ok('A1-A6 the engine legs ran', false, e.stack); }
  try { readers(); } catch (e) { ok('A7 the readers leg ran', false, e.stack); }
  const g = await inPlay(null);
  ok('A8 IN PLAY, ON THE GLASS (' + g.r.levelUps + ' level-ups off the crew screen, ' + g.sheets + ' sheets): no roll outside its shown column (' + g.r.bad.outside.length + '), shown = rolled (' + g.r.bad.shownVsRoll.length + '); a starred row out-rolled an unstarred one ' + pc(g.won) + ' of ' + g.pairs + ' pairs, lost ' + pc(g.lost) + '; the biggest number only on starred rows on ' + pc(g.top) + ' of sheets',
    g.r.levelUps >= 40 && g.pairs >= 200 && g.won >= 0.75 && g.lost <= 0.05 && g.r.bad.outside.length === 0 && g.r.bad.shownVsRoll.length === 0 && g.r.pageErrors.length === 0, g.r.pageErrors.slice(0, 2).join(' | '));

  if (process.argv.indexOf('--plant') >= 0) {
    const one = cols => { const o = {}; P.STATS.forEach(k => { o[P.STAT_KEY[k]] = cols.slice(); }); return o; };
    const plants = [
      ['Battle Brothers\' table back', P.table('bb'), ['A1', 'A3', 'A5']],
      ['a no-star roll that can show +0', one(['0-3', '3-4', '4', '4-5']), ['A4']],
      ['a star that only lifts the floor', one(['1-3', '2-3', '3', '3-4']), ['A1', 'A5']],
      ['a no-star roll as big as a star\'s', one(['1-4', '3-4', '4-5', '5-6']), ['A6']]
    ];
    for (const [name, T, want] of plants) {
      const red = engineLegs(T, true, { means: 400, sheets: 6000, ceiling: 500 });
      ok('PLANT ' + name + ' turns ' + want.join(', ') + ' red', want.every(w => red.indexOf(w) >= 0), 'red: ' + (red.join(', ') || 'none'));
    }
    /* the live crew screen served the old no-star column (2-4 for every stat): the glass must show it */
    const rules = read('records/target/bb/rules.json'), a = '"1-3",\n     "3-4"';
    if (rules.indexOf(a) < 0) ok('PLANT the old no-star column on the glass: its line is in the file (else the plant is BLIND)', false);
    else { const x = await inPlay({ '/records/target/bb/rules.json': [[a, '"2-4",\n     "3-4"']] });
      ok('PLANT the old no-star column served to the live crew screen turns A8 red (won ' + pc(x.won) + ', lost ' + pc(x.lost) + ')', !(x.won >= 0.75 && x.lost <= 0.05)); }
  }
  console.log('\nA STAR DOUBLES THE ROLL: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
