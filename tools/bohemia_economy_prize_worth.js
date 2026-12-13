#!/usr/bin/env node
// ECONOMY FIVE [the prizes' worth], 11/28/26, VAMILY rule 493(c): 'a prize only the hard thing gives (gear no stall sells, a battery
// haul, a man who joins) so it is worth the blood'. records/BOHEMIA_ECONOMY_FIVE_THE_PRIZES_WORTH_11_28_26.md.
//   node tools/bohemia_economy_prize_worth.js --table   what each prize is worth now and what the file says it should be
//   node tools/bohemia_economy_prize_worth.js           write: each named piece's worth into weapons.json (value, value_by: a price a
//                                                        later lane moved, the armory tool keeps it), each lair's haul into the one
//                                                        table's rows, then the table's own stamp carries it to boss_act_one.json
//   node tools/bohemia_economy_prize_worth.js --check   exit 1 if the files are not what a write would make (the gate calls it)
// Every number is records/target/bb/prize_worth.json's, the wiki's, or the files it names. Nothing here types a price.
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const ROOT = path.join(__dirname, '..'), BB = path.join(ROOT, 'records/target/bb');
const J = f => JSON.parse(fs.readFileSync(f, 'utf8'));
const F = { prize: path.join(BB, 'prize_worth.json'), weapons: path.join(BB, 'weapons.json'), armory: path.join(BB, 'armory.json'), table: path.join(BB, 'battery_table.json'),
  boss: path.join(BB, 'boss_act_one.json'), pay: path.join(BB, 'job_pay.json'), renown: path.join(BB, 'renown.json'), party: path.join(BB, 'party_math.json') };
const JP = require('../engine/bohemia_job_pay.js'), PAYT = require('./bohemia_economy_job_pay.js');
const a = process.argv.slice(2);
const r10 = x => Math.round(x / 10) * 10, up10 = x => Math.ceil(x / 10) * 10;

/* THE NAMED PIECES: every champion's and boss's named weapon ARMORY 3 made from a plain piece (armory.json weapons, named, between) */
function named() {
  const P = J(F.prize), W = J(F.weapons).rows, by = {}; W.forEach(r => { by[r.id] = r; });
  const wiki = P.named_wiki.value, twins = P.twins.value, fx = P.floor_x.value, T = J(F.table), cap = T.catalogs.band.max * T.catalogs.crowns_per_battery;
  const plainOf = s => by[s.named_of || (Array.isArray(s.between) ? s.between[0] : '')];   /* ARMORY 3: a named piece is made from its named_of, else its between */
  /* the CHAMPIONS' pieces (Battle Brothers' named items); a boss's own piece is the legendary kind, over a champion's, and keeps ARMORY 3's
     three times (prize_worth.json scope) */
  const specs = J(F.armory).weapons.filter(s => s && s.named && s.named.champion && by[s.id] && plainOf(s));
  const ratios = Object.keys(twins).filter(k => by[k] && wiki[twins[k]]).map(k => wiki[twins[k]] / by[k].value).sort((x, y) => x - y);
  const med = ratios.length ? (ratios.length % 2 ? ratios[(ratios.length - 1) / 2] : (ratios[ratios.length / 2 - 1] + ratios[ratios.length / 2]) / 2) : 1.5;
  return { med, cap, rows: specs.map(s => {
    const plain = plainOf(s), tw = twins[plain.id], w = tw && wiki[tw];
    const want = Math.min(cap, r10(Math.max(w || plain.value * med, plain.value * fx)));
    return { id: s.id, name: s.name, champion: !!s.named.champion, boss: s.named.guarded_by || null, plain: plain.id, plainValue: plain.value, twin: tw || null, wiki: w || null, now: by[s.id].value, want,
      why: 'ECONOMY FIVE 11/28 (rule 493(c); records/target/bb/prize_worth.json; records/BOHEMIA_ECONOMY_FIVE_THE_PRIZES_WORTH_11_28_26.md): ' +
        (w ? 'the wiki\'s ' + tw + ' is worth ' + w + ' crowns (bb_all/1403_Named Weapons.txt), its plain ' + plain.name + ' ' + plain.value : 'no named ' + plain.name + ' on the wiki: its plain ' + plain.value + ' x the twins\' median ' + med.toFixed(2)) +
        (want === r10(plain.value * fx) && (!w || w < plain.value * fx) ? ', held to ' + fx + ' over its plain piece' : '') + (want === cap ? ', held to the catalog\'s most' : '') };
  }) };
}

/* THE LAIRS: a boss's hoard against the hard job a company built for the bosses is offered */
function lairs() {
  const P = J(F.prize).lair.value, PAY = J(F.pay), R = J(F.renown), RS = J(F.party).roster_strength.value, B = J(F.boss).bosses;
  JP.set(PAY);
  const S = P.company.kit_strength || P.company.men * (RS.per_man + RS.per_level * (P.company.level - 1)), men = PAYT.dealt(P.skulls, S), top = R.pay_mult.value.to;
  /* ENDGAME ONE 12/13 (ask row 1128): the hard job is paid for the company it is offered to (job_pay.json danger.by_company: past its
     line a stronger company's bigger band is paid what the line's band is, Battle Brothers' 'renown, not the roster'), so the yard a hoard
     beats is that job as the late company is paid it */
  const BC = ((PAY.danger || {}).value || {}).by_company || null, cm = (BC && +BC.from_strength > 0 && S > +BC.from_strength && +BC.exp > 0) ? Math.pow(+BC.from_strength / S, +BC.exp) : 1;
  const jobs = Object.keys(PAY.pays).filter(id => PAY.pays[id].violent && PAY.pays[id].skulls === P.skulls).map(id => {
    const z = JP.sized(PAY.pays[id].pay, id, men, P.skulls); return { id, base: PAY.pays[id].pay, sized: z.pay, paid: Math.round(z.pay * top * cm) }; }).sort((x, y) => x.paid - y.paid);
  const mid = jobs.length % 2 ? jobs[(jobs.length - 1) / 2].paid : Math.round((jobs[jobs.length / 2 - 1].paid + jobs[jobs.length / 2].paid) / 2);
  const yard = P.yard === 'median' ? mid : jobs[jobs.length - 1].paid;
  let k = 0;
  const rows = B.map((b, i) => ({ b, i })).filter(x => x.b.lair).map(x => ({ i: x.i, name: x.b.n, now: x.b.lair.haul | 0, want: up10(yard + P.step * k++),
    champion: (x.b.lair.guards || []).filter(g => /champion/.test(g.kind)).map(g => g.kind)[0] || null }));
  return { strength: S, men, top, cm: Math.round(cm * 1000) / 1000, jobs, yard, dearest: jobs[jobs.length - 1], rows };
}

function weaponsText(rows) {
  let t = fs.readFileSync(F.weapons, 'utf8');
  rows.forEach(r => {
    const i = t.indexOf('\n   "id": "' + r.id + '",'); if (i < 0) throw new Error('no weapons row ' + r.id);
    const end = t.indexOf('\n  }', i); let blk = t.slice(i, end);
    blk = blk.replace(/\n   "value": \d+/, '\n   "value": ' + r.want);
    const vb = '"value_by": ' + JSON.stringify(r.why);
    if (/\n   "value_by": "/.test(blk)) blk = blk.replace(/\n   "value_by": "(?:[^"\\]|\\.)*"/, '\n   ' + vb); else blk += ',\n   ' + vb;
    t = t.slice(0, i) + blk + t.slice(end);
  });
  return t;
}
function tableText(L) {
  const T = J(F.table), rel = path.relative(ROOT, F.boss), rows = T.rows[rel] = T.rows[rel] || {};
  L.rows.forEach(r => { rows['bosses[' + r.i + '].lair.haul'] = r.want; });
  return JSON.stringify(T, null, 1) + '\n';
}

function write(doIt) {
  const N = named(), L = lairs(), wt = weaponsText(N.rows), tt = tableText(L);
  const bossNow = J(F.boss).bosses, lairOk = L.rows.every(r => (bossNow[r.i].lair.haul | 0) === r.want);
  const same = fs.readFileSync(F.weapons, 'utf8') === wt && fs.readFileSync(F.table, 'utf8') === tt && lairOk;
  if (!doIt) return same;
  fs.writeFileSync(F.weapons, wt); fs.writeFileSync(F.table, tt);
  const s = cp.spawnSync('node', [path.join(ROOT, 'tools/bohemia_economy_two_the_battery_table.js'), 'stamp'], { cwd: ROOT, encoding: 'utf8' });
  if (s.status !== 0) throw new Error('the table\'s stamp failed: ' + (s.stderr || s.stdout));
  console.log('named pieces ' + N.rows.length + ', lairs ' + L.rows.length + '; the table stamped: ' + String(s.stdout || '').trim().split('\n').slice(-1)[0]);
  return true;
}

function table() {
  const N = named(), L = lairs();
  console.log('THE NAMED PIECES (AA = crowns / 10; the twins\' median markup x' + N.med.toFixed(2) + ', the catalog\'s most ' + N.cap / 10 + ')');
  N.rows.forEach(r => console.log('  ' + r.id.padEnd(20) + (r.boss ? ('[' + r.boss + ']').padEnd(14) : ''.padEnd(14)) + ('plain ' + r.plainValue / 10).padEnd(11) + (r.twin ? (r.twin + ' ' + r.wiki / 10).padEnd(32) : '(no twin)'.padEnd(32)) + ' now ' + String(r.now / 10).padStart(5) + '  ->  ' + String(r.want / 10).padStart(4)));
  console.log('\nTHE LAIRS: a company of ' + J(F.prize).lair.value.company.men + ' at strength ' + L.strength + ' meets ' + L.men + ' on a three-skull job; at the top of CLOUT (x' + L.top + ') the ' + L.jobs.length +
    ' three-skull killing jobs pay ' + L.jobs[0].paid + ' to ' + L.dearest.paid + ' (' + L.dearest.id + '), the median ' + L.yard);
  L.rows.forEach(r => console.log('  ' + r.name.padEnd(12) + ' haul ' + String(r.now).padStart(4) + '  ->  ' + String(r.want).padStart(5) + '   (' + r.champion + ')'));
  return { N, L };
}

if (require.main === module) {
  if (a.includes('--check')) { const ok = write(false); console.log(ok ? 'the prizes are what a write makes' : 'DRIFTED: run node tools/bohemia_economy_prize_worth.js'); process.exit(ok ? 0 : 1); }
  else if (a.includes('--table')) table();
  else write(true);
}
module.exports = { named, lairs, table, write };
