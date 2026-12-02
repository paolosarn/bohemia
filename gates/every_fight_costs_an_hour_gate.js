#!/usr/bin/env node
/* EVERY FIGHT COSTS AN HOUR (COMBAT 8, VAMILY rule 505; Paolo 12/1: 'And fuck it, every battle, once it's done, it advances time by one
   hour. Fuck it.'). The fight's end message carries ours.every_fight_costs_an_hour.hours (slices/BOHEMIA_FIGHT.html homeMessage), the
   shell's outcome carries it (nfOverIn), and the map's one consumer of a fight's end (slices/BOHEMIA_CITY_WORLD.html, the
   __EVERY_FIGHT_COSTS_AN_HOUR__ block in __THE_FIGHT_COMES_HOME__) moves the one world clock with advance(), once a fight.
     E1 THE HOUR IS DATA: the row says 1 hour, his number; the fight reads it, the map names no number of its own
     E2 A REAL FIGHT ON THE DEMO: a road fight through the map's own door, won, LEAVE: the map's clock (T) is exactly one hour on from
        where it stood when the fight was handed over, and the top bar's clock says the same hour
     E3 ONCE A FIGHT: the same end message again moves nothing
     E4 A RUN FROM IS AN HOUR, A LINEUP LEFT IS NONE: a retreat outcome from a new hand-over moves the clock one hour; a withdrew moves
        it none
     E5 nothing threw on the demo
   node gates/every_fight_costs_an_hour_gate.js [--plant]   (--plant: the map's block taken out of the page served; E2 and E4 red) */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), PLANT = process.argv.includes('--plant');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { throughTheTitle } = require(path.join(ROOT, 'tools/bohemia_through_the_title.js'));
let pass = 0, fail = 0;
const ok = (name, good, detail) => { console.log('  ' + (good ? 'ok  ' : 'FAIL') + ' ' + name + (detail !== undefined ? '  [' + detail + ']' : '')); good ? pass++ : fail++; };
const done = () => { console.log('=== EVERY FIGHT COSTS AN HOUR: ' + pass + ' passed, ' + fail + ' failed ===' + (PLANT ? ' (planted)' : '')); process.exit(fail ? 1 : 0); };
setTimeout(() => { ok('the gate finished inside its clock', false); done(); }, 540000);

/* E1 */
const ours = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/ours.json'), 'utf8')), row = ours.every_fight_costs_an_hour;
const fight = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_FIGHT.html'), 'utf8'), map = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_CITY_WORLD.html'), 'utf8');
const mb = map.slice(map.indexOf('__EVERY_FIGHT_COSTS_AN_HOUR__'), map.indexOf('__EVERY_FIGHT_COSTS_AN_HOUR__') + 1400);
ok("*** E1 THE HOUR IS DATA ***: ours.every_fight_costs_an_hour 1 hour (his number); the fight reads it; the map's block names no number but the minutes of an hour",
  !!row && row.value.hours === 1 && /R\('ours\.every_fight_costs_an_hour'\)\.hours/.test(fight) && /advance\(__fh \* 60\)/.test(mb) && !/o\.hours\s*=\s*\d/.test(mb), JSON.stringify(row && row.value));

(async () => {
  let d;
  const serve = {};
  if (PLANT) { const tmp = path.join(require('os').tmpdir(), 'every_fight_hour_planted.html'); fs.writeFileSync(tmp, map.replace('advance(__fh * 60);', '/* planted */')); serve['/slices/BOHEMIA_CITY_WORLD.html'] = tmp; }
  try { d = await drive.open(Object.assign({ profile: 'phone_portrait', keepCards: true, engage: true, beforeTap: async (pg) => { await throughTheTitle(pg); } }, PLANT ? { serve } : {})); }
  catch (e) { ok('the demo boots [' + String(e.message).slice(0, 160) + ']', false); return done(); }
  const p = d.page, fr = d.fr, errs = []; p.on('pageerror', e => errs.push(e.message));
  try {
    await p.waitForTimeout(2500);
    const clock = () => fr.evaluate(() => ({ day: T.day, min: T.min, abs: T.day * 1440 + T.min }));
    /* E2 */
    let at0 = null;
    await fr.evaluate(() => { window.__GATE_HANDED_CLOCK = null; const was = window.cityHandOver; if (was && !was.__gateWrapped) { window.cityHandOver = function (m, s) { if (!window.__GATE_HANDED_CLOCK) window.__GATE_HANDED_CLOCK = { day: T.day, min: T.min, abs: T.day * 1440 + T.min }; return was.apply(this, arguments); }; window.cityHandOver.__gateWrapped = true; } }).catch(() => null);
    const f = await drive.roadFightOffTheTown(d, { id: 'toll_crew', name: 'the toll crew', seq: 505 });
    if (!f) { ok('*** E2 A REAL FIGHT ON THE DEMO ***: a road fight through the map\'s own door', false); }
    else {
      at0 = await fr.evaluate(() => window.__GATE_HANDED_CLOCK || { day: T.day, min: T.min, abs: T.day * 1440 + T.min });
      await f.evaluate(() => { const S = FIGHT.S; S.units.filter(u => u.side === 'them').forEach(u => { u.dead = true; }); S.over = true; S.result = 'won'; showOver('won'); });
      await p.waitForTimeout(1500);
      for (let i = 0; i < 40; i++) { const back = await fr.evaluate(() => !!window.__FIGHT_CAME_HOME).catch(() => false); if (back) break;
        await p.evaluate(() => { try { if (window.SPOILS && SPOILS.frame && typeof spoilsLeave === 'function') spoilsLeave(); else if (typeof nfHome === 'function') nfHome(); } catch (_e) {} }).catch(() => null); await p.waitForTimeout(500); }
      await p.waitForTimeout(1200);
      const at1 = await clock(), fh = await fr.evaluate(() => window.__FIGHT_HOUR || null);
      const bar = await p.evaluate(() => { const docs = [document]; try { const cf = document.getElementById('cityFrame'); if (cf && cf.contentDocument) docs.push(cf.contentDocument); } catch (_e) {}
        for (const dc of docs) { const e = dc.querySelector('[data-f=clock]'); if (e) return { day: +e.getAttribute('data-day'), min: +e.getAttribute('data-min') }; } return null; });
      ok("*** E2 A REAL FIGHT ON THE DEMO ***: a road fight won and left: the map's clock one hour on from the hand-over, the top bar's clock the same",
        at1.abs - at0.abs === 60 && !!bar && bar.day * 1440 + bar.min === at1.abs, 'handed ' + JSON.stringify(at0) + ' home ' + JSON.stringify(at1) + ' bar ' + JSON.stringify(bar) + ' paid ' + JSON.stringify(fh));
      /* E3 */
      const again = await fr.evaluate(() => { const a = T.day * 1440 + T.min, o = window.__FIGHT_HOUR_LAST_OUTCOME || { result: 'win', victory: true, hours: 1 };
        window.postMessage({ type: 'BOHEMIA_CITY_COMBAT_END', outcome: o, at: null }, '*'); return a; });
      await p.waitForTimeout(800);
      const at2 = await clock();
      ok('*** E3 ONCE A FIGHT ***: the same fight\'s end message again moves nothing', at2.abs === again, again + ' -> ' + at2.abs);
      /* E4 */
      const r4 = await fr.evaluate(() => new Promise(res => { const a = T.day * 1440 + T.min; FIGHT_STAMP = 'gate:retreat@' + Date.now();
        window.postMessage({ type: 'BOHEMIA_CITY_COMBAT_END', outcome: { result: 'retreat', retreated: true, victory: false, hours: 1 }, at: null }, '*');
        setTimeout(() => { const b = T.day * 1440 + T.min; FIGHT_STAMP = 'gate:withdrew@' + Date.now();
          window.postMessage({ type: 'BOHEMIA_CITY_COMBAT_END', outcome: { result: 'withdrew', withdrew: true, victory: false }, at: null }, '*');
          setTimeout(() => res({ a, b, c: T.day * 1440 + T.min }), 600); }, 600); }));
      ok('*** E4 A RUN FROM IS AN HOUR, A LINEUP LEFT IS NONE ***', r4.b - r4.a === 60 && r4.c === r4.b, JSON.stringify(r4));
    }
    ok('E5 nothing threw on the demo', errs.length === 0, errs.slice(0, 3).join(' | '));
  } catch (e) { ok('the gate ran to the end [' + String(e && e.message).slice(0, 200) + ']', false); }
  try { await d.close(); } catch (_e) {}
  done();
})();
