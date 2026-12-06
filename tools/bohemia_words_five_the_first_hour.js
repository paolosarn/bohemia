#!/usr/bin/env node
/* WORDS FIVE 12/6 (VAMILY rules 539(c), 552, 553; record records/BOHEMIA_WORDS_FIVE_THE_TOWN_VOICE_12_6_26.md):
   THE FIRST HOUR'S WORDS, FROM THE GAME'S OWN SCREEN. Opens the real demo on a phone, presses NEW GAME the way a stranger does,
   and photographs the new company's picks (the fights, the shelves, who you were) with the origins' new lines, swiping to three
   origins. Prints what each card says, so the picture is checked against the words.
     node tools/bohemia_words_five_the_first_hour.js [out.webp]   (default records/target/words_five/THE_FIRST_HOUR_12_6.webp) */
'use strict';
const { chromium } = (function () { try { return require('/opt/node22/lib/node_modules/playwright'); } catch (e) { return require('playwright'); } })();
const http = require('http'), fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const T = require('./bohemia_through_the_title.js');
const ROOT = path.join(__dirname, '..');
const OUT = process.argv[2] || path.join(ROOT, 'records/target/words_five/THE_FIRST_HOUR_12_6.webp');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.webmanifest': 'application/manifest+json' };
(async () => {
  const srv = http.createServer((rq, rs) => { const f = path.join(ROOT, decodeURIComponent(rq.url.split('?')[0]));
    if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.writeHead(404); return rs.end(); }
    rs.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(rs); });
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://127.0.0.1:' + srv.address().port + '/slices/BOHEMIA_DEMO.html', { waitUntil: 'load', timeout: 180000 });
  const went = await T.throughTheTitle(p, 120000);
  await p.waitForFunction(() => { const n = document.getElementById('newco'); return n && n.offsetHeight > 0 && n.querySelector('.org'); }, null, { timeout: 120000 });
  await p.waitForTimeout(2500);   /* the origins' file lands over the offline list */
  const shots = [], said = [];
  const cards = await p.evaluate(() => Array.from(document.querySelectorAll('#newco .org')).map(e => e.textContent.replace(/\s+/g, ' ').trim()));
  for (const want of [0, 3, 14]) {
    await p.evaluate(i => { const o = document.querySelectorAll('#newco .org')[i]; if (o) { o.scrollIntoView({ inline: 'center', block: 'nearest' }); o.click(); } }, want);
    await p.waitForTimeout(700);
    const f = path.join(path.dirname(OUT), '_first_' + want + '.png'); fs.mkdirSync(path.dirname(f), { recursive: true });
    await p.screenshot({ path: f }); shots.push(f);
    said.push(await p.evaluate(i => { const o = document.querySelectorAll('#newco .org')[i]; return o ? o.textContent.replace(/\s+/g, ' ').trim() : '?'; }, want));
  }
  await b.close(); srv.close();
  const py = 'import sys\nfrom PIL import Image\nfs=sys.argv[2:]\nim=[Image.open(f).convert("RGB") for f in fs]\nim=[i.resize((i.width//2,i.height//2)) for i in im]\nW=sum(i.width for i in im)+8*(len(im)-1)\nH=max(i.height for i in im)\nc=Image.new("RGB",(W,H),(14,12,10))\nx=0\nfor i in im:\n  c.paste(i,(x,0)); x+=i.width+8\nc.save(sys.argv[1],"WEBP",quality=82)\n';
  execFileSync('python3', ['-c', py, OUT].concat(shots));
  shots.forEach(f => fs.unlinkSync(f));
  console.log('through the title: ' + went + '; ' + cards.length + ' origins on the door');
  said.forEach(s => console.log('  ' + s.slice(0, 160)));
  console.log('errors: ' + errs.length + (errs.length ? ' ' + errs.slice(0, 2).join(' | ') : ''));
  console.log('wrote ' + path.relative(ROOT, OUT));
})().catch(e => { console.error(e); process.exit(1); });
