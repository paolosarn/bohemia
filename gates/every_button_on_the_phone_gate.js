#!/usr/bin/env node
/* ============================================================================
   EVERY BUTTON ON THE PHONE (PHONE ONE, 12/12/26; VAMILY rule 238(a)(b)(e)(h), ask row 1089).
   Paolo 10/26 (rule 238(a)): 'all the buttons are gonna be on the iPhone... all buttons will be on the phone so we're gonna have to make
   things tinier, and that's OK, don't be scared to do that'. Paolo 12/12, his screenshot of the fight's opening with the line-up strip
   and the CAMP box beside the phone (records/paolo_screens/BOHEMIA_PAOLO_THE_LINE_UP_IS_NOT_IN_THE_PHONE_12_12_26.png): 'How many times
   have I told you anything that's a clickable button can be in the phone, especially since there's nothing to do in the phone before
   I'm actually in control of the guys... you say you write these laws, but I don't know if you're not checking them.'
   THE ROOT: rule 238 had no machine gate for six weeks. This is it.

   On the demo, a stranger's new game, real touches, at a phone's size upright (390 x 844) and on its side (844 x 390); the instrument is
   tools/bohemia_every_button_on_the_phone.js: every thing a finger can press right now (a button, a link, an input, [role=button], .act,
   [onclick], a tab stop, anything drawn with a pointing finger), really there for a finger (shown, on the glass, what the glass hands a
   finger at its box), and OUTSIDE the phone's real box. The named allow-list: the board's tiles, the town's buildings, the map itself,
   the hover card (238(a), 238(h)).
     B0 <size> PLANTED: a button laid on the map beside the phone is found (the instrument can see)
     B1 <size> a town: every press on the phone
     B2 <size> the map: every press on the phone
     B3 <size> the fight's opening (the line-up, before turn one): every press on the phone, and THE LINE-UP IS THE PHONE'S SCREEN
               (his saved lines, + NEW and CAMP in the phone; nothing of them on the board)
     B4 <size> a fight turn, his man up: every press on the phone, and the phone is the fight's own keys again (no line-up)
     B5 <size> the phone is one size on the map, in the town, at the opening and on his turn (238(b): THE PHONE NEVER GROWS)
     B7 <size> THE DEBT ONLY SHRINKS: a road event's card on the map: its choices (3) are the only presses outside the phone (the sweep's
               open find, the record s3; the next job moves them onto the phone, then this leg asks for none)
     B6 <size> FORMATIONS TWO's line-up works whole on the phone (rule 600): + NEW, a face at CAMP tapped in, a man dragged off the board
               onto the phone's CAMP (a real finger), a man tapped then CAMP tapped, the main man always goes, the name typed, the X twice
   node gates/every_button_on_the_phone_gate.js [--only phone_portrait|phone_landscape] [--probe]   (about 4 min)
   --probe prints every press outside the phone, allowed or not, and never fails (the sweep's before and after).
   ============================================================================ */
'use strict';
const path = require('path');
const ROOT = path.dirname(__dirname);
const drive = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
const { outside, say } = require(path.join(ROOT, 'tools', 'bohemia_every_button_on_the_phone.js'));
let pass = 0, fail = 0;
const PROBE = process.argv.includes('--probe');
const SHOOT = process.argv.indexOf('--shoot') >= 0 ? process.argv[process.argv.indexOf('--shoot') + 1] : null;   /* --shoot <folder>: a picture at every step (rule 565's before and after) */
const ok = (n, c, w) => { if (c || PROBE) pass++; else fail++; console.log((c ? '  ok   ' : (PROBE ? '  ---  ' : '  FAIL ')) + n + (w != null ? '  [' + w + ']' : '')); };
const ONLY = process.argv.indexOf('--only') >= 0 ? process.argv[process.argv.indexOf('--only') + 1] : null;
const PROFILES = ONLY ? [ONLY] : ['phone_portrait', 'phone_landscape'];
const NAME = { phone_portrait: 'UPRIGHT 390 x 844', phone_landscape: 'ON ITS SIDE 844 x 390', laptop: 'LAPTOP 1366 x 768' };
const all = m => PROBE ? (m.out.length ? m.out.map(u => '\n        ' + u.frame + ' ' + u.tag + (u.id ? '#' + u.id : '') + (u.cls ? ' .' + u.cls : '') + ' "' + u.text + '" @' + u.box.join(',')).join('') : ' nothing outside') + (m.allowed.length ? '\n        allowed: ' + m.allowed.map(a => a.frame + ' ' + a.tag + (a.id ? '#' + a.id : '')).join(', ') : '') : say(m);

async function run(prof) {
  const tag = NAME[prof] || prof; console.log('-- ' + tag);
  const d = await drive.open({ fog: true, profile: prof }); const fr = d.fr, page = d.page;
  const tap = async (x, y) => page.touchscreen.tap(x, y);
  const phoneBox = () => page.evaluate(() => { const e = document.getElementById('bohphone'); if (!e) return null; const r = e.getBoundingClientRect(); return [r.width, r.height].map(v => Math.round(v * 10) / 10).join(' x '); });
  const sizes = [];
  const shot = async (n) => { if (!SHOOT) return; require('fs').mkdirSync(SHOOT, { recursive: true }); await page.screenshot({ path: path.join(SHOOT, prof + '_' + n + '.png') }).catch(() => {}); };
  try {
    for (let i = 0; i < 80; i++) { await page.waitForTimeout(500); if (await fr.evaluate(() => !!(window.__FRESH_START && window.__FRESH_START.at) && typeof loopOpenTown === 'function').catch(() => false)) break; }
    for (let i = 0; i < 40; i++) { const g = await page.evaluate(() => { const w = document.getElementById('mainmaker'); if (!w) return 'gone'; if (w.dataset.armed !== '1') return null; const k = w.querySelector('.go'), r = k && k.getBoundingClientRect(); return r && r.width > 4 ? { x: r.x + r.width / 2, y: r.y + r.height / 2 } : null; }).catch(() => null);
      if (g === 'gone') break; if (g) await tap(g.x, g.y); await page.waitForTimeout(500); }
    for (let i = 0; i < 30; i++) { if (await fr.evaluate(() => !!(window.__START_IN_TOWN && window.__START_IN_TOWN.opened)).catch(() => false)) break; await page.waitForTimeout(500); }
    await page.waitForTimeout(3000);
    /* B1: the town he starts in */
    const m1 = await outside(page); sizes.push(['town', await phoneBox()]); await shot('1_town');
    ok('B1 ' + tag + ': a town, every press on the phone (its buildings aside)', !!m1.phone && !m1.out.length, all(m1));
    /* to the map: the phone's own LEAVE */
    await page.evaluate(() => { try { const l = document.querySelector('#bohphone.on .bpctx.town .lv'); if (l) l.click(); } catch (e) {} }); await page.waitForTimeout(2500);
    /* B0: the instrument can see */
    await page.evaluate(() => { const r = BOH_PHONE_RECT(); const b = document.createElement('button'); b.id = 'b0planted'; b.textContent = 'PLANTED'; b.style.cssText = 'position:fixed;z-index:59;top:' + Math.round(r.top + 20) + 'px;left:' + Math.round(r.side === 'left' ? r.right + 12 : r.left - 92) + 'px;width:80px;height:40px'; document.body.appendChild(b); });
    await page.waitForTimeout(200); const m0 = await outside(page);
    await page.evaluate(() => { const b = document.getElementById('b0planted'); b && b.remove(); });
    ok('B0 ' + tag + ': PLANTED, a button laid on the map beside the phone is found', !!m0.phone && m0.out.some(u => u.id === 'b0planted'), m0.out.some(u => u.id === 'b0planted') ? 'found' : 'NOT found');
    /* B2: the map */
    const m2 = await outside(page); sizes.push(['map', await phoneBox()]); await shot('2_map');
    ok('B2 ' + tag + ': the map, every press on the phone (the map itself aside)', !!m2.phone && !m2.out.length, all(m2));
    /* B7: THE DEBT ONLY SHRINKS. A road event's card on the map still answers on its own card (three choices, 12/12): named in the record
       as the sweep's open find, the next job; until it moves, nothing more may stand outside the phone on the map with a card up */
    const fired = await fr.evaluate(() => { try { return window.BohemiaRoadEvents && BohemiaRoadEvents.ready() && BohemiaRoadEvents.fire('ev_the_hungry_kid'); } catch (e) { return false; } });
    await page.waitForTimeout(1500); const m7 = await outside(page); await shot('2b_road_card');
    const card7 = m7.out.filter(u => u.frame === 'BOHEMIA_CITY_WORLD.html' && /^(button)$/.test(u.tag) && u.box[1] >= 0), rest7 = m7.out.length - card7.length;
    ok('B7 ' + tag + ': THE DEBT ONLY SHRINKS: a road card on the map, its choices the only presses outside the phone, 3 at most (the sweep\'s open find, records/BOHEMIA_PHONE_ONE_EVERY_BUTTON_ON_THE_PHONE_12_12_26.md s3)',
      !!fired && card7.length <= 3 && rest7 === 0, (fired ? '' : 'the card did not open; ') + card7.length + ' choices outside, ' + rest7 + ' other: ' + all(m7));
    await fr.evaluate(() => { try { BohemiaRoadEvents.close(); } catch (e) {} }); await page.waitForTimeout(800);
    /* B3: the fight's opening */
    const ff = await drive.roadFightOffTheTown(d, null, 70000).catch(() => null);
    if (!ff) { ok('B3 ' + tag + ': a fight opened off the town', false, 'no fight'); return; }
    for (let i = 0; i < 60; i++) { if (await ff.evaluate(() => FIGHT.S.deploy && typeof UI !== 'undefined' && performance.now() > (UI.openUntil || 0)).catch(() => false)) break; await page.waitForTimeout(250); }
    await page.waitForTimeout(3500);
    const m3 = await outside(page); sizes.push(['opening', await phoneBox()]); await shot('3_opening');
    ok('B3 ' + tag + ': the fight\'s opening, every press on the phone (the board\'s tiles aside)', !!m3.phone && !m3.out.length, all(m3));
    const lu = await page.evaluate(() => { const q = s => document.querySelector('#bohphone ' + s), sh = e => !!e && e.getBoundingClientRect().height > 2 && getComputedStyle(e).visibility !== 'hidden';
      return { lu: sh(q('.lu')), cards: document.querySelectorAll('#bohphone .lu .luc').length, add: sh(q('.lu .luc.add')), camp: sh(q('.lu .lucamp')), every: !!q('.lu .luc[data-line="everyone"]'),
        stale: /no skills yet|a level brings a perk/i.test((q('.fight') || {}).textContent || '') }; });
    const strip = await ff.evaluate(() => { const e = document.getElementById('lines'); return !!e && !e.hidden && e.getBoundingClientRect().height > 2; });
    ok('B3 ' + tag + ': THE LINE-UP IS THE PHONE\'S SCREEN: EVERYONE, + NEW and CAMP in the phone, nothing of them on the board, no stale words',
      lu.lu && lu.every && lu.add && lu.camp && !strip && !lu.stale, JSON.stringify(lu) + ' strip on the board: ' + strip);
    /* B6: FORMATIONS TWO's behaviour kept whole, on the phone (rule 600, rule 238(h)): real fingers on the phone and on the board */
    const st = () => ff.evaluate(() => ({ line: FIGHT.S.lineId, stand: FIGHT.standingMen().map(u => u.name), camp: FIGHT.S.camp.map(u => u.name), main: (FIGHT.S.squad.filter(u => u.main)[0] || {}).name,
      lines: BohemiaFormations.read().lines.map(l => l.name), say: (document.getElementById('say') || {}).textContent || '' }));
    const ptap = async (sel) => { const c = await page.evaluate(sel => { const e = document.querySelector(sel); if (!e) return null; const r = e.getBoundingClientRect(); if (r.width < 1) return null; return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }, sel);
      if (!c) return false; await tap(c.x, c.y); await page.waitForTimeout(500); return true; };
    const fb = await (await page.$('#fightFrame')).boundingBox();
    const body = async (n) => { const b = await ff.evaluate(n => { const v = FIGHT.S.units.filter(u => u.name === n && u.side === 'you')[0]; if (!v) return null;
      const X = sx((v.x + .5 + stagger(v.y)) * FIGHT_UI.tw), Y = sy((v.y + .9) * FIGHT_UI.th) - manH() * .35, m = manAt(X, Y); return { x: X, y: Y, hit: !!m && m.name === n }; }, n);
      return b ? { x: b.x + fb.x, y: b.y + fb.y, hit: b.hit } : null; };
    const cdp = await page.context().newCDPSession(page);
    const finger = async (a, b) => { await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: a.x, y: a.y }] }); await page.waitForTimeout(90);
      for (let i = 1; i <= 10; i++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: a.x + (b.x - a.x) * i / 10, y: a.y + (b.y - a.y) * i / 10 }] }); await page.waitForTimeout(40); }
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await page.waitForTimeout(500); };
    await ff.evaluate(() => { try { localStorage.removeItem(BohemiaFormations.KEY); } catch (e) {} FIGHT.lineUse('everyone'); hud(); }); await page.waitForTimeout(600);
    const f0 = await st(), all0 = f0.stand.length + f0.camp.length;
    await ptap('#bohphone .lu .luc.add'); const f1 = await st();
    await ptap('#bohphone .lu .luf canvas'); const f2 = await st();
    const other = f2.stand.filter(n => n !== f2.main)[0];
    const tray = await page.evaluate(() => { const r = document.querySelector('#bohphone .lu .lucamp').getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
    const ob = other ? await body(other) : null; if (ob) await finger(ob, tray); const f3 = await st();
    if (other) await ptap('#bohphone .lu .luf canvas[title="' + other + '"]');
    const ob2 = other ? await body(other) : null; if (ob2) { await tap(ob2.x, ob2.y); await page.waitForTimeout(500); }
    const said = await page.evaluate(() => (document.querySelector('#bohphone .lu .lucamp>b') || {}).textContent || '');
    await ptap('#bohphone .lu .lucamp'); const f4 = await st();
    const mb = await body(f4.main); if (mb) await finger(mb, tray); const f5 = await st();
    ok('B6 ' + tag + ': THE LINE-UP WORKS ON THE PHONE: + NEW stands him alone, a face at CAMP tapped comes in, a man dragged off the board onto the phone\'s CAMP goes back, a man tapped then CAMP tapped goes back, the main man always goes',
      f1.line !== 'everyone' && f1.stand.length === 1 && f1.camp.length === all0 - 1 && f2.stand.length === 2 && !!ob && ob.hit && f3.stand.length === 1 && f3.camp.indexOf(other) >= 0
        && new RegExp(other + ' TO CAMP').test(said) && f4.stand.length === 1 && f4.camp.indexOf(other) >= 0 && f5.stand.indexOf(f5.main) >= 0 && /always go/i.test(f5.say),
      [f0.stand.length + '+' + f0.camp.length, 'new ' + f1.stand.length, 'face ' + f2.stand.length, 'drag ' + (ob && ob.hit ? 'picked ' : 'MISSED ') + f3.stand.length, 'tray "' + said + '"', 'tap+camp ' + f4.stand.length, 'main "' + f5.say + '"'].join(', '));
    await ptap('#bohphone .lu .luc.on .nm b'); const typing = await page.evaluate(() => !!document.querySelector('#bohphone .lu .luc.on input'));
    await page.keyboard.press('Control+A'); await page.keyboard.type('the two'); await page.keyboard.press('Enter'); await page.waitForTimeout(500);
    const f6 = await st(), card6 = await page.evaluate(() => (document.querySelector('#bohphone .lu .luc.on') || {}).textContent || '');
    await page.waitForTimeout(400); await shot('3b_opening_a_saved_line');
    await ptap('#bohphone .lu .luc.on .x'); const armed = await page.evaluate(() => (document.querySelector('#bohphone .lu .luc.on .x') || {}).textContent || '');
    await ptap('#bohphone .lu .luc.on .x'); const f7 = await st();
    ok('B6 ' + tag + ': the picked line\'s name tapped and typed is kept; its X tapped twice deletes it and EVERYONE stands again',
      typing && f6.lines.indexOf('THE TWO') >= 0 && /THE TWO/.test(card6) && /DELETE/.test(armed) && f7.line === 'everyone' && f7.lines.length === 0 && f7.stand.length + f7.camp.length === all0,
      'typing ' + typing + ', kept ' + JSON.stringify(f6.lines) + ', armed "' + armed + '", after ' + f7.line + ' ' + f7.stand.length);
    /* B4: a fight turn: FIGHT pressed on the phone, then his man up */
    const fgo = await page.evaluate(() => { const b = document.querySelector('#bohphone .fight .fgo'); if (!b) return null; const r = b.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
    if (fgo) await tap(fgo.x, fgo.y);
    let mine = false;
    for (let i = 0; i < 120 && !mine; i++) { await page.waitForTimeout(500);
      mine = await ff.evaluate(() => { try { const u = FIGHT.current(); return !FIGHT.S.deploy && !FIGHT.S.over && !!u && u.side === 'you' && !(UI.anim && UI.anim.length); } catch (e) { return false; } }).catch(() => false); }
    await page.waitForTimeout(1500);
    const m4 = await outside(page); sizes.push(['turn', await phoneBox()]); await shot('4_turn');
    ok('B4 ' + tag + ': a fight turn, his man up, every press on the phone (the board\'s tiles aside)', mine && !!m4.phone && !m4.out.length, (mine ? '' : 'his turn never came; ') + all(m4));
    const keys = await page.evaluate(() => { const q = s => document.querySelector('#bohphone ' + s), sh = e => !!e && e.getBoundingClientRect().height > 2 && getComputedStyle(e).display !== 'none';
      return { lu: sh(q('.lu')), keys: sh(q('.fight .fgo')) && sh(q('.fight .fcm')) }; });
    ok('B4 ' + tag + ': the phone is the fight\'s own keys again (no line-up)', mine && keys.keys && !keys.lu, JSON.stringify(keys));
    /* B5 */
    const one = sizes.every(s => s[1] && s[1] === sizes[0][1]);
    ok('B5 ' + tag + ': THE PHONE NEVER GROWS: one size on the map, in the town, at the opening and on his turn', one, sizes.map(s => s[0] + ' ' + s[1]).join(', '));
  } finally { await d.browser.close().catch(() => {}); try { d.server.close(); } catch (e) {} }
}
(async () => {
  for (const p of PROFILES) await run(p);
  console.log('EVERY BUTTON ON THE PHONE: ' + pass + ' ok, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
