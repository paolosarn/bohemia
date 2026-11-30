#!/usr/bin/env node
/* THE DOG ON HIS BELT, PROBED ON THE FIGHT'S OWN PAGE (COMBAT SEVEN 11/30, VAMILY rule 499(f); Paolo 11/30, note 5: 'I usually release
   him when all the enemies are surrounding me from all angles. And then I kill 1 or 2... they will auto aggro to hit me, not my dog').
   The Lone Wolf alone with his longsword and the guard dog on his belt (records/target/bb/hounds.json), three thugs set around him: reads
   his LET GO square, taps it (the free tiles light), taps the free tile beside the most of them, then lets the turns run on the page's
   own loop and reads who the dog bit and who they swung at. Photographs: his turn with the square, the tiles lit, the dog out, the
   dog's bite.
     node tools/bohemia_combat_seven_the_dog_probe_11_30_26.js <outdir>     (prints DOG ... and exits 0 when every leg holds) */
'use strict';
const path = require('path'), fs = require('fs'); const ROOT = path.resolve(__dirname, '..');
const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const sleep = (ms) => new Promise(r => setTimeout(r, ms)); const OUT = process.argv[2] || path.join(ROOT, 'records/target/combat7');
fs.mkdirSync(OUT, { recursive: true });
const T00 = Date.now(), log = function () { fs.writeSync(1, ((Date.now() - T00) / 1000).toFixed(1) + 's ' + [].join.call(arguments, ' ') + '\n'); };
setTimeout(() => { log('DEADLINE'); process.exit(3); }, 200000);
(async () => {
  const fo = { seed: 11, kind: 'suburb', night: false, deploy: false, formation: null, company: [{ gear: { main: 'longsword', belt: 'guard_dog' } }], cap: 1,
    band: ['brigand_thug', 'brigand_thug', 'brigand_thug'], party: { band: ['brigand_thug', 'brigand_thug', 'brigand_thug'] } };
  const d = await D.open({ file: 'BOHEMIA_FIGHT.html', bare: true, profile: 'phone_portrait', arm: 'window.FIGHT_OPTS=' + JSON.stringify(fo) + ';' });
  const p = d.page, errs = []; p.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  for (let i = 0; i < 120; i++) { if (await p.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!UI.board && !!UI.t0).catch(() => false)) break; await sleep(300); }
  for (let i = 0; i < 80; i++) { if (await p.evaluate(() => { const u = FIGHT.current(); return !!u && crewControlled(u) && !UI.anim.length; })) break; await sleep(250); }
  /* three of theirs around him: east, north-east, north (he is ringed, the way he lets it go; the dog lands in the front row, seen) */
  const setup = await p.evaluate(() => { const S = FIGHT.S, u = FIGHT.current(), them = S.units.filter(v => v.side === 'them' && FIGHT.onField(v));
    const free = (x, y) => x >= 0 && y >= 0 && x < S.w && y < S.h && FIGHT._t.passable(x, y) && !S.units.some(o => FIGHT.onField(o) && o.x === x && o.y === y);
    const placed = []; [[1, 0], [1, -1], [0, -1]].forEach((dd, i) => { const t = them[i]; if (!t) return; const x = u.x + dd[0], y = u.y + dd[1]; if (free(x, y)) { t.x = x; t.y = y; placed.push([t.name, x, y]); } });
    UI.zoom = UI.near * .72; const aim = aimAt(u.x, u.y); UI.cx = aim[0]; UI.cy = aim[1]; clampCam(); UI.pinched = true; hud();   /* the camera on his man, held (a pinch's own hold, rule 288(c)) */
    const sq = [...document.querySelectorAll('#skills button')].filter(b => b.dataset.skill === 'unleash').map(b => ({ title: b.title, ap: (b.querySelector('b') || {}).textContent, on: !b.disabled }));
    return { me: [u.name, u.x, u.y, u.weapon && u.weapon.id, u.belt && u.belt.id], placed, square: sq }; });
  log('SETUP', JSON.stringify(setup));
  await sleep(900); await p.screenshot({ path: path.join(OUT, '1_his_turn_let_go_square.png') });
  /* the square: one tap lights the free tiles beside him */
  const armed = await p.evaluate(() => { skillTap('unleash'); hud(); const u = FIGHT.current(); return { mode: UI.skillMode, tiles: FIGHT.skillTargets(u, 'unleash').map(q => [q.x - u.x, q.y - u.y]), say: (document.getElementById('say') || {}).textContent }; });
  log('ARMED', JSON.stringify(armed));
  await sleep(700); await p.screenshot({ path: path.join(OUT, '2_free_tiles_lit.png') });
  /* the tile beside the most of them: the tap on the glass where it is drawn */
  const pick = await p.evaluate(() => { const u = FIGHT.current(), S = FIGHT.S, them = S.units.filter(v => v.side === 'them' && FIGHT.onField(v));
    const best = FIGHT.skillTargets(u, 'unleash').map(q => ({ q, n: them.filter(t => Math.max(Math.abs(t.x - q.x), Math.abs(t.y - q.y)) === 1).length })).sort((a, b) => b.n - a.n || b.q.y - a.q.y)[0];
    return best ? { x: best.q.x, y: best.q.y, n: best.n, px: sx((best.q.x + .5 + stagger(best.q.y)) * UI.tw), py: sy((best.q.y + .6) * UI.th) } : null; });
  log('PICK', JSON.stringify(pick));
  if (pick) await p.mouse.click(pick.px, pick.py);
  await sleep(900);
  const out = await p.evaluate(() => { const S = FIGHT.S, u = S.units.filter(v => v.side === 'you' && v.main)[0], dog = S.units.filter(v => v.dog)[0];
    const at = S.order.indexOf(dog ? dog.id : '-'), here = S.order.indexOf(u.id);
    return { dog: dog ? { name: dog.name, kind: dog.kind, arche: dog.arche, x: dog.x, y: dog.y, hp: dog.hp, look: dog.look, beast: dog.beast } : null, next: at === here + 1,
      apLeft: u.ap, fat: Math.round(u.fat), square: [...document.querySelectorAll('#skills button')].filter(b => b.dataset.skill === 'unleash').length }; });
  log('OUT', JSON.stringify(out));
  await p.screenshot({ path: path.join(OUT, '3_the_dog_out.png') });
  /* his turn ends; the dog's turn runs on the page's own loop, then theirs */
  await p.evaluate(() => { const u = FIGHT.current(); UI.pend = null; UI.skillMode = null; FIGHT.endTurn(u); take(); });
  let shot = false;
  for (let i = 0; i < 60; i++) {
    await sleep(250);
    const st = await p.evaluate(() => { const S = FIGHT.S, dog = S.units.filter(v => v.dog)[0]; return { bit: S.log.some(e => e.t === 'attack' && dog && e.id === dog.id), cur: (FIGHT.current() || {}).id, over: S.over, anim: UI.anim.length }; });
    if (st.bit && !shot) { await sleep(350); await p.screenshot({ path: path.join(OUT, '4_the_dog_bites.png') }); shot = true; }
    if (st.cur === 'c0' && !st.anim) break;
    if (st.over) break;
  }
  const res = await p.evaluate(() => { const S = FIGHT.S, dog = S.units.filter(v => v.dog)[0];
    const bites = S.log.filter(e => e.t === 'attack' && dog && e.id === dog.id).map(e => e.to), onDog = S.log.filter(e => e.t === 'attack' && dog && e.to === dog.id).length;
    const onHim = S.log.filter(e => e.t === 'attack' && e.to === 'c0').length;
    return { bites, onDog, onHim, dogHp: dog ? dog.hp : null, dogTurn: S.log.some(e => e.t === 'turn' && dog && e.id === dog.id), over: S.over, crewInHome: (homeMessage('won').crew || []).length, dogs: homeMessage('won').dogs }; });
  log('AFTER', JSON.stringify(res));
  const ok = setup.square.length === 1 && setup.square[0].on && armed.tiles.length > 0 && out.dog && out.next && out.dog.arche === 'rusher' && res.dogTurn && res.bites.length > 0 && res.onDog === 0 && res.crewInHome === 1 && res.dogs.length === 1 && !errs.length;
  log('DOG', ok ? 'HOLDS' : 'BROKEN', 'ERRS', JSON.stringify(errs));
  await d.close(); process.exit(ok ? 0 : 1);
})().catch(e => { console.error(e); process.exit(1); });
