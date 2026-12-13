#!/usr/bin/env node
/* ============================================================================
   ASSETS ONE (12/13/26, VAMILY rule 634(d), screen law 15): PHOTOGRAPH THE WILD BANDS ON THE MAP, THE WAY HE MEETS THEM.
   Paolo 12/13: 'What's up with these old ass ugly assets, bruh? ... I see these guys load in before some of the other shit too.'
   Boots the demo on a phone (upright or sideways), stands him on the busiest open block, draws the frame, and takes:
     1. the whole map as he sees it
     2. a close crop around each band drawn (people, robots, beasts)
     3. the FIRST frame a band is drawn after its sheets are let go and asked again (does an old stand-in flash before the real men?)
   and prints which sheet each band's men came from.
   node tools/bohemia_assets_one_shoot_the_bands.js <outdir> [phone_portrait|phone_landscape]
   ============================================================================ */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const OUT = process.argv[2] || path.join(ROOT, 'records/target/assets_one');
const PROFILE = process.argv[3] || 'phone_portrait';
fs.mkdirSync(OUT, { recursive: true });

(async () => {
  const d = await drive.open({ fog: true, profile: PROFILE });
  const fr = d.fr, page = d.page, errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  try {
    await fr.waitForFunction(() => window.BohemiaWild && BohemiaWild.ensure && BohemiaWild.ensure() && typeof partyMath === 'function' && window.PARTY_MATH && PARTY_MATH.loaded, null, { timeout: 300000 });
    await fr.evaluate(() => { try { loopClose(); } catch (e) {} });
    try { await d.toMap(); } catch (e) { console.log('toMap: ' + e.message.slice(0, 160)); }
    /* who draws a band's men: watch mapPersonDraw for the frame */
    const st = await fr.evaluate(() => {
      var L = BohemiaWild.list(), N = om.n, best = null;
      for (var y = -24; y < N + 24; y += 2) for (var x = -24; x < N + 24; x += 2) { if (!cityWalkable(x, y)) continue; var inV = x >= 0 && y >= 0 && x < N && y < N; if (inV && !sightAtOpen(x, y)) continue;
        city.x = x; city.y = y; var n = 0; L.forEach(function (b) { if (BohemiaWild.heSees(b) && !(b.at.x === b.home.x && b.at.y === b.home.y)) n++; }); if (!best || n > best.n) best = { x: x, y: y, n: n }; }
      city.x = best.x; city.y = best.y; try { CITY_GLIDE.tx = null; } catch (e) {}
      FOG.all = true; HUNT_T0 = performance.now() - 120000;
      try { render(); } catch (e) {}
      return { best: best, drew: BohemiaWild.status().drew };
    });
    console.log('busiest open block', JSON.stringify(st));
    await page.waitForTimeout(3000);
    const box = await page.evaluate(() => { const f = document.querySelector('iframe'); const r = f ? f.getBoundingClientRect() : { x: 0, y: 0 }; return { x: r.x, y: r.y }; });
    const tag = process.env.TAG || 'shot';
    const shots = [];
    for (let z = 0; z <= +(process.env.ZIN || 1); z++) {
      if (z) { await d.pinchIn(); await page.waitForTimeout(1500); }
      await fr.evaluate(() => { FOG.all = true; try { CITY_GLIDE.tx = null; } catch (e) {} try { render(); } catch (e) {} });
      await page.waitForTimeout(6000);
      const r1 = await fr.evaluate(() => { try { render(); } catch (e) {}
        return { hits: BohemiaWild.hits.map(function (h) { return { id: h.id, kind: h.b.kind, fac: h.b.fac, box: h.box }; }), drew: BohemiaWild.status().drew, err: BohemiaWild.err,
          looks: window.MAP_FIGHT_LOOKS ? Object.keys(MAP_FIGHT_LOOKS.state).map(function (k) { return k + ':' + MAP_FIGHT_LOOKS.state[k]; }) : null }; });
      console.log('zoom step ' + z + ': bands drawn ' + JSON.stringify(r1.hits.map(h => h.kind)) + (r1.looks ? ' fight looks ' + r1.looks.join(' ') : '') + (r1.err ? ' ERR ' + r1.err : ''));
      await page.screenshot({ path: path.join(OUT, tag + '_' + PROFILE + '_z' + z + '_whole.png') });
      let i = 0;
      const byKind = {}; r1.hits.filter(h => h.kind !== 'beasts').forEach(h => { (byKind[h.kind] = byKind[h.kind] || []).push(h); });
      const mixed = []; for (let r = 0; mixed.length < 6 && r < 6; r++) Object.keys(byKind).forEach(k => { if (byKind[k][r] && mixed.length < 6) mixed.push(byKind[k][r]); });
      for (const h of mixed) {
        const pad = 30, c = { x: Math.max(0, box.x + h.box.x - pad), y: Math.max(0, box.y + h.box.y - pad), width: h.box.w + pad * 2, height: h.box.h + pad * 2 };
        const f = path.join(OUT, tag + '_' + PROFILE + '_z' + z + '_' + (i++) + '_' + h.kind + '.png');
        await page.screenshot({ path: f, clip: c }); shots.push(f);
      }
      shots.push(r1);
    }
    const who = await fr.evaluate(() => {
      var out = {};
      BohemiaWild.list().forEach(function (b) { out[b.kind] = out[b.kind] || 0; out[b.kind]++; });
      return { kinds: out, people: { RIG_PEOPLE: RIG_PEOPLE.state, RIG_CAST: RIG_CAST.state, mix: Object.keys(RIG_MIX.sheets).map(function (n) { return n + ':' + RIG_MIX.sheets[n].state; }) } };
    });
    console.log(JSON.stringify(who));
    fs.writeFileSync(path.join(OUT, (process.env.TAG || 'shot') + '_' + PROFILE + '.json'), JSON.stringify({ st, shots, who, errs }, null, 1));
  } catch (e) { console.log('ERR ' + e.stack); }
  console.log('page errors: ' + errs.length + (errs.length ? ' ' + errs.slice(0, 3).join(' | ') : ''));
  await d.close();
})();
