#!/usr/bin/env node
/* JOBS 4 12/4 -- THE BIG HOUSES WAIT FOR A NAME, ON HIS PHONE (VAMILY rule 506(b), Paolo 12/1: 'you can't even get their quest until your
   renown, your clout, is at a certain level... You can still pull up to the city, do everything else, but you're not getting their quest
   because the important people don't think you're important enough to even talk to you').
   The demo (or --alpha), upright on a phone (390 x 844), a new company: through the map's own door (loopOpenTown, the one the map's tap
   opens) into a big house (a fortress), its BOARD opened with a finger: what the keeper says, the line under the board, the people on it.
   Then the company's name raised to PROFESSIONALS (the one shortcut, said: BohemiaRenown.add, the count a long run of jobs would make) and
   the same board again: the bosses talk, one job at a time. Then a town at the new company's name: it serves anybody.
   Usage: node tools/bohemia_jobs_the_big_houses_on_the_phone.js [--alpha] [--out dir] [--tag name] [--shape phone_portrait|phone_landscape]
*/
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 && process.argv[i + 1] != null ? process.argv[i + 1] : d; };
const ALPHA = process.argv.indexOf('--alpha') > 0, OUTD = path.resolve(ROOT, arg('--out', 'records/shots_jobs_four')), TAG = arg('--tag', ALPHA ? 'alpha' : 'demo');
const SHAPES = arg('--shape', 'phone_portrait').split(',');
fs.mkdirSync(OUTD, { recursive: true });

async function settleFrame(P, name) {
  for (let k = 0; k < 80; k++) {
    for (const x of P.frames().filter(x => /SETTLEMENT_SCREEN/.test(x.url()))) {
      if (await x.evaluate((n) => { try { return BohemiaSettlement.ready() && !!BohemiaSettlement.state.place && BohemiaSettlement.state.place.name === n && !BohemiaSettlement.camp().camp; } catch (e) { return false; } }, name).catch(() => false)) return x;
    }
    await P.waitForTimeout(250);
  }
  return null;
}
async function board(d, name) {
  const P = d.page, fr = d.fr;
  await fr.evaluate((n) => { try { loopClose(); } catch (e) {} const b = ctBases()[n]; const t = { name: n, x: b.x | 0, y: b.y | 0, tier: mapTierOf(n) }; city.x = t.x; city.y = t.y; loopOpenTown(t); }, name);
  const sf = await settleFrame(P, name); if (!sf) return { name, err: 'no town screen' };
  await sf.waitForFunction(() => window.BohemiaBoardShelf && BohemiaBoardShelf.ready(), null, { timeout: 20000 }).catch(() => {});
  await sf.waitForFunction(() => !document.getElementById('arrive'), null, { timeout: 8000 }).catch(() => {});
  const box = await (await sf.frameElement()).boundingBox();
  let opened = false;
  for (let i = 0; i < 6 && !opened; i++) {
    if (await sf.evaluate(() => BohemiaSettlement.state.open === 'board' && !!document.querySelector('#sbody .acts'))) { opened = true; break; }
    const w = await sf.evaluate(() => BohemiaSettlement.where && BohemiaSettlement.where('board')); if (!w) break;
    await P.touchscreen.tap(box.x + w.x, box.y + w.y); await P.waitForTimeout(800);
  }
  await P.waitForTimeout(600);
  const r = await sf.evaluate(() => { const q = s => document.querySelector(s), say = q('#sbody .say'), w = q('#sbody .slots.waits');
    const sr = say ? say.getBoundingClientRect() : null, hit = sr && sr.width ? document.elementFromPoint(sr.x + sr.width / 2, sr.y + Math.min(sr.height / 2, 20)) : null;
    return { tier: BohemiaSettlement.state.place.tier, say: say ? say.textContent.replace(/\s+/g, ' ').trim() : null, sayOnGlass: !!sr && sr.bottom > 0 && sr.top < innerHeight && !!hit && (hit === say || say.contains(hit) || hit.contains(say)),
      face: !!(q('#sbody .speak canvas, #sbody .speak img, #sbody .say canvas, #sbody .face, #sbody .speaker')), line: w ? w.textContent : null, shut: !!q('#sbody .slots.waits.shut'),
      people: [...document.querySelectorAll('#sbody .act.client')].map(b => b.textContent.replace(/\s+/g, ' ').trim().slice(0, 70)) }; });
  return Object.assign({ name, opened }, r);
}
(async () => {
  const out = { alpha: ALPHA, walks: [] };
  for (const shape of SHAPES) {
    const d = await drive.open({ profile: shape, alpha: ALPHA, fog: true });
    const W = { shape, rows: [], errs: [] };
    try {
      await d.fr.waitForFunction(() => typeof ctBases === 'function' && typeof loopOpenTown === 'function' && window.BohemiaBoardShelf && BohemiaBoardShelf.ready() && window.BohemiaRenown && window.BohemiaJobKinds && BohemiaJobKinds.ready(), null, { timeout: 180000 });
      await d.page.waitForTimeout(2500);
      const names = await d.fr.evaluate(() => { const bs = ctBases() || {}, o = { fortress: [], town: [], camp: [] }; Object.keys(bs).forEach(n => { const t = mapTierOf(n) || 'camp'; (o[t] = o[t] || []).push(n); }); return o; });
      const big = names.fortress[0], town = names.town[0];
      await d.fr.evaluate(() => { localStorage.setItem('bohemia.renown.v1', JSON.stringify({ score: 0, keys: [], log: [] })); });
      const a = await board(d, big); a.at = 'a new company at a big house'; a.score = await d.fr.evaluate(() => BohemiaRenown.score());
      a.png = path.relative(ROOT, path.join(OUTD, TAG + '_' + shape + '_big_house_shut.png')); await d.page.screenshot({ path: path.join(ROOT, a.png) }); W.rows.push(a);
      const t = await board(d, town); t.at = 'a new company at a town'; t.score = a.score;
      t.png = path.relative(ROOT, path.join(OUTD, TAG + '_' + shape + '_town_open.png')); await d.page.screenshot({ path: path.join(ROOT, t.png) }); W.rows.push(t);
      await d.fr.evaluate(() => { try { loopClose(); } catch (e) {} BohemiaRenown.add(1100, 'the one shortcut: a company with a long run of jobs behind it', null); });
      const b = await board(d, big); b.at = 'the same big house at PROFESSIONALS'; b.score = await d.fr.evaluate(() => BohemiaRenown.score());
      b.png = path.relative(ROOT, path.join(OUTD, TAG + '_' + shape + '_big_house_open.png')); await d.page.screenshot({ path: path.join(ROOT, b.png) }); W.rows.push(b);
      await d.fr.evaluate(() => { try { loopClose(); } catch (e) {} });
    } catch (e) { W.err = String(e && e.message || e).slice(0, 300); }
    W.errs = (d.errs || []).filter(e => !/favicon|net::ERR|404/.test(String(e))).slice(0, 5);
    out.walks.push(W);
    W.rows.forEach(r => console.log('  ' + TAG + ' ' + shape + ' ' + r.at + ' (' + r.name + ', ' + r.tier + ', score ' + r.score + '): ' + (r.err ? 'ERR ' + r.err : 'board ' + (r.opened ? 'open' : 'NOT OPEN') + ', ' + r.people.length + ' people' + (r.shut ? ', SHUT' : '') + ' | keeper: ' + (r.say || '-').slice(0, 110) + (r.sayOnGlass ? '' : ' (NOT ON THE GLASS)') + ' | line: ' + (r.line || '-'))));
    if (W.err) console.log('  ' + TAG + ' ' + shape + ' ERR ' + W.err);
    await d.close().catch(() => {});
  }
  fs.writeFileSync(path.join(OUTD, 'big_houses_' + TAG + '.json'), JSON.stringify(out, null, 1));
})();
