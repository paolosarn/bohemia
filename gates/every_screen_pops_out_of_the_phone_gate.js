#!/usr/bin/env node
/* EVERY SCREEN POPS OUT OF THE PHONE (TRANSITIONS ONE, 12/12/26; VAMILY rule 609, ask row 1063).
   PAOLO 12/12: 'when you're doing transitions in and out of one thing to another, when in doubt, you can always start the transition
   from the phone screen and pop it out.' Rule 609(a): one small engine; every screen opens out of the cracked iPhone and closes back into
   it, on the beat, under half a second, a quiet VHS tracking roll, never blocking a tap.
   Research: records/BOHEMIA_TRANSITIONS_ONE_EVERY_SCREEN_POPS_OUT_OF_THE_PHONE_12_12_26.md. Engine: slices/bohemia_phone_pop.js.

   READ FROM THE FILES:
     S1 THE ONE ENGINE: slices/bohemia_phone_pop.js is loaded in the alpha's head before the motion layer, and the demo's cut carries it
     S2 EVERY SCREEN DOOR GOES THROUGH IT: the town's open (popOr 'town'), LEAVE (BohemiaPop.close), the camp (popOr 'camp'), the crew
        screen in (popOr 'crew') and out (the crew door's own close calls BohemiaPop.close), the settings, a building's sheet and the end
        screen (realMorph hands POP_SCREENS to popReal); no old grow or shrink of a screen is left to play first (rule 405(a))
     S3 THE CLOCK: the ceiling is 450 ms (under half a second), the pop lands on the music's grid (BOHEMIA_BEAT's beat over 4), the open
        no sooner than 160 ms and the close 140 (a pop you can see)
   ON THE DEMO, a fresh game, the phone UPRIGHT and SIDEWAYS (rule 441), real taps on the phone's own apps and the town's buildings:
     L1 THE SETTINGS come out of the phone and go back in   L2 THE CREW SCREEN (stats, inventory, perks) out and back
     L3 A BUILDING'S SHEET (the hall, the smith, the board: shops and the hire hall) out and back
     L4 A TOWN: LEAVE puts it back into the phone; the map to the town pops it out (its tape plate when it is not drawn yet, the town
        locking in under it); MAKE CAMP pops the camp out
     each: ONE row of the engine's record, from the phone (its 'at' inside the phone glass's box, the same spot sideways), its pop on the
     glass in under 500 ms (read off the animation's own clock: what the compositor shows), landing on the music's grid when the clock
     was not cut short, and no move of the old layer for the same screen in the same window
     L5 A TAP NEVER WAITS: 40 ms into the settings' pop a finger on the card where it is drawn lands on the card itself (never on a layer
        over it), the card holds its pose under the finger and lands as the tap goes through (the row skipped, nothing moving 120 ms after
        the tap), and the card stays open
     L6 THE TAPE: while a pop runs its tracking band is on the glass (one band, inside the screen's box), and it is gone after
     E  nothing thrown
   PLANTED (--plant, upright): P1 window.__POP_OFF (the old moves): the settings open with no row of the engine: L1's judge turns it
     away. P2 a slow clock (slowly(3), every pop three times as long): the 500 ms judge turns it away.
   Run: node gates/every_screen_pops_out_of_the_phone_gate.js [--plant]  (a browser, about three minutes) */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.dirname(__dirname);
const { open } = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x ? '  [' + String(x).slice(0, 400) + ']' : '')); return g; };
const PLANT = process.argv.includes('--plant');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

/* ---------------- S1 to S3, from the files */
const ENG = read('slices/bohemia_phone_pop.js'), MOT = read('slices/bohemia_motion.js'), ALPHA = read('slices/BOHEMIA_ALPHA_0_9.html'), DEMO = read('slices/BOHEMIA_DEMO.html'), CREW = read('engine/bohemia_crew_door.js');
const iEng = ALPHA.indexOf('<script src="bohemia_phone_pop.js"></script>'), iMot = ALPHA.indexOf('<script src="bohemia_motion.js"></script>');
ok('S1 THE ONE ENGINE is loaded in the alpha before the motion layer, and the demo carries it', iEng > 0 && iMot > iEng && DEMO.indexOf('bohemia_phone_pop.js') > 0 && /W\.BohemiaPop = \{/.test(ENG));
const doors = {
  'the town opens': /popOr\(\{ id: 'town'/.test(MOT),
  'LEAVE': /if \(popOn\(\)\) \{ W\.BohemiaPop\.close\(\{ id: camp \? 'camp' : 'town'/.test(MOT),
  'the camp': /popOr\(\{ id: 'camp'/.test(MOT),
  'the crew screen in': /popOr\(\{ id: 'crew'/.test(MOT),
  'the crew screen out': /BP\.close\(\{ id: 'crew', el: w, held: true/.test(CREW),
  'settings, sheets, end screen': /var POP_SCREENS = \{ settings: 1, sheet: 1, spoils: 1 \}/.test(MOT) && /if \(POP_SCREENS\[o\.id\] && popOn\(\)\) return popReal\(o\);/.test(MOT),
  'no old screen grow left': !/[^.]grow\(\{ id: '(town|camp|crew)'/.test(MOT),
  'the old shrink only when the engine is off': (MOT.match(/shrink\(\{ id: (camp \? 'camp' : 'town'|'crew')/g) || []).length === 2 && /if \(popOn\(\)\) \{ W\.BohemiaPop\.close\(\{ id: 'crew', box: box \}\); last = null; return; \}/.test(MOT)
};
const bad = Object.keys(doors).filter(k => !doors[k]);
ok('S2 EVERY SCREEN DOOR GOES THROUGH THE ENGINE (' + Object.keys(doors).join(', ') + ')', !bad.length, bad.join(', '));
const num = re => +((ENG.match(re) || [])[1]);
const CEIL = num(/CEIL = (\d+)/), INMIN = num(/IN_MIN = (\d+)/), OUTMIN = num(/OUT_MIN = (\d+)/);
ok('S3 THE CLOCK: ceiling ' + CEIL + ' ms, open no sooner than ' + INMIN + ', close ' + OUTMIN + ', on the music\'s grid', CEIL > 0 && CEIL <= 450 && INMIN >= 120 && OUTMIN >= 100 && /h = g\.bm \/ 4/.test(ENG) && /W\.BOHEMIA_BEAT/.test(ENG));

(async () => {
  for (const prof of ['phone_portrait', 'phone_landscape']) {
    let d; try { d = await open({ profile: prof, door: 120000, engage: true }); } catch (e) { ok(prof + ' the demo opened', false, e.message); continue; }
    const P = d.page, fr = d.fr, errs = [];
    P.on('pageerror', e => errs.push(String(e.message).slice(0, 140)));
    const nlog = () => P.evaluate(() => BohemiaPop.log.length), rows = n => P.evaluate(n => BohemiaPop.log.slice(n), n);
    const mlog = () => P.evaluate(() => BohemiaMotion.log.length), mrows = n => P.evaluate(n => BohemiaMotion.log.slice(n), n);
    const app = a => P.evaluate(a => { const b = [...document.querySelectorAll('#bohphone [data-app=' + a + ']')].find(x => x.getBoundingClientRect().width > 3); if (!b) return null; const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }, a);
    const glass = () => P.evaluate(() => { const s = document.querySelector('#bohphone .scr'), r = s && s.getBoundingClientRect(); return r && r.width > 3 ? [r.left, r.top, r.width, r.height] : null; });
    let G = null;
    /* one judge for every move: its rows in the engine's record */
    const judge = (rs, id, dir, mold) => {
      const r = rs.filter(x => x.id === id && x.dir === dir);
      const inG = at => !!(at && G && at[0] >= G[0] - 3 && at[0] <= G[0] + G[2] + 3 && at[1] >= G[1] - 3 && at[1] <= G[1] + G[3] + 3);
      /* on the music's grid: its landing a whole number of grid steps from the beat's own zero (3 ms), unless the clock was cut short by
         the ceiling (a screen's own work before its first frame) */
      const onGrid = x => { if (!x.grid || x.land == null || x.beat0 == null) return false; const off = (((x.land - x.beat0) % x.grid) + x.grid) % x.grid; return Math.min(off, x.grid - off) <= 3 || x.land - x.t0 >= 448; };
      const old = (mold || []).filter(m => m.id === id && (m.how === 'grow' || m.how === 'shrink' || m.how === 'real'));
      const good = r.length === 1 && inG(r[0].at) && r[0].from === 'phone' && r[0].popMs != null && r[0].popMs < 500 && r[0].planned <= 450 && onGrid(r[0]) && !old.length;
      return { good, said: id + ' ' + dir + ': ' + (r.length ? r.map(x => x.how + ' at ' + x.at + ', ' + x.popMs + ' ms on the glass (planned ' + x.planned + (x.waitedReady != null ? ', then its drawing ' + x.waitedReady : '') + ')').join('; ') : 'NO ROW') + (old.length ? '; the old layer moved it too' : '') };
    };
    try {
      await P.waitForTimeout(4500);
      G = await glass();
      ok(prof + ' the phone\'s glass is on the screen (' + (G && G.map(Math.round)) + ')', !!G);
      /* L1 settings */
      const sb = await app('settings');
      let n = await nlog(), m = await mlog();
      if (sb) await P.touchscreen.tap(sb.x, sb.y); await P.waitForTimeout(800);
      const s1 = judge(await rows(n), 'settings', 'in', await mrows(m));
      /* L6 the tape, on the next open (the band on the glass while it runs) */
      n = await nlog(); m = await mlog();
      await P.evaluate(() => { try { BOHEMIA_SETTINGS.close(); } catch (e) {} }); await P.waitForTimeout(800);
      const s2 = judge(await rows(n), 'settings', 'out', await mrows(m));
      ok(prof + ' L1 THE SETTINGS come out of the phone and go back in (' + s1.said + ' | ' + s2.said + ')', s1.good && s2.good);
      /* L5 a tap never waits, and L6 the tape: 40 ms into the settings' pop, a finger on the card where it is DRAWN (its title, a place
         that does nothing) lands on the card itself and finishes the pop in that frame; the card stays open */
      if (sb) {
        n = await nlog();
        await P.touchscreen.tap(sb.x, sb.y);
        await P.waitForTimeout(40);
        const mid = await P.evaluate(() => { const w = document.getElementById('setwrap'); if (!w) return null; const r = w.getBoundingClientRect(); const x = r.left + r.width * 0.5, y = r.top + Math.max(4, r.height * 0.02);
          const e = document.elementFromPoint(x, y); return { hits: !!(e && (e === w || w.contains(e))), x, y, w: Math.round(r.width), bands: document.querySelectorAll('#bpop .bp-b').length, live: BohemiaPop.busy() }; });
        if (mid) await P.touchscreen.tap(mid.x, mid.y); await P.waitForTimeout(120);   /* the tap through: its click, or 60 ms after the lift where the card swallows the click */
        const after = await P.evaluate(n => ({ live: BohemiaPop.busy(), rows: BohemiaPop.log.slice(n).filter(r => r.id === 'settings' && r.dir === 'in'), bands: document.querySelectorAll('#bpop .bp-b').length, tap: BohemiaPop.taps[BohemiaPop.taps.length - 1] || null, open: document.getElementById('setwrap').classList.contains('on') }), n);
        const r5 = after.rows[0];
        ok(prof + ' L5 A TAP NEVER WAITS: 40 ms into the pop (the card ' + (mid && mid.w) + ' px wide, still growing: ' + (mid && mid.live) + ') a finger on it lands on the card (' + (mid && mid.hits) + ', the tap on the screen: ' + (after.tap && after.tap.onScreen) + '), lands the pop as the tap goes through (moving 120 ms after the tap: ' + after.live + ', the row skipped: ' + (r5 && r5.skipped) + ') and the card stays open (' + after.open + ')',
          !!(mid && mid.hits && mid.live > 0 && after.tap && after.tap.onScreen && r5 && r5.skipped && after.live === 0 && after.open));
        ok(prof + ' L6 THE TAPE: one tracking band on the glass while the pop runs (' + (mid && mid.bands) + '), none after (' + after.bands + ')', !!(mid && mid.bands === 1 && after.bands === 0));
        await P.evaluate(() => { try { BOHEMIA_SETTINGS.close(); } catch (e) {} }); await P.waitForTimeout(800);
      }
      /* L2 the crew screen */
      const cb = await app('crew');
      n = await nlog(); m = await mlog();
      if (cb) await P.touchscreen.tap(cb.x, cb.y); await P.waitForTimeout(1600);
      const c1 = judge(await rows(n), 'crew', 'in', await mrows(m));
      n = await nlog(); m = await mlog();
      let closed = false; for (const f of P.frames()) { if (closed) break; closed = await f.evaluate(() => { try { if (window.BohemiaCrewDoor && BohemiaCrewDoor.isOpen()) { BohemiaCrewDoor.close(); return true; } } catch (e) {} return false; }).catch(() => false); }
      await P.waitForTimeout(900);
      const c2 = judge(await rows(n), 'crew', 'out', await mrows(m));
      ok(prof + ' L2 THE CREW SCREEN comes out of the phone and goes back in (' + c1.said + ' | ' + c2.said + ')', c1.good && c2.good && closed);
      /* L4 the town (a new game may start on the map or in a town: a town is opened first when none is) and the camp, L3 inside it */
      const townOn = () => fr.evaluate(() => { try { return !!(LOOP.frame && LOOP.frame.style.display === 'block' && LOOP.open); } catch (e) { return false; } });
      const openTown = () => fr.evaluate(() => { try { const bs = ctBases(), k = Object.keys(bs).find(k => /church/i.test(k)) || Object.keys(bs)[0], t = { name: k, x: bs[k].x, y: bs[k].y, tier: mapTierOf(k) }; city.x = t.x; city.y = t.y; loopOpenTown(t); return k; } catch (e) { return null; } });
      const drawn = async () => { for (let i = 0; i < 40; i++) { const sf = P.frames().find(f => /SETTLEMENT_SCREEN/.test(f.url())); if (sf && await sf.evaluate(() => { try { return BohemiaSettlement.ready() && !!BohemiaSettlement.state.place; } catch (e) { return false; } }).catch(() => false)) return sf; await P.waitForTimeout(300); } return null; };
      if (!(await townOn())) { await openTown(); await drawn(); await P.waitForTimeout(1500); }
      n = await nlog(); m = await mlog();
      await fr.evaluate(() => { try { loopClose(); } catch (e) {} }); await P.waitForTimeout(1200);
      const t1 = judge(await rows(n), 'town', 'out', await mrows(m));
      await P.waitForTimeout(800);
      n = await nlog(); m = await mlog();
      const tn = await openTown();
      await P.waitForTimeout(1500); const sf = await drawn(); await P.waitForTimeout(1200);
      const t2 = judge(await rows(n), 'town', 'in', await mrows(m));
      /* L3 a building's sheet, in that town */
      let l3 = false, w3 = 'the town was not drawn';
      if (sf) {
        const k = await sf.evaluate(() => ['hall', 'smith', 'board'].find(k => BohemiaSettlement.where(k)));
        const w = await sf.evaluate(k => BohemiaSettlement.where(k), k), fb = await (await sf.frameElement()).boundingBox();
        n = await nlog(); m = await mlog();
        for (let t = 0; t < 4; t++) { await P.touchscreen.tap(fb.x + w.x, fb.y + w.y); await P.waitForTimeout(1100); if (await sf.evaluate(() => document.getElementById('sheet').classList.contains('on'))) break; }
        const h1 = judge(await rows(n), 'sheet', 'in', await mrows(m));
        n = await nlog(); m = await mlog();
        await sf.evaluate(() => { const c = document.getElementById('close'); if (c) c.click(); }); await P.waitForTimeout(900);
        const h2 = judge(await rows(n), 'sheet', 'out', await mrows(m));
        l3 = h1.good && h2.good; w3 = k + ': ' + h1.said + ' | ' + h2.said;
      }
      ok(prof + ' L3 A BUILDING\'S SHEET comes out of the phone and goes back in (' + w3 + ')', l3);
      await fr.evaluate(() => { try { loopClose(); } catch (e) {} }); await P.waitForTimeout(1500);
      n = await nlog(); m = await mlog();
      const cm = await fr.evaluate(() => { try { return typeof campMake === 'function' ? (campMake(), true) : false; } catch (e) { return false; } });
      await P.waitForTimeout(3000);
      const t3 = judge(await rows(n), 'camp', 'in', await mrows(m));
      ok(prof + ' L4 A TOWN AND THE CAMP: LEAVE back into the phone, ' + tn + ' and the camp out of it (' + t1.said + ' | ' + t2.said + ' | ' + t3.said + ')', t1.good && t2.good && !!tn && t3.good && cm);
      /* the planted fails, upright */
      if (PLANT && prof === 'phone_portrait') {
        await fr.evaluate(() => { try { loopClose(); } catch (e) {} }); await P.waitForTimeout(1200);
        await P.evaluate(() => { window.__POP_OFF = true; });
        n = await nlog(); m = await mlog(); if (sb) await P.touchscreen.tap(sb.x, sb.y); await P.waitForTimeout(1200);
        const p1 = judge(await rows(n), 'settings', 'in', await mrows(m));
        ok('PLANT P1 the engine off (the old moves): L1\'s judge turns the settings away (' + p1.said + ')', !p1.good);
        await P.evaluate(() => { try { BOHEMIA_SETTINGS.close(); } catch (e) {} window.__POP_OFF = false; }); await P.waitForTimeout(1200);
        await P.evaluate(() => BohemiaPop.slowly(3));
        n = await nlog(); m = await mlog(); if (sb) await P.touchscreen.tap(sb.x, sb.y); await P.waitForTimeout(1800);
        const p2 = judge(await rows(n), 'settings', 'in', await mrows(m));
        ok('PLANT P2 a slow clock (three times as long): the half-second judge turns it away (' + p2.said + ')', !p2.good);
        await P.evaluate(() => { BohemiaPop.slowly(1); try { BOHEMIA_SETTINGS.close(); } catch (e) {} }); await P.waitForTimeout(800);
      }
      ok(prof + ' E nothing thrown', !errs.length, errs.slice(0, 2).join(' | '));
    } catch (e) { ok(prof + ' the walk ran', false, e && e.stack); }
    await d.close();
  }
  console.log('EVERY SCREEN POPS OUT OF THE PHONE: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
