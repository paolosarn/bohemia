#!/usr/bin/env node
/* A STRANGER MEETS THE RAFT (WORLD 25, 12/5/26; ask row 874, EYES FIVE records/BOHEMIA_EYES_FIVE_THE_12_4_BUILDS_AND_THE_CHEAP_
   LAPTOP_12_04_26.md: 'A STRANGER'S FIRST RAIN HAS NO RAFT NEAR HIM; 2 OF 13 TOWNS HAVE A LANDING... in his first rain at the first
   town (Anarchists) no raft, no wash water and no landing is drawn on his glass'). Rule 501(b), his words: 'all settlements next to a
   wash and sewer system, which is most of them'. Record: records/BOHEMIA_WORLD_TWENTY_FIVE_A_STRANGER_MEETS_THE_RAFT_12_5_26.md.

   THE CAUSE, measured: the raft's landings were tuned 11/30 on the old fixed valley (7 of 13 towns by the valley's five storm trunks);
   A NEW VALLEY EVERY GAME (11/2) seats the towns by the campaign code, and on 40 new games the network served 3.5 of 14 towns (1 at the
   least). THE FIX, where the cause lives (slices/bohemia_rain_raft.js buildNet, rule 495(a)): every town's own drain under the streets
   to the nearest water within the file's drain_blocks, drains feeding drains; the post that says the washes run names the landing
   nearest him and the dark opens over it (the job places' way); the raft's depth cut on its own box.

   THE FILES (no browser)
     F1 one thing, one place: the drains are the raft module's (townDrains in buildNet, the file's drain_blocks with its why, the net
        rebuilt when the seated towns change), the frame reads only the open water (N.open), the raft's cut is its own box, the post's
        words the file's (draft); the map page names none of it
   THE STRANGER (the demo upright, his new game in the dark: fog on, the demo's code K7QM9X, the valley EYES FIVE walked)
     S1 HIS FIRST RAIN AT HIS FIRST TOWN, by the weather's own clock: @thewash names the landing nearest him, a few blocks off; on his
        glass at the map's own zoom the raft is drawn, the landing stands in water, the street floods round it, and the landing wears
        its name (the file's plate word) among the map's names
     S2 A REAL TAP on that raft opens the raftman's card at that landing
     S3 THE DARK OPENS: stood where the nearest landing is under the fog, the washes start: the post names it and the dark opens over
        it, the raft drawn there; a landing nobody named stays dark
     P1 PLANTED: the drains off (drain_blocks 0, the way it was): at his first town no landing near him and no raft on his glass
     V1 THE VALLEYS: 40 new games' codes, the seeded bases on this valley: most towns have a landing (the mean past 8 of 14, never
        under 6), every drain under the streets inside the valley, every landing on ground he can stand on; PLANTED: no drains, the
        old few (the mean under 5)
     N1 nothing threw
   node gates/a_stranger_meets_the_raft_gate.js [files]   About 2 minutes. */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null && w !== '' ? '  [' + String(w).slice(0, 500) + ']' : '')); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const J = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/BOHEMIA_RAIN_RAFT.json'), 'utf8'));
const done = () => { console.log('\nA STRANGER MEETS THE RAFT: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };

{
  const RR = rd('slices/bohemia_rain_raft.js'), MAP = rd('slices/BOHEMIA_CITY_WORLD.html');
  const has = [/var drains = townDrains\(C, towns, reach, RR\.data\.raft\.drain_blocks \| 0, n\);/, /function townDrains\(C, towns, reach, most, n\)/,
    /C\[kk\] = \{ x: x, y: y, open: false, drain: t\.name \}/, /RR\.netBases !== bs/, /for \(var oi = 0, OL = N\.open \|\| \[\]; oi < OL\.length; oi\+\+\)/,
    /mapDepthBlit\(function \(\) \{ bx = vessel\(S, 'raft', s1\.sx, fy, alx \? 'x' : 'y', bob, V\); \}, vb\.x, vb\.y, vb\.w, vb\.h, true\)/,
    /function tellNearest\(\)/, /root\.fogReveal\(c\[0\], c\[1\], 1\.6\)/, /if \(RR\.told && RR\.told\.id === st\.id\) namePlate\(st, s1\.sx, fy, bx\);/, /MAP_PLATES\.push\(\{ t: t,/].map(r => r.test(RR));
  const fr = J.words && J.words.feed_rain, data = J.raft.drain_blocks > 0 && /MEASURED/.test(J.raft.drain_why || '') && /\{near\}/.test((fr && fr.txt_near) || '') && !!J.words.plate && J.words.draft === true;
  ok('F1 one thing, one place: the drains in the raft module\'s net, the net keyed by the seated towns, the frame reads the open water only, the raft cut on its own box, the post names the landing and opens the dark (' + has.map(b => b ? 1 : 0).join('') + '); drain_blocks ' + J.raft.drain_blocks + ' with its measured why, the words the file\'s and draft (' + data + '); the map page names none of it',
     has.every(Boolean) && data && !/townDrains|tellNearest|drain_blocks/.test(MAP));
}
if (process.argv[2] === 'files') done();

(async () => {
  const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const d = await D.open({ keepCards: true, profile: 'phone_portrait', fog: true, arm: "try { localStorage.setItem('bohemia.world.next.v1', 'K7QM9X'); } catch (e) {}" });
  const fr = d.fr, errs = [];
  d.page.on('pageerror', e => errs.push(String(e).slice(0, 240)));
  try {
    for (let i = 0; i < 160; i++) { if (await fr.evaluate(() => !!(window.BohemiaRainRaft && BohemiaRainRaft.data && window.BOH_REGION && BOH_REGION.lakePainted === om.seed && VB.realLake && window.BohemiaFeed && BohemiaFeed.mouth)).catch(() => false)) break; await sleep(500); }
    for (let i = 0; i < 20; i++) { const t = await fr.evaluate(() => !!(window.LOOP && LOOP.frame && LOOP.frame.style.display === 'block')).catch(() => false); if (!t && i > 6) break; if (t) await fr.evaluate(() => loopClose()).catch(() => {}); await sleep(300); }
    const cvRect = () => fr.evaluate(() => { const r = document.getElementById('cv').getBoundingClientRect(); return { x: r.left, y: r.top }; });
    /* the washes start where he stands: the clock ten minutes before the next rain, a frame, then two minutes into it, a frame */
    const rainNow = () => fr.evaluate(() => { const W = BohemiaWeather, sd = BOH_ONE_SEED() >>> 0, nf = W.nextFlow(sd, 1, 0, 60);
      DAY.day = nf.day; DAY.min = Math.max(0, Math.round(nf.t * 1440) - 10); daySync(); BohemiaRainRaft.wasFlow = null; render();
      DAY.min = Math.round(nf.t * 1440) + 2; daySync(); camHold(); render(); return nf; });
    const said = () => fr.evaluate(() => { const p = BohemiaFeed.read({}).filter(q => q.handle === '@thewash'); return p.length ? p[0].text : null; });
    /* S1 his first rain at his first town */
    const start = await fr.evaluate(() => ({ world: window.WORLD_SEED, town: (function () { try { const t = startTownPick(); return t && t.name; } catch (e) { return null; } })(), at: [city.x, city.y], fog: !!(FOG.on && FOG.ready && !FOG.all) }));
    const nf = await rainNow(); await sleep(1200); await fr.evaluate(() => render());
    const s1 = await fr.evaluate(() => { const RR = BohemiaRainRaft, t = RR.told || {}, st = (RR.stops() || []).find(s => s.id === t.id);
      return { told: t, names: MAP_NAMES.drawn.map(e => e.t), flow: RR.flow(), drew: Object.assign({}, RR.drew), hits: RR.hits.map(h => ({ id: h.s.id, box: h.box })), land: st ? st.land : null, me: [city.x, city.y], TW: TW,
        landings: RR.stops().filter(s => s.kind === 'raft').length }; });
    const post = await said();
    const near = (s1.told.town || '').toLowerCase();
    ok('S1 ' + start.world + ', his first town ' + (start.town || '?') + ' in the dark (' + start.fog + '), the first rain on day ' + nf.day + ': @thewash says "' + post + '"; the landing ' + s1.told.id + ' ' + s1.told.blocks + ' blocks off; on his glass at the map\'s zoom (TW ' + Math.round(s1.TW) + ') ' + JSON.stringify(s1.drew),
       start.fog && s1.flow > 0 && post && near && post.indexOf('by ' + near) >= 0 && s1.told.blocks <= 4 && s1.drew.rafts >= 1 && s1.drew.landWater >= 1 && s1.drew.flood >= 3 && s1.hits.some(h => h.id === s1.told.id) && s1.drew.plate === 1 && s1.names.indexOf(J.words.plate) >= 0, JSON.stringify(s1).slice(0, 300));
    /* S2 a real tap on that raft (its lower right, off his men's feet) */
    const hb = (s1.hits.find(h => h.id === s1.told.id) || {}).box; let s2 = { none: true };
    if (hb) { const cr = await cvRect(); await fr.evaluate(() => { BohemiaRainRaft.offered = null; });
      /* WORLD 27 (rule 533(a), EYES SIX): the finger on the raft's own MIDDLE, once (before, three corners were tried and any one passed,
         so the middle, which opened the town, was never asked); and the town must not open */
      await d.tapAt(cr.x + hb.x + hb.w * 0.5, cr.y + hb.y + hb.h * 0.5); await sleep(900);
      s2 = await fr.evaluate(() => ({ offered: BohemiaRainRaft.offered, card: !!document.getElementById('roadcard'), tap: window.__MAP_TAP || null, town: !!(window.LOOP && LOOP.frame && LOOP.frame.style.display === 'block') })); }
    ok('S2 A REAL TAP on the raft\'s middle at ' + s1.told.id + ' opens the raftman\'s card there, not the town (' + (s2.tap && s2.tap.what) + ', town open ' + s2.town + '): ' + (s2.offered ? s2.offered.dests.map(x => x.to + ' ' + x.price + ' BAT').join(', ') : 'nothing'),
       !!(s2.offered && s2.offered.stop === s1.told.id && s2.offered.dests.length >= 1 && s2.card && !s2.town), JSON.stringify(s2).slice(0, 300));
    await fr.evaluate(() => { try { BohemiaRoadEvents.close(); } catch (e) {} });
    /* P1 planted: the drains off, the way it was */
    const p1 = await fr.evaluate(([at]) => { const RR = BohemiaRainRaft, keep = RR.data.raft.drain_blocks; RR.data.raft.drain_blocks = 0; RR.net = null;
      city.x = at[0]; city.y = at[1]; CITY_GLIDE.tx = null; camHold(); render(); render();
      const st = RR.stops().filter(s => s.kind === 'raft'), nearest = Math.min(99, ...st.map(s => Math.max(Math.abs(s.land[0] - city.x), Math.abs(s.land[1] - city.y))));
      const out = { landings: st.length, nearest, rafts: RR.drew.rafts, landWater: RR.drew.landWater };
      RR.data.raft.drain_blocks = keep; RR.net = null; render(); return out; }, [s1.me]);
    ok('P1 PLANTED: the drains off (the way it was): ' + p1.landings + ' landings in the valley, the nearest ' + p1.nearest + ' blocks from him, ' + p1.rafts + ' rafts on his glass (with the drains: ' + s1.landings + ' landings, ' + s1.told.blocks + ' blocks)',
       p1.rafts === 0 && p1.landWater === 0 && p1.nearest > 8 && p1.landings < s1.landings);
    /* S3 the dark opens over the landing it names */
    const s3 = await fr.evaluate(async () => { const RR = BohemiaRainRaft, st = RR.stops().filter(s => s.kind === 'raft'), hid = (c) => fogHides(c[0], c[1]);
      let pick = null;
      for (const L of st) { if (!hid(L.at) || pick) continue;
        for (let r = 7; r <= 9 && !pick; r++) for (let dy = -r; dy <= r && !pick; dy++) for (let dx = -r; dx <= r && !pick; dx++) { if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
          const x = L.land[0] + dx, y = L.land[1] + dy; if (!cityWalkable(x, y)) continue;
          const dist = s => Math.max(Math.abs(s.land[0] - x), Math.abs(s.land[1] - y)); if (st.some(o => o !== L && dist(o) <= r + 1)) continue;
          pick = { L, at: [x, y] }; } }
      if (!pick) return { none: true };
      const other = st.find(s => s !== pick.L && hid(s.at));
      city.x = pick.at[0]; city.y = pick.at[1]; CITY_GLIDE.tx = null; try { fogReveal(city.x, city.y, 2); } catch (e) {}
      const before = hid(pick.L.at); camHold(); RR.wasFlow = false; RR.told = null; render(); render();
      await new Promise(r => setTimeout(r, 1200)); render();
      return { id: pick.L.id, town: pick.L.towns[0].name, before, after: hid(pick.L.at), told: RR.told, drew: Object.assign({}, RR.drew), hit: RR.hits.some(h => h.s.id === pick.L.id), other: other ? { id: other.id, dark: hid(other.at) } : null }; });
    const post3 = await said();
    ok('S3 THE DARK OPENS: stood ' + (s3.told ? s3.told.blocks : '?') + ' blocks from ' + s3.id + ' (' + s3.town + ') under the fog (' + s3.before + '), the washes start: "' + post3 + '"; the dark over it open (' + !s3.after + '), the raft drawn there (' + s3.hit + '); ' + (s3.other ? s3.other.id + ', named by nobody, still dark (' + s3.other.dark + ')' : 'no other landing in the dark'),
       !s3.none && s3.before === true && s3.after === false && s3.told && s3.told.id === s3.id && s3.told.lit >= 1 && post3 && post3.indexOf('by ' + String(s3.town).toLowerCase()) >= 0 && s3.hit && (!s3.other || s3.other.dark === true), JSON.stringify(s3).slice(0, 300));
    /* V1 the valleys */
    const v1 = await fr.evaluate(() => { const RR = BohemiaRainRaft, real = window.ctBases, ds = BohemiaTowns.districtsOf(om, BohemiaCityEdit.cat), n = om.n | 0;
      const AL = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; let s = 12345; const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
      const runs = { on: [], off: [] }, keep = RR.data.raft.drain_blocks; let under = 0, inside = 0, cells = 0, lands = 0, stand = 0;
      try {
        for (let i = 0; i < 40; i++) { let code = ''; for (let j = 0; j < 6; j++) code += AL[Math.floor(rnd() * AL.length)];
          const P = BohemiaWorldSeed.place(ds, code, { classic: CT_BASES_BAKED, n: n }), B = P.bases; window.ctBases = () => B;
          for (const k of ['on', 'off']) { RR.data.raft.drain_blocks = k === 'on' ? keep : 0; RR.net = null;
            const st = RR.stops().filter(q => q.kind === 'raft'), N = RR.net; runs[k].push(st.reduce((a, q) => a + q.towns.length, 0));
            if (k === 'on') { for (const kk in N.cells) { const c = N.cells[kk]; if (!c.drain) continue; cells++; if (!c.open) under++; if (c.x >= 0 && c.y >= 0 && c.x < n && c.y < n) inside++; }
              st.forEach(q => { lands++; if (cityWalkable(q.land[0], q.land[1])) stand++; }); } } }
      } finally { window.ctBases = real; RR.data.raft.drain_blocks = keep; RR.net = null; }
      const mean = a => a.reduce((p, q) => p + q, 0) / a.length;
      return { on: { mean: mean(runs.on), min: Math.min(...runs.on), most: runs.on.filter(v => v >= 8).length }, off: { mean: mean(runs.off), min: Math.min(...runs.off) }, cells, under, inside, lands, stand }; });
    ok('V1 THE VALLEYS, 40 new games: towns with a landing ' + v1.on.mean.toFixed(1) + ' of 14 on the mean, ' + v1.on.min + ' at the least, most of them in ' + v1.on.most + ' games; ' + v1.cells + ' drain blocks, all under the streets (' + v1.under + ') inside the valley (' + v1.inside + '); ' + v1.stand + ' of ' + v1.lands + ' landings on ground he can stand on; PLANTED, no drains: ' + v1.off.mean.toFixed(1) + ' (' + v1.off.min + ' at the least)',
       v1.on.mean >= 8 && v1.on.min >= 6 && v1.cells > 0 && v1.under === v1.cells && v1.inside === v1.cells && v1.stand === v1.lands && v1.off.mean < 5);
  } catch (e) { ok('the page ran', false, String(e && e.stack || e).slice(0, 400)); }
  ok('N1 nothing threw', !errs.length, errs.slice(0, 2).join(' | '));
  await d.close();
  done();
})();
