#!/usr/bin/env node
/* THE WEAPON IS IN HIS HANDS (GRIP ONE 12/15/26, ask row 1225, a bug of VAMILY rule 149 TWO HANDS and rule 177 WHAT YOU EQUIP IS WHAT
   YOU SEE IN THE FIGHT; Paolo 12/15: 'and just like all the weapons arent connected to hands and stuff and the two handed weapons m not
   seeing two handed animations man its atrocious'; records/BOHEMIA_GRIP_ONE_THE_WEAPON_IN_HIS_HANDS_12_15_26.md).
   His late save (day 52, 44,000 batteries, ten killers), a road fight, and in the fight's own page with its own drawing code:
     H1 *** THE GRIP IS IN HIS FIST *** THE BENCH (tools/bohemia_grip_one_the_bench.js): the three kinds of man the fight draws (his
        crew with their own two-handed keys, a gang's rolled man, the enemy types with no held or two-handed keys of their own) with every
        weapon kind (a sledge, an axe, a long blade, a pike, a scattergun, a lever rifle, a revolver, a blade and a shield, a revolver and a
        car door, a bow), every facing and every move (stand, walk, the blow, the shot, the hit, the knee): every weapon layer's grip within
        GRIP_PX art pixels of the fist that holds it (the rig's fists, slices/rig_hold/grip_hands.json, on his body's key and on the key
        the weapon was rendered on, plus the shift it was laid with), at each of the three glasses;
     H2 *** BOTH HANDS ON A TWO-HANDER *** on every key of a two-hander but the hurt's two (the blow that rocks him keeps it in the right
        fist; a gun's club at one tile is brought down in the fist: both named in the record as the next line), his body's key holds
        both hands and both are on the haft (each within GRIP_PX);
     H3 *** IT TOUCHES HIM *** the pixels alone: every cell's weapon drawn by itself has a pixel within two art pixels of a pixel of his
        body drawn by itself (nothing floats free of him);
     H4 *** IN A REAL FIGHT *** his men handed his killers' kit and the road's men put in the enemy types with every kind, AUTO 24 s on the
        laptop: every weapon kind's mean grip gap under 1 art pixel, the worst under GRIP_PX, nothing laid on a bare idle;
     P1 *** PLANTED: THE WAY IT WAS *** window.__GRIP_OLD (the feet's shift, a two-hander laid over his one-handed stance, his bare idles):
        H1 and H2 red on the bench;
     P2 *** PLANTED: A FEW PIXELS OFF *** window.__GRIP_PLANT_PX = 6 (every borrowed layer six art pixels off his fist): H1 red.
   Run: node gates/the_weapon_is_in_his_hands_gate.js [--quick] */
'use strict';
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const QUICK = process.argv.includes('--quick');
const GRIP_PX = 3;
const B = require(path.join(ROOT, 'tools/bohemia_grip_one_the_bench.js'));
const M = require(path.join(ROOT, 'tools/bohemia_grip_one_the_grip_in_his_hands.js'));
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
let pass = 0, fail = 0;
const leg = (ok, what, why) => { if (ok) pass++; else fail++; console.log((ok ? '  ok   ' : '  FAIL ') + what + (why !== undefined ? '  [' + why + ']' : '')); };
const ARM = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
async function bench(profile, old, plantPx) {
  const d = await drive.open({ profile: profile, fog: false, engage: false, arm: ARM });
  const errs = []; d.page.on('pageerror', (e) => errs.push(String(e).slice(0, 160)));
  try {
    await d.fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && typeof loopSettleBats === 'function', null, { timeout: 240000 });
    await d.fr.evaluate(() => { DAY.day = 52; loopSettleBats(44000, 'late save'); });
    await d.page.waitForTimeout(2000);
    const ff = await drive.roadFightOffTheTown(d, null, 120000);
    await d.page.waitForTimeout(3000);
    const cases = QUICK ? B.CASES.filter((c, i) => i % 2 === 0) : B.CASES;
    const res = await ff.evaluate(B.BENCH, [cases, B.MOVES, !!old, plantPx || 0]);
    return { res: res, errs: errs };
  } finally { await d.close(); }
}
/* the bench's verdict: the worst grip gap (main hand), two-handed keys short of both hands (the hurt's keys apart), floating cells */
function judge(out) {
  let worst = 0, where = '', two = 0, twoOk = 0, twoMiss = [], seen = 0, floating = [], draws = 0;
  out.res.forEach((r) => { if (!r.rows) return;
    Object.keys(r.rows).forEach((k) => { const q = r.rows[k], kn = q.n - q.unk; draws += q.n; if (!kn) return;
      if (q.rMax > worst) { worst = q.rMax; where = r.c.join('+') + ' ' + k; }
      const hurt = /\|[A-Za-z]*>(Hit|CoverHit)\|/.test(k) || /\|hit>/.test(k) || /^gun:[^|]*\|[a-z_]+:[a-z]+\|swing>swing\|/.test(k);   /* the hurt's two keys and a gun's club at one tile (COMBAT's guns: brought down in his fist): one hand by their own art, the record's next line */
      if (q.two && !hurt) { two += q.two; twoOk += q.twoOk; if (q.twoOk < q.two) twoMiss.push(r.c.join('+') + ' ' + k + ' L' + q.lMax.toFixed(1)); } });
    seen += r.px.seen; r.px.floating.forEach((f) => floating.push(r.c.join('+') + ' ' + f)); });
  return { worst: worst, where: where, two: two, twoOk: twoOk, twoMiss: twoMiss, seen: seen, floating: floating, draws: draws };
}
(async () => {
  const glasses = QUICK ? ['widescreen'] : ['phone_portrait', 'phone_landscape', 'widescreen'];
  for (const g of glasses) {
    console.log('THE BENCH,', g);
    const j = judge(await bench(g));
    leg(j.draws > 500 && j.worst <= GRIP_PX, 'H1 the grip is in his fist (' + g + ')', 'worst ' + j.worst.toFixed(1) + ' art px over ' + j.draws + ' draws' + (j.worst > GRIP_PX ? ', ' + j.where : ''));
    leg(j.two > 100 && j.twoOk === j.two, 'H2 both hands on a two-hander (' + g + ')', j.twoOk + '/' + j.two + (j.twoMiss.length ? ' ' + JSON.stringify(j.twoMiss.slice(0, 3)) : ''));
    leg(j.seen > 300 && j.floating.length === 0, 'H3 it touches him (' + g + ')', j.floating.length + ' floating of ' + j.seen + ' cells' + (j.floating.length ? ' ' + JSON.stringify(j.floating.slice(0, 4)) : ''));
  }
  {
    console.log('A REAL FIGHT, widescreen');
    const R = await M.run({ profile: 'widescreen', secs: QUICK ? 10 : 20, old: false });
    const T = R.snap && R.snap.rows ? M.table(R.snap.rows, GRIP_PX) : {};
    const kinds = Object.keys(T), bad = kinds.filter((k) => T[k].mean > 1 || T[k].max > GRIP_PX);
    const laidIdle = Object.keys((R.snap && R.snap.rows) || {}).filter((k) => /\|laid:[a-z]+\|idle:/.test(k));
    leg(kinds.length >= 8 && !bad.length && !laidIdle.length, 'H4 in a real fight every kind in his fist', kinds.length + ' kinds; off: ' + JSON.stringify(bad.map((k) => k + ' ' + T[k].mean + '/' + T[k].max.toFixed(1))) + '; laid on an idle: ' + laidIdle.length);
  }
  {
    console.log('PLANTED, widescreen');
    const o = judge(await bench('widescreen', true));
    leg(o.worst > 10 && o.twoOk < o.two, 'P1 planted the way it was: H1 and H2 red', 'worst ' + o.worst.toFixed(1) + ', both hands ' + o.twoOk + '/' + o.two);
    const p = judge(await bench('widescreen', false, 6));
    leg(p.worst > GRIP_PX, 'P2 planted six pixels off: H1 red', 'worst ' + p.worst.toFixed(1));
  }
  console.log('THE WEAPON IS IN HIS HANDS: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.log('  FAIL the gate threw  [' + String(e).slice(0, 300) + ']'); process.exit(1); });
