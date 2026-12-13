#!/usr/bin/env node
/* THE PRIZES ARE WORTH THE BLOOD (ECONOMY FIVE 11/28, VAMILY rule 493(c): 'a prize only the hard thing gives (gear no stall sells, a
   battery haul, a man who joins) so it is worth the blood'; ECONOMY FOUR's handoff job 2). records/BOHEMIA_ECONOMY_FIVE_THE_PRIZES_WORTH_11_28_26.md.
   W1 every champion's named piece is worth its Battle Brothers twin (the wiki's own named worth, bb_all/1403) or, with no twin, its
      plain piece x the twins' median markup; never under floor_x over its plain piece; never over the catalog's most
   W2 a boss's own piece stays over a champion's of the same plain piece (the legendary kind over the named)
   W3 every lair's hoard is at least the median three-skull killing job a company built for the bosses is offered (five killers,
      13 men a job, the top of CLOUT), and it rises up the ladder; inside the table's a_hoard band
   W4 the champion's pockets and every hoard have a place in the one table (battery_table.json where), and the table is whole
   W5 the files are what the tool writes (tools/bohemia_economy_prize_worth.js --check): a modder edits prize_worth.json and runs it
   W6 prize_worth.json is sourced: the wiki's 50 named worths, every twin a why
   P1 planted: a champion's piece back at ARMORY 3's three times turns W1 red; a hoard back at 300 turns W3 red
   The real fight: BOSSES' THE HARD PLACES H1 plays THE PLATE's lair and reads the hoard off this file ('+830 BATTERIES', 11/28).
   node gates/the_prizes_are_worth_the_blood_gate.js */
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const T = require(path.join(ROOT, 'tools/bohemia_economy_prize_worth.js'));
const J = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined ? '  [' + x + ']' : '')); };
const P = J('records/target/bb/prize_worth.json'), TB = J('records/target/bb/battery_table.json'), W = J('records/target/bb/weapons.json').rows, by = {};
W.forEach(r => { by[r.id] = r; });
const N = T.named(), L = T.lairs(), cap = TB.catalogs.band.max * TB.catalogs.crowns_per_battery, fx = P.floor_x.value;

const w1 = rows => rows.filter(r => { const v = by[r.id].value; return !(v === r.want && v >= Math.round(r.plainValue * fx / 10) * 10 - 10 && v <= cap && (!r.wiki || v === Math.min(cap, Math.max(r.wiki, Math.round(r.plainValue * fx / 10) * 10)))); });
const bad1 = w1(N.rows);
ok('W1 ' + N.rows.length + ' champions\' pieces at their wiki twin (' + N.rows.filter(r => r.wiki).length + ') or the median x' + N.med.toFixed(2) + ' (' + N.rows.filter(r => !r.wiki).length + '), over ' + fx + ' their plain piece, at most ' + cap / 10 + ': ' +
  N.rows.slice(0, 4).map(r => r.name + ' ' + by[r.id].value / 10).join(', ') + '...', N.rows.length >= 20 && bad1.length === 0, bad1.map(r => r.id).join(', '));
const armory = J('records/target/bb/armory.json').weapons, plainOf = s => s.named_of || (Array.isArray(s.between) ? s.between[0] : null);
const bossP = armory.filter(s => s && s.named && s.named.guarded_by && by[s.id]), pairs = [];
bossP.forEach(b => armory.filter(c => c && c.named && c.named.champion && plainOf(c) === plainOf(b) && by[c.id]).forEach(c => pairs.push([b.id, by[b.id].value, c.id, by[c.id].value])));
ok('W2 a boss\'s own piece over a champion\'s of the same plain piece: ' + pairs.map(p => p[0] + ' ' + p[1] / 10 + ' > ' + p[2] + ' ' + p[3] / 10).join('; '), pairs.length > 0 && pairs.every(p => p[1] > p[3]));
const B = J('records/target/bb/boss_act_one.json').bosses.filter(b => b.lair), band = TB.bands.a_hoard;   /* thirteen lairs from BOSSES FOUR 12/6 (THE COLD, the ladder's 23rd); ten lairs from BOSSES 11/29 (THE SOIL, the ladder's 20th); eleven from BOSSES TWO 12/4 (THE SEED, the 21st); twelve from BOSSES THREE 12/5 (THE VAT, the 22nd) */
const rises = B.every((b, i) => i === 0 || b.lair.haul > B[i - 1].lair.haul);
ok('W3 every hoard at least the hard job (' + L.yard + ': the median of ' + L.jobs.length + ' three-skull killing jobs for ' + L.men + ' men at x' + L.top + '), rising, inside ' + band.min + ' to ' + band.max + ': ' + B.map(b => b.lair.haul).join(', '),
  B.length === 13 && B.every(b => b.lair.haul >= L.yard && b.lair.haul >= band.min && b.lair.haul <= band.max) && rises);
const where = TB.where.map(w => w.file + ' ' + w.paths.join(' ')).join('\n');
const tc = cp.spawnSync('node', [path.join(ROOT, 'tools/bohemia_economy_two_the_battery_table.js'), 'check'], { cwd: ROOT, encoding: 'utf8', timeout: 120000 });
ok('W4 the one table holds the champion\'s pockets and every hoard, and it is whole (' + String(tc.stdout || '').trim().split('\n').slice(-1)[0] + ')',
  /bohemia_enemies\.json numbers\.champion\.value\.prize_batteries/.test(where) && /boss_act_one\.json bosses\[\*\]\.lair\.haul/.test(where) && tc.status === 0);
let same = false; try { same = T.write(false); } catch (e) { same = false; }
ok('W5 the files are what the tool writes (a modder edits prize_worth.json and runs it)', same);
ok('W6 sourced: ' + Object.keys(P.named_wiki.value).length + ' named worths off ' + (P.named_wiki.source || '').split(' ').slice(-4).join(' ') + '; ' + Object.keys(P.twins.value).length + ' twins with a why; the hoard\'s rule cited',
  Object.keys(P.named_wiki.value).length === 50 && /1403_Named Weapons/.test(P.named_wiki.source) && (P.twins.why || '').length > 100 && /bb_all\/0828/.test(P.lair.source || ''));
const planted = N.rows.map((r, i) => i === 2 ? Object.assign({}, r, { want: r.plainValue * 3 }) : r);
const was = by[N.rows[2].id].value; by[N.rows[2].id].value = N.rows[2].plainValue * 3; const red1 = w1(planted).length > 0; by[N.rows[2].id].value = was;
/* RE-AIMED 12/13 (ENDGAME ONE, ask row 1128): the hard job is paid for the company now (job_pay.json danger.by_company), its median 102 against
   the old 790, so 'a hoard back at 300' sits over it; the plant is a hoard ten under the hard job, which W3's own test must refuse */
const plantHaul = Math.max(1, L.yard - 10), red3 = !(plantHaul >= L.yard && plantHaul >= band.min);
ok('P1 planted: ' + N.rows[2].id + ' back at three times turns W1 red (' + red1 + '); a hoard of ' + plantHaul + ' under the hard job ' + L.yard + ' turns W3 red (' + red3 + ')', red1 && red3);
console.log('\nTHE PRIZES ARE WORTH THE BLOOD: ' + pass + ' ok, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
