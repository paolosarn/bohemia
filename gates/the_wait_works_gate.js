/* THE WAIT WORKS (CAMP NINE, 12/6/26; VAMILY rule 567(b)(d), Paolo 12/6: 'The mechanic of having time pass and camping in a town and
   healing in a town is just completely broken, bro. So fix that.'). Record: records/BOHEMIA_CAMP_NINE_THE_WAIT_12_6_26.md.
   HOW BATTLE BROTHERS DOES IT (bb_all/0160, 1253, 1936): hit points by the hour, an injury by the day on one medicine a day, the camp
   runs until something needs you, the temple sells time. Ours: engine/bohemia_wait.js (what a wait is, why it stops), the map's camp
   hour (BOHEMIA_CITY_WORLD.html campHour/campDone/campWaitPick), the strip (slices/bohemia_wait_strip.js), the doctor's patch
   (engine/bohemia_condition.js patch, the clinic in BOHEMIA_SETTLEMENT_SCREEN.html).
   THE MODULE (node):
     N1 THE PLAN: 1 HOUR ends 60 minutes on, TILL MORNING at the next 06:00 (from 05:00, from 06:00, from 23:00), TILL HEALED on the
        company's own word
     N2 HEALED IS WOUNDS AND ALL: blood and armour full with a wound open is done but NOT healed, and TILL HEALED does not stop; an open
        wound with an empty bag is stuck on meds
     N3 THE MATH: TILL HEALED's estimate is the slowest man's hours and the doses the table says
   ON THE DEMO HE PLAYS (phone upright and a laptop; his HEAL app tapped, the strip's keys tapped):
     W1 *** A HURT COMPANY IN A TOWN WAITS 24 HOURS *** (rule 567(d)): three men down 30, 45 and 15 blood, one with a wound of exactly a
        day, 20 doses. HEAL, and the strip is up with TILL HEALED lit; it runs until the wound closes: the clock moves exactly 24 hours
        (1,440 minutes, one hour a beat, the night crossed and billed ONCE), the blood rises by the table's camped rate an hour (each
        hurt man +rate in the first hour), every man whole and the wound gone, the bag falls by the table (a dose for every
        hp_per_dose hit points and one a wound day, whole doses, the fraction owed) and by exactly what the module says it gave; the
        module's healed total equals the blood that came back (counted once); then the clock stands (3 s, not a minute)
     W2 HIS MAN SAYS WHY, with his face, at the top of the rest ('Everybody's healed up, wounds and all'), the strip reads STOPPED
     W3 NOBODY HURT, 1 HOUR: the strip's 1 HOUR runs exactly 60 minutes and stops ('That's the hour'); TILL HEALED is dead (NOBODY HURT)
     W4 TILL MORNING lands on 06:00 and stops
     W5 HIS TAP STOPS IT: TILL MORNING tapped, then tapped again two beats later: the clock stands where it was
     W6 EACH MAN'S BAR: the strip's men are the company's, each man's blood as the condition has it, his wound as a red tag of days
     W7 THE DOCTOR HEALS FOR BATTERIES: the clinic's PATCH THEM UP (a real tap): every man's blood back, the batteries down by the
        price she said, his bag untouched
     W8 ON THE ROAD TOO: a camp off the town, a wound and full blood: TILL HEALED runs until the wound closes (it used to stop at once)
     W9 nothing threw
   PLANTED (--plant): the old stop (healed read as done) turns W1 red; a clock that drops the hour's tail at nightfall turns W1 red.
   BOHEMIA_SHOT_DIR=<dir> keeps the pictures (the record's and the VOTE tab's).
   node gates/the_wait_works_gate.js [--profile phone_portrait|laptop] [--plant] [--no-page]   (no profile: both; about 4 minutes) */
'use strict';
const path = require('path');
const fs = require('fs');
const ROOT = path.join(__dirname, '..');
const PLANT = process.argv.includes('--plant');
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
  const p1 = W.plan('hour', at(3, 14, 10)), p2 = W.plan('morning', at(3, 5, 0)), p3 = W.plan('morning', at(3, 6, 0)), p4 = W.plan('morning', at(3, 23, 0) - 1440 * 0);
  ok('N1 THE PLAN: 1 HOUR ends at ' + (p1.until - p1.from) + ' minutes; TILL MORNING from 05:00 lands ' + ((p2.until - p2.from) / 60) + ' h on, from 06:00 ' + ((p3.until - p3.from) / 60) + ' h, from 23:00 ' + ((p4.until - p4.from) / 60) + ' h',
    p1.until - p1.from === 60 && p2.until - p2.from === 60 && p3.until - p3.from === 1440 && p4.until - p4.from === 420 && W.check(p1, at(3, 15, 9), null) === null && W.check(p1, at(3, 15, 10), null).why === 'hour');
  /* the condition module in a box, a man whole in blood with a wound open */
  const vm = require('vm'), store = {}, w = { localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } }, setTimeout: () => 0, dispatchEvent: () => true, CustomEvent: function () {} };
  w.window = w; vm.createContext(w); vm.runInContext(fs.readFileSync(path.join(ROOT, 'engine/bohemia_condition.js'), 'utf8'), w);
  const C = w.BohemiaCondition; for (const k in C.DEF) if (RATE[k] && typeof RATE[k].value === 'number') C.RATE[k] = RATE[k].value;
  const man = (lost, wound) => ({ shown: 'X', hpMax: 60, lostHp: lost, armHMax: 0, lostH: 0, armBMax: 0, lostB: 0, wound: wound ? { mark: 'missing_ear', left: wound, of: wound, day: 1 } : null });
  const put = (men, meds) => { store['bohemia.condition.v1'] = JSON.stringify({ men: men, dead: [] }); store['bohemia.supplies.v1'] = JSON.stringify({ food: 10, tape: 100, meds: meds }); };
  put({ A: man(0), BB: man(0, 2) }, 10); const c1 = C.company([{ name: 'A' }, { name: 'BB' }]);
  if (PLANT) c1.healed = c1.done;   /* PLANTED: the old stop */
  const k1 = W.check(W.plan('healed', 0, c1), 0, c1);
  put({ A: man(0), BB: man(0, 2) }, 0); const c2 = C.company([{ name: 'A' }, { name: 'BB' }]);
  ok('N2 HEALED IS WOUNDS AND ALL: blood full with a 2-day wound is done ' + c1.done + ', healed ' + c1.healed + ' (TILL HEALED says ' + JSON.stringify(k1) + '); the bag empty, stuck on ' + JSON.stringify(c2.stuckOn),
    c1.done === true && c1.healed === false && k1 === null && c2.stuck === true && c2.stuckOn.indexOf('meds') >= 0, JSON.stringify({ wounds: c1.wounds, woundDays: c1.woundDays }));
  put({ A: man(30), BB: man(45, 1) }, 3); const c3 = C.company([{ name: 'A' }, { name: 'BB' }]), R = C.rates({ camped: true, hired: {} }), e = W.estimate(c3, R);
  const wantH = Math.max(Math.ceil(45 / R.hp), 24), wantD = Math.ceil((30 + 45) / HPD + 1 * WDD - 1e-9);
  ok('N3 THE MATH: TILL HEALED about ' + e.hours + ' h (' + wantH + ' wanted), ' + e.doses + ' doses (' + wantD + '), short with 3: ' + e.short, e.hours === wantH && e.doses === wantD && e.short === true && c3.list.length >= 2);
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
  return { abs: clockAbs(), day: T.day, min: T.min, lost, days, men, meds: W.meds | 0, dosed: s.dosed || 0, healed: s.healed || 0, nights: window.__BILL_NIGHTS | 0, camp: !!(window.CAMP && CAMP.on), hours: window.CAMP ? CAMP.hours : 0,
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
  const strip = async () => { const f = sf(); return f ? f.evaluate(() => window.__WAIT_STRIP || null).catch(() => null) : null; };
  const tapKey = async (kind) => { const f = sf(); if (!f) return false; const sel = '#waitstrip button[data-wait=' + kind + ']';
    const vis = await f.evaluate((sel) => { const e = document.querySelector(sel); if (!e) return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; }, sel).catch(() => false); if (!vis) return false;
    const loc = f.locator(sel).first(); if (touch) await loc.tap(); else await loc.click(); return true; };
  try {
    await waitFor(() => fr.evaluate(() => MODE === 'city' && typeof RESTORE_ANSWERED !== 'undefined' && RESTORE_ANSWERED && window.BohemiaCondition && window.BohemiaMapCamp && window.BohemiaWait), 90000);
    if (PLANT) await fr.evaluate(() => { const C = BohemiaCondition, f = C.company; C.company = function () { const s = f.apply(this, arguments); s.healed = s.done; s.stuck = s.stuck && !s.done; return s; }; window.__CLOCK_DROPS_TAIL = true; });   /* PLANTED: the old stop, and the clock that dropped the hour's tail at nightfall */
    await fr.evaluate('window.READ = ' + READ.toString() + ';');   /* the gate's read, in the map, for the waits below */
    await sleep(1500);

    /* ---- W1: a hurt company in a town waits 24 hours ---- */
    await fr.evaluate(CLEAN); await sleep(500);
    const town = await fr.evaluate(TOWN); await sleep(3500);
    await fr.evaluate(() => advance(17));   /* off the hour, so the night's crossing has a tail to keep (a camp from 06:00 lands on 22:00 exactly) */
    const who = await fr.evaluate(HURT, { lost: [30, 45, 15], wound: 1, meds: 20 });
    const rate = await fr.evaluate(() => BohemiaCondition.rates({ camped: true }).hp);
    await sleep(500);
    const b1 = await fr.evaluate(READ);
    const tapped = await tapApp('heal');
    const up = await waitFor(async () => { const s = await strip(); return s && s.on && s.kind === 'healed' && s.running ? s : null; }, 8000, 200);
    const h1 = await waitFor(() => fr.evaluate(() => (CAMP.hours >= 1 ? READ() : null)), 8000, 100);
    /* the top bar's own clock, as drawn on the glass (whichever page wears the bar), read twice a beat and a half apart while it runs */
    const barClock = async () => { for (const x of d.page.frames()) { const v = await x.evaluate(() => { const e = document.querySelector('#bmtb .s.clk[data-f=clock], [data-top-clock]'); if (!e) return null; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 ? e.textContent.replace(/\s+/g, ' ').trim() : null; }).catch(() => null); if (v) return v; } return null; };
    const bc0 = await barClock(); await sleep(1300); const bc1 = await barClock();
    await waitFor(() => fr.evaluate(() => CAMP.hours >= 6), 12000, 250); await shot('1_town_running');
    const stripRun = await strip();
    const done1 = await waitFor(() => fr.evaluate(() => (CAMP.whole ? READ() : null)), 40000, 250);
    if (process.env.WAIT_DEBUG) console.log('DEBUG', JSON.stringify({ tapped, up, h1, stripRun, now: await fr.evaluate(READ), w: await fr.evaluate(() => ({ wait: CAMP.wait, on: CAMP.on, town: CAMP.town && CAMP.town.name, empty: CAMP.empty })) }).slice(0, 3000));
    await sleep(3000);
    const a1 = await fr.evaluate(READ); const said1 = sf() ? await sf().evaluate(() => window.__CAMP_SAID || null).catch(() => null) : null;
    const strip1 = await strip(); await shot('2_town_healed');
    const hrs = a1.hours, moved = a1.abs - b1.abs, healed = b1.lost - a1.lost, gone = b1.meds - a1.meds, dosed = a1.dosed - b1.dosed, healCount = a1.healed - b1.healed;
    const want = healed / HPD + (b1.days - a1.days) * WDD;
    const firstHour = h1 ? who.names.every(k => { const bl = b1.men[k] ? b1.men[k].lost : 0, hl = h1.men[k] ? h1.men[k].lost : 0; return bl <= 0 ? hl === 0 : Math.abs((bl - hl) - Math.min(bl, rate)) < 1e-6; }) : false;
    ok('W1 *** A HURT COMPANY IN ' + String(town.name).toUpperCase() + ' WAITS 24 HOURS ***: ' + hrs + ' hours on the strip, the clock ' + moved + ' minutes (DAY ' + b1.day + ' ' + b1.min + ' -> DAY ' + a1.day + ' ' + a1.min + '), ' + (a1.nights - b1.nights) + ' night billed; '
      + Math.round(healed) + ' blood back (' + rate + ' an hour each, the first hour ' + firstHour + '), the wound ' + b1.days + ' -> ' + a1.days + ' days; the bag ' + b1.meds + ' -> ' + a1.meds + ' (' + gone + ' doses, the module ' + dosed + ', the table ' + want.toFixed(2) + '); healed counted ' + Math.round(healCount) + '; the clock then stood ' + (a1.abs === done1.abs) + '; the top bar ran "' + bc0 + '" -> "' + bc1 + '"',
      tapped && !!up && !!done1 && !!bc0 && !!bc1 && bc0 !== bc1 && hrs === 24 && moved === 1440 && a1.nights - b1.nights === 1 && a1.lost === 0 && a1.days === 0 && firstHour && gone === dosed && gone === Math.floor(want + 1e-9) && Math.abs(healCount - healed) < 1e-6 && a1.abs === done1.abs && a1.stop === 'healed',
      JSON.stringify({ b1, h1: h1 && h1.men, a1, up: !!up }));
    ok('W2 HIS MAN SAYS WHY: ' + ((said1 && said1.by && (said1.by.name || said1.by.look || said1.by)) || 'nobody') + ': "' + ((said1 && said1.line) || '') + '"; the strip reads "' + (strip1 && strip1.line) + '"',
      !!said1 && /healed up|wounds closed/i.test(String(said1.line)) && !!strip1 && /STOPPED/.test(String(strip1.line)) && !strip1.running, JSON.stringify({ said1, strip1: strip1 && { line: strip1.line, keys: strip1.keys } }));
    const sm = (stripRun && stripRun.men) || [];
    ok('W6 EACH MAN\'S BAR: the strip shows ' + sm.length + ' men (' + sm.map(m => m.name + ' ' + Math.round(m.hp) + '/' + m.hpMax + ' ' + m.tag).join(', ') + ') while it runs, the wounded man\'s tag in days',
      sm.length === who.names.length && sm.some(m => /\d+D$/.test(m.tag)) && sm.every(m => m.hp <= m.hpMax), JSON.stringify(sm));

    /* ---- W3: nobody hurt, 1 HOUR ---- */
    await sleep(500);
    const b3 = await fr.evaluate(READ);
    const s3a = await strip();
    const k3 = await tapKey('hour');
    const d3 = await waitFor(() => fr.evaluate(() => (CAMP.stop && CAMP.stop.why === 'hour' ? READ() : null)), 8000, 150);
    await sleep(2000); const a3 = await fr.evaluate(READ); const said3 = sf() ? await sf().evaluate(() => window.__CAMP_SAID || null).catch(() => null) : null;
    const dead = s3a && s3a.keys ? s3a.keys.find(k => k.kind === 'healed') : null;
    ok('W3 NOBODY HURT, 1 HOUR: the clock ' + (a3.abs - b3.abs) + ' minutes and stood; his man: "' + ((said3 && said3.line) || '') + '"; TILL HEALED reads "' + (dead && dead.tag) + '" and is ' + (dead && dead.dead ? 'dead' : 'live'),
      k3 && !!d3 && a3.abs - b3.abs === 60 && a3.abs === d3.abs && !!said3 && /hour/i.test(said3.line) && !!dead && dead.dead && /NOBODY HURT/.test(dead.tag), JSON.stringify({ b3, a3, s3a: s3a && s3a.keys }));

    /* ---- W4: till morning ---- */
    const k4 = await tapKey('morning'); await sleep(1200); await shot('3_town_till_morning');
    const d4 = await waitFor(() => fr.evaluate(() => (CAMP.stop && CAMP.stop.why === 'morning' ? READ() : null)), 20000, 150);
    await sleep(1500); const a4 = await fr.evaluate(READ); await shot('4_town_morning');
    ok('W4 TILL MORNING lands on 06:00 and stops: DAY ' + (d4 && d4.day) + ' ' + (d4 ? String(Math.floor(d4.min / 60)).padStart(2, '0') + ':' + String(d4.min % 60).padStart(2, '0') : '-'), k4 && !!d4 && d4.min === 360 && a4.abs === d4.abs, JSON.stringify({ d4, a4 }));

    /* ---- W5: his tap stops it ---- */
    const k5 = await tapKey('morning'); await waitFor(() => fr.evaluate(() => CAMP.hours >= 1 && !CAMP.whole && CAMP.wait && CAMP.wait.kind === 'morning'), 6000, 100);
    await sleep(1100); const k5b = await tapKey('morning'); await sleep(400);
    const s5 = await fr.evaluate(READ); await sleep(2500); const e5 = await fr.evaluate(READ); const st5 = await strip();
    ok('W5 HIS TAP STOPS IT: tapped again, the clock stood at ' + s5.min + ' (' + (e5.abs - s5.abs) + ' minutes after), the strip "' + (st5 && st5.line) + '"', k5 && k5b && s5.stop === 'held' && /PAUSED/.test(String(st5 && st5.line)) && e5.abs === s5.abs && !!st5 && !st5.running, JSON.stringify({ s5, e5 }));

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

    /* ---- W8: on the road ---- */
    await fr.evaluate(CLEAN); await sleep(800); await fr.evaluate(D.offTheTown);
    await fr.evaluate(HURT, { lost: [0], wound: 0.25, meds: 10 });
    const b8 = await fr.evaluate(READ); const t8 = await tapApp('heal');
    const d8 = await waitFor(() => fr.evaluate(() => (CAMP.whole ? READ() : null)), 45000, 250);
    await shot('6_road_healed');
    ok('W8 ON THE ROAD TOO: blood full, a wound of 6 hours: TILL HEALED ran ' + (d8 && d8.hours) + ' hours until it closed (' + b8.days + ' -> ' + (d8 && d8.days) + ' days), then stopped',
      t8 && !!d8 && d8.days === 0 && d8.hours === 6 && d8.stop === 'healed', JSON.stringify({ b8, d8 }));
    await fr.evaluate(CLEAN);
    ok('W9 nothing of the wait, the camp, the strip or the clinic threw', errs.length === 0, errs.join(' | '));
  } catch (e) {
    ok(P + 'the gate ran without throwing [' + String(e.stack || e.message).slice(0, 400) + ']', false);
  } finally { try { await d.close(); } catch (_e) {} }
}

(async () => {
  console.log('\nTHE WAIT WORKS (rule 567)' + (PLANT ? ', WITH PLANTS' : ''));
  nodeLegs();
  if (!NOPAGE) {
    const i = process.argv.indexOf('--profile');
    const profiles = i >= 0 ? [process.argv[i + 1]] : ['phone_portrait', 'laptop'];
    for (const p of profiles) await run(p);
  }
  console.log('\n' + pass + ' passed, ' + fail + ' failed');
  if (PLANT) { const want = NOPAGE ? ['N2'] : ['N2', 'W1']; const red = want.filter(k => legs[k] === false); console.log('PLANTED: ' + red.length + ' of ' + want.length + ' legs went red (' + red.join(', ') + ')'); process.exit(red.length === want.length ? 0 : 1); }
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
