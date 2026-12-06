#!/usr/bin/env node
/* THE DOG CAME HOME, the picture for its VOTE card (CAMP SEVEN, 12/6/26; VAMILY rule 519, CAMP SIX's NEXT (2); the gate
   gates/the_one_dog_gate.js O5). The fight's end screen on a phone upright, opened the shell's way: the sample fight with DESI dead and
   his dog home in the stash (fight.dogsHome): his best man still standing says it under the men, with her face. Nothing saved.
   node tools/bohemia_camp7_the_dog_came_home_picture.js [--out file.png] */
'use strict';
const path = require('path'), http = require('http'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const { chromium } = require('playwright');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const OUT = path.resolve(ROOT, arg('--out', path.join(require('os').tmpdir(), 'the_dog_came_home.png')));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.css': 'text/css', '.woff2': 'font/woff2', '.ttf': 'font/ttf' };
(async () => {
  const server = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const br = await chromium.launch(); const p = await br.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await p.goto('http://127.0.0.1:' + server.address().port + '/slices/BOHEMIA_SPOILS_SCREEN.html?gate');
  await p.waitForFunction(() => window.BohemiaSpoilsScreen && BohemiaSpoilsScreen.state.ready && window.BohemiaCamp && BohemiaCamp.LOADED.read, null, { timeout: 30000 });
  await p.evaluate(async () => { const f = JSON.parse(JSON.stringify(BohemiaSpoilsScreen.SAMPLE)); f.crew.push({ name: 'DESI', level: 1, xpGained: 0, dead: true, down: true, perks: [] }); f.spoils.looks.push({ name: 'DESI', look: 'person_town_0', sex: 'm' });
    f.dogsHome = { home: [{ id: 'guard_dog', from: 'DESI' }], left: [] }; BohemiaSpoilsScreen.open({ fight: f, seq: Date.now() }); await new Promise(r => setTimeout(r, 1500));
    const r = document.querySelector('.man.dog'); if (r) r.scrollIntoView({ block: 'center' }); });
  await p.waitForTimeout(800); await p.screenshot({ path: OUT });
  console.log('wrote ' + OUT + ' ' + await p.evaluate(() => { const r = document.querySelector('.man.dog'); return r ? r.dataset.man + ': ' + r.dataset.said : 'NO ROW'; }));
  await br.close(); server.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
