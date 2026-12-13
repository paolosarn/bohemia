/* A HIRE KEEPS HIS PLACE (HUNT ONE 12/12/26, VAMILY rule 626, ask row 1100; records/BOHEMIA_HUNT_ONE_EVERYTHING_ANNOYING_12_12_26.md #6).
   Paolo 12/12: 'now I gotta wrestle with the game because the UI is fucked up.' MEASURED on the demo (BUILD 12/12r), upright, real
   touches: one HIRE re-drew the hall without the man, the sheet shrank from its top and every row jumped about 97 px; the man above slid
   under the thumb, so a second tap hired him too.
   THE RULE: the man just hired keeps his row, dimmed, HIRED, until the hall closes; no other row moves; a second tap at the same spot
   hires nobody; closed and opened again, the hall shows only the men still waiting.
     H1 per screen (upright, sideways): the hall opens with at least two men and their HIRE buttons
     H2 a real tap on the LAST man's HIRE (the case that moved the man above under the thumb): he is hired; every other man's HIRE
        button has not moved a pixel; his own row is still there, dimmed, its button disabled and saying HIRED
     H3 a second real tap at the same spot hires nobody (the purse and the hired count hold)
     H4 closed and opened again: the hired man is gone from the hall, the rest are there
     H6 (SWEEP THREE) a tap on the other sort keeps the keeper's line: the sort bar and the first man stay put
     H5 nothing threw
   node gates/a_hire_keeps_his_place_gate.js */
'use strict';
const path = require('path'), fs = require('fs'), http = require('http');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, x) => { c ? pass++ : fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (x !== undefined ? '  [' + x + ']' : '')); };
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.webp': 'image/webp', '.css': 'text/css', '.jpg': 'image/jpeg' };

(async () => {
  const srv = http.createServer((rq, rs) => {
    const f = path.join(ROOT, decodeURIComponent(rq.url.split('?')[0]).replace(/^\/+/, ''));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; return rs.end(); }
    rs.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(rs);
  });
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const port = srv.address().port;
  const { chromium } = (function () { try { return require('/opt/node22/lib/node_modules/playwright'); } catch (e) { return require('playwright'); } })();
  const b = await chromium.launch(), errs = [];
  for (const [w, h, name] of [[390, 844, 'PHONE UPRIGHT'], [844, 390, 'PHONE SIDEWAYS']]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
    const p = await ctx.newPage(); p.on('pageerror', e => errs.push(name + ': ' + e.message));
    try {
      await p.goto('http://127.0.0.1:' + port + '/slices/BOHEMIA_SETTLEMENT_SCREEN.html', { waitUntil: 'load' });
      await p.waitForFunction(() => window.BohemiaSettlement && BohemiaSettlement.ready() && window.BohemiaRoster, null, { timeout: 30000 });
      await p.addScriptTag({ url: 'bohemia_ui_no_scroll.js' });   /* the game lays the hall with UI 9's fit, as the demo and the alpha load it */
      await p.evaluate(() => BohemiaSettlement.open({ place: { name: 'BLUE DIAMOND', tier: 'town' }, traits: [], day: 1, batteries: 30000 })); await p.waitForTimeout(500);
      const openHall = async () => { const hx = await p.evaluate(() => BohemiaSettlement.where('hall')); if (hx) await p.touchscreen.tap(hx.x, hx.y);
        await p.waitForFunction(() => document.querySelectorAll('#sheet.on .hire button.act').length >= 2, null, { timeout: 20000 }).catch(() => {}); await p.waitForTimeout(600); };
      await openHall();
      const rows = () => p.evaluate(() => [].map.call(document.querySelectorAll('#sheet.on .hire'), c => { const bs = c.querySelectorAll('button.act'), bt = bs[bs.length - 1], q = bt ? bt.getBoundingClientRect() : null;
        return { id: c.dataset.id, hired: c.dataset.hired === '1', dim: c.classList.contains('hired'), dis: !!(bt && bt.disabled), txt: bt ? bt.textContent.trim() : '', x: q ? Math.round(q.left * 10) / 10 : null, y: q ? Math.round(q.top * 10) / 10 : null, w: q ? q.width : 0, h: q ? q.height : 0 }; }));
      const r0 = await rows();
      const live = r0.filter(r => !r.dis && r.w > 0 && r.y != null && r.y >= 0 && r.y + r.h <= h);
      ok('H1 ' + name + ': the hall opens with at least two men and their HIRE buttons on the glass', live.length >= 2, r0.length + ' men, ' + live.length + ' HIRE on the glass');
      if (live.length >= 2) {
        const last = live[live.length - 1];
        const st0 = await p.evaluate(() => ({ bats: BohemiaSettlement.bats(), taken: Object.keys(BohemiaSettlement.state.taken || {}).length }));
        const tx = last.x + last.w / 2, ty = last.y + last.h / 2;
        await p.touchscreen.tap(tx, ty); await p.waitForTimeout(700);
        const r1 = await rows();
        const st1 = await p.evaluate(() => ({ bats: BohemiaSettlement.bats(), taken: Object.keys(BohemiaSettlement.state.taken || {}).length }));
        const moved = r0.filter(r => r.id !== last.id).map(r => { const n = r1.filter(x => x.id === r.id)[0]; return n ? Math.abs(n.y - r.y) + Math.abs(n.x - r.x) : 999; });
        const me = r1.filter(x => x.id === last.id)[0];
        ok('H2 ' + name + ': one real tap hired the last man, and no other man\'s HIRE moved a pixel', st1.taken === st0.taken + 1 && moved.every(d => d < 1),
          'hired ' + st0.taken + '->' + st1.taken + ', moved ' + JSON.stringify(moved));
        ok('    ' + name + ': his row is still there under the thumb, dimmed, its button disabled saying HIRED', !!me && me.hired && me.dim && me.dis && /HIRED/.test(me.txt) && Math.abs(me.y - last.y) < 1,
          me ? 'hired ' + me.hired + ', "' + me.txt + '", moved ' + Math.round(Math.abs(me.y - last.y)) : 'his row is gone');
        await p.touchscreen.tap(tx, ty); await p.waitForTimeout(700);
        const st2 = await p.evaluate(() => ({ bats: BohemiaSettlement.bats(), taken: Object.keys(BohemiaSettlement.state.taken || {}).length }));
        ok('H3 ' + name + ': a second tap at the same spot hires nobody', st2.taken === st1.taken && st2.bats === st1.bats, 'hired ' + st1.taken + '->' + st2.taken + ', purse ' + st1.bats + '->' + st2.bats);
        /* H6 (SWEEP THREE 12/13, records/BOHEMIA_SWEEP_THREE_THE_HALL_AND_THE_CREW_12_13_26.md #14): a real tap on the other sort, right after a hire (his line is
           'X is yours...'), keeps the keeper's line, so the sort bar and the first man stay where they were (MEASURED before: his line went from two lines to three
           and every man moved 18 px) */
        const at = () => p.evaluate(() => { const b = document.querySelector('#sheet.on .hsort'), h = document.querySelector('#sheet.on .hire'), l = document.querySelector('#sbody .say p');
          return { line: l ? l.textContent : '', bar: b ? Math.round(b.getBoundingClientRect().top * 10) / 10 : null, first: h ? Math.round(h.getBoundingClientRect().top * 10) / 10 : null, sort: (BohemiaSettlement.state.hallSort || 'best') }; });
        const s0 = await at();
        const sb = await p.evaluate(() => { const o = document.querySelector('#sheet.on .hsort button:not(.on)'); if (!o) return null; const r = o.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
        if (sb) { await p.touchscreen.tap(sb[0], sb[1]); await p.waitForTimeout(700); }
        const s1 = await at();
        ok('H6 ' + name + ': a tap on the other sort keeps the keeper\'s line; the sort bar and the first man stay put', !!sb && s1.sort !== s0.sort && s1.line === s0.line && s1.bar === s0.bar && s1.first === s0.first,
          s0.sort + '->' + s1.sort + ', bar ' + s0.bar + '->' + s1.bar + ', first ' + s0.first + '->' + s1.first + ', line kept ' + (s1.line === s0.line) + (s1.line === s0.line ? '' : ' [' + s0.line + ' | ' + s1.line + ']'));
        /* H4 close and open again */
        await p.evaluate(() => { const c = document.getElementById('close'); if (c) c.click(); }); await p.waitForTimeout(500);
        await openHall();
        const r2 = await rows();
        ok('H4 ' + name + ': closed and opened again, the hired man is gone and the rest are there', !r2.some(x => x.id === last.id) && r0.filter(r => r.id !== last.id).every(r => r2.some(x => x.id === r.id)),
          r2.map(x => x.id).join(','));
      }
    } catch (e) { ok(name + ': the hall ran', false, e && e.message); }
    await ctx.close();
  }
  await b.close(); srv.close();
  ok('H5 nothing threw', errs.length === 0, errs.slice(0, 2).join(' | '));
  console.log('=== A HIRE KEEPS HIS PLACE: ' + pass + ' passed, ' + fail + ' failed ===');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('  FAIL the gate threw: ' + (e && e.stack || e)); console.log('=== A HIRE KEEPS HIS PLACE: ' + pass + ' passed, ' + (fail + 1) + ' failed ==='); process.exit(1); });
