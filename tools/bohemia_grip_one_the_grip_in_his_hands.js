/* GRIP ONE (12/15/26, ask row 1225; VAMILY rules 149 and 177; Paolo 12/15: 'and just like all the weapons arent connected to hands and
   stuff and the two handed weapons m not seeing two handed animations man its atrocious'). THE MEASURE, from his late save:
   his day-52 company (44,000 batteries, ten killers) in a road fight, his men handed his killers' real kit (rifles, shotguns, blades,
   pistols, two-handers, a shield on a one-hander), the road's men with their own, AUTO, and on every draw of every armed man the gap
   between the weapon's grip and the fist that holds it (the fight's own recorder, __GRIP_ONE__: the rig's hands on his body's key
   against the rig's hands on the key the weapon was rendered on, plus the shift it was laid with), per weapon kind, path, the two
   keys and facing; and whether a two-hander is in both hands. Pictures of the whole glass and of each man enlarged.
     node tools/bohemia_grip_one_the_grip_in_his_hands.js <profile> <outdir> [seconds] [--old] [--night] [--throttle N]
       --old   the way it was (window.__GRIP_OLD: the feet's shift, the one-handed body under a two-hander)
   Writes <outdir>/<profile>_grip.json (rows) and pictures. */
'use strict';
const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..');
const args = process.argv.slice(2), flag = (k) => args.indexOf(k) >= 0, val = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const PROFILE = args[0] || 'phone_portrait', OUT = args[1] || '/tmp/grip_one', SECS = Number(args[2]) > 0 ? Number(args[2]) : 40;
const THROTTLE = Number(val('--throttle', 0)) || 0;
fs.mkdirSync(OUT, { recursive: true });
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];
/* his killers' kit: [weapon, shield or null] a man each (a day-52 company: long guns, scatterguns, blades, a revolver, two-handers, a
   car door on a one-hander) */
const KIT = [['greataxe', null], ['pump_shotgun', null], ['lever_rifle', null], ['warbrand', null], ['snub_revolver', 'wooden_shield'], ['boar_spear', null],
  ['military_cleaver', 'heater_shield'], ['pike', null], ['scoped_deer_rifle', null], ['falchion', null], ['two_handed_mace', null], ['light_crossbow', null]];
module.exports.KIT = KIT;
const SNAP = () => {   /* the recorder's rows, and every armed man's last body and weapon */
  const R = window.__GRIP_REC; if (!R) return null;
  const men = FIGHT.S.units.filter((v) => FIGHT.onField(v) && !v.dead && !v.down && v.weapon && !v.weapon.fists).map((v) => {
    const g = gripKind(v), L = lookOf(v); return { id: v.id, side: v.side, look: L && L._key, kind: L && L.kind, w: (v.weapon.of || v.weapon).id, wk: g && g.kind, sh: v.shield ? (v.shield.of || v.shield).id : null, body: v._gripB ? v._gripB.clip : null };
  });
  return { rows: R.rows, men: men, s: rigScale() / DPR };
};
async function run(o) {
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}"
    + ' window.__GRIP_REC = { rows: {} }; window.__MAN_DRAWN_EVERY_FRAME = true;' + (o.old ? ' window.__GRIP_OLD = true;' : '');
  const dOpt = { profile: o.profile, fog: false, engage: false, arm }; if (o.throttle > 1) dOpt.throttle = o.throttle;
  const d = await drive.open(dOpt);
  const fr = d.fr, page = d.page, errs = [], R = { profile: o.profile, old: !!o.old, shots: [] };
  page.on('pageerror', (e) => errs.push(String(e).slice(0, 200)));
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
    R.armed = await ff.evaluate(([K, OLD]) => {
      window.__GRIP_REC = { rows: {} }; window.__MAN_DRAWN_EVERY_FRAME = true; if (OLD) window.__GRIP_OLD = true;
      if (!window.__GRIP_AT) { window.__GRIP_AT = true; const bn = blitManNow; blitManNow = function (v, X, feet) { v._scr = [X, feet, performance.now()]; return bn.apply(this, arguments); }; }   /* where each man is drawn on the glass, for the close pictures */
      const W = (id) => DB.weapons.rows.filter((r) => r.id === id)[0], Sh = (id) => (DB.armor && DB.armor.shields || []).filter((r) => r.id === id)[0], out = [];
      let k = 0;
      FIGHT.S.units.filter((u) => u.side === 'you' && !u.beast).forEach((u) => { const kit = K[k++ % K.length], w = W(kit[0]); if (!w) return; u.weapon = Object.assign({}, w);
        u.shield = kit[1] && Sh(kit[1]) && !FIGHT._t.bothHands(w) ? Object.assign({}, Sh(kit[1])) : (FIGHT._t.bothHands(w) ? null : u.shield); out.push(u.id + ':' + w.id + (u.shield ? '+' + (u.shield.of || u.shield).id : '')); });
      /* the road's men in the looks with no held or two-handed keys of their own (the enemy types: the hired guns and water cutters
         stand in a bigger cell than the caravans' sheet they hold their guns from), each with a real weapon of every kind */
      const EL = Object.keys(DB.rig.looks).filter((k) => DB.rig.looks[k].kind === 'enemy'), pick = ['enemy_hired_gun_0', 'enemy_water_cutter_1', 'enemy_mechanic_0'].concat(EL.filter((k, i) => i % 9 === 4));
      const byClass = (c, two) => DB.weapons.rows.filter((r) => r.class === c && (two === undefined || FIGHT._t.bothHands(r) === two))[0];
      const EK = [['two_handed_mace'], ['pike'], [null, 'firearm'], ['greataxe'], ['snub_revolver'], ['falchion', null, 'kite_shield'], ['lever_rifle'], [null, 'bow'], ['warbrand'], ['pump_shotgun'], ['military_cleaver']];
      let j = 0;
      FIGHT.S.units.filter((u) => u.side !== 'you' && !u.beast && !u.machine && !u.ghost).forEach((u) => { const q = EK[j % EK.length], w = q[0] ? W(q[0]) : byClass(q[1]); const lk = pick[j % pick.length]; j++;
        if (!w) return; u.look = lk; u.weapon = Object.assign({}, w); u.shield = q[2] && Sh(q[2]) ? Object.assign({}, Sh(q[2])) : null; out.push(u.id + '(' + lk + '):' + w.id + (u.shield ? '+' + q[2] : '')); });
      return out;
    }, [KIT, !!o.old]).catch((e) => String(e));
    if (o.night) await ff.evaluate(() => { FIGHT.S.night = true; });
    await page.waitForTimeout(3000);
    await page.screenshot({ path: path.join(OUT, o.profile + (o.old ? '_old' : '') + '_0_lineup.png') });
    await ff.evaluate(() => { try { if (FIGHT.S.deploy && FIGHT.startFight) FIGHT.startFight(); } catch (_e) {} try { UI.auto = true; } catch (_e) {} });
    let n = 1;
    for (let t = 0; t < o.secs; t += 10) {
      await page.waitForTimeout(10000);
      const f = path.join(OUT, o.profile + (o.old ? '_old' : '') + '_' + (n++) + '_' + (t + 10) + 's.png');
      const box = await (await ff.frameElement()).boundingBox().catch(() => null);
      const at = await ff.evaluate(() => { const r = cx.canvas.getBoundingClientRect(), now = performance.now(); return FIGHT.S.units.filter((v) => FIGHT.onField(v) && !v.dead && v._scr && now - v._scr[2] < 300).map((v) => { const w = v.weapon || {}, b = w.of || w; return { id: v.id, side: v.side, x: r.left + v._scr[0], y: r.top + v._scr[1], w: b.id || null, sh: v.shield ? (v.shield.of || v.shield).id : null, look: lookOf(v)._key, k: rigScale() / DPR }; }); }).catch(() => []);
      await page.screenshot({ path: f }); R.shots.push({ file: f, men: at.map((m) => Object.assign(m, { x: m.x + (box ? box.x : 0), y: m.y + (box ? box.y : 0) })) });
      if (await ff.evaluate(() => !!FIGHT.S.over).catch(() => true)) { R.over = t + 10; break; }
    }
    R.snap = await ff.evaluate(SNAP).catch((e) => ({ err: String(e) }));
  } catch (e) { R.err = String(e).slice(0, 300); }
  R.errs = errs.slice(0, 20);
  await d.close();
  return R;
}
module.exports.run = run;
/* the table: per weapon kind, the share of draws with the grip within GRIP_PX of the fist, the mean and worst gap, two hands */
function table(rows, px) {
  const by = {};
  Object.keys(rows || {}).forEach((key) => { const r = rows[key], [kind, pathName, clips, dir] = key.split('|');
    const b = by[kind] || (by[kind] = { n: 0, unk: 0, sum: 0, max: 0, two: 0, twoOk: 0, bad: 0, worst: [] });
    b.n += r.n; b.unk += r.unk; b.sum += r.r; b.max = Math.max(b.max, r.rMax); b.two += r.two; b.twoOk += r.twoOk;
    const known = r.n - r.unk, mean = known ? r.r / known : 0;
    if (known && (mean > px || r.lMax > px && r.two)) { b.bad += r.n; b.worst.push([pathName + ' ' + clips + ' ' + dir, +mean.toFixed(1), +(r.two ? r.l / r.two : 0).toFixed(1), r.n]); }
  });
  Object.values(by).forEach((b) => { b.worst.sort((x, y) => y[3] - x[3]); b.worst = b.worst.slice(0, 5); b.mean = b.n - b.unk ? +(b.sum / (b.n - b.unk)).toFixed(2) : null; });
  return by;
}
module.exports.table = table;
if (require.main === module) (async () => {
  const R = await run({ profile: PROFILE, secs: SECS, old: flag('--old'), night: flag('--night'), throttle: THROTTLE });
  const px = 3; R.table = R.snap && R.snap.rows ? table(R.snap.rows, px) : null;
  fs.writeFileSync(path.join(OUT, PROFILE + (R.old ? '_old' : '') + '_grip.json'), JSON.stringify(R, null, 1));
  console.log('armed', JSON.stringify(R.armed), 'over', R.over || '-', R.err || '', 'errors', R.errs.length, JSON.stringify(R.errs.slice(0, 3)));
  console.log('scale (css px per art px)', R.snap && R.snap.s);
  Object.keys(R.table || {}).sort().forEach((k) => { const b = R.table[k];
    console.log(k.padEnd(34), 'draws', String(b.n).padStart(6), 'unknown', String(b.unk).padStart(5), 'mean gap', String(b.mean).padStart(6), 'worst', String(b.max.toFixed(1)).padStart(6),
      'two', b.two ? (b.twoOk + '/' + b.two) : '-', 'off', b.bad, JSON.stringify(b.worst.slice(0, 3))); });
  process.exit(0);
})();
