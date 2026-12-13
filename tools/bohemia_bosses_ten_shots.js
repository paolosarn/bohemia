#!/usr/bin/env node
/* BOSSES TEN 12/13 (VAMILY rule 638 as amended (a) to (e); Paolo 12/13: 'It feels like all I do is like pull up to some fucked up
   part of the map where it's like a sticker sitting on top of the city map rather than being part of the city map. And then
   fighting a boss... their map tiles, it's not even like a semi-customized version of the map, the combat map we already have').
   PLAY FIRST, at phone size, on the demo, a new game, through the one driver:
     1 his lair on the map at three zooms (far, the middle, close), the camera on his place, and what the map drew there
     2 his fight: walk to his door, his card, ENGAGE by a finger, the board as the fight opens, and what the board stands
   node tools/bohemia_bosses_ten_shots.js <tag> <boss name> [profile]
     e.g. node tools/bohemia_bosses_ten_shots.js before 'THE POT'
   Pictures: records/target/bosses_ten/<tag>_<boss>_<profile>_<n>.png, the measures in <tag>_<boss>_<profile>.json
   A boss after THE POT is reached the map's own way: every boss before him found and fallen through BohemiaHisMap (placeSign,
   readSign, fell), then his own sign placed and read; nothing of his own place or fight is touched. */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const TAG = process.argv[2] || 'shot', BOSS = process.argv[3] || 'THE POT', PROF = process.argv[4] || 'phone_portrait';
const OUT = path.join(ROOT, 'records/target/bosses_ten'); fs.mkdirSync(OUT, { recursive: true });
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const slug = BOSS.replace(/^THE /, '').toLowerCase().replace(/[^a-z]+/g, '_');

(async () => {
  const d = await drive.open({ profile: PROF, fog: true }), page = d.page, fr = d.fr, errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  const out = { tag: TAG, boss: BOSS, profile: PROF, map: [], fight: null, errs };
  const file = (k) => TAG + '_' + slug + '_' + PROF + '_' + k + '.png';
  const shot = async (k) => { await page.screenshot({ path: path.join(OUT, file(k)), scale: 'css' }); return file(k); };
  const tapEl = async (h) => { const b = h && await h.boundingBox(); if (!b) return false; await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2); return true; };
  for (let i = 0; i < 120; i++) { await page.waitForTimeout(500); if (await fr.evaluate(() => !!(window.__FRESH_START && window.__FRESH_START.at) && !!window.BohemiaHisMap && !!BohemiaHisMap.data() && !!window.BohemiaBosses && !!BohemiaBosses.data()).catch(() => false)) break; }
  await page.evaluate(() => { try { if (window.BohemiaCrashbox && BohemiaCrashbox.setHints) BohemiaCrashbox.setHints(false); } catch (e) {} });
  const inTown = () => fr.evaluate(() => { const sf = document.getElementById('settleFrame'); return !!sf && sf.style.display === 'block'; }).catch(() => false);
  const leaveTown = async () => { for (let k = 0; k < 3 && await inTown(); k++) { await page.waitForTimeout(900);
    if (!await tapEl(await page.$('#bohphone .bpctx.town .lv'))) { const sfr = page.frames().find(f => /SETTLEMENT/.test(f.url())); if (sfr) await tapEl(await sfr.$('#leave')); } await page.waitForTimeout(1300); } };
  for (let i = 0; i < 80; i++) { const t = await fr.evaluate(() => ({ on: !!(window.__START_IN_TOWN), opened: !!(window.__START_IN_TOWN && window.__START_IN_TOWN.opened) })).catch(() => ({})); if (t.opened || (i > 12 && !t.on)) break; await page.waitForTimeout(500); }
  await leaveTown();
  /* every road card and boss card answered the stranger's way (its first button) while the pictures are taken */
  const guard = setInterval(() => { fr.evaluate(() => { const b = document.querySelector('#roadcard button[data-road="0"]') || document.querySelector('#roadcard .rcb button'); if (b) b.click(); }).catch(() => {}); }, 700);

  /* the bosses before him found and fallen, then his sign placed and read: the map's own calls */
  const reached = await fr.evaluate((n) => {
    const order = BohemiaHisMap.data().bosses.map(b => b.n), S = BohemiaHisMap.state(), done = [];
    for (let i = 0; i < order.length && order[i] !== n; i++) {
      const m = order[i]; if (S.boss.fallen[m]) continue;
      if (!S.boss.found[m]) { if (!S.boss.sign || S.boss.sign.n !== m) { S.boss.sign = null; BohemiaHisMap.placeSign(); } if (S.boss.sign && S.boss.sign.n === m) BohemiaHisMap.readSign(); }
      if (S.boss.found[m]) { BohemiaHisMap.fell(m); done.push(m); }
    }
    if (!S.boss.found[n]) { if (!S.boss.sign || S.boss.sign.n !== n) { S.boss.sign = null; BohemiaHisMap.placeSign(); } if (S.boss.sign && S.boss.sign.n === n) BohemiaHisMap.readSign(); }
    const f = S.boss.found[n];
    return { fell: done, found: f ? { x: f.x, y: f.y, bx: f.bx, by: f.by, dk: f.dk } : null };
  }, BOSS);
  out.reached = reached;
  await page.waitForTimeout(2500);
  if (!reached.found) { out.err = 'his sign was never placed'; fs.writeFileSync(path.join(OUT, TAG + '_' + slug + '_' + PROF + '.json'), JSON.stringify(out, null, 1)); await d.close(); process.exit(1); }

  /* his own walk up to two blocks short of his door, so the static round his place is lifted the way he sees it when he pulls up */
  const go = (c) => fr.evaluate((c) => { if (TRAVEL_SPEED === 0) travelSpeedSet(TRAVEL_SPEED_LAST || 1); try { travelSpeedSet(4); } catch (e) {} travelTo(0, 0, c); try { travelGoes(); } catch (e) {} }, c);
  const near = await fr.evaluate((f) => { const p = cityRoute(city.x, city.y, f.x, f.y); return p && p.length > 3 ? p[p.length - 3] : null; }, reached.found).catch(() => null);
  if (near) { await go(near); for (let i = 0; i < 160; i++) { await page.waitForTimeout(500); await leaveTown(); if (await fr.evaluate(() => !TRAVEL || TRAVEL.i >= TRAVEL.path.length).catch(() => true) && i > 4) break; } }
  out.near = near;
  /* his place goes into the city's own painting (rule 638(b)): wait for the painting that has it, the way he would see it land */
  if (await fr.evaluate(() => !!window.VB_LAIRS).catch(() => false)) {
    const t0 = Date.now(); for (let i = 0; i < 240; i++) { if (await fr.evaluate((n) => VB_LAIRS.painted(n), BOSS).catch(() => false)) break; await page.waitForTimeout(500); }
    out.paintedAfterMs = Date.now() - t0; await page.waitForTimeout(1200);
  }
  out.natural = await fr.evaluate(() => +CZOOM.toFixed(3)).catch(() => null);
  /* 1 his lair at three zooms: the camera on his place (the block his picture stands on), the map drawn, what it drew */
  const look = async (k, which, bare) => {
    const m = await fr.evaluate(([n, which, bare]) => {
      /* bare: this lane's plate over his place held back for one picture, so his block itself can be seen */
      if (bare && !window.__BT_KEEP) { window.__BT_KEEP = [BohemiaBosses.draw]; BohemiaBosses.draw = function () {}; }
      if (!bare && window.__BT_KEEP) { BohemiaBosses.draw = window.__BT_KEEP[0]; window.__BT_KEEP = null; }
      try { camLetGo(); } catch (e) {}
      const zb = zoomBounds(), z = which === 'far' ? Math.max(zb[0] * 1.6, 0.3) : which === 'mid' ? 1.6 : which === 'max' ? zb[1] * 0.999 : Math.min(zb[1] * 0.98, 4.2);
      CZOOM = z; TW = TW0 * z; TH = TH0 * z;
      const f = BohemiaHisMap.state().boss.found[n], px = f.bx != null ? f.bx : f.x, py = f.by != null ? f.by : f.y;
      for (let k = 0; k < 4; k++) { try { if (typeof VBC !== 'undefined') VBC.checked = 0; render(); } catch (e) {} const L = BohemiaHisMap.last(), p = iso(px, py, L.ox, L.oy); panX += CVW / 2 - p.sx; panY += CVH * 0.42 - (p.sy + TH * 0.5); }
      try { render(); } catch (e) {}
      const B = BohemiaBosses.last().drew || {}, pl = (B.places || []).filter(q => q.n === n)[0] || null;
      return { zoom: +z.toFixed(3), tw: +TW.toFixed(1), place: pl, plates: B.plates | 0, cssPerCanvas: (function () { try { const r = cv.getBoundingClientRect(); return +(r.width / CVW).toFixed(3); } catch (e) { return null; } })(),
        lair: window.VB_LAIRS ? { key: VB_LAIRS.key, painted: VB_LAIRS.painted(n), vbcKeyHasIt: !!(window.VBC && VBC.key && VBC.key.indexOf(':L') >= 0) } : null };
    }, [BOSS, which, !!bare]);
    await page.waitForTimeout(bare ? 2500 : 900);
    m.file = await shot(k); m.which = which; out.map.push(m);
  };
  await look('1_lair_far', 'far');
  await look('2_lair_mid', 'mid');
  await look('3_lair_close', 'close');
  await look('3b_lair_bare', 'max', true); await look('3c_lair_back', 'close');
  /* AFTER=1: he falls (the map's own fell), the city's painting is made again with his place after; the three zooms again */
  if (process.env.AFTER === '1') {
    await fr.evaluate((n) => { BohemiaHisMap.fell(n); }, BOSS).catch(() => {});
    for (let i = 0; i < 240; i++) { await page.waitForTimeout(500); if (await fr.evaluate((n) => { const l = (window.VB_LAIRS && VB_LAIRS.list || []).filter(q => q.boss === n)[0]; return !!l && l.plan.b[0].v === 1 && VB_LAIRS.painted(n); }, BOSS).catch(() => false)) break; }
    await page.waitForTimeout(1500);
    await look('7_after_far', 'far'); await look('8_after_mid', 'mid'); await look('9_after_close', 'close'); await look('9b_after_bare', 'max', true); await look('9c_after_back', 'close');
    out.afterOnly = true;
    clearInterval(guard); fs.writeFileSync(path.join(OUT, TAG + '_' + slug + '_' + PROF + '.json'), JSON.stringify(out, null, 1)); console.log(JSON.stringify(out.map, null, 1).slice(0, 3000)); await d.close(); process.exit(0);
  }
  try { await fr.evaluate(() => { try { camHold(); } catch (e) {} try { render(); } catch (e) {} }); } catch (e) {}

  /* 2 his fight: walk to his door, his card, ENGAGE by a finger */
  const f = reached.found;
  await go([f.x, f.y]);
  let meet = false;
  for (let i = 0; i < 240 && !meet; i++) { await page.waitForTimeout(500); await leaveTown(); meet = await fr.evaluate((n) => { try { return !!(MEET.up && MEET.up.msg && MEET.up.msg.why === 'boss:' + n); } catch (e) { return false; } }, BOSS).catch(() => false);
    if (!meet && i % 20 === 19 && await fr.evaluate(() => !TRAVEL || TRAVEL.i >= TRAVEL.path.length).catch(() => true)) await go([f.x, f.y]); }
  out.meet = meet;
  await page.waitForTimeout(1500);
  if (meet) { await shot('4_his_door'); await tapEl(await fr.$('#meetcard button[data-meet="go"]') || await fr.$('button[data-meet="go"]')); }
  let ff = null;
  for (let i = 0; i < 120 && !ff && meet; i++) { await page.waitForTimeout(500); const h = await page.$('#fightFrame');
    if (h) { const x = await h.contentFrame(); if (x && await x.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!FIGHT.S.board && FIGHT.S.units.length > 0).catch(() => false)) ff = x; } }
  if (ff) {
    await page.waitForTimeout(7000);   /* his entrance (his name over him) plays first */
    out.fight = await ff.evaluate(() => {
      const S = FIGHT.S, B = S.boardDef || {}, cnt = {};
      (B.cover || []).forEach(c => { cnt[c.piece] = (cnt[c.piece] | 0) + 1; });
      let h = 0; (S.terrain || []).forEach(r => r.forEach(t => { if (t === 'height') h++; }));
      return { name: B.name || null, kinds: B.kinds || [], family: B.family || null, place: B.place || null, kind: (window.FIGHT_OPTS || {}).kind || null, size: [S.w, S.h],
        cover: cnt, pieces: (B.cover || []).length, high: h, lights: (B.lights || []).map(l => l.kind + (l.live ? '' : '(dead)')), night: !!S.night,
        dress: B.dress || null, boss: S.boss ? { name: S.boss.name, kind: S.boss.kind } : null,
        them: S.units.filter(u => u.side === 'them').map(u => ({ kind: u.kind, x: u.x, y: u.y, boss: !!u.boss })) };
    }).catch(e => ({ err: String(e) }));
    await shot('5_his_board');
    /* the board pulled back so the whole of it reads (the fight's own pinch is the player's; the camera's zoom set the fight's way) */
    /* close on him, the way his fingers would (the pinch's own camera: camMine, the zoom, the centre on his tile) */
    try { await ff.evaluate(() => { try { const b = FIGHT.S.units.filter(u => u.boss)[0]; camMine(); UI.zoom = Math.min(UI.max || 9, UI.zoom * 2.6); if (b) { UI.cx = (b.x + 0.5) * UI.tw; UI.cy = (b.y + 0.5) * UI.th; } clampCam(); } catch (e) {} }); await page.waitForTimeout(1500); await shot('6_his_board_close'); } catch (e) {}
  } else out.fight = { err: meet ? 'no fight frame' : 'never met him at his door' };
  clearInterval(guard);
  fs.writeFileSync(path.join(OUT, TAG + '_' + slug + '_' + PROF + '.json'), JSON.stringify(out, null, 1));
  console.log(JSON.stringify(out, null, 1).slice(0, 6000));
  await d.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
