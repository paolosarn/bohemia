/* THE CAMP IS THE BLACK BALL  (CREW TWO 12/16/26, VAMILY rule 670(a)(e), amends 468; ask rows 1312, 1313)

   PAOLO 12/16: 'you made it so the retinue people are part of the crew that can still get attacked in combat and I don't really like
   that' and, minutes later: 'I'm down to see them there... it's like Pool like for you to win like you gotta hit that black ball into the
   hole... they're not able to be attacked maybe until everyone else is killed and maybe that it works the other way around too when we
   have to attack caravans'. records/BOHEMIA_CREW_TWO_THE_CAMP_IS_THE_BLACK_BALL_12_16_26.md.

   HEADLESS, the fight's own rules (tools/bohemia_fight_headless.js), his camp from the camp's own book (engine/bohemia_camp.js):
     B1 THE CAP: 14 fighters and 3 of his camp under a cap of 12: 12 fighters stand (YOU among them), 3 of the camp behind them, 2 wait;
        the camp is never in the reserve and never takes a fighter's place
     B2 BEHIND THE LINE: every one of his camp stands behind his back column
     B3 THE BLACK BALL, HIS SIDE: while one fighter of his stands, no man of theirs can strike, shoot or sweep a camp person (canStrike,
        canSweep, strikeWhy says 'black'), no blow's shape catches one, nobody free-swings one going past
     B4 THE BALL GOES IN: with every fighter of his down, his camp CAN be struck
     B5 THEIRS NEVER PICK ONE: 30 whole AUTO fights: not one blow of theirs lands on his camp while a fighter of his is on the board
     B6 THE OTHER WAY ROUND: a caravan he ran down (party.caravan) brings THE DRIVER and THE TRADER, theirs, behind their line, their own
        people's looks, Wavering; a camp of theirs (why contract:camp) brings THE COOK; a beast pack brings nobody
     B7 HIS AUTO NEVER PICKS ONE OF THEIRS: 30 whole AUTO fights on a caravan: no blow of his on their driver or trader while a fighter of
        theirs stands; once their fighters are down, their non-fighters can be struck (and the fight ends with them down or gone)
     B8 AN EVEN FIGHT STAYS SHORT: the caravan fights end inside the old rounds (printed)
   PLANTED: P1 __PLANT_BLACK_BALL_OFF (B3 and B5 red), P2 __PLANT_CAMP_TAKES_THE_CAP (B1 red).
   node gates/the_camp_is_the_black_ball_gate.js [--quick] */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const QUICK = process.argv.includes('--quick');
let pass = 0, fail = 0;
const RED = [];
const ok = (name, cond, why) => { if (cond) pass++; else { fail++; RED.push(name.split(' ')[0]); } console.log((cond ? '  ok   ' : '  FAIL ') + name + (why !== undefined ? '  [' + String(why).slice(0, 300) + ']' : '')); return cond; };
const store = {};
global.window = { localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } } };
require(path.join(ROOT, 'engine/bohemia_people_mix.js'));
require(path.join(ROOT, 'engine/bohemia_names.js'));
const CAMP = require(path.join(ROOT, 'engine/bohemia_camp.js'));
const { engine } = require(path.join(ROOT, 'tools/bohemia_fight_headless.js'));
const W = {}, ctx = engine({ extra: { window: W } }), F = ctx.FIGHT;   /* the fight's own window, for the plants */
function freshCamp(ids) { Object.keys(store).forEach(k => delete store[k]); ids.forEach(id => CAMP.hire(id)); return CAMP.staff(); }
function men(n, lv) { const o = []; for (let i = 0; i < n; i++) o.push({ background: 'daytaler', level: lv || 3 }); return o; }
const mineOf = S => S.units.filter(u => u.side === 'you');
const onF = u => !u.dead && !u.down && !u.fled;
const fightersUp = (S, side) => S.units.some(v => v.side === side && !v.staff && !v.nonFighter && !v.decoy && onF(v));
/* one whole AUTO fight, every blow watched: who struck whom, and whether a fighter of the struck man's side was still up */
function watched(limit) {
  const S = F.S, log = [], st0 = F.strike, sw0 = F.sweep;
  let g = 0;
  const hp = new Map(S.units.map(u => [u.id, u.hp]));
  while (!S.over && g < (limit || 20000)) {
    const u = F.current(); if (!u) break;
    const before = S.units.map(v => ({ v, hp: v.hp, up: onF(v), guard: (v.staff || v.nonFighter) ? fightersUp(S, v.side) : null }));
    F.aiStep(u); g++;
    before.forEach(b => { if ((b.v.staff || b.v.nonFighter) && (b.v.hp < b.hp || (b.up && !onF(b.v) && !b.v.fled))) log.push({ by: u.side, on: b.v.side, who: b.v.name, guarded: b.guard }); });
  }
  return { S, log, steps: g };
}
function plant(flag, on) { W[flag] = !!on; }

/* B1, B2 THE CAP AND BEHIND THE LINE */
function legCap(tag) {
  const staff = freshCamp(['cook', 'scout', 'surgeon']);
  ctx.setSeed(11); F.setup({ auto: true, formation: null, company: men(14), cap: 12, staff, party: { count: 8, faction: 'brigands', days: 4 } });
  const m = mineOf(F.S), fighters = m.filter(u => !u.staff).length, st = m.filter(u => u.staff).length, main = m.some(u => u.main);
  const ok1 = ok(tag + 'B1 THE CAP: 14 fighters and 3 of the camp under 12: 12 fighters stand, 3 of the camp behind, 2 wait, YOU standing', fighters === 12 && st === 3 && F.S.reserve.length === 2 && main && !F.S.reserve.some(r => /Graciela|Danny|Alan/.test(r.name || '')),
    fighters + ' fighters, ' + st + ' camp, ' + F.S.reserve.length + ' waiting, YOU ' + (main ? 'stands' : 'missing'));
  const back = Math.min.apply(null, m.filter(u => !u.staff).map(u => u.x));
  ok(tag + 'B2 every one of his camp stands behind his back column', m.filter(u => u.staff).every(u => u.x < back), JSON.stringify(m.filter(u => u.staff).map(u => [u.x, u.y])) + ' back col ' + back);
  return ok1;
}
/* B3, B4 THE RULE ITSELF */
function legRule(tag) {
  const staff = freshCamp(['cook', 'scout']);
  ctx.setSeed(21); F.setup({ auto: true, formation: null, company: men(6), cap: 12, staff, party: { count: 6, faction: 'brigands', days: 4 } });
  const S = F.S, cook = S.units.filter(u => u.staff)[0], foe = S.units.filter(u => u.side === 'them' && onF(u))[0];
  /* the foe set right beside the cook, his AP full */
  const spot = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]].map(d => ({ x: cook.x + d[0], y: cook.y + d[1] })).filter(q => q.x >= 0 && q.y >= 0 && q.x < S.w && q.y < S.h && !S.units.some(v => onF(v) && v.x === q.x && v.y === q.y))[0];
  foe.x = spot.x; foe.y = spot.y; foe.ap = 9; foe.morale = 'Steady';
  const can1 = F.canStrike(foe, cook), why1 = F.strikeWhy(foe, cook), sw = (F.canSweep ? F.canSweep(foe, cook, null) : false);
  const ring = F.zocOn ? F.zocOn(cook, cook.x, cook.y) : null;
  const red3 = ok(tag + 'B3 while a fighter of his stands: no blow, no shot, no sweep on his cook; the reason is the black ball; nobody swings at her going past', !can1 && why1 && why1.why === 'black' && !sw && (!ring || ring.length === 0),
    JSON.stringify({ can: can1, why: why1, sweep: sw, ring: ring && ring.length }));
  S.units.forEach(v => { if (v.side === 'you' && !v.staff) { v.down = true; } });
  const can2 = F.canStrike(foe, cook);
  ok(tag + 'B4 with every fighter of his down, the ball goes in: his cook can be struck', !!can2, String(can2));
  return red3;
}
/* B5 THEIRS NEVER PICK ONE */
function legTheirs(tag, n) {
  let hits = 0, guardedHits = 0, fights = 0, endedCampHit = 0;
  for (let k = 0; k < n; k++) {
    const staff = freshCamp(['cook', 'scout', 'surgeon']);
    ctx.setSeed(300 + k); F.setup({ auto: true, formation: null, company: men(5, 2), cap: 12, staff, party: { count: 7, faction: 'brigands', days: 10 } });
    const w = watched(); fights++;
    w.log.filter(x => x.by === 'them' && x.on === 'you').forEach(x => { hits++; if (x.guarded) guardedHits++; });
  }
  return ok(tag + 'B5 ' + fights + ' AUTO fights: not one blow of theirs on his camp while a fighter of his stood', guardedHits === 0, guardedHits + ' guarded hits of ' + hits + ' blows on the camp in all (the rest after his last fighter fell)');
}
/* B6, B7, B8 THE OTHER WAY ROUND */
function legCaravan(tag, n) {
  freshCamp([]);
  ctx.setSeed(41); F.setup({ auto: true, formation: null, company: men(6), cap: 12, staff: [], party: { count: 6, faction: 'brigands', days: 6, caravan: true } });
  let S = F.S; const non = S.units.filter(u => u.nonFighter), theirLine = Math.max.apply(null, S.units.filter(u => u.side === 'them' && !u.nonFighter).map(u => u.x));
  ok(tag + 'B6 a caravan brings THE DRIVER and THE TRADER, theirs, behind their line, their own people, Wavering', non.length === 2 && non.every(u => u.side === 'them' && u.x > theirLine - 0 && u.look && u.morale === 'Wavering') && non.map(u => u.name).join() === 'THE DRIVER,THE TRADER',
    JSON.stringify(non.map(u => [u.name, u.x, u.y, u.look, u.morale])) + ' their line ' + theirLine);
  ctx.setSeed(42); F.setup({ auto: true, formation: null, company: men(6), cap: 12, staff: [], why: 'contract:camp', party: { count: 6, faction: 'brigands', days: 6 } });
  S = F.S; const cook = S.units.filter(u => u.nonFighter);
  ctx.setSeed(43); F.setup({ auto: true, formation: null, company: men(6), cap: 12, staff: [], party: { count: 6, faction: 'beasts', days: 6, caravan: true } });
  const beasts = F.S.units.filter(u => u.nonFighter);
  ok(tag + 'B6 a camp of theirs brings THE COOK; a beast pack brings nobody', cook.length === 1 && cook[0].name === 'THE COOK' && beasts.length === 0, JSON.stringify([cook.map(u => u.name), beasts.length]));
  let guarded = 0, after = 0, rounds = [], ended = 0, theirsDownAfter = 0;
  for (let k = 0; k < n; k++) {
    ctx.setSeed(500 + k); F.setup({ auto: true, formation: null, company: men(7, 3), cap: 12, staff: [], party: { count: 5, faction: 'brigands', days: 6, caravan: true } });
    const w = watched(); rounds.push(w.S.round | 0); if (w.S.over) ended++;
    w.log.filter(x => x.by === 'you' && x.on === 'them').forEach(x => { if (x.guarded) guarded++; else after++; });
    if (w.S.result === 'lost' || w.S.units.filter(u => u.nonFighter).every(u => !onF(u))) theirsDownAfter++; else console.log('       fight ' + k + ' ' + w.S.result + ': their non-fighters still up ' + JSON.stringify(w.S.units.filter(u => u.nonFighter && onF(u)).map(u => [u.name, u.morale])));
  }
  ok(tag + 'B7 ' + n + ' AUTO fights on a caravan: no blow of his on their driver or trader while a fighter of theirs stood; after, they can be', guarded === 0 && after > 0, guarded + ' guarded, ' + after + ' after their fighters fell');
  rounds.sort((a, b) => a - b);
  ok(tag + 'B8 the caravan fights end (every one); each one he won ends with their non-fighters down or gone (a lost one leaves them standing)', ended === n && theirsDownAfter === n, 'ended ' + ended + '/' + n + ', non-fighters out ' + theirsDownAfter + '/' + n + ', rounds median ' + rounds[Math.floor(rounds.length / 2)] + ', most ' + rounds[rounds.length - 1]);
}

const N = QUICK ? 8 : 30;
console.log('\nHEADLESS');
legCap(''); legRule(''); legTheirs('', N); legCaravan('', N);
console.log('\nPLANTED');
plant('__PLANT_BLACK_BALL_OFF', true);
{ const r0 = RED.length, p0 = pass, f0 = fail; legRule('P1 '); legTheirs('P1 ', 8); const reds = RED.slice(r0); pass = p0; fail = f0; RED.length = r0;
  ok('P1 the black ball off turns B3 and B5 red', reds.indexOf('P1') >= 0 && reds.length >= 2, JSON.stringify(reds)); }
plant('__PLANT_BLACK_BALL_OFF', false);
plant('__PLANT_CAMP_TAKES_THE_CAP', true);
{ const r0 = RED.length, p0 = pass, f0 = fail; const g = legCap('P2 '); pass = p0; fail = f0; RED.length = r0; ok('P2 the camp taking the cap turns B1 red', !g); }
plant('__PLANT_CAMP_TAKES_THE_CAP', false);
console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
