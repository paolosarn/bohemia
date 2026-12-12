/* ONE DOOR, ONE GROW  (UI SIX, 12/2/26; ask row 779 FOUND BY FIXES 4 11/27; rules 480(c), 482, 495)

   FIXES 4 11/27 (row 747's measurement, the demo upright): 'THE END SCREEN GROWS IN TWICE, AND THE FIRST IS NEVER SEEN': UI's
   __NOTHING_POPS__ 'end screen' row (slices/bohemia_ui_nothing_pops.js) popped #spoilsdoor out of the phone the moment it was on the
   page (a 263 ms stepped grow, will-change on a full-glass layer) while MOTION's door (slices/bohemia_motion.js watchSpoils) held it at
   opacity 0 until the loot page was drawn, then grew it again from its own box. Two owners for one door, the first grow paid for and
   unseen on a phone; the same twice on the way out.
   THE FIX (__ONE_DOOR_ONE_GROW__): a row that names a MOTION door is MOTION's while MOTION has armed that door and is not switched off.

   On the DEMO (upright and on its side) and the ALPHA (upright): the loot screen opened the shell's own way (spoilsOpen, a won fight's
   pockets) and closed its own way (spoilsClose), each case 3.5 s in and 1.5 s out:
     G1 MOTION ON: one grow in (MOTION's 'spoils', none of the layer's) and one fold out (MOTION's, none of the layer's)
     G2 MOTION OFF (the setting's switch, __MOTION_THREE_OFF): the layer grows it in and out once (nothing pops)
     G3 nothing threw
   PLANTED (the demo upright): the row's door taken off (main before this build): G1 red (two grows in).
   node gates/one_door_one_grow_gate.js [demo|alpha] [phone_portrait|phone_landscape] [--no-plant] */
'use strict';
const path = require('path');
const ROOT = path.dirname(__dirname);
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined && x !== '' ? '  [' + String(x).slice(0, 400) + ']' : '')); return g; };
const ARGS = process.argv.slice(2);
const RUNS = [['demo', 'phone_portrait'], ['demo', 'phone_landscape'], ['alpha', 'phone_portrait']]
  .filter(r => (!ARGS.some(a => a === 'demo' || a === 'alpha') || ARGS.includes(r[0])) && (!ARGS.some(a => /^phone_/.test(a)) || ARGS.includes(r[1])));

const ONE = async (a) => {   /* in the shell: open and close the loot screen once, and count who moved it */
  const row = BohemiaPops.POPS.find(x => x.id === 'end screen'); if (a.plant) row.door = null;
  window.__MOTION_THREE_OFF = !!a.off;
  /* RE-AIMED 12/12 by TRANSITIONS ONE (VAMILY rule 609): MOTION's door hands the whole screen to the one engine (slices/bohemia_phone_pop.js),
     so its one move in and out is the engine's row; counted as MOTION's door's (it is its door that hands it over) */
  const p0 = BohemiaPops.log.length, m0 = (BohemiaMotion.log || []).length, b0 = window.BohemiaPop ? BohemiaPop.log.length : 0;
  const eng = () => window.BohemiaPop ? BohemiaPop.log.slice(b0).filter(x => x.id === 'spoils') : [];
  SPOILS.d = { victory: true, won: true, kills: 0, enemies: [], crew: [] }; spoilsOpen();
  await new Promise(r => setTimeout(r, 3500));
  const P = BohemiaPops.log.slice(p0).filter(x => x.id === 'end screen'), Mi = (BohemiaMotion.log || []).slice(m0).filter(x => x.id === 'spoils');
  const out = { popIn: P.filter(x => x.ev === 'in').length, motionIn: Mi.filter(x => x.dir !== 'out').length + eng().filter(x => x.dir === 'in').length };
  SPOILS.d = null; spoilsClose(); await new Promise(r => setTimeout(r, 1500));
  const P2 = BohemiaPops.log.slice(p0).filter(x => x.id === 'end screen'), M2 = (BohemiaMotion.log || []).slice(m0).filter(x => x.id === 'spoils');
  out.popOut = P2.filter(x => x.ev === 'out').length; out.motionOut = M2.filter(x => x.dir === 'out').length + eng().filter(x => x.dir === 'out').length; out.gone = !document.getElementById('spoilsdoor');
  window.__MOTION_THREE_OFF = false;
  return out;
};

async function walk(page, profile, plant) {
  const tag = page + ' ' + (profile === 'phone_portrait' ? 'upright' : 'on its side');
  console.log('\n' + tag + (plant ? ' PLANTED' : ''));
  let d; const errs = [];
  try { d = await drive.open({ profile, alpha: page === 'alpha', noWorker: !!plant }); } catch (e) { ok(tag + ': the page boots', false, String(e.message).slice(0, 160)); return; }
  const P = d.page, fr = d.fr; P.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  try {
    for (let i = 0; i < 160; i++) { if (await fr.evaluate(() => typeof MODE !== 'undefined' && MODE === 'city' && !!ctBases())) break; await P.waitForTimeout(500); }
    await P.waitForTimeout(1500);
    const on = await P.evaluate(ONE, { plant });
    ok(tag + ' G1 MOTION ON: one grow in and one fold out, both MOTION\'s door\'s, none of the pop layer\'s', on.popIn === 0 && on.motionIn === 1 && on.popOut === 0 && on.motionOut === 1 && on.gone, JSON.stringify(on));
    if (!plant) {
      const off = await P.evaluate(ONE, { off: true });
      ok(tag + ' G2 MOTION OFF: the pop layer grows it in and out once, nothing pops', off.popIn === 1 && off.motionIn === 0 && off.popOut === 1 && off.motionOut === 0 && off.gone, JSON.stringify(off));
      ok(tag + ' G3 nothing threw', errs.length === 0, errs.slice(0, 3).join(' | '));
    }
  } catch (e) { ok(tag + ': the walk ran', false, String(e.message).slice(0, 300)); }
  try { await d.close(); } catch (e) {}
}

(async () => {
  for (const [page, prof] of RUNS) await walk(page, prof, false);
  if (!ARGS.includes('--no-plant') && RUNS.some(r => r[0] === 'demo' && r[1] === 'phone_portrait')) {
    const keep = { pass, fail }; pass = 0; fail = 0;
    await walk('demo', 'phone_portrait', true);
    const bit = fail; pass = keep.pass; fail = keep.fail;
    ok('PLANTED: the row\'s door taken off (two grows in) goes red', bit >= 1, bit + ' red');
  }
  console.log('\nONE DOOR, ONE GROW: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
