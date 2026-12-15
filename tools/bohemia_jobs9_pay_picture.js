#!/usr/bin/env node
/* JOBS NINE 12/6 -- rule 563(c) on his phone: the demo upright, a new crew, the nearest town with a killing job on its board, reached by
   the map's road, the board opened by a tap on its building, a killing job's person tapped: its offer says what the purse is for ('PAID
   FOR WHAT YOU MEET: ...'), the same read the pay came from. Prints one JSON line; with <out.png> the frame for the VOTE tab.
   RE-AIMED 12/15 by SAY LESS TWO (VAMILY rule 661(a)(b), ask row 1223): the card says NO purse line any more; the danger read still
   prices the job, and the pay it priced is the pay in the client's mouth (the card's one line). ok = no purse or blood line on the card,
   the read made, the mouth says the priced pay.
   node tools/bohemia_jobs9_pay_picture.js [out.png] */
'use strict';
const path = require('path');
const drive = require(path.join(__dirname, 'bohemia_drive_the_demo.js'));
const OUT = process.argv[2] || null;
(async () => {
  const d = await drive.open({ profile: 'phone_portrait', fog: false, keepCards: true, engage: true, arm: "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = 'newcrew'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}" });
  const fr = d.fr, page = d.page, errs = [], out = { ok: false };
  page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  const waitFor = async (fn, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await fn()) return true; await page.waitForTimeout(300); } return false; };
  const sframe = async () => { const fh = await fr.$('#settleFrame'); return fh ? await fh.contentFrame() : null; };
  try {
    await fr.waitForFunction(() => window.BohemiaBoardShelf && BohemiaBoardShelf.ready() && window.BohemiaJobDanger && BohemiaJobDanger.ready() && window.BohemiaJobKinds && BohemiaJobKinds.ready() && window.BohemiaJobPay, null, { timeout: 300000 });
    await page.waitForTimeout(3000);
    const towns = await fr.evaluate(() => { const bs = ctBases(), out = []; Object.keys(bs).forEach(n => { const tier = mapTierOf(n) || 'camp'; if (tier === 'fortress' || n === 'Custom') return;
      out.push({ n, tier, d: Math.max(Math.abs(bs[n].x - city.x), Math.abs(bs[n].y - city.y)) }); }); out.sort((a, b) => a.d - b.d); return out.slice(0, 5); });
    for (const t of towns) {
      const g = await fr.evaluate((n) => { const b = ctBases()[n]; return townDoor(b.x, b.y); }, t.n);
      await fr.evaluate(() => { try { loopClose(); } catch (e) {} }); await page.waitForTimeout(400);
      await fr.evaluate(([x, y]) => { travelStop(); travelTo(0, 0, [x, y]); }, g);
      const here = async () => { const sf = await sframe(); return !!sf && await sf.evaluate((n) => !!(window.BohemiaSettlement && BohemiaSettlement.state.place && BohemiaSettlement.state.place.name === n), t.n).catch(() => false); };
      if (!(await waitFor(here, 90000))) continue;
      await page.waitForTimeout(1500);
      const sf = await sframe(); const box = await (await sf.frameElement()).boundingBox();
      await sf.waitForFunction(() => !document.getElementById('arrive'), null, { timeout: 8000 }).catch(() => {});
      for (let i = 0; i < 6; i++) { if (await sf.evaluate(() => BohemiaSettlement.state.open === 'board' && !!document.querySelector('#sbody .acts'))) break;
        const w = await sf.evaluate(() => BohemiaSettlement.where('board')); if (w) await page.touchscreen.tap(box.x + w.x, box.y + w.y + (i % 2 ? 24 : 0)); await page.waitForTimeout(900); }
      const pick = await sf.evaluate(() => { const P = BohemiaJobPay.data().pays || {}; const b = [...document.querySelectorAll('#sbody .act.client:not([disabled])')].filter(e => P[e.dataset.id] && P[e.dataset.id].violent)[0];
        if (!b) return null; b.scrollIntoView({ block: 'center' }); const q = b.getBoundingClientRect(); return { id: b.dataset.id, x: q.x + q.width / 2, y: q.y + q.height / 2, pay: (b.textContent.match(/(\d+)/g) || []).slice(-2) }; });
      if (!pick) continue;
      await page.touchscreen.tap(box.x + pick.x, box.y + pick.y); await page.waitForTimeout(1500);
      const card = await sf.evaluate((id) => { const dl = document.querySelector('#sbody .trip.danger'), vw = [...document.querySelectorAll('#sbody .trip.blood')].map(e => e.textContent);
        const JD = window.parent.BohemiaJobDanger, o = BohemiaBoardShelf.shelf().offers.filter(x => x.id === id)[0], R = JD.danger(o, BohemiaSettlement.state.place.name);
        const z = JD.pay(o, BohemiaSettlement.state.place.name);
        const sp = document.querySelector('#sbody .say p'); return { line: dl ? dl.textContent : null, lines: vw, said: sp ? sp.textContent : '', read: R, pay: z ? z.pay : null, shown: window.parent.loopJobPay(o.pay | 0, BohemiaSettlement.state.place.name, null, Object.assign({}, o, { danger: R })) }; }, pick.id);
      const sayN = (String(card.said).replace(/,/g, '').match(/\d+/g) || []).map(Number);
      Object.assign(out, { town: t.n, tier: t.tier, id: pick.id, line: card.line, lines: card.lines, said: card.said, read: card.read, base: card.pay, shown: card.shown,
        ok: !card.line && !card.lines.length && !!card.read && sayN.indexOf(+card.shown) >= 0 });   /* rule 661: no purse line; the mouth says the priced pay */
      if (OUT) { await page.waitForTimeout(600); await page.screenshot({ path: OUT }); }
      break;
    }
  } catch (e) { out.err = String(e && e.message || e).slice(0, 200); }
  out.errs = errs;
  console.log(JSON.stringify(out));
  await d.close();
})();
