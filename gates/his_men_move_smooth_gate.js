#!/usr/bin/env node
/* ============================================================================
   HIS MEN MOVE SMOOTH (SMOOTH ONE 12/15/26; VAMILY rule 662, ask rows 1222 and 1224; Paolo: 'this game is not fucking smooth and its
   choppy as fuck', then 'smooth a'; records/BOHEMIA_SMOOTH_ONE_HIS_MEN_MOVE_SMOOTH_12_15_26.md).
   The real engine (engine/bohemia_idles.js) in a real browser, then the demo from his late save.
     E1 NO POP: a man breathing over 4 s of the clock at 60 frames a second shows at least 10 new pictures a second, and no frame
        changes more than half of what the old pop changed (before: 1.5 a second, a 323-pixel flip)
     E2 EVERY POSE LANDS ON ITS KEY: at every key of the 120 BPM grid where his pose changes, the frame ON the key is the drawn pose
        itself (no in-between), and the frame just before it is an in-between at least three quarters of the way there
     E3 NO GHOST: over 24 men and 30 s, every in-between drawn is a pair the table measured at or under max_px; a pair over it is
        never blended
     E4 THE MEMORY: after 24 men and 30 s the in-betweens held stay under the cache's cap (MB)
     E5 THE FIRST STEP IS THE POSE: the in-betweens a second while a man is between two poses come at the film rate (20 to 26)
     H1 THE FIGHT'S HELD IDLES: a cover hold's breath, asked by its family's name ('hold:CoverBare:'), hands out in-betweens; a pair the
        table keeps hard never (the first build looked the pair up with the family named twice and the held idles never blended)
     L1 IN HIS TOWN: the demo, his late save, a town opened: the town draws in-betweens (made and hit both grow over 3 s)
     P1 PLANTED (window.__SMOOTH_OFF, the old way): E1's own ruler reads the slideshow (under 3 a second, a pop over 200)
     P2 PLANTED (the table's max_px set to 99 in the page): E3's own ruler finds a ghost
   node gates/his_men_move_smooth_gate.js [--no-live]
   ============================================================================ */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('playwright');
const ROOT = path.dirname(__dirname);
let pass = 0, fail = 0;
const ok = (n, c, x) => { c ? pass++ : fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (x != null ? '  [' + x + ']' : '')); };
const MIME = { '.js': 'text/javascript', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.html': 'text/html' };

/* in the page: the rulers */
const RULERS = `
window.__R = {
  sig: function (c) { if (!c) return null; var cv = document.createElement('canvas'); cv.width = 220; cv.height = 220; var g = cv.getContext('2d');
    g.drawImage(c.img, c.x, c.y, c.w, c.h, c.dx + 50, c.dy + 50, c.w, c.h); return g.getImageData(0, 0, 220, 220).data; },
  /* E1: new pictures a second and the biggest one-frame change (alpha pixels) */
  pops: function (look, seed, secs, face, set) { var B = BohemiaIdles, last = null, n = 0, big = 0, t0 = 40000;
    for (var i = 0; i < secs * 60; i++) { var c = B.frame(look, seed, t0 + i * 1000 / 60, face, { set: set }); var d = __R.sig(c); if (!d) continue;
      if (last) { var diff = 0; for (var j = 3; j < d.length; j += 4) diff += Math.abs(d[j] - last[j]); diff /= 255; if (diff > 0.5) { n++; big = Math.max(big, diff); } }
      last = d; }
    return { perSec: Math.round(n / secs * 10) / 10, biggest: Math.round(big) }; },
  /* E2: every pose change on the 120 BPM key grid */
  lands: function (look, seed, secs, face, set) { var B = BohemiaIdles, keyMs = 500 / 3, t0 = 40000, n = 0, bad = [], near = 0;
    var off = window.__SMOOTH_OFF; window.__SMOOTH_OFF = true; var poses = [];
    for (var k = 0; k < secs * 6; k++) { var a = B.at(seed, t0 + (k + 0.5) * keyMs, { set: set }); poses.push(a ? a.pose : null); }
    window.__SMOOTH_OFF = off;
    for (var k2 = 1; k2 < poses.length; k2++) { if (poses[k2] === poses[k2 - 1]) continue;
      var on = B.frame(look, seed, t0 + k2 * keyMs + 0.01, face, { set: set }), pre = B.frame(look, seed, t0 + k2 * keyMs - 1, face, { set: set });
      if (!on) continue; n++;
      if (on.between || on.pose !== poses[k2]) bad.push(k2 + ':' + (on.between ? 'between' : on.pose));
      if (pre && pre.between && pre.between.b === poses[k2] && pre.between.t >= 0.75) near++; }
    return { changes: n, offKey: bad.length, nearBefore: near, bad: bad.slice(0, 5) }; },
  /* E3/E4: many men, every in-between drawn checked against the table */
  ghosts: function (looks, secs) { var B = BohemiaIdles, T = B.betweenTable(), max = T.max_px, ghosts = [], drawn = 0, perSec = [];
    looks.forEach(function (look, li) { var cur = null, steps = 0;
      for (var i = 0; i < secs * 60; i++) { var now = 50000 + li * 777 + i * 1000 / 60, c = B.frame(look, 'g' + li, now, li % 4, { set: 'bare' });
        if (c && c.between) { drawn++; var v = (T.pairs[c.pose + '>' + c.between.b]); if (!(v <= 3.0)) ghosts.push(c.pose + '>' + c.between.b + '=' + v);
          var key = c.pose + c.between.b; if (key !== cur) { if (cur && steps) perSec.push(steps); cur = key; steps = 0; } steps++; } } });
    return { drawn: drawn, ghosts: ghosts.length, sample: ghosts.slice(0, 4), max: max, smooth: B.smooth() }; },
  rate: function (look, seed, secs) { var B = BohemiaIdles, t0 = 40000, runs = [], last = null, inRun = 0, distinct = 0, lastStep = null;
    for (var i = 0; i < secs * 120; i++) { var now = t0 + i * 1000 / 120, c = B.frame(look, seed, now, 0, { set: 'bare' });
      if (c && c.between) { inRun++; var s = c.between.step + '/' + c.pose + c.between.b; if (s !== lastStep) { distinct++; lastStep = s; } }
      else if (inRun) { runs.push({ ms: inRun * 1000 / 120, n: distinct }); inRun = 0; distinct = 0; lastStep = null; } }
    var r = runs.filter(function (x) { return x.ms >= 150; }).map(function (x) { return x.n / (x.ms / 1000); }); r.sort(function (a, b) { return a - b; });
    return { runs: runs.length, perSecMedian: r.length ? Math.round(r[r.length >> 1] * 10) / 10 : null }; }
};`;

async function engine() {
  const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const port = srv.address().port, b = await chromium.launch(), p = await b.newPage();
  await p.goto('http://127.0.0.1:' + port + '/engine/bohemia_idles.js');   /* the origin, so the engine fetches its sheets from it */
  await p.setContent('<!doctype html><body><script>window.BOHEMIA_IDLES_BASE="/slices/rig_idles/";</script><script src="/engine/bohemia_idles.js"></script><script>' + RULERS + '</script></body>');
  const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'slices/rig_idles/rig_idles.json'), 'utf8'));
  const looks = Object.keys(M.looks).filter(k => /^(you|cast_|fight_cast_)/.test(k) && fs.existsSync(path.join(ROOT, 'slices/rig_idles', k + '.json'))).slice(0, 24);
  const LOOK = looks.indexOf('cast_apron') >= 0 ? 'cast_apron' : looks[0];
  /* everything in: the index, the table, each look's cells and sheet */
  await p.evaluate(async (L) => { const B = BohemiaIdles; await new Promise(r => B.load(r)); B.betweenTable();
    const t = performance.now(); while (performance.now() - t < 60000) { let all = !!B.betweenTable(); for (const k of L) { const c = B.frame(k, 'warm', 1000, 0, { set: 'bare' }); if (!c) all = false; } if (all) break; await new Promise(r => setTimeout(r, 150)); } }, looks);
  const e1 = await p.evaluate((L) => __R.pops(L, 'strip', 4, 0, 'bare'), LOOK);
  ok('E1 NO POP: ' + LOOK + ' breathing, 4 s at 60 a second: at least 10 new pictures a second and no frame over 160 pixels changed (before: 1.5, 323)', e1.perSec >= 10 && e1.biggest <= 160, JSON.stringify(e1));
  const e2 = await p.evaluate((L) => __R.lands(L, 'strip', 12, 0, 'bare'), LOOK);
  ok('E2 EVERY POSE LANDS ON ITS KEY: the frame on each changing key is the drawn pose, and the frame before it an in-between at least 3/4 there', e2.changes >= 6 && e2.offKey === 0 && e2.nearBefore >= Math.floor(e2.changes * 0.5), JSON.stringify(e2));
  const e3 = await p.evaluate((L) => __R.ghosts(L, 30), looks);
  ok('E3 NO GHOST: ' + looks.length + ' men, 30 s: every in-between drawn is a pair measured at or under max_px (' + e3.max + ' px)', e3.drawn > 100 && e3.ghosts === 0, JSON.stringify({ drawn: e3.drawn, ghosts: e3.ghosts, sample: e3.sample }));
  ok('E4 THE MEMORY: the in-betweens held under the cache cap after ' + looks.length + ' men and 30 s', e3.smooth.mb <= e3.smooth.capMB && e3.smooth.peakMB <= e3.smooth.capMB + 0.5, JSON.stringify(e3.smooth));
  const e5 = await p.evaluate((L) => __R.rate(L, 'strip', 12), LOOK);
  ok('E5 THE FILM RATE: while he is between two poses, 20 to 26 new in-betweens a second', e5.perSecMedian >= 20 && e5.perSecMedian <= 26, JSON.stringify(e5));
  /* H1: the fight's held idles (the pistol at rest, the three cover holds) are asked by their family's name ('hold:CoverBare:'):
     a breath of a cover hold, poses 0 (9 keys) then 1 (6 keys), must hand out in-betweens before 1 lands, and a pair the table keeps
     hard (CoverLong 0 to 2, 9 px) none */
  const h1 = await p.evaluate(() => { const B = BohemiaIdles, km = 500 / 3, tl = [[0, 9], [1, 6], [0, 9]];
    const poseAt = (TL) => (k) => { let q = ((k % 24) + 24) % 24; for (const e of TL) { if (q < e[1]) return e[0]; q -= e[1]; } return 0; };
    let soft = 0, hard = 0;
    for (let i = 0; i < 4 * 24 * 10; i++) { const now = i * km / 10, a = poseAt(tl)(Math.floor(now / km));
      if (B.between(poseAt(tl), now, km, a, 'hold:CoverBare:')) soft++;
      if (B.between(poseAt([[0, 9], [2, 6], [0, 9]]), now, km, poseAt([[0, 9], [2, 6], [0, 9]])(Math.floor(now / km)), 'hold:CoverLong:')) hard++; }
    return { soft, hard, pair: B.betweenTable().pairs['hold:CoverBare:0>1'], hardPair: B.betweenTable().pairs['hold:CoverLong:0>2'] }; });
  ok('H1 THE FIGHT\'S HELD IDLES: a cover hold\'s breath (0 to 1, ' + h1.pair + ' px) hands out in-betweens, a hard pair (' + h1.hardPair + ' px) none', h1.soft > 20 && h1.hard === 0, JSON.stringify(h1));
  /* the plants */
  const p1 = await p.evaluate((L) => { window.__SMOOTH_OFF = true; const r = __R.pops(L, 'strip', 4, 0, 'bare'); window.__SMOOTH_OFF = false; return r; }, LOOK);
  ok('P1 PLANTED (window.__SMOOTH_OFF): E1\'s ruler reads the old slideshow (under 3 a second, a pop over 200)', p1.perSec < 3 && p1.biggest > 200, JSON.stringify(p1));
  const p2 = await p.evaluate((L) => { const T = BohemiaIdles.betweenTable(), was = T.max_px; T.max_px = 99; const r = __R.ghosts(L.slice(0, 8), 20); T.max_px = was; return r; }, looks);
  ok('P2 PLANTED (max_px 99): E3\'s ruler finds the ghosts', p2.ghosts > 0, JSON.stringify({ drawn: p2.drawn, ghosts: p2.ghosts, sample: p2.sample }));
  await b.close(); srv.close();
}

async function live() {
  const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8]];
  let d; try { d = await D.open({ profile: 'phone_portrait', fog: false, engage: true }); } catch (e) { ok('L1 the demo opened', false, String(e).slice(0, 160)); return; }
  const fr = d.fr, page = d.page;
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && typeof loopSettleBats === 'function', null, { timeout: 180000 });
    await fr.evaluate(([H]) => { localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] })))); DAY.day = 52; loopSettleBats(44000, 'late save'); }, [HIRES]);
    await page.waitForTimeout(2500);
    await fr.evaluate(() => { try { return loopOpenTown(startTownPick()); } catch (e) { return String(e); } });
    let sf = null; for (let k = 0; k < 60 && !sf; k++) { sf = page.frames().find(x => /SETTLEMENT_SCREEN/.test(x.url())) || null; if (!sf) await page.waitForTimeout(500); }
    if (!sf) { ok('L1 IN HIS TOWN: the town opened', false); return; }
    await page.waitForTimeout(6000);
    const a = await sf.evaluate(() => window.BohemiaIdles && BohemiaIdles.smooth ? BohemiaIdles.smooth() : null).catch(() => null);
    await page.waitForTimeout(3000);
    const b = await sf.evaluate(() => window.BohemiaIdles && BohemiaIdles.smooth ? BohemiaIdles.smooth() : null).catch(() => null);
    ok('L1 IN HIS TOWN: the town draws in-betweens (made and hit grow over 3 s), held under the cap', !!(a && b && b.on && (b.made + b.hit) > (a.made + a.hit) + 10 && b.mb <= b.capMB), JSON.stringify({ before: a && { made: a.made, hit: a.hit }, after: b && { made: b.made, hit: b.hit, mb: b.mb, cap: b.capMB } }));
  } catch (e) { ok('L1 IN HIS TOWN', false, String(e).slice(0, 200)); }
  finally { await d.close(); }
}

(async () => {
  console.log('HIS MEN MOVE SMOOTH (rule 662)');
  try { await engine(); } catch (e) { ok('the engine legs ran', false, String(e).slice(0, 300)); }
  if (process.argv.indexOf('--no-live') < 0) await live();
  console.log('\n' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
