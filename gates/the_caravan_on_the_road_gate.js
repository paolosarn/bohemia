#!/usr/bin/env node
/* THE CARAVAN ON THE ROAD (STAFF 7 12/6, VAMILY rule 515(b); Paolo 12/5, NOTE 14: 'our camp retinue people... they don't move... that's
   how Battle Brothers does caravans... you kind of want to protect your caravan... not every battle has to have the caravan, but
   probably like in the outdoors, you're roaming around... most of them will'). Battle Brothers' wagons stand on the field only when the
   fight comes to the caravan (bb_all/0657_Donkey.txt, 0703_Escort Caravan.txt); its escort pays half for a donkey lost. STAFF's side
   of the caravan: WHICH FIGHTS HAVE THE CAMP and WHAT A LOSS COSTS; COMBAT owns where they stand, CAMP where they come from, BESTIARY
   who of theirs goes for them (records/BOHEMIA_CAMP_SIX_..._12_5_26.md s5, records/BOHEMIA_BESTIARY_NINE_..._12_5_26.md s3).
     K1 EVERY FIGHT THE GAME STARTS IS IN THE TABLE: every hand-over 'why' head the map and its modules send (BOHEMIA_CITY_ENCOUNTER),
        every job fight part (fight(job, 'x'), fightsOf's add(.., 'x')) and every job leg's where (the job kinds' legs: 'contract:leg:spot',
        road, far) has its row in records/target/bb/retinue.json
        staff.in_fight.by_kind; a new kind of fight with no row goes red here, never silently 'else'
     K2 THE ROAD HAS IT, THE DEN DOES NOT (engine/bohemia_camp.js inFight, three hired): the road, a party, a street crew, a pack, the
        raiders on a haul, a patrol's band, a thief and a job's leg have the camp; at camp all of them; a job's crew, camp, lair or
        guards (the still ones the meet card offers MAKE CAMP NEARBY for), a job leg at a spot, a wave at a town, a raid on a base, taking a seat, a place,
        a building's inside, a boss's board and the pit do not; his ear's line has the count in it
     K3 THE DOOR AND THE READ ASK THE BOOK: the shell's fight door hands opts.staff only when inFight says so, and the danger read hands
        the door the fight's why and reads a camp-less fight apart (slices/bohemia_job_danger.js doorOpts, campTag); the meet card's YOU
        row is dealt with the fight's why too (slices/bohemia_fight_opener.js), so it shows who stands
     K4 THE CAP GOES TO HIS FIGHTERS (the live fight headless, tools/bohemia_fight_headless.js): 14 fighters and 3 camp people under a
        cap of 12 on the road stand 9 and 3; at a lair the camp waits behind and 12 fighters stand
     K5 EVERY LOSS IS SAID WITH ITS COST: all eighteen rows carry a plain 'gone' line ('No cook now: ...'); lossOf gives the job's price
        (the paymaster's 15 percent off when he is still with you, never his own); lose() keeps it on the dead row; the shell hands it to
        the end screen and the end screen draws it under his face
     K6 THE MEET CARD SAYS IT: the card before a fight says whether his camp stands (the camp book's line, nothing without a camp)
   PLANTED: --plant puts a lair on the road and adds a fight kind the table lacks: K1 and K2 red, exit 1.
     node gates/the_caravan_on_the_road_gate.js          the gate (~10 s)
     node gates/the_caravan_on_the_road_gate.js --plant  K1 K2 red */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const PLANT = process.argv.includes('--plant');
let pass = 0, fail = 0;
const red = [];
const ok = (name, cond, why) => { if (cond) pass++; else { fail++; red.push(name.split(' ')[0]); } console.log((cond ? '  ok   ' : '  FAIL ') + name + (why ? '  [' + why + ']' : '')); };
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

const RET = JSON.parse(read('records/target/bb/retinue.json'));
const T = RET.staff.value.in_fight;
if (PLANT) { T.by_kind['contract:lair'] = 'road'; }

const store = {};
global.window = { localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } } };
require(path.join(ROOT, 'engine/bohemia_people_mix.js'));
require(path.join(ROOT, 'engine/bohemia_names.js'));
const CAMP = require(path.join(ROOT, 'engine/bohemia_camp.js'));
if (PLANT) CAMP.staffRules().in_fight = T;
function freshCamp(ids) { Object.keys(store).forEach(k => delete store[k]); ids.forEach(id => CAMP.hire(id)); }

/* K1 */
{
  const SENDERS = ['slices/BOHEMIA_CITY_WORLD.html'].concat(fs.readdirSync(path.join(ROOT, 'slices')).filter(f => /^bohemia_.*\.js$/.test(f)).map(f => 'slices/' + f));
  const heads = new Set(), parts = new Set();
  /* the hand-overs: the 900 characters after each BOHEMIA_CITY_ENCOUNTER a module builds (its object literal), their why's head */
  SENDERS.forEach(f => {
    const s = read(f), at = /type\s*:\s*'BOHEMIA_CITY_ENCOUNTER'/g; let a;
    while ((a = at.exec(s))) { const lit = s.slice(a.index, a.index + 900), w = /why\s*:\s*'([a-z]+)(?::|')/.exec(lit); if (w) heads.add(w[1]); }
  });
  /* the street's own: why: why from streetFoeOf's answers */
  const CW = read('slices/BOHEMIA_CITY_WORLD.html'), sf = CW.indexOf('function streetFoeOf(');
  if (sf >= 0) { const body = CW.slice(sf, CW.indexOf('\nfunction ', sf + 10)); let r; const rr = /return '([a-z]+)'/g; while ((r = rr.exec(body))) heads.add(r[1]); }
  const JK = read('slices/bohemia_job_kinds.js'); let m;
  const rf = /\bfight\(job, '([a-z]+)'/g; while ((m = rf.exec(JK))) parts.add(m[1]);
  const fo = JK.indexOf('function fightsOf('), FO = fo >= 0 ? JK.slice(fo, JK.indexOf('\n  function ', fo + 10)) : '';
  /* fightsOf's add(p, what, ...): its second argument at the call's own depth (a twistP(k, 'stolen') inside the first is not a part) */
  const ra = /\badd\(/g; while ((m = ra.exec(FO))) {
    let i = m.index + 4, depth = 0, arg = 0, start = i; const args = [];
    for (; i < FO.length; i++) { const c = FO[i]; if (c === '(' || c === '[' || c === '{') depth++; else if (c === ')' || c === ']' || c === '}') { if (!depth) { args.push(FO.slice(start, i)); break; } depth--; } else if (c === ',' && !depth) { args.push(FO.slice(start, i)); start = i + 1; arg++; } }
    const w = /^\s*'([a-z]+)'\s*$/.exec(args[1] || ''); if (w) parts.add(w[1]);
  }
  if (/legFight/.test(JK)) parts.add('leg');
  /* a job leg's where (the job kinds' data, its 'again' resolved): each has its row 'contract:leg:<go>' */
  const JD0 = JSON.parse(read('records/target/BOHEMIA_JOB_KINDS.json')), gos = new Set();
  Object.keys(JD0.kinds || {}).forEach(k => { const LL = (JD0.kinds[k] || {}).legs; if (!Array.isArray(LL)) return;
    LL.forEach(L => { if (!L.fight) return; const g = L.go === 'again' ? ((LL[L.at | 0] || {}).go) : L.go; if (g) gos.add(String(g)); }); });
  gos.forEach(g => parts.add('leg:' + g));
  parts.add('crew');   /* a crew job's own hand-over: 'contract:' + job.id, no part */
  if (PLANT) heads.add('tunnel');
  const kinds = Array.from(heads).filter(h => h !== 'contract').concat(Array.from(parts).map(p => 'contract:' + p));
  const missing = kinds.filter(k => !(k in T.by_kind));
  ok('K1 EVERY FIGHT THE GAME STARTS IS IN THE TABLE: ' + kinds.length + ' kinds (' + heads.size + ' hand-over heads, ' + parts.size + ' job parts)', missing.length === 0 && kinds.length >= 20,
    missing.length ? 'no row: ' + missing.join(', ') : Array.from(heads).sort().join(' ') + ' / ' + Array.from(parts).sort().join(' '));
  const reasons = Object.keys(T.reasons), badWhy = Object.keys(T.by_kind).filter(k => reasons.indexOf(T.by_kind[k]) < 0);
  ok('K1b every row names a reason the table has, each with its line', badWhy.length === 0 && reasons.every(r => typeof T.reasons[r].camp === 'boolean' && typeof T.reasons[r].says === 'string' && T.reasons[r].says.length > 10),
    badWhy.length ? 'unknown: ' + badWhy.join(', ') : reasons.join(', '));
}

/* K2 */
{
  freshCamp(['cook', 'blacksmith', 'surgeon']);
  const WITH = ['road:ev1', 'road:ev1:caught', 'party:p9', 'crew', 'tapped', 'contract:j1:pack', 'contract:j1:raid', 'contract:j1:band', 'contract:j1:thief', 'contract:j1:leg2', 'camp', 'camp:fight'];
  const legs = [CAMP.inFight({ why: 'contract:j1:leg0', legGo: 'road' }), CAMP.inFight({ why: 'contract:j1:leg1', legGo: 'far' }), CAMP.inFight({ why: 'contract:j1:leg0', legGo: 'spot' })];
  const legsOk = legs[0].camp && legs[1].camp && !legs[2].camp && legs[2].kind === 'contract:leg:spot';
  const WAITS = ['contract:j1', 'contract:j1:camp', 'contract:j1:lair', 'contract:j1:guards', 'contract:j1:wave', 'raid:HOME', 'take:THE REDS', 'place:museum:debt', 'boss:THE VAT', 'arena:pit1'];
  const wrongW = WITH.filter(w => !CAMP.inFight({ why: w }).camp), wrongN = WAITS.filter(w => CAMP.inFight({ why: w }).camp);
  const fields = [CAMP.inFight({ room: { id: 'r' } }), CAMP.inFight({ why: 'boss:X', boss: { kind: 'x' } }), CAMP.inFight({ arena: { id: 'a' }, why: 'arena:a' }), CAMP.inFight({ why: 'camp:fight', camp: { pieces: [] } })];
  const fieldsOk = !fields[0].camp && !fields[1].camp && !fields[2].camp && fields[3].camp && fields[3].why === 'camp';
  const road = CAMP.inFight({ why: 'road:ev1' }), den = CAMP.inFight({ why: 'contract:j1:lair' });
  ok('K2 THE ROAD HAS IT, THE DEN DOES NOT: ' + WITH.length + ' with the camp, ' + WAITS.length + ' without, the room/boss/pit/camp fields read, a job leg by its where (road and far with, a spot without)', wrongW.length === 0 && wrongN.length === 0 && fieldsOk && legsOk,
    (wrongW.length ? 'no camp on: ' + wrongW.join(', ') + '; ' : '') + (wrongN.length ? 'camp on: ' + wrongN.join(', ') + '; ' : '') + 'road "' + road.says + '" / lair "' + den.says + '"');
  ok('K2b his ear\'s line has the count, and nothing is said with no camp', /\b3\b/.test(road.says) && (freshCamp([]), CAMP.inFight({ why: 'road:ev1' }).says === ''));
}

/* K3 */
{
  const A = read('slices/BOHEMIA_ALPHA_0_9.html'), D = read('slices/BOHEMIA_DEMO.html'), JD = read('slices/bohemia_job_danger.js'), FO = read('slices/bohemia_fight_opener.js'), JK = read('slices/bohemia_job_kinds.js');
  const door = /var BCs = nfCamp\(\), cw = BCs && BCs\.inFight \? BCs\.inFight\(d\) : \{ camp: !o\.arena \};[\s\S]{0,80}if\(cw\.camp && !window\.__STAFF_OFF && BCs && BCs\.staff\)\{ var sf = BCs\.staff\(\); if\(sf && sf\.length\) o\.staff = sf; \}/;
  ok('K3 THE DOOR AND THE READ ASK THE BOOK: the alpha and the demo hand the camp only when inFight says so; the read hands the why and reads a camp-less fight apart',
    door.test(A) && door.test(D) && /function doorOpts\(party, at, why, legGo\)/.test(JD) && /if \(why\) d\.why = String\(why\);/.test(JD) && /f\.at, f\.why, f\.go\); \}\);/.test(JD) && /campTag\(f\)/.test(JD) && /why: msg\.why \|\| null, p: 1/.test(JD)
    && /act: p\.act \}, at, msg\.why, msg\.legGo\);/.test(FO) && /if \(legGo\) d\.legGo = String\(legGo\);/.test(JD) && /legGo: f\.go \|\| null/.test(JD) && /go: f\.go \|\| null, n: f\.n/.test(JD)
    && /legGo: \(extra && extra\.go\) \|\| undefined/.test(JK) && /go: legGo\(job\.legs/.test(JK) && /out\[out\.length - 1\]\.go = legGo\(LL, L\)/.test(JK));   /* the card's YOU row is dealt with the fight's kind: who stands */
}

/* K4 */
{
  const { engine } = require(path.join(ROOT, 'tools/bohemia_fight_headless.js'));
  const ctx = engine({}), F = ctx.FIGHT;
  const men = n => { const o = []; for (let i = 0; i < n; i++) o.push({ background: 'daytaler', level: 2 }); return o; };
  const door = d => { const o = { auto: true, formation: null, company: men(14), cap: 12, party: { count: 8, faction: 'brigands', days: 4 } }; if (CAMP.inFight(d).camp) o.staff = CAMP.staff(); return o; };
  freshCamp(['cook', 'scout', 'surgeon']);
  ctx.setSeed(21); F.setup(door({ why: 'road:ev1' }));
  const r = F.S.units.filter(u => u.side === 'you'), rf = r.filter(u => !u.staff).length, rs = r.filter(u => u.staff).length;
  ctx.setSeed(21); F.setup(door({ why: 'contract:j1:lair' }));
  const l = F.S.units.filter(u => u.side === 'you'), lf = l.filter(u => !u.staff).length, ls = l.filter(u => u.staff).length;
  ok('K4 THE CAP GOES TO HIS FIGHTERS: on the road 9 fighters and 3 camp, at a lair 12 fighters and none', rf === 9 && rs === 3 && lf === 12 && ls === 0,
    'road ' + rf + ' + ' + rs + ', lair ' + lf + ' + ' + ls);
}

/* K5 */
{
  const rows = RET.followers.value, noGone = rows.filter(r => !(typeof r.gone === 'string' && /^No [a-z ]+ now: /.test(r.gone) && r.gone.length <= 140));
  freshCamp(['cook', 'paymaster', 'blacksmith']);
  const lc = CAMP.lossOf('cook'), lp = CAMP.lossOf('paymaster');
  const d = CAMP.lose('cook', 'dead', { held: true }), kept = CAMP.dead().filter(x => x.id === 'cook')[0];
  const A = read('slices/BOHEMIA_ALPHA_0_9.html'), SP = read('slices/BOHEMIA_SPOILS_SCREEN.html');
  ok('K5 EVERY LOSS IS SAID WITH ITS COST: 18 gone lines, the job\'s price (paymaster 15% off, never his own), kept on the dead row, handed and drawn',
    rows.length === 18 && noGone.length === 0 && lc.price === 170 && lp.price === 350 && /COOK for 170 batteries/.test(lc.rehire) && d && d.cost && d.cost.gone === rows[0].gone && kept && kept.cost && kept.cost.price === 170
      && /gone: \(gone\.cost && gone\.cost\.gone\) \|\| null, rehire: \(gone\.cost && gone\.cost\.rehire\) \|\| null/.test(A)
      && /if\(L\.gone\) cls\.push\(String\(L\.gone\)\.toUpperCase\(\)\)/.test(SP) && /L\.rehire \? String\(L\.rehire\)\.toUpperCase\(\)/.test(SP),
    (noGone.length ? 'no gone line: ' + noGone.map(r => r.id).join(', ') + '; ' : '') + 'cook ' + lc.price + ', paymaster ' + lp.price + '; "' + lc.gone + '"');
}

/* K6 */
{
  const W = read('slices/BOHEMIA_CITY_WORLD.html');
  ok('K6 THE MEET CARD SAYS IT: the card before a fight carries the camp book\'s line', /ci = C && C\.inFight \? C\.inFight\(msg\) : null; return ci && ci\.says \? '<div class="mccamp" data-camp="/.test(W));
}

console.log('\nTHE CARAVAN ON THE ROAD ' + pass + '/' + fail + (fail ? '  RED: ' + red.join(' ') : ''));
process.exit(fail ? 1 : 0);
