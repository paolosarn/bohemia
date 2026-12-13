/* ONE GAME, NO FLOATING STRIP (SWEEP ONE 12/13/26, ask row 1118; his standing screen laws 8, 9 and 16; the 9/20 law 19(a)(c);
   records/BOHEMIA_SWEEP_ONE_EVERYTHING_CONNECTED_12_13_26.md).
   Paolo 12/13: 'so many things that need to be connected a lot better so it stops annoying me... these inconsistencies is really
   breaking my heart.' MEASURED on the demo (BUILD 12/13e), upright and sideways: three surfaces carried a floating line of their own
   with no mouth: the map (#packline: 'THE FILTER IS DOWN. CLEAN WATER OPENS.'), every town and camp (#heard: 'THE COOK: Graciela
   Ochoa will work for you now. Find her in a town's hall.') and the fight's opening board (#say: 'THE TWO: 2 go. FIGHT when ready.').
   One leg per thing a machine can see, on the demo, upright and sideways:
     T1 a town: its last line is never drawn on the glass (the strip has no box), even with words in it
     T2 a town's line is a post on the phone: 'THE COOK: ...' reaches the phone's strip as the cook's post
     M1 the map: a boss's line ('THE FILTER is down. CLEAN WATER opens.') is not on the glass and reads in the phone's strip
     M2 the map: travel's running words ('Setting out: ...') are not posted (the phone's band says GOING)
     M0 PLANTED: with window.__LINE_ON_GLASS the map's strip is on the glass again, and M1's reading finds it (the leg can fail)
     C1 a camp (made with the phone's HEAL): no MAP plate on the glass; MAP is the phone band's key and it shows the map
     C2 the camp draws no 'TAP TO SKIP' plate on its ground
     F1 a fight's opening: no words on the board while the line-up stands on the phone
     F2 a fight's opening: what the setting says after a press ('Only inside the chalk.') reads on the phone's line-up page, not the board
     X  nothing threw
   node gates/one_game_no_floating_strip_gate.js */
'use strict';
const path = require('path');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
let pass = 0, fail = 0;
const ok = (n, c, x) => { c ? pass++ : fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (x !== undefined ? '  [' + x + ']' : '')); };
const COOK = "THE COOK: Graciela Ochoa will work for you now. Find her in a town's hall.";
const FILTER = 'THE FILTER is down. CLEAN WATER opens.';
/* is an element really on the glass: shown, at least 4 x 4 points, not see-through */
const ONGLASS = (sel) => { const e = document.querySelector(sel); if (!e) return false; const cs = getComputedStyle(e), r = e.getBoundingClientRect();
  return cs.display !== 'none' && cs.visibility !== 'hidden' && +cs.opacity > 0.05 && r.width >= 4 && r.height >= 4; };
(async () => {
  const errs = [];
  for (const prof of ['phone_portrait', 'phone_landscape']) {
    const tag = prof === 'phone_portrait' ? 'UPRIGHT' : 'SIDEWAYS';
    let d;
    try { d = await drive.open({ profile: prof, fog: true }); } catch (e) { ok(tag + ': the demo boots', false, String(e).slice(0, 120)); continue; }
    d.page.on('pageerror', e => errs.push(tag + ': ' + String(e.message).slice(0, 160)));
    const p = d.page, fr = d.fr;
    const strip = () => p.evaluate(() => ((document.querySelector('#bohphone .home .bpfd') || {}).textContent || '').replace(/\s+/g, ' '));
    const waitStrip = async (re) => { for (let i = 0; i < 16; i++) { const s = await strip(); if (re.test(s)) return s; await p.waitForTimeout(250); } return await strip(); };
    try {
      /* the stranger's game: a new game starts in a town */
      for (let i = 0; i < 80; i++) { await p.waitForTimeout(500); if (await fr.evaluate(() => !!(window.__FRESH_START && window.__FRESH_START.at) && typeof loopOpenTown === 'function').catch(() => false)) break; }
      for (let i = 0; i < 40; i++) { const g = await p.evaluate(() => { const w = document.getElementById('mainmaker'); if (!w) return 'gone'; if (w.dataset.armed !== '1') return null; const k = w.querySelector('.go'), r = k && k.getBoundingClientRect(); return r && r.width ? { x: r.x + r.width / 2, y: r.y + r.height / 2 } : null; }).catch(() => null);
        if (g === 'gone') break; if (g) await p.touchscreen.tap(g.x, g.y); await p.waitForTimeout(500); }
      let sf = null;
      for (let i = 0; i < 80 && !sf; i++) {
        for (const f of p.frames().filter(f => /BOHEMIA_SETTLEMENT_SCREEN/.test(f.url()))) { if (await f.evaluate(() => !!(window.BohemiaSettlement && BohemiaSettlement.state && BohemiaSettlement.state.place)).catch(() => false)) { sf = f; break; } }
        if (!sf) await p.waitForTimeout(500); }
      await p.waitForTimeout(2500);
      if (!sf) ok('T1 ' + tag + ': a town opened', false, 'no town');
      else {
        await sf.evaluate((t) => { document.getElementById('heard').textContent = t; }, COOK); await p.waitForTimeout(200);
        const t1 = await sf.evaluate(ONGLASS, '#heard');
        ok('T1 ' + tag + ': a town\'s last line is never drawn on the glass, even with words in it', !t1, t1 ? 'the strip is on the glass' : 'no box');
        await sf.evaluate(() => { document.getElementById('heard').textContent = ''; });
        const h = await sf.evaluate((t) => { try { const r = window.parent.ctLineToPhone(t); return r ? (r.handle || r.who) : null; } catch (e) { return 'THREW ' + e.message; } }, COOK);
        const s2 = await waitStrip(/Graciela/);
        ok('T2 ' + tag + ': a town\'s line is a post on the phone, from the cook', h === '@cook' && /Graciela Ochoa will work for you now/.test(s2), h + ' / strip: ' + s2.slice(0, 90));
        await p.evaluate(() => { try { const l = document.querySelector('#bohphone.on .bpctx.town .lv'); if (l) l.click(); } catch (e) {} }); await p.waitForTimeout(3000);
      }
      /* the map */
      await fr.evaluate((t) => { travelSay(t); }, FILTER); await p.waitForTimeout(300);
      const m1g = await fr.evaluate(ONGLASS, '#packline'), s1 = await waitStrip(/CLEAN WATER/);
      ok('M1 ' + tag + ': the map\'s line is not on the glass and reads in the phone\'s strip', !m1g && /CLEAN WATER opens/.test(s1), (m1g ? 'ON THE GLASS; ' : '') + 'strip: ' + s1.slice(0, 90));
      const m2 = await fr.evaluate(() => { travelSay('Setting out: 5 blocks, about 1 h.'); return (window.__LINE_TO_PHONE || []).some(q => /^Setting out/.test(q.txt)); });
      ok('M2 ' + tag + ': travel\'s running words are not posted (the phone\'s band says it)', !m2, m2 ? 'posted' : 'not posted');
      const m0 = await fr.evaluate(async (ONG) => { window.__LINE_ON_GLASS = true; travelSay('a planted line on the glass'); await new Promise(r => setTimeout(r, 120));
        const on = (new Function('return (' + ONG + ')'))()('#packline'); window.__LINE_ON_GLASS = false; travelSay(''); await new Promise(r => setTimeout(r, 120)); return on; }, ONGLASS.toString());
      ok('M0 ' + tag + ': PLANTED, the old strip on the glass is found by M1\'s reading', m0 === true, m0 ? 'found' : 'NOT found');
      /* a camp (BUILD 12/13h): the phone's HEAL makes camp; its MAP is the phone band's key, the plate on the glass none, no TAP TO SKIP */
      await fr.evaluate(drive.offTheTown).catch(() => null); await p.waitForTimeout(800);   /* a camp on a town's edge is the town's bed: off its ground first */
      const heal = await p.evaluate(() => { const b = document.querySelector('#bohphone .bptwo button[data-app="heal"]'); if (!b) return null; const r = b.getBoundingClientRect(); return r.width > 4 ? { x: r.x + r.width / 2, y: r.y + r.height / 2 } : null; });
      if (heal) await p.touchscreen.tap(heal.x, heal.y);
      let csf = null;
      for (let i = 0; i < 60 && !csf; i++) { await p.waitForTimeout(500);
        for (const f of p.frames().filter(f => /BOHEMIA_SETTLEMENT_SCREEN/.test(f.url()))) { if (await f.evaluate(() => !!document.getElementById('camppeek')).catch(() => false)) { csf = f; break; } } }
      if (!csf) ok('C1 ' + tag + ': a camp made from the phone\'s HEAL', false, heal ? 'no camp' : 'no HEAL on the phone');
      else {
        await p.waitForTimeout(1200);
        const plate = await csf.evaluate(ONGLASS, '#camppeek');
        const key = await p.evaluate(() => { const b = document.querySelector('#bohphone .bpctx.camp .mp'); if (!b) return null; const r = b.getBoundingClientRect(), ph = document.getElementById('bohphone').getBoundingClientRect();
          return getComputedStyle(b).display !== 'none' && r.width > 4 ? { x: r.x + r.width / 2, y: r.y + r.height / 2, inside: r.left >= ph.left - 2 && r.right <= ph.right + 2 && r.top >= ph.top - 2 && r.bottom <= ph.bottom + 2 } : null; });
        if (key) await p.touchscreen.tap(key.x, key.y);
        await p.waitForTimeout(1500);
        const peek = await fr.evaluate(() => !!(window.BohemiaCampMap && BohemiaCampMap.peeking())).catch(() => false);
        ok('C1 ' + tag + ': a camp: no MAP plate on the glass; MAP is the phone band\'s key, inside the phone, and a tap on it shows the map with the camp standing', !plate && !!key && key.inside && peek,
          'plate on glass ' + plate + ', key ' + JSON.stringify(key) + ', peek ' + peek);
        await fr.evaluate(() => { try { const b = document.getElementById('campback'); if (b) b.click(); } catch (e) {} }); await p.waitForTimeout(800);
        await p.evaluate(() => { try { const b = document.querySelector('#bohphone .bpctx .rd'); if (b && getComputedStyle(b).display !== 'none') b.click(); } catch (e) {} });
        await fr.evaluate(() => { try { if (window.BohemiaMapCamp && BohemiaMapCamp.on()) BohemiaMapCamp.break(); } catch (e) {} }); await p.waitForTimeout(2500);
      }
      const src = require('fs').readFileSync(path.join(ROOT, 'slices/bohemia_camp_look.js'), 'utf8');
      ok('C2 ' + tag + ': the camp draws no \'TAP TO SKIP\' plate on its ground (a tap still skips)', src.indexOf("'TAP TO SKIP'") < 0, src.indexOf("'TAP TO SKIP'") < 0 ? 'none' : 'still drawn');
      /* the fight's opening */
      const ff = await drive.roadFightOffTheTown(d, null, 70000).catch(() => null);
      if (!ff) ok('F1 ' + tag + ': a fight opened off the town', false, 'no fight');
      else {
        for (let i = 0; i < 60; i++) { if (await ff.evaluate(() => FIGHT.S.deploy && typeof UI !== 'undefined' && performance.now() > (UI.openUntil || 0)).catch(() => false)) break; await p.waitForTimeout(250); }
        await p.waitForTimeout(2500);
        const f1 = await ff.evaluate((ONG) => ({ deploy: !!FIGHT.S.deploy, phone: !!(window.BohemiaLinesStrip && BohemiaLinesStrip.inPhone()), glass: (new Function('return (' + ONG + ')'))()('#say'), words: document.getElementById('say').textContent }), ONGLASS.toString());
        ok('F1 ' + tag + ': no words on the board while the line-up stands on the phone', f1.deploy && f1.phone && !f1.glass, JSON.stringify(f1));
        /* the setting says a line (the fight's own words for a man let go outside the chalk); a line some later moment replaced is said
           again, so the leg reads where a line goes, not a race; the board must never carry it on any read */
        let f2p = null, f2b = false;
        for (let i = 0; i < 16; i++) {
          const b = await ff.evaluate((ONG) => { const e = document.getElementById('say'); if (!/inside the chalk/.test(e.textContent)) say(OUTSIDE_SAY); return (new Function('return (' + ONG + ')'))()('#say'); }, ONGLASS.toString());
          f2b = f2b || b; await p.waitForTimeout(250);
          f2p = await p.evaluate(() => { const e = document.querySelector('#bohphone .lu .lusay'); if (!e) return null; const r = e.getBoundingClientRect(); return { t: e.textContent, h: Math.round(r.height) }; });
          if (f2p && /inside the chalk/.test(f2p.t)) break;
        }
        ok('F2 ' + tag + ': what the setting says reads on the phone\'s line-up page, not on the board', !f2b && !!f2p && /inside the chalk/.test(f2p.t) && f2p.h > 4, 'board: ' + f2b + ' phone: ' + JSON.stringify(f2p));
      }
    } catch (e) { ok(tag + ': the walk ran', false, e && e.message); }
    await d.close();
  }
  ok('X nothing threw', errs.length === 0, errs.slice(0, 2).join(' | '));
  console.log('=== ONE GAME, NO FLOATING STRIP: ' + pass + ' passed, ' + fail + ' failed ===');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('  FAIL the gate threw: ' + (e && e.stack || e)); console.log('=== ONE GAME, NO FLOATING STRIP: ' + pass + ' passed, ' + (fail + 1) + ' failed ==='); process.exit(1); });
