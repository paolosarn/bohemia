#!/usr/bin/env node
/* ============================================================================
   NOTHING LIVING WHERE HE CANNOT SEE GATE (WORLD 28, 12/6/26; VAMILY rules 536 (a)-(f), 545 (a)-(e), 556; ask rows 957, 966, 980).
   Record: records/BOHEMIA_WORLD_TWENTY_EIGHT_NOTHING_LIVING_WHERE_HE_CANNOT_SEE_12_6_26.md.

   PAOLO 12/6: 'I shouldn't be able to see anyone unless they're in my vision'; 'why are you even letting me know that there are
   people there if they weren't in my visual radius anyway?'; 'nobody gives a fuck about the mob gate... There's nothing to enter.'

   ONE GATE OVER EVERY DRAWER:
     S1 every call that draws a person or an animal on the map (mapPersonDraw, mapPartyDraw, beastDraw, mapCrowdDraw, tollDraw,
        peopleDraw, mapCaravanRaiders, mapArtDraw) in every map file asks the one sight (mapShows / mapSeesParty / sees / living)
        in the lines before it, or says on its own line why it need not ('sight: ...': a helper whose callers ask, his own crew, a
        place); a new drawer that does neither is red
     S2 the one sight lives in one module (slices/bohemia_map_sight.js shows) and the page hands every drawer to it (mapShows)
     S3 rule 545: no gate post is drawn or made a tap (bohemia_gang_posts.js), the finger names no GATE, no land's name is a tap
   THE STRANGER'S GAME (fog: true, his phone, the demo):
     L1 everything the frame drew living is inside his sight (MAP_DREW.living, every kind, every block)
     L2 the roaming parties, the posts, the trucks, the commuters: every one drawn passes mapSees
     L3 the sight was asked and said no somewhere (the valley is not all in sight: the ask runs)
     L4 a crew coming for him far off is not drawn, no plate, nothing to tap; in his ring it is drawn
     L5 no tap under a town's door is a gate; a finger at each town's door is never a 'post:gate'
     L6 a tap on a land's name is the ground (it walks), nothing only names it
     L7 the bench (fog off) still sees every post on the glass (the checkers' valley is unchanged)
     L8 nothing threw
   ============================================================================ */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.dirname(__dirname);
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + w + ']' : '')); };
const done = () => { console.log('\nNOTHING LIVING WHERE HE CANNOT SEE GATE: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };

/* ---------------- S: the code ---------------- */
const PRIM = /\b(mapPersonDraw|mapPartyDraw|beastDraw|mapCrowdDraw|tollDraw|peopleDraw|mapCaravanRaiders|mapArtDraw)\s*\(/g;
const ASK = /mapShows\(|mapSeesParty\(|\bsees\(|\bliving\(|mapSeesTown\(/;
const files = fs.readdirSync(path.join(ROOT, 'slices')).filter(f => /\.js$/.test(f)).map(f => 'slices/' + f).concat(['slices/BOHEMIA_CITY_WORLD.html']);
const sites = [], bad = [];
for (const f of files) {
  const lines = fs.readFileSync(path.join(ROOT, f), 'utf8').split('\n');
  lines.forEach((l, i) => {
    let m; PRIM.lastIndex = 0;
    while ((m = PRIM.exec(l))) {
      if (/function\s+$/.test(l.slice(0, m.index))) continue;                 /* the drawer's own definition */
      const pre = l.slice(0, m.index); if (/\/\/|\/\*/.test(pre) && !/\*\//.test(pre.slice(pre.lastIndexOf('/*')))) continue;   /* inside a comment */
      const back = lines.slice(Math.max(0, i - 16), i + 1).join('\n');
      const why = /\/\*\s*sight:\s*([^*]+)\*\//.exec(l);
      sites.push(f + ':' + (i + 1));
      if (!ASK.test(back) && !why) bad.push(f + ':' + (i + 1) + ' ' + m[1]);
    }
  });
}
ok('S1 every map drawer of a person or an animal asks the one sight, or says why not (' + sites.length + ' calls)', bad.length === 0 && sites.length > 30, bad.slice(0, 6).join(' | '));
const sight = fs.readFileSync(path.join(ROOT, 'slices/bohemia_map_sight.js'), 'utf8');
const page = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_CITY_WORLD.html'), 'utf8');
ok('S2 the one sight is one module (BohemiaMapSight.shows) and the page hands it every drawer (mapShows)',
   /function shows\(kind, x, y, seen\)/.test(sight) && /shows: shows/.test(sight) && /function mapShows\(kind, x, y, seen\)\{[\s\S]{0,200}BohemiaMapSight\.shows/.test(page)
   && !/HUNT\s*&&\s*HUNT\.id\s*===\s*(p|__q)\.id\)\s*&&\s*!mapSeesParty/.test(page));
const posts = fs.readFileSync(path.join(ROOT, 'slices/bohemia_gang_posts.js'), 'utf8');
const finger = fs.readFileSync(path.join(ROOT, 'slices/bohemia_map_finger.js'), 'utf8');
const jobs = fs.readFileSync(path.join(ROOT, 'slices/bohemia_job_kinds.js'), 'utf8');
ok('S3 rule 545: no gate post drawn or tapped, no GATE in the finger, no land name as a tap',
   /if \(P\.kind === 'gate'\) continue;/.test(posts) && !/'GATE'/.test(finger) && !/landTap\s*\(/.test(finger) && !/function landTap/.test(jobs));

/* ---------------- L: the stranger's game ---------------- */
(async () => {
  const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
  const d = await open({ profile: 'phone_portrait', fog: true });
  const fr = d.fr, pg = d.page, errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 140)));
  await pg.waitForTimeout(5000);
  for (let i = 0; i < 40; i++) { const r = await fr.evaluate(() => !!(window.BohemiaGangPosts && BohemiaGangPosts.all && BohemiaGangPosts.all())); if (r) break; await pg.waitForTimeout(500); }
  const r = await fr.evaluate(() => {
    const out = {};
    window.__MAP_DRAW_UNDER = 1;   /* the map draws even under the place the demo opens on (mapUnderAPlace's own switch for a checker) */
    out.under = (function(){ try { return !!(LOOP.open); } catch (_e) { return null; } })();
    DAY.min = 12 * 60; try { daySync(); } catch (_e) {}
    try { for (let k = 0; k < 4; k++) partiesAdvance(60); } catch (_e) {}
    MAP_DREW = {}; render();
    const L = MAP_DREW.living || {}; out.kinds = {};
    out.badLiving = [];
    Object.keys(L).forEach(k => { out.kinds[k] = [L[k].shown, L[k].hid]; L[k].at.forEach(a => { if (!mapSees(a[0], a[1])) out.badLiving.push(k + '@' + a.join(',')); }); });
    const all = (partiesAll() || []).filter(p => p && p.at);
    out.badParty = Object.keys(MAP_DREW.partyAt || {}).filter(id => { const p = all.find(q => String(q.id) === id); return p && !mapSees(p.at.x | 0, p.at.y | 0); });
    const GP = window.BohemiaGangPosts;
    out.posts = GP.drew || null;
    out.badPost = (GP.hits || []).filter(h => !mapSees(h.P.x, h.P.y)).map(h => h.id);
    out.gateHits = (GP.hits || []).filter(h => h.P && h.P.kind === 'gate').length;
    const TR = window.BohemiaTraffic || {};
    out.badTruck = Object.keys(TR.at || {}).filter(k => { const a = TR.at[k]; return !mapSees(Math.round(a[0]), Math.round(a[1])); });
    out.badWork = Object.keys(MAP_DREW.workAt || {}).filter(k => { const a = MAP_DREW.workAt[k]; return !mapSees(a[3], a[4]); });
    /* a crew coming for him: far, then in his ring */
    const keep = HUNT, N = om.n; let far = null;
    for (let y = 1; y < N - 1 && !far; y++) for (let x = 1; x < N - 1 && !far; x++) if (Math.max(Math.abs(x - city.x), Math.abs(y - city.y)) > 10 && !mapSees(x, y) && cityWalkable(x, y)) far = [x, y];
    HUNT = { id: 'hunt:gate', name: 'A CREW', arch: 'human', count: 4, at: far, steps: 0, made: performance.now() };
    MAP_DREW = {}; render();
    out.huntFar = { drawn: !!MAP_DREW.hunt, box: !!HUNT.box, plate: !!HUNT.plateBox, at: far };
    HUNT.at = [city.x + 1, city.y]; HUNT.box = null; HUNT.plateBox = null;
    MAP_DREW = {}; render();
    out.huntNear = { drawn: !!MAP_DREW.hunt, seen: mapSees(city.x + 1, city.y) };
    HUNT = keep; MAP_DREW = {}; render();
    /* a finger at each town's door (where the gate's men stood) */
    out.gateKeys = []; out.doors = 0;
    try { const ox = window.__MAP_OXY ? __MAP_OXY.ox : 0, oy = window.__MAP_OXY ? __MAP_OXY.oy : 0;
      (GP.all() || []).filter(P => P.kind === 'gate').forEach(P => { const q = iso(P.x, P.y, ox, oy); out.doors++; for (const dy of [-30, -18, -6, 4]) {
        const C = BohemiaMapFinger.gather(q.sx, q.sy + TH / 2 + dy); C.forEach(c => { if (/^post:gate:/.test(c.key) || / GATE$/.test(c.name || '')) out.gateKeys.push(c.key); }); } }); } catch (e) { out.gateErr = String(e.message || e); }
    /* a land's name */
    out.land = null;
    try { const h = (VB.hits || []).filter(q => !BohemiaMapFinger.gather((q.box[0] + q.box[2]) / 2, (q.box[1] + q.box[3]) / 2).length)[0]; if (h) {   /* a name with nothing else drawn under its middle */ window.__LAND_SAID = null; travelStop && travelStop(); const t = BohemiaMapFinger.tap((h.box[0] + h.box[2]) / 2, (h.box[1] + h.box[3]) / 2);
      out.land = { txt: h.txt, answered: t, said: window.__LAND_SAID || null, what: window.__MAP_TAP ? window.__MAP_TAP.what : null }; try { travelStop(); } catch (_e) {} } } catch (e) { out.landErr = String(e.message || e); }
    /* the bench: the fog lifted, every post on the glass drawn */
    const fon = FOG.on; FOG.on = false; MAP_DREW = {}; render(); out.bench = GP.drew ? { posts: GP.drew.posts, hid: GP.drew.hid } : null; FOG.on = fon; MAP_DREW = {}; render();
    window.__MAP_DRAW_UNDER = 0;
    return out;
  });
  const kinds = Object.keys(r.kinds || {});
  ok('L1 everything drawn living is inside his sight (' + kinds.map(k => k + ' ' + r.kinds[k][0] + '/' + r.kinds[k][1]).join(', ') + ')', r.badLiving.length === 0 && kinds.length > 0, r.badLiving.slice(0, 5).join(' '));
  ok('L2 parties, posts, trucks, commuters drawn only in sight', !r.badParty.length && !r.badPost.length && !r.badTruck.length && !r.badWork.length,
     'parties ' + r.badParty.length + ', posts ' + r.badPost.length + ', trucks ' + r.badTruck.length + ', work ' + r.badWork.length + '; posts ' + JSON.stringify(r.posts));
  const hid = kinds.reduce((a, k) => a + r.kinds[k][1], 0);
  ok('L3 the sight said no to what he cannot see (' + hid + ' hidden this frame)', hid > 0);
  ok('L4 a crew coming for him: far off nothing drawn, no plate, nothing to tap; in his ring it is drawn', r.huntFar.at && !r.huntFar.drawn && !r.huntFar.box && !r.huntFar.plate && (r.huntNear.drawn || !r.huntNear.seen),
     JSON.stringify(r.huntFar) + ' ' + JSON.stringify(r.huntNear));
  ok('L5 rule 545: no gate post is a tap; a finger at ' + r.doors + ' towns\' doors is never a GATE', r.gateHits === 0 && r.gateKeys.length === 0 && r.doors > 0 && !r.gateErr, (r.gateErr || '') + r.gateKeys.slice(0, 3).join(' '));
  ok('L6 a tap on a land\'s name is the ground, nothing only names it', !!r.land && !r.land.said && r.land.what === 'ground', JSON.stringify(r.land || r.landErr));
  ok('L7 the bench (fog off) still draws every post on the glass', !!r.bench && r.bench.hid === 0, JSON.stringify(r.bench));
  ok('L8 nothing threw', errs.length === 0, errs.slice(0, 2).join(' | '));
  await d.close();
  done();
})().catch(e => { ok('the gate ran', false, e.message); done(); });
