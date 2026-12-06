#!/usr/bin/env node
/* THE BIG SWING, AND HIS OWN MAN LEVELS LIKE THE REST (COMBAT THIRTEEN; VAMILY rules 551 with (g), and 562; the research and
   design record, older than this gate: records/BOHEMIA_COMBAT_THIRTEEN_THE_BIG_SWING_AND_HIS_LEVELS_12_6_26.md).
   Paolo 12/6: 'my guy with the claymore... he doesn't even in auto combat try to line himself up to hit more than one person at
   the same time'; 'the player that I started with is taking forever to get past level 5... why is he still pulling out a pistol'.

   Legs (the record's s4), over the probe's seeded AUTO fights (tools/bohemia_combat_thirteen_xp_probe_12_6_26.js: YOU first with
   the CLAYMORE in his hands and the PISTOL in his bag, the crew's own kits, five kinds of enemy) against the bank of the brain before
   (banks/BOHEMIA_COMBAT_THIRTEEN_BEFORE_THE_BIG_SWING_12_6_26.json, written by --before on the tree before the build):
   B1 THE BIG SWING MORE OFTEN (551(e)): his claymore blows that catch two or more, of his blows of choice, at least B1_MORE times
      the bank's share (the board's own ceiling is the turns two can be caught at all: the record s5);
   B2 THE CHANCES TAKEN (551(a)): of his turns a sweep catching two or more is on offer (from where he stands, or a walk away out
      of a ring), he takes it on at least B2_TAKEN of them, and more than the bank;
   B3 THE ODDS OF THE FREE SWINGS (551(g)), on a planted board (YOU in one man's ring, two of theirs side by side a step away): a
      weak man holding him and his defence high, he steps out and the swing catches the two; a strong man and his defence low, he
      stays and swings where he stands; on the same board at a middling chance over many seeds, the walks are held no more often
      than their odds said (the binomial 95% margin), and no walk is taken under ours.auto_big_swing.walk_pass_floor;
   B4 THE CLAYMORE NEVER WAITS ON A PISTOL (562(b)): the J legs below (J1 over the fights, J3 the planted board);
   B5 HIS EXPERIENCE INSIDE THE PARTY'S SPREAD (562(c)): YOU's experience a fight at least the other men's 25th percentile, and at
      least B5_MEAN of their mean;
   B6 rule 516's gang-up gate stays green on the same tree (gates/auto_kills_one_at_a_time_gate.js, in the suite beside this);
   J1 to J4 EACH MAN TO HIS JOB (rule 530, records/BOHEMIA_COMBAT_THIRTEEN_EACH_MAN_TO_HIS_JOB_12_6_26.md): over 100 seeded AUTO fights no
      melee man draws his bag's gun while a man of theirs is within two of his walks (J1) and no gunman leaves his own gun while it has
      rounds and a shot (J2); the planted claymore-and-pistol board walks and never draws (J3, 562(b)); netted with nobody in his reach
      the door stays open (J4);
   B8 WHY HE IS BEHIND (562(a)): engine/bohemia_kill_tally.js behind() names the cause in one plain line (fewer kills, or no
      Street School); the crew screen is UI TEN's and calls it;
   B7 THE MAIN MAN IS TOLD (562(a)): a company handed with its main man second (the pit in his order) fields him as the main man
      under his own name, the first man under his; the word home carries one main row, named as the crew screen named him; a
      company with no word on it (an origin's men) still makes its first row the main man; the crew screen's company() and the
      condition's hand-over read the flag.
   Run: node gates/the_big_swing_gate.js [--n 120] [--before] */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..');
const B = require(path.join(ROOT, 'tools/bohemia_tuning_auto_brain.js'));
let pass = 0, fail = 0;
const ok = (c, name, info) => { if (c) pass++; else fail++; console.log((c ? '   ok   ' : '   FAIL ') + name + (info !== undefined ? '  [' + (typeof info === 'string' ? info : JSON.stringify(info)) + ']' : '')); };

async function told() {
  const ctx = await B.engineFor('today'), F = ctx.FIGHT, S = F.S;
  const run = (company) => { ctx.setSeed(9001); F.setup({ auto: true, company: company, cap: company.length, party: { faction: 'brigands', count: 3, days: 30 }, days: 30, act: 1 });
    return S.units.filter(u => u.side === 'you').map(u => ({ name: u.name, main: !!u.main })); };
  const a = run([{ name: 'GARRETT GAINES', main: false, background: 'brawler', level: 5 }, { name: 'YOU', main: true, background: 'sellsword', level: 5 }, { name: 'TOBIAS PIKE', main: false, background: 'militia', level: 5 }]);
  ok(a.filter(m => m.main).length === 1 && a[1].main && a[1].name === 'YOU' && a[0].name === 'GARRETT GAINES' && !a[0].main,
    'B7 the pit in his order: YOU second is the main man under his own name, the first man under his', a);
  const b = run([{ name: 'GARRETT GAINES', background: 'brawler', level: 5 }, { name: 'EL LOBO', main: true, background: 'sellsword', level: 5 }]);
  ok(b.filter(m => m.main).length === 1 && b[1].main && b[1].name === 'EL LOBO' && b[0].name === 'GARRETT GAINES',
    'B7 a told main man keeps the name the crew screen gave him (the man he made), wherever he stands', b);
  const c = run([{ background: 'sellsword', level: 3 }, { background: 'militia', level: 3 }, { background: 'brawler', level: 3 }]);
  ok(c[0].main && c.filter(m => m.main).length === 1 && c[0].name === 'YOU', 'B7 an untold company (an origin\'s men): the first row is the main man, as before', c);
  const names = a.map(m => m.name); ok(new Set(names).size === names.length, 'B7 no two men of his share a name in the fight', names);
  /* the two doors that hand the company over read the flag */
  const roster = fs.readFileSync(path.join(ROOT, 'engine/bohemia_roster.js'), 'utf8'), cond = fs.readFileSync(path.join(ROOT, 'engine/bohemia_condition.js'), 'utf8');
  ok(/function company\(crew, today\)[\s\S]{0,200}main: !!m\.main/.test(roster), 'B7 the crew screen\'s company() says who the main man is (main: !!m.main)');
  ok(/canon\(m\.name, typeof m\.main === 'boolean' \? m\.main : i === 0\)/.test(cond), 'B7 the condition\'s hand-over keys his wounds by the flag, not his place');
  /* B8 (562(a)): the crew screen's one line on why a man is behind, worked out where the kills are kept (engine/bohemia_kill_tally.js
     behind; UI TEN's crew screen calls it) */
  const K = require(path.join(ROOT, 'engine/bohemia_kill_tally.js'));
  const few = K.behind([{ name: 'YOU', level: 5, tally: { fights: 12, kills: 3 } }, { name: 'GARRETT GAINES', level: 6, tally: { fights: 12, kills: 19 } }, { name: 'TOBIAS PIKE', level: 6, tally: { fights: 12, kills: 9 } }, { name: 'NEW', level: 2, tally: { fights: 0, kills: 0 } }]);
  const school = K.behind([{ name: 'YOU', level: 5, tally: { fights: 12, kills: 8 } }, { name: 'A', level: 6, perks: ['student'], tally: { fights: 12, kills: 9 } }, { name: 'B', level: 6, perks: ['student'], tally: { fights: 12, kills: 9 } }]);
  const even = K.behind([{ name: 'YOU', level: 6, tally: { fights: 12, kills: 3 } }, { name: 'G', level: 6, tally: { fights: 12, kills: 19 } }]);
  ok(/^FEWER KILLS: 3 IN 12 FIGHTS/.test(few.YOU || '') && !few.NEW && /^NO STREET SCHOOL/.test(school.YOU || '') && !Object.keys(even).length && K.BEHIND_DRAFT === true,
    'B8 why a man is behind, in one plain line: fewer kills, or no Street School when the men ahead carry it; nothing for a man level with the crew or with no fights yet (draft words)', [few, school, even]);
}
/* ---------- THE PLANTED BOARD: YOU with the claymore (and the pistol in his bag) on open level ground, three men of theirs set where
   the leg wants them, YOU's turn first; his whole turn on AUTO, what he did read off the fight's own log ---------- */
async function planted(seed, place, tweak, look) {
  const ctx = await B.engineFor('today'), F = ctx.FIGHT, S = F.S, T = F._t;
  ctx.setSeed(seed);
  F.setup({ auto: true, company: [{ name: 'YOU', main: true, background: 'sellsword', level: 5, gear: { main: 'greatsword', off: null, body: 'mail_hauberk', head: 'padded_flat_top_helmet', bag: ['switched_pistol'] } }],
    cap: 1, party: { faction: 'brigands', count: 3, days: 30 }, days: 30, act: 1 });
  S.deploy = false;
  const you = S.units.filter(u => u.side === 'you' && u.main)[0], them = S.units.filter(u => u.side === 'them');
  S.units.filter(u => u.side === 'you' && u !== you).forEach(u => { u.fled = true; });
  them.slice(3).forEach(u => { u.fled = true; });
  /* an open square of level ground nobody stands on */
  let c = null;
  const onF = u => F.onField(u);
  for (let y = 3; y < S.h - 4 && !c; y++) for (let x = 2; x < S.w - 4 && !c; x++) {
    let open = true;
    for (let dy = -2; dy <= 3 && open; dy++) for (let dx = -1; dx <= 3 && open; dx++) if (!T.passable(x + dx, y + dy) || T.level(x + dx, y + dy) !== 0 || S.units.some(u => onF(u) && u !== you && !them.slice(0, 3).includes(u) && u.x === x + dx && u.y === y + dy)) open = false;
    if (open) c = { x: x, y: y };
  }
  if (!c) return null;
  S.units.forEach(u => { if (u !== you && !them.slice(0, 3).includes(u)) { u.x = 0; u.y = 0; } });
  place(c, you, them.slice(0, 3));
  /* every man of theirs on the board with a hatchet in his hands (a gun holds no ring, rule 103) */
  const hatchet = ctx.DB.weapons.rows.filter(r => r.id === 'hatchet')[0];
  them.slice(0, 3).forEach(t => { t.weapon = hatchet; t.ammo = null; t.ammoMax = null; t.shield = null; t.bag = []; t.disarmed = false; });
  if (tweak) tweak(you, them.slice(0, 3));
  you.ap = you.apTurn; you.fat = 0; you.turnLog = S.log.length; you.btMoves = 0; you.btSwaps = 0;
  S.order = [you.id].concat(them.slice(0, 3).map(u => u.id)); S.idx = 0; S.focus = null; S.keep = null;
  if (look) return look(F, S, you, them.slice(0, 3));
  const n0 = S.log.length, x0 = you.x, y0 = you.y;
  for (let i = 0; i < 8 && F.current() === you && !S.over; i++) F.aiStep(you);
  const log = S.log.slice(n0).filter(e => e.id === you.id);
  const acts = log.filter(e => e.t === 'attack' && !e.free && !e.sweep);
  const first = acts[0] || null, caught = first ? 1 + log.filter(e => e.t === 'attack' && e.sweep).length : 0;
  return { moved: you.x !== x0 || you.y !== y0, at: [you.x - c.x, you.y - c.y], lineup: log.filter(e => e.t === 'lineup')[0] || null, held: log.some(e => e.t === 'held'),
    skill: first ? first.skill : null, caught: caught, drew: log.some(e => e.t === 'swap'), weapon: you.weapon.id, why: you.btWhy, said: you.btSay };
}
/* J3 (562(b)): YOU at the centre, three of theirs side by side four tiles off (more than a walk and a swing this turn, inside two
   of his walks) */
const FAR = (c, you, m) => { you.x = c.x - 1; you.y = c.y; m.forEach((t, i) => { t.x = c.x + 3; t.y = c.y - 1 + i; }); };
async function pistol() {
  let drew = 0, walked = 0, n = 0;
  for (let k = 0; k < 14; k++) {
    const r = await planted(9400 + k, FAR, (you, m) => { m.forEach(t => { t.hp = t.hpMax; }); });
    if (!r) continue; n++; if (r.drew) drew++; if (r.moved) walked++;
  }
  ok(n >= 4 && drew === 0 && walked === n, 'J3 (562(b)) the claymore, the pistol in his bag, three of theirs two walks off: he walks at them, never draws the pistol', n + ' boards, drew ' + drew + ', walked ' + walked);
}
/* J1, J2 (530(e)): every swap AUTO makes for his men over 100 fights, weighed against the rule at the moment it was made
   (tools/bohemia_combat_thirteen_jobs_probe_12_6_26.js) */
const JOBS = require(path.join(ROOT, 'tools/bohemia_combat_thirteen_jobs_probe_12_6_26.js'));
async function jobs() {
  const r = await JOBS.batch(100);
  ok(r.melee_to_gun_in_reach === 0, 'J1 (530(a)) no melee man draws a gun from his bag while a man of theirs can be reached with his own weapon within two of his walks',
    r.melee_to_gun_in_reach + ' of ' + r.melee_to_gun + ' gun draws (main a4048577e: 156 of 157); ' + r.swaps + ' swaps in ' + r.fights + ' fights (main 724)');
  ok(r.gun_to_melee_with_a_shot === 0, 'J2 (530(b)) no gunman leaves his own gun while it has rounds and a shot',
    r.gun_to_melee_with_a_shot + ' of ' + r.gun_to_melee + ' (main 250 of 261)' + (r.e_g.length ? ' e.g. ' + r.e_g.join('; ') : ''));
  /* J4: the rule's one door stays open, asked of the rule itself (FIGHT._t.jobAllows) on the planted board: three of theirs two walks
     off, his bag's pistol barred; the net on him (he cannot walk), the same pistol allowed; and with every man of theirs walled off
     (nobody his walk can reach), allowed */
  let n = 0, good = 0; const seen = [];
  for (let k = 0; k < 14; k++) {
    const q = await planted(9400 + k, FAR, (you, m) => { m.forEach(t => { t.hp = t.hpMax; }); }, (F, S, you, m) => {
      const gun = (you.bag || []).filter(b => b && F._t.isRanged(b))[0]; if (!gun) return null;
      const free = F._t.jobAllows(you, gun); you.netted = true; const net = F._t.jobAllows(you, gun); you.netted = false;
      const keep = m.map(t => [t.x, t.y]); m.forEach(t => { t.x = 0; t.y = 0; t.fled = true; }); const gone = F._t.jobAllows(you, gun); m.forEach((t, i) => { t.x = keep[i][0]; t.y = keep[i][1]; t.fled = false; });
      return { free: free, net: net, gone: gone };
    });
    if (!q) continue; n++; seen.push(q); if (!q.free && q.net && q.gone) good++;
  }
  ok(n >= 4 && good === n, 'J4 (530(a)) the door left open, asked of the rule: barred with them two walks off, open when the net holds him, open when nobody can be reached', n + ' boards, ' + good + ' right ' + JSON.stringify(seen.slice(0, 2)));
}
/* YOU at the centre, A beside him to the north (his ring), B and C a diagonal step away to the south-east, side by side: from the
   tile south-east of him one Swing catches both (and never A); from where he stands he can only hit A */
const LINEUP = (c, you, m) => { you.x = c.x; you.y = c.y; m[0].x = c.x; m[0].y = c.y - 1; m[1].x = c.x + 2; m[1].y = c.y + 1; m[2].x = c.x + 2; m[2].y = c.y + 2; };
const SET = (a, ms, md) => (you, m) => { m.forEach(t => { t.mskill = ms; }); you.mdef = md; m.forEach(t => { t.hp = t.hpMax; }); };
async function lineup() {
  /* B3 (551(g)): a weak man holding him, his defence high: he steps out and swings the two; a strong one, his defence low: he stays */
  const weak = await planted(9101, LINEUP, SET(0, 25, 30)), strong = await planted(9101, LINEUP, SET(0, 95, 0));
  ok(weak && weak.lineup && weak.moved && /^(Swing|Split)$/.test(weak.skill || '') && weak.caught >= 2 || (weak && weak.lineup && weak.held),
    'B3 good odds (a weak man holds him, his defence high): he steps out of the ring and the swing catches the two', weak);
  ok(strong && !strong.lineup && !strong.moved && strong.caught >= 1, 'B3 bad odds (a strong man holds him, his defence low): he stays and swings where he stands', strong);
  /* the walks get hit no more than their odds: the same board on many seeds at a middling chance */
  let n = 0, held = 0, want = 0, varS = 0, under = 0;
  for (let k = 0; k < LINEUP_RUNS; k++) {
    const r = await planted(9200 + k, LINEUP, SET(0, 55, 15));
    if (!r || !r.lineup) continue;
    n++; const q = 1 - r.lineup.pass / 100; want += q; varS += q * (1 - q); if (r.held) held++;
    if (r.lineup.pass / 100 < R_BS.walk_pass_floor) under++;
  }
  ok(n >= LINEUP_RUNS / 4 && held <= want + 1.96 * Math.sqrt(varS) + 1, 'B3 the walks out of a ring get held no more often than their odds said (the 95% margin)',
    n + ' walks, held ' + held + ', the odds said ' + want.toFixed(1) + ' +- ' + (1.96 * Math.sqrt(varS)).toFixed(1));
  ok(under === 0, 'B3 no walk out of a ring under the floor (ours.auto_big_swing.walk_pass_floor ' + R_BS.walk_pass_floor + ')', under);
}
const PROBE = require(path.join(ROOT, 'tools/bohemia_combat_thirteen_xp_probe_12_6_26.js'));
const BANK = path.join(ROOT, 'banks/BOHEMIA_COMBAT_THIRTEEN_BEFORE_THE_BIG_SWING_12_6_26.json');
const argv = process.argv, NF = Number(argv[argv.indexOf('--n') + 1]) || 120;
const B1_MORE = 1.1, B2_TAKEN = 0.75, B5_MEAN = 0.95;   /* measured 12/6 on the 120: 1.16x and 81% (the board's own ceiling is the turns two can be caught at all, the record s5) */
const pct = (a, q) => { const b = a.slice().sort((x, y) => x - y); return b[Math.max(0, Math.min(b.length - 1, Math.floor(q * (b.length - 1))))]; };
async function fights() {
  const all = await PROBE.batch(NF), sum = PROBE.summary(all), r = sum.raw;
  const now = { share: r.c2 / Math.max(1, r.blows), c2: r.c2, blows: r.blows, offers: r.here + r.walk, took: r.tookHere + r.tookWalk, drewNear: sum.pistol_drawn_with_a_man_in_two_walks,
    you: sum.you_xp_per_fight, rest: sum.rest_xp_per_fight_per_man, youP25: pct(r.youXp, 0.25), restP25: pct(r.restXp, 0.25), won: sum.won, fights: sum.fights };
  if (argv.includes('--before')) { fs.writeFileSync(BANK, JSON.stringify({ written: 'COMBAT THIRTEEN --before, the tree before THE BIG SWING', n: NF, sum: sum, now: now }, null, 1) + '\n'); console.log('   bank written: ' + JSON.stringify(now)); return; }
  const bank = fs.existsSync(BANK) ? JSON.parse(fs.readFileSync(BANK, 'utf8')) : null, was = bank ? bank.now : null;
  ok(!!was && was.fights === now.fights, 'the bank of the brain before is there, on the same fights', was ? was.fights + ' fights' : 'no bank: run --before on the tree before the build');
  if (!was) return;
  ok(now.share >= B1_MORE * was.share, 'B1 THE BIG SWING MORE OFTEN: his blows that catch two or more, at least ' + B1_MORE + 'x the brain before',
    now.c2 + ' of ' + now.blows + ' (' + (100 * now.share).toFixed(1) + '%) against ' + was.c2 + ' of ' + was.blows + ' (' + (100 * was.share).toFixed(1) + '%)');
  ok(now.took >= B2_TAKEN * now.offers && now.took / Math.max(1, now.offers) > was.took / Math.max(1, was.offers), 'B2 THE CHANCES TAKEN: of the turns two or more were on offer, he takes at least ' + (100 * B2_TAKEN) + '%, more than before',
    now.took + ' of ' + now.offers + ' against ' + was.took + ' of ' + was.offers);
  ok(now.you >= now.restP25 && now.you >= B5_MEAN * now.rest, 'B5 HIS EXPERIENCE INSIDE THE PARTY\'S SPREAD: YOU\'s experience a fight at least the other men\'s 25th percentile, and at least ' + B5_MEAN + ' of their mean',
    'YOU ' + now.you + ' a fight (25th percentile ' + now.youP25 + '), the others ' + now.rest + ' (' + now.restP25 + '); won ' + now.won + ' of ' + now.fights + ' (before ' + was.won + ')');
}
const LINEUP_RUNS = 120, R_BS = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/ours.json'), 'utf8')).auto_big_swing.value;
(async () => {
  console.log('THE BIG SWING, AND HIS LEVELS (COMBAT THIRTEEN, rules 551, 562)');
  if (argv.includes('--before')) { await fights(); return; }
  await lineup();
  await told();
  await pistol();
  await jobs();
  await fights();
  console.log('=== THE BIG SWING, AND HIS LEVELS: ' + pass + ' passed, ' + fail + ' failed ===');
  process.exit(fail ? 1 : 0);
})();
