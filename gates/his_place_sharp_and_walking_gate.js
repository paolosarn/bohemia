#!/usr/bin/env node
/* ==========================================================================
   HIS PLACE, SHARP AND WALKING  (HOME BASE 6, 11/28/26, VAMILY rule 496(d), ask row 789)

   PAOLO 11/28: 'the menu screens are like really good looking and then the fucking camera view of our settlement makes everything look
   like dog shit. I want it to be basically as good looking as loading screens... and then no one was walking around... Why can't there
   be more pixels on the screen?' ARMORY 3 made the plate and the lens layer at the loading screen's size (BUILD 11/28l); his buildings
   were still the PS1 pictures (180 x 320) blown up 2.4 times, and nobody walked.

   DATA (no browser):
     S1  every piece, state and plot the one camera has at the PS1 size has its pictures made at the loading screen's size
         (manifest hi.pieces, records/target/home_settlement/pieces_hi/), the same beats, each file there; each stands where the PS1
         picture stood on the frame (the middle of its solid pixels within 12 px at the new size, or a tenth of its own size); the cut
         round it is not compared (the PS1 cuts carry long faint shadow strips the new size does not); P0 PLANTED: each against the next
         plot's picture reads red
     S2  they carry the detail the size is for: more distinct shades in a picture than the PS1 picture of the same thing (in 80 percent
         of them or more); P1 PLANTED: the PS1 pictures against themselves read red
     S3  the walks his people walk (manifest walks_px): both ways the phone is held, the yard walk and the gate walk, each with a stretch
         the lens sees, a man taller where the walk comes nearer the camera
   ON THE DEMO, a phone upright and sideways (his place planted with his four buildings, opened by the map's own door):
     D1  every thing of his with a picture at that size is drawn from it, one to one (DRAWN.sizes)
     D2  his people walk: two or more walkers on the footage, each moving (a second later somewhere else), each foot on its walk,
         drawn the size a man is there; none of them is one of the people who stand there (rule 131: who can be tapped stands still)
     D3  the people who stand (who live there, who work there) do not move
     P2  PLANTED: the walkers switched off read red on D2's own test
   About 2 minutes a way; --data a second.
   ========================================================================== */
'use strict';
const path = require('path');
const fs = require('fs');
const ROOT = path.dirname(__dirname);
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined && !g ? '  [' + String(x).slice(0, 700) + ']' : '')); };
const done = () => { console.log('HIS PLACE, SHARP AND WALKING: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const arg = n => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };
const HS = path.join(ROOT, 'records/target/home_settlement');
const M = JSON.parse(fs.readFileSync(path.join(HS, 'manifest.json'), 'utf8'));

/* ---------------- DATA ---------------- */
console.log('DATA');
const { execFileSync } = require('child_process');
const HI = M.hi || {}, HP = HI.pieces || {}, missing = [], sizes = [], pairs = [];
for (const pid of Object.keys(M.pieces)) for (const st of Object.keys(M.pieces[pid].states)) {
  const lo = M.pieces[pid].states[st].pics;
  for (const key of Object.keys(lo)) { if (!/^1_/.test(key)) continue;
    const hi = HP[pid] && HP[pid].states[st] && HP[pid].states[st].pics[key];
    if (!hi || hi.pictures.length !== lo[key].pictures.length || !hi.pictures.every(f => fs.existsSync(path.join(HS, HI.pieces_dir || 'pieces_hi', f)))) { missing.push(pid + '/' + st + '/' + key); continue; }
    pairs.push([path.join(HS, 'pieces', lo[key].pictures[0]), path.join(HS, HI.pieces_dir || 'pieces_hi', hi.pictures[0]), lo[key].xy, hi.xy, pid + '/' + st + '/' + key]); } }
/* the sizes and the shades, measured by one python pass over every pair (PIL) */
const PY = "import sys,json\nimport numpy as np\nfrom PIL import Image\nP=json.load(open(sys.argv[1]))\nout=[]\ndef mid(I,xy):\n  a=np.asarray(I)[...,3]>200; ys,xs=np.nonzero(a)\n  return [float(xs.mean()+xy[0]),float(ys.mean()+xy[1]),int(a.sum())] if len(xs) else None\nfor a,b,xa,xb,k in P:\n  A=Image.open(a).convert('RGBA');B=Image.open(b).convert('RGBA')\n  sh=lambda I:len(set(map(tuple,np.asarray(I).reshape(-1,4)[np.asarray(I).reshape(-1,4)[:,3]>200][:,:3].tolist())))\n  out.append([A.size,B.size,sh(A),sh(B),mid(A,xa),mid(B,xb),max(B.size)])\nprint(json.dumps(out))";
const tmp = path.join(require('os').tmpdir(), 'hb6_sharp_pairs.json'); fs.writeFileSync(tmp, JSON.stringify(pairs));
let meas = []; try { meas = JSON.parse(execFileSync('python3', ['-c', PY, tmp], { encoding: 'utf8', maxBuffer: 1 << 26 })); } catch (e) { meas = []; }
const K = HI.scale || 2.4, off = (ma, mb, big) => !ma || !mb ? 99 : Math.hypot(ma[0] * K - mb[0], ma[1] * K - mb[1]) / Math.max(12, big * .1);
const offs = meas.map(m => off(m[4], m[5], m[6])), far = offs.map((o, i) => [o, pairs[i][4]]).filter(x => x[0] > 1);
ok('S1 every piece, state and plot of the one camera (' + pairs.length + ' pictures) made at the loading screen\'s size, the same beats, each where the PS1 one stood (' + far.length + ' off)',
   missing.length === 0 && pairs.length > 300 && meas.length === pairs.length && far.length === 0, missing.slice(0, 8).join(', ') + ' / ' + JSON.stringify(far.slice(0, 8)));
const shifted = meas.map((m, i) => off(m[4], meas[(i + 7) % meas.length][5], m[6]));
ok('P0 planted: each picture against another plot\'s reads red on S1 (' + shifted.filter(o => o > 1).length + ' of ' + shifted.length + ' off)', shifted.filter(o => o > 1).length > shifted.length * .5);
const richer = s => s.filter(m => m[3] > m[2]).length / Math.max(1, s.length);
ok('S2 more shades in ' + Math.round(richer(meas) * 100) + ' percent of them than the PS1 picture of the same thing', meas.length > 0 && richer(meas) >= .8);
ok('P1 planted: the PS1 pictures against themselves read red on S2', richer(meas.map(m => [m[0], m[0], m[2], m[2]])) < .8);
const W = M.walks_px || {}, wk = ['1_tall', '1_wide'].map(k => [k, W[k] || []]);
const seen = (pts, sh) => { const [w, h] = M.sizes[sh]; return pts.filter(p => p[0] > 6 && p[0] < w - 6 && p[1] - p[2] > 4 && p[1] < h - 4).length; };
ok('S3 the walks his people walk, both ways: ' + wk.map(([k, L]) => k + ' ' + L.map(l => l.name + ' ' + seen(l.pts, k.split('_')[1]) + ' seen').join(', ')).join('; ') + '; a man taller nearer the lens',
   wk.every(([k, L]) => L.length === 2 && L.every(l => seen(l.pts, k.split('_')[1]) >= 6) && L[1].pts[0][2] > L[1].pts[L[1].pts.length - 1][2]));
if (process.argv.includes('--data')) done();

/* ---------------- ON THE DEMO ---------------- */
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { throughTheTitle } = require(path.join(ROOT, 'tools/bohemia_through_the_title.js'));
const PROFS = ['phone_portrait', 'phone_landscape'].filter(p => !arg('--only') || p === arg('--only'));
const onWalk = (w, L) => { const l = L[w.lane]; if (!l) return 99; let best = 99; for (let i = 0; i + 1 < l.pts.length; i++) { const a = l.pts[i], b = l.pts[i + 1];
  const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((w.x - a[0]) * dx + (w.y - a[1]) * dy) / Math.max(1e-6, dx * dx + dy * dy)));
  const d = Math.hypot(a[0] + dx * t - w.x, a[1] + dy * t - w.y); if (d < best) best = d; } return best; };
(async () => {
  for (const prof of PROFS) {
    console.log('ON THE DEMO, ' + prof);
    const d = await drive.open({ profile: prof, keepCards: true, beforeTap: async (pg) => {
      for (let i = 0; i < 120; i++) { if (await pg.evaluate(() => !!window.__LOAD_READY && !!document.getElementById('title')).catch(() => false)) break; await pg.waitForTimeout(250); }
      await pg.waitForTimeout(1500); await throughTheTitle(pg); await pg.waitForTimeout(1800); } });
    const P = d.page, F = d.fr;
    for (let i = 0; i < 60; i++) { if (await F.evaluate(() => !!(window.BohemiaHome && BohemiaHome.data())).catch(() => false)) break; await P.waitForTimeout(250); }
    await require(path.join(ROOT, 'tools/bohemia_home_earned.js')).install(F);   /* rule 497: his buildings are earned first */
    await F.evaluate(() => { try { loopClose(); } catch (e) {} DAY.day = 2; let at = null; const x0 = city.x, y0 = city.y;
      for (let r = 0; r < 30 && !at; r++) for (let dy = -r; dy <= r && !at; dy++) for (let dx = -r; dx <= r; dx++) { const x = x0 + dx, y = y0 + dy; if (!cityWalkable(x, y)) continue; const c = BohemiaHomeMap.choose(x, y); if (c && c.g && c.g.ok) { at = [c.x, c.y]; break; } }
      BohemiaHomeMap.plantAt(at[0], at[1]); const w = wagonGet() || {}; w.tape = 60; w.food = 12; wagonPut(w); window.__HOME_EARN(true); ['grinder', 'forge', 'yard', 'lookout'].forEach(b => BohemiaHomeMap.placeBuild(b)); DAY.day = 3;
      BohemiaHomeMap.goIn(); });
    let fr = null; for (let i = 0; i < 100 && !fr; i++) { await P.waitForTimeout(400); for (const x of P.frames()) if (/SETTLEMENT/.test(x.url()) && await x.evaluate(() => { try { return BohemiaSettlement.ready() && !!(window.__HOME_FEED && window.__HOME_FEED.on); } catch (e) { return false; } }).catch(() => false)) { fr = x; break; } }
    if (!fr) { ok('D0 his place opened by the map\'s own door', false); await d.close(); continue; }
    await P.waitForTimeout(5000);
    const sh = await fr.evaluate(() => window.__HOME_FEED.sh), L = (M.walks_px || {})['1_' + sh] || [];
    const D1 = await fr.evaluate(() => window.__HOME_FEED_DRAWN());
    const want = Object.keys(D1.sizes || {}), hi = want.filter(k => D1.sizes[k] === 'hi');
    ok('D1 ' + sh + ': every thing of his made at the loading screen\'s size is drawn from it, one to one (' + hi.length + ' of ' + want.length + ')', want.length >= 4 && hi.length === want.length, JSON.stringify(D1.sizes));
    const look = async () => fr.evaluate(() => ({ w: (window.__HOME_WALKERS || []).slice(), feet: (window.__HOME_FEED_DRAWN() || {}).feet || [], folk: ((typeof VAR !== 'undefined' && VAR.folk) || []).map(p => p.look) }));
    const a = await look(); await P.waitForTimeout(1300); const b = await look();
    const walk2 = (A, B) => A.w.length >= 2 && B.w.length === A.w.length && A.w.every((w, i) => Math.hypot(w.x - B.w[i].x, w.y - B.w[i].y) >= 1 || !w.walking || !B.w[i].walking)   /* walking at both reads, he moved; one who reached his stop between them did not have to */ && A.w.some((w, i) => Math.hypot(w.x - B.w[i].x, w.y - B.w[i].y) >= 2)
      && B.w.every(w => onWalk(w, L) <= 2) && B.w.every(w => A.folk.indexOf(w.look) < 0);
    ok('D2 his people walk: ' + b.w.map(w => w.look + ' ' + w.x + ',' + w.y + ' h ' + w.h + ' ' + w.face + (w.walking ? '' : ' (at his stop)')).join('; ') + '; on their walks (' + b.w.map(w => onWalk(w, L).toFixed(1)).join(', ') + '), none of the people who stand',
       walk2(a, b), JSON.stringify([a.w, b.w]));
    const still = (A, B) => A.feet.every(f => { const g = B.feet.filter(q => q.name === f.name)[0]; return !g || (g.x === f.x && g.y === f.y); });
    ok('D3 who stands there stands still (' + a.feet.map(f => f.name).join(', ') + ')', a.feet.length >= 1 && still(a, b), JSON.stringify([a.feet, b.feet]));
    await fr.evaluate(() => { window.__HOME_WALKERS_OFF = 1; }); await P.waitForTimeout(800); const c = await look(); await P.waitForTimeout(1300); const e = await look();
    await fr.evaluate(() => { window.__HOME_WALKERS_OFF = 0; });
    ok('P2 planted: the walkers switched off read red on D2 (' + c.w.length + ' walkers)', !walk2(c, e));
    await P.screenshot({ path: path.join(require('os').tmpdir(), 'hb6_sharp_' + prof + '.png') });
    await d.close();
  }
  done();
})().catch(e => { console.error(e); process.exit(1); });
