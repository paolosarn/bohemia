/* WORDS FOUR 12/6/26: THE WHY LINE, BEFORE AND AFTER, FROM THE GAME'S CAMERA (VAMILY rules 539(f), 552, 553; second votes 9/23
   'show it from the game's camera'). Opens the real fight page on a phone upright, three ways a fight starts (his example, the job
   against the street kids; a road crew that hunted him; a pack on the road), waits for the WHY line on the glass, and shoots it.
   Then lays each shot beside the sentence the game said before (read from main at BEFORE), and writes one card picture.
     node tools/bohemia_words_four_why_shots.js [BEFORE_SHA]   -> slices/vote/words_four/why_before_after.png (and .webp by PIL) */
const fs = require('fs'), path = require('path'), http = require('http'), cp = require('child_process');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(ROOT, 'slices/vote/words_four');
const BEFORE = process.argv[2] || '8989e679e';
const chromium = (function () { try { return require('/opt/node22/lib/node_modules/playwright'); } catch (e) { return require('playwright'); } })().chromium;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.css': 'text/css', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const CO = [{ background: 'militia', level: 2, gear: { main: 'shortsword' } }, { name: 'DESI', background: 'militia', level: 3, gear: { main: 'shortsword' } }, { name: 'RAUL', background: 'militia', level: 2, gear: { main: 'shortsword' } }];
const CASES = [
  { tag: 'A JOB AGAINST THE STREET KIDS (his example)', rule: 'job.kids', opts: { why: 'contract:J17:clear', party: { count: 4, days: 1, difficulty: 1, faction: 'kids' } } },
  { tag: 'A ROAD CREW THAT HUNTED HIM', rule: 'hunted.men', opts: { why: 'road:toll_crew:caught', party: { count: 3, days: 1, difficulty: 1, band: ['brigand_thug', 'brigand_thug', 'brigand_raider'], rolled: true, faction: 'brigands' } } },
  { tag: 'A PACK ON THE ROAD (one of his men says it)', rule: 'road.scavengers', opts: { why: 'road:pack', party: { count: 4, days: 1, difficulty: 1, faction: 'coyotes' } } },
  { tag: 'THE HOUSE ON ITS ROAD (YOUR OWN LINE, card 1.2)', rule: 'road.house.ground', want: /rag tag/, opts: { district: 'industrial', why: 'road:toll', party: { count: 4, days: 1, difficulty: 1, faction: 'house' } } }];
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const old = JSON.parse(cp.execSync('git show ' + BEFORE + ':records/target/bb/fight_reasons.json', { cwd: ROOT }).toString());
  const oldOf = {}; old.rules.forEach(r => { oldOf[r.id] = r; });
  const srv = http.createServer((q, r) => { const rel = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, rel);
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'Content-Type': MIME[path.extname(f).toLowerCase()] || 'application/octet-stream' }); r.end(fs.readFileSync(f)); });
  await new Promise(res => srv.listen(0, '127.0.0.1', res)); const port = srv.address().port;
  const b = await chromium.launch(); const shots = [];
  for (const c of CASES) for (let tries = 0; tries < (c.want ? 8 : 1); tries++) {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }), p = await ctx.newPage(); p.on('pageerror', e => console.log('PAGE ERROR', c.tag, String(e.message).slice(0, 200)));
    await p.addInitScript(o => { window.FIGHT_OPTS = o; }, Object.assign({ district: 'suburb', cell: { gx: 40, gy: 40 }, met: 5, company: CO }, c.opts));
    await p.goto('http://127.0.0.1:' + port + '/slices/BOHEMIA_FIGHT.html');
    await p.waitForFunction(() => typeof UI !== 'undefined' && !!UI.board && !!UI.t0, null, { timeout: 45000 });
    let said = null; const t0 = Date.now();
    while (Date.now() - t0 < 8000 && !said) { said = await p.evaluate(() => UI.whySaid ? JSON.parse(JSON.stringify(UI.whySaid)) : null); if (!said) await p.waitForTimeout(80); }
    await p.waitForFunction(() => { const e = document.getElementById('why'); return e && UI.whySaid && e.textContent.indexOf(UI.whySaid.line.slice(-12)) >= 0; }, null, { timeout: 8000 }).catch(() => {}); await p.waitForTimeout(300);
    const file = path.join(OUT, 'why_' + c.rule.replace(/\W/g, '_') + '.png');
    await p.screenshot({ path: file });
    const o = oldOf[(said && said.rule) || c.rule] || oldOf[c.rule];
    if (c.want && !(said && c.want.test(said.line)) && tries < 7) { await ctx.close(); continue; }
    shots.push({ c, said, file, before: o ? (o.them && o.them.length ? o.them : o.ours) : [] });
    await ctx.close(); break;
  }
  const html = '<!doctype html><meta charset=utf-8><style>body{margin:0;background:#0d0c0b;color:#e9e2d4;font:15px/1.35 -apple-system,Helvetica,Arial,sans-serif;width:1620px}' +
    'h1{font-size:22px;margin:16px 20px 4px;letter-spacing:.04em}p.s{margin:0 20px 10px;color:#b9ae98}.row{display:flex;gap:14px;margin:10px 20px 16px;align-items:flex-start}' +
    '.col{width:390px}.col img{width:390px;border:1px solid #3a352c}.b{background:#2a1714;border:1px solid #6b2a20;padding:10px;margin:0 0 8px}.a{background:#13221a;border:1px solid #2e6b45;padding:10px}' +
    '.k{font-size:12px;letter-spacing:.12em;color:#c9b98f;margin-bottom:4px}</style><h1>THE WHY LINE, BEFORE AND AFTER</h1>' +
    '<p class=s>The real fight page on a phone, three ways a fight starts. Red is what the game said before; green is what it says now, on the glass.</p>' +
    '<div class=row>' + shots.map(s => '<div class=col><div class=k>' + esc(s.c.tag) + '</div><div class=b><div class=k>BEFORE</div>' + s.before.map(l => '"' + esc(l.replace('{boss}', ', boss')) + '"').join('<br>') +
      '</div><div class=a><div class=k>NOW, ON THE GLASS</div>' + esc(s.said ? (s.said.by ? s.said.by + ': ' : '') + '"' + s.said.line + '"' : 'NOTHING SAID') + '</div><img src="' + path.basename(s.file) + '"></div>').join('') + '</div>';
  fs.writeFileSync(path.join(OUT, 'why_before_after.html'), html);
  const ctx = await b.newContext({ viewport: { width: 1620, height: 800 }, deviceScaleFactor: 1 }), p = await ctx.newPage();
  await p.goto('http://127.0.0.1:' + port + '/slices/vote/words_four/why_before_after.html'); await p.waitForTimeout(400);
  await p.screenshot({ path: path.join(OUT, 'why_before_after.png'), fullPage: true });
  await b.close(); srv.close();
  shots.forEach(s => console.log(s.c.tag + ' -> ' + (s.said ? s.said.rule + ' "' + s.said.line + '"' : 'NOTHING')));
})().catch(e => { console.error(e); process.exit(1); });
