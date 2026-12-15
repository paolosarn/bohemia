/* A CART IS NEVER PUSHED BY NOBODY (CART TWO 12/15, ask row 1208, a bug of VAMILY rule 656(b)).
   PAOLO 12/15: 'also in the main map no one is pusshing the cart its just like being pushed by nobody a ghost its ugly man cmon'.
   On the demo, a real game on the phone held upright (or --profile <name>): his late save (the founding crew and nine hires, twelve men,
   each hire with a real look off the post's pool) and a lone start. A cart on the map is drawn only with its men at the handles, every
   one of them really on the glass, at every facing and zoom, standing and walking; it waits, nothing of it, while their pictures come.
     C1 EVERY FACING, EVERY ZOOM (the shopping cart): the 8 facings x the whole valley, the default and the near stop x standing and
        walking: the cart is drawn, the men at its handles are as many as it needs, and THE PIXEL TEST: drawn again with only those men
        hidden, the glass in each man's box changes (a man is there, not a cart rolling on its own)
     C2 THE BIGGER CARTS: the pickup bed (2 men), the trailer (3), the dead car (4), the 8 facings at the default zoom: that many men on
        it, each one on the glass by the pixel test
     C3 A FIGHT'S ROUND TRIP, THE IPHONE'S WAY: the map lets its people sheets go under the fight and asks them again after
        (__mapSheetsLetGo / __mapSheetsAgain), each sheet held 3 s on the wire like a phone's: no frame drawn while they come back shows
        the cart with fewer men than its pushers, and the cart is back, with its man, once his sheet is
     C4 ONE THING IN DEPTH, WHOLE OR NOT AT ALL: at each facing, the pixels the men at the handles put on the glass are the same with the
        city's depth on as with it off, wherever less than half of them stands behind a house (never a man dissolved beside a solid cart)
     C5 ALONE: a lone start, the main man pushes it (the cart drawn, his body drawn); his body held back (his picture not in), the cart
        is not drawn either
     C6 nothing threw
   PLANTED REDS, each through the same check, each must go red: the man at the handles taken off the glass (C1); the cart drawn whether or
   not its men are, window.__CART_DRAWN_ALONE, in the round trip (C3) and alone (C5); each piece cut on its own against his leader's
   ground, window.__CART_PARTS_APART (C4).
   node gates/a_cart_is_never_pushed_by_nobody_gate.js [--profile phone_portrait|phone_landscape|widescreen]   About 6 min */
'use strict';
const path = require('path');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const PROFILE = (process.argv.indexOf('--profile') > 0 && process.argv[process.argv.indexOf('--profile') + 1]) || 'phone_portrait';
let pass = 0, fail = 0;
const ok = (n, c, x) => { c ? pass++ : fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (x !== undefined ? '  [' + String(x).slice(0, 400) + ']' : '')); };
const done = () => { console.log('=== A CART IS NEVER PUSHED BY NOBODY: ' + pass + ' passed, ' + fail + ' failed ==='); process.exit(fail ? 1 : 0); };
const FACES = ['S', 'SE', 'E', 'NE', 'N', 'NW', 'W', 'SW'];
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];

/* the probe, in the map's frame: one facing (walking or not), drawn; then drawn again with the men at the handles hidden, and each man's
   box compared; opts.depthOff draws the pair with the city's depth off (C4) */
const PROBE = () => {
  if (window.__CT_PROBE) return;
  const orig = window.mapPersonDraw;
  window.mapPersonDraw = function (set, face, beat, sx, footY, walkPh, look) {
    if (look && ((window.__CT_HIDE && window.__CT_HIDE[look]) || (window.__CT_GONE && window.__CT_GONE[look]))) return { w: 0, h: 0 };
    return orig.apply(this, arguments); };
  const fixAt = (f) => { const want = { S: [1, 1], SE: [1, 0], E: [1, -1], NE: [0, -1], N: [-1, -1], NW: [-1, 0], W: [-1, 1], SW: [0, 1] }[f];
    for (let i = 0; i < DIRS.length; i++) if (DIRS[i][0] === want[0] && DIRS[i][1] === want[1]) ROAD_LASTDIR = i; };
  const grab = (B) => { const c = document.getElementById('cv'), x = c.getContext('2d'), k = CV_DPR || 1;
    const X = Math.max(0, Math.round(B[0] * k)), Y = Math.max(0, Math.round(B[1] * k)), W = Math.max(1, Math.min(c.width - X, Math.round(B[2] * k))), H = Math.max(1, Math.min(c.height - Y, Math.round(B[3] * k)));
    return { d: x.getImageData(X, Y, W, H).data, n: W * H }; };
  const diff = (a, b) => { let n = 0; for (let i = 0; i < a.d.length; i += 4) if (Math.abs(a.d[i] - b.d[i]) + Math.abs(a.d[i + 1] - b.d[i + 1]) + Math.abs(a.d[i + 2] - b.d[i + 2]) > 24) n++; return n; };
  window.__CT_PROBE = function (f, walk, opts) {
    opts = opts || {};
    fixAt(f); MAP_CART.at = 0; MAP_CREW_LOOKS.at = 0; window.__CT_HIDE = null;
    const was = TRAVEL, depthWas = MAP_DEPTH.on;
    const drawOnce = () => { if (walk) TRAVEL = { path: [[city.x, city.y], [city.x, city.y]], i: 0, cells: 1, mins: 1, to: [city.x, city.y] };
      try { render(); } finally { TRAVEL = was; } };
    try { MAP_DREW = {}; } catch (e) {}
    const asOne0 = MAP_DEPTH.asOne | 0;
    drawOnce();
    const D = MAP_DREW || {}, C = D.cart || null, at = (D.cartAt || []).slice(), you = D.you || null;
    const out = { f, walk: !!walk, cart: C && C.kind, drawn: !!(C && C.drawn), main: !!(C && C.main), who: (C && C.who) || [], men: at.length, need: C && C.need,
      waiting: (C && C.waiting) || null, you: you ? you.how : null, err: D.cartErr || null, zoom: +CZOOM.toFixed(3), asOne: (MAP_DEPTH.asOne | 0) - asOne0,
      depth: window.MAP_CART_DEPTH && MAP_CART_DEPTH.last };
    const man = 56 * (MAP_CREW_K.on ? MAP_CREW_K.body : 1) * 100 / 112;
    const boxes = at.map(a => [a[0] - man * 0.32, a[1] - man * 0.98, man * 0.64, man * 0.96]);
    const pair = () => { const a = boxes.map(grab); const hide = {}; out.who.forEach(l => { hide[l] = 1; }); window.__CT_HIDE = hide; MAP_CART.at = 0; drawOnce();
      const b = boxes.map(grab); window.__CT_HIDE = null; MAP_CART.at = 0; return a.map((x, i) => ({ px: diff(x, b[i]), n: x.n })); };
    if (C && C.drawn && boxes.length) {
      const on = pair(); out.px = on.map(x => x.px); out.area = on.map(x => x.n);
      if (opts.depthOff) { MAP_DEPTH.on = false; try { MAP_CART.at = 0; drawOnce(); out.pxOff = pair().map(x => x.px); } finally { MAP_DEPTH.on = depthWas; } }
      MAP_CART.at = 0; drawOnce();
    }
    /* a ghost: the cart drawn and a man it says is at its handles not there, or alone and his body not drawn */
    out.ghost = !!(C && C.drawn && (C.main ? !(you && you.how && you.how !== 'waiting') || at.length < out.who.length
      : (at.length < out.who.length || !at.length || (out.px || []).some((n, i) => n < 0.04 * out.area[i]))));
    return out;
  };
};

async function openGame(origin) {
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = " + JSON.stringify(origin) + "; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const d = await drive.open({ profile: PROFILE, fog: false, engage: false, arm });
  d.errs = []; d.page.on('pageerror', e => d.errs.push(String(e.message || e).slice(0, 160)));
  await d.fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaCamp && typeof mapCartPushers === 'function' && typeof render === 'function', null, { timeout: 180000 });
  return d;
}
const setCart = (fr, lv) => fr.evaluate((lv) => { localStorage.setItem('bohemia.camp.v1', JSON.stringify(Object.assign(BohemiaCamp.state(), { cart: lv, cv: BohemiaCamp.CART_V }))); MAP_CART.at = 0; MAP_CREW_LOOKS.at = 0; }, lv);
const zoomTo = async (d, which) => { await d.fr.evaluate((w) => { const b = zoomBounds(); const z = w === 'far' ? b[0] * 1.6 : w === 'near' ? b[1] : 1;
  try { setZoomAt(z, CVW / 2, CVH / 2); } catch (e) {} try { camHold(); CAMF.from = null; render(); } catch (e) {} }, which); await d.page.waitForTimeout(2500); };
const settle = (fr) => fr.waitForFunction(() => { MAP_CART.at = 0; try { render(); } catch (e) {} return window.MAP_DREW && MAP_DREW.cart && MAP_DREW.cart.drawn; }, null, { timeout: 90000, polling: 1000 }).catch(() => null);

(async () => {
  let d = null; const errs = [];
  try {
    /* ---- his late save ---- */
    d = await openGame('church');
    const seeded = await d.fr.evaluate((H) => {
      const own = {}; (LOOP.start.company || []).forEach(m => { if (m && m.look) own[m.look] = 1; });
      const pool = ((window.BOHEMIA_PEOPLE_MIX && BOHEMIA_PEOPLE_MIX.people) || []).filter(p => p && p.fight && !p.company && p.sex !== 'f' && !own[p.look]);
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map((h, i) => ({ name: h[0], background: h[1], level: h[2], look: pool[(i * 5 + 3) % pool.length].look }))));
      try { DAY.day = 52; loopSettleBats(44000, 'late save'); } catch (e) {}
      MAP_CART.at = 0; MAP_CREW_LOOKS.at = 0;
      return mapCartLine().length;
    }, HIRES);
    await setCart(d.fr, 0);
    await d.fr.evaluate(PROBE);
    await settle(d.fr); await d.page.waitForTimeout(2000);
    /* C1 */
    const c1 = [];
    for (const z of ['far', 'default', 'near']) { await zoomTo(d, z);
      for (const f of FACES) for (const w of [false, true]) { const r = await d.fr.evaluate(([f, w]) => __CT_PROBE(f, w), [f, w]); r.z = z; c1.push(r); } }
    const c1bad = c1.filter(r => !r.drawn || r.ghost || r.men !== r.need || r.cart !== 'shopping_cart');
    ok('C1 EVERY FACING, EVERY ZOOM: his late save (' + seeded + ' men in his line), the shopping cart drawn with its man at the handles, on the glass by the pixel test, ' + c1.length + ' pictures (8 facings x 3 zooms x standing and walking)',
      c1.length === 48 && !c1bad.length, c1bad.length ? JSON.stringify(c1bad.slice(0, 2)) : 'men px ' + Math.min(...c1.map(r => Math.min(...(r.px || [0])))) + ' to ' + Math.max(...c1.map(r => Math.max(...(r.px || [0])))));
    /* PLANT: the man at the handles taken off the glass */
    await zoomTo(d, 'default');
    const p1 = await d.fr.evaluate(() => { const who = (MAP_DREW.cart && MAP_DREW.cart.who) || []; window.__CT_GONE = {}; who.forEach(l => { __CT_GONE[l] = 1; });
      const out = ['S', 'E', 'N', 'W'].map(f => __CT_PROBE(f, false)); window.__CT_GONE = null; return out; });
    ok('PLANTED RED (C1): the man at the handles taken off the glass, the pixel test sees the cart pushed by nobody at every facing tried', p1.every(r => r.ghost), JSON.stringify(p1.map(r => [r.f, r.px])));
    /* C4 */
    const c4 = [];
    for (const f of FACES) c4.push(await d.fr.evaluate((f) => __CT_PROBE(f, false, { depthOff: true }), f));
    const whole = (r) => !r.drawn || !r.px || !r.depth || r.depth.behind || r.px.every((n, i) => n >= 0.9 * r.pxOff[i]);
    const c4bad = c4.filter(r => !whole(r) || r.asOne < 1);
    ok('C4 ONE THING IN DEPTH, WHOLE OR NOT AT ALL: at all 8 facings the man at the handles puts the same pixels on the glass with the city\'s depth on as off (one depth pass for the cart and him)',
      !c4bad.length, (c4bad.length ? 'BAD ' + JSON.stringify(c4bad.slice(0, 2)) : '') + ' shares ' + c4.map(r => r.f + ':' + (r.depth ? r.depth.share : '-')).join(' '));
    const p3 = [];
    await d.fr.evaluate(() => { window.__CART_PARTS_APART = true; });
    for (const f of FACES) p3.push(await d.fr.evaluate((f) => __CT_PROBE(f, false, { depthOff: true }), f));
    await d.fr.evaluate(() => { window.__CART_PARTS_APART = false; });
    ok('PLANTED RED (C4): each piece cut on its own against his leader\'s ground, a man nibbled away beside his cart at one facing or more', p3.some(r => r.drawn && r.px && !r.px.every((n, i) => n >= 0.9 * r.pxOff[i])),
      p3.map(r => r.f + ':' + (r.px || []).join('/') + ' vs ' + (r.pxOff || []).join('/')).join(' '));
    /* C2 */
    const c2 = [];
    for (const lv of [1, 2, 3]) { await setCart(d.fr, lv); await settle(d.fr);
      for (const f of FACES) { const r = await d.fr.evaluate((f) => __CT_PROBE(f, false), f); r.lv = lv; c2.push(r); } }
    await setCart(d.fr, 0);
    const want = { 1: ['pickup', 2], 2: ['trailer', 3], 3: ['deadcar', 4] };
    const c2bad = c2.filter(r => !r.drawn || r.ghost || r.cart !== want[r.lv][0] || r.men !== want[r.lv][1] || r.main);
    ok('C2 THE BIGGER CARTS: the pickup bed with 2 men, the trailer 3, the dead car 4, at all 8 facings, every man on the glass', c2.length === 24 && !c2bad.length,
      c2bad.length ? JSON.stringify(c2bad.slice(0, 2)) : c2.map(r => r.cart + '/' + r.f + ':' + r.men).filter((x, i) => i % 8 === 0).join(' '));
    /* C3, and its planted red */
    await settle(d.fr);
    const trip = async (alone) => {
      await d.page.route(/rig_mix(_packed)?\//, async (route) => { await new Promise(r => setTimeout(r, 3000)); await route.continue(); });
      const out = await d.fr.evaluate(async (alone) => {
        window.__CART_DRAWN_ALONE = !!alone; const rows = [];
        __mapSheetsLetGo(); rows.push(__CT_PROBE('S', false));
        __mapSheetsAgain();
        for (let i = 0; i < 30; i++) { rows.push(__CT_PROBE(['S', 'E', 'N', 'W'][i % 4], i % 2 === 1)); if (i > 4 && rows[rows.length - 1].drawn && !rows[rows.length - 1].ghost) break; await new Promise(r => setTimeout(r, 400)); }
        window.__CART_DRAWN_ALONE = false; return rows; }, alone);
      await d.page.unroute(/rig_mix(_packed)?\//);
      return out;
    };
    const t = await trip(false), tg = t.filter(r => r.ghost), back = t[t.length - 1];
    ok('C3 A FIGHT\'S ROUND TRIP, THE IPHONE\'S WAY: ' + t.length + ' frames while his men\'s sheets are let go and come back (3 s on the wire): no cart without its man, and the cart is back with him',
      !tg.length && t.some(r => r.waiting) && back.drawn && !back.ghost, 'waited ' + t.filter(r => r.waiting).length + ', ghosts ' + tg.length + ', last ' + JSON.stringify([back.drawn, back.men, back.px]));
    await settle(d.fr);
    const tp = await trip(true);
    ok('PLANTED RED (C3): the cart drawn whether or not its men are (the way it was), the round trip shows a cart pushed by nobody', tp.some(r => r.ghost), 'ghost frames ' + tp.filter(r => r.ghost).length + ' of ' + tp.length);
    errs.push(...d.errs); await d.close(); d = null;

    /* ---- a lone start ---- */
    d = await openGame('wolf');
    await d.fr.evaluate(PROBE);
    await setCart(d.fr, 0);
    await settle(d.fr); await d.page.waitForTimeout(1500);
    const l1 = []; for (const f of FACES) l1.push(await d.fr.evaluate((f) => __CT_PROBE(f, f === 'E' || f === 'W'), f));
    const held = await d.fr.evaluate(() => { const keep = window.mapPeopleOf; window.mapPeopleOf = function (k, i) { return k === 'you' ? null : keep.apply(this, arguments); };
      try { return [__CT_PROBE('S', false), (window.__CART_DRAWN_ALONE = true, __CT_PROBE('S', false))]; } finally { window.__CART_DRAWN_ALONE = false; window.mapPeopleOf = keep; } });
    const l1bad = l1.filter(r => !r.drawn || !r.main || r.ghost || r.you !== 'rig3d');
    ok('C5 ALONE: a lone start, the main man at the handles at all 8 facings (the cart and his body drawn); his body held back, no cart either',
      !l1bad.length && held[0].you === 'waiting' && !held[0].drawn && (held[0].waiting || []).indexOf('you') >= 0, (l1bad.length ? JSON.stringify(l1bad[0]) : '') + ' held: ' + JSON.stringify([held[0].you, held[0].drawn, held[0].waiting]));
    ok('PLANTED RED (C5): the cart drawn whether or not he is, his body held back: the cart rolls alone', held[1].you === 'waiting' && held[1].drawn && held[1].ghost, JSON.stringify([held[1].you, held[1].drawn, held[1].ghost]));
    errs.push(...d.errs); await d.close(); d = null;
  } catch (e) { ok('the legs ran [' + String(e && e.message || e).slice(0, 300) + ']', false); }
  if (d) { errs.push(...(d.errs || [])); await d.close(); }
  ok('C6 nothing threw', errs.length === 0, errs.slice(0, 2).join(' | '));
  done();
})();
