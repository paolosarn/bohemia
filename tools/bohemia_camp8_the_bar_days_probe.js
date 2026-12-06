/* CAMP EIGHT 12/6 (VAMILY rule 564(c)): the picture of the map's top bar for the VOTE card: a three-day history in the ledger of use
   (engine/bohemia_burn.js), the counts set, the bar as drawn on the demo. node tools/bohemia_camp8_the_bar_days_probe.js [profile] [out.png]
   (MEDS=n sets the doses; default 0, so the bar says NOBODY HEALS) */
'use strict';
const path = require('path'); const ROOT = path.dirname(__dirname);
const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
(async () => {
  const prof = process.argv[2] || 'phone_portrait';
  const d = await D.open({ profile: prof, door: 180000, engage: true });
  try {
    const fr = d.fr;
    for (let i = 0; i < 120; i++) { if (await fr.evaluate(() => MODE === 'city' && typeof RESTORE_ANSWERED !== 'undefined' && RESTORE_ANSWERED && !!window.BohemiaBurn).catch(() => false)) break; await sleep(500); }
    const r = await fr.evaluate((MEDS) => {
      const B = BohemiaBurn; B.forget(); B.clock(T.day, T.min);
      const s = B.get(); const now = s.now; s.t0 = now - 72;
      s.ev = { meds: [[now - 50, 6], [now - 20, 6]], tape: [[now - 30, 4]], food: [[now - 40, 3], [now - 16, 3]], rounds: [[now - 10, 20]] }; localStorage.setItem(B.KEY, JSON.stringify(s));
      const W = JSON.parse(localStorage.getItem('bohemia.supplies.v1') || '{}'); W.meds = MEDS; W.tape = 40; W.food = 30; W.rounds = 0; localStorage.setItem('bohemia.supplies.v1', JSON.stringify(W));
      try { window.__barPaintRead(); } catch (e) {} try { BohemiaMaterials.tbPaint && BohemiaMaterials.tbPaint(); } catch (e) {}
      return { meds: B.read('meds', MEDS) };
    }, +(process.env.MEDS || 0));
    console.log(JSON.stringify(r));
    await sleep(1500);
    const html = await fr.evaluate(() => { const g = document.querySelector('#bmtb [data-tb=g]'); return g ? g.innerText.replace(/\s+/g, ' ') : null; });
    console.log(html);
    await d.page.screenshot({ path: process.argv[3] || path.join(ROOT, 'records/target/camp8/bar.png'), clip: { x: 0, y: 0, width: prof === 'phone_portrait' ? 390 : 844, height: 90 } });
  } finally { await d.close(); }
})().catch(e => { console.error(e); process.exit(1); });
