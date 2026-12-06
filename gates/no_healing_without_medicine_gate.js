/* NO HEALING WITHOUT MEDICINE (CAMP EIGHT, 12/6/26; VAMILY rule 564(a)(b)(d), Paolo 12/6: 'I'm in a camp, I'm healing up, and I'm
   not seeing my medical supplies go down at all. It's not tied to anything... My people, anyone cannot heal unless they have medical
   supplies in their inventory that it drains and takes from, bro'). Record: records/BOHEMIA_CAMP_EIGHT_NO_HEALING_WITHOUT_MEDICINE_12_6_26.md.
   HOW BATTLE BROTHERS DOES IT (bb_all/1253): one point of medicine a day for every injury, or it never heals; his ruling makes the hit
   points cost too. Ours: a dose heals hp_per_dose hit points, a fresh wound a dose a day (records/target/bb/condition.json).
   THE ONE DOOR (node, the module itself, a second):
     N0 ONE DOOR: no page or module but engine/bohemia_condition.js gives a man his hit points or a wound's days back (no 'lostHp -=',
        'lostHp = 0', 'wound.left =' or 'wound = null' anywhere else); the boss verbs heal through BohemiaCondition.cure
     N1 WITH MEDICINE, THE CLOCK HEALS AND THE BAG FALLS: four hours on the march heal the table's rate, and the doses that leave the
        bag are the hit points over hp_per_dose plus the wound's days (whole doses; the fraction kept)
     N2 AN EMPTY BAG, NOBODY HEALS: not a hit point, not a wound's day, on the march or camped
     N3 SHORT, SHARED: a bag with fewer doses than the hour wants heals every man the same share, and is empty after
     N4 THE VERBS PAY TOO: cure({hours}) and cure({hp:'all', halve:true}) take doses; with none they heal nothing and say noMeds
     N5 NOTHING LEFT TO HEAL WITH: hurt and no medicine, the company says stuck on meds (the camp's stop reads it)
   ON THE DEMO HE PLAYS (the phone upright, his HEAL app tapped):
     P1 CAMP WITH MEDICINE: his men hurt (half their blood, one a wound), a full bag; a real tap on HEAL: hours later the blood is up and
        the bag is down by exactly what the module says it gave, within a dose of the hit points over the table's number plus the days
     P2 THE BAG RUNS DRY: two doses in the bag: the camp heals what two doses buy and then THE CLOCK STOPS (no more hours, no food eaten
        for nothing), and one of his men says it at the top of the camp with his face ('Bag's empty...'); the blood stays where it was
     P3 ON THE ROAD, AT ZERO: the bag empty, four hours on the map's own clock: no man got a hit point or a day back
     B1 THE LEDGER BOOKS WHAT THE CAMP USED: the doses P1's camp took are booked as used (engine/bohemia_burn.js), dose for dose
   THE TOP BAR (rule 564(c)), the map's bar as drawn, a three-day history in the ledger:
     B2 every supply's days are what it has over its last three days' use a day (worked out here from the ledger's raw rows)
     B3 under 3 days the count and its days go red and pulse (the glow's animation running)
     B4 at zero it says what stops: MEDS 'NOBODY HEALS'
     B5 the batteries' days are the bill's own nights
     B6 every day line inside the bar's pane, none on another, none under the phone (rule 542)
     R  nothing threw
   PLANTED (--plant; each must turn its own leg red): the dose made free (hp_per_dose huge: N1, P1 the bag does not fall), the camp
   running on with nothing (window.__CAMP_HEALS_FREE: P2), a ledger that books nothing (B1).
   node gates/no_healing_without_medicine_gate.js [--plant] [--no-page]   (about 3 minutes; --no-page: the module legs only) */
'use strict';
const path = require('path');
const fs = require('fs');
const vm = require('vm');
const ROOT = path.dirname(__dirname);
const PLANT = process.argv.includes('--plant');
const NOPAGE = process.argv.includes('--no-page');
const RATE = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/condition.json'), 'utf8'));
const HPD = RATE.hp_per_dose.value, WDD = RATE.wound_dose_per_day.value;
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
async function waitFor(fn, ms, every) { const t = Date.now(); while (Date.now() - t < ms) { try { const v = await fn(); if (v) return v; } catch (e) {} await sleep(every || 250); } return null; }
let pass = 0, fail = 0;
const legs = {}, errs = [];
function ok(name, good, why) { if (good) pass++; else fail++; const id = name.split(' ')[0]; legs[id] = legs[id] === false ? false : !!good;
  console.log('  ' + (good ? 'ok  ' : 'FAIL') + ' ' + name + (why ? '  [' + String(why).slice(0, 900) + ']' : '')); }

/* the module in a box of its own: a window with a localStorage, no fetch (the defaults are the table's, N1 checks they agree) */
function box() {
  const store = {};
  const w = { localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } },
    setTimeout: () => 0, dispatchEvent: () => true, CustomEvent: function () {} };
  w.window = w;
  vm.createContext(w);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'engine/bohemia_condition.js'), 'utf8'), w);
  const C = w.BohemiaCondition;
  for (const k in C.DEF) if (RATE[k] && typeof RATE[k].value === 'number') C.RATE[k] = RATE[k].value;   /* the table, as load() reads it in a page */
  if (PLANT) C.RATE.hp_per_dose = 1e9;   /* PLANTED: the dose made free */
  const put = (men, meds) => { store['bohemia.condition.v1'] = JSON.stringify({ men: men, dead: [] }); store['bohemia.supplies.v1'] = JSON.stringify({ food: 10, tape: 100, meds: meds }); };
  const get = () => JSON.parse(store['bohemia.condition.v1']), meds = () => JSON.parse(store['bohemia.supplies.v1']).meds;
  return { C, put, get, meds, w };
}
const man = (lost, wound) => ({ shown: 'X', hpMax: 60, lostHp: lost, armHMax: 0, lostH: 0, armBMax: 0, lostB: 0, wound: wound ? { mark: 'missing_ear', left: wound, of: wound, day: 1 } : null });

function nodeLegs() {
  /* N0: the one door, read in every page and module that ships */
  const files = [];
  const walk = (dir, re) => { for (const f of fs.readdirSync(path.join(ROOT, dir))) if (re.test(f)) files.push(path.join(dir, f)); };
  walk('slices', /\.(js|html)$/); walk('engine', /\.js$/);
  const bad = [];
  const RX = [/\.lostHp\s*-=/, /\.lostHp\s*=\s*0\b/, /\.wound\.left\s*=(?!=)/, /\.wound\s*=\s*null/];
  files.forEach(f => { if (/bohemia_condition\.js$/.test(f) || /_JUDGE_|_SLICE_|ARCHIVE/.test(f)) return; const t = fs.readFileSync(path.join(ROOT, f), 'utf8');
    t.split('\n').forEach((l, i) => { if (RX.some(r => r.test(l)) && /lostHp|wound/.test(l) && !/\b(u|v|unit|f)\.lostHp/.test(l)) bad.push(f + ':' + (i + 1)); }); });
  const bosses = fs.readFileSync(path.join(ROOT, 'slices/bohemia_bosses.js'), 'utf8');
  const verbs = ['condHeal', 'condWounds', 'treatAll', 'fixTooth'].filter(fn => { const i = bosses.indexOf('function ' + fn + '('); return i >= 0 && /C\.cure\(/.test(bosses.slice(i, i + 400)); });
  ok('N0 ONE DOOR: nothing but the condition module gives blood or a wound\'s days back (' + bad.length + ' writes elsewhere), and the four boss verbs heal through cure (' + verbs.length + ' of 4)',
    bad.length === 0 && verbs.length === 4, JSON.stringify({ bad: bad.slice(0, 12), verbs }));

  /* N1: four hours on the march, a full bag */
  let B = box(); B.put({ A: man(30), BB: man(20, 3) }, 30);
  const r1 = B.C.elapse(4, { camped: false, hired: {} });
  const hpRate = RATE.hp_per_hour_march.value, wantHp = Math.min(30, hpRate * 4) + Math.min(20, hpRate * 4), wantDays = 4 / 24;
  const doses = wantHp / HPD + wantDays * WDD, g1 = B.get();
  ok('N1 WITH MEDICINE, THE CLOCK HEALS AND THE BAG FALLS: 4 hours on the march healed ' + Math.round(r1.healed) + ' (' + wantHp + ' wanted), the bag 30 -> ' + B.meds() + ' (' + doses.toFixed(2) + ' doses used, whole ones taken), the wound ' + (3 - g1.men.BB.wound.left).toFixed(3) + ' days closer; the table and the module agree (' + B.C.RATE.hp_per_dose + ' = ' + HPD + ')',
    Math.abs(r1.healed - wantHp) < 1e-6 && B.meds() === 30 - Math.floor(doses + 1e-9) && Math.abs(g1.medDebt - (doses - Math.floor(doses + 1e-9))) < 1e-6 && Math.abs(g1.men.BB.wound.left - (3 - wantDays)) < 1e-6 && B.C.DEF.hp_per_dose === HPD && B.C.DEF.wound_dose_per_day === WDD,
    JSON.stringify({ r1: { healed: r1.healed, dosed: r1.dosed, medsShort: r1.medsShort }, meds: B.meds(), debt: g1.medDebt }));

  /* N2: an empty bag */
  B = box(); B.put({ A: man(30), BB: man(20, 3) }, 0);
  const r2a = B.C.elapse(4, { camped: false, hired: {} }), r2b = B.C.elapse(6, { camped: true, hired: {} }), g2 = B.get();
  ok('N2 AN EMPTY BAG, NOBODY HEALS: 10 hours, march and camp: ' + (r2a.healed + r2b.healed) + ' hit points, the wound still ' + g2.men.BB.wound.left + ' days, the bag ' + B.meds(),
    r2a.healed === 0 && r2b.healed === 0 && g2.men.A.lostHp === 30 && g2.men.BB.lostHp === 20 && g2.men.BB.wound.left === 3 && B.meds() === 0 && r2b.medsShort > 0, JSON.stringify({ r2a: r2a.medsShort, r2b: r2b.medsShort }));

  /* N3: short, shared */
  B = box(); B.put({ A: man(60), BB: man(60) }, 2);
  const r3 = B.C.elapse(10, { camped: true, hired: {} }), g3 = B.get(), want3 = 2 * Math.min(60, RATE.hp_per_hour_camp.value * 10);
  ok('N3 SHORT, SHARED: 2 doses against ' + (want3 / HPD) + ' wanted: ' + Math.round(r3.healed) + ' hit points (' + 2 * HPD + ' they buy), each man the same, the bag ' + B.meds(),
    Math.abs(r3.healed - 2 * HPD) < 1e-6 && Math.abs(g3.men.A.lostHp - g3.men.BB.lostHp) < 1e-6 && B.meds() === 0, JSON.stringify({ healed: r3.healed, A: g3.men.A.lostHp, B: g3.men.BB.lostHp }));

  /* N4: the verbs */
  B = box(); B.put({ A: man(40), BB: man(10, 6) }, 30);
  const v1 = B.C.cure({ hp: 'all', halve: true, hired: {} }), m1 = B.meds();
  const wantV = (40 + 10) / HPD + 3 * WDD;
  B.put({ A: man(40), BB: man(10, 6) }, 0);
  const v2 = B.C.cure({ hours: 8, hired: {} }), g4 = B.get();
  ok('N4 THE VERBS PAY TOO: TREAT\'s bag (all blood, the wound halved) took ' + (30 - m1) + ' doses (' + wantV.toFixed(2) + ' wanted); with none, COOK healed ' + v2.healed + ' and says noMeds',
    v1.healed === 50 && v1.wounds === 1 && 30 - m1 === Math.floor(wantV + 1e-9) && v2.healed === 0 && v2.noMeds === true && g4.men.A.lostHp === 40, JSON.stringify({ v1, m1, v2 }));

  /* N5: stuck */
  B = box(); B.put({ A: man(30) }, 0);
  const c5 = B.C.company([{ name: 'A' }]);
  B.put({ A: man(30) }, 3); const c6 = B.C.company([{ name: 'A' }]);
  ok('N5 NOTHING LEFT TO HEAL WITH: hurt and an empty bag, the company is stuck on ' + JSON.stringify(c5.stuckOn) + '; with 3 doses it is not',
    c5.stuck === true && c5.stuckOn.indexOf('meds') >= 0 && c6.stuck === false && c5.meds === 0, JSON.stringify({ c5: { stuck: c5.stuck, on: c5.stuckOn, done: c5.done }, c6: c6.stuck }));
}

/* ---------------- the demo ---------------- */
const HURT = (o) => { const KEY = 'bohemia.condition.v1', s = JSON.parse(localStorage.getItem(KEY) || 'null') || { men: {}, dead: [] }; s.men = s.men || {}; s.dead = s.dead || [];
  const names = BohemiaCondition.company(LOOP.start && LOOP.start.company).names;
  names.forEach((k, i) => { s.men[k] = Object.assign(s.men[k] || {}, { shown: (s.men[k] && s.men[k].shown) || k, main: k === 'YOU', hpMax: 60, lostHp: 30, armHMax: 0, lostH: 0, armBMax: 0, lostB: 0, wound: null }); });
  const w = names.filter(k => k !== 'YOU')[0]; if (w) s.men[w].wound = { mark: 'missing_ear', left: 3, of: 3, day: T.day };
  s.medDebt = 0; localStorage.setItem(KEY, JSON.stringify(s));
  const W = JSON.parse(localStorage.getItem('bohemia.supplies.v1') || '{}'); W.meds = o.meds; W.tape = 50; W.food = 40; localStorage.setItem('bohemia.supplies.v1', JSON.stringify(W));
  return { names, wounded: w }; };
const READ = () => { const s = BohemiaCondition.get(), W = JSON.parse(localStorage.getItem('bohemia.supplies.v1') || '{}'); let lost = 0, days = 0;
  for (const k in s.men) { lost += s.men[k].lostHp || 0; if (s.men[k].wound) days += s.men[k].wound.left; }
  return { lost, days, meds: W.meds | 0, food: W.food | 0, dosed: s.dosed || 0, healed: s.healed || 0, clock: T.day * 1440 + T.min, camp: !!(window.CAMP && CAMP.on), hours: window.CAMP ? CAMP.hours : 0, empty: window.__CAMP_EMPTY || null }; };
const CLEAN = () => { try { if (LOOP.open) loopClose(); } catch (e) {} try { if (window.CAMP && CAMP.on) campBreak('left'); } catch (e) {} try { if (window.MEET && MEET.up) MEET_DONE(false); } catch (e) {} try { contactClear(); } catch (e) {} };
const healBtn = (d) => d.page.evaluate(() => { const ph = document.getElementById('bohphone'), b = ph && ph.querySelector('.app[data-app=heal]'); if (!b) return null;
  const r = b.getBoundingClientRect(); return { shown: ph.classList.contains('on') && getComputedStyle(b).display !== 'none' && r.width > 0, at: [r.x + r.width / 2, r.y + r.height / 2], screen: ph.dataset.screen }; }).catch(() => null);

async function campLeg(d, meds) {
  const fr = d.fr;
  await fr.evaluate(CLEAN); await sleep(600); await fr.evaluate(require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js')).offTheTown);
  if (PLANT) await fr.evaluate(() => { window.__CAMP_HEALS_FREE = true; });
  const who = await fr.evaluate(HURT, { meds });
  const before = await fr.evaluate(READ);
  /* his tap on the phone's HEAL app (the camp's button while the phone is on), else the map's own call */
  const h = await waitFor(async () => { const b = await healBtn(d); return b && b.shown && b.screen === 'map' ? b : null; }, 15000);
  let how = 'the call';
  if (h) { await d.page.touchscreen.tap(h.at[0], h.at[1]); how = 'a tap'; await sleep(1200); }
  if (!(await fr.evaluate(() => !!(window.CAMP && CAMP.on)))) { await fr.evaluate(() => BohemiaMapCamp.make()); how += ' (then the call)'; }
  return { who, before, how };
}

(async () => {
  console.log('\nNO HEALING WITHOUT MEDICINE (rule 564)' + (PLANT ? ', WITH PLANTS' : ''));
  nodeLegs();
  if (!NOPAGE) {
    const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
    const d = await D.open({ profile: 'phone_portrait', door: 180000, engage: true });
    try {
      d.page.on('pageerror', e => { const st = String(e && e.stack || '') + String(e && e.message || ''); if (/condition|camp|heal|meds|bosses/i.test(st)) errs.push(String(e && e.message || e).slice(0, 160)); });
      const fr = d.fr;
      await waitFor(() => fr.evaluate(() => MODE === 'city' && typeof RESTORE_ANSWERED !== 'undefined' && RESTORE_ANSWERED && window.BohemiaCondition && window.BohemiaMapCamp), 90000);
      if (PLANT) await fr.evaluate(() => { BohemiaCondition.RATE.hp_per_dose = 1e9; });

      /* P1: a camp with a full bag */
      await fr.evaluate(() => { BohemiaBurn.forget(); BohemiaBurn.clock(T.day, T.min); });
      if (PLANT) await fr.evaluate(() => { BohemiaBurn.used = function () { return null; }; });   /* PLANTED: a ledger that books nothing */
      const c1 = await campLeg(d, 40);
      await waitFor(() => fr.evaluate(() => window.CAMP && CAMP.on && CAMP.hours >= 3), 45000, 300);
      const a1 = await fr.evaluate(READ);
      const healed1 = c1.before.lost - a1.lost, days1 = c1.before.days - a1.days, gone1 = c1.before.meds - a1.meds, dosed1 = a1.dosed - c1.before.dosed, want1 = healed1 / HPD + days1 * WDD;
      ok('P1 CAMP WITH MEDICINE (' + c1.how + '): ' + a1.hours + ' camp hours healed ' + Math.round(healed1) + ' hit points and ' + days1.toFixed(2) + ' wound days; the bag ' + c1.before.meds + ' -> ' + a1.meds + ' (' + gone1 + ' doses, the module says ' + dosed1 + ', the table ' + want1.toFixed(2) + ')',
        a1.camp && a1.hours >= 3 && healed1 > 0 && gone1 > 0 && gone1 === dosed1 && Math.abs(gone1 - want1) <= 1, JSON.stringify({ before: c1.before, after: a1 }));
      const led1 = await fr.evaluate(() => { const s = BohemiaBurn.get(); return { meds: (s.ev.meds || []).reduce((a, e) => a + e[1], 0), now: s.now, t0: s.t0 }; });
      ok('B1 THE LEDGER BOOKS WHAT THE CAMP USED: ' + led1.meds + ' doses booked as used, the bag gave ' + gone1,
        gone1 > 0 && led1.meds === gone1, JSON.stringify(led1));
      await fr.evaluate(CLEAN); await sleep(800);

      /* P2: two doses, then the bag runs dry: the clock stops and a man says it */
      const c2 = await campLeg(d, 2);
      await waitFor(() => fr.evaluate(() => !!window.__CAMP_EMPTY || (window.CAMP && CAMP.hours >= 8)), 45000, 300);
      const s2a = await fr.evaluate(READ); await sleep(3500); const s2b = await fr.evaluate(READ);
      const sf = d.page.frames().find(x => /SETTLEMENT_SCREEN/.test(x.url()));
      const said = sf ? await sf.evaluate(() => { const o = document.getElementById('campwarn'), f = o && o.querySelector('canvas.face'); return { hook: window.__CAMP_SAID || null, on: !!o, look: f ? f.dataset.look : null, text: o ? o.textContent : '' }; }).catch(e => ({ err: String(e) })) : null;
      const healed2 = c2.before.lost - s2b.lost;
      ok('P2 THE BAG RUNS DRY: 2 doses bought ' + Math.round(healed2) + ' hit points (' + 2 * HPD + ' at most), the bag ' + s2b.meds + ', then THE CLOCK STOPPED (hours ' + s2a.hours + ' -> ' + s2b.hours + ', food ' + s2a.food + ' -> ' + s2b.food + ') and ' + ((said && said.hook && said.hook.by) || 'nobody') + ' said it with a face: "' + ((said && said.hook && said.hook.line) || '') + '"',
        s2b.camp && s2b.meds === 0 && healed2 > 0 && healed2 <= 2 * HPD + 1e-6 && !!s2b.empty && s2a.hours === s2b.hours && s2a.clock === s2b.clock && s2a.food === s2b.food && s2b.lost === s2a.lost
          && !!said && !!said.hook && /Bag's empty/.test(said.hook.line) && said.hook.tag === 'NO MEDS' && !!said.look, JSON.stringify({ a: s2a, b: s2b, said }));
      await fr.evaluate(CLEAN); await sleep(800);

      /* P3: on the road with nothing */
      await fr.evaluate(HURT, { meds: 0 });
      const b3 = await fr.evaluate(READ); await fr.evaluate(() => advance(240)); const a3 = await fr.evaluate(READ);
      ok('P3 ON THE ROAD, AT ZERO: four hours on the map\'s clock (' + (a3.clock - b3.clock) + ' min): ' + (b3.lost - a3.lost) + ' hit points and ' + (b3.days - a3.days) + ' wound days back, the bag ' + a3.meds,
        a3.clock - b3.clock === 240 && b3.lost === a3.lost && b3.days === a3.days && a3.meds === 0, JSON.stringify({ b3, a3 }));
      /* THE TOP BAR (rule 564(c)): a three-day history in the ledger, the counts set, the bar read as drawn */
      const BAR = async (meds) => { await fr.evaluate((m) => { const B = BohemiaBurn; B.forget(); B.clock(T.day, T.min); const s = B.get(), now = s.now; s.t0 = now - 72;
          s.ev = { meds: [[now - 60, 5], [now - 30, 4], [now - 5, 3]], tape: [[now - 20, 6]], food: [[now - 50, 3], [now - 26, 3], [now - 2, 3]] }; localStorage.setItem(B.KEY, JSON.stringify(s));
          const W = JSON.parse(localStorage.getItem('bohemia.supplies.v1') || '{}'); W.meds = m; W.tape = 30; W.food = 12; localStorage.setItem('bohemia.supplies.v1', JSON.stringify(W));
          try { window.__barPaintRead(); } catch (e) {} }, meds); await sleep(1400);
        return fr.evaluate(() => { const R = document.querySelector('#bmtb [data-tb=g]'), pane = R && R.getBoundingClientRect(), s = BohemiaBurn.get(), out = {};
          const TD = (() => { try { return window.top.document; } catch (e) { return document; } })(), ph = TD.querySelector('#bohphone.on'), pr = ph ? ph.getBoundingClientRect() : null;
          const fb = (() => { try { return window.frameElement ? window.frameElement.getBoundingClientRect() : { x: 0, y: 0 }; } catch (e) { return { x: 0, y: 0 }; } })();
          [...document.querySelectorAll('#bmtb [data-tb=g] .s.six')].forEach(e => { const k = e.dataset.f, dl = e.querySelector('i.dl'), b = e.querySelector('b'), r = dl ? dl.getBoundingClientRect() : null;
            out[k] = { n: b ? b.textContent.trim() : null, dl: dl ? dl.textContent.trim() : null, low: !!(dl && dl.classList.contains('low')), warn: e.classList.contains('warn'), pulse: dl ? getComputedStyle(dl).animationName : null,
              box: r ? { l: r.left, r: r.right, t: r.top, b: r.bottom } : null, inPane: !!(r && pane && r.top >= pane.top - 0.5 && r.bottom <= pane.bottom + 0.5 && r.left >= pane.left - 0.5 && r.right <= pane.right + 0.5),
              underPhone: !!(r && pr && !(r.right + fb.x <= pr.left || r.left + fb.x >= pr.right || r.bottom + fb.y <= pr.top || r.top + fb.y >= pr.bottom)) }; });
          const sum = k => (s.ev[k] || []).filter(e => e[0] > s.now - 72 && e[0] <= s.now).reduce((a, e) => a + e[1], 0);
          return { k: out, burn: { meds: sum('meds') / 3, tape: sum('tape') / 3, food: sum('food') / 3 }, bill: window.__BILL ? window.__BILL.daysLeft : null }; }); };
      const b5 = await BAR(5), b0 = await BAR(0), b40 = await BAR(40);
      const want = (have, per) => Math.floor(have / per + 1e-9);
      ok('B2 THE BAR\'S DAYS ARE HIS LAST THREE DAYS: meds ' + b40.k.meds.dl + ' (' + want(40, b40.burn.meds) + ' at ' + b40.burn.meds + ' a day), tape ' + b40.k.tape.dl + ' (' + want(30, b40.burn.tape) + '), food ' + b40.k.food.dl + ' (' + want(12, b40.burn.food) + ')',
        b40.k.meds.dl === want(40, b40.burn.meds) + ' DAYS' && b40.k.tape.dl === want(30, b40.burn.tape) + ' DAYS' && b40.k.food.dl === want(12, b40.burn.food) + ' DAYS' && !b40.k.meds.warn, JSON.stringify(b40.k));
      ok('B3 UNDER 3 DAYS IT GOES RED AND PULSES: 5 doses at ' + b5.burn.meds + ' a day = ' + b5.k.meds.dl + ', red ' + b5.k.meds.low + ', pulsing ' + b5.k.meds.pulse,
        b5.k.meds.dl === want(5, b5.burn.meds) + (want(5, b5.burn.meds) === 1 ? ' DAY' : ' DAYS') && want(5, b5.burn.meds) < 3 && b5.k.meds.low && b5.k.meds.warn && b5.k.meds.pulse === 'bmLowPulse', JSON.stringify(b5.k.meds));
      ok('B4 AT ZERO IT SAYS WHAT STOPS: the meds read "' + b0.k.meds.dl + '", red and pulsing', b0.k.meds.n === '0' && b0.k.meds.dl === 'NOBODY HEALS' && b0.k.meds.low && b0.k.meds.pulse === 'bmLowPulse', JSON.stringify(b0.k.meds));
      ok('B5 THE BATTERIES\' DAYS ARE THE BILL\'S NIGHTS: ' + (b40.k.batteries && b40.k.batteries.dl) + ' against the bill\'s ' + b40.bill, !!b40.k.batteries && b40.bill != null && b40.k.batteries.dl === b40.bill + (b40.bill === 1 ? ' DAY' : ' DAYS'), JSON.stringify(b40.k.batteries));
      const all = [b0, b5, b40].map(b => Object.keys(b.k).map(k => Object.assign({ k }, b.k[k])).filter(x => x.box)), lap = [];
      all.forEach(L => L.forEach((a, i) => L.slice(i + 1).forEach(c => { if (!(a.box.r <= c.box.l || c.box.r <= a.box.l || a.box.b <= c.box.t || c.box.b <= a.box.t)) lap.push(a.k + '/' + c.k); })));
      ok('B6 IN THE PANE, OVER NOTHING: every day line inside the bar\'s own pane, none on another, none under the phone (rule 542)', all.every(L => L.every(x => x.inPane && !x.underPhone)) && !lap.length, JSON.stringify({ lap, out: all.map(L => L.filter(x => !x.inPane || x.underPhone).map(x => x.k)) }));
      ok('R nothing of the camp, the condition or the bag threw', errs.length === 0, errs.join(' | '));
    } finally { await d.close(); }
  }
  console.log('\n' + pass + ' passed, ' + fail + ' failed');
  if (PLANT) {
    const want = NOPAGE ? ['N1'] : ['N1', 'P1', 'P2', 'B1'];
    const red = want.filter(k => legs[k] === false);
    console.log('PLANTED: ' + red.length + ' of ' + want.length + ' legs went red (' + red.join(', ') + ')');
    process.exit(red.length === want.length ? 0 : 1);
  }
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
