/* GRIP ONE (12/15/26, ask row 1225; VAMILY rules 149 and 177): THE BENCH. Inside a real fight off his late save (the fight's own page,
   its own drawing code: blitManNow and everything under it), one man at a time on a clean square, a weapon in his hands, drawn in every
   facing (the columns: S SE E NE N NW W SW) and every move (the rows: stand, walk, the blow, the shot, the hit, the knee in cover), each
   cell enlarged three times with the pixels kept. The looks are the three kinds the fight draws: his own crew (their own two-handed
   keys), a rolled man of a gang, and the enemy types (no held or two-handed keys of their own; the hired gun stands in a bigger cell than
   the caravans' sheet he holds his gun from).
     node tools/bohemia_grip_one_the_bench.js <outdir> [--old] [--profile widescreen]
   Writes <outdir>/bench_<look>_<weapon>[_old].png. */
'use strict';
const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..');
const args = process.argv.slice(2), flag = (k) => args.indexOf(k) >= 0, val = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const OUT = args[0] || '/tmp/grip_bench', OLD = flag('--old'), PROFILE = val('--profile', 'widescreen');
fs.mkdirSync(OUT, { recursive: true });
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const CASES = [
  ['enemy_hired_gun_0', 'two_handed_mace'], ['enemy_runner_1', 'greataxe'], ['enemy_water_cutter_1', 'pike'], ['enemy_mechanic_0', 'warbrand'],
  ['enemy_hired_gun_1', 'pump_shotgun'], ['enemy_house_hook_2', 'falchion', 'kite_shield'], ['enemy_heavy_2', 'snub_revolver'],
  ['person_church_0', 'greataxe'], ['person_cartel_2', 'two_handed_mace'], ['person_town_5', 'warbrand'], ['you', 'pike'],
  ['person_town_2', 'snub_revolver', 'wooden_shield'], ['person_mob_0', 'military_cleaver', 'heater_shield'], ['person_town_1', 'lever_rifle'],
  ['enemy_water_cutter_0', 'wonky_bow'], ['enemy_flock_faithful_2', 'warbrand']];
module.exports.CASES = CASES;
const MOVES = [['stand', 'stand', 0], ['walk 1', 'walk', 1], ['walk 4', 'walk', 4], ['blow 0', 'swing', 0], ['blow 1', 'swing', 1], ['shot 1', 'aim', 1], ['hit 0', 'hit', 0], ['knee', 'stand', 0, true]];
module.exports.MOVES = MOVES;
/* in the fight's page: draw each case, every move and facing, onto a sheet; returns a PNG data URL per case and what was drawn */
const BENCH = async ([cases, moves, old, plantPx]) => {
  window.__SHEETS_HELD_WHOLE = true;   /* the whole sheets: every facing drawable at once (the same pixels the held cells cut) */
  if (old) window.__GRIP_OLD = true; else delete window.__GRIP_OLD;
  if (plantPx) window.__GRIP_PLANT_PX = plantPx; else delete window.__GRIP_PLANT_PX;
  window.__GRIP_REC = { rows: {} };
  if (!window.__GRIP_BENCH) { window.__GRIP_BENCH = true;
    const po = poseOf; poseOf = function (v, now) { if (v.__bench) { v._face = v.__benchF; return v.__bench; } return po.apply(this, arguments); };
    const hc = holdCovered; holdCovered = function (v) { if (v.__bench) return !!v.__benchCover; return hc.apply(this, arguments); };
    /* the pixel leg: a draw of a weapon's sheet (a gun's, an own gun's, a held thing's) or of the body's, so a cell can be drawn with
       only one of them (window.__GRIP_ONLY 'body' | 'weapon') */
    const srcOf = (img) => { let o = img; for (let i = 0; i < 4 && o; i++) { if (o.base) o = o.base; else break; } return String((o && (o.key || o.src)) || ''); };
    const sd = sheetDraw; sheetDraw = function (ctx, a) { const only = window.__GRIP_ONLY; if (only && ctx === cx) { const u = srcOf(a[0]); const wpn = /_guns(\.|_)|own_guns\/|_props/.test(u);
      if ((only === 'body') === wpn) return; } return sd(ctx, a); }; }
  const W = (id) => DB.weapons.rows.filter((r) => r.id === id)[0] || DB.weapons.rows.filter((r) => r.class === id)[0], Sh = (id) => (DB.armor && DB.armor.shields || []).filter((r) => r.id === id)[0];
  const base = FIGHT.S.units.filter((u) => !u.beast && !u.machine && !u.ghost)[0];
  const CW = 120, CH = 170, Z = 2, out = [];
  const draw = (v, mv, f) => { const L = lookOf(v); v.__bench = { clip: mv[1], col: clipCol(mv[1], mv[2], L) }; v.__benchF = f; v.__benchCover = !!mv[3]; v._face = f; v._fallAt = undefined;
    const X = CW / 2, feet = CH - 22; cx.save(); cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, CW * DPR, CH * DPR); cx.fillStyle = '#6b6258'; cx.fillRect(0, 0, CW * DPR, CH * DPR); cx.restore();
    window.__benchNow = Math.max(performance.now(), (window.__benchNow || 0) + 1);   /* every draw its own instant (a frame's caches are kept by the instant) */
    try { blitManNow(v, X, feet, window.__benchNow, 1); } catch (e) { return 'err ' + e; }
    return cx.getImageData(0, 0, CW * DPR, CH * DPR); };
  /* does the weapon touch him: a weapon pixel within R device pixels of a body pixel (a held thing is cut by his fist: they touch) */
  const touch = (v, mv, f) => { window.__GRIP_ONLY = 'body'; const B = draw(v, mv, f); window.__GRIP_ONLY = 'weapon'; const Wp = draw(v, mv, f); window.__GRIP_ONLY = null;
    if (typeof B === 'string' || typeof Wp === 'string') return null; const w = B.width, h = B.height, R = Math.max(2, Math.round(2 * rigScale())); let any = 0, near = 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { if (Wp.data[(y * w + x) * 4 + 3] < 128) continue; any++;
      let hit = false; for (let dy = -R; dy <= R && !hit; dy++) for (let dx = -R; dx <= R && !hit; dx++) { const X = x + dx, Y = y + dy; if (X >= 0 && Y >= 0 && X < w && Y < h && B.data[(Y * w + X) * 4 + 3] >= 128) hit = true; }
      if (hit) { near++; } }
    return { any: any, near: near }; };
  for (const c of cases) {
    if (!DB.rig.looks[c[0]]) { out.push({ c: c, err: 'no look' }); continue; }
    const v = {}; Object.keys(base).forEach((k) => { if (k.charAt(0) !== '_') v[k] = base[k]; });
    Object.assign(v, { id: 'bench_' + c[0], look: c[0], weapon: W(c[1]) ? Object.assign({}, W(c[1])) : null, shield: c[2] && Sh(c[2]) ? Object.assign({}, Sh(c[2])) : null, dead: false, down: false, hp: 50, side: 'them', cart: null, staff: false });
    /* warm: every sheet he can be drawn from asked, then drawn until they are in */
    for (let i = 0; i < 40; i++) { moves.forEach((mv) => { for (let f = 0; f < 8; f++) draw(v, mv, f); }); await new Promise((r) => setTimeout(r, 150)); }
    window.__GRIP_REC = { rows: {} };
    const sheet = document.createElement('canvas'); sheet.width = 8 * CW * Z + 70; sheet.height = moves.length * CH * Z + 20; const g = sheet.getContext('2d'); g.imageSmoothingEnabled = false;
    g.fillStyle = '#141210'; g.fillRect(0, 0, sheet.width, sheet.height); g.fillStyle = '#e8dcb0'; g.font = '14px monospace';
    ['S', 'SE', 'E', 'NE', 'N', 'NW', 'W', 'SW'].forEach((d, f) => g.fillText(d, 70 + f * CW * Z + CW * Z / 2 - 8, 15));
    const tmp = document.createElement('canvas'); tmp.width = CW * DPR; tmp.height = CH * DPR;
    moves.forEach((mv, r) => { g.fillStyle = '#e8dcb0'; g.fillText(mv[0], 4, 20 + r * CH * Z + CH * Z / 2);
      for (let f = 0; f < 8; f++) { const id = draw(v, mv, f); if (typeof id === 'string') continue; tmp.getContext('2d').putImageData(id, 0, 0); g.drawImage(tmp, 0, 0, CW * DPR, CH * DPR, 70 + f * CW * Z, 20 + r * CH * Z, CW * Z, CH * Z); } });
    const rowsNow = JSON.parse(JSON.stringify(window.__GRIP_REC.rows)), px = { cells: 0, seen: 0, floating: [] };
    moves.forEach((mv) => { for (let f = 0; f < 8; f++) { const t = touch(v, mv, f); if (!t) continue; px.cells++; if (t.any < 6) continue; px.seen++; if (!t.near) px.floating.push(mv[0] + ' ' + ['S', 'SE', 'E', 'NE', 'N', 'NW', 'W', 'SW'][f]); } });
    out.push({ c: c, png: sheet.toDataURL('image/png'), rows: rowsNow, px: px });
  }
  return out;
};
module.exports.BENCH = BENCH;
if (require.main === module) (async () => {
  const d = await drive.open({ profile: PROFILE, fog: false, engage: false, arm: "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}" });
  const fr = d.fr, page = d.page; const errs = []; page.on('pageerror', (e) => errs.push(String(e).slice(0, 200)));
  await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && typeof loopSettleBats === 'function', null, { timeout: 240000 });
  await fr.evaluate(() => { DAY.day = 52; loopSettleBats(44000, 'late save'); });
  await page.waitForTimeout(2000);
  const ff = await drive.roadFightOffTheTown(d, null, 120000);
  await page.waitForTimeout(3000);
  await ff.evaluate(() => { try { FIGHT.S.paused = true; } catch (e) {} });
  const res = await ff.evaluate(BENCH, [CASES, MOVES, OLD]);
  res.forEach((r) => { if (!r.png) { console.log('case', r.c, r.err); return; }
    const f = path.join(OUT, 'bench_' + r.c[0] + '_' + r.c[1] + (r.c[2] ? '_' + r.c[2] : '') + (OLD ? '_old' : '') + '.png');
    fs.writeFileSync(f, Buffer.from(r.png.split(',')[1], 'base64'));
    let worst = 0, n = 0, two = 0, twoOk = 0; Object.values(r.rows).forEach((q) => { const k = q.n - q.unk; if (k) worst = Math.max(worst, q.rMax, q.two ? q.lMax : 0); n += q.n; two += q.two; twoOk += q.twoOk; });
    console.log('bench', r.c.join('+'), 'draws', n, 'worst gap', worst.toFixed(1), 'two hands', two ? twoOk + '/' + two : '-', f);
    console.log('    pixels: weapon seen in', r.px.seen, 'of', r.px.cells, 'cells; floating (touches nothing of him):', r.px.floating.length, JSON.stringify(r.px.floating.slice(0, 6)));
    if (flag('--rows')) Object.keys(r.rows).forEach((k) => { const q = r.rows[k]; if (q.rMax > 3 || (q.two && q.twoOk < q.two)) console.log('   ', k, 'n', q.n, 'gap', q.rMax.toFixed(1), 'L', q.lMax.toFixed(1), 'two', q.twoOk + '/' + q.two); }); });
  console.log('errors', JSON.stringify(errs.slice(0, 4)));
  await d.close(); process.exit(0);
})();
