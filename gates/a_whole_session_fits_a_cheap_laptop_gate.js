#!/usr/bin/env node
/* __BOHEMIA_SOLO__ -- THIS GATE READS THE BROWSER'S MEMORY, SO IT RUNS WITH THE BOX TO ITSELF (gates/bohemia_gates.py reads the marker).
   ============================================================================
   A WHOLE SESSION FITS A CHEAP LAPTOP (PLUMBER 15, 12/4/26; VAMILY rule 512(c), Paolo 12/4: 'I just like being able to quickly play
   test it and I love that like the lower quality like the more accessible... helps people like with cheap ass like laptop, laptops or
   whatever like still playing stuff'; the budget the rule names: 'the memory a whole session uses about half of today's (measured 763
   of the iPhone's 768 MB going in and out of towns, 12/2; the target is a cheap 4 GB laptop's browser tab, about 400 MB)... A gate
   refuses any build that grows past a budget'; ask row 866, EYES 4: 'the hall's hire figures remake their sheets... the hall freezes
   0.7 s'). records/BOHEMIA_PLUMBER_FIFTEEN_A_WHOLE_SESSION_ON_A_CHEAP_LAPTOP_12_4_26.md.
   HIS SESSION, WALKED THE WAY A PHONE CARRIES IT: the demo upright, the bench's valley with the dark lifted (a late game), the way into each fight on the
   CPU slowed 4x, NOTHING COLLECTED (a phone collects when it likes), the iPhone's count (tools/bohemia_iphone_count.js: canvases,
   bitmaps, and a picture unpacked once something drew or showed it, once per address) read every 400 ms: two fights in a row, a town
   whose hall he opens, a town, a hall, a town, a hall, two fights, a town, a hall, a town, a hall, a town (4 fights, 10 town visits,
   5 halls opened with a real tap and their men drawn).
     W1 the whole session walked, every hall opened with its men drawn
     C1 NO CRASH, NO RELOAD
     S1 THE SESSION'S MOST (rule 512(c)): every step's most at most the ratchet (gates/BOHEMIA_SESSION_BUDGET.json most_mb, only down);
        the target, 400 MB, printed with the gap left to it. The gate walks the bench's valley with the dark lifted (the driver's way
        from gates/: the whole valley lit, a late game's map, the worst case). MEASURED: main 22af9cc58 718 MB (a hall; its fights 587
        to 715); this build 502, 563, 581 over three walks (which people the map has drawn when a step peaks moves it)
     S2 THE MAP AT REST: what is left on the map after every step, before anything is collected, at most the ratchet's rest_mb (main
        362 -> 657 MB over the session: every hall's sheets stayed behind; this build 437 -> 495, the map's own people sheets)
     S3 THE WAY IN HOLDS ONE SET OF SHEETS: in no reading of any fight step are the map's people and idle sheets alive while the
        fight's page holds its own (main: 129 to 169 MB of the map's beside the fight's for 5 to 7 s of every way in; the map now
        lets go the moment the fight is built under the zoom's last picture, BOHEMIA_ALPHA_0_9.html nfMapLetsGoAtTheBuild, THE MAP LETS GO AS THE FIGHT IS BUILT)
     H1 THE HALL UNPACKS NO WHOLE SHEET: over the session the town screen loaded no whole fight sheet (main before 12/4zzn: 91 to 244
        pictures of whole sheets made at one hall opening, 330 alive, unpacked on the page's thread, the count 938 MB at a hall; PLUMBER
        14 B's reader, slices/bohemia_sheets.js, draws each man from his sheet's atlas, decoded off the thread)
   AND A SECOND BOOT (the CPU at its own speed), the claims that it plays the same:
     H2 THE SAME STILL: the idles held off so every man is a still, the hall's cards drawn from the atlas and from the whole sheet
        (window.__SHEETS_WHOLE_ONLY) are the same pixels, card for card (a hash of every byte)
     H3 PLANT the whole sheets (__SHEETS_WHOLE_ONLY): H1's test reads red
     M1 THE MAP IS NOT SEEN WHEN IT LETS GO: the moment the map lets its sheets go on the way into a road fight, the zoom's own
        pictures of the map (bohemia_motion.js picOf, fully opaque, shown) cover all 45 points of a 5 x 9 grid on the glass
        (a pixel test was tried: two shots in a row already differ by 2.6 million pixels while the zoom moves, so it read noise)
     M2 PLANT the same reading on the open map (nothing over it): points uncovered (M1's test can see the map)
     M3 PLANT the old way (window.__MAP_LETS_GO_AT_LANDING): S3's test reads red (the map's sheets alive beside the fight's)
     P5 A FINISHED FIGHT LEAVES NO PAGE BEHIND: home from a road fight and collected, at most one fight page alive (the camp's warm
        page, CAMP FOUR's HEAL) and no spoils page. MEASURED (a heap snapshot after four fights and five towns): main kept 3 fight
        pages and 2 spoils pages; the holders were the carcass list (made by the fight array's own filter and map, kept in
        G.lastEncounter), the watcher's list of pages (BohemiaPops, pruned only when a new page armed), the materials' once-a-session
        values and the wear masks (objects of the page that made them, kept on the top page), and the phone's fight buttons (their
        clicks held the fight's controller): now 0
     P6 PLANT the shell's old keeping (__SHELL_LIST_OFF, __POPS_KEEP_GONE) on the same fight: P5's test reads red
   About 10 minutes. node gates/a_whole_session_fits_a_cheap_laptop_gate.js [--no-plant]
   ============================================================================ */
'use strict';
const path = require('path');
const fs = require('fs');
const ROOT = path.dirname(__dirname);
const HP = require(path.join(ROOT, 'tools', 'bohemia_his_path.js'));
const IC = require(path.join(ROOT, 'tools', 'bohemia_iphone_count.js'));
const D = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
const BUDGET = JSON.parse(fs.readFileSync(path.join(ROOT, 'gates', 'BOHEMIA_SESSION_BUDGET.json'), 'utf8'));
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + w + ']' : '')); };
const PLAN = 'ffHTHTHffTHTHT', OVERLAP_MB = 8;

/* the shell's own frame and the map's: a road fight handed to the map, as his_path does */
const roadFight = (fr) => fr.evaluate(() => { try { HUNT = null; } catch (_e) {} try { contactClear(); } catch (_e) {} const pm = partyMath('job', { skulls: 1 }), roster = []; for (let i = 0; i < pm.count; i++) roster.push({ arch: 'human' });
  cityHandOver({ type: 'BOHEMIA_CITY_ENCOUNTER', label: 'A road crew', faction: null, draft: true, roster, party: pm, street: true, why: 'party:memflat', at: { gx: city.x + 2, gy: city.y + 1 }, __deal: 424242 }); });
const waitFor = async (fn, ms, step) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { try { const v = await fn(); if (v) return v; } catch (e) {} await sleep(step || 200); } return null; };

(async () => {
  const a = process.argv.slice(2), plant = !a.includes('--no-plant');
  const steps = HP.planSteps(PLAN, 1);
  const R = await HP.walk({ steps, throttle: 4, collect: false, whoAt: 0, label: 'demo' });   /* from gates/: the bench's valley, the dark lifted */
  const g = R.filter(r => !r.err), walked = g.length === steps.length && !R.some(r => r.err);
  const halls = g.filter(r => r.kind === 'hall'), fights = g.filter(r => r.kind === 'fight');
  ok('W1 the whole session walked: ' + fights.length + ' fights and ' + g.filter(r => r.kind !== 'fight').length + ' town visits, ' + halls.length + ' halls opened with a real tap and their men drawn',
    walked && halls.length === 5 && halls.every(r => r.hall && r.hall.opened && (r.hall.figs || []).length > 0 && r.hall.figs.every(f => f !== 'undrawn')),
    (R.filter(r => r.err)[0] || {}).err || halls.map(r => r.town).join(' | '));
  ok('C1 NO CRASH, NO RELOAD over the session', R.crash() === 0 && R.loads() === (g[0] || {}).loads, 'crashes ' + R.crash() + ', page loads ' + R.loads());
  const most = g.reduce((q, r) => Math.max(q, (r.pk || {}).all || 0), 0), most13 = g.reduce((q, r) => Math.max(q, (r.pk || {}).all13 || 0), 0);
  const byStep = g.map(r => r.kind[0] + r.k + ':' + Math.round((r.pk || {}).all || 0)).join(' ');
  ok('S1 THE SESSION\'S MOST (rule 512(c)): every step\'s most at most ' + BUDGET.most_mb + ' MB (the ratchet, only down; the target ' + BUDGET.target_mb + ' MB, a cheap laptop\'s tab)',
    walked && most > 0 && most <= BUDGET.most_mb,
    'the most ' + Math.round(most) + ' MB' + (most > BUDGET.target_mb ? ', ' + Math.round(most - BUDGET.target_mb) + ' over the target' : ', inside the target') + ' (PLUMBER 13\'s count, every picture unpacked: ' + Math.round(most13) + '); ' + byStep);
  const rest = g.reduce((q, r) => Math.max(q, r.rawAll || 0), 0);
  ok('S2 THE MAP AT REST: what is left on the map after every step, nothing collected, at most ' + BUDGET.rest_mb + ' MB (the ratchet, only down)', walked && rest > 0 && rest <= BUDGET.rest_mb,
    'left ' + g.map(r => r.rawAll).join(' ') + ' MB');
  const ovl = fights.map(r => Math.round((r.pk || {}).ovl || 0));
  ok('S3 THE WAY IN HOLDS ONE SET OF SHEETS: in no reading of a fight step are the map\'s sheets alive (over ' + OVERLAP_MB + ' MB) beside the fight\'s own', walked && fights.length === 4 && ovl.every(x => x <= OVERLAP_MB),
    'the map\'s bitmaps alive while the fight\'s page held 20 MB or more: ' + ovl.join(' ') + ' MB');
  const wholes = halls.map(r => (r.hall || {}).wholes);
  ok('H1 THE HALL UNPACKS NO WHOLE SHEET: over the session the town screen loaded no whole fight sheet (each man from his sheet\'s atlas, PLUMBER 14 B\'s reader)', walked && wholes.length === 5 && wholes.every(x => x === 0),
    'whole sheets loaded, counted after each hall: ' + wholes.join(' ') + '; atlases ' + halls.map(r => ((r.hall || {}).sheets || {}).atlas).join(' '));
  const top = g.filter(r => r.pk && r.pk.whoAll).sort((x, y) => y.pk.whoAll.sum - x.pk.whoAll.sum)[0];
  if (top) console.log('  WHO at the session\'s biggest step (' + top.kind + ' ' + top.k + ', ' + Math.round(top.pk.whoAll.sum) + ' MB):\n' + IC.whoLines(top.pk.whoAll, 5));

  /* THE SECOND BOOT: the same still to the pixel, the map unseen when it lets go, and the plants */
  const d = await D.open({ profile: 'phone_portrait', door: 180000, engage: true, pages: true, gpu: true, throttle: 1, arm: IC.REG });
  const p = d.page, fr = d.fr;
  try {
    await sleep(3000); await fr.evaluate(() => { try { loopClose(); } catch (e) {} }); await sleep(2000);
    const towns = await fr.evaluate(() => { const bs = ctBases(); return Object.keys(bs).map(n => ({ name: n, x: bs[n].x | 0, y: bs[n].y | 0, d: Math.abs((bs[n].x | 0) - city.x) + Math.abs((bs[n].y | 0) - city.y) })).sort((x, y) => x.d - y.d); });
    let H2 = null, H3 = null;
    for (const t of towns.slice(0, 3)) {
      await fr.evaluate((t) => { try { loopOpenTown({ name: t.name, x: t.x, y: t.y, tier: mapTierOf(t.name) }); } catch (e) {} }, t);
      const sf = await waitFor(async () => { for (const c of fr.childFrames()) { if (/SETTLEMENT/.test(c.url()) && await c.evaluate(() => typeof BohemiaSettlement !== 'undefined' && !!BohemiaSettlement.where('hall')).catch(() => false)) return c; } return null; }, 30000);
      if (!sf) { await fr.evaluate(() => { try { loopClose(); } catch (e) {} }); await sleep(1500); continue; }
      await sleep(2000);
      const cards = async (old) => {
        await sf.evaluate((old) => { window.__SHEETS_WHOLE_ONLY = old; try { BohemiaSheets.releaseAll(HIRE_IMS); } catch (e) {} HIRE_IMS = {}; if (!window.__HAS0) window.__HAS0 = BohemiaIdles.has; BohemiaIdles.has = function () { return false; }; }, old);
        /* a real tap where the hall stands, again if the sheet did not open (the town still laying itself out), at most three */
        for (let k = 0; k < 3; k++) { const fb = await (await sf.frameElement()).boundingBox(), q = await sf.evaluate(() => BohemiaSettlement.where('hall'));
          await p.mouse.click(fb.x + q.x, fb.y + q.y);
          if (await waitFor(() => sf.evaluate(() => !!document.querySelector('#sbody .hire canvas.hfig')), 8000)) break; await sleep(1500); }
        await waitFor(() => sf.evaluate(() => { const c = [...document.querySelectorAll('#sbody .hire canvas.hfig')]; return c.length && c.every(x => x.dataset.drawn); }), 20000);
        await sleep(2500);
        const out = await sf.evaluate(() => [...document.querySelectorAll('#sbody .hire canvas.hfig')].map(c => { const x = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let h = 0, n = 0;
          for (let i = 0; i < x.length; i++) { h = (Math.imul(h, 31) + x[i]) | 0; if (i % 4 === 3 && x[i]) n++; } return { look: c.dataset.look, idle: c.dataset.idle, held: c.dataset.held, px: h + ':' + n }; }));
        await sf.evaluate(() => { const c = document.getElementById('close'); if (c) c.click(); }); await sleep(1000);
        return out;
      };
      const made0 = await sf.evaluate(() => window.BohemiaSheets ? BohemiaSheets.stats.whole : 0);
      const nw = await cards(false), od = await cards(true);
      const made1 = await sf.evaluate(() => window.BohemiaSheets ? BohemiaSheets.stats.whole : 0);
      await sf.evaluate(() => { window.__SHEETS_WHOLE_ONLY = false; try { BohemiaSheets.releaseAll(HIRE_IMS); } catch (e) {} HIRE_IMS = {}; if (window.__HAS0) BohemiaIdles.has = window.__HAS0; });
      H2 = { town: t.name, n: nw.length, same: nw.length > 0 && od.length === nw.length && nw.every((x, i) => x.idle === 'still' && x.look === od[i].look && x.px === od[i].px), stills: nw.filter(x => x.idle === 'still').length, guns: nw.filter(x => x.held === '1').length,
        diff: nw.map((x, i) => x.px === (od[i] || {}).px ? '=' : 'x').join('') };
      H3 = { made: made1 - made0 };
      await fr.evaluate(() => { try { loopClose(); } catch (e) {} }); await sleep(2500);
      break;
    }
    ok('H2 THE SAME STILL: every man in the hall as a still, from his atlas and from his whole sheet (the old way), the same pixels, card for card', !!H2 && H2.same,
      H2 ? H2.town + ': ' + H2.n + ' men, ' + H2.stills + ' stills, ' + H2.guns + ' with his gun over him; ' + H2.diff : 'no hall reached');
    ok('H3 PLANT the whole sheets (__SHEETS_WHOLE_ONLY, the reader never the atlas): H1\'s test reads red', !!H3 && H3.made > 0, H3 ? 'whole sheets loaded the old way: ' + H3.made : 'no hall reached');

    /* M1: the moment the map lets go on the way into a fight, the glass with and without the map's frame */
    /* what covers the glass: the zoom's own pictures of the map (bohemia_motion.js picOf, class 'map'), each counted where it is
       fully opaque (its own opacity and every parent's at 1, shown); 45 points on the glass, each inside one of them or not */
    const covered = () => p.evaluate(() => { const W = innerWidth, H = innerHeight, R = [];
      document.querySelectorAll('canvas.map').forEach(c => { if (!c.isConnected || !c.width) return; let o = 1, q = c;
        while (q && q.nodeType === 1) { const cs = getComputedStyle(q); if (cs.visibility === 'hidden' || cs.display === 'none') { o = 0; break; } o *= +cs.opacity; q = q.parentElement; }
        if (o >= 0.999) R.push(c.getBoundingClientRect()); });
      let miss = 0; for (let i = 0; i < 5; i++) for (let j = 0; j < 9; j++) { const x = (i + .5) * W / 5, y = (j + .5) * H / 9; if (!R.some(r => x >= r.left && x <= r.right && y >= r.top && y <= r.bottom)) miss++; }
      return { pics: R.length, miss }; });
    await fr.evaluate(() => { const o = window.__mapSheetsLetGo; window.__LG_SEEN = 0; window.__mapSheetsLetGo = function () { const n = o.apply(this, arguments); if (!window.__LG_SEEN) { window.__LG_SEEN = performance.now(); try { window.__LG_STATE = window.parent.BohemiaMotion.dive.state(); } catch (e) {} } return n; }; });
    await roadFight(fr);
    const seen = await waitFor(() => fr.evaluate(() => window.__LG_SEEN || 0), 60000, 15);
    const st = await fr.evaluate(() => window.__LG_STATE || null);
    const cv0 = seen ? await covered() : null;
    ok('M1 THE MAP IS NOT SEEN WHEN IT LETS GO: on the way into a road fight, the zoom\'s own opaque pictures of the map cover all 45 points of the glass', !!cv0 && cv0.pics > 0 && cv0.miss === 0 && st !== 'off',
      'the zoom ' + st + '; ' + (cv0 ? cv0.pics + ' opaque pictures, ' + cv0.miss + ' of 45 points uncovered' : 'never let go'));
    /* the fight home, then the plants */
    const fightUp = async () => { const h = await p.$('#fightFrame'); const c = h && await h.contentFrame(); return c && await c.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!FIGHT.S.board && FIGHT.S.units.length > 0).catch(() => false) ? c : null; };
    const home = async () => { const f = await waitFor(fightUp, 90000); if (!f) return false; await waitFor(() => p.evaluate(() => !window.NFC || NFC.state === 'off'), 20000); await sleep(800);
      await f.evaluate(() => { FIGHT.S.units.forEach(u => { if (u.side === 'them') u.dead = true; }); FIGHT.S.over = true; FIGHT.S.result = 'won'; try { showOver('won'); } catch (e) {} });
      await waitFor(() => p.evaluate(() => !!(window.SPOILS && SPOILS.frame) || !document.getElementById('fightFrame')), 60000); await sleep(800);
      await p.evaluate(() => { try { if (window.SPOILS && SPOILS.frame && typeof spoilsLeave === 'function') spoilsLeave(); else if (typeof nfHome === 'function') nfHome(); } catch (e) {} });
      return !!(await waitFor(() => p.evaluate(() => !document.getElementById('fightFrame') && !document.body.classList.contains('nf-on') && (!window.BohemiaMotion || BohemiaMotion.dive.state() === 'off')), 90000)); };
    const back = await home(); await sleep(3000);
    /* P5: the fight home, a collection: the pages alive (each page's own tag, tools/bohemia_iphone_count.js PAGES) */
    const pagesNow = async () => { await d.cdp.send('HeapProfiler.enable').catch(() => {}); for (let i = 0; i < 2; i++) { await d.cdp.send('HeapProfiler.collectGarbage').catch(() => {}); await sleep(300); } return p.evaluate(IC.PAGES); };
    const finished = (pg) => ((pg.by || {})['BOHEMIA_FIGHT.html'] || 0) + ((pg.by || {})['BOHEMIA_SPOILS_SCREEN.html'] || 0);
    const pg5 = back ? await pagesNow() : null;
    ok('P5 A FINISHED FIGHT LEAVES NO PAGE BEHIND: home from a road fight and collected, at most one fight page alive (the camp\'s warm one) and no spoils page', !!pg5 && finished(pg5) <= 1 && !((pg5.by || {})['BOHEMIA_SPOILS_SCREEN.html']),
      pg5 ? 'alive: ' + JSON.stringify(pg5.by) : 'never home');
    if (plant) {
      /* M2: the same reading with nothing over the map: points uncovered */
      await fr.evaluate(() => { window.__LG_SEEN = 0; });
      const o2 = await covered();
      ok('M2 PLANT the same reading on the open map (nothing over it): points of the glass uncovered (M1\'s test can see the map)', back && o2.miss > 0, 'home ' + back + '; ' + o2.pics + ' opaque pictures, ' + o2.miss + ' of 45 points uncovered');
      /* M3: the old way, the map let go only at the landing: its sheets alive beside the fight's */
      await p.evaluate(() => { window.__MAP_LETS_GO_AT_LANDING = true; });
      let ovl = 0, run = true; const samp = (async () => { while (run) { try { const s = await p.evaluate(IC.SAMPLE); const bp = s.bmPage || {}, m = (bp['BOHEMIA_CITY_WORLD.html'] || [0])[0], f = (bp['BOHEMIA_FIGHT.html'] || [0])[0]; if (f >= 20) ovl = Math.max(ovl, m); } catch (e) {} await sleep(250); } })();
      await roadFight(fr); const up = await waitFor(fightUp, 90000); await waitFor(() => p.evaluate(() => !window.NFC || NFC.state === 'off'), 20000); await sleep(1500);
      run = false; await samp; await p.evaluate(() => { window.__MAP_LETS_GO_AT_LANDING = false; });
      ok('M3 PLANT the old way (__MAP_LETS_GO_AT_LANDING): S3\'s test reads red (the map\'s sheets alive beside the fight\'s)', !!up && ovl > OVERLAP_MB, 'the map\'s bitmaps alive while the fight\'s held 20 MB or more: ' + ovl + ' MB');
      /* P6: the same fight taken home with the shell's old keeping (the carcass list made by the fight's own map, the watcher's list
         pruned only by the next page): the finished fight's page is kept */
      await p.evaluate(() => { window.__SHELL_LIST_OFF = true; window.__POPS_KEEP_GONE = true; });
      const back6 = await home(); await sleep(2000); const pg6 = back6 ? await pagesNow() : null;
      await p.evaluate(() => { window.__SHELL_LIST_OFF = false; window.__POPS_KEEP_GONE = false; });
      ok('P6 PLANT the shell\'s old keeping (__SHELL_LIST_OFF, __POPS_KEEP_GONE): P5\'s test reads red (the finished fight\'s pages kept)', !!pg6 && finished(pg6) > 1, pg6 ? 'alive: ' + JSON.stringify(pg6.by) : 'never home');
    }
  } finally { try { await d.close(); } catch (e) {} }
  console.log('\nA WHOLE SESSION FITS A CHEAP LAPTOP: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); console.log('\nA WHOLE SESSION FITS A CHEAP LAPTOP: ' + pass + ' passed, ' + (fail + 1) + ' failed'); process.exit(1); });
