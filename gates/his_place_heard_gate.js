#!/usr/bin/env node
/* ==========================================================================
   HIS PLACE, HEARD THROUGH ITS ONE CAMERA  (SOUNDS THREE 11/28/26; VAMILY rule 496, ask row 720)

   PAOLO 11/28 (rule 496(a)): 'one intimate security camera perspective'. ASK ROW 720: his place's footage plays the hum of the 11/3
   camera page he said yes to (crashbox/feed_b.mp3, THE NIGHT CAMERA). MEASURED BEFORE: under the camera his place played the town's
   desert bed, the same as every settlement, and nothing he stood on a plot made a sound.
   The sounds: tools/bohemia_his_place_heard.py -> slices/vote/his_place_heard/. The player: engine/bohemia_settlement_heard.js (home()),
   told by the screen's homeFeedSync (slices/BOHEMIA_SETTLEMENT_SCREEN.html homeFeedHeard()).

   DATA
     D1  EVERY THING HE CAN STAND HAS ITS SOUND: every build, place and prize id in the screen's HF_PIECE, and a plot still going up,
         is a file in the manifest, and the engine's list is the same list (no id the screen can stand is silent)
     D2  every file is the one measured (md5), from CC0 recordings only
     D3  THE CAMERA'S MIC: every file sits inside the capsule's band: under 200 Hz and over 7 kHz at least 24 dB under the whole
         (PLANTED: the town's own bed, no camera between, reads red)
     D4  THE SAME FELT LEVEL: each camera bed within 1 dB rms of the town's bed of its hour (the same AMBIENCE bus and slider)
     D5  ON THE BEAT: the night bed's ballast ticks sit on keys 4 and 9 of every 120 BPM bar, and its loop steps 24 s (twelve bars)
   ON THE DEMO (a phone upright), a fresh place planted, EVERYTHING BY A REAL TAP:
     H1  AT HIS PLACE THE CAMERA'S BED: the bed is the camera's (cam_day), not the town's; the screen told the sound what stands
     H2  WHAT HE BUILDS IS HEARD: the wall on a front plot, the tank and the garden on middle plots (rule 497's starting basics, bought by
         real taps) are heard as plots going up
         (a saw and a hammer) the night they are bought, and as themselves the next morning
     H3  NEARER IS LOUDER: the front plot's level over the middle plot's is the camera's real metres (inverse square from the manifest)
     H4  ONE AT A TIME, ON THE BEAT: over 30 s the things play one after another, never two at once, never the same plot twice in a row,
         each booked on the shell's beat; every file loads
     H5  A TAP ANSWERS: a real tap on the tank's plot plays the tank up close, through the effects
     H6  AT NIGHT the people's work stops: the camera's night bed, and the garden (a man watering) is never heard
     H7  HIDDEN IS SILENT: the map hides the frame, the things stop (no timer left) and the bed stops
     H8  PLANTED: with the shell's beat out of reach a thing simply starts (no beat booked), and the gate reads it
   Run: node gates/his_place_heard_gate.js [--data]
   ========================================================================== */
'use strict';
const DESK = require(require('path').join(__dirname, '../tools/bohemia_home_desk.js'));   /* YOUR PLACE ONE (rule 645(b)): a picture picked, then put up */
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const { spawnSync } = require('child_process');
const ROOT = path.dirname(__dirname);
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined && !g ? '  [' + String(x).slice(0, 700) + ']' : '')); };
const done = () => { console.log('HIS PLACE HEARD: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };

/* ---------------- DATA ---------------- */
const DIR = path.join(ROOT, 'slices/vote/his_place_heard');
const MAN = JSON.parse(fs.readFileSync(path.join(DIR, 'manifest.json'), 'utf8'));
const SCREEN = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_SETTLEMENT_SCREEN.html'), 'utf8');
const ENGINE = fs.readFileSync(path.join(ROOT, 'engine/bohemia_settlement_heard.js'), 'utf8');
console.log('DATA');
/* the screen's own list, read whole: its lines may carry comments (BOSSES 11/29 added THE SOIL's field with one) */
const pieceSrc = (() => { const i = SCREEN.indexOf('var HF_PIECE = {'); if (i < 0) return ''; return SCREEN.slice(i, SCREEN.indexOf('};', i) + 2).replace(/\/\*[\s\S]*?\*\//g, ''); })();
const pm = pieceSrc.match(/build: \{([^}]*)\},\s*place: \{([^}]*)\},\s*prize: \{([^}]*)\}/);
const keys = s => (s || '').split(',').map(x => x.split(':')[0].trim()).filter(Boolean);
const STAND = pm ? keys(pm[1]).concat(keys(pm[2]), keys(pm[3])) : [];
const em = ENGINE.match(/var HOME_IDS = \[([^\]]*)\]/), EIDS = em ? em[1].split(',').map(x => x.trim().replace(/'/g, '')) : [];
const silent = STAND.concat(['building']).filter(id => !MAN.things[id]);
ok('D1 EVERY THING HE CAN STAND HAS ITS SOUND: ' + STAND.length + ' the screen can stand (' + STAND.join(', ') + ') and a plot going up; silent: ' + (silent.join(', ') || 'none'),
   STAND.length >= 15 && !silent.length, JSON.stringify({ STAND, things: Object.keys(MAN.things) }));
ok('D1 the engine plays the same list (' + EIDS.length + ' ids)', EIDS.length === STAND.length && STAND.every(id => EIDS.indexOf(id) >= 0), JSON.stringify(EIDS));
const files = [].concat(...['beds', 'things', 'far'].map(g => Object.entries(MAN[g]).map(([k, e]) => Object.assign({ k, g }, e))));
const bad2 = files.filter(e => { const p = path.join(ROOT, e.file); return !fs.existsSync(p) || crypto.createHash('md5').update(fs.readFileSync(p)).digest('hex') !== e.md5; });
const nonCC0 = Object.entries(MAN.sources).filter(([, d]) => d.licence !== 'CC0').map(([s]) => s);
ok('D2 ' + files.length + ' files, each the one measured; ' + Object.keys(MAN.sources).length + ' recordings, all CC0', !bad2.length && !nonCC0.length && files.length >= 22, JSON.stringify({ bad2: bad2.map(e => e.k), nonCC0 }));
function rms(f, af) {
  const r = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', f, '-af', (af ? af + ',' : '') + 'astats', '-f', 'null', '-'], { encoding: 'utf8' });
  const m = [...String(r.stderr).matchAll(/RMS level dB:\s*(-?[\d.]+|-inf)/g)].pop(); return m ? (m[1] === '-inf' ? -200 : +m[1]) : null;
}
/* the measuring filters are 48 dB an octave (four two-pole stages), so a sound that lives at 300 Hz does not leak into 'under 200' */
const LO = Array(4).fill('lowpass=f=200:poles=2').join(','), HI = Array(4).fill('highpass=f=7000:poles=2').join(',');
const bandOf = p => { const all = rms(p); return { lo: +(rms(p, LO) - all).toFixed(1), hi: +(rms(p, HI) - all).toFixed(1) }; };
const band = files.map(e => Object.assign({ k: e.k }, bandOf(path.join(ROOT, e.file))));
const out3 = band.filter(b => b.lo > -24 || b.hi > -24);
ok('D3 THE CAMERA\'S MIC: every file inside its band: under 200 Hz at worst ' + Math.max(...band.map(b => b.lo)) + ' dB and over 7 kHz at worst ' + Math.max(...band.map(b => b.hi)) + ' dB under the whole (24 asked)', !out3.length, JSON.stringify(out3));
const town3 = bandOf(path.join(ROOT, 'slices/vote/settlement_heard/bed_day.mp3'));
ok('D3 planted: the town\'s own bed (no camera between) reads red on the leg above (' + JSON.stringify(town3) + ')', town3.lo > -24 || town3.hi > -24, JSON.stringify(town3));
const townRms = b => rms(path.join(ROOT, 'slices/vote/settlement_heard', b + '.mp3'));
const d4 = [['cam_day', 'bed_day'], ['cam_night', 'bed_night']].map(([c, t]) => ({ c, t, cam: rms(path.join(ROOT, MAN.beds[c].file)), town: townRms(t) }));
ok('D4 THE SAME FELT LEVEL: ' + d4.map(x => x.c + ' ' + x.cam + ' vs the town\'s ' + x.town + ' dB').join('; '), d4.every(x => Math.abs(x.cam - x.town) <= 1.0), JSON.stringify(d4));
const tk = MAN.beds.cam_night.ballast_ticks_s || [], offs = tk.map(t => +(((t % 2) + 2) % 2).toFixed(3));
ok('D5 ON THE BEAT: ' + tk.length + ' ballast ticks, every one on key 4 or 9 of a 2 s bar (' + [...new Set(offs)].join(', ') + ' s into the bar); the loop steps ' + MAN.loop_step_seconds + ' s',
   tk.length >= 24 && offs.every(o => Math.abs(o - 4 / 6) < 0.002 || Math.abs(o - 1.5) < 0.002) && MAN.loop_step_seconds % 2 === 0 && MAN.bpm === 120, JSON.stringify(offs));
if (process.argv.includes('--data')) done();

/* ---------------- ON THE DEMO ---------------- */
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { throughTheTitle } = require(path.join(ROOT, 'tools/bohemia_through_the_title.js'));
(async () => {
  console.log('ON THE DEMO, phone_portrait');
  const d = await drive.open({ profile: 'phone_portrait', keepCards: true, beforeTap: async (pg) => {
    for (let i = 0; i < 120; i++) { if (await pg.evaluate(() => !!window.__LOAD_READY && !!document.getElementById('title')).catch(() => false)) break; await pg.waitForTimeout(250); }
    await pg.waitForTimeout(1500); await throughTheTitle(pg); await pg.waitForTimeout(1800); } });
  const P = d.page, F = d.fr;
  try {
    for (let i = 0; i < 40; i++) { if (await F.evaluate(() => !!(window.BohemiaHome && BohemiaHome.data())).catch(() => false)) break; await P.waitForTimeout(250); }
    const openHis = async () => {
      await F.evaluate(() => { try { loopClose(); } catch (e) {} const bs = ctBases(), n = BohemiaBetween.mine(), t = { name: n, x: bs[n].x, y: bs[n].y, tier: mapTierOf(n) }; city.x = t.x; city.y = t.y; loopOpenTown(t); });
      let fr = null; for (let i = 0; i < 80 && !fr; i++) { await P.waitForTimeout(400); for (const x of P.frames()) if (/SETTLEMENT/.test(x.url()) && await x.evaluate(() => { try { return BohemiaSettlement.ready() && !!(window.__HOME_FEED && window.__HOME_FEED.on) && !!window.__HOME_PLOTS_DRAWN(); } catch (e) { return false; } }).catch(() => false)) { fr = x; break; } }
      if (fr) { for (let i = 0; i < 40; i++) { if (await fr.evaluate(() => { const a = document.getElementById('arrive'); return !(a && a.classList.contains('on')); }).catch(() => false)) break; await P.waitForTimeout(250); } await P.waitForTimeout(2500); }
      return fr; };
    await F.evaluate(() => { try { loopClose(); } catch (e) {} DAY.day = 2; const x0 = city.x, y0 = city.y; let at = null;
      for (let r = 2; r < 30 && !at; r++) for (let dy = -r; dy <= r && !at; dy++) for (let dx = -r; dx <= r; dx++) { const x = x0 + dx, y = y0 + dy; if (!cityWalkable(x, y)) continue; const ch = BohemiaHomeMap.choose(x, y); if (ch && ch.g && ch.g.ok) { at = [ch.x, ch.y]; break; } }
      BohemiaHomeMap.plantAt(at[0], at[1]); const w = wagonGet() || {}; w.tape = Math.max(w.tape | 0, 30); wagonPut(w); });
    let fr = await openHis();
    if (!fr) { ok('his place opened on the demo', false); return; }
    let fb = await (await fr.frameElement()).boundingBox();
    const plot = n => fr.evaluate(n => window.__HOME_PLOT_AT(n), n);
    const closeS = async () => { const c = await fr.evaluate(() => { const x = document.getElementById('close'); if (!x || !document.getElementById('sheet').classList.contains('on')) return null; const r = x.getBoundingClientRect(); return r.width > 1 ? [r.left + r.width / 2, r.top + r.height / 2] : null; }); if (c) { await P.touchscreen.tap(fb.x + c[0], fb.y + c[1]); await P.waitForTimeout(800); } };
    const tapPlot = async n => { const p = await plot(n); if (!p) return null; await P.touchscreen.tap(fb.x + p.x, fb.y + p.y); await P.waitForTimeout(1400); return p; };
    const row = q => fr.evaluate(q => { const e = document.querySelector(q); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, dis: !!e.disabled }; }, q);
    const HS = () => fr.evaluate(() => window.BohemiaHeard ? BohemiaHeard.homeState() : null);
    const vis = async n => { const p = await plot(n); return p && await fr.evaluate(p => { const e = document.elementFromPoint(p.x, p.y); return !!e && e.id === 'hfeed'; }, p) ? n : null; };
    /* the first real tap unlocks the sound (a phone plays nothing before one): a tap on the footage's empty sky corner, then shut what opened */
    await P.touchscreen.tap(fb.x + 12, fb.y + 60); await P.waitForTimeout(900); await closeS();
    const h0 = await HS(), s0 = await fr.evaluate(() => BohemiaHeard.state());
    ok('H1 AT HIS PLACE THE CAMERA\'S BED: the bed is ' + (s0 && s0.bed) + ', the sound knows his place is on the footage (' + JSON.stringify(h0 && { on: h0.on, cam: h0.cam }) + ')',
       !!h0 && h0.on && h0.cam === 1 && /his_place_heard\/cam_(day|night)$/.test(s0.bed || ''), JSON.stringify({ h0, s0 }));
    /* buy by real taps (rule 497: four basics open at the start; the front row takes the wall, the middle the tank and the garden) */
    let front = null; for (const n of [2, 3, 1, 4]) { if (await vis(n)) { front = n; break; } }
    const mids = []; for (const n of [6, 7, 5, 8]) { if (await vis(n)) mids.push(n); } const mid = mids[0] || null, mid2 = mids[1] || null;
    if (front) { await tapPlot(front); const yd = await row('#sbody .act[data-build="wall"]'); if (yd && !yd.dis) await DESK.buy(P, fr, '#sbody .act[data-build="wall"]'); await closeS(); }
    if (mid) { await tapPlot(mid); const t = await row('#sbody .act[data-build="tank"]'); if (t && !t.dis) await DESK.buy(P, fr, '#sbody .act[data-build="tank"]'); await closeS(); }
    if (mid2) { await tapPlot(mid2); const t = await row('#sbody .act[data-build="garden"]'); if (t && !t.dis) await DESK.buy(P, fr, '#sbody .act[data-build="garden"]'); await closeS(); }
    await P.waitForTimeout(900);
    const h2a = await HS();
    ok('H2 WHAT HE BUILDS IS HEARD, going up: the wall on front plot ' + front + ', the tank on ' + mid + ' and the garden on ' + mid2 + ' are ' + JSON.stringify(h2a && h2a.lots),
       !!h2a && front && mid && mid2 && h2a.lots[front] === 'building' && h2a.lots[mid] === 'building' && h2a.lots[mid2] === 'building', JSON.stringify(h2a));
    await F.evaluate(() => { const bk = lotBookFor(BohemiaBetween.mine()); for (const k in bk.lots) bk.lots[k].done = true; DAY.day = DAY.day + 1; try { lotWake(); } catch (e) {} try { BohemiaHomeMap.morning(); } catch (e) {} });
    fr = await openHis(); fb = fr ? await (await fr.frameElement()).boundingBox() : fb;
    if (!fr) { ok('his place opened again the next morning', false); return; }
    await P.touchscreen.tap(fb.x + 12, fb.y + 60); await P.waitForTimeout(900); await closeS();
    const h2 = await HS();
    ok('H2 the next morning they are themselves: ' + JSON.stringify(h2 && h2.lots), !!h2 && h2.lots[front] === 'wall' && h2.lots[mid] === 'tank' && h2.lots[mid2] === 'garden', JSON.stringify(h2));
    /* H3 nearer is louder, by the camera's metres */
    const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/home_settlement/manifest.json'), 'utf8')), C = M.cams['1'];
    const dist = n => { const L = M.lots.find(l => +l.n === +n), b = L.box_m; return Math.hypot((b[0] + b[2]) / 2 - C.loc[0], (b[1] + b[3]) / 2 - C.loc[1], (L.z || 0) + 1 - C.loc[2]); };
    const want3 = 20 * Math.log10(dist(mid) / dist(front)), got3 = h2 ? h2.db[front] - h2.db[mid] : NaN;
    ok('H3 NEARER IS LOUDER: front plot ' + front + ' is ' + got3.toFixed(2) + ' dB over middle plot ' + mid + ' (the camera\'s metres: ' + dist(front).toFixed(1) + ' m and ' + dist(mid).toFixed(1) + ' m, ' + want3.toFixed(2) + ' dB)',
       Math.abs(got3 - want3) < 0.05 && got3 > 0, JSON.stringify(h2 && h2.db));
    /* H4 one at a time, on the beat, over 30 s */
    const t0 = await fr.evaluate(() => BohemiaHeard.homeState().played.length);
    await P.waitForTimeout(30000);
    const h4 = await HS(), lg = await fr.evaluate(() => (window.__heardLog || []).slice());
    const pl = h4.played.slice(t0), mine = lg.filter(e => /his_place_heard\/(?!cam_)/.test(e.id || '') && e.bus === 'amb');
    const errs = lg.filter(e => e.err && /his_place_heard/.test(e.id || ''));
    let overlap = 0, twice = 0, beat = 0; for (let i = 0; i < mine.length; i++) { if (mine[i].at != null) beat++; if (i && mine[i - 1].at != null && mine[i].at != null && mine[i].at < mine[i - 1].at + (mine[i - 1].dur || 0)) overlap++; }
    for (let i = 1; i < pl.length; i++) if (pl[i].n === pl[i - 1].n) twice++;
    ok('H4 ONE AT A TIME, ON THE BEAT: ' + pl.length + ' things in 30 s (' + pl.map(p => p.id + '@' + p.n).join(', ') + '), ' + overlap + ' over another, ' + twice + ' the same plot twice running, ' + beat + ' of ' + mine.length + ' booked on the beat, ' + errs.length + ' files that did not load',
       pl.length >= 3 && !overlap && !twice && mine.length >= 3 && beat === mine.length && !errs.length && pl.every(p => ['wall', 'tank', 'garden'].indexOf(p.id) >= 0), JSON.stringify({ pl, mine, errs }));
    /* H5 a tap answers */
    const n5 = lg.length; await tapPlot(mid); const lg5 = await fr.evaluate(() => (window.__heardLog || []).slice()); await closeS();
    const tap5 = lg5.slice(n5).filter(e => /his_place_heard\/tank$/.test(e.id || '') && e.bus === 'fx');
    ok('H5 A TAP ANSWERS: a real tap on the tank\'s plot played ' + JSON.stringify(lg5.slice(n5).map(e => e.id + ' ' + e.bus)), tap5.length === 1, JSON.stringify(lg5.slice(n5)));
    /* H6 at night */
    await fr.evaluate(() => { BohemiaHeard.night(true); }); await P.waitForTimeout(16000);
    const h6 = await HS(), pl6 = h6.played.filter(p => p.night);
    ok('H6 AT NIGHT the bed is ' + h6.bed + ' and the people\'s work stops: ' + pl6.length + ' heard (' + pl6.map(p => p.id).join(', ') + '), the garden never',
       /cam_night$/.test(h6.bed || '') && pl6.length >= 1 && pl6.every(p => p.id !== 'garden'), JSON.stringify(h6));
    await fr.evaluate(() => { BohemiaHeard.night(false); });
    /* H8 planted: the shell's beat out of reach */
    const n8 = (await fr.evaluate(() => (window.__heardLog || []).length));
    await fr.evaluate(() => { window.__BEAT_WAS = window.top.BOHEMIA_BEAT; window.top.BOHEMIA_BEAT = null; window.BOHEMIA_BEAT = null; });
    await P.waitForTimeout(14000);
    const lg8 = (await fr.evaluate(() => (window.__heardLog || []).slice())).slice(n8).filter(e => /his_place_heard\/(?!cam_)/.test(e.id || '') && e.bus === 'amb');
    await fr.evaluate(() => { window.top.BOHEMIA_BEAT = window.__BEAT_WAS; });
    ok('H8 planted: with the beat out of reach ' + lg8.length + ' things simply started (no beat booked), and H4\'s leg reads that red', lg8.length >= 1 && lg8.every(e => e.at == null), JSON.stringify(lg8));
    /* H7 hidden is silent */
    await F.evaluate(() => { const f = [...document.querySelectorAll('iframe')].find(x => /SETTLEMENT/.test(x.src || x.getAttribute('data-src') || '')); if (f) f.style.display = 'none'; });
    await P.waitForTimeout(1200);
    const h7 = await HS(), s7 = await fr.evaluate(() => BohemiaHeard.state());
    ok('H7 HIDDEN IS SILENT: the frame hidden, no thing waiting (' + h7.waiting + '), the bed ' + s7.bed + ', the hush ' + (s7.live && s7.live.hush), !h7.waiting && !s7.bed && s7.live && s7.live.hush === 0, JSON.stringify({ h7, s7 }));
  } catch (e) { ok('the walk ran', false, e && e.stack); }
  finally { await d.close(); done(); }
})();
