#!/usr/bin/env node
/* ============================================================================
   THE BATTERY TABLE'S HANDS (ECONOMY TWO, 11/18/26; VAMILY rule 459(b)(d), ask line 645).

   PAOLO 11/17: 'some of the quests, it's like 3000 or like 1000 batteries to complete a quest and I'm like bro that's a
   lot... I want people to really feel like they can look at their battery right now and relate it from the game to real
   life.'  PAOLO 9/4: 'for one AA battery a bag of rice.'

   THE ONE TABLE is records/target/bb/battery_table.json. It holds the unit (the AA), the ladder (the big batteries a sum is
   paid in), the bands a price must sit in, and EVERY NUMBER OF BATTERIES THE GAME SHOWS, PAYS OR TAKES, each under the
   place it lives. This tool is the only thing that moves a number between the table and the game:

     node tools/bohemia_economy_two_the_battery_table.js seed     read every registered place INTO the table's rows (first
                                                                  fill, or after a lane adds a place); prints what changed
     node tools/bohemia_economy_two_the_battery_table.js stamp    write the table's rows OUT to every place: the data files,
                                                                  the typed copies in code, the number inside a sentence
                                                                  (never a word of it: rule 454(a)); prints what it moved
     node tools/bohemia_economy_two_the_battery_table.js check    exit 1 with every fault: a place that is not the table's
                                                                  number, a battery number in a live file that no row
                                                                  holds, a typed 'N batteries' in live code no copy holds,
                                                                  a band broken, a worked sum that is not what the table says
     node tools/bohemia_economy_two_the_battery_table.js list     the whole list as markdown (the record's appendix)
     node tools/bohemia_economy_two_the_battery_table.js sums     the worked sums, computed from the live files

   HOW A MODDER OR TUNING MOVES A PRICE: edit the number in the table's rows, run `stamp`, run `check`. Nothing else.
   HOW A LANE ADDS A NEW BATTERY NUMBER: add its place to the table's `where` (a data file) or `copies` (typed in code),
   run `seed`, commit the table with the build. The gate (gates/the_battery_is_real_gate.js) fails the number until then.

   A data file is never re-written whole: `stamp` changes only the digits of the number it moves, in place, so nobody's
   formatting and nobody's rebase is touched.
   ============================================================================ */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const TABLE = path.join(ROOT, 'records/target/bb/battery_table.json');
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const has = f => fs.existsSync(path.join(ROOT, f));

/* ---------------- JSON with places: every leaf with its path and where its text sits ---------------- */
function leaves(text) {
  let i = 0; const out = [];
  const ws = () => { while (i < text.length && /\s/.test(text[i])) i++; };
  function str() { const s = i; i++; while (i < text.length && text[i] !== '"') { if (text[i] === '\\') i++; i++; } i++; return JSON.parse(text.slice(s, i)); }
  function val(p) {
    ws(); const c = text[i];
    if (c === '{') { i++; ws(); if (text[i] === '}') { i++; return; }
      for (;;) { ws(); const k = str(); ws(); i++; val(p.concat([k])); ws(); if (text[i] === ',') { i++; continue; } i++; return; } }
    if (c === '[') { i++; ws(); if (text[i] === ']') { i++; return; }
      const at = out.length; let n = 0; const first = [];
      for (;;) { first.push(out.length); val(p.concat([{ i: n++ }])); ws(); if (text[i] === ',') { i++; continue; } i++; break; }
      /* an array of things that each carry an id reads by the id, so a row keeps its name when a lane adds one above it */
      first.push(out.length); const ids = [];
      for (let k = 0; k < n; k++) { let id = null; for (let j = first[k]; j < first[k + 1]; j++) { const q = out[j].path; if (q.length === p.length + 2 && q[p.length + 1] === 'id' && typeof out[j].v === 'string') { id = out[j].v; break; } } ids.push(id); }
      if (ids.every(x => x != null) && new Set(ids).size === n) for (let j = at; j < out.length; j++) { const q = out[j].path[p.length]; out[j].path[p.length] = { id: ids[q.i] }; }
      return; }
    if (c === '"') { const s = i; const v = str(); out.push({ path: p.slice(), v, s, e: i, str: true }); return; }
    const s = i; while (i < text.length && /[-+0-9.eEa-z]/.test(text[i])) i++;
    const raw = text.slice(s, i), v = raw === 'true' ? true : raw === 'false' ? false : raw === 'null' ? null : Number(raw);
    out.push({ path: p.slice(), v, s, e: i, raw });
  }
  val([]);
  out.forEach(l => { l.key = l.path.map((k, n) => typeof k === 'string' ? (n ? '.' : '') + k : k.id != null ? '[id=' + k.id + ']' : '[' + k.i + ']').join(''); });
  return out;
}
/* a pattern: keys joined by dots, [*] any place in a list, * any one key, ** any run of keys */
function patRe(p) {
  let s = '';
  p.split(/(\[\*\]|\*\*|\*)/).forEach(t => {
    if (t === '[*]') s += '\\[[^\\]]+\\]'; else if (t === '**') s += '.*'; else if (t === '*') s += '[^.\\[]+'; else s += t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  });
  return new RegExp('^' + s + '$');
}
const numEq = (a, b) => typeof a === 'number' && typeof b === 'number' && Math.abs(a - b) < 1e-9;

/* ---------------- the table ---------------- */
function load() {
  const T = JSON.parse(fs.readFileSync(TABLE, 'utf8'));
  /* EVERY data file in records/target/bb is swept, named in the table or not: a lane's new file is held the day it lands */
  try { fs.readdirSync(path.join(ROOT, 'records/target/bb')).filter(f => /\.json$/.test(f) && f !== 'battery_table.json').forEach(f => { const r = 'records/target/bb/' + f; if ((T.live_data || []).indexOf(r) < 0) (T.live_data = T.live_data || []).push(r); }); } catch (e) {}
  /* ECONOMY THREE 11/20 (rule 461 'dont forget nothing'): EVERY script the live pages load is swept too, named in the table or
     not, the same way: a lane's new script is held the day a page loads it (measured: the pages load 101 scripts, the list
     named 41; 'a script' is a <script src> in one of live_pages, resolved from slices/) */
  pageScripts(T).forEach(r => { if ((T.live_code = T.live_code || []).indexOf(r) < 0) T.live_code.push(r); });
  return T;
}
function pageScripts(T) {   /* every local <script src> the live pages load, as a path from the repo's root */
  const out = [];
  try { (T.live_pages || []).forEach(pg => { if (!has(pg)) return; const t = rd(pg), re = /<script[^>]*\bsrc=["']([^"'?#]+\.js)["']/gi; let m;
    while ((m = re.exec(t))) { if (/^(https?:)?\/\//.test(m[1])) continue; const r = path.relative(ROOT, path.resolve(path.join(ROOT, path.dirname(pg)), m[1])).split(path.sep).join('/');
      if (has(r) && out.indexOf(r) < 0) out.push(r); } }); } catch (e) {}
  return out;
}
function save(T) { const W = JSON.parse(JSON.stringify(T)); try { const H = JSON.parse(fs.readFileSync(TABLE, 'utf8')); if (H.live_data) W.live_data = H.live_data; if (H.live_code) W.live_code = H.live_code; } catch (e) {} fs.writeFileSync(TABLE, JSON.stringify(W, null, 1) + '\n'); }   /* the swept folder and the pages' scripts are read fresh each time, never baked */
const FILES = {};
function file(f) { if (!FILES[f]) { const text = rd(f); FILES[f] = { text, leaves: /\.json$/.test(f) ? leaves(text) : null, edits: [] }; } return FILES[f]; }
function placed(T) {   /* every leaf a place names: [{ place, file, leaf }] */
  const out = [];
  (T.where || []).forEach(pl => { if (!has(pl.file)) { out.push({ place: pl, file: pl.file, missing: true }); return; }
    const F = file(pl.file), res = pl.paths.map(patRe); let n = 0;
    F.leaves.forEach(l => { if (typeof l.v === 'number' && res.some(r => r.test(l.key))) { out.push({ place: pl, file: pl.file, leaf: l }); n++; } });
    if (!n) out.push({ place: pl, file: pl.file, empty: true }); });
  return out;
}
function rowOf(T, ref) { const k = ref.indexOf('#'); const f = ref.slice(0, k), p = ref.slice(k + 1); const r = (T.rows || {})[f]; return r && Object.prototype.hasOwnProperty.call(r, p) ? r[p] : undefined; }
function want(T, c) {   /* the number a copy must say */
  if (c.row) { let v = rowOf(T, c.row); if (v === undefined) return undefined; if (c.times != null) v = v * c.times; return v; }
  if (c.ladder) { const k = (T.ladder.value || []).filter(x => x.id === c.ladder)[0]; return k ? k.worth : undefined; }
  if (c.rule) { let n = T; c.rule.split('.').forEach(k => { n = n == null ? n : n[k]; }); return n; }
  if (c.leaf) { const k = c.leaf.indexOf('#'), f = c.leaf.slice(0, k), p = c.leaf.slice(k + 1); if (!has(f)) return undefined; const l = file(f).leaves.filter(x => x.key === p)[0]; return l && typeof l.v === 'number' ? (c.times != null ? Math.round(l.v * c.times * 1e6) / 1e6 : l.v) : undefined; }   /* a worth in a catalog (crowns): the code's copy is that file's number (times: a copy already turned by the rule) */
  return c.is;
}

/* ---------------- code: comments are not the game ---------------- */
function inComment(text, at) {
  const a = text.lastIndexOf('/*', at), b = text.lastIndexOf('*/', at);
  if (a >= 0 && a > b) return true;
  const h = text.lastIndexOf('<!--', at), g = text.lastIndexOf('-->', at);
  if (h >= 0 && h > g) return true;
  let ls = text.lastIndexOf('\n', at) + 1, q = null;
  for (let i = ls; i < at; i++) { const c = text[i];
    if (q) { if (c === '\\') i++; else if (c === q) q = null; continue; }
    if (c === '"' || c === "'" || c === '`') { q = c; continue; }
    if (c === '/' && text[i + 1] === '/' && text[i - 1] !== ':') return true; }
  return false;
}
function copyHits(T) {   /* every typed copy: where it matched and what it says */
  const out = [];
  (T.copies || []).forEach((c, n) => {
    if (!has(c.file)) { out.push({ c, n, missing: true }); return; }
    const F = file(c.file), re = new RegExp(c.find, 'gd'); let m, k = 0;
    while ((m = re.exec(F.text))) { if (m[0] === '') { re.lastIndex++; continue; }
      if (!c.comments && inComment(F.text, m.index)) continue;
      const g = m[1], gs = g == null ? -1 : m.indices[1][0];   /* the group's own place (never the first look-alike digit before it) */
      out.push({ c, n, at: m.index, end: m.index + m[0].length, says: g == null ? null : Number(g), gs, ge: gs + (g || '').length, raw: g }); k++; }
    if (!k) out.push({ c, n, none: true });
  });
  return out;
}
const TYPED = [   /* the ways a number of batteries is typed into code */
  { re: /(?<![\/\d.:,] ?)(\d{1,3}(?:,\d{3})+|\d+) ?batter(?:y|ies)\b/gi, what: "a string that says 'N batteries'" },
  { re: /'electricity',\s*(\d+)\b/g, what: 'a purse line with a typed number' },
  { re: /\bbats\s*:\s*[-+]?(\d+)\b/g, what: 'a bats field with a typed number' },
  /* ECONOMY THREE 11/20: a price or a pay typed as a field ('pay:1', 'price: 3', 'wage: 10', 'amount: 2'), not only in words:
     measured, the door's fifteen job bonuses, the post's six wages and twelve hire prices, the ambition's reward and the road's
     dagger were all typed this way and no row held them */
  { re: /(?<![\w.$])(?:pay|price|wage|daily_wage|amount|purse|reward|hireMin|hireMax|base_crowns)\s*:\s*(\d+(?:\.\d+)?)(?![\d.\w])/g, what: 'a money field with a typed number' }
];
function notMoney(T) {   /* spans of live code a lane named as a number that is not money (T.code_not_money: file, find, why) */
  const out = {};
  (T.code_not_money || []).forEach(x => { if (!has(x.file)) return; const text = file(x.file).text, re = new RegExp(x.find, 'g'); let m;
    while ((m = re.exec(text))) { if (m[0] === '') { re.lastIndex++; continue; } (out[x.file] = out[x.file] || []).push([m.index, m.index + m[0].length]); } });
  return out;
}
function typedInCode(T) {
  const out = [], skip = notMoney(T);
  (T.live_code || []).forEach(f => { if (!has(f)) return; const text = file(f).text;
    TYPED.forEach(t => { t.re.lastIndex = 0; let m;
      while ((m = t.re.exec(text))) { if (inComment(text, m.index)) continue;
        if ((skip[f] || []).some(s => m.index >= s[0] && m.index + m[0].length <= s[1])) continue;
        out.push({ file: f, at: m.index, end: m.index + m[0].length, says: m[1], what: t.what, near: text.slice(Math.max(0, m.index - 50), m.index + m[0].length + 30).replace(/\s+/g, ' ') }); } }); });
  return out;
}
const lineOf = (text, at) => text.slice(0, at).split('\n').length;

/* ---------------- the prose: the number inside a sentence in a data file ---------------- */
function proseHits(T) {
  const out = [];
  (T.prose || []).forEach(p => { if (!has(p.file)) { out.push({ p, missing: true }); return; }
    const F = file(p.file), l = F.leaves.filter(x => x.str && x.key === p.path)[0];
    if (!l) { out.push({ p, gone: true }); return; }
    const raw = F.text.slice(l.s, l.e), nums = []; const re = /\d+/g; let m;
    while ((m = re.exec(raw))) nums.push({ says: Number(m[0]), s: l.s + m.index, e: l.s + m.index + m[0].length });
    out.push({ p, l, nums }); });
  return out;
}
function proseInData(T) {   /* every sentence in a live data file that says 'N batteries' with digits */
  const out = [], re = /\d+ ?batter(?:y|ies)\b/i, hold = {};
  (T.prose || []).forEach(p => { hold[p.file + '#' + p.path] = 1; });
  const skip = (T.prose_not_shown || []).map(x => ({ file: x.file, re: patRe(x.path) }));
  (T.live_data || []).forEach(f => { if (!has(f)) return; file(f).leaves.forEach(l => { if (!l.str || !re.test(l.v)) return;
    if (hold[f + '#' + l.key] || skip.some(s => (s.file === f || s.file === '*') && s.re.test(l.key))) return;
    out.push({ file: f, key: l.key, v: l.v.slice(0, 110) }); }); });
  return out;
}

/* ---------------- the sweep: a battery number in a live data file that no row holds ---------------- */
function sweep(T) {
  const out = [], S = T.sweep || {}, key = new RegExp(S.keys || 'bats', 'i');
  const not = (S.not_batteries || []).map(x => ({ file: x.file, re: patRe(x.path) }));
  ((T.catalogs || {}).files || []).forEach(c => c.paths.forEach(p => not.push({ file: c.file, re: patRe(p) })));   /* a worth in crowns: the catalog rule turns it */
  const held = {}; placed(T).forEach(x => { if (x.leaf) held[x.file + '#' + x.leaf.key] = 1; });
  (T.live_data || []).forEach(f => { if (!has(f)) return; file(f).leaves.forEach(l => {
    if (typeof l.v !== 'number' || held[f + '#' + l.key]) return;
    const names = l.path.filter(k => typeof k === 'string').slice(-3);
    if (!names.some(k => key.test(k))) return;
    if (not.some(n => (n.file === f || n.file === '*') && n.re.test(l.key))) return;
    out.push({ file: f, key: l.key, v: l.v }); }); });
  return out;
}

/* ---------------- the split (the same rule the page draws with) ---------------- */
function split(T, n) {
  n = Math.max(0, Math.round(+n || 0)); const out = [], L = T.ladder.value.slice().sort((a, b) => b.worth - a.worth);
  L.forEach(k => { if (k.only_whole) { if (n > 0 && n % k.worth === 0) { out.push({ id: k.id, n: n / k.worth }); n = 0; } return; }
    const c = Math.floor(n / k.worth); if (c > 0) { out.push({ id: k.id, n: c }); n -= c * k.worth; } });
  return out;
}
const words = (T, n) => { const s = split(T, n), by = {}; T.ladder.value.forEach(k => { by[k.id] = k; }); return s.length ? s.map(p => p.n + ' ' + (p.n === 1 ? by[p.id].name : by[p.id].many)).join(', ') : '0 AA'; };

/* ---------------- the worked sums: what multiplies a number, and how big it gets ---------------- */
function sums(T) {
  const J = f => JSON.parse(rd(f)), R = (a, b) => rowOf(T, a + '#' + b);
  const pays = Object.values(J('records/target/bb/job_pay.json').pays).map(x => x.pay), top = Math.max.apply(null, pays), low = Math.min.apply(null, pays);
  const stand = Object.values(J('records/target/bb/job_pay.json').standing.value).map(x => x.mult), ren = J('records/target/bb/renown.json').pay_mult.value;
  const econ = (T.ratios && T.ratios.shelves) || { full: 1.5, thin: 1, bare: 0.75 };
  const org = J('records/target/bb/origins.json').origins, opay = Math.max.apply(null, org.map(o => +o.pay || 0));
  const cpb = T.catalogs.crowns_per_battery, fl = T.catalogs.floor, conv = c => Math.max(fl, Math.round(c / cpb));
  const W = J('records/target/bb/weapons.json').rows, A = J('records/target/bb/armor.json'), B = J('records/target/bb/backgrounds.json').rows;
  const maxOf = (rows) => rows.reduce((a, r) => (+r.value || 0) > (+a.value || 0) ? r : a, rows[0]);
  const w = maxOf(W), b = maxOf(A.body), h = maxOf(A.head), s = maxOf(A.shields), wage = Math.max.apply(null, B.map(r => +r.daily_wage || 0));
  const night = R('records/target/bb/nightly_bill.json', 'per_man_per_night.value');
  const topWage = Math.max(1, Math.round(wage / cpb * Math.pow(1.1, 10))), firstWage = Math.max(1, Math.round(wage / cpb));
  /* ECONOMY SEVEN 12/4 (ECONOMY SIX's NEXT (a)): the top of one job is the engine's own sum: the dearest job grown by the men it deals a
     full company (BohemiaJobPay.sized at the party math's most, ECONOMY FIVE's raise, rule 491(b)), then offer() with every multiplier at
     its top, held at job_pay.json most. PUSH THE PAY was killed (rule 466(c), 'Doing way too much I don't like it') and is no part of it */
  const JP = require(path.join(ROOT, 'engine/bohemia_job_pay.js')), JPD = J('records/target/bb/job_pay.json'); JP.set(JPD);
  const PMJ = J('records/target/bb/party_math.json').job, menMax = ((PMJ && (PMJ.value || PMJ)) || {}).max || 13, best = Math.max.apply(null, stand);
  let big = null; Object.keys(JPD.pays).forEach(id => { const r = JPD.pays[id], z = JP.sized(r.pay, id, menMax, r.skulls); if (!big || z.pay > big.z.pay) big = { id: id, r: r, z: z }; });
  const shortCap = (JPD.short && JPD.short.value && JPD.short.value.cap) || 1, most = (JPD.most && JPD.most.value) || 0;
  const raw = sh => Math.round((big.z.pay + opay) * econ.full * ren.to * best * sh);
  const purse = [].concat.apply([], org.map(o => Object.values(o.batteries || {})));
  const ret = J('records/target/bb/retinue.json').followers.value.map(f => f.price);
  /* ECONOMY NINE 12/6 (WORLD 26 opened the kennel, 12/5k; rule 499(h) Battle Brothers first, rule 459 realism first): THE DOG AT THE
     KENNEL, the page's own sum (slices/bohemia_dog_stall.js roll: the shelf's priceOf of the dog's crowns times the kennel's P, then the
     town's own: engine/bohemia_stall_prices.js gearBuy), beside Battle Brothers' own wardog worth through the same kennel at ten to one */
  const HD = J('records/target/bb/hounds.json'), dog = HD.dogs.filter(d => d && !d.armored)[0], KP = HD.shops.value.kennel.P;
  const SPJ = J('records/target/bb/stall_prices.json'), sz = SPJ.size_mult.value;
  const dogAt = (crowns, m) => Math.max(fl, Math.round(Math.max(fl, Math.round(crowns * KP / cpb)) * m));
  /* ECONOMY TEN 12/6 (rules 521, 522, 524, 528): the round, the meat, the clinic's top part and the swing, each worked by the one engine
     (engine/bohemia_stall_prices.js), never a second sum */
  const SP = require(path.join(ROOT, 'engine/bohemia_stall_prices.js')), IMP = J('records/target/bb/implants.json');
  const perBat = SPJ.goods.rounds.per_unit / SPJ.goods.rounds.buy.value, gunline = 6, aMan = 12;
  const CJ = J('records/target/bb/carcass.json'), cutKg = CJ.meat_stash.kg_a_cut.value;   /* the cut is WORLD 27's */
  /* HARVEST THREE 12/15 (rule 655, ask row 1218): no flat three cuts a kill (carcass.json 'most' is gone); a bison is every cut its meat
     makes, through the harvest's own engine (engine/bohemia_harvest.js beastGoods), each sold at its own kilos */
  const bisonCuts = require(path.join(ROOT, 'engine/bohemia_harvest.js')).beastGoods(CJ, { ancient_bison: 1 }).cuts, mostP = bisonCuts.length;
  const manKg = Math.min(CJ.people.stash.kg_a_cut.value, Math.round(CJ.people.kg_a_man.value * CJ.meat_share.value));
  const kill = SP.meatPays(SPJ, 'ancient_bison', { kg: cutKg, place: 'Mob', tier: 'fortress' }), myst = SP.meatPays(SPJ, 'mystery', { kg: manKg, place: 'Mob', tier: 'fortress' });
  const eye = (IMP.implants.filter(x => x.id === 'camera_eye')[0] || {}).price, dear = SPJ.trade.goods.reduce((a, g) => g.worth > a.worth ? g : a, SPJ.trade.goods[0]);
  const clampTop = SPJ.trade.swing.clamp.value[1], carryAt = { place: 'Volunteers', tier: 'fortress', attached: 3 };
  const out = {
    a_fight_of_rounds: { is: Math.ceil(gunline * aMan / perBat), how: 'rule 521, one pool: ' + perBat + ' rounds for a battery at the stall, so a gunline of ' + gunline + ' that each fire ' + aMan + ' rounds in a fight (a burst of six is six) burns ' + (gunline * aMan) + ' rounds' },
    a_kill_of_meat_at_the_stew: { is: bisonCuts.reduce((a, c) => a + SP.meatPays(SPJ, 'ancient_bison', { kg: c.kg, place: 'Mob', tier: 'fortress' }).pays, 0), how: 'rules 522, 655: the best kill (a bison, ' + SPJ.meat.per_kg.value.ancient_bison + ' a kilo) gives every cut its meat makes, ' + mostP + ' of about ' + cutKg + ' kilos (WORLD 27\'s cut, carcass.json; HARVEST THREE: no flat three), fresh, at the Mob\'s stew pot (x' + SPJ.meat.buyers.value.stew + ', a fortress): ' + kill.pays + ' a cut, sold inside a day or it is gone. Over the board\'s best job only for a crew that spends the hours on it, has the room for every cut and sells it all before it turns; how much meat one town buys in a day is ECONOMY\'s to rule' },
    a_sack_of_mystery_meat: { is: myst.pays, how: 'rule 522(d): a fallen man\'s sack (' + manKg + ' kilos: his ' + CJ.people.kg_a_man.value + ' kg at the beasts\' meat share) at ' + SPJ.meat.mystery.per_kg.value + ' a kilo, sold quietly at the Mob\'s stew pot (x' + SPJ.meat.mystery.pays.value + '); the Church refuses it, a town with no stew pot will not take it' },
    the_top_implant: { is: eye, how: 'rule 524: the camera eye, at any fortress\'s clinic from day one (PERKS SIX\'s implant_clinic.json), the part\'s own price; ' + Math.round(J('records/target/bb/ours.json').implant_fitting.value.goes_wrong * 100) + ' fittings in 100 go wrong (ours.json implant_fitting, TUNING\'s): ' + J('records/target/bb/ours.json').implant_fitting.value.debuff_days + ' days of an injury, never death' },
    a_trade_good_at_the_top_of_its_swing: { is: Math.min(Math.round(dear.worth * SP.townMult(SPJ, carryAt) * SPJ.trade.not_made.value.buy * clampTop) - 1, Math.floor(dear.worth * SP.townMult(SPJ, carryAt) * SPJ.trade.not_made.value.sell * clampTop)), how: 'rule 528(b): one ' + dear.id + ' (worth ' + dear.worth + ', calm ' + SP.tradeSell(SPJ, dear.id, carryAt) + ' there) sold at a fortress with three working places beside it that does not make it, at the top of the swing (x' + clampTop + ': short, the road cut and the season all at once), under what that stall charges for it the same day; bought in a glut at its maker it is about ' + Math.round(dear.worth * SPJ.size_mult.value.camp * SPJ.trade.swing.clamp.value[0]) },
    job_day_one: { is: Math.round((top + opay) * econ.full), how: 'the dearest board job (' + top + ') + the origin\'s bonus (' + opay + '), on FULL SHELVES (x' + econ.full + '), nobody knows you yet (x' + ren.from + '), a town that does not know you (x1)' },
    job_at_the_top: { is: JP.offer(big.z.pay, { add: opay, mult: econ.full, renown: ren.to, standing: best }), how: 'the dearest killing job (' + big.id + ', ' + big.r.pay + ') paid for the ' + menMax + ' men it deals a full company (x' + big.z.size + ' on its fights: ' + big.z.pay + '), on FULL SHELVES (x' + econ.full + ') at the top of CLOUT (x' + ren.to + ' at ' + ren.at + ') in a town that calls you family (x' + best + '): ' + raw(1) + (most && raw(1) > most ? ', held at the ceiling ' + most : '') },
    job_short_at_the_top: { is: JP.offer(big.z.pay, { add: opay, mult: econ.full, renown: ren.to, standing: best, short: shortCap }), how: 'and the valley short of what it brings (x' + shortCap + '): ' + raw(shortCap) + (most && raw(shortCap) > most ? ', held at the ceiling ' + most : '') + ': the most one job can ever pay' },
    job_smallest: { is: Math.max(1, Math.round(low * econ.bare * Math.min.apply(null, stand))), how: 'the smallest board job (' + low + ') on BARE SHELVES (x' + econ.bare + ') in a town that hates you (x' + Math.min.apply(null, stand) + ')' },
    a_mans_night_fed: { is: night, how: 'food and water for one man for one night' },
    a_hired_mans_night_first: { is: night + firstWage, how: 'fed (' + night + ') and paid, the best-paid kind of man at level 1 (' + firstWage + ')' },
    a_hired_mans_night_top: { is: night + topWage, how: 'fed (' + night + ') and paid, the best-paid kind of man at level 11 (' + topWage + ')' },
    dearest_weapon: { is: conv(w.value), how: w.id + ', ' + w.value + ' crowns of worth at ' + cpb + ' to one' },
    dearest_body_armour: { is: conv(b.value), how: b.id + ', ' + b.value + ' crowns of worth' },
    dearest_helmet: { is: conv(h.value), how: h.id + ', ' + h.value + ' crowns of worth' },
    dearest_shield: { is: conv(s.value), how: s.id + ', ' + s.value + ' crowns of worth' },
    start_purse_least: { is: Math.min.apply(null, purse), how: 'the poorest start (the fight pit, bare shelves)' },
    start_purse_most: { is: Math.max.apply(null, purse), how: 'the richest start (the lab rats, full shelves)' },
    retinue_least: { is: Math.min.apply(null, ret), how: 'the cheapest of the eighteen who join the camp' },
    retinue_most: { is: Math.max.apply(null, ret), how: 'the dearest of the eighteen' },
    a_dog_at_the_kennel: { is: dogAt(dog.price.crowns, 1), how: 'the ' + dog.name + ' (' + dog.price.aa + ', a real trained guard dog in working days, as every gun) at a kennel\'s ' + KP + ' (Battle Brothers\' kennel) and the market\'s own 1: ' + dogAt(dog.price.crowns, sz.camp) + ' at a camp\'s size, ' + dogAt(dog.price.crowns, sz.town) + ' at a town\'s, before its card and its standing' },
    a_dog_bb_own: { is: dogAt(dog.worth_bb.crowns, 1), how: 'Battle Brothers\' own wardog (worth ' + dog.worth_bb.crowns + ' crowns) through the same kennel at ' + cpb + ' to one: ours is ' + (dog.price.crowns / dog.worth_bb.crowns).toFixed(2) + ' times it, kept by realism (ECONOMY NINE 12/6)' }
  };
  Object.keys(out).forEach(k => { out[k].paid = words(T, out[k].is); });
  return out;
}

/* ---------------- check: every fault, in plain words ---------------- */
/* ---------------- rule 463: the split-into-kinds drawing of money is dead; this finds it coming back ---------------- */
const DEAD = [
  { re: /bohemia_the_battery\.js/, what: 'loads the dead drawing (slices/bohemia_the_battery.js)' },
  { re: /battery_ladder\//, what: 'draws a picture of the dead ladder (battery_ladder/)' },
  { re: /class=["'][^"']*\bbsum\b|classList\.add\(\s*['"]bsum|['"]bsum-(?:k|w|host|s)['"]|\.bsum-k\b|data-bsum/, what: 'the dead drawing\'s classes (bsum)' },
  { re: /\b(?:CAR BATTER(?:Y|IES)|TOOL PACKS?)\b[^\n]{0,40}\b(?:TOOL PACKS?|PHONE BATTER(?:Y|IES)|AA)\b/, what: 'a sum written as kinds of battery (car batteries, tool packs, AA)' }
];
function deadShape(T) {
  const out = [];
  ['slices/bohemia_the_battery.js', 'slices/battery_ladder'].forEach(f => { if (has(f)) out.push(f + ' is back in slices/ (its place is graveyard/THREE_BATTERIES_11_20_26/)'); });
  (T.live_code || []).concat(T.live_pages || []).filter((f, i, a) => a.indexOf(f) === i).forEach(f => { if (!has(f)) return; const t = file(f).text;
    DEAD.forEach(d => { const m = d.re.exec(t); if (m && !inComment(t, m.index)) out.push(f + ':' + lineOf(t, m.index) + ' ' + d.what + ' [' + t.slice(Math.max(0, m.index - 30), m.index + 50).replace(/\s+/g, ' ') + ']'); }); });
  return out;
}
function check(T, opts) {
  opts = opts || {}; const bad = [], rows = T.rows || {};
  /* 1 every place is the table's number */
  const seen = {};
  placed(T).forEach(x => {
    if (x.missing) return bad.push('PLACE: ' + x.file + ' is not on disk (a place the table names)');
    if (x.empty) return bad.push('PLACE: ' + x.file + ' ' + x.place.paths.join(' | ') + ' matches nothing (the place moved: fix the path, then seed)');
    const v = (rows[x.file] || {})[x.leaf.key]; seen[x.file + '#' + x.leaf.key] = 1;
    if (v === undefined) return bad.push('NOT IN THE TABLE: ' + x.file + ' ' + x.leaf.key + ' = ' + x.leaf.v + ' (run seed, or it is a new number: give it a row)');
    if (!numEq(v, x.leaf.v)) bad.push('NOT THE TABLE\'S NUMBER: ' + x.file + ' ' + x.leaf.key + ' says ' + x.leaf.v + ', the table says ' + v + ' (run stamp)');
  });
  Object.keys(rows).forEach(f => Object.keys(rows[f]).forEach(k => { if (!seen[f + '#' + k]) bad.push('A ROW WITH NO PLACE: ' + f + ' ' + k + ' = ' + rows[f][k] + ' (the place is gone: take the row out, or fix the path)'); }));
  /* 2 every typed copy in code says the table's number */
  const hits = copyHits(T), spans = {};
  hits.forEach(h => {
    if (h.missing) return bad.push('COPY: ' + h.c.file + ' is not on disk');
    if (h.none) return bad.push('COPY GONE: ' + h.c.file + ' /' + h.c.find + '/ matches nothing (' + h.c.what + ')');
    (spans[h.c.file] = spans[h.c.file] || []).push([h.at, h.end]);
    const w = want(T, h.c); if (h.c.find.indexOf('(') < 0 || h.raw == null) return;
    if (w === undefined) return bad.push('COPY WITH NO NUMBER: ' + h.c.file + ' /' + h.c.find + '/ names ' + (h.c.row || h.c.ladder || h.c.rule || h.c.leaf) + ', which the table does not hold');
    if (!numEq(w, h.says)) bad.push('A TYPED COPY IS NOT THE TABLE\'S NUMBER: ' + h.c.file + ':' + lineOf(file(h.c.file).text, h.at) + ' says ' + h.raw + ', the table says ' + w + ' (' + h.c.what + '; run stamp)');
  });
  (T.copies || []).forEach((c, n) => { if (c.n != null) { const k = hits.filter(h => h.n === n && !h.none && !h.missing).length; if (k !== c.n) bad.push('COPY COUNT: ' + c.file + ' /' + c.find + '/ matched ' + k + ' times, the table expects ' + c.n + ' (' + c.what + ')'); } });
  /* 3 a number typed into live code that no copy holds */
  typedInCode(T).forEach(t => { if (!(spans[t.file] || []).some(s => t.at >= s[0] && t.end <= s[1])) bad.push('TYPED IN CODE, NOT FROM THE TABLE: ' + t.file + ':' + lineOf(file(t.file).text, t.at) + ' ' + t.what + ' [' + t.near + ']'); });
  /* 4 the number inside a sentence */
  proseHits(T).forEach(h => {
    if (h.missing) return bad.push('PROSE: ' + h.p.file + ' is not on disk');
    if (h.gone) return bad.push('PROSE GONE: ' + h.p.file + ' ' + h.p.path + ' is not a sentence any more');
    const w = (h.p.nums || []).map(x => typeof x === 'number' ? x : want(T, { row: x }));
    if (w.length !== h.nums.length) return bad.push('PROSE: ' + h.p.file + ' ' + h.p.path + ' holds ' + h.nums.length + ' numbers, the table names ' + w.length);
    h.nums.forEach((n, i) => { if (w[i] === undefined) bad.push('PROSE WITH NO ROW: ' + h.p.file + ' ' + h.p.path + ' names ' + h.p.nums[i]); else if (!numEq(Math.abs(w[i]), n.says)) bad.push('THE NUMBER IN A SENTENCE IS NOT THE TABLE\'S: ' + h.p.file + ' ' + h.p.path + ' says ' + n.says + ', the table says ' + Math.abs(w[i]) + ' (run stamp: it moves the number, never a word)'); });
  });
  proseInData(T).forEach(p => bad.push('A SENTENCE WITH A TYPED NUMBER OF BATTERIES, NOT TIED TO A ROW: ' + p.file + ' ' + p.key + ' [' + p.v + ']'));
  /* 5 the sweep */
  sweep(T).forEach(s => bad.push('A BATTERY NUMBER OUTSIDE THE TABLE: ' + s.file + ' ' + s.key + ' = ' + s.v + ' (give it a place in the table\'s where, or name it in sweep.not_batteries with why)'));
  /* 6 the bands */
  const B = T.bands || {};
  placed(T).forEach(x => { if (!x.leaf) return; const b = B[x.place.band]; if (!b) { if (x.place.band) bad.push('NO SUCH BAND: ' + x.place.band + ' (' + x.file + ')'); return; }
    const v = Math.abs((rows[x.file] || {})[x.leaf.key]); if (v === 0 && b.zero_ok) return;
    if (!(v >= b.min && v <= b.max)) bad.push('OUT OF ITS BAND: ' + x.file + ' ' + x.leaf.key + ' = ' + v + ', ' + x.place.band + ' is ' + b.min + ' to ' + b.max + ' (' + b.say + ')'); });
  /* 7 the ladder: the unit is there (the four are what a thing he can hold is worth: words and research, never pictures) */
  const L = (T.ladder.value || []).slice().sort((a, b) => a.worth - b.worth);
  if (!L.length || L[0].worth !== 1 || L[0].id !== T.unit.id) bad.push('THE LADDER: its smallest is not the unit (one ' + T.unit.id + ')');
  /* 7b THE THREE BATTERIES ARE DEAD (rule 463, Paolo 11/20: 'I dont like how u made the new battery shit like 3 batteries thats so
     fucking ugly'; graveyard/POSTMORTEM_THE_THREE_BATTERIES_11_20_26.txt): no live page loads the drawing, no live code draws a sum
     split into kinds of battery, and the drawing's files are not back in slices/ (A DEAD SHAPE DOES NOT COME BACK UNDER A NEW NAME) */
  deadShape(T).forEach(x => bad.push('THE THREE BATTERIES ARE DEAD (rule 463): ' + x));
  /* 8 the worked sums are what the table says */
  let S = null; try { S = sums(T); } catch (e) { bad.push('THE WORKED SUMS could not be worked: ' + e.message); }
  if (S) { Object.keys(T.sums || {}).forEach(k => { if (!S[k]) return bad.push('A WORKED SUM NOBODY WORKS: ' + k); if (!numEq(S[k].is, T.sums[k].is)) bad.push('A WORKED SUM MOVED: ' + k + ' is ' + S[k].is + ' now, the table says ' + T.sums[k].is + ' (run seed and read what changed)'); });
    Object.keys(S).forEach(k => { if (!(T.sums || {})[k]) bad.push('A WORKED SUM NOT IN THE TABLE: ' + k + ' = ' + S[k].is + ' (run seed)'); });
    const cap = (T.bands.one_job || {}).max; if (cap && S.job_short_at_the_top.is > cap) bad.push('THE BIGGEST JOB pays ' + S.job_short_at_the_top.is + ', over the table\'s ' + cap);
    const most = ((JSON.parse(rd('records/target/bb/job_pay.json')).most) || {}).value; if (cap && most !== cap) bad.push('THE CEILING the game holds one job at (job_pay.json most ' + most + ') is not the table\'s band for one job (' + cap + ')'); }
  return bad;
}

/* ---------------- seed and stamp ---------------- */
function seed(T) {
  const rows = {}, moved = [];
  placed(T).forEach(x => { if (!x.leaf) return; (rows[x.file] = rows[x.file] || {})[x.leaf.key] = x.leaf.v;
    const was = ((T.rows || {})[x.file] || {})[x.leaf.key]; if (was === undefined) moved.push('+ ' + x.file + ' ' + x.leaf.key + ' = ' + x.leaf.v); else if (!numEq(was, x.leaf.v)) moved.push('~ ' + x.file + ' ' + x.leaf.key + ' ' + was + ' -> ' + x.leaf.v); });
  Object.keys(T.rows || {}).forEach(f => Object.keys(T.rows[f]).forEach(k => { if (!rows[f] || rows[f][k] === undefined) moved.push('- ' + f + ' ' + k); }));
  T.rows = rows; const S = sums(T); T.sums = {}; Object.keys(S).forEach(k => { T.sums[k] = S[k]; });
  T.count = { rows: Object.keys(rows).reduce((a, f) => a + Object.keys(rows[f]).length, 0), files: Object.keys(rows).length, copies: (T.copies || []).length, prose: (T.prose || []).length };
  return moved;
}
function stamp(T) {
  const moved = [], put = (f, s, e, txt) => file(f).edits.push([s, e, txt]);
  placed(T).forEach(x => { if (!x.leaf) return; const v = (T.rows[x.file] || {})[x.leaf.key]; if (v === undefined || numEq(v, x.leaf.v)) return; put(x.file, x.leaf.s, x.leaf.e, String(v)); moved.push(x.file + ' ' + x.leaf.key + ' ' + x.leaf.v + ' -> ' + v); });
  copyHits(T).forEach(h => { if (h.none || h.missing || h.raw == null) return; const w = want(T, h.c); if (w === undefined || numEq(w, h.says)) return; put(h.c.file, h.gs, h.ge, String(w)); moved.push(h.c.file + ':' + lineOf(file(h.c.file).text, h.at) + ' ' + h.raw + ' -> ' + w + ' (' + h.c.what + ')'); });
  proseHits(T).forEach(h => { if (!h.nums) return; const w = (h.p.nums || []).map(x => typeof x === 'number' ? x : want(T, { row: x })); if (w.length !== h.nums.length) return;
    h.nums.forEach((n, i) => { if (w[i] === undefined || numEq(Math.abs(w[i]), n.says)) return; put(h.p.file, n.s, n.e, String(Math.abs(w[i]))); moved.push(h.p.file + ' ' + h.p.path + ' ' + n.says + ' -> ' + Math.abs(w[i]) + ' (the number in the sentence)'); }); });
  Object.keys(FILES).forEach(f => { const F = FILES[f]; if (!F.edits.length) return; F.edits.sort((a, b) => b[0] - a[0]); let t = F.text; F.edits.forEach(e => { t = t.slice(0, e[0]) + e[2] + t.slice(e[1]); }); fs.writeFileSync(path.join(ROOT, f), t); delete FILES[f]; });
  return moved;
}

/* ---------------- list: the whole inventory as a page ---------------- */
function list(T) {
  const o = [], rows = T.rows || {}, by = {};
  placed(T).forEach(x => { if (!x.leaf) return; const k = (T.where.indexOf(x.place)); (by[k] = by[k] || []).push(x); });
  o.push('| # | where it lives | what it is | how many | from | to | band |', '|---|---|---|---|---|---|---|');
  T.where.forEach((pl, k) => { const xs = by[k] || [], vs = xs.map(x => rows[x.file][x.leaf.key]);
    o.push('| ' + (k + 1) + ' | `' + pl.file.replace('records/target/', '') + '` ' + pl.paths.map(p => '`' + p + '`').join(' ') + ' | ' + pl.what + ' | ' + vs.length + ' | ' + (vs.length ? Math.min.apply(null, vs) : '') + ' | ' + (vs.length ? Math.max.apply(null, vs) : '') + ' | ' + (pl.band || (pl.unit === 'ratio' ? 'a ratio' : '')) + ' |'); });
  return o.join('\n');
}

module.exports = { load, pageScripts, deadShape, save, check, seed, stamp, sums, split, words, list, placed, copyHits, typedInCode, sweep, proseHits, leaves, TABLE, ROOT, reset: () => { Object.keys(FILES).forEach(k => delete FILES[k]); } };
if (require.main === module) {
  const cmd = process.argv[2] || 'check', T = load();
  if (cmd === 'seed') { const m = seed(T); save(T); console.log(m.join('\n') || 'nothing moved'); console.log('THE TABLE: ' + T.count.rows + ' numbers in ' + T.count.files + ' files, ' + T.count.copies + ' typed copies, ' + T.count.prose + ' sentences'); }
  else if (cmd === 'stamp') { const m = stamp(T); console.log(m.join('\n') || 'nothing to move: every place is the table\'s number'); }
  else if (cmd === 'list') console.log(list(T));
  else if (cmd === 'sums') { const S = sums(T); Object.keys(S).forEach(k => console.log(k.padEnd(28) + String(S[k].is).padStart(6) + '  ' + S[k].paid.padEnd(52) + S[k].how)); }
  else { const bad = check(T); bad.forEach(b => console.log('  FAULT ' + b)); console.log('THE BATTERY TABLE: ' + (bad.length ? bad.length + ' faults' : 'every number is the table\'s')); process.exit(bad.length ? 1 : 0); }
}
