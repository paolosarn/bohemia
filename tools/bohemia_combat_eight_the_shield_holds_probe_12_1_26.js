#!/usr/bin/env node
/* THE SHIELD HOLDS, ON THE PAGE (COMBAT 8, VAMILY rule 499(j); Paolo 11/30 note 11: 'I can just have him right behind my other guy. And
   anyone trying to attack my weak guy, my strong ass guy will kill'). The fight's own page on an upright phone, the board the suburb deals,
   at 4x: his strong man (level 6, the longsword, scale armour, a mail-backed helmet) against the map's edge farthest from them, the new man
   (level 1, a club) on the edge tile behind him, three thugs. The same seed is fought with ours.the_shield_holds off and on: his two are
   played the way he plays them (the strong man swings at whoever is beside him, the new man's attackers first; the new man strikes back),
   theirs on the page's own brain. When two or more of theirs first stand beside his two, the page is shot (SHOTS=<dir>) and where they
   stand is written: beside the new man, beside the strong man only. Then the fight runs out.
     node tools/bohemia_combat_eight_the_shield_holds_probe_12_1_26.js <seeds, e.g. 41,42,43> [SHOTS=dir]   (about 25 s a fight) */
'use strict';
const path = require('path'), fs = require('fs'); const ROOT = path.resolve(__dirname, '..');
const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const SEEDS = (process.argv[2] || '41,42,43').split(',').map(Number), SHOTS = process.env.SHOTS || null;
const T00 = Date.now(), log = function () { fs.writeSync(1, ((Date.now() - T00) / 1000).toFixed(1) + 's ' + [].join.call(arguments, ' ') + '\n'); };
setTimeout(() => { log('DEADLINE'); process.exit(3); }, 570000);
(async () => {
  const tot = { off: { fights: 0, newDown: 0, meleeOnNew: 0, won: 0, besideNew: 0, besideStrongOnly: 0 }, on: { fights: 0, newDown: 0, meleeOnNew: 0, won: 0, besideNew: 0, besideStrongOnly: 0 } };
  for (const seed of SEEDS) for (const arm of ['off', 'on']) {
    const band = ['brigand_thug', 'brigand_thug', 'brigand_thug'];
    const fo = { seed, kind: 'suburb', night: false, deploy: false, formation: null, speed: 4,
      company: [{ gear: { main: 'longsword', body: 'scale_armor', head: 'kettle_hat_with_mail' }, level: 6 }, { gear: { main: 'wooden_stick' }, level: 1 }], cap: 2, band, party: { band } };
    const d = await D.open({ file: 'BOHEMIA_FIGHT.html', bare: true, profile: 'phone_portrait', arm: 'window.FIGHT_OPTS=' + JSON.stringify(fo) + ';' });
    const p = d.page, errs = []; p.on('pageerror', e => errs.push(String(e.message).slice(0, 120)));
    for (let i = 0; i < 120; i++) { if (await p.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!UI.board && !!UI.t0).catch(() => false)) break; await sleep(300); }
    const placed = await p.evaluate((on) => {
      DB.ours.the_shield_holds.value.on = on;
      const S = FIGHT.S, me = S.units.filter(v => v.side === 'you'), A = me[0], B = me[1], them = S.units.filter(v => v.side === 'them');
      const left = them.reduce((m, e) => m + e.x, 0) / them.length > S.w / 2, ex = left ? 0 : S.w - 1, ax = left ? 1 : S.w - 2;
      const free = (x, y) => x >= 0 && y >= 0 && x < S.w && y < S.h && FIGHT._t.passable(x, y) && !S.units.some(o => o !== A && o !== B && FIGHT.onField(o) && o.x === x && o.y === y);
      const ys = []; for (let y = 1; y < S.h - 1; y++) ys.push(y); ys.sort((a, b) => Math.abs(a - A.y) - Math.abs(b - A.y));
      for (const y of ys) {
        if (!free(ax, y) || !free(ex, y) || FIGHT.level(ax, y) !== FIGHT.level(ex, y)) continue;
        /* every tile beside the new man is open ground on his level, so the board is the edge and not a wall */
        const open = [[ex, y - 1], [ex, y + 1], [ax, y - 1], [ax, y + 1]].every(q => free(q[0], q[1]) && FIGHT.level(q[0], q[1]) === FIGHT.level(ex, y));
        if (!open) continue;
        A.x = ax; A.y = y; B.x = ex; B.y = y; return { A: [ax, y], B: [ex, y] };
      }
      return null; }, arm === 'on');
    if (!placed) { log(arm, 'seed', seed, 'NO EDGE TILE'); await d.close(); continue; }
    let over = false, seen = null;
    for (let k = 0; k < 400 && !over; k++) {
      over = await p.evaluate(() => {
        const S = FIGHT.S; if (S.over) return true;
        const u = FIGHT.current(); if (!u || !crewControlled(u) || UI.anim.length) return false;
        const me = S.units.filter(v => v.side === 'you'), A = me[0], B = me[1];
        const adj = S.units.filter(e => e.side === 'them' && FIGHT.onField(e) && FIGHT.canStrike(u, e));
        if (!adj.length) { FIGHT.endTurn(u); take(); return S.over; }
        const nearB = adj.filter(e => FIGHT.onField(B) && Math.max(Math.abs(e.x - B.x), Math.abs(e.y - B.y)) === 1);
        const t = (u === A && nearB.length ? nearB : adj).sort((a, b) => a.hp - b.hp)[0];
        FIGHT.strike(u, t); take(); return S.over; }).catch(() => false);
      if (!seen && !over) {
        const at = await p.evaluate(() => { const S = FIGHT.S, me = S.units.filter(v => v.side === 'you'), A = me[0], B = me[1];
          const near = (a, b) => Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y)) === 1;
          const them = S.units.filter(e => e.side === 'them' && FIGHT.onField(e) && e.morale !== 'Fleeing' && (near(e, A) || near(e, B)));
          return { n: them.length, besideNew: them.filter(e => near(e, B)).length, besideStrongOnly: them.filter(e => near(e, A) && !near(e, B)).length, round: S.round, mine: !!FIGHT.current() && FIGHT.current().side === 'you' && !UI.anim.length }; }).catch(() => ({ n: 0 }));
        if (at.n >= 2 && at.mine) {
          seen = at;
          if (SHOTS) { fs.mkdirSync(SHOTS, { recursive: true }); await sleep(300); await p.screenshot({ path: path.join(SHOTS, 'shield_' + arm + '_' + seed + '.png') }); }
        }
      }
      if (!over) await sleep(200);
    }
    const r = await p.evaluate(() => { const S = FIGHT.S, me = S.units.filter(v => v.side === 'you'), A = me[0], B = me[1];
      const near = (a, b) => Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y)) === 1;
      return { over: S.over, result: S.result, rounds: S.round, newDown: !!(B.down || B.dead), meleeOnNew: S.log.filter(e => e.t === 'attack' && e.to === B.id && !e.free && e.near !== false).length }; });
    const t = tot[arm]; t.fights++; if (r.newDown) t.newDown++; t.meleeOnNew += r.meleeOnNew; if (r.result === 'won') t.won++;
    if (seen) { t.besideNew += seen.besideNew; t.besideStrongOnly += seen.besideStrongOnly; }
    log(arm, 'seed', seed, JSON.stringify(placed), 'arrival', JSON.stringify(seen), JSON.stringify(r), errs.length ? 'ERRS ' + JSON.stringify(errs.slice(0, 2)) : '');
    await d.close();
  }
  log('TOTAL', JSON.stringify(tot));
  process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
