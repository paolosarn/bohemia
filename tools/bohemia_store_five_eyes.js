/* STORE FIVE 12/15 (VAMILY rule 659, ask rows 1211 to 1213, 1216, 1217): the stall from HIS LATE SAVE (the coordinator's seeding: day 52,
   44,000 batteries, ten killers), three sacks, a bison cut and a copper spool in the stash, REAL presses (a finger on a phone, a mouse on
   a computer), every frame of every press measured (the rows' tops, the sheet's scroll, which row grew), a picture after each step.
   node tools/bohemia_store_five_eyes.js <profile: phone_portrait | phone_landscape | laptop | widescreen> <outdir> [town regex, default caravan] */
'use strict';
const path = require('path'), fs = require('fs'), ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const PROFILE = process.argv[2] || 'widescreen', OUT = process.argv[3] || path.join(require('os').tmpdir(), 'store_five_eyes'), TOWN = process.argv[4] || 'caravan';
fs.mkdirSync(OUT, { recursive: true });
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];
(async () => {
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const d = await drive.open({ profile: PROFILE, fog: false, engage: false, arm });
  const fr = d.fr, P = d.page, errs = [];
  P.on('pageerror', e => errs.push(String(e).slice(0, 220)));
  const touch = /phone/.test(PROFILE);
  let shotN = 0; const shot = async (n) => { await P.screenshot({ path: path.join(OUT, PROFILE + '_' + (shotN++) + '_' + n + '.png') }); };
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 180000 });
    await fr.evaluate(([H]) => { localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] })))); try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {} DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {} loopSettleBats(44000, 'late save'); }, [HIRES]);
    await P.waitForTimeout(2000);
    const tn = await fr.evaluate((re) => { const bs = ctBases(), n = Object.keys(bs).find(k => new RegExp(re, 'i').test(k)) || Object.keys(bs)[0], t = { name: n, x: bs[n].x, y: bs[n].y, tier: mapTierOf(n) }; city.x = t.x; city.y = t.y; loopOpenTown(t); return n; }, TOWN);
    let sf = null; for (let k = 0; k < 60 && !sf; k++) { await P.waitForTimeout(400);
      for (const x of P.frames().filter(x => /SETTLEMENT_SCREEN/.test(x.url()))) if (await x.evaluate(() => { try { return BohemiaSettlement.ready() && !!BohemiaSettlement.state.place && !BohemiaSettlement.camp().camp; } catch (e) { return false; } }).catch(() => false)) { sf = x; break; } }
    if (!sf) { console.log('no town'); return; }
    await sf.waitForFunction(() => !document.getElementById('arrive'), null, { timeout: 8000 }).catch(() => {}); await P.waitForTimeout(1500);
    await sf.evaluate(() => { const S = BohemiaSettlement.state;
      for (let i = 0; i < 3; i++) S.stash.push({ id: 'mystery_meat', kind: 'meat', meat: 'mystery', label: 'people', name: 'meat in a sack, ' + (22 - i) + 'h', kg: 40, fresh: (22 - i) * 60, icon: 'market_icons/g_mystery_meat.png', keep: false, base: 80, nums: "MEAT IN A SACK. THE STEW POTS BUY IT AND DON'T ASK. THE CHURCH WON'T TOUCH IT." });
      S.stash.push({ id: 'meat', kind: 'meat', meat: 'meat', label: 'bison', beast: 'ancient_bison', name: 'bison meat, fresh, 20h', kg: 40, fresh: 1200, icon: 'market_icons/g_game_bag.png', keep: false, base: 200 });
      try { const it = BohemiaStallPrices.tradeItem(BohemiaSettlement.tradeFile(), 'copper_wire', { place: 'Remnants', paid: 22, day: 40 }); if (it) S.stash.push(it); } catch (e) {}
      localStorage.setItem('bohemia.bag.v1', JSON.stringify(S.stash)); });
    console.log('town', tn, 'tier', await sf.evaluate(() => BohemiaSettlement.state.place.tier));
    const w = await sf.evaluate(() => BohemiaSettlement.where('stall')), fb = await (await sf.frameElement()).boundingBox();
    if (touch) await P.touchscreen.tap(fb.x + w.x, fb.y + w.y); else await P.mouse.click(fb.x + w.x, fb.y + w.y);
    await P.waitForTimeout(2000);
    console.log('open', await sf.evaluate(() => BohemiaSettlement.state.open));
    /* the recorder: every frame */
    await sf.evaluate(() => { window.__REC = []; const t0 = performance.now(); const sh = document.getElementById('sheet');
      const tick = () => { const rows = [...document.querySelectorAll('#sbody .act.gr, #sbody .slots, #stallstrip')];
        window.__REC.push({ t: Math.round(performance.now() - t0), tops: rows.map(r => Math.round(r.getBoundingClientRect().top * 10) / 10), hs: rows.map(r => Math.round(r.getBoundingClientRect().height)), cls: sh.className, sc: (document.getElementById('sbody') || {}).scrollTop + '/' + sh.scrollTop, n: sh.querySelectorAll('*').length });
        requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
      window.__MUTS = []; new MutationObserver(ms => { ms.forEach(m => { if (m.addedNodes.length || m.removedNodes.length) window.__MUTS.push(Math.round(performance.now() - t0) + ' ' + (m.target.id || m.target.className || m.target.tagName) + ' +' + [...m.addedNodes].map(n => n.nodeType === 1 ? (n.id || n.className || n.tagName) : '#t').join(',') + ' -' + [...m.removedNodes].map(n => n.nodeType === 1 ? (n.id || n.className || n.tagName) : '#t').join(',')); }); }).observe(sh, { childList: true, subtree: true }); });
    const rows = await sf.evaluate(() => [...document.querySelectorAll('#sbody .act.gr')].map(l => l.dataset.key + ' [' + [...l.querySelectorAll('.sb')].map(b => (b.style.visibility === 'hidden' ? '-' : (b.querySelector('.cap') || {}).textContent + ':' + b.dataset.p + (b.classList.contains('off') ? 'x' : ''))).join(' | ') + '] ' + (l.querySelector('.stl') || {}).textContent));
    console.log(rows.join('\n'));
    console.log('said', await sf.evaluate(() => (document.querySelector('#sbody .say p') || {}).textContent));
    await shot('open');
    const PRESSES = [];
    const press = async (sel, n) => {
      const vis = await sf.evaluate((sel) => { const e = document.querySelector(sel); if (!e) return null; const row = e.closest('.gr') || e; const q = row.getBoundingClientRect(); if (q.top < 0 || q.bottom > innerHeight - 4) { row.scrollIntoView({ block: 'center' }); return 'scrolled'; } return 'seen'; }, sel);
      if (!vis) { console.log('NO', sel); return false; } if (vis === 'scrolled') { await P.waitForTimeout(300); await sf.evaluate(() => new Promise(res => { let last = '', same = 0; const f = () => { const v = [...document.querySelectorAll('#sheet, #sbody')].map(e => e.scrollTop).join('/'); same = v === last ? same + 1 : 0; last = v; if (same >= 6) res(); else requestAnimationFrame(f); }; f(); })); }
      await sf.evaluate(() => { window.__PR = []; window.__PRON = true; const rows = () => [...document.querySelectorAll('#sbody .act.gr, #sbody .slots, #stallstrip')]; const sc = () => [...document.querySelectorAll('#sheet, #sbody, #sbody .acts')].map(e => e.scrollTop).join('/');
        const tick = () => { if (!window.__PRON) return; window.__PR.push({ tops: rows().map(r => Math.round(r.getBoundingClientRect().top * 10) / 10), hs: rows().map(r => Math.round(r.getBoundingClientRect().height * 10) / 10), ids: rows().map(r => r.dataset.key || r.id || r.className), sh: (() => { const q = document.getElementById('sheet').getBoundingClientRect(); return Math.round(q.top) + ':' + Math.round(q.height); })(), sc: sc() }); requestAnimationFrame(tick); }; tick(); });
      const r = await sf.evaluate((sel) => { const e = document.querySelector(sel); const q = e.getBoundingClientRect(); return { x: q.x + q.width / 2, y: q.y + q.height / 2 }; }, sel);
      const x = fb.x + r.x, y = fb.y + r.y; if (touch) { for (let i = 0; i < (n || 1); i++) { await P.touchscreen.tap(x, y); if (i + 1 < (n || 1)) await P.waitForTimeout(120); } } else if (n === 2) await P.mouse.dblclick(x, y); else await P.mouse.click(x, y); await P.waitForTimeout(700);
      const pr = await sf.evaluate(() => { window.__PRON = false; const R = window.__PR, b = R[0]; let worst = 0; R.forEach(f => f.tops.forEach((t, i) => { worst = Math.max(worst, Math.abs(t - b.tops[i])); })); const grew = []; R.forEach(f => f.hs.forEach((h, i) => { if (Math.abs(h - b.hs[i]) > 0.5 && grew.indexOf(b.ids[i]) < 0) grew.push(b.ids[i] + ' ' + b.hs[i] + '->' + h); })); return { frames: R.length, worst: Math.round(worst * 10) / 10, scroll: [...new Set(R.map(f => f.sc))], grew: grew, sheet: [...new Set(R.map(f => f.sh))] }; });
      PRESSES.push(sel.replace(/#sbody .act.gr/, '').slice(0, 60) + ' x' + (n || 1) + ': ' + pr.worst + ' px over ' + pr.frames + ' frames, scroll ' + pr.scroll.join(' -> ') + ' grew ' + JSON.stringify(pr.grew) + ' sheet ' + pr.sheet.join(' -> '));
      return true; };
    const st = () => sf.evaluate(() => ({ bats: BohemiaSettlement.bats(), sup: JSON.parse(localStorage.getItem('bohemia.supplies.v1') || '{}'), strip: (document.getElementById('stallstrip') || {}).textContent, ask: [...document.querySelectorAll('#sbody .act.gr.asking')].map(l => l.dataset.key + ': ' + l.querySelector('.saskq').textContent), meat: BohemiaSettlement.state.stash.filter(x => x.kind === 'meat').length }));
    console.log('0', JSON.stringify(await st()), 't', await sf.evaluate(() => Math.round(performance.now())));
    try { console.log('trade', await sf.evaluate(() => { try { return JSON.stringify(BohemiaSettlement.trade()).slice(0, 600) + ' | goods el: ' + !!document.getElementById('stallgoods') + ' rows ' + document.querySelectorAll('#stallgoods .gr').length + ' | ' + window.__STALL_ERR; } catch (e) { return 'ERR ' + e.stack.slice(0, 400); } })); } catch (e) {}
    await press('#sbody .act.gr[data-key="tape1"] .sb[data-side=buy]', 2); console.log('buy1 x2', JSON.stringify(await st())); await shot('buy1');
    await press('#sbody .act.gr[data-key="tape1"] .sb[data-side=buymax]', 1); console.log('max', JSON.stringify(await st())); await shot('max_ask');
    await P.waitForTimeout(400);
    await press('#sbody .act.gr[data-key="tape1"] .sa.yes', 1); console.log('yes', JSON.stringify(await st())); await shot('max_yes');
    await press('#sbody .act.gr[data-key="tape1"] .sb[data-side=sell]', 1); console.log('back', JSON.stringify(await st()));
    await press('#sbody .act.gr[data-key="meat:mystery"] .sb[data-side=sell]', 1); console.log('meat sell1', JSON.stringify(await st()));
    await press('#sbody .act.gr[data-key="meat:mystery"] .sb[data-side=sellall]', 2); console.log('meat all (double: ask only)', JSON.stringify(await st())); await shot('meat_ask');
    await P.waitForTimeout(400);
    await press('#sbody .act.gr[data-key="meat:mystery"] .sa.yes', 1); console.log('meat yes', JSON.stringify(await st())); await shot('meat_sold');
    await press('#sbody .act.gr.tgline:not(.kitline)[data-made="1"] .sb[data-side=buymax]', 1); await P.waitForTimeout(400); console.log('trade max ask', JSON.stringify(await st())); await shot('trade_ask');
    await press('#sbody .act.gr.tgline:not(.kitline)[data-made="1"] .sa.yes', 1); console.log('trade max yes', JSON.stringify(await st()));
    await press('#sbody .act.gr[data-key="tg:copper_wire"] .sb[data-side=sellall]', 1); await P.waitForTimeout(400); await press('#sbody .act.gr[data-key="tg:copper_wire"] .sa.yes', 1); console.log('copper all', JSON.stringify(await st()));
    await press('#sbody .act.gr[data-key="kit:roll"] .sb[data-side=buymax]', 1); await P.waitForTimeout(400); await press('#sbody .act.gr[data-key="kit:roll"] .sa.yes', 1); console.log('kit max', JSON.stringify(await st()), await sf.evaluate(() => BohemiaSettlement.state.stash.filter(x => x.kind === 'kit').length));
    await shot('after_all');
    await press('#sbody .act.gr[data-key="food"] .sb[data-side=buymax]', 1); await P.waitForTimeout(400); await press('#sbody .act.gr[data-key="food"] .sa.no', 1); console.log('food max no', JSON.stringify(await st()));
    const rec = await sf.evaluate(() => window.__REC);
    const base = rec[0]; let worst = 0, at = null, cls = new Set(), ns = new Set();
    rec.forEach(f => { cls.add(f.cls); ns.add(f.n); f.tops.forEach((t, i) => { const dd = Math.abs(t - (base.tops[i] == null ? t : base.tops[i])); if (dd > worst) { worst = dd; at = f.t; } }); });
    const muts = await sf.evaluate(() => window.__MUTS.filter(x => !/ \+#t -#t$|\+#t -$| \+ -#t$/.test(x)));
    console.log('MUTS', JSON.stringify(muts.slice(0, 40)));
    const shifts = rec.filter((f, i) => i && JSON.stringify(f.tops) !== JSON.stringify(rec[i - 1].tops)).map(f => f.t + ' n' + f.n + ' ' + f.cls.replace(/on stalling /, ''));
    console.log('SHIFTS', JSON.stringify(shifts.slice(0, 20)));
    console.log('PRESSES\n' + PRESSES.join('\n'));
    console.log('FRAMES', rec.length, 'WORST SHIFT', worst, 'px at', at, 'ms; classes', JSON.stringify([...cls]), 'element counts', JSON.stringify([...ns]));
    const rows2 = await sf.evaluate(() => [...document.querySelectorAll('#sbody .act.gr')].map(l => l.dataset.key + ' [' + [...l.querySelectorAll('.sb')].map(b => (b.style.visibility === 'hidden' ? '-' : (b.querySelector('.cap') || {}).textContent + ':' + b.dataset.p + (b.classList.contains('off') ? 'x' : ''))).join(' | ') + '] ' + (l.querySelector('.stl') || {}).textContent));
    console.log(rows2.join('\n'));
  } catch (e) { console.log('ERR', String(e).slice(0, 400)); }
  console.log('errs', JSON.stringify(errs.slice(0, 6)));
  await d.close();
})();
