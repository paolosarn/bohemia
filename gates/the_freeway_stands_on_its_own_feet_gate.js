/* ============================================================================
   THE FREEWAY STANDS ON ITS OWN FEET -- BOWL TWO gate, 12/15/26, ask row 1195 (a bug of VAMILY rule 649(c))
   PAOLO 12/15 (records/paolo_screens/PAOLO_THE_FREEWAY_LEG_ON_A_WALL_12_15_26.png, the Remnants' screen, BOWL ONE's 12/15f): 'this
   looks decent just keep in mind that freeway leg doesnt look organic especially when just slappen ontop of a buildings wall and shit
   not looking pysically possible pls'.
   MEASURED before (BUILD 12/15f): the two corner decks carried eight two-column bents baked into their pictures at fixed places; the
   pictures are laid on the glass's corners, so the legs landed on whatever the town had there (the Remnants upright: a column on the
   barber's roof edge and wall).
   HOLDS, on the real town screen at the phone upright (390 x 844), on its side (844 x 390) and the 1920 x 1080 laptop, on EVERY town
   of the valley (the map's freeway towns as the map says, every other town forced, because a new game's valley puts the freeway by
   other towns):
     F1  THE DECKS ARE DRAWN: every freeway town draws both corner decks
     F2  NO FOOT ON A BUILDING: no pier the glass can show has its footing (the pad, the dirt round it, what stands at its base) over
         any building, wall, roof, stall or prop of the town picture, read here from COOK's measured boxes on disk
         (settlement_ground_towns/settlement_walk.json, settlement_walk.json) and the page's own (the arena's pit), or over a shop's
         front
     F3  THE DECK IS HELD: every drawn deck stands on piers no more than 46 m apart (60 at the most, never more), from end to end
     F4  WHAT IT SAYS IT DREW IS DRAWN: every pier the picture can show is painted (its picture in); how many stand clear of the deck
         where he sees the column is counted (at the towns' 45 degree camera a 15 m deck hides a column under its middle unless it is
         more than 9.2 m up)
     F5  THE TOWN MAKES ROOM: the footings are in the town's walk blocks, so nobody walks through a pier
     F6  BY NIGHT TOO: the night's decks and piers drawn on a freeway town
     F7  PLANTED: one leg moved back onto a building (BohemiaFreewayCorners.plant = 'wall') is caught by F2
     F8  nothing threw
     F9  (all three glasses) the legs are not always hidden: one pier at least stands where he sees its column
   node gates/the_freeway_stands_on_its_own_feet_gate.js [--measure] [--glass phone_portrait]
   ============================================================================ */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.dirname(__dirname);
const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
const MEASURE = process.argv.includes('--measure');
const gi = process.argv.indexOf('--glass'), ONLY = gi > 0 ? process.argv[gi + 1] : null;
let pass = 0, fail = 0, VISIBLE = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + w + ']' : '')); };
const TOWNS_W = JSON.parse(fs.readFileSync(path.join(ROOT, 'slices', 'settlement_ground_towns', 'settlement_walk.json'), 'utf8')).pictures;
const TIER_W = JSON.parse(fs.readFileSync(path.join(ROOT, 'slices', 'settlement_walk.json'), 'utf8')).pictures;
const DATA = JSON.parse(fs.readFileSync(path.join(ROOT, 'slices', 'freeway_corners', 'freeway_corners.json'), 'utf8'));
const MAXSPAN = 60;
const GLASS = [['the phone upright', 'phone_portrait'], ['the phone on its side', 'phone_landscape'], ['the 1920 x 1080 laptop', 'widescreen']].filter(g => !ONLY || g[1] === ONLY);
const hit = (r, b, m) => r[0] < b[2] - m && r[2] > b[0] + m && r[1] < b[3] - m && r[3] > b[1] + m;

async function onGlass(profile) {
  const out = { profile, towns: [], errs: [] }; let d = null;
  try {
    d = await open({ profile, fog: false, engage: false });
    const fr = d.fr, page = d.page; page.on('pageerror', e => out.errs.push(String(e).slice(0, 160)));
    await fr.waitForFunction(() => typeof loopOpenTown === 'function' && typeof ctBases === 'function' && ctBases() && typeof townFreeway === 'function', null, { timeout: 180000 });
    const who = await fr.evaluate(() => { const B = ctBases(), r = {}; for (const k in B) { const b = B[k]; r[k] = !!townFreeway({ name: k, x: b.x, y: b.y, tier: mapTierOf(k) }); } return r; });
    const sf = () => page.frames().find(f => /SETTLEMENT_SCREEN/.test(f.url()));
    const openT = async (n) => { await fr.evaluate(n => { try { loopClose(); } catch (e) {} const b = ctBases()[n]; loopOpenTown({ name: n, x: b.x | 0, y: b.y | 0, tier: mapTierOf(n), blocks: 0 }); }, n); await page.waitForTimeout(500); };
    const read = async (force, plant) => { let r = null;
      for (let k = 0; k < 90; k++) { await page.waitForTimeout(220); const f = sf(); if (!f) continue;
        r = await f.evaluate(([force, plant]) => { const C = window.BohemiaFreewayCorners; if (!C) return null; C.force = force; C.plant = plant;
          const P = {}; for (const id in (C.plans || {})) { const p = C.plans[id]; P[id] = { held: p.held, slide: p.slide, maxSpan: p.maxSpan, piers: (p.piers || []).map(q => ({ s: q.s, n: q.n, seen: q.seen, box: q.box.map(Math.round), planted: !!q.planted })) }; }
          let walk = null; try { walk = C.walkFeet(); } catch (e) {}
          return { drew: C.drew, loaded: !!C.data, night: !!C.night, src: C.src, kind: C.srcKind, pw: C.pw, ph: C.ph, g: C.g, plans: P, blocks: C.blocksSeen || [], fronts: C.frontsSeen || [], walk, plant: C.plant }; }, [force, plant]).catch(() => null);
        if (r && r.loaded && r.drew.length >= 2 && r.drew.reduce((a, p) => a + p.piers.length, 0) === Object.values(r.plans).reduce((a, p) => a + p.piers.filter(q => q.seen).length, 0) && k > 5) break; }
      return r; };
    for (const n of Object.keys(who)) {
      await openT(n);
      const r = await read(!who[n], null); out.towns.push({ name: n, fw: who[n], r });
    }
    const fwT = Object.keys(who).filter(k => who[k]);
    const tN = fwT[0] || Object.keys(who)[0];
    if (tN) {
      await openT(tN); await sf().evaluate(() => { try { BohemiaSettlement.open({ night: true }); } catch (e) {} }).catch(() => {}); await page.waitForTimeout(1200);
      out.night = { name: tN, r: await read(!who[tN], null) };
      /* the plant: one leg moved back onto a building, on every town until one shows a leg */
      for (const n of Object.keys(who)) { await openT(n); const r = await read(!who[n], 'wall'); if (r && r.drew.some(p => p.piers.some(q => q.planted))) { out.plant = { name: n, r }; break; } }
      try { await sf().evaluate(() => { BohemiaFreewayCorners.plant = null; }); } catch (e) {}
    }
  } catch (e) { out.fail = String(e && e.message || e).slice(0, 300); }
  try { if (d) await d.close(); } catch (e) {}
  return out;
}

/* my own reading: every shown pier's footing against the town picture's boxes from disk, the page's extra ones and the shop fronts */
function judge(r) {
  const res = { feet: 0, bad: [], held: true, spans: [], shownPlan: 0, shownDrawn: 0 };
  if (!r) return res;
  const disk = ((r.kind === 'towns' ? TOWNS_W : TIER_W)[r.src] || {}).blocks || null;
  res.disk = !!disk;
  const all = (disk || []).concat(r.blocks || []), fronts = r.fronts || [];
  for (const p of r.drew) for (const q of p.piers) {
    res.feet++;
    const b = all.find(b => hit(q.box, b, 0)), f = fronts.find(b => hit(q.box, b, 0));
    if (b || f) res.bad.push(p.id + ' s' + q.s + ' at ' + q.foot + ' on ' + JSON.stringify(b || f) + (f && !b ? ' (a shop front)' : ''));
  }
  for (const id in r.plans) { const pl = r.plans[id]; if (!pl.held) { res.held = false; res.spans.push(id + ' not held'); continue; }
    const P = DATA.pieces[id], G = P.geometry, ss = [G.s0].concat(pl.piers.map(q => q.s)).concat([G.s1]);
    for (let i = 1; i < ss.length; i++) { const gap = ss[i] - ss[i - 1]; if (gap > MAXSPAN) { res.held = false; res.spans.push(id + ' ' + gap + ' m'); } }
    res.shownPlan += pl.piers.filter(q => q.seen).length; }
  res.shownDrawn = r.drew.reduce((a, p) => a + p.piers.length, 0);
  res.visible = r.drew.reduce((a, p) => a + p.piers.filter(q => q.vis >= 1.8).length, 0);
  return res;
}

(async () => {
  for (const [gn, prof] of GLASS) {
    const O = await onGlass(prof);
    if (O.fail) { ok('F0 ' + gn + ': the town screens opened', false, O.fail); continue; }
    const J = O.towns.map(t => ({ t, j: judge(t.r) }));
    if (MEASURE) for (const { t, j } of J) console.log(JSON.stringify({ glass: prof, town: t.name, fw: t.fw, src: t.r && t.r.src, g: t.r && t.r.g, drew: t.r && t.r.drew.map(p => ({ id: p.id, slide: p.slide, piers: p.piers.map(q => q.s + '/' + q.n + '@' + q.foot) })), bad: j.bad, spans: j.spans }));
    const fw = J.filter(x => x.t.fw);
    ok('F1 ' + gn + ': every freeway town draws both decks (' + fw.map(x => x.t.name).join(', ') + ')', fw.length > 0 && fw.every(x => x.t.r && x.t.r.drew.length === 2),
       fw.filter(x => !(x.t.r && x.t.r.drew.length === 2)).map(x => x.t.name + ':' + (x.t.r ? x.t.r.drew.length : '-')).join(' '));
    const feet = J.reduce((a, x) => a + x.j.feet, 0), bad = [].concat(...J.map(x => x.j.bad.map(b => x.t.name + ' ' + b)));
    ok('F2 ' + gn + ': no foot on a building: ' + feet + ' piers shown on ' + J.length + ' towns, ' + bad.length + ' on a building, wall, prop or shop front; every town\'s boxes read from disk: ' + J.every(x => x.j.disk),
       bad.length === 0 && J.every(x => x.j.disk) && J.length >= 8, bad.slice(0, 3).join(' | '));
    const unheld = [].concat(...J.map(x => x.j.spans.map(s => x.t.name + ' ' + s)));
    ok('F3 ' + gn + ': every deck held end to end, no span over ' + MAXSPAN + ' m', J.every(x => x.j.held && x.t.r && x.t.r.drew.length === 2), unheld.slice(0, 4).join(' | '));
    const withLeg = J.filter(x => x.j.shownDrawn > 0).length, mismatch = J.filter(x => x.j.shownPlan !== x.j.shownDrawn).map(x => x.t.name + ' ' + x.j.shownPlan + '/' + x.j.shownDrawn);
    const vis = J.reduce((a, x) => a + x.j.visible, 0); VISIBLE += vis;
    ok('F4 ' + gn + ': every pier the picture can show is painted (' + J.reduce((a, x) => a + x.j.shownDrawn, 0) + ' on ' + withLeg + ' towns; ' + vis + ' of them stand clear of the deck where he sees the column, the rest behind the deck or past the glass)', mismatch.length === 0, mismatch.join(' '));
    const walkOk = J.filter(x => x.j.shownDrawn > 0).every(x => x.t.r.walk >= 1);
    ok('F5 ' + gn + ': the footings are in the town\'s walk blocks (nobody walks through a pier) on ' + withLeg + ' towns', walkOk, J.filter(x => x.j.shownDrawn > 0 && !(x.t.r.walk >= 1)).map(x => x.t.name + ':' + x.t.r.walk).join(' '));
    const N = O.night && O.night.r, Nj = judge(N);
    ok('F6 ' + gn + ': by night too (' + (O.night ? O.night.name : '-') + '): ' + (N ? N.drew.length + ' decks, ' + Nj.shownDrawn + ' piers, night ' + N.night + ', ' + Nj.bad.length + ' on a building' : '-'),
       !!N && N.night && N.drew.length === 2 && Nj.bad.length === 0 && Nj.held);
    const Pj = O.plant ? judge(O.plant.r) : null;
    ok('F7 ' + gn + ': PLANTED, a leg moved back onto a building on ' + (O.plant ? O.plant.name : '-') + ': F2 catches ' + (Pj ? Pj.bad.length : '-'), !!Pj && Pj.bad.length >= 1, Pj && Pj.bad[0]);
    ok('F8 ' + gn + ': nothing threw' + (O.errs.length ? ': ' + O.errs[0] : ''), !O.errs.length);
  }
  if (GLASS.length === 3) ok('F9 the legs are not always hidden: ' + VISIBLE + ' piers stand where he sees their columns, over the three glasses (one at least; most stand behind the deck or past the glass, which is where a 45 degree camera puts a real viaduct\'s legs)', VISIBLE >= 1);
  console.log('\nTHE FREEWAY STANDS ON ITS OWN FEET: ' + pass + ' ok, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
