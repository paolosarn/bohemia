#!/usr/bin/env node
/* AUTO KILLS ONE AT A TIME (COMBAT TWO [AUTO kills one at a time], rule 201; [a shooter takes the best shot], rule 191(a);
   [AUTO knows every enemy's lesson], rule 182). Paolo 10/25: 'in the auto combat I don't see teammates working together to
   target one enemy to make sure we kill enemies one at a time... all the damage is spreading apart equally on all the
   opponents... unless the risk is too great to move tile to tile because you're gonna get a free hit'; 'the ranged units should
   always prioritize the enemies they have the highest accuracy to hit... my ranged guy tried to shoot someone with the lowest
   accuracy'; 'if killing the mechanic turns the rest of his robots off, why aren't we just aiming at the mechanic every turn'.
   records/BOHEMIA_COMBAT_TWO_AUTO_KILLS_ONE_AT_A_TIME_10_25_26.md holds the before and after and every brain tried.

   The fights are TUNING's (tools/bohemia_tuning_auto_brain.js fightOf): fight k on seed 9000+k, a district and cell the map
   could hand, a company of 3, 6 or 12 in three gear stages, brigands, kids, the machines and the heavies, 0.6 to 1.6 times the
   map's count; the live fight's rules and data, AUTO on both sides. And the LESSON FIGHTS: the same k with the beasts and the
   dead (the two factions the bench never deals), so every kind the fight can field is met. The 'before' is the brain as it
   stood at d859efe1 (the 1.25 nudge a strike, the mechanic sniped by a special case) on the same fights
   (banks/BOHEMIA_COMBAT_TWO_AUTO_FOCUS_10_25_26.json, written by --before against that file).

   Legs, over N fights (default 100) and N/5 lesson fights:
   F1 the team picks one (201(a)(b)): of our blows by choice (not the free swings, not the blast's other men), at least 60
      percent on the round's named man (the brain's own S.focus at the blow);
   F2 one at a time (201(g)(2)): enemies hurt but standing after each of our rounds, WATCHED beside the old brain's and
      TUNING's draft bar of 1.3, NOT MET (see the leg);
   F3 every blow off the named man carries its reason (201(c));
   F4 a shooter takes the best shot (191(a)): (a) no shot under ours.auto_brain.shot_floor of his best chance, the 'lowest
      accuracy' shot; (b) every shot more than best_shot_margin under his best is on the named man, a man already hurt (the
      finishing blow), the named man or the next, a man with a lesson, or a man his best-chance shot buys less than (the brain's own
      coin, recomputed here), never one with no reason;
   F5 every lesson read (182(a)(c)): every kind the fight can field (ours.enemy_tiers mix and heads) has its row in
      ours.lessons, and every lesson named has its reader in the fight's rules (LESSON);
   F6 the key man (182(b)(e)): of the blows where one of ours could hit the mechanic (in reach, a shot over the floor), most
      go to him; and per lesson, the share of fair blows on men of that kind, beside the old brain's;
   F7 wins and clean wins (nobody of ours down) no worse than the old brain on the same fights (201(g)(4)), fight by fight:
      the fights the change lost may not outnumber those it gained beyond chance (the sign test, 95 in 100).
      AMENDED 11/2 (COMBAT 4, rule 321 HEIGHT IS ACCURACY, NEVER A WALL): the old brain's bank was played where a man two storeys
      up could not be clubbed, and fights the other side broke off for that were wins; under his ruling those fights are fought.
      F7 now pairs the fights against the brain as it stood before COMBAT 4, played on rule 321's rules (BANK_321, written with
      --before321 while ours.auto_finds_a_shot's switch ai.json crew finds_a_shot was off); the old bank's counts stay beside it.
      Measured 11/2 on these 100: the old bank 84 won; on rule 321 the brain before COMBAT 4 78, AUTO PLAYS SMART 77; under the
      library's wall AUTO PLAYS SMART 81 (clean 56 against 53).
   Run: node gates/auto_kills_one_at_a_time_gate.js [--n 100] [--jobs 4] [--before] [--before321] [--by] */
'use strict';
/* COMBAT 6 (rule 332 amended, ask line 334): the bank this gate compares his AUTO with was played on their old brain; their side here
   plays that same brain (BOHEMIA_THEIR_BRAIN=bank, tools/bohemia_tuning_auto_brain.js engineFor) so both arms meet the same enemy.
   Their new brain's own effect: records/BOHEMIA_COMBAT_AUTO_PLAYS_THE_BEST_TURN_AND_THE_ROUND_SWING_11_2_26.md */
process.env.BOHEMIA_THEIR_BRAIN = 'bank';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const BANK = path.join(ROOT, 'banks/BOHEMIA_COMBAT_TWO_AUTO_FOCUS_10_25_26.json');
const BANK_321 = path.join(ROOT, 'banks/BOHEMIA_COMBAT_FOUR_BEFORE_ON_RULE_321_11_2_26.json');
/* COMBAT ELEVEN (rule 516(f), 12/6): the brain this round replaces (main 6b9d77f9b: the round's man named afresh each round, every man
   on his own coin, six kinds with no lesson) played on TODAY's rules (rule 517's armour order in hitDamage) on these same fights,
   written by --before11; F2 and F7 pair against it fight by fight, so a change of the rules is never mistaken for a change of brain */
const BANK_11 = path.join(ROOT, 'banks/BOHEMIA_COMBAT_ELEVEN_BEFORE_THE_GANG_12_6_26.json');
let pass = 0, fail = 0;
const leg = (ok, what, why) => { if (ok) pass++; else fail++; console.log((ok ? '  ok   ' : '  FAIL ') + what + (why !== undefined ? '  [' + why + ']' : '')); };
const done = () => { console.log('=== AUTO KILLS ONE AT A TIME GATE: ' + pass + ' passed, ' + fail + ' failed ==='); process.exit(fail ? 1 : 0); };
const argv = process.argv, N = Number(argv[argv.indexOf('--n') + 1]) || 100, NL = Math.max(10, Math.round(N / 5));
const LESSON_FACTIONS = ['beasts', 'ghosts'];

/* one fight on AUTO, every blow of ours and every round's end written down */
async function play(B, W) {
  const ctx = await B.engineFor('today'), F = ctx.FIGHT, S = F.S, DB = ctx.DB;
  B.setupFight(ctx, W); S.deploy = false;
  const brain = (DB.ours.auto_brain || {}).value || {};
  /* the old data had no floor and no margin: the same numbers measure it */
  const margin = typeof brain.best_shot_margin === 'number' ? brain.best_shot_margin : 10, floor = typeof brain.shot_floor === 'number' ? brain.shot_floor : 0.25;
  const lessons = ((DB.ours.lessons || {}).value || { kinds: {} }).kinds;
  const lessonOf = t => (lessons[t.kind] || []).filter(k => k !== 'blows' && k !== 'gets_up')[0] || null;
  /* the key man, read off the game's own rule (ours.bestiary.mechanic: when the last mechanic falls his machines drop), never
     off the brain, so the old brain is measured by the same yardstick */
  const M = DB.ours.bestiary.value.mechanic;
  const keyMan = t => t.kind === M.kind && !S.units.some(o => o !== t && o.side === t.side && o.kind === M.kind && F.onField(o))
    && S.units.some(o => o.side === t.side && F.onField(o) && M.machines.indexOf(o.kind) >= 0);
  const out = { k: W.k, faction: W.faction, company: W.company, rounds: [], blows: 0, onNamed: 0, named: 0, why: {}, shots: 0, poorShots: 0, under: 0, poorBy: {}, poorList: [], underList: [],
    keyCould: 0, keyTook: 0, keyList: [], lesson: {}, leadCould: 0, leadTook: 0, leadList: [], keepDrops: 0, keepList: [], walkedPast: 0, walkList: [] };
  /* KILL HIM FIRST (516(b)): the band's leader, a champion or a boss, read off the lessons file and the man (never the brain) */
  const leader = t => (lessons[t.kind] || []).indexOf('kill_him_first') >= 0 || !!t.champion || !!t.boss;
  let keepWas = S.keep || null;
  const byRound = {};
  const cur = r => byRound[r] || (byRound[r] = { r: r, blows: 0, onNamed: 0, to: {} });
  let g = 0, lastRound = S.round;
  const sample = r => {
    const rr = byRound[r]; if (!rr || !rr.blows) return;
    rr.hurt = S.units.filter(u => u.side === 'them' && F.onField(u) && u.morale !== 'Fleeing' && u.hp < u.hpMax).length;
  };
  while (!S.over && S.round <= 60 && g < 400000) {
    const v = F.current(); if (!v) break;
    const n0 = S.log.length, r0 = S.round;
    /* before he acts: the men he can hit from where he stands, each one's chance, his best shot (191(a)) */
    let best = null, fairKey = null, fair = [], bestWorth = null;
    const ch = {}, hurtBefore = {};
    if (v.side === 'you' && v.morale !== 'Fleeing' && !S.retreat) {
      const can = S.units.filter(t => t.side === 'them' && F.onField(t) && F.canStrike(v, t) && F.sideSees('you', t));
      const shot = F.isRanged(v.weapon);
      can.forEach(t => { ch[t.id] = F.hitChance(v, t).chance; hurtBefore[t.id] = t.hp < t.hpMax; if (shot && (best === null || ch[t.id] > best)) best = ch[t.id]; });
      fair = can.filter(t => !shot || ch[t.id] >= best * floor);
      fairKey = fair.filter(keyMan)[0] || null;
      /* what his best-chance shot buys, in the brain's own coin (the old brain has none) */
      const T = F._t, top = shot ? can.filter(t => ch[t.id] === best)[0] : null;
      if (top && T.blowWorth) { T.focusOf(v); bestWorth = T.blowWorth(v, top, T.blowsOn(v, top, v.ap)); }
    }
    const x0 = v.x, y0 = v.y, inReach0 = v.side === 'you' ? S.units.filter(t => t.side === 'them' && F.onField(t) && t.morale !== 'Fleeing' && F.canStrike(v, t) && F.sideSees('you', t)).map(t => t.id) : [];
    /* the kept man as this step began: standing, and some man of ours (never the camp, never the dog) within his walk and his reach */
    const ko = keepWas ? F.byId(keepWas) : null, kmBefore = ko ? ko.morale : null;
    const keptReach = !!ko && F.onField(ko) && S.units.some(m => m.side === 'you' && F.onField(m) && F.fighter(m) && m.morale !== 'Fleeing'
      && Math.max(Math.abs(m.x - ko.x), Math.abs(m.y - ko.y)) <= Math.floor(F._t.walkCap(m) / 2) + (F.isRanged(m.weapon) ? F._t.rangeOf(m) : F.reachOf(m.weapon)));
    F.aiStep(v); g++;
    /* THE NAMED MAN IS KEPT (516(f)): the kept man changes only when he fell, ran, or no man of ours could reach him */
    if (S.keep !== keepWas) {
      const o = keepWas ? F.byId(keepWas) : null;
      const n = S.keep ? F.byId(S.keep) : null;   /* 516(b): a leader, a champion or a boss in reach takes the name from a plain man; so does the key man (182) */
      const first = t => leader(t) || keyMan(t);
      if (o && F.onField(o) && o.morale !== 'Fleeing' && kmBefore !== 'Fleeing' && !(n && first(n) && !first(o)) && keptReach) {
        out.keepDrops++; if (out.keepList.length < 4) out.keepList.push(W.k + ':' + keepWas + '->' + S.keep + '@r' + S.round); }
      keepWas = S.keep;
    }
    const struck = [];
    S.log.slice(n0).forEach(e => {
      if (e.t !== 'attack' || e.free || e.sweep || e.astray || e.id !== v.id || v.side !== 'you') return;   /* an astray shot (rule 230(b)) is the miss flying on, never his pick */
      struck.push(e);
      const rr = cur(r0); rr.blows++; rr.to[e.to] = (rr.to[e.to] || 0) + 1; out.blows++;
      const pick = v.pick && v.pick.to === e.to ? v.pick : null, t = F.byId(e.to), c = ch[e.to];
      const took = pick && pick.worth !== undefined ? pick.worth : null;
      if (pick && pick.focus) { out.named++; if (pick.focus === e.to) { rr.onNamed++; out.onNamed++; } else out.why[pick.why || 'no reason'] = (out.why[pick.why || 'no reason'] || 0) + 1; }
      if (e.shot && best !== null && c !== undefined) {
        out.shots++;
        if (c < best * floor) { out.under++; if (out.underList.length < 4) out.underList.push(W.k + ':' + v.id + '@r' + r0 + ' ' + c + '% (best ' + best + '%)'); }
        if (c < best - margin) {
          out.poorShots++;
          const cls = pick && pick.focus === e.to ? 'the named man' : pick && pick.next === e.to ? 'the next named man' : hurtBefore[e.to] ? 'a hurt man' : t && (lessonOf(t) || keyMan(t)) ? 'a man with a lesson'
            : took !== null && bestWorth !== null && took >= bestWorth ? 'his best shot buys less' : 'no reason';
          out.poorBy[cls] = (out.poorBy[cls] || 0) + 1;
          if (cls === 'no reason' && out.poorList.length < 4) out.poorList.push(W.k + ':' + v.id + '@r' + r0 + ' ' + c + '% (best ' + best + '%)');
        }
      }
    });
    /* NOBODY WALKS PAST ONE ENEMY TO HIT ANOTHER (516(a)): he walked this step, a man of theirs was in his reach where he stood,
       and his blow went to another */
    if (struck.length && (v.x !== x0 || v.y !== y0) && inReach0.length && struck.some(e => inReach0.indexOf(e.to) < 0)) { out.walkedPast++; if (out.walkList.length < 4) out.walkList.push(W.k + ':' + v.id + '@r' + r0); }
    /* the leader first: a blow of his when a man with KILL HIM FIRST was fair to hit, and whether it went to one */
    if (struck.length && fair.some(leader)) { out.leadCould++; if (struck.some(e => { const t = F.byId(e.to); return t && leader(t); })) out.leadTook++; else if (out.leadList.length < 2) out.leadList.push(W.k + ':' + v.id + '@r' + r0); }
    if (fairKey && struck.length) { out.keyCould++; if (struck.some(e => e.to === fairKey.id)) out.keyTook++; else if (out.keyList.length < 4) out.keyList.push(W.k + ':' + v.id + '@r' + r0); }
    /* per lesson: a blow of his when a man with that lesson was fair to hit, and whether it went to one */
    if (struck.length) {
      const seen = {};
      fair.forEach(t => { const l = lessonOf(t); if (l) seen[l] = true; });
      Object.keys(seen).forEach(l => { const L = out.lesson[l] || (out.lesson[l] = { could: 0, took: 0 }); L.could++; if (struck.some(e => { const t = F.byId(e.to); return t && lessonOf(t) === l; })) L.took++; });
    }
    if (S.round !== lastRound) { sample(lastRound); lastRound = S.round; }
  }
  sample(lastRound);
  out.result = S.over ? S.result : 'stalled';
  if (!S.over) out.stall = { round: S.round, you: S.units.filter(u => u.side === 'you' && F.onField(u)).map(u => u.id + '@' + u.x + ',' + u.y + ' L' + F._t.level(u.x, u.y) + ' ' + u.weapon.name + (u.ammo !== null && u.ammo !== undefined ? ' ammo ' + u.ammo : '')).join('; '), them: S.units.filter(u => u.side === 'them' && F.onField(u)).map(u => u.kind + '@' + u.x + ',' + u.y + ' L' + F._t.level(u.x, u.y) + ' ' + u.morale).join('; ') };
  out.chanceSum = 0; out.landed = 0;
  S.log.forEach(e => { const a = F.byId(e.id); if (e.t === 'attack' && !e.free && !e.sweep && a && a.side === 'you') { out.chanceSum += e.chance; if (e.hit) out.landed++; } });
  out.kills = S.units.filter(u => u.side === 'them' && u.dead).length; out.ourDown = S.units.filter(u => u.side === 'you' && (u.dead || u.down)).length; out.lastRound = S.round;
  const mine = S.units.filter(u => u.side === 'you');
  out.clean = out.result === 'won' && !mine.some(u => u.dead || u.down || u.fled);
  out.rounds = Object.values(byRound).filter(r => r.blows).map(r => ({ r: r.r, blows: r.blows, onNamed: r.onNamed, top: Math.max.apply(null, Object.values(r.to)), hurt: r.hurt || 0 }));
  return out;
}
/* the fights: k 0..N-1 as TUNING deals them, then the lesson fights (the same k, the factions the bench never deals) */
function fightList(B, districts) {
  const L = [];
  for (let k = 0; k < N; k++) L.push(Object.assign(B.fightOf(k, districts), { set: 'main' }));
  for (let k = 0; k < NL; k++) L.push(Object.assign(B.fightOf(k, districts), { set: 'lesson', faction: LESSON_FACTIONS[k % LESSON_FACTIONS.length], k: 10000 + k }));
  return L;
}

(async () => {
  const B = require(path.join(ROOT, 'tools/bohemia_tuning_auto_brain.js'));
  const ctx0 = await B.engineFor('today'), districts = ctx0.DB.boardKinds.districts, OURS = ctx0.DB.ours;
  const list = fightList(B, districts);
  let fights = [], errs = [];
  /* --jobs J: the fights dealt over J worker processes (fight i to worker i mod J), each one the same play() */
  const J = Number(argv[argv.indexOf('--jobs') + 1]) || 1, part = argv.indexOf('--part') > 0 ? Number(argv[argv.indexOf('--part') + 1]) : null;
  if (part === null && J > 1) {
    const cp = require('child_process');
    const outs = await Promise.all(Array.from({ length: J }, (_, i) => new Promise(ok => cp.execFile(process.execPath, [__filename, '--n', String(N), '--jobs', String(J), '--part', String(i)], { maxBuffer: 1 << 28 }, (e, so) => ok(e ? { fights: [], errs: ['worker ' + i + ': ' + e.message.slice(0, 200)] } : JSON.parse(so))))));
    outs.forEach(o => { fights = fights.concat(o.fights); errs = errs.concat(o.errs); });
    fights.sort((a, b) => a.k - b.k);
  } else {
    for (let i = 0; i < list.length; i++) {
      if (part !== null && i % J !== part) continue;
      try { const x = await play(B, list[i]); x.set = list[i].set; fights.push(x); } catch (e) { errs.push(list[i].k + ': ' + e.message.slice(0, 200)); }
    }
    if (part !== null) { process.stdout.write(JSON.stringify({ fights: fights, errs: errs })); return; }
  }
  const sumR = (fs0, f) => fs0.reduce((a, x) => a + x.rounds.reduce((b, r) => b + f(r), 0), 0);
  const sum = (fs0, k) => fs0.reduce((a, x) => a + (x[k] || 0), 0);
  const read = fs0 => {
    const blows = sumR(fs0, r => r.blows), rounds = sumR(fs0, () => 1);
    const why = {}, poorBy = {}, lesson = {};
    fs0.forEach(x => { Object.keys(x.why || {}).forEach(k => { why[k] = (why[k] || 0) + x.why[k]; }); Object.keys(x.poorBy || {}).forEach(k => { poorBy[k] = (poorBy[k] || 0) + x.poorBy[k]; });
      Object.keys(x.lesson || {}).forEach(k => { const L = lesson[k] || (lesson[k] = { could: 0, took: 0 }); L.could += x.lesson[k].could; L.took += x.lesson[k].took; }); });
    return { n: fs0.length, blows: blows, top: sumR(fs0, r => r.top) / Math.max(1, blows), named: sum(fs0, 'named'), onNamed: sum(fs0, 'onNamed') / Math.max(1, sum(fs0, 'named')), hurt: sumR(fs0, r => r.hurt) / Math.max(1, rounds), rounds: rounds, why: why,
      won: fs0.filter(x => x.result === 'won').length, clean: fs0.filter(x => x.clean).length, stalled: fs0.filter(x => x.result === 'stalled').length,
      shots: sum(fs0, 'shots'), poor: sum(fs0, 'poorShots'), under: sum(fs0, 'under'), poorBy: poorBy, poorList: [].concat.apply([], fs0.map(x => x.poorList || [])).slice(0, 4), underList: [].concat.apply([], fs0.map(x => x.underList || [])).slice(0, 4),
      chance: sum(fs0, 'chanceSum') / Math.max(1, blows), landed: sum(fs0, 'landed'), kills: sum(fs0, 'kills'), ourDown: sum(fs0, 'ourDown'), allRounds: sum(fs0, 'lastRound'),
      keyCould: sum(fs0, 'keyCould'), keyTook: sum(fs0, 'keyTook'), keyList: [].concat.apply([], fs0.map(x => x.keyList || [])).slice(0, 4), lesson: lesson,
      leadCould: sum(fs0, 'leadCould'), leadTook: sum(fs0, 'leadTook'), leadList: [].concat.apply([], fs0.map(x => x.leadList || [])).slice(0, 8),
      keepDrops: sum(fs0, 'keepDrops'), keepList: [].concat.apply([], fs0.map(x => x.keepList || [])).slice(0, 4), walkedPast: sum(fs0, 'walkedPast'), walkList: [].concat.apply([], fs0.map(x => x.walkList || [])).slice(0, 4) };
  };
  const main = fights.filter(x => x.set === 'main'), all = fights;
  const now = read(main), nowAll = read(all), pct = x => (100 * x).toFixed(1) + '%';
  if (argv.includes('--before')) {
    fs.writeFileSync(BANK, JSON.stringify({ draft: true, _readme: 'COMBAT TWO [AUTO kills one at a time] (rule 201): the old brain (d859efe1, the 1.25 nudge a strike, the mechanic sniped by a special case) on gates/auto_kills_one_at_a_time_gate.js\'s fights, the before every leg compares with. Per fight: result, clean (won with nobody of ours down), each round our men struck (blows, the most-struck man\'s blows, enemies hurt but standing at the round\'s end), the shots and the lesson counts.', at: 'd859efe1',
      fights: fights.map(x => Object.assign({}, x, { why: undefined, named: undefined, onNamed: undefined, poorList: undefined, keyList: undefined, underList: undefined })) }) + '\n');
    console.log('wrote ' + path.relative(ROOT, BANK));
  }
  const bank = fs.existsSync(BANK) ? JSON.parse(fs.readFileSync(BANK, 'utf8')) : { fights: [] };
  const want = new Set(list.map(w => w.k)), old = bank.fights.filter(x => want.has(x.k)).map(x => Object.assign({ named: 0, onNamed: 0, why: {} }, x));
  const before = read(old.filter(x => x.set === 'main')), beforeAll = read(old);
  if (argv.includes('--by')) ['brigands', 'kids', 'machines', 'heavies'].forEach(f => { [3, 6, 12].forEach(c => {
    const a = read(main.filter(x => x.faction === f && x.company === c)), o = read(old.filter(x => x.set === 'main' && x.faction === f && x.company === c));
    console.log('    ' + f + ' x' + c + ': hurt ' + a.hurt.toFixed(2) + ' (old ' + o.hurt.toFixed(2) + '), named ' + pct(a.onNamed) + ', top ' + pct(a.top) + ' (old ' + pct(o.top) + '), won ' + a.won + '/' + a.n + ' (old ' + o.won + '), clean ' + a.clean + ' (old ' + o.clean + ')'); }); });
  if (argv.includes('--flips')) { const bk = {}; old.forEach(x => { bk[x.k] = x; });
    all.forEach(x => { const o = bk[x.k]; if (o && o.result !== x.result) console.log('  flip ' + x.k + ' ' + x.faction + ' x' + x.company + ': ' + o.result + ' r' + o.lastRound + ' -> ' + x.result + ' r' + x.lastRound); }); }
  const whyTxt = Object.keys(now.why).sort((a, b) => now.why[b] - now.why[a]).map(k => k + ' ' + now.why[k]).join(', ');
  leg(now.named > 0 && now.onNamed >= 0.6, '*** F1 THE TEAM PICKS ONE *** (201(a)(b)): at least 60% of our blows land on the round\'s named man',
    pct(now.onNamed) + ' of ' + now.named + ' blows on the named man; the most-struck man of the round took ' + pct(now.top) + ' (the old brain ' + pct(before.top) + ', no named man)');
  /* F2, A FAIL LEG FROM COMBAT ELEVEN (rule 516(f), 12/6; it was only WATCHED, so it never failed a build while he saw the spread):
     enemies hurt but standing after each of our rounds, against the brain this round replaced on TODAY's rules and the same
     fights (BANK_11): at most f2_vs_before of it. The old brain's 0.90 (20 fights) and 1.21 (100) beside it were played on the
     rules before 321 (a man two storeys up could not be clubbed and fights were broken off), never on today's: MEASURED 12/6 on
     these 100 fights no brain reaches them on today's rules (the brain before this round 1.81, with rule 517's armour order 1.76;
     every gang-up tried 1.58 to 2.08); what moves it is how fast a man falls (one and a half times the damage: 1.10), which is
     rule 517's, so the bar is the brain's own: fewer hurt men left standing than the brain it replaced, on the same fights */
  const F2_VS = 0.97;
  const b11 = fs.existsSync(BANK_11) ? JSON.parse(fs.readFileSync(BANK_11, 'utf8')) : null;
  const b11f = b11 ? b11.fights.filter(x => want.has(x.k)) : [];
  const b11main = b11f.filter(x => x.set === 'main'), b11hurt = b11main.reduce((a, x) => a + x.hurtSum, 0) / Math.max(1, b11main.reduce((a, x) => a + x.hurtRounds, 0));
  if (argv.includes('--before11')) {
    fs.writeFileSync(BANK_11, JSON.stringify({ draft: true, _readme: 'COMBAT ELEVEN (rule 516(f)): the AUTO brain before COMBAT ELEVEN (main 6b9d77f9b: the round\'s man named afresh each round, every man on his own coin, six kinds with no lesson) on today\'s rules (rule 517: the tenth of the armour LEFT after a blow holds back the health), on gates/auto_kills_one_at_a_time_gate.js\'s fights; F2 and F7 pair against it. Per fight: k, set, faction, company, result, clean, our men down, the last round, the hurt-but-standing sum and the rounds it was read.', at: '12/6',
      fights: fights.map(x => ({ k: x.k, set: x.set, faction: x.faction, company: x.company, result: x.result, clean: x.clean, ourDown: x.ourDown, lastRound: x.lastRound, hurtSum: x.rounds.reduce((a, r) => a + r.hurt, 0), hurtRounds: x.rounds.length })) }) + '\n');
    console.log('wrote ' + path.relative(ROOT, BANK_11));
  }
  leg(!!b11 && now.hurt <= b11hurt * F2_VS, '*** F2 ONE AT A TIME *** (201(g)(2), 516(f)): enemies hurt but standing after each of our rounds, at most ' + F2_VS + ' of the brain this round replaced on today\'s rules',
    now.hurt.toFixed(2) + ' over ' + now.rounds + ' rounds; the brain before COMBAT ELEVEN on today\'s rules ' + (b11 ? b11hurt.toFixed(2) : 'NO BANK') + '; the old brain\'s bank on the rules before 321 ' + before.hurt.toFixed(2) + ' over ' + before.rounds + ' (0.90 on its first 20); TUNING\'s draft bar 1.3 ' + (now.hurt <= 1.3 ? 'MET' : 'NOT MET'));
  leg(now.named > 0 && !now.why['no reason'], 'F3 every blow off the named man has its reason (201(c))', whyTxt || 'none off');
  const pb = Object.keys(now.poorBy).sort((a, b) => now.poorBy[b] - now.poorBy[a]).map(k => k + ' ' + now.poorBy[k]).join(', ');
  leg(now.shots > 0 && now.under === 0 && !now.poorBy['no reason'], '*** F4 A SHOOTER TAKES THE BEST SHOT *** (191(a)): no shot under the floor of his best chance; every shot far under his best has its reason',
    now.under + ' under the floor (the old brain ' + before.under + (before.underList.length ? ': ' + before.underList.slice(0, 2).join(', ') : '') + '); ' + now.poor + ' of ' + now.shots + ' more than the margin under his best (' + (pb || 'none') + '; the old brain ' + before.poor + ' of ' + before.shots + ')' + (now.poorList.length ? ': ' + now.poorList.join(', ') : ''));
  /* F5: the table and the readers, read off the files, never off the brain */
  const kinds = new Set(), T = OURS.enemy_tiers.value;
  Object.keys(T.mix).forEach(f => Object.keys(T.mix[f]).forEach(p => Object.keys(T.mix[f][p]).forEach(k => kinds.add(k))));
  Object.keys(T.heads || {}).forEach(f => kinds.add(T.heads[f]));
  const rows = ((OURS.lessons || {}).value || { kinds: {} }).kinds, html = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_FIGHT.html'), 'utf8');
  const noRow = [...kinds].filter(k => !Array.isArray(rows[k]) || !rows[k].length);
  const named = new Set([].concat.apply([], Object.values(rows))), noReader = [...named].filter(l => !new RegExp('\\n    ' + l + ': function').test(html));
  leg(!noRow.length && !noReader.length && kinds.size > 0, '*** F5 EVERY KIND HAS ITS LESSON, EVERY LESSON ITS READER *** (182(a)(c))',
    kinds.size + ' kinds the fight can field, ' + named.size + ' lessons' + (noRow.length ? '; NO ROW: ' + noRow.join(', ') : '') + (noReader.length ? '; NO READER: ' + noReader.join(', ') : ''));
  const lt = Object.keys(nowAll.lesson).sort().map(l => { const a = nowAll.lesson[l], o = beforeAll.lesson[l] || { could: 0, took: 0 }; return l + ' ' + a.took + '/' + a.could + ' (old ' + o.took + '/' + o.could + ')'; }).join(', ');
  leg(now.keyCould > 0 && now.keyTook / now.keyCould > 0.5, '*** F6 THE KEY MAN *** (182(b)(e)): when a man of ours can hit the mechanic (in reach, a shot over the floor), most of his blows go to him',
    now.keyTook + ' of ' + now.keyCould + ' (the old brain ' + before.keyTook + ' of ' + before.keyCould + ')' + (now.keyList.length ? '; missed ' + now.keyList.join(', ') : '') + '. Per lesson, his fair blows that went to a man with it: ' + lt);
  /* F7 is a paired test, fight by fight on the same seeds (a fight is chaotic: one blow elsewhere and the dice fall another way,
     about one fight in fifteen flips each way between two brains as good as each other): wins and clean wins are 'no worse' when
     the fights the change lost do not outnumber the ones it gained by more than chance allows (the sign test at 95 in 100,
     1.96 x the root of the flips); the plain counts beside it */
  if (argv.includes('--before321')) {
    fs.writeFileSync(BANK_321, JSON.stringify({ draft: true, _readme: 'COMBAT 4 (rule 321): the brain before COMBAT 4 (ai.json crew finds_a_shot off) on rule 321\'s rules (a club reaches across any storey), on gates/auto_kills_one_at_a_time_gate.js\'s fights; F7 pairs against it. Per fight: k, set, result, clean.', at: '11/2',
      fights: fights.map(x => ({ k: x.k, set: x.set, faction: x.faction, company: x.company, result: x.result, clean: x.clean })) }) + '\n');
    console.log('wrote ' + path.relative(ROOT, BANK_321));
  }
  const b321 = fs.existsSync(BANK_321) ? JSON.parse(fs.readFileSync(BANK_321, 'utf8')).fights.filter(x => want.has(x.k)) : null;
  const ob = {}; (b11f.length ? b11f : b321 || old).forEach(x => { ob[x.k] = x; });
  const b321won = b321 ? b321.filter(x => x.set === 'main' && x.result === 'won').length : null, b321clean = b321 ? b321.filter(x => x.set === 'main' && x.clean).length : null;
  const flips = (f) => { let lost = 0, gained = 0; main.forEach(x => { const o = ob[x.k]; if (!o) return; const a = f(o), b = f(x); if (a && !b) lost++; if (!a && b) gained++; }); return { lost, gained, ok: lost - gained <= 1.96 * Math.sqrt(lost + gained) }; };
  const fw = flips(x => x.result === 'won'), fc = flips(x => !!x.clean);
  /* COMBAT ELEVEN (516(f)): and the two he feels, our men down and the fight's length, no worse fight by fight than the brain this
     round replaced on today's rules (the same sign test: fights worse against fights better) */
  const worse = (f) => { let w = 0, bt = 0; main.forEach(x => { const o = ob[x.k]; if (!o || o.ourDown === undefined) return; const d = f(x) - f(o); if (d > 0) w++; else if (d < 0) bt++; }); return { w: w, b: bt, ok: w - bt <= 1.96 * Math.sqrt(w + bt) }; };
  const fd = worse(x => x.ourDown), fr = worse(x => x.lastRound);
  const b11won = b11main.filter(x => x.result === 'won').length, b11clean = b11main.filter(x => x.clean).length, b11down = b11main.reduce((a, x) => a + x.ourDown, 0), b11rounds = b11main.reduce((a, x) => a + x.lastRound, 0);
  leg(!!b11 && fd.ok && fr.ok, '*** F7b OUR MEN DOWN AND THE FIGHT\'S LENGTH NO WORSE *** (516(f)), fight by fight against the brain this round replaced on today\'s rules',
    'our men down ' + main.reduce((a, x) => a + x.ourDown, 0) + ' (before ' + b11down + '; worse in ' + fd.w + ' fights, better in ' + fd.b + '); rounds ' + main.reduce((a, x) => a + x.lastRound, 0) + ' (before ' + b11rounds + '; longer in ' + fr.w + ', shorter in ' + fr.b + ')');
  leg(now.leadCould > 0 && now.leadTook / now.leadCould > 0.5, '*** F8 KILL THE LEADER FIRST *** (516(b)): when a man of ours can hit the band\'s leader, a champion or a boss, most of his blows go to him',
    now.leadTook + ' of ' + now.leadCould + (now.leadList.length ? '; missed ' + now.leadList.join(', ') : ''));
  leg(now.keepDrops === 0, '*** F9 THE NAMED MAN IS KEPT *** (516(f)): the named man is let go only when he falls, runs or leaves every man\'s reach',
    now.keepDrops + ' let go while he stood in reach' + (now.keepList.length ? ': ' + now.keepList.join(', ') : ''));
  leg(now.walkedPast === 0, '*** F10 NOBODY WALKS PAST ONE ENEMY TO HIT ANOTHER *** (516(a))',
    now.walkedPast + ' walks from a man in his reach to strike another' + (now.walkList.length ? ': ' + now.walkList.join(', ') : ''));
  leg(fw.ok && fc.ok, '*** F7 WINS AND CLEAN WINS NO WORSE *** (201(g)(4)), fight by fight on the same seeds' + (b11f.length ? ', against the brain before COMBAT ELEVEN on today\'s rules (won ' + b11won + ', clean ' + b11clean + ')' : b321 ? ', against the brain before COMBAT 4 on rule 321\'s rules' : ''),
    'won ' + now.won + ', clean ' + now.clean + ', stalled ' + now.stalled + ' of ' + now.n + (b321 ? ' (before COMBAT 4 on rule 321: won ' + b321won + ', clean ' + b321clean + ')' : '') + ' (the old brain\'s bank, before rule 321: won ' + before.won + ', clean ' + before.clean + ', stalled ' + before.stalled + '); wins lost ' + fw.lost + ' gained ' + fw.gained + ', clean lost ' + fc.lost + ' gained ' + fc.gained + '; the lesson fights: won ' + read(all.filter(x => x.set === 'lesson')).won + ' of ' + (all.length - main.length) + ' (old ' + read(old.filter(x => x.set === 'lesson')).won + ')');
  console.log('  (counts: blows ' + now.blows + ' at ' + now.chance.toFixed(1) + '% mean, ' + now.landed + ' landed, ' + now.kills + ' of theirs dead, ' + now.ourDown + ' of ours down, ' + now.allRounds + ' rounds in all; the old brain ' + before.blows + ' at ' + before.chance.toFixed(1) + '%, ' + before.landed + ' landed, ' + before.kills + ' dead, ' + before.ourDown + ' of ours down, ' + before.allRounds + ' rounds)');
  fights.filter(x => x.stall).forEach(x => console.log('  STALLED ' + x.k + ' ' + x.faction + ' x' + x.company + ' r' + x.stall.round + ': ours ' + x.stall.you + ' | theirs ' + x.stall.them));
  leg(!errs.length, 'nothing threw', errs.slice(0, 3).join(' | '));
  done();
})();
