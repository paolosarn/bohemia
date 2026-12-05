#!/usr/bin/env node
/* THE DOG BREAKS LOOSE, ON THE REAL FIGHT PAGE (CAMP SIX 12/5; rule 499(f)(h)): the fight page alone on an upright phone, TOMAS with the
   Guard Dog on his belt beside YOU, two of theirs beside TOMAS; TOMAS goes down: the dog stands where he fell and the fight says LOOSE.
   Two pictures (before and after), the proof shot's scratch folder (tools/bohemia_proof_shot.js; --shoot writes slices/vote/).
   node tools/bohemia_camp6_the_dog_breaks_loose_probe.js */
'use strict';
const path = require('path'), fs = require('fs'), http = require('http');
const ROOT = path.dirname(__dirname);
const { proofShot } = require(path.join(ROOT, 'tools', 'bohemia_proof_shot.js'));
const T = { '.html': 'text/html', '.js': 'application/javascript', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
(async () => {
  const srv = await new Promise(r => { const s = http.createServer((q, res) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
    fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'Content-Type': T[path.extname(f)] || 'application/octet-stream' }); res.end(b); }); }); s.listen(0, '127.0.0.1', () => r(s)); });
  const { chromium } = require('playwright'), b = await chromium.launch(), errs = [], out = {};
  try {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    const p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(() => { window.FIGHT_OPTS = { seed: 7, speed: 1, kind: 'suburb', night: false, deploy: false,
      company: [{ name: 'YOU', gear: { main: 'longsword' } }, { name: 'TOMAS', gear: { main: 'longsword', belt: 'guard_dog' } }], cap: 2, band: ['brigand_thug', 'brigand_thug', 'brigand_thug'] }; });
    await p.goto('http://127.0.0.1:' + srv.address().port + '/slices/BOHEMIA_FIGHT.html');
    await p.waitForFunction(() => typeof FIGHT !== 'undefined' && FIGHT.S && FIGHT.S.units && FIGHT.S.units.length, null, { timeout: 90000 });
    await p.waitForTimeout(4000);
    out.set = await p.evaluate(() => { const S = FIGHT.S, t = S.units.find(u => u.side === 'you' && !u.main), th = S.units.filter(u => u.side === 'them');
      if (S.deploy && FIGHT.startFight) try { FIGHT.startFight(); } catch (e) {}
      const ring = [[1, 0], [1, 1]]; th.slice(0, 2).forEach((u, i) => { u.x = t.x + ring[i][0]; u.y = t.y + ring[i][1]; });
      return { t: t && [t.name, t.x, t.y, t.belt && t.belt.id], deploy: S.deploy }; });
    await p.waitForTimeout(1500);
    await p.screenshot({ path: out.before = proofShot(path.join(ROOT, 'slices/vote/CAMP6_THE_DOG_BREAKS_LOOSE_BEFORE_12_5.png')) });
    out.fell = await p.evaluate(() => { const S = FIGHT.S, t = S.units.find(u => u.side === 'you' && !u.main), th = S.units.find(u => u.side === 'them');
      FIGHT._t.fall(t, th); const d = S.units.find(u => u.dog); return { dog: d ? [d.name, d.x, d.y] : null, at: [t.x, t.y], dead: !!t.dead, down: !!t.down, ev: S.log.filter(e => e.t === 'dog').pop() || null }; });
    await p.waitForTimeout(220);
    await p.screenshot({ path: out.after = proofShot(path.join(ROOT, 'slices/vote/CAMP6_THE_DOG_BREAKS_LOOSE_12_5.png')) });
  } finally { await b.close(); srv.close(); }
  out.errs = errs; console.log(JSON.stringify(out, null, 1));
})();
