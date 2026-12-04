#!/usr/bin/env node
/* EVERY SHIELD WALLS, ON THE PAGE (COMBAT 9, VAMILY rule 499(j) and (h); Paolo 11/30 note 11: 'I can just have him right behind my
   other guy'). The fight's own page on an upright phone, the suburb's board, by hand: his strong man (level 6, the longsword, scale
   armour, a mail-backed helmet) on the edge farthest from them, the new man (level 1, a club and a sedan car door, Battle Brothers'
   Wooden Shield) on the edge tile behind him, three thugs (each a pistol in the bag, rule 489). The new man's turn: his SHIELD WALL
   square is tapped twice, as a thumb would (the first tap says what it does, the second locks it); the strong man swings at whoever is
   beside him, the new man's attackers first. Theirs run on the page's own brain. ours.every_shield_walls off and on, the same seed:
   off, the new man has no square and stands. Counted: their shots and blows on the new man, his downs, the fight's end.
     node tools/bohemia_combat_nine_every_shield_walls_probe_12_4_26.js <seeds, e.g. 41,42,43> [SHOTS=dir]   (about 25 s a fight)
   SHOTS: the new man's turn with the row off (no square), the skills row with the square, the line after the first tap, the board after the lock (the first seed, arm on). */
'use strict';
const path = require('path'), fs = require('fs'); const ROOT = path.resolve(__dirname, '..');
const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const SEEDS = (process.argv[2] || '41,42,43').split(',').map(Number), SHOTS = process.env.SHOTS || null;
const T00 = Date.now(), log = function () { fs.writeSync(1, ((Date.now() - T00) / 1000).toFixed(1) + 's ' + [].join.call(arguments, ' ') + '\n'); };
setTimeout(() => { log('DEADLINE'); process.exit(3); }, 570000);
(async () => {
  const blank = () => ({ fights: 0, newDown: 0, shotsOnNew: 0, shotHits: 0, blowsOnNew: 0, walls: 0, won: 0, squareSeen: 0 });
  const tot = { off: blank(), on: blank() };
  let shot = false, shotOff = false;
  for (const seed of SEEDS) for (const arm of ['off', 'on']) {
    const band = ['brigand_thug', 'brigand_thug', 'brigand_thug'];
    const fo = { seed, kind: 'suburb', night: false, deploy: false, formation: null, speed: 4,
      company: [{ gear: { main: 'longsword', body: 'scale_armor', head: 'kettle_hat_with_mail' }, level: 6 }, { gear: { main: 'wooden_stick', off: 'wooden_shield' }, level: 1 }], cap: 2, band, party: { band } };
    const d = await D.open({ file: 'BOHEMIA_FIGHT.html', bare: true, profile: 'phone_portrait', arm: 'window.FIGHT_OPTS=' + JSON.stringify(fo) + ';' });
    const p = d.page, errs = []; p.on('pageerror', e => errs.push(String(e.message).slice(0, 120)));
    for (let i = 0; i < 120; i++) { if (await p.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!UI.board && !!UI.t0).catch(() => false)) break; await sleep(300); }
    const placed = await p.evaluate((on) => {
      DB.ours.every_shield_walls.value.on = on;
      const S = FIGHT.S, me = S.units.filter(v => v.side === 'you'), A = me[0], B = me[1], them = S.units.filter(v => v.side === 'them');
      const left = them.reduce((m, e) => m + e.x, 0) / them.length > S.w / 2, ex = left ? 0 : S.w - 1, ax = left ? 1 : S.w - 2;
      const free = (x, y) => x >= 0 && y >= 0 && x < S.w && y < S.h && FIGHT._t.passable(x, y) && !S.units.some(o => o !== A && o !== B && FIGHT.onField(o) && o.x === x && o.y === y);
      const ys = []; for (let y = 1; y < S.h - 1; y++) ys.push(y); ys.sort((a, b) => Math.abs(a - A.y) - Math.abs(b - A.y));
      for (const y of ys) {
        if (!free(ax, y) || !free(ex, y) || FIGHT.level(ax, y) !== FIGHT.level(ex, y)) continue;
        A.x = ax; A.y = y; B.x = ex; B.y = y; if (typeof hud === 'function') hud(); return { A: [ax, y], B: [ex, y] };
      }
      return null; }, arm === 'on');
    if (!placed) { log(arm, 'seed', seed, 'NO EDGE TILE'); await d.close(); continue; }
    let over = false, walls = 0, seenSquare = false;
    for (let k = 0; k < 500 && !over; k++) {
      const st = await p.evaluate(() => {
        const S = FIGHT.S; if (S.over) return { over: true };
        const u = FIGHT.current(); if (!u || !crewControlled(u) || UI.anim.length) return { wait: true };
        const me = S.units.filter(v => v.side === 'you'), B = me[1];
        if (typeof hud === 'function') hud();
        const sq = document.querySelector('#skills button[data-skill="shieldwall"]'), rc = sq ? sq.getBoundingClientRect() : null;
        const vis = !!rc && rc.width > 0 && rc.height > 0 && rc.top >= 0 && rc.bottom <= innerHeight;
        return { isB: u === B, square: !!sq && vis, can: !!sq && vis && !sq.disabled, title: sq ? sq.title : null, round: S.round, rc: rc ? [Math.round(rc.left), Math.round(rc.top), Math.round(rc.width)] : null };
      }).catch(() => ({ wait: true }));
      if (st.over) { over = true; break; }
      if (st.wait) { await sleep(150); continue; }
      if (st.isB) {
        if (st.square) seenSquare = true;
        if (SHOTS && arm === 'off' && !shotOff) { fs.mkdirSync(SHOTS, { recursive: true }); await sleep(300); await p.screenshot({ path: path.join(SHOTS, 'wall_0_before_no_square.png') }); shotOff = true; }
        if (st.can) {
          const first = SHOTS && !shot && arm === 'on';
          if (first) { fs.mkdirSync(SHOTS, { recursive: true }); await sleep(300); await p.screenshot({ path: path.join(SHOTS, 'wall_1_the_square.png') }); }
          await p.click('#skills button[data-skill="shieldwall"]', { timeout: 4000 }).catch(e => log('first tap missed', String(e.message).slice(0, 80)));
          if (first) { await sleep(250); await p.screenshot({ path: path.join(SHOTS, 'wall_2_first_tap_says.png') }); }
          await p.click('#skills button[data-skill="shieldwall"]', { timeout: 4000 }).catch(e => log('second tap missed', String(e.message).slice(0, 80)));
          const ok = await p.evaluate(() => { const S = FIGHT.S, B = S.units.filter(v => v.side === 'you')[1]; return !!B.walled; });
          if (ok) walls++;
          if (first) { await sleep(450); await p.screenshot({ path: path.join(SHOTS, 'wall_3_locked.png') }); shot = true; }
        }
        await p.evaluate(() => { const u = FIGHT.current(); if (u && crewControlled(u) && !FIGHT.S.over) { FIGHT.endTurn(u); take(); } }).catch(() => {});
        continue;
      }
      over = await p.evaluate(() => {
        const S = FIGHT.S, u = FIGHT.current(), me = S.units.filter(v => v.side === 'you'), B = me[1];
        const adj = S.units.filter(e => e.side === 'them' && FIGHT.onField(e) && FIGHT.canStrike(u, e));
        if (!adj.length) { FIGHT.endTurn(u); take(); return S.over; }
        const nearB = adj.filter(e => FIGHT.onField(B) && Math.max(Math.abs(e.x - B.x), Math.abs(e.y - B.y)) === 1);
        FIGHT.strike(u, (nearB.length ? nearB : adj).sort((a, b) => a.hp - b.hp)[0]); take(); return S.over; }).catch(() => false);
      if (!over) await sleep(120);
    }
    const r = await p.evaluate(() => { const S = FIGHT.S, me = S.units.filter(v => v.side === 'you'), B = me[1];
            const on = S.log.filter(e => e.t === 'attack' && e.to === B.id && !e.free);
      const shots = on.filter(e => e.shot);   /* the event's own mark: the arm that struck was a gun */
      return { over: S.over, result: S.result, rounds: S.round, newDown: !!(B.down || B.dead), shots: shots.length, shotHits: shots.filter(e => e.hit).length, blows: on.length - shots.length }; });
    const t = tot[arm]; t.fights++; if (r.newDown) t.newDown++; t.shotsOnNew += r.shots; t.shotHits += r.shotHits; t.blowsOnNew += r.blows; t.walls += walls; if (r.result === 'won') t.won++; if (seenSquare) t.squareSeen++;
    log(arm, 'seed', seed, JSON.stringify(placed), 'walls', walls, 'square', seenSquare, JSON.stringify(r), errs.length ? 'ERRS ' + JSON.stringify(errs.slice(0, 2)) : '');
    await d.close();
  }
  log('TOTAL', JSON.stringify(tot));
  process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
