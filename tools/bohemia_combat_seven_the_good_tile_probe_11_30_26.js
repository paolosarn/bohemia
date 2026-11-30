#!/usr/bin/env node
/* THE GOOD TILE, PROBED ON THE FIGHT'S OWN PAGE (COMBAT SEVEN 11/30, VAMILY rule 499(e); Paolo 11/30, note 4: 'I need to pull up to the
   defensive tile and then do a round swing'). The Lone Wolf with his longsword on a suburb board, his first turn: reads the good tiles
   among his lit steps (FIGHT.goodTiles: HIGH on a roof, ONLY n where that few of theirs can come at him), checks each against the rules
   (a narrow tile's count is comeAt, a high one stands above the ground), checks the page taped them (UI.goodLit), and photographs his
   turn with the camera on him. Seeds are tried until one deals a good tile in his reach.
     node tools/bohemia_combat_seven_the_good_tile_probe_11_30_26.js <outdir>     (prints GOOD ... and exits 0 when every leg holds) */
'use strict';
const path = require('path'), fs = require('fs'); const ROOT = path.resolve(__dirname, '..');
const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const sleep = (ms) => new Promise(r => setTimeout(r, ms)); const OUT = process.argv[2] || path.join(ROOT, 'records/target/combat7');
fs.mkdirSync(OUT, { recursive: true });
const T00 = Date.now(), log = function () { fs.writeSync(1, ((Date.now() - T00) / 1000).toFixed(1) + 's ' + [].join.call(arguments, ' ') + '\n'); };
setTimeout(() => { log('DEADLINE'); process.exit(3); }, 240000);
(async () => {
  let ok = false, errsAll = [];
  for (const seed of [1, 11, 23, 5]) {
    const fo = { seed, kind: 'suburb', night: false, deploy: false, formation: null, company: [{ gear: { main: 'longsword' } }], cap: 1,
      band: ['brigand_thug', 'brigand_thug', 'brigand_thug', 'brigand_thug'], party: { band: ['brigand_thug', 'brigand_thug', 'brigand_thug', 'brigand_thug'] } };
    const d = await D.open({ file: 'BOHEMIA_FIGHT.html', bare: true, profile: 'phone_portrait', arm: 'window.FIGHT_OPTS=' + JSON.stringify(fo) + ';' });
    const p = d.page, errs = []; p.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
    for (let i = 0; i < 120; i++) { if (await p.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!UI.board && !!UI.t0).catch(() => false)) break; await sleep(300); }
    for (let i = 0; i < 80; i++) { if (await p.evaluate(() => { const u = FIGHT.current(); return !!u && crewControlled(u) && !UI.anim.length; })) break; await sleep(250); }
    const r = await p.evaluate(() => { const S = FIGHT.S, u = FIGHT.current(), f = FIGHT.reach(u, null, true), keys = Object.keys(f.best);
      UI.zoom = UI.near * .6; const aim = aimAt(u.x, u.y); UI.cx = aim[0]; UI.cy = aim[1]; clampCam(); UI.pinched = true; hud();
      const good = FIGHT.goodTiles(u, keys), L0 = 0;
      const right = good.every(g => g.high ? FIGHT._t.level(g.x, g.y) > L0 : g.n === FIGHT.comeAt(g.x, g.y, u) && g.n <= 3);
      const open = keys.map(Number).filter(k => !FIGHT._t.level || true).slice(0, 400).map(k => FIGHT.comeAt(k % S.w, Math.floor(k / S.w), u));
      return { me: [u.name, u.x, u.y], reach: keys.length, good, right, openMost: Math.max.apply(null, open), openLeast: Math.min.apply(null, open) }; });
    await sleep(900);
    const taped = await p.evaluate(() => UI.goodLit ? UI.goodLit.tiles.map(g => [g.x, g.y, g.high ? 'HIGH' : 'ONLY ' + g.n]) : null);
    log('SEED', seed, JSON.stringify(r), 'TAPED', JSON.stringify(taped));
    /* a finger held on a taped narrow tile says why (goodSay), the way a held building says its height */
    let held = null;
    const nw = r.good.filter(g => !g.high)[0];
    if (nw) { const at = await p.evaluate((g) => ({ x: sx((g.x + .5 + stagger(g.y)) * UI.tw), y: sy((g.y + .6) * UI.th), hold: HOLD_MS }), nw);
      await p.mouse.move(at.x, at.y); await p.mouse.down(); await sleep(at.hold + 250);
      held = await p.evaluate(() => (document.getElementById('say') || {}).textContent || ''); await p.mouse.up(); await sleep(200); }
    log('HELD', JSON.stringify(held));
    if (r.good.length && taped && taped.length === r.good.length && r.right && (!nw || /^Only \d of them/.test(held || ''))) {
      await p.screenshot({ path: path.join(OUT, '5_the_good_tile_seed' + seed + '.png') });
      ok = !errs.length; errsAll = errs; await d.close(); break;
    }
    errsAll = errsAll.concat(errs); await d.close();
  }
  log('GOOD', ok ? 'HOLDS' : 'BROKEN', 'ERRS', JSON.stringify(errsAll));
  process.exit(ok ? 0 : 1);
})().catch(e => { console.error(e); process.exit(1); });
