/* ==========================================================================
   THE SCAVENGE SCREEN IS CLEAN  (SCAVENGE THREE, 12/15/26; ask rows 1178 and 1179)

   PAOLO 12/15, his phone, the scavenge game's page: three dots and X2, rows HOUSE 0 / GROUND 0 / CAR 1 with dim pictures, THE BAG,
   ammo and a bottle drawn over the LEAVE key: 'look at this ai horeshit slop on the phone bro!!!! ur leaking ai slop man wtffff'.
   His laptop, the scavenge board: his second man not drawn at all, the other standing giant on the rooftops: 'look at how fucking one
   of my guys are invisible on this shit bro wtf!!!'.

   FROM HIS LATE SAVE (tools/bohemia_coordinator_late_save_eyes.js's day-52 company: twelve men), at the three sizes of his standing
   screen law 17 (a phone upright 390x844, on its side 844x390, his laptop 1920x1080), every camp's lot searched with a real finger
   (a mouse on the laptop):
     M  EVERY MAN IN THE PARTY IS DRAWN ON THE BOARD: as many men on the board as the company the board dealt; each one SEEN ON THE
        GLASS (the game's own canvas read with him drawn and with only him left out: his own pixels are there), his whole body inside
        the glass and clear of the phone; ON THE GROUND (the tile under his feet passable, not raised, not a roof, and nothing raised
        in front of him: the board is drawn flat, a house south of him is painted under his feet); AT THE FIGHT'S OWN SIZE (his sheet's
        98 px ruler drawn MAN_ROWS 1.8 rows of this ground, never under 49 points: slices/BOHEMIA_FIGHT.html rigScale, within its
        whole-pixel snap of 6 percent).
     P  THE PHONE'S PAGE IS ONE CLEAN SCREEN, with things found (spots played on the beat until three or more are in FOUND):
        P1 NOTHING OVER A KEY: every picture on the page lies inside its own box (a row, a well, a key) and over no key it is not part
           of; nothing of the page spills out of the page; LEAVE is the thing under a finger at its own middle.
        P2 EVERY ROW HAS WORDS: each row says what a press does in words and how many are left in words; no text on the page is a bare
           number or 'x' and a number.
        P3 NO MEANINGLESS STRIP: no canvas on the page (the beat's dots and the combo were one).
   PLANTED (upright, on the live game and page): a picture over LEAVE, a row of a word and a bare number, the strip put back, a man
   taken off the board, a man with no drawing, a man stood behind a house, the man at a fixed 100 points on the laptop's ground: each
   must go red.

   Run: node gates/the_scavenge_screen_is_clean_gate.js [--size phone_portrait|phone_landscape|widescreen] [--towns N] [--shots DIR]
   ========================================================================== */
'use strict';
const path = require('path');
const ROOT = path.dirname(__dirname);
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined ? '  [' + String(x).slice(0, 900) + ']' : '')); return g; };
const caught = (m, bad) => ok('PLANTED: ' + m + ' goes red', bad.length > 0, bad.length ? 'caught: ' + bad[0] : 'NOT CAUGHT: the check passed a planted wrong thing');
const arg = n => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };
const SIZE = arg('--size'), TOWNS = arg('--towns') ? +arg('--towns') : 99, SHOTS = arg('--shots');
const SIZES = ['phone_portrait', 'phone_landscape', 'widescreen'].filter(s => !SIZE || s === SIZE);
const HIRES = [['THE ROAD KNIGHT', 'hedge_knight', 9], ['THE BLADE', 'swordmaster', 8], ['THE GUN FOR HIRE', 'sellsword', 9], ['OLD SARGE', 'retired_soldier', 8], ['WILD ONE', 'wildman', 8], ['THE PIT', 'gladiator', 8], ['THE HUNTER', 'hunter', 8], ['THE BUTCHER', 'butcher', 7], ['THE MASON', 'mason', 7]];
const cityOf = P => P.frames().find(f => /BOHEMIA_CITY_WORLD/.test(f.url()));
const townOf = P => P.frames().filter(f => /SETTLEMENT_SCREEN/.test(f.url()));
const shot = async (P, name) => { if (SHOTS) await P.screenshot({ path: path.join(SHOTS, name + '.png') }).catch(() => {}); };

async function lateSave(size) {
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const d = await drive.open({ profile: size, fog: false, engage: false, arm });
  await d.fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 180000 });
  await d.fr.evaluate(([H]) => {
    localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
    try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
    DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
    loopSettleBats(44000, 'late save');
  }, [HIRES]);
  await d.page.waitForTimeout(2500);
  return d;
}
const fingerOf = (P, size) => async (x, y) => { if (size === 'widescreen') await P.mouse.click(x, y); else await P.touchscreen.tap(x, y); };
async function town(P, b) {
  const fr = cityOf(P); if (!fr) return null;
  await fr.evaluate(b => { city.x = b.x; city.y = b.y; loopOpenTown({ name: b.n, x: b.x, y: b.y, tier: b.t }); }, b).catch(() => {});
  for (let i = 0; i < 160; i++) { await P.waitForTimeout(250);
    for (const x of townOf(P))
      if (await x.evaluate(n => { try { const S = BohemiaSettlement; return S.ready() && S.state.place && S.state.place.name === n && !document.getElementById('arrive') && S.picIn(); } catch (e) { return false; } }, b.n).catch(() => false)) return x;
    if (i === 40) await fr.evaluate(() => { try { btwFrameRest(); } catch (e) {} }).catch(() => {}); }
  return null;
}
async function leaveTown(P, sf) {
  await sf.evaluate(() => { const c = document.getElementById('close'); if (BohemiaSettlement.state.open && c) c.click(); }).catch(() => {});
  await cityOf(P).evaluate(() => { try { loopClose(); } catch (e) {} }).catch(() => {});
  await P.waitForTimeout(1200);
}
/* a real finger on the lot, then on SEARCH THE LOT; the game's own frame once it plays */
async function search(P, sf, tap) {
  const fb = await (await sf.frameElement()).boundingBox(); let btn = null;
  for (let k = 0; k < 6 && !btn; k++) { const q = await sf.evaluate(() => BohemiaSettlement.where('lot')).catch(() => null); if (!q) return { nolot: true };
    await tap(fb.x + q.x, fb.y + q.y); await P.waitForTimeout(800);
    btn = await sf.evaluate(() => { if (BohemiaSettlement.state.open !== 'lot') return null; const e = [...document.querySelectorAll('#sbody .act')].find(x => /Search the lot/.test(x.textContent || '')); if (!e || e.disabled) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }).catch(() => null); }
  if (!btn) return { nobutton: true };
  await tap(fb.x + btn.x, fb.y + btn.y);
  let gf = null, st = null;
  for (let i = 0; i < 300; i++) { try { const h = await sf.$('#scavgame'); gf = h ? await h.contentFrame() : null; } catch (e) { gf = null; }
    st = gf ? await gf.evaluate(() => window.SCAV && SCAV.phase).catch(() => null) : null; if (['play', 'empty', 'failed', 'closed'].includes(st)) break; await P.waitForTimeout(250); }
  if (st !== 'play') return { phase: st };
  await P.waitForTimeout(1600);   /* every man's drawings cut (one a frame) */
  return { gf };
}

/* M: every man, measured on the glass */
const MEN = () => (async () => {
  const S = SCAV, B = S.board, V = S.view, out = { bad: [], n: S.men.length, crew: B.crew.length, seen: [] };
  if (S.men.length !== B.crew.length) out.bad.push(S.men.length + ' men on the board of the ' + B.crew.length + ' the board dealt (' + B.crew.filter(c => !S.men.some(m => m.name === c.name)).map(c => c.name).join(', ') + ' not drawn)');
  const want = Math.max(1.8 * V.Th, 49), have = (S.manK || 0) * 98;
  out.size = [Math.round(have), Math.round(want), +(V.Th).toFixed(1)];
  if (!(Math.abs(have / want - 1) <= 0.065)) out.bad.push('the man is ' + Math.round(have) + ' points on ground whose 1.8 rows are ' + Math.round(want) + ' (the fight draws him 1.8 rows of his ground)');
  const cv = document.getElementById('g'), cx = cv.getContext('2d'), D = cv.width / innerWidth;
  const raf = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  const ink = (b) => { const X = Math.max(0, Math.floor(b.x * D)), Y = Math.max(0, Math.floor(b.y * D)), w = Math.min(cv.width - X, Math.ceil(b.w * D)), h = Math.min(cv.height - Y, Math.ceil(b.h * D));
    if (w <= 0 || h <= 0) return 0; const d = cx.getImageData(X, Y, w, h).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 40) n++; return n / (w * h); };
  const P = S.phoneR ? { l: S.phoneR.l + 10, t: S.phoneR.t + 10, r: S.phoneR.r - 10, b: S.phoneR.b - 10 } : null;
  for (const m of S.men) {
    const name = m.name, b0 = m._drawn && performance.now() - m._drawn.at < 800 ? m._drawn : null;
    if (!b0) { out.bad.push(name + ' is not drawn'); continue; }
    const b = { x: b0.x - 4, y: b0.y - 4, w: b0.w + 8, h: b0.h + 8 };
    let on = 1, off = 0;
    for (let k = 0; k < 3; k++) { window.__SCAV_HIDE = m.i; await raf(); off = Math.max(off, ink(b)); window.__SCAV_HIDE = null; await raf(); on = Math.min(on, ink(b)); }
    window.__SCAV_HIDE = null;
    const own = on - off; out.seen.push(+own.toFixed(3));
    if (!(own >= 0.03)) out.bad.push(name + ' is not seen on the glass (' + (own * 100).toFixed(1) + '% of his box is his)');
    if (b0.x < -2 || b0.y < -2 || b0.x + b0.w > innerWidth + 2 || b0.y + b0.h > innerHeight + 2) out.bad.push(name + ' is partly off the glass');
    if (P && b0.x + b0.w * 0.8 > P.l && b0.x + b0.w * 0.2 < P.r && b0.y + b0.h > P.t && b0.y + b0.h * 0.1 < P.b) out.bad.push(name + ' stands under the phone');
    const fx = Math.floor(m.x + 0.5), fy = Math.floor(m.y + 0.9), t = B.tiles[fy] && B.tiles[fy][fx], f = B.tiles[fy + 1] && B.tiles[fy + 1][fx];
    if (!t || !t.pass || t.lvl > 0 || t.roof) out.bad.push(name + ' stands on a roof or a raised tile (' + fx + ',' + fy + ')');
    else if (f && (f.lvl > 0 || f.roof)) out.bad.push(name + ' stands behind a house: it is painted under his feet (' + fx + ',' + fy + ')');
  }
  return out;
})();
async function men(gf) { return gf.evaluate(MEN.toString().replace(/^\(\) => /, '')).catch(e => ({ bad: ['the board could not be read: ' + e.message] })); }

/* P: the phone's page, in the top page */
const PAGE = () => {
  const ph = document.getElementById('bohphone'), pg = ph && ph.querySelector('.page[data-page=scav]'), pb = pg && pg.querySelector('.pb'), out = { bad: [] };
  if (!pb) { out.bad.push('the phone is not on its SCAVENGE page'); return out; }
  const R = pb.getBoundingClientRect(), rr = e => e.getBoundingClientRect(), cut = (a, b) => a.left < b.right - 0.5 && a.right > b.left + 0.5 && a.top < b.bottom - 0.5 && a.bottom > b.top + 0.5;
  const keys = [...pb.querySelectorAll('button')].filter(b => { const q = rr(b); return q.width > 0 && q.height > 0; });
  /* P1: nothing over a key, nothing out of its box, nothing out of the page */
  [...pb.querySelectorAll('img, canvas, svg')].forEach(im => { const q = rr(im); if (!(q.width > 0 && q.height > 0)) return;
    const own = im.closest('button, i, .sw') || im.parentElement, oq = rr(own), what = (im.getAttribute('alt') || im.tagName.toLowerCase());
    if (q.left < oq.left - 1 || q.right > oq.right + 1 || q.top < oq.top - 1 || q.bottom > oq.bottom + 1) out.bad.push('a picture (' + what + ') spills out of its box');
    keys.forEach(k => { if (!k.contains(im) && cut(q, rr(k))) out.bad.push('a picture (' + what + ') is drawn over the key ' + (k.textContent || '').trim().slice(0, 20)); });
    if (q.left < R.left - 1 || q.right > R.right + 1 || q.top < R.top - 1 || q.bottom > R.bottom + 1) out.bad.push('a picture (' + what + ') is out of the page'); });
  const go = pb.querySelector('.sgo');
  if (!go) out.bad.push('no LEAVE on the page');
  else { const q = rr(go); const hit = document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2);
    if (!hit || !go.contains(hit)) out.bad.push('LEAVE is covered at its own middle by ' + (hit ? hit.tagName.toLowerCase() + '.' + String(hit.className || '').split(' ')[0] : 'nothing'));
    if (q.bottom > R.bottom + 1 || q.top < R.top - 1) out.bad.push('LEAVE is cut off the page'); }
  /* P2: every row in words, never a bare number */
  const rows = [...pb.querySelectorAll('.sr')]; out.rows = rows.map(r => (r.textContent || '').replace(/\s+/g, ' ').trim());
  rows.forEach(r => { const b = r.querySelector('b'), s = r.querySelector('s'), bt = b ? b.textContent.trim() : '', st = s ? s.textContent.trim() : '';
    if ((bt.match(/[A-Za-z]{2,}/g) || []).length < 2) out.bad.push('a row does not say what a press does in words ("' + bt + '")');
    if (!/[A-Za-z]{3,}/.test(st)) out.bad.push('a row\'s count is a bare number ("' + bt + ' ' + st + '")'); });
  const walk = (e) => { for (const c of e.childNodes) { if (c.nodeType === 3) { const t = c.textContent.trim(); if (t && /^[xX×]?\s*\d+$/.test(t)) out.bad.push('a bare number on the page: "' + t + '"'); } else if (c.nodeType === 1) walk(c); } };
  walk(pb);
  /* P3: no strip */
  if (pb.querySelector('canvas')) out.bad.push('a strip (a canvas) on the page: the beat\'s dots and the combo');
  out.found = pb.querySelectorAll('.sfd img').length;
  return out;
};
async function page(P) { return P.evaluate(PAGE).catch(e => ({ bad: ['the phone could not be read: ' + e.message] })); }

/* a spot played on the beat with a finger: the phone's row sends a man, his phrase is tapped on the board */
async function playOne(P, gf, tap) {
  const row = await P.evaluate(() => { const e = [...document.querySelectorAll('#bohphone.on .scv .sr')].find(b => !b.classList.contains('hold') && !b.classList.contains('done')); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, k: e.dataset.k }; }).catch(() => null);
  if (!row) return false;
  await tap(row.x, row.y);
  for (let i = 0; i < 200; i++) { if (await gf.evaluate(() => !!(SCAV.act && SCAV.act.phase === 'phrase'))) break; await P.waitForTimeout(40); }
  const a = (await gf.evaluate(() => SCAV.state())).act, gb = await (await gf.frameElement()).boundingBox();
  if (!a) return false;
  for (const n of a.notes) {
    await gf.evaluate(at => new Promise(r => { const f = () => { const dd = at - performance.now(); dd <= 1 ? r() : setTimeout(f, Math.min(dd, 25)); }; f(); }), n.at);
    if (n.type === 'up') { await P.mouse.up().catch(() => {}); continue; }
    if (a.spot.kind === 'car' && n.type === 'down') { await P.mouse.move(gb.x + gb.width * 0.3, gb.y + gb.height * 0.5); await P.mouse.down(); continue; }
    await tap(gb.x + gb.width * 0.3, gb.y + gb.height * 0.5);
  }
  for (let i = 0; i < 250; i++) { if (await gf.evaluate(() => !SCAV.act)) break; await P.waitForTimeout(80); }
  await P.waitForTimeout(1300);   /* the find has flown into its well */
  return true;
}

async function run(size) {
  console.log('-- ' + size + ' (demo, his late save)');
  const d = await lateSave(size), P = d.page, tap = fingerOf(P, size), errs = [];
  P.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  try {
    const bases = (await cityOf(P).evaluate(() => { const bs = ctBases(); return Object.keys(bs).map(n => ({ n, t: mapTierOf(n), x: bs[n].x, y: bs[n].y })); })).filter(b => b.t === 'camp');
    let seen = 0, played = false;
    for (const b of bases) {
      if (seen >= TOWNS) break;
      const sf = await town(P, b); if (!sf) { ok(size + ' ' + b.n + ' the camp came up', false); continue; }
      const g = await search(P, sf, tap);
      if (g.nolot) { await leaveTown(P, sf); continue; }
      seen++;
      if (!ok(size + ' ' + b.n + ' SEARCH THE LOT opens the game', !!g.gf, JSON.stringify(g))) { await leaveTown(P, sf); continue; }
      await shot(P, size + '_' + b.n + '_board');
      const M = await men(g.gf);
      ok(size + ' M ' + b.n + ': every man in the party drawn on the board (' + M.n + ' of ' + M.crew + '), each seen on the glass by his own pixels, whole and clear of the phone, on the ground with nothing raised in front of him, at the fight\'s size (' + (M.size || []).join(' vs ') + ')',
        M.bad.length === 0, M.bad.join('; ') || 'own pixels ' + JSON.stringify(M.seen));
      if (!played) {
        /* P: play until FOUND holds three or more (the third find wrapped onto LEAVE before) */
        let got = 0; for (let k = 0; k < 6 && got < 3; k++) { if (!(await playOne(P, g.gf, tap))) break; got = (await g.gf.evaluate(() => SCAV.bag.length)); }
        await shot(P, size + '_' + b.n + '_phone_found');
        const Q = await page(P);
        ok(size + ' P ' + b.n + ': the phone\'s page with ' + Q.found + ' found: nothing over a key, every row in words, no bare number, no strip (' + JSON.stringify(Q.rows) + ')', Q.bad.length === 0 && Q.found >= 3, Q.bad.join('; ') || 'found ' + Q.found);
        played = Q.found >= 3;
        if (size === 'phone_portrait' && played) {
          /* the planted reds, on this live page and game */
          const plant = async (js) => { await P.evaluate(js).catch(() => {}); await P.waitForTimeout(150); const r = await page(P); await P.evaluate(() => { document.querySelectorAll('[data-plant]').forEach(e => e.remove()); }).catch(() => {}); return r.bad; };
          caught('a find drawn over LEAVE', await plant(() => { const go = document.querySelector('#bohphone .scv .sgo'), fd = document.querySelector('#bohphone .scv .sfd'), im = fd.querySelector('img').cloneNode(); im.dataset.plant = 1; fd.style.position = 'relative'; im.style.cssText = 'position:absolute;left:4px;top:' + (go.getBoundingClientRect().top - fd.getBoundingClientRect().top + 4) + 'px;height:24px'; fd.appendChild(im); }));
          caught('a row of a word and a bare number', await plant(() => { const r = document.querySelector('#bohphone .scv .sr'), c = r.cloneNode(true); c.dataset.plant = 1; c.querySelector('b').textContent = 'HOUSE'; c.querySelector('s').textContent = '0'; r.parentNode.appendChild(c); }));
          caught('the strip of dots put back', await plant(() => { const c = document.createElement('canvas'); c.dataset.plant = 1; c.style.cssText = 'width:100%;height:30px;display:block'; const w = document.querySelector('#bohphone .scv'); w.insertBefore(c, w.firstChild); }));
          const mplant = async (js) => { await g.gf.evaluate(js).catch(e => console.log('plant err', e.message)); await P.waitForTimeout(400); return (await men(g.gf)).bad; };
          const keep = await g.gf.evaluate(() => ({ x: SCAV.men[2].x, y: SCAV.men[2].y }));
          caught('a man taken off the board', await mplant(() => { SCAV.__keep = SCAV.men.slice(); SCAV.men.splice(1, 1); }));
          await g.gf.evaluate(() => { SCAV.men = SCAV.__keep; delete SCAV.__keep; });
          caught('a man with no drawing', await mplant(() => { const m = SCAV.men[1]; m.__file = m.file; m.file = 'nobody_here.webp'; m._drawn = null; }));
          await g.gf.evaluate(() => { const m = SCAV.men[1]; m.file = m.__file; });
          caught('a man stood behind a house (on the glass)', (await mplant(() => { const S = SCAV, B = S.board, V = S.view, m = S.men[2], best = [];
            for (let y = 0; y < B.h - 1; y++) for (let x = 0; x < B.w; x++) { const t = B.tiles[y][x], f = B.tiles[y + 1][x]; if (t.pass && !(t.lvl > 0) && !t.roof && f && (f.lvl > 0 || f.roof)) best.push({ x, y, d: Math.hypot(x + 0.5 - (V.x + V.cols / 2), y + 0.5 - (V.y + V.rows / 2)) }); }
            best.sort((a, b) => a.d - b.d); if (best[0]) { m.x = best[0].x; m.y = best[0].y; } })).filter(x => /behind a house|on a roof/.test(x)));
          await g.gf.evaluate(k => { SCAV.men[2].x = k.x; SCAV.men[2].y = k.y; }, keep);
        }
      }
      await P.evaluate(() => { const e = document.querySelector('#bohphone.on .scv .sgo'); if (e && !e.disabled) e.click(); }).catch(() => {});
      await P.waitForTimeout(1200);
      await P.evaluate(() => { const e = document.querySelector('#bohphone.on .scv .sgo'); if (e && !e.disabled && /TAKE/.test(e.textContent)) e.click(); }).catch(() => {});
      await P.waitForTimeout(2600);
      await leaveTown(P, sf);
    }
    ok(size + ' the save has camps with lots to search (' + seen + ')', seen >= 1);
    ok(size + ' the phone\'s page was seen with three or more found', played);
    if (size === 'widescreen') {
      /* planted: the old fixed 100 point man on the laptop's ground (1.8 rows are ~124 points here) */
      const sf = await town(P, bases.find(b => b.n === 'Homeless') || bases[0]); const g = sf ? await search(P, sf, tap) : {};
      if (g.gf) { await g.gf.evaluate(() => { SCAV.manK = 100 / 98; }); await P.waitForTimeout(300); caught('the man at a fixed 100 points on the laptop', (await men(g.gf)).bad.filter(x => /points on ground/.test(x))); }
      else ok('the laptop\'s planted size check ran', false, JSON.stringify(g));
    }
  } finally {
    ok(size + ' nothing threw', errs.length === 0, errs.slice(0, 4).join(' | '));
    await d.close().catch(() => {});
  }
}
(async () => {
  for (const s of SIZES) { try { await run(s); } catch (e) { ok(s + ' ran', false, String(e && e.stack || e).slice(0, 400)); } }
  console.log('THE SCAVENGE SCREEN IS CLEAN: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
