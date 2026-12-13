#!/usr/bin/env node
/* THE GIANTS ARE ONE, A CARD'S PEOPLE ARE PEOPLE, AND THE HARD JOB IS NEVER A WALL (BESTIARY 7 12/4; VAMILY rules 500, 502(b)(c), 499(h);
   the coordinator's jobs 'five men lose to two bears', 'the bulls are soft', 'the Beginner shift', 'the 8-killer three-skull jobs';
   EYES 2 and EYES 3, ask rows 825 and 836; records/BOHEMIA_BESTIARY_SEVEN_THE_FIGHT_FITS_THE_COMPANY_12_4_26.md).

   A1 THE DATA, ONE FACT IN TWO FILES BOUND HERE: every faction the bestiary caps (records/target/bb/bohemia_enemies.json
      factions[f].pack_max, the fight's) carries the map's number (records/target/BOHEMIA_JOB_KINDS.json beast_looks[f].pack_max, WORLD 9
      11/5), every map cap is on the bestiary, and every slow lab giant the map names (giants.kinds, Paolo 11/4) is one; the why cites
      the ruling. The bulls stand as a herd (no cap) at the count the record measured.
   A2 THE BAND (the live fight's partyFor): bears asked 13 at over 2.5 on day 100 come as ONE bear; a mountain lion pair at most two; bulls
      asked the same come as a herd (more than two), never past the count.
   A3 THE ROAD ROLL (the live fight's roadOpts, 200 seeds on the hills and the open desert, every giant pushed as never met): a party told
      people (rule 554's party.told; and a 'brigands' party told nothing) never turns into animals; a beast road of 13 is never a capped
      beast; a small beast road (two) still meets the bear (BESTIARY 5's healer is met).
   A4 THE DOORS: the map's road card, the hunter that catches him and the chase say who they are (party.told, rule 554, BESTIARY ELEVEN
      12/6, which folded BESTIARY 7's party.people), the map's roll carries it into the fight (slices/bohemia_job_danger.js roll()), and
      the fight's road roll stays inside it.
   A5 THE COUNT, the map's own partyMath read out of the page (tools/bohemia_bestiary_seven_bench.js mapAt), NEW HERE: a job's count is
      Battle Brothers' contract on his strength (no few-men boost: 'keeping a low number of men to reduce the difficulty of contracts',
      bb_all/0827 L236); the three-skull is its 105-135% middle and the one-skull never over its 70-85% middle (rule 117(a)); five of level 8 never meet the wall they met (11 and
      13 men; the cliff for them is past 9); five of level 11's three-skull job at most 12; a fresh crew of three unchanged.
   A6 THE FIGHT (the live fight, both sides on AUTO, seeded, the companies the crew screen makes): eight of level 7 on day 50 win their
      three-skull job (13 men dressed for day 84) at least 30 in 100 and at least 20 more than the old ask on the same fight (14 men at
      over 1.16: 8 to 17, the wall); five of level 8 on day 40 win the road crew that comes for them at least 70 in 100 (it was a loss to
      3 bears or 10 marauders); THE BEGINNER AIM (ours.hit_roll_shift, Battle Brothers'
      Beginner, rule 117(a)) is on at NEW HERE and SEEN IT and off at OUTLIVED IT, and with it off the same three-skull job falls (a level
      steps, rule 380).
   A6p PLANTED (BESTIARY ELEVEN 12/6, ONE BUDGET A JOB, records/BOHEMIA_BESTIARY_ELEVEN_ONE_BUDGET_A_JOB_12_6_26.md): the three-skull job
      dressed ahead of its calendar pays for its dress out of its count; with the switch off it pays twice and reads the wall
   P1 PLANTED (--plant): the bears' cap and the people rule taken out in the fight's memory: A2 and A3 read red.
   About 2 minutes. Run: node gates/the_giants_are_one_gate.js [--plant] */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const G = require('../tools/bohemia_tuning_the_whole_grid.js');
const B7 = require('../tools/bohemia_bestiary_seven_bench.js');
const J = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const T = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const PLANT = process.argv.indexOf('--plant') > 0;
let pass = 0, fail = 0;
function ok(name, cond, said) { if (cond) pass++; else fail++; console.log((cond ? 'PASS ' : 'FAIL ') + name + ' -- ' + said); return !!cond; }

(async () => {
  /* A1 */
  const NE = J('records/target/bb/bohemia_enemies.json'), JK = J('records/target/BOHEMIA_JOB_KINDS.json');
  const BL = JK.beast_looks || {}, giants = (JK.giants && JK.giants.kinds) || [];
  const fightCap = f => (NE.factions[f] || {}).pack_max | 0, mapCap = f => (BL[f] && BL[f].pack_max) | 0;
  const mapCapped = Object.keys(BL).filter(f => f.charAt(0) !== '_' && mapCap(f) > 0), fightCapped = Object.keys(NE.factions).filter(f => fightCap(f) > 0);
  const off = mapCapped.filter(f => fightCap(f) !== mapCap(f)).concat(fightCapped.filter(f => BL[f] ? mapCap(f) !== fightCap(f) : giants.indexOf(f) < 0 || fightCap(f) !== 1));
  const giantsOff = giants.filter(f => fightCap(f) !== 1);
  ok('A1 the data', !off.length && !giantsOff.length && /389|WORLD 9/.test(NE.pack_max_why || '') && !fightCap('bulls') && (NE.count_scale.bulls || 0) >= 0.25 && /BESTIARY 7/.test(NE.count_scale_bulls_bestiary7 || ''),
    'capped on the map ' + mapCapped.length + ', in the fight ' + fightCapped.length + '; disagree: ' + (off.join(',') || 'none') + '; giants not one: ' + (giantsOff.join(',') || 'none') + '; bulls count_scale ' + NE.count_scale.bulls);

  /* the live fight */
  const ctx = await G.engine(true, null), F = ctx.FIGHT, DB = ctx.DB;
  if (PLANT) { F.setup({ auto: true, formation: null, party: { count: 2, faction: 'brigands', days: 5 } }); delete DB.newEnemies.factions.bears.pack_max; delete DB.newEnemies.factions.lions.pack_max; }
  const band = (party, seed) => { ctx.setSeed(seed); F.setup({ auto: true, formation: null, company: G.companyOf(5, 'late'), cap: 12, party, days: party.days }); return F.S.units.filter(u => u.side === 'them'); };
  /* A2 */
  let bearTop = 0, lionTop = 0, bullTop = 0, bullMin = 99;
  for (let s = 1; s <= 8; s++) {
    bearTop = Math.max(bearTop, band({ faction: 'bears', count: 13, days: 100, difficulty: 1, over: 2.5 }, s).length);
    lionTop = Math.max(lionTop, band({ faction: 'lions', count: 13, days: 100, difficulty: 1, over: 2.5 }, s).length);
    const b = band({ faction: 'bulls', count: 13, days: 100, difficulty: 1, over: 2.5 }, s).length; bullTop = Math.max(bullTop, b); bullMin = Math.min(bullMin, b);
  }
  /* RE-AIMED 12/13 by WILD ONE (VAMILY rule 637(c), Paolo 12/13: 'have it like the strongest lion... or 2 of them or 3 of them'): the giants
     stay one (rule 389 stands), and a mountain lion's pack grows to its pack_grown (bohemia_enemies.json numbers.wild_scale, three) against a
     company that strong, never past it */
  const lionGrown = ((DB.newEnemies.numbers.wild_scale || {}).value || {}).pack_grown || {}, lionCap = lionGrown.lions != null ? +lionGrown.lions : 2;
  ok('A2 the band', bearTop === 1 && lionTop <= lionCap && bullMin > 2 && bullTop <= 13, 'asked 13 at over 2.5, day 100: bears ' + bearTop + ', mountain lions at most ' + lionTop + ' (their grown pack ' + lionCap + '), bulls ' + bullMin + ' to ' + bullTop);
  /* A3 */
  const ds = DB.boardKinds.districts.filter(d => /hill|desert/.test(d.ground)).slice(0, 3).map(d => d.district);
  const beastF = f => !!(DB.newEnemies.factions[f] && DB.newEnemies.factions[f].beast), capped = f => !!(DB.newEnemies.factions[f] && DB.newEnemies.factions[f].pack_max) || f === 'bears' || f === 'lions';
  const roll = (count, told) => { const t = { beast: 0, capped: 0, bears: 0, n: 0 };
    for (let k = 0; k < 200; k++) { ctx.setSeed(500 + k);
      F.setup({ auto: true, formation: null, party: { count, faction: 'brigands', days: 50, difficulty: 0, told }, met: 40, metKinds: [], roadDistrict: ds[k % ds.length], act: 1 });
      const f = F.S.roadFaction || 'brigands'; t.n++; if (beastF(f)) t.beast++; if (capped(f)) t.capped++; if (f === 'bears') t.bears++; }
    return t; };
  /* rule 554 (BESTIARY ELEVEN 12/6): a road told people is people (with no told too: 'brigands' is a crew of people); the giants' cap and
     the small crew's bear are read on a road told beasts (a 'brigands' road that met a bear was the lie rule 554 ended) */
  const human = roll(7, 'people'), who = roll(7, undefined), big = roll(13, 'beasts'), small = roll(2, 'beasts');
  ok('A3 the road roll', human.beast === 0 && who.beast === 0 && big.capped === 0 && small.bears > 0,
    'a people card of 7: ' + human.beast + ' beast bands in 200 (told nothing: ' + who.beast + '); a beast road of 13: ' + big.capped + ' capped beasts; a beast road of 2: ' + small.bears + ' bears');

  /* A4 */
  const CW = T('slices/BOHEMIA_CITY_WORLD.html'), JD = T('slices/bohemia_job_danger.js'), FH = T('slices/BOHEMIA_FIGHT.html');
  /* BESTIARY ELEVEN 12/6 (rule 554): the doors' people and who folded into one told on every door (gates/what_you_are_told_is_what_you_fight_gate.js holds them all) */
  const anchors = [[CW, 'told:BohemiaTold.ofArch(P.arch)'], [CW, 'told: BohemiaTold.ofArch(H.arch)'], [CW, "party: pm, told: 'people'"] /* BESTIARY 9 12/5: the chase door (a caravan or patrol he ran down: 37 beast bands in 200 before) */, [JD, 'told: party.told || null'], [FH, "Object.keys(row).forEach(function (f) { if (toldKind(f) === T.kind) w[f] = row[f]; });"],
    [FH, 'count = Math.min(packMax(p.faction) || Infinity'] /* BESTIARY ELEVEN: the line now carries the one budget (th.ahead) */].filter(a => a[0].indexOf(a[1]) < 0).map(a => a[1]);
  ok('A4 the doors', !anchors.length, 'missing: ' + (anchors.join(' | ') || 'none'));

  /* A5 */
  const PMJ = J('records/target/bb/party_math.json').job_bb.value;
  const bbn = (str, sk) => PMJ.base_men[String(sk)] * Math.max(PMJ.mult_min, Math.min(PMJ.mult_max, PMJ.k * Math.pow(str / 100, PMJ.exp)));
  const at = (str, n, day, sk) => B7.mapAt({ strength: str, counted: Math.min(12, n) }, n, day, 0).ask('job', { skulls: sk });
  const f8 = [1, 2, 3].map(sk => at(141, 5, 40, sk)), f11 = at(171, 5, 60, 3), e7 = at(209.6, 8, 50, 3), t10 = at(386.4, 12, 50, 3), fresh = [1, 2, 3].map(sk => at(30, 3, 5, sk));
  const spread = PMJ.base_men['1'] / PMJ.base_men['2'] <= 0.775 + 1e-9 && Math.abs(PMJ.base_men['3'] / PMJ.base_men['2'] - 1.2) < 0.01;   /* the three-skull at Battle Brothers' middle; the one-skull never over its middle (rule 117(a)) */
  ok('A5 the count', spread && f8[1].count <= 9 && f8[2].count <= 10 && f11.count <= 12 && e7.count <= 13 && Math.abs(f11.count - Math.round(bbn(171, 3))) <= 1 && t10.count === 21 && fresh.every(p => p.count <= 6) && at(84, 6, 20, 1).count <= 3,
    'skulls ' + JSON.stringify(PMJ.base_men) + '; five L8 ' + f8.map(p => p.count).join('/') + ' (were 7/11/13), five L11 three skulls ' + f11.count + ' (was 13 at over 1.38), eight L7 ' + e7.count + ', twelve L10 ' + t10.count + ' (over ' + t10.over + '), three recruits ' + fresh.map(p => p.count).join('/') + ', six of level 3 on day 20 one skull ' + at(84, 6, 20, 1).count + ' (4 won 60 in 100, 3 won 95)');

  /* A6 */
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'giants7_'));
  const co = (men, lv) => { cp.execFileSync('node', [path.join(ROOT, 'tools/bohemia_eyes_five_killers.js'), '--men', String(men), '--levels', String(lv), '--kit', 'late', '--company-out', path.join(tmp, 'co' + men), '--company-only', '1'], { stdio: 'ignore' });
    return JSON.parse(fs.readFileSync(path.join(tmp, 'co' + men + '_L' + lv + '_late.json'), 'utf8')); };
  const play = (men, party, n, dif) => { let won = 0, down = 0;
    for (let k = 0; k < n; k++) { ctx.setSeed(9100 + k);
      F.setup({ auto: true, formation: null, company: men, cap: men.length, days: party.days, party: Object.assign({ difficulty: dif }, party) });
      let gq = 0; const idle = G.idleWatch(F); while (!F.S.over && gq < 400000) { const u = F.current(); if (!u) break; F.aiStep(u); gq++; if (idle()) break; }
      const ids = new Set(F.S.units.filter(u => u.side === 'you').map(u => u.id)); if (F.S.over && F.S.result === 'won') won++;
      F.S.log.forEach(e => { if (ids.has(e.id) && e.t === 'down') down++; }); }
    return { won: Math.round(100 * won / n), down: +(down / n).toFixed(2) }; };
  const eight = co(8, 7), five = co(5, 8);
  const e7p = { faction: 'brigands', count: e7.count, days: e7.days, over: e7.over, skulls: 3, cal: e7.cal };   /* BESTIARY ELEVEN (ONE BUDGET A JOB): the calendar the map hands */
  const road5 = B7.mapAt({ strength: 141, counted: 5 }, 5, 40, 0).ask('roaming', { comes: true, key: 'road:gate', x: 0, y: 0 });
  /* the wall it was: the same men against the count the old math asked (14 men, over 1.16: won 8 to 17 in 100), on this tree's fight */
  const r8 = play(eight, e7p, 10, 0), r8wall = play(eight, Object.assign({}, e7p, { count: 14, over: 1.161 }), 10, 0), r5 = play(five, { faction: 'brigands', count: road5.count, days: road5.days, over: road5.over || 1, skulls: 1 }, 10, 0);
  const shift = (DB.ours.hit_roll_shift.value.by_difficulty || []);
  const save = shift.slice(); shift[0] = 0; const r8off = play(eight, e7p, 10, 0); shift[0] = save[0];
  /* A6p PLANTED: the one budget switched off (numbers.dress_ahead_pays): the job pays twice again and the wall is back */
  const DAP = DB.newEnemies.numbers.dress_ahead_pays, dapWas = DAP && DAP.value.on; if (DAP) DAP.value.on = false; const r8two = play(eight, e7p, 10, 0); if (DAP) DAP.value.on = dapWas;
  ok('A6p PLANTED: the job paying twice (numbers.dress_ahead_pays off) is the wall again: ' + r8two.won + ' in 100 against ' + r8.won, !!DAP && dapWas === true && r8two.won + 20 <= r8.won, 'e7 asked on day ' + e7.cal + ', dressed for day ' + e7.days);
  ok('A6 the fight', r8.won >= 30 && r8.won >= r8wall.won + 20 && r5.won >= 70 && save[0] === 5 && save[1] === 5 && save[2] === 0 && r8off.won < r8.won,
    'eight L7 three skulls (' + e7.count + ' dressed for day ' + e7.days + ') won ' + r8.won + ' in 100, ' + r8.down + ' down (the old ask, 14 at over 1.16: ' + r8wall.won + '); five L8 the road crew (' + road5.count + ', day ' + road5.days + ') won ' + r5.won + ', ' + r5.down + ' down; the Beginner aim ' + JSON.stringify(save) + ', off the same job won ' + r8off.won);

  console.log('\nTHE GIANTS ARE ONE: ' + pass + ' passed, ' + fail + ' failed' + (PLANT ? ' (PLANTED: A2 and A3 must read red)' : ''));
  process.exit(PLANT ? (fail >= 2 ? 0 : 1) : (fail ? 1 : 0));
})().catch(e => { console.error(e.stack || e.message); process.exit(1); });
