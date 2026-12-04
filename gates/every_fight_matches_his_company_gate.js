#!/usr/bin/env node
/* EVERY FIGHT MATCHES HIS COMPANY (BESTIARY 6, 12/1/26, VAMILY rule 502(b)(c)).
   Paolo 11/30, playing our game: 'It seems like you don't give a fuck about my company's power level every time. I'm in combat bro
   like there's no scaling, there's no more enemies... I'm just getting a bunch of killers, racking them up, getting more and more, and
   then I'm still facing like one or two enemies, are you fucking insane?'

   MEASURED FROM HIS SEAT BEFORE (tools/bohemia_bestiary_six_from_his_seat.js, records/BOHEMIA_BESTIARY_SIX_EVERY_FIGHT_MATCHES_HIS_
   COMPANY_12_1_26.md): on the demo and the alpha, twelve killers of level 10 met a crazed man as two, ran down a patrol that was one
   ground sloth, and every door fed a band to him as it came, whatever his company.
   Battle Brothers: a roaming band scales mostly with days and distance and only slightly with him, and its AI avoids a stronger
   party (bb_all/0828, 0626 L528). THE ONE LINE (engine/bohemia_band_stands.js) is read off his company the contract's way; a band
   that comes for him comes at it or above; a band he runs down under it scatters; a lone man under it never comes.

   E1 THE DATA AND THE ONE MODULE: party_math.json roaming.stands (from_skulls, to_skulls, never_runs; ours, why cites the library);
      engine/bohemia_band_stands.js loaded by the map before its own code; no copy of the line in a page
   E2 THE LINE: recruits (three of level 1) read under two men (the first hour is the same); five killers of level 5 at four to
      seven; twelve of level 10 at twelve to nineteen (stands 12 to 16: BESTIARY 7 12/4 set the one-skull base at Battle Brothers' 70-85%
      middle, 4.65, so the line stands at 14.6); a band's die is its own (same key, same men) and inside the line
   On the demo, a phone, his company swapped for twelve killers of level 10 in late kit (tools/bohemia_eyes_five_killers.js
   --company-out, kept as the crew screen keeps it), day 50, forty fights fought, every door fired by its own code and the map's one
   door caught after its roll (the tool's PROBE and DOORS):
   S1 THE ROAD: a road crew that stops him comes at his line or above (the band asked, before the faction thins it)
   S2 THE HUNT: a crew hunting him comes at his line or above; the crazed man (one man) is held off, no fight
   S3 THE CHASE: a patrol or a crew he runs down under his line scatters (no fight); a caravan stands
   S4 THE RAID: the crew at his place's gate comes at his line or above
   S5 THE PLAIN READ: partyMath('roaming') with no door is Battle Brothers' 'slightly' as before (days, distance, 0.01 a point of him)
   S6 THE FIRST HOUR: the same page with the start crew back: the line is under two men, the crazed man still comes, nothing scatters
   S7 THE MOST AND THE DRESS (12/1, second round: twelve killers won 100 against the most, 13, nobody down): his three-skull job asks
      past 13 and never past party_math.json most.cap; a crew that comes for him is dressed for him (at least the day a one-skull contract
      for him is dressed for); the start crew's three-skull job stays within 13 and its road crew is dressed for the calendar
   E3 THE MOST: thirteen until his men need more (men x most.per_man), never past most.cap; the band climbs up to numbers.grows.rungs_max
      (two) rungs
   F1 THE BEAST BAND: in the live fight a beast band handed past its most (over) comes as more animals, never past its count
   F2 A BEAST BAND FOLLOWS THE DAYS (12/1 second round): the same count is more animals on day 100 than on day 5 (the brigands' growth,
      phaseWorth), and the first week is as it was (fifteen asked x the bulls' count_scale)
      (F1 and F2 re-aimed BESTIARY 7 12/4 from bears to bulls, a herd: a bear is a slow lab giant, ONE animal since then,
      gates/the_giants_are_one_gate.js)
   P1 PLANTED (--plant): roaming.stands at a skull with no base men (no line): S1, S2, S3 and S4 read red
   About 3 minutes (one demo boot). Run: node gates/every_fight_matches_his_company_gate.js */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const D = require('../tools/bohemia_drive_the_demo.js');
const SEAT = require('../tools/bohemia_bestiary_six_from_his_seat.js');
const G = require('../tools/bohemia_tuning_the_whole_grid.js');
const J = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const T = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined ? '  [' + x + ']' : '')); return !!g; };
const PLANT = process.argv.indexOf('--plant') > 0;

(async () => {
  console.log('EVERY FIGHT MATCHES HIS COMPANY' + (PLANT ? ' (PLANTED: no line)' : ''));
  /* E1 */
  const PM = J('records/target/bb/party_math.json'), RS = PM.roaming.value.stands || {};
  const CW = T('slices/BOHEMIA_CITY_WORLD.html'), tag = CW.indexOf('<script src="../engine/bohemia_band_stands.js">'), code = CW.indexOf('function partyMath(');
  const copies = ['slices/BOHEMIA_CITY_WORLD.html', 'slices/BOHEMIA_ALPHA_0_9.html', 'slices/BOHEMIA_DEMO.html', 'slices/BOHEMIA_FIGHT.html'].filter(f => /function\s+(partyStandLine|partyWeaker)\b/.test(T(f)));
  ok('E1 the data and the one module', RS.from_skulls >= 1 && RS.to_skulls > RS.from_skulls && Array.isArray(RS.never_runs) && RS.never_runs.indexOf('caravan') >= 0 && PM.roaming.stands_ours === true
    && /bb_all\/0626/.test(PM.roaming.stands_why || '') && /0828/.test(PM.roaming.stands_why || '') && tag > 0 && code > tag && !copies.length,
    'stands ' + JSON.stringify(RS) + '; module loaded at ' + tag + ', partyMath at ' + code + '; copies in pages: ' + (copies.join(',') || 'none'));
  /* E2 */
  global.window = global; delete global.BohemiaBandStands; require('../engine/bohemia_band_stands.js');
  const B = global.BohemiaBandStands, JB = PM.job_bb.value, RO = PM.roaming.value;
  const L = (str, counted, key) => B.line({ str, jobBB: JB, roaming: RO, company: { strength: str, counted }, mult: 1, key, day: 50 });
  const rec = L(30, 3, 'k'), five = L(111, 5, 'k'), twelve = L(386.4, 12, 'k'), a = L(386.4, 12, 'hunt:x:1'), b = L(386.4, 12, 'hunt:x:1'), c = L(386.4, 12, 'hunt:y:9');
  const hi12 = JB.base_men[String(RS.to_skulls)] * twelve.weigh;
  ok('E2 the line', rec.stands < 2 && rec.comes < 2.5 && five.stands >= 4 && five.comes <= 7 && twelve.stands >= 12 && twelve.stands <= 16 && a.comes === b.comes && a.comes >= twelve.stands && c.comes <= hi12 + 1e-9 && a.comes !== c.comes,
    'recruits ' + rec.stands.toFixed(1) + '/' + rec.comes.toFixed(1) + ', five L5 ' + five.stands.toFixed(1) + '..' + (JB.base_men[String(RS.to_skulls)] * five.weigh).toFixed(1) + ', twelve L10 ' + twelve.stands.toFixed(1) + '..' + hi12.toFixed(1) + '; one key ' + a.comes.toFixed(2) + ' = ' + b.comes.toFixed(2) + ', another ' + c.comes.toFixed(2));

  /* E3 */
  const M = (PM.most || {}).value || {}, NE = J('records/target/bb/bohemia_enemies.json'), rungs = NE.numbers.grows.value.rungs_max;
  ok('E3 the most', typeof B.most === 'function' && B.most(13, 12, M) === Math.min(M.cap, Math.round(12 * M.per_man)) && B.most(13, 12, M) > 13 && B.most(13, 5, M) === 13 && B.most(13, 30, M) === M.cap && rungs >= 2,
    'most ' + JSON.stringify(M) + ': twelve men ' + B.most(13, 12, M) + ', eight ' + B.most(13, 8, M) + ', five ' + B.most(13, 5, M) + '; rungs_max ' + rungs);
  /* the company: twelve killers made the crew screen's own way */
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'b6gate-'));
  cp.execFileSync('node', [path.join(ROOT, 'tools/bohemia_eyes_five_killers.js'), '--men', '12', '--levels', '10', '--kit', 'late', '--n', '1', '--company-only', '1', '--company-out', path.join(tmp, 'co')], { stdio: 'ignore', timeout: 120000 });
  const co = JSON.parse(fs.readFileSync(path.join(tmp, 'co_L10_late.json'), 'utf8'));
  const serve = {}; if (PLANT) { const P2 = JSON.parse(JSON.stringify(PM)); P2.roaming.value.stands.from_skulls = 9; P2.roaming.value.stands.to_skulls = 9; const f = path.join(tmp, 'pm.json'); fs.writeFileSync(f, JSON.stringify(P2)); serve['/records/target/bb/party_math.json'] = f; }
  const d = await D.open({ fog: false, serve });
  const fr = d.fr;
  try {
    await fr.evaluate(D.offTheTown).catch(() => null);
    for (let i = 0; i < 120; i++) { if (await fr.evaluate(() => { try { if (!BohemiaJobDanger.ready()) BohemiaJobDanger.engine(); return BohemiaJobDanger.ready() && PARTY_MATH.loaded; } catch (e) { return false; } }).catch(() => false)) break; await d.page.waitForTimeout(1000); }
    /* S6 first: the start crew the demo gave him */
    const day = async (D2) => fr.evaluate((x) => { T.day = x; if (typeof DAY !== 'undefined' && DAY) DAY.day = x; window.__COMPANY_STRENGTH = null; }, D2);
    await d.page.evaluate(() => { localStorage.setItem('bohemia.fight.met.v1', '40'); });
    await day(50);
    await fr.evaluate(SEAT.PROBE);
    const first = await fr.evaluate(SEAT.DOORS, { perAgenda: 2, chases: 6, sweep: 0 });
    const firstLine = await fr.evaluate(() => partyMath('roaming', { x: city.x, y: city.y }).line);
    const firstMost = await fr.evaluate(() => ({ j3: partyMath('job', { skulls: 3 }).count, cal: partyDays() }));
    const firstRoad = first.filter(x => x.door === 'road' && x.handed)[0];
    const fLone = first.filter(x => x.door === 'hunt' && x.what === 'crazed_wanderer')[0], fScat = first.filter(x => x.door === 'chase' && !x.handed);
    ok('S6 the first hour: the start crew reads a line under two men, the crazed man still comes, nothing scatters', firstLine && firstLine.stands < 2 && fLone && fLone.handed && !fScat.length,
      'line ' + JSON.stringify(firstLine) + '; the crazed man ' + (fLone && fLone.handed ? 'came, ' + fLone.cap.party.count : 'held off') + '; scattered ' + fScat.length);
    /* his company */
    await d.page.evaluate((co) => { localStorage.setItem('bohemia.company.v1', JSON.stringify(co)); localStorage.removeItem('bohemia.company.line.v1'); localStorage.setItem('bohemia.hired.v1', '[]');
      localStorage.setItem('bohemia.fight.met_kinds.v1', JSON.stringify(['brigands', 'kids', 'machines', 'heavies', 'house', 'hired', 'takers', 'casino', 'old_order', 'watch', 'keepers', 'water', 'flock', 'bears', 'sloths', 'lions'])); }, co);
    await day(50);
    const st = await fr.evaluate(() => { const s = BohemiaJobKinds.strength(); const p = partyMath('roaming', { x: city.x, y: city.y }); return { strength: s.strength, counted: s.counted, plain: p.count, line: p.line, dist: partyTownDistance(city.x, city.y), days: partyDays(), mult: (partyV('difficulty_count_mult') || [])[partyDifficulty()] || 1, R: partyV('roaming') }; });
    const doors = await fr.evaluate(SEAT.DOORS, { perAgenda: 2, chases: 8, sweep: 0 });
    const want = B.line({ str: st.strength, jobBB: JB, roaming: RO, company: { strength: st.strength, counted: st.counted }, mult: st.mult, day: st.days });   /* the line the repo's data reads for him (a page reading another number is red) */
    const line = want.stands, asked = x => x.cap && x.cap.party ? x.cap.party.asked : 0, met = x => x.cap && x.cap.party ? x.cap.party.met : 0;
    const road = doors.filter(x => x.door === 'road'), hunt = doors.filter(x => x.door === 'hunt'), chase = doors.filter(x => x.door === 'chase'), raid = doors.filter(x => x.door === 'raid')[0];
    const floor = Math.floor(line + 0.5);
    ok('S1 the road: a crew that stops him comes at his line or above', road.length && road.every(x => x.handed && asked(x) >= floor),
      'strength ' + st.strength + ' (' + st.counted + ' men), line ' + line + '; ' + road.map(x => x.what + ' ' + (x.handed ? asked(x) + ' asked, ' + met(x) + ' ' + x.cap.party.faction : 'no fight')).join('; '));
    const bounty = hunt.filter(x => x.what === 'bounty_squad')[0], lone = hunt.filter(x => x.what === 'crazed_wanderer')[0];
    ok('S2 the hunt: a crew hunting him comes at his line or above, the crazed man is held off', bounty && bounty.handed && asked(bounty) >= floor && lone && !lone.handed && lone.heldOff,
      'bounty squad ' + (bounty && bounty.handed ? asked(bounty) + ' asked, ' + met(bounty) + ' ' + bounty.cap.party.faction : 'no fight') + '; crazed man ' + (lone && lone.handed ? 'came as ' + asked(lone) : 'held off ' + JSON.stringify(lone && lone.heldOff)));
    const under = chase.filter(x => !/^caravan/.test(x.what) && x.scattered), stood = chase.filter(x => !/^caravan/.test(x.what) && x.handed), cara = chase.filter(x => /^caravan/.test(x.what));
    ok('S3 the chase: a band under his line he runs down scatters, a caravan stands', under.length > 0 && stood.every(x => asked(x) >= line - 0.5) && under.every(x => x.scattered.men < line) && stood.every(x => asked(x) >= line - 0.5) && cara.length && cara.every(x => x.handed),
      'scattered ' + under.map(x => x.what.trim() + ' ' + x.scattered.men).join(', ') + '; stood ' + (stood.map(x => x.what.trim() + ' ' + asked(x)).join(', ') || 'none') + '; caravans ' + cara.map(x => x.handed ? asked(x) + ' stood' : 'ran').join(', '));
    ok('S4 the raid: the crew at his gate comes at his line or above', raid && raid.handed && asked(raid) >= floor, raid && raid.handed ? asked(raid) + ' asked, ' + met(raid) + ' ' + raid.cap.party.faction : 'no fight');
    const R = st.R, plain = Math.max(R.min, Math.min(R.max, Math.floor((R.base + R.per_day * (st.days - 1) + R.per_block_from_town * st.dist + R.per_strength * st.strength) * st.mult + 0.5)));
    ok('S5 the plain read: no door, Battle Brothers\' slightly, as before', st.plain === plain, 'partyMath ' + st.plain + ', the formula ' + plain + ' (day ' + st.days + ', ' + st.dist + ' blocks out, x' + st.mult + ')');
    const most = await fr.evaluate(() => ({ j3: partyMath('job', { skulls: 3 }), j1days: partyMath('job', { skulls: 1 }).days, cal: partyDays() }));
    const roadDays = road.filter(x => x.handed).map(x => x.cap.party.days), raidDays = raid && raid.handed ? raid.cap.party.days : null;
    ok('S7 the most and the dress: his three-skull job asks past 13 and within the cap; a crew that comes for him is dressed for him; the start crew as it was',
      most.j3.count > 13 && most.j3.count <= M.cap && roadDays.length && roadDays.every(x => x >= most.j1days) && raidDays >= most.j1days && most.j1days >= most.cal
        && firstMost.j3 <= 13 && firstRoad && firstRoad.cap.party.days === firstMost.cal,
      'twelve: three skulls ' + most.j3.count + ' (over ' + most.j3.over + ', cap ' + M.cap + '); road crews dressed for day ' + roadDays.join('/') + ', the raid ' + raidDays + ', a one-skull job ' + most.j1days + ', the calendar ' + most.cal
        + '; the start crew: three skulls ' + firstMost.j3 + ', its road crew dressed for day ' + (firstRoad && firstRoad.cap.party.days) + ' (calendar ' + firstMost.cal + ')');
  } finally { await d.close(); }

  /* F1 the live fight */
  const ctx = await G.engine(true, null), F = ctx.FIGHT;
  const band = (party, seed) => { ctx.setSeed(seed); F.setup({ auto: true, formation: null, company: G.companyOf(5, 'late'), cap: 12, party, days: party.days }); return F.S.units.filter(u => u.side === 'them'); };
  let b1 = 0, b2 = 0, top = 0;
  for (let s = 1; s <= 12; s++) { b1 += band({ faction: 'bulls', count: 13, days: 50, difficulty: 1, over: 1 }, s).length; const x = band({ faction: 'bulls', count: 13, days: 50, difficulty: 1, over: 2.5 }, s).length; b2 += x; top = Math.max(top, x); }
  let e5 = 0, e100 = 0, h5 = 0, h100 = 0;
  for (let s = 1; s <= 6; s++) { e5 += band({ faction: 'bulls', count: 15, days: 5, difficulty: 1, over: 1 }, s).length; e100 += band({ faction: 'bulls', count: 15, days: 100, difficulty: 1, over: 1 }, s).length;
    h5 += band({ faction: 'house', count: 9, days: 5, difficulty: 1, over: 1 }, s).length; h100 += band({ faction: 'house', count: 9, days: 100, difficulty: 1, over: 1 }, s).length; }
  ok('F2 a beast band follows the days as a gang does: the same count is more animals late, the first week as it was', e100 > e5 && e5 / 6 === Math.round(15 * JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/bohemia_enemies.json'), 'utf8')).count_scale.bulls) && h100 > h5,
    'bulls asked 15: ' + (e5 / 6).toFixed(1) + ' on day 5, ' + (e100 / 6).toFixed(1) + ' on day 100; the House asked 9: ' + (h5 / 6).toFixed(1) + ' -> ' + (h100 / 6).toFixed(1));
  ok('F1 the beast band: past its most it comes as more animals, never past its count', b2 > b1 * 1.5 && top <= 13, '12 bands of bulls asked 13: ' + (b1 / 12).toFixed(1) + ' a band at over 1, ' + (b2 / 12).toFixed(1) + ' at over 2.5 (most ' + top + ')');

  console.log('\nEVERY FIGHT MATCHES HIS COMPANY: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
