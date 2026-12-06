#!/usr/bin/env node
/* ============================================================================
   THE PHONE NEVER COVERS THE SCREEN (UI ELEVEN, 12/6/26; VAMILY rule 542(b)(c), Paolo 12/6 with his screenshot of a level-up under
   the phone: 'Do you see how the phone is like in the way of the UI and shit?'). Every screen OFF the crew screen (the crew screen is
   UI TEN's leg, rule 549(e)). The research and the measurement: records/BOHEMIA_UI_ELEVEN_THE_PHONE_NEVER_COVERS_THE_SCREEN_12_6_26.md.

   On the demo, a stranger's new game, real touches (a mouse on the laptop), at a phone's size upright (390 x 844) and a cheap laptop's
   (1366 x 768); the instrument is tools/bohemia_under_the_phone.js: the phone's REAL box (#bohphone, its translate, shown), and a
   thing counts when the phone is the topmost thing at a point of the overlap AND, the phone lifted, the thing is what a finger finds
   there. A thing: a button, a link, an input, [role=button], .act, [onclick], any element whose own text holds a digit.
     U0 <size> PLANTED: a button laid where the phone stands in the town is found (the instrument can see)
     U1 <size> the town, the phone on the right and on the left: nothing under it
     U2 <size> every building's sheet of the town: nothing under it (the phone steps away)
     U3 <size> the pit's WHO GOES IN at the Mob's town: nothing under it
     U4 <size> the map, the phone on the right and on the left: nothing under it
     U5 <size> a road event's card (A KID WITH A CAN, three choices): nothing under it
     U6 <size> the settings card: nothing under it
     U7 <size> camp: nothing under it
     U8 <size> the fight's lineup, the fight's end, the spoils: nothing under it
   node gates/the_phone_never_covers_the_screen_gate.js [--only phone_portrait|laptop|phone_landscape]   (about 6 min)
   ============================================================================ */
'use strict';
const path = require('path');
const ROOT = path.dirname(__dirname);
const drive = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
const { measure } = require(path.join(ROOT, 'tools', 'bohemia_under_the_phone.js'));
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + w + ']' : '')); };
const say = m => m.under.length ? m.under.slice(0, 4).map(u => u.frame + ' ' + u.tag + (u.id ? '#' + u.id : '') + ' "' + u.text + '" over ' + u.over.join('x')).join('; ') : 'nothing under';
const ONLY = process.argv.indexOf('--only') >= 0 ? process.argv[process.argv.indexOf('--only') + 1] : null;
const PROFILES = ONLY ? [ONLY] : ['phone_portrait', 'laptop'];
const NAME = { phone_portrait: 'UPRIGHT 390 x 844', laptop: 'LAPTOP 1366 x 768', phone_landscape: 'ON ITS SIDE 844 x 390' };

async function run(prof) {
  const tag = NAME[prof] || prof; console.log('-- ' + tag);
  const d = await drive.open({ fog: true, profile: prof }); const fr = d.fr, page = d.page;
  const touch = prof !== 'laptop' && prof !== 'computer';
  const tap = async (x, y) => touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y);
  try {
    for (let i = 0; i < 80; i++) { await page.waitForTimeout(500); if (await fr.evaluate(() => !!(window.__FRESH_START && window.__FRESH_START.at) && typeof loopOpenTown === 'function').catch(() => false)) break; }
    for (let i = 0; i < 40; i++) { const g = await page.evaluate(() => { const w = document.getElementById('mainmaker'); if (!w) return 'gone'; if (w.dataset.armed !== '1') return null; const k = w.querySelector('.go'), r = k && k.getBoundingClientRect(); return r && r.width > 4 ? { x: r.x + r.width / 2, y: r.y + r.height / 2 } : null; }).catch(() => null);
      if (g === 'gone') break; if (g) await tap(g.x, g.y); await page.waitForTimeout(500); }
    for (let i = 0; i < 30; i++) { if (await fr.evaluate(() => !!(window.__START_IN_TOWN && window.__START_IN_TOWN.opened)).catch(() => false)) break; await page.waitForTimeout(500); }
    await page.waitForTimeout(3000);
    let sf = page.frames().find(f => /SETTLEMENT/.test(f.url()));
    /* U0 */
    await sf.evaluate(() => { const r = BOH_PHONE_RECT(); const b = document.createElement('button'); b.id = 'u0planted'; b.textContent = 'PLANTED 12'; b.style.cssText = 'position:fixed;z-index:5;left:' + (r.left + 10) + 'px;top:' + (r.top + 40) + 'px;width:80px;height:40px'; document.body.appendChild(b); });
    await page.waitForTimeout(300); const m0 = await measure(page);
    await sf.evaluate(() => { const b = document.getElementById('u0planted'); b && b.remove(); });
    ok('U0 ' + tag + ': PLANTED, a button laid where the phone stands in the town is found', !!m0.phone && m0.under.some(u => u.id === 'u0planted'), say(m0));
    /* U1 */
    const u1 = [];
    for (const side of ['right', 'left']) { await page.evaluate(s => { try { BohemiaPhone.setSide(s); } catch (e) {} }, side); await page.waitForTimeout(900); const m = await measure(page); u1.push({ side, m }); }
    await page.evaluate(() => { try { BohemiaPhone.setSide('right'); } catch (e) {} }); await page.waitForTimeout(600);
    ok('U1 ' + tag + ': the town, the phone on the right and on the left, nothing under it', u1.every(x => x.m.phone && !x.m.under.length), u1.map(x => x.side + ': ' + say(x.m)).join(' | '));
    /* U2 */
    const order = await sf.evaluate(() => BohemiaSettlement.order()).catch(() => []), sb = await (await fr.$('#settleFrame')).boundingBox(), u2 = [];
    for (const k of order) { const xy = await sf.evaluate(k => BohemiaSettlement.where(k), k).catch(() => null); if (!xy) continue;
      await tap(sb.x + xy.x, sb.y + xy.y); await page.waitForTimeout(1400);
      const on = await sf.evaluate(() => { const s = document.getElementById('sheet'); return !!(s && s.classList.contains('on')); }).catch(() => false);
      if (on) u2.push({ k, m: await measure(page) });
      await sf.evaluate(() => { const c = document.getElementById('close'); c && c.click(); }).catch(() => {}); await page.waitForTimeout(600); }
    ok('U2 ' + tag + ': every building\'s sheet, nothing under the phone', u2.length >= 3 && u2.every(x => !x.m.under.length), u2.length + ' sheets (' + u2.map(x => x.k).join(',') + ')' + (u2.some(x => x.m.under.length) ? ': ' + u2.filter(x => x.m.under.length).map(x => x.k + ' ' + say(x.m)).join(' | ') : ''));
    /* U3: the pit's pick at the Mob's town */
    await fr.evaluate(() => { const b = ctBases().Mob; loopOpenTown({ name: 'Mob', x: b.x, y: b.y, tier: mapTierOf('Mob') }); });
    for (let i = 0; i < 40; i++) { await page.waitForTimeout(400); sf = page.frames().find(f => /SETTLEMENT/.test(f.url())); if (sf && await sf.evaluate(() => BohemiaSettlement.state && BohemiaSettlement.state.place && BohemiaSettlement.state.place.name === 'Mob' && BohemiaSettlement.order().indexOf('arena') >= 0).catch(() => false)) break; }
    await page.waitForTimeout(1500);
    let pk = null;
    for (let k = 0; k < 5 && !pk; k++) { const xy = await sf.evaluate(() => BohemiaSettlement.where('arena')).catch(() => null); if (!xy) break; await tap(sb.x + xy.x, sb.y + xy.y); await page.waitForTimeout(1500);
      const p = await sf.evaluate(() => { const b = [...document.querySelectorAll('#sbody .act')].find(x => /^pick your|enter the tournament/i.test(x.textContent.trim())); if (!b) return null; b.scrollIntoView({ block: 'center' }); const r = b.getBoundingClientRect();   /* a tall card on a short glass: he scrolls to the button (the arena gate's own step) */ return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }).catch(() => null);
      if (p) { await tap(sb.x + p.x, sb.y + p.y); await page.waitForTimeout(1500); if (await sf.evaluate(() => !!document.getElementById('ar-pick')).catch(() => false)) pk = await measure(page); } }
    ok('U3 ' + tag + ': the pit\'s WHO GOES IN, nothing under the phone', !!pk && !pk.under.length, pk ? say(pk) : 'the pick did not open');
    await sf.evaluate(() => { const c = document.getElementById('close'); c && c.click(); }).catch(() => {}); await page.waitForTimeout(600);
    /* U4: the map */
    await page.evaluate(() => { try { const l = document.querySelector('#bohphone.on .bpctx.town .lv'); if (l) l.click(); } catch (e) {} }); await page.waitForTimeout(2500);
    const u4 = [];
    for (const side of ['right', 'left']) { await page.evaluate(s => { try { BohemiaPhone.setSide(s); } catch (e) {} }, side); await page.waitForTimeout(900); u4.push({ side, m: await measure(page) }); }
    await page.evaluate(() => { try { BohemiaPhone.setSide('right'); } catch (e) {} }); await page.waitForTimeout(600);
    ok('U4 ' + tag + ': the map, the phone on the right and on the left, nothing under it', u4.every(x => x.m.phone && !x.m.under.length), u4.map(x => x.side + ': ' + say(x.m)).join(' | '));
    /* U5: a road event's card */
    const fired = await fr.evaluate(() => { try { return window.BohemiaRoadEvents && BohemiaRoadEvents.ready() && BohemiaRoadEvents.fire('ev_the_hungry_kid'); } catch (e) { return false; } });
    await page.waitForTimeout(1500); const m5 = await measure(page);
    ok('U5 ' + tag + ': a road event\'s card (A KID WITH A CAN), nothing under the phone', !!fired && !m5.under.length, fired ? say(m5) : 'the card did not open');
    await fr.evaluate(() => { try { BohemiaRoadEvents.close(); } catch (e) {} }); await page.waitForTimeout(800);
    /* U6: settings */
    const so = await page.evaluate(() => { try { return BohemiaPhone.open('settings') !== false; } catch (e) { return false; } }); await page.waitForTimeout(1200);
    const m6 = await measure(page);
    ok('U6 ' + tag + ': the settings card, nothing under the phone', so && !m6.under.length, say(m6));
    await page.keyboard.press('Escape'); await page.waitForTimeout(400); await page.evaluate(() => { try { const s = document.getElementById('setwrap'); s && s.classList.remove('on'); } catch (e) {} }); await page.waitForTimeout(600);
    /* U7: camp */
    await page.evaluate(() => { try { BohemiaPhone.press('camp'); } catch (e) {} }); await page.waitForTimeout(3500);
    const camped = await page.evaluate(() => { try { return BohemiaPhone.state().screen; } catch (e) { return null; } });
    const m7 = await measure(page);
    ok('U7 ' + tag + ': camp, nothing under the phone', camped === 'camp' && !m7.under.length, camped + ': ' + say(m7));
    await page.evaluate(() => { try { BohemiaPhone.press('road'); } catch (e) {} }); await page.waitForTimeout(2500);
    /* U8: a fight off the town, its end, the spoils */
    const ff = await drive.roadFightOffTheTown(d, null, 70000).catch(() => null);
    let u8 = [];
    if (ff) {
      await page.waitForTimeout(2500); u8.push({ at: 'lineup', m: await measure(page) });
      await ff.evaluate(() => { try { if (!FIGHT.S.over) { FIGHT.S.units.forEach(u => { if (u.side === 'them') u.dead = true; }); FIGHT.S.over = true; FIGHT.S.result = 'won'; showOver('won'); } } catch (e) {} });
      await page.waitForTimeout(2500); u8.push({ at: 'the end', m: await measure(page) });
      for (let i = 0; i < 20; i++) { await page.waitForTimeout(500); if (await page.evaluate(() => !!(window.SPOILS && SPOILS.frame)).catch(() => false)) break; }
      await page.waitForTimeout(2000); u8.push({ at: 'the spoils', m: await measure(page) });
    }
    ok('U8 ' + tag + ': the fight\'s lineup, its end and the spoils, nothing under the phone', u8.length === 3 && u8.every(x => !x.m.under.length), u8.length ? u8.map(x => x.at + ': ' + say(x.m)).join(' | ') : 'no fight');
  } finally { await d.browser.close().catch(() => {}); try { d.server.close(); } catch (e) {} }
}
(async () => {
  for (const p of PROFILES) await run(p);
  console.log('THE PHONE NEVER COVERS THE SCREEN: ' + pass + ' ok, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
