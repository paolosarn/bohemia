#!/usr/bin/env node
/* THE CART TURNS TO THE GUN (STAFF 5 12/4; STAFF 4's 12/1 NOT DONE: 'the cart still faces the nearest foe (turning it to the gun needs his
   body to turn too)'; Paolo 11/30, VAMILY rule 502(d): 'My staff are not optimized to be scared of ranged weapons. You know the guys pushing
   the carts and combat'). A camp person's cart goes between him and what would hurt him first: a man of theirs at arm's length (a blow this
   turn), else the closest gun of theirs that sees him within its reach and a step (a strapped pistol too), else the nearest of theirs. His
   standing body turns the same way on the board, so the cart and his body agree.
     T1 THE RULE, in real fights: the real fight's rules headless (tools/bohemia_fight_headless.js), the camp (the cook, the scout, the
        surgeon) against crews that carry guns on day 20 (S13's seeds): at the end of every camp turn his cart faces what cartThreat names;
        of the stops where a gun had him in its sights and no blade was at arm's length, the cart faced a gun at every one (the nearest-rule
        would have faced a gun at only some: printed)
     T2 THE BLADE FIRST: at every stop with a man of theirs at arm's length, the cart faced a man at arm's length
     T3 THE BODY: the board's poseOf turns a standing man with a cart to the rules' cartFace before the nearest-foe turn
     T4 MEASURED: the share of their shots on the camp that hit, and the camp dead, beside the nearest-rule on the same seeds (printed; a
        wire cart is 3 against a shot, so the gain is small and honest)
     P  PLANTED: the nearest-rule (the cart before this) turns T1 red
   node gates/the_cart_turns_to_the_gun_gate.js   Under 2 min */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w ? '  [' + w + ']' : '')); };
const store = {};
global.window = { localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } } };
require(path.join(ROOT, 'engine/bohemia_people_mix.js'));
require(path.join(ROOT, 'engine/bohemia_names.js'));
const CAMP = require(path.join(ROOT, 'engine/bohemia_camp.js'));
const { engine } = require(path.join(ROOT, 'tools/bohemia_fight_headless.js'));
['cook', 'scout', 'surgeon'].forEach(id => CAMP.hire(id));
const staff = CAMP.staff();
const NEW_LOOP = '    for (let i = 0; i < th.length; i++) {   /* nearest first: the first gun that sees him is the closest; sight is read for no other */';
const nearestRule = r => { if (r.indexOf(NEW_LOOP) < 0) throw new Error('THE CART MOVED: no gun search in cartThreat'); return r.replace(NEW_LOOP, '    for (let i = 0; i < 0; i++) {'); };
const men = n => Array.from({ length: n }, () => ({ background: 'daytaler', level: 3 }));
const FIGHTS = 30;
function walk(C, judge) {
  const FF = C.FIGHT, T = FF._t, R = { stops: 0, agree: 0, gunStops: 0, gunFaced: 0, nearGun: 0, bladeStops: 0, bladeFaced: 0, shots: 0, hits: 0, campN: 0, dead: 0 };
  for (let i = 0; i < FIGHTS; i++) {
    C.setSeed(13000 + i);
    FF.setup({ auto: true, formation: null, company: men(8), cap: 12, staff, party: { count: 8, faction: ['brigands', 'water', 'house'][i % 3], days: 20 } });
    let g = 0;
    while (!FF.S.over && g < 20000) { const u = FF.current(); if (!u) break; FF.aiStep(u); g++;
      if (!(u.staff && u.cart && FF.current() !== u && FF.onField(u) && u.morale !== 'Fleeing')) continue;
      R.stops++;
      const th = FF.S.units.filter(f => f.side !== u.side && FF.onField(f) && !f.decoy), d = f => Math.max(Math.abs(f.x - u.x), Math.abs(f.y - u.y));
      const face = f => T.dir8Of(f.x - u.x, f.y - u.y), want = T.cartThreat(u);
      if (want && u.cartFace === face(want)) R.agree++;
      const blades = th.filter(f => d(f) <= 1);
      if (blades.length) { R.bladeStops++; if (blades.some(f => u.cartFace === face(f))) R.bladeFaced++; continue; }
      /* the gun that has him in its sights, read here and not off the rule: within its reach, the storeys and a step, and he is seen;
         the closest by the board's own nearest order */
      const byNear = th.slice().sort((p, q) => Math.abs(p.x - u.x) + Math.abs(p.y - u.y) - Math.abs(q.x - u.x) - Math.abs(q.y - u.y));
      const gun = byNear.find(f => { const w = !f.stunned && T.staffGunOf(f); return !!w && d(f) <= T.rangeOf(f, w) + T.reachUp(f, u) + 1 && T.sees(f, u); });
      if (!gun) continue;
      R.gunStops++; if (u.cartFace === face(gun)) R.gunFaced++;
      if (face(byNear[0]) === face(gun)) R.nearGun++;   /* where the nearest-rule faces the gun too */
    }
    const by = {}; FF.S.units.forEach(v => { by[v.id] = v; });
    FF.S.log.forEach(e => { if (e.t === 'attack' && by[e.to] && by[e.to].staff && by[e.id] && by[e.id].side === 'them' && (T.isRanged(by[e.id].weapon) || e.ranged || e.shot)) { R.shots++; if (e.hit) R.hits++; } });
    FF.S.units.forEach(v => { if (v.staff) { R.campN++; if (v.dead) R.dead++; } });
  }
  return R;
}
const t0 = Date.now();
const own = walk(engine()), ctl = walk(engine({ patch: nearestRule }));
const pc = (a, b) => (100 * a / Math.max(1, b)).toFixed(1) + '%';
ok('T1 THE RULE: over ' + FIGHTS + ' fights the cart faced what would hurt him first at ' + own.agree + ' of ' + own.stops + ' camp stops; with a gun in his sights and no blade at arm\'s length (' + own.gunStops + ' stops) it faced that gun ' + own.gunFaced + ' times (the nearest of theirs was that way at ' + own.nearGun + ')',
  own.stops > 50 && own.agree === own.stops && own.gunStops >= 10 && own.gunFaced === own.gunStops && own.nearGun < own.gunStops, JSON.stringify({ stops: own.stops, agree: own.agree, gun: own.gunStops, faced: own.gunFaced, nearest: own.nearGun }));
ok('T2 THE BLADE FIRST: ' + own.bladeStops + ' stops with a man of theirs at arm\'s length, the cart faced one of them at ' + own.bladeFaced, own.bladeStops > 0 && own.bladeFaced === own.bladeStops);
const html = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_FIGHT.html'), 'utf8'), pose = html.slice(html.indexOf('function poseOf('), html.indexOf('function poseOf(') + 9000);
const bodyAt = pose.indexOf('if (v.cart && v.staff && v.cartFace != null'), foeAt = pose.indexOf('/* standing: he faces the nearest man of theirs');
ok('T3 THE BODY: the board turns a standing man with a cart to the rules\' cartFace, before the nearest-foe turn', bodyAt > 0 && foeAt > bodyAt && /turnTo\(v, v\.cartFace, now\)/.test(pose.slice(bodyAt, foeAt)));
console.log('       T4 MEASURED, the same ' + FIGHTS + ' seeds: their shots on the camp hit ' + pc(own.hits, own.shots) + ' (' + own.hits + ' of ' + own.shots + ') with the cart to the gun, ' + pc(ctl.hits, ctl.shots) + ' (' + ctl.hits + ' of ' + ctl.shots + ') with it to the nearest; the camp dead ' + pc(own.dead, own.campN) + ' against ' + pc(ctl.dead, ctl.campN));
ok('T4 MEASURED: both runs played (shots on the camp in each)', own.shots > 0 && ctl.shots > 0);
ok('P PLANTED: the nearest-rule (the cart before this) faces the gun at only ' + ctl.gunFaced + ' of ' + ctl.gunStops + ' such stops, so T1 reads it red', ctl.gunStops >= 10 && ctl.gunFaced < ctl.gunStops);
console.log('\nTHE CART TURNS TO THE GUN: ' + pass + ' passed, ' + fail + ' failed  (' + ((Date.now() - t0) / 1000).toFixed(0) + ' s)');
process.exit(fail ? 1 : 0);
