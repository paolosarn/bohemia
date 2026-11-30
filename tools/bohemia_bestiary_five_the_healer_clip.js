#!/usr/bin/env node
// BESTIARY 5 11/30 -- THE HEALER ON THE GLASS, RECORDED (VAMILY rule 499(i)): the shipped fight page at phone size (390 x 844),
// three of his men on the field against one short-faced bear, both sides on AUTO at the song's pace; the bear is kept hurt so each
// of its turns heals in sight. Writes the clip (mp4, real time) and its first frame (the moment the green number stands over it),
// for the VOTE card. Nothing in the game reads this.
//   node tools/bohemia_bestiary_five_the_healer_clip.js [--heals 3]
'use strict';
const fs = require('fs'), path = require('path'), http = require('http'), cp = require('child_process');
const ROOT = path.join(__dirname, '..'), PORT = 8894;
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const HEALS = +arg('--heals', 3);
const OUT = path.join(ROOT, 'records/target/bestiary_proof'), TMP = path.join(OUT, 'tmp_clip');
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
  await p.addInitScript(() => { try { localStorage.clear(); } catch (e) {} window.FIGHT_OPTS = { seed: 11, speed: 1, auto: true, teach: false, cap: 3, party: { count: 1, faction: 'bears', days: 3, difficulty: 1 } }; });
  const t0 = Date.now();
  await p.goto('http://127.0.0.1:' + PORT + '/slices/BOHEMIA_FIGHT.html');
  await p.waitForFunction(() => typeof FIGHT !== 'undefined' && FIGHT.S && FIGHT.S.units && UI.board && UI.t0, null, { timeout: 90000 });
  const tPlay = Date.now() - t0;
  let seen = 0, first = null; const T = Date.now();
  while (Date.now() - T < 90000 && seen < HEALS) {
    const r = await p.evaluate(() => {
      const b = FIGHT.S.units.filter(u => u.side === 'them' && u.kind === 'short_faced_bear' && FIGHT.onField(u))[0]; if (!b) return { gone: true };
      if (b.hp > b.hpMax * 0.6 && !(UI.heals && UI.heals[b.id])) b.hp = Math.round(b.hpMax * 0.45);
      const el = document.querySelector('#heals .heal');
      return { n: (UI.healLog || []).filter(h => h.seen).length, tag: el ? el.getBoundingClientRect().toJSON() : null, text: el ? el.textContent : null };
    });
    if (r.gone) break;
    if (r.n > seen && r.tag) { seen = r.n;
      if (!first) { await p.waitForTimeout(250); first = { at: Date.now() - t0, tag: r.tag, text: r.text };
        await p.screenshot({ path: path.join(TMP, 'first.png') }); } }
    await p.waitForTimeout(50);
  }
  await p.waitForTimeout(1500);
  const vid = await p.video().path();
  await c.close(); await br.close(); srv.close();
  const mp4 = path.join(OUT, 'BESTIARY5_THE_HEALER_ON_THE_GLASS_11_30.mp4');
  /* from the first frame the board is up, at real time */
  cp.execSync(`ffmpeg -y -loglevel error -ss ${(tPlay / 1000).toFixed(2)} -i ${JSON.stringify(vid)} -c:v libx264 -pix_fmt yuv420p -crf 26 -preset veryfast -movflags +faststart ${JSON.stringify(mp4)}`);
  if (first) {
    const x = Math.max(0, Math.round(first.tag.x + first.tag.width / 2 - 195)) * 2, y = Math.max(0, Math.round(first.tag.y - 60)) * 2;
    const firstWebp = path.join(ROOT, 'records/target/vote_first/bestiary5-the-healer-is-met-11-30.webp');
    cp.execFileSync('python3', ['-c', 'import sys\nfrom PIL import Image\nim=Image.open(sys.argv[1]); W,H=im.size; x=min(int(sys.argv[3]),W-780); y=min(int(sys.argv[4]),H-850)\nim.crop((x,y,x+780,y+850)).resize((390,425)).save(sys.argv[2],"WEBP",quality=82)',
      path.join(TMP, 'first.png'), firstWebp, String(x), String(y)]);
    fs.copyFileSync(path.join(TMP, 'first.png'), path.join(OUT, 'BESTIARY5_THE_HEALER_ON_THE_GLASS_11_30.png'));
  }
  fs.rmSync(TMP, { recursive: true, force: true });
  console.log(JSON.stringify({ heals_seen: seen, first: first, mp4: path.relative(ROOT, mp4), bytes: fs.statSync(mp4).size }));
})().catch(e => { console.error(e); try { srv.close(); } catch (e2) {} process.exit(1); });
