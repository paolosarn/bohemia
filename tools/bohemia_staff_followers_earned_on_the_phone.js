#!/usr/bin/env node
// STAFF 3 [followers earned] 11/30 -- VAMILY rule 499, his note 3 ('the retinue guy that helps with more people that I can get at
// settlements, actually have to hire 12 people'). The demo on his phone, a town's hall, real taps:
//   F1 the hall's followers not earned stand shut, each saying how far he has come ('0 of 5 ...')
//   F2 the twelfth man hired with the hall's own Hire: the hall says the Recruiter will work for him now (the moment it opens)
//   F3 the Recruiter with him: the same hall the same week puts 2 to 4 more men up for hire, each a tenth cheaper
//   P  nothing threw
//   node tools/bohemia_staff_followers_earned_on_the_phone.js [--out dir]
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { throughTheTitle } = require(path.join(ROOT, 'tools/bohemia_through_the_title.js'));
const A = process.argv.slice(2), OUTD = path.resolve(ROOT, (A.indexOf('--out') >= 0 ? A[A.indexOf('--out') + 1] : 'records/target/staff_cart'));
fs.mkdirSync(OUTD, { recursive: true });
(async () => {
  const R = {}; const d = await drive.open({ profile: 'phone_portrait', beforeTap: async (p) => { await throughTheTitle(p); } });
  const p = d.page, fr = d.fr, errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  const shot = async n => { const f = path.join(OUTD, 'demo_upright_followers_' + n + '.png'); await p.screenshot({ path: f }); (R.png = R.png || []).push(path.relative(ROOT, f)); };
  try {
    await p.waitForTimeout(3000);
    R.town = await fr.evaluate(() => { const t = loopTownAt(city.x, city.y, 30); if (t) { loopOpenTown(t); return t.name || true; } return null; });
    await p.waitForTimeout(6000);
    let sf = null; for (let k = 0; k < 60 && !sf; k++) { for (const x of p.frames().filter(x => /SETTLEMENT_SCREEN/.test(x.url()))) if (await x.evaluate(() => { try { return BohemiaSettlement.ready() && !BohemiaSettlement.camp().camp; } catch (e) { return false; } }).catch(() => false)) sf = x; if (!sf) await p.waitForTimeout(300); }
    if (!sf) throw new Error('no town screen');
    /* eleven men hired before this hall (the camp book's own count), a name for one place by the fire, batteries for a man and her */
    await fr.evaluate(() => { BohemiaRenown.add(300, 'the walk: a first place', 'walk:followers'); loopSettleBats(loopBats() + 2000, 'the walk');
      var s = JSON.parse(localStorage.getItem('bohemia.camp.v1') || 'null') || { cart: 0, retinue: [] }; s.did = { n: { recruit: 11 }, keys: [] }; s.retinue = []; localStorage.setItem('bohemia.camp.v1', JSON.stringify(s)); });
    await p.waitForTimeout(800);
    const hallAt = async () => { const box = await (await sf.frameElement()).boundingBox(), w = await sf.evaluate(() => BohemiaSettlement.where('hall')); await p.touchscreen.tap(box.x + w.x, box.y + w.y); await p.waitForTimeout(3000); };
    const read = () => sf.evaluate(() => ({ followers: Array.from(document.querySelectorAll('#sbody .retf')).map(c => ({ id: c.dataset.id, locked: c.dataset.locked === '1', line: (c.querySelector('.rdoes') || {}).textContent })),
      hires: Array.from(document.querySelectorAll('#sbody .hire')).map(h => ({ id: h.dataset.id, price: +((h.querySelector('button.act') || {}).dataset || {}).price || null })), heard: (document.getElementById('heard') || {}).textContent }));
    await hallAt(); R.before = await read(); await shot('1_the_hall_shut');
    /* the twelfth man, the hall's own Hire */
    const hb = await sf.$('#sbody .hire button.act'); if (hb) { await hb.scrollIntoViewIfNeeded(); await p.waitForTimeout(300); const bb = await hb.boundingBox(); await p.touchscreen.tap(bb.x + bb.width / 2, bb.y + bb.height / 2); }
    await p.waitForTimeout(1500);
    R.after = await sf.evaluate(() => ({ opened: window.__CAMP_OPENED || [], heard: (document.getElementById('heard') || {}).textContent, recruited: BohemiaCamp.facts().recruited, earned: BohemiaCamp.earned('recruiter') }));
    await shot('2_the_recruiter_opens');
    /* she joins (the camp book, as the camp's list does), and the hall again */
    await sf.evaluate(() => { BohemiaCamp.hire('recruiter'); const c = document.getElementById('close'); if (c) c.click(); });
    await p.waitForTimeout(800); await hallAt(); R.withHer = await read(); await shot('3_more_men_with_her');
  } catch (e) { R.err = String(e && e.message || e).slice(0, 300); }
  const b = R.before || {}, a = R.after || {}, w = R.withHer || {};
  R.F1 = (b.followers || []).length > 0 && (b.followers || []).filter(f => f.locked).every(f => /\(\d+ of \d+/.test(f.line || '')) && (b.followers || []).some(f => f.locked);
  R.F2 = a.recruited === 12 && a.earned === true && (a.opened || []).indexOf('recruiter') >= 0 && /will work for you now/.test(a.heard || '');
  const more = (w.hires || []).length - ((b.hires || []).length - 1);
  R.F3 = more >= 2 && more <= 4;
  R.more = more; R.P = !R.err && !errs.length; R.errs = errs.slice(0, 3);
  console.log(JSON.stringify({ F1: R.F1, F2: R.F2, F3: R.F3, P: R.P }));
  console.log('  ' + JSON.stringify({ town: R.town, before: b, after: a, withHer: { hires: (w.hires || []).length }, more, err: R.err, errs: R.errs }).slice(0, 1800));
  fs.writeFileSync(path.join(OUTD, 'followers_demo.json'), JSON.stringify(R, null, 1));
  await d.close().catch(() => {});
  process.exit(R.F1 && R.F2 && R.F3 && R.P ? 0 : 1);
})();
