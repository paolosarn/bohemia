#!/usr/bin/env node
/* THE WAITS STAND TOO, the picture for its VOTE card (WORLD 21, 12/4/26; slices/bohemia_gate_stand.js).
   The demo on a phone held upright, a new crew, the valley K7QM9X, no fog, the 1x pace, the map's near zoom with the camera on him.
   Each kind's job is taken at the Volunteers' gate and put on the leg that waits; he is set down at its place and arrives; the wait is
   paused on the pad about halfway (the pause holds it) and filmed off the game's own camera. Six panels: the tracks, the torch, the
   kill, the convoy, the fire, the dark.
   node tools/bohemia_world_twenty_one_the_waits_stand_too_picture.js [--zoom 3.2] [--out records/target/WORLD_TWENTY_ONE_THE_WAITS_STAND_TOO.jpg] [--dir dir] */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { chromium } = require('playwright');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const Z = +arg('--zoom', 3.2), OUT = path.resolve(ROOT, arg('--out', 'records/target/WORLD_TWENTY_ONE_THE_WAITS_STAND_TOO.jpg'));
const DIR = path.resolve(ROOT, arg('--dir', 'records/target/world21_the_waits_stand_too')); fs.mkdirSync(DIR, { recursive: true });
const ONLY = arg('--only', null);
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const CASES = [
  { k: 'stolen', id: 'jb-stolen-seeds', min: 9 * 60, at: 0.6, title: 'GET IT BACK: READ THE TRACKS', says: 'boot prints and a drag mark read out of the dirt toward where they went' },
  { k: 'investigate', id: 'jk-find-out-stew', min: 21 * 60, at: 0.5, title: 'FIND OUT: LOOK', says: 'a torch sweeping the back of the place' },
  { k: 'carcass', id: 'jk-meat-vultures', min: 10 * 60, at: 0.5, title: 'THE MEAT: THE KILL', says: 'the kill on its side where it lies, there from the take' },
  { k: 'ambush', id: 'jk-ambush-cut', min: 10 * 60, at: 0.75, title: 'AMBUSH: THE CUT', says: 'down in the cut while the convoy comes up the road' },
  { k: 'night-watch', id: process.env.WATCH_ID || 'jb-watch-depot', min: 20 * 60, at: 0.5, title: 'WATCH: TILL DAWN', says: 'a low fire through the small hours' },
  { k: 'dark', id: 'jk-bounty-chuy', min: 15 * 60, at: 0.5, dark: true, title: 'BOUNTY: WAIT FOR DARK', says: 'the day going down round him, the ring in the night\'s blue' }
].filter(c => !ONLY || ONLY.split(',').indexOf(c.k) >= 0);
(async () => {
  const d = await drive.open({ profile: 'phone_portrait', fog: false, keepCards: true, engage: true,
    arm: "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = 'newcrew'; localStorage.setItem('bohemia.start', JSON.stringify(s)); localStorage.setItem('bohemia.world.next.v1', 'K7QM9X'); } catch (e) {}" });
  const fr = d.fr, page = d.page, errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await fr.waitForFunction(() => window.BohemiaJobKinds && BohemiaJobKinds.ready() && window.BohemiaGateStand && BohemiaGateStand.data && typeof loopTakeContract === 'function', null, { timeout: 300000 });
  await sleep(3000);
  const waitFor = async (fn, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await fn()) return true; await sleep(150); } return false; };
  /* the tutorial's cards off the glass for the picture (the map's own close) */
  await page.evaluate(() => { document.querySelectorAll('[data-dismiss],.tut-close').forEach(b => { try { b.click(); } catch (e) {} }); }).catch(() => {});
  const shots = [];
  for (const C of CASES) {
    const J = await fr.evaluate(([C, Z]) => {
      try { loopClose(); } catch (e) {} travelStop(); try { if (BohemiaRoadEvents.up()) BohemiaRoadEvents.close(false); } catch (e) {} try { travelSpeedSet(1); } catch (e) {}
      LOOP.held.length = 0; LOOP.fighting = null; HUNT = null; HUNT_FLEE = null; try { CITY_CONTACT_POSTED = false; } catch (e) {} RETREAT_QUIET.till = retreatNow() + 4 * 1440;
      const b = ctBases().Volunteers, g0 = townDoor(b.x, b.y); city.x = g0[0]; city.y = g0[1];
      DAY.min = C.min; daySync();
      if (!loopTakeContract({ id: C.id, title: C.title, pay: 30, skulls: 1 })) return { err: 'not taken' };
      const j = LOOP.held.filter(h => h.id === C.id)[0]; const li = j.legs.findIndex(L => C.dark ? L.dark : L.wait > 0);
      for (let i = 0; i < li; i++) { j.legs[i].done = true; if (j.legs[i].fight) j.legs[i].fight.left = 0; }
      j.li = li; const L = j.legs[li]; j.target = { x: L.x, y: L.y }; DAY.min = C.min; daySync();
      travelStop(); city.x = L.x; city.y = L.y; setZoomAt(Z); try { camHold(); } catch (e) {} try { render(); } catch (e) {}
      return { name: L.name, at: [L.x, L.y] };
    }, [C, Z]);
    if (J.err) { console.log(C.k + ': ' + J.err); continue; }
    await sleep(1800);   /* the close tiles land */
    await fr.evaluate(([x, y]) => { try { camHold(); } catch (e) {} BohemiaJobKinds.arrived(x, y); }, J.at);
    const okHalf = await waitFor(() => fr.evaluate((w) => { const s = BohemiaGateStand.state(); return !!s && s.stood >= s.total * w; }, C.at), 40000);
    await fr.evaluate(() => { try { travelSpeedSet(0); } catch (e) {} try { camHold(); } catch (e) {} render(); });
    await sleep(1400);
    const st = await fr.evaluate(() => ({ s: BohemiaGateStand.state(), drew: BohemiaGateStand.drew, clock: Math.floor(T.min / 60 % 24) + ':' + String(Math.floor(T.min % 60)).padStart(2, '0') }));
    if (!okHalf || !st.s || !st.drew) { console.log(C.k + ': no stand to film ' + JSON.stringify(st).slice(0, 200)); await fr.evaluate(() => { try { travelSpeedSet(1); } catch (e) {} }); continue; }
    const fb = await (await fr.frameElement()).boundingBox(), iw = await fr.evaluate(() => innerWidth), vw = page.viewportSize().width;
    const f = path.join(DIR, 'wait_' + C.k + '.png'); await page.screenshot({ path: f });
    const cr = await fr.evaluate(() => { const r = g.canvas.getBoundingClientRect(); return { l: r.left, t: r.top, s: r.width / CVW }; });
    const k = fb.width / (iw || fb.width); st.cx = (fb.x + (cr.l + st.drew.sx * cr.s) * k) / vw; st.cy = (fb.y + (cr.t + (st.drew.fy + 6) * cr.s) * k) / vw;   /* the ground in front of his crew is the middle of the panel */
    shots.push({ C, f, st, J }); console.log(C.k + ' ' + JSON.stringify({ s: st.s && { stood: st.s.stood, total: st.s.total }, drew: st.drew, clock: st.clock }).slice(0, 400));
    await fr.evaluate(() => { try { travelSpeedSet(1); } catch (e) {} });
    await waitFor(() => fr.evaluate(() => !BohemiaGateStand.state()), 30000);
    for (let n = 0; n < 3 && await page.evaluate(() => !!window.CITYFIGHT); n++) {   /* a fight after the watch or the ambush: won on the spot, for the next panel */
      const h = await page.$('#fightFrame'), ff = h ? await h.contentFrame() : null;
      if (ff) await ff.waitForFunction(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!FIGHT.S.board, null, { timeout: 60000 }).catch(() => null);
      if (ff) await ff.evaluate(() => { FIGHT.S.units.forEach(u => { if (u.side === 'them') u.dead = true; }); FIGHT.S.over = true; FIGHT.S.result = 'won'; showOver('won'); }).catch(() => null);
      await waitFor(() => page.evaluate(() => !!(window.SPOILS && SPOILS.frame) || !window.CITYFIGHT), 15000);
      const sh = await page.$('#spoilsdoor iframe'), sf = sh ? await sh.contentFrame() : null;
      if (sf) { await sleep(2500); await sf.evaluate(() => { const e = document.getElementById('leave'); if (e) e.click(); }).catch(() => null); }
      await waitFor(() => page.evaluate(() => !window.CITYFIGHT), 20000); await sleep(1200);
    }
    if (C.k === 'investigate') { await sleep(1200); await fr.evaluate(() => { const b = document.querySelector('#roadcard button[data-road]'); if (b) b.click(); }); await sleep(800); }
  }
  if (errs.length) console.log('page errors: ' + errs.join(' | '));
  await d.close();
  if (!shots.length) process.exit(1);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 900 }, deviceScaleFactor: 1 });
  const cells = [], IMW = 760;   /* the phone's glass at about two thirds: his crew and what stands round them */
  for (const s of shots) { const src = 'data:image/png;base64,' + fs.readFileSync(s.f).toString('base64');
    cells.push('<figure><div class="c"><img style="left:' + Math.round(186 - s.st.cx * IMW) + 'px;top:' + Math.round(170 - s.st.cy * IMW) + 'px" src="' + src + '"></div><figcaption><b>' + s.C.title + '</b><br>' + s.C.says + '<br><i>' + Math.round(s.st.s.stood) + ' of ' + Math.round(s.st.s.total) + ' min stood, ' + s.st.clock + '</i></figcaption></figure>'); }
  await p.setContent('<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#16130f;color:#e8dcc4;font:14px ui-monospace,Menlo,monospace;padding:18px;width:1200px;box-sizing:border-box}' +
    'h1{font-size:26px;color:#f0e2c2;letter-spacing:2px;margin:0 0 4px}p{margin:0 0 14px;color:#bfae8e}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}figure{margin:0}' +
    '.c{height:340px;overflow:hidden;border:2px solid #3a2f22;position:relative}.c img{position:absolute;width:' + IMW + 'px}figcaption{margin-top:8px;color:#e8dcc4;line-height:1.35}figcaption b{color:#f0b44c;letter-spacing:1px}figcaption i{color:#9d8f74}</style>' +
    '<h1>THE WAITS STAND TOO</h1><p>Every job that makes him wait now stands it on the map, from the game\'s own camera, paused halfway: the time stood fills the ring at his feet.</p><div class="grid">' + cells.join('') + '</div>');
  await p.waitForTimeout(300); const h = await p.evaluate(() => document.body.scrollHeight); await p.setViewportSize({ width: 1200, height: h });
  await p.screenshot({ path: OUT, type: 'jpeg', quality: 74, fullPage: true }); console.log('wrote ' + path.relative(ROOT, OUT) + ' (' + Math.round(fs.statSync(OUT).size / 1024) + ' KB)');
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
