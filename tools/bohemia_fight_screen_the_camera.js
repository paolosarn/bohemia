#!/usr/bin/env node
/* ============================================================================
   FIGHT SCREEN 7: THE CAMERA ON THE MAIN FIGHT (12/5/26; VAMILY rule 515(e), Paolo 12/5, NOTE 14: 'I don't care about the camera being
   on the backline people. The camera can just focus on the main battle part, because if the camera always has to focus on the main
   backline people always being included too, then it's just going to be looking ugly as fuck, and you don't give a lot of back room to
   behind the enemy's lines to the right side').
   Opens the real fight page on its own (the bench), a crew of six with three of his camp behind the line (the camp's own book,
   engine/bohemia_camp.js: a cook, a scout, a surgeon) against a road crew, and on his first turn lays the fight's own frame (fitNow,
   the same fit every turn uses), then reads on the glass:
     - his line (his fighters' front), their line and their rearmost man, in points; the open area (clear of the bar);
     - every fighter whole inside the open area, his and theirs;
     - the camp: where each of his camp stands on the glass, and the zoom the frame took against the old frame's (the camp in it);
     - the ground behind their rearmost man to the open area's edge, in points and in tiles at the zoom; whether the board's edge stops it;
     - THE CAMP IN THE FIGHT: a man of theirs set beside one of the camp: the frame takes that camp man in, whole.
   BEFORE=1 lays the old frame (window.__CAM_FRAMES_THE_CAMP: the camp always framed, half a tile past their back).
   node tools/bohemia_fight_screen_the_camera.js <phone|laptop> <out>      Writes <out>/camera.json and <out>/shots/*.png.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const WAY = process.argv[2] || 'phone', OUT = process.argv[3] || '/tmp/fight_camera', BEFORE = !!process.env.BEFORE;
for (const d of ['', 'shots']) fs.mkdirSync(path.join(OUT, d), { recursive: true });
const { open } = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), a.join(' '));
/* the camp, from the camp's own book (never a hand-made person) */
const store = {};
global.window = { localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } } };
require(path.join(ROOT, 'engine/bohemia_people_mix.js'));
require(path.join(ROOT, 'engine/bohemia_names.js'));
const CAMP = require(path.join(ROOT, 'engine/bohemia_camp.js'));
['cook', 'scout', 'surgeon'].forEach(id => CAMP.hire(id));
const staff = JSON.parse(JSON.stringify(CAMP.staff()));
const g = (main, off, body, head) => ({ main, off, body: body || null, head: head || null, bag: [] });
const CREW = [
  { background: 'sellsword', name: 'YOU', main: true, gear: g('longsword', null, 'riot_gear_jacket', 'football_helmet') },
  { background: 'sellsword', name: 'DESI', gear: g('fighting_axe', 'buckler', 'riot_gear_jacket', null) },
  { background: 'sellsword', name: 'RAUL', gear: g('guard_carbine', null, null, 'football_helmet') },
  { background: 'sellsword', name: 'LUPE', gear: g('militia_spear', 'buckler', null, null) },
  { background: 'sellsword', name: 'CHUY', gear: g('boar_spear', 'buckler', 'riot_gear_jacket', 'football_helmet') },
  { background: 'sellsword', name: 'MARISOL', gear: g('hatchet', null, null, null) }];
(async () => {
  const o = { seed: 23, kind: 'desert', company: CREW, cap: 12, formation: null, staff, raid: false, party: { count: 6, days: 3, difficulty: 1, faction: 'brigands' }, teach: false, deploy: false };
  const arm = (BEFORE ? 'window.__CAM_FRAMES_THE_CAMP=true;' : '') + 'window.FIGHT_OPTS=' + JSON.stringify(o) + ';';
  const d = await open({ file: 'BOHEMIA_FIGHT.html', bare: true, profile: WAY === 'laptop' ? 'laptop' : 'phone_portrait', arm });
  const errs = []; d.page.on('pageerror', e => errs.push(String(e && e.message || e)));
  await d.page.waitForFunction(() => typeof FIGHT_UI !== 'undefined' && FIGHT_UI.board && FIGHT.S && FIGHT.S.round, null, { timeout: 90000 });
  await d.page.waitForTimeout(2500);
  const W = { way: WAY, before: BEFORE, errs, staff: staff.map(s => s.id) };
  /* the fight's own frame laid now, nothing pinched, the anims done */
  const lay = () => d.page.evaluate(() => { UI.pinched = false; UI.glide = null; fitNow(); });
  const read = () => d.page.evaluate(() => {
    const f = manH() * FIG_HALF, on = FIGHT.S.units.filter(v => FIGHT.onField(v) && FIGHT.shown(v));
    const one = v => { const b = manBox(v.x, v.y); return { n: v.name, s: v.side, staff: !!v.staff, x: v.x, y: v.y, sx: Math.round(b.x), head: Math.round(b.head), feet: Math.round(b.feet),
      whole: b.x - f >= OPEN.l - .5 && b.x + f <= OPEN.r + .5 && b.head >= OPEN.t - .5 && b.feet <= OPEN.b + .5 }; };
    const men = on.map(one), fighters = men.filter(m => !m.staff), his = fighters.filter(m => m.s === 'you'), them = fighters.filter(m => m.s !== 'you');
    const east = them.reduce((a, m) => a + m.sx, 0) / Math.max(1, them.length) >= his.reduce((a, m) => a + m.sx, 0) / Math.max(1, his.length);
    const rear = them.length ? (east ? Math.max.apply(null, them.map(m => m.sx)) : Math.min.apply(null, them.map(m => m.sx))) : null;
    const tilePx = UI.tw * UI.zoom, roomPx = rear == null ? null : (east ? OPEN.r - rear : rear - OPEN.l);
    /* the board's edge: could the camera have gone further their way? */
    const cx0 = UI.cx; UI.cx += (east ? 1 : -1) * UI.tw * 4; clampCam(); const edge = Math.abs(UI.cx - cx0) < 1; UI.cx = cx0; clampCam();
    return { z: +UI.zoom.toFixed(3), cx: Math.round(UI.cx), cy: Math.round(UI.cy), open: OPEN, tilePx: +tilePx.toFixed(1), east, rear, roomPx: roomPx == null ? null : Math.round(roomPx),
      roomTiles: roomPx == null ? null : +(roomPx / tilePx).toFixed(2), boardEdge: edge, fightersWhole: fighters.every(m => m.whole), notWhole: fighters.filter(m => !m.whole).map(m => m.n),
      camp: men.filter(m => m.staff), hisFront: his.length ? (east ? Math.max.apply(null, his.map(m => m.sx)) : Math.min.apply(null, his.map(m => m.sx))) : null,
      theirFront: them.length ? (east ? Math.min.apply(null, them.map(m => m.sx)) : Math.max.apply(null, them.map(m => m.sx))) : null, men };
  });
  await lay(); await d.page.waitForTimeout(400);
  W.frame = await read();
  await d.page.screenshot({ path: path.join(OUT, 'shots', WAY + (BEFORE ? '_before' : '_now') + '.png') });
  /* the old frame on the same board, for the zoom the camp cost (the switch read live) */
  W.oldZ = await d.page.evaluate(() => { const was = window.__CAM_FRAMES_THE_CAMP; window.__CAM_FRAMES_THE_CAMP = true; const z = fitBoth().z; window.__CAM_FRAMES_THE_CAMP = was; return +z.toFixed(3); });
  log('frame', JSON.stringify({ z: W.frame.z, oldZ: W.oldZ, room: W.frame.roomTiles, edge: W.frame.boardEdge, whole: W.frame.fightersWhole, notWhole: W.frame.notWhole, camp: W.frame.camp.map(c => c.n + '@' + c.sx + (c.whole ? '' : ' off')) }));
  /* THE CAMP IN THE FIGHT: a man of theirs beside the first of his camp */
  W.raid = await d.page.evaluate(() => {
    const st = FIGHT.S.units.filter(v => v.staff && FIGHT.onField(v))[0], t = FIGHT.S.units.filter(v => v.side !== 'you' && FIGHT.onField(v) && FIGHT.fighter(v))[0];
    if (!st || !t) return null;
    const near = [[1, 0], [1, 1], [1, -1], [0, 1], [0, -1], [-1, 0]].map(q => ({ x: st.x + q[0], y: st.y + q[1] })).filter(q => q.x >= 0 && q.y >= 0 && q.x < FIGHT.S.w && q.y < FIGHT.S.h && !FIGHT.S.units.some(v => FIGHT.onField(v) && v.x === q.x && v.y === q.y))[0];
    if (!near) return null;
    const was = { x: t.x, y: t.y }; t.x = near.x; t.y = near.y;
    UI.pinched = false; UI.glide = null; fitNow();
    const f = manH() * FIG_HALF, b = manBox(st.x, st.y), whole = b.x - f >= OPEN.l - .5 && b.x + f <= OPEN.r + .5 && b.head >= OPEN.t - .5 && b.feet <= OPEN.b + .5;
    return { camp: st.name, by: t.name, at: near, whole, z: +UI.zoom.toFixed(3), was };
  });
  await d.page.screenshot({ path: path.join(OUT, 'shots', WAY + (BEFORE ? '_before' : '_now') + '_camp_hit.png') });
  log('camp in the fight', JSON.stringify(W.raid));
  fs.writeFileSync(path.join(OUT, 'camera.json'), JSON.stringify(W, null, 1));
  log('errors', errs.length, errs.slice(0, 2).join(' | '));
  await d.close();
})().catch(e => { console.error('FAILED', e && e.stack || e); process.exit(1); });
