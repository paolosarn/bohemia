#!/usr/bin/env node
// BESTIARY 5 11/30 -- THE OLD ORDER ON THE GLASS, RECORDED (VAMILY rule 499(i)(c)): the shipped fight page at phone size (390 x 844),
// six of his men against a late Old Order line (day 80, the shields in front, the lances behind, the heavy suits, the command unit at
// the back), both sides on AUTO at the song's pace, until the command unit has blared twice. Writes the clip (mp4, real time) and its
// first frame, for the VOTE card. Nothing in the game reads this.
//   node tools/bohemia_bestiary_five_the_old_order_clip.js [--blares 2]
'use strict';
const fs = require('fs'), path = require('path'), http = require('http'), cp = require('child_process');
const ROOT = path.join(__dirname, '..'), PORT = 8896;
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const BLARES = +arg('--blares', 2);
const OUT = path.join(ROOT, 'records/target/bestiary_proof'), TMP = path.join(OUT, 'tmp_clip_oo');
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.webp': 'image/webp', '.woff2': 'font/woff2' };
const srv = http.createServer((rq, rs) => {
  const f = path.join(ROOT, decodeURIComponent(rq.url.split('?')[0]).replace(/^\/+/, ''));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; return rs.end(); }
  rs.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(rs);
});
(async () => {
  fs.mkdirSync(TMP, { recursive: true });
  await new Promise(r => srv.listen(PORT, '127.0.0.1', r));
  let chromium; try { chromium = require('playwright').chromium; } catch (e) { chromium = require('/opt/node22/lib/node_modules/playwright').chromium; }
  const br = await chromium.launch();
  const c = await br.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, recordVideo: { dir: TMP, size: { width: 390, height: 844 } } });
  const p = await c.newPage();
  await p.addInitScript(() => { try { localStorage.clear(); } catch (e) {} window.FIGHT_OPTS = { seed: 4, speed: 1, auto: true, teach: false, cap: 6, party: { count: 12, faction: 'old_order', days: 80, difficulty: 1 } }; });
  const t0 = Date.now();
  await p.goto('http://127.0.0.1:' + PORT + '/slices/BOHEMIA_FIGHT.html');
  await p.waitForFunction(() => typeof FIGHT !== 'undefined' && FIGHT.S && FIGHT.S.units && UI.board && UI.t0, null, { timeout: 90000 });
  const tPlay = Date.now() - t0;
  let seen = 0, first = null; const T = Date.now();
  while (Date.now() - T < 60000 && seen < BLARES) {
    const r = await p.evaluate(() => ({ n: FIGHT.S.log.filter(e => e.t === 'skill' && e.skill === 'horrific_scream').length, over: !!FIGHT.S.over,
      cmd: (FIGHT.S.units.filter(u => u.kind === 'oo_command')[0] || {}).id }));
    if (r.over) break;
    if (!first && Date.now() - T > 4000) { first = { at: Date.now() - t0 }; await p.screenshot({ path: path.join(TMP, 'first.png') }); }
    seen = r.n;
    await p.waitForTimeout(100);
  }
  await p.waitForTimeout(1500);
  const vid = await p.video().path();
  await c.close(); await br.close(); srv.close();
  const mp4 = path.join(OUT, 'BESTIARY5_THE_OLD_ORDER_ON_THE_GLASS_11_30.mp4');
  /* from the first frame the board is up, at real time */
  cp.execSync(`ffmpeg -y -loglevel error -ss ${(tPlay / 1000).toFixed(2)} -i ${JSON.stringify(vid)} -c:v libx264 -pix_fmt yuv420p -crf 26 -preset veryfast -movflags +faststart ${JSON.stringify(mp4)}`);
  if (first) {
    const firstWebp = path.join(ROOT, 'records/target/vote_first/bestiary5-the-old-order-11-30.webp');
    cp.execFileSync('python3', ['-c', 'import sys\nfrom PIL import Image\nim=Image.open(sys.argv[1]); W,H=im.size\nim.crop((0,int(H*0.12),W,int(H*0.12)+850)).resize((390,425)).save(sys.argv[2],"WEBP",quality=82)', path.join(TMP, 'first.png'), firstWebp]);
    fs.copyFileSync(path.join(TMP, 'first.png'), path.join(OUT, 'BESTIARY5_THE_OLD_ORDER_ON_THE_GLASS_11_30.png'));
  }
  fs.rmSync(TMP, { recursive: true, force: true });
  console.log(JSON.stringify({ blares: seen, first: first, mp4: path.relative(ROOT, mp4), bytes: fs.statSync(mp4).size }));
})().catch(e => { console.error(e); try { srv.close(); } catch (e2) {} process.exit(1); });
