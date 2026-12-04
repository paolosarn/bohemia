#!/usr/bin/env node
/* THE WASH TO THE LAKE (WORLD 21, 12/4/26; WORLD 18's NEXT: 'the Las Vegas Wash out of the valley to Lake Mead (a raft that comes out
   on the lake)'; slices/bohemia_rain_raft.js outflow / raftToDock). Before: the rain raft rode only the valley's own wash and drains,
   the lake boat only the lake; MEASURED on the demo valley the rolled wash ended 29 to 33 blocks short of the region's real Las Vegas
   Wash, and the wash's nearest wet block opened into a one-block wetland pond, not the lake. Record:
   records/BOHEMIA_WORLD_TWENTY_ONE_THE_WASH_TO_THE_LAKE_12_4_26.md.

   THE FILES (no browser):
     F1 one thing, one place: the raft module finds the outflow (from the marinas' own lake, in idle time), joins it to the network's
        water, and routes a raft to a marina down it; the boat's card offers only the lake (one way, downstream); the card's word is
        the file's, draft; the map page names none of it
   THE REAL PAGE (the demo, a phone upright, the valley K7QM9X, no fog, the first rain by the weather's own clock):
     W1 THE WASH RUNS OUT TO THE LAKE: the outflow found in idle time: a storm trunk under the valley's streets, open water across the
        open ground, then down the real wash to a mouth on the lake the marinas float on; its open blocks drawn as water
     W2 THE RAFT OFFERS THE LAKE: a landing's card lists one or two marinas after the landings, 'DOWN THE WASH TO ...', each at the raft's
        own fare (ECONOMY's file) by the straight distance
     W3 ONE WAY: a marina's boat never offers a landing up the wash
     W4 DOWN THE WASH: a ride from the valley to BOULDER BEACH goes under the streets, down the wash, across the lake and up the pier,
        lands where he paid to land, the marina's town opens, the purse and the clock paid
     P1 PLANTED: the lake run switched off, the card lists no marina (the check above can tell the two apart)
     W5 nothing threw
   node gates/the_wash_to_the_lake_gate.js        LAKE_FILES=1 the files only. */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + String(w).slice(0, 600) + ']' : '')); };
const done = () => { console.log('\nTHE WASH TO THE LAKE: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const rd = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
{
  const RRs = rd('slices/bohemia_rain_raft.js'), D = JSON.parse(rd('records/target/BOHEMIA_RAIN_RAFT.json')), MAP = rd('slices/BOHEMIA_CITY_WORLD.html');
  const has = [/function outflow\(N\)/, /requestIdleCallback\(job/, /var dk = docks\(\); if \(!dk\.length\) return null;/, /function raftToDock\(from, to\)/,
    /if \(from\.kind === 'raft'\) return to\.kind === 'boat' \? raftToDock\(from, to\) : netRoute\(from\.at, to\.at\);/,
    /all = s\.kind === 'raft' \? \(\(net\(\) \|\| \{\}\)\.stops \|\| \[\]\)\.concat\(RR\.toLake && \(net\(\) \|\| \{\}\)\.out \? docks\(\) : \[\]\) : docks\(\)/].map(r => r.test(RRs));
  const word = /DOWN THE WASH TO \{to\}/.test(D.words.to_lake || '') && D.words.draft !== false;
  ok('F1 one thing, one place: the outflow, idle, from the marinas\' lake, the raft to a marina, the boat\'s card the lake only (' + has.map(b => b ? 1 : 0).join('') + '); the word the file\'s (' + word + '); the map page names none of it (' + !/outflow|raftToDock|toLake/.test(MAP) + ')',
    has.every(Boolean) && word && !/outflow|raftToDock|toLake/.test(MAP));
}
if (process.env.LAKE_FILES) done();
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
(async () => {
  let d; const errs = [];
  try { d = await drive.open({ keepCards: true, engage: true, fog: false, arm: "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = 'newcrew'; localStorage.setItem('bohemia.start', JSON.stringify(s)); localStorage.setItem('bohemia.world.next.v1', 'K7QM9X'); } catch (e) {}" }); }
  catch (e) { ok('the demo boots [' + String(e.message).slice(0, 120) + ']', false); return done(); }
  const fr = d.fr, page = d.page; page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  const sleep = (ms) => page.waitForTimeout(ms);
  try {
    await fr.waitForFunction(() => window.BohemiaRainRaft && BohemiaRainRaft.data && window.BOH_REGION && BOH_REGION.ready && BOH_REGION.real && BOH_REGION.pass && BohemiaRainRaft.stops().filter(s => s.kind === 'boat').length === 3, null, { timeout: 300000 });
    await sleep(2000);
    /* the first rain, the weather's own */
    await fr.evaluate(() => { const W = BohemiaWeather, sd = BOH_ONE_SEED() >>> 0, nf = W.nextFlow(sd, 1, 0, 60); DAY.day = nf.day; DAY.min = Math.round((nf.t + 0.01) * 1440); daySync();
      HUNT = null; RETREAT_QUIET.till = retreatNow() + 4 * 1440; BohemiaRainRaft.stops(); });
    await fr.waitForFunction(() => !!BohemiaRainRaft.outflow(), null, { timeout: 20000 }).catch(() => null);
    /* W1 the outflow, and its open water drawn with the camera on it */
    const w1 = await fr.evaluate(() => { const RR = BohemiaRainRaft, O = RR.outflow(); if (!O) return { none: true, err: RR.err };
      const R = BOH_REGION, docks = RR.stops().filter(s => s.kind === 'boat'), toDocks = docks.map(dk => !!RR.route(RR.stops().filter(s => s.kind === 'raft')[0], dk));
      const lakeAtMouth = R.passAt(O.w[0], O.w[1]) === 3, inV = (x, y) => x >= 0 && y >= 0 && x < om.n && y < om.n;
      const mid = [Math.round((O.a[0] + O.m[0]) / 2), Math.round((O.a[1] + O.m[1]) / 2)];
      city.x = O.m[0] + 3; city.y = O.m[1]; try { CITY_GLIDE.tx = null; } catch (e) {} setZoomAt(1.6); try { camHold(); } catch (e) {} render();
      return { O, ms: RR.outMs, lakeAtMouth, aInValley: inV(O.a[0], O.a[1]), mInValley: inV(O.m[0], O.m[1]), toDocks, flow: RR.flow(), mid }; });
    await sleep(1200);
    const w1b = await fr.evaluate(() => { render(); return Object.assign({}, BohemiaRainRaft.drew); });
    ok('W1 THE WASH RUNS OUT TO THE LAKE: ' + (w1.O ? w1.O.under + ' blocks of storm trunk under the valley\'s streets, ' + w1.O.open + ' open, ' + w1.O.down + ' down the real wash to the mouth ' + JSON.stringify(w1.O.m) + ' on the lake (' + w1.lakeAtMouth + '), found in ' + w1.ms + ' ms of idle time; a raft reaches the marinas ' + JSON.stringify(w1.toDocks) + '; water drawn at the mouth ' + w1b.water : 'none ' + w1.err),
      !w1.none && w1.O.under > 0 && w1.O.open > 0 && w1.O.down >= 3 && w1.aInValley && !w1.mInValley && w1.lakeAtMouth && w1.toDocks.some(Boolean) && w1b.water > 0 && w1.flow > 0, JSON.stringify(w1).slice(0, 300));
    /* W2 the raft's card; W3 the boat's card */
    const w2 = await fr.evaluate(() => { const RR = BohemiaRainRaft, st = RR.stops(), rafts = st.filter(s => s.kind === 'raft'), s0 = rafts[0];
      city.x = s0.land[0]; city.y = s0.land[1]; const okc = RR.offer(s0.id), o = RR.offered, el = document.getElementById('roadcard');
      const texts = el ? Array.from(el.querySelectorAll('button')).map(b => (b.textContent || '').trim()) : [];
      const P = RR.data.price, R = P.raft, want = o.dests.map(dd => { const t = st.find(s => s.id === dd.id); const b = Math.hypot(t.at[0] - s0.at[0], t.at[1] - s0.at[1]); return Math.max(1, Math.round(o.men * Math.max(P.min_per_man.value, R.batteries * b / R.blocks))); });
      try { BohemiaRoadEvents.close(false); } catch (e) {}
      const dk = st.filter(s => s.kind === 'boat')[0]; city.x = dk.land[0]; city.y = dk.land[1]; RR.offer(dk.id); const ob = RR.offered; try { BohemiaRoadEvents.close(false); } catch (e) {}
      return { card: okc, dests: o.dests, want, texts, boat: ob && ob.dests.map(x => x.kind + ':' + x.to) }; });
    const lake = (w2.dests || []).filter(x => x.kind === 'boat'), landings = (w2.dests || []).filter(x => x.kind === 'raft');
    ok('W2 THE RAFT OFFERS THE LAKE: ' + (w2.dests || []).map(x => x.to + ' ' + x.price + ' BAT ' + x.mins + ' MIN').join(', ') + '; the choices read ' + JSON.stringify(w2.texts.filter(t => /WASH/.test(t))) + '; the fares the file\'s (' + w2.want.join(', ') + ')',
      w2.card && lake.length >= 1 && lake.length <= 2 && landings.length >= 1 && w2.dests.indexOf(lake[0]) > w2.dests.indexOf(landings[landings.length - 1]) && w2.dests.every((x, i) => x.price === w2.want[i]) && w2.texts.filter(t => /^DOWN THE WASH TO /.test(t)).length === lake.length);
    ok('W3 ONE WAY: the marina\'s boat offers ' + JSON.stringify(w2.boat) + ', never a landing up the wash', !!w2.boat && w2.boat.length >= 1 && w2.boat.every(x => /^boat:/.test(x)));
    /* W4 down the wash, a real ride */
    const w4a = await fr.evaluate(() => { const RR = BohemiaRainRaft, st = RR.stops(), s0 = st.filter(s => s.kind === 'raft')[0], bb = st.find(s => s.id === 'dBOULDER_BEACH');
      RR.__ev = RR.data.raft.event_chance; RR.data.raft.event_chance = 0;
      city.x = s0.land[0]; city.y = s0.land[1]; const r = RR.route(s0, bb), R = BOH_REGION, inV = (x, y) => x >= 0 && y >= 0 && x < om.n && y < om.n;
      const under = r.filter(c => !c[2]).length, outside = r.filter(c => !inV(c[0], c[1]) && R.passAt(c[0], c[1]) !== 3).length, water = r.filter(c => R.passAt(c[0], c[1]) === 3).length;
      const b0 = { bats: loopBats(), abs: T.day * 1440 + T.min }, price = RR.price(s0, bb); const went = RR.go(s0.id, bb.id);
      return { went, cells: r.length - 1, under, outside, water, end: r[r.length - 1], land: bb.land, b0, price, from: s0.name }; });
    let away = 0; for (let i = 0; i < 140; i++) { const s = await fr.evaluate(() => ({ ride: !!BohemiaRainRaft.ride, away: !!window.__MAP_YOU_AWAY })); if (s.away) away++; if (!s.ride && i > 2) break; await sleep(100); }
    await sleep(1500);
    const w4 = await fr.evaluate((b0) => { const RR = BohemiaRainRaft, L = RR.last || {}; RR.data.raft.event_chance = RR.__ev;
      return { L, at: [city.x, city.y], dBats: b0.bats - loopBats(), dMin: T.day * 1440 + T.min - b0.abs, town: !!(LOOP.frame && LOOP.frame.style.display === 'block'), name: LOOP.open && LOOP.open.name }; }, w4a.b0);
    const wantMin = Math.round(w4a.cells * 1.6);
    ok('W4 DOWN THE WASH: ' + w4a.from + ' to BOULDER BEACH, ' + w4a.cells + ' blocks (' + w4a.under + ' under the streets, ' + w4a.outside + ' out on the ground and the wash, ' + w4a.water + ' on the lake), the crew under the grates ' + away + ' frames; landed at ' + JSON.stringify(w4.at) + ' (the pier\'s ' + JSON.stringify(w4a.land) + '), ' + (w4.name || 'no town') + ' open; the purse down ' + w4.dBats + ' (the fare ' + w4a.price + '), the clock up ' + w4.dMin + ' min (' + wantMin + ')',
      w4a.went && w4a.under > 0 && w4a.outside > 3 && w4a.water > 5 && away > 0 && w4.L.to === 'BOULDER BEACH' && !w4.L.early && w4.at[0] === w4a.land[0] && w4.at[1] === w4a.land[1] && w4.town && w4.dBats === w4a.price && Math.abs(w4.dMin - wantMin) <= 2, JSON.stringify({ w4a, w4 }).slice(0, 300));
    /* P1 PLANTED: the lake run off */
    const p1 = await fr.evaluate(() => { const RR = BohemiaRainRaft; try { loopClose(); } catch (e) {} RR.toLake = false; const s0 = RR.stops().filter(s => s.kind === 'raft')[0]; city.x = s0.land[0]; city.y = s0.land[1];
      RR.offer(s0.id); const o = RR.offered; try { BohemiaRoadEvents.close(false); } catch (e) {} RR.toLake = true; return o.dests.map(x => x.kind); });
    ok('P1 PLANTED: the lake run off, the card lists ' + p1.filter(k => k === 'boat').length + ' marinas (' + p1.join(',') + ')', p1.length >= 1 && p1.every(k => k === 'raft'));
    ok('W5 nothing threw (' + errs.length + ')' + (errs.length ? ': ' + errs.slice(0, 2).join(' | ') : '') + ', the module said nothing went wrong (' + (await fr.evaluate(() => BohemiaRainRaft.err)) + ')', errs.length === 0 && !(await fr.evaluate(() => BohemiaRainRaft.err)));
  } catch (e) { ok('the run [' + String(e && e.message || e).slice(0, 300) + ']', false); }
  try { await d.close(); } catch (e) {}
  done();
})();
