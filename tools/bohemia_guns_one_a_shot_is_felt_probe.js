#!/usr/bin/env node
/* A SHOT IS FELT, MEASURED (GUNS ONE 12/15, VAMILY rule 663 (a) to (g), ask rows 1230, 1238, 1254). The live fight's own rules in node
   (tools/bohemia_fight_headless.js), AUTO both sides, many seeds, his late save's company (the coordinator's day-52 save: his three
   founders and nine hires at their levels, tools/bohemia_coordinator_late_save_eyes.js), dressed the way he says he dresses them ('I always
   make sure my guys get the best armor'): every man in good armour, the founders with their pistols and shields.

   TWO SETUPS, each over the seeds:
     armored  his twelve in good armour against a band heavy with guns (rifles, shotguns, their melee): every shot at a man of his is
              written (the chance, hit or miss, what it took, whether his armour held, whether his shield made the miss), every change of
              his nerve and why, and the most rungs any one man of his fell in a single round of their fire.
     swarm    the same, but before round one two of his melee men stand beside each of their gunners (the swarm he asked about), and
              two of theirs beside each of his gunmen (the other way round): every shot a gunman fires with a man in his face is written
              (did he shoot the man in his face or a man past him, and at what chance), for both sides.
   node tools/bohemia_guns_one_a_shot_is_felt_probe.js [seeds=40] [out.json]                        (about 1 s a fight) */
'use strict';
const path = require('path'), fs = require('fs');
const { engine } = require(path.join(__dirname, 'bohemia_fight_headless.js'));
const N = Number(process.argv[2] || 40), OUT = process.argv[3] || null;

/* the attack event carries the roll and the shield's share of the chance (the build adds both; before it, this probe splices them in its
   own memory copy so the BEFORE is measured the same way) */
const PATCH = function (rules) {
  const built = rules.indexOf('res.shieldPts =') >= 0;   /* the build works out the shield's points itself (A SHOT IS FELT) */
  if (!built) rules = rules.replace("const res = { by: a.id, to: t.id, chance: hc.chance,", "let __sp = 0; if (isRanged(a.weapon) && t.shield) { const __k = t.shield; t.shield = null; try { __sp = Math.max(0, hitChance(a, t, skill).chance - hc.chance); } finally { t.shield = __k; } }\n    const res = { shieldPts: __sp, by: a.id, to: t.id, chance: hc.chance,");
  return rules.replace("shot: isRanged(a.weapon), ", "shot: isRanged(a.weapon), roll: r.roll, shieldPts: r.shieldPts || 0, ");
};
const ctx = engine({ patch: PATCH }), F = ctx.FIGHT;
/* OFF=1: the fight as it was (ours.a_shot_is_felt.on false: every leg of the build is behind it), the BEFORE on the same tree */
if (process.env.OFF && ctx.DB.ours.a_shot_is_felt) ctx.DB.ours.a_shot_is_felt.value.on = false;
/* SF='{"nerve":{"rungs_a_round":0}}': any trial of the row's numbers, merged in memory (the table untouched); SETUPS=armored: one setup */
if (process.env.SF) { const T = JSON.parse(process.env.SF), V = ctx.DB.ours.a_shot_is_felt.value; Object.keys(T).forEach(k => Object.assign(V[k], T[k])); }
/* NERVE=hit,near_miss,near_pts: a trial of the nerve's numbers without touching the table */
if (process.env.NERVE) { const q = process.env.NERVE.split(',').map(Number), N = ctx.DB.ours.a_shot_is_felt.value.nerve; N.hit = q[0]; N.near_miss = q[1]; if (q.length > 2) N.near_pts = q[2]; }

const MEN = [   /* his late save (the dump of a real road fight off it, 12/15): background, level, and the kit he buys */
  { name: 'YOU', background: 'companion_2hand', level: 9, gear: { main: 'dagger', off: 'wooden_shield', body: 'reinforced_mail_hauberk', head: 'kettle_hat_with_mail' } },
  { name: 'DESI', background: 'companion_1hand', level: 9, gear: { main: 'dagger', off: 'heater_shield', body: 'reinforced_mail_hauberk', head: 'kettle_hat_with_mail' } },
  { name: 'RAUL', background: 'companion_ranged', level: 9, gear: { main: 'lever_rifle', body: 'mail_hauberk', head: 'kettle_hat_with_mail' } },
  { name: 'THE ROAD KNIGHT', background: 'hedge_knight', level: 9, gear: { main: 'greatsword', body: 'coat_of_plates', head: 'decorated_full_helm' } },
  { name: 'THE BLADE', background: 'swordmaster', level: 8, gear: { main: 'longsword', body: 'coat_of_scales', head: 'flat_top_with_mail' } },
  { name: 'THE GUN FOR HIRE', background: 'sellsword', level: 9, gear: { main: 'kalash', body: 'reinforced_mail_hauberk', head: 'kettle_hat_with_mail' } },
  { name: 'OLD SARGE', background: 'retired_soldier', level: 8, gear: { main: 'arming_sword', off: 'kite_shield', body: 'coat_of_scales', head: 'nasal_helmet_with_closed_mail' } },
  { name: 'WILD ONE', background: 'wildman', level: 8, gear: { main: 'two_handed_mace', body: 'scale_armor', head: 'kettle_hat_with_mail' } },
  { name: 'THE PIT', background: 'gladiator', level: 8, gear: { main: 'fighting_axe', off: 'heater_shield', body: 'coat_of_scales', head: 'gladiator_helmet' } },
  { name: 'THE HUNTER', background: 'hunter', level: 8, gear: { main: 'scoped_deer_rifle', body: 'mail_hauberk', head: 'kettle_hat_with_mail' } },
  { name: 'THE BUTCHER', background: 'butcher', level: 7, gear: { main: 'military_cleaver', off: 'kite_shield', body: 'reinforced_mail_hauberk', head: 'kettle_hat_with_mail' } },
  { name: 'THE MASON', background: 'mason', level: 7, gear: { main: 'two_handed_hammer', body: 'scale_armor', head: 'flat_top_with_mail' } }];
/* the bands: their gunmen (the crossbow row is our RIFLE, the handgonne our SHOTGUN) with the brigands' melee in front */
const BANDS = [
  ['house_crossbow', 'house_crossbow', 'brigand_marksman', 'brigand_marksman', 'casino_gunner', 'brigand_raider', 'brigand_raider', 'brigand_marauder', 'brigand_marauder', 'brigand_raider'],
  ['arbalester', 'arbalester', 'house_crossbow', 'taker_darter', 'casino_gunner', 'casino_gunner', 'brigand_raider', 'brigand_raider', 'brigand_marauder', 'brigand_leader'],
  ['brigand_marksman', 'brigand_marksman', 'brigand_marksman', 'house_crossbow', 'house_crossbow', 'brigand_raider', 'brigand_raider', 'brigand_raider', 'brigand_marauder', 'brigand_marauder']];
const KINDS = ['suburb', 'freeway', 'strip', 'desert'];
const gun = (u) => F.isRanged(u.weapon);

function free(x, y, me) { const S = F.S; return x >= 0 && y >= 0 && x < S.w && y < S.h && F._t.passable(x, y) && !S.units.some(o => o !== me && F.onField(o) && o.x === x && o.y === y); }
/* stand m on a free tile beside g (same storey where it can) */
function standBeside(m, g) {
  const ring = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
  for (const d of ring) { const x = g.x + d[0], y = g.y + d[1]; if (free(x, y, m) && F.level(x, y) === F.level(g.x, g.y)) { m.x = x; m.y = y; return true; } }
  for (const d of ring) { const x = g.x + d[0], y = g.y + d[1]; if (free(x, y, m)) { m.x = x; m.y = y; return true; } }
  return false;
}

function oneFight(seed, setupKind) {
  ctx.setSeed(seed);
  const band = BANDS[seed % BANDS.length];
  F.setup({ auto: true, formation: null, seed, kind: KINDS[seed % KINDS.length], night: false, deploy: false, company: MEN.map(m => JSON.parse(JSON.stringify(m))), cap: 12, band, party: { band } });
  const S = F.S, mine = S.units.filter(v => v.side === 'you'), theirs = S.units.filter(v => v.side === 'them');
  if (setupKind === 'swarm') {
    const used = new Set();
    const swarm = (shooters, melee) => shooters.forEach(g => { let n = 0; for (const m of melee) { if (n >= 2) break; if (used.has(m.id)) continue; if (standBeside(m, g)) { used.add(m.id); n++; } } });
    swarm(theirs.filter(gun), mine.filter(v => !gun(v)));
    swarm(mine.filter(gun), theirs.filter(v => !gun(v)));
  }
  const rec = { shots: [], nerve: [], rounds: 0, result: null, faceShots: [] };
  let seen = 0, guard = 0, roundDrop = {};
  const STATES = ['Unbreakable', 'Confident', 'Steady', 'Wavering', 'Breaking', 'Fleeing'];
  const lastMorale = {}; S.units.forEach(u => { lastMorale[u.id] = u.morale; });
  while (!S.over && guard < 60000) {
    const u = F.current(); if (!u) break;
    /* where every man stands as this step begins: a shot's engaged-ness is read from here */
    const at = {}; S.units.forEach(v => { at[v.id] = { x: v.x, y: v.y }; });
    F.aiStep(u); guard++;
    for (; seen < S.log.length; seen++) {
      const e = S.log[seen];
      if (e.t === 'attack' && e.shot && !e.astray && !e.sweep) {
        const a = F.byId(e.id), t = F.byId(e.to); if (!a || !t) continue;
        const pa = at[a.id] || a, pt = at[t.id] || t;
        const d = Math.max(Math.abs(pa.x - pt.x), Math.abs(pa.y - pt.y));
        const ring = S.units.filter(f => f.side !== a.side && F.onField(f) && f.morale !== 'Fleeing' && !f.stunned && !F.isRanged(f.weapon) && !F.isGun(f.weapon)
          && Math.max(Math.abs((at[f.id] || f).x - pa.x), Math.abs((at[f.id] || f).y - pa.y)) === 1);
        const s = { side: a.side, d, chance: e.chance, hit: e.hit, hp: e.hp || 0, armour: e.armour || 0, roll: e.roll, shieldPts: e.shieldPts || 0,
          tShield: !!(t.shield || t.shieldSplit || e.save), tArmB: t.armB, tArmH: t.armH, engaged: ring.length > 0, round: e.round, weapon: a.weapon.id };
        s.shieldSave = e.save !== undefined ? !!e.save : !e.hit && t.shield && typeof e.roll === 'number' && e.roll <= e.chance + (e.shieldPts || 0);
        s.armourHeld = e.hit && (e.head ? t.armH : t.armB) > 0;
        rec.shots.push(s);
        if (ring.length) rec.faceShots.push({ side: a.side, d, chance: e.chance, atFace: d === 1, ringN: ring.length, hit: e.hit });
      }
      if (e.t === 'morale') {
        const u2 = F.byId(e.id); if (!u2) continue;
        const was = lastMorale[u2.id], fell = STATES.indexOf(e.to) - STATES.indexOf(was); lastMorale[u2.id] = e.to;
        rec.nerve.push({ side: u2.side, why: e.why, to: e.to, fell, round: e.round });
        if (fell > 0) { const k = u2.id + ':' + e.round; roundDrop[k] = (roundDrop[k] || 0) + fell; }
      }
    }
  }
  rec.rounds = S.round; rec.result = S.result;
  rec.maxRoundDrop = Object.keys(roundDrop).reduce((m, k) => Math.max(m, roundDrop[k]), 0);
  rec.roundDrops = roundDrop;
  rec.mine = S.units.filter(v => v.side === 'you').map(v => ({ id: v.id, armB: v.armB, armBMax: v.armBMax, shield: !!v.shield, split: !!v.shieldSplit, down: !!(v.down || v.dead), low: STATES.indexOf(v.nerveLow != null ? STATES[v.nerveLow] : v.morale) }));
  rec.theirsDown = S.units.filter(v => v.side === 'them' && (v.dead || v.down)).length;
  return rec;
}

function sum(recs) {
  const all = [].concat.apply([], recs.map(r => r.shots));
  const atHim = all.filter(s => s.side === 'them');
  const armouredHits = atHim.filter(s => s.armourHeld);
  const hp = armouredHits.map(s => s.hp);
  const shieldMen = atHim.filter(s => s.tShield);
  const face = [].concat.apply([], recs.map(r => r.faceShots));
  const bySide = (side) => { const f = face.filter(x => x.side === side); const past = f.filter(x => !x.atFace);
    return { engagedShots: f.length, atTheManInHisFace: f.length - past.length, pastHim: past.length, pastChanceMean: past.length ? +(past.reduce((m, x) => m + x.chance, 0) / past.length).toFixed(1) : null,
      faceChanceMean: f.length - past.length ? +(f.filter(x => x.atFace).reduce((m, x) => m + x.chance, 0) / (f.length - past.length)).toFixed(1) : null }; };
  const nerve = [].concat.apply([], recs.map(r => r.nerve)).filter(n => n.side === 'you');
  const whyCount = {}; nerve.forEach(n => { if (n.fell > 0) whyCount[n.why] = (whyCount[n.why] || 0) + 1; });
  return {
    fights: recs.length, won: recs.filter(r => r.result === 'won').length, roundsMean: +(recs.reduce((m, r) => m + r.rounds, 0) / recs.length).toFixed(1),
    shotsAtHisMen: atHim.length, hitRate: +(atHim.filter(s => s.hit).length / Math.max(1, atHim.length) * 100).toFixed(1),
    hitsArmourHeld: armouredHits.length, hpWhenArmourHeld: { mean: hp.length ? +(hp.reduce((m, x) => m + x, 0) / hp.length).toFixed(2) : null, ones: hp.filter(x => x <= 1).length, zeroToTwo: hp.filter(x => x <= 2).length },
    armourChewedMean: armouredHits.length ? +(armouredHits.reduce((m, s) => m + s.armour, 0) / armouredHits.length).toFixed(1) : null,
    shotsAtShieldMen: shieldMen.length, shieldSaves: shieldMen.filter(s => s.shieldSave).length, shieldPtsMean: shieldMen.length ? +(shieldMen.reduce((m, s) => m + s.shieldPts, 0) / shieldMen.length).toFixed(1) : null,
    hisNerveFalls: whyCount, hisNerveFallsAll: Object.keys(whyCount).reduce((m, k) => m + whyCount[k], 0),
    hisDownAFight: +(recs.reduce((m, r) => m + r.mine.filter(x => x.down).length, 0) / recs.length).toFixed(2),
    hisWorstWavering: +(recs.reduce((m, r) => m + r.mine.filter(x => x.low >= 3).length, 0) / recs.length).toFixed(2),
    hisWorstBreaking: +(recs.reduce((m, r) => m + r.mine.filter(x => x.low >= 4).length, 0) / recs.length).toFixed(2),
    shieldsSplit: recs.reduce((m, r) => m + r.mine.filter(x => x.split).length, 0),
    wonOnly: (function () { const w = recs.filter(r => r.result === 'won'); const per = (f) => w.length ? +(w.reduce((m, r) => m + r.mine.filter(f).length, 0) / w.length).toFixed(2) : null;
      const gun = w.reduce((m, r) => m + r.nerve.filter(n => n.side === 'you' && n.fell > 0 && (n.why === 'shot' || n.why === 'near_miss')).length, 0);
      return { fights: w.length, down: per(x => x.down), wavering: per(x => x.low >= 3), breaking: per(x => x.low >= 4), gunFallsAFight: w.length ? +(gun / w.length).toFixed(2) : null, roundsMean: w.length ? +(w.reduce((m, r) => m + r.rounds, 0) / w.length).toFixed(1) : null }; })(), hisMaxRungsOneRound: Math.max.apply(null, recs.map(r => r.maxRoundDrop)),
    engaged: { theirs: bySide('them'), ours: bySide('you') } };
}

const out = {};
for (const kind of (process.env.SETUPS || 'armored,swarm').split(',')) {
  const recs = []; for (let s = 1; s <= N; s++) recs.push(oneFight(1000 + s, kind));
  out[kind] = sum(recs);
  console.log(kind, JSON.stringify(out[kind]));
}
if (OUT) fs.writeFileSync(OUT, JSON.stringify(out, null, 1));
