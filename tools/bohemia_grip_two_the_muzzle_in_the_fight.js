/* GRIP TWO (12/16/26, ask row 1302; VAMILY rule 663; Paolo 12/16: 'you have no idea what the end hole of a gun is you keep having muzzle
   flash not at the end of the gun its insane ur breaking my fucking heart'). THE MEASURE, from his late save: his day-52 company
   (44,000 batteries, ten killers) in a road fight off the town, every man on BOTH sides handed a gun (every gun row the fight has, in
   turn: the class pistol, rifle and shotgun, the six own guns, the zip gun's kin, a revolver behind a shield), the road's men put in
   every kind of look (the enemy types, the gangs' rolled men, the crew's), AUTO on, and on every frame a flash is drawn (the fight's own
   recorder, __THE_END_OF_THE_BARREL__, window.__MUZ_REC): where the flash leaves from, where the guess it was would have put it
   (window.__MUZZLE_OLD's formula, the same frame), and where the barrel he is drawn holding ends on that frame (the muzzle table through
   the draw's own shift). Many fights: each run its own boot and its own road band, the kit turned by the run's number.
     node tools/bohemia_grip_two_the_muzzle_in_the_fight.js <profile> <outdir> [fights] [seconds] [--old] [--pictures]
       --old       the flash drawn the way it was (window.__MUZZLE_OLD) for the pictures; the numbers are the same frames either way
       --pictures  the whole glass and each shooter's muzzle enlarged, at the moment of a flash
   Writes <outdir>/<profile>_muzzle.json (every flash frame) and prints the per-kind table in art pixels. */
'use strict';
const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..');
const args = process.argv.slice(2), flag = (k) => args.indexOf(k) >= 0;
const PROFILE = args[0] || 'phone_portrait', OUT = args[1] || '/tmp/grip_two', FIGHTS = Number(args[2]) > 0 ? Number(args[2]) : 2, SECS = Number(args[3]) > 0 ? Number(args[3]) : 40;
const OLD = flag('--old'), PICS = flag('--pictures'), PICTURED = [];
fs.mkdirSync(OUT, { recursive: true });
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];

/* in the fight's page: every man a gun, both sides, turned by the run's number */
const ARM = ([run, old]) => {
  window.__MUZ_REC = { shots: [] }; window.__MAN_DRAWN_EVERY_FRAME = false; if (old) window.__MUZZLE_OLD = true; else delete window.__MUZZLE_OLD;
  const own = (ownGunMeta() || {}).by_row || {}, guns = DB.weapons.rows.filter((r) => FIGHT.isGun(r) && !r.boss && !(r.armory && r.armory.named) && (own[r.id] || (DB.rig.guns.by_class || {})[r.class]));   /* a gun with a barrel drawn: the drones (a thrown machine) are not */
  const Sh = (id) => (DB.armor && DB.armor.shields || []).filter((r) => r.id === id)[0];
  const looks = Object.keys(DB.rig.looks).filter((k) => { const L = DB.rig.looks[k]; return L.guns && L.kind !== 'beast' && L.kind !== 'robot' && !L.own_kit; });
  let i = run * 7, j = run * 11; const out = [];
  FIGHT.S.units.forEach((u) => {
    if (u.beast || u.machine || u.ghost || u.decoy || u.side === 'prop' || u.staff) return;
    const w = guns[(i++) % guns.length]; u.weapon = Object.assign({}, w);
    u.shield = !FIGHT._t.bothHands(w) && (i % 3 === 0) && Sh('wooden_shield') ? Object.assign({}, Sh('wooden_shield')) : null;
    if (u.side !== 'you') u.look = looks[(j++ * 5) % looks.length];
    u.ammo = 99; u.rounds = 99; out.push(u.side + ':' + (u.look || '') + ':' + w.id + (u.shield ? '+shield' : ''));
  });
  try { if (FIGHT.pool) { const P = FIGHT.pool(); if (P) { P.left = 9999; P.start = 9999; } } } catch (_e) {}
  return { guns: guns.map((g) => g.id), men: out };
};

async function one(run) {
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const d = await drive.open({ profile: PROFILE, fog: false, engage: false, arm });
  const fr = d.fr, page = d.page, errs = [], R = { profile: PROFILE, run: run, old: OLD };
  page.on('pageerror', (e) => errs.push(String((e && e.stack) || e).slice(0, 600)));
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
    R.armed = await ff.evaluate(ARM, [run, OLD]).catch((e) => String(e));
    await page.waitForTimeout(2500);
    await ff.evaluate(() => { try { if (FIGHT.S.deploy && FIGHT.startFight) FIGHT.startFight(); } catch (_e) {} try { UI.auto = true; } catch (_e) {} });
    let pic = 0;
    for (let t = 0; t < SECS; t += 2) {
      await page.waitForTimeout(2000);
      if (PICS && pic < 8) {   /* the next flash's first frame, read off the fight's own glass in the frame it was drawn (after the fight's own draw) */
        const got = await ff.evaluate((seen) => new Promise((res) => { const t0 = performance.now(); (function w() {
          const q = UI.shotAt; if (q && q.n === 1 && q.t > t0 && seen.indexOf(q.id + ':' + (FIGHT.byId(q.id) || {})._face) < 0) {
            const c = cx.canvas, S = 90, k = DPR, x0 = Math.max(0, Math.round((q.x - S) * k)), y0 = Math.max(0, Math.round((q.y - S) * k)), w_ = Math.min(c.width - x0, Math.round(2 * S * k)), h_ = Math.min(c.height - y0, Math.round(2 * S * k));
            const o = document.createElement('canvas'); o.width = w_; o.height = h_; o.getContext('2d').drawImage(c, x0, y0, w_, h_, 0, 0, w_, h_);
            const v = FIGHT.byId(q.id), wpn = v && v.weapon ? (v.weapon.of || v.weapon).id : null;
            res({ png: o.toDataURL('image/png'), id: q.id, face: v ? v._face : null, gun: wpn, kind: q.kind, under: q.under, muzzle: q.muzzle, side: v ? v.side : null, sheet: v && v._muz ? v._muz.sheet : null }); return; }
          if (performance.now() - t0 > 1900) { res(null); return; } requestAnimationFrame(w); })(); }), PICTURED).catch(() => null);
        if (got) { PICTURED.push(got.id + ':' + got.face); const f = path.join(OUT, PROFILE + (OLD ? '_old' : '') + '_r' + run + '_flash' + (pic++) + '_' + got.gun + '_' + ['S','SE','E','NE','N','NW','W','SW'][got.face] + '.png');
          fs.writeFileSync(f, Buffer.from(got.png.split(',')[1], 'base64')); (R.pics = R.pics || []).push(Object.assign({ file: f }, got, { png: undefined }));
          if (pic === 1) await page.screenshot({ path: path.join(OUT, PROFILE + (OLD ? '_old' : '') + '_r' + run + '_glass.png') }); }
      }
      if (await ff.evaluate(() => !!FIGHT.S.over).catch(() => true)) { R.over = t + 2; break; }
    }
    R.rec = await ff.evaluate(() => ({ shots: (window.__MUZ_REC || {}).shots || [], seen: UI.shotSeen || null })).catch((e) => ({ err: String(e) }));
  } catch (e) { R.err = String(e).slice(0, 300); }
  R.errs = errs.slice(0, 8);
  await d.close();
  return R;
}

function table(all) {
  const by = {}, add = (k, o, a) => { const r = by[k] || (by[k] = { n: 0, old: [], now: [], guess: 0, kept: 0, under: 0 }); r.n++; if (o !== null) r.old.push(o); if (a !== null) r.now.push(a); };
  all.forEach((q) => {
    const s = q.s || 1, muz = q.muz, d = (p) => muz ? Math.hypot(p[0] - muz[0], p[1] - muz[1]) / s : null;
    const k = q.kind + (q.sheet ? ' ' + q.sheet.split('/')[0] : ''), o = d(q.old), a = d(q.drawn);
    add(k, o, a); add('ALL', o, a);
    if (q.at === 'guess') by[k].guess++, by.ALL.guess++; if (q.at === 'kept') by[k].kept++, by.ALL.kept++; if (q.under) by[k].under++, by.ALL.under++;
  });
  const st = (a) => { if (!a.length) return '-'; const s = a.slice().sort((x, y) => x - y); return 'mean ' + (s.reduce((x, y) => x + y, 0) / s.length).toFixed(2) + ' median ' + s[Math.floor(s.length / 2)].toFixed(2) + ' p95 ' + s[Math.floor(s.length * .95)].toFixed(2) + ' worst ' + s[s.length - 1].toFixed(2); };
  const rows = Object.keys(by).sort().map((k) => ({ kind: k, frames: by[k].n, measured: by[k].old.length, old: st(by[k].old), now: st(by[k].now), guess: by[k].guess, kept: by[k].kept, under: by[k].under }));
  return rows;
}

(async () => {
  const runs = [];
  for (let r = 0; r < FIGHTS; r++) { const R = await one(r); runs.push(R); console.log('fight', r, R.err || '', 'flash frames', R.rec && R.rec.shots ? R.rec.shots.length : 0, 'errors', R.errs.length); }
  const all = [].concat(...runs.map((R) => (R.rec && R.rec.shots) || []));
  const T = table(all);
  fs.writeFileSync(path.join(OUT, PROFILE + (OLD ? '_old' : '') + '_muzzle.json'), JSON.stringify({ profile: PROFILE, fights: FIGHTS, secs: SECS, table: T, runs: runs.map((R) => ({ run: R.run, err: R.err, over: R.over, armed: R.armed, errs: R.errs, seen: R.rec && R.rec.seen, shots: R.rec && R.rec.shots })) }));
  T.forEach((r) => console.log(JSON.stringify(r)));
})();
