#!/usr/bin/env node
/* WORDS FIVE 12/6 (VAMILY rules 552, 553, 539; record records/BOHEMIA_WORDS_FIVE_THE_TOWN_VOICE_12_6_26.md):
   THE TOWN TALKS, FROM THE GAME'S OWN SCREEN. Opens the real town screen (slices/BOHEMIA_SETTLEMENT_SCREEN.html) on a phone, the
   way the game hands it a place, and photographs the people as they speak the new lines: the Elder as you arrive, a man on the
   street, the stall's keeper, the doc, the bar. Four phone shots side by side, for the VOTE tab (the second votes: show it from the
   game's camera). Prints every line it saw spoken, so the picture is checked against the words.
     node tools/bohemia_words_five_the_town_talks.js [out.webp]   (default records/target/words_five/THE_TOWN_TALKS_12_6.webp) */
'use strict';
const { chromium } = (function () { try { return require('/opt/node22/lib/node_modules/playwright'); } catch (e) { return require('playwright'); } })();
const http = require('http'), fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const OUT = (process.argv[2] && !process.argv[2].startsWith('--')) ? process.argv[2] : path.join(ROOT, 'records/target/words_five/' + (process.argv.includes('--yard') ? 'THE_YARD_AND_THE_KENNEL_12_6.webp' : 'THE_TOWN_TALKS_12_6.webp'));
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp' };
(async () => {
  const srv = http.createServer((rq, rs) => { const f = path.join(ROOT, decodeURIComponent(rq.url.split('?')[0]));
    if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.writeHead(404); return rs.end(); }
    rs.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(rs); });
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const port = srv.address().port;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://127.0.0.1:' + port + '/slices/BOHEMIA_SETTLEMENT_SCREEN.html', { waitUntil: 'load' });
  await p.waitForFunction(() => window.BohemiaSettlement && BohemiaSettlement.ready() && BohemiaSettlement.folk().length > 0, null, { timeout: 30000 });
  await p.waitForTimeout(600);
  const said = () => p.evaluate(() => Array.from(document.querySelectorAll('#sheet .say, #arrive, .say')).map(e => e.textContent.replace(/\s+/g, ' ').trim()).filter(Boolean).slice(0, 3));
  const close = async () => { if (await p.evaluate(() => document.getElementById('sheet').classList.contains('on'))) { await p.click('#close').catch(() => {}); await p.waitForTimeout(250); } };
  const shots = [], lines = [];
  const shot = async (name) => { const f = path.join(path.dirname(OUT), '_' + name + '.png'); fs.mkdirSync(path.dirname(f), { recursive: true });
    await p.waitForTimeout(500); await p.screenshot({ path: f }); shots.push(f); lines.push(name + ': ' + JSON.stringify(await said())); };
  /* 1. the Elder as you arrive in a town (his starred line, card 1.7) */
  try { localStorage; } catch (e) {}
  await p.evaluate(() => { try { localStorage.setItem('bohemia.firsttown.v1', '1'); } catch (e) {} });
  await p.evaluate(() => BohemiaSettlement.open({ place: { name: 'THE WASH, NORTH BOHEMIA', tier: 'town' }, traits: [], day: 4, arrival: true }));
  await p.waitForFunction(() => !!document.querySelector('#arrive .who'), null, { timeout: 8000 }).catch(() => {});
  await p.waitForTimeout(700); await shot('elder');
  await p.waitForTimeout(2600);
  /* 2. a man on the street (the street's people curse) */
  await p.evaluate(() => BohemiaSettlement.open({ place: { name: 'THE WASH, NORTH BOHEMIA', tier: 'town' }, traits: [], day: 4 }));
  await p.waitForTimeout(900);
  const n = await p.evaluate(() => BohemiaSettlement.folk().length);
  for (let i = 0, got = false; i < n && !got; i++) {
    await close();
    const pt = await p.evaluate(i => { const q = BohemiaSettlement.folk()[i], s0 = BohemiaSettlement.scale(); if (q.keeper) return null;
      const v = BohemiaSettlement._view(), r = document.getElementById('scene').getBoundingClientRect();
      return { x: r.left + v.ox + q.x * v.s, y: r.top + v.oy + (q.y - s0.person * 0.45) * v.s }; }, i);
    if (!pt) continue;
    await p.mouse.click(pt.x, pt.y); await p.waitForTimeout(250);
    if (await p.evaluate(() => BohemiaSettlement.state.open === 'person')) {
      const t = (await said()).join(' ');
      if (/fuck|shit|damn/i.test(t) || i > n - 3) { await shot('street'); got = true; }
    }
  }
  /* --yard (12/6 build three): the kennel and the training yard, the places the kennel man and the yard's keeper speak */
  if (process.argv.includes('--yard')) {
    for (const [pl, k] of [[{ tier: 'town', name: 'Anarchists', mixFor: 'Anarchists', mix: ['bar', 'dogs'], shops: ['bar', 'dogs'], posts: [] }, 'dogs'],
                           [{ tier: 'fortress', name: 'Remnants', mixFor: 'Remnants', mix: ['smith', 'armourer', 'bar', 'train'], shops: ['armourer', 'bar', 'smith', 'training'], posts: [] }, 'train']]) {
      await close();
      await p.evaluate(pl => BohemiaSettlement.open({ place: pl, traits: [], batteries: 400 }), pl); await p.waitForTimeout(2500);
      const xy = await p.evaluate(k => BohemiaSettlement.where(k), k); if (!xy) { lines.push(k + ': not here'); continue; }
      await p.touchscreen.tap(xy.x, xy.y); await p.waitForTimeout(1500); await shot(k);
    }
  }
  /* 3. the stall that sells guns and plate at a camp (his shopkeeper line, card 1.14) and 4. the doc (his doc line, card 2.7), 5. the bar */
  for (const [tier, k] of (process.argv.includes('--yard') ? [] : [['camp', 'arms'], ['town', 'clinic'], ['town', 'bar']])) {
    await close();
    await p.evaluate(t => BohemiaSettlement.open({ place: { name: 'THE WASH, NORTH BOHEMIA', tier: t }, traits: [], day: 4, wounded: [{ name: 'DESI', days: 13 }] }), tier);
    await p.waitForTimeout(900);
    const xy = await p.evaluate(k => BohemiaSettlement.where(k), k);
    if (!xy) { lines.push(k + ': not in this place'); continue; }
    await p.mouse.click(xy.x, xy.y); await p.waitForTimeout(400); await shot(k);
  }
  await b.close(); srv.close();
  /* side by side, half size, one picture */
  const py = 'import sys\nfrom PIL import Image\nfs=sys.argv[2:]\nim=[Image.open(f).convert("RGB") for f in fs]\nim=[i.resize((i.width//2,i.height//2)) for i in im]\nW=sum(i.width for i in im)+8*(len(im)-1)\nH=max(i.height for i in im)\nc=Image.new("RGB",(W,H),(14,12,10))\nx=0\nfor i in im:\n  c.paste(i,(x,0)); x+=i.width+8\nc.save(sys.argv[1],"WEBP",quality=82)\n';
  execFileSync('python3', ['-c', py, OUT].concat(shots));
  shots.forEach(f => fs.unlinkSync(f));
  console.log(lines.join('\n'));
  console.log('errors: ' + errs.length + (errs.length ? ' ' + errs.slice(0, 3).join(' | ') : ''));
  console.log('wrote ' + path.relative(ROOT, OUT));
})().catch(e => { console.error(e); process.exit(1); });
