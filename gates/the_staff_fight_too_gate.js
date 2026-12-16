#!/usr/bin/env node
/* THE STAFF FIGHT TOO (STAFF, 11/21, VAMILY rule 468; Paolo 11/21: 'it's just a little too easy... maybe they are forced to being in combat,
   they're roaming around with you, and the game becomes more about protecting your staff... if your staff permanently dies you gotta get
   new people at different settlements... they're not gonna have the best traits... they try to run away way quicker... the better you want
   your camp to be, that means less people you can run around with, because there's a limit'). The design and its numbers:
   records/BOHEMIA_RESEARCH_THE_STAFF_FIGHT_TOO_11_21_26.md section C; the build: records/BOHEMIA_STAFF_THE_STAFF_FIGHT_TOO_11_21_26.md.
   On the live fight's own rules (tools/bohemia_fight_headless.js, the page's scripts unchanged) and the camp's own book (engine/bohemia_camp.js):
     S1  THE CAP: A NEW CREW with 14 fighters and 3 staff stands 9 fighters and 3 staff, 5 in the reserve, YOU standing; THE BLOCK WATCH 13 and 3
     S2  WHERE THEY STAND: at the bell every staff member is west of his back column, none in the front column, none beside a man of theirs
     S3  THEIR NERVE: every staff member starts Wavering and is never Confident; a staff death checks his fighters exactly when retinue.json's
         staff.shakes_fighters says so, and always the other staff
     S4  THEIR DEATH: 100 staff struck down, 100 dead; BohemiaCamp.lose takes him: has(id) false, the cook's food multiplier back to 1
     S5  THE PULL: in seeded AUTO fights against roaming crews with 3 staff, the share of their blows on staff is higher than with the pull set to 1
     S6  THE ENEMY DOES NOT GROW: the band for 7 fighters and 5 staff is the band for those 7 fighters alone
     S7  RE-HIRE: after the cook dies a town's hall deals a cook again within the measured town-weeks; a new face and name, never the dead one's;
         the dead face is in the camp's dead list and the post never deals it
     S8  THE COMPANY CAP: the hall's Hire and TAKE ON read the company with its camp against the origin's roster cap (the page's own code)
     S9  THE DATA: the engine's staff copy is the file's; ai.json's camp_pull names every faction a band deals, each its reason (BESTIARY 9 12/5); the five traits are the file's bad ones
     S10 IT GOT HARDER: a full company (12 fighters) against the same company with 5 staff (7 fighters): the win rate drops, staff die, the fight
         stays short (rounds); printed with the numbers
     S11 THE DOOR: the alpha's fight door hands opts.staff beside the company (never in it), none in the pit; the hand-back carries staff, never in crew
     S12 THEY FIGHT LIKE STAFF (rule 470(a)): their own brain against a fighter's on the same seeds: fewer turns ended beside one of theirs, circled
         or with one round their back, most turns behind the line, fewer blows on the camp; the ground read from ai.json staff_ground
   PLANTED FAILS: --plant patches the fight in memory: staff counted INSIDE the cap again (rule 468's way, re-aimed CREW TWO 12/16 for rule 670(a)) and staff rolling the 20% death: S1 and S4
   must go red, exit 1.
     node gates/the_staff_fight_too_gate.js           the gate
     node gates/the_staff_fight_too_gate.js --plant   the planted fight: S1 and S4 red
     node gates/the_staff_fight_too_gate.js --quick   S10 and S5 on fewer fights */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const PLANT = process.argv.includes('--plant'), QUICK = process.argv.includes('--quick');
let pass = 0, fail = 0;
const red = [];
const ok = (name, cond, why) => { if (cond) pass++; else { fail++; red.push(name.split(' ')[0]); } console.log((cond ? '  ok   ' : '  FAIL ') + name + (why ? '  [' + why + ']' : '')); };

const store = {};
global.window = { localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } } };
require(path.join(ROOT, 'engine/bohemia_people_mix.js'));
require(path.join(ROOT, 'engine/bohemia_names.js'));
const CAMP = require(path.join(ROOT, 'engine/bohemia_camp.js'));
const { engine } = require(path.join(ROOT, 'tools/bohemia_fight_headless.js'));
const patch = PLANT ? rules => rules
  .replace("(typeof window !== 'undefined' && window.__PLANT_CAMP_TAKES_THE_CAP) ? fieldCap - staffIn.length : fieldCap", "fieldCap - staffIn.length")   /* RE-AIMED CREW TWO 12/16: the plant is now the old rule (the camp inside the cap), S1 red */
  .replace("else if (t.staff) { t.dead = true;", "else if (t.staff && rng() < 0.2) { t.dead = true;")
  .replace("if (t && t.staff) return 1;   /* __THE_STAFF_FIGHT_TOO__ (C7) */", "if (t && t.staff) return 0.2;") : null;
const ctx = engine(patch ? { patch } : {}), F = ctx.FIGHT;
/* rule 515(b) (COMBAT ELEVEN 12/6, Paolo 12/5: 'our camp retinue people... they don't move... that's how Battle Brothers does caravans'): the
   camp stands where it was put (ai.json archetypes.staff stands_still); S12 and S13, which weighed its walk, read it */
const STILL = !!(((ctx.DB.ai.archetypes || {}).staff || {}).value || {}).stands_still;
const RET = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/retinue.json'), 'utf8'));
const AI = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/ai.json'), 'utf8'));

function freshCamp(ids) { Object.keys(store).forEach(k => delete store[k]); ids.forEach(id => CAMP.hire(id)); return CAMP.staff(); }
function men(n, lv) { const o = []; for (let i = 0; i < n; i++) o.push({ background: 'daytaler', level: lv || 2 }); return o; }
function play(limit) { let g = 0; while (!F.S.over && g < (limit || 20000)) { const u = F.current(); if (!u) break; F.aiStep(u); g++; } return F.S; }
const mineOf = S => S.units.filter(u => u.side === 'you');

/* S1 THE CAP */
{
  const staff = freshCamp(['cook', 'scout', 'surgeon']);
  ctx.setSeed(11); F.setup({ auto: true, formation: null, company: [{ background: 'daytaler' }].concat(men(13)).map((m, i) => i === 0 ? Object.assign({}, m) : m), cap: 12, staff, party: { count: 8, faction: 'brigands', days: 4 } });
  let m = mineOf(F.S); const fighters = m.filter(u => !u.staff).length, st = m.filter(u => u.staff).length, main = m.some(u => u.main);
  /* RE-AIMED CREW TWO 12/16 (VAMILY rule 670(a), amends 468: the camp never takes a fighter's place) */
  ok('S1a A NEW CREW, 14 fighters and 3 staff: 12 fighters, 3 staff behind them, 2 waiting, YOU standing', fighters === 12 && st === 3 && F.S.reserve.length === 2 && main,
    fighters + ' fighters, ' + st + ' staff, ' + F.S.reserve.length + ' in the reserve, YOU ' + (main ? 'stands' : 'missing'));
  ctx.setSeed(12); F.setup({ auto: true, formation: null, company: men(20), cap: 16, staff, party: { count: 8, faction: 'brigands', days: 4 } });
  m = mineOf(F.S);
  ok('S1b THE BLOCK WATCH (16), 20 fighters and 3 staff: 16 and 3 (rule 670(a))', m.filter(u => !u.staff).length === 16 && m.filter(u => u.staff).length === 3,
    m.filter(u => !u.staff).length + ' and ' + m.filter(u => u.staff).length);
  ctx.setSeed(13); F.setup({ auto: true, formation: null, company: men(14), cap: 12, staff, party: { count: 8, faction: 'brigands', days: 4 }, arena: { id: 'pit' } });
  ok('S1c the pit: no staff', !mineOf(F.S).some(u => u.staff), mineOf(F.S).filter(u => u.staff).length + ' staff in the pit');
}

/* S2 WHERE THEY STAND, and S3's first half, over seeded boards */
{
  const staff = freshCamp(['cook', 'scout', 'surgeon', 'blacksmith', 'paymaster']);
  let n = 0, bad = 0, front = 0, beside = 0, wav = 0, why = '', crowd = 0;
  for (let i = 0; i < 60; i++) {
    ctx.setSeed(200 + i);
    const fac = ['brigands', 'beasts', 'water', 'house', 'wolves'][i % 5];
    F.setup({ auto: true, formation: null, company: men(7 + (i % 5)), cap: 12, staff, party: { count: 8, faction: fac, days: 3 + i % 9 } });
    const S = F.S, back = S.cols[0] - 1;
    mineOf(S).filter(u => u.staff).forEach(u => { n++;
      if (!(u.x < back)) { bad++; why = why || ('seed ' + (200 + i) + ' ' + u.name + ' at ' + u.x + ' back col ' + back); }
      if (u.x === S.cols[0]) front++;
      if (u.x === back - 1 && u.slot === 'camp' && u.x - 1 >= 0) crowd++;   /* STAFF 3 11/28: the column right behind his back row, with a column behind it free to take */
      if (S.units.some(t => t.side === 'them' && Math.max(Math.abs(t.x - u.x), Math.abs(t.y - u.y)) === 1)) beside++;
      if (u.morale === 'Wavering') wav++; });
  }
  ok('S2a every staff member at the bell west of his back column (' + n + ' over 60 boards)', n > 0 && bad === 0, why || (n + ' of ' + n));
  ok('S2b none in the front column, none beside a man of theirs', front === 0 && beside === 0, front + ' in front, ' + beside + ' beside them');
  /* S2c THE GAP (STAFF 3 11/28, ai.json staff_bell): an empty column between his back row and the camp at the bell, so the carts never
     crowd his line; a board with no column there keeps the old column */
  const AIJ = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/ai.json'), 'utf8')), gap = AIJ.staff_bell && AIJ.staff_bell.value && AIJ.staff_bell.value.gap;
  ok('S2c THE GAP: ' + (gap | 0) + ' empty column between his back row and the camp at the bell; ' + crowd + ' of ' + n + ' staff right behind his back row', gap >= 1 && crowd === 0, crowd + ' crowding');
  ok('S3a every staff member starts Wavering', wav === n, wav + ' of ' + n);
}

/* S3 THEIR NERVE: never Confident over seeded fights; a staff death checks no fighter */
{
  const staff = freshCamp(['cook', 'scout', 'surgeon']);
  let conf = 0, fights = 0, stMorale = 0;
  for (let i = 0; i < (QUICK ? 40 : 100); i++) {
    ctx.setSeed(400 + i); fights++;
    F.setup({ auto: true, formation: null, company: men(8, 3), cap: 12, staff, party: { count: 9, faction: i % 2 ? 'brigands' : 'beasts', days: 6 } });
    play();
    const ids = new Set(F.S.units.filter(u => u.staff).map(u => u.id));
    F.S.log.forEach(e => { if (e.t === 'morale' && ids.has(e.id)) { stMorale++; if (e.to === 'Confident') conf++; } });
    F.S.units.forEach(u => { if (u.staff && u.morale === 'Confident') conf++; });
  }
  ok('S3b over ' + fights + ' fights no staff member is ever Confident', conf === 0, conf + ' times Confident, ' + stMorale + ' staff morale moves');
  /* one fall, read alone: the checks it sets off */
  ctx.setSeed(77); F.setup({ auto: true, formation: null, company: men(8), cap: 12, staff, party: { count: 6, faction: 'brigands', days: 4 } });
  const S = F.S, cook = S.units.filter(u => u.staff)[0];
  /* a passed check emits nothing, so every man of his is set to fail certain: a check that runs moves him a rung */
  S.units.filter(u => u.side === 'you').forEach(u => { u.resolve = -999; if (u.morale === 'Fleeing') u.morale = 'Steady'; });
  const others = S.units.filter(u => u.staff && u !== cook);
  F._t.fall(cook, null);
  const fightersMoved = S.units.filter(u => u.side === 'you' && !u.staff && u.morale !== 'Steady' && u.morale !== 'Confident').length;
  const SHAKE = !!RET.staff.value.shakes_fighters;   /* retinue.json staff.shakes_fighters: the Indebted's rule (no) or the camp's (yes) */
  ok('S3c a staff death checks his fighters exactly when the file says so (shakes_fighters ' + SHAKE + '; ' + S.units.filter(u => u.side === 'you' && !u.staff).length + ' fighters at a certain fail)', SHAKE ? fightersMoved > 0 : fightersMoved === 0, fightersMoved + ' fighters moved');
  ok('S3d a staff death checks the other staff', others.some(o => o.morale !== 'Wavering'), others.map(o => o.name + ' ' + o.morale).join(', '));
}

/* S4 THEIR DEATH */
{
  const staff = freshCamp(['cook', 'scout', 'surgeon', 'blacksmith', 'paymaster']);
  let dead = 0, n = 0;
  for (let i = 0; i < 20; i++) {
    ctx.setSeed(900 + i); F.setup({ auto: true, formation: null, company: men(6), cap: 12, staff, party: { count: 5, faction: 'brigands', days: 3 } });
    F.S.units.filter(u => u.staff).forEach(u => { n++; F._t.fall(u, null); if (u.dead) dead++; });
  }
  ok('S4a ' + n + ' staff struck down, ' + dead + ' dead', n === 100 && dead === 100, dead + ' of ' + n);
  const out = F.staffOut('won');
  ok('S4b the hand-back names them dead, in its own list', out.length === 5 && out.every(r => r.dead && r.id), JSON.stringify(out.map(r => r.id + ':' + r.dead)));
  freshCamp(['cook', 'scout']);
  const food0 = CAMP.mult('food');
  CAMP.lose('cook', 'dead', { day: 3 });
  ok('S4c the cook lost: has false, the food bill back to 1 (' + food0 + ' with her)', !CAMP.has('cook') && CAMP.mult('food') === 1 && food0 < 1, 'has ' + CAMP.has('cook') + ', food ' + CAMP.mult('food'));
  ok('S4d her face on the dead list for good', !!CAMP.deadLooks()[(RET.followers.value.filter(r => r.id === 'cook')[0] || {}).look], JSON.stringify(CAMP.deadLooks()));
}

/* S5 THE PULL. RE-AIMED CREW TWO 12/16 (VAMILY rule 670(e), the black ball, amends 468's pull on the camp): no blow of theirs lands on
   his camp while a fighter of his stands, whatever the pull; it was 'the share of their blows on his camp is higher with the file's pull
   than at 1', which the black ball makes 0 to 0 while his line holds. Counted blow by blow: before every step, whether a fighter of his
   was up; a camp person losing health in that step with one up is a guarded blow */
{
  const staff = freshCamp(['cook', 'scout', 'surgeon']);
  const onF = u => !u.dead && !u.down && !u.fled;
  const guardedOn = pull => {
    F.setPull(pull); let guarded = 0, after = 0;
    for (let i = 0; i < (QUICK ? 40 : 100); i++) {
      ctx.setSeed(3000 + i);
      F.setup({ auto: true, formation: null, company: men(8, 3), cap: 12, staff, party: { count: 9, faction: 'brigands', days: 8 } });
      const S = F.S; let g = 0;
      while (!S.over && g < 20000) { const u = F.current(); if (!u) break;
        const up = S.units.some(v => v.side === 'you' && !v.staff && !v.decoy && onF(v)), hp = S.units.filter(v => v.staff).map(v => v.hp);
        F.aiStep(u); g++;
        S.units.filter(v => v.staff).forEach((v, k) => { if (v.hp < hp[k]) { if (up) guarded++; else after++; } }); }
    }
    F.setPull(null); return { guarded, after };
  };
  const one = guardedOn(1), file = guardedOn(null);
  ok('S5 the pull never beats the black ball: no blow of theirs on his camp while a fighter of his stood, at the file\'s pull and at 1', one.guarded === 0 && file.guarded === 0,
    'pull 1: ' + one.guarded + ' guarded, ' + one.after + ' after his line fell; the file\'s x' + AI.camp_pull.value.reasons[AI.camp_pull.value.by_faction.brigands].pull + ': ' + file.guarded + ' guarded, ' + file.after + ' after');
}
/* S6 THE ENEMY DOES NOT GROW */
{
  const staff = freshCamp(['cook', 'scout', 'surgeon', 'blacksmith', 'paymaster']);
  ctx.setSeed(55); F.setup({ auto: true, formation: null, company: men(7), cap: 12, staff, raid: false });
  const a = F.S.units.filter(u => u.side === 'them').map(u => u.kind).join();
  ctx.setSeed(55); F.setup({ auto: true, formation: null, company: men(7), cap: 12, raid: false });
  const b = F.S.units.filter(u => u.side === 'them').map(u => u.kind).join();
  ok('S6 the band for 7 fighters and 5 staff is the band for 7 fighters', a === b && a.length > 0, a.split(',').length + ' against ' + b.split(',').length);
}

/* S7 RE-HIRE */
{
  freshCamp(['cook']);
  const dead = CAMP.lose('cook', 'dead', { day: 5 });
  let found = null;
  const towns = ['Network', 'Mob', 'Church', 'Trades', 'Caravans', 'Blues', 'Reds', 'Remnants'];
  for (let w = 1; w <= 12 && !found; w++) for (const t of towns) if (CAMP.inTown(t, w).indexOf('cook') >= 0) { found = { t, w }; break; }
  const p = CAMP.person('cook');
  ok('S7a after the cook dies a hall deals a cook again (' + (found ? found.t + ', week ' + found.w : 'never') + ')', !!found, found ? '' : 'twelve weeks, eight towns, no cook');
  ok('S7b a new person: a new face and name, never the dead one\'s', p && p.look && p.look !== dead.look && p.name !== dead.name && !p.own, dead.name + ' ' + dead.look + ' -> ' + (p && p.name) + ' ' + (p && p.look));
  CAMP.hire('cook');
  const s0 = CAMP.staff()[0];
  ok('S7c hired again, she is the new person in the fight (her own numbers)', s0 && s0.name === p.name && s0.look === p.look && s0.person === 1, JSON.stringify(s0 && { name: s0.name, look: s0.look, n: s0.person }));
  const SET = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_SETTLEMENT_SCREEN.html'), 'utf8');
  ok('S7d the post never deals his camp\'s faces or the dead\'s', /BohemiaCamp\.looks\(\), dl = BohemiaCamp\.deadLooks/.test(SET), 'recruitLooks reads the camp');
}

/* S8 THE COMPANY CAP (the page's own code) */
{
  const SET = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_SETTLEMENT_SCREEN.html'), 'utf8');
  const hire = SET.indexOf("c.appendChild(act('Hire'"), take = SET.indexOf('function retinueTake(');
  ok('S8a the hall\'s Hire refuses at the cap, the words why', hire > 0 && /var full1 = companyFull\(\); if\(full1\) return openB\('hall', staffWords\('full', full1\)\)/.test(SET.slice(hire, hire + 600)) && /bats\(\) < price \|\| !!companyFull\(\)\)\);/.test(SET));
  /* RE-AIMED CREW TWO 12/16 (VAMILY rule 670(a), amends 468: 'I had a recruiter on me and because I couldn't hire anyone else'): the camp
     has its own places by the fire; a full company never shuts TAKE ON, and the company's count is his fighters only */
  ok('S8b TAKE ON is never shut by a full company (rule 670(a))', take > 0 && !/var full0 = companyFull\(\); if\(full0\)/.test(SET.slice(take, take + 600)) && /mine\.length >= sl \|\| bats\(\) < f\.price\);/.test(SET));
  ok('S8c the count is his fighters only against the origin\'s roster cap, the camp said beside it (rule 670(a))', /return \{ fighters: n, staff: staff, all: n, cap: \(pk && pk\.roster\) \|\| 20/.test(SET));
}
/* S9 THE DATA */
{
  const src = fs.readFileSync(path.join(ROOT, 'engine/bohemia_camp.js'), 'utf8'), m = src.match(/\/\* __STAFF_RULES__ \*\/ ([\s\S]*?) \/\* \/__STAFF_RULES__ \*\//);
  ok('S9a the engine\'s staff copy is the file\'s', !!m && JSON.stringify(JSON.parse(m[1])) === JSON.stringify(RET.staff.value), m ? '' : 'no copy');
  /* S9b RE-AIMED (BESTIARY 9 12/5, VAMILY rule 515(b)): the pull is by each band's own reason now (camp_pull.by_faction, one row a faction),
     not the roster's families with a default (a faction in two families took the bigger, a bison and a wolf one pull): every row faction
     a band of theirs deals has its reason, and every reason it names has its pull */
  ctx.setSeed(1); F.setup({ kind: 'ruin', deploy: false, formation: null, flat: true, party: [{ kind: 'watch_neighbor', count: 1 }] });
  const TT = ctx.DB.ours.enemy_tiers.value, rowF = k => { const r = ctx.DB.enemies.rows.filter(e => e.id === k)[0]; return r ? r.faction : null; }, dealtF = new Set();
  Object.keys(TT.mix).forEach(f => { Object.values(TT.mix[f]).forEach(m => Object.keys(m).forEach(k => { if (m[k] > 0) dealtF.add(rowF(k)); })); if ((TT.heads || {})[f]) dealtF.add(rowF(TT.heads[f])); });
  const P = AI.camp_pull.value, unnamed = [...dealtF].filter(f => !P.by_faction[f]), noPull = Object.keys(P.by_faction).filter(f => !(P.reasons[P.by_faction[f]] || {}).pull);
  ok('S9b ai.json camp_pull names every faction a band of theirs deals (' + dealtF.size + '), each reason with its pull', !unnamed.length && !noPull.length, 'unnamed: ' + unnamed.join(', ') + '; no pull: ' + noPull.join(', '));
  const T = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/traits.json'), 'utf8')).traits;
  const bad = RET.staff.value.traits.every(id => { const r = T.filter(t => t.id === id)[0]; return r && r.at_the_post && r.effects.every(e => e.n < 0); });
  ok('S9c the staff\'s five traits are Battle Brothers\' bad ones a recruit can carry', bad && RET.staff.value.traits.length === 5, RET.staff.value.traits.join(', '));
}

/* S10 IT GOT HARDER */
{
  const staff5 = freshCamp(['cook', 'scout', 'surgeon', 'blacksmith', 'paymaster']);
  const N = QUICK ? 60 : 120, run = staff => {
    let won = 0, rounds = 0, dead = 0, n = 0, fell = 0;
    for (let i = 0; i < N; i++) {
      ctx.setSeed(5000 + i);
      F.setup({ auto: true, formation: null, company: men(12, 3), cap: 12, staff, party: { count: 12, faction: ['brigands', 'water', 'house', 'beasts'][i % 4], days: 10 } });
      const S = play();
      if (S.result === 'won') won++; rounds += S.round;
      S.units.forEach(u => { if (u.staff) { n++; if (u.dead) dead++; } else if (u.side === 'you' && (u.dead || u.down)) fell++; });
    }
    return { win: won / N, rounds: rounds / N, staffDead: n ? dead / n : 0, fell: fell / N };
  };
  const none = run([]), five = run(staff5);
  console.log('       12 fighters, no camp: won ' + (100 * none.win).toFixed(1) + '%, ' + none.rounds.toFixed(1) + ' rounds, ' + none.fell.toFixed(2) + ' fighters down a fight');
  console.log('       12 fighters + 5 staff: won ' + (100 * five.win).toFixed(1) + '%, ' + five.rounds.toFixed(1) + ' rounds, ' + five.fell.toFixed(2) + ' fighters down, ' + (100 * five.staffDead).toFixed(1) + '% of staff dead a fight');
  /* RE-AIMED CREW TWO 12/16 (VAMILY rule 670(a)(e), amends 468's 'the better your camp, the fewer you run with'): the camp takes no
     fighter's place and nobody touches it while a fighter stands, so a full company with its camp wins as it wins without one, and
     its camp dies only when the company is wiped */
  ok('S10a a full company with its camp wins as often as without it, within the noise (' + N + ' fights each; rule 670(a))', five.win >= none.win - 0.08, (100 * none.win).toFixed(1) + '% -> ' + (100 * five.win).toFixed(1) + '%');
  ok('S10b his camp dies only in a fight his fighters lost (rule 670(e))', five.staffDead <= 1 - five.win + 0.001, (100 * five.staffDead).toFixed(1) + '% of the camp dead a fight, ' + (100 * (1 - five.win)).toFixed(1) + '% of fights lost');
  ok('S10c the fight stays short (rounds within one and a half times)', five.rounds <= none.rounds * 1.5, none.rounds.toFixed(1) + ' -> ' + five.rounds.toFixed(1));
}

/* S12 THEY FIGHT LIKE STAFF (rule 470(a), Paolo 11/22: 'They will stay behind. They will take defensive positions and they will attempt to not
   be flanked and circled.'): the same camp on the same seeds, once with its own brain (ai.json staff_ground) and once with a fighter's (the
   control: the staff's turn handed to the line's AUTO). At the end of every turn a camp person takes: one of theirs beside him, two or more
   (circled), one of theirs round his back (west of him, within three); behind the middle of his line; and their blows on the camp a fight */
{
  const staff = freshCamp(['cook', 'scout', 'surgeon']);
  const ctl = engine({ patch: rules => (patch ? patch(rules) : rules).replace('if ((u.staff || u.nonFighter) && arche(u).stands_still) return staffStep(u);', 'if (false) return staffStep(u);')   /* RE-AIMED CREW TWO 12/16: the line now names their non-fighters too (rule 670(e)) */.replace('if (u.staff) return staffStep(u);', 'if (false) return staffStep(u);') });   /* the control: the line's AUTO, past the standing camp too */
  const d = (a, b) => Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y));
  const run = (C) => { const FF = C.FIGHT; let n = 0, beside = 0, circled = 0, behind = 0, line = 0, blows = 0, read = false;
    for (let i = 0; i < (QUICK ? 30 : 60); i++) {
      C.setSeed(12000 + i);
      FF.setup({ auto: true, formation: null, company: men(8, 3), cap: 12, staff, party: { count: 8, faction: ['brigands', 'water', 'house', 'beasts'][i % 4], days: 8 } });
      let g = 0; while (!FF.S.over && g < 20000) { const u = FF.current(); if (!u) break; FF.aiStep(u); g++;
        if (u.staff && FF.current() !== u && FF.onField(u) && u.morale !== 'Fleeing') {
          const S = FF.S, th = S.units.filter(v => v.side === 'them' && FF.onField(v) && v.morale !== 'Fleeing'), mine = S.units.filter(v => v.side === 'you' && !v.staff && FF.onField(v) && v.morale !== 'Fleeing');
          if (!th.length) continue; n++;
          const b = th.filter(t => d(t, u) === 1).length; if (b) beside++; if (b > 1) circled++; if (th.some(t => t.x < u.x && d(t, u) <= 3)) behind++;
          const xs = mine.map(m => m.x).sort((p, q) => p - q); if (xs.length && u.x < xs[Math.floor((xs.length - 1) / 2)]) line++; } }
      const by = {}; FF.S.units.forEach(v => { by[v.id] = v; }); FF.S.log.forEach(e => { if (e.t === 'attack' && by[e.to] && by[e.to].staff && by[e.id] && by[e.id].side === 'them') blows++; });
      read = read || !!C.DB.read['ai.staff_ground'];
    }
    return { n, beside: 100 * beside / n, circled: 100 * circled / n, behind: 100 * behind / n, line: 100 * line / n, blows: blows / (QUICK ? 30 : 60), read }; };
  const mine2 = run(ctx), asF = run(ctl), f1 = x => x.toFixed(1);
  console.log('       his camp\'s own way: ' + mine2.n + ' turns, beside one of theirs ' + f1(mine2.beside) + '%, circled ' + f1(mine2.circled) + '%, one round his back ' + f1(mine2.behind) + '%, behind the line ' + f1(mine2.line) + '%, ' + f1(mine2.blows) + ' blows on the camp a fight');
  console.log('       a fighter\'s way (the control): ' + asF.n + ' turns, beside ' + f1(asF.beside) + '%, circled ' + f1(asF.circled) + '%, round his back ' + f1(asF.behind) + '%, behind the line ' + f1(asF.line) + '%, ' + f1(asF.blows) + ' blows');
  ok('S12a they end fewer turns beside one of theirs and circled than a fighter would', mine2.beside < asF.beside && mine2.circled <= asF.circled, f1(mine2.beside) + '% / ' + f1(mine2.circled) + '% against ' + f1(asF.beside) + '% / ' + f1(asF.circled) + '%');
  ok('S12b they end fewer turns with one of theirs round their back', mine2.behind < asF.behind, f1(mine2.behind) + '% against ' + f1(asF.behind) + '%');
  ok('S12c they stay behind the line (most of their turns west of the middle of his fighters)', mine2.line >= 75 && mine2.line > asF.line, f1(mine2.line) + '% against ' + f1(asF.line) + '%');
  ok('S12d the camp takes no more blows a fight than a fighter would (RE-AIMED CREW TWO 12/16, rule 670(e): the black ball holds both at none while his line stands)', mine2.blows <= asF.blows, f1(mine2.blows) + ' against ' + f1(asF.blows));
  ok('S12e their ground is the file\'s (ai.json staff_ground read' + (STILL ? '; standing: archetypes.staff stands_still, rule 515(b))' : ')'), mine2.read || STILL);
}

/* S13 THEY FEAR GUNS (STAFF 4 11/30, VAMILY rule 502(d), Paolo 11/30: 'My staff are not optimized to be scared of ranged weapons. You know
   the guys pushing the carts and combat'): the same camp on the same seeds against crews that carry guns, once with its own brain and
   once with the shots left out of its sums (the control: the brain before 502(d), which weighed a rifleman's sights as safe as a wall).
   At the end of every camp turn: the shots of theirs that could reach him there next turn (the sum of their real chances, the fight's
   own staffShotsAt), and in the open (a shooter has a line and no cover, cart or shield takes any of it); the shots on the camp a fight */
{
  const staff = freshCamp(['cook', 'scout', 'surgeon']);
  const blind = engine({ patch: rules => (patch ? patch(rules) : rules).replace('        + shots * G.shot };', '        + 0 };') });
  const run = (C) => { const FF = C.FIGHT; let n = 0, exp = 0, open = 0, shots = 0, dead = 0, campN = 0, guns = 0;
    for (let i = 0; i < (QUICK ? 30 : 60); i++) {
      C.setSeed(13000 + i);
      FF.setup({ auto: true, formation: null, company: men(8, 3), cap: 12, staff, party: { count: 8, faction: ['brigands', 'water', 'house'][i % 3], days: 20 } });
      guns += FF.S.units.filter(v => v.side === 'them' && C.FIGHT._t.staffGunOf(v)).length;
      let g = 0; while (!FF.S.over && g < 20000) { const u = FF.current(); if (!u) break; const was = u.staff ? u.x + ',' + u.y : null; FF.aiStep(u); g++;
        if (u.staff && FF.current() !== u && FF.onField(u) && u.morale !== 'Fleeing') {
          const t = (was !== u.x + ',' + u.y ? u.staffWent : u.staffHere); if (!t || t.shots == null) continue; n++; exp += t.shots;
          if (t.shots > 0 && !t.cover) open++; } }
      const by = {}; FF.S.units.forEach(v => { by[v.id] = v; }); FF.S.log.forEach(e => { if (e.t === 'attack' && by[e.to] && by[e.to].staff && by[e.id] && by[e.id].side === 'them' && (C.FIGHT._t.isRanged(by[e.id].weapon) || e.ranged || e.shot)) shots++; });
      FF.S.units.forEach(v => { if (v.staff) { campN++; if (v.dead) dead++; } });
    }
    const F = QUICK ? 30 : 60; return { n, exp: exp / Math.max(1, n), open: 100 * open / Math.max(1, n), shots: shots / F, dead: 100 * dead / Math.max(1, campN), guns: guns / F }; };
  if (STILL) {   /* rule 515(b) is newer than 502(d): a camp that stands has no walk to weigh the guns in; the cart still turns to the gun where he
     stands (THE CART TURNS TO THE GUN); the leg reads that the camp stands under the guns too */
    const FF = ctx.FIGHT; let walks = 0, turns = 0;
    for (let i = 0; i < (QUICK ? 30 : 60); i++) { ctx.setSeed(13000 + i);
      FF.setup({ auto: true, formation: null, company: men(8, 3), cap: 12, staff, party: { count: 8, faction: ['brigands', 'water', 'house'][i % 3], days: 20 } });
      let g = 0; while (!FF.S.over && g < 20000) { const u = FF.current(); if (!u) break; const was = u.staff ? u.x + ',' + u.y : null; FF.aiStep(u); g++;
        if (was && FF.onField(u)) { turns++; if (was !== u.x + ',' + u.y) walks++; } } }
    ok('S13 THE CAMP STANDS UNDER THE GUNS TOO (rule 515(b), newer than 502(d)): the camp never walks, guns or not', turns > 0 && walks === 0, walks + ' camp walks in ' + turns + ' camp steps');
  } else {
  const own = run(ctx), ctl = run(blind), f2 = x => x.toFixed(2), f1 = x => x.toFixed(1);
  console.log('       his camp\'s own way: ' + own.n + ' turns, ' + f2(own.exp) + ' sure shots on him a turn, in the open against guns ' + f1(own.open) + '%, ' + f1(own.shots) + ' shots on the camp a fight, the camp dead ' + f1(own.dead) + '% (' + f1(own.guns) + ' guns of theirs a fight)');
  console.log('       the shots left out (the control): ' + ctl.n + ' turns, ' + f2(ctl.exp) + ' a turn, in the open ' + f1(ctl.open) + '%, ' + f1(ctl.shots) + ' shots a fight, dead ' + f1(ctl.dead) + '%');
  ok('S13a they end their turns in fewer shooters\' sights than with the shots left out', own.guns > 0 && own.exp < ctl.exp, f2(own.exp) + ' against ' + f2(ctl.exp) + ' sure shots a turn');
  ok('S13b they stand in the open against guns less', own.open < ctl.open, f1(own.open) + '% against ' + f1(ctl.open) + '%');
  ok('S13c the camp takes fewer shots a fight', own.shots <= ctl.shots, f1(own.shots) + ' against ' + f1(ctl.shots));
  }
}

/* S11 THE DOOR */
{
  const A = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_ALPHA_0_9.html'), 'utf8'), FI = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_FIGHT.html'), 'utf8');
  /* STAFF 7 12/6 (rule 515(b)): re-aimed to the newer rule: the door hands opts.staff when the camp book says this fight has the camp
     (engine/bohemia_camp.js inFight), and the pit is the table's 'pit' (never the camp); gates/the_caravan_on_the_road_gate.js holds the rest */
  const RT = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/retinue.json'), 'utf8')).staff.value.in_fight;
  ok('S11a the door hands opts.staff beside the company when the camp book says so, none in the pit', /var BCs = nfCamp\(\), cw = BCs && BCs\.inFight \? BCs\.inFight\(d\) : \{ camp: !o\.arena \};[\s\S]{0,80}if\(cw\.camp && !window\.__STAFF_OFF && BCs && BCs\.staff\)\{ var sf = BCs\.staff\(\); if\(sf && sf\.length\) o\.staff = sf; \}/.test(A)
    && !!RT && RT.by_kind.arena === 'pit' && RT.reasons.pit && RT.reasons.pit.camp === false);
  ok('S11b after the fight the dead and the taken leave the camp', /BCl\.lose\(r\.id, r\.dead \? 'dead' : 'taken'/.test(A));
  /* COMBAT SEVEN 11/30 (rule 499(f), the dog): 'never the camp' became one shared test, fighter(v) (never the camp, never a dog he let go);
     both legs read that the hand-back and his hand go through it and that it still shuts the staff out */
  const FIGHTER = /function fighter\(v\) \{ return !!v && !v\.staff && !v\.dog; \}/.test(FI);
  ok('S11c the hand-back: staff in their own list, never in crew', /staff: FIGHT\.staffOut\(result\)/.test(FI) && FIGHTER && /crew: S\.units\.filter\(function \(v\) \{ return v\.side === 'you' && FIGHT\.fighter\(v\); \}\)/.test(FI));
  ok('S11d the camp is never his hand\'s', FIGHTER && /function crewControlled\(u\) \{ return u && u\.side === 'you' && FIGHT\.fighter\(u\)/.test(FI));
}

console.log('THE STAFF FIGHT TOO: ' + pass + ' passed, ' + fail + ' failed' + (PLANT ? ' (PLANTED: ' + red.join(' ') + ')' : ''));
if (PLANT) { const want = ['S1a', 'S4a'].every(k => red.indexOf(k) >= 0); console.log(want ? 'the plant went red where it must (S1a, S4a)' : 'THE PLANT DID NOT GO RED: ' + red.join(' ')); process.exit(want ? 1 : 2); }
process.exit(fail ? 1 : 0);
