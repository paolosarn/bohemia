/* LOOT ALL STAYS PUT (HUNT ONE 12/12/26, VAMILY rule 626, ask row 1100; records/BOHEMIA_HUNT_ONE_EVERYTHING_ANNOYING_12_12_26.md #1).
   Paolo 12/12: 'I need you to go on the hunt for everything that's super annoying... now I gotta wrestle with the game because the UI
   is fucked up.' MEASURED on the demo (BUILD 12/12r), upright, real touches: LOOT ALL hid itself the moment the ground was empty and
   MAKE CAMP slid left into its place, so a double tap on LOOT ALL took the loot AND made camp (the clock jumped an hour, RESTING).
   THE RULE: once LOOT ALL has stood on the end screen it stays, dimmed, saying ALL TAKEN, until the screen closes. Nothing under his
   thumb moves.
     P1 per screen (phone upright, phone sideways, computer): LOOT ALL, MAKE CAMP and LEAVE are on the glass at open
     P2 a real tap on LOOT ALL takes the ground; MAKE CAMP and LEAVE have not moved a pixel; LOOT ALL is still there, same box, dimmed,
        disabled, 'ALL TAKEN'
     P3 a real DOUBLE tap on LOOT ALL (a fresh screen, two taps 150 ms apart at its middle) takes the loot and asks for nothing more:
        no camp, no leave
     P4 at open, LOOT ALL stands only when there is something to take (the ground or their pockets), never dimmed at open: a fight
        with nothing to take never shows it, so no tap ever changes the row
     P5 nothing threw
   node gates/loot_all_stays_put_gate.js */
'use strict';
const path = require('path'), fs = require('fs'), http = require('http');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, x) => { c ? pass++ : fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (x !== undefined ? '  [' + x + ']' : '')); };
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.webp': 'image/webp', '.css': 'text/css' };

(async () => {
  const srv = http.createServer((rq, rs) => {
    const f = path.join(ROOT, decodeURIComponent(rq.url.split('?')[0]).replace(/^\/+/, ''));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; return rs.end(); }
    rs.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(rs);
  });
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const URL = 'http://127.0.0.1:' + srv.address().port + '/slices/BOHEMIA_SPOILS_SCREEN.html';
  const { chromium } = (function () { try { return require('/opt/node22/lib/node_modules/playwright'); } catch (e) { return require('playwright'); } })();
  const b = await chromium.launch(), errs = [];
  const boxes = (p) => p.evaluate(() => { const box = id => { const e = document.getElementById(id); if (!e || e.hidden || getComputedStyle(e).display === 'none' || e.offsetParent === null) return null;
    const q = e.getBoundingClientRect(); return { x: Math.round(q.left * 10) / 10, y: Math.round(q.top * 10) / 10, w: Math.round(q.width * 10) / 10, h: Math.round(q.height * 10) / 10 }; };
    const la = document.getElementById('lootall');
    return { camp: box('camp'), leave: box('leave'), all: box('lootall'), dis: !!(la && la.disabled), txt: la ? la.textContent : '', vw: innerWidth, vh: innerHeight }; });
  const same = (a, c) => !!a && !!c && Math.abs(a.x - c.x) < 0.6 && Math.abs(a.y - c.y) < 0.6 && Math.abs(a.w - c.w) < 0.6 && Math.abs(a.h - c.h) < 0.6;
  const fresh = async (ctx, empty) => {
    const p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message));
    await p.goto(URL);
    await p.waitForFunction(() => window.BohemiaSpoilsScreen && BohemiaSpoilsScreen.state.opened, null, { timeout: 30000 });
    /* an empty bag, so the whole ground fits; a fight with nothing to take for P4 */
    await p.evaluate((emp) => { localStorage.setItem('bohemia.bag.v1', '[]'); const f = JSON.parse(JSON.stringify(BohemiaSpoilsScreen.SAMPLE));
      if (emp) { f.spoils.bodies = f.spoils.bodies.map(x => ({ name: x.name, dead: false, fled: true })); f.spoils.faction = 'beasts'; }
      BohemiaSpoilsScreen.open({ fight: f, seed: 7 }); }, !!empty);
    await p.waitForTimeout(500);
    return p;
  };
  for (const [w, h, mob, name] of [[390, 844, true, 'PHONE UPRIGHT'], [844, 390, true, 'PHONE SIDEWAYS'], [1280, 800, false, 'COMPUTER']]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: mob, hasTouch: mob, deviceScaleFactor: 1 });
    const tap = async (p, x, y) => { if (mob) await p.touchscreen.tap(x, y); else await p.mouse.click(x, y); };
    /* P1 + P2 */
    let p = await fresh(ctx);
    const a = await boxes(p), G0 = await p.evaluate(() => BohemiaSpoilsScreen.state.ground.length);
    ok('P1 ' + name + ': LOOT ALL, MAKE CAMP and LEAVE on the glass at open, with loot on the ground',
      !!a.all && !!a.camp && !!a.leave && !a.dis && G0 > 0, 'ground ' + G0 + (a.all ? ', LOOT ALL ' + a.all.w + 'x' + a.all.h + ' at ' + a.all.x + ',' + a.all.y : ', no LOOT ALL'));
    if (a.all) {
      await tap(p, a.all.x + a.all.w / 2, a.all.y + a.all.h / 2); await p.waitForTimeout(450);
      const c = await boxes(p), G1 = await p.evaluate(() => BohemiaSpoilsScreen.state.ground.length);
      ok('P2 ' + name + ': one real tap took the ground, and MAKE CAMP and LEAVE did not move a pixel', G1 === 0 && same(a.camp, c.camp) && same(a.leave, c.leave),
        'ground ' + G0 + '->' + G1 + ', camp ' + JSON.stringify(a.camp) + ' -> ' + JSON.stringify(c.camp));
      ok('    ' + name + ': LOOT ALL is still there in the same box, dimmed and disabled, saying ALL TAKEN', same(a.all, c.all) && c.dis && /ALL TAKEN/.test(c.txt),
        c.all ? 'disabled ' + c.dis + ', "' + c.txt + '"' : 'LOOT ALL is gone');
    }
    await p.close();
    /* P3 the double tap */
    p = await fresh(ctx);
    const d = await boxes(p);
    if (d.all) {
      const x = d.all.x + d.all.w / 2, y = d.all.y + d.all.h / 2;
      await tap(p, x, y); await p.waitForTimeout(150); await tap(p, x, y); await p.waitForTimeout(600);
      const r = await p.evaluate(() => { const S = BohemiaSpoilsScreen.state; return { left: S.ground.length, leaving: S.leaving || null, asked: S.asked || null }; });
      ok('P3 ' + name + ': a double tap on LOOT ALL takes the loot and makes no camp, no leave', r.left === 0 && !r.leaving && !r.asked, JSON.stringify(r));
    } else ok('P3 ' + name + ': a double tap on LOOT ALL', false, 'no LOOT ALL to tap');
    await p.close();
    /* P4 nothing to take */
    p = await fresh(ctx, true);
    const e = await boxes(p);
    const ge = await p.evaluate(() => { const S = BohemiaSpoilsScreen.state, c = S.counts || {}; return { g: S.ground.length, pockets: !S.countsTaken && Object.keys(c).some(k => (c[k] | 0) > 0) }; });
    ok('P4 ' + name + ': at open LOOT ALL stands only with something to take, never dimmed', ge.g === 0 && (ge.pockets ? (!!e.all && !e.dis) : !e.all),
      'ground ' + ge.g + ', pockets ' + ge.pockets + ', LOOT ALL ' + (e.all ? (e.dis ? 'dimmed' : 'lit') : 'not shown'));
    await p.close();
    await ctx.close();
  }
  await b.close(); srv.close();
  ok('P5 nothing threw on the screen', errs.length === 0, errs.slice(0, 2).join(' | '));
  console.log('=== LOOT ALL STAYS PUT: ' + pass + ' passed, ' + fail + ' failed ===');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('  FAIL the gate threw: ' + (e && e.stack || e)); console.log('=== LOOT ALL STAYS PUT: ' + pass + ' passed, ' + (fail + 1) + ' failed ==='); process.exit(1); });
