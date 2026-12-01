#!/usr/bin/env node
/* SHIELD THE NEW MAN, IN A REAL FIGHT (COMBAT SEVEN, VAMILY rule 499(j); Paolo 11/30 note 11: 'I can just have him right behind my other guy.
   And anyone trying to attack my weak guy, my strong ass guy will kill'). The fight's own page on an upright phone, the board the suburb
   deals (the city's own blocks), at 4x: his strong man (level 6, the longsword, scale armour and a mail-backed helmet) and a new man (level 1,
   the company's own kit) against three thugs. His two are played the way he plays them: the strong man holds his tile and swings at whoever
   is beside him (SWING when it catches two or more, the new man's attackers first), the new man holds and strikes back at a man beside him;
   theirs on the page's own brain. Layouts: 'behind' (the new man on the tile behind the strong man, away from them) and 'apart' (three tiles
   to his side). Prints one line a fight and a total.
     node tools/bohemia_combat_seven_shield_in_a_real_fight_11_30_26.js <fights a layout> [behind,apart]   (about 20 s a fight) */
'use strict';
const path = require('path'), fs = require('fs'); const ROOT = path.resolve(__dirname, '..');
const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const N = +process.argv[2] || 6, LAYOUTS = (process.argv[3] || 'behind,apart').split(',');
const T00 = Date.now(), log = function () { fs.writeSync(1, ((Date.now() - T00) / 1000).toFixed(1) + 's ' + [].join.call(arguments, ' ') + '\n'); };
setTimeout(() => { log('DEADLINE'); process.exit(3); }, 560000);
(async () => {
  const tot = {};
  for (const how of LAYOUTS) {
    const t = tot[how] = { fights: 0, newDown: 0, onNew: 0, onStrong: 0, kills: 0, won: 0, rounds: 0, errs: 0, placed: 0 };
    for (let s = 1; s <= N; s++) {
      const band = ['brigand_thug', 'brigand_thug', 'brigand_thug'];
      const fo = { seed: 40 + s, kind: 'suburb', night: false, deploy: false, formation: null, speed: 4,
        company: [{ gear: { main: 'longsword', body: 'scale_armor', head: 'kettle_hat_with_mail' }, level: 6 }, {}], cap: 2, band, party: { band } };
      const d = await D.open({ file: 'BOHEMIA_FIGHT.html', bare: true, profile: 'phone_portrait', arm: 'window.FIGHT_OPTS=' + JSON.stringify(fo) + ';' });
      const p = d.page, errs = []; p.on('pageerror', e => errs.push(String(e.message).slice(0, 120)));
      for (let i = 0; i < 120; i++) { if (await p.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!UI.board && !!UI.t0).catch(() => false)) break; await sleep(300); }
      const placed = await p.evaluate((how) => { const S = FIGHT.S, me = S.units.filter(v => v.side === 'you'), A = me[0], B = me[1], them = S.units.filter(v => v.side === 'them');
        const away = Math.sign(A.x - them.reduce((m, e) => m + e.x, 0) / them.length) || -1;
        const free = (x, y) => x >= 0 && y >= 0 && x < S.w && y < S.h && FIGHT._t.passable(x, y) && !S.units.some(o => o !== B && FIGHT.onField(o) && o.x === x && o.y === y) && FIGHT.level(x, y) === FIGHT.level(A.x, A.y);
        const want = how === 'behind' ? [[away, 0]] : [[0, 3], [0, -3], [away, 3], [away, -3]];
        for (const w of want) { const x = A.x + w[0], y = A.y + w[1]; if (free(x, y)) { B.x = x; B.y = y; return true; } }
        return false; }, how);
      if (placed) t.placed++;
      /* his hand: the strong man holds and swings, the new man holds and strikes back; theirs play on the page's own director */
      let over = false; const SHOT = {};
      for (let k = 0; k < 400 && !over; k++) {
        over = await p.evaluate(() => {
          const S = FIGHT.S; if (S.over) return true;
          const u = FIGHT.current(); if (!u || !crewControlled(u) || UI.anim.length) return false;
          const me = S.units.filter(v => v.side === 'you'), A = me[0], B = me[1];
          const adj = S.units.filter(e => e.side === 'them' && FIGHT.onField(e) && FIGHT.canStrike(u, e));
          if (!adj.length) { FIGHT.endTurn(u); take(); return S.over; }
          const nearB = adj.filter(e => FIGHT.onField(B) && Math.max(Math.abs(e.x - B.x), Math.abs(e.y - B.y)) === 1);
          const t = (u === A && nearB.length ? nearB : adj).sort((a, b) => a.hp - b.hp)[0];
          if (u === A && FIGHT.canSweep(u, t, 'Swing') && FIGHT.shapeFoes(u, t, FIGHT.sweepSkill(u.weapon, 'Swing')).length >= 2) FIGHT.sweep(u, t, null, 'Swing');
          else FIGHT.strike(u, t);
          take(); return S.over; }).catch(() => false);
        if (!over) await sleep(250);
        /* SHOTS=<dir>: the moment itself, once a fight: a man of theirs beside the strong man strikes the new man; then the strong man drops him */
        if (process.env.SHOTS && !over) {
          const m = await p.evaluate(() => { const S = FIGHT.S, me = S.units.filter(v => v.side === 'you'), A = me[0], B = me[1];
            const near = (a, b) => Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y)) === 1;
            const hit = S.log.filter(e => e.t === 'attack' && e.to === B.id && !e.free).map(e => S.units.filter(v => v.id === e.id)[0]).filter(v => v && near(v, A))[0];
            const cut = hit ? S.log.some(e => (e.t === 'dead' || e.t === 'down') && e.id === hit.id && e.by === A.id) : false;
            return { hit: hit ? hit.id : null, cut }; }).catch(() => ({}));
          SHOT.k = SHOT.k || 0;
          if (m.hit && !SHOT.a) { SHOT.a = 1; await sleep(450); await p.screenshot({ path: path.join(process.env.SHOTS, 'shield_1_they_go_for_the_new_man_' + (40 + s) + '.png') }); }
          if (m.cut && SHOT.a && !SHOT.b) { SHOT.b = 1; await sleep(350); await p.screenshot({ path: path.join(process.env.SHOTS, 'shield_2_the_strong_man_cuts_him_down_' + (40 + s) + '.png') }); }
        }
      }
      const r = await p.evaluate(() => { const S = FIGHT.S, me = S.units.filter(v => v.side === 'you'), A = me[0], B = me[1];
        return { over: S.over, result: S.result, rounds: S.round, newDown: !!(B.down || B.dead), onNew: S.log.filter(e => e.t === 'attack' && e.to === B.id).length,
          onStrong: S.log.filter(e => e.t === 'attack' && e.to === A.id).length, kills: S.log.filter(e => (e.t === 'dead' || e.t === 'down') && e.by === A.id).length, newKit: [B.name, B.weapon && B.weapon.id, B.armB + B.armH] }; });
      t.fights++; if (r.newDown) t.newDown++; t.onNew += r.onNew; t.onStrong += r.onStrong; t.kills += r.kills; if (r.result === 'won') t.won++; t.rounds += r.rounds; t.errs += errs.length;
      log(how, 'seed', 40 + s, JSON.stringify(r), errs.length ? 'ERRS ' + JSON.stringify(errs.slice(0, 2)) : '');
      if (process.env.SHOTS && process.env.ONE) { log('SHOTS', JSON.stringify(SHOT)); await d.close(); if (SHOT.b) break; continue; }
      await d.close();
    }
    log('TOTAL', how, JSON.stringify(t));
  }
  process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
