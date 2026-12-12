#!/usr/bin/env node
/* NOT EVERY TOWN HAS THE SAME STUFF (WORLD 19, 12/1/26; VAMILY rule 503, Paolo 12/1: 'Not all of them have armory. Not all of them have
   weapons. There's a mix. That's why you want to go explore.'). Every settlement rolls its own shops the Battle Brothers way, by its size
   and its kind, once a game (engine/bohemia_town_mix.js, records/target/bb/town_mix.json, from the coordinator's count of Battle Brothers'
   own settlement scripts, records/BOHEMIA_BATTLE_BROTHERS_THE_TOWN_MIX_12_1_26.md).
     STATIC (node)
     M1 the data: the 46 northern files, every 'one' a whole (its odds sum to one), every Battle Brothers building translated (or null),
        every place's kind a file at all three sizes, his own place (Custom) never rolled
     M2 BATTLE BROTHERS' OWN ODDS: every file rolled 20,000 times gives every building within 2.5 points of the record's per-file table
        (s4, read from the record itself); PLANTED: a file with its 'one' read as separate rolls is red
     M3 the slots: four shops inland, three on the coast (the port), a building past them dropped with its slot
     M4 the translation: a fletcher is the gun shop, a temple the doctor, a taxidermist nothing; a camp's gun and armour shops are its
        one stall; dogs and training rolled and kept but opened by no town yet
     M5 no two alike: over 400 games of the fourteen places, no two places of one game open the same shops; the cost is printed
     M6 the shape survives: fortresses keep gear (a gun shop and an armour shop in most), camps are thin (under one and a half shops on
        average), the Church and the Volunteers always have their doctor
     M7 one roll a game: the same seed rolls the same mix, another seed another
     M8 the page: the module and the data loaded by the map, rolled once a game, handed to the town in its open message with its name,
        the bench keeps every shop, the town screen closes only what the town did not roll, his map remembers and says it on a held
        finger; no copy of the roll in a page
     ON THE PAGE (the demo, a phone upright, THE STRANGER'S GAME: fog on)
     P1 the valley's places rolled: thirteen (his own place not), none alike
     P2 three towns walked into: each opens exactly what it rolled (plus the hall, the board, the stall, the lot), a shop it did not roll
        has no door and its building stands as a plain dark building (WORLD 33, rule 620: no shutter, no X); the bench (fog off) opens every shop as before
     P3 his map remembers: after the visit a held finger on the town says what it had; a town not walked into says nothing
     P4 nothing threw
   Run: node gates/not_every_town_has_the_same_stuff_gate.js [static] */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + String(w).slice(0, 500) + ']' : '')); };
const M = require(path.join(ROOT, 'engine', 'bohemia_town_mix.js'));
const F = JSON.parse(fs.readFileSync(path.join(ROOT, 'records', 'target', 'bb', 'town_mix.json'), 'utf8'));
const PLACES = [['Anarchists', 'town'], ['Blues', 'town'], ['Caravans', 'fortress'], ['Cartel', 'fortress'], ['Church', 'town'], ['Colorful', 'camp'], ['Custom', 'camp'],
  ['Homeless', 'camp'], ['Mob', 'fortress'], ['Network', 'fortress'], ['Reds', 'town'], ['Remnants', 'fortress'], ['Trades', 'camp'], ['Volunteers', 'camp']].map(([name, tier]) => ({ name, tier }));
const COLS = ['armorer', 'weaponsmith', 'fletcher', 'temple', 'barber', 'kennel', 'tavern', 'training', 'taxidermist'];

function statics() {
  console.log('\n-- static --');
  const files = F.files || {}, names = Object.keys(files);
  let wholes = true, transl = true; for (const k of names) for (const st of files[k]) { if (st[0] === 'one' && Math.abs(st[1].reduce((a, b) => a + b[1], 0) - 1) > 0.002) wholes = false;
    const bs = st[0] === 'one' ? st[1].map(x => x[0]).filter(Boolean) : [st[1]]; for (const b of bs) if (!(b in F.translate)) transl = false; }
  const kinds = Object.keys(F.kinds).filter(k => k[0] !== '_'); let twins = true; for (const k of kinds) for (const sz of ['small', 'medium', 'large']) { const tw = sz + '_' + F.kinds[k].kind; if (!files[tw] && !(F.missing && files[F.missing[tw]])) twins = false; }
  ok('M1 the data: ' + names.length + ' files, every one a whole (' + wholes + '), every building translated (' + transl + '), ' + kinds.length + ' places each a file at every size (' + twins + '), his own place not rolled (' + !F.kinds.Custom + ')',
     names.length === 46 && wholes && transl && twins && !F.kinds.Custom && kinds.length === 13);
  /* M2: the record's per-file table, read from the record */
  const rec = fs.readFileSync(path.join(ROOT, 'records', 'BOHEMIA_BATTLE_BROTHERS_THE_TOWN_MIX_12_1_26.md'), 'utf8'), want = {};
  rec.split('\n').forEach(l => { const m = /^\| ([a-z_]+)\.nut \| (.*)$/.exec(l); if (!m) return; const c = m[2].split('|').map(s => s.trim()); if (c.length < 10) return;
    const row = {}; COLS.forEach((b, i) => { row[b] = c[i] === '-' ? 0 : +c[i]; }); want[m[1]] = row; });
  const WS = require(path.join(ROOT, 'engine', 'bohemia_world_seed.js'));
  const roll = (steps, n, sd) => { const cnt = {}; let r = WS.rng(sd);
    for (let i = 0; i < n; i++) M.build(steps, r).forEach(b => { cnt[b] = (cnt[b] || 0) + 1; }); return cnt; };
  let worst = { d: 0 }, checked = 0, missing = [];
  for (const k of names) { const w = want[k]; if (!w) { missing.push(k); continue; } const c = roll(files[k], 20000, 7 + k.length);
    for (const b of COLS) { const got = 100 * (c[b] || 0) / 20000, d = Math.abs(got - w[b]); checked++; if (d > worst.d) worst = { d, k, b, got: got.toFixed(1), want: w[b] }; } }
  /* PLANTED: the medium farm fort with its one-of-three read as three separate rolls (each a third): its temple, kennel and tavern stay a
     third each, so the marginals cannot tell; its SHOP COUNT can (3.00 every time in the record) */
  const planted = files.medium_farm_fort.map(st => st[0] === 'one' ? st[1].map(x => ['chance', x[0], x[1]]) : [st]).reduce((a, b) => a.concat(b), []);
  const pr = WS.rng(99);
  let exact = 0, exactP = 0; for (let i = 0; i < 4000; i++) { if (M.build(files.medium_farm_fort, pr).length === 3) exact++; if (M.build(planted, pr).length === 3) exactP++; }
  ok('M2 BATTLE BROTHERS\' OWN ODDS: ' + checked + ' building chances over ' + (names.length - missing.length) + ' files against the record\'s table, the worst ' + worst.d.toFixed(2) + ' points (' + worst.k + ' ' + worst.b + ' ' + worst.got + ' against ' + worst.want + '); the medium farm fort rolls exactly three ' +
     Math.round(exact / 40) + '% (the record: always); PLANTED (its one-of-three as separate rolls): ' + Math.round(exactP / 40) + '%',
     !missing.length && worst.d <= 2.5 && exact === 4000 && exactP < 3000, missing.join(','));
  const sh = M.shopsOf(F, ['armorer', 'weaponsmith', 'tavern', 'training', 'temple'], false), shc = M.shopsOf(F, ['armorer', 'weaponsmith', 'tavern', 'training'], true);
  ok('M3 the slots: four buildings inland (the fifth, a temple, dropped: ' + !sh.clinic + '), three on the coast (the fourth, training, dropped: ' + !shc.training + ')', !sh.clinic && sh.training && !shc.training && shc.bar);
  const t1 = M.shopsOf(F, ['fletcher', 'temple', 'taxidermist', 'kennel'], false), st = M.stations(F, 'camp', { smith: 1, armourer: 1, bar: 1, dogs: 1, training: 1 });
  ok('M4 the translation: a fletcher is the gun shop (' + !!t1.smith + '), a temple the doctor (' + !!t1.clinic + '), a taxidermist nothing (' + Object.keys(t1).join(',') + '); a camp opens ' + st.join(',') + ' (one stall for guns and armour; the kennel and the yard open only where a picture draws them, stations.pictured, WORLD 26)',
     t1.smith && t1.clinic && Object.keys(t1).length === 3 && t1.dogs && st.join(',') === 'arms,bar');
  let dups = 0, games = 400, retried = 0, rolled = 0; const gear = { f: 0, fn: 0 }, camp = { s: 0, n: 0 }, doc = { ok: 0, n: 0 };
  for (let g = 0; g < games; g++) { const R = M.roll(F, PLACES, 1000 + g * 37), seen = {};
    for (const n in R) { const k = R[n].open.join(','); if (seen[k]) dups++; seen[k] = 1; rolled++; if (R[n].tries > 1) retried++;
      if (R[n].tier === 'fortress') { gear.fn++; if (R[n].open.indexOf('smith') >= 0 && R[n].open.indexOf('armourer') >= 0) gear.f++; }
      if (R[n].tier === 'camp') { camp.n++; camp.s += R[n].open.length; }
      if (n === 'Church' || n === 'Volunteers') { doc.n++; if (R[n].open.indexOf('clinic') >= 0) doc.ok++; } } }
  ok('M5 no two alike: ' + dups + ' places opening the same shops as another of their game over ' + games + ' games; the cost, said: ' + Math.round(100 * retried / rolled) + '% of places rolled again to be their own', dups === 0);
  ok('M6 the shape survives: fortresses with a gun shop and an armour shop ' + Math.round(100 * gear.f / gear.fn) + '%, a camp opens ' + (camp.s / camp.n).toFixed(2) + ' shops on average, the Church and the Volunteers keep their doctor ' + doc.ok + ' of ' + doc.n,
     gear.f / gear.fn >= 0.6 && camp.s / camp.n < 1.5 && doc.ok === doc.n);
  const a = M.roll(F, PLACES, 555), b = M.roll(F, PLACES, 555), c = M.roll(F, PLACES, 556); let diff = 0; for (const n in a) if (a[n].open.join() !== c[n].open.join()) diff++;
  ok('M7 one roll a game: the same seed the same mix (' + (JSON.stringify(a) === JSON.stringify(b)) + '), the next seed changes ' + diff + ' of ' + Object.keys(a).length + ' places', JSON.stringify(a) === JSON.stringify(b) && diff >= 3);
  const map = fs.readFileSync(path.join(ROOT, 'slices', 'BOHEMIA_CITY_WORLD.html'), 'utf8'), scr = fs.readFileSync(path.join(ROOT, 'slices', 'BOHEMIA_SETTLEMENT_SCREEN.html'), 'utf8'), hm = fs.readFileSync(path.join(ROOT, 'slices', 'bohemia_his_map.js'), 'utf8');
  const wires = [/<script src="\.\.\/engine\/bohemia_town_mix\.js"><\/script>/.test(map), /fetch\('\.\.\/records\/target\/bb\/town_mix\.json'\)/.test(map), /BohemiaTownMix\.roll\(TOWN_MIX\.data, places, om\.seed\)/.test(map),
    /mix: townMixOpen\(t\.name\), shops: townMixShops\(t\.name\), mixFor: t\.name/.test(map), /if \(typeof FOG !== 'undefined' && FOG && !FOG\.on\) return null;/.test(map), /BohemiaHisMap\.shopsSeen\(t\.name, __mx, \[t\.x, t\.y\][,)]/.test(map) /* RE-AIMED by WORLD 24 12/4: the call also hands the places beside the town (townMixAttached), gate THE PLACES BESIDE A TOWN S5 */,
    /townMixClose\(\);   \/\* WORLD 19/.test(scr), /P\.mixFor !== P\.name/.test(scr), /var tw = shopsAt\(b\[0\], b\[1\], town\)/.test(hm) /* WORLD 22 12/4 (row 837): the hold hands the town the tap would call (townUnder); gate THE TOWNS READ TRUE S1 */, !/function build\(steps, r\)/.test(map + scr + hm)];
  ok('M8 the page: loaded, rolled once a game, handed with its name, the bench keeps every shop, the town closes only what it did not roll, his map remembers, no copy (' + wires.join(',') + ')', wires.every(Boolean));
}

async function pageRun() {
  const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
  console.log('\n-- the demo upright, the stranger\'s game --');
  const d = await open({ profile: 'phone_portrait', fog: true });
  const fr = d.fr, pg = d.page, errs = []; pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  try {
    for (let i = 0; i < 200; i++) { if (await fr.evaluate(() => typeof MODE !== 'undefined' && MODE === 'city' && !!window.TOWN_MIX && !!TOWN_MIX.data && typeof ctBases === 'function' && !!ctBases())) break; await pg.waitForTimeout(500); }
    const r = await fr.evaluate(() => { const A = townMixAll() || {}, o = {}; for (const n in A) o[n] = A[n].open; return { all: o, fog: FOG.on }; });
    const ks = Object.keys(r.all), sets = ks.map(n => r.all[n].join(',')), uniq = new Set(sets).size;
    ok('P1 the valley\'s places rolled: ' + ks.length + ' (his own place: ' + ('Custom' in r.all) + '), ' + uniq + ' different; ' + ks.map(n => n + ' ' + (r.all[n].join('+') || 'nothing')).join(', '), r.fog && ks.length === 13 && uniq === ks.length && !('Custom' in r.all));
    /* three towns he has not walked into yet (a new game opens inside the nearest, which is a visit), one of each size where it can */
    const towns = await fr.evaluate(() => { const A = townMixAll(), S = BohemiaHisMap.state().shops || {}, by = {}; for (const n in A) { if (S[n]) continue; (by[A[n].tier] = by[A[n].tier] || []).push(n); }
      const out = []; ['fortress', 'town', 'camp'].forEach(t => { if (by[t] && by[t].length) out.push(by[t][0]); });
      for (const t in by) for (const n of by[t]) if (out.length < 3 && out.indexOf(n) < 0) out.push(n); return out; }), got = [];
    for (const nm of towns) {
      got.push(await fr.evaluate(async (nm) => { try { loopClose(); } catch (e) {} const bs = ctBases(), b = bs[nm]; window.__TOWN_MIX_HERE_WAS = null;
        const before = BohemiaHisMap.shopsAt(b.x | 0, b.y | 0);
        loopOpenTown({ name: nm, x: b.x | 0, y: b.y | 0, tier: mapTierOf(nm) }); const W = LOOP.frame.contentWindow;
        for (let i = 0; i < 80; i++) { await new Promise(r => setTimeout(r, 250)); if (W.__TOWN_MIX_HERE && W.__TOWN_MIX_HERE.place === nm) break; }
        const h = W.__TOWN_MIX_HERE || {}, rolled = townMixOpen(nm) || [], RL = ['arms', 'smith', 'armourer', 'bar', 'barber', 'clinic', 'dogs', 'train'];   /* RE-AIMED 12/5 (WORLD 26, ask row 871): the kennel and the yard are rolled doors too, where a picture draws them (town_mix.json stations.pictured) */
        const order = (h.order || []), shops = order.filter(k => RL.indexOf(k) >= 0), notRolled = RL.filter(k => rolled.indexOf(k) < 0), boxesGone = notRolled.every(k => (h.boxes || []).indexOf(k) < 0), boarded = (h.boarded || []).slice().sort().join();
        const after = BohemiaHisMap.shopsAt(b.x | 0, b.y | 0);
        BohemiaHisMap.menu([b.x | 0, b.y | 0], 200, 300); const el = document.querySelector('#hismapmenu [data-k="shops"]'), line = el ? el.textContent : null; BohemiaHisMap.close();
        loopClose(); return { nm, rolled, shops, keeps: ['hall', 'board', 'stall'].every(k => order.indexOf(k) >= 0), boxesGone, boarded, before: !!before, line }; }, nm));
    }
    const same = got.length === 3 && got.every(g => g.shops.slice().sort().join() === g.rolled.slice().sort().join() && g.keeps && g.boxesGone && g.boarded.length > 0 === (g.boarded.split(',').filter(Boolean).length > 0));
    const boardedOk = got.every(g => g.boarded.split(',').filter(Boolean).every(k => g.rolled.indexOf(k) < 0));
    ok('P2 three towns walked into (one of each size) open exactly what they rolled: ' + got.map(g => g.nm + ' ' + (g.shops.join('+') || 'nothing') + ' (rolled ' + (g.rolled.join('+') || 'nothing') + '; dark ' + (g.boarded || 'none') + ')').join(', ') + '; the hall, the board and the stall in each; a shop not rolled has no door and stands dark, nothing drawn over it', same && boardedOk && got.some(g => g.boarded));
    const bench = await fr.evaluate(() => { const was = FOG.on; FOG.on = false; let v; try { v = townMixOpen('Reds'); } finally { FOG.on = was; } return v; });
    ok('P2 the bench (the checkers\' valley, fog off) opens every shop as before: the Reds hand the town ' + JSON.stringify(bench), bench === null);
    const nv = await fr.evaluate(() => { const A = townMixAll(), bs = ctBases(); for (const n in A) { if (BohemiaHisMap.state().shops[n]) continue; const b = bs[n]; BohemiaHisMap.menu([b.x | 0, b.y | 0], 200, 300); const el = document.querySelector('#hismapmenu [data-k="shops"]'); BohemiaHisMap.close(); return { n, line: el ? el.textContent : null }; } return null; });
    ok('P3 his map remembers: before the visit nothing (' + got.map(g => g.before).join(',') + '), after it a held finger says ' + got.map(g => '"' + g.line + '"').join(', ') + '; a town not walked into (' + (nv && nv.n) + ') says ' + (nv && nv.line),
       got.every(g => !g.before && g.line && g.line.indexOf(g.nm.toUpperCase()) === 0) && nv && nv.line === null);
    ok('P4 nothing threw', !errs.length, errs.slice(0, 2).join(' | '));
  } finally { await d.close(); }
}

(async () => {
  statics();
  if (process.argv[2] !== 'static') { try { await pageRun(); } catch (e) { ok('the page ran', false, String(e.stack || e.message).slice(0, 300)); } }
  console.log('\nNOT EVERY TOWN HAS THE SAME STUFF: ' + (fail ? 'RED' : 'GREEN') + '  ' + pass + '/' + fail);
  process.exit(fail ? 1 : 0);
})();
