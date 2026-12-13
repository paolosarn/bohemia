#!/usr/bin/env node
/* ============================================================================
   GATE: THE FIGHT HAS ONE LOOK (FIGHT SCREEN SEVENTEEN, 12/13/26; VAMILY rules 605(i)(k), 634(d), 588(a), 451(a); his standing screen
   laws 7, 8, 9 and 15; HUNT ONE #4 and #18; ASSETS ONE s3 and s4). Record: records/BOHEMIA_FIGHT_SCREEN_SEVENTEEN_THE_FIGHT_HAS_ONE_LOOK_12_13_26.md.
   PAOLO 12/12: 'Remove all the numbers and wavering bullshit ui text that's flooding the whole battle'; 12/13: 'What's up with these old
   ass ugly assets... like when we first started off with the 3D shit'; 'so many things that need to be connected a lot better.'
     C1  EVERY INSIDE HAS ITS CEILING PICTURE: every inside the fight can deal (fight_ground/insides.json, the garage, the casino floor,
         the tunnels) names its ceiling with 'have' true and the picture is in the folder (no inside wears a drawn stand-in)
     C2  THE DRAWN STAND-IN IS GONE: the page's ceiling sheet draws only a picture (no kind drawn in code) and makes nothing without one
     C3  THE CEILING WAITS FOR ITS PICTURE (the real fight page, an inside, upright): with the picture taken out of the page's memory and
         its file held back on the line, no ceiling is drawn on any frame (never a stand-in) and the sheet says it is waiting; released,
         the picture itself is drawn within four seconds
     N1  NO NAME ON THE BOARD (the real fight page, a boss staged, upright): through his entrance, his moment at half and his fall, no
         word of his stands on the glass (no name card, no name or blood bar over his head, no tip stamp, no struck name, no STOP word);
         the tape's tear and stop still play (entrance > moment > fall recorded)
     Z1  A TILE READS AS A HOUSE (the demo, the first road fight, upright): while he sets his line a tile is at least open_tile_min_px
         (44) points wide, or the ground behind their line all given up for it; every man framed
     Z2  SIDEWAYS KEEPS ITS ROOM (the same, sideways): the floor met with the ground behind their line kept
     Z3  THE BELL TAKES ITS ROOM BACK (both ways): after FIGHT the frame holds the whole room behind them (the still camera holds by it)
     T1  THE SECOND TAP FORGIVES (upright): a walk previewed, a tap 0.6 of a row off that house walks it; the next row's middle previews
         the next house
     L1  NO LINE ON THE OPENING BOARD (both ways): before turn one no line stands on the board (SWEEP ONE's line is the phone's)
     A1  THE FIGHT ANNOUNCES NOTHING ON THE BOARD (the demo, both ways, the phone up): the rout's line ('They are breaking...') is not
         on the glass and stays in #say for a reader; what answers his own tap still reads
     planted: the fight page from before this build (03e643f12) turns C3 red (the drawn kind stands in); window.__BOSS_WORDS_ON_BOARD
     turns N1 red; window.__CAM_FULL_ROOM turns Z1 red; window.__LINE_ON_GLASS turns A1 red; window.__TAP_STRICT turns T1 red
   Run: node gates/the_fight_has_one_look_gate.js      (about four minutes)
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process');
const ROOT = path.join(__dirname, '..');
const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
let pass = 0, fail = 0;
const check = (ok, name, msg) => { if (ok) pass++; else fail++; console.log((ok ? 'PASS ' : 'FAIL ') + name + '  ' + msg); return ok; };
const J = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const FG = 'slices/fight_ground/';
const BEFORE_SHA = '03e643f12';

/* ---- C1, C2: the files ---- */
function c1() {
  const ids = J(FG + 'insides.json').insides.map(k => [k, FG + k + '/' + k + '.json']).concat([['garage', FG + 'garage/garage.json'], ['casino', FG + 'casino/casino_floor.json'], ['tunnels', FG + 'tunnels/tunnels.json']]);
  const bad = [];
  ids.forEach(([k, f]) => { const c = J(f).ceiling; if (!c) { bad.push(k + ' names no ceiling'); return; }
    if (c.have !== true) bad.push(k + ' have ' + c.have); else if (!c.src || !fs.existsSync(path.join(ROOT, FG, c.src))) bad.push(k + ' no file ' + c.src); });
  return { n: ids.length, bad };
}
function c2() {
  const s = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_FIGHT.html'), 'utf8');
  const a = s.indexOf('function ceilingSheet()'), b = s.indexOf('\n}\n', a), body = a >= 0 ? s.slice(a, b) : '';
  return { found: a >= 0, kinds: (body.match(/C\.kind\s*===/g) || []).length, fills: (body.match(/fillRect|fillStyle/g) || []).length, waits: /if \(!C \|\| !C\.src\) return null/.test(body) && /ceilLater\(key\); return null;/.test(body) };
}

/* ---- C3: the sheet waits (the real fight page, an inside) ---- */
async function ceilingWait(serve) {
  const o = { district: 'radio', cell: [40, 40], seed: 21, speed: 1, inside: 'radio', insideAsk: { layout: 'the_studios', flip: [false, false] }, deploy: false, auto: false };
  const d = await D.open({ file: 'BOHEMIA_FIGHT.html', bare: true, profile: 'phone_portrait', serve: serve || {}, arm: "try{localStorage.clear()}catch(e){}window.FIGHT_OPTS=" + JSON.stringify(o) + ';' });
  const out = { };
  try {
    await d.page.waitForFunction(() => typeof FIGHT_UI !== 'undefined' && FIGHT_UI.board && FIGHT.S && FIGHT.S.units, null, { timeout: 90000 });
    await d.page.waitForTimeout(1500);
    out.first = await d.page.evaluate(() => ({ ceil: UI.ceilOn, src: FIGHT.S.boardDef && FIGHT.S.boardDef.ceiling && FIGHT.S.boardDef.ceiling.src }));
    const key = out.first.src ? 'fight_ground/' + out.first.src : null; out.key = key;
    if (!key) return out;
    let hold = true; const held = [];
    await d.page.route('**/' + key, async (r) => { held.push(Date.now()); while (hold) await new Promise(z => setTimeout(z, 100)); try { await r.continue(); } catch (e) {} });
    await d.page.evaluate((key) => { try { const im = UI.imgs[key]; if (im && im.close) im.close(); } catch (e) {} delete UI.imgs[key]; UI.ceil = null; UI.ceilFor = null; window.__C3 = []; (function f() { window.__C3.push({ on: UI.ceilOn ? Object.assign({}, UI.ceilOn) : null, wait: UI.ceilWait || null }); if (window.__C3.length < 2000) requestAnimationFrame(f); })(); }, key);
    await d.page.waitForTimeout(1500);
    out.during = await d.page.evaluate(() => { const L = (window.__C3 || []).slice(2);   /* the first two frames: the sampler can run before the page's own draw of that frame */ return { frames: L.length, drawn: L.filter(x => x.on).length, drawnKind: L.filter(x => x.on && !x.on.picture).length, waiting: L.filter(x => x.wait).length }; });
    out.asked = held.length;
    hold = false;
    const t0 = Date.now(); let ok = null;
    while (Date.now() - t0 < 4000) { ok = await d.page.evaluate((src) => !!(UI.ceilOn && UI.ceilOn.picture && UI.ceilOn.src === src), out.first.src); if (ok) break; await d.page.waitForTimeout(150); }
    out.after = { picture: ok, ms: Date.now() - t0 };
  } catch (e) { out.err = String(e && e.message || e); }
  await d.close();
  return out;
}

/* ---- N1: no name on the board (a boss staged on the real fight page) ---- */
async function noName(plant) {
  const o = { seed: 13, kind: 'desert', cap: 13, formation: null, party: { count: 5, days: 3, difficulty: 1, faction: 'brigands' }, teach: false, deploy: false, auto: false, speed: 1 };
  const d = await D.open({ file: 'BOHEMIA_FIGHT.html', bare: true, profile: 'phone_portrait', arm: "try{localStorage.clear()}catch(e){}" + (plant ? 'window.__BOSS_WORDS_ON_BOARD=true;' : '') + "window.FIGHT_OPTS=" + JSON.stringify(o) + ';' });
  const out = { words: [] };
  try {
    await d.page.waitForFunction(() => typeof FIGHT_UI !== 'undefined' && FIGHT_UI.board && FIGHT.S && FIGHT.S.units && FIGHT.S.round, null, { timeout: 90000 });
    await d.page.evaluate(() => {
      const u = FIGHT.S.units.filter(v => v.side === 'them' && FIGHT.onField(v))[0]; u.boss = true; u.name = 'THE POT';
      FIGHT.S.boss = { name: 'THE POT', id: u.id, title: 'Keeper of the last good pot', tip: 'KILL HIM FIRST: HIS COOKS BREAK', kind: u.kind };
      window.__N1 = { u: u.id, words: {} };
      setInterval(() => { const L = document.getElementById('bossentrance'); if (!L) return;
        L.querySelectorAll('*').forEach(e => { let t = ''; e.childNodes.forEach(n => { if (n.nodeType === 3) t += n.textContent; }); t = t.trim(); if (!t) return;
          if (e.checkVisibility && !e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return;
          let op = 1, q = e; while (q && q !== document.body) { op *= +getComputedStyle(q).opacity; q = q.parentElement; } if (op < 0.05) return;
          window.__N1.words[t] = (window.__N1.words[t] || 0) + 1; }); }, 120); });
    await d.page.waitForTimeout(4500);   /* his entrance: one beat after the board is on the glass, six beats long */
    await d.page.evaluate(() => { const u = FIGHT.S.units.filter(v => v.id === window.__N1.u)[0]; u.hp = Math.max(1, Math.floor(u.hpMax * 0.4)); });
    await d.page.waitForTimeout(2600);
    await d.page.evaluate(() => { const u = FIGHT.S.units.filter(v => v.id === window.__N1.u)[0]; u.dead = true; });
    await d.page.waitForTimeout(2200);
    const r = await d.page.evaluate(() => ({ words: window.__N1.words, shown: ((window.BohemiaBossEntrance && BohemiaBossEntrance.last && BohemiaBossEntrance.last.shown) || []).map(x => x.k).join('>'), plates: document.querySelectorAll('#bossentrance .be-plate').length, cards: document.querySelectorAll('#bossentrance .be-card').length }));
    Object.assign(out, r);
  } catch (e) { out.err = String(e && e.message || e); }
  await d.close();
  return out;
}

/* ---- Z1, Z2, L1, A1: the demo, the first road fight ---- */
async function demo(way) {
  const d = await D.open({ profile: way, engage: true }); const out = { way };
  try {
    const fr = await D.roadFightOffTheTown(d, null, 120000);
    if (!fr) throw new Error('no road fight');
    await fr.waitForFunction(() => typeof FIGHT_UI !== 'undefined' && FIGHT_UI.board, null, { timeout: 90000 });
    await d.page.waitForTimeout(3500);
    Object.assign(out, await fr.evaluate(() => {
      const vis = (e) => !!e && (!e.checkVisibility || e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) && e.getBoundingClientRect().width > 0 && (e.textContent || '').trim().length > 0;
      const floor = (R('ours.the_camera_on_the_fight') || {}).open_tile_min_px || 44, f = fitBoth();
      const o = { tile: +(UI.tw * UI.zoom).toFixed(1), row: +(UI.th * UI.zoom).toFixed(1), man: +manH().toFixed(1), room: UI.fitRoom, roomMax: (R('ours.the_camera_on_the_fight') || {}).room_behind_them_tiles, floor, framed: allFramed(), deploy: !!FIGHT.S.deploy,
        openSay: vis(document.getElementById('say')) ? document.getElementById('say').textContent.trim() : '', phoneUp: !!(window.BohemiaLinesStrip && BohemiaLinesStrip.inPhone()) };
      window.__CAM_FULL_ROOM = true; const g = fitBoth(); window.__CAM_FULL_ROOM = false; fitBoth(); o.plantTile = +(g.z * UI.tw).toFixed(1); o.fitTile = +(f.z * UI.tw).toFixed(1);
      return o; }));
    /* A1: the rout's line with the phone up, and a tap's answer; then the plant */
    Object.assign(out, await fr.evaluate(() => {
      const vis = (e) => !!e && getComputedStyle(e).display !== 'none' && (!e.checkVisibility || e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) && e.getBoundingClientRect().width > 0;
      const e = document.getElementById('say'), o = {}, dep = FIGHT.S.deploy; FIGHT.S.deploy = false;   /* the fight itself (in the line-up every line is the phone's, SWEEP ONE) */
      UI.routAt = undefined; routUp(); hud(); o.routShown = vis(e); o.routKept = (e.textContent || '').indexOf('breaking') >= 0;
      say('No way there.'); hud(); o.tapShown = vis(e);
      window.__LINE_ON_GLASS = true; UI.routAt = undefined; routUp(); hud(); o.plantShown = vis(e); window.__LINE_ON_GLASS = false;
      say(''); UI.routAt = undefined; UI.rout = null; FIGHT.S.deploy = dep; return o; }));
    /* T1: the second tap forgives (a walk previewed on the tile right of his man; a tap 0.6 of a row off its middle walks it; the next
       row's middle previews that one); then Z3: the bell takes the whole room back */
    Object.assign(out, await fr.evaluate(() => {
      const u = FIGHT.S.units.filter(v => v.side === 'you' && FIGHT.onField(v))[0], t = { x: u.x + 1, y: u.y }, was = UI.pend, o = {};
      UI.pend = { tile: t, path: [] };
      const X = sx((t.x + .5) * UI.tw), Y = sy((t.y + .5) * UI.th), row = UI.th * UI.zoom;
      const near = { px: X, py: Y + row * 0.6 }, nb = { px: X, py: Y + row };
      const a = forgiveTap(near.px, near.py, tileAt(near.px, near.py)), b = forgiveTap(nb.px, nb.py, tileAt(nb.px, nb.py));
      window.__TAP_STRICT = true; const c = forgiveTap(near.px, near.py, tileAt(near.px, near.py)); window.__TAP_STRICT = false;
      o.tap = { row: +row.toFixed(1), nearTile: tileAt(near.px, near.py), nearWalks: !!a && a.x === t.x && a.y === t.y, nextRowPreviews: !b, strict: !c };
      UI.pend = was;
      return o; }));
    await fr.evaluate(() => { fightNow(); });
    await d.page.waitForTimeout(2500);
    out.bell = await fr.evaluate(() => { fitBoth(); return { deploy: !!FIGHT.S.deploy, room: UI.fitRoom, tile: +(UI.tw * UI.zoom).toFixed(1), framed: allFramed() }; });
  } catch (e) { out.err = String(e && e.message || e); }
  await d.close();
  return out;
}

(async () => {
  const t0 = Date.now();
  { const r = c1(); check(!r.bad.length && r.n >= 40, 'C1', 'EVERY INSIDE HAS ITS CEILING PICTURE: ' + (r.n - r.bad.length) + ' of ' + r.n + (r.bad.length ? '; BAD: ' + r.bad.join('; ') : ' (have true, the file in the folder)')); }
  { const r = c2(); check(r.found && r.kinds === 0 && r.fills === 0 && r.waits, 'C2', 'THE DRAWN STAND-IN IS GONE: the sheet draws ' + r.kinds + ' kinds in code, ' + r.fills + ' fills, waits for its picture ' + r.waits); }
  { const r = await ceilingWait();
    const ok = !r.err && r.first && r.first.ceil && r.first.ceil.picture && r.during && r.during.frames > 20 && r.during.drawn === 0 && r.during.waiting > 0 && r.after && r.after.picture;
    check(ok, 'C3', 'THE CEILING WAITS FOR ITS PICTURE: ' + JSON.stringify(r));
    let plant = null; const tmp = path.join(os.tmpdir(), 'f17_before_fight.html');
    try { fs.writeFileSync(tmp, cp.execSync('git show ' + BEFORE_SHA + ':slices/BOHEMIA_FIGHT.html', { cwd: ROOT, maxBuffer: 64 << 20 })); plant = await ceilingWait({ '/slices/BOHEMIA_FIGHT.html': tmp }); } catch (e) { plant = { err: String(e.message || e) }; }
    check(!!plant && !!plant.during && plant.during.drawnKind > 0, 'P1', 'planted: the fight page before this build stands the drawn kind in while the picture is held, C3 red: ' + JSON.stringify(plant && plant.during)); }
  { const r = await noName(false);
    check(!r.err && Object.keys(r.words).length === 0 && r.plates === 0 && r.cards === 0 && /^entrance>moment>fall$/.test(r.shown), 'N1', 'NO NAME ON THE BOARD: words seen ' + JSON.stringify(r.words) + ', plates ' + r.plates + ', cards ' + r.cards + ', the tape: ' + r.shown + (r.err ? ' ERR ' + r.err : ''));
    const p = await noName(true);
    check(Object.keys(p.words || {}).length > 0, 'P2', 'planted: window.__BOSS_WORDS_ON_BOARD brings the words back, N1 red: ' + Object.keys(p.words || {}).slice(0, 4).join(' | ')); }
  for (const way of ['phone_portrait', 'phone_landscape']) {
    const r = await demo(way), up = way === 'phone_portrait';
    if (r.err) { check(false, up ? 'Z1' : 'Z2', way + ' ' + r.err); continue; }
    if (up) {
      check(r.framed && (r.tile >= r.floor - 0.6 || r.room === 0), 'Z1', 'A TILE READS AS A HOUSE upright: a tile ' + r.tile + ' x ' + r.row + ' points (floor ' + r.floor + '), the man ' + r.man + ', the room behind them ' + r.room + ' of ' + r.roomMax + ', every man framed ' + r.framed);
      check(r.plantTile < r.floor && r.plantTile < r.fitTile, 'P3', 'planted: window.__CAM_FULL_ROOM frames a tile of ' + r.plantTile + ' points (under ' + r.floor + '), Z1 red');
    } else check(r.framed && r.tile >= r.floor && r.room === r.roomMax, 'Z2', 'SIDEWAYS KEEPS ITS ROOM: a tile ' + r.tile + ' x ' + r.row + ', the room ' + r.room + ' of ' + r.roomMax + ', every man framed ' + r.framed);
    check(r.deploy && !r.openSay, 'L1 ' + (up ? 'upright' : 'sideways'), 'NO LINE ON THE OPENING BOARD: ' + (r.openSay ? 'the board says "' + r.openSay + '"' : 'none') + ' (the line-up on the phone: ' + r.phoneUp + ')');
    check(r.phoneUp && !r.routShown && r.routKept && r.tapShown, 'A1 ' + (up ? 'upright' : 'sideways'), 'THE FIGHT ANNOUNCES NOTHING ON THE BOARD: the rout on the glass ' + r.routShown + ' (kept for a reader ' + r.routKept + '); a tap\'s answer reads ' + r.tapShown);
    check(r.plantShown, 'P4 ' + (up ? 'upright' : 'sideways'), 'planted: window.__LINE_ON_GLASS puts the rout back on the board, A1 red: ' + r.plantShown);
    check(!!r.bell && !r.bell.deploy && r.bell.room === r.roomMax && r.bell.framed, 'Z3 ' + (up ? 'upright' : 'sideways'), 'THE BELL TAKES ITS ROOM BACK: after FIGHT the frame keeps ' + (r.bell && r.bell.room) + ' of ' + r.roomMax + ' tiles behind them (the room the still camera holds by), a tile ' + (r.bell && r.bell.tile) + ', every man framed ' + (r.bell && r.bell.framed));
    if (up) { const T = r.tap || {};
      check(T.nearWalks && T.nextRowPreviews, 'T1', 'THE SECOND TAP FORGIVES: a row of ' + T.row + ' points; a tap 0.6 of a row off the previewed house (on ' + JSON.stringify(T.nearTile) + ') walks it ' + T.nearWalks + '; the next row\'s middle previews that house ' + T.nextRowPreviews);
      check(T.strict, 'P5', 'planted: window.__TAP_STRICT, the near miss previews the wrong house again, T1 red: ' + T.strict); }
  }
  console.log('\nTHE FIGHT HAS ONE LOOK: ' + pass + ' passed, ' + fail + ' failed (' + Math.round((Date.now() - t0) / 1000) + ' s)');
  process.exit(fail ? 1 : 0);
})();
