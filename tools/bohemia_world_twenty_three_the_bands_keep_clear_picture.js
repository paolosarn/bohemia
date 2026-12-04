#!/usr/bin/env node
/* THE BANDS KEEP CLEAR, the picture for its VOTE card (WORLD 23, 12/4/26; engine/bohemia_parties.js shy; the gate
   gates/the_bands_keep_clear_gate.js runs the same scene). The demo on a phone held upright, no fog, day 20, his company twelve killers of
   level 10 (banks/BOHEMIA_WORLD_TWENTY_TWELVE_KILLERS_L10_12_2_26.json, the crew screen's own keeping). One of the valley's own patrols
   (under his line) is set walking down a stretch of open ground toward him; he stands four blocks up it; the map's own clock runs.
   Two panels from the game's own camera, the same blocks of time: BEFORE (the step count taken out of the table in memory: the old way)
   and NOW. The band's plate is up in both (a tap on it, PARTY_SEL).
   node tools/bohemia_world_twenty_three_the_bands_keep_clear_picture.js [--out file.jpg] [--dir dir] [--blocks 5] */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { chromium } = require('playwright');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const OUT = path.resolve(ROOT, arg('--out', path.join(require('os').tmpdir(), 'the_bands_keep_clear.jpg')));   /* the card's picture is this saved as WebP: records/target/WORLD_TWENTY_THREE_THE_BANDS_KEEP_CLEAR.webp */
const DIR = path.resolve(ROOT, arg('--dir', path.join(require('os').tmpdir(), 'world23_the_bands_keep_clear'))); fs.mkdirSync(DIR, { recursive: true });
const BLOCKS = +arg('--blocks', 5);
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
(async () => {
  const d = await drive.open({ profile: 'phone_portrait', fog: false, keepCards: true, engage: true });
  const fr = d.fr, page = d.page;
  await fr.waitForFunction(() => typeof partyMath === 'function' && window.PARTY_MATH && PARTY_MATH.loaded && typeof partiesAll === 'function' && partiesAll() && partiesAll().length && KEEP_CLEAR.words && window.BohemiaBandStands, null, { timeout: 300000 });
  await fr.evaluate(drive.offTheTown).catch(() => null);
  await sleep(2000);
  const co = JSON.parse(fs.readFileSync(path.join(ROOT, 'banks/BOHEMIA_WORLD_TWENTY_TWELVE_KILLERS_L10_12_2_26.json'), 'utf8'));
  await page.evaluate((co) => { localStorage.setItem('bohemia.company.v1', JSON.stringify(co)); localStorage.removeItem('bohemia.company.line.v1'); localStorage.setItem('bohemia.hired.v1', '[]'); }, co);
  const SET = (o) => fr.evaluate((o) => {
    T.day = 20; DAY.day = 20; DAY.min = 10 * 60; daySync(); window.__COMPANY_STRENGTH = null; HUNT = null; PARTY_CHASE = null; try { travelStop(); } catch (e) {}
    var S = partyV('roaming').stands; if (o.off) { window.__KC_KEEP = S.keeps_clear_steps; delete S.keeps_clear_steps; } else if (window.__KC_KEEP != null) S.keeps_clear_steps = window.__KC_KEEP;
    var ps = partiesAll(), N = om.n;
    if (!window.__KC_ROW) for (var y = 8; y < N - 8 && !window.__KC_ROW; y++) for (var x = 8; x < N - 22 && !window.__KC_ROW; x++) {
      var clear = true; for (var k = -6; k <= 18 && clear; k++) for (var dy = -6; dy <= 6 && clear; dy++) if (townGround(x + k, y + dy)) clear = false;
      if (clear) window.__KC_ROW = [x, y]; }
    if (!window.__KC_ALL) window.__KC_ALL = ps.map(function (q) { return JSON.stringify(q); });
    ps.forEach(function (q, k) { var z = JSON.parse(window.__KC_ALL[k]); Object.keys(q).forEach(function (kk) { delete q[kk]; }); Object.assign(q, z); });
    var R0 = window.__KC_ROW, pm = partyMath('roaming', { x: R0[0] + 4, y: R0[1] }), p = null;
    for (var i = 0; i < ps.length && !p; i++) if (ps[i].agenda === 'patrol' && BohemiaBandStands.weaker(partySizeOf(ps[i]), pm, 'patrol', partyV('roaming'))) p = ps[i];
    ps.forEach(function (q) { if (q !== p) { q.at.x = 0; q.at.y = 0; } });
    p.at.x = R0[0]; p.at.y = R0[1]; p.to = { x: R0[0] + 12, y: R0[1] }; p.arrived = false; delete p.flee; delete p.wary;
    city.x = R0[0] + 4; city.y = R0[1]; KEEP_CLEAR.said = {}; var el = document.getElementById('packline'); if (el) el.textContent = '';
    var trail = [[p.at.x, p.at.y]];
    for (var b = 0; b < o.blocks; b++) { advance(10); trail.push([p.at.x, p.at.y]); }
    PARTY_SEL = p.id; try { CITY_GLIDE.tx = null; } catch (e) {}
    setZoomAt(1.9); try { camHold(); } catch (e) {} render();
    return { id: p.id, men: partySizeOf(p), line: pm.line, trail: trail, going: partyGoing(p), road: el ? el.textContent : '' };
  }, o);
  const shots = [];
  const a = await SET({ off: true, blocks: BLOCKS });
  await sleep(2500); await fr.evaluate(() => render()); await sleep(500);
  let f = path.join(DIR, 'before.png'); await page.screenshot({ path: f });
  const far = (t, o) => Math.max(Math.abs(t[0] - o[0]), Math.abs(t[1] - o[1])), him = [a.trail[0][0] + 4, a.trail[0][1]];
  shots.push({ f, cap: 'BEFORE (the old way): ' + a.id.split(':')[0] + ' patrol, ' + a.men + ' men, against twelve killers of level 10. In ' + BLOCKS * 10 + ' minutes it walks straight up to them and past (' + far(a.trail[a.trail.length - 1], him) + ' block off).' });
  const b = await SET({ off: false, blocks: BLOCKS });
  await sleep(2500); await fr.evaluate(() => render()); await sleep(500);
  f = path.join(DIR, 'now.png'); await page.screenshot({ path: f });
  shots.push({ f, cap: 'NOW: the same patrol, the same ' + BLOCKS * 10 + ' minutes: it sees them and turns away, ' + far(b.trail[b.trail.length - 1], him) + ' blocks off. Its plate: ' + b.going + '.' });
  await d.close();
  const br = await chromium.launch(); const p = await br.newPage({ viewport: { width: 900, height: 900 }, deviceScaleFactor: 1 });
  const cells = shots.map(s => '<figure><div class="c"><img src="data:image/png;base64,' + fs.readFileSync(s.f).toString('base64') + '"></div><figcaption>' + s.cap.replace(/</g, '&lt;') + '</figcaption></figure>');
  await p.setContent('<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#16130f;color:#e8dcc4;font:13px ui-monospace,Menlo,monospace;padding:16px;width:900px;box-sizing:border-box}' +
    'h1{font-size:24px;color:#f0e2c2;letter-spacing:2px;margin:0 0 4px}p{margin:0 0 12px;color:#bfae8e}.row{display:flex;gap:14px}figure{margin:0;flex:1}' +
    '.c{height:560px;overflow:hidden;border:2px solid #3a2f22;position:relative}.c img{position:absolute;left:0;top:50%;width:100%;transform:translateY(-50%)}figcaption{margin-top:7px;color:#f0b44c;line-height:1.35}</style>' +
    '<h1>THE BANDS KEEP CLEAR</h1><p>A band too small for your company sees you and steps away, like Battle Brothers. Caravans never run. Recruits scare nobody.</p><div class="row">' + cells.join('') + '</div>');
  await p.waitForTimeout(300); const h = await p.evaluate(() => document.body.scrollHeight); await p.setViewportSize({ width: 900, height: h });
  await p.screenshot({ path: OUT, type: 'jpeg', quality: 80, fullPage: true }); console.log('wrote ' + OUT + ' ' + JSON.stringify({ before: a, now: b }));
  await br.close();
})().catch(e => { console.error(e); process.exit(1); });
