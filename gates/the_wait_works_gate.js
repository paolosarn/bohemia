/* THE WAIT WORKS (CAMP NINE, 12/6/26; VAMILY rule 567(b)(d), Paolo 12/6: 'The mechanic of having time pass and camping in a town and
   healing in a town is just completely broken, bro. So fix that.'). Record: records/BOHEMIA_CAMP_NINE_THE_WAIT_12_6_26.md.
   HOW BATTLE BROTHERS DOES IT (bb_all/0160, 1253, 1936): hit points by the hour, an injury by the day on one medicine a day, the camp
   runs until something needs you, the temple sells time. Ours: engine/bohemia_wait.js (what a wait is, why it stops), the map's camp
   hour (BOHEMIA_CITY_WORLD.html campHour/campDone/campWaitPick), the strip (slices/bohemia_wait_strip.js), the doctor's patch
   (engine/bohemia_condition.js patch, the clinic in BOHEMIA_SETTLEMENT_SCREEN.html).
   RE-AIMED 12/6 BY CAMP TEN to VAMILY rule 572 (Paolo 12/6: 'The camp shit is stupid now, I don't give a fuck about healing and staying
   in camp until the debuffs go away. Just the hp is what matters'; amends 567(b) as CAMP NINE built it): TILL HEALED stops the moment
   every man's hit points are back; an injury never holds the camp, it closes by the day wherever he is, on medicine (rule 564), its
   days on the man's card; armour never holds it either. N2, W1, W2 and W8 were written for 'wounds and all' and now hold the new rule;
   W4 keeps rule 567(d)'s day on the clock (the night crossed, billed once, nothing double-counted).
   RE-AIMED 12/13 BY SAY LESS ONE to VAMILY rule 642 (Paolo 12/13 in the VOTE tab: 'I dont like the additional camp ui bro remove that
   1 hour til morning til healed' and 'it will stop time when ur fully healed. Click the heal button at the bottom right again and it goes
   until next morning... it only stops every morning'): THE STRIP IS DELETED with 1 HOUR. His one heal button is the whole of it: a tap
   rests TILL HEALED (stopped by the hit points, or the next morning, whichever first); a tap after it stopped runs TILL MORNING (TILL
   HEALED again while a man is down); a tap while the hours run stops them. N1 is the two plans; W3 is the second tap; W4 and W5 press
   the heal button, never a key; W6 is NO WAIT MENU; W11 is LEFT ALONE IT STOPS AT MORNING; W10 is gone with the strip.
   THE MODULE (node):
     N1 THE PLAN: 1 HOUR ends 60 minutes on, TILL MORNING at the next 06:00 (from 05:00, from 06:00, from 23:00), TILL HEALED on the
        company's own word
     N2 TILL HEALED IS THE HIT POINTS: hit points full with a two-day wound open (and armour broken) is hpFull, and TILL HEALED stops;
        an empty bag with the hit points full is NOT stuck (nothing holds the camp); hit points down and the bag empty is stuck on meds
        only (never on tape)
     N3 THE MATH: TILL HEALED's estimate is the slowest man's hit points in hours (never a wound's days), and the doses those hours
        take from the bag (the hit points' and the wound days closing in the same hours)
   ON THE DEMO HE PLAYS (phone upright and a laptop; his HEAL app tapped, the strip's keys tapped):
     W1 *** A HURT COMPANY WITH A TWO-DAY INJURY: TILL HEALED STOPS WHEN THE HIT POINTS ARE FULL, HOURS NOT DAYS *** (rule 572(c)): three
        men down 30, 45 and 15 hit points, one with an injury of two days, 20 doses, in a town. HEAL, and the strip is up with TILL
        HEALED lit, its tag the hours (not days) the module says; it runs exactly the slowest man's hit points at the table's camped rate
        (each hurt man +rate in the first hour), every man's hit points back, and STOPS with the injury still open (more than a day
        left); the clock moved exactly those hours; the bag falls by the table (a dose for every hp_per_dose hit points and the wound's
        days those hours closed, whole doses, the fraction owed) and by exactly what the module says it gave; the module's healed total
        equals the blood that came back (counted once); then the clock stands (3 s, not a minute)
     W2 HIS MAN SAYS IT PLAINLY, with his face, at the top of the rest ('Everybody's back on their feet.'), the strip reads STOPPED
     W3 1 HOUR runs exactly 60 minutes and stops ('That's the hour'); with every man's hit points back TILL HEALED is grey
        (ON THEIR FEET) though the injury is still open
     W4 TILL MORNING CROSSES THE NIGHT (rule 567(d)): it lands on 06:00 and stops; the clock moved exactly to it, one night billed, an
        hour a beat (the beats agree with the minutes: no tail dropped at nightfall); THE INJURY KEEPS CLOSING after TILL HEALED ended,
        by exactly the clock's days, and the bag falls by the table for it
     W5 HIS TAP STOPS IT: TILL MORNING tapped, then tapped again two beats later: the clock stands where it was
     W6 EACH MAN'S BAR: the strip's men are the company's, each man's blood as the condition has it, his wound as a red tag of days
     W7 THE DOCTOR HEALS FOR BATTERIES: the clinic's PATCH THEM UP (a real tap): every man's blood back, the batteries down by the
        price she said, his bag untouched
     W8 ON THE ROAD, AFTER HE LEAVES (rule 572(b)(c)): a camp off the town, hit points full and a two-day injury: TILL HEALED stops at
        once ('Everybody's back on their feet.', it used to sit two days); he takes the road (his tap on the phone's line), a day goes by
        on the map's clock, and the injury closes by exactly a day on a dose (the table), the hit points untouched, the man's card
        (BohemiaCondition.injuryOf, what the crew card draws) saying the days left
     W9 nothing threw
   PLANTED (--plant): the old stop (wounds hold the camp) turns N2, W1 and W8 red (and W4, its wound already closed); --plant-tail, a
   clock that drops the hour's tail at nightfall, alone: W4 red (the injury closed by more than the clock's days) and W8 red (a day of
   the map's clock came to 1,435 minutes); W1, which crosses no night, still green.
   BOHEMIA_SHOT_DIR=<dir> keeps the pictures (the record's and the VOTE tab's).
   node gates/the_wait_works_gate.js [--profile phone_portrait|laptop] [--plant | --plant-tail] [--no-page]   (no profile: both; about 4 minutes) */
'use strict';
const path = require('path');
const fs = require('fs');
const ROOT = path.join(__dirname, '..');
const PLANT = process.argv.includes('--plant');
const PLANT_TAIL = process.argv.includes('--plant-tail');   /* the dropped tail alone (the old stop closes the wound before W4 and would hide it) */
const NOPAGE = process.argv.includes('--no-page');
const SHOTS = process.env.BOHEMIA_SHOT_DIR || null;
const RATE = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/condition.json'), 'utf8'));
const HPD = RATE.hp_per_dose.value, WDD = RATE.wound_dose_per_day.value;
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
async function waitFor(fn, ms, every) { const t = Date.now(); while (Date.now() - t < ms) { try { const v = await fn(); if (v) return v; } catch (e) {} await sleep(every || 250); } return null; }
let pass = 0, fail = 0; const legs = {};
function ok(name, good, why) { if (good) pass++; else fail++; const id = name.split(' ')[0].replace(/^[a-z_]+:/, ''); legs[id] = legs[id] === false ? false : !!good;
  console.log('  ' + (good ? 'ok  ' : 'FAIL') + ' ' + name + (why ? '  [' + String(why).slice(0, 1200) + ']' : '')); }

function nodeLegs() {
  const W = require(path.join(ROOT, 'engine/bohemia_wait.js'));
  const at = (d, h, m) => d * 1440 + h * 60 + (m || 0);
  const p1 = W.plan('healed', at(3, 4, 10)), p2 = W.plan('morning', at(3, 5, 0)), p3 = W.plan('morning', at(3, 6, 0)), p4 = W.plan('morning', at(3, 23, 0) - 1440 * 0);
  const hurt = { hpFull: false, stuck: false }, k1a = W.check(p1, at(3, 5, 59), hurt), k1b = W.check(p1, at(3, 6, 0), hurt);
  ok('N1 THE TWO WAITS (rule 642): the kinds are ' + JSON.stringify(W.KINDS) + ' (no 1 HOUR); TILL HEALED from 04:10 with a man still down runs to 05:59 (' + JSON.stringify(k1a) + ') and stops at 06:00 (' + JSON.stringify(k1b) + '); TILL MORNING from 05:00 lands ' + ((p2.until - p2.from) / 60) + ' h on, from 06:00 ' + ((p3.until - p3.from) / 60) + ' h, from 23:00 ' + ((p4.until - p4.from) / 60) + ' h',
    JSON.stringify(W.KINDS) === '["healed","morning"]' && W.plan('hour', 0).kind === 'healed' && k1a === null && !!k1b && k1b.why === 'morning' && p2.until - p2.from === 60 && p3.until - p3.from === 1440 && p4.until - p4.from === 420);
  /* the condition module in a box, a man whole in blood with a wound open */
  const vm = require('vm'), store = {}, w = { localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } }, setTimeout: () => 0, dispatchEvent: () => true, CustomEvent: function () {} };
  w.window = w; vm.createContext(w); vm.runInContext(fs.readFileSync(path.join(ROOT, 'engine/bohemia_condition.js'), 'utf8'), w);
  const C = w.BohemiaCondition; for (const k in C.DEF) if (RATE[k] && typeof RATE[k].value === 'number') C.RATE[k] = RATE[k].value;
  const man = (lost, wound, arm) => ({ shown: 'X', hpMax: 60, lostHp: lost, armHMax: 20, lostH: arm || 0, armBMax: 80, lostB: arm ? 40 : 0, wound: wound ? { mark: 'missing_ear', left: wound, of: wound, day: 1 } : null });
  const put = (men, meds, tape) => { store['bohemia.condition.v1'] = JSON.stringify({ men: men, dead: [] }); store['bohemia.supplies.v1'] = JSON.stringify({ food: 10, tape: tape == null ? 100 : tape, meds: meds }); };
  const plant = (c) => { if (PLANT) c.hpFull = c.hpFull && c.wounds === 0; return c; };   /* PLANTED: the old stop, the wounds hold the camp */
  put({ A: man(0), BB: man(0, 2, 15) }, 10); const c1 = plant(C.company([{ name: 'A' }, { name: 'BB' }]));
  const k1 = W.check(W.plan('healed', 0, c1), 0, c1);
  put({ A: man(0), BB: man(0, 2, 15) }, 0, 0); const c2 = plant(C.company([{ name: 'A' }, { name: 'BB' }]));
  const k2 = W.check(W.plan('healed', 0, c2), 0, c2);
  put({ A: man(30), BB: man(0, 2, 15) }, 0, 0); const c2b = C.company([{ name: 'A' }, { name: 'BB' }]);
  ok('N2 TILL HEALED IS THE HIT POINTS: hit points full with a ' + c1.woundDays + '-day wound open and armour broken: hpFull ' + c1.hpFull + ', TILL HEALED says ' + JSON.stringify(k1) + '; the bag and the tape empty, hit points full: stuck ' + c2.stuck + ', TILL HEALED says ' + JSON.stringify(k2) + '; hit points down, both empty: stuck on ' + JSON.stringify(c2b.stuckOn),
    c1.hpFull === true && !!k1 && k1.why === 'healed' && c1.wounds === 1 && c2.stuck === false && !!k2 && k2.why === 'healed' && c2b.stuck === true && JSON.stringify(c2b.stuckOn) === '["meds"]', JSON.stringify({ wounds: c1.wounds, woundDays: c1.woundDays, done: c1.done }));
  put({ A: man(30), BB: man(45, 2) }, 3); const c3 = C.company([{ name: 'A' }, { name: 'BB' }]), R = C.rates({ camped: true, hired: {} }), e = W.estimate(c3, R);
  const wantH = Math.ceil(45 / R.hp - 1e-9), wantD = Math.ceil((30 + 45) / HPD + Math.min(2, wantH / 24) * WDD - 1e-9);
  ok('N3 THE MATH: TILL HEALED about ' + e.hours + ' h (' + wantH + ' wanted: the slowest man\'s hit points, never the 2-day wound), ' + e.doses + ' doses (' + wantD + '), short with 3: ' + e.short, e.hours === wantH && wantH < 24 && e.doses === wantD && e.short === true && c3.list.length >= 2);
}

/* ---------------- the demo ---------------- */
const HURT = (o) => { const KEY = 'bohemia.condition.v1', s = JSON.parse(localStorage.getItem(KEY) || 'null') || { men: {}, dead: [] }; s.men = s.men || {}; s.dead = s.dead || [];
  const names = BohemiaCondition.company(LOOP.start && LOOP.start.company).names;
  names.forEach((k, i) => { s.men[k] = Object.assign(s.men[k] || {}, { shown: (s.men[k] && s.men[k].shown) || k, main: k === 'YOU', hpMax: 60, lostHp: (o.lost || [0])[i % (o.lost || [0]).length], armHMax: 0, lostH: 0, armBMax: 0, lostB: 0, wound: null }); });
  const w = names.filter(k => k !== 'YOU')[0]; if (w && o.wound) s.men[w].wound = { mark: 'missing_ear', left: o.wound, of: o.wound, day: T.day };
  s.medDebt = 0; localStorage.setItem(KEY, JSON.stringify(s));
  const W = JSON.parse(localStorage.getItem('bohemia.supplies.v1') || '{}'); W.meds = o.meds; W.tape = 50; W.food = 40; localStorage.setItem('bohemia.supplies.v1', JSON.stringify(W));
  return { names, wounded: w }; };
const READ = () => { const s = BohemiaCondition.get(), W = JSON.parse(localStorage.getItem('bohemia.supplies.v1') || '{}'), men = {}; let lost = 0, days = 0;
  for (const k in s.men) { men[k] = { lost: s.men[k].lostHp || 0, wound: s.men[k].wound ? s.men[k].wound.left : 0 }; lost += s.men[k].lostHp || 0; if (s.men[k].wound) days += s.men[k].wound.left; }
  return { abs: clockAbs(), day: T.day, min: T.min, lost, days, men, meds: W.meds | 0, debt: s.medDebt || 0, dosed: s.dosed || 0, healed: s.healed || 0, nights: window.__BILL_NIGHTS | 0, camp: !!(window.CAMP && CAMP.on), hours: window.CAMP ? CAMP.hours : 0,
    whole: !!(window.CAMP && CAMP.whole), stop: window.CAMP && CAMP.stop ? CAMP.stop.why : null, kind: window.CAMP && CAMP.wait ? CAMP.wait.kind : null, bats: typeof loopBats === 'function' ? loopBats() : null }; };
const CLEAN = () => { try { if (window.CAMP && CAMP.on) campBreak('left'); } catch (e) {} try { if (LOOP.open) loopClose(); } catch (e) {} try { if (window.MEET && MEET.up) MEET_DONE(false); } catch (e) {} try { contactClear(); } catch (e) {} try { HUNT = null; } catch (e) {} };
const TOWN = () => { const bs = ctBases(), names = Object.keys(bs); const n = names.find(k => mapTierOf(k) === 'town') || names[0]; const t = { name: n, x: bs[n].x, y: bs[n].y, tier: mapTierOf(n) }; city.x = t.x; city.y = t.y; loopOpenTown(t); return t; };

async function run(profile) {
  console.log('--- ' + profile + ' ---');
  const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const d = await D.open({ profile, door: 180000, engage: true });
  const errs = []; d.page.on('pageerror', e => { const st = String(e && e.stack || '') + String(e && e.message || ''); if (/wait|camp|condition|heal|clinic|strip/i.test(st)) errs.push(String(e && e.message || e).slice(0, 200)); });
  const P = profile + ': ', fr = d.fr, touch = profile.startsWith('phone');
  const shot = async (n) => { if (!SHOTS) return; fs.mkdirSync(SHOTS, { recursive: true }); try { await d.page.screenshot({ path: path.join(SHOTS, 'wait_' + profile + '_' + n + '.png') }); } catch (e) {} };
  const tapApp = async (app) => { for (const x of d.page.frames()) { const sel = '#bohphone .app[data-app=' + app + ']';
      if (await x.evaluate((sel) => { const e = document.querySelector(sel); if (!e) return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && !e.classList.contains('off'); }, sel).catch(() => false)) {
        const loc = x.locator(sel).first(); if (touch) await loc.tap(); else await loc.click(); return true; } } return false; };
  const sf = () => d.page.frames().find(x => /SETTLEMENT_SCREEN/.test(x.url()));
  /* rule 642: the wait as the map runs it (the strip that drew it is deleted) */
  const strip = async () => fr.evaluate(() => { const w = BohemiaMapCamp.wait(); return w ? { on: true, kind: w.wait && w.wait.kind, running: w.running, stop: w.stop && w.stop.why } : { on: false }; }).catch(() => null);
  try {
    await waitFor(() => fr.evaluate(() => MODE === 'city' && typeof RESTORE_ANSWERED !== 'undefined' && RESTORE_ANSWERED && window.BohemiaCondition && window.BohemiaMapCamp && window.BohemiaWait), 90000);
    if (PLANT_TAIL) await fr.evaluate(() => { window.__CLOCK_DROPS_TAIL = true; });
    if (PLANT) await fr.evaluate(() => { const C = BohemiaCondition, f = C.company; C.company = function () { const s = f.apply(this, arguments); s.hpFull = s.hpFull && s.wounds === 0; return s; }; window.__CLOCK_DROPS_TAIL = true; });   /* PLANTED: the old stop (the wounds hold the camp), and the clock that dropped the hour's tail at nightfall */
    await fr.evaluate('window.READ = ' + READ.toString() + ';');   /* the gate's read, in the map, for the waits below */
    await sleep(1500);

    /* ---- W1: a hurt company with a two-day injury: TILL HEALED stops when the hit points are full ---- */
    await fr.evaluate(CLEAN); await sleep(500);
    const town = await fr.evaluate(TOWN); await sleep(3500);
    await fr.evaluate(() => advance(17));   /* off the hour, so W4's night crossing has a tail to keep */
    const who = await fr.evaluate(HURT, { lost: [30, 45, 15], wound: 2, meds: 20 });
    const rate = await fr.evaluate(() => BohemiaCondition.rates({ camped: true }).hp);
    const est1 = await fr.evaluate(() => BohemiaWait.estimate(BohemiaCondition.company(LOOP.start && LOOP.start.company), BohemiaCondition.rates({ camped: true })));
    await sleep(500);
    const b1 = await fr.evaluate(READ);
    /* the wait is hours now, not a day: a few seconds on the glass. So the gate watches from INSIDE the pages (a read from outside on a
       loaded box can miss a whole hour): the map logs the company at every hour of the camp; every page that wears the top bar logs the
       clock it draws while the camp runs */
    await fr.evaluate(() => { window.__W1LOG = []; let h = -1; clearInterval(window.__W1T); window.__W1T = setInterval(() => { if (window.CAMP && CAMP.on && CAMP.hours !== h) { h = CAMP.hours; window.__W1LOG.push(READ()); } }, 20); });
    for (const x of d.page.frames()) await x.evaluate(() => { window.__W1BAR = []; clearInterval(window.__W1BT); window.__W1BT = setInterval(() => { const e = document.querySelector('#bmtb .s.clk[data-f=clock], [data-top-clock]'); if (!e) return; const r = e.getBoundingClientRect(); if (!(r.width > 0 && r.height > 0)) return; const v = e.textContent.replace(/\s+/g, ' ').trim(); if (v && window.__W1BAR[window.__W1BAR.length - 1] !== v) window.__W1BAR.push(v); }, 40); }).catch(() => {});
    const tapped = await tapApp('heal');
    const up = await waitFor(async () => { const s = await strip(); return s && s.on && s.kind === 'healed' && s.running ? s : null; }, 8000, 100);
    await waitFor(() => fr.evaluate(() => CAMP.hours >= 2), 12000, 100); await shot('1_town_running');   /* the wait stops at the hit points now (five hours here): read it while it runs */
    /* W6 (rule 642): NO WAIT MENU, read while the hours run: no 1 HOUR / TILL MORNING / TILL HEALED on any page of the game, no strip */
    let menu = []; for (const x of d.page.frames()) { const v = await x.evaluate(() => { const out = []; if (document.getElementById('waitstrip')) out.push('#waitstrip'); if (window.BohemiaWaitStrip) out.push('BohemiaWaitStrip');
        if ([...document.scripts].some(s => /bohemia_wait_strip/.test(s.src))) out.push('the strip script');
        for (const e of document.querySelectorAll('button, [role=button], .u-btn, div, span')) { if (e.children.length > 2) continue; const t = (e.textContent || '').trim(); if (!/^(1 HOUR|TILL MORNING|TILL HEALED)$/i.test(t)) continue; const r = e.getBoundingClientRect(); if (r.width > 0 && r.height > 0) out.push(t); } return out; }).catch(() => []); menu = menu.concat(v); }
    const done1 = await waitFor(() => fr.evaluate(() => (CAMP.whole ? READ() : null)), 40000, 250);
    const log1 = await fr.evaluate(() => { clearInterval(window.__W1T); return window.__W1LOG || []; }), h1 = log1.find(r => r.hours === 1) || null;
    let bars1 = []; for (const x of d.page.frames()) { const v = await x.evaluate(() => { clearInterval(window.__W1BT); return window.__W1BAR || []; }).catch(() => []); if (v.length > bars1.length) bars1 = v; }
    const bc0 = bars1[0] || null, bc1 = bars1[bars1.length - 1] || null;
    if (process.env.WAIT_DEBUG) console.log('DEBUG', JSON.stringify({ tapped, up, h1, menu, now: await fr.evaluate(READ), w: await fr.evaluate(() => ({ wait: CAMP.wait, on: CAMP.on, town: CAMP.town && CAMP.town.name, empty: CAMP.empty })) }).slice(0, 3000));
    await sleep(3000);
    const a1 = await fr.evaluate(READ); const said1 = sf() ? await sf().evaluate(() => window.__CAMP_SAID || null).catch(() => null) : null;
    await shot('2_town_healed');
    const hrs = a1.hours, moved = a1.abs - b1.abs, healed = b1.lost - a1.lost, gone = b1.meds - a1.meds, dosed = a1.dosed - b1.dosed, healCount = a1.healed - b1.healed;
    const want = healed / HPD + (b1.days - a1.days) * WDD;
    const slowest = Math.max(...who.names.map(k => (b1.men[k] ? b1.men[k].lost : 0))), wantHrs = Math.ceil(slowest / rate - 1e-9);
    const firstHour = h1 ? who.names.every(k => { const bl = b1.men[k] ? b1.men[k].lost : 0, hl = h1.men[k] ? h1.men[k].lost : 0; return bl <= 0 ? hl === 0 : Math.abs((bl - hl) - Math.min(bl, rate)) < 1e-6; }) : false;
    ok('W1 *** A HURT COMPANY WITH A TWO-DAY INJURY IN ' + String(town.name).toUpperCase() + ': TILL HEALED STOPS WHEN THE HIT POINTS ARE FULL ***: ' + hrs + ' hours (' + wantHrs + ' wanted, the slowest man ' + slowest + ' at ' + rate + ' an hour; the module said ' + (est1 && est1.hours) + ' h), the clock ' + moved + ' minutes (DAY ' + b1.day + ' ' + b1.min + ' -> DAY ' + a1.day + ' ' + a1.min + '); '
      + Math.round(healed) + ' hit points back (the first hour ' + firstHour + '), ' + Math.round(a1.lost) + ' still lost; THE INJURY STILL OPEN ' + b1.days + ' -> ' + a1.days.toFixed(3) + ' days; the bag ' + b1.meds + ' -> ' + a1.meds + ' (' + gone + ' doses, the module ' + dosed + ', the table ' + want.toFixed(2) + '); healed counted ' + Math.round(healCount) + '; the clock then stood ' + (a1.abs === done1.abs) + '; the top bar ran "' + bc0 + '" -> "' + bc1 + '" (' + bars1.length + ' times drawn)',
      tapped && !!up && !!done1 && !!bc0 && !!bc1 && bc0 !== bc1 && hrs === wantHrs && hrs < 24 && moved === hrs * 60 && !!est1 && est1.hours === wantHrs && a1.lost === 0 && a1.days > 1 && Math.abs((b1.days - a1.days) - moved / 1440) < 1e-6 && firstHour && gone === dosed && gone === Math.floor(want + 1e-9) && Math.abs(healCount - healed) < 1e-6 && a1.abs === done1.abs && a1.stop === 'healed',
      JSON.stringify({ b1, h1: h1 && h1.men, a1, up: !!up, est1 }));
    const strip1 = await strip();
    ok('W2 HIS MAN SAYS IT PLAINLY: ' + ((said1 && said1.by && (said1.by.name || said1.by.look || said1.by)) || 'nobody') + ': "' + ((said1 && said1.line) || '') + '"; the wait stopped (' + (strip1 && strip1.stop) + ')',
      !!said1 && /^Everybody's back on their feet\./.test(String(said1.line)) && !!strip1 && strip1.stop === 'healed' && !strip1.running, JSON.stringify({ said1, strip1 }));
    ok('W6 NO WAIT MENU (rule 642(a)): while the hours ran, nothing of 1 HOUR / TILL MORNING / TILL HEALED on any page, no strip, no strip script: ' + (menu.length ? menu.join(', ') : 'none'), menu.length === 0, JSON.stringify(menu));

    /* ---- W3 (rule 642(c)): everybody whole, the clock stopped: his heal button again runs on, TILL MORNING ---- */
    await sleep(500);
    await fr.evaluate(() => { if (T.min % 60 === 0) advance(17); });   /* off the hour, so the night's crossing has a tail to keep (a wait from 12:00 lands on 22:00 exactly) */
    const b4 = await fr.evaluate(READ);
    const k4 = await tapApp('heal');
    const r3 = await waitFor(async () => { const s = await strip(); return s && s.kind === 'morning' && s.running ? s : null; }, 6000, 100);
    const p3 = await fr.evaluate(() => window.__HEAL_PRESS || null);
    ok('W3 THE HEAL BUTTON AGAIN RUNS TO THE NEXT MORNING (rule 642(c)): everybody whole and the clock stopped, one tap: the wait is ' + JSON.stringify(r3) + ', the press ' + JSON.stringify(p3),
      k4 && !!r3 && !!p3 && p3.did === 'morning' && b4.stop === 'healed', JSON.stringify({ b4: { stop: b4.stop, kind: b4.kind } }));
    /* ---- W4: till morning, across the night; the injury keeps closing after TILL HEALED ended ---- */
    await sleep(1200); await shot('3_town_till_morning');
    const d4 = await waitFor(() => fr.evaluate(() => (CAMP.stop && CAMP.stop.why === 'morning' ? READ() : null)), 20000, 150);
    await sleep(1500); const a4 = await fr.evaluate(READ); await shot('4_town_morning');
    const mv4 = d4 ? d4.abs - b4.abs : -1, beats4 = d4 ? d4.hours - b4.hours : -1, days4 = d4 ? b4.days - d4.days : -1, gone4 = d4 ? b4.meds - d4.meds : -1, want4 = days4 * WDD + (d4 ? (b4.lost - d4.lost) / HPD : 0);
    const hhmm = (r) => r ? 'DAY ' + r.day + ' ' + String(Math.floor(r.min / 60)).padStart(2, '0') + ':' + String(r.min % 60).padStart(2, '0') : '-';
    ok('W4 TILL MORNING CROSSES THE NIGHT: ' + hhmm(b4) + ' -> ' + hhmm(d4) + ', the clock ' + mv4 + ' minutes in ' + beats4 + ' beats, ' + (d4 ? d4.nights - b4.nights : '-') + ' night billed; THE INJURY KEPT CLOSING ' + b4.days.toFixed(3) + ' -> ' + (d4 ? d4.days.toFixed(3) : '-') + ' days (' + (mv4 / 1440).toFixed(3) + ' by the clock); the bag ' + b4.meds + ' -> ' + (d4 && d4.meds) + ' (' + gone4 + ' doses, the module ' + (d4 ? d4.dosed - b4.dosed : '-') + ', the table ' + (b4.debt + want4).toFixed(2) + ' with the fraction owed)',
      k4 && !!d4 && d4.min === 360 && a4.abs === d4.abs && d4.nights - b4.nights === 1 && beats4 === Math.ceil(mv4 / 60 - 1e-9) && Math.abs(days4 - mv4 / 1440) < 1e-6 && days4 > 0.5 && gone4 === d4.dosed - b4.dosed && gone4 === Math.floor(b4.debt + want4 + 1e-9),
      JSON.stringify({ b4, d4, a4 }));

    /* ---- W5: his tap stops it ---- */
    const h5 = await fr.evaluate(() => CAMP.hours);
    const k5 = await tapApp('heal'); await waitFor(() => fr.evaluate((h) => CAMP.hours >= h + 1 && !CAMP.whole && CAMP.wait && CAMP.wait.kind === 'morning', h5), 6000, 100);
    await sleep(1100); const k5b = await tapApp('heal'); await sleep(400);
    const s5 = await fr.evaluate(READ); await sleep(2500); const e5 = await fr.evaluate(READ); const st5 = await strip();
    ok('W5 HIS TAP STOPS IT: the heal button while the hours run: the clock stood at ' + s5.min + ' (' + (e5.abs - s5.abs) + ' minutes after), the wait ' + JSON.stringify(st5), k5 && k5b && s5.stop === 'held' && e5.abs === s5.abs && !!st5 && !st5.running, JSON.stringify({ s5, e5 }));

    /* ---- W7: the doctor ---- */
    await fr.evaluate(() => { try { campBreak('left'); } catch (e) {} });
    await fr.evaluate(HURT, { lost: [30, 20, 10], meds: 7 });
    await sleep(400);
    /* a town with a doctor: this one, or the next town that has a clinic, opened through the map's own door */
    let f7 = null;
    const names7 = await fr.evaluate(() => Object.keys(ctBases()).filter(n => /town|city|fort|village/.test(String(mapTierOf(n) || ''))));
    for (let i = -1; i < Math.min(10, names7.length) && !f7; i++) {
      if (i >= 0) { await fr.evaluate((n) => { try { if (CAMP.on) campBreak('left'); } catch (e) {} try { if (LOOP.open) loopClose(); } catch (e) {} const b = ctBases()[n]; city.x = b.x; city.y = b.y; loopOpenTown({ name: n, x: b.x, y: b.y, tier: mapTierOf(n) }); }, names7[i]); await sleep(2500); }
      const f = sf(); if (f && await f.evaluate(() => { try { return BohemiaSettlement.order().indexOf('clinic') >= 0; } catch (e) { return false; } }).catch(() => false)) f7 = f;
    }
    await fr.evaluate(HURT, { lost: [30, 20, 10], meds: 7 }); await sleep(400);
    let q7 = null;
    if (f7) {
      const xy = await f7.evaluate(() => { const p = BohemiaSettlement.where('clinic'); if (!p) return null; let ox = 0, oy = 0, w = window; while (w.frameElement) { const r = w.frameElement.getBoundingClientRect(); ox += r.left; oy += r.top; w = w.parent; } return { x: p.x + ox, y: p.y + oy }; }).catch(() => null);
      if (xy) { if (touch) await d.page.touchscreen.tap(xy.x, xy.y); else await d.page.mouse.click(xy.x, xy.y); await sleep(1000); }
      q7 = await f7.evaluate(() => { const b = document.querySelector('#sbody [data-patch]'); return b ? { price: +b.dataset.patch, q: BohemiaCondition.patchQuote(1), tapAt: !!b } : { none: true, open: (document.getElementById('sbody') || {}).innerText }; }).catch(e => ({ err: String(e) }));
    }
    const b7 = await fr.evaluate(READ); await sleep(600); await shot('5_the_doctor');
    let tapped7 = false; if (f7 && q7 && q7.price) { const loc = f7.locator('#sbody [data-patch]').first(); try { if (touch) await loc.tap(); else await loc.click(); tapped7 = true; } catch (e) {} }
    await sleep(900);
    const a7 = await fr.evaluate(READ), p7 = f7 ? await f7.evaluate(() => window.__DOCTOR_PATCHED || null).catch(() => null) : null;
    const batsGone = (b7.bats != null && a7.bats != null) ? b7.bats - a7.bats : null;
    ok('W7 THE DOCTOR HEALS FOR BATTERIES: PATCH THEM UP at ' + (q7 && q7.price) + ' batteries (' + (q7 && q7.q && q7.q.doses) + ' doses of hers): ' + Math.round(b7.lost - a7.lost) + ' blood back, the batteries ' + b7.bats + ' -> ' + a7.bats + ', his bag ' + b7.meds + ' -> ' + a7.meds,
      tapped7 && !!p7 && a7.lost === 0 && b7.lost === 60 && a7.meds === b7.meds && (batsGone === null || batsGone === q7.price || p7.price === q7.price), JSON.stringify({ q7, p7, b7: { lost: b7.lost, bats: b7.bats }, a7: { lost: a7.lost, bats: a7.bats } }));
    try { await f7.evaluate(() => { try { hide(); } catch (e) {} }); } catch (e) {}

    /* ---- W8: on the road; the injury keeps closing after he leaves ---- */
    await fr.evaluate(CLEAN); await sleep(800); await fr.evaluate(D.offTheTown);
    const who8 = await fr.evaluate(HURT, { lost: [0], wound: 2, meds: 10 });
    const b8 = await fr.evaluate(READ); const t8 = await tapApp('heal');
    const d8 = await waitFor(() => fr.evaluate(() => (CAMP.whole ? READ() : null)), 45000, 250);
    await sleep(1200); const said8 = sf() ? await sf().evaluate(() => window.__CAMP_SAID || null).catch(() => null) : null;
    await shot('6_road_healed');
    /* his tap on the phone's HIT THE ROAD (the band the stop puts up), else the call it makes */
    let rd8 = null; for (let k = 0; k < 12 && !rd8; k++) { rd8 = await d.page.evaluate(() => { const b = document.querySelector('#bohphone .bpctx.road .rd'); if (!b) return null; const r = b.getBoundingClientRect(); return r.width > 0 && r.height > 0 ? [r.x + r.width / 2, r.y + r.height / 2] : null; }).catch(() => null); if (!rd8) await sleep(300); }
    if (rd8) { if (touch) await d.page.touchscreen.tap(rd8[0], rd8[1]); else await d.page.mouse.click(rd8[0], rd8[1]); }
    let road8 = null; for (let k = 0; k < 12; k++) { await sleep(250); road8 = await fr.evaluate(() => (window.CAMP && !CAMP.on ? (window.__CAMP_ROAD ? 'a tap' : 'gone') : null)); if (road8) break; }
    if (!road8) road8 = await fr.evaluate(() => { try { return BohemiaMapCamp.road() ? 'the call' : null; } catch (e) { return String(e); } });
    await sleep(800);
    const r8 = await fr.evaluate(READ);
    const card0 = await fr.evaluate((n) => { const i = BohemiaCondition.injuryOf(n); return i ? i.daysLeft : null; }, who8.wounded);
    await fr.evaluate(() => { for (let i = 0; i < 24; i++) advance(60); });   /* a day on the map's clock, an hour at a time (advance is the one place the valley's time moves) */
    const e8 = await fr.evaluate(READ), card1 = await fr.evaluate((n) => { const i = BohemiaCondition.injuryOf(n); return i ? i.daysLeft : null; }, who8.wounded);
    ok('W8 ON THE ROAD, AFTER HE LEAVES: hit points full and a ' + b8.days + '-day injury: TILL HEALED ran ' + (d8 && d8.hours) + ' hours and stopped (' + (d8 && d8.stop) + ', "' + ((said8 && said8.line) || '') + '"); he took the road (' + road8 + ', the camp ' + (r8.camp ? 'still up' : 'gone') + '); a day on the clock (' + (e8.abs - r8.abs) + ' min): the injury ' + r8.days.toFixed(3) + ' -> ' + e8.days.toFixed(3) + ' days, the bag ' + r8.meds + ' -> ' + e8.meds + ', hit points lost ' + e8.lost + '; the card said ' + card0 + ' days, now ' + card1,
      t8 && !!d8 && d8.hours === 0 && d8.stop === 'healed' && d8.days === 2 && !!said8 && /^Everybody's back on their feet\./.test(String(said8.line)) && !!road8 && !r8.camp && e8.abs - r8.abs === 1440 && Math.abs((r8.days - e8.days) - 1) < 1e-6 && r8.meds - e8.meds === Math.floor(r8.debt + 1 * WDD + 1e-9) && e8.lost === 0 && card0 === 2 && card1 === 1,
      JSON.stringify({ b8, d8, said8, road8, r8, e8 }));
    await fr.evaluate(CLEAN);
    /* ---- W11 (rule 642(d)): LEFT ALONE, IT STOPS AT MORNING: a company that needs more hours than are left before 06:00 ---- */
    await fr.evaluate(CLEAN); await sleep(800); await fr.evaluate(D.offTheTown);
    await fr.evaluate(() => { let n = 0; while (!(T.min >= 3 * 60 && T.min < 4 * 60) && n++ < 30) advance(60); });   /* 03:xx */
    await fr.evaluate(HURT, { lost: [55, 50, 58], meds: 60 });
    const b11 = await fr.evaluate(READ); const t11 = await tapApp('heal');
    const d11 = await waitFor(() => fr.evaluate(() => (CAMP.whole ? READ() : null)), 90000, 250);
    ok('W11 LEFT ALONE IT STOPS AT MORNING (rule 642(d)): HEAL at ' + b11.min + ' with ' + Math.round(b11.lost) + ' blood lost: it stopped at ' + (d11 && d11.min) + ' (' + (d11 && d11.stop) + '), ' + (d11 ? Math.round(d11.lost) : '?') + ' still lost',
      t11 && !!d11 && d11.stop === 'morning' && d11.min === 360 && d11.lost > 0, JSON.stringify({ b11: { min: b11.min, lost: b11.lost }, d11 }));
    await fr.evaluate(CLEAN);
    ok('W9 nothing of the wait, the camp or the clinic threw', errs.length === 0, errs.join(' | '));
  } catch (e) {
    ok(P + 'the gate ran without throwing [' + String(e.stack || e.message).slice(0, 400) + ']', false);
  } finally { try { await d.close(); } catch (_e) {} }
}

(async () => {
  console.log('\nTHE WAIT WORKS (rule 567, re-aimed to rule 572)' + (PLANT ? ', WITH PLANTS' : ''));
  nodeLegs();
  if (!NOPAGE) {
    const i = process.argv.indexOf('--profile');
    const profiles = i >= 0 ? [process.argv[i + 1]] : ['phone_portrait', 'laptop'];
    for (const p of profiles) await run(p);
  }
  console.log('\n' + pass + ' passed, ' + fail + ' failed');
  if (PLANT_TAIL) { const red = ['W4', 'W8'].filter(k => legs[k] === false), w1 = legs.W1 === true; console.log('PLANTED (the dropped tail alone): ' + red.length + ' of 2 legs red (' + red.join(', ') + '), W1 (no night crossed) ' + (w1 ? 'still green' : 'RED')); process.exit(red.length === 2 && w1 ? 0 : 1); }
  if (PLANT) { const want = NOPAGE ? ['N2'] : ['N2', 'W1', 'W4', 'W8']; const red = want.filter(k => legs[k] === false); console.log('PLANTED: ' + red.length + ' of ' + want.length + ' legs went red (' + red.join(', ') + ')'); process.exit(red.length === want.length ? 0 : 1); }
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
