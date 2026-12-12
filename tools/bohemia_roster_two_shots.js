/* ROSTER TWO (VAMILY rule 624, Paolo 12/12): the crew screen photographed at phone size, upright and sideways, with a company
   like the one in his two screenshots (ten men, helmets on, two wounded with days, one with a level waiting), and every slot's
   box in FRONT and BACK measured before and after a man is moved. The pictures go to records/target/roster_two/.
   Run: node tools/bohemia_roster_two_shots.js <before|after> [port]
   Also required by gates/the_crew_screen_shows_faces_gate.js (open10, slots, PROFILES). */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.dirname(__dirname);
const T = require(path.join(ROOT, 'tools', 'bohemia_ui_company_screen_count.js'));
const OUT = path.join(ROOT, 'records', 'target', 'roster_two');
const PROFILES = {
  up: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  side: { viewport: { width: 844, height: 390 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  small: { viewport: { width: 360, height: 740 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true }
};
const BGS = ['sellsword', 'militia', 'brawler', 'retired_soldier', 'thief', 'miner', 'sellsword', 'militia', 'brawler', 'thief'];
const COMPANY = BGS.map(b => ({ background: b, level: 1 }));
const HELM = { id: 'kettle_hat', kind: 'head', name: 'a riot helmet', was: 'Kettle Hat', price: 45, nums: 'holds 115  weight 6' };

/* his screenshot's company: helmets on most, two struck down with days left, one level waiting */
async function open10(page, port) {
  const fr = await T.openCrew(page, port, { company: COMPANY, climb: {} });
  await fr.waitForFunction(() => BohemiaRosterScreen.state.crew.length >= 10, null, { timeout: 20000 }).catch(() => {});
  await fr.evaluate(h => {
    const S = BohemiaRosterScreen.state;
    S.crew.forEach((m, i) => { if (i % 3 !== 2 && m.gear) m.gear.head = Object.assign({}, h); });
    if (S.crew[3]) S.crew[3].hurt = { days: 4 };
    if (S.crew[5]) S.crew[5].hurt = { days: 1 };
    if (S.crew[1]) S.crew[1].points = 1;
    BohemiaRosterScreen.choose(S.sel == null ? 0 : S.sel);
  }, HELM);
  await page.waitForTimeout(1200);
  return fr;
}
/* every slot in FRONT and BACK, its box on the glass, in order */
const slots = fr => fr.evaluate(() => ['front', 'back'].map(r => [...document.querySelectorAll('#' + r + ' > .cell')].map(c => {
  const b = c.getBoundingClientRect(); return { x: +b.x.toFixed(1), y: +b.y.toFixed(1), w: +b.width.toFixed(1), h: +b.height.toFixed(1), full: c.classList.contains('full') };
})));
/* move the first man in FRONT to the first empty place in BACK, the screen's own move */
const moveOne = fr => fr.evaluate(() => {
  const S = BohemiaRosterScreen.state, fi = S.front.findIndex(v => v != null), bi = S.back.findIndex(v => v == null);
  if (fi < 0 || bi < 0) return false;
  S.back[bi] = S.front[fi]; S.front[fi] = null; BohemiaRosterScreen.choose(S.back[bi]); return true;
});

async function shoot(tag, port) {
  const { chromium } = require('playwright');
  fs.mkdirSync(OUT, { recursive: true });
  const srv = await T.serve(port);
  const browser = await chromium.launch();
  const out = {};
  try {
    for (const k of ['up', 'side']) {
      const ctx = await browser.newContext(PROFILES[k]); const page = await ctx.newPage();
      const fr = await open10(page, port);
      await page.screenshot({ path: path.join(OUT, tag + '_' + k + '.jpg'), type: 'jpeg', quality: 82 });
      const strip = await fr.evaluate(() => { const e = document.getElementById('strip'); const b = e.getBoundingClientRect(); return { x: b.x, y: b.y, w: b.width, h: b.height }; });
      const fe = page.frames().find(f => f === fr);
      const el = await fe.$('#strip'); if (el) await el.screenshot({ path: path.join(OUT, tag + '_' + k + '_strip.png') });
      const a = await slots(fr); await moveOne(fr); await page.waitForTimeout(300); const b = await slots(fr);
      out[k] = { strip, before: a, after: b };
      await ctx.close();
    }
  } finally { await browser.close(); srv.close(); }
  fs.writeFileSync(path.join(OUT, tag + '_slots.json'), JSON.stringify(out, null, 1));
  return out;
}
module.exports = { PROFILES, COMPANY, HELM, open10, slots, moveOne };
if (require.main === module) {
  const tag = process.argv[2] || 'after', port = +(process.argv[3] || 8961);
  shoot(tag, port).then(o => {
    for (const k in o) { const w = new Set(o[k].before.flat().map(s => s.w + 'x' + s.h)); console.log(k, 'slot sizes before the move:', [...w].join(' '), '| strip', Math.round(o[k].strip.w) + 'x' + Math.round(o[k].strip.h)); }
  }).catch(e => { console.error(e); process.exit(1); });
}
