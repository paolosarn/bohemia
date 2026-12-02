#!/usr/bin/env node
/* THE SHOOTER'S COVER, PROBED ON THE FIGHT'S OWN PAGE (COMBAT 8, COMBAT SEVEN's 'LEFT: cover for a shooter'; VAMILY rule 499(e), Paolo 11/30
   note 4's good tile). His gunman (a pistol) on a suburb board, his first turn: reads the good tiles among his lit steps (FIGHT.goodTiles:
   HIGH on a roof, COVER where cover pieces stand and he still has a shot), checks the page taped them (UI.goodLit), holds a finger on the
   COVER tile (goodSay) and photographs his turn with the camera on him. Seeds are tried until one deals a COVER tile in his reach.
     node tools/bohemia_combat_eight_the_shooters_cover_probe_12_2_26.js <outdir>   (prints COVER HOLDS and exits 0 when every leg holds) */
'use strict';
const path = require('path'), fs = require('fs'); const ROOT = path.resolve(__dirname, '..');
const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const sleep = (ms) => new Promise(r => setTimeout(r, ms)); const OUT = process.argv[2] || path.join(ROOT, 'records/target/combat8');
fs.mkdirSync(OUT, { recursive: true });
const T00 = Date.now(), log = function () { fs.writeSync(1, ((Date.now() - T00) / 1000).toFixed(1) + 's ' + [].join.call(arguments, ' ') + '\n'); };
setTimeout(() => { log('DEADLINE'); process.exit(3); }, 280000);
(async () => {
  let ok = false, errsAll = [];
  for (const seed of [1, 11, 23, 5, 7]) {
    const band = ['brigand_thug', 'brigand_thug', 'brigand_thug', 'brigand_thug'];
    const fo = { seed, kind: 'suburb', night: false, deploy: false, formation: null, company: [{ gear: { main: 'knife' } }], cap: 1, band, party: { band } };
    const d = await D.open({ file: 'BOHEMIA_FIGHT.html', bare: true, profile: 'phone_portrait', arm: 'window.FIGHT_OPTS=' + JSON.stringify(fo) + ';' });
    const p = d.page, errs = []; p.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
    for (let i = 0; i < 120; i++) { if (await p.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!UI.board && !!UI.t0).catch(() => false)) break; await sleep(300); }
    for (let i = 0; i < 80; i++) { if (await p.evaluate(() => { const u = FIGHT.current(); return !!u && crewControlled(u) && !UI.anim.length; })) break; await sleep(250); }
    const r = await p.evaluate(() => { const S = FIGHT.S, u = FIGHT.current(), keys = Object.keys(FIGHT.reach(u, null, true).best);
      const good = FIGHT.goodTiles(u, keys), cv0 = good.filter(g => g.cover)[0] || u;
      /* the camera between him and the covered tile, so both are on the glass */
      UI.zoom = UI.near * .5; const aim = aimAt((u.x + cv0.x) / 2, (u.y + cv0.y) / 2); UI.cx = aim[0]; UI.cy = aim[1]; clampCam(); UI.pinched = true; hud();
      const right = good.every(g => g.high || (g.cover > 0 && S.coverCount[g.y][g.x] >= g.cover));
      return { me: [u.name, u.x, u.y, u.weapon.id], good, right }; });
    await sleep(900);
    const taped = await p.evaluate(() => UI.goodLit ? UI.goodLit.tiles.map(g => [g.x, g.y, g.high ? 'HIGH' : g.cover ? 'COVER' : 'ONLY ' + g.n]) : null);
    log('SEED', seed, JSON.stringify(r), 'TAPED', JSON.stringify(taped));
    const cv = r.good.filter(g => g.cover)[0];
    let held = null;
    if (cv) await p.screenshot({ path: path.join(OUT, 'the_shooters_cover_tape_seed' + seed + '.png') });   /* the tape before a finger touches it */
    if (cv) { const at = await p.evaluate((g) => ({ x: sx((g.x + .5 + stagger(g.y)) * UI.tw), y: sy((g.y + .6) * UI.th), hold: HOLD_MS }), cv);
      await p.mouse.move(at.x, at.y); await p.mouse.down(); await sleep(at.hold + 250);
      held = await p.evaluate(() => (document.getElementById('say') || {}).textContent || ''); await p.mouse.up(); await sleep(400); }
    log('HELD', JSON.stringify(held));
    if (cv && taped && taped.length === r.good.length && r.right && /^Cover here\. Their shots at you are \d+ points worse/.test(held || '')) {
      await p.screenshot({ path: path.join(OUT, 'the_shooters_cover_seed' + seed + '.png') });
      ok = !errs.length; errsAll = errs; await d.close(); break;
    }
    errsAll = errsAll.concat(errs); await d.close();
  }
  log('COVER', ok ? 'HOLDS' : 'BROKEN', 'ERRS', JSON.stringify(errsAll));
  process.exit(ok ? 0 : 1);
})().catch(e => { console.error(e); process.exit(1); });
