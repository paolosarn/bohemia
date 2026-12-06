#!/usr/bin/env node
/* NOTHING LIVING WHERE HE CANNOT SEE, the picture for its VOTE card (WORLD 28, 12/6/26; VAMILY rules 536(f), 545; record
   records/BOHEMIA_WORLD_TWENTY_EIGHT_NOTHING_LIVING_WHERE_HE_CANNOT_SEE_12_6_26.md; gate gates/nothing_living_where_he_cannot_see_gate.js).
   The demo on a phone held upright, the stranger's game (the fog on), late morning, a stretch of the valley he has walked (its fog
   lifted, as in his screenshot). Two panels from the game's own camera, the same frame: BEFORE (the old sight: every post, crowd,
   truck and band drawn wherever it stood) and NOW (only what he can see from where he stands: his block and straight down his street).
   node tools/bohemia_world_twenty_eight_nothing_living_where_he_cannot_see_picture.js [--out file.webp] */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { chromium } = require('playwright');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const OUT = path.resolve(ROOT, arg('--out', 'records/target/WORLD_TWENTY_EIGHT_NOTHING_LIVING_WHERE_HE_CANNOT_SEE.webp'));
const DIR = path.join(require('os').tmpdir(), 'world28_sight'); fs.mkdirSync(DIR, { recursive: true });
const ZOOM = +arg('--zoom', '1.7');
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
(async () => {
  const d = await drive.open({ profile: 'phone_portrait', fog: true, keepCards: true });
  const fr = d.fr, page = d.page;
  await fr.waitForFunction(() => window.BohemiaGangPosts && BohemiaGangPosts.all() && BohemiaGangPosts.all().length, null, { timeout: 300000 });
  await fr.evaluate(() => { try { loopClose(); } catch (e) {} });
  await sleep(800);
  await fr.evaluate(drive.offTheTown).catch(() => null);
  await sleep(1500);
  const spot = await fr.evaluate(() => {
    window.__MAP_DRAW_UNDER = 1; DAY.min = 11 * 60; try { daySync(); } catch (e) {}
    const C = BohemiaGangPosts.all().filter(p => p.kind === 'checkpoint'), N = om.n, cheb = (a, b, c, e) => Math.max(Math.abs(a - c), Math.abs(b - e));
    let best = null;
    for (let y = 2; y < N - 2; y++) for (let x = 2; x < N - 2; x++) {
      if (!cityWalkable(x, y) || !sightRoad(x, y)) continue;
      const keep = [city.x, city.y]; city.x = x; city.y = y;
      const near = C.filter(p => cheb(x, y, p.x, p.y) <= 7), inSight = near.filter(p => mapSees(p.x, p.y));
      city.x = keep[0]; city.y = keep[1];
      if (!inSight.length || near.length < 2) continue;
      const s = near.length * 10 - inSight.length;
      if (!best || s > best.s) best = { s, x, y, near: near.length, seen: inSight.length };
    }
    return best;
  });
  if (!spot) throw new Error('no spot with a post in sight and others near');
  const SET = (old) => fr.evaluate((o) => {
    window.__MAP_DRAW_UNDER = 1; try { loopClose(); } catch (e) {} try { if (window.parent.BohemiaRoadEvents) window.parent.BohemiaRoadEvents.close(false); } catch (e) {} city.x = o.x; city.y = o.y;
    FOG.all = true;   /* the valley he has walked, all of it lifted (as in his screenshot): the sight still holds, the fog's dark does not */
    if (o.old) { window.__SIGHT_REAL = window.__SIGHT_REAL || window.mapShows; window.mapShows = function (k, x, y) { return BohemiaMapSight.shows(k, x, y, true); }; }
    else if (window.__SIGHT_REAL) window.mapShows = window.__SIGHT_REAL;
    try { for (let k = 0; k < 3; k++) partiesAdvance(30); } catch (e) {}
    setZoomAt(o.z); try { camHold(); } catch (e) {} render();
    const L = MAP_DREW.living || {}, t = {}; Object.keys(L).forEach(k => { t[k] = L[k].shown; });
    return { posts: (BohemiaGangPosts.drew || {}).posts, living: t };
  }, { x: spot.x, y: spot.y, old, z: ZOOM });
  const shots = [];
  for (const k of ['before', 'now']) {
    const r = await SET(k === 'before'); await sleep(1800); const r2 = await SET(k === 'before'); await sleep(500);
    const f = path.join(DIR, k + '.png'); await page.screenshot({ path: f });
    const n = Object.keys(r2.living).reduce((a, q) => a + r2.living[q], 0);
    shots.push({ f, cap: k === 'before' ? 'BEFORE: the old way. Every post, crowd, truck and band on the ground you had walked was drawn, wherever it stood: ' + r2.posts + ' posts and ' + n + ' groups of people drawn on this screen.'
      : 'NOW: only what you can see from where you stand: your block and straight down your street. ' + r2.posts + ' post' + (r2.posts === 1 ? '' : 's') + ' and ' + n + ' group' + (n === 1 ? '' : 's') + ' of people (yours among them) here. Walk on and the rest show up when they come into view.' });
  }
  await fr.evaluate(() => { if (window.__SIGHT_REAL) window.mapShows = window.__SIGHT_REAL; window.__MAP_DRAW_UNDER = 0; FOG.all = false; });
  await d.close();
  const br = await chromium.launch(); const p = await br.newPage({ viewport: { width: 900, height: 900 }, deviceScaleFactor: 1 });
  const cell = s => '<figure><div class="c"><img src="data:image/png;base64,' + fs.readFileSync(s.f).toString('base64') + '"></div><figcaption>' + s.cap.replace(/</g, '&lt;') + '</figcaption></figure>';
  await p.setContent('<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#16130f;color:#e8dcc4;font:13px ui-monospace,Menlo,monospace;padding:16px;width:900px;box-sizing:border-box}' +
    'h1{font-size:24px;color:#f0e2c2;letter-spacing:2px;margin:0 0 4px}p{margin:0 0 12px;color:#bfae8e}.row{display:flex;gap:14px;margin-bottom:14px}figure{margin:0;flex:1}' +
    '.c{height:600px;overflow:hidden;border:2px solid #3a2f22;position:relative}.c img{position:absolute;left:0;top:-120px;width:100%}figcaption{margin-top:7px;color:#f0b44c;line-height:1.35}</style>' +
    '<h1>NOBODY YOU CAN\'T SEE</h1><p>The same spot, the same minute. People and animals show only inside your sight, like Battle Brothers. Towns and places stay on your map.</p>' +
    '<div class="row">' + shots.map(cell).join('') + '</div>');
  await p.waitForTimeout(300); const h = await p.evaluate(() => document.body.scrollHeight); await p.setViewportSize({ width: 900, height: h });
  await p.screenshot({ path: OUT.replace(/\.webp$/, '.png'), fullPage: true });
  await br.close();
  try { require('child_process').execFileSync('python3', ['-c', 'import sys; from PIL import Image; Image.open(sys.argv[1]).save(sys.argv[2], "WEBP", quality=78)', OUT.replace(/\.webp$/, '.png'), OUT]); fs.unlinkSync(OUT.replace(/\.webp$/, '.png')); }
  catch (e) { console.log('no webp: kept the png'); }
  console.log('wrote ' + OUT + ' ' + JSON.stringify(spot));
  process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
