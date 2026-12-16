#!/usr/bin/env node
/* A SHOT IS FELT (GUNS ONE 12/15, VAMILY rule 663 (a) to (g), ask rows 1230, 1238, 1254). Paolo 12/15: 'IF MFS ARE SHOOTING AT ME AND I HAVE
   A SHIELD AND IT MISSES ITS BC OF MY SHIELD... I WANT TO SEE AN ANIMATION OF THE SHIELD SAVING SOMEONE FROM GETTING SHOT... GUNS FEEL A
   LITTLE LIKE PEA SHOOTERS TO PEOPLE WITH REALLY GOOD ARMOR. MAYBE IT CAN HURT THEIR MORAL OR NERVE A LITTLE MORE', then 'BUT DONT MAKE
   THE SHOTS LIKE DESTROY NERVE EITHER... HOW DID BATTLE BROTHERS DO IT', then 'THE ACCURACY SHOULD DROP FOR FARTHER PEOPLE IF YOU GOT ENEMIES
   RIGHT IN YOUR FACE... IF I SWARM THE GUN PEOPLE WITH MY MELEE PEOPLE THEY SHOULDNT PRIORITIZE SOMEONE WHO IS FAR AWAY... SAME THING WORKS
   THE OTHER WAY AROUND TOO'. Record: records/BOHEMIA_GUNS_ONE_A_SHOT_IS_FELT_12_15_26.md. Every number ours.a_shot_is_felt (TUNING's one
   table, each beside Battle Brothers' own in its beside_bb).

   The live fight's own rules in node (tools/bohemia_fight_headless.js), nothing copied:
     T  THE TABLE: every number of the row with its source and a beside-Battle-Brothers line; the rules read it through R(), never typed
     A1 THE SHIELD'S SAVE PLAYS: a rifle round whose roll falls inside the points the shield adds is a save on the attack the board plays
        (save: true), and a roll past them is a plain miss                                                    planted P1: no save, red
     A2 THE SHIELD WEARS: every save takes the share of the round off it; worn through it splits off his arm (broke: true) and still goes
        home in his off hand                                                                                   planted P2: no wear, red
     A3 THE LOOK IS WIRED: the save's mark is drawn on both of the shield's drawing paths and the round's sound has the shield's branch
     B1 ARMOUR STOPS THE ROUND, NOT THE BLOW: a rifle round into plate that holds takes the share of the round off the man (Battle Brothers
        took 1), the plate is chewed, and he acts later in the next round                                      planted P3: no blow, red
     C1 ONE VOLLEY NEVER BREAKS A STEADY MAN IN GOOD ARMOUR: 300 volleys of six rifles at a steady man in plate: never more than one rung a
        round from gunfire                                                                                     planted P4: no cap, red
     C2 HE WAVERS OVER TURNS, NOT AT ONCE: under three rifles a round, the rounds until he first wavers average two or more and some
        rounds of fire shake him (a nudge, never nothing)
     G1 THE FAR SHOT WITH A MAN IN HIS FACE IS NEAR NOTHING, NEVER NOTHING: at or under far_most, at or over the floor, his own chance at
        the man in his face untouched, and the same far shot with nobody on him as before                  planted P5: no cut, red
     G2 THEIR SHOOTER TAKES THE MAN IN HIS FACE: their brain (aiStep, the whole turn) shoots the man beside him over a man past him
        nearly dead and bare (the kill on offer the brain would take at any chance), their line's volley already called on him
     G3 HIS SHOOTER ON AUTO TAKES THE MAN IN HIS FACE: the same, his side                                     planted P6: both, red
     G4 THE NUMBERS ARE THE TABLE'S: far_most changed in the table moves the far shot with it                 planted P7: typed, red
     G5 DISTANCE COSTS AIM AT EVERY RANGE: every gun's chance falls each tile past its sweet spot's start (its range card)
   node gates/a_shot_is_felt_gate.js [--plants]      (about 20 s; --plants runs each planted break and needs every one red) */
'use strict';
const path = require('path');
const { engine } = require(path.join(__dirname, '..', 'tools', 'bohemia_fight_headless.js'));
const ROOT = path.join(__dirname, '..'), fs = require('fs');

const PLANTS = {
  P1: ['A1', r => r.replace("if (res.shieldPts > 0 && roll <= hc.chance + res.shieldPts) res.save = true;", "")],
  P2: ['A2', r => r.replace("t.shieldLeft = Math.max(0, t.shieldLeft - Math.max(1, Math.round(mid * G.shield.wear_share)));", "")],
  P3: ['B1', r => r.replace("if (BL && hp < hb * BL.share) { hp = hb * BL.share; LAST_BLUNT = true; }", "")],
  P4: ['C1', r => r.replace("return !!G && shotByGun(a) && !!t.gunFall && t.gunFall.r === S.round && t.gunFall.n >= G.nerve.rungs_a_round;", "return false;")],
  P5: ['G1', r => r.replace("if (pastHisFace(a, t)) { const E = SF().engaged; ch = Math.min(ch * E.far_mult, E.far_most); parts.push('engaged'); }", "")],
  P6: ['G2', r => r.replace("const f = list.filter(function (t) { return dist(u, t) === 1; });", "const f = [];").replace("&& sideSees(u.side, t) && !pastHisFace(u, t) ? t : null;", "&& sideSees(u.side, t) ? t : null;")],
  P7: ['G4', r => r.replace("ch = Math.min(ch * E.far_mult, E.far_most);", "ch = Math.min(ch * E.far_mult, 1e1);")]
};

function run(plant) {
  let pass = 0, fail = 0; const fails = [];
  const check = (ok, name, msg) => { if (ok) pass++; else { fail++; fails.push(name); } if (!plant) console.log((ok ? 'PASS ' : 'FAIL ') + name + '  ' + msg); return ok; };
  const patch = plant ? PLANTS[plant][1] : null;
  let ctx;
  try { ctx = engine(patch ? { patch } : {}); } catch (e) { console.log('FAIL load ' + e.message); return { pass, fail: fail + 1, fails: ['load'] }; }
  const F = ctx.FIGHT, DB = ctx.DB, row = DB.ours.a_shot_is_felt, V = row && row.value;
  const T = F._t;

  /* ---- T: the table ---- */
  if (!plant) {
    const keys = V ? ['engaged.far_mult', 'engaged.far_most', 'blunt.share', 'blunt.slow_pct', 'nerve.hit', 'nerve.near_miss', 'nerve.near_pts', 'nerve.heavy', 'nerve.rungs_a_round', 'shield.wear_share'] : [];
    const val = (k) => k.split('.').reduce((o, p) => o && o[p], V);
    const missing = keys.filter(k => typeof val(k) !== 'number');
    const bb = row && row.beside_bb ? Object.keys(row.beside_bb).join(' ') : '';
    const noBB = keys.filter(k => bb.indexOf(k) < 0);
    const html = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_FIGHT.html'), 'utf8'), rules = html.match(/<script id="fight-rules">([\s\S]*?)<\/script>/)[1];
    const reads = /R\('ours\.a_shot_is_felt'\)/.test(rules);
    check(!!V && V.on === true && !missing.length && !noBB.length && !!row.source && reads, 'T', 'THE TABLE: ours.a_shot_is_felt on, ' + keys.length + ' numbers, every one beside Battle Brothers' + (missing.length ? ' (missing ' + missing + ')' : '') + (noBB.length ? ' (no Battle Brothers line: ' + noBB + ')' : '') + ', read through R(): ' + reads);
  }

  /* a fresh board with the men laid where a leg wants them */
  const mk = (seed, mine, theirs) => {
    ctx.setSeed(seed);
    F.setup({ auto: true, formation: null, seed, kind: 'suburb', flat: true, night: false, deploy: false, company: mine, cap: mine.length, band: theirs, party: { band: theirs } });
    return F.S;
  };
  const place = (u, x, y) => { u.x = x; u.y = y; };
  const turnOf = (u) => { const S = F.S; S.order = [u.id].concat(S.order.filter(id => id !== u.id)); S.idx = 0; u.ap = u.apTurn; u.fat = 0; u.loaded = true; if (u.rounds != null) u.rounds = 99; if (u.ammo != null) u.ammo = u.ammoMax || 99; };   /* his turn, loaded, rounds in the pool */
  const steady = (u) => { u.morale = 'Steady'; u.gunFall = null; };

  /* ---- A1, A2: the shield's save and its wear ---- */
  {
    const S = mk(11, [{ gear: { main: 'arming_sword', off: 'heater_shield', body: 'mail_hauberk', head: 'kettle_hat_with_mail' }, level: 5 }], ['house_crossbow']);
    const me = S.units.find(v => v.side === 'you'), sh = S.units.find(v => v.side === 'them');
    place(me, 6, 6); place(sh, 9, 6);
    const c = F.hitChance(sh, me).chance; const keep = me.shield; me.shield = null; const c0 = F.hitChance(sh, me).chance; me.shield = keep;
    const pts = c0 - c;
    turnOf(sh); const n0 = S.log.length; F.strike(sh, me, { roll: c + 1 });
    const e = S.log.slice(n0).find(x => x.t === 'attack');
    turnOf(sh); const n1 = S.log.length; F.strike(sh, me, { roll: Math.min(100, c0 + 1) });
    const e2 = S.log.slice(n1).find(x => x.t === 'attack');
    check(pts > 0 && e && e.save === true && e.hit === false && e2 && !e2.save, 'A1', "THE SHIELD'S SAVE PLAYS: the heater adds " + pts + ' points (' + c0 + ' -> ' + c + '); a roll of ' + (c + 1) + ' is a save on the board (save ' + (e && e.save) + '), a roll of ' + Math.min(100, c0 + 1) + ' a plain miss (save ' + (e2 && e2.save) + ')');
    const dur = me.shield ? me.shield.durability : 0, left1 = me.shieldLeft;
    let broke = null, saves = 1;
    for (let i = 0; i < 40 && me.shield; i++) { turnOf(sh); const n = S.log.length; F.strike(sh, me, { roll: c + 1 }); const ev = S.log.slice(n).find(x => x.t === 'attack'); if (ev && ev.save) saves++; if (ev && ev.broke) { broke = ev; break; } }
    const look = F.S.units.find(v => v === me);
    check(typeof left1 === 'number' && left1 < dur && !!broke && !me.shield && !!me.shieldSplit, 'A2', 'THE SHIELD WEARS: heater ' + dur + ', after one save ' + left1 + '; split after ' + saves + ' saves (broke ' + !!broke + '), off his arm (' + !look.shield + '), kept to go home (' + !!look.shieldSplit + ')');
  }
  /* ---- A3: the look is wired (the save's mark on both drawing paths, the round's own sound) ---- */
  if (!plant) {
    const html = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_FIGHT.html'), 'utf8'), eng = fs.readFileSync(path.join(ROOT, 'engine/bohemia_bullet_lands.js'), 'utf8');
    const both = (html.match(/saveMarks\(v, q\[0\], g,/g) || []).length;
    const ok = both >= 2 && /function shieldStruck\(/.test(html) && /if \(e && e\.save\) shieldStruck\(/.test(html) && /if \(e\.save\) return 'shield'/.test(html) && /m\.lands === 'shield'/.test(eng) && /cover_' \+ sk/.test(eng);
    check(ok, 'A3', 'THE LOOK IS WIRED: the mark on ' + both + ' of the shield\'s two drawing paths, the strike on the block\'s beat, the round lands "shield" and the sound has its steel and polycarbonate');
  }

  /* ---- B1: armour stops the round, not the blow ---- */
  {
    const S = mk(12, [{ gear: { main: 'arming_sword', body: 'coat_of_plates', head: 'decorated_full_helm' }, level: 5 }], ['house_crossbow']);
    const me = S.units.find(v => v.side === 'you'), sh = S.units.find(v => v.side === 'them');
    place(me, 6, 6); place(sh, 9, 6);
    const w = sh.weapon, mid = Math.round((w.damage_min + w.damage_max) / 2), a0 = me.armB, ini0 = me.initiative;
    turnOf(sh); const n = S.log.length; F.strike(sh, me, { roll: 1, head: false, base: mid });
    const e = S.log.slice(n).find(x => x.t === 'attack');
    const want = Math.floor(mid * V.blunt.share);
    const slowed = me.bluntRound === S.round + 1;
    check(!!e && e.hit && e.blunt === true && e.hp >= want && e.armour > 0 && me.armB < a0 && slowed, 'B1', 'ARMOUR STOPS THE ROUND, NOT THE BLOW: a ' + mid + ' rifle round on ' + a0 + ' plate takes ' + (e && e.hp) + ' health (at least ' + want + '; Battle Brothers 1), chews ' + (e && e.armour) + ' plate (' + a0 + ' -> ' + me.armB + '), and he acts later next round (' + slowed + ')');
  }

  /* ---- C1, C2: the nerve, a nudge ---- */
  {
    const S = mk(13, [{ gear: { main: 'arming_sword', body: 'coat_of_plates', head: 'decorated_full_helm' }, level: 5 }], ['house_crossbow', 'house_crossbow', 'house_crossbow', 'house_crossbow', 'house_crossbow', 'house_crossbow']);
    const me = S.units.find(v => v.side === 'you'), guns = S.units.filter(v => v.side === 'them');
    place(me, 2, 7); guns.forEach((g, i) => place(g, 8, 2 + i * 2));
    const ST = DB.rules.morale.states.value, at = (m) => ST.indexOf(m);
    let worst = 0;
    for (let v = 0; v < 300; v++) {
      ctx.setSeed(5000 + v); S.round = 100 + v; steady(me); me.hp = me.hpMax; me.armB = me.armBMax || me.armB; me.armH = me.armHMax || me.armH;
      const st0 = at(me.morale);
      guns.forEach((g, i) => { turnOf(g); F.strike(g, me, { roll: (v + i) % 2 ? 1 : 99, head: false }); me.hp = me.hpMax; });
      worst = Math.max(worst, at(me.morale) - st0);
    }
    check(worst <= V.nerve.rungs_a_round, 'C1', 'ONE VOLLEY NEVER BREAKS A STEADY MAN IN GOOD ARMOUR: 300 volleys of six rifles (half hit, half miss) at a steady man in plate: the most he fell in one volley ' + worst + ' rung (at most ' + V.nerve.rungs_a_round + ')');
    /* steady fire, three rifles a round: how many rounds until he first wavers */
    const three = guns.slice(0, 3), rounds = [];
    for (let k = 0; k < 120; k++) {
      steady(me); let r = 0;
      for (; r < 12 && at(me.morale) < at('Wavering'); r++) { ctx.setSeed(9000 + k * 13 + r); S.round = 1000 + k * 20 + r; three.forEach((g, i) => { turnOf(g); F.strike(g, me, { roll: (k + r + i) % 2 ? 1 : 99, head: false }); me.hp = me.hpMax; me.armB = me.armBMax || me.armB; }); }
      rounds.push(r);
    }
    const mean = rounds.reduce((m, x) => m + x, 0) / rounds.length, shaken = rounds.filter(r => r < 12).length;
    check(mean >= 2 && shaken > 0, 'C2', 'HE WAVERS OVER TURNS, NOT AT ONCE: three rifles a round at a steady man in plate, the rounds until he first wavers average ' + mean.toFixed(1) + ' (2 or more), and ' + shaken + ' of 120 are shaken inside twelve rounds (a nudge, never nothing)');
  }

  /* ---- G1, G4: the far shot with a man in his face ---- */
  {
    const S = mk(14, [{ gear: { main: 'arming_sword', body: 'mail_hauberk' }, level: 5 }, { gear: { main: 'lever_rifle', body: 'mail_hauberk' }, level: 5 }], ['house_crossbow']);
    const melee = S.units.find(v => v.side === 'you' && !F.isRanged(v.weapon)), far = S.units.find(v => v.side === 'you' && F.isRanged(v.weapon)), sh = S.units.find(v => v.side === 'them');
    place(sh, 8, 6); place(melee, 12, 12); place(far, 3, 6);
    const free = F.hitChance(sh, far).chance;
    place(melee, 7, 6);
    const pinned = F.hitChance(sh, far).chance, atFace = F.hitChance(sh, melee).chance;
    V.on = false; const atFaceOff = F.hitChance(sh, melee).chance; V.on = true;
    const floor = DB.rules.hit_chance.cap.value.min;
    check(pinned <= V.engaged.far_most && pinned >= floor && atFace === atFaceOff && free > V.engaged.far_most, 'G1', 'THE FAR SHOT WITH A MAN IN HIS FACE: their rifle at his man 5 tiles off ' + free + '% with nobody on him, ' + pinned + '% with a man in his face (at most ' + V.engaged.far_most + ', never under ' + floor + '; Battle Brothers 0), at the man in his face ' + atFace + '% (as before: ' + atFaceOff + '%)');
    const keep = V.engaged.far_most; V.engaged.far_most = keep - 3; const moved = F.hitChance(sh, far).chance; V.engaged.far_most = keep;
    check(moved <= keep - 3 || moved === floor, 'G4', 'THE NUMBERS ARE THE TABLE\'S: far_most ' + keep + ' -> ' + (keep - 3) + ' moves the far shot ' + pinned + '% -> ' + moved + '%');
  }

  /* ---- G2, G3: every shooter's brain takes the man in his face, both sides ---- */
  const brainPicks = (side) => {
    let face = 0, past = 0, n = 0;
    for (let s = 0; s < 12; s++) {
      const mine = side === 'them'
        ? [{ gear: { main: 'arming_sword', body: 'coat_of_plates', head: 'decorated_full_helm' }, level: 6 }, { gear: { main: 'wooden_stick' }, level: 1 }]
        : [{ gear: { main: 'lever_rifle', body: 'mail_hauberk' }, level: 6 }];
      const theirs = side === 'them' ? ['house_crossbow'] : ['brigand_raider', 'brigand_poacher'];
      const S = mk(300 + s, mine, theirs);
      const shooter = S.units.find(v => v.side === side && F.isRanged(v.weapon));
      const other = S.units.filter(v => v.side !== side);
      const inFace = side === 'them' ? other.find(v => v.weapon && !F.isRanged(v.weapon) && v.armB > 100) : other.find(v => !F.isRanged(v.weapon));
      const soft = other.find(v => v !== inFace);
      if (!shooter || !inFace || !soft) continue;
      place(shooter, 8, 6); place(inFace, 7, 6); place(soft, 3, 6 + (s % 3));
      soft.hp = 4; soft.armB = 0; soft.armH = 0;   /* the man past him nearly dead and bare: the kill on offer that only the man in his face outranks */
      S.units.filter(v => v !== shooter && v !== inFace && v !== soft).forEach((v, i) => place(v, 15 + (i % 3), 12 + Math.floor(i / 3)));
      if (side === 'them') S.volley = { them: soft.id };   /* their line's first bolt already went at the man past him: THE CROSSBOWS fire where it went, whatever the odds */
      turnOf(shooter); const n0 = S.log.length;
      for (let k = 0; k < 6 && F.current() === shooter && !S.over; k++) F.aiStep(shooter);
      S.log.slice(n0).filter(x => x.t === 'attack' && x.id === shooter.id && x.shot).forEach(x => { n++; if (x.to === inFace.id) face++; else past++; });
    }
    return { face, past, n };
  };
  {
    const t = brainPicks('them');
    check(t.n > 0 && t.past === 0 && t.face > 0, 'G2', 'THEIR SHOOTER TAKES THE MAN IN HIS FACE: 12 boards, their rifle with his plated swordsman beside him and his new man past him (a club, no shield, a rookie, nearly dead: the kill on offer): ' + t.face + ' shots at the man in his face, ' + t.past + ' past him');
    const o = brainPicks('you');
    check(o.n > 0 && o.past === 0 && o.face > 0, 'G3', 'HIS SHOOTER ON AUTO TAKES THE MAN IN HIS FACE: 12 boards, his rifle with their raider beside him and their bowman past him, nearly dead: ' + o.face + ' shots at the man in his face, ' + o.past + ' past him');
  }

  /* ---- G5: distance costs aim at every range ---- */
  if (!plant) {
    const S = mk(15, [{ gear: { main: 'lever_rifle' }, level: 3 }, { gear: { main: 'pump_shotgun' }, level: 3 }, { gear: { main: 'scoped_deer_rifle' }, level: 3 }, { gear: { main: 'kalash' }, level: 3 }], ['brigand_raider']);
    const bad = [], lines = [];
    S.units.filter(v => v.side === 'you' && F.isRanged(v.weapon)).forEach(u => {
      const card = F.bandCard(u); if (!card) { bad.push(u.weapon.id + ' no card'); return; }
      const start = card.best ? card.best[0] : card.lo;
      const rs = card.rings.filter(r => r.d >= start);
      for (let i = 1; i < rs.length; i++) if (!(rs[i].pts < rs[i - 1].pts)) bad.push(u.weapon.id + ' ' + rs[i - 1].d + '->' + rs[i].d);
      const L = F.shotLineOf(u.weapon); lines.push(u.weapon.id + ' ' + L.per + ' a tile');
    });
    check(!bad.length && lines.length >= 3, 'G5', 'DISTANCE COSTS AIM AT EVERY RANGE, past each sweet spot\'s start: ' + lines.join(', ') + ' (Battle Brothers: the crossbow -3, the handgonne -10, the bow -4)' + (bad.length ? ' FLAT: ' + bad.join('; ') : ''));
  }
  return { pass, fail, fails };
}

const plants = process.argv.indexOf('--plants') >= 0;
const r = run(null);
let bite = 0;
if (plants) {
  Object.keys(PLANTS).forEach(k => { const leg = PLANTS[k][0], q = run(k), red = q.fails.indexOf(leg) >= 0; if (red) bite++;
    console.log((red ? 'PASS ' : 'FAIL ') + k + '  planted, ' + leg + ' goes red: ' + red + ' (' + (q.fails.join(' ') || 'nothing red') + ')'); });
}
const total = r.pass + r.fail + (plants ? Object.keys(PLANTS).length : 0), failed = r.fail + (plants ? Object.keys(PLANTS).length - bite : 0);
console.log('=== A SHOT IS FELT GATE: ' + (total - failed) + ' passed, ' + failed + ' failed ===');
process.exit(failed ? 1 : 0);
