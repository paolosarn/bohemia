#!/usr/bin/env node
/* BOHEMIA -- TOWN ONE PLAY (TOWN ONE 12/12/26, VAMILY rule 629(c)): scavenge played end to end with a finger at phone size.
 * Upright 390 x 844, the real settlement screen over a local server, at HENDERSON (its lot off the upright glass) and at the camp:
 *   1. the town opens; the SCAVENGE plate is on the glass (at the edge when the lot is off it);
 *   2. a tap on the plate pans to the lot and opens its sheet; 'Search the lot' opens the game on the block's own board;
 *   3. every lit spot is tapped and its phrase is tapped on the beat (a mouse, so near enough, not a judge of timing);
 *   4. the game ends (all spots, or LEAVE), YOU says what came back, the lot's count drops by what was paid; no page error.
 * Writes records/target/town_one/PLAY.json and shots records/target/town_one/play_*.png.
 *   node tools/bohemia_town_one_play.js
 */
'use strict';
const path = require('path'), fs = require('fs'), cp = require('child_process');
const { chromium } = require('playwright');
const REPO = path.dirname(__dirname), OUT = path.join(REPO, 'records/target/town_one');
fs.mkdirSync(OUT, { recursive: true });
const PORT = 8990 + Math.floor(Math.random() * 9);
const wait = ms => new Promise(r => setTimeout(r, ms));
let srv = null;
(async () => {
  srv = cp.spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1'], { cwd: REPO, stdio: 'ignore' });
  await wait(800);
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: false });
  const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await p.goto('http://127.0.0.1:' + PORT + '/slices/BOHEMIA_SETTLEMENT_SCREEN.html?place=HENDERSON&tier=town');
  await p.waitForFunction(() => window.BohemiaSettlement && BohemiaSettlement.ready() && BohemiaSettlement.folk().length, { timeout: 40000 });
  const out = { runs: [], errors: errs };
  async function playAt(tag, openArgs) {
    const run = { tag };
    await p.evaluate(a => BohemiaSettlement.open(a), openArgs);
    await wait(openArgs.camp ? 4500 : 900);
    run.before = await p.evaluate(() => BohemiaSettlement.lot());
    await p.screenshot({ path: path.join(OUT, 'play_' + tag + '_1_open.png') });
    const sg = run.before.sign, r = sg.edge ? sg.edge : sg.glass;
    run.plate = { word: sg.word, edge: !!sg.edge, at: r };
    const sc = await p.evaluate(() => { const r = document.getElementById('scene').getBoundingClientRect(); return { x: r.left, y: r.top }; });
    await p.mouse.click(sc.x + r[0] + r[2 + 0] * 0 + (sg.edge ? r[2] / 2 : (r[2] - r[0]) / 2), sc.y + r[1] + (sg.edge ? r[3] / 2 : (r[3] - r[1]) / 2));
    await wait(600);
    run.sheet = await p.evaluate(() => ({ open: BohemiaSettlement.state.open, buttons: [...document.querySelectorAll('#sbody .act')].map(e => e.textContent.trim()), says: (document.querySelector('#sbody p') || {}).textContent || null,
      lotOnGlass: (function () { const l = BohemiaSettlement.lot().sign.glass; return !!l && l[2] > 0 && l[0] < innerWidth; })() }));
    await p.screenshot({ path: path.join(OUT, 'play_' + tag + '_2_sheet.png') });
    const btn = await p.$('#sbody .act'); if (!btn) { run.fail = 'no button'; out.runs.push(run); return; }
    await btn.click();
    let fr = null;
    for (let i = 0; i < 200 && !fr; i++) { await wait(100); const h = await p.$('#scavgame'); if (h) { const f = await h.contentFrame(); if (f && await f.evaluate(() => !!(window.SCAV && SCAV.phase === 'play')).catch(() => false)) fr = f; } }
    if (!fr) { run.fail = 'the game never reached play'; run.phase = await p.evaluate(() => { const f = document.getElementById('scavgame'); try { return f && f.contentWindow.SCAV.phase; } catch (e) { return 'no frame'; } }); out.runs.push(run); return; }
    await wait(500);
    const st0 = await fr.evaluate(() => SCAV.state());
    run.spots = st0.spots.length; run.board = st0.board || null;
    await p.screenshot({ path: path.join(OUT, 'play_' + tag + '_3_game.png') });
    let shot = false;
    for (const s of st0.spots) {
      const live = await fr.evaluate(id => { const q = SCAV.state().spots.filter(z => z.id === id)[0]; return q ? { px: q.px, py: q.py, done: q.done } : null; }, s.id);
      if (!live || live.done) continue;
      await p.mouse.click(live.px, live.py);
      for (let i = 0; i < 100; i++) { if (await fr.evaluate(() => !!(SCAV.act && SCAV.act.phase === 'phrase'))) break; await wait(40); }
      const a = (await fr.evaluate(() => SCAV.state())).act; if (!a) continue;
      if (!shot) { await wait(300); await p.screenshot({ path: path.join(OUT, 'play_' + tag + '_4_phrase.png') }); shot = true; }
      for (const n of a.notes) {
        await fr.evaluate(at => new Promise(res => { const f = () => performance.now() >= at - 8 ? res() : requestAnimationFrame(f); f(); }), n.at);
        if (n.type === 'up') await p.mouse.up(); else { await p.mouse.move(160, 500); await p.mouse.down(); if (n.type === 'tap') await p.mouse.up(); }
      }
      await p.mouse.up().catch(() => {});
      for (let i = 0; i < 150; i++) { if (await fr.evaluate(() => !SCAV.act)) break; await wait(40); }
      if (await fr.evaluate(() => SCAV.phase !== 'play').catch(() => true)) break;
    }
    run.game = await fr.evaluate(() => { const s = SCAV.state(); return { phase: SCAV.phase, finds: (s.finds || []).map(f => f.got), done: SCAV.done || null }; }).catch(() => ({ gone: true }));
    if (await p.$('#scavgame')) { const lv = await fr.$('#leave'); if (lv && await lv.isVisible().catch(() => false)) await lv.click().catch(() => {}); }
    for (let i = 0; i < 100; i++) { if (!(await p.$('#scavgame'))) break; await wait(100); }
    await wait(500);
    run.after = await p.evaluate(() => ({ lot: BohemiaSettlement.lot(), open: BohemiaSettlement.state.open, says: (document.querySelector('#sbody p') || {}).textContent || null,
      log: (window.__settleLog || []).filter(m => /^scavenge/.test(m.act)).map(m => m.act + (m.kind ? ':' + m.kind : '') + (m.found != null ? ' found ' + m.found : '')) }));
    await p.screenshot({ path: path.join(OUT, 'play_' + tag + '_5_back.png') });
    run.paidRight = run.before.left - run.after.lot.left === (run.after.log.filter(x => /^scavenge-done/.test(x))[0] ? +((run.after.log.filter(x => /^scavenge-done/.test(x))[0].match(/found (\d+)/) || [0, 0])[1]) : 0);
    out.runs.push(run);
  }
  await playAt('HENDERSON', { place: { name: 'HENDERSON', tier: 'town' }, traits: [] });
  await playAt('CAMP', { place: { name: 'YOUR CAMP', tier: 'camp', district: 'suburb', block: [40, 40] }, camp: true, arrival: false, day: 3, min: 600, night: false, traits: [] });
  fs.writeFileSync(path.join(OUT, 'PLAY.json'), JSON.stringify(out, null, 1));
  out.runs.forEach(r => console.log(r.tag + ': plate ' + (r.plate && r.plate.word) + (r.plate && r.plate.edge ? ' (edge)' : '') + ', sheet ' + (r.sheet && r.sheet.open) + ' lot on glass ' + (r.sheet && r.sheet.lotOnGlass) +
    ', spots ' + r.spots + ', game ' + JSON.stringify(r.game) + ', back: ' + (r.after && r.after.says) + ', left ' + (r.before && r.before.left) + '->' + (r.after && r.after.lot.left) + ', paid right ' + r.paidRight + (r.fail ? ' FAIL ' + r.fail + ' ' + (r.phase || '') : '')));
  console.log('errors ' + errs.length + (errs.length ? ': ' + errs.slice(0, 3).join(' | ') : ''));
  await b.close(); srv.kill();
})().catch(e => { console.error(e); try { srv.kill(); } catch (x) {} process.exit(1); });
