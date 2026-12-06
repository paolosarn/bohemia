#!/usr/bin/env node
// AMMO ONE 12/6 -- THE SAME FIGHT AT FIVE ROUNDS, BEFORE AND NOW (VAMILY rule 521, Paolo 12/6: 'why are my people shooting when I
// have no ammo... each bullet that I buy matches that I shoot'): the shipped fight page at phone size (390 x 844), the same seed, the
// same three gunmen (a pistol, a rifle, a submachine gun) against the same brigands, both on AUTO, the company's count set to 5
// rounds, recorded twice: LEFT the page as it stood on main before AMMO ONE (git show <before>:slices/BOHEMIA_FIGHT.html, served
// beside it for the run only), RIGHT the page now. A strip over each reads the fight itself: the company's rounds as the fight
// counts them and the rounds his men have fired. Before: the count says 5 and they fire on and on. Now: five rounds leave, the
// count is 0, every gun goes on its sling and the fists come up. Writes one side-by-side mp4 and its last frame for the VOTE
// card. Nothing in the game reads this.
//   node tools/bohemia_ammo_one_zero_clip.js [--before 8baf52e01] [--seed 31] [--secs 50] [--rounds 5]
'use strict';
const fs = require('fs'), path = require('path'), http = require('http'), cp = require('child_process');
const ROOT = path.join(__dirname, '..'), PORT = 8898;
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const BEFORE = arg('--before', '8baf52e01'), SEED = +arg('--seed', 31), SECS = +arg('--secs', 50), SPEED = +arg('--speed', 2), ROUNDS = +arg('--rounds', 5);
const OUT = path.join(ROOT, 'records/target/ammo1'), TMP = path.join(OUT, 'tmp_clip');
const BEFORE_PAGE = 'slices/BOHEMIA_FIGHT_BEFORE_AMMO_ONE_TMP.html';
const COMPANY = [
  { name: 'NENA', main: true, background: 'hunter', level: 3, gear: { main: 'box_smg', bag: ['bludgeon'] } },
  { name: 'LUPE', background: 'hunter', level: 3, gear: { main: 'lever_rifle', bag: ['bludgeon'] } },
  { name: 'TAVO', background: 'butcher', level: 3, gear: { main: 'snub_revolver', bag: ['bludgeon'] } }];
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.webp': 'image/webp', '.woff2': 'font/woff2', '.css': 'text/css', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.jpg': 'image/jpeg' };
const srv = http.createServer((rq, rs) => {
  const f = path.join(ROOT, decodeURIComponent(rq.url.split('?')[0]).replace(/^\/+/, ''));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; return rs.end(); }
  rs.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(rs);
});
async function record(br, page, label, name) {
  const dir = path.join(TMP, name); fs.mkdirSync(dir, { recursive: true });
  const c = await br.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, recordVideo: { dir: dir, size: { width: 390, height: 844 } } });
  const p = await c.newPage();
  await p.addInitScript((o) => { try { localStorage.clear(); localStorage.setItem('bohemia.supplies.v1', JSON.stringify({ food: 10, tape: 0, meds: 0, rounds: o.rounds })); } catch (e) {} window.FIGHT_OPTS = o.opts; },
    { rounds: ROUNDS, opts: { seed: SEED, speed: SPEED, auto: true, teach: false, company: COMPANY, party: { count: 3, faction: 'brigands', days: 1, difficulty: 1 } } });
  const t0 = Date.now();
  await p.goto('http://127.0.0.1:' + PORT + '/' + page);
  await p.waitForFunction(() => typeof FIGHT !== 'undefined' && FIGHT.S && FIGHT.S.units && typeof UI !== 'undefined' && UI.board && UI.t0, null, { timeout: 120000 });
  const tPlay = Date.now() - t0;
  /* the strip: the company's rounds as the fight counts them (FIGHT.pool now; before, the count it never touched) and what his men fired */
  await p.evaluate((label) => {
    const d = document.createElement('div');
    d.style.cssText = 'position:fixed;left:0;right:0;top:0;z-index:99999;background:rgba(0,0,0,.8);color:#fff;font:700 15px/1.25 system-ui,sans-serif;padding:6px 10px;pointer-events:none;letter-spacing:.02em';
    document.body.appendChild(d);
    const draw = () => {
      const S = FIGHT.S, mine = S.units.filter(u => u.side === 'you');
      let count = null; try { count = FIGHT.pool ? FIGHT.pool().left : JSON.parse(localStorage.getItem('bohemia.supplies.v1')).rounds; } catch (e) {}
      const fired = mine.reduce((t, u) => t + (u.shotsSpent | 0), 0), fists = mine.filter(u => FIGHT.onField(u) && u.weapon && u.weapon.fists).length;
      d.innerHTML = label + '<br><span style="font-weight:600;font-size:13px">company rounds: <b style="color:' + (count === 0 ? '#ff6b5b' : '#ffd36b') + '">' + count + '</b> &middot; rounds fired: <b style="color:' + (fired > 5 ? '#ff6b5b' : '#fff') + '">' + fired + '</b>'
        + ' &middot; fists up: ' + fists + (S.over ? ' &middot; ' + String(S.result).toUpperCase() : '') + '</span>';
      if (!S.over) setTimeout(draw, 200);
    };
    draw();
  }, label);
  const T = Date.now();
  while (Date.now() - T < SECS * 1000) {
    const over = await p.evaluate(() => FIGHT.S.over);
    if (over) { await p.waitForTimeout(2500); break; }
    await p.waitForTimeout(250);
  }
  await p.screenshot({ path: path.join(TMP, name + '_last.png') });
  const stats = await p.evaluate(() => { const mine = FIGHT.S.units.filter(u => u.side === 'you'); let count = null; try { count = FIGHT.pool ? FIGHT.pool().left : null; } catch (e) {}
    return { round: FIGHT.S.round, over: FIGHT.S.over, result: FIGHT.S.result, fired: mine.reduce((t, u) => t + (u.shotsSpent | 0), 0), pool: count,
      dry: FIGHT.S.log.filter(e => e.t === 'dry').length, fists: FIGHT.S.log.filter(e => e.t === 'attack' && e.arm === 'fists' && mine.some(u => u.id === e.id)).length }; });
  const vid = await p.video().path();
  await c.close();
  const mp4 = path.join(TMP, name + '.mp4');
  cp.execSync(`ffmpeg -y -loglevel error -ss ${(tPlay / 1000).toFixed(2)} -i ${JSON.stringify(vid)} -t ${SECS} -c:v libx264 -pix_fmt yuv420p -crf 28 -preset veryfast ${JSON.stringify(mp4)}`);
  return { mp4: mp4, stats: stats };
}
(async () => {
  fs.mkdirSync(TMP, { recursive: true });
  fs.writeFileSync(path.join(ROOT, BEFORE_PAGE), cp.execSync('git show ' + BEFORE + ':slices/BOHEMIA_FIGHT.html', { cwd: ROOT, maxBuffer: 1 << 28 }));
  await new Promise(r => srv.listen(PORT, '127.0.0.1', r));
  let chromium; try { chromium = require('playwright').chromium; } catch (e) { chromium = require('/opt/node22/lib/node_modules/playwright').chromium; }
  const br = await chromium.launch();
  let a, b;
  try {
    a = await record(br, BEFORE_PAGE, 'BEFORE: 5 rounds, they shoot on', 'before');
    b = await record(br, 'slices/BOHEMIA_FIGHT.html', 'NOW: 5 rounds is 5 shots', 'now');
  } finally { await br.close(); srv.close(); try { fs.unlinkSync(path.join(ROOT, BEFORE_PAGE)); } catch (e) {} }
  const out = path.join(OUT, 'AMMO1_ONE_POOL_BEFORE_NOW_12_6.mp4');
  cp.execSync(`ffmpeg -y -loglevel error -i ${JSON.stringify(a.mp4)} -i ${JSON.stringify(b.mp4)} -filter_complex "[0:v]pad=iw+6:ih:0:0:color=black[l];[l][1:v]hstack=inputs=2,scale=640:-2,fps=20" -c:v libx264 -pix_fmt yuv420p -crf 31 -preset veryfast -movflags +faststart ${JSON.stringify(out)}`);
  /* the first frame of the card: both last frames side by side */
  const still = path.join(ROOT, 'records/target/vote_first/ammo1-one-pool-12-6.webp');
  cp.execFileSync('python3', ['-c', 'import sys\nfrom PIL import Image\na=Image.open(sys.argv[1]);b=Image.open(sys.argv[2]);W,H=a.size\nim=Image.new("RGB",(W*2+6,H));im.paste(a,(0,0));im.paste(b,(W+6,0))\nim.resize((396,int(H*396/(W*2+6)))).save(sys.argv[3],"WEBP",quality=70)',
    path.join(TMP, 'before_last.png'), path.join(TMP, 'now_last.png'), still]);
  fs.rmSync(TMP, { recursive: true, force: true });
  console.log(JSON.stringify({ before: a.stats, now: b.stats, mp4: path.relative(ROOT, out), bytes: fs.statSync(out).size, still: path.relative(ROOT, still) }));
})().catch(e => { console.error(e); try { srv.close(); } catch (e2) {} try { fs.unlinkSync(path.join(ROOT, BEFORE_PAGE)); } catch (e3) {} process.exit(1); });
