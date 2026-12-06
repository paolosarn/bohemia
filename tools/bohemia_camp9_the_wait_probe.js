/* CAMP NINE: THE WAIT PROBE (VAMILY rule 567(c), Paolo 12/6: 'The mechanic of having time pass and camping in a town and healing in a
   town is just completely broken, bro. So fix that.'). REPRODUCE FIRST, as he plays: the demo at a phone's size and a laptop's, his
   HEAL app tapped for real, in a town and on the road, hurt and whole; every half second it writes down the clock, each man's blood
   and wound days, the medicine, the food, the batteries, the camp's state and what is on the glass, and takes the pictures.
   node tools/bohemia_camp9_the_wait_probe.js <out dir> [--profile phone_portrait|laptop] [--legs town,townwhole,road,roadwhole,clinic] */
'use strict';
const path = require('path');
const fs = require('fs');
const ROOT = path.join(__dirname, '..');
const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const OUT = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : path.join(require('os').tmpdir(), 'camp9_wait');
fs.mkdirSync(OUT, { recursive: true });
const arg = (k, d) => { const i = process.argv.indexOf(k); return i >= 0 ? process.argv[i + 1] : d; };
const PROFILE = arg('--profile', 'phone_portrait');
const LEGS = arg('--legs', 'town,townwhole,road,roadwhole,clinic').split(',');
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
async function waitFor(fn, ms, every) { const t = Date.now(); while (Date.now() - t < ms) { try { const v = await fn(); if (v) return v; } catch (e) {} await sleep(every || 250); } return null; }

const HURT = (o) => { const KEY = 'bohemia.condition.v1', s = JSON.parse(localStorage.getItem(KEY) || 'null') || { men: {}, dead: [] }; s.men = s.men || {}; s.dead = s.dead || [];
  const names = BohemiaCondition.company(LOOP.start && LOOP.start.company).names;
  names.forEach((k, i) => { s.men[k] = Object.assign(s.men[k] || {}, { shown: (s.men[k] && s.men[k].shown) || k, main: k === 'YOU', hpMax: 60, lostHp: o.whole ? 0 : [30, 45, 15][i % 3], armHMax: 0, lostH: 0, armBMax: 0, lostB: 0, wound: null }); });
  const w = names.filter(k => k !== 'YOU')[0]; if (w && !o.whole) s.men[w].wound = { mark: 'missing_ear', left: 4, of: 4, day: T.day };
  s.medDebt = 0; localStorage.setItem(KEY, JSON.stringify(s));
  const W = JSON.parse(localStorage.getItem('bohemia.supplies.v1') || '{}'); W.meds = o.meds; W.tape = 50; W.food = 40; localStorage.setItem('bohemia.supplies.v1', JSON.stringify(W));
  try { BohemiaCondition.notify && BohemiaCondition.notify(); } catch (e) {}
  return { names, wounded: w }; };
const READ = () => { const s = BohemiaCondition.get(), W = JSON.parse(localStorage.getItem('bohemia.supplies.v1') || '{}'), men = {};
  for (const k in s.men) men[k] = { hp: Math.round((s.men[k].hpMax - (s.men[k].lostHp || 0)) * 10) / 10, of: s.men[k].hpMax, wound: s.men[k].wound ? Math.round(s.men[k].wound.left * 1000) / 1000 : null };
  let hunt = null; try { hunt = HUNT ? { name: HUNT.name, at: HUNT.at } : null; } catch (e) {}
  let parties = null; try { parties = (typeof PARTIES !== 'undefined' && PARTIES && PARTIES.list) ? PARTIES.list.slice(0, 3).map(p => [p.x, p.y]) : null; } catch (e) {}
  return { t: Date.now(), clock: T.day * 1440 + T.min, day: T.day, min: T.min, str: clockStr(), men, meds: W.meds | 0, food: W.food | 0, bats: (typeof loopBats === 'function' ? loopBats() : null),
    camp: !!(window.CAMP && CAMP.on), hours: window.CAMP ? CAMP.hours : 0, whole: !!(window.CAMP && CAMP.whole), empty: !!(window.CAMP && CAMP.empty), town: window.CAMP && CAMP.town ? CAMP.town.name : null,
    setup: window.__CAMP_SETUP ? window.__CAMP_SETUP.held : 0, load: window.__CAMP_LOAD ? window.__CAMP_LOAD.held : 0, open: LOOP.open ? (LOOP.open.camp ? 'CAMP' : LOOP.open.name) : null,
    running: (typeof TRAVEL_SPEED !== 'undefined') ? TRAVEL_SPEED : null, dosed: s.dosed || 0, healed: Math.round((s.healed || 0) * 10) / 10, hunt, parties }; };
const CLEAN = () => { try { if (window.CAMP && CAMP.on) campBreak('left'); } catch (e) {} try { if (LOOP.open) loopClose(); } catch (e) {} try { if (window.MEET && MEET.up) MEET_DONE(false); } catch (e) {} try { contactClear(); } catch (e) {} try { HUNT = null; } catch (e) {} };

(async () => {
  const d = await D.open({ profile: PROFILE, door: 180000, engage: true });
  const errs = []; d.page.on('pageerror', e => errs.push(String(e && e.message || e).slice(0, 200)));
  const fr = d.fr, P = PROFILE, out = { profile: P, legs: {} };
  const shot = async (n) => { const f = path.join(OUT, P + '_' + n + '.png'); try { await d.page.screenshot({ path: f }); } catch (e) {} return f; };
  const tapApp = async (app) => { for (const x of d.page.frames()) { const sel = '#bohphone .app[data-app=' + app + ']';
      if (await x.evaluate((sel) => { const e = document.querySelector(sel); if (!e) return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && !e.classList.contains('off'); }, sel).catch(() => false)) {
        const loc = x.locator(sel).first(); if (P.startsWith('phone')) await loc.tap(); else await loc.click(); return true; } } return false; };
  const watch = async (name, secs, shots) => { const rows = []; const t0 = Date.now(); let si = 0;
    while (Date.now() - t0 < secs * 1000) { const r = await fr.evaluate(READ).catch(e => ({ err: String(e) })); r.s = Math.round((Date.now() - t0) / 100) / 10; rows.push(r);
      if (shots && si < shots.length && r.s >= shots[si]) { await shot(name + '_' + shots[si] + 's'); si++; }
      await sleep(500); }
    return rows; };
  try {
    await waitFor(() => fr.evaluate(() => MODE === 'city' && typeof RESTORE_ANSWERED !== 'undefined' && RESTORE_ANSWERED && window.BohemiaCondition && window.BohemiaMapCamp), 90000);
    await sleep(2000);
    await shot('0_map');
    const townOf = () => { const bs = ctBases(), names = Object.keys(bs); const n = names.find(k => mapTierOf(k) === 'town') || names[0]; return { name: n, x: bs[n].x, y: bs[n].y, tier: mapTierOf(n) }; };
    if (LEGS.includes('town')) {
      await fr.evaluate(CLEAN); await sleep(500);
      const t = await fr.evaluate(townOf);
      await fr.evaluate((t) => { city.x = t.x; city.y = t.y; loopOpenTown(t); }, t);
      await sleep(4000);
      const who = await fr.evaluate(HURT, { meds: 12 });
      await sleep(600); await shot('town_1_before');
      const tapped = await tapApp('heal');
      const rows = await watch('town', 30, [2, 6, 15, 29]);
      out.legs.town = { town: t, who, tapped, rows };
      await shot('town_9_end');
    }
    if (LEGS.includes('townwhole')) {
      await fr.evaluate(CLEAN); await sleep(500);
      const t = await fr.evaluate(townOf);
      await fr.evaluate((t) => { city.x = t.x; city.y = t.y; loopOpenTown(t); }, t);
      await sleep(3000);
      await fr.evaluate(HURT, { meds: 12, whole: true });
      const tapped = await tapApp('heal');
      const rows = await watch('townwhole', 8, [3]);
      out.legs.townwhole = { town: t, tapped, rows };
    }
    if (LEGS.includes('road')) {
      await fr.evaluate(CLEAN); await sleep(800); await fr.evaluate(D.offTheTown);
      const who = await fr.evaluate(HURT, { meds: 12 });
      await sleep(600); await shot('road_1_before');
      const tapped = await tapApp('heal');
      const rows = await watch('road', 45, [3, 10, 20, 30, 44]);
      out.legs.road = { who, tapped, rows };
    }
    if (LEGS.includes('roadwhole')) {
      await fr.evaluate(CLEAN); await sleep(800); await fr.evaluate(D.offTheTown);
      await fr.evaluate(HURT, { meds: 12, whole: true });
      const tapped = await tapApp('heal');
      const rows = await watch('roadwhole', 30, [10, 29]);
      out.legs.roadwhole = { tapped, rows };
    }
    if (LEGS.includes('clinic')) {
      await fr.evaluate(CLEAN); await sleep(500);
      const t = await fr.evaluate(townOf);
      await fr.evaluate((t) => { city.x = t.x; city.y = t.y; loopOpenTown(t); }, t);
      await sleep(3000);
      await fr.evaluate(HURT, { meds: 12 });
      const sf = d.page.frames().find(x => /SETTLEMENT_SCREEN/.test(x.url()));
      const doors = sf ? await sf.evaluate(() => { try { return { keys: Object.keys(VAR && VAR.boxes || {}), open: S.open, mix: S.place && S.place.mix }; } catch (e) { return { err: String(e) }; } }) : null;
      out.legs.clinic = { town: t, doors };
      await shot('clinic_town');
    }
  } catch (e) { out.err = String(e.stack || e); }
  out.errs = errs;
  fs.writeFileSync(path.join(OUT, P + '_wait.json'), JSON.stringify(out, null, 1));
  console.log('wrote ' + path.join(OUT, P + '_wait.json') + ' errs ' + errs.length + (out.err ? ' ERR ' + out.err.slice(0, 300) : ''));
  await d.close();
})().catch(e => { console.error(e); process.exit(1); });
