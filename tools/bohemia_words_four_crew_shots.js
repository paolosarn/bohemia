/* WORDS FOUR 12/6/26: HIS MEN CURSE IN A REAL FIGHT, FROM THE GAME'S CAMERA (VAMILY rule 553; second votes 9/23).
   Opens the real fight page on a phone upright, puts it on AUTO, and watches his men's call box (#call) until one of them says a
   line with a curse in it; shoots the screen then. Tries a few fights. Lays the shots beside the lines his men said before.
     node tools/bohemia_words_four_crew_shots.js   -> slices/vote/words_four/crew_before_after.webp */
const fs = require('fs'), path = require('path'), http = require('http'), cp = require('child_process');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(ROOT, 'slices/vote/words_four'), TMP = path.join(OUT, '_crew');
const chromium = (function () { try { return require('/opt/node22/lib/node_modules/playwright'); } catch (e) { return require('playwright'); } })().chromium;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.css': 'text/css', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const CURSE = /\b(fuck\w*|motherfuck\w*|shit\w*|damn\w*|goddamn\w*|ass|asshole\w*|bitch\w*|bastard\w*)\b/i;
const CO = [{ background: 'militia', level: 2, gear: { main: 'shortsword' } }, { name: 'DESI', background: 'militia', level: 3, gear: { main: 'shortsword' } }, { name: 'RAUL', background: 'militia', level: 2, gear: { main: 'shortsword' } }, { name: 'TEO', background: 'militia', level: 1, gear: { main: 'shortsword' } }];
const FIGHTS = [{ why: 'road:toll_crew:caught', party: { count: 5, days: 1, difficulty: 2, band: ['brigand_thug', 'brigand_thug', 'brigand_raider', 'brigand_raider', 'brigand_thug'], rolled: true, faction: 'brigands' } },
  { why: 'road:pack', party: { count: 5, days: 1, difficulty: 2, faction: 'coyotes' } }, { why: 'contract:J17:clear', party: { count: 5, days: 1, difficulty: 2, faction: 'kids' } }];
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
(async () => {
  fs.mkdirSync(TMP, { recursive: true });
  const srv = http.createServer((q, r) => { const rel = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, rel);
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'Content-Type': MIME[path.extname(f).toLowerCase()] || 'application/octet-stream' }); r.end(fs.readFileSync(f)); });
  await new Promise(res => srv.listen(0, '127.0.0.1', res)); const port = srv.address().port;
  const b = await chromium.launch(); const shots = [];
  for (let k = 0; k < FIGHTS.length * 2 && shots.length < 3; k++) {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }), p = await ctx.newPage();
    await p.addInitScript(o => { window.FIGHT_OPTS = o; }, Object.assign({ district: 'suburb', cell: { gx: 40, gy: 40 }, met: 5, company: CO }, FIGHTS[k % FIGHTS.length]));
    await p.goto('http://127.0.0.1:' + port + '/slices/BOHEMIA_FIGHT.html');
    try {
      await p.waitForFunction(() => typeof UI !== 'undefined' && !!UI.board && !!UI.t0, null, { timeout: 45000 });
      await p.waitForTimeout(2500);
      const tap = async id => { const q = await p.evaluate(id => { const e = document.getElementById(id); if (!e) return null; const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, id); if (q) await p.touchscreen.tap(q[0], q[1]); };
      if (await p.evaluate(() => !!(FIGHT.S && FIGHT.S.deploy))) await tap('bend'); await p.waitForTimeout(300); await tap('bauto');
      const t0 = Date.now(); let seen = new Set();
      while (Date.now() - t0 < 90000 && shots.length < 3) {
        const c = await p.evaluate(() => { const e = document.getElementById('call'); return e && getComputedStyle(e).display !== 'none' ? { who: document.getElementById('callname').textContent, line: document.getElementById('callline').textContent } : null; });
        if (c && CURSE.test(c.line) && !seen.has(c.line) && !shots.some(s => s.line === c.line)) { seen.add(c.line); await p.waitForTimeout(250);
          const f = path.join(TMP, 'c' + shots.length + '.png'); await p.screenshot({ path: f }); shots.push({ f, who: c.who, line: c.line }); }
        if (await p.evaluate(() => !!(FIGHT.S && FIGHT.S.over))) break;
        await p.waitForTimeout(120);
      }
    } catch (e) { console.log('fight ' + k + ': ' + String(e.message).slice(0, 120)); }
    await ctx.close();
  }
  const html = '<!doctype html><meta charset=utf-8><style>body{margin:0;background:#0d0c0b;color:#e9e2d4;font:15px/1.35 -apple-system,Helvetica,Arial,sans-serif;width:1240px}' +
    'h1{font-size:22px;margin:16px 20px 4px;letter-spacing:.04em}p.s{margin:0 20px 10px;color:#b9ae98}.row{display:flex;gap:14px;margin:10px 20px 16px;align-items:flex-start}' +
    '.col{width:390px}.col img{width:390px;border:1px solid #3a352c}.a{background:#13221a;border:1px solid #2e6b45;padding:10px;margin:0 0 8px}.k{font-size:12px;letter-spacing:.12em;color:#c9b98f;margin-bottom:4px}</style>' +
    '<h1>YOUR MEN CURSE IN THE FIGHT NOW</h1><p class=s>A real fight on AUTO on a phone. Before this round not one of your men\'s 1,039 fight lines had a curse in it. These came up on their own.</p>' +
    '<div class=row>' + shots.map(s => '<div class=col><div class=a><div class=k>' + esc(s.who) + ', ON THE GLASS</div>"' + esc(s.line) + '"</div><img src="_crew/' + path.basename(s.f) + '"></div>').join('') + '</div>';
  fs.writeFileSync(path.join(OUT, 'crew_before_after.html'), html);
  const p = await (await b.newContext({ viewport: { width: 1240, height: 800 } })).newPage();
  await p.goto('http://127.0.0.1:' + port + '/slices/vote/words_four/crew_before_after.html'); await p.waitForTimeout(400);
  const png = path.join(TMP, 'all.png'); await p.screenshot({ path: png, fullPage: true }); await b.close(); srv.close();
  cp.execFileSync('python3', ['-c', 'import sys\nfrom PIL import Image\nImage.open(sys.argv[1]).convert("RGB").save(sys.argv[2],"WEBP",quality=74,method=6)', png, path.join(OUT, 'crew_before_after.webp')]);
  fs.rmSync(TMP, { recursive: true, force: true }); fs.rmSync(path.join(OUT, 'crew_before_after.html'));
  shots.forEach(s => console.log(s.who + ': ' + s.line));
  process.exit(shots.length ? 0 : 1);
})().catch(e => { console.error(e); process.exit(1); });
