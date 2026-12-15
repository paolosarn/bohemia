#!/usr/bin/env node
/* THE DOG, THE WAY OUT AND THE GOOD TILE (COMBAT SEVEN 11/30; VAMILY rules 499 and 500; Paolo 11/30 playing Battle Brothers from the top,
   records/BOHEMIA_PAOLO_PLAYS_BATTLE_BROTHERS_FROM_THE_TOP_11_30_26.md notes 4, 5, 7, 8). slices/BOHEMIA_FIGHT.html __THE_DOG_ON_HIS_BELT__,
   __THE_WAY_OUT__, __THE_GOOD_TILE__; records/target/bb/hounds.json (ARMORY 3's dog), ours.retreat_guard, ours.good_tile, ai.json kinds.wardog.
   Legs (headless on the fight's own rules unless said):
   G1 THE DOG IS DATA: a man whose belt carries the guard dog has LET GO at the library's 3 AP and 15 fatigue (bb_all/1033_Hounds); a man
      without one has no such skill
   G2 LET GO: ringed by three, he lets it go onto a free tile next to him on his storey; it is the file's dog (its numbers, its bite, the
      wardog's rusher brain), never one of his men, and it takes the very next turn of the round and bites; none of theirs swings at it
      while a man of his is in reach (re-aimed 12/15 to rule 657(b): the dog weighs a tenth of the man, dogEyes, not menFirst's wall)
   G3 GONE FOR GOOD, NO FEAR: struck down it is dead, never down; no man of his checks his nerve for it; its kill's experience goes to his
      men; the home list (dogsOut) says it fell
   G4 A DOG ALONE HOLDS NO BOARD: his man down with the dog still standing ends the fight lost
   G5 AUTO LETS IT GO WHEN THE FIGHT IS HELD (re-aimed 12/15 to VAMILY rule 657(a), was 'when he is ringed'): ringed by two of four
      it stays on his belt; one of theirs left, beside him, it goes
   G6 THE WAY OUT IS DATA: ours.retreat_guard [50, 50, 25, 0] by the door's pick, its source Battle Brothers' Dev Blog 105; a free swing at
      a man of his leaving their reach during RETREAT lands that many points less often, never at theirs, never outside a retreat
   G7 THE WAY OUT WORKS: losing fights in the middle of the board (four men in their kit, nine brigands), RETREAT from round 2: with the
      guard more of his men get out, and more of the ringed ones, than without it
   G12 THE SHOOTER'S COVER (COMBAT 8): a pistol man's COVER tiles are in reach, covered and give a shot; a club man never gets one.
   G8 THE GOOD TILE: across six kinds of board his first turn's taped tiles are all in his walk's reach, at most ours.good_tile.marks, a
      HIGH one above where he stands, a narrow one's count the open tiles round it and no more than narrow_max; both kinds are dealt
   P1 BY HIS FINGER (the upright phone): tools/bohemia_combat_seven_the_dog_probe_11_30_26.js (the LET GO square, the tiles lit, the dog out
      and biting, his crew home without the dog)
   P2 THE TAPE ON THE GROUND (the upright phone): tools/bohemia_combat_seven_the_good_tile_probe_11_30_26.js (and a finger held on ONLY n
      says why: 'Only 2 of them can stand next to you here')
   P3 THE BIG BLADE'S TWO MOVES (COMBAT SIX's probe, the upright phone): SWING lights the ring and strikes two or more, SPLIT the line and two
   --plant: LET GO typed at 4 AP and the guard at none: G1, G6 and G7 red.
   Run: node gates/the_dog_the_way_out_and_the_good_tile_gate.js [--plant] [--no-page]   About 2 min */
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const { engine } = require(path.join(ROOT, 'tools/bohemia_fight_headless.js'));
const PLANT = process.argv.includes('--plant'), PAGE = !process.argv.includes('--no-page');
let pass = 0, fail = 0;
const leg = (ok, what, why) => { if (ok) pass++; else fail++; console.log((ok ? '  ok   ' : '  FAIL ') + what + (why !== undefined ? '  [' + why + ']' : '')); };
const mk = () => { const c = engine(); if (PLANT) { c.DB.hounds.unleash.value.ap = 4; c.DB.ours.retreat_guard.value.by_difficulty = [0, 0, 0, 0]; } return c; };
const ring = (F, S, u, n) => { const th = S.units.filter(v => v.side === 'them'); [[1, 0], [1, 1], [0, 1], [1, -1]].slice(0, n).forEach((d, i) => { th[i].x = u.x + d[0]; th[i].y = u.y + d[1]; });
  th.slice(n).forEach((t, i) => { t.x = S.w - 1 - i; t.y = 0; }); return th; };
const lone = (ctx, seed, belt) => { ctx.setSeed(seed); ctx.FIGHT.setup({ auto: true, formation: null, seed, kind: 'suburb', night: false, deploy: false, flat: true,
  company: [{ gear: Object.assign({ main: 'longsword' }, belt ? { belt: 'guard_dog' } : {}) }], cap: 1, band: ['brigand_thug', 'brigand_thug', 'brigand_thug', 'brigand_thug'] });
  const S = ctx.FIGHT.S, u = S.units.filter(v => v.side === 'you')[0]; S.order = [u.id].concat(S.units.filter(v => v !== u).map(v => v.id)); S.idx = 0; u.ap = u.apTurn; u.fat = 0; u.begun = true; return { S, u }; };
const H = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/hounds.json'), 'utf8')), D0 = H.dogs[0];

/* G1 */
{ const ctx = mk(), F = ctx.FIGHT; const a = lone(ctx, 3, true), c = F.skillNums(a.u, 'unleash'), b = lone(ctx, 3, false), c2 = F.skillNums(b.u, 'unleash');
  leg(!!c && c.skill_ap_cost === 3 && c.skill_fatigue_cost === 15 && !c2 && F.ACTIVE.indexOf('unleash') >= 0 && /Unleash/.test(H.unleash.source),
    '*** G1 THE DOG IS DATA ***: the belt\'s guard dog gives LET GO at Battle Brothers\' 3 AP and 15 fatigue; no dog, no LET GO', JSON.stringify({ withDog: c, without: c2 })); }

/* G2 + G3 + G4 */
{ const ctx = mk(), F = ctx.FIGHT; let ok2 = 0, ok3 = 0, n = 0; const why = [];
  for (let sd = 1; sd <= 6; sd++) {
    const { S, u } = lone(ctx, sd, true); ring(F, S, u, 3); n++;
    const tiles = F.skillTargets(u, 'unleash'); if (!tiles.length) { why.push(sd + ': no free tile'); continue; }
    const q = tiles[0], lv = F.level(u.x, u.y), set = F.useSkill(u, 'unleash', q), dog = S.units.filter(v => v.dog)[0];
    const right = set && dog && dog.x === q.x && dog.y === q.y && F.level(q.x, q.y) === lv && Math.max(Math.abs(q.x - u.x), Math.abs(q.y - u.y)) === 1
      && S.order[S.idx + 1] === dog.id && dog.hpMax === D0.numbers.hp && dog.initiative === D0.numbers.initiative && dog.mskill === D0.numbers.melee_skill
      && dog.apTurn === D0.numbers.ap && dog.weapon.id === D0.bite && dog.arche === 'rusher' && dog.side === 'you' && !F.fighter(dog) && !F.skillNums(u, 'unleash');
    F.endTurn(u);
    let g = 0, dogBit = false; while (!S.over && g++ < 60 && S.round < 2) { const c = F.current(); if (!c) break; if (c === dog) { F.aiStep(c); dogBit = dogBit || S.log.some(e => e.t === 'attack' && e.id === dog.id); continue; } F.aiStep(c); }
    const onDog = S.log.filter(e => e.t === 'attack' && e.to === dog.id).length, first = F.dogEyes(dog) < F.dogEyes(u);   /* RE-AIMED 12/15 AUTO TWO (rule 657(b)): a weight, never a wall: the dog weighs less than the man (it was menFirst's wall) */
    if (right && dogBit && onDog === 0 && first) ok2++; else why.push(sd + ': right ' + right + ' bit ' + dogBit + ' onDog ' + onDog);
    /* G3 + G4 on the same board, the dog still standing */
    if (!S.over && F.onField(dog)) {
      const th = S.units.filter(v => v.side === 'them' && F.onField(v))[0];
      if (th) { const xp0 = u.xpGained || 0; F._t.fall(th, dog); var xpOk = (u.xpGained || 0) > xp0 && !(dog.xpGained > 0); }
      const fear0 = S.log.filter(e => e.t === 'morale' && /^c\d+$/.test(e.id)).length;   /* after the kill (his nerve may rise for it), before the dog falls */
      F._t.fall(dog, th || null);
      const fear1 = S.log.filter(e => e.t === 'morale' && /^c\d+$/.test(e.id)).length, out = F.dogsOut()[0];
      const dead = dog.dead && !dog.down && S.log.some(e => e.t === 'dead' && e.id === dog.id && e.dog) && fear1 === fear0 && out && out.dead && out.id === D0.id && xpOk !== false;
      if (dead) ok3++; else why.push(sd + ': fall dead ' + dog.dead + ' fear ' + fear0 + '->' + fear1 + ' xp ' + xpOk);
    } else ok3++;
  }
  leg(ok2 >= 5, '*** G2 LET GO ***: next to him, the file\'s dog, the next turn, it bites, none of theirs swings at it while he is in reach', ok2 + ' of ' + n + (why.length ? '; ' + why.slice(0, 3).join('; ') : ''));
  leg(ok3 >= 5, '*** G3 GONE FOR GOOD, NO FEAR ***: struck down it is dead, no man of his checks his nerve, its kill feeds his men, the home list says it fell', ok3 + ' of ' + n);
  /* G4 */
  const { S, u } = lone(ctx, 9, true); ring(F, S, u, 2); F.useSkill(u, 'unleash', F.skillTargets(u, 'unleash')[0]); const dog = S.units.filter(v => v.dog)[0];
  F._t.fall(u, S.units.filter(v => v.side === 'them')[0]); F.endTurn(u);   /* his turn closes with him down: closedOut reads who still holds the board */
  leg(S.over && S.result === 'lost' && F.onField(dog), '*** G4 A DOG ALONE HOLDS NO BOARD ***: his man down, the dog standing: the fight is lost', S.result + ' over ' + S.over); }

/* G5 */
/* RE-AIMED 12/15 AUTO TWO (VAMILY rule 657(a), Paolo 12/15: 'dont release dogs in auto combat until all of our squad is equal to the
   amount of enemies left and my squad is able to be targeted (the next tile) to enemy units'): note 5's 'ringed' moment is replaced.
   Ringed by two of four, two free and he alone: it stays on his belt; the other three down and the last beside him: it goes.
   The rest of rule 657 is gates/on_auto_the_dogs_wait_gate.js */
{ const ctx = mk(), F = ctx.FIGHT; const b = lone(ctx, 4, true); ring(F, b.S, b.u, 2); const two = F.dogMoment(b.u);
  const a = lone(ctx, 4, true); const th = ring(F, a.S, a.u, 1); th.slice(1).forEach(t => { t.dead = true; }); const held = F.dogMoment(a.u); F.aiStep(a.u);
  leg(!two && !!held && F.S.units.some(v => v.dog), '*** G5 AUTO LETS IT GO WHEN THE FIGHT IS HELD ***: ringed by two of four, it stays on his belt; one left, beside him, it goes', JSON.stringify({ ringedByTwoOfFour: !!two, oneLeftBeside: !!held })); }

/* G6 */
{ const ctx = mk(), F = ctx.FIGHT, O = ctx.DB.ours.retreat_guard; const { S, u } = lone(ctx, 5, false); const th = ring(F, S, u, 1)[0];
  const before = F.retreatGuard(u); S.retreat = true; const g = [0, 1, 2, 3].map(d => { S.difficulty = d; return F.retreatGuard(u); }); S.difficulty = 0;
  const theirs = F.retreatGuard(th), roll = 100, a = F.resolveAttack(th, u, F.strikeSkill(th.weapon), { roll }), b = F.resolveAttack(th, u, F.strikeSkill(th.weapon), { roll, guard: F.retreatGuard(u) });
  const cap = ctx.DB.rules.hit_chance.cap.value;
  leg(JSON.stringify(g) === '[50,50,25,0]' && before === 0 && theirs === 0 && b.chance === Math.max(cap.min, a.chance - 50) && /Dev Blog 105/.test(O.source) && O.quote && O.why,
    '*** G6 THE WAY OUT IS DATA ***: ours.retreat_guard by the door\'s pick, only on his men, only in a retreat; a free swing at him lands that much less', JSON.stringify({ g, before, theirs, chance: [a.chance, b.chance] })); }

/* G7 */
{ const band = Array(6).fill('brigand_thug').concat(Array(3).fill('brigand_raider')), N = 16;
  const run = (guard) => { const ctx = engine(); ctx.DB.ours.retreat_guard.value.by_difficulty = PLANT ? [0, 0, 0, 0] : guard; const F = ctx.FIGHT; const t = { men: 0, out: 0, ringed: 0, ringedOut: 0 };
    for (let i = 0; i < N; i++) { ctx.setSeed(1000 + i); F.setup({ auto: true, formation: null, seed: 1000 + i, kind: 'suburb', night: false, deploy: false, company: [{}, {}, {}, {}], cap: 4, band, party: { band } });
      const S = F.S; let g = 0, at = null;
      while (!S.over && g < 20000) { const u = F.current(); if (!u) break;
        if (!at && S.round >= 2) { const mine = S.units.filter(v => v.side === 'you' && F.fighter(v)), up = mine.filter(v => F.onField(v));
          if (up.reduce((a, v) => a + v.hp, 0) < mine.reduce((a, v) => a + v.hpMax, 0) * .6 || up.length < mine.length) {
            at = up.map(v => ({ id: v.id, ring: S.units.filter(e => e.side === 'them' && F.onField(e) && Math.max(Math.abs(e.x - v.x), Math.abs(e.y - v.y)) === 1).length })); F.retreat(); continue; } }
        F.aiStep(u); g++; }
      (at || []).forEach(a => { const v = S.units.find(x => x.id === a.id); t.men++; if (v.escaped) t.out++; if (a.ring >= 2) { t.ringed++; if (v.escaped) t.ringedOut++; } }); }
    return t; };
  const off = run([0, 0, 0, 0]), on = run(mk().DB.ours.retreat_guard.value.by_difficulty), pc = (a, b) => b ? Math.round(100 * a / b) : 0;
  leg(pc(on.out, on.men) >= pc(off.out, off.men) + 8 && pc(on.ringedOut, on.ringed) > pc(off.ringedOut, off.ringed),
    '*** G7 THE WAY OUT WORKS ***: ' + N + ' losing fights, RETREAT mid-board: men out ' + pc(off.out, off.men) + '% -> ' + pc(on.out, on.men) + '%, ringed men out ' + pc(off.ringedOut, off.ringed) + '% -> ' + pc(on.ringedOut, on.ringed) + '%',
    JSON.stringify({ off, on })); }

/* G8 */
{ const ctx = engine(), F = ctx.FIGHT, G = ctx.DB.ours.good_tile.value; let turns = 0, bad = 0, high = 0, narrow = 0; const why = [];
  ['suburb', 'strip', 'downtown', 'industrial', 'trailer', 'desert'].forEach(kind => { for (let sd = 50; sd < 54; sd++) {
    try { ctx.setSeed(sd); F.setup({ auto: true, formation: null, seed: sd, kind, night: false, deploy: false, company: [{ gear: { main: 'longsword' } }], cap: 1, band: ['brigand_thug', 'brigand_thug', 'brigand_thug'] }); } catch (e) { continue; }
    const S = F.S, u = S.units.filter(v => v.side === 'you')[0], keys = Object.keys(F._t.reach(u, null, true).best), set = new Set(keys.map(Number)), good = F.goodTiles(u, keys); turns++;
    if (good.length > G.marks) { bad++; why.push(kind + sd + ' too many'); }
    good.forEach(t => { if (!set.has(t.y * S.w + t.x)) { bad++; why.push(kind + sd + ' out of reach'); }
      if (t.high) { high++; if (!(F.level(t.x, t.y) > F.level(u.x, u.y))) { bad++; why.push(kind + sd + ' high not above'); } }
      else { narrow++; if (t.n !== F.comeAt(t.x, t.y, u) || t.n > G.narrow_max) { bad++; why.push(kind + sd + ' narrow ' + t.n); } } }); } });
  leg(!bad && high > 0 && narrow > 0, '*** G8 THE GOOD TILE ***: ' + turns + ' boards: every taped tile in reach, HIGH above him, ONLY n counted right; both kinds dealt', JSON.stringify({ high, narrow, bad, why: why.slice(0, 3) })); }
/* G12 THE SHOOTER'S COVER (COMBAT 8, COMBAT SEVEN's 'LEFT: cover for a shooter'): a pistol man's first turn across the same six kinds of
   board: every COVER tile taped is in his walk's reach, has at least that many cover pieces, and gives him a shot at a man of theirs;
   at least one is dealt; a club man never gets COVER */
{ const ctx = engine(), F = ctx.FIGHT; let turns = 0, bad = 0, cover = 0, clubCover = 0; const why = [];
  ['suburb', 'strip', 'downtown', 'industrial', 'trailer', 'desert'].forEach(kind => { for (let sd = 50; sd < 54; sd++) for (const main of ['knife', 'longsword']) {
    try { ctx.setSeed(sd); F.setup({ auto: true, formation: null, seed: sd, kind, night: false, deploy: false, company: [{ gear: { main } }], cap: 1, band: ['brigand_thug', 'brigand_thug', 'brigand_thug'] }); } catch (e) { continue; }
    const S = F.S, u = S.units.filter(v => v.side === 'you')[0], keys = Object.keys(F._t.reach(u, null, true).best), set = new Set(keys.map(Number)), good = F.goodTiles(u, keys); turns++;
    good.filter(t => t.cover).forEach(t => { if (main !== 'knife') { clubCover++; return; } cover++;
      const ox = u.x, oy = u.y; u.x = t.x; u.y = t.y; const shot = S.units.some(e => e.side === 'them' && F.onField(e) && F._t.inRange(u, e)); u.x = ox; u.y = oy;
      if (!set.has(t.y * S.w + t.x) || !(S.coverCount[t.y][t.x] >= t.cover) || !shot) { bad++; why.push(kind + sd + ' ' + t.x + ',' + t.y); } }); } });
  leg(!bad && cover > 0 && !clubCover, "*** G12 THE SHOOTER'S COVER ***: " + turns + ' first turns: every COVER tile in reach, covered, a shot from it; a club man never', JSON.stringify({ cover, bad, clubCover, why: why.slice(0, 3) })); }

/* G9 to G11: SHIELD THE NEW MAN (rule 499(j), note 11: 'I can just have him right behind my other guy. And anyone trying to attack my weak guy,
   my strong ass guy will kill'): what is already true, held so it stays true (records/... SHIELD THE NEW MAN) */
const pair = (ctx, seed, kitB) => { ctx.setSeed(seed); ctx.FIGHT.setup({ auto: true, formation: null, seed, kind: 'suburb', night: false, deploy: false, flat: true,
  company: [{ gear: { main: 'longsword', body: 'scale_armor', head: 'kettle_hat_with_mail' }, level: 6 }, kitB || { gear: { main: 'knife' }, level: 1 }], cap: 2, band: ['brigand_thug', 'brigand_thug'] });
  const S = ctx.FIGHT.S, me = S.units.filter(v => v.side === 'you'); return { S, A: me[0], B: me[1], th: S.units.filter(v => v.side === 'them') }; };
{ const ctx = engine(), F = ctx.FIGHT; let pickB = 0, n = 0, free = 0, nf = 0;
  for (let sd = 1; sd <= 8; sd++) {
    /* G9: a thug beside both of his men, his turn: he swings at the new man */
    { const { S, A, B, th } = pair(ctx, sd); const e = th[0]; e.x = A.x; e.y = A.y - 1; th[1].x = S.w - 1; th[1].y = 0;
      S.order = [e.id].concat(S.units.filter(v => v !== e).map(v => v.id)); S.idx = 0; e.ap = e.apTurn; e.begun = true;
      if (Math.max(Math.abs(e.x - B.x), Math.abs(e.y - B.y)) === 1) { const L0 = S.log.length; F.aiStep(e); const hit = S.log.slice(L0).filter(x => x.t === 'attack' && x.id === e.id && !x.free)[0]; if (hit) { n++; if (hit.to === B.id) pickB++; } } }
    /* G10: a thug beside the strong man walks off to a tile out of his reach: the strong man's free swing comes first */
    { const { S, A, th } = pair(ctx, sd); const e = th[0]; e.x = A.x + 1; e.y = A.y; th[1].x = S.w - 1; th[1].y = 0;
      S.order = [e.id].concat(S.units.filter(v => v !== e).map(v => v.id)); S.idx = 0; e.ap = e.apTurn; e.begun = true;
      const L0 = S.log.length; F._t.moveTo ? F._t.moveTo(e, A.x + 3, A.y) : F.moveTo(e, A.x + 3, A.y); nf++;
      if (S.log.slice(L0).some(x => x.t === 'attack' && x.id === A.id && x.to === e.id && x.free)) free++; }
  }
  leg(n >= 6 && pickB === n, '*** G9 THEY GO FOR THE NEW MAN ***: a man of theirs beside both of his men swings at the new man, the easy kill', pickB + ' of ' + n);
  leg(free === nf, '*** G10 WALKING OFF THE STRONG MAN COSTS A FREE SWING ***: Battle Brothers\' zone of control, his reach', free + ' of ' + nf);
  /* G11: heavy armour eats stamina and speed, by its weight (gearFat, curIni) */
  const st = { hp: 60, fatigue: 100, resolve: 50, initiative: 110, melee_skill: 60, ranged_skill: 40, melee_defense: 10, ranged_defense: 5 };
  const man = (g) => { ctx.setSeed(5); F.setup({ auto: true, formation: null, seed: 5, kind: 'suburb', night: false, deploy: false, flat: true, company: [{ gear: g, stats: st }], cap: 1, band: ['brigand_thug'] }); const u = F.S.units.filter(v => v.side === 'you')[0]; return [F.fatMax(u), F._t.curIni ? F._t.curIni(u) : 0]; };
  const bare = man({ main: 'longsword' }), mail = man({ main: 'longsword', body: 'basic_mail_shirt', head: 'rusty_mail_coif' }), heavy = man({ main: 'longsword', body: 'scale_armor', head: 'kettle_hat_with_mail' });
  leg(bare[0] > mail[0] && mail[0] > heavy[0] && bare[1] > heavy[1], '*** G11 HEAVY ARMOUR EATS STAMINA ***: the same man, stamina 100: bare, mail, scale', JSON.stringify({ stamina: [bare[0], mail[0], heavy[0]], initiative: [bare[1], mail[1], heavy[1]] })); }

/* P1 to P3: the page, by his finger */
if (PAGE) {
  const probe = (tool, args) => { const r = cp.spawnSync('node', [path.join(ROOT, tool)].concat(args || []), { cwd: ROOT, encoding: 'utf8', timeout: 240000 }); return { code: r.status, out: (r.stdout || '') + (r.stderr || '') }; };
  const tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'c7gate-'));
  const p1 = probe('tools/bohemia_combat_seven_the_dog_probe_11_30_26.js', [tmp]);
  leg(p1.code === 0 && /DOG HOLDS/.test(p1.out), '*** P1 BY HIS FINGER ***: LET GO on his bar, the free tiles lit, the dog out and biting, his crew home without it', (p1.out.match(/AFTER .*/) || [''])[0].slice(0, 200));
  const p2 = probe('tools/bohemia_combat_seven_the_good_tile_probe_11_30_26.js', [tmp]);
  leg(p2.code === 0 && /GOOD HOLDS/.test(p2.out), '*** P2 THE TAPE ON THE GROUND ***: the good tiles taped on the page as the rules found them; a finger held on ONLY n says why', (p2.out.match(/TAPED .*/) || [''])[0].slice(0, 200));
  const p3 = probe('tools/bohemia_combat_six_the_big_blade_probe_11_30_26.js', [tmp]);
  const sw = (p3.out.match(/SWING (\{.*\})/) || [])[1], sp = (p3.out.match(/SPLIT (\{.*\})/) || [])[1];
  let swO = null, spO = null; try { swO = JSON.parse(sw); spO = JSON.parse(sp); } catch (e) {}
  leg(!!swO && !!spO && swO.struck.length >= 2 && swO.tiles.length === 3 && spO.struck.length === 2 && spO.tiles.length === 2 && /ERRS \[\]/.test(p3.out),
    '*** P3 THE BIG BLADE\'S TWO MOVES ***: SWING lights three tiles of the ring and strikes the men on them, SPLIT two in a line', JSON.stringify({ swing: swO && swO.struck.length, split: spO && spO.struck.length }));
  try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (e) {}
}
console.log('\nTHE DOG, THE WAY OUT AND THE GOOD TILE: ' + pass + ' passed, ' + fail + ' failed' + (PLANT ? ' (PLANTED)' : ''));
process.exit(PLANT ? (fail ? 0 : 1) : (fail ? 1 : 0));
