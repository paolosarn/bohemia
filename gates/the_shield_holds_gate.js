#!/usr/bin/env node
/* THE SHIELD HOLDS (COMBAT 8, VAMILY rule 499(j) and (h); Paolo 11/30 note 11: 'I can just have him right behind my other guy. And
   anyone trying to attack my weak guy, my strong ass guy will kill'). Battle Brothers' own enemy brain (ai_engage_melee, read in the
   Legends mod's full copy): a tile it would fight from pays for every man of the other side whose zone of control covers it
   (tileScore -= zocs x EngageMultipleOpponentsPenalty) and two or more cut the engage again ((1 / mult) ^ zocs). Ours: ringsPast in
   slices/BOHEMIA_FIGHT.html (__THE_SHIELD_HOLDS__), numbers ours.the_shield_holds. Headless, on the fight's own rules, the same seeds
   with the row on and off:
     H1 THE ROW IS DATA: on, extra_ring_steps, walk_keep_per_extra_ring in ours.json; the page names no number of its own
     H2 IN THE OPEN THEY PAY FOR TWO RINGS: his new man (a club, so he holds a ring) right behind the strong man: the blows on the new
        man from a tile beside both men at most half of what they are with the row off
     H3 AT THE EDGE THE SHIELD HOLDS: the new man against the map's edge behind the strong man (every tile beside him is beside the
        strong man too): he goes down less often, takes fewer blows in melee, and no fewer fights are won
     H4 HIS AUTO KEEPS ITS BRAIN: a man of his side pays nothing (ringsPast 0 for side 'you'); a pistol man holds no ring (rule 103)
     H5 nothing threw
   node gates/the_shield_holds_gate.js [--plant]   (--plant: the row off in the 'on' arm too; H2 and H3 must go red) */
'use strict';
const fs = require('fs'), path = require('path');
const { engine } = require(path.join(__dirname, '..', 'tools', 'bohemia_fight_headless.js'));
const ROOT = path.join(__dirname, '..'), PLANT = process.argv.includes('--plant');
let pass = 0, fail = 0;
const leg = (ok, name, detail) => { console.log('  ' + (ok ? 'ok  ' : 'FAIL') + ' ' + name + '  [' + detail + ']'); ok ? pass++ : fail++; };
const errors = [];
const D = {};
const ctx = engine({ patch: r => r.replace('function ringsPast(u, x, y) {', 'DBG.ringsPast = ringsPast; DBG.zocOn = zocOn; function ringsPast(u, x, y) {'), extra: { DBG: D } });
const F = ctx.FIGHT, row = ctx.DB.ours.the_shield_holds;

/* H1 */
{
  const v = row && row.value, src = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_FIGHT.html'), 'utf8');
  const a = src.indexOf('__THE_SHIELD_HOLDS__'), block = src.slice(a, src.indexOf('let ZOC = null;', a));
  const ok = !!v && v.on === true && v.extra_ring_steps > 0 && v.walk_keep_per_extra_ring > 0 && v.walk_keep_per_extra_ring < 1 && /R\('ours\.the_shield_holds'\)/.test(block) && !/\b0\.\d+\b/.test(block.replace(/\/\*[\s\S]*?\*\//g, ''));
  leg(ok, '*** H1 THE ROW IS DATA ***: ours.the_shield_holds on, its two numbers, the page names none', JSON.stringify(v));
}

const d = (p, q) => Math.max(Math.abs(p.x - q.x), Math.abs(p.y - q.y));
/* one arm: N fights, the strong man swings at whoever is beside him (the new man's attackers first), the new man holds */
function arm(N, how, on) {
  row.value.on = on;
  /* GUNS ONE 12/15 (VAMILY rule 663): the thugs carry pistols in their waistbands, and since A SHOT IS FELT a round past the new man (who
     never acts here, twelve rounds at the edge) shakes his nerve, so he breaks and goes down in both arms and the ring's own work in melee
     cannot show. This gate measures the ring; the gunfire rules are held off in its arms (measured 12/15: over 60 AUTO fights of this
     company against three thugs, his side wins 49 with them on, 45 off) */
  const SFR = ctx.DB.ours.a_shot_is_felt; if (SFR) SFR.value.on = false;
  const t = { down: 0, won: 0, melee: 0, fromBoth: 0, shots: 0 };
  for (let i = 0; i < N; i++) {
    ctx.setSeed(300 + i);
    F.setup({ auto: true, formation: null, seed: 300 + i, kind: 'suburb', night: false, deploy: false, flat: true,
      company: [{ gear: { main: 'longsword', body: 'scale_armor', head: 'kettle_hat_with_mail' }, level: 6 }, { gear: { main: 'wooden_stick' }, level: 1 }], cap: 2,
      band: Array(3).fill('brigand_thug'), party: { band: Array(3).fill('brigand_thug') } });
    const S = F.S, me = S.units.filter(v => v.side === 'you'), A = me[0], B = me[1];
    if (how === 'edge') { A.x = 1; B.x = 0; B.y = A.y; }
    let g = 0;
    try {
      while (!S.over && g < 4000 && S.round <= 12) { const u = F.current(); if (!u) break;
        if (u === B || !F.onField(u)) { F.endTurn(u); g++; continue; }
        if (u === A) { let acted = true; while (acted && !S.over && F.current() === A) { acted = false;
            const adj = S.units.filter(e => e.side === 'them' && F.onField(e) && d(e, A) === 1 && F.canStrike(A, e));
            const nearB = adj.filter(e => d(e, B) === 1);
            const pick = (nearB.length ? nearB : adj).sort((a, b) => a.hp - b.hp)[0];
            if (pick) { const r = F.strike(A, pick); acted = !!r && F.current() === A; } }
          if (!S.over && F.current() === A) F.endTurn(A); g++; continue; }
        const L0 = S.log.length; F.aiStep(u); g++;
        S.log.slice(L0).forEach(e => { if (e.t !== 'attack' || e.id !== u.id || e.free || e.to !== B.id) return;
          if (d(u, B) > 1) t.shots++; else { t.melee++; if (F.onField(A) && d(u, A) === 1) t.fromBoth++; } });
      }
    } catch (e) { errors.push(how + ' ' + i + ': ' + e.message); }
    if (S.result === 'won') t.won++; if (B.down || B.dead) t.down++;
  }
  row.value.on = true; if (SFR) SFR.value.on = true;
  return t;
}
const N = 16;
/* H2 */
{
  const off = arm(N, 'open', false), on = arm(N, 'open', !PLANT);
  leg(on.fromBoth * 2 <= off.fromBoth && off.fromBoth > 0, '*** H2 IN THE OPEN THEY PAY FOR TWO RINGS ***: blows on the new man from a tile beside both men, row on at most half of off',
    'off ' + JSON.stringify(off) + ' on ' + JSON.stringify(on));
}
/* H3 */
{
  const off = arm(N, 'edge', false), on = arm(N, 'edge', !PLANT);
  leg(on.down < off.down && on.melee < off.melee && on.won >= off.won, '*** H3 AT THE EDGE THE SHIELD HOLDS ***: the new man down less, fewer blows on him in melee, no fewer fights won',
    'off ' + JSON.stringify(off) + ' on ' + JSON.stringify(on));
}
/* H4 */
{
  ctx.setSeed(5);
  F.setup({ auto: true, formation: null, seed: 5, kind: 'suburb', night: false, deploy: false, flat: true,
    company: [{ gear: { main: 'longsword' }, level: 6 }, { gear: { main: 'wooden_stick' }, level: 1 }, { gear: { main: 'knife' }, level: 1 }], cap: 3,
    band: ['brigand_thug', 'brigand_thug'], party: { band: ['brigand_thug', 'brigand_thug'] } });
  const S = F.S, me = S.units.filter(v => v.side === 'you'), them = S.units.filter(v => v.side === 'them');
  const A = me[0], B = me[1], P = me[2], e = them[0], f = them[1];
  A.x = 5; A.y = 7; B.x = 4; B.y = 7; P.x = 4; P.y = 9; f.x = 6; f.y = 7;
  const both = D.ringsPast(e, 4, 6), one = D.ringsPast(e, 6, 6), pistol = D.ringsPast(e, 3, 8), ours = D.ringsPast(A, 6, 6);
  /* (4,6) is beside A and B: one ring past the first; (6,6) beside A only; (3,8) beside B and the pistol man P: P holds no ring;
     A (his) beside the thug f: nothing */
  leg(both === 1 && one === 0 && pistol === 0 && ours === 0, '*** H4 HIS AUTO KEEPS ITS BRAIN, A PISTOL HOLDS NO RING ***', JSON.stringify({ both, one, pistol, ours }));
}
leg(!errors.length, 'H5 nothing threw', errors.slice(0, 3).join(' | '));
console.log('=== THE SHIELD HOLDS: ' + pass + ' passed, ' + fail + ' failed ===' + (PLANT ? ' (planted)' : ''));
process.exit(fail ? 1 : 0);
