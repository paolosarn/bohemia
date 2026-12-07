#!/usr/bin/env node
/* ============================================================================
   A STAR DOUBLES THE ROLL (PERKS NINE, 12/7/26; VAMILY rule 577, Paolo 12/7, his screenshot: three 3-star stats rolled +3, +4, +3
   beside no-star stats at +4, +4, +4: 'it feels like the stars next to their name literally do nothing... No variation, no
   deviation. It's insane. I can have 3 stars next to my stats, and it's the same increase compared to the other shits.').
   Research and design first (rule 556): records/BOHEMIA_PERKS_NINE_A_STAR_DOUBLES_THE_ROLL_12_7_26.md.

   THE MEASUREMENT, THROUGH THE ENGINE'S OWN LEVEL-UP (engine/bohemia_roster.js grant() and raise()), NEVER A COPY OF ITS RULE.
   The table is handed in (the one table, records/target/bb/rules.json experience.stat_gains_by_stars, or a plant), so the same
   numbers can be read for Battle Brothers' old table and the new one.
     means    every stat at every star count, men levelled 1 to 11: the mean gain, the lowest and highest roll
     sheets   men born the engine's way (talents(): three of eight at 60/30/10), one level-up each: every starred row against
              every unstarred row of the same sheet, won / tied / lost; how often the starred rows' average beats the unstarred
     ceiling  TUNING's killer company (banks/BOHEMIA_TUNING_THE_KILLER_COMPANY_10_25_26.json: the nine in front and the three
              shooters, their backgrounds, the four-pick plan), rolled inside their backgrounds (records/target/bb/backgrounds.json),
              levelled to 11 through grant() with the plan's four raised every level, as a PLAIN man (his three stars off his plan)
              and a STARRED man (his three on his plan's first three, 60/30/10 as the dice give them), against the bank's own
              'four|any|11' line: the ceiling TUNING set on Battle Brothers' table (front melee skill 84, melee def 30, fatigue 131,
              ranged def 39; back ranged skill 83, fatigue 130, hitpoints 88, ranged def 38)
   USE:  node tools/bohemia_perks9_a_star_doubles.js [--bb]      (--bb: Battle Brothers' old table, kept in the row's 'bb')
         const P = require('./tools/bohemia_perks9_a_star_doubles.js'); P.all(P.table())
   The gate (gates/a_star_doubles_the_roll_gate.js) holds what it says. Research instrument; nothing in the game reads it.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.dirname(__dirname);
const J = p => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
const RULES = J('records/target/bb/rules.json');
const BANK = J('banks/BOHEMIA_TUNING_THE_KILLER_COMPANY_10_25_26.json');
const BGS = J('records/target/bb/backgrounds.json').rows;
const STAT_KEY = { hp: 'HP', fatigue: 'Fatigue', resolve: 'Resolve', initiative: 'Initiative', melee_skill: 'Melee Skill',
  ranged_skill: 'Ranged Skill', melee_defense: 'Melee Defense', ranged_defense: 'Ranged Defense' };
const STATS = Object.keys(STAT_KEY);

/* the engine, with the game's own files, the way PERKS SEVEN's gate loads it */
function engine() {
  const mod = require(path.join(ROOT, 'engine/bohemia_roster.js')), R = mod.BohemiaRoster || global.BohemiaRoster, D = R.data;
  if (!D.__perks9) {
    D.xp = RULES.experience; D.rules = RULES; D.perks = J('records/target/bb/perks.json'); D.perkRows = J('records/target/bb/perk_translation.json').rows;
    D.ours = J('records/target/bb/ours.json'); D.backgrounds = J('records/target/bb/backgrounds.json'); D.armor = J('records/target/bb/armor.json');
    D.weapons = J('records/target/bb/weapons.json'); D.__perks9 = true;
  }
  return R;
}
/* the table to read: the one table (default), Battle Brothers' old one ('bb'), or a plant ({stat name: [four columns]}) */
function table(which) {
  const row = RULES.experience.stat_gains_by_stars;
  if (!which) return row.value;
  if (which === 'bb') return row.bb;
  return which;
}
/* run fn with the engine reading table T, then put the one table back */
function withTable(T, fn) {
  const R = engine(), D = R.data, keep = D.xp;
  D.xp = Object.assign({}, keep, { stat_gains_by_stars: Object.assign({}, keep.stat_gains_by_stars, { value: T }) });
  try { return fn(R); } finally { D.xp = keep; }
}
const colOf = (T, k, s) => { const m = String(T[STAT_KEY[k]][s]).split('-').map(Number); return [m[0], m.length > 1 ? m[1] : m[0]]; };
function blankMan(name, stars, stats) {
  const st = {}; STATS.forEach(k => { st[k] = stats ? stats[k] : 50; });
  return { name, level: 1, xp: 0, points: 0, stats: st, stars: Object.assign({}, stars || {}), perks: [] };
}

/* MEANS: every stat at every star count, n men levelled 1 to 11 (ten rolls each) */
function means(T, n) {
  n = n || 1000;
  return withTable(T, R => {
    const out = {}; STATS.forEach(k => { out[k] = [0, 1, 2, 3].map(() => ({ sum: 0, n: 0, lo: Infinity, hi: -Infinity })); });
    for (let s = 0; s <= 3; s++) for (let i = 0; i < n; i++) {
      const stars = {}; STATS.forEach(k => { stars[k] = s; });
      const m = blankMan('P9M' + s + '_' + i, stars); R.grant(m, R.xpFor(11));
      (m.rolls || []).forEach(rl => STATS.forEach(k => { const g = rl.gains[k], c = out[k][s]; c.sum += g; c.n++; if (g < c.lo) c.lo = g; if (g > c.hi) c.hi = g; }));
    }
    STATS.forEach(k => out[k].forEach(c => { c.mean = c.n ? +(c.sum / c.n).toFixed(3) : null; delete c.sum; }));
    return out;
  });
}

/* SHEETS: n men born the engine's way, one level-up each (level 1 to 2), starred rows against unstarred rows */
function sheets(T, n) {
  n = n || 20000;
  return withTable(T, R => {
    const o = { n: 0, pairs: 0, won: 0, tied: 0, lost: 0, avgAhead: 0, topStarred: 0 };
    for (let i = 0; i < n; i++) {
      const m = blankMan('P9S' + i, R.talents(R.rngOf('p9s:' + i))); R.grant(m, R.xpFor(2));
      const g = (m.rolls || [])[0].gains, st = STATS.filter(k => (m.stars[k] | 0) > 0), un = STATS.filter(k => !(m.stars[k] | 0));
      o.n++;
      st.forEach(a => un.forEach(b => { o.pairs++; if (g[a] > g[b]) o.won++; else if (g[a] === g[b]) o.tied++; else o.lost++; }));
      const avg = ks => ks.reduce((s, k) => s + g[k], 0) / ks.length;
      if (avg(st) > avg(un)) o.avgAhead++;
      const top = Math.max.apply(null, STATS.map(k => g[k])); if (!un.some(k => g[k] === top)) o.topStarred++;
    }
    o.wonShare = o.won / o.pairs; o.tiedShare = o.tied / o.pairs; o.lostShare = o.lost / o.pairs; o.avgAheadShare = o.avgAhead / o.n; o.topStarredShare = o.topStarred / o.n;
    return o;
  });
}

/* CEILING: TUNING's twelve at level 11 on four picks, plain and starred, against the bank's four|any|11 line */
function rng(s) { let a = s >>> 0; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const rint = (Rn, a, b) => a + Math.floor(Rn() * (b - a + 1));
function starsFor(Rn, plan, luck) {
  const odds = RULES.experience.talent_star_odds.value, st = {};
  const pool = luck === 'starred' ? plan.slice(0, 3) : STATS.filter(k => plan.indexOf(k) < 0);
  for (let s = 0; s < 3; s++) { const k = luck === 'starred' ? pool[s] : pool.splice(Math.floor(Rn() * pool.length), 1)[0], q = Rn();
    st[k] = q < odds['1'] ? 1 : q < odds['1'] + odds['2'] ? 2 : 3; }
  return st;
}
function ceiling(T, n) {
  n = n || 1500;
  const plans = BANK.plans.four, line = { front: BANK.lines['four|any|11|front'], back: BANK.lines['four|any|11|back'] };
  return withTable(T, R => {
    const picks = R.data.xp.per_level.value.attributes_raised, out = { line, plan: plans, picks, n };
    ['plain', 'starred'].forEach(luck => {
      const acc = { front: {}, back: {} }, cnt = { front: 0, back: 0 };
      for (let c = 0; c < n; c++) ['front', 'back'].forEach(role => BANK.men[role].forEach((bgId, i) => {
        const Rn = rng(c * 131 + i * 17 + (role === 'back' ? 7919 : 0) + (luck === 'plain' ? 0 : 104729)), bg = BGS.find(r => r.id === bgId), base = {};
        STATS.forEach(k => { const r = bg.stats[k]; base[k] = rint(Rn, r[0], r[r.length - 1]); });
        const plan = plans[role].slice(0, picks), m = blankMan('P9C' + luck + role + c + '_' + i, starsFor(Rn, plans[role], luck), base);
        R.grant(m, R.xpFor(11), m.name);
        while (m.rolls && m.rolls.length) if (!R.raise(m, plan)) break;
        cnt[role]++; STATS.forEach(k => { acc[role][k] = (acc[role][k] || 0) + m.stats[k]; });
      }));
      out[luck] = {}; ['front', 'back'].forEach(role => { out[luck][role] = {}; STATS.forEach(k => { out[luck][role][k] = +(acc[role][k] / cnt[role]).toFixed(1); }); });
    });
    /* the verdicts: every plan stat for the plain man under the line; every starred plan stat (the plan's first three) at or over it */
    out.plainOver = []; out.starredUnder = [];
    ['front', 'back'].forEach(role => plans[role].slice(0, picks).forEach((k, idx) => {
      if (!(out.plain[role][k] < line[role][k])) out.plainOver.push(role + ' ' + k + ' ' + out.plain[role][k] + ' >= ' + line[role][k]);
      if (idx < 3 && !(out.starred[role][k] >= line[role][k])) out.starredUnder.push(role + ' ' + k + ' ' + out.starred[role][k] + ' < ' + line[role][k]);
    }));
    return out;
  });
}

function all(T, opts) { opts = opts || {}; return { means: means(T, opts.means), sheets: sheets(T, opts.sheets), ceiling: ceiling(T, opts.ceiling) }; }
function print(r) {
  const L = [];
  L.push('stat            no star   1 star    2 stars   3 stars   3 vs none   lowest roll');
  STATS.forEach(k => { const c = r.means[k]; L.push((k + '                ').slice(0, 16) + c.map(x => (x.mean.toFixed(2) + '      ').slice(0, 10)).join('') + ((c[3].mean / c[0].mean).toFixed(2) + 'x       ').slice(0, 12) + Math.min.apply(null, c.map(x => x.lo))); });
  const s = r.sheets;
  L.push('one sheet, ' + s.n + ' level-ups: a starred row against an unstarred row won ' + (100 * s.wonShare).toFixed(1) + '%, tied ' + (100 * s.tiedShare).toFixed(1) + '%, lost ' + (100 * s.lostShare).toFixed(1) + '%; the starred rows\' average ahead on ' + (100 * s.avgAheadShare).toFixed(1) + '% of sheets; the biggest number only on starred rows on ' + (100 * s.topStarredShare).toFixed(1) + '%');
  const c = r.ceiling;
  ['front', 'back'].forEach(role => L.push(role + ' (' + c.plan[role].slice(0, c.picks).join(', ') + ') at 11: the line ' + c.plan[role].slice(0, c.picks).map(k => c.line[role][k]).join(' / ') + '; plain ' + c.plan[role].slice(0, c.picks).map(k => c.plain[role][k]).join(' / ') + '; starred ' + c.plan[role].slice(0, c.picks).map(k => c.starred[role][k]).join(' / ')));
  L.push('plain over the line: ' + (c.plainOver.join('; ') || 'none') + '. starred under the line: ' + (c.starredUnder.join('; ') || 'none'));
  return L.join('\n');
}
module.exports = { STATS, STAT_KEY, table, colOf, means, sheets, ceiling, all, print, engine };
if (require.main === module) {
  const bb = process.argv.indexOf('--bb') >= 0;
  console.log((bb ? 'BATTLE BROTHERS\' OLD TABLE' : 'THE ONE TABLE (rule 577)') + '\n' + print(all(table(bb ? 'bb' : null))));
}
