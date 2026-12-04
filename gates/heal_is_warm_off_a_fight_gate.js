#!/usr/bin/env node
/* ============================================================================
   HEAL IS WARM OFF A FIGHT (CAMP FIVE, 12/4/26; CAMP FOUR's NEXT (4) 'HEAL cold'; rule 482 'HEAL never slow', rule 480(c)).
   CAMP FOUR read the camp's page ahead for HEAL after a fight's LEAVE with a man mending (the shell's campWarmLater). A game picked up
   with CONTINUE, or a man hurt off a fight, met HEAL with nothing read: cold. Now the map asks the same warm-up the first time it is on
   the quiet map with a man mending (slices/BOHEMIA_CITY_WORLD.html healWarmFirst, once a page load, so the shell's ten minutes and
   'every man whole' still let it go).
   On the demo upright (a new valley, PTBTDN), off a town, two of his men hurt with no fight:
     W1 the camp's page is read ahead (the shell's CW: made, loaded, why 'heal'), asked once
     W2 HEAL takes it (the camp's board says warm) and the camp is drawn
     P1 PLANTED: window.__HEAL_COLD: nothing read ahead, HEAL reads it cold (the board's warm 0); the two times printed
   node gates/heal_is_warm_off_a_fight_gate.js
   ============================================================================ */
'use strict';
const path = require('path');
const ROOT = path.dirname(__dirname);
const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
let pass = 0, fail = 0;
const ok = (n, c, x) => { c ? pass++ : fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (x != null ? '  [' + x + ']' : '')); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function waitFor(fn, ms) { const t = Date.now(); while (Date.now() - t < ms) { try { const v = await fn(); if (v) return v; } catch (e) {} await sleep(150); } return null; }

async function once(cold) {
  const d = await D.open({ profile: 'phone_portrait', pages: true, throttle: 1, gpu: true, door: 180000, engage: true, fog: true, arm: "try { localStorage.setItem('bohemia.world.next.v1', 'PTBTDN'); } catch (e) {}" });
  const p = d.page, fr = d.fr, errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  try {
    await waitFor(() => fr.evaluate(() => typeof MODE !== 'undefined' && !!window.BohemiaMapCamp), 90000); await sleep(3000);
    await fr.evaluate(() => { try { if (LOOP.open) loopClose(); } catch (e) {} }); await sleep(1500);
    await fr.evaluate(D.offTheTown); await sleep(500);
    await p.evaluate(c => { window.__HEAL_COLD = !!c; }, cold);
    const made0 = await p.evaluate(() => CW.made | 0);
    const mending = await fr.evaluate(() => {
      const rs = ((LOOP.start && LOOP.start.company) || []).slice(0, 2).map((m, i) => ({ name: m.name || ('MAN' + i), main: i === 0, hpMax: 60, hp: 25, armHMax: 0, armH: 0, armBMax: 0, armB: 0 }));
      BohemiaCondition.afterFight(rs, { day: 1 }); try { window.dispatchEvent(new Event('bohemia:condition')); } catch (e) {}
      return BohemiaMapCamp.mending(); });
    const warm = await waitFor(() => p.evaluate(() => CW.fr && CW.loaded ? { made: CW.made, why: CW.why } : null), cold ? 9000 : 30000);
    const asked = await fr.evaluate(() => HEAL_WARM_ASKED);
    await sleep(1500);
    const t0 = Date.now(); await fr.evaluate(() => BohemiaMapCamp.make());
    const r = await waitFor(() => fr.evaluate(() => { const w = LOOP.frame && LOOP.frame.contentWindow, B = w && w.BohemiaCampBoard, C = w && w.BohemiaCampLook;
      return (B && C && B.state().state === 'in' && C.drawn && C.drawn()) ? { heal: B.state().heal || null } : null; }), 60000);
    return { mending, made: (warm ? warm.made : await p.evaluate(() => CW.made | 0)) - made0, why: warm && warm.why, asked, ms: Date.now() - t0, heal: r && r.heal, drawn: !!r, errs };
  } finally { await d.close(); }
}

(async () => {
  console.log('HEAL IS WARM OFF A FIGHT');
  const W = await once(false), C = await once(true);
  ok('W1 two men hurt with no fight (mending ' + W.mending + '): the camp\'s page read ahead (' + W.made + ', why ' + W.why + '), asked once (' + W.asked + ')', W.mending && W.made === 1 && W.why === 'heal' && W.asked);
  ok('W2 HEAL takes it: the board\'s ' + JSON.stringify(W.heal) + ', the camp drawn in ' + W.ms + ' ms', W.drawn && W.heal && (W.heal.warm | 0) >= 1);
  ok('P1 PLANTED __HEAL_COLD: nothing read ahead (' + C.made + '), the board\'s ' + JSON.stringify(C.heal) + ', drawn in ' + C.ms + ' ms (warm ' + W.ms + ')', C.made === 0 && C.drawn && C.heal && (C.heal.warm | 0) === 0);
  ok('nothing threw', !W.errs.length && !C.errs.length, W.errs.concat(C.errs).slice(0, 2).join(' | '));
  console.log('\nHEAL IS WARM OFF A FIGHT: ' + (fail ? 'RED' : 'GREEN') + '  ' + pass + '/' + fail);
  process.exit(fail ? 1 : 0);
})();
