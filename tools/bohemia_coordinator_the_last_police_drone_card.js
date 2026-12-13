#!/usr/bin/env node
/* THE LAST POLICE DRONE, FILMED FOR HIS VOTE CARD (the coordinator, VAMILY rule 641, ask row 1148).

   The real screen (slices/bohemia_fight_drone.js, its loop, its words), shown the way he meets it, filmed key by key at his three
   sizes (screen law 17): the phone upright (390 x 844), the phone on its side (844 x 390) and his laptop (1920 x 1080). The page's
   own clock is held so each picture is exactly one key of the bar; the last key is the cut (the signal lost). Out:
     <out>/drone_<size>_<kk>.png   every key at every size
     the VOTE card's picture: the phone upright and the laptop side by side, all twelve keys, an animated webp (6 a second, the bar)
   node tools/bohemia_coordinator_the_last_police_drone_card.js <out_dir> [card.webp]   (serves the repo itself on a free port) */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..');
const OUT = process.argv[2] || '/tmp/drone_card', CARD = process.argv[3] || null, REEL = process.env.FD_REEL || 'drone';   /* which reel: drone | book */
const KEYS = 12, KEY_MS = 2000 / KEYS;
const TYPES = { '.js': 'text/javascript', '.json': 'application/json', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.html': 'text/html', '.png': 'image/png' };

const server = http.createServer((q, s) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/slices/__drone_card.html') {
    s.writeHead(200, { 'content-type': 'text/html' });
    return s.end('<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><body style="margin:0;background:#000"><script src="bohemia_fight_drone.js"></script>');
  }
  const f = path.join(ROOT, u);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { s.writeHead(404); return s.end(); }
  s.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(s);
});

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const port = server.address().port;
  const browser = await chromium.launch();
  const sizes = [['up', 390, 844], ['side', 844, 390], ['laptop', 1920, 1080]];
  for (const [name, w, h] of sizes) {
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    await page.addInitScript((reel) => { window.__FAKE = 0; performance.now = () => window.__FAKE; window.__FIGHT_DRONE_MUTE = true; window.__FIGHT_LOAD_REEL = reel; }, REEL);
    await page.goto('http://127.0.0.1:' + port + '/slices/__drone_card.html');
    await page.waitForFunction(() => window.BohemiaFightLoad, null, { timeout: 20000 });
    await page.evaluate(() => document.fonts && document.fonts.load('16px BohemiaROM'));
    await page.waitForTimeout(1500);   // the words files and the pictures
    await page.evaluate(() => { window.__FAKE = 0; BohemiaFightLoad.show({}, function () {}); });
    await page.waitForFunction(() => { const p = document.querySelector('#fdrone .pic'); if (!p) return false; const u = getComputedStyle(p).backgroundImage; return u && u !== 'none'; }, null, { timeout: 20000 });
    await page.waitForTimeout(600);
    for (let k = 0; k < KEYS; k++) {
      await page.evaluate((t) => { window.__FAKE = t; }, k * KEY_MS + 5);
      await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
      await page.screenshot({ path: path.join(OUT, REEL + '_' + name + '_' + String(k).padStart(2, '0') + '.png') });
    }
    await page.close();
    console.log('FILMED', name, w + 'x' + h);
  }
  await browser.close(); server.close();
  if (CARD) {   // the card: the phone upright beside the laptop, every key (Pillow, the venv the render uses or the system's)
    const py = process.env.FD_PY || 'python3';
    const code = [
      'import sys', 'from PIL import Image', 'out, card = sys.argv[1], sys.argv[2]', 'fr = []',
      'for k in range(12):',
      '    a = Image.open("%s/' + REEL + '_up_%02d.png" % (out, k)).convert("RGB")',
      '    b = Image.open("%s/' + REEL + '_laptop_%02d.png" % (out, k)).convert("RGB").resize((1100, 619), Image.LANCZOS)',
      '    c = Image.new("RGB", (390 + 24 + 1100, 844), (12, 10, 7)); c.paste(a, (0, 0)); c.paste(b, (414, (844 - 619) // 2)); fr.append(c)',
      'fr[0].save(card, "WEBP", save_all=True, append_images=fr[1:], duration=167, loop=0, quality=70, method=6)',
      'print("CARD", card)'];
    require('child_process').execFileSync(py, ['-c', code.join('\n'), OUT, CARD], { stdio: 'inherit' });
  }
})().catch(e => { console.error(e); process.exit(1); });
