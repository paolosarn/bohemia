#!/usr/bin/env node
/* JOBS 8, 12/6/26: A KIND CHOICE GIVES FOLLOWERS, the VOTE card's pictures (VAMILY rule 538). The demo upright, a new crew on the map, the
   road's real card for LUPE ORTIZ ('Tell her to keep it.'), fired by its own module. Three frames:
     before.png  the same card on the module as main had it (the old source run in the same frame, for the comparison only): 'THEY WILL HEAR'
     card.png    the card now: '+12 FOLLOWERS · <TOWN> LIKE(S) YOU' on the choice
     press.png   the choice pressed: the answer card with the same words under it and the count on the bar (a STAND-IN: the answer is a quiet
                 post on the phone in play, held up here as a card so it can be seen in one picture)
   node tools/bohemia_jobs8_kind_choice_card.js <outdir> [old-source.js] */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const OUT = process.argv[2] || '.';
const OLD = process.argv[3] ? fs.readFileSync(process.argv[3], 'utf8') : null;
const EV = 'ev_the_sick_mans_wife';
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const d = await drive.open({ profile: 'phone_portrait', alpha: false, fog: false });
  const fr = d.fr, P = d.page;
  await fr.waitForFunction(() => window.BohemiaRoadEvents && BohemiaRoadEvents.ready() && window.BohemiaRenown && typeof ctBases === 'function' && ctBases(), null, { timeout: 120000 });
  try { await d.toMap(); } catch (e) {}
  await P.waitForTimeout(2500);
  const fire = () => fr.evaluate((id) => { try { BohemiaRoadEvents.close(false); } catch (e) {} const ok = BohemiaRoadEvents.fire(id); const c = document.getElementById('roadcard');
    return { ok, tags: c ? [...c.querySelectorAll('button')].map((b) => b.textContent) : null, score: BohemiaRenown.score() }; }, EV);
  if (OLD) {   /* the before: the old module in this frame, the same event */
    const keep = await fr.evaluate(() => { window.__RE_NOW = window.BohemiaRoadEvents; return true; });
    await fr.evaluate((src) => { (0, eval)(src); BohemiaRoadEvents.load(); }, OLD);
    await fr.waitForFunction(() => BohemiaRoadEvents.ready(), null, { timeout: 20000 });
    const b = await fire(); console.log('before', JSON.stringify(b));
    await P.waitForTimeout(900); await P.screenshot({ path: path.join(OUT, 'before.png') });
    await fr.evaluate(() => { try { BohemiaRoadEvents.close(false); } catch (e) {} window.BohemiaRoadEvents = window.__RE_NOW; });
    void keep;
  }
  const a = await fire(); console.log('now', JSON.stringify(a));
  await P.waitForTimeout(900); await P.screenshot({ path: path.join(OUT, 'card.png') });
  await fr.evaluate(() => { BohemiaRoadEvents.QUIET.on = false; });   /* the stand-in: the answer held up as a card */
  const btn = await fr.evaluate(() => { const c = document.getElementById('roadcard'); const bs = c ? [...c.querySelectorAll('button')] : []; const b = bs.find((x) => /keep it/i.test(x.textContent));
    if (!b) return null; const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
  const fb = await (await fr.frameElement()).boundingBox();
  if (btn) await P.mouse.click(fb.x + btn.x, fb.y + btn.y);
  await P.waitForTimeout(1200);
  const after = await fr.evaluate(() => { const c = document.getElementById('roadcard'); return { got: c && c.querySelector('.rcgot') ? c.querySelector('.rcgot').textContent : null, score: BohemiaRenown.score(), heard: (window.__ROADEV_HEARD || []).slice(-1)[0] || null }; });
  console.log('pressed', JSON.stringify(after), 'moved', after.score - a.score);
  await P.screenshot({ path: path.join(OUT, 'press.png') });
  await d.close();
})().catch((e) => { console.error(e); process.exit(1); });
