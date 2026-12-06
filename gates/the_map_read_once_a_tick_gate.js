#!/usr/bin/env node
/* ============================================================================
   THE MAP READ ONCE A TICK  (UI NINE, 12/6/26; UI EIGHT's NEXT (1); VAMILY rules 480(c) 'never choppy, for nothing', 482, 512)
   MEASURED (UI EIGHT, then this lane in a town on the demo, the CPU slowed four times, 5.4 s): the phone's tick asked the map for its
   state (BohemiaPhone.P.state, a fresh read of the map every call) from whichScreen, paintHome and stripPaint, three reads a tick:
   82 and 85 reads, 124 and 140 ms. Inside one tick nothing on the map moves (one thread), so slices/bohemia_phone.js mapRead() hands
   the tick's first read to the rest: 28 and 29 reads, 68 and 70 ms.
     T1 in the first town (the demo upright, a real door): over the phone's own ticks (each tick paints the top page's phone once,
        BohemiaPhone._paint), the map's state is read at most 1.5 times a tick
     T2 the phone still answers: its face is home in the town, the screen 'town'
     T3 nothing threw
   PLANTED (the tick reading afresh every time: mapRead off): T1 red.
   node gates/the_map_read_once_a_tick_gate.js
   ============================================================================ */
'use strict';
const path = require('path'), fs = require('fs'), os = require('os');
const ROOT = path.join(__dirname, '..');
const K = require(path.join(ROOT, 'tools', 'bohemia_eyes_stranger_kit.js'));
let pass = 0, fail = 0;
const ok = (n, c, w) => { c ? pass++ : fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null && w !== '' ? '  [' + String(w).slice(0, 400) + ']' : '')); return c; };

async function walk(plant) {
  const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'map_read_tick_'));
  let serve = null;
  if (plant) { const src = fs.readFileSync(path.join(ROOT, 'slices/bohemia_phone.js'), 'utf8');
    const pf = path.join(TMP, 'planted_phone.js'); fs.writeFileSync(pf, src.replace('if (TICKREAD.on && TICKREAD.L === L && TICKREAD.s) return TICKREAD.s;', '')); serve = { 'slices/bohemia_phone.js': pf }; }
  const k = await K.open({ out: TMP, page: 'demo', cpu: 1, world: 'K7QM9X', serve });
  let r = null;
  try {
    const d = await k.door(); if (!ok((plant ? 'PLANTED ' : '') + 'the door reaches the first town', d.inGame)) return null;
    await k.wait(5000);
    r = await k.city().evaluate(async () => {
      const P = window.BohemiaPhone && BohemiaPhone.P, top = window.top; if (!P || !top.BohemiaPhone) return { none: true };
      const orig = P.state, paint = top.BohemiaPhone._paint; let reads = 0, ticks = 0;
      P.state = function () { reads++; return orig.apply(this, arguments); };
      top.BohemiaPhone._paint = function () { ticks++; return paint.apply(this, arguments); };
      await new Promise(res => setTimeout(res, 4000));
      P.state = orig; top.BohemiaPhone._paint = paint;
      const st = top.BohemiaPhone.state();
      return { reads, ticks, perTick: ticks ? +(reads / ticks).toFixed(2) : null, screen: st && st.screen, face: top.document.querySelector('#bohphone') ? top.document.querySelector('#bohphone').dataset.screen : null };
    });
    const tag = plant ? 'PLANTED ' : '';
    ok(tag + 'T1 over ' + (r && r.ticks) + ' of the phone\'s ticks the map\'s state was read ' + (r && r.reads) + ' times, ' + (r && r.perTick) + ' a tick (at most 1.5)', !!r && r.ticks >= 10 && r.perTick <= 1.5, JSON.stringify(r));
    if (!plant) ok('T2 the phone still answers in the town (its screen ' + (r && r.screen) + ')', !!r && r.screen === 'town');
  } catch (e) { ok('the walk ran', false, String(e && e.stack || e).slice(0, 300)); }
  const fin = await k.finish();
  if (!plant) ok('T3 nothing threw', fin.errs.length === 0, JSON.stringify(fin.errs.slice(0, 2)));
  return r;
}

(async () => {
  console.log('\n-- the demo upright, the first town --');
  await walk(false);
  if (!process.argv.includes('--no-plant')) {
    const keep = { pass, fail }; pass = 0; fail = 0;
    await walk(true);
    const red = fail > 0; pass = keep.pass; fail = keep.fail;
    ok('PLANTED: the tick reading the map afresh every time: T1 goes red', red);
  }
  console.log('\nTHE MAP READ ONCE A TICK: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
