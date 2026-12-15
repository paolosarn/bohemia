/* ARMS ONE (12/15/26, ask row 1196; Paolo 12/15 on his phone: 'weapons arent loading in combat', a picture of a desert fight, his
   men drawn as flat grey and blood-red stand-ins, no weapon in any hand). THE REPRODUCTION, before anything is changed:
   his late save (the coordinator's seed: day 52, 44,000 batteries, ten killers), a road fight, every man of his given a real weapon
   (guns, a crossbow, one-handers, two-handers: his killers carry real kit; the seed hands the hires fists), AUTO for a while, and every
   few seconds a picture of the whole screen and what each man on the board was drawn from.
     node tools/bohemia_arms_one_the_fight_in_his_hands.js <profile> <outdir> [seconds] [--site] [--throttle N] [--drop P] [--late MS]
       --site       serve only what the deploy publishes (the publish list), comments stripped, the site's own atlas index
       --throttle N the CPU slowed N times (his phone's way: the slow-phone paths switch on)
       --drop P     a fraction P of the men's picture files fail (a phone's dropped fetch), each file once
       --late MS    the men's picture files land MS late
   Writes <outdir>/<profile>_<n>.png and <outdir>/<profile>_probe.json. */
'use strict';
const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..');
const args = process.argv.slice(2), flag = (k) => args.indexOf(k) >= 0, val = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const PROFILE = args[0] || 'phone_portrait', OUT = args[1] || '/tmp/arms_one', SECS = Number(args[2]) > 0 ? Number(args[2]) : 60;
const SITE = flag('--site'), OLD = flag('--old'), THROTTLE = Number(val('--throttle', 0)) || 0, DROP = Number(val('--drop', 0)) || 0, LATE = Number(val('--late', 0)) || 0;
fs.mkdirSync(OUT, { recursive: true });
let listFile = null;
if (SITE) {   /* the deploy's list, the serve-only gate's preload answers only it */
  listFile = path.join(OUT, 'publish_list.txt');
  if (!fs.existsSync(listFile)) fs.writeFileSync(listFile, require(path.join(ROOT, 'tools/bohemia_publish_list.js')).compute().files.join('\n'));
  process.env.BOHEMIA_SERVE_ONLY_LIST = listFile; process.env.BOHEMIA_SERVE_ONLY_OUT = path.join(OUT, 'asked.json');
  require(path.join(ROOT, 'gates/the_site_serves_what_the_game_loads_gate.js'));
}
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];
/* his killers' kit, a man each: what a day-52 company carries */
const KIT = ['greataxe', 'pump_shotgun', 'lever_rifle', 'warbrand', 'snub_revolver', 'boar_spear', 'light_crossbow', 'military_cleaver', 'pike', 'scoped_deer_rifle', 'falchion', 'two_handed_mace'];
/* THE COUNT (in the fight's page): every draw of a sheet onto the fight's glass while a man is being drawn, sorted by what it is: his
   body (a sheet of his own look), his weapon (a gun sheet, an own gun, a melee thing's layer), or something else; per man, per frame.
   The man is drawn every frame straight (window.__MAN_DRAWN_EVERY_FRAME: the same layers, only not kept as one picture) so every draw
   is seen. */
const COUNT_ARM = () => {
  if (window.__ARMS_COUNT) return 'already';
  window.__MAN_DRAWN_EVERY_FRAME = true;
  const C = window.__ARMS_COUNT = { men: {}, frames: 0 };
  const propFiles = () => { const s = new Set(); try { Object.keys(MELEE.looks).forEach((k) => { const d = MELEE.looks[k].d; if (d && d.props && d.props.sheets) Object.keys(d.props.sheets).forEach((q) => s.add('rig_melee/' + d.props.sheets[q].file)); }); } catch (e) {} return s; };
  let props = new Set(), propsAt = 0, cur = null;
  const srcOf = (img) => { let o = img; for (let i = 0; i < 4 && o; i++) { if (o.base) o = o.base; else break; } return String((o && (o.key || o.src)) || ''); };
  /* one draw of a man: what sheets it drew, and whether the tables said his weapon is behind him (v._armsHid, the fight's own mark) */
  const bn = blitManNow;
  blitManNow = function (v) {
    const was = cur, t0 = performance.now(); cur = { v: v, w: 0, b: 0, other: {}, bodyFrom: {} };
    try { return bn.apply(this, arguments); } finally {
      const c = cur; cur = was;
      if (!v.dead && !v.down && v._fallAt === undefined && !v.ghost && !v.machine && !v.beast && v._armsWaited !== undefined && v._armsWaited >= t0) { const M = C.men[v.id] || (C.men[v.id] = { frames: 0, armed: 0, body: 0, waited: 0, other: {}, bodyFrom: {} }); M.waited++; }
      else if (!v.dead && !v.down && v._fallAt === undefined && !v.ghost && !v.machine && !v.beast && (c.w || c.b)) {
        const M = C.men[v.id] || (C.men[v.id] = { frames: 0, armed: 0, body: 0, waited: 0, other: {}, bodyFrom: {} });
        M.frames++; if (c.w || (v._armsHid !== undefined && v._armsHid >= t0)) M.armed++; if (c.b) M.body++;
        Object.keys(c.bodyFrom).forEach((k) => { M.bodyFrom[k] = (M.bodyFrom[k] || 0) + 1; }); Object.keys(c.other).forEach((k) => { M.other[k] = (M.other[k] || 0) + 1; });
      }
    }
  };
  const sd = sheetDraw;
  sheetDraw = function (ctx, a) {
    try {
      if (ctx === cx && cur && !MANC.on) {
        const v = cur.v, now = performance.now(); if (now - propsAt > 1000) { props = propFiles(); propsAt = now; }
        const u = srcOf(a[0]).replace(/^.*\/slices\//, '').replace(/#cells$/, '');
        const L = lookOf(v), key = L && L._key || v.look;
        if (/_guns(\.|_)|own_guns\/|_props/.test(u) || props.has(u)) cur.w++;
        else if (key && u.indexOf(key) >= 0) { cur.b++; cur.bodyFrom[u.split('/')[0]] = 1; }
        else if (u) cur.other[u.slice(0, 60)] = 1;
      }
    } catch (e) {}
    return sd(ctx, a);
  };
  return 'armed';
};
const COUNT_READ = () => {
  const C = window.__ARMS_COUNT; if (!C) return null;
  const out = [];
  FIGHT.S.units.filter((v) => FIGHT.onField(v) && !v.dead && !v.down).forEach((v) => {
    const M = C.men[v.id]; const w = v.weapon || {};
    out.push({ id: v.id, side: v.side, look: v.look, weapon: w.id || w.name || null, fists: !!w.fists, gun: !!(v.weapon && FIGHT.isGun(v.weapon)), frames: M ? M.frames : 0, armed: M ? M.armed : 0, body: M ? M.body : 0,
      waited: M ? M.waited : 0, bodyFrom: M ? M.bodyFrom : null, other: M ? M.other : null });
    if (M) { M.frames = 0; M.armed = 0; M.body = 0; M.waited = 0; M.bodyFrom = {}; M.other = {}; }
  });
  return out;
};
const PROBE = () => {
  const out = { t: Math.round(performance.now()), men: [] };
  try {
    out.cells = window.__CELLS ? { built: __CELLS.built, failed: __CELLS.failed, hit: __CELLS.hit, missed: __CELLS.missed, heldBack: __CELLS.heldBack, swept: __CELLS.swept, sheets: Object.keys(__CELLS.by).length } : null;
    out.manc = typeof MANC !== 'undefined' ? { mode: MANC.mode, stats: MANC.stats && { kept: MANC.stats.kept, made: MANC.stats.made, plain: MANC.stats.plain } } : null;
    out.wear = window.BohemiaWear && BohemiaWear.readsOffThread ? BohemiaWear.readsOffThread() : null;
    out.pics = window.FIGHT_PICS ? FIGHT_PICS() : null;
    out.clipSeen = UI.clipSeen ? Object.keys(UI.clipSeen).length : 0;
    out.arms = window.__ARMS ? JSON.parse(JSON.stringify(window.__ARMS)) : null;
    FIGHT.S.units.filter((v) => FIGHT.onField(v)).forEach((v) => {
      const L = lookOf(v), w = v.weapon || {};
      let gs = null; try { gs = gunSheet(v, L); } catch (e) { gs = 'err ' + e; }
      out.men.push({ id: v.id, side: v.side, look: v.look, file: L && L.file, lookOk: !!DB.rig.looks[v.look], body: !!UI.imgs['fight_rig/' + (L && L.file)],
        weapon: w.id || w.name || null, gun: !!(v.weapon && FIGHT.isGun(v.weapon)), gs: gs ? (typeof gs === 'string' ? gs : !!gs.img) : false, cm: v._cm || null,
        dead: !!v.dead, down: !!v.down, hp: v.hp, seen: v._seenBox ? { body: v._seenBox.body } : null });
    });
  } catch (e) { out.err = String(e).slice(0, 200); }
  return out;
};
(async () => {
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}"
    + (flag('--old') ? ' window.__ARMS_OLD = true;' : '') + (flag('--no-retry') ? ' window.__ARMS_NO_RETRY = true; window.__IDLES_NO_RETRY = true; window.__WEAR_NO_RETRY = true;' : '');   /* the plants: the way it was */
  const o = { profile: PROFILE, fog: false, engage: false, arm };
  if (THROTTLE > 1) o.throttle = THROTTLE;
  const d = await drive.open(o);
  const fr = d.fr, page = d.page, errs = [], R = { profile: PROFILE, site: SITE, old: OLD, throttle: THROTTLE, drop: DROP, late: LATE, shots: [], probes: [] };
  page.on('pageerror', (e) => errs.push(String(e).slice(0, 200)));
  page.on('console', (m) => { if (m.type() === 'error') errs.push('console: ' + m.text().slice(0, 200)); });
  if (DROP > 0 || LATE > 0) {   /* the men's pictures: fight_rig, rig_hold, rig_melee, rig_idles, own guns, the wear */
    const seen = new Set(); let n = 0; R.dropped = [];
    await d.ctx.route(/\/(fight_rig|rig_hold|rig_melee|rig_idles|wear)\/.*\.(webp|png)$/, async (route) => {
      const u = route.request().url().replace(/^.*\/slices\//, '');
      if (LATE) await new Promise((r) => setTimeout(r, LATE));
      if (DROP > 0 && !seen.has(u) && ((++n * 0.6180339887) % 1) < DROP) { seen.add(u); R.dropped.push(u); return route.abort('failed'); }
      seen.add(u); return route.continue();
    });
  }
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 240000 });
    await fr.evaluate(([H]) => {
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
      try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
      DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
      loopSettleBats(44000, 'late save');
    }, [HIRES]);
    await page.waitForTimeout(2500);
    const ff = await drive.roadFightOffTheTown(d, null, 120000).catch(() => null);
    if (!ff) throw new Error('no road fight came up');
    R.armed = await ff.evaluate((K) => {
      const W = (id) => DB.weapons.rows.filter((r) => r.id === id)[0], out = [];
      let k = 0;
      FIGHT.S.units.filter((u) => u.side === 'you' && !u.beast).forEach((u) => { const w = W(K[k++ % K.length]); if (w) { u.weapon = Object.assign({}, w); out.push(u.id + ':' + w.id); } });
      return out;
    }, KIT).catch((e) => String(e));
    if (flag('--night')) await ff.evaluate(() => { FIGHT.S.night = true; });
    R.count = await ff.evaluate(COUNT_ARM).catch((e) => String(e));
    await page.waitForTimeout(3000);
    await page.screenshot({ path: path.join(OUT, PROFILE + '_0_lineup.png') });
    R.autoOn = await ff.evaluate(() => { let w = ''; try { if (FIGHT.S.deploy && FIGHT.startFight) { FIGHT.startFight(); w += 'start '; } } catch (_e) {} try { UI.auto = true; w += 'auto'; } catch (_e) {} return w; }).catch((e) => String(e));
    let n = 1;
    for (let t = 0; t < SECS; t += 10) {
      await page.waitForTimeout(10000);
      const p = await ff.evaluate(PROBE).catch((e) => ({ err: String(e).slice(0, 200) }));
      p.s = t + 10; p.count = await ff.evaluate(COUNT_READ).catch((e) => String(e)); R.probes.push(p);
      const f = path.join(OUT, PROFILE + '_' + (n++) + '_' + (t + 10) + 's.png');
      await page.screenshot({ path: f }); R.shots.push(f);
      const over = await ff.evaluate(() => !!FIGHT.S.over).catch(() => true);
      if (over) { R.over = t + 10; break; }
    }
  } catch (e) { R.err = String(e).slice(0, 300); }
  R.errs = errs.slice(0, 30);
  fs.writeFileSync(path.join(OUT, PROFILE + '_probe.json'), JSON.stringify(R, null, 1));
  console.log('armed', JSON.stringify(R.armed), 'auto', R.autoOn, 'over', R.over || '-', R.err || '');
  console.log('errors', R.errs.length, JSON.stringify(R.errs.slice(0, 6)));
  R.probes.forEach((p) => console.log(p.s + 's', 'cells', JSON.stringify(p.cells), 'manc', p.manc && p.manc.mode, 'wear', JSON.stringify(p.wear), 'pics held', p.pics && p.pics.held,
    'men', (p.men || []).filter((m) => !m.dead).length, 'noBody', (p.men || []).filter((m) => !m.body).length, 'lookMissing', (p.men || []).filter((m) => !m.lookOk).map((m) => m.look).join(','), p.err || ''));
  /* the men drawn with what they carry, every probe: frames with a weapon draw over frames drawn, the men who carry one (not fists) */
  let fr_ = 0, ar = 0, bo = 0, wt = 0; const bare = {}, kind = { gun: [0, 0], melee: [0, 0] };
  R.probes.forEach((p) => (Array.isArray(p.count) ? p.count : []).forEach((m) => { wt += m.waited | 0; if (m.fists || !m.weapon || !m.frames) return; fr_ += m.frames; ar += m.armed; bo += m.body; const k = kind[m.gun ? 'gun' : 'melee']; k[0] += m.armed; k[1] += m.frames; if (m.armed < m.frames * 0.5) bare[m.id + ':' + m.weapon] = (bare[m.id + ':' + m.weapon] || 0) + 1; }));
  R.byKind = { gun: kind.gun[1] ? +(kind.gun[0] / kind.gun[1]).toFixed(3) : null, melee: kind.melee[1] ? +(kind.melee[0] / kind.melee[1]).toFixed(3) : null };
  console.log('BY KIND armed share', JSON.stringify(R.byKind), JSON.stringify(kind));
  R.armedShare = fr_ ? +(ar / fr_).toFixed(3) : null; R.bodyShare = fr_ ? +(bo / fr_).toFixed(3) : null;
  R.waited = wt; console.log('WAITED man-frames (drawn nothing, waiting whole)', wt, ' arms', JSON.stringify(R.probes.length ? R.probes[R.probes.length - 1].arms : null));
  console.log('ARMED man-frames', ar, 'of', fr_, '=', R.armedShare, ' own body', R.bodyShare, ' mostly bare (man:weapon -> probes):', JSON.stringify(bare));
  fs.writeFileSync(path.join(OUT, PROFILE + '_probe.json'), JSON.stringify(R, null, 1));
  await d.close();
  process.exit(0);
})();
