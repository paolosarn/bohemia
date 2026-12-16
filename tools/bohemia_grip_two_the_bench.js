/* GRIP TWO (12/16/26, ask row 1302; VAMILY rule 663): THE BENCH. Inside a real fight off his late save (the fight's own page and its own
   drawing code: blitMan, every gun's draw, muzUnder and shotBarrel), one man at a time on a clean square, a gun in his hands, a shot going
   off, drawn in every facing (the columns: S SE E NE N NW W SW) and every key a shot is drawn on (the rows: the shot's three keys standing,
   the shot from one knee in cover). Every case is one of the ways the fight draws a gun: a class gun on the grid (an enemy type, his gang's
   cell), a held gun (a rolled man's pistol up, his long gun from the knee), each of the six own guns (YOU's pictures moved onto him), the
   shield arm's pistol (the props sheet's and an own gun's).
   THE PIXEL LEG, independent of the table: the gun is drawn ALONE on the same square through the same draw (every other sheet held back),
   its barrel's end found off the glass's own pixels (the gun pixel farthest from the gun's middle on the side he faces, its end cap), and
   set against where the flash left from (UI.shotAt), in art pixels. A muzzle his body hides (the table's hid) has no end on the glass to
   find: the flash must be drawn under him (UI.shotAt.under) and beyond the visible gun along the bore.
     node tools/bohemia_grip_two_the_bench.js <outdir> [--old] [--profile widescreen] [--quick]
   Writes <outdir>/bench_<look>_<gun>[_old].png and prints each case's numbers. */
'use strict';
const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..');
const args = process.argv.slice(2), flag = (k) => args.indexOf(k) >= 0, val = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
/* [look, weapon row (or 'class:<class>' for the first class gun of that class with no own picture), shield] */
const CASES = [
  ['enemy_hired_gun_0', 'class:dagger'], ['enemy_hired_gun_1', 'class:crossbow'], ['enemy_heavy_2', 'class:firearm'],
  ['person_church_0', 'class:dagger'], ['person_mob_0', 'class:crossbow'], ['person_cartel_2', 'class:firearm'],
  ['person_town_1', 'lever_rifle'], ['you', 'scoped_deer_rifle'], ['person_town_5', 'pump_shotgun'], ['enemy_runner_1', 'sawed_off'],
  ['person_trades_1', 'snub_revolver'], ['enemy_mechanic_0', 'zip_gun'],
  ['person_town_2', 'snub_revolver', 'wooden_shield'], ['you', 'class:dagger', 'wooden_shield']];
const QUICK = [0, 2, 3, 5, 6, 10, 12, 13];
const MOVES = [['shot 0', 0], ['shot 1', 1], ['shot 2', 2], ['knee 1', 1, true]];
module.exports.CASES = CASES; module.exports.MOVES = MOVES; module.exports.QUICK = QUICK;
const BENCH = async ([cases, moves, old, plant]) => {
  window.__SHEETS_HELD_WHOLE = true; window.__MAN_KEPT_ALWAYS = true; delete window.__MAN_DRAWN_EVERY_FRAME;
  if (old) window.__MUZZLE_OLD = true; else delete window.__MUZZLE_OLD;
  if (plant) window.__MUZ_PLANT_PX = plant; else delete window.__MUZ_PLANT_PX;
  if (!window.__MUZ_BENCH) { window.__MUZ_BENCH = true;
    const po = poseOf; poseOf = function (v, now) { if (v.__bench) { v._face = v.__benchF; return v.__bench; } return po.apply(this, arguments); };
    const hc = holdCovered; holdCovered = function (v) { if (v.__bench) return !!v.__benchCover; return hc.apply(this, arguments); };
    const srcOf = (img) => { let o = img; for (let i = 0; i < 4 && o; i++) { if (o.base) o = o.base; else break; } return String((o && (o.key || o.src)) || ''); };
    /* the gun alone: only the one draw the muzzle was noted on (its sheet and its cell), every other draw of him held back */
    const sd = sheetDraw; sheetDraw = function (ctx, a) { const r = window.__MUZ_GUN_ONLY; if (r && (ctx === cx || MANC.on) && !(srcOf(a[0]) === r[4] && a[1] === r[0] && a[2] === r[1] && a[3] === r[2] && a[4] === r[3])) return;
      if (ctx === cx || MANC.on) window.__MUZ_LASTSD = [a[1], a[2], a[3], a[4], srcOf(a[0])]; return sd(ctx, a); };
    const mn = muzNote; muzNote = function (v) { if (v && window.__MUZ_LASTSD) v._muzRect = window.__MUZ_LASTSD.slice(); return mn.apply(this, arguments); }; }
  const DIRS = ['S', 'SE', 'E', 'NE', 'N', 'NW', 'W', 'SW'];
  const FD = (i) => { const a = i * Math.PI / 4, x = Math.sin(a), y = Math.cos(a) * Math.SQRT1_2, n = Math.hypot(x, y); return [x / n, y / n]; };
  const own = (ownGunMeta() || {}).by_row || {};
  const W = (id) => { if (/^class:/.test(id)) { const c = id.slice(6); return DB.weapons.rows.filter((r) => r.class === c && FIGHT.isGun(r) && !own[r.id] && !(r.armory && r.armory.named))[0]; } return DB.weapons.rows.filter((r) => r.id === id)[0]; };
  const Sh = (id) => (DB.armor && DB.armor.shields || []).filter((r) => r.id === id)[0];
  const base = FIGHT.S.units.filter((u) => !u.beast && !u.machine && !u.ghost)[0];
  const h = manH(), CW = Math.min(Math.floor(cx.canvas.width / DPR), Math.max(120, Math.ceil(h * 2.6))), CH = Math.min(Math.floor(cx.canvas.height / DPR), Math.max(170, Math.ceil(h * 2.4))), Z = CW > 200 ? 1 : 2, out = [];   /* the square a man and his longest gun fit in at this glass's scale, never past the glass */
  const clear = () => { cx.save(); cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, CW * DPR, CH * DPR); cx.fillStyle = '#6b6258'; cx.fillRect(0, 0, CW * DPR, CH * DPR); cx.restore(); };
  const draw = (v, mv, f, gunOnly, shot, warm) => { const L = lookOf(v); v.__bench = { clip: 'aim', col: clipCol('aim', mv[1], L) }; v.__benchF = f; v.__benchCover = !!mv[2]; v._face = f; v._fallAt = undefined; v._mc = null;
    const X = CW / 2, feet = Math.round(CH * .78); clear();
    window.__benchNow = Math.max(performance.now(), (window.__benchNow || 0) + 1); const now = window.__benchNow;
    UI.muzzle = UI.muzzle || {}; if (shot) UI.muzzle[v.id] = { at: now - 1, kind: shotKind(v), d: FD(f), n: 0, soft: false }; else delete UI.muzzle[v.id];
    UI.shotAt = null; window.__MUZ_GUN_ONLY = gunOnly || null; if (!gunOnly) v._muzRect = null;
    try { blitMan(v, X, feet, now, 1); if (shot) shotBarrel(v, X, feet, h, now); } catch (e) { window.__MUZ_GUN_ONLY = null; return 'err ' + e; }
    window.__MUZ_GUN_ONLY = null; if (warm) return null;
    return { img: cx.getImageData(0, 0, CW * DPR, CH * DPR), at: UI.shotAt, muz: v._muz && v._muz.t === now ? Object.assign({}, v._muz) : null, s: rigScale() * bodyK(v) }; };
  /* the barrel's end off the glass's own pixels: the gun drawn alone, its pixels against the square's ground */
  const endOf = (id, f, s) => { const d = id.data, w = id.width, hh = id.height, P = [], g0 = [d[4 * (w + 1)], d[4 * (w + 1) + 1], d[4 * (w + 1) + 2]];   /* the square's own ground, read off its corner (the glass's colour handling differs by device) */
    for (let y = 0; y < hh; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4; if (d[i + 3] && Math.abs(d[i] - g0[0]) + Math.abs(d[i + 1] - g0[1]) + Math.abs(d[i + 2] - g0[2]) > 6) P.push([x + .5, y + .5]); }
    if (P.length < 3) return null; let cxm = 0, cym = 0; P.forEach((p) => { cxm += p[0]; cym += p[1]; }); cxm /= P.length; cym /= P.length;
    const F = FD(f); let C = P.filter((p) => (p[0] - cxm) * F[0] + (p[1] - cym) * F[1] > 0); if (!C.length) return null;
    const dd = C.map((p) => Math.hypot(p[0] - cxm, p[1] - cym)); let m = 0; for (let i = 0; i < dd.length; i++) if (dd[i] > m) m = dd[i]; const E = C.filter((p, i) => dd[i] >= m - 1.5 * s);
    let ex = 0, ey = 0; E.forEach((p) => { ex += p[0]; ey += p[1]; }); return [ex / E.length, ey / E.length, P.length]; };
  for (const c of cases) {
    if (!DB.rig.looks[c[0]]) { out.push({ c: c, err: 'no look' }); continue; }
    const w = W(c[1]); if (!w) { out.push({ c: c, err: 'no weapon ' + c[1] }); continue; }
    const v = {}; Object.keys(base).forEach((k) => { if (k.charAt(0) !== '_') v[k] = base[k]; });
    Object.assign(v, { id: 'mbench_' + c[0] + '_' + w.id, look: c[0], weapon: Object.assign({}, w), shield: c[2] && Sh(c[2]) ? Object.assign({}, Sh(c[2])) : null, dead: false, down: false, hp: 50, side: 'them', cart: null, staff: false, morale: 'Steady' });
    for (let i = 0; i < 40; i++) { moves.forEach((mv) => { for (let f = 0; f < 8; f++) draw(v, mv, f, false, true, true); }); await new Promise((r) => setTimeout(r, 150)); }
    const sheet = document.createElement('canvas'); sheet.width = 8 * CW * Z + 70; sheet.height = moves.length * CH * Z + 20; const g = sheet.getContext('2d'); g.imageSmoothingEnabled = false;
    g.fillStyle = '#141210'; g.fillRect(0, 0, sheet.width, sheet.height); g.fillStyle = '#e8dcb0'; g.font = '14px monospace';
    DIRS.forEach((d, f) => g.fillText(d, 70 + f * CW * Z + CW * Z / 2 - 8, 15));
    const tmp = document.createElement('canvas'); tmp.width = CW * DPR; tmp.height = CH * DPR; const cells = [];
    moves.forEach((mv, r) => { g.fillStyle = '#e8dcb0'; g.fillText(mv[0], 4, 20 + r * CH * Z + CH * Z / 2);
      for (let f = 0; f < 8; f++) {
        const a = draw(v, mv, f, false, true); if (typeof a === 'string') { cells.push({ mv: mv[0], f: DIRS[f], err: a }); continue; }
        tmp.getContext('2d').putImageData(a.img, 0, 0); g.drawImage(tmp, 0, 0, CW * DPR, CH * DPR, 70 + f * CW * Z, 20 + r * CH * Z, CW * Z, CH * Z);
        const go = v._muzRect ? draw(v, mv, f, v._muzRect, false) : null, e = !go || typeof go === 'string' ? null : endOf(go.img, f, a.s);
        const q = a.at, o = q ? [q.x * DPR, q.y * DPR] : null, cell = { mv: mv[0], f: DIRS[f], flash: !!q, muzzle: !!(q && q.muzzle), under: !!(q && q.under), hid: !!(a.muz && a.muz.hid), sheet: a.muz ? a.muz.sheet + '#' + a.muz.ci : null, s: a.s };
        if (o && e) { cell.gap = Math.hypot(o[0] - e[0], o[1] - e[1]) / a.s; cell.gunPx = e[2]; if (a.muz) { const ahead = ((o[0] - e[0]) * a.muz.bx + (o[1] - e[1]) * a.muz.by) / a.s; cell.ahead = ahead; } }
        cells.push(cell);
        if (o) { g.strokeStyle = cell.hid ? '#40c0ff' : '#ff3030'; g.lineWidth = 1; const X0 = 70 + f * CW * Z + o[0] / DPR * Z, Y0 = 20 + r * CH * Z + o[1] / DPR * Z; g.strokeRect(X0 - 3, Y0 - 3, 6, 6); }
      } });
    out.push({ c: c, w: w.id, png: sheet.toDataURL('image/png'), cells: cells });
  }
  return out;
};
module.exports.BENCH = BENCH;
async function bench(opts) {
  const d = await drive.open({ profile: opts.profile || 'widescreen', fog: false, engage: false, arm: "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}" });
  const fr = d.fr, page = d.page, errs = []; page.on('pageerror', (e) => errs.push(String(e).slice(0, 200)));
  let res = null;
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && typeof loopSettleBats === 'function', null, { timeout: 240000 });
    await fr.evaluate(() => { DAY.day = 52; loopSettleBats(44000, 'late save'); });
    await page.waitForTimeout(2000);
    const ff = await drive.roadFightOffTheTown(d, null, 120000); if (!ff) throw new Error('no road fight');
    await page.waitForTimeout(3000);
    await ff.evaluate(() => { try { FIGHT.S.paused = true; } catch (e) {} });
    await ff.waitForFunction(() => typeof ownGunMeta === 'function' && ownGunMeta() && muzMeta() && gripMeta(), null, { timeout: 60000 }).catch(() => null);
    res = await ff.evaluate(BENCH, [opts.cases || CASES, opts.moves || MOVES, !!opts.old, opts.plant || 0]);
  } finally { await d.close(); }
  return { res: res, errs: errs };
}
module.exports.bench = bench;
function summary(res) {
  const all = [].concat(...res.map((r) => (r.cells || []).map((c) => Object.assign({ case: r.c.join('+') }, c))));
  const vis = all.filter((c) => c.flash && !c.hid && c.gap !== undefined), hid = all.filter((c) => c.flash && c.hid);
  const gaps = vis.map((c) => c.gap).sort((a, b) => a - b);
  return { cells: all.length, flashes: all.filter((c) => c.flash).length, atMuzzle: all.filter((c) => c.muzzle).length, visible: vis.length, worst: gaps.length ? gaps[gaps.length - 1] : null,
    mean: gaps.length ? gaps.reduce((a, b) => a + b, 0) / gaps.length : null, p95: gaps.length ? gaps[Math.floor(gaps.length * .95)] : null, over2: vis.filter((c) => c.gap > 2).map((c) => c.case + ' ' + c.mv + ' ' + c.f + ' ' + c.gap.toFixed(1) + ' ' + c.sheet),
    hidden: hid.length, hiddenUnder: hid.filter((c) => c.under).length, hiddenBehindTheGun: hid.filter((c) => c.ahead === undefined || c.ahead >= -1).length, noFlash: all.filter((c) => !c.flash && !c.err).length };
}
module.exports.summary = summary;
if (require.main === module) (async () => {
  const OUT = args[0] || '/tmp/grip_two_bench', OLD = flag('--old'); fs.mkdirSync(OUT, { recursive: true });
  const cases = flag('--quick') ? QUICK.map((i) => CASES[i]) : CASES;
  const r = await bench({ profile: val('--profile', 'widescreen'), old: OLD, cases: cases });
  (r.res || []).forEach((x) => { if (!x.png) { console.log('case', x.c, x.err); return; }
    const f = path.join(OUT, 'bench_' + x.c[0] + '_' + x.w + (x.c[2] ? '_' + x.c[2] : '') + (OLD ? '_old' : '') + '.png');
    fs.writeFileSync(f, Buffer.from(x.png.split(',')[1], 'base64'));
    const s = summary([x]); console.log('bench', x.c.join('+'), x.w, JSON.stringify({ flashes: s.flashes, atMuzzle: s.atMuzzle, worst: s.worst && +s.worst.toFixed(2), mean: s.mean && +s.mean.toFixed(2), hidden: s.hidden, under: s.hiddenUnder, over2: s.over2.slice(0, 4) }), f); });
  console.log('ALL', JSON.stringify(summary(r.res || [])));
  console.log('errors', JSON.stringify(r.errs.slice(0, 4)));
  process.exit(0);
})();
