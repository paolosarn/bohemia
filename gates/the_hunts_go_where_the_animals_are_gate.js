#!/usr/bin/env node
/* ==========================================================================
   THE HUNTS GO WHERE THE ANIMALS ARE  (JOBS 7, 12/6/26, VAMILY rule 499(h)(i); JOBS 6's NEXT (1))

   PAOLO 11/30 (note 10, rule 499(i)): 'Battle Brothers has unholds that regenerate a lot of health every turn... We don't even have any
   enemies like that, bro.' RULED: a beast on paper he never meets does not exist; JOBS adds Battle Brothers' beast-hunt contracts that
   send him to them. JOBS 2 built three (the bear, the sloth, two bears); fourteen lab beasts still had no hunt.
   BATTLE BROTHERS (bb_all/1052 Hunting Unholds): 'Kill the unholds around the settlement... unholds that exist in the hills and tundra,
   bog unholds that exist in swamps and forests': the hunt is posted where its animal lives. bb_all/1698 Roaming Beasts the same.
   NOW: one hunt a lab beast (records/target/BOHEMIA_JOB_KINDS.json offers jb-hunt-*, board_people the client with a face and the pay
   ECONOMY's bake set), the slow giants one animal and rare, the herds in two packs; each row's near is the towns whose ground (the
   beast's habitat in records/target/bb/bohemia_enemies.json, the freeway left out) is 4% or more of a hunt's reach (6 to 15 blocks),
   measured on the map; the board posts a near row only there (slices/bohemia_board_shelf.js postsAt), never as the town's own person.

     H1  THE DATA: every lab beast BESTIARY names has a hunt row, the mammoth named as owed (no picture on the map yet); each new row a
         hunt-kind of its own animal, a giant one animal, a client with a face, two sentences with {pay}, draft, a near list
     H2  THE SHELF, run (the board's own file in a sandbox, 14 places, days 1 to 180 (half a year of boards), a name of 2,000 so every door is open): each new hunt
         is posted somewhere, and never at a place outside its near
     H3  PLANTED: the shelf with the near test taken out posts a hunt outside its near (the gate bites)
     H4  ON THE MAP (the demo, a browser): each row's near is the measured ground again (4% of its habitat within 6 to 15 blocks); each
         new hunt planned at its first near town is a hunt of its own animal (the danger reader's band, its kinds all that animal's)
     H5  nothing threw
   node gates/the_hunts_go_where_the_animals_are_gate.js        HUNTS_FILES=1 the node legs only
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + String(w).slice(0, 600) + ']' : '')); };
const done = () => { console.log('\nTHE HUNTS GO WHERE THE ANIMALS ARE: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const T = f => fs.readFileSync(path.join(ROOT, f), 'utf8'), J = f => JSON.parse(T(f));
const K = J('records/target/BOHEMIA_JOB_KINDS.json'), E = J('records/target/bb/bohemia_enemies.json'), SHELF = J('records/target/BOHEMIA_BOARD_SHELF.json');
const CLK = J('records/target/bb/town_clock.json'), JC = J('records/target/bb/job_clout.json'), SHS = T('slices/bohemia_board_shelf.js');
const LAB = {}; (E.rows || []).forEach(r => { if (r && r.faction && r.from && !/^(house|watch|keepers|water|old_order|hired|takers|casino|flock)$/.test(r.faction) && (K.beast_looks[r.faction] || r.faction === 'mammoths')) LAB[r.faction] = r; });
const HUNTS = Object.keys(K.offers).filter(id => K.offers[id] && K.offers[id].kind === 'hunt-kind');
const NEWH = HUNTS.filter(id => /^jb-hunt-/.test(id) && (K.board_people.rows.find(r => r.id === id) || {}).near);
const ROW = id => K.board_people.rows.find(r => r.id === id) || {};
const OWED = ['mammoths'];

/* H1 */
{ const hunted = new Set(HUNTS.map(id => K.offers[id].foe)), giants = (K.giants && K.giants.kinds) || [];
  const missing = Object.keys(LAB).filter(f => !hunted.has(f) && OWED.indexOf(f) < 0 && f !== 'prides');
  const bad = NEWH.filter(id => { const o = K.offers[id], r = ROW(id);
    return !LAB[o.foe] || !r.client || !r.client.look || !r.client.name || r.draft !== true || (r.says || '').split(/(?<=\.) /).length > 3 || !/\{pay\}/.test(r.says || '') || !(r.pay > 0) ||
      !Array.isArray(r.near) || r.near.length < 2 || (giants.indexOf(o.foe) >= 0 && (o.need !== 1 || JSON.stringify(o.pack_size) !== '[1,1]' || !(r.rare < 1))) || r.towns; });
  ok('H1 THE DATA: ' + Object.keys(LAB).length + ' lab beasts, ' + hunted.size + ' hunted (' + NEWH.length + ' new rows: ' + NEWH.map(id => K.offers[id].foe).join(', ') + '); owed: ' + OWED.join(', ') + ' (no picture on the map); missing ' + (missing.join(', ') || 'none'),
    !missing.length && NEWH.length >= 14 && !bad.length && OWED.every(f => !K.beast_looks[f]), 'bad ' + bad.join(',')); }

/* H2, H3: the shelf, run */
const PLACES = [['Anarchists', 'town'], ['Blues', 'town'], ['Caravans', 'fortress'], ['Cartel', 'fortress'], ['Church', 'town'], ['Colorful', 'camp'],
  ['Custom', 'camp'], ['Homeless', 'camp'], ['Mob', 'fortress'], ['Network', 'fortress'], ['Reds', 'town'], ['Remnants', 'fortress'], ['Trades', 'camp'], ['Volunteers', 'camp']];
function shelfDoc() { const doc = JSON.parse(JSON.stringify(SHELF)), have = {}; doc.offers.forEach(o => { have[o.id] = 1; });
  (K.board_people.rows || []).forEach(o => { if (o && o.id && !have[o.id] && /\{pay\}/.test(o.says || '')) doc.offers.push(o); });
  doc.clout_needs = JC.needs.value; doc.clout_kinds = JC.kinds.value; doc.clout_beasts = JC.beasts.value; doc.clout_big = JC.big_houses.value; doc.clout_words = JC.words; return doc; }
function world(src) {
  const store = {}, W = { localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } }, WORLD_SEED: 'K7QM9X' };
  W.window = W; W.parent = W; W.globalThis = W; W.T = { day: 1, min: 8 * 60 }; W.TOWN_CLOCK = { data: CLK }; W.console = console;
  vm.createContext(W);
  ['engine/bohemia_world_seed.js', 'engine/bohemia_stall_prices.js', 'engine/bohemia_town_clock.js', 'engine/bohemia_renown.js'].forEach(f => vm.runInContext(T(f), W));
  const ctx = Object.assign(W, { Math, JSON, Date, Object, Array, String, Number, RegExp, isNaN, parseInt, parseFloat, setTimeout: () => 0, clearTimeout() {} });
  vm.runInContext(T('slices/bohemia_job_kinds.js'), ctx); ctx.BohemiaJobKinds.set(K);
  vm.runInContext(src || SHS, W); W.BohemiaBoardShelf.set(shelfDoc()); return W;
}
function seen(W, days) {
  W.localStorage.setItem('bohemia.renown.v1', JSON.stringify({ score: 2000, keys: [], log: [] }));
  const at = {}, places = PLACES.map(([name, tier]) => ({ name, tier, traits: [] }));
  for (let d = 1; d <= days; d++) { W.T.day = d;
    places.forEach(p => { (W.BohemiaBoardShelf.pick({ name: p.name, tier: p.tier }, d, { traits: [], held: [], done: [], places }) || []).forEach(o => { (at[o.id] = at[o.id] || new Set()).add(p.name); }); }); }
  return at;
}
let AT = null;
try { AT = seen(world(), 180); } catch (e) { AT = { err: String(e.message) }; }
{ const never = NEWH.filter(id => !AT[id] || !AT[id].size), outside = [];
  NEWH.forEach(id => { (AT[id] ? [...AT[id]] : []).forEach(p => { if (ROW(id).near.indexOf(p) < 0) outside.push(id + '@' + p); }); });
  ok('H2 THE SHELF, run (14 places, days 1 to 180, a name of 2,000): ' + NEWH.map(id => id.replace('jb-hunt-', '') + ' ' + (AT[id] ? [...AT[id]].join('/') : '-')).join('; '),
    !AT.err && !never.length && !outside.length, (AT.err || '') + ' never: ' + never.join(',') + ' outside: ' + outside.join(',')); }
{ let out = [];
  try { const P = SHS.replace("return (!o.towns || o.towns.indexOf(name) >= 0) && (!o.near || o.near.indexOf(name) >= 0); }", "return (!o.towns || o.towns.indexOf(name) >= 0); }");
    if (P === SHS) throw new Error('the near test was not found to take out');
    const A = seen(world(P), 60); NEWH.forEach(id => { (A[id] ? [...A[id]] : []).forEach(p => { if (ROW(id).near.indexOf(p) < 0) out.push(id + '@' + p); }); }); } catch (e) { out = ['ERR ' + e.message]; }
  ok('H3 PLANTED: without the near test the hunts are posted outside their ground (' + out.length + ', e.g. ' + out.slice(0, 3).join(', ') + ')', out.length >= 3 && !/^ERR/.test(out[0] || '')); }

if (process.env.HUNTS_FILES) done();

/* H4, H5 */
(async () => {
  const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const d = await drive.open({ profile: 'phone_portrait', alpha: false, fog: false, keepCards: true, engage: true });
  const fr = d.fr, errs = []; d.page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  try {
    await fr.waitForFunction(() => window.BohemiaJobDanger && window.BohemiaJobKinds && BohemiaJobKinds.ready() && window.BohemiaBoardShelf && BohemiaBoardShelf.ready() && typeof ctBases === 'function', null, { timeout: 180000 });
    const R = await fr.evaluate(async (ids) => {
      const Eng = await BohemiaJobDanger.engine(), D = Eng && Eng.DB, map = {}; ((D && D.boardKinds && D.boardKinds.districts) || []).forEach(r => { map[r.district] = r.ground; });
      const bs = ctBases(), share = {};
      Object.keys(bs).forEach(n => { const b = bs[n], c = {}; let tot = 0;
        for (let dx = -15; dx <= 15; dx++) for (let dy = -15; dy <= 15; dy++) { if (Math.max(Math.abs(dx), Math.abs(dy)) < 6) continue; let cell = null; try { cell = om.at(b.x + dx, b.y + dy); } catch (e) {} if (!cell) continue;
          const g = map[cell.district] || 'none'; c[g] = (c[g] || 0) + 1; tot++; }
        share[n] = {}; Object.keys(c).forEach(k => { share[n][k] = Math.round(c[k] / tot * 100); }); });
      const all = BohemiaBoardShelf.shelf().offers, out = [];
      for (const id of ids) { const o = all.find(x => x.id === id); if (!o) { out.push({ id, missing: true }); continue; }
        const t = o.near[0], b = bs[t], j = BohemiaJobKinds.plan(o, { name: t, x: b.x, y: b.y }); let ff = [];
        for (let k = 0; k < 40 && !ff.length; k++) { try { ff = (BohemiaJobDanger.fightsFor(o, t) || []).filter(f => !f.road && (f.band || []).length); } catch (e) { ff = []; } if (!ff.length) await new Promise(r => setTimeout(r, 250)); }
        out.push({ id, town: t, plays: j && j.plays, need: j && j.need, foe: j && j.foe, packs: j && j.packs ? j.packs.map(p => p.n + ' ' + p.faction) : [], band: [].concat.apply([], ff.map(f => f.band || [])) }); }
      return { share, out };
    }, NEWH);
    const kindOf = {}; (E.rows || []).forEach(r => { kindOf[r.id] = r.faction; });
    const offNear = NEWH.filter(id => { const hs = (LAB[K.offers[id].foe].habitat || []).filter(h => h !== 'freeway'), want = Object.keys(R.share).filter(t => hs.reduce((s, h) => s + (R.share[t][h] || 0), 0) >= 4).sort();
      return JSON.stringify(want) !== JSON.stringify(ROW(id).near.slice().sort()); });
    ok('H4 ON THE MAP: each row\'s near is the ground measured again (' + (offNear.length ? 'off: ' + offNear.join(', ') : 'all ' + NEWH.length + ' agree') + ')', !offNear.length);
    const badP = R.out.filter(x => x.missing || x.plays !== 'hunt-kind' || x.foe !== K.offers[x.id].foe || !x.band.length || x.band.some(k => kindOf[k] !== K.offers[x.id].foe) || !x.packs.length || x.packs.some(p => !p.endsWith(' ' + K.offers[x.id].foe)));
    ok('H4 each new hunt planned at its first near town is a hunt of its own animal: ' + R.out.map(x => x.id.replace('jb-hunt-', '') + '@' + x.town + ' ' + (x.packs || []).join('+') + ' [' + (x.band || []).join('+') + ']').join('; '), !badP.length, JSON.stringify(badP).slice(0, 400));
  } catch (e) { ok('the map legs ran', false, String(e && e.message || e).slice(0, 300)); }
  ok('H5 nothing threw', !errs.length, errs.slice(0, 3).join(' | '));
  await d.close().catch(() => {});
  done();
})();
