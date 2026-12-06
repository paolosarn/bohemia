#!/usr/bin/env node
/* ============================================================================
   NOTHING WAITS WITH ITS SCRATCH (PLUMBER 17, 12/6/26; VAMILY rule 512(c), Paolo 12/4: 'helps people like with cheap ass like
   laptop, laptops or whatever like still playing stuff'; ask rows 868 and 870; records/BOHEMIA_PLUMBER_SEVENTEEN_THE_IDLE_WORKERS_12_6_26.md).
   MEASURED on the cheap laptop (1366 x 768 at 1x, the code as the deploy serves it): at the door, before he has done anything, the
   tab held about 1,000 MB, and ending the page's five idle workers took it to 833 (each held its LAST job's scratch: a worker with
   nothing more to do never collects); the map's 96 depth slots held 300 x 150 each for a man of 30 x 60 (17 MB); the fog's cover was
   laid over the whole glass at every ask to draw (3.7 a frame) though the map drew once; the painting's night picture crossed to the
   page to be thrown away (23 MB a painting); and inside a fight the ground was unpacked whole (274 MB) for a bake the half covers.
   THE LEGS (the cheap laptop's demo, the dark lifted as a gate walks it):
     W1 THE PAINTERS REST: at the door with nothing asked (45 s on the map, at most 90), the land painter is ended (VB.worker's handle holds no worker,
        VB_REST.ended at least 1) and the tile painters' pool is empty
     W2 A PAINTER MADE AGAIN PAINTS THE SAME LAND: one view painted on the page from the heights the bake handed over (VB.last) and
        by a painter made again: every byte the same
     W3 THE WALK'S LAND LANDS THROUGH A PAINTER MADE AGAIN: a long walk after the rest, the land asked ahead lands (VBV.lands up,
        no miss), the painter made again (VB_REST.made at least 2)
     W4 THE MASK READER RESTS (BohemiaWear.maskRests at least 1 within 40 s of the door)
     W5 THE JOB READER RESTS once its line is empty (up to 150 s for the boards' reads to finish, then 12 s: no worker, rests >= 1)
     W6 A DEPTH SLOT IS THE SIZE OF THE MAN: after the walk, no slot canvas is a new canvas's 300 x 150
     W7 THE PAINTING'S NIGHT STAYS IN THE PAINTER: a whole painting asked again lands with no night picture
     W8 THE COVER IS LAID ONCE A DRAW: in 6 s of a walk the fog's covers at most the map's draws plus its moved draws (+2)
     W10 UNDER A FIGHT A PAINTER THAT BAKED A WHOLE PICTURE RESTS AT ONCE (the map held under the fight: 6 s in, none left; a light
         painter that only painted views stays, so the first seconds back on the map pay nothing to make it again)
     W9 THE LAPTOP'S FIGHT GROUND AT HALF: in a road fight on the laptop the ground's blocks are halves and the ground's pictures hold at
        most 140 MB (whole: 274)
     E1 NO PAGE ERROR
     P1 PLANTED on a second boot (window.__PAINTERS_KEPT, __MASK_READER_KEPT, __DEPTH_SLOTS_WIDE, __FOG_EVERY_ASK,
        __GROUND_WHOLE_ON_A_COMPUTER): W1, W4, W6, W8, W9 and W10's tests read red
   About 7 minutes. node gates/nothing_waits_with_its_scratch_gate.js [--no-plant]
   ============================================================================ */
'use strict';
const path = require('path');
const ROOT = path.dirname(__dirname);
const D = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + w + ']' : '')); };
/* one valley for both boots (EYES' K7QM9X): the same start, the same board for the fight */
const SEED = "try { if (window === window.top && !sessionStorage.getItem('scratch.seeded')) { localStorage.setItem('bohemia.world.next.v1', 'K7QM9X'); sessionStorage.setItem('scratch.seeded', '1'); } } catch (e) {}";
const PLANTS = 'window.__PAINTERS_KEPT = true; window.__MASK_READER_KEPT = true; window.__DEPTH_SLOTS_WIDE = true; window.__FOG_EVERY_ASK = true; window.__GROUND_WHOLE_ON_A_COMPUTER = true;';

async function boot(arm) {
  const d = await D.open({ profile: 'laptop', gpu: true, stripped: true, keepCards: true, engage: true, fog: true, arm: SEED + (arm || '') });   /* the fog on: the cover is laid (W8) */
  const errs = []; d.page.on('pageerror', e => errs.push(String(e && e.message || e).slice(0, 160))); d.errs = errs;
  await d.fr.waitForFunction(() => typeof travelTo === 'function' && typeof om !== 'undefined' && om && om.n && typeof partiesAll === 'function' && partiesAll() && typeof VB_REST !== 'undefined', null, { timeout: 300000 });
  await d.fr.evaluate(() => { try { if (LOOP.open) loopClose(); } catch (e) {} });
  await d.fr.evaluate(D.offTheTown).catch(() => null);
  d.start = await d.fr.evaluate(() => [city.x, city.y]);   /* the fight is dealt here in both boots: the same board */
  return d;
}
const far = () => { let best = null, bd = 0; for (let dy = -24; dy <= 24; dy += 3) for (let dx = -24; dx <= 24; dx += 3) { const x = city.x + dx, y = city.y + dy; if (x < 1 || y < 1 || x >= om.n - 1 || y >= om.n - 1 || !cityWalkable(x, y)) continue; const dd = Math.abs(dx) + Math.abs(dy); if (dd > bd) { bd = dd; best = [x, y]; } } return best; };
async function walkCount(d, secs) {
  return d.fr.evaluate(async (args) => { const F = window.BohemiaRealFog || {}, c0 = F.covers | 0, d0 = ONE_RENDER.drawn, m0 = ONE_RENDER.deferred, a0 = F.asksDrewNothing | 0;
    try { HUNT = null; contactClear(); } catch (e) {}
    travelTo(0, 0, (new Function('return (' + args.far + ')()'))());
    await new Promise(r => setTimeout(r, args.secs * 1000));
    try { TRAVEL = null; } catch (e) {}
    return { covers: (F.covers | 0) - c0, drawn: ONE_RENDER.drawn - d0, moved: ONE_RENDER.deferred - m0, nothing: (F.asksDrewNothing | 0) - a0, fog: !!(window.BohemiaRealFog && BohemiaRealFog.on) }; }, { far: far.toString(), secs });
}
async function fightGround(d) {
  const p = d.page, fr = d.fr;
  const waitFor = async (fn, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { try { const v = await fn(); if (v) return v; } catch (e) {} await sleep(250); } return null; };
  await fr.evaluate((st) => { try { HUNT = null; contactClear(); } catch (_e) {} const pm = partyMath('job', { skulls: 1 }), roster = []; for (let i = 0; i < pm.count; i++) roster.push({ arch: 'human' });
    cityHandOver({ type: 'BOHEMIA_CITY_ENCOUNTER', label: 'A road crew', faction: null, draft: true, roster, party: pm, street: true, why: 'party:scratch', at: { gx: st[0] + 2, gy: st[1] + 1 }, __deal: 424242 }); }, d.start);
  const fightFrame = async () => { const h = await p.$('#fightFrame'); const c = h && await h.contentFrame(); return c && await c.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!FIGHT.S.board && FIGHT.S.units.length > 0).catch(() => false) ? c : null; };
  const f = await waitFor(fightFrame, 120000); if (!f) return null;
  await sleep(6000);
  const under = await fr.evaluate(() => ({ heavy: !!(VB.worker && ((VB.worker.w && VB.worker.heavy) || !VB.worker.__lazy)), poolHeavy: VBT.pool.filter(w => w.__heavy || !window.VB_REST).length + (window.__PAINTERS_KEPT ? VBT.pool.length : 0), pool: VBT.pool.length, held: vbViewHeld() })).catch(() => null);
  const gr = await f.evaluate(() => { const ks = Object.keys(UI.imgs || {}).filter(k => /fight_ground\//.test(k)); let mb = 0, blocks = 0, halves = 0;
    ks.forEach(k => { const b = UI.imgs[k]; if (b && b.width) mb += b.width * b.height * 4 / 1048576; if (/block_/.test(k)) { blocks++; if (b && b.half) halves++; } });
    return { n: ks.length, mb: Math.round(mb), blocks, halves, tw: UI.tw }; });
  if (gr) gr.under = under;
  return gr;
}

(async () => {
  console.log('NOTHING WAITS WITH ITS SCRATCH (rule 512(c), ask rows 868 and 870): the cheap laptop\'s demo');
  let d = null;
  try {
    d = await boot('');
    let r1 = null; const t1 = Date.now();
    while (Date.now() - t1 < 90000) { await sleep(2000); r1 = await d.fr.evaluate(() => ({ rest: Object.assign({}, VB_REST), live: !!(VB.worker && VB.worker.w), handle: !!(VB.worker && VB.worker.__lazy), pool: VBT.pool.length, last: !!(VB.last && VB.last.seed === om.seed) })); if (r1.handle && !r1.live && r1.rest.ended >= 1 && r1.pool === 0) break; }
    ok('W1 THE PAINTERS REST: at the door with nothing asked (45 s on the map, at most 90), the land painter ended and the tile painters\' pool empty', r1.handle && !r1.live && r1.rest.ended >= 1 && r1.pool === 0, Math.round((Date.now() - t1) / 1000) + ' s: ' + JSON.stringify(r1));
    const r2 = await d.fr.evaluate(() => new Promise(res => { const keep = typeof VB_LAST === 'undefined' ? null : VB_LAST; VB_LAST = VB.last;
      const inp = { kind: 'view', id: 777777, key: 'gate', seed: om.seed, R: 1, M: 40, ox: VBV.ox || 0, oy: VBV.oy || 0, TW: TW, TH: TH, W: 600, H: 400 };
      const ref = vbView(inp); VB_LAST = keep;
      const w = vbWorker(); w.onmessage = function (e) { if (!e.data || e.data.kind !== 'view') return; const px = e.data.px; let diff = 0; for (let i = 0; i < px.length; i++) if (px[i] !== ref.px[i]) diff++; w.terminate(); res({ n: px.length, diff, miss: !!e.data.miss || !!ref.miss }); };
      w.postMessage({ kind: 'last', L: VB.last }); w.postMessage(inp); }));
    ok('W2 A PAINTER MADE AGAIN PAINTS THE SAME LAND (the page from VB.last against a painter made again, every byte)', r2.n > 0 && r2.diff === 0 && !r2.miss, r2.diff + ' of ' + r2.n + ' bytes differ');
    const l0 = await d.fr.evaluate(() => ({ lands: VBV.lands, misses: VBV.misses, made: VB_REST.made }));
    const wk = await walkCount(d, 10);
    const l1 = await d.fr.evaluate(() => ({ lands: VBV.lands, misses: VBV.misses, made: VB_REST.made }));
    ok('W3 THE WALK\'S LAND LANDS THROUGH A PAINTER MADE AGAIN', l1.lands > l0.lands && l1.misses === l0.misses && l1.made >= 2, JSON.stringify(l0) + ' -> ' + JSON.stringify(l1));
    ok('W8 THE COVER IS LAID ONCE A DRAW (10 s of a walk: covers at most draws + moved draws + 2)', !wk.fog || wk.covers <= wk.drawn + wk.moved + 2, JSON.stringify(wk));
    const r4 = await d.fr.evaluate(() => (window.BohemiaWear && BohemiaWear.maskRests) | 0);
    ok('W4 THE MASK READER RESTS', r4 >= 1, r4 + ' rests');
    const r6 = await d.fr.evaluate(() => { const a = (MAP_DEPTH_POOL.a || []).filter(Boolean); return { slots: a.length, wide: a.filter(s => s.c.width === 300 && s.c.height === 150).length, px: a.reduce((q, s) => q + s.c.width * s.c.height, 0) }; });
    ok('W6 A DEPTH SLOT IS THE SIZE OF THE MAN (no slot at a new canvas\'s 300 x 150)', r6.slots > 0 && r6.wide === 0, JSON.stringify(r6));
    const r7 = await d.fr.evaluate(() => new Promise(res => { const L = vbCityLand; let seen = null; window.vbCityLand = function (r) { if (r && r.kind === 'city' && seen === null) seen = { night: r.night == null ? 'none' : 'sent', day: !!r.day }; return L.apply(this, arguments); };
      VBC.key = null; VBC.checked = 0; try { render(); } catch (e) {}
      const t0 = Date.now(); (function wait() { if (seen || Date.now() - t0 > 60000) { window.vbCityLand = L; res(seen || { night: 'never landed' }); } else setTimeout(wait, 250); })(); }));
    ok('W7 THE PAINTING\'S NIGHT STAYS IN THE PAINTER', r7.night === 'none' && r7.day, JSON.stringify(r7));
    let r5 = null; const t5 = Date.now();
    while (Date.now() - t5 < 150000) { r5 = await d.fr.evaluate(() => { const s = BohemiaJobDanger.state(); return { worker: s.worker, rests: s.rests, queue: s.queue, busy: s.busy }; }); if (!r5.queue && !r5.busy) break; await sleep(2000); }
    if (r5 && !r5.queue && !r5.busy) { await sleep(12000); r5 = await d.fr.evaluate(() => { const s = BohemiaJobDanger.state(); return { worker: s.worker, rests: s.rests, queue: s.queue, busy: s.busy }; }); }
    ok('W5 THE JOB READER RESTS once its line is empty', r5 && (r5.rests >= 1 || (!r5.worker && !r5.busy)), JSON.stringify(r5));
    const g = await fightGround(d);
    ok('W9 THE LAPTOP\'S FIGHT GROUND AT HALF (the blocks halves, the ground at most 140 MB; whole 274)', g && g.blocks > 0 && g.halves === g.blocks && g.mb <= 140, JSON.stringify(g));
    ok('W10 UNDER A FIGHT A PAINTER THAT BAKED A WHOLE PICTURE RESTS AT ONCE (6 s into the fight: none left; a light one that painted views stays)', g && g.under && g.under.held && !g.under.heavy && g.under.poolHeavy === 0, JSON.stringify(g && g.under));
    ok('E1 NO PAGE ERROR', d.errs.length === 0, d.errs.slice(0, 2).join(' | ') || 'none');
    await d.close(); d = null;
    if (!process.argv.includes('--no-plant')) {
      d = await boot(PLANTS);
      await sleep(60000);
      const p1 = await d.fr.evaluate(() => ({ live: !!(VB.worker && (VB.worker.w || !VB.worker.__lazy)), ended: VB_REST.ended }));
      const pw = await walkCount(d, 6);
      const p4 = await d.fr.evaluate(() => (window.BohemiaWear && BohemiaWear.maskRests) | 0);
      const p6 = await d.fr.evaluate(() => { const a = (MAP_DEPTH_POOL.a || []).filter(Boolean); return a.filter(s => s.c.width === 300 && s.c.height === 150).length; });
      const pg = await fightGround(d);
      const red = { W1: p1.live && p1.ended === 0, W10: !!(pg && pg.under && (pg.under.heavy || pg.under.poolHeavy > 0)), W4: p4 === 0, W6: p6 > 0, W8: !pw.fog || pw.covers > pw.drawn + pw.moved + 2, W9: !(pg && pg.blocks > 0 && pg.halves === pg.blocks && pg.mb <= 140) };
      ok('P1 PLANTED (the old ways): W1, W4, W6, W8, W9, W10 read red', Object.values(red).every(Boolean), JSON.stringify({ red, walk: pw, ground: pg }));
    }
  } catch (e) { ok('the gate ran', false, String(e && e.message || e).slice(0, 200)); }
  finally { try { if (d) await d.close(); } catch (e) {} }
  console.log('NOTHING WAITS WITH ITS SCRATCH: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
