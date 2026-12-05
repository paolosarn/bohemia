/* CHARACTER 9 12/5: THE HALL IN THE REAL DEMO, A HELD FINGER ON A STAT AND ON THE MAN (the game's own BohemiaPops, the top page's), shot
   for the VOTE card (tools/bohemia_character_nine_the_stars_card.py). The demo through the title, a church town through the map's door,
   a real tap on the hall; then BohemiaPops.tip on his first starred stat row and on his name, a screenshot each.
     node tools/bohemia_character_nine_the_hall_hold_shots.js <out dir>
     PROBE_ROOT=<a git worktree of the sha before> node ... <out dir>/before     (the same shots on the build before) */
const path = require('path'); const ROOT = process.env.PROBE_ROOT || '/home/user/bohemia';
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { throughTheTitle } = require(path.join(ROOT, 'tools/bohemia_through_the_title.js'));
const OUT = process.argv[2] || '.'; require('fs').mkdirSync(OUT, { recursive: true });
(async () => {
  const d = await drive.open({ keepCards: true, beforeTap: async (p) => { await throughTheTitle(p); } });
  const p = d.page, fr = d.fr, errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.waitForTimeout(3000);
  await fr.evaluate(() => { loopSettleBats(Math.max(loopBats(), 900), 'the shots'); const bs = ctBases(), n = Object.keys(bs).find(k => /church/i.test(k)) || Object.keys(bs)[0], t = { name: n, x: bs[n].x, y: bs[n].y, tier: mapTierOf(n) }; city.x = t.x; city.y = t.y; loopOpenTown(t); });
  let sf = null;
  for (let k = 0; k < 60 && !sf; k++) { await p.waitForTimeout(400);
    for (const x of p.frames().filter(x => /SETTLEMENT_SCREEN/.test(x.url()))) if (await x.evaluate(() => { try { return BohemiaSettlement.ready() && !!BohemiaSettlement.state.place && !BohemiaSettlement.camp().camp; } catch (e) { return false; } }).catch(() => false)) { sf = x; break; } }
  if (!sf) { console.log('no town'); await d.close(); return; }
  await sf.waitForFunction(() => !document.getElementById('arrive'), null, { timeout: 8000 }).catch(() => {});
  const box = await (await sf.frameElement()).boundingBox();
  for (let i = 0; i < 6; i++) { if (await sf.evaluate(() => BohemiaSettlement.state.open === 'hall' && !!document.querySelector('#sbody .hire .act'))) break;
    const w = await sf.evaluate(() => BohemiaSettlement.where('hall')); if (w) await p.touchscreen.tap(box.x + w.x, box.y + w.y); await p.waitForTimeout(800); }
  await p.waitForTimeout(1500);
  const res = [];
  for (const where of ['stat', 'man']) {
    const r = await p.evaluate((where) => {
      const all = (d0) => { let o = []; [...d0.querySelectorAll('iframe')].forEach(f => { try { o.push(f); o = o.concat(all(f.contentDocument)); } catch (e) {} }); return o; };
      const ifr = all(document).find(f => /SETTLEMENT/.test(f.src)); const doc = ifr.contentDocument;
      const h = doc.querySelector('#sheet.on .hire'); if (!h) return { none: true };
      const el = where === 'stat' ? (h.querySelector('.hstats span.bst-row.star') || h.querySelector('.hstats span.bst-row')) : (h.querySelector('.hhead') || h);
      const q = el.getBoundingClientRect(); const t = window.BohemiaPops && BohemiaPops.tip(doc, el, q.left + q.width / 2, q.top + q.height / 2);
      const tip = doc.getElementById('bptip'); const tq = tip && tip.getBoundingClientRect();
      return { how: t && t.how, head: t && t.head, line: t && t.line, shown: !!tip, tipText: tip && tip.textContent, tipRect: tq && [tq.left, tq.top, tq.width, tq.height], cls: doc.getElementById('sheet').className };
    }, where);
    res.push(r);
    await p.waitForTimeout(500);
    await p.screenshot({ path: path.join(OUT, 'hall_hold_' + where + '.png') });
  }
  console.log(JSON.stringify(res, null, 1)); console.log('errors', errs.slice(0, 4));
  await d.close();
})().catch(e => { console.error(e); process.exit(1); });
