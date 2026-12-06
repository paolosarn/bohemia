#!/usr/bin/env node
/* NO AMMO, NO SHOT: ONE AMMO POOL (AMMO ONE 12/6, VAMILY rule 521, which amends COMBAT FOUR's rule 478 and this gate's 11/22 legs;
   Paolo 12/6, angry, the second time: 'why are my people shooting when I have no ammo, what is going on? Each bullet that I buy
   matches that I shoot... with a gun's rapid shoot, each round of shooting is one ammo'). The live fight's own rules, headless
   (tools/bohemia_fight_headless.js), with a localStorage of its own so the company's count (bohemia.supplies.v1 'rounds') and the
   old per-gun record (bohemia.rounds.v1, the leak's own vehicle) are real:
     Z1  EVERY GUN OF HIS AT ZERO: every gun row his men can carry (ours.gun_rounds, a drone kit aside), the company's count at 0, his
         name's old record saying the gun kept 10 (and again with no record at all, a new man): he walks in with it slung and his fists
         up; brought back into his hands it is refused a shot by hand at a man two tiles off and refused a reload; in his bag it is
         never brought out; not one round leaves (the count 0 after the fight settles)
     Z2  ON AUTO AT ZERO: whole fights on AUTO with a company carrying every class of gun at a count of 0: no shot of his, no reload of
         his, his fists or his bag's melee do the work, the count still 0
     Z3  EVERY ROUND FIRED SPENDS ONE, LIVE: whole fights on AUTO at a count of 40: no shot from a gun of his when the pool held none for
         it; the pool never under 0 and never up; the moment it is 0 no gun of his is left in a hand
     Z4  A BURST IS ITS ROUNDS: the belt-fed (a burst of six) at a count of 40 fires six (its magazine and the count both down six); at
         a count of FIVE one press fires FIVE (the magazine 5 to 0, the count 5 to 0) and the gun goes on its sling
     Z5  ONE POOL FOR THE WHOLE COMPANY: a pistol man and a rifle man at a count of 3: the pistol fires 3 and the rifle man's gun goes
         on its sling the same moment ('dry'), never fired
     Z6  THE MAGAZINE IS FILLED FROM THE POOL: a pistol (magazine 5) at a count of 2 walks in with 2 in it and no reload after them; at
         a count of 7, five shots and the reload loads 2, never 5
     Z7  WHEN THE FIGHT ENDS: what his men fired leaves the company's count (a fight on AUTO at 40), a count that moved in between (a
         stall's +6) stands, a second settle takes nothing more, a board with no count writes none
     Z8  THE ONE NUMBER: FIGHT.pool() is the count less what was fired at every step, 'low' at ours.gun_rounds low_at or fewer, 'dry' at
         0, null on a board with no count; the map's bar reads the same count (UI's supplyCounts, bohemia.supplies.v1)
     Z9  THE POOL TRAVELS WITH THE MEN: a fight frozen mid-way and thawed into a fresh copy of the rules on the same store (the odds'
         copy, a kept fight) reads the same pool
     Z10 THEIR SIDE IS AS IT WAS: their guns carry no count (Battle Brothers' endless quivers); the waistband pistol (rule 489(a)) its few
     N2  ONLY THE WEAPON IN HIS HANDS FIRES (478(b) stands): an empty hand is his fists, never his place's gun; his bag's pistol fires
         only after a swap
     N7  THE CARD SHOWS THE POOL: a rifle at a count of 12 reads 12 of 12 (FIGHT.carried, the pool's shots of what the fight opened
         with); the card's writer puts FIGHT.carried on the card
     N8  THE FIGHT'S TURN COUNT STILL GOES HOME: the home message's 'rounds' is the turn count; the ammo report rides as 'ammo'
     planted: the old per-gun load back (Z1, Z2 caught); the pool not spent (Z4, Z5 caught); the others not slung at none (Z5 caught);
     the empty hand handed his place's gun (N2 caught); the ammo report back under 'rounds' (N8 caught)
   Run: node gates/no_ammo_no_shot_gate.js */
'use strict';
const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..');
const HL = require(path.join(ROOT, 'tools/bohemia_fight_headless.js'));
let pass = 0, fail = 0;
const check = (ok, name, detail) => { if (ok) pass++; else fail++; console.log((ok ? 'PASS ' : 'FAIL ') + name + '  ' + detail); };
const store = () => { const m = {}; return { getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); }, removeItem: k => { delete m[k]; }, _m: m }; };
const make = (patch, ls) => { ls = ls || store(); const ctx = HL.engine({ patch: patch, extra: { localStorage: ls } }); return { ctx, F: ctx.FIGHT, ls }; };
const SUP = 'bohemia.supplies.v1', OLD = 'bohemia.rounds.v1';
const count = E => { const s = JSON.parse(E.ls.getItem(SUP) || 'null'); return s ? s.rounds : null; };
const G = make().ctx.DB.ours.gun_rounds.value;
const PLANT_LOAD = r => r.replace('    if (pooled(u, w)) return shotsLeft(u, w);\n', '');
const PLANT_SPEND = r => r.replace('if (p) { a.poolSpent += p;', 'if (p) { a.poolSpent += 0;');
const PLANT_SLING = r => r.replace('      if (v !== shooter && onField(v) && dryGun(v)) toFists(v, v.weapon, true);\n', '');
const PLANT_HAND = r => r.replace('if (c && c.gear && !c.gear.main) toFists(u, null, false);', 'if (false) toFists(u, null, false);');

/* a fight dealt on a flat board, his men and theirs as given, the count as given (null: no count at all) */
function deal(E, o) {
  if (o.stock !== null) E.ls.setItem(SUP, JSON.stringify({ food: 10, tape: 0, meds: 0, rounds: o.stock }));
  if (o.old) E.ls.setItem(OLD, JSON.stringify({ v: 1, men: o.old }));
  E.ctx.setSeed(o.seed || 7);
  E.F.setup({ kind: 'suburb', cell: { gx: ((o.seed || 7) * 37 + 11) % 90, gy: ((o.seed || 7) * 53 + 7) % 90 }, night: false, auto: !!o.auto, formation: null, deploy: false, flat: !o.auto,
    company: o.company, band: o.band || ['brigand_thug'] });
  const S = E.F.S; S.deploy = false;
  return { S, mine: S.units.filter(u => u.side === 'you'), theirs: S.units.filter(u => u.side === 'them') };
}
/* his man takes his turn two tiles off a man of theirs who cannot fall: a shot by hand */
function aim(E, u, t, d) { const S = E.F.S; u.x = t.x - (d || 2); u.y = t.y; S.order = [u.id]; S.idx = 0; u.ap = u.apTurn; u.fat = 0; t.hp = t.hpMax * 99; t.dead = false; t.down = false; }
/* whole fights on AUTO: every step read */
function auto(E, o) {
  const D = deal(E, Object.assign({ auto: true, band: ['brigand_thug', 'brigand_thug', 'brigand_marksman', 'brigand_thug', 'brigand_marksman', 'brigand_thug'] }, o));
  const S = D.S, R = { shots: 0, atNone: [], reloads: 0, fists: 0, swaps: 0, dry: 0, under: 0, up: 0, handAtNone: [], left0: E.F.pool() ? E.F.pool().left : null, steps: 0, sumOff: 0 };
  let g = 0, last = R.left0;
  while (!S.over && S.round <= 30 && g < 60000) {
    const u = E.F.current(); if (!u) break;
    const n0 = S.log.length, could = u.side === 'you' && u.weapon && !u.weapon.fists && E.F.roundsFull(u.weapon) != null && G.consumable.indexOf((u.weapon.of || u.weapon).id) < 0
      ? (E.F.pool() ? Math.floor(E.F.pool().left / ((G.per_shot_by_id || {})[(u.weapon.of || u.weapon).id] || 1)) : null) : null;
    E.F.aiStep(u); g++; R.steps++;
    for (let j = n0; j < S.log.length; j++) { const e = S.log[j], v = E.F.byId(e.id); if (!v || v.side !== 'you') continue;
      if (e.t === 'dry') R.dry++; if (e.t === 'reload') R.reloads++; if (e.t === 'swap') R.swaps++;
      if (e.t === 'attack' && e.arm === 'fists') R.fists++;
      if (e.t === 'attack' && e.shot && !e.astray && !e.sweep && !e.burst) { R.shots++; if (v === u && could === 0) R.atNone.push(v.name + ' ' + e.arm + ' r' + S.round); } }
    const P = E.F.pool();
    if (P) { if (P.left < 0) R.under++; if (last != null && P.left > last) R.up++; last = P.left;
      if (P.left === 0) D.mine.forEach(v => { if (E.F.onField(v) && v.weapon && !v.weapon.fists && E.F.roundsFull(v.weapon) != null && G.consumable.indexOf((v.weapon.of || v.weapon).id) < 0) R.handAtNone.push(v.name + ' ' + v.weapon.id); }); }
  }
  R.left = E.F.pool() ? E.F.pool().left : null; R.S = S; R.mine = D.mine; R.theirs = D.theirs;
  return R;
}
const EVERY_KIND = [   /* every class of gun of his: the pistol, the rifle, the shotgun, the submachine gun, the assault rifle, the belt-fed, the rocket */
  { name: 'YOU', background: 'hunter', level: 3, gear: { main: 'snub_revolver', bag: ['bludgeon'] } },
  { name: 'LUPE', background: 'hunter', level: 3, gear: { main: 'lever_rifle', bag: [] } },
  { name: 'TAVO', background: 'butcher', level: 3, gear: { main: 'pump_shotgun', bag: ['bludgeon'] } },
  { name: 'NENA', background: 'hunter', level: 3, gear: { main: 'box_smg', bag: [] } },
  { name: 'CHAVA', background: 'hunter', level: 3, gear: { main: 'kalash', bag: ['bludgeon'] } },
  { name: 'BETO', background: 'butcher', level: 3, gear: { main: 'belt_fed', bag: [] } },
  { name: 'RAFA', background: 'hunter', level: 3, gear: { main: 'rocket_launcher', bag: ['bludgeon'] } },
  { name: 'CHUY', background: 'apprentice', level: 3, gear: { main: null, bag: ['snub_revolver'] } }];

(function main() {
  const t0 = Date.now();
  /* Z1: every gun of his at zero, by hand */
  const zeroByHand = (patch) => {
    const DB = make().ctx.DB, rows = DB.weapons.rows.filter(r => { const F0 = make().F; return F0.roundsFull(r) != null && G.consumable.indexOf(r.id) < 0; });
    const bad = [], seen = [];
    rows.forEach(r => [true, false].forEach(withOld => {
      const E = make(patch);
      const D = deal(E, { stock: 0, old: withOld ? { YOU: { [r.id]: [10] } } : null, company: [{ name: 'YOU', background: 'hunter', level: 3, gear: { main: r.id, bag: ['bludgeon'] } }] });
      const u = D.mine[0], t = D.theirs[0], slungAtBell = !!(u.weapon && u.weapon.fists && u.slung && (u.slung.of || u.slung).id === r.id);
      /* brought back into his hands the way the fight brings a gun out (the swap's own state put back), then a shot and a reload asked for */
      if (u.slung) { const st = u.slungState || {}; u.weapon = u.slung; u.ammo = st.ammo; u.ammoMax = st.ammoMax; u.loaded = st.loaded; u.rounds = st.rounds; u.roundsMax = st.roundsMax; }
      aim(E, u, t, 2); const shot = E.F.strike(u, t), rel = E.F.canReload(u) && E.F.reload(u);
      const E2 = make(patch);
      const D2 = deal(E2, { stock: 0, old: withOld ? { YOU: { [r.id]: [10] } } : null, company: [{ name: 'YOU', background: 'hunter', level: 3, gear: { main: 'bludgeon', bag: [r.id] } }] });
      const u2 = D2.mine[0], slot = (u2.bag || []).findIndex(b => b && (b.of || b).id === r.id); aim(E2, u2, D2.theirs[0], 1);
      const out = slot >= 0 && E2.F.canSwap(u2, slot);
      E.F.S.over = true; const st = E.F.settleRounds();
      seen.push(r.id);
      if (!slungAtBell || shot || rel || out || count(E) !== 0 || (st && st.used)) bad.push(r.id + (withOld ? ' (old record 10)' : ' (no record)') + ': ' + [!slungAtBell ? 'in his hands at the bell' : '', shot ? 'FIRED' : '', rel ? 'RELOADED' : '', out ? 'out of his bag' : '', count(E) !== 0 ? 'count ' + count(E) : ''].filter(Boolean).join(', '));
    }));
    return { bad, guns: rows.length, seen: seen.length };
  };
  { const Z = zeroByHand();
    check(Z.guns >= 30 && !Z.bad.length, 'Z1', 'EVERY GUN OF HIS AT ZERO: ' + Z.guns + ' guns, each with his name\'s old record of 10 and with none (' + Z.seen + ' fights): ' + (Z.bad.length ? Z.bad.length + ' LEAK (' + Z.bad.slice(0, 4).join('; ') + ')' : 'every one slung at the bell, no shot by hand, no reload, never out of his bag, the count 0 after')); }
  /* Z2: AUTO at zero */
  { const E = make(); let shots = 0, rel = 0, melee = 0, fights = 0, after = [], atNone = [];
    for (let f = 0; f < 10; f++) { const R = auto(E, { seed: 300 + f, stock: 0, old: { YOU: { snub_revolver: [10] }, BETO: { belt_fed: [100] } }, company: EVERY_KIND }); fights++;
      shots += R.shots; rel += R.reloads; melee += R.fists + R.swaps; atNone = atNone.concat(R.atNone); E.F.S.over = true; E.F.settleRounds(); after.push(count(E)); }
    check(fights === 10 && shots === 0 && rel === 0 && melee > 0 && after.every(c => c === 0), 'Z2', 'ON AUTO AT ZERO: ' + fights + ' fights, 8 men carrying every class of gun at a count of 0: shots of his ' + shots + ', reloads ' + rel + ', blows with his fists and swaps to his bag ' + melee + ', the count after ' + Array.from(new Set(after)).join('/')); }
  /* Z3: AUTO at 40 */
  { const E = make(); let shots = 0, atNone = [], under = 0, up = 0, hand = [], dryAll = 0, fights = 0, spentAll = 0;
    for (let f = 0; f < 10; f++) { const R = auto(E, { seed: 400 + f, stock: 40, company: EVERY_KIND }); fights++;
      shots += R.shots; atNone = atNone.concat(R.atNone); under += R.under; up += R.up; hand = hand.concat(R.handAtNone); if (R.left === 0) dryAll++; spentAll += R.left0 - R.left; }
    check(fights === 10 && shots > 0 && !atNone.length && !under && !up && !hand.length && dryAll > 0, 'Z3', 'EVERY ROUND FIRED SPENDS ONE, LIVE: ' + fights + ' fights on AUTO at 40, ' + shots + ' shots of his, ' + spentAll + ' rounds out of the pool; a shot with nothing in the pool for it ' + atNone.length + (atNone.length ? ' (' + atNone.slice(0, 3).join('; ') + ')' : '') +
      '; the pool under 0 ' + under + ', up ' + up + '; ran dry in ' + dryAll + ' fights, a gun still in a hand at none ' + hand.length + (hand.length ? ' (' + hand.slice(0, 3).join('; ') + ')' : '')); }
  /* Z4: a burst is its rounds */
  const burst = (patch, stock) => { const E = make(patch); const D = deal(E, { stock: stock, company: [{ name: 'BETO', background: 'butcher', level: 3, gear: { main: 'belt_fed', bag: [] } }] });
    const u = D.mine[0], t = D.theirs[0], m0 = u.ammo, p0 = E.F.pool().left; aim(E, u, t, 2); const n0 = E.F.S.log.length; E.F.strike(u, t);
    const ev = E.F.S.log.slice(n0).filter(e => e.t === 'skill' && e.skill === 'burst')[0];
    return { mag: m0 - (u.weapon.fists ? (u.slungState ? u.slungState.ammo : 0) : u.ammo), pool: p0 - E.F.pool().left, n: ev ? ev.n : 1, slung: !!u.weapon.fists, left: E.F.pool().left, b: u.slung || u.weapon }; };
  { const A = burst(null, 40), B = burst(null, 5), shape = (make().ctx.DB.weapons.rows.find(r => r.id === 'belt_fed') || {}).burst;
    check(shape === 6 && A.mag === 6 && A.pool === 6 && A.n === 6 && !A.slung && B.mag === 5 && B.pool === 5 && B.left === 0 && B.slung, 'Z4',
      'A BURST IS ITS ROUNDS: the belt-fed (a burst of ' + shape + ') at 40 fires ' + A.n + ' (its magazine down ' + A.mag + ', the count down ' + A.pool + '); at FIVE one press fires ' + B.pool + ' (magazine down ' + B.mag + ', the count down ' + B.pool + ' to ' + B.left + '; the press\'s own word says ' + B.n + (B.n === B.pool ? '' : ', burstOn\'s early return skips its emit when the rounds run out: COMBAT ELEVEN\'s row') + '), then ' + (B.slung ? 'the gun on its sling' : 'STILL IN HIS HANDS')); }
  /* Z5: one pool for the company */
  const onePool = (patch) => { const E = make(patch); const D = deal(E, { stock: 3, company: [{ name: 'YOU', background: 'hunter', level: 3, gear: { main: 'snub_revolver', bag: [] } }, { name: 'LUPE', background: 'hunter', level: 3, gear: { main: 'lever_rifle', bag: [] } }] });
    const [p, r] = D.mine, t = D.theirs[0], rBefore = r.rounds; let fired = 0;
    for (let i = 0; i < 8; i++) { aim(E, p, t, 2); if (!E.F.strike(p, t)) break; fired++; }
    const dryRifle = E.F.S.log.some(e => e.t === 'dry' && e.id === r.id);
    aim(E, r, t, 2); const rifleShot = !r.weapon.fists && E.F.strike(r, t);
    return { fired, rBefore, rifleSlung: !!r.weapon.fists, dryRifle, rifleShot: !!rifleShot, left: E.F.pool().left }; };
  { const Z = onePool();
    check(Z.rBefore === 3 && Z.fired === 3 && Z.left === 0 && Z.rifleSlung && Z.dryRifle && !Z.rifleShot, 'Z5', 'ONE POOL FOR THE WHOLE COMPANY: a count of 3 shared (the rifle man saw ' + Z.rBefore + '); the pistol fired ' + Z.fired + ', the count ' + Z.left + '; the rifle man ' + (Z.rifleSlung ? 'slung his gun the same moment' + (Z.dryRifle ? ' (his \'dry\')' : ' (NO \'dry\' for him)') : 'STILL HOLDS A LOADED-LOOKING GUN') + (Z.rifleShot ? ' and FIRED' : ', never fired')); }
  /* Z6: the magazine is filled from the pool */
  { const E = make(); const D = deal(E, { stock: 2, company: [{ name: 'YOU', background: 'hunter', level: 3, gear: { main: 'snub_revolver', bag: [] } }] }); const u = D.mine[0], t = D.theirs[0], mag = u.weapon.mag, in2 = u.ammo;
    let f2 = 0; for (let i = 0; i < 6; i++) { aim(E, u, t, 2); if (!E.F.strike(u, t)) break; f2++; } aim(E, u, t, 2); const re2 = E.F.canReload(u);
    const E7 = make(); const D7 = deal(E7, { stock: 7, company: [{ name: 'YOU', background: 'hunter', level: 3, gear: { main: 'snub_revolver', bag: [] } }] }); const v = D7.mine[0], t7 = D7.theirs[0], in7 = v.ammo;
    let f7 = 0; for (let i = 0; i < 9; i++) { aim(E7, v, t7, 2); if (!E7.F.strike(v, t7)) break; f7++; } aim(E7, v, t7, 2); const ok7 = E7.F.canReload(v) && E7.F.reload(v), got = v.ammo;
    check(mag === 5 && in2 === 2 && f2 === 2 && !re2 && in7 === 5 && f7 === 5 && ok7 && got === 2, 'Z6', 'THE MAGAZINE IS FILLED FROM THE POOL: a magazine of ' + mag + ' at a count of 2 walks in with ' + in2 + ', fires ' + f2 + ', reload after ' + (re2 ? 'ALLOWED' : 'refused') + '; at 7: ' + in7 + ' in it, ' + f7 + ' shots, the reload loads ' + got + ' (never ' + mag + ')'); }
  /* Z7: when the fight ends */
  { const E = make(); const R = auto(E, { seed: 410, stock: 40, company: EVERY_KIND }); const fired = R.left0 - R.left;
    const s = JSON.parse(E.ls.getItem(SUP)); s.rounds += 6; E.ls.setItem(SUP, JSON.stringify(s));   /* a stall's +6 in between */
    E.F.S.over = true; const out = E.F.settleRounds(), c1 = count(E), again = E.F.settleRounds(), c2 = count(E);
    const N = make(); deal(N, { stock: null, company: EVERY_KIND.slice(0, 2) }); N.F.S.over = true; N.F.settleRounds();
    check(fired > 0 && out && out.used === fired && c1 === 46 - fired && c2 === c1 && again === out && N.ls.getItem(SUP) === null, 'Z7', 'WHEN THE FIGHT ENDS: ' + fired + ' rounds fired out of 40; the count with a stall\'s +6 in between ' + (out ? out.stockBefore : '?') + ' -> ' + c1 + ' (' + (46 - fired) + ' owed); a second settle ' + (c2 === c1 ? 'takes nothing more' : 'TOOK AGAIN') + '; a board with no count ' + (N.ls.getItem(SUP) === null ? 'writes none' : 'WROTE ONE')); }
  /* Z8: the one number */
  { const E = make(); const D = deal(E, { stock: G.low_at + 2, company: [{ name: 'YOU', background: 'hunter', level: 3, gear: { main: 'snub_revolver', bag: [] } }] }); const u = D.mine[0], t = D.theirs[0];
    const seq = []; let wrong = 0; for (let i = 0; i < 40; i++) { const P = E.F.pool(); seq.push(P.left + (P.low ? 'L' : '') + (P.dry ? 'D' : '')); if (P.left !== G.low_at + 2 - u.shotsSpent || P.low !== (P.left > 0 && P.left <= G.low_at) || P.dry !== (P.left === 0)) wrong++;
      if (P.dry) break; aim(E, u, t, 2); if (E.F.emptyGun(u) && E.F.canReload(u)) { E.F.reload(u); continue; } if (!E.F.strike(u, t)) break; }
    const N = make(); deal(N, { stock: null, company: [{ name: 'YOU', background: 'hunter', level: 3, gear: { main: 'snub_revolver', bag: [] } }] });
    const ui = fs.readFileSync(path.join(ROOT, 'slices/bohemia_ui_materials.js'), 'utf8'), bar = /function supplyCounts\(\)[\s\S]{0,900}bohemia\.supplies\.v1/.test(ui) && /SUPPLY_RIG = \{[^}]*rounds/.test(ui);
    check(G.low_at > 0 && !wrong && /D$/.test(seq[seq.length - 1]) && seq.some(x => /L$/.test(x)) && N.F.pool() === null && bar, 'Z8', 'THE ONE NUMBER: FIGHT.pool() shot by shot ' + seq.join(' ') + ' (low at ' + G.low_at + ' or fewer; ' + wrong + ' wrong); no count, ' + JSON.stringify(N.F.pool()) + '; the map\'s bar ' + (bar ? 'reads the same count' : 'DOES NOT READ IT')); }
  /* Z9: the pool travels with the men */
  { const ls = store(), E = make(null, ls); const R = auto(E, { seed: 420, stock: 40, company: EVERY_KIND }); void R;
    const E2 = make(null, ls); deal(E2, { stock: 40, company: EVERY_KIND }); const snap = E.F.freeze(); E2.F.thaw(snap, false);
    const E3 = make(null, ls); E3.F.thaw(snap, false);   /* the odds' copy: never dealt, thawed straight from the snapshot */
    check(E.F.pool().left < 40 && E2.F.pool().left === E.F.pool().left && E3.F.pool().left === E.F.pool().left, 'Z9', 'THE POOL TRAVELS WITH THE MEN: the fight at ' + E.F.pool().left + ' of 40; a kept fight dealt again and thawed reads ' + E2.F.pool().left + ', the odds\' copy ' + E3.F.pool().left); }
  /* Z10: their side */
  { const E = make(); let theirCount = 0, fights = 0; for (let f = 0; f < 6; f++) { const R = auto(E, { seed: 300 + f, stock: 40, company: EVERY_KIND }); fights++;
      theirCount += R.theirs.filter(t => t.rounds != null && !(t.strapped && t.weapon && t.weapon.id === t.strapped)).length; }
    check(fights === 6 && theirCount === 0, 'Z10', 'THEIR SIDE IS AS IT WAS: their men carrying a count of rounds ' + theirCount + ' in ' + fights + ' fights (their quivers are endless; the waistband pistol\'s few, rule 489(a), are not a quiver)'); }
  /* N2: only the weapon in his hands fires */
  const hands = (patch) => { const E = make(patch); const D = deal(E, { stock: 40, company: [{ name: 'CHUY', background: 'apprentice', level: 3, gear: { main: null, bag: ['snub_revolver'] } }] }); const u = D.mine[0], t = D.theirs[0];
    const fists0 = !!u.weapon.fists; aim(E, u, t, 2); const before = E.F.strike(u, t), slot = (u.bag || []).findIndex(b => b && (b.of || b).id === 'snub_revolver');
    aim(E, u, t, 2); const sw = slot >= 0 && E.F.swap(u, slot); u.ap = u.apTurn; const after = E.F.strike(u, t);
    return { fists0, before: !!before, sw: !!sw, after: !!after, w: u.weapon && u.weapon.id }; };
  { const H = hands();
    check(H.fists0 && !H.before && H.sw && H.after, 'N2', 'ONLY THE WEAPON IN HIS HANDS FIRES: an empty hand ' + (H.fists0 ? 'is his fists' : 'WAS HANDED A GUN') + '; a shot two tiles off with his bag\'s pistol ' + (H.before ? 'FIRED' : 'refused') + '; after the swap ' + (H.after ? 'it fires' : 'it does not fire')); }
  /* N7: the card shows the pool */
  { const E = make(); const D = deal(E, { stock: 12, company: [{ name: 'YOU', background: 'hunter', level: 3, gear: { main: 'lever_rifle', bag: [] } }] }); const c = E.F.carried(D.mine[0]);
    const src = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_FIGHT.html'), 'utf8'), at = src.indexOf('function cardSays(v)'), blk = at >= 0 ? src.slice(at, at + 1600) : '';
    const ph = fs.readFileSync(path.join(ROOT, 'slices/bohemia_phone.js'), 'utf8'), reads = /FIGHT\.carried\(v\)/.test(blk) && /carry: /.test(blk) && /M\.carry/.test(ph);
    check(!!c && c.left === 12 && c.of === 12 && reads, 'N7', 'THE CARD SHOWS THE POOL: a rifle at a count of 12 reads ' + (c ? c.left + ' of ' + c.of : 'NOTHING') + '; the card\'s writer ' + (reads ? 'puts FIGHT.carried on the card' : 'DOES NOT PUT FIGHT.carried ON THE CARD')); }
  /* N8: the turn count goes home */
  const homeKeys = (src) => { const a = src.indexOf('function homeMessage(result)'), b = src.indexOf('\n}\n', a), body = a >= 0 ? src.slice(a, b) : '';
    let depth = 0; const keys = [], re = /[{}()\[\]]|(?:^|[,{\s])rounds:/g; let m;
    while ((m = re.exec(body))) { const t = m[0]; if ('{(['.indexOf(t) >= 0) depth++; else if ('})]'.indexOf(t) >= 0) depth--; else if (depth === 2) keys.push(m.index); }
    return { body, keys, ammo: /\bammo: \(function \(\) \{ try \{ return FIGHT\.settleRounds\(\); \}/.test(body), turn: /\brounds: S\.round,/.test(body) }; };
  { const src = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_FIGHT.html'), 'utf8'), H = homeKeys(src);
    const P = homeKeys(src.replace('    ammo: (function () { try { return FIGHT.settleRounds();', '    rounds: (function () { try { return FIGHT.settleRounds();'));
    check(P.keys.length === 2, 'N8p', 'planted: the ammo report back under \'rounds\' is caught (' + P.keys.length + ' \'rounds\' keys)');
    check(!!H.body && H.keys.length === 1 && H.ammo && H.turn, 'N8', 'THE FIGHT\'S TURN COUNT STILL GOES HOME: the home message carries ' + H.keys.length + ' \'rounds\' key' + (H.keys.length === 1 ? '' : 's') + (H.turn ? ' (the turn count)' : ' (NOT the turn count)') + '; the ammo report rides as ' + (H.ammo ? '\'ammo\'' : 'SOMETHING ELSE')); }
  /* plants */
  { const Z = zeroByHand(PLANT_LOAD); const E = make(PLANT_LOAD); const R = auto(E, { seed: 300, stock: 0, company: EVERY_KIND });
    check(Z.bad.length > 0 && R.shots > 0, 'Z1p', 'planted: the old per-gun load back (a gun walks in full whatever the count) is caught: ' + Z.bad.length + ' leaks by hand, ' + R.shots + ' shots on AUTO at 0'); }
  { const B = burst(PLANT_SPEND, 5), Z = onePool(PLANT_SPEND);
    check(B.pool !== 5 || Z.left !== 0 || Z.fired !== 3, 'Z4p', 'planted: the pool not spent is caught (the burst at five took ' + B.pool + ' from the count; the shared count ' + Z.left + ' after ' + Z.fired + ' shots)'); }
  { const Z = onePool(PLANT_SLING); check(!Z.rifleSlung || !Z.dryRifle, 'Z5p', 'planted: the others not slung at none is caught (the rifle man ' + (Z.rifleSlung ? 'slung' : 'still holds his gun') + ')'); }
  { const H = hands(PLANT_HAND); check(!H.fists0, 'N2p', 'planted: the empty hand handed his place\'s gun is caught (he starts with ' + H.w + ')'); }
  console.log('NO AMMO, NO SHOT (ONE AMMO POOL): ' + pass + ' passed, ' + fail + ' failed (' + Math.round((Date.now() - t0) / 1000) + ' s)');
  process.exit(fail ? 1 : 0);
})();
