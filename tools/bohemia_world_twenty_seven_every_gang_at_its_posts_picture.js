#!/usr/bin/env node
/* EVERY GANG AT ITS POSTS, the picture for its VOTE card (WORLD 27, 12/6/26; slices/bohemia_gang_posts.js; the gate
   gates/every_gang_at_its_posts_gate.js walks the same post). The demo on a phone held upright, no fog, late morning. Four panels from the
   game's own camera: BEFORE (the posts off: the road into the gang's ground with nobody on it), NOW (the gang's post on that road, its men in
   the gang's clothes, its colours, its kit, its plate up: whose post and what it will do with him), and the stop card it gives him at
   Neutral and at war (his bar with that town set as the town screen keeps it).
   node tools/bohemia_world_twenty_seven_every_gang_at_its_posts_picture.js [--out file.jpg] [--dir dir] [--post check:Cartel:59,82] */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { chromium } = require('playwright');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const OUT = path.resolve(ROOT, arg('--out', path.join(require('os').tmpdir(), 'every_gang_at_its_posts.jpg')));
const DIR = path.resolve(ROOT, arg('--dir', path.join(require('os').tmpdir(), 'world27_posts'))); fs.mkdirSync(DIR, { recursive: true });
const POST = arg('--post', 'check:Cartel:59,82');
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
(async () => {
  const d = await drive.open({ profile: 'phone_portrait', fog: false, keepCards: true, engage: true });
  const fr = d.fr, page = d.page;
  await fr.waitForFunction(() => window.BohemiaGangPosts && BohemiaGangPosts.status().ready && BohemiaGangPosts.all() && window.BohemiaRoadEvents && BohemiaRoadEvents.ready(), null, { timeout: 300000 });
  await fr.evaluate(drive.offTheTown).catch(() => null);
  await sleep(1500);
  const SET = (o) => fr.evaluate((o) => {
    try { BohemiaRoadEvents.close(false); } catch (e) {} try { travelStop(); } catch (e) {}
    var P = BohemiaGangPosts.all().filter(function (p) { return p.id === o.id; })[0] || BohemiaGangPosts.all().filter(function (p) { return p.kind === 'checkpoint'; })[0];
    localStorage.setItem('bohemia.relations.v1', JSON.stringify({ bars: (function () { var b = {}; b[P.town] = o.bar; return b; })(), seen: {} }));
    BohemiaGangPosts.on = !o.off; BohemiaGangPosts.met = {}; DAY.min = 11 * 60; try { daySync(); } catch (e) {}
    city.x = P.x + 2; city.y = P.y + 1; BohemiaGangPosts.sel = o.off ? null : P.id; setZoomAt(2.4); try { camHold(); } catch (e) {} render();
    if (o.card) BohemiaGangPosts.stop(P.id);
    return { P: P, last: window.__POSTS_LAST, read: BohemiaGangPosts.read(P.town) };
  }, o);
  const shots = [];
  const cap = { before: 'BEFORE: the road into the gang\'s ground. Nobody stands on it; meeting their patrol was always a fight.' };
  for (const s of [{ k: 'before', off: true, bar: 50 }, { k: 'now', bar: 50 }, { k: 'neutral', bar: 50, card: true }, { k: 'war', bar: 5, card: true }]) {
    const r = await SET({ id: POST, off: s.off, bar: s.bar, card: s.card });
    await sleep(2200); await fr.evaluate(() => render()); await sleep(600);
    const f = path.join(DIR, s.k + '.png'); await page.screenshot({ path: f });
    const P = r.P, T = String(P.town).toUpperCase(), post = P.post.replace(/_/g, ' ');
    shots.push({ f, cap: s.k === 'before' ? cap.before
      : s.k === 'now' ? 'NOW: the ' + T + ' ' + post + ' on that road, their men in their own clothes and colours. Its plate: whose post, and the toll (' + r.read.toll + ').'
      : s.k === 'neutral' ? 'WALK THROUGH IT (you are neutral with ' + T + '): they stop you, ask your business, ask the toll, and the post says who they want.'
      : 'AT WAR WITH ' + T + ': they draw. Pay them off, fight (and they hear about it), or back off.' });
  }
  await fr.evaluate(() => { try { BohemiaRoadEvents.close(false); } catch (e) {} });
  await d.close();
  const br = await chromium.launch(); const p = await br.newPage({ viewport: { width: 900, height: 900 }, deviceScaleFactor: 1 });
  const cell = s => '<figure><div class="c"><img src="data:image/png;base64,' + fs.readFileSync(s.f).toString('base64') + '"></div><figcaption>' + s.cap.replace(/</g, '&lt;') + '</figcaption></figure>';
  await p.setContent('<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#16130f;color:#e8dcc4;font:13px ui-monospace,Menlo,monospace;padding:16px;width:900px;box-sizing:border-box}' +
    'h1{font-size:24px;color:#f0e2c2;letter-spacing:2px;margin:0 0 4px}p{margin:0 0 12px;color:#bfae8e}.row{display:flex;gap:14px;margin-bottom:14px}figure{margin:0;flex:1}' +
    '.c{height:520px;overflow:hidden;border:2px solid #3a2f22;position:relative}.c img{position:absolute;left:0;top:-170px;width:100%}figcaption{margin-top:7px;color:#f0b44c;line-height:1.35}</style>' +
    '<h1>EVERY GANG AT ITS POSTS</h1><p>Each gang\'s guards stand on the roads into its ground and at its gate. What they do with you depends on how that town feels about you.</p>' +
    '<div class="row">' + shots.slice(0, 2).map(cell).join('') + '</div><div class="row">' + shots.slice(2).map(cell).join('') + '</div>');
  await p.waitForTimeout(300); const h = await p.evaluate(() => document.body.scrollHeight); await p.setViewportSize({ width: 900, height: h });
  await p.screenshot({ path: OUT, type: 'jpeg', quality: 80, fullPage: true }); console.log('wrote ' + OUT);
  await br.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
