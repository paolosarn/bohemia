#!/usr/bin/env node
/* ============================================================================
   THE CARD UNDER THE FINGER GATE (HOVER ONE, 12/12/26; VAMILY rule 618, ask row 1086).
   Research: records/BOHEMIA_HOVER_ONE_THE_CARD_UNDER_THE_FINGER_12_12_26.md. The card: slices/bohemia_hover_card.js; the map's
   cards slices/bohemia_hover_map.js; the fight's and the crew screen's __THE_CARD_UNDER_THE_FINGER__ blocks.
   PAOLO 12/12: 'Battle Brothers, when I'm on mouse and keyboard and I hover my mouse over one of my crew members or over a settlement,
   it will show me shit, do we have anything like that in place?'

     S1 ONE CARD: the module is on the map, the fight and the crew screen; it wears THE STANDARD's ghost and the camera's letters;
        the timings are the research's (250 ms under the mouse, 350 ms under a still finger, 10 px of drift); his map's pin menu
        yields to a held card
     M1 THE MAP, A MOUSE: resting on a town's name brings its card (its kind, who holds it, how they stand with him); off it, gone
     M2 his company: men, food and medicine, its strength
     M3 a band or a roaming party on the glass: what it is, how many, its skulls
     M4 a boss's card: his name, how many stand there, his skulls (built from the bosses' own data)
     M5 THE MAP, A FINGER: held still on a town, its card above or beside it; no walk, no pin menu, no town opened; let go, gone,
        and the click after it eaten. Held on the bare ground: no card, the pin menu as before. A second finger: no card. A finger
        that drifts: no card
     F1 THE FIGHT, A MOUSE: on his man, his eight in BOHEMIAN order (rule 615) and his nerve face; on theirs, armour and health and
        no numbers of theirs
     F2 THE FIGHT, A FINGER: held on a man, his card; no weapon card, no tap
     R1 THE CREW SCREEN, A MOUSE: on a man, his eight; on a piece in the stash, what he wears there now and the difference
     R2 THE CREW SCREEN, A FINGER: held on a piece, its card; let go, nothing compared or put on
     Z1 THE UI SIZE: LARGEST draws the card bigger than NORMAL (bohemia.uisize.v1)
     P1 NEVER OVER WHAT HE LOOKS AT: every card shown in this run sits off the thing's own box and off the phone and the top bar
     E1 nothing threw
   --plant: the click after a held card is not eaten; R2 must go red.
   ============================================================================ */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.dirname(__dirname);
const PLANT = process.argv.includes('--plant');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + String(w).slice(0, 400) + ']' : '')); };
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const PLANTS = PLANT ? { '/slices/bohemia_hover_card.js': [["root.addEventListener('click', eat('click'), true);", '']] } : {};
const BLIND = [];
function serve() {
  const srv = http.createServer((rq, rs) => {
    const u = decodeURIComponent(rq.url.split('?')[0]), f = path.join(ROOT, u.replace(/^\/+/, ''));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; return rs.end(); }
    rs.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream');
    if (PLANTS[u]) { let t = fs.readFileSync(f, 'utf8'); PLANTS[u].forEach(([a, b]) => { if (t.indexOf(a) < 0) BLIND.push(u + ': ' + a.slice(0, 40)); t = t.split(a).join(b); }); return rs.end(t); }
    fs.createReadStream(f).pipe(rs);
  });
  return new Promise(r => srv.listen(0, '127.0.0.1', () => r(srv)));
}
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const STATUS = () => { const s = BohemiaHover.status(); return { on: s.on, key: s.key, how: s.how, text: s.last && s.last.text, kind: s.last && s.last.kind, place: s.place, z: s.z, ate: s.ate, err: s.err }; };
const PLACES = [];
const keep = (s, where) => { if (s && s.on && s.place) PLACES.push({ where, over: s.place.overThing, obs: s.place.overObs }); };

(async () => {
  /* ---------- S1 ---------- */
  const card = read('slices/bohemia_hover_card.js'), map = read('slices/bohemia_hover_map.js');
  const pages = { map: read('slices/BOHEMIA_CITY_WORLD.html'), fight: read('slices/BOHEMIA_FIGHT.html'), crew: read('slices/BOHEMIA_ROSTER_SCREEN.html') };
  const loads = Object.keys(pages).filter(k => /<script src="bohemia_hover_card\.js"><\/script>/.test(pages[k]));
  const s1 = { loads, mapCards: /<script src="bohemia_hover_map\.js"><\/script>/.test(pages.map), ghost: /--u-tape-ghost/.test(card) && /--u-osd-edge/.test(card) && /--u-f-label/.test(card),
    times: /MOUSE_MS: 250, HOLD_MS: 350, SLOP: 10/.test(card), size: /bohemia\.uisize\.v1/.test(card), pin: /BohemiaHover\.holding\(\)\) return;/.test(read('slices/bohemia_his_map.js')),
    blocks: /__THE_CARD_UNDER_THE_FINGER__/.test(pages.fight) && /__THE_CARD_UNDER_THE_FINGER__/.test(pages.crew) };
  ok('S1 ONE CARD: on the map, the fight and the crew screen, the STANDARD\'s ghost and the camera\'s letters, 250/350 ms and 10 px, the UI size, his map\'s pin menu yields',
    loads.length === 3 && s1.mapCards && s1.ghost && s1.times && s1.size && s1.pin && s1.blocks, JSON.stringify(s1));

  const srv = await serve(), port = srv.address().port, base = 'http://127.0.0.1:' + port + '/slices/';
  const { chromium } = require('playwright'); const b = await chromium.launch(); const errs = [];
  const newPage = async (phone) => { const ctx = await b.newContext(phone ? { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 } : { viewport: { width: 1366, height: 768 } });
    const pg = await ctx.newPage(); pg.on('pageerror', e => errs.push(String(e).slice(0, 160))); return { ctx, pg }; };
  const rest = async (pg, x, y) => { await pg.mouse.move(x, y); await sleep(60); await pg.mouse.move(x + 1, y); await sleep(450); };
  const holdAt = async (ctx, pg, pts, ms) => { const cdp = await ctx.newCDPSession(pg); await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: pts.map(p => ({ x: p.x, y: p.y })) }); await sleep(ms); return cdp; };
  const lift = async (cdp) => { await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await sleep(700); };

  try {
    /* ---------- THE CREW SCREEN (R1, R2, Z1) ---------- */
    for (const phone of [false, true]) {
      const { ctx, pg } = await newPage(phone);
      await pg.goto(base + 'BOHEMIA_ROSTER_SCREEN.html'); await sleep(3500);
      await pg.evaluate(() => { const S = BohemiaRosterScreen.state, its = []; S.crew.forEach(m => { if (m.gear && m.gear.body && its.length < 2) its.push(m.gear.body); }); localStorage.setItem('bohemia.bag.v1', JSON.stringify(its)); });
      await pg.reload(); await sleep(3500);
      const man = await pg.evaluate(() => { const e = document.querySelectorAll('#front [data-man]')[1] || document.querySelector('[data-man]'); const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
      await pg.evaluate(() => { const v = document.querySelector('#views button[data-view="bag"]'); if (v) v.click(); }); await sleep(500);
      const it = await pg.evaluate(() => { const e = document.querySelector('#bag .slot[data-bag]'); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
      if (!phone) {
        await rest(pg, man.x, man.y); const a = await pg.evaluate(STATUS); keep(a, 'crew man');
        const order = a.text ? (a.text.match(/\b(BLK|OFF|HP|END|MRK|INI|AVD|NRV)\b/g) || []).join(' ') : '';
        let b2 = null; if (it) { await rest(pg, it.x, it.y); b2 = await pg.evaluate(STATUS); keep(b2, 'crew item'); }
        ok('R1 THE CREW SCREEN, A MOUSE: on a man his eight in BOHEMIAN order; on a piece in the stash what he wears there now and the difference',
          a.on && a.kind === 'man' && order === 'BLK OFF HP END MRK INI AVD NRV' && !!b2 && b2.on && b2.kind === 'item' && /\bNOW\b/.test(b2.text) && /\bCHANGE\b/.test(b2.text), JSON.stringify({ man: a.text, order, item: b2 && b2.text }));
        await pg.mouse.move(5, 5); await sleep(300);
        const z1 = await pg.evaluate(() => BohemiaHover.status().place); await pg.evaluate(() => localStorage.setItem('bohemia.uisize.v1', '3'));
        if (it) await rest(pg, it.x, it.y); const z3 = await pg.evaluate(STATUS); keep(z3, 'crew item largest');
        ok('Z1 THE UI SIZE: LARGEST draws the card bigger than NORMAL', !!b2 && z3.on && z3.place.w > b2.place.w && z3.z > b2.place.z, JSON.stringify({ normal: b2 && b2.place && [b2.place.w, b2.place.z], largest: [z3.place && z3.place.w, z3.z] }));
        await pg.evaluate(() => localStorage.removeItem('bohemia.uisize.v1'));
      } else if (it) {
        const cdp = await holdAt(ctx, pg, [it], 600); const h = await pg.evaluate(STATUS); keep(h, 'crew item held');
        await lift(cdp); const after = await pg.evaluate(() => ({ on: BohemiaHover.status().on, cmp: BohemiaRosterScreen.state.cmp, ate: BohemiaHover.status().ate }));
        ok('R2 THE CREW SCREEN, A FINGER: held on a piece, its card; let go, the card is gone and nothing was compared or put on (the click after it eaten)',
          h.on && h.kind === 'item' && h.how === 'touch' && !after.on && after.cmp == null && after.ate.click >= 1, JSON.stringify({ held: h.text, after }));
      } else ok('R2 a piece in the stash to hold', false, 'no stash tile');
      await ctx.close();
    }
    /* ---------- THE FIGHT (F1, F2) ---------- */
    for (const phone of [false, true]) {
      const { ctx, pg } = await newPage(phone);
      await pg.goto(base + 'BOHEMIA_FIGHT.html'); await sleep(6500);
      const men = await pg.evaluate(() => FIGHT.S.units.filter(v => FIGHT.onField(v) && FIGHT.shown(v) && (v.side === 'you' || FIGHT.sideSees('you', v)) && !v.decoy).map(v => { const X = sx((v.x + .5 + stagger(v.y)) * UI.tw), Yf = sy((v.y + .9) * UI.th); return { side: v.side, x: X, y: Yf - manH() * .45 }; }).filter(p => p.x > 20 && p.x < W - 20 && p.y > TOPH + 10 && p.y < H - BOTH - 10));
      const mine = men.find(q => q.side === 'you'), theirs = men.find(q => q.side === 'them');
      if (!phone) {
        let a = null, c = null; if (mine) { await rest(pg, mine.x, mine.y); a = await pg.evaluate(STATUS); keep(a, 'fight his man'); }
        if (theirs) { await rest(pg, theirs.x, theirs.y); c = await pg.evaluate(STATUS); keep(c, 'fight theirs'); }
        const face = await pg.evaluate(() => !!document.querySelector('#bhcard img.bh-f'));
        const order = a && a.text ? (a.text.match(/\b(BLK|OFF|HP|END|MRK|INI|AVD|NRV)\b/g) || []).join(' ') : '';
        ok('F1 THE FIGHT, A MOUSE: on his man his eight in BOHEMIAN order and his nerve face; on theirs armour and health and no numbers of theirs',
          !!a && a.on && order === 'BLK OFF HP END MRK INI AVD NRV' && !!c && c.on && /ARMOUR/.test(c.text) && /HEALTH/.test(c.text) && !/\bBLK\b/.test(c.text) && face, JSON.stringify({ his: a && a.text, theirs: c && c.text, face }));
      } else {
        const before = await pg.evaluate(() => ({ sel: UI.sel ? (UI.sel.id || 1) : null, pend: !!UI.pend }));
        let h = null, after = null; if (mine) { const cdp = await holdAt(ctx, pg, [mine], 600); h = await pg.evaluate(STATUS); keep(h, 'fight held'); await lift(cdp);
          after = await pg.evaluate(() => ({ on: BohemiaHover.status().on, wcard: UI.wcard || null, sel: UI.sel ? (UI.sel.id || 1) : null, pend: !!UI.pend })); }
        ok('F2 THE FIGHT, A FINGER: held on his man, his card; let go, no weapon card and no tap (nothing picked)',
          !!h && h.on && h.kind === 'man' && h.how === 'touch' && !after.on && !after.wcard && after.sel === before.sel && after.pend === before.pend, JSON.stringify({ held: h && h.text, before, after }));
      }
      await ctx.close();
    }
  } catch (e) { ok('the crew screen and the fight ran', false, e && e.stack); }
  await b.close(); srv.close();

  /* ---------- THE MAP, ON THE DEMO (M1 to M5) ---------- */
  if (!PLANT) {
    const { open, offTheTown } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
    for (const prof of ['computer', 'phone_portrait']) {
      let d = null;
      try {
        d = await open({ profile: prof, fog: false });
        const fr = d.fr, pg = d.page; pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
        await sleep(5000); await fr.evaluate(() => { try { loopClose(); } catch (e) {} }); await fr.evaluate(offTheTown).catch(() => null); await sleep(1500);
        const fb = await (await fr.frameElement()).boundingBox();
        const P = await fr.evaluate(() => { render(); const c = document.getElementById('cv').getBoundingClientRect(), k = c.width / CVW, on = (b) => b && b.y > 130 && b.y < CVH - 300 && b.x > 30 && b.x + b.w < CVW - 30;
          const t = MAP_TOWN_HIT.filter(q => q.plate && on(q.plate))[0], Y = MAP_DREW.you, WB = window.BohemiaWild;
          const band = ((WB && WB.hits) || []).filter(h => h && on(h.box))[0] || (MAP_PARTY_HIT || []).filter(h => h && on(h.box))[0];
          let bare = null; for (let yy = 200; yy < CVH - 320 && !bare; yy += 23) for (let xx = 40; xx < CVW - 40 && !bare; xx += 23) { if (!BohemiaMapFinger.gather(xx, yy).length && !(Y && Math.hypot(Y.x - xx, Y.y - yy) < 90)) bare = { x: c.left + xx * k, y: c.top + yy * k }; }
          return { town: t ? { n: t.name, x: c.left + (t.plate.x + t.plate.w / 2) * k, y: c.top + (t.plate.y + t.plate.h / 2) * k } : null, you: Y ? { x: c.left + Y.x * k, y: c.top + (Y.y - Math.max(12, (Y.h || 40) * 0.4)) * k } : null,
            band: band ? { x: c.left + (band.box.x + band.box.w / 2) * k, y: c.top + (band.box.y + band.box.h / 2) * k } : null, bare }; });
        const at = (p) => ({ x: fb.x + p.x, y: fb.y + p.y });
        if (prof === 'computer') {
          let a = null, off = null; if (P.town) { const q = at(P.town); await rest(pg, q.x, q.y); a = await fr.evaluate(STATUS); keep(a, 'map town'); }
          if (P.bare) { const q = at(P.bare); await rest(pg, q.x, q.y); off = await fr.evaluate(STATUS); }
          ok('M1 THE MAP, A MOUSE: resting on ' + (P.town && P.town.n) + '\'s name its card (its kind, who holds it, how they stand with him); on the bare ground, gone',
            !!a && a.on && a.kind === 'town' && /\b(CAMP|TOWN|FORTRESS|PLACE)\b/.test(a.text) && /TO YOU/.test(a.text) && !!off && !off.on, JSON.stringify({ town: a && a.text, off: off && off.on }));
          let y = null; if (P.you) { const q = at(P.you); await rest(pg, q.x, q.y); y = await fr.evaluate(STATUS); keep(y, 'map company'); }
          ok('M2 his company: men, food and medicine, its strength', !!y && y.on && y.kind === 'company' && /\bMEN\b/.test(y.text) && /\bFOOD\b/.test(y.text) && /\bMEDICINE\b/.test(y.text) && /\bSTRENGTH\b/.test(y.text), y && y.text);
          /* bands leave their homes on the clock: a few days on, stood on the open block with the most of them in his sight (THE WILD's
             own W2 search, gates/the_wild_is_full_of_bands_gate.js) */
          await pg.mouse.move(5, 5); await sleep(300);
          const band = await fr.evaluate(() => { try { travelStop(); } catch (e) {} DAY.day = Math.max(DAY.day | 0, 5); try { daySync(); } catch (e) {}
            const W = window.BohemiaWild; if (!W || !W.list) return null; const L = W.list(), N = om.n; let best = null;
            for (let y = -24; y < N + 24; y += 2) for (let x = -24; x < N + 24; x += 2) { if (!cityWalkable(x, y)) continue; const inV = x >= 0 && y >= 0 && x < N && y < N; if (inV && !sightAtOpen(x, y)) continue;
              city.x = x; city.y = y; let n = 0; L.forEach(b => { if (W.heSees(b) && !(b.at.x === b.home.x && b.at.y === b.home.y)) n++; }); if (!best || n > best.n) best = { x, y, n }; }
            if (!best) return null; city.x = best.x; city.y = best.y; try { __G.x = best.x; __G.y = best.y; } catch (e) {} try { render(); } catch (e) {}
            const c = document.getElementById('cv').getBoundingClientRect(), k = c.width / CVW;
            const h = (W.hits || []).filter(q => q && q.box && q.box.x > 20 && q.box.y > 120 && q.box.x + q.box.w < CVW - 20 && q.box.y + q.box.h < CVH - 260)[0];
            return h ? { x: c.left + (h.box.x + h.box.w / 2) * k, y: c.top + (h.box.y + h.box.h / 2) * k, n: best.n } : { none: true, n: best.n, hits: (W.hits || []).length }; });
          let w = null; if (band && !band.none) { const q = at(band); await rest(pg, q.x, q.y); w = await fr.evaluate(STATUS); keep(w, 'map band'); }
          else if (P.band) { const q = at(P.band); await rest(pg, q.x, q.y); w = await fr.evaluate(STATUS); keep(w, 'map band'); }
          ok('M3 a band or a roaming party on the glass: what it is, how many, its skulls', !!w && w.on && (w.kind === 'band' || w.kind === 'party') && /HOW MANY/.test(w.text) && /AGAINST YOU/.test(w.text)
            && await fr.evaluate(() => document.querySelectorAll('#bhcard .bh-sk i').length > 0), w ? w.text : JSON.stringify(band));
          const boss = await fr.evaluate(() => { const D = window.BohemiaBosses && BohemiaBosses.data ? BohemiaBosses.data() : null, r = D && D.bosses && D.bosses[0]; if (!r) return null;
            const c = BohemiaHoverMap.bossCard({ name: r.n }, 'boss:' + r.n, null); return { n: r.n, title: c.title, tag: c.tag, rows: c.rows, skulls: c.skulls, html: BohemiaHover.html(c).length }; });
          ok('M4 a boss\'s card: his name, where, how many stand there', !!boss && boss.title === String(boss.n).toUpperCase() && boss.rows.some(r => r[0] === 'HOW MANY' || r[0] === 'WHERE') && boss.html > 40, JSON.stringify(boss));
        } else {
          const r5 = {};
          if (P.town) { const cdp = await holdAt(pg.context(), pg, [at(P.town)], 650); const h = await fr.evaluate(() => Object.assign(BohemiaHover.status(), { menu: !!(window.__HIS_MAP_MENU && __HIS_MAP_MENU.open), travel: !!(typeof TRAVEL !== 'undefined' && TRAVEL), town: !!(LOOP.frame && LOOP.frame.style.display === 'block') }));
            r5.held = { on: h.on, kind: h.last && h.last.kind, how: h.how, menu: h.menu, travel: h.travel, town: h.town }; keep(h, 'map town held');
            await lift(cdp); r5.after = await fr.evaluate(() => ({ on: BohemiaHover.status().on, ate: BohemiaHover.status().ate.click, menu: !!(window.__HIS_MAP_MENU && __HIS_MAP_MENU.open), travel: !!(typeof TRAVEL !== 'undefined' && TRAVEL), town: !!(LOOP.frame && LOOP.frame.style.display === 'block') })); }
          if (P.bare) { const cdp = await holdAt(pg.context(), pg, [at(P.bare)], 800); r5.bare = await fr.evaluate(() => ({ on: BohemiaHover.status().on, menu: !!(window.__HIS_MAP_MENU && __HIS_MAP_MENU.open) })); await lift(cdp);
            await fr.evaluate(() => { const m = document.getElementById('hismapmenu'); if (m) m.style.display = 'none'; window.__HIS_MAP_MENU = { open: false }; }); }
          if (P.town && P.you) { const cdp = await holdAt(pg.context(), pg, [at(P.town), at(P.you)], 650); r5.pinch = await fr.evaluate(() => BohemiaHover.status().on); await lift(cdp); }
          if (P.town) { const q = at(P.town), cdp = await pg.context().newCDPSession(pg);
            await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: q.x, y: q.y }] }); await sleep(120);
            for (let i = 1; i <= 4; i++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: q.x + i * 8, y: q.y }] }); await sleep(40); }
            await sleep(500); r5.drift = await fr.evaluate(() => BohemiaHover.status().on); await lift(cdp); }
          ok('M5 THE MAP, A FINGER: held on a town its card, no walk, no pin menu, no town opened; let go, gone and the click eaten; held on the bare ground, no card and the pin menu; two fingers or a drift, no card',
            !!r5.held && r5.held.on && r5.held.kind === 'town' && r5.held.how === 'touch' && !r5.held.menu && !r5.held.travel && !r5.held.town && !r5.after.on && r5.after.ate >= 1 && !r5.after.travel && !r5.after.town && !r5.after.menu
            && !!r5.bare && !r5.bare.on && r5.bare.menu && r5.pinch === false && r5.drift === false, JSON.stringify(r5));
        }
      } catch (e) { ok('the map on ' + prof + ' ran', false, e && e.stack); }
      if (d) await d.close();
    }
  }
  /* ---------- P1, E1 ---------- */
  const bad = PLACES.filter(p => p.over > 0 || p.obs > 0);
  ok('P1 NEVER OVER WHAT HE LOOKS AT: ' + PLACES.length + ' cards shown, every one off the thing\'s own box, the phone and the top bar', PLACES.length >= (PLANT ? 4 : 10) && !bad.length, JSON.stringify(bad.length ? bad : PLACES.map(p => p.where)));
  ok('E1 nothing threw', !errs.length, errs.slice(0, 3).join(' | '));
  if (BLIND.length) ok('the plant found its line', false, BLIND.join('; '));
  console.log('\nTHE CARD UNDER THE FINGER GATE' + (PLANT ? ' (--plant: R2 must be red)' : '') + ': ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
