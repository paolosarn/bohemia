#!/usr/bin/env node
/* ============================================================================
   A TAP NEVER LEAVES A CARD, AND THE BARBER'S MAN IS HIS OWN PIXELS (EYES ONE, 12/13/26; the coordinator's own eyes, items 3 and 6,
   records/BOHEMIA_COORDINATOR_EYES_12_13_26.md; VAMILY rule 618; the 9/21 law THE GROUND MAY ZOOM, THE PERSON MAY NOT).
   Record: records/BOHEMIA_EYES_ONE_THE_TAP_AND_THE_BARBER_12_13_26.md. Pictures: records/target/eyes_one/.
   PAOLO 12/13: 'you cannot trust your own chats... You have to verify. You have to see what's going on.'
   MEASURED BEFORE: in the demo at 390 x 844 on a touch glass, a click on the phone's CREW key opened the crew screen AND left
   'CREW: Your men: their gear, their wounds, their perks.' over the perk tree 1.4 s later; the barber's man was a 28 x 108 render
   drawn three of the page's points to one of his (nine of the phone's own pixels), the smear beside the sharp face.

     K1 THE PHONE'S KEYS, A FINGER: the demo upright on a touch glass, a new game in its first town; every key on the phone tapped by
        a finger: 1.4 s later no card stands in any page (the shell's held-finger card #bptip, the one card #bhcard)
     K2 THE PHONE'S KEYS, A CLICK: the same keys clicked by the mouse a touch glass's browser reports (how the coordinator's eyes
        pressed them): no card
     K3 A HOLD STILL SPEAKS, AND LETTING GO ENDS IT: a finger held on CREW 900 ms brings CREW's card; let go, it is gone within
        0.4 s, and the crew screen did not open (the lift is not a press)
     K4 THE MAP: off the town, a finger and a click on a town's name, on his company, on a band when one is on the glass, and the
        HEAL key last: no card
     K5 THE CREW SCREEN AND THE FIGHT (their own pages, a touch glass): a finger and a click on a man, on a piece in the stash, on his
        man in the fight: no card
     K6 A SCREEN OVER THE THING (a page of its own: a key whose screen opens on the click): a click on a touch glass and a click on a
        laptop leave no card over the screen; a resting mouse's card goes when a screen covers its thing; a held card goes on the lift
     B1 THE BARBER'S MAN IS HIS OWN PIXELS: upright 390 x 844 at 3x, sideways 844 x 390 at 3x, the laptop 1366 x 768 at 1x: the
        mirror's canvas is the glass's own pixels (its page size times the device's), he is drawn at a whole number DZ of them for
        one of his, DZ no more than the glass has for one point of the page, smoothing off, and in the pixels themselves every DZ x DZ
        block of him is one colour
     B2 THE CLOTHES TILES: the man in every tile no taller than his own pixels (108 of his rows, at most a point each)
     B3 NO DARK WELL: upright he stands at least half the mirror's height
     B4 BIG ON A BIG GLASS (ask row 1172, Paolo 12/14: 'why is our guy so tiny on this big ass screen'): sideways, on the laptop
        and on his 1920 x 1080 he stands at least half the mirror's height, and in the CLOTHES tiles at least two fifths of a tile,
        still whole pixels (B1's blocks); upright the phone keeps B1's cap (the mirror is cut to him there)
     E1 nothing threw
   --plant: the old ways (the resting mouse's card on a touch glass with no 'still on top' check and no lift; the mirror at three of
   his pixels to a point; the laptop's one point a pixel of his): K6, B1 and B4 must go red. (The demo legs are skipped under --plant.)
   node gates/a_tap_never_leaves_a_card_gate.js [--plant]
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.dirname(__dirname);
const PLANT = process.argv.includes('--plant');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + String(w).slice(0, 500) + ']' : '')); };
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
/* the plants, served in memory (nothing on disk changes) */
const PLANTS = PLANT ? {
  '/slices/bohemia_ui_nothing_pops.js': [
    ["if (e.pointerType === 'mouse' && !e.buttons && !OFF && canHover(S.w)) {", "if (e.pointerType === 'mouse' && !e.buttons && !OFF) {"],
    ['if (!stillOn(S.w, H.tg, H.x, H.y)) return;', ''],
    ['H.hv = null; if (!stillOn(S.w, tg, x, y)) return;', 'H.hv = null;'],
    ["if (e.isPrimary !== false && TIP_AT && TIP_AT.how === 'hold') tipsHide();   /* held, shown, let go: gone (rule 618) */", ''],
    ['if (TIP_AT && !stillOn(TIP_AT.w, TIP_AT.el, TIP_AT.x, TIP_AT.y)) tipsHide();', ''],
    ['tipsHide(); holdsCancel();   /* a press anywhere', 'tipsHide();   /* a press anywhere'],
    ['clear(); holdsCancel();   /* a lift anywhere in the game', 'clear();   /* a lift anywhere in the game']],
  '/engine/bohemia_main_man.js': [['DZ = Math.max(1, Math.floor(DPR + 1e-6));', 'DZ = 3 * Math.max(1, Math.floor(DPR + 1e-6));'], ['if (!upright()) DZ = 64;', '']]
} : {};
const BLIND = [];
/* K6's page: a phone with one key whose screen (a frame over the whole glass) opens on the click, as the game's CREW does */
const K6_PAGE = '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
  + '<script src="/slices/bohemia_ui_nothing_pops.js"></script></head><body style="margin:0;background:#111;height:100vh">'
  + '<div id="bohphone" style="position:fixed;right:12px;bottom:12px;width:150px;height:220px;background:#221c16"><div class="home">'
  + '<button class="app" data-app="crew" style="position:absolute;left:12px;bottom:12px;width:56px;height:44px">CREW</button></div></div>'
  + '<script>window.__OPENED = 0; window.openScreen = function () { if (document.getElementById("scr")) return; var f = document.createElement("iframe"); f.id = "scr";'
  + ' f.style.cssText = "position:fixed;left:0;top:0;width:100vw;height:100vh;border:0;z-index:10;background:#333";'
  + ' f.srcdoc = "<body style=\\"margin:0;background:#333;height:100vh;color:#ccc\\">THE CREW SCREEN</body>"; document.body.appendChild(f); window.__OPENED++; };'
  + ' window.closeScreen = function () { var f = document.getElementById("scr"); if (f) f.remove(); };'
  + ' document.querySelector("[data-app=crew]").addEventListener("click", function () { window.openScreen(); });</script></body></html>';
function serve() {
  const srv = http.createServer((rq, rs) => {
    const u = decodeURIComponent(rq.url.split('?')[0]);
    if (u === '/__k6.html') { rs.setHeader('content-type', 'text/html'); return rs.end(K6_PAGE); }
    if (u === '/__blank.html') { rs.setHeader('content-type', 'text/html'); return rs.end('<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0;background:#000"></body></html>'); }
    const f = path.join(ROOT, u.replace(/^\/+/, ''));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; return rs.end(); }
    rs.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream');
    if (PLANTS[u]) { let t = fs.readFileSync(f, 'utf8'); PLANTS[u].forEach(([a, b]) => { if (t.indexOf(a) < 0) BLIND.push(u + ': ' + a.slice(0, 50)); t = t.split(a).join(b); }); return rs.end(t); }
    fs.createReadStream(f).pipe(rs);
  });
  return new Promise(r => srv.listen(0, '127.0.0.1', () => r(srv)));
}
/* every card standing on the glass, in every page (the shell's held-finger card and the one card) */
const CARDS = () => { const out = []; const v = (w, d) => { if (d > 5) return; try { const D = w.document;
    for (const s of ['#bptip', '#bhcard.on']) for (const e of D.querySelectorAll(s)) { const cs = w.getComputedStyle(e), r = e.getBoundingClientRect();
      if (cs.display !== 'none' && cs.visibility !== 'hidden' && +cs.opacity > 0.05 && r.width > 4) out.push(s + ' ' + (e.innerText || '').replace(/\s+/g, ' ').slice(0, 70)); }
    for (let i = 0; i < w.frames.length; i++) v(w.frames[i], d + 1); } catch (e) {} }; v(window, 0); return out; };
const cardsOn = (pg) => pg.evaluate('(' + CARDS + ')()');

(async () => {
  const errs = [];
  const { chromium } = require('playwright');
  const srv = await serve(), base = 'http://127.0.0.1:' + srv.address().port;
  const b = await chromium.launch();
  const touchCtx = () => b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 3 });
  try {
    /* ---------------- THE DEMO: THE PHONE'S KEYS AND THE MAP (K1 to K4) ---------------- */
    if (!PLANT) {
      const { open, offTheTown } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
      let d = null;
      try {
        d = await open({ profile: 'phone_portrait', door: 150000, fog: true });
        const p = d.page; p.on('pageerror', e => errs.push('demo: ' + String(e).slice(0, 160)));
        await sleep(4000);
        const keysNow = () => p.evaluate(() => [...document.querySelectorAll('#bohphone .app[data-app]')].filter(k => { const r = k.getBoundingClientRect(), cs = getComputedStyle(k);
          return r.width > 4 && r.height > 4 && cs.visibility !== 'hidden' && cs.display !== 'none'; }).map(k => { const r = k.getBoundingClientRect(); return { app: k.dataset.app, x: r.x + r.width / 2, y: r.y + r.height / 2 }; }));
        /* whatever the key opened, put away: the crew screen's DONE, the settings card's close, a page the key opens and closes */
        const putAway = async (a) => { await p.evaluate((a) => { const c = document.querySelector('#bohphone .crewp.on .cdone'); if (c) c.click();
            const s = document.getElementById('setclose'); if (s && s.offsetParent) s.click();
            try { const st = BohemiaPhone.state && BohemiaPhone.state(); if (document.querySelector('#bohphone .page.on') && ['relations', 'track', 'home', 'notes'].indexOf(a) >= 0) BohemiaPhone.press(a); } catch (e) {} }, a);
          await sleep(900); };
        const SKIP = ['heal', 'leave', 'camp', 'road'];   /* the keys that leave the town: HEAL is pressed last, on the map (K4) */
        const keys = (await keysNow()).filter(k => SKIP.indexOf(k.app) < 0);
        const k1 = [], k2 = [];
        for (const how of ['finger', 'click']) for (const k0 of keys) {
          const k = (await keysNow()).find(q => q.app === k0.app) || k0;
          if (how === 'finger') await p.touchscreen.tap(k.x, k.y); else { await p.mouse.move(k.x - 3, k.y - 2); await sleep(60); await p.mouse.click(k.x, k.y); }
          await sleep(1400);
          (how === 'finger' ? k1 : k2).push({ app: k.app, cards: await cardsOn(p) });
          await putAway(k.app);
        }
        ok('K1 THE PHONE\'S KEYS, A FINGER: ' + k1.length + ' keys tapped (' + k1.map(r => r.app).join(', ') + '), 1.4 s later no card in any page',
          k1.length >= 3 && k1.every(r => !r.cards.length), JSON.stringify(k1.filter(r => r.cards.length)));
        ok('K2 THE PHONE\'S KEYS, A CLICK on a touch glass (how the coordinator\'s eyes pressed CREW): no card',
          k2.length >= 3 && k2.every(r => !r.cards.length), JSON.stringify(k2.filter(r => r.cards.length)));
        /* K3: a held finger on CREW */
        const crew = (await keysNow()).find(q => q.app === 'crew');
        if (crew) {
          const cdp = await p.context().newCDPSession(p);
          await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: crew.x, y: crew.y, id: 3 }] }); await sleep(900);
          const held = await cardsOn(p);
          await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await sleep(400);
          const after = await cardsOn(p), opened = await p.evaluate(() => !!document.querySelector('#bohphone .crewp.on') || (BohemiaPhone.state() || {}).screen === 'crew');
          ok('K3 A HOLD STILL SPEAKS, AND LETTING GO ENDS IT: held on CREW, its card; let go, gone within 0.4 s, and the crew screen did not open',
            held.some(c => /CREW/.test(c)) && !after.length && !opened, JSON.stringify({ held, after, opened }));
          await putAway('crew');
        } else ok('K3 the CREW key on the glass', false, 'no CREW key');
        /* K4: the map */
        await p.evaluate(() => { try { BohemiaPhone.press('leave'); } catch (e) {} }); await sleep(3500);
        const fr = d.fr;
        await fr.evaluate(() => { try { loopClose(); } catch (e) {} }).catch(() => null); await fr.evaluate(offTheTown).catch(() => null); await sleep(1500);
        const fb = await (await fr.frameElement()).boundingBox();
        const P = await fr.evaluate(() => { try { render(); } catch (e) {} const c = document.getElementById('cv').getBoundingClientRect(), k = c.width / CVW, on = (q) => q && q.y > 130 && q.y < CVH - 300 && q.x > 30 && q.x + q.w < CVW - 30;
          const t = (typeof MAP_TOWN_HIT !== 'undefined' ? MAP_TOWN_HIT : []).filter(q => q.plate && on(q.plate))[0], Y = typeof MAP_DREW !== 'undefined' ? MAP_DREW.you : null, WB = window.BohemiaWild;
          const band = ((WB && WB.hits) || []).filter(h => h && on(h.box))[0] || ((typeof MAP_PARTY_HIT !== 'undefined' && MAP_PARTY_HIT) || []).filter(h => h && on(h.box))[0];
          return { town: t ? { n: t.name, x: c.left + (t.plate.x + t.plate.w / 2) * k, y: c.top + (t.plate.y + t.plate.h / 2) * k } : null,
            you: Y ? { x: c.left + Y.x * k, y: c.top + (Y.y - Math.max(12, (Y.h || 40) * 0.4)) * k } : null,
            band: band ? { x: c.left + (band.box.x + band.box.w / 2) * k, y: c.top + (band.box.y + band.box.h / 2) * k } : null }; }).catch(e => ({ err: String(e.message).slice(0, 120) }));
        const k4 = [];
        const stop = () => fr.evaluate(() => { try { travelStop(); } catch (e) {} try { if (typeof loopClose === 'function') loopClose(); } catch (e) {} }).catch(() => null);
        for (const [what, q] of [['a town', P.town], ['his company', P.you], ['a band', P.band]]) {
          if (!q) continue;
          for (const how of ['finger', 'click']) {
            const x = fb.x + q.x, y = fb.y + q.y;
            if (how === 'finger') await p.touchscreen.tap(x, y); else { await p.mouse.move(x - 3, y - 2); await sleep(60); await p.mouse.click(x, y); }
            await sleep(1300); k4.push({ what, how, cards: await cardsOn(p) }); await stop(); await sleep(600);
          }
        }
        const heal = (await keysNow()).find(q => q.app === 'heal');
        if (heal) { await p.touchscreen.tap(heal.x, heal.y); await sleep(1400); k4.push({ what: 'HEAL', how: 'finger', cards: await cardsOn(p) }); }
        ok('K4 THE MAP: a finger and a click on ' + [...new Set(k4.map(r => r.what))].join(', ') + ': no card',
          k4.length >= 4 && !!P.town && k4.every(r => !r.cards.length), JSON.stringify({ P: P.err || Object.keys(P).filter(k => P[k]), bad: k4.filter(r => r.cards.length) }));
      } catch (e) { ok('K1-K4 the demo played to the end', false, String(e && e.message || e).slice(0, 200)); }
      finally { if (d) { (d.errs || []).forEach(e => errs.push('demo: ' + String(e).slice(0, 160))); await d.close(); } }
    }

    /* ---------------- THE CREW SCREEN AND THE FIGHT, THEIR OWN PAGES (K5) ---------------- */
    if (!PLANT) {
      const k5 = [];
      {
        const ctx = await touchCtx(), pg = await ctx.newPage(); pg.on('pageerror', e => errs.push('crew: ' + String(e).slice(0, 160)));
        await pg.goto(base + '/slices/BOHEMIA_ROSTER_SCREEN.html'); await sleep(3500);
        await pg.evaluate(() => { const S = BohemiaRosterScreen.state, its = []; S.crew.forEach(m => { if (m.gear && m.gear.body && its.length < 2) its.push(m.gear.body); }); localStorage.setItem('bohemia.bag.v1', JSON.stringify(its)); });
        await pg.reload(); await sleep(3500);
        const man = await pg.evaluate(() => { const e = document.querySelectorAll('#front [data-man]')[1] || document.querySelector('[data-man]'); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
        for (const how of ['finger', 'click']) if (man) { if (how === 'finger') await pg.touchscreen.tap(man.x, man.y); else await pg.mouse.click(man.x, man.y); await sleep(1200); k5.push({ what: 'a man', how, cards: await cardsOn(pg) }); }
        await pg.evaluate(() => { const v = document.querySelector('#views button[data-view="bag"]'); if (v) v.click(); }); await sleep(500);
        const it = await pg.evaluate(() => { const e = document.querySelector('#bag .slot[data-bag]'); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
        for (const how of ['finger', 'click']) if (it) { if (how === 'finger') await pg.touchscreen.tap(it.x, it.y); else await pg.mouse.click(it.x, it.y); await sleep(1200); k5.push({ what: 'a piece in the stash', how, cards: await cardsOn(pg) }); }
        await ctx.close();
      }
      {
        const ctx = await touchCtx(), pg = await ctx.newPage(); pg.on('pageerror', e => errs.push('fight: ' + String(e).slice(0, 160)));
        await pg.goto(base + '/slices/BOHEMIA_FIGHT.html'); await sleep(6500);
        const mine = await pg.evaluate(() => { try { const m = FIGHT.S.units.filter(v => FIGHT.onField(v) && FIGHT.shown(v) && v.side === 'you' && !v.decoy).map(v => { const X = sx((v.x + .5 + stagger(v.y)) * UI.tw), Yf = sy((v.y + .9) * UI.th); return { x: X, y: Yf - manH() * .45 }; }).filter(p => p.x > 20 && p.x < W - 20 && p.y > TOPH + 10 && p.y < H - BOTH - 10); return m[0] || null; } catch (e) { return null; } });
        for (const how of ['finger', 'click']) if (mine) { if (how === 'finger') await pg.touchscreen.tap(mine.x, mine.y); else await pg.mouse.click(mine.x, mine.y); await sleep(1200); k5.push({ what: 'his man in the fight', how, cards: await cardsOn(pg) }); }
        await ctx.close();
      }
      ok('K5 THE CREW SCREEN AND THE FIGHT: a finger and a click on ' + [...new Set(k5.map(r => r.what))].join(', ') + ': no card',
        k5.length >= 6 && k5.every(r => !r.cards.length), JSON.stringify(k5.filter(r => r.cards.length)));
    }

    /* ---------------- A SCREEN OVER THE THING (K6) ---------------- */
    {
      const r6 = {};
      for (const glass of ['touch', 'laptop']) {
        const ctx = glass === 'touch' ? await touchCtx() : await b.newContext({ viewport: { width: 1366, height: 768 } });
        const pg = await ctx.newPage(); pg.on('pageerror', e => errs.push('k6: ' + String(e).slice(0, 160)));
        await pg.goto(base + '/__k6.html'); await pg.waitForFunction(() => window.BohemiaPops && BohemiaPops.data && BohemiaPops.data.tips, null, { timeout: 15000 }).catch(() => {}); await sleep(600);
        const k = await pg.evaluate(() => { const r = document.querySelector('[data-app=crew]').getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
        await pg.mouse.move(k.x - 3, k.y - 2); await sleep(60); await pg.mouse.click(k.x, k.y); await sleep(1400);
        r6[glass + ' click'] = { opened: await pg.evaluate(() => window.__OPENED), cards: await cardsOn(pg) };
        await pg.evaluate(() => closeScreen()); await sleep(300);
        if (glass === 'laptop') {   /* a resting mouse's card, then a screen covers its thing with no press */
          await pg.mouse.move(k.x + 2, k.y + 1); await sleep(60); await pg.mouse.move(k.x + 3, k.y + 1); await sleep(1000);
          const up = await cardsOn(pg); await pg.evaluate(() => openScreen()); await sleep(600);
          r6['laptop rest then covered'] = { up, after: await cardsOn(pg) }; await pg.evaluate(() => closeScreen()); await pg.mouse.move(5, 5); await sleep(400);
        } else {   /* a held finger: its card; let go, gone */
          const cdp = await ctx.newCDPSession(pg);
          await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: k.x, y: k.y, id: 4 }] }); await sleep(900);
          const held = await cardsOn(pg); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await sleep(400);
          r6['touch hold'] = { held, after: await cardsOn(pg), opened: await pg.evaluate(() => window.__OPENED) };
        }
        await ctx.close();
      }
      ok('K6 A SCREEN OVER THE THING: a click that opens a screen leaves no card over it, on a touch glass and on a laptop',
        r6['touch click'].opened === 1 && !r6['touch click'].cards.length && r6['laptop click'].opened === 1 && !r6['laptop click'].cards.length, JSON.stringify({ t: r6['touch click'], l: r6['laptop click'] }));
      ok('K6 a resting mouse\'s card goes when a screen covers its thing (no press)',
        r6['laptop rest then covered'].up.some(c => /CREW/.test(c)) && !r6['laptop rest then covered'].after.length, JSON.stringify(r6['laptop rest then covered']));
      ok('K6 a held finger brings its card; let go, gone (and the click after the hold opened nothing)',
        r6['touch hold'].held.some(c => /CREW/.test(c)) && !r6['touch hold'].after.length && r6['touch hold'].opened === 1, JSON.stringify(r6['touch hold']));
    }

    /* ---------------- THE BARBER (B1 to B3) ---------------- */
    {
      const B1 = [], B2 = [], B3 = [], B4 = [];
      for (const [name, vp, dpr, touch] of [['upright', { width: 390, height: 844 }, 3, true], ['sideways', { width: 844, height: 390 }, 3, true], ['laptop', { width: 1366, height: 768 }, 1, false], ['widescreen', { width: 1920, height: 1080 }, 1, false]]) {
        const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: dpr, hasTouch: touch, isMobile: touch }), pg = await ctx.newPage(); pg.on('pageerror', e => errs.push('barber: ' + String(e).slice(0, 160)));
        await pg.goto(base + '/__blank.html');
        await pg.evaluate(() => { try { localStorage.clear(); } catch (e) {} window.BOHEMIA_MAN_KIT_BASE = location.origin + '/slices/man_kit/'; });
        for (const s of ['engine/bohemia_crew_faces.js', 'engine/bohemia_idles.js', 'engine/bohemia_man_kit.js', 'engine/bohemia_main_man.js']) await pg.addScriptTag({ url: base + '/' + s });
        await pg.evaluate(() => { BohemiaMainMan.make({ doc: document, origin: 'wolf', onDone: () => {} }); });
        await pg.waitForFunction(() => window.__MAIN_MAKER && __MAIN_MAKER.armedAt && __MAIN_MAKER.drew && __MAIN_MAKER.drew.mirror > 0 && __MAIN_MAKER.drew.stills >= 5, null, { timeout: 25000 }).catch(() => {});
        await sleep(1500);
        const m = await pg.evaluate(() => {
          const S = window.__MAIN_MAKER || {}, Bd = S.body || {}, bc = document.querySelector('#mainmaker .mirror canvas.body'), mir = document.querySelector('#mainmaker .mirror');
          if (!bc) return { none: true };
          const cr = bc.getBoundingClientRect(), d = bc.getContext('2d').getImageData(0, 0, bc.width, bc.height).data, W = bc.width, H = bc.height;
          let x0 = W, y0 = H, x1 = -1, y1 = -1; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (d[(y * W + x) * 4 + 3]) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
          const dz = Bd.dz | 0; let blocks = 0, bad = 0;
          if (dz >= 1 && x1 >= 0) for (let by = y0; by + dz <= y1 + 1; by += dz) for (let bx = x0; bx + dz <= x1 + 1; bx += dz) { const i0 = (by * W + bx) * 4; let same = true;
            for (let yy = 0; yy < dz && same; yy++) for (let xx = 0; xx < dz; xx++) { const i = ((by + yy) * W + bx + xx) * 4; if (d[i] !== d[i0] || d[i + 1] !== d[i0 + 1] || d[i + 2] !== d[i0 + 2] || d[i + 3] !== d[i0 + 3]) { same = false; break; } }
            blocks++; if (!same) bad++; }
          const tiles = [...document.querySelectorAll('#mainmaker .tile[data-row="outfit"] canvas')].map(c => { const q = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let t = c.height, bt = -1;
            for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) if (q[(y * c.width + x) * 4 + 3]) { if (y < t) t = y; if (y > bt) bt = y; } return bt >= 0 ? bt - t + 1 : 0; });
          const tileH = [...document.querySelectorAll('#mainmaker .tile[data-row="outfit"] canvas')].map(c => c.height);
          return { dz, dpr: devicePixelRatio, css: [cr.width, cr.height], canvas: [W, H], smooth: Bd.smooth, man: x1 >= 0 ? [x1 - x0 + 1, y1 - y0 + 1] : null, blocks, bad, hd: Bd.hd || 0, kind: bc.dataset.body,
            mirrorH: mir.getBoundingClientRect().height, tiles, tileH, upright: innerWidth < innerHeight };
        });
        const dprI = Math.max(1, Math.floor(m.dpr + 1e-6));
        /* WIDE ONE 12/14 (ask row 1172: 'render the barber's body at four times'): on a laptop the man is drawn from the 4x sheet
           (slices/man_kit/hd/), never a blow-up of the 1x: kind 'kit4' at a scale of at least 1 of the 4x picture's pixels (smooth only
           between 1 and 2, a reduction of sixteen times the detail); the 1x whole-pixel blocks are the phone's and the 1x fallback's leg */
        const four = m.kind === 'kit4' && m.hd >= 1 && !m.upright;
        B1.push({ name, ok: !m.none && Math.abs(m.canvas[0] - Math.round(m.css[0] * m.dpr)) <= 1 && Math.abs(m.canvas[1] - Math.round(m.css[1] * m.dpr)) <= 1 && !!m.man
          && (four || (m.dz >= 1 && Number.isInteger(m.dz) && (!m.upright || m.dz <= dprI) && m.smooth === false && m.blocks > 100 && m.bad === 0)), m });
        B2.push({ name, ok: m.tiles && m.tiles.length >= 5 && m.tiles.every(h => h > 40 && (!m.upright || h <= 108 * Math.max(1, Math.floor(Math.min(3, m.dpr) + 1e-6)) + 2)), tiles: m.tiles });
        if (!m.upright) B4.push({ name, ok: !!m.man && m.man[1] / m.dpr >= 0.5 * m.mirrorH && m.tiles.length >= 5 && m.tiles.every((h, i) => h >= 0.4 * (m.tileH[i] || 1e9)),
          man: m.man && Math.round(m.man[1] / m.dpr), mirror: Math.round(m.mirrorH), tiles: m.tiles.map((h, i) => h + '/' + m.tileH[i]) });
        if (m.upright) B3.push({ name, ok: !!m.man && m.man[1] / m.dpr >= 0.5 * m.mirrorH, man: m.man && m.man[1] / m.dpr, mirror: m.mirrorH });
        if (process.env.BOHEMIA_SHOT_DIR) await pg.screenshot({ path: path.join(process.env.BOHEMIA_SHOT_DIR, 'barber_' + name + '.png') });
        await ctx.close();
      }
      ok('B1 THE BARBER\'S MAN IS HIS OWN PIXELS (' + B1.map(r => r.name + ' ' + (r.m.kind === 'kit4' ? 'the 4x sheet at ' + r.m.hd : r.m.dz + ' of the glass\'s pixels to one of his at ' + r.m.dpr + 'x, ' + r.m.bad + ' of ' + r.m.blocks + ' blocks broken')).join('; ') + ')',
        B1.length === 4 && B1.every(r => r.ok), JSON.stringify(B1.filter(r => !r.ok).map(r => Object.assign({ name: r.name }, r.m))));
      ok('B2 THE CLOTHES TILES: the man in every tile no taller than his own pixels', B2.every(r => r.ok), JSON.stringify(B2));
      ok('B3 NO DARK WELL: upright he stands at least half the mirror\'s height', B3.length === 1 && B3.every(r => r.ok), JSON.stringify(B3));
      ok('B4 BIG ON A BIG GLASS: sideways, the laptop and his 1920 x 1080: he stands at least half the mirror and two fifths of every CLOTHES tile', B4.length === 3 && B4.every(r => r.ok), JSON.stringify(B4));
    }
  } catch (e) { ok('ran to the end', false, String(e && e.stack || e).slice(0, 300)); }
  finally { await b.close(); srv.close(); }
  if (PLANT && BLIND.length) ok('every plant found its line', false, BLIND.join('; '));
  ok('E1 nothing threw', !errs.length, errs.slice(0, 3).join(' / '));
  console.log('\nA TAP NEVER LEAVES A CARD: ' + pass + ' passed, ' + fail + ' failed' + (PLANT ? ' (PLANTED: K6 and B1 must be red)' : ''));
  process.exit(fail ? 1 : 0);
})();
