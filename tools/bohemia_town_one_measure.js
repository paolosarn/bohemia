#!/usr/bin/env node
/* BOHEMIA -- TOWN ONE MEASURE (TOWN ONE 12/12/26, VAMILY rules 627 and 629).
 * Opens the real settlement screen at phone size (390 x 844) over a local server and measures, at every place in the
 * county list and at the camp:
 *   - does the place have a lot (the scavenge building) in its order, is the lot's tap box on the glass at the fit,
 *     what does the glass call it (the sign, the label), and how many things are left on it;
 *   - the crowd: a tap on somebody in the crowd, what the bubble's name reads, whether a 'Who are you?' button stands,
 *     and whether anything is written to localStorage about who you met.
 * Writes records/target/town_one/MEASURE_<tag>.json and phone shots records/target/town_one/<tag>_*.png.
 *   node tools/bohemia_town_one_measure.js before|after
 */
'use strict';
const path = require('path'), fs = require('fs'), cp = require('child_process');
const { chromium } = require('playwright');
const REPO = path.dirname(__dirname);
const TAG = process.argv[2] || 'after';
const OUT = path.join(REPO, 'records/target/town_one');
fs.mkdirSync(OUT, { recursive: true });
const PLACES = JSON.parse(fs.readFileSync(path.join(REPO, 'banks/BOHEMIA_WHO_LIVES_WHERE_10_17_26.json'), 'utf8')).places;
const PORT = 8900 + Math.floor(Math.random() * 90);
let srv = null;
(async () => {
  srv = cp.spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1'], { cwd: REPO, stdio: 'ignore' });
  await new Promise(r => setTimeout(r, 800));
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: process.env.SIDE ? { width: 844, height: 390 } : { width: 390, height: 844 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  const url = 'http://127.0.0.1:' + PORT + '/slices/BOHEMIA_SETTLEMENT_SCREEN.html';
  await p.goto(url + '?place=HENDERSON&tier=town');
  await p.waitForFunction(() => window.BohemiaSettlement && BohemiaSettlement.ready() && BohemiaSettlement.folk().length, { timeout: 40000 });
  const out = { tag: TAG, places: [], crowd: null, errors: errs };
  async function openAt(pl, o) {
    await p.evaluate(a => BohemiaSettlement.open(Object.assign({ place: { name: a.pl.name, tier: a.pl.tier }, traits: [] }, a.o || {})), { pl, o });
    await p.waitForTimeout(700);
  }
  for (const pl of PLACES) {
    await openAt(pl);
    const r = await p.evaluate(() => {
      const order = BohemiaSettlement.order(), has = order.indexOf('lot') >= 0;
      const sc = document.getElementById('scene').getBoundingClientRect(), v = BohemiaSettlement._view(), raw = has ? BohemiaSettlement._raw('lot') : null;
      const box = raw ? [v.ox + raw[0] * v.s, v.oy + raw[1] * v.s, v.ox + raw[2] * v.s, v.oy + raw[3] * v.s] : null;
      const lot = BohemiaSettlement.lot ? BohemiaSettlement.lot() : null, sg = lot && lot.sign && lot.sign.glass;
      const words = [...document.querySelectorAll('body *')].filter(e => e.children.length === 0 && e.offsetParent !== null && /scaveng/i.test(e.textContent)).map(e => e.textContent.trim()).slice(0, 4);
      const tag = document.getElementById('scavtag');
      return { order, has, box: box ? box.map(Math.round) : null, onGlass: !!box && box[2] > 0 && box[0] < sc.width && box[3] > 0 && box[1] < sc.height,
        lot, words, tag: lot && lot.sign && lot.sign.drawn ? lot.sign.word : null,
        signOnGlass: (!!sg && sg[2] > 0 && sg[0] < sc.width && sg[3] > 0 && sg[1] < sc.height) || !!(lot && lot.sign && lot.sign.edge) };
    });
    /* every other door, tapped where the screen says it is: the lot's plate never takes another door's tap */
    r.stolen = [];
    for (const k of r.order.filter(k => k !== 'lot' && k !== 'build')) {
      await p.evaluate(() => { const s = document.getElementById('sheet'); if (s.classList.contains('on')) document.getElementById('close').click(); }); await p.waitForTimeout(120);
      const xy = await p.evaluate(k => BohemiaSettlement.where(k), k); if (!xy) continue; await p.waitForTimeout(100);
      await p.mouse.click(xy.x, xy.y); await p.waitForTimeout(220);
      if (await p.evaluate(() => BohemiaSettlement.state.open) === 'lot') r.stolen.push(k);
    }
    await p.evaluate(() => { const s = document.getElementById('sheet'); if (s.classList.contains('on')) document.getElementById('close').click(); });
    out.places.push(Object.assign({ name: pl.name, tier: pl.tier }, r));
    if (pl.name === 'HENDERSON' || pl.name === 'JEAN' || pl.name === 'THE STRIP (Mob)') await p.screenshot({ path: path.join(OUT, TAG + '_' + pl.name.replace(/[^A-Z]+/gi, '_') + '.png') });
  }
  /* the camp: the screen opened as the company's own camp */
  await p.evaluate(() => BohemiaSettlement.open({ place: { name: 'YOUR CAMP', tier: 'camp', district: 'suburb', block: [40, 40] }, camp: true, arrival: false, day: 3, min: 600, night: false, traits: [] }));
  await p.waitForTimeout(4000);
  const camp = await p.evaluate(() => { const order = BohemiaSettlement.order(), lot = BohemiaSettlement.lot ? BohemiaSettlement.lot() : null;
    return { order, has: order.indexOf('lot') >= 0, lot, tag: lot && lot.sign && lot.sign.drawn ? lot.sign.word : null, camp2: BohemiaSettlement.camp2 ? BohemiaSettlement.camp2().camp2 : null }; });
  out.camp = camp;
  await p.screenshot({ path: path.join(OUT, TAG + '_CAMP.png') });
  /* the crowd: tap the first crowd person in HENDERSON */
  await openAt({ name: 'HENDERSON', tier: 'town' });
  await p.evaluate(() => localStorage.clear());
  const crowd = await p.evaluate(() => { const q = BohemiaSettlement.folk().filter(z => z.crowd)[0]; return q ? { slot: q.slot } : null; });
  if (crowd) {
    /* a finger on the person (the crowd tool's way): panned to the stall, the figure tried from the hips up until the sheet opens */
    await p.evaluate(() => { const k = BohemiaSettlement.order().indexOf('stall') >= 0 ? 'stall' : 'hall'; BohemiaSettlement.where(k); });
    await p.waitForTimeout(300);
    const pts = await p.evaluate(slot => {
      const q = BohemiaSettlement.folk().filter(z => z.crowd && z.slot === slot)[0], v = BohemiaSettlement._view(), sc = BohemiaSettlement.scale();
      const r = document.getElementById('scene').getBoundingClientRect(); if (!q) return [];
      const cx = v.ox + q.x * v.s, fy = v.oy + q.y * v.s, h = sc.person * v.s, o = [];
      for (const f of [0.3, 0.45, 0.2, 0.6]) for (let dx = 0; dx <= 24; dx += 2) for (const sg of [1, -1]) {
        const x = cx + sg * dx, y = fy - h * f; if (x < 2 || x > r.width - 2 || y < 2 || y > r.height - 2) continue;
        const hit = BohemiaSettlement.personAt(x, y); if (hit && hit.crowd && hit.slot === slot) o.push({ x: r.left + x, y: r.top + y }); }
      return o; }, crowd.slot);
    for (const pt of pts.slice(0, 8)) { await p.mouse.click(pt.x, pt.y); await p.waitForTimeout(350);
      if (await p.evaluate(() => BohemiaSettlement.state.open === 'person')) break; }
    let s = await p.evaluate(() => ({ nm: (document.querySelector('.say .nm') || {}).textContent || null, line: (document.querySelector('.say p') || {}).textContent || null,
      buttons: [...document.querySelectorAll('#sbody button, #sbody .act')].map(e => e.textContent.trim()).filter(Boolean).slice(0, 8), open: BohemiaSettlement.state.open }));
    crowd.sheet = s;
    await p.screenshot({ path: path.join(OUT, TAG + '_CROWD.png') });
  }
  crowd && (crowd.storage = await p.evaluate(() => Object.keys(localStorage).filter(k => /met|greet|asked|hello/i.test(k))));
  out.crowd = crowd;
  fs.writeFileSync(path.join(OUT, 'MEASURE_' + TAG + '.json'), JSON.stringify(out, null, 1));
  const has = out.places.filter(x => x.has), glass = has.filter(x => x.onGlass || x.signOnGlass), tagged = has.filter(x => x.tag);
  console.log(TAG + ': places ' + out.places.length + ', with a lot ' + has.length + ', lot on the glass ' + glass.length + ', SCAVENGE shown ' + tagged.length +
    ', doors stolen by the lot ' + out.places.reduce((a, x) => a + x.stolen.length, 0) + '; camp lot ' + camp.has + ' tag ' + camp.tag + '; crowd ' + JSON.stringify(crowd) + '; errors ' + errs.length);
  await b.close(); srv.kill();
})().catch(e => { console.error(e); try { srv.kill(); } catch (x) {} process.exit(1); });
