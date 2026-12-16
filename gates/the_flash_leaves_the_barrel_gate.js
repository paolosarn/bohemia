#!/usr/bin/env node
/* THE FLASH LEAVES THE BARREL (GRIP TWO 12/16/26, ask row 1302; VAMILY rule 663; Paolo 12/16: 'you have no idea what the end hole of a
   gun is you keep having muzzle flash not at the end of the gun its insane ur breaking my fucking heart';
   records/BOHEMIA_GRIP_TWO_THE_END_OF_THE_BARREL_12_16_26.md).
     T1 *** THE TABLE IS THE ART *** tools/bohemia_grip_two_the_muzzle.py check: every picture of a gun a shot can be drawn on (the grid's
        Aim, the held PAim, CoverPistolAim, CoverLongAim, the shield arm's SAim; class, held, own and props guns) has its muzzle in
        slices/rig_hold/gun_muzzles.json, and every number is what the art measures now; where the art shows the end, the rig's 3-D fit
        agrees (median under half a pixel, 95 in 100 within two);
     B1 *** ON THE BENCH, EVERY GLASS *** (tools/bohemia_grip_two_the_bench.js, the fight's own page and drawing code, his late save's road
        fight): fourteen men (every way the fight draws a gun) x the shot's three keys standing and one from the knee x eight facings:
        every flash leaves from a noted muzzle, never the guess; where the barrel's end shows, the flash leaves within a pixel of the end
        read off the glass's own pixels on average (the gun drawn alone through the same draw), 95 in 100 within two, none past MUZ_PX
        (a small gun seen end on has an end cap a pixel and a half wide); where his body hides
        it, the flash is drawn under him; at the phone upright, on its side and the laptop;
     F1 *** IN A REAL FIGHT *** his late save, every man on both sides handed a gun, AUTO: every flash frame leaves from the muzzle of the
        gun he is drawn holding (drawn this frame or a moment ago), within a pixel of it, none at the guess;
     P1 *** PLANTED: THE GUESS *** window.__MUZZLE_OLD: B1 red (the flash where it was, far off the barrel);
     P2 *** PLANTED: A FEW PIXELS OFF *** window.__MUZ_PLANT_PX = 4: B1 red;
     P3 *** PLANTED: A STALE TABLE *** a copy of the table with one muzzle moved three pixels: T1 red.
   Run: node gates/the_flash_leaves_the_barrel_gate.js [--quick]   (--quick: the laptop's bench, half the cases; about 6 min whole) */
'use strict';
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const QUICK = process.argv.includes('--quick');
const MUZ_PX = 3;   /* 'a pixel or two' with the end cap's own width: a mean under one, 95 in 100 under two, none over three */
const B = require(path.join(ROOT, 'tools/bohemia_grip_two_the_bench.js'));
let pass = 0, fail = 0;
const leg = (ok, what, why) => { if (ok) pass++; else fail++; console.log((ok ? '  ok   ' : '  FAIL ') + what + (why !== undefined ? '  [' + why + ']' : '')); };
const py = () => { for (const p of ['python3.13', 'python3']) { try { cp.execFileSync(p, ['-c', 'import PIL, numpy'], { stdio: 'ignore' }); return p; } catch (e) {} } return 'python3'; };
function check(table) { try { const o = cp.execFileSync(py(), [path.join(ROOT, 'tools/bohemia_grip_two_the_muzzle.py'), 'check', table], { cwd: ROOT, encoding: 'utf8' }); return { ok: true, out: o.split('\n').filter((l) => /^CHECK/.test(l))[0] }; } catch (e) { return { ok: false, out: String(e.stdout || e).split('\n').filter((l) => /^CHECK/.test(l))[0] || String(e).slice(0, 200) }; } }
(async () => {
  console.log('THE TABLE');
  const T = path.join(ROOT, 'slices/rig_hold/gun_muzzles.json'), t1 = check(T);
  leg(t1.ok, 'T1 the table is the art', t1.out);
  { const J = JSON.parse(fs.readFileSync(T, 'utf8')), sh = Object.keys(J.sheets)[0], ci = Object.keys(J.sheets[sh])[0]; J.sheets[sh][ci][0] += 3;
    const f = path.join(os.tmpdir(), 'grip_two_stale_' + process.pid + '.json'); fs.writeFileSync(f, JSON.stringify(J)); const p3 = check(f); fs.unlinkSync(f);
    leg(!p3.ok && /moved": 1/.test(p3.out || ''), 'P3 planted a stale table: T1 red', p3.out); }
  const cases = QUICK ? B.QUICK.map((i) => B.CASES[i]) : B.CASES;
  const glasses = QUICK ? ['widescreen'] : ['phone_portrait', 'phone_landscape', 'widescreen'];
  for (const g of glasses) {
    console.log('THE BENCH,', g);
    const r = await B.bench({ profile: g, cases: cases }), s = B.summary(r.res || []);
    if (process.env.MUZ_PICS) { fs.mkdirSync(process.env.MUZ_PICS, { recursive: true }); (r.res || []).forEach((x) => { if (x.png) fs.writeFileSync(path.join(process.env.MUZ_PICS, g + '_' + x.c.join('_') + '.png'), Buffer.from(x.png.split(',')[1], 'base64')); }); }   /* the bench's pictures, for the eye */
    leg(s.flashes >= cases.length * 28 && s.atMuzzle === s.flashes && s.visible > s.flashes * .8 && s.worst !== null && s.worst <= MUZ_PX && s.p95 <= 2 && s.mean <= 1 && s.hiddenUnder === s.hidden && !r.errs.length,
      'B1 every flash leaves the barrel (' + g + ')', s.flashes + ' flashes, ' + s.atMuzzle + ' at a noted muzzle; visible ' + s.visible + ': mean ' + (s.mean || 0).toFixed(2) + ', 95 in 100 within ' + (s.p95 || 0).toFixed(2) + ', worst ' + (s.worst || 0).toFixed(2) + ' art px' + (s.over2.length ? ' over two: ' + JSON.stringify(s.over2.slice(0, 3)) : '') + '; hidden ' + s.hidden + ', under him ' + s.hiddenUnder + (r.errs.length ? '; errors ' + JSON.stringify(r.errs.slice(0, 2)) : ''));
  }
  {
    console.log('A REAL FIGHT, widescreen');
    const out = path.join(os.tmpdir(), 'grip_two_gate_' + process.pid);
    try { cp.execFileSync('node', [path.join(ROOT, 'tools/bohemia_grip_two_the_muzzle_in_the_fight.js'), 'widescreen', out, '1', QUICK ? '24' : '36'], { cwd: ROOT, stdio: 'ignore', timeout: 900000 }); } catch (e) {}
    let J = null; try { J = JSON.parse(fs.readFileSync(path.join(out, 'widescreen_muzzle.json'), 'utf8')); } catch (e) {}
    const shots = J ? [].concat(...J.runs.map((r) => r.shots || [])) : [], guess = shots.filter((q) => q.at === 'guess').length;
    const off = shots.filter((q) => q.at === 'drawn' && q.muz).map((q) => Math.hypot(q.drawn[0] - q.muz[0], q.drawn[1] - q.muz[1]) / q.s), worst = off.length ? off.reduce((a, b) => Math.max(a, b), 0) : null;
    const old = shots.filter((q) => q.muz).map((q) => Math.hypot(q.old[0] - q.muz[0], q.old[1] - q.muz[1]) / q.s), oldMean = old.length ? old.reduce((a, b) => a + b, 0) / old.length : 0;
    leg(shots.length >= 10 && !guess && worst !== null && worst <= 1, 'F1 in a real fight every flash leaves the barrel he holds', shots.length + ' flash frames, at the guess ' + guess + ', worst ' + (worst || 0).toFixed(2) + ' art px off the muzzle (the guess would have been ' + oldMean.toFixed(1) + ' on average)');
  }
  {
    console.log('PLANTED, widescreen');
    const pc = B.QUICK.slice(0, 4).map((i) => B.CASES[i]);
    const o = B.summary((await B.bench({ profile: 'widescreen', cases: pc, old: true })).res || []);
    leg(o.worst !== null && o.worst > 10, 'P1 planted the guess: B1 red', 'worst ' + (o.worst || 0).toFixed(1) + ' art px, mean ' + (o.mean || 0).toFixed(1));
    const p = B.summary((await B.bench({ profile: 'widescreen', cases: pc, plant: 4 })).res || []);
    leg(p.worst !== null && p.worst > MUZ_PX, 'P2 planted four pixels off: B1 red', 'worst ' + (p.worst || 0).toFixed(1) + ' art px');
  }
  console.log('THE FLASH LEAVES THE BARREL: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.log('  FAIL the gate threw  [' + String(e).slice(0, 300) + ']'); process.exit(1); });
