#!/usr/bin/env node
/* THE PLACES BESIDE A TOWN (WORLD 24, 12/4/26; WORLD 22's NEXT (1) and (2); VAMILY rules 503 (Paolo 12/1: 'Not all cities and
   settlements have the same stuff... That's why you want to go explore'), 504(a) ('plus one per attached place'), 499(h) (Battle
   Brothers first), 495(b) (one thing, one place), 433 (a detail when he taps), 510 (one act)).
   Battle Brothers builds small places OUTSIDE a settlement (its attached locations), up to its file's cap; each one that works lets one
   more man stand in the hall, adds 3% to the town's prices both ways, and changes its shops (an ore smelter gives the weaponsmith's
   greatsword a second roll at R 45). Ours now rolls them once a game from the coordinator's count of Battle Brothers' own files, and the
   town's keeper names them. And a finger on a SHUT shop is answered: the nearest one in the street says where the nearest open one is.
     STATIC (node)
     S1 THE DATA: town_mix.json attached is the record's s5 (tools/bohemia_world24_attached_places.py check); every one of our places'
        files has a cap and its places, every place has his words; the military chances are CAMP FIVE's posts (one record, one count)
     S2 THE ROLL: over 20,000 games a file every place comes out within 1.5 points of the record's chance (past the fit's own named
        shortfall), never past the cap; 8% of the places that are not military start burned, no military one ever; the dog's watch is
        the military part of the same roll (200 games of our fourteen); the shops' roll never moves for it
     S3 THE MEN: no working place, the size's 3 / 5 / 7; four working, every count from 7 to 11 comes (each 14 to 26% of 1,000 refills)
        and stays the same all of one refill's days
     S4 THE PRICE AND THE SHELF: ECONOMY's townMult reads the working ones (a fortress with three: 1.19); the greatsword at a gun shop
        with a working smelter beside it 73.5% a delivery (40.6% without, the same for a burned one or a place the map did not roll)
     S5 THE WIRING: the map hands each town its places (with his words) and the nearest of every shop it lacks; the hall rolls its men
        with the working places; its keeper names them; a finger with no building under it asks the shut shops; one roll, no copy
     S6 ONE ACT (rule 510): the day card says 'since you came', never 'this generation'
     ON THE PAGE (the demo, a phone upright, the stranger's game: fog on)
     P1 THREE TOWNS WALKED INTO (a fortress, a town, a camp): what the screen holds is the map's own roll; the hall holds the clock's men
        for its working places; its keeper names every working one (the news first: a full hall keeps him to one line) and says the
        burned one burned; then his map's held finger on each names the places beside it (Battle Brothers' settlement tooltip)
     P2 A FINGER ON A SHUT SHOP (a real pointer down and up on the glass): a face in the street answers in a sheet, naming the nearest
        town the valley rolls that shop for (counted here apart from the map's answer), its hours on the road and the way it lies;
        PLANTED: the same finger on an open building opens that building, not the answer
     P3 THE BENCH (fog off, what older checkers measure): no places handed, the hall at the size's men as before
     P4 nothing threw
   Run: node gates/the_places_beside_a_town_gate.js [static]   About 3 minutes. */
'use strict';
const path = require('path'), fs = require('fs'), cp = require('child_process');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null && w !== '' ? '  [' + String(w).slice(0, 500) + ']' : '')); };
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const TM = require(path.join(ROOT, 'engine', 'bohemia_town_mix.js')), TC = require(path.join(ROOT, 'engine', 'bohemia_town_clock.js'));
const SP = require(path.join(ROOT, 'engine', 'bohemia_stall_prices.js')), SO = require(path.join(ROOT, 'engine', 'bohemia_shelf_odds.js'));
const WS = require(path.join(ROOT, 'engine', 'bohemia_world_seed.js'));
const F = JSON.parse(rd('records/target/bb/town_mix.json')), CL = JSON.parse(rd('records/target/bb/town_clock.json')), STALL = JSON.parse(rd('records/target/bb/stall_prices.json'));
const PLACES = [['Anarchists', 'town'], ['Blues', 'town'], ['Caravans', 'fortress'], ['Cartel', 'fortress'], ['Church', 'town'], ['Colorful', 'camp'], ['Custom', 'camp'],
  ['Homeless', 'camp'], ['Mob', 'fortress'], ['Network', 'fortress'], ['Reds', 'town'], ['Remnants', 'fortress'], ['Trades', 'camp'], ['Volunteers', 'camp']].map(([name, tier]) => ({ name, tier }));

function statics() {
  console.log('\n-- static --');
  const A = F.attached || {};
  let chk = 1; try { cp.execFileSync('python3', [path.join(ROOT, 'tools', 'bohemia_world24_attached_places.py'), 'check'], { stdio: 'pipe' }); chk = 0; } catch (e) { chk = 1; }
  const ours = PLACES.map(p => TM.twinOf(F, p)).filter(Boolean).map(t => t.twin);
  const words = Object.keys(A.files || {}).every(k => A.files[k].roll.every(r => A.words && A.words[r[0]]));
  const P = (F.posts && F.posts.files) || {};
  const agree = Object.keys(A.files || {}).every(k => { const mil = {}; A.files[k].roll.forEach(r => { if ((A.military || []).indexOf(r[0]) >= 0) mil[r[0]] = r[1]; }); return JSON.stringify(mil) === JSON.stringify(Object.keys(P[k] || {}).sort().reduce((o, x) => (o[x] = P[k][x], o), {})) || Object.keys(mil).every(x => mil[x] === (P[k] || {})[x]) && Object.keys(P[k] || {}).every(x => mil[x] === P[k][x]); });
  ok('S1 the data: attached is the record\'s s5 (' + (chk ? 'DIFFER' : 'match') + '), ' + Object.keys(A.files || {}).length + ' files, our ' + ours.length + ' places\' files all in it (' + ours.every(t => A.files[t] && A.files[t].cap >= 3) + '), his words for every place (' + words + '), the military chances CAMP FIVE\'s posts (' + agree + ')',
     !chk && Object.keys(A.files || {}).length === 46 && ours.length === 13 && ours.every(t => A.files[t] && A.files[t].cap >= 3) && words && agree);

  const N = 20000; let worst = 0, wf = '', over = 0, ruinN = 0, ruinOf = 0, milRuin = 0;
  for (const k in A.files) { const T = A.files[k], cnt = {};
    for (let g = 0; g < N; g++) { const a = TM.attached(F, k, 'g' + g, 'X'); if (a.length > T.cap) over++;
      a.forEach(x => { cnt[x.id] = (cnt[x.id] || 0) + 1; if ((A.military || []).indexOf(x.id) < 0) { ruinOf++; if (!x.active) ruinN++; } else if (!x.active) milRuin++; }); }
    T.roll.forEach(([id, pct]) => { if ((A.skip.value || []).indexOf(id) >= 0) return; const got = 100 * (cnt[id] || 0) / N, d = Math.max(0, Math.abs(got - pct) - (A.short[k] || 0));
      if (d > worst) { worst = d; wf = k + ' ' + id + ' ' + got.toFixed(1) + ' against ' + pct; } }); }
  ok('S2 the roll: every place within ' + worst.toFixed(2) + ' points of the record over ' + N + ' games a file (the worst ' + wf + '; the fit\'s own shortfall named: ' + JSON.stringify(A.short) + '), past the cap ' + over + ' times, ' + (100 * ruinN / ruinOf).toFixed(2) + '% of the others start burned, military burned ' + milRuin,
     worst <= 1.5 && over === 0 && Math.abs(100 * ruinN / ruinOf - 8) <= 0.5 && milRuin === 0);
  const noAtt = Object.assign({}, F); delete noAtt.attached;
  let moved = 0, postsOk = true;
  for (let g = 0; g < 200; g++) { const a = TM.roll(F, PLACES, 3000 + g * 41), b = TM.roll(noAtt, PLACES, 3000 + g * 41);
    for (const n in a) { if (a[n].open.join() !== b[n].open.join()) moved++;
      const mil = a[n].attached.filter(x => x.active && (A.military || []).indexOf(x.id) >= 0).map(x => x.id); if (mil.join() !== a[n].posts.join()) postsOk = false; } }
  ok('S2 one roll: the watch (the dog\'s door) is the military part of the town\'s own places in 200 games of our fourteen (' + postsOk + '); the shops moved by the places in ' + moved + ' places', postsOk && moved === 0);

  const base = ['camp', 'town', 'fortress'].map(t => TC.menRoll(CL, t, 0, 'X', 5)), dist = {};
  for (let d = 0; d < 2000; d += 2) { const n = TC.menRoll(CL, 'fortress', 4, 'Mob', d); dist[n] = (dist[n] || 0) + 1; }
  const grp = {}; for (let dd = 10; dd < 30; dd++) { const pr = TC.period(CL, 'men', 'Mob', dd); (grp[pr] = grp[pr] || []).push(TC.menRoll(CL, 'fortress', 4, 'Mob', dd)); }
  const same = Object.keys(grp).map(k => grp[k]).filter(L => L.length >= 2);
  ok('S3 the men: none working ' + base.join(' / ') + '; a fortress with four working over 1,000 refills ' + JSON.stringify(dist) + '; each refill\'s days the same ' + JSON.stringify(same),
     base.join() === '3,5,7' && [7, 8, 9, 10, 11].every(n => dist[n] >= 140 && dist[n] <= 260) && Object.keys(dist).length === 5 && same.length >= 8 && same.every(L => L.every(n => n === L[0])));

  const m0 = SP.townMult(STALL, { tier: 'fortress', attached: 0 }), m3 = SP.townMult(STALL, { tier: 'fortress', attached: 3 });
  const gs = JSON.parse(rd('records/target/bb/weapons.json')).rows.filter(r => r.id === 'greatsword');
  const r = WS.rng(777), M = 40000, place = (att) => ({ name: 'X', mixFor: 'X', attached: att });
  const rate = (pl) => { let n = 0; for (let i = 0; i < M; i++) if (SO.rare(gs, 'smith', r, pl).length) n++; return 100 * n / M; };
  const withS = rate(place([{ id: 'ore_smelters', active: true }])), none = rate(place([])), burned = rate(place([{ id: 'ore_smelters', active: false }])), unrolled = rate({ name: 'X', mixFor: 'Y', attached: [{ id: 'ore_smelters', active: true }] });
  const want2 = 100 * (1 - (60 / 101) * (45 / 101)), want1 = 100 * (1 - 60 / 101);
  ok('S4 the price: a fortress ' + m0.toFixed(2) + ', with three working ' + m3.toFixed(2) + '; the greatsword a delivery with a working smelter ' + withS.toFixed(1) + '% (' + want2.toFixed(1) + '), without ' + none.toFixed(1) + '%, a burned one ' + burned.toFixed(1) + '%, a place the map did not roll ' + unrolled.toFixed(1) + '% (' + want1.toFixed(1) + ')',
     Math.abs(m0 - 1.10) < 1e-9 && Math.abs(m3 - 1.19) < 1e-9 && gs.length === 1 && gs[0].shop && gs[0].shop.beside && gs[0].shop.beside.ore_smelters === 45 &&
     Math.abs(withS - want2) <= 1.2 && [none, burned, unrolled].every(x => Math.abs(x - want1) <= 1.2));

  const map = rd('slices/BOHEMIA_CITY_WORLD.html'), scr = rd('slices/BOHEMIA_SETTLEMENT_SCREEN.html'), tm = rd('engine/bohemia_town_mix.js');
  const w = { mapHands: /posts: townMixPosts\(t\.name\), attached: townMixAttached\(t\.name\), near: townMixNear\(t\.name\) \}/.test(map),
    words: /BohemiaTownMix\.attachedWords\(TOWN_MIX\.data, e\.attached \|\| \[\]\)/.test(map),
    hall: /BohemiaTownClock\.menRoll\(TOWN_CLOCK, S\.place\.tier, attachedNow\(\), S\.place\.name, buildDay\(\)\)/.test(scr),
    keeper: /men\.length \? besideLead\(\) \+ ' Look them over/.test(scr) && /line = tl \+ \(k === 'hall' && !traitMult\(\)\.none \? besideSay\(\) : ''\) \+ clockTail\(k\)/.test(scr),
    heldFinger: /BohemiaHisMap\.shopsSeen\(t\.name, __mx, \[t\.x, t\.y\], townMixAttached\(t\.name\)\)/.test(map) && /be\.dataset\.k = 'beside'/.test(rd('slices/bohemia_his_map.js')),
    shutTap: /sh = k \? null : shutAt\(e\.clientX - r\.left, e\.clientY - r\.top\)/.test(scr) && /tapPerson\(e\.clientX - r\.left, e\.clientY - r\.top, !!\(k \|\| sh\)\)/.test(scr) && /if\(sh\)\{ shutTap\(sh\); return; \}/.test(scr),
    shelf: /SO\.shelf\(rows\.filter\(function\(r\)\{ return held\.indexOf\(r\.id\) < 0; \}\), \{at:at, tier:tier, rnd:R0, place:S\.place/.test(scr),   /* ARMORY 7 (12/6): every shelf dealt by its list (SO.shelf), the place handed in so the smelter's roll is read */
    oneRoll: /return attached\(F, twin, seed, name\)\.filter\(function \(a\) \{ return a\.active && mil\.indexOf\(a\.id\) >= 0; \}\)/.test(tm),
    noCopy: (scr.match(/function besideSay\(/g) || []).length === 1 && !/attachedWords/.test(scr) };
  ok('S5 the wiring: ' + JSON.stringify(w), Object.keys(w).every(k => w[k]));
  ok('S6 one act: the day card says \'since you came\' (' + /<li>since you came: '/.test(map) + '), never \'this generation\' (' + !/<li>this generation: '/.test(map) + ')', /<li>since you came: '/.test(map) && !/<li>this generation: '/.test(map));
}

async function pageRun() {
  const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
  console.log('\n-- the demo upright, the stranger\'s game --');
  const d = await open({ profile: 'phone_portrait', fog: true });
  const fr = d.fr, pg = d.page, errs = []; pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  try {
    for (let i = 0; i < 240; i++) { if (await fr.evaluate(() => typeof MODE !== 'undefined' && MODE === 'city' && !!window.TOWN_MIX && !!TOWN_MIX.data && !!TOWN_CLOCK.data && typeof ctBases === 'function' && !!ctBases() && !!townMixAll())) break; await pg.waitForTimeout(500); }
    /* ---- P1 THREE TOWNS ---- */
    const walk = await fr.evaluate(async () => {
      const A = townMixAll(), sl = ms => new Promise(r => setTimeout(r, ms)), out = [];
      const pick = t => Object.keys(A).filter(n => A[n].tier === t).sort((a, b) => (A[b].attached || []).length - (A[a].attached || []).length || (A[b].attached || []).filter(x => !x.active).length - (A[a].attached || []).filter(x => !x.active).length)[0];
      for (const nm of [pick('fortress'), pick('town'), pick('camp')]) { if (!nm) continue; const b = ctBases()[nm];
        try { loopClose(); } catch (e) {} loopOpenTown({ name: nm, x: b.x | 0, y: b.y | 0, tier: mapTierOf(nm) }); const W = LOOP.frame.contentWindow;
        for (let i = 0; i < 80; i++) { await sl(250); if (W.__BESIDE_HERE && W.__BESIDE_HERE().place === nm && W.__TOWN_CLOCK_HERE && W.__TOWN_CLOCK_HERE().on) break; }
        await sl(1200); W.BohemiaSettlement._hall(); await sl(700);
        const t = W.document.querySelector('#sheet .say p') || W.document.querySelector('#sheet .say'), line = t ? t.textContent : '';
        const h = W.__TOWN_CLOCK_HERE(), bz = W.__BESIDE_HERE(), F = TOWN_CLOCK.data, C = BohemiaTownClock;
        const want = h.menMult && h.menMult.none ? 0 : Math.round(C.menRoll(F, h.tier, h.attached | 0, nm, h.day) * (h.menMult ? h.menMult.men : 1));
        loopClose(); await sl(300);
        BohemiaHisMap.menu([b.x | 0, b.y | 0], 200, 300, nm); const be = document.querySelector('#hismapmenu [data-k="beside"]'), held = be ? be.textContent : null; BohemiaHisMap.close();
        out.push({ nm, held2: held, tier: h.tier, rolled: (A[nm].attached || []).map(x => x.id + (x.active ? '' : '!')).join(','), held: (bz.attached || []).map(x => x.id + (x.active ? '' : '!')).join(','),
          names: (bz.attached || []).map(x => ({ n: x.name, up: x.active })), working: bz.working, men: h.men, want, lo: C.men(F, h.tier, 0), hi: C.men(F, h.tier, h.attached | 0), line, sick: !!(h.menMult && h.menMult.none) }); }
      return out; });
    const sayOk = x => x.sick || x.names.every(o => o.up ? x.line.indexOf(o.n) >= 0 || /more places/.test(x.line) : x.line.indexOf(o.n.charAt(0).toUpperCase() + o.n.slice(1) + ' burned') >= 0 || x.line.indexOf(o.n) >= 0);
    ok('P1 three towns walked into: ' + walk.map(x => x.nm + ' (' + x.tier + ') places ' + x.held + ' (the map\'s ' + x.rolled + '), ' + x.working + ' working, ' + x.men + ' men (the clock\'s ' + x.want + ', between ' + x.lo + ' and ' + x.hi + '); the keeper: "' + x.line + '"').join(' | '),
       walk.length === 3 && walk.every(x => x.held === x.rolled && x.men === x.want && x.held.length > 0 && sayOk(x)) && walk.some(x => x.working > 0 && x.hi > x.lo));
    const heldOk = x => { const up = x.names.filter(o => o.up).map(o => o.n.replace(/^the /i, '').toUpperCase()), dn = x.names.length - up.length;
      return !!x.held2 && x.held2.indexOf('BESIDE IT: ') === 0 && up.every(n => x.held2.indexOf(n) >= 0) && (dn ? x.held2.indexOf(dn + ' BURNED') >= 0 : x.held2.indexOf('BURNED') < 0); };
    ok('P1 his map remembers: a held finger on each town he walked into names the places beside it (Battle Brothers\' tooltip): ' + walk.map(x => '"' + x.held2 + '"').join(' | '), walk.every(heldOk));

    /* ---- P2 A FINGER ON A SHUT SHOP ---- */
    const sh = await fr.evaluate(async () => {
      const A = townMixAll(), sl = ms => new Promise(r => setTimeout(r, ms)), bs = ctBases();
      const nm = Object.keys(A).filter(n => A[n].tier !== 'camp' && A[n].open.length <= 3).sort((a, b) => A[a].open.length - A[b].open.length)[0] || Object.keys(A).filter(n => A[n].tier !== 'camp')[0];
      const b = bs[nm]; try { loopClose(); } catch (e) {} loopOpenTown({ name: nm, x: b.x | 0, y: b.y | 0, tier: mapTierOf(nm) }); const W = LOOP.frame.contentWindow;
      for (let i = 0; i < 80; i++) { await sl(250); if (W.__TOWN_MIX_HERE && W.__TOWN_MIX_HERE.place === nm && (W.__TOWN_MIX_HERE.boarded || []).length) break; }
      await sl(1400);
      const shut = (W.__TOWN_MIX_HERE.boarded || []).slice(), k = shut.filter(x => x === 'smith' || x === 'armourer')[0] || shut[0];
      /* counted here, apart from the map: the nearest other town the valley rolls that shop for (or a camp's stall of both) */
      const SHOPS = { smith: ['smith', 'arms'], armourer: ['armourer', 'arms'], arms: ['arms', 'smith', 'armourer'], bar: ['bar'], barber: ['barber'], clinic: ['clinic'] };
      let best = null, bd = 1e9; for (const n in A) { if (n === nm || !bs[n] || !A[n].open.some(o => SHOPS[k].indexOf(o) >= 0)) continue; const dd = Math.hypot((bs[n].x | 0) - (b.x | 0), (bs[n].y | 0) - (b.y | 0)); if (dd < bd) { bd = dd; best = n; } }
      const tap = async (pt) => { const cv = W.document.getElementById('cv'), o = { clientX: pt.x, clientY: pt.y, pointerId: 7, bubbles: true, isPrimary: true, pointerType: 'touch' };
        cv.dispatchEvent(new W.PointerEvent('pointerdown', o)); await sl(60); W.dispatchEvent(new W.PointerEvent('pointerup', o)); await sl(900); };
      try { W.BohemiaSettlement._hide(); } catch (e) {}
      W.BohemiaSettlement._shutAt(k); await sl(300); const pt2 = W.BohemiaSettlement._shutAt(k);   /* pans to it, then reads it where it stands */
      W.__SHUT_TAPPED = null; await tap(pt2);
      const said = W.__SHUT_TAPPED, sheetOn = W.document.getElementById('sheet').classList.contains('on'), p = W.document.querySelector('#sbody .who .say p'), face = W.document.querySelector('#sbody .who canvas, #sbody .who img, #sbody .who .face');
      const nmEl = W.document.querySelector('#sbody .who .say .nm');
      return { nm, k, shut, best, said, sheetOn, line: p ? p.textContent : '', face: !!face, who: nmEl ? nmEl.textContent : '', pt: !!pt2 };
    });
    const ln = sh.line || '', bestT = sh.best ? sh.best.charAt(0).toUpperCase() + sh.best.slice(1) : null;
    ok('P2 a finger on ' + sh.nm + '\'s shut ' + sh.k + ' (shut: ' + sh.shut.join(', ') + '): ' + (sh.who || 'nobody') + ' answers with a face (' + sh.face + '): "' + ln + '" (the nearest that has it, counted here: ' + sh.best + ')',
       sh.pt && sh.sheetOn && sh.face && sh.said && sh.said.k === sh.k && ln === sh.said.line && (bestT ? ln.indexOf(bestT + ' has ') >= 0 && /(a short walk|a few hours|half a day|a day|more than a day) (north|south|east|west|north-east|north-west|south-east|south-west)\./.test(ln) : /Nobody close has/.test(ln)));
    const pl = await fr.evaluate(async (k) => { const W = LOOP.frame.contentWindow, sl = ms => new Promise(r => setTimeout(r, ms));
      try { W.BohemiaSettlement._hide(); } catch (e) {} await sl(300);
      const kk = (W.__TOWN_MIX_HERE.order || []).filter(o => o !== 'lot' && o !== 'build' && o !== 'hall')[0]; if (!kk) return null;
      W.BohemiaSettlement._where(kk); await sl(300); const at = W.BohemiaSettlement._where(kk); if (!at) return { kk, none: true };   /* pans to the door, then reads it where it stands */
      const cv = W.document.getElementById('cv'), o = { clientX: at.x, clientY: at.y, pointerId: 8, bubbles: true, isPrimary: true, pointerType: 'touch' };
      W.__SHUT_TAPPED = null; cv.dispatchEvent(new W.PointerEvent('pointerdown', o)); await sl(60); W.dispatchEvent(new W.PointerEvent('pointerup', o)); await sl(900);
      return { kk, tapped: W.__SHUT_TAPPED, open: W.document.getElementById('sheet').classList.contains('on') }; }, sh.k);
    ok('P2 PLANTED: a finger on an open building (' + (pl && pl.kk) + ') opens it and never the shut answer (' + JSON.stringify(pl) + ')', !!pl && (pl.none || (pl.tapped === null && pl.open)));
    await fr.evaluate(() => { try { loopClose(); } catch (e) {} });

    /* ---- P3 THE BENCH ---- */
    const bench = await fr.evaluate(async () => { const sl = ms => new Promise(r => setTimeout(r, ms)), was = FOG.on; FOG.on = false;
      try { const A = townMixAll(), nm = Object.keys(A).filter(n => A[n].tier === 'fortress')[0], b = ctBases()[nm];
        try { loopClose(); } catch (e) {} loopOpenTown({ name: nm, x: b.x | 0, y: b.y | 0, tier: mapTierOf(nm) }); const W = LOOP.frame.contentWindow;
        for (let i = 0; i < 80; i++) { await sl(250); if (W.__BESIDE_HERE && W.__BESIDE_HERE().place === nm && W.__TOWN_CLOCK_HERE && W.__TOWN_CLOCK_HERE().on) break; }
        await sl(900); const h = W.__TOWN_CLOCK_HERE(), bz = W.__BESIDE_HERE(), F = TOWN_CLOCK.data;
        const want = h.menMult && h.menMult.none ? 0 : Math.round(BohemiaTownClock.men(F, h.tier, 0) * (h.menMult ? h.menMult.men : 1));
        loopClose(); return { nm, attached: bz.attached, working: bz.working, men: h.men, want, near: townMixNear(nm) }; } finally { FOG.on = was; } });
    ok('P3 the bench (fog off): ' + bench.nm + ' handed no places (' + JSON.stringify(bench.attached) + '), the hall ' + bench.men + ' men (the size\'s ' + bench.want + '), no nearest-shop answers (' + JSON.stringify(bench.near) + ')',
       bench.attached == null && bench.working === 0 && bench.men === bench.want && bench.near == null);
    ok('P4 nothing threw', !errs.length, errs.slice(0, 2).join(' | '));
  } finally { await d.close(); }
}

(async () => {
  statics();
  if (process.argv[2] !== 'static') { try { await pageRun(); } catch (e) { ok('the page ran', false, String(e.stack || e.message).slice(0, 400)); } }
  console.log('\nTHE PLACES BESIDE A TOWN: ' + (fail ? 'RED' : 'GREEN') + '  ' + pass + '/' + fail);
  process.exit(fail ? 1 : 0);
})();
