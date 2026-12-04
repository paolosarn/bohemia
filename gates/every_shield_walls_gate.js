#!/usr/bin/env node
/* EVERY SHIELD WALLS (COMBAT 9, 12/4, VAMILY rule 499(j) and (h): Battle Brothers first; Paolo 11/30 note 11: 'I can just have him
   right behind my other guy'). MEASURED BEFORE (tools/bohemia_combat_nine_every_shield_walls_probe_12_4_26.js and the record): the new
   man behind the strong man at the map's edge went down 17 of 30, 13 of them to a pistol shot from a clear angle (COMBAT 8 record 5b),
   and a man of his could carry a car door and never lock it: Shieldwall lived only in their shield line's brain. Battle Brothers puts
   it on every shield but the buckler (armor.json shields[].skills, the wiki's rows): 4 AP, 20 fatigue, the shield's defences doubled
   for a turn, +5 for each walled man beside him (bohemia_enemies.json numbers.shieldwall). Ours: wallNums / canWall / wall and the
   SHIELD WALL square in slices/BOHEMIA_FIGHT.html (EVERY SHIELD WALLS: wallNums), ours.every_shield_walls.
     W1 THE ROW IS DATA: ours.every_shield_walls on, the wall's numbers the sourced row's, the page names none of its own
     W2 EVERY SHIELD BUT THE BUCKLER: every shield row gives a man of his the wall exactly when its row lists Shieldwall; the buckler none
     W3 HIS SQUARE LOCKS IT: a man of his with a car door: 4 AP and 20 breath, walled, the square shut until his next turn, open again then
     W4 IT DOUBLES THE DOOR: a thug's pistol on him loses the door's ranged defence again when it is locked, and 5 more with a locked friend beside
     W5 THE NEW MAN LIVES: the bench (the edge, three thugs, the strong man swinging): the door locked each turn against the door only held,
        their shot hits on him under half, his downs no more, and against no door at all a quarter at most
     W6 AUTO WEIGHS IT: at his turn's end with 5 AP left and three thugs on him, AUTO's end of turn locks the door; his best turn lists it
     W7 THEIRS KEEP THEIRS: a man of theirs with a car door can still lock it (their shield line's brain), one with a buckler cannot
     P1 THE PAGE, UPRIGHT: his SHIELD WALL square shows on the new man's turn, two taps lock it, the line says it is done (no 'tap it again'),
        the car-door mark rides over his bars
     W8 nothing threw
   node gates/every_shield_walls_gate.js [--plant]   (--plant: the row off for his men: W3, W5 and P1 must go red). About 1.5 min */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), PLANT = process.argv.includes('--plant');
const { engine } = require(path.join(ROOT, 'tools', 'bohemia_fight_headless.js'));
let pass = 0, fail = 0;
const leg = (ok, name, detail) => { console.log('  ' + (ok ? 'ok  ' : 'FAIL') + ' ' + name + '  [' + detail + ']'); ok ? pass++ : fail++; };
const errors = [];
const ctx = engine();
const F = ctx.FIGHT, row = ctx.DB.ours.every_shield_walls;
if (PLANT && row) row.value.on = false;
const d = (p, q) => Math.max(Math.abs(p.x - q.x), Math.abs(p.y - q.y));
const shields = ctx.DB.armor.shields, shieldOf = id => shields.filter(r => r.id === id)[0];
const walls = r => (r.skills || []).some(k => k && k.name === 'Shieldwall');

/* W1 */
{
  const v = row && row.value, W = ctx.DB.newEnemies.numbers.shieldwall, src = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_FIGHT.html'), 'utf8');
  const a = src.indexOf('function wallsWith('), block = src.slice(a, src.indexOf('function wall(u)', a));
  const ok = !!v && (v.on === true || PLANT) && W && W.value.ap === 4 && W.value.fatigue === 20 && W.value.shield_mult === 2 && W.value.per_ally === 5 && /Shieldwall/.test(W.source)
    && /R\('ours\.every_shield_walls'\)/.test(block) && /NEW\('shieldwall'\)/.test(block) && !/\b(4|20)\b/.test(block.replace(/\/\*[\s\S]*?\*\//g, ''));
  leg(ok, '*** W1 THE ROW IS DATA ***: ours.every_shield_walls on, the wall 4 AP / 20 breath / x2 / +5 from the sourced row, the page names none', JSON.stringify(v) + ' ' + JSON.stringify(W && W.value));
}

/* a fight on the fight's own rules: his strong man and the new man (a club and what is given), three thugs; returns the units */
function stage(seed, newGear, band) {
  ctx.setSeed(seed);
  band = band || Array(3).fill('brigand_thug');
  F.setup({ auto: true, formation: null, seed, kind: 'suburb', night: false, deploy: false, flat: true,
    company: [{ gear: { main: 'longsword', body: 'scale_armor', head: 'kettle_hat_with_mail' }, level: 6 }, { gear: newGear, level: 1 }], cap: 2,
    band, party: { band } });
  const S = F.S, me = S.units.filter(v => v.side === 'you'), them = S.units.filter(v => v.side === 'them');
  return { S, A: me[0], B: me[1], them };
}
/* run the turns until it is u's */
function toTurn(S, u) { for (let g = 0; g < 200 && F.current() !== u && !S.over; g++) F.endTurn(F.current()); return F.current() === u; }

/* W2 */
{
  const { B } = stage(7, { main: 'wooden_stick', off: 'wooden_shield' });
  const keep = B.shield, bad = [];
  shields.forEach(r => { B.shield = r; if (!!F.wallNums(B) !== (walls(r) && !PLANT)) bad.push(r.id); });
  B.shield = shieldOf('buckler'); const buck = F.wallNums(B); B.shield = keep;
  const n = shields.filter(walls).length;
  leg(!bad.length && buck === null && n >= 15 && shields.length - n >= 1, '*** W2 EVERY SHIELD BUT THE BUCKLER ***: a man of his has the wall exactly when the shield\'s row lists Shieldwall',
    n + ' of ' + shields.length + ' rows wall; wrong: ' + (bad.slice(0, 4).join(', ') || 'none') + '; buckler ' + JSON.stringify(buck));
}

/* W3 */
{
  const { S, B } = stage(8, { main: 'wooden_stick', off: 'wooden_shield' });
  let r = {};
  try {
    toTurn(S, B);
    const ap0 = B.ap, f0 = B.fat, can0 = F.canUse(B, 'shieldwall'), used = can0 && F.useSkill(B, 'shieldwall');
    r = { can0, used: !!used, ap: ap0 - B.ap, fat: B.fat - f0, walled: !!B.walled, canAfter: F.canUse(B, 'shieldwall') };
    if (F.current() === B) F.endTurn(B);
    toTurn(S, B); r.next = { walled: !!B.walled, can: F.canUse(B, 'shieldwall') };
  } catch (e) { errors.push('W3 ' + e.message); }
  leg(r.can0 && r.used && r.ap === 4 && r.fat === 20 && r.walled && !r.canAfter && r.next && !r.next.walled && r.next.can,
    '*** W3 HIS SQUARE LOCKS IT ***: 4 AP, 20 breath, walled, shut until his next turn, open again then', JSON.stringify(r));
}

/* W4 */
{
  const { S, A, B, them } = stage(9, { main: 'wooden_stick', off: 'wooden_shield' });
  let r = {};
  try {
    const e = them[0], gun = (e.bag || []).filter(w => w && F.isRanged(w))[0];
    if (gun) e.weapon = gun;
    e.x = B.x + 2; e.y = B.y; S.units.forEach(v => { if (v !== e && v !== B && v.side === 'them') { v.x = 0; v.y = 0; } });
    A.x = B.x; A.y = B.y + 1;
    const c0 = F.hitChance(e, B).chance; B.walled = true; const c1 = F.hitChance(e, B).chance;
    A.shield = shieldOf('wooden_shield'); A.walled = true; const c2 = F.hitChance(e, B).chance; B.walled = false; A.walled = false;
    r = { gun: gun && gun.id, bare: c0, locked: c1, friend: c2, door: B.shield.ranged_defense };
  } catch (e) { errors.push('W4 ' + e.message); }
  leg(r.gun && r.bare - r.locked === r.door && r.locked - r.friend === 5, '*** W4 IT DOUBLES THE DOOR ***: their pistol on him loses the door\'s 15 again when it is locked, 5 more with a locked friend beside', JSON.stringify(r));
}

/* W5: the bench */
function arm(N, newGear, mode) {
  const t = { down: 0, won: 0, shots: 0, shotHits: 0, blows: 0, walls: 0 };
  for (let i = 0; i < N; i++) {
    const { S, A, B } = stage(300 + i, newGear);
    A.x = 1; B.x = 0; B.y = A.y;
    let g = 0;
    try {
      while (!S.over && g < 4000 && S.round <= 12) { const u = F.current(); if (!u) break;
        if (u === B) { if (mode === 'wall' && F.canUse(B, 'shieldwall')) { F.useSkill(B, 'shieldwall'); t.walls++; } if (!S.over && F.current() === B) F.endTurn(B); g++; continue; }
        if (!F.onField(u)) { F.endTurn(u); g++; continue; }
        if (u === A) { let acted = true; while (acted && !S.over && F.current() === A) { acted = false;
            const adj = S.units.filter(e => e.side === 'them' && F.onField(e) && d(e, A) === 1 && F.canStrike(A, e)), nearB = adj.filter(e => d(e, B) === 1);
            const pick = (nearB.length ? nearB : adj).sort((a, b) => a.hp - b.hp)[0];
            if (pick) { const r = F.strike(A, pick); acted = !!r && F.current() === A; } }
          if (!S.over && F.current() === A) F.endTurn(A); g++; continue; }
        const L0 = S.log.length; F.aiStep(u); g++;
        S.log.slice(L0).forEach(e => { if (e.t !== 'attack' || e.id !== u.id || e.to !== B.id || e.free) return; if (e.shot) { t.shots++; if (e.hit) t.shotHits++; } else t.blows++; });
      }
    } catch (e) { errors.push('W5 ' + i + ': ' + e.message); }
    if (S.result === 'won') t.won++; if (B.down || B.dead) t.down++;
  }
  return t;
}
{
  const N = 20, bare = arm(N, { main: 'wooden_stick' }, 'hold'), held = arm(N, { main: 'wooden_stick', off: 'wooden_shield' }, 'hold'), locked = arm(N, { main: 'wooden_stick', off: 'wooden_shield' }, 'wall');
  leg(held.shotHits > 0 && locked.shotHits * 2 < held.shotHits && locked.down <= held.down && locked.down * 4 <= bare.down && bare.down > 0,
    '*** W5 THE NEW MAN LIVES ***: behind the strong man at the edge, the door locked each turn: their shot hits under half of the door held, downs no more, a quarter of no door at most',
    'no door ' + JSON.stringify(bare) + ' | held ' + JSON.stringify(held) + ' | locked ' + JSON.stringify(locked));
}

/* W6 */
{
  let r = {};
  try {
    const { S, B, them } = stage(11, { main: 'wooden_stick', off: 'wooden_shield' });
    toTurn(S, B);
    const ring = [[1, 0], [0, 1], [-1, 0]];
    them.forEach((e, i) => { e.x = B.x + ring[i][0]; e.y = B.y + ring[i][1]; });
    if (them.some(e => e.x < 0 || e.y < 0 || e.x >= S.w || e.y >= S.h)) { B.x = 5; B.y = 5; them.forEach((e, i) => { e.x = B.x + ring[i][0]; e.y = B.y + ring[i][1]; }); }
    B.ap = 5;
    const end = F.endSpend(B), w1 = !!B.walled;
    B.walled = false; B.ap = 9; B.fat = 0; const BT = ctx.DB.ours.auto_best_turn.value, kept = BT.weighed_kept; BT.weighed_kept = 99;   /* every option it weighed, not the top few */
    try { (F.bestTurn || F._t.bestTurn)(B); } finally { BT.weighed_kept = kept; }
    r = { endSpend: !!end, walled: w1, listed: (B.btLast || []).filter(x => /^wall /.test(x) && Number(x.split(' ')[1].split('/')[1].split('+')[0]) > 0).join(' ') || null };
  } catch (e) { errors.push('W6 ' + e.message); }
  leg(r.endSpend && r.walled && !!r.listed, '*** W6 AUTO WEIGHS IT ***: his turn\'s end with 5 AP left and three thugs on him locks the door; his best turn weighs the wall (what it saves) beside his blows', JSON.stringify(r));
}

/* W7 */
{
  let r = {};
  try {
    const { S, them } = stage(12, { main: 'wooden_stick' });
    const e = them[0]; toTurn(S, e);
    e.shield = shieldOf('wooden_shield'); const door = F.canUse(e, 'shieldwall');
    e.shield = shieldOf('buckler'); const buck = F.canUse(e, 'shieldwall');
    r = { door, buck, current: F.current() === e };
  } catch (x) { errors.push('W7 ' + x.message); }
  leg(r.current && r.door && !r.buck, '*** W7 THEIRS KEEP THEIRS ***: a man of theirs can lock a car door (their shield line), never a buckler', JSON.stringify(r));
}

/* P1: the page */
(async () => {
  let r = { err: 'not run' };
  try {
    const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js')), sleep = ms => new Promise(z => setTimeout(z, ms));
    const band = ['brigand_thug', 'brigand_thug', 'brigand_thug'];
    const fo = { seed: 41, kind: 'suburb', night: false, deploy: false, formation: null, speed: 4,
      company: [{ gear: { main: 'longsword', body: 'scale_armor', head: 'kettle_hat_with_mail' }, level: 6 }, { gear: { main: 'wooden_stick', off: 'wooden_shield' }, level: 1 }], cap: 2, band, party: { band } };
    const dr = await D.open({ file: 'BOHEMIA_FIGHT.html', bare: true, profile: 'phone_portrait', arm: 'window.FIGHT_OPTS=' + JSON.stringify(fo) + ';' });
    const p = dr.page, errs = []; p.on('pageerror', e => errs.push(String(e.message).slice(0, 120)));
    try {
      for (let i = 0; i < 120; i++) { if (await p.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!UI.board && !!UI.t0).catch(() => false)) break; await sleep(300); }
      if (PLANT) await p.evaluate(() => { DB.ours.every_shield_walls.value.on = false; });
      r = { square: false };
      for (let k = 0; k < 200; k++) {
        const st = await p.evaluate(() => { const S = FIGHT.S, u = FIGHT.current(), B = S.units.filter(v => v.side === 'you')[1];
          if (S.over) return { over: true }; if (!u || !crewControlled(u) || UI.anim.length) return { wait: true };
          if (u !== B) { FIGHT.endTurn(u); take(); return { wait: true }; }
          if (typeof hud === 'function') hud();
          const sq = document.querySelector('#skills button[data-skill="shieldwall"]'), rc = sq ? sq.getBoundingClientRect() : null;
          return { mine: true, vis: !!rc && rc.width > 0 && rc.bottom <= innerHeight, can: !!sq && !sq.disabled, title: sq && sq.title }; }).catch(() => ({ wait: true }));
        if (st.over) break;
        if (!st.mine) { await sleep(150); continue; }
        r = { square: st.vis, title: st.title };
        if (st.vis && st.can) {
          await p.click('#skills button[data-skill="shieldwall"]', { timeout: 4000 });
          await p.click('#skills button[data-skill="shieldwall"]', { timeout: 4000 });
          await sleep(600);
          Object.assign(r, await p.evaluate(() => { const B = FIGHT.S.units.filter(v => v.side === 'you')[1]; return { walled: !!B.walled, mark: !!B._wall && performance.now() - B._wall.at < 2000, says: (document.getElementById('say') || {}).textContent || '' }; }));
        }
        break;
      }
      r.errs = errs.length;
    } finally { await dr.close(); }
  } catch (e) { r = { err: String(e.message).slice(0, 160) }; }
  leg(r.square && r.title === 'SHIELD WALL' && r.walled && r.mark && /SHIELD WALL/.test(r.says) && !/tap it again/i.test(r.says) && !r.errs, '*** P1 THE PAGE, UPRIGHT ***: the SHIELD WALL square on the new man\'s turn, two taps lock it, the line stops asking, the car-door mark over his bars', JSON.stringify(r));
  leg(!errors.length, 'W8 nothing threw', errors.slice(0, 3).join(' | '));
  console.log('=== EVERY SHIELD WALLS: ' + pass + ' passed, ' + fail + ' failed ===' + (PLANT ? ' (planted)' : ''));
  process.exit(fail ? 1 : 0);
})();
