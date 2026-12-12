/* THE SETTINGS CARD OPENS IN ONE PAINT  (UI EIGHT, 12/5/26; VAMILY rules 480(b)(c), 482, 495, 512; UI SEVEN's NEXT (1) and (2))

   PAOLO 11/26: 'make sure fps is never choppy for nothing'. UI FIVE, SIX and SEVEN measured the settings card's open on the slowed phone
   (1 to 4 frames over 50 ms, the first open the worst) and wrote the way: keep the card laid out while it is closed.

   MEASURED HERE (the demo upright, a phone 390 x 844, the CPU slowed four times, the browser's own trace and its invalidation tracking,
   records/BOHEMIA_UI_EIGHT_THE_SETTINGS_CARD_OPENS_IN_ONE_PAINT_12_5_26.md): every open (1) styled and laid the card out from nothing
   (display none), (2) grew it twice (the pop layer's grow and MOTION's, both logged), (3) built the phone's rows three times and the
   shell's bars on the first, (4) moved the card out of #app on the first open (its layout thrown away) and made the fit measure it three
   steps deep, (5) rewrote three other rows' words with the same words, each a whole-page restyle through the page's :has rules; and at
   rest the MUSIC tab's sound line rewrote itself every 700 ms, the only whole-page restyle on the map. Over a town the town drew every
   frame under the card (7 to 11 frames a second).
   NOW: the card is laid out and unseen while closed (visibility and content-visibility hidden, its home the page's top level from boot,
   its rows built with the page); one grow (MOTION's door, the pop layer's settings row defers to it); nothing in it is written again
   with the same words; the town and the map keep their last picture under it (BohemiaSettings.covers, the game's pause).

   On the DEMO upright and on its side and the ALPHA upright, through the one driver, opened by a finger on the phone's SETTINGS:
     S1 CLOSED: laid out (display flex, at the page's top level) and unseen (visibility and content-visibility hidden): no finger reaches
        it, its BACK TO THE GAME takes no focus
     S2 THE FIRST OPEN BUILDS NOTHING: the card's pieces the same before and after, the fit not measured again, nothing written inside
        the card in the open (no row built or written over under his finger); the card on the glass and under the finger
     S3 ONE GROW: MOTION's one grow in and one fold out; the pop layer grows and folds nothing of it
     S4 IT WORKS: the MUSIC slider moves under a finger; BACK TO THE GAME closes it
     S5 IT FOLDS SEEN: while it folds back into the phone it is seen, rows and all; folded, it is unseen again with nothing left on it
     S6 THE PLACE RESTS UNDER IT: over a town the town draws nothing while the card stands open and draws again after BACK (demo upright);
        on the map, the map's render is held while it stands and let go after (every walk)
     S7 THE ROUND'S WORDS GO WITH THE PHONE (UI SEVEN's NEXT (2)): the phone's tapped words in a town leave when a building's sheet opens
        under them (demo upright)
     S8 AT REST NOTHING IS WRITTEN WHOLE: the MUSIC tab's sound line is not written again while nothing it says changed
     S9 nothing threw
   F1 THE FRAMES (the demo upright, the CPU slowed four times, the GPU drawing the canvases): over Caravans with the card standing open, the
      pause draws at least 1.6 times the frames a second of the old way in the same boot (the town drawing under the card, its switch);
      measured 52 to 55 against 7 to 11 with the board planned, 17 against 6 while JOBS' planner still runs; the open's frames printed
   PLANTED (the demo upright): the place drawing under the card (window.__SET_PLACE_DRAWS_UNDER), the phone's rows built again on every
   open, the pop layer's settings row without MOTION's door: S6, S2 and S3 red.
   node gates/the_settings_card_opens_in_one_paint_gate.js [--no-frames] [--no-plant] [--frames-only]   About 8 min. F1 is a frame count:
   run it with nothing else on the box. */
'use strict';
const path = require('path');
const ROOT = path.dirname(__dirname);
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const ARGS = process.argv.slice(2);
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined && x !== '' ? '  [' + String(x).slice(0, 400) + ']' : '')); return g; };

const still = async (P, h) => { let q = await h.boundingBox(), same = 0; for (let i = 0; i < 40 && same < 4; i++) { await P.waitForTimeout(60); const r = await h.boundingBox(); same = r && q && Math.abs(r.x - q.x) < 0.5 && Math.abs(r.y - q.y) < 0.5 ? same + 1 : 0; q = r; } return q; };
const tap = async (P, h) => { if (!h) return false; const q = await still(P, h); if (!q) return false; await P.touchscreen.tap(q.x + q.width / 2, q.y + q.height / 2); return true; };
async function phoneEl(P, sel) { for (const fx of P.frames()) { const e = await fx.$('#bohphone ' + sel).catch(() => null); if (e && await e.boundingBox()) return e; } return null; }
const town = P => P.frames().find(x => /SETTLEMENT_SCREEN/.test(x.url()));
/* into Caravans through the map's own door (THE UI HOLDS ITS FRAMES' way): the gate's valley starts on the map */
async function toTown(d, P) {
  await d.fr.evaluate(() => { const bs = ctBases(), n = Object.keys(bs).find(k => /caravan/i.test(k)), t = { name: n, x: bs[n].x, y: bs[n].y, tier: mapTierOf(n) }; city.x = t.x; city.y = t.y; loopOpenTown(t); });
  let sf = null; for (let k = 0; k < 80 && !sf; k++) { await P.waitForTimeout(400);
    for (const x of P.frames().filter(x => /SETTLEMENT_SCREEN/.test(x.url()))) if (await x.evaluate(() => { try { return BohemiaSettlement.ready() && !!BohemiaSettlement.state.place && /caravan/i.test(BohemiaSettlement.state.place.name) && !BohemiaSettlement.camp().camp; } catch (e) { return false; } }).catch(() => false)) sf = x; }
  if (sf) { await sf.waitForFunction(() => !document.getElementById('arrive'), null, { timeout: 15000 }).catch(() => {}); await P.waitForTimeout(1500); }
  return sf;
}
/* the card as the glass has it */
const card = P => P.evaluate(() => { const w = document.getElementById('setwrap'), c = document.getElementById('setcard'), cs = getComputedStyle(w), r = c.getBoundingClientRect();
  const h = document.elementFromPoint(r.x + r.width / 2, r.y + Math.min(r.height / 2, 200)), b = document.getElementById('setclose'), a = document.activeElement;
  b.focus(); const focus = document.activeElement === b; if (a && a.focus) try { a.focus(); } catch (e) {} else b.blur();
  const st = window.BohemiaNoScroll ? BohemiaNoScroll.state(w) : null;
  return { on: w.classList.contains('on'), display: cs.display, vis: cs.visibility, cv: cs.contentVisibility, top: w.parentNode === document.body, seen: w.checkVisibility ? w.checkVisibility({ visibilityProperty: true }) : cs.visibility !== 'hidden',
    hit: !!(h && w.contains(h)), focus, els: c.querySelectorAll('*').length, cuts: st ? st.cuts : -1, inline: w.getAttribute('style') || '' }; });

async function walk(page, profile, plant) {
  const tag = page + ' ' + (profile === 'phone_portrait' ? 'upright' : 'on its side'), main = page === 'demo' && profile === 'phone_portrait';
  console.log('\n' + tag + (plant ? ' PLANTED (the place draws under the card, the phone builds its rows on every open, the pop layer grows it too)' : ''));
  let d; const errs = [];
  try {
    d = await drive.open({ profile, alpha: page === 'alpha', noWorker: !!plant, beforeGoto: plant ? async (cdp, pg) => {
      await pg.route(/bohemia_phone\.js/, async route => { const r = await route.fetch(); await route.fulfill({ response: r, body: (await r.text()).replace('if (box.__h === h) return true;', '') }); });
      await pg.route(/bohemia_ui_nothing_pops\.js/, async route => { const r = await route.fetch(); await route.fulfill({ response: r, body: (await r.text()).replace("from: 'phone', door: 'settings' }", "from: 'phone' }") }); });
    } : undefined });
  } catch (e) { ok(tag + ': the page boots', false, String(e.message).slice(0, 160)); return; }
  const P = d.page; P.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  let s6 = null;   /* the town and its count, the card standing open */
  try {
    await P.waitForTimeout(3500);
    if (plant) await P.evaluate(() => { window.__SET_PLACE_DRAWS_UNDER = true; });
    if (main) { const sf = await toTown(d, P); if (!ok(tag + ': Caravans through the map\'s door', !!sf)) return; }
    const scr0 = await P.evaluate(() => { try { return BohemiaPhone.state().screen; } catch (e) { return null; } });
    /* S8 at rest: the MUSIC tab's sound line, watched 2.5 s */
    const said = await P.evaluate(() => new Promise(res => { const s = document.getElementById('sfxStatus'); if (!s) return res(null); let n = 0; const mo = new MutationObserver(l => { n += l.length; }); mo.observe(s, { childList: true, characterData: true, subtree: true }); setTimeout(() => { mo.disconnect(); res(n); }, 2500); }));
    if (!plant) ok('S8 ' + tag + ' AT REST NOTHING IS WRITTEN WHOLE: the MUSIC tab\'s sound line written ' + said + ' times in 2.5 s with nothing it says changed', said === 0 || said === null, said === null ? 'no sound line on this page' : '');
    /* S1 closed */
    const c0 = await card(P);
    if (!plant) ok('S1 ' + tag + ' CLOSED: laid out (' + c0.display + ', ' + (c0.top ? 'the page\'s top level' : 'NOT at the top') + ') and unseen (visibility ' + c0.vis + ', content-visibility ' + c0.cv + '): a finger reaches it ' + c0.hit + ', its BACK takes focus ' + c0.focus,
      !c0.on && c0.display !== 'none' && c0.top && c0.vis === 'hidden' && c0.cv === 'hidden' && !c0.seen && !c0.hit && !c0.focus);
    /* S2 the first open, by a finger on the phone's SETTINGS */
    await P.evaluate(() => { window.__setMut = 0; window.__setMo = new MutationObserver(l => l.forEach(m => { if (m.type === 'childList' || m.type === 'characterData') window.__setMut++; })); window.__setMo.observe(document.getElementById('setcard'), { childList: true, characterData: true, subtree: true });
      window.__setPops = BohemiaPops.log.length; window.__setMotion = BohemiaMotion.log.length; window.__setPopT = performance.timeOrigin + performance.now(); });
    const app = await phoneEl(P, '.app[data-app=settings]');
    const tapped = await tap(P, app);
    await P.waitForTimeout(1600);
    const c1 = await card(P), wrote = await P.evaluate(() => { window.__setMo.disconnect(); return window.__setMut; });
    ok('S2 ' + tag + ' THE FIRST OPEN BUILDS NOTHING (the phone\'s SETTINGS ' + (tapped ? 'pressed' : 'NOT FOUND') + '): the card\'s pieces ' + c0.els + ' -> ' + c1.els + ', the fit measured ' + c0.cuts + ' -> ' + c1.cuts + ' times, ' + wrote + ' pieces built or written inside it; on the glass ' + c1.seen + ', under the finger ' + c1.hit,
      tapped && c1.on && c1.seen && c1.hit && c1.els === c0.els && c1.cuts === c0.cuts && wrote === 0);
    /* S6 the place rests under it */
    if (main && scr0 === 'town') {
      const sf = town(P); const a = sf ? await sf.evaluate(() => window.__TOWN_DRAWN | 0) : -1; await P.waitForTimeout(1500); const b = sf ? await sf.evaluate(() => window.__TOWN_DRAWN | 0) : -1;
      ok('S6 ' + tag + ' THE PLACE RESTS UNDER IT: over the town, the card standing open, the town drew ' + (b - a) + ' pictures in 1.5 s', !!sf && b - a === 0);
      s6 = { sf, b };
    }
    if (!plant && scr0 !== 'town') {
      const held = await d.fr.evaluate(() => { try { return mapUnderAPlace(); } catch (e) { return 'no map: ' + e.message; } });
      ok('S6 ' + tag + ' THE MAP RESTS UNDER IT: its render held while the card stands (' + held + ')', held === true);
    }
    /* S4 it works: the MUSIC slider */
    let moved = 'not found';
    if (!plant) { const si = await P.$('#setmusic input'), q = si && await si.boundingBox();
      if (q) { const v0 = await P.evaluate(() => document.querySelector('#setmusic input').value); const x = (+v0 > 50) ? 0.15 : 0.85; await P.touchscreen.tap(q.x + q.width * x, q.y + q.height / 2); await P.waitForTimeout(300); const v1 = await P.evaluate(() => document.querySelector('#setmusic input').value); moved = v0 + ' -> ' + v1; } }
    /* S5 / S4 close by its BACK TO THE GAME */
    const closed = await tap(P, await P.$('#setclose'));
    await P.waitForTimeout(110);
    const cf = await card(P);
    await P.waitForTimeout(1500);
    const c2 = await card(P);
    if (!plant) {
      ok('S4 ' + tag + ' IT WORKS: the MUSIC slider under a finger ' + moved + '; BACK TO THE GAME ' + (closed ? 'pressed' : 'NOT FOUND') + ', the card ' + (c2.on ? 'still open' : 'closed'), /->/.test(moved) && moved.split(' -> ')[0] !== moved.split(' -> ')[1] && closed && !c2.on);
      ok('S5 ' + tag + ' IT FOLDS SEEN: 110 ms after BACK, folding: visibility ' + cf.vis + ', content-visibility ' + cf.cv + '; folded: ' + c2.vis + ', ' + c2.cv + ', left on it "' + c2.inline + '"', cf.vis === 'visible' && cf.cv === 'visible' && c2.vis === 'hidden' && c2.cv === 'hidden' && !/visibility/.test(c2.inline));
      const free = scr0 === 'town' ? null : await d.fr.evaluate(() => { try { return mapUnderAPlace(); } catch (e) { return 'no map'; } });
      if (scr0 !== 'town') ok('S6 ' + tag + ' THE MAP DRAWS AGAIN AFTER: its render let go once the card is gone (' + free + ')', free === false);
    }
    if (main && scr0 === 'town' && s6 && s6.sf) { const n = (await s6.sf.evaluate(() => window.__TOWN_DRAWN | 0)) - s6.b;
      if (!plant) ok('S6 ' + tag + ' THE TOWN DRAWS AGAIN AFTER: ' + n + ' pictures in the 1.6 s after BACK', n >= 5); }
    /* S3 one grow */
    /* RE-AIMED 12/12 by TRANSITIONS ONE (VAMILY rule 609): MOTION's settings door hands the card to the one engine (slices/bohemia_phone_pop.js),
       so its one move in and one out are the engine's rows, counted as MOTION's door's; still none of the pop layer's */
    const grew = await P.evaluate(() => ({ pops: BohemiaPops.log.slice(window.__setPops).filter(r => r.id === 'settings').map(r => r.ev), motion: BohemiaMotion.log.slice(window.__setMotion).filter(r => r.id === 'settings').map(r => r.dir)
      .concat(window.BohemiaPop ? BohemiaPop.log.filter(r => r.id === 'settings' && r.t0 >= (window.__setPopT || 0)).map(r => r.dir) : []) }));
    ok('S3 ' + tag + ' ONE GROW: MOTION ' + JSON.stringify(grew.motion) + ', the pop layer ' + JSON.stringify(grew.pops), grew.pops.length === 0 && grew.motion.join(',') === 'in,out');
    /* S7 the round's words go with the phone (demo upright, in a town) */
    if (main && !plant && scr0 === 'town') {
      const rd = await phoneEl(P, '.rd3'); await tap(P, rd); await P.waitForTimeout(250);
      const up = await P.evaluate(() => !!document.getElementById('bohroundtip'));
      const sf = town(P); let opened = false;
      for (let t = 0; t < 3 && sf && !opened; t++) { const w = await sf.evaluate(() => BohemiaSettlement.where('smith') || BohemiaSettlement.where('hall') || BohemiaSettlement.where('stall')); if (!w) break; const fb = await (await sf.frameElement()).boundingBox(); await P.touchscreen.tap(fb.x + w.x, fb.y + w.y); await P.waitForTimeout(700); opened = await sf.evaluate(() => !!BohemiaSettlement.state.open); }
      const gone = await P.evaluate(() => !document.getElementById('bohroundtip'));
      ok('S7 ' + tag + ' THE ROUND\'S WORDS GO WITH THE PHONE: the tapped words up ' + up + ', a building\'s sheet opened ' + opened + ', the words gone ' + gone + ' (they stood 4 s)', up && opened && gone);
    }
    if (!plant) ok('S9 ' + tag + ' nothing threw', !errs.length, errs.slice(0, 2).join(' | '));
  } catch (e) { ok(tag + ' ran', false, String(e.stack).slice(0, 300)); }
  finally { await d.close().catch(() => {}); }
}

/* F1 on the slowed phone, over the start town */
async function frames() {
  console.log('\nthe demo upright, the CPU slowed four times, the GPU drawing the canvases');
  let d; try { d = await drive.open({ profile: 'phone_portrait', throttle: 4, gpu: true }); } catch (e) { ok('F1 the slowed page boots', false, String(e.message).slice(0, 160)); return; }
  const P = d.page;
  try {
    await P.waitForTimeout(4000);
    if (!(await toTown(d, P))) { ok('F1 Caravans through the map\'s door', false); return; }
    /* the board's jobs are planned in the town's first seconds (JOBS' danger, in idle slices): measured after, so the number is the card's */
    let q = -1; for (let i = 0; i < 50; i++) { q = 0; for (const fx of P.frames()) q += await fx.evaluate(() => { try { return window.BohemiaJobDanger ? BohemiaJobDanger.state().queue | 0 : 0; } catch (e) { return 0; } }).catch(() => 0); if (!q) break; await P.waitForTimeout(400); }
    await P.waitForTimeout(1000);
    await P.evaluate(() => { window.__gaps = []; let last = performance.now(); const f = t => { window.__gaps.push([t, t - last]); last = t; requestAnimationFrame(f); }; requestAnimationFrame(f); });
    const scr = await P.evaluate(() => BohemiaPhone.state().screen);
    const rate = async (ms) => { const a = await P.evaluate(() => performance.now()); await P.waitForTimeout(ms); return P.evaluate(a => { const g = window.__gaps.filter(x => x[0] >= a); return { fps: +(g.length / ((performance.now() - a) / 1000)).toFixed(1), slow: g.filter(x => x[1] > 50).length }; }, a); };
    const alone = await rate(2000);
    const t0 = await P.evaluate(() => performance.now());
    await tap(P, await phoneEl(P, '.app[data-app=settings]'));
    await P.waitForTimeout(1500);
    const g = await P.evaluate(a => { const o = window.__gaps.filter(x => x[0] >= a).map(x => x[1]); return { open: o.filter(x => x > 50).length, worst: Math.round(Math.max(0, ...o)) }; }, t0);
    /* the same boot, the card standing open: the pause, the old way (the town drawing under the card, its switch), the pause again */
    const now1 = await rate(2000);
    await P.evaluate(() => { window.__SET_PLACE_DRAWS_UNDER = true; }); await P.waitForTimeout(300); const old = await rate(2000);
    await P.evaluate(() => { window.__SET_PLACE_DRAWS_UNDER = false; }); await P.waitForTimeout(300); const now2 = await rate(2000);
    const now = +((now1.fps + now2.fps) / 2).toFixed(1);
    ok('F1 THE FRAMES on the slowed phone over the ' + scr + ', the card standing open (the board planned: ' + (q ? q + ' jobs still to plan' : 'yes') + '): paused ' + now1.fps + ' and ' + now2.fps + ' frames a second, the town drawing under it (the old way, the same boot) ' + old.fps + '; the town alone ' + alone.fps + '; the open: ' + g.open + ' frames over 50 ms, the worst ' + g.worst + ' ms',
      scr === 'town' && now >= old.fps * 1.6);
  } catch (e) { ok('F1 ran', false, String(e.stack).slice(0, 300)); }
  finally { await d.close().catch(() => {}); }
}

(async () => {
  if (!ARGS.includes('--frames-only')) for (const [page, prof] of [['demo', 'phone_portrait'], ['demo', 'phone_landscape'], ['alpha', 'phone_portrait']]) await walk(page, prof, false);
  if (!ARGS.includes('--no-frames')) await frames();
  if (!ARGS.includes('--no-plant') && !ARGS.includes('--frames-only')) {
    const p0 = pass, f0 = fail; await walk('demo', 'phone_portrait', true);
    /* the planted walk must go red on S2, S3 and S6: its reds are the pass, its passes the fail */
    const reds = fail - f0, greens = pass - p0; pass = p0; fail = f0;
    ok('PLANTED: the place drawing under the card, the rows built on every open and the second grow read red (' + reds + ' red of ' + (reds + greens) + ': S2, S3, S6)', reds >= 3);
  }
  console.log('\nTHE SETTINGS CARD OPENS IN ONE PAINT: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
