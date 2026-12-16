/* HOME DAYS ONE 12/16 (ask row 1309): the garden's card on his glass, from his late save, on his phone's record as it stands.
   His day-52 company (the coordinator's late save: tools/bohemia_coordinator_late_save_eyes.js), his place planted, a garden bed built,
   THE BEDS paid; then his phone as it is now: a save of the game written by the build before this one (no place inside it) under his
   place's own key remembering a rank 47 days off. The page dies and opens again on the fixed build; his place opens; a real tap on the
   garden bed: the card says what it is once and GOING UP 2 DAYS.
   node tools/bohemia_home_days_one_eyes.js <phone_portrait|phone_landscape|widescreen> [outdir] */
'use strict';
const fs = require('fs'), path = require('path'), ROOT = path.resolve(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const PROFILE = process.argv[2] || 'phone_portrait', OUT = process.argv[3] || path.join(ROOT, 'records/home_days_one');
const HIRES = [['THE ROAD KNIGHT', 'hedge_knight', 9], ['THE BLADE', 'swordmaster', 8], ['THE GUN FOR HIRE', 'sellsword', 9], ['OLD SARGE', 'retired_soldier', 8], ['WILD ONE', 'wildman', 8], ['THE PIT', 'gladiator', 8], ['THE HUNTER', 'hunter', 8], ['THE BUTCHER', 'butcher', 7], ['THE MASON', 'mason', 7]];
const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
async function ready(d) {
  await d.fr.waitForFunction(() => window.LOOP && LOOP.start && window.BohemiaHome && BohemiaHome.data() && window.BohemiaHomeMap && typeof homeRec === 'function' && typeof RESTORE_ANSWERED !== 'undefined' && RESTORE_ANSWERED, null, { timeout: 180000 });
  await d.page.waitForTimeout(2000);
}
async function openHis(P, F) {
  await F.evaluate(() => { const bs = ctBases(), n = BohemiaBetween.mine(), t = { name: n, x: bs[n].x, y: bs[n].y, tier: mapTierOf(n) }; city.x = t.x; city.y = t.y; loopOpenTown(t); });
  let fr = null; for (let i = 0; i < 90 && !fr; i++) { await P.waitForTimeout(400); for (const x of P.frames()) if (/SETTLEMENT/.test(x.url()) && await x.evaluate(() => { try { return BohemiaSettlement.ready() && !!(window.__HOME_FEED && window.__HOME_FEED.on); } catch (e) { return false; } }).catch(() => false)) { fr = x; break; } }
  if (!fr) return null;
  for (let i = 0; i < 40; i++) { if (await fr.evaluate(() => { const a = document.getElementById('arrive'); return !(a && a.classList.contains('on')); }).catch(() => false)) break; await P.waitForTimeout(250); }
  for (let i = 0; i < 30; i++) { if (await fr.evaluate(() => { const D = window.__HOME_FEED_DRAWN && window.__HOME_FEED_DRAWN(); return !!(D && Object.keys(D.pieces || {}).length); }).catch(() => false)) break; await P.waitForTimeout(300); }
  await P.waitForTimeout(1500); return fr;
}
async function tapThing(P, fr, id) {
  const key = await fr.evaluate(id => { const bk = window.parent.lotBookFor(window.parent.BohemiaBetween.mine()); for (const k in bk.lots) if (bk.lots[k].id === id) return 'h' + parseInt(k, 10); return null; }, id);
  for (let t = 0; t < 3 && key; t++) { const w = await fr.evaluate(k => { const x = BohemiaSettlement.where(k); return x ? { x: x.x, y: x.y } : null; }, key);
    if (w) { const fb = await (await fr.frameElement()).boundingBox(); await P.mouse.click(fb.x + w.x, fb.y + w.y); }
    for (let i = 0; i < 15; i++) { await P.waitForTimeout(200); if (await fr.evaluate(() => !!(BohemiaSettlement.state && BohemiaSettlement.state.open) && !!document.querySelector('#sbody .act')).catch(() => false)) return key; } }
  return null;
}
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const d = await drive.open({ profile: PROFILE, fog: false, engage: false, arm });
  const R = { profile: PROFILE };
  try {
    await ready(d);
    R.setup = await d.fr.evaluate(([H]) => {
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
      try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
      DAY.day = 50; daySync(); loopSettleBats(44000, 'late save');
      const x0 = city.x, y0 = city.y; let at = null;
      for (let r = 2; r < 30 && !at; r++) for (let dy = -r; dy <= r && !at; dy++) for (let dx = -r; dx <= r; dx++) { const x = x0 + dx, y = y0 + dy; if (!cityWalkable(x, y)) continue; const ch = BohemiaHomeMap.choose(x, y); if (ch && ch.g && ch.g.ok) { at = [ch.x, ch.y]; break; } }
      BohemiaHomeMap.plantAt(at[0], at[1]);
      const bk = lotBookFor(BohemiaBetween.mine()); BohemiaLotBuild.start(bk, purseGet(), { x: 6, y: 0 }, 'garden', DAY.day, lotHoldFor(BohemiaBetween.mine()));
      for (const k in bk.lots) bk.lots[k].done = true; DAY.day = 52; daySync(); try { lotWake(); } catch (e) {}
      const up = BohemiaHomeMap.rankUp('garden');
      /* his phone as it stands: the build before this one saved the game without his place in it, and his place's own key came from a
         day 47 days on (the rank 47 days off, as his card read) */
      window.__HOME_RIDES_ALONE = true; const r = homeRec(); r.ranks.garden.up.day = DAY.day + 47; r.ranks.garden.up.at = DAY.day + 45; homeSave(); saveNow('his phone');
      return { at, day: DAY.day, up, key: JSON.parse(localStorage.getItem('bohemia.home.v1')).ranks.garden };
    }, [HIRES]);
    await d.page.waitForTimeout(3000);
    await d.page.goto('chrome://crash').catch(() => {}); await new Promise(r => setTimeout(r, 700));
    const d2 = await drive.open({ again: d, profile: PROFILE });
    await ready(d2);
    R.opened = await d2.fr.evaluate(() => ({ day: DAY.day, garden: BohemiaHomeMap.rank('garden'), mended: window.__HOME_MENDED || null }));
    const fr = await openHis(d2.page, d2.fr);
    if (!fr) R.err = 'his place did not open';
    else {
      const key = await tapThing(d2.page, fr, 'garden'); await d2.page.waitForTimeout(1200);
      R.card = await fr.evaluate(() => { const b = document.getElementById('sbody'); return { say: (b.querySelector('.say, .line, p') || b).textContent.slice(0, 300), rows: [...b.querySelectorAll('.act')].map(e => e.textContent.replace(/\s+/g, ' ').trim()) }; }).catch(e => String(e));
      R.key = key;
      await d2.page.screenshot({ path: path.join(OUT, 'garden_card_' + PROFILE + '.png') });
    }
    R.homeObj = await d2.fr.evaluate(() => { const a = { key: HOME && HOME.key, rec: !!(HOME && HOME.rec) }; try { phoneState(); } catch (e) {} return { before: a, after: { key: HOME && HOME.key, rec: !!(HOME && HOME.rec) } }; });
    await d2.close();
  } catch (e) { R.err = String(e).slice(0, 300); try { await d.close(); } catch (e2) {} }
  fs.writeFileSync(path.join(OUT, 'garden_card_' + PROFILE + '.json'), JSON.stringify(R, null, 1));
  console.log(JSON.stringify(R));
})();
