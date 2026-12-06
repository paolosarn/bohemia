#!/usr/bin/env node
/* THE BESTIARY IS NO FATTER THAN BATTLE BROTHERS (BESTIARY TEN 12/6, VAMILY rule 517(d)(e), Paolo 12/5: 'even the strongest enemies,
   if you got a good weapon and good armor, you can get them down in four or five hits maximum... I'm confused why the damage is the way
   it is compared to the health and the armor... that makes the fights longer than they need to be and I hate that feeling').
   COMBAT ELEVEN made the formula Battle Brothers' (THE HIT IS A TRUCK); this holds the bestiary's side: the health and armour every kind
   walks in with, as the live fight makes it on days 1, 10, 30 and 70 (tools/bohemia_bestiary_ten_the_truck_rows.js), against the Battle
   Brothers row of its archetype. records/BOHEMIA_BESTIARY_TEN_THE_TRUCK_ROWS_12_6_26.md.
   MEASURED BEFORE (main 9a2b117b8): the days moved HIT POINTS and every BEAST's body toward the wiki row each rides on (the lesson's
   carrier, not its body): a 60 to 80 kg goat 80 -> 290 -> 500 health, the ice age horse and the llama to 500, the coyote 50 -> 90, a
   keeper feral (a man) 110 -> 250, an orc's; the mammoth 900 -> 500; his two-hander needed 6.65 blows for the goat on day 70, 1.54 now.
   Battle Brothers gives the days kit only (armour, skill, perks: bb_all/0293, 0297, 0189, 0089); no unit gains hit points by day.
   Legs:
     B1 HEALTH NEVER MOVES WITH THE DAYS: every kind the fight deals has the same health on all four days;
     B2 A BEAST IS ITS BODY: every beast of ours keeps its hide on all four days (its size_kg and its why, not a kit);
     B3 NO ARMOUR PAST ITS ROW: no man or machine wears more armour, on any day, than the top of his Battle Brothers row (the House
        sergeant's bare head, the battery man's cells);
     B4 A MAN IS NO FATTER THAN HIS ROW: a man's health is at most his row's, or Battle Brothers' thinnest man (the peasant's 50) when his
        row is a goblin's (the needle: 'a grown woman, not a goblin');
     B5 THE ROWS NEVER DRAG: on day 70 his two-hander (and Battle Brothers' greataxe) drops every man and machine in no more blows than
        Battle Brothers' formula on the heaviest man his row can roll (its top health and armour; 0.15 of slack), the human floor's
        lift aside (the six men built a day roll their ranges, so the row's middle is not a fair bar: B3 and B4 hold the fat);
     B6 EVERY KIND IS MADE: the fight builds every kind of every mix, every head and every champion (at least 70);
     B7 THE DATA SAYS IT: the days' kit (bohemia_enemies.json numbers.kit_tier) moves no hit points and no beast;
     B8 EVERY KIND HAS ITS LESSON, EVERY LEADER KILL HIM FIRST (rule 516(b), the coordinator: 'every champion and leader kind has its
        lesson row... you own the rows'): all the kinds the fight deals (the bestiary's folded in, which the AUTO gate's F5 never reads)
        have their row in ours.lessons, every lesson named has its reader in the fight, and every head, captain, sergeant, leader and
        champion kind carries kill_him_first (MEASURED BEFORE: 60 of 86 with no row, the Watch's captain and the Old Order's priest
        among them);
     B9 ONE WEIGHT (rule 522(f), the meat a beast gives): every beast of ours has its row in records/target/bb/carcass.json and its
        kg there is the middle of its size_kg here (MEASURED 12/6: the ancient bison 900 against 1,000-1,600, the horse 450 against 300-400);
     B10 NO CHILD, NO MACHINE, NO GHOST GIVES MEAT (rule 522(d)): carcass.json people.no_meat holds every kind of the kids', machines' and
        ghosts' mixes and every machine row, and no man but the battery man (his blood is acid); the butcher reads it (bohemia_carcass.js);
   and a line that prints the giants and the champions on day 70 (the giants are one, Paolo 11/4; Battle Brothers' own unhold takes about
   six and a half of the same blows), for COMBAT ELEVEN's table and TUNING.
   --plant: the days' kit as it was (hp in its keys, the beasts in it): B1, B2 and B7 must go red.
   Run: node gates/the_bestiary_no_fatter_than_battle_brothers_gate.js [--plant] */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const T = require(path.join(ROOT, 'tools/bohemia_bestiary_ten_the_truck_rows.js'));
const HUMAN_FLOOR = 50, SLACK = 0.15;
let pass = 0, fail = 0;
const leg = (ok, what, why) => { if (ok) pass++; else fail++; console.log((ok ? '  ok   ' : '  FAIL ') + what + (why !== undefined ? '  [' + why + ']' : '')); };
(async () => {
  const plant = process.argv.includes('--plant');
  const list = await T.rows({ plant: plant }), F = T.faults(list);
  const of = l => F.filter(f => f.leg === l);
  const show = a => a.slice(0, 6).map(f => f.kind + ': ' + f.why).join('; ') + (a.length > 6 ? '; and ' + (a.length - 6) + ' more' : '');
  leg(!of('T1').length, '*** B1 HEALTH NEVER MOVES WITH THE DAYS *** (517(d), Battle Brothers: the days give kit, never hit points)', of('T1').length ? show(of('T1')) : list.length + ' kinds, the same health on days ' + T.DAYS.join(', '));
  const beasts = list.filter(r => r.beast && r.ours);
  leg(beasts.length >= 20 && !of('T2').length, '*** B2 A BEAST IS ITS BODY *** (the beasts law: its real size, never a kit)', of('T2').length ? show(of('T2')) : beasts.length + ' beasts of ours, the same hide every day');
  leg(!of('T3').length, '*** B3 NO ARMOUR PAST ITS ROW *** (517(d): a man never wears more than the top of his Battle Brothers row)', of('T3').length ? show(of('T3')) : 'every man and machine under his row\'s top on every day');
  const fat = list.filter(r => !r.beast && !r.champion && r.days[70] && r.days[70].hp && r.days[70].hpTop > Math.max(r.bb.hpTop, HUMAN_FLOOR) && !r.robot).map(r => r.kind + ' ' + r.days[70].hpTop + ' over ' + r.from + ' ' + r.bb.hpTop);
  leg(!fat.length && !of('T4').length, '*** B4 A MAN IS NO FATTER THAN HIS ROW *** (or Battle Brothers\' thinnest man, ' + HUMAN_FLOOR + ', over a goblin\'s row)', fat.concat(of('T4').map(f => f.kind + ': ' + f.why)).join('; ') || 'none');
  const drag = [];
  list.filter(r => !r.beast && !r.champion).forEach(r => T.WEAPONS.forEach(w => { const h = r.hits[w]; if (!h || h.bb === null) return;
    const lifted = r.bb.hpTop < HUMAN_FLOOR && r.days[70].hp <= HUMAN_FLOOR;
    if (!lifted && h.ours > h.bb_top + SLACK) drag.push(r.kind + ' ' + w + ' ' + h.ours + ' vs BB at his row\'s top ' + h.bb_top); }));
  const n5 = list.filter(r => !r.beast && !r.champion && r.hits.two_handed_hammer).length;
  leg(n5 >= 40 && !drag.length, '*** B5 THE ROWS NEVER DRAG *** (517(a): day 70, his two-hander and Battle Brothers\' greataxe, no more blows than Battle Brothers\' formula on the heaviest man his row rolls)', drag.length ? drag.slice(0, 8).join('; ') : n5 + ' men and machines; the most: ' + list.filter(r => !r.beast && !r.champion && r.hits.two_handed_hammer).sort((a, b) => b.hits.two_handed_hammer.ours - a.hits.two_handed_hammer.ours).slice(0, 4).map(r => r.kind + ' ' + r.hits.two_handed_hammer.ours).join(', '));
  leg(list.length >= 70 && !of('made').length, '*** B6 EVERY KIND IS MADE *** (every mix, head and champion, through the live fight)', of('made').length ? show(of('made')) : list.length + ' kinds');
  const K = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/bohemia_enemies.json'), 'utf8')).numbers.kit_tier.value;
  const dataOk = K.keys.indexOf('hp') < 0 && K.beasts === false && !plant;
  leg(dataOk, '*** B7 THE DATA SAYS IT *** (bohemia_enemies.json numbers.kit_tier: no hp in its keys, beasts false)', 'keys ' + K.keys.join(',') + '; beasts ' + K.beasts + (plant ? '; PLANTED' : ''));
  const html = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_FIGHT.html'), 'utf8');
  const noRow = list.filter(r => !Array.isArray(r.lessons) || !r.lessons.length).map(r => r.kind);
  const named = new Set([].concat(...list.map(r => r.lessons || []))), noReader = [...named].filter(l => !new RegExp('\\n    ' + l + ': function').test(html));
  const leaderK = r => r.head || r.champion || /leader|captain|sergeant/.test(r.kind);
  const firstMark = r => (r.lessons || []).indexOf('kill_him_first') >= 0 || (r.lessons || []).indexOf('his_machines_drop') >= 0;   /* COMBAT ELEVEN 12/6t firstMan: the mechanic's own lesson makes him the first man */
  const noFirst = list.filter(r => leaderK(r) && !firstMark(r)).map(r => r.kind);
  leg(list.length >= 70 && !noRow.length && !noReader.length && !noFirst.length, '*** B8 EVERY KIND HAS ITS LESSON, EVERY LEADER KILL HIM FIRST *** (516(b): the rows are the bestiary\'s, the brain COMBAT\'s)',
    list.length + ' kinds, ' + named.size + ' lessons; leaders: ' + list.filter(leaderK).map(r => r.kind).join(', ') + (noRow.length ? '; NO ROW: ' + noRow.join(', ') : '') + (noReader.length ? '; NO READER: ' + noReader.join(', ') : '') + (noFirst.length ? '; NOT FIRST: ' + noFirst.join(', ') : ''));
  const C = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/carcass.json'), 'utf8')), N = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/bohemia_enemies.json'), 'utf8'));
  const midKg = v => { const m = String(v).match(/\d+/g).map(Number); return Math.round((m[0] + m[m.length - 1]) / 2); };
  const kgOff = N.rows.filter(r => r.beast && r.size_kg).filter(r => !C.kinds[r.id] || C.kinds[r.id].kg !== midKg(r.size_kg)).map(r => r.id + ' ' + (C.kinds[r.id] ? C.kinds[r.id].kg : 'NO ROW') + ' vs ' + r.size_kg);
  const share = k => (C.kinds[k] && C.kinds[k].share > 0 ? C.kinds[k].share : C.meat_share.value);
  leg(!kgOff.length, '*** B9 ONE WEIGHT *** (522(f)): every beast of ours in carcass.json at the middle of its size_kg', kgOff.length ? kgOff.join('; ') : 'meat a kill (kg): ' + N.rows.filter(r => r.beast).map(r => r.id + ' ' + Math.round(C.kinds[r.id].kg * share(r.id))).join(', '));
  const OT = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/ours.json'), 'utf8')).enemy_tiers.value.mix, nm = ((C.people || {}).no_meat || {}).value || [];
  const mustNot = new Set(); ['kids', 'machines', 'ghosts'].forEach(f => Object.values(OT[f] || {}).forEach(ph => Object.keys(ph).forEach(k => mustNot.add(k))));
  N.rows.filter(r => r.machine).forEach(r => mustNot.add(r.id)); Object.keys((N.champions || {}).kinds || {}).filter(k => /goblin/.test(k)).forEach(k => mustNot.add(k));
  const miss = [...mustNot].filter(k => nm.indexOf(k) < 0), wrong = nm.filter(k => !mustNot.has(k) && k !== 'machine_battery_man');
  const reads = /people\.no_meat/.test(fs.readFileSync(path.join(ROOT, 'slices/bohemia_carcass.js'), 'utf8'));
  leg(nm.length && !miss.length && !wrong.length && reads, '*** B10 NO CHILD, NO MACHINE, NO GHOST GIVES MEAT *** (522(d)): people.no_meat holds the kids, the machines and the ghosts, and the butcher reads it',
    (miss.length ? 'MISSING: ' + miss.join(', ') + '; ' : '') + (wrong.length ? 'A MAN IN IT: ' + wrong.join(', ') + '; ' : '') + nm.length + ' kinds; a man gives ' + Math.round(C.people.kg_a_man.value * C.people.meat_share.value) + ' kg' + (reads ? '' : '; THE BUTCHER DOES NOT READ IT'));
  const big = list.filter(r => (r.beast || r.champion) && r.hits.two_handed_hammer).sort((a, b) => b.hits.two_handed_hammer.ours - a.hits.two_handed_hammer.ours).slice(0, 8);
  console.log('    for COMBAT ELEVEN and TUNING, day 70, his two-hander: ' + big.map(r => r.kind + ' ' + r.hits.two_handed_hammer.ours).join(', '));
  console.log('=== THE BESTIARY IS NO FATTER THAN BATTLE BROTHERS GATE: ' + pass + ' passed, ' + fail + ' failed ===');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
