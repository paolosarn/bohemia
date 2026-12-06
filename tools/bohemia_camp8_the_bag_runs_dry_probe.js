/* CAMP EIGHT 12/6 (VAMILY rule 564): the picture for the VOTE card, from the game's own camera. The demo upright on a phone (390 x 844),
   his men hurt, two doses in the bag, a real tap on the phone's HEAL app: the camp heals what two doses buy, the clock stops, and one of
   his men says it at the top of the camp with his face. Writes the shot (the phone's own 3x, kept at 2x: a person sees it) as a webp.
   node tools/bohemia_camp8_the_bag_runs_dry_probe.js [out.webp]   (about a minute) */
'use strict';
const path = require('path');
const { execFileSync } = require('child_process');
const ROOT = path.dirname(__dirname);
const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const OUT = process.argv[2] || path.join(ROOT, 'records/target/camp8/CAMP_EIGHT_NO_HEALING_WITHOUT_MEDICINE.webp');
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
async function waitFor(fn, ms) { const t = Date.now(); while (Date.now() - t < ms) { try { const v = await fn(); if (v) return v; } catch (e) {} await sleep(250); } return null; }
(async () => {
  const d = await D.open({ profile: 'phone_portrait', door: 180000, engage: true });
  try {
    const fr = d.fr;
    await waitFor(() => fr.evaluate(() => MODE === 'city' && typeof RESTORE_ANSWERED !== 'undefined' && RESTORE_ANSWERED && window.BohemiaCondition && window.BohemiaMapCamp), 90000);
    for (let i = 0; i < 4; i++) { await fr.evaluate(D.offTheTown); await sleep(900); if (await fr.evaluate(() => !townGround(city.x, city.y) && !townSafeAt(city.x, city.y) && !LOOP.open)) break; }
    await fr.evaluate(() => { const KEY = 'bohemia.condition.v1', s = JSON.parse(localStorage.getItem(KEY) || 'null') || { men: {}, dead: [] }; s.men = s.men || {};
      BohemiaCondition.company(LOOP.start && LOOP.start.company).names.forEach(k => { s.men[k] = Object.assign(s.men[k] || {}, { shown: (s.men[k] && s.men[k].shown) || k, main: k === 'YOU', hpMax: 60, lostHp: 40, armHMax: 0, lostH: 0, armBMax: 0, lostB: 0 }); });
      s.medDebt = 0; localStorage.setItem(KEY, JSON.stringify(s));
      const W = JSON.parse(localStorage.getItem('bohemia.supplies.v1') || '{}'); W.meds = 2; W.food = 30; localStorage.setItem('bohemia.supplies.v1', JSON.stringify(W)); });
    const h = await waitFor(() => d.page.evaluate(() => { const ph = document.getElementById('bohphone'), b = ph && ph.querySelector('.app[data-app=heal]'); if (!b || !ph.classList.contains('on')) return null; const r = b.getBoundingClientRect(); return r.width > 0 ? [r.x + r.width / 2, r.y + r.height / 2] : null; }), 15000);
    if (h) await d.page.touchscreen.tap(h[0], h[1]); else await fr.evaluate(() => BohemiaMapCamp.make());
    await waitFor(() => fr.evaluate(() => !!window.__CAMP_EMPTY), 45000);
    await sleep(1400);
    const png = OUT.replace(/\.webp$/, '.png');
    require('fs').mkdirSync(path.dirname(OUT), { recursive: true });
    await d.page.screenshot({ path: png });
    execFileSync('python3', ['-c', 'import sys; from PIL import Image; im = Image.open(sys.argv[1]).convert("RGB"); im = im.resize((780, round(im.height * 780 / im.width)), Image.LANCZOS); im.save(sys.argv[2], "WEBP", quality=72, method=6)', png, OUT]);
    require('fs').unlinkSync(png);
    console.log(JSON.stringify(await fr.evaluate(() => window.__CAMP_EMPTY)), '->', OUT);
  } finally { await d.close(); }
})().catch(e => { console.error(e); process.exit(1); });
