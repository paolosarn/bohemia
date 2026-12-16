/* FIGHT ENGINE ONE 12/16/26 (VAMILY rule 666): HOW OFTEN DOES A MAN'S PICTURE REALLY CHANGE? His late save, a road fight dealt again
   at N fighters (tools/bohemia_fight_engine_measure.js DEAL), every man kept by the fight's recorder (window.__MAN_KEPT_ALWAYS, so every
   man is recorded every frame and compared to his last), each remake logged with whether he was in the act on the glass; every face's
   inputs compared frame to frame. 1x CPU: this counts, it does not time.
   USE: node tools/bohemia_fight_engine_why_it_changed.js [N=80] [secs=12] [out.json] */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.dirname(__dirname);
const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const M = require(path.join(ROOT, 'tools/bohemia_fight_engine_measure.js'));
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];
(async () => {
  const N = +(process.argv[2] || 80), SECS = +(process.argv[3] || 12);
  const lateArm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const world = "try { if (!sessionStorage.getItem('fe.seeded')) { localStorage.setItem('bohemia.world.next.v1', 'K7QM9X'); sessionStorage.setItem('fe.seeded', '1'); } } catch (e) {}";
  const d = await D.open({ profile: 'phone_portrait', gpu: 'vk', fog: false, engage: true, door: 300000, arm: world + lateArm });
  const p = d.page, fr = d.fr; const errs = []; p.on('pageerror', e => errs.push(String(e.message || e).slice(0, 200)));
  await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 240000 });
  await fr.evaluate(([H]) => { localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] })))); try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {} DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {} loopSettleBats(44000, 'late save'); }, [HIRES]);
  await sleep(3000);
  const f = await D.roadFightOffTheTown(d, null, 180000);
  for (let i = 0; i < 300; i++) { const off = await p.evaluate(() => { const B = window.BohemiaMotion; return !(B && B.dive && B.dive.state && B.dive.state() !== 'off'); }).catch(() => true); if (off) break; await sleep(300); }
  await sleep(2000);
  console.log('dealt', JSON.stringify(await f.evaluate(M.DEAL, [N, 1666])));
  await sleep(6000);
  const out = await f.evaluate(async (secs) => {
    window.__MAN_KEPT_ALWAYS = true; const S0 = JSON.parse(JSON.stringify(window.__MANCACHE_STATS || {}));
    const FL = window.__WHYF = {}; const df = window.drawFace;
    window.drawFace = function (v) { const B = df.apply(this, arguments); try { const k = [B.k, B.face, B.fr, B.lit, B.taken, B.snap, JSON.stringify(B.chip || null)].concat(B.bars.map(b => [b.kind, b.fillD, b.ink, b.hD, b.wD].join(':'))).join('|');
      const r = FL[v.id] || (FL[v.id] = { n: 0, ch: 0, k: null }); r.n++; if (r.k !== k) { r.ch++; r.k = k; } } catch (e) {} return B; };
    const L = window.__WHY = []; const bm = window.blitMan;
    window.blitMan = function (v, X, feet, now, alpha) {
      const ref = v._mc && v._mc.buf, r = bm.apply(this, arguments);
      const ch = !v._mc || v._mc.buf !== ref;
      const a = UI.anim[0], act = !!(a && a.e && (a.e.id === v.id || a.e.to === v.id));
      L.push([now, v.id, ch ? 1 : 0, act ? 1 : 0, v._mc ? 1 : 0]);
      return r;
    };
    const f0 = []; const tk = (t) => { f0.push(t); if (f0.length < 100000 && performance.now() - f0[0] < secs * 1000) requestAnimationFrame(tk); }; requestAnimationFrame(tk);
    await new Promise(r => setTimeout(r, secs * 1000));
    window.blitMan = bm; window.drawFace = df;
    const S1 = window.__MANCACHE_STATS || {}; const why = {}; Object.keys(S1.why || {}).forEach(k => { why[k] = (S1.why[k] || 0) - ((S0.why || {})[k] || 0); });
    let fn = 0, fch = 0; Object.values(FL).forEach(r => { fn += r.n; fch += r.ch; });
    return { why: why, faces: { n: fn, ch: fch, men: Object.keys(FL).length }, L: L, frames: f0.length, beat: beatMs(), songAt: SONG.at, kpb: DB.rig.keys_per_beat };
  }, SECS);
  if (process.argv[4]) fs.writeFileSync(process.argv[4], JSON.stringify(out));
  // analysis
  const by = {}; out.L.forEach(r => { (by[r[1]] = by[r[1]] || []).push(r); });
  let frames = 0, ch = 0, chRest = 0, rest = 0, plain = 0;
  const intervals = []; const phases = [];
  Object.values(by).forEach(rs => { let last = null; rs.forEach(r => { frames++; if (!r[4]) plain++; if (!r[3]) rest++; if (r[2]) { ch++; if (!r[3]) { chRest++; if (last != null) intervals.push(r[0] - last); last = r[0];
      const ph = ((((r[0] - out.songAt) % (out.beat / 12)) + out.beat / 12) % (out.beat / 12)) / (out.beat / 12); phases.push(ph); } } }); });
  intervals.sort((a, b) => a - b); const q = (k) => Math.round(intervals[Math.floor(intervals.length * k)] || 0);
  const hist = {}; phases.forEach(x => { const b = Math.floor(x * 10); hist[b] = (hist[b] || 0) + 1; });
  console.log('plain why', JSON.stringify(out.why), 'faces', JSON.stringify(out.faces));
  console.log(JSON.stringify({ men: Object.keys(by).length, frames: out.frames, manFrames: frames, remade: ch, remadeResting: chRest, resting: rest, plain, share: +(ch / frames).toFixed(3), restShare: +(chRest / rest).toFixed(3), restIntervalMs: { p10: q(0.1), p50: q(0.5), p90: q(0.9) }, beat: out.beat, phaseHist: hist }));
  console.log('errs', errs.length, JSON.stringify(errs.slice(0, 3))); await d.close();
})().catch(e => { console.error(e); process.exit(1); });
