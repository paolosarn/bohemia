#!/usr/bin/env node
/* BOHEMIA -- COOK ELEVEN: THE NIGHT WATER, SHOT WHERE HE MEETS IT (VAMILY rule 617; his standing screen laws 12, 13, 15)
   A. THE TITLE (the demo's front door, the camera feed under his letters): the intake and every new night-water feed held one at a time
      by the title's own probe switch (localStorage bohemia.title.feed, the camera feeds gate's way), on a phone upright (390 x 844) and
      sideways (844 x 390). Needs the repo served: BOHEMIA_BASE=http://127.0.0.1:<port>/ (a static server at the repo root).
   B. THE PLACES BY THE WATER: the demo driven to the map (tools/bohemia_drive_the_demo.js), the card of each place in
      slices/crashbox/crashbox.json feed.places opened as his arrival opens it (loopOpenTown), upright and sideways; the shot taken once
      the card's own camera has painted (window.__PLACE_NIGHT_WATER.drawn), and what the band measured written beside it.
   Out: records/target/cook_eleven/ (title_<feed>_<upright|sideways>.jpg, place_<slug>_<upright|sideways>.jpg, shots.json)
     node tools/bohemia_cook_eleven_shoot_the_night_water.js [title] [places]
   REUSE CHECK: draws nothing of its own; it photographs the game: the demo's own driver (tools/bohemia_drive_the_demo.js), the title's
   own probe switch, the map's own door (loopOpenTown). No bank is opened.
   REFERENCE CHECK: AH-01 (the analog horror bible), checked on the real surface at phone size (his standing screen laws 12, 13, 15).
*/
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(ROOT, 'records/target/cook_eleven');
const BASE = process.env.BOHEMIA_BASE || 'http://127.0.0.1:8771/';
const J = JSON.parse(fs.readFileSync(path.join(ROOT, 'slices/crashbox/crashbox.json'), 'utf8')).feed;
const FEEDS = ['d'].concat(Object.keys(J.options).filter(k => /COOK ELEVEN/.test(J.options[k].by || '')).sort());
const SHAPES = { upright: { width: 390, height: 844 }, sideways: { width: 844, height: 390 } };
const log = { title: {}, places: {}, errs: [] };
const want = process.argv.slice(2), doTitle = !want.length || want.includes('title'), doPlaces = !want.length || want.includes('places');
fs.mkdirSync(OUT, { recursive: true });

async function title() {
  const { chromium } = require('playwright');
  const browser = await chromium.launch();
  for (const [shape, vp] of Object.entries(SHAPES)) {
    const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 2, hasTouch: true, isMobile: true, serviceWorkers: 'block' });
    await ctx.addInitScript({ content: "try { localStorage.setItem('bohemia.title.feed', 'd'); } catch (e) {}" });
    const page = await ctx.newPage();
    page.on('pageerror', e => log.errs.push('title ' + shape + ': ' + String(e).slice(0, 160)));
    await page.goto(BASE + 'slices/BOHEMIA_DEMO.html', { waitUntil: 'load', timeout: 120000 });
    for (let i = 0; i < 120; i++) { if (await page.evaluate(() => !!document.getElementById('cbxfeed')).catch(() => false)) break; await page.waitForTimeout(500); }
    for (const k of FEEDS) {
      await page.evaluate(k => localStorage.setItem('bohemia.title.feed', k), k);
      const src = J.options[k][shape === 'upright' ? 'tall' : 'wide'];
      let ok = false;
      for (let i = 0; i < 60 && !ok; i++) {
        ok = await page.evaluate(s => [...document.images].some(im => im.src.indexOf(s) >= 0 && im.complete && im.naturalWidth > 0)
          || performance.getEntriesByType('resource').some(r => r.name.indexOf(s) >= 0 && r.responseEnd > 0), src).catch(() => false);
        if (!ok) await page.waitForTimeout(250);
      }
      await page.waitForTimeout(1600);   /* a beat and a half: the picture painted, the readout on */
      const f = path.join(OUT, 'title_' + k + '_' + shape + '.jpg');
      await page.screenshot({ path: f, type: 'jpeg', quality: 86 });
      log.title[k + ' ' + shape] = { file: path.relative(ROOT, f), loaded: ok, src };
      console.log('title', k, shape, ok ? 'painted' : 'NOT LOADED');
    }
    await ctx.close();
  }
  await browser.close();
}

async function places() {
  const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
  for (const [shape, prof] of [['upright', 'phone_portrait'], ['sideways', 'phone_landscape']]) {
    const d = await open({ profile: prof, fog: true, arm: 'window.__PLACE_VISITS_ON = true;' });
    const fr = d.fr, pg = d.page;
    pg.on('pageerror', e => log.errs.push('places ' + shape + ': ' + String(e).slice(0, 160)));
    try {
      for (let i = 0; i < 240; i++) {
        if (await fr.evaluate(() => !!(window.BOH_REAL_PLACES && BOH_REAL_PLACES.loaded && window.BOH_REGION && BOH_REGION.ready && window.BohemiaPlaceVisits
          && window.BohemiaLocations && BohemiaLocations.ready() && BohemiaPlaceVisits.nightWater && BohemiaPlaceVisits.nightWater.D
          && typeof om !== 'undefined' && om.n && typeof MODE !== 'undefined' && MODE === 'city'))) break;
        await pg.waitForTimeout(500);
      }
      try { await d.toMap(); } catch (e) {}
      await pg.waitForTimeout(1500);
      for (const name of Object.keys(J.places || {})) {
        const r = await fr.evaluate(async (name) => {
          const PV = BohemiaPlaceVisits, wait = (ms) => new Promise(z => setTimeout(z, ms));
          try { PV.close(false); } catch (e) {} try { BohemiaRoadEvents.close(false); } catch (e) {}
          try { if (loopBats() < 300) BohemiaPurse.credit(purseGet(), 'electricity', 300, 'shot', null, loopDay()); } catch (e) {}
          try { const w = wagonGet() || {}; w.food = Math.max(w.food | 0, 30); wagonPut(w); } catch (e) {}
          PV.reset && PV.reset();
          let t = null;
          const real = (BOH_REAL_PLACES.cellsNow() || []).find(c => c.name === name);
          if (real) t = { name: real.name, x: real.x, y: real.y, tier: real.tier, real: real.id, kind: real.kind, role: 'place' };
          else { const q = (BOH_REGION.places || []).find(q => q.name === name); if (q) t = BOH_REGION.placeAt(q.x, q.y, 0); }
          if (!t) return { name, missing: true };
          window.__PLACE_NIGHT_WATER = null;
          city.x = t.x; city.y = t.y; const ret = loopOpenTown(t);
          for (let i = 0; i < 40 && !(window.__PLACE_NIGHT_WATER && window.__PLACE_NIGHT_WATER.drawn > 0); i++) await wait(150);
          const pc = document.getElementById('placecard'), band = pc && pc.querySelector('.pcfeed'), box = pc && pc.querySelector('.pc');
          const R = e => { if (!e) return null; const b = e.getBoundingClientRect(); return [Math.round(b.left), Math.round(b.top), Math.round(b.width), Math.round(b.height)]; };
          return { name, ret, card: !!pc, band: R(band), panel: R(box), shown: band ? band.style.visibility : null, nw: window.__PLACE_NIGHT_WATER, vw: innerWidth, vh: innerHeight,
            fits: box ? box.getBoundingClientRect().bottom <= innerHeight + 1 && box.getBoundingClientRect().top >= -1 : null };
        }, name);
        await pg.waitForTimeout(700);
        const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '_');
        const f = path.join(OUT, 'place_' + slug + '_' + shape + '.jpg');
        await pg.screenshot({ path: f, type: 'jpeg', quality: 86 });
        r.file = path.relative(ROOT, f); log.places[name + ' ' + shape] = r;
        console.log('place', name, shape, r.missing ? 'MISSING' : (r.nw ? 'feed ' + r.nw.feed + ' drawn ' + r.nw.drawn : 'NO BAND'), r.band ? 'band ' + r.band.join('x') : '', r.fits === false ? 'OVERFLOWS' : '');
      }
    } finally { await d.close(); }
  }
}

(async () => {
  if (doTitle) await title();
  if (doPlaces) await places();
  const prev = fs.existsSync(path.join(OUT, 'shots.json')) ? JSON.parse(fs.readFileSync(path.join(OUT, 'shots.json'), 'utf8')) : {};
  if (doTitle) prev.title = log.title; if (doPlaces) prev.places = log.places;
  prev.errs = (doTitle && doPlaces) ? log.errs : (prev.errs || []).concat(log.errs);
  fs.writeFileSync(path.join(OUT, 'shots.json'), JSON.stringify(prev, null, 1));
  console.log('page errors:', log.errs.length, log.errs.slice(0, 4).join(' | '));
})().catch(e => { console.error(e); process.exit(1); });
