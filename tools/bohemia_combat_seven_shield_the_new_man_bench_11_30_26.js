#!/usr/bin/env node
/* SHIELD THE NEW MAN, THE BENCH (COMBAT SEVEN 11/30, VAMILY rule 499(j); Paolo 11/30 note 11: 'I can just have him right behind my other guy.
   And anyone trying to attack my weak guy, my strong ass guy will kill'). Headless on the fight's own rules: his strong man (level 6, the
   longsword, scale armour and a mail-backed helmet) holds his tile and swings at whoever comes beside him (the new man's attackers first);
   the new man holds; theirs on their own brain, 12 rounds. Prints: blows on each, the new man's attackers' first picks from a tile beside
   both, the strong man's free swings and kills, the new man down, fights won.
     node tools/bohemia_combat_seven_shield_the_new_man_bench_11_30_26.js <fights> <thugs> behind|apart|edge|edgeapart
     KIT=1 ...   the new man in the company's own kit (else a level-one knife man with nothing on) */
const { engine } = require(require('path').join(__dirname, 'bohemia_fight_headless.js'));
const ctx = engine(); const F = ctx.FIGHT; const N = +process.argv[2] || 30, n = +process.argv[3] || 3, how = process.argv[4] || 'behind';
const t = { fights: 0, onWeak: 0, onStrong: 0, onWeakFromOutside: 0, freeByStrong: 0, freeLanded: 0, heldByStrong: 0, killsByStrong: 0, weakDown: 0, strongDown: 0, won: 0, firstPickWeak: 0, firstPicks: 0 };
for (let i = 0; i < N; i++) {
  ctx.setSeed(300 + i);
  F.setup({ auto: true, formation: null, seed: 300 + i, kind: 'suburb', night: false, deploy: false, flat: true,
    company: [{ gear: { main: 'longsword', body: 'scale_armor', head: 'kettle_hat_with_mail' }, level: 6 }, (process.env.KIT ? {} : { gear: { main: 'knife' }, level: 1 })], cap: 2,
    band: Array(n).fill('brigand_thug'), party: { band: Array(n).fill('brigand_thug') } });
  const S = F.S, me = S.units.filter(v => v.side === 'you'), A = me[0], B = me[1];
  if (how === 'apart') { B.x = A.x; B.y = A.y + 3; }
  if (how === 'edge') { A.x = 1; B.x = 0; B.y = A.y; }
  if (how === 'edgeapart') { A.x = 1; B.x = 0; B.y = A.y + 3; }
  let g = 0, firstSeen = false;
  while (!S.over && g < 4000 && S.round <= 12) { const u = F.current(); if (!u) break;
    if (u === B || !F.onField(u)) { F.endTurn(u); g++; continue; }
    if (u === A) { let acted = true; while (acted && !S.over && F.current() === A) { acted = false;
        const adj = S.units.filter(e => e.side === 'them' && F.onField(e) && Math.max(Math.abs(e.x - A.x), Math.abs(e.y - A.y)) === 1 && F.canStrike(A, e));
        const sw = F.sweepSkills(A.weapon).filter(k => k.name === 'Swing')[0];
        const swT = sw ? adj.map(e => ({ e, n: F.canSweep(A, e, 'Swing') ? F._t.shapeFoes ? 0 : 0 : 0 })) : [];
        const nearB = adj.filter(e => Math.max(Math.abs(e.x - B.x), Math.abs(e.y - B.y)) === 1);
        const pick = (nearB.length ? nearB : adj).sort((a, b) => a.hp - b.hp)[0];
        if (pick) { const r = F.strike(A, pick); acted = !!r && F.current() === A; } }
      if (!S.over && F.current() === A) F.endTurn(A); g++; continue; }
    { const both = Math.max(Math.abs(u.x - A.x), Math.abs(u.y - A.y)) === 1 && Math.max(Math.abs(u.x - B.x), Math.abs(u.y - B.y)) === 1 && F.onField(A) && F.onField(B);
      const L0 = S.log.length; F.aiStep(u); g++;
      if (both) S.log.slice(L0).forEach(e => { if (e.t === 'attack' && e.id === u.id && !e.free) { t.firstPicks++; if (e.to === B.id) t.firstPickWeak++; } }); }
  }
  t.fights++; if (S.result === 'won') t.won++;
  S.log.forEach(e => {
    if (e.t === 'attack' && e.to === B.id) { t.onWeak++; }
    if (e.t === 'attack' && e.to === A.id) t.onStrong++;
    if (e.t === 'attack' && e.id === A.id && e.free) { t.freeByStrong++; if (e.hit) t.freeLanded++; }
    if (e.t === 'held' && e.by === A.id) t.heldByStrong++;
    if ((e.t === 'dead' || e.t === 'down') && e.by === A.id) t.killsByStrong++; });
  if (B.down || B.dead) t.weakDown++; if (A.down || A.dead) t.strongDown++;
}
console.log(how, n + ' thugs', JSON.stringify(t));
