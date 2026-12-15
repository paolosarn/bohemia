/* THE MEAT GOES FIRST (CAMP EIGHT, 12/6/26; VAMILY rule 522(c), CAMP SEVEN's NEXT (1); records/BOHEMIA_CAMP_EIGHT_THE_MEAT_GOES_FIRST_12_6_26.md).
   HOW BATTLE BROTHERS DOES IT (bb_all/1608 Provisions): the food that spoils first is eaten first. Ours: at nightfall the beast meat in
   the stash feeds the crew before the wagon, the cut closest to turning first, a cut feeding the data's nights_a_cut men. RE-AIMED
   12/15 (STORE FIVE, VAMILY rule 659(f): 'he can still eat it himself, it counts as food'): a sack is meat like any cut and is eaten
   the same way, in its turn (it was 'the sacks of people are never eaten by the bill', rule 522(d)).
   ON THE DEMO (the phone upright), the map's own nightfall bill (crewBillNight):
     M1 THE CUT THAT TURNS FIRST IS EATEN FIRST: a turning coyote, a fresh elk and a sack in the stash, the wagon full: the crew eats the
        coyote (what is left of it stays on the cut), the elk and the sack untouched, the wagon not touched, no battery spent on food
     M2 THE NEXT NIGHT: what was left of the coyote, then the elk; the coyote is gone from the stash
     M3 NO MEAT, THE WAGON AS BEFORE: an empty stash, the wagon feeds a man each and nothing is bought
     M4 THE NIGHT SAYS IT: the bill's line names the beast ('The crew ate the coyote before it turned.')
     M5 A SACK FEEDS THEM TOO (rule 659(f)): only a sack in the stash: the crew eats from it before the wagon, and the line says 'the
        meat in the sack', never what is in it
     R  nothing threw
   PLANTED (--plant): the stash never eaten (BohemiaCarcass.eat answers nothing): M1 red.
   node gates/the_meat_goes_first_gate.js [--plant]   (about a minute) */
'use strict';
const path = require('path');
const fs = require('fs');
const ROOT = path.dirname(__dirname);
const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const DATA = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/carcass.json'), 'utf8'));
const PER = DATA.meat_stash.smoked.nights_a_cut.value != null ? DATA.meat_stash.smoked.nights_a_cut.value : DATA.meat_stash.smoked.nights_a_cut;
const PLANT = process.argv.includes('--plant');
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
let pass = 0, fail = 0; const legs = {}, errs = [];
function ok(name, good, why) { if (good) pass++; else fail++; legs[name.split(' ')[0]] = !!good; console.log('  ' + (good ? 'ok  ' : 'FAIL') + ' ' + name + (why ? '  [' + String(why).slice(0, 700) + ']' : '')); }
const SET = (o) => { const C = BohemiaCarcass, b = [];
  (o.cuts || []).forEach(x => { const it = C.cutItem(x.kind, x.label, 40, x.label); it.fresh = x.fresh; b.push(it); });
  localStorage.setItem('bohemia.bag.v1', JSON.stringify(b));
  const W = JSON.parse(localStorage.getItem('bohemia.supplies.v1') || '{}'); W.food = o.food; localStorage.setItem('bohemia.supplies.v1', JSON.stringify(W));
  try { loopSettleBats(Math.max(loopBats(), 300), 'the gate'); } catch (e) {} };
const NIGHT = () => { const b0 = loopBats(), w0 = (wagonGet() || {}).food | 0, r = crewBillNight(), bag = JSON.parse(localStorage.getItem('bohemia.bag.v1') || '[]');
  return { crew: r.crew, fed: r.meat ? r.meat.fed : 0, line: r.meat ? r.meat.line : '', ate: r.ate, food: r.food, wages: r.wages, paid: r.paid, spent: b0 - loopBats(), wagon: [w0, (wagonGet() || {}).food | 0],
    bag: bag.filter(x => x && x.kind === 'meat').map(x => ({ label: x.label, meat: x.meat, left: x.left == null ? null : x.left, fresh: x.fresh })) }; };
(async () => {
  console.log('\nTHE MEAT GOES FIRST (rule 522(c)): the demo, phone upright' + (PLANT ? ', WITH THE PLANT' : ''));
  const d = await D.open({ profile: 'phone_portrait', door: 180000, engage: true });
  try {
    d.page.on('pageerror', e => { const st = String(e && e.stack || '') + String(e && e.message || ''); if (/carcass|crewBillNight|wagon|eat/i.test(st)) errs.push(String(e && e.message || e).slice(0, 160)); });
    const fr = d.fr;
    for (let i = 0; i < 180; i++) { if (await fr.evaluate(() => MODE === 'city' && typeof RESTORE_ANSWERED !== 'undefined' && RESTORE_ANSWERED && window.BohemiaCarcass && BohemiaCarcass.ready()).catch(() => false)) break; await sleep(500); }
    if (PLANT) await fr.evaluate(() => { BohemiaCarcass.eat = function () { return { fed: 0, cuts: 0, labels: [], line: '' }; }; });
    await fr.evaluate(SET, { food: 10, cuts: [{ kind: 'meat', label: 'elk', fresh: 1200 }, { kind: 'meat', label: 'coyote', fresh: 120 }, { kind: 'mystery', label: 'people', fresh: 1300 }] });   /* the sack turns last, so it waits its turn (rule 659(f): it is eaten like any cut) */
    const n1 = await fr.evaluate(NIGHT);
    const c = n1.crew, coyote1 = n1.bag.find(x => x.label === 'coyote'), elk1 = n1.bag.find(x => x.label === 'elk'), sack1 = n1.bag.find(x => x.meat === 'mystery');
    const want1 = Math.min(c, PER);
    ok('M1 THE CUT THAT TURNS FIRST IS EATEN FIRST: a crew of ' + c + ' ate ' + n1.fed + ' from the meat (' + want1 + ' wanted), the coyote ' + (coyote1 ? 'has ' + coyote1.left + ' left' : 'gone') + ', the elk ' + (elk1 && elk1.left == null ? 'untouched' : JSON.stringify(elk1)) + ', the sack ' + (sack1 ? 'untouched' : 'GONE') + ', the wagon ' + n1.wagon.join(' -> ') + ', ' + n1.food + ' batteries on food',
      n1.fed === want1 && (c >= PER ? !coyote1 : !!coyote1 && coyote1.left === PER - c) && !!elk1 && (c <= PER ? elk1.left == null : elk1.left === PER - (c - PER)) && !!sack1 && sack1.left == null && n1.wagon[0] - n1.wagon[1] === Math.max(0, c - Math.min(c, 2 * PER)) && (c > 2 * PER || n1.food === 0),
      JSON.stringify(n1));
    const n2 = await fr.evaluate(NIGHT);
    const coyote2 = n2.bag.find(x => x.label === 'coyote'), elk2 = n2.bag.find(x => x.label === 'elk');
    ok('M2 THE NEXT NIGHT: ' + n2.fed + ' more from the meat; the coyote ' + (coyote2 ? 'still there (' + coyote2.left + ')' : 'gone') + ', the elk ' + (elk2 ? 'has ' + elk2.left + ' left' : 'gone') + ', the wagon ' + n2.wagon.join(' -> '),
      c >= PER ? true : (!coyote2 && n2.fed === Math.min(c, (PER - c) + PER) && !!elk2 && elk2.left === PER - (c - (PER - c)) && n2.wagon[0] === n2.wagon[1]), JSON.stringify(n2));
    await fr.evaluate(SET, { food: 10, cuts: [] });
    const n3 = await fr.evaluate(NIGHT);
    ok('M3 NO MEAT, THE WAGON AS BEFORE: the wagon ' + n3.wagon.join(' -> ') + ' for a crew of ' + n3.crew + ', ' + n3.food + ' batteries on food', n3.fed === 0 && n3.wagon[0] - n3.wagon[1] === n3.crew && n3.food === 0, JSON.stringify(n3));
    ok('M4 THE NIGHT SAYS IT: "' + n1.line + '"', /coyote/.test(n1.line) && /before it turned/.test(n1.line), n1.line);
    await fr.evaluate(SET, { food: 10, cuts: [{ kind: 'mystery', label: 'people', fresh: 600 }] });
    const n5 = await fr.evaluate(NIGHT);
    ok('M5 A SACK FEEDS THEM TOO: a crew of ' + n5.crew + ' ate ' + n5.fed + ' from the sack, the wagon ' + n5.wagon.join(' -> ') + '; "' + n5.line + '"', n5.fed === Math.min(n5.crew, PER) && n5.wagon[0] - n5.wagon[1] === Math.max(0, n5.crew - PER) && /meat in the sack/.test(n5.line) && !/people/.test(n5.line), JSON.stringify(n5));
    ok('R nothing of the meat or the bill threw', errs.length === 0, errs.join(' | '));
  } finally { await d.close(); }
  console.log('\nTHE MEAT GOES FIRST: ' + pass + ' passed, ' + fail + ' failed');
  if (PLANT) { const red = legs.M1 === false; console.log('PLANTED: M1 ' + (red ? 'went red' : 'stayed green')); process.exit(red ? 0 : 1); }
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
