#!/usr/bin/env node
/* ============================================================================
   THE TOLL CREWS STAND ON THE ROAD (WORLD 16 11/29, VAMILY rule 494(d): 'each kind plays different on the map, never only a different
   card'; the routine 'the map's side of JOBS 2's job kinds as they land (the road's toll crews...), reading plainly on the map';
   records/BOHEMIA_WORLD_SIXTEEN_THE_TOLL_CREWS_STAND_ON_THE_ROAD_11_29_26.md).

   MEASURED BEFORE (the demo, main at JOBS 2's BUILD 11/28t): taking 'Clear the two tolls on the scrap road' drew nothing on the map but the
   next place's ring and its name; the two crews he was sent to clear were not there.

     T1 the board's own road-crews offer taken in the town he starts in: both toll legs drawn where they wait, two of the job's men each and
        the barricade and tyres in (the fight kit's own pieces)
     T2 the men face him; the next leg keeps the next-place mark
     T3 PLANTED: the drawer taken away (BohemiaTraffic.tollDraw = null): no toll drawn
     T4 the alpha on its side: both drawn; nothing threw on either page

   Run: node gates/the_toll_crews_stand_on_the_road_gate.js     (about 1 minute)
   ============================================================================ */
'use strict';
const path = require('path');
const ROOT = path.join(__dirname, '..');
const { open } = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
let pass = 0, fail = 0;
const ok = (name, cond, info) => { if (cond) pass++; else fail++; console.log((cond ? '  ok   ' : '  FAIL ') + name + (info ? '  [' + info + ']' : '')); return cond; };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function take(d) {
  const fr = d.fr;
  for (let i = 0; i < 160; i++) { if (await fr.evaluate(() => !!(window.om && om.n && window.BohemiaTraffic && window.BohemiaJobKinds && BohemiaJobKinds.ready && BohemiaJobKinds.ready() && window.BohemiaBoardShelf)).catch(() => false)) break; await sleep(400); }
  for (let i = 0; i < 20; i++) { const t = await fr.evaluate(() => !!(window.LOOP && LOOP.frame && LOOP.frame.style.display === 'block')).catch(() => false); if (!t && i > 6) break; if (t) await fr.evaluate(() => loopClose()).catch(() => {}); await sleep(500); }
  const j = await fr.evaluate(() => { const o = BohemiaBoardShelf.shelf().offers.filter((x) => BohemiaJobKinds.kindOf(x) === 'road-crews')[0]; if (!o) return null;
    loopTakeContract(Object.assign({}, o, { says: String(o.says).replace(/\{pay\}/g, o.pay) })); const jj = LOOP.held.filter((h) => h.id === o.id)[0];
    return jj ? { id: jj.id, title: jj.title, legs: jj.legs.filter((L) => L.go === 'road' && L.fight).map((L) => [L.x, L.y, L.name]) } : null; });
  if (!j) return null;
  const L = j.legs[0];
  await fr.evaluate((L) => { city.x = L[0] - 2; city.y = L[1] - 2; CITY_GLIDE.tx = null; setZoomAt(2); try { camHold(); } catch (e) {} render(); }, L);
  for (let i = 0; i < 30; i++) { if (await fr.evaluate(() => { render(); const t = MAP_DREW.tolls || []; return t.length >= 2 && t.every((x) => x.kit && x.men === 2); })) break; await sleep(300); }
  return j;
}
const look = (fr) => fr.evaluate(() => { render();
  return { tolls: (MAP_DREW.tolls || []).map((t) => Object.assign({}, t)), me: [city.x, city.y], err: window.__JOB_DRAW_ERR || null }; });

(async () => {
  let d; const errs = [];
  try { d = await open({ keepCards: true, profile: 'phone_portrait' }); } catch (e) { ok('the demo boots [' + String(e.message).slice(0, 120) + ']', false); }
  if (d) {
    d.page.on('pageerror', (e) => errs.push(String(e).slice(0, 160)));
    try {
      const j = await take(d);
      if (!j) ok('a road-crews offer on the board of the town he starts in', false);
      else {
        const r = await look(d.fr);
        ok('T1 "' + j.title + '": ' + r.tolls.length + ' tolls drawn of ' + j.legs.length + ' (' + r.tolls.map((t) => t.at.join(',') + ' ' + t.men + ' men, kit ' + t.kit).join('; ') + ')',
          r.tolls.length === j.legs.length && r.tolls.every((t) => t.men === 2 && t.kit) && !r.err);
        const faceOf = (t) => ({ '1,0': 'SE', '0,1': 'SW', '1,1': 'S', '1,-1': 'E', '-1,0': 'NW', '0,-1': 'NE', '-1,-1': 'N', '-1,1': 'W' })[Math.sign(r.me[0] - t.at[0]) + ',' + Math.sign(r.me[1] - t.at[1])];
        const P = await d.fr.evaluate(() => ({ marks: (window.__JOB_MARKS || []).length }));
        ok('T2 the men face him (' + r.tolls.map((t) => t.face + ' for ' + faceOf(t)).join(', ') + '); the next place marked (' + P.marks + ')', r.tolls.every((t) => t.face === faceOf(t)) && P.marks >= 1);
        const pl = await d.fr.evaluate(() => { const f = BohemiaTraffic.tollDraw; BohemiaTraffic.tollDraw = null; render(); const n = (MAP_DREW.tolls || []).length; BohemiaTraffic.tollDraw = f; return n; });
        ok('T3 PLANTED: the drawer taken away, ' + pl + ' tolls drawn', pl === 0);
      }
    } catch (e) { ok('the demo legs ran [' + String(e.message).slice(0, 160) + ']', false); }
    ok('T4a nothing threw on the demo', errs.length === 0, errs[0] || '');
    await d.close();
  }
  let a; const errs2 = [];
  try { a = await open({ keepCards: true, profile: 'phone_landscape', alpha: true }); } catch (e) { ok('the alpha boots [' + String(e.message).slice(0, 120) + ']', false); }
  if (a) {
    a.page.on('pageerror', (e) => errs2.push(String(e).slice(0, 160)));
    try { const j = await take(a); const r = j ? await look(a.fr) : { tolls: [] };
      ok('T4 THE ALPHA ON ITS SIDE: ' + r.tolls.length + ' tolls drawn, nothing threw', !!j && r.tolls.length === j.legs.length && errs2.length === 0, errs2[0] || ''); }
    catch (e) { ok('the alpha legs ran [' + String(e.message).slice(0, 160) + ']', false); }
    await a.close();
  }
  console.log('\nTHE TOLL CREWS STAND ON THE ROAD: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
