#!/usr/bin/env node
// COMBAT ELEVEN 12/6 -- THE SAME FIGHT ON AUTO, BEFORE AND NOW (VAMILY rule 516, Paolo 12/6: 'your auto combat sucks ass'): the
// shipped fight page at phone size (390 x 844), the same seed, the same crew and the same band, both sides on AUTO, recorded twice:
// LEFT the page as it stood on main before COMBAT ELEVEN (git show <before>:slices/BOHEMIA_FIGHT.html, served beside it for the
// run only), RIGHT the page now. A strip over each counts what he sees: how many of theirs are hurt and still standing, and who
// the crew has named. Writes one side-by-side mp4 and its first frame for the VOTE card. Nothing in the
// game reads this.
//   node tools/bohemia_combat_eleven_gang_clip.js [--before 6b9d77f9b] [--seed 31] [--secs 60]
'use strict';
const fs = require('fs'), path = require('path'), http = require('http'), cp = require('child_process');
const ROOT = path.join(__dirname, '..'), PORT = 8897;
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const BEFORE = arg('--before', '6b9d77f9b'), SEED = +arg('--seed', 31), SECS = +arg('--secs', 60), SPEED = +arg('--speed', 2);
const FACTION = arg('--faction', 'brigands'), COUNT = +arg('--count', 7), DAYS = +arg('--days', 45), CAP = +arg('--cap', 6);
const OUT = path.join(ROOT, 'records/target/combat11'), TMP = path.join(OUT, 'tmp_clip');
const BEFORE_PAGE = 'slices/BOHEMIA_FIGHT_BEFORE_COMBAT_ELEVEN_TMP.html';
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.webp': 'image/webp', '.woff2': 'font/woff2', '.css': 'text/css', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.jpg': 'image/jpeg', '.gif': 'image/gif', '.svg': 'image/svg+xml' };
const srv = http.createServer((rq, rs) => {
  const f = path.join(ROOT, decodeURIComponent(rq.url.split('?')[0]).replace(/^\/+/, ''));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; return rs.end(); }
  rs.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(rs);
});
async function record(br, page, label, name) {
  const dir = path.join(TMP, name); fs.mkdirSync(dir, { recursive: true });
  const c = await br.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, recordVideo: { dir: dir, size: { width: 390, height: 844 } } });
  const p = await c.newPage();
  await p.addInitScript((o) => { try { localStorage.clear(); } catch (e) {} window.FIGHT_OPTS = o; },
    { seed: SEED, speed: SPEED, auto: true, teach: false, cap: CAP, party: { count: COUNT, faction: FACTION, days: DAYS, difficulty: 1 } });
  const t0 = Date.now();
  await p.goto('http://127.0.0.1:' + PORT + '/' + page);
  await p.waitForFunction(() => typeof FIGHT !== 'undefined' && FIGHT.S && FIGHT.S.units && typeof UI !== 'undefined' && UI.board && UI.t0, null, { timeout: 120000 });
  const tPlay = Date.now() - t0;
  /* the strip: what the eye counts, read off the fight itself every fifth of a second */
  await p.evaluate((label) => {
    const d = document.createElement('div');
    d.style.cssText = 'position:fixed;left:0;right:0;top:0;z-index:99999;background:rgba(0,0,0,.78);color:#fff;font:700 15px/1.25 system-ui,sans-serif;padding:6px 10px;pointer-events:none;letter-spacing:.02em';
    document.body.appendChild(d);
    const draw = () => {
      const S = FIGHT.S, up = S.units.filter(u => u.side === 'them' && FIGHT.onField(u) && u.morale !== 'Fleeing');
      const hurt = up.filter(u => u.hp < u.hpMax).length, dead = S.units.filter(u => u.side === 'them' && !FIGHT.onField(u)).length;
      const ours = S.units.filter(u => u.side === 'you' && (u.dead || u.down)).length;
      const named = S.keep || (S.focus && S.focus.id) || null, nm = named ? FIGHT.byId(named) : null;
      d.innerHTML = label + '<br><span style="font-weight:600;font-size:13px">round ' + S.round + ' &middot; hurt and still standing: <b style="color:#ffb36b">' + hurt + '</b> &middot; theirs down ' + dead + ' &middot; ours down ' + ours
        + (nm ? ' &middot; named: ' + String(nm.name || nm.kind).slice(0, 14) : '') + (S.over ? ' &middot; ' + String(S.result).toUpperCase() : '') + '</span>';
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
  const stats = await p.evaluate(() => ({ round: FIGHT.S.round, over: FIGHT.S.over, result: FIGHT.S.result,
    theirsDown: FIGHT.S.units.filter(u => u.side === 'them' && !FIGHT.onField(u)).length, oursDown: FIGHT.S.units.filter(u => u.side === 'you' && (u.dead || u.down)).length }));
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
    a = await record(br, BEFORE_PAGE, 'BEFORE: the old AUTO', 'before');
    b = await record(br, 'slices/BOHEMIA_FIGHT.html', 'NOW: the crew gangs up', 'now');
  } finally { await br.close(); srv.close(); try { fs.unlinkSync(path.join(ROOT, BEFORE_PAGE)); } catch (e) {} }
  const out = path.join(OUT, 'COMBAT11_AUTO_GANGS_UP_BEFORE_NOW_12_6.mp4');
  cp.execSync(`ffmpeg -y -loglevel error -i ${JSON.stringify(a.mp4)} -i ${JSON.stringify(b.mp4)} -filter_complex "[0:v]pad=iw+6:ih:0:0:color=black[l];[l][1:v]hstack=inputs=2,scale=640:-2,fps=20" -c:v libx264 -pix_fmt yuv420p -crf 31 -preset veryfast -movflags +faststart ${JSON.stringify(out)}`);
  /* the first frame of the card: both last frames side by side */
  const still = path.join(ROOT, 'records/target/vote_first/combat11-auto-gangs-up-12-6.webp');
  cp.execFileSync('python3', ['-c', 'import sys\nfrom PIL import Image\na=Image.open(sys.argv[1]);b=Image.open(sys.argv[2]);W,H=a.size\nim=Image.new("RGB",(W*2+6,H));im.paste(a,(0,0));im.paste(b,(W+6,0))\nim.resize((396,int(H*396/(W*2+6)))).save(sys.argv[3],"WEBP",quality=70)',
    path.join(TMP, 'before_last.png'), path.join(TMP, 'now_last.png'), still]);
  fs.rmSync(TMP, { recursive: true, force: true });
  console.log(JSON.stringify({ before: a.stats, now: b.stats, mp4: path.relative(ROOT, out), bytes: fs.statSync(out).size, still: path.relative(ROOT, still) }));
})().catch(e => { console.error(e); try { srv.close(); } catch (e2) {} try { fs.unlinkSync(path.join(ROOT, BEFORE_PAGE)); } catch (e3) {} process.exit(1); });
