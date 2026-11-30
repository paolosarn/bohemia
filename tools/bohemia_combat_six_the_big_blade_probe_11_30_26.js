#!/usr/bin/env node
/* THE BIG BLADE'S TWO MOVES, PROBED (COMBAT SIX 11/30, VAMILY rule 499, Paolo's note 8: 'the great sword can hit 3 enemies that are surrounding me, or
   it can hit 2 tiles, one in front of me and one the tile behind it'). The fight's own page, the Lone Wolf alone with a greatsword, four thugs set east,
   south-east, north-east of him and one behind the east man: arms SWING then SPLIT (sweepTap), reads the tiles each lights and who it strikes, and
   photographs his turn, each move armed, and each on the man east of him (the blow waiting on its tiles).
   node tools/bohemia_combat_six_the_big_blade_probe_11_30_26.js <outdir> */
'use strict';
const path = require('path'), fs = require('fs'); const ROOT = path.resolve(__dirname, '..');
const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const sleep = (ms) => new Promise(r => setTimeout(r, ms)); const OUT = process.argv[2];
const T00 = Date.now(); console.log = function () { fs.writeSync(1, ((Date.now() - T00) / 1000).toFixed(1) + 's ' + [].join.call(arguments, ' ') + '\n'); };
setTimeout(() => { console.log('DEADLINE'); process.exit(3); }, 200000);
(async () => {
  const fo = { seed: 11, kind: 'suburb', night: false, deploy: false, formation: null, company: [{ gear: { main: 'greatsword' } }], cap: 1, band: ['brigand_thug', 'brigand_thug', 'brigand_thug', 'brigand_thug'], party: { band: ['brigand_thug', 'brigand_thug', 'brigand_thug', 'brigand_thug'], count: 4, rolled: true } };
  const d = await D.open({ file: 'BOHEMIA_FIGHT.html', bare: true, profile: 'phone_portrait', arm: 'window.FIGHT_OPTS=' + JSON.stringify(fo) + ';' });
  const p = d.page, errs = []; p.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  for (let i = 0; i < 120; i++) { if (await p.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!UI.board && !!UI.t0).catch(() => false)) break; await sleep(300); }
  for (let i = 0; i < 80; i++) { if (await p.evaluate(() => { const u = FIGHT.current(); return !!u && crewControlled(u) && !UI.anim.length; })) break; await sleep(250); }
  for (let i = 0; i < 40; i++) { if (await p.evaluate(() => UI.turnKey === turnKeyOf(FIGHT.current()))) break; await sleep(150); }   /* COMBAT SEVEN 11/30: the page has opened his turn (it clears an armed sweep when it does) */
  const setup = await p.evaluate(() => { const S = FIGHT.S, u = FIGHT.current(), them = S.units.filter(v => v.side === 'them' && FIGHT.onField(v));
    const free = (x, y) => x >= 0 && y >= 0 && x < S.w && y < S.h && FIGHT._t.passable(x, y) && !S.units.some(o => FIGHT.onField(o) && o.x === x && o.y === y);
    /* three around him (east, south-east, north-east) and one behind the east man (the line) */
    const want = [[1, 0], [1, 1], [1, -1], [2, 0]]; const placed = [];
    want.forEach((d, i) => { const t = them[i]; if (!t) return; const x = u.x + d[0], y = u.y + d[1]; if (free(x, y) || (t.x === x && t.y === y)) { t.x = x; t.y = y; placed.push([t.name, x, y]); } });
    UI.zoom = UI.near * .72; const aim = aimAt(u.x, u.y); UI.cx = aim[0]; UI.cy = aim[1]; clampCam(); UI.pinched = true; hud();   /* COMBAT SEVEN 11/30: the camera on his man, held (centerOn never existed) */
    return { me: [u.name, u.x, u.y, u.weapon && u.weapon.id, u.weapon && u.weapon.skills.map(s => s.name)], placed, sweeps: FIGHT.sweepSkills(u.weapon).map(s => s.name) }; });
  console.log('SETUP', JSON.stringify(setup));
  await sleep(800); await p.screenshot({ path: path.join(OUT, '1_his_turn.png') });
  const legs = {};
  for (const name of ['Swing', 'Split']) {
    await p.evaluate((n) => sweepTap(n), name); await sleep(700);
    await p.screenshot({ path: path.join(OUT, '2_' + name.toLowerCase() + '_armed.png') });
    const r = await p.evaluate((n) => { const u = FIGHT.current(), sk = FIGHT.sweepSkill(u.weapon, n), S = FIGHT.S;
      const east = S.units.filter(v => v.side === 'them' && v.x === u.x + 1 && v.y === u.y)[0];
      const tiles = east ? FIGHT.shapeTiles(u, east, sk) : [], struck = east ? FIGHT.shapeFoes(u, east, sk).map(v => [v.name, v.x, v.y]) : [];
      const btn = [...document.querySelectorAll('button')].filter(b => b.offsetParent && /^(SWING|SPLIT)/i.test((b.textContent || '').trim())).map(b => b.textContent.trim());
      return { armed: UI.sweep, say: (document.getElementById('say') || {}).textContent, tiles: tiles.map(q => [q.x - u.x, q.y - u.y]), struck, btn, target: east ? [east.x, east.y] : null }; }, name);
    legs[name] = r; console.log(name.toUpperCase(), JSON.stringify(r));
    /* he taps the man east of him: the blow waits on its tiles (the pending target), nothing struck yet */
    await p.evaluate(() => { const u = FIGHT.current(), S = FIGHT.S, t = S.units.filter(v => v.side === 'them' && v.x === u.x + 1 && v.y === u.y)[0]; if (t) { UI.pend = { target: t, sweep: UI.sweep }; hud(); } });
    await sleep(700); await p.screenshot({ path: path.join(OUT, '3_' + name.toLowerCase() + '_on_him.png') });
    await p.evaluate(() => { UI.pend = null; UI.sweep = null; hud(); });
  }
  console.log('ERRS', JSON.stringify(errs)); await d.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
