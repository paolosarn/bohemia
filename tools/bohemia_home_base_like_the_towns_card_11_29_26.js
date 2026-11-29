#!/usr/bin/env node
/* HOME BASE 6, 11/29/26: HIS PLACE, LAID OUT LIKE THE TOWNS: its VOTE card (VAMILY rule 498, ask row 802: 'my custom sideways
   settlements still suck, you have to learn how you did the other regular settlements'). The demo on its side, every finger a real tap:
   first a regular town (the nearest), its picture across the glass and its hall's sheet with the picture above it; then his place, the
   one camera across the glass the same way, and a tap on a plot: BUILD along the bottom, the footage above it with the plot he tapped.
   Real time. The clip is made by the same composer as the flow's cards (tools/bohemia_home_base_your_place_is_easy_card_11_27_26.py).
   Writes records/target/home_base/his_place_like_the_towns.mp4 and records/target/vote_first/home-base-like-the-towns-11-29.webp.
   Run: node tools/bohemia_home_base_like_the_towns_card_11_29_26.js */
'use strict';
const path = require('path'), fs = require('fs'), { spawnSync } = require('child_process');
const ROOT = path.dirname(__dirname), OUT = path.join(ROOT, 'records/target/home_base'), FR = path.join(require('os').tmpdir(), 'hb6-towns-frames');
fs.mkdirSync(FR, { recursive: true });
const wait = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const { throughTheTitle } = require(path.join(ROOT, 'tools/bohemia_through_the_title.js'));
  const prof = 'phone_landscape', films = [];
  const d = await drive.open({ profile: prof, keepCards: true, beforeTap: async (pg) => {
    for (let i = 0; i < 120; i++) { if (await pg.evaluate(() => !!window.__LOAD_READY && !!document.getElementById('title')).catch(() => false)) break; await pg.waitForTimeout(250); }
    await pg.waitForTimeout(1500); await throughTheTitle(pg); await pg.waitForTimeout(1800); } });
  const P = d.page, F = d.fr;
  for (let i = 0; i < 60; i++) { if (await F.evaluate(() => !!(window.BohemiaHome && BohemiaHome.data() && window.BohemiaHomeMap)).catch(() => false)) break; await P.waitForTimeout(250); }
  const settle = async (home) => { let fr = null; for (let i = 0; i < 80 && !fr; i++) { await P.waitForTimeout(400); for (const x of P.frames()) if (/SETTLEMENT/.test(x.url()) && await x.evaluate(h => { try { return BohemiaSettlement.ready() && (!h || (!!(window.__HOME_FEED && window.__HOME_FEED.on) && !!window.__HOME_PLOTS_DRAWN())); } catch (e) { return false; } }, home).catch(() => false)) { fr = x; break; } }
    if (fr) { for (let i = 0; i < 40; i++) { if (await fr.evaluate(() => { const a = document.getElementById('arrive'); return !(a && a.classList.contains('on')); }).catch(() => false)) break; await P.waitForTimeout(250); } await P.waitForTimeout(1500); } return fr; };
  const film = (name, cap) => { const dir = path.join(FR, name); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
    const o = { frames: [], taps: [], t0: Date.now(), on: true, cap }; let n = 0;
    o.run = (async () => { while (o.on) { const f = path.join(dir, String(n++).padStart(4, '0') + '.jpg'); try { await P.screenshot({ path: f, type: 'jpeg', quality: 85, scale: 'css' }); o.frames.push({ f, t: Date.now() - o.t0, cap: o.cap }); } catch (e) {} await wait(40); } })();
    o.stop = async () => { o.on = false; await o.run; fs.writeFileSync(path.join(dir, 'film.json'), JSON.stringify({ prof, frames: o.frames, taps: o.taps }, null, 1)); films.push(path.join(dir, 'film.json')); };
    o.tap = async (x, y) => { o.taps.push({ t: Date.now() - o.t0, x, y }); await P.touchscreen.tap(x, y); }; return o; };
  /* a regular town */
  const tn = await F.evaluate(() => { try { loopClose(); } catch (e) {} const bs = ctBases(); let best = null; Object.keys(bs).forEach(n => { const q = Math.hypot(bs[n].x - city.x, bs[n].y - city.y); if (!best || q < best.q) best = { n, q }; }); const n = best.n, t = { name: n, x: bs[n].x, y: bs[n].y, tier: mapTierOf(n) }; city.x = t.x; city.y = t.y; loopOpenTown(t); return n; });
  let fr = await settle(false);
  if (fr) { const fb = await (await fr.frameElement()).boundingBox(); const A = film('town', 'A TOWN: ' + String(tn).toUpperCase()); await wait(2500);
    const w = await fr.evaluate(() => { const x = BohemiaSettlement.where('hall'); return x ? [x.x, x.y] : null; }); if (w) await A.tap(fb.x + w[0], fb.y + w[1]); await wait(3500);
    const c = await fr.evaluate(() => { const x = document.getElementById('close'); const r = x && x.getBoundingClientRect(); return r && r.width ? [r.left + r.width / 2, r.top + r.height / 2] : null; }); if (c) await A.tap(fb.x + c[0], fb.y + c[1]); await wait(1200); await A.stop(); }
  /* his place */
  await F.evaluate(() => { try { loopClose(); } catch (e) {} DAY.day = 2; const x0 = city.x, y0 = city.y; let at = null;
    for (let r = 2; r < 30 && !at; r++) for (let dy = -r; dy <= r && !at; dy++) for (let dx = -r; dx <= r; dx++) { const x = x0 + dx, y = y0 + dy; if (!cityWalkable(x, y)) continue; const ch = BohemiaHomeMap.choose(x, y); if (ch && ch.g && ch.g.ok) { at = [ch.x, ch.y]; break; } }
    BohemiaHomeMap.plantAt(at[0], at[1]); const w = wagonGet() || {}; w.tape = 30; wagonPut(w); BohemiaHomeMap.placeBuild('garden'); DAY.day = 3; BohemiaHomeMap.goIn(); });
  fr = await settle(true);
  if (fr) { const fb = await (await fr.frameElement()).boundingBox(); const B = film('home', 'YOUR PLACE'); await wait(3500);
    const p = await fr.evaluate(() => { for (const n of [6, 7, 5]) { const q = window.__HOME_PLOT_AT(n); if (q) { const e = document.elementFromPoint(q.x, q.y); if (e && e.id === 'hfeed') return q; } } return null; });
    if (p) await B.tap(fb.x + p.x, fb.y + p.y); await wait(4500); await B.stop(); }
  await d.close();
  const py = fs.readFileSync(path.join(ROOT, 'tools/bohemia_home_base_your_place_is_easy_card_11_27_26.py'), 'utf8');
  const r = spawnSync('python3', ['-c', py, JSON.stringify({ films, out: path.join(OUT, 'his_place_like_the_towns.mp4'),
    first: path.join(ROOT, 'records/target/vote_first/home-base-like-the-towns-11-29.webp'), tmp: FR, title: 'A TOWN, THEN YOUR PLACE', speed: 1, poster_at: 6000 })], { encoding: 'utf8' });
  console.log(films.length, 'films', r.stdout.trim(), r.stderr.trim().slice(-800));
  process.exit(r.status || 0);
})().catch(e => { console.error(e); process.exit(1); });
