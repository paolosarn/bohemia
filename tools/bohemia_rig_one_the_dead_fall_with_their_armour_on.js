#!/usr/bin/env node
/* RIG ONE [armour falls] (VAMILY rule 578, Paolo 12/7, his screenshot records/paolo_screens/BOHEMIA_PAOLO_DEAD_MANS_ARMOUR_FLOATS_12_7_26.jpg:
   'Look at this bro, when mfs die their armor floats above them, so fucking bad').

   THE PICTURE, BEFORE AND AFTER (rule 565(d): a real picture from the live build, at a phone's size and a laptop's). The fight's own page
   (slices/BOHEMIA_FIGHT.html), seed 7, his company each in a police riot helmet and a police vest (the darkest pieces, the ones in his
   picture), the CPU slowed 4x (his phone's profile; --throttle N slows it more, so a build from before RIG ONE, which has no switch, turns the slow device's way
   on itself after two slow reads, the way his screenshot was made). Four of his men die,
   one falling each way (toward the glass, to the side, away, on the diagonal); the fall plays whole; each dead man is photographed
   where he lies, and the four go on one card.

     node tools/bohemia_rig_one_the_dead_fall_with_their_armour_on.js --tag BEFORE|AFTER [--out DIR] [--root DIR] [--profile phone|laptop] [--throttle 4]
     node tools/bohemia_rig_one_the_dead_fall_with_their_armour_on.js --vote   (the VOTE card from both runs' pictures)

   Writes DIR/<TAG>_<profile>.png (the card) and DIR/<TAG>_<profile>_<face>.png (each man). DIR defaults to
   records/target/rig/the_dead_fall_with_their_armour_on. --root serves another checkout (the BEFORE from the commit before the fix). */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const arg = (k, d) => { const a = process.argv.find(x => x.startsWith('--' + k + '=')); if (a) return a.slice(k.length + 3); const i = process.argv.indexOf('--' + k); return i > 0 && process.argv[i + 1] && !process.argv[i + 1].startsWith('--') ? process.argv[i + 1] : d; };
const ROOT = path.resolve(arg('root', path.join(__dirname, '..')));
const OUT = path.resolve(arg('out', path.join(__dirname, '..', 'records/target/rig/the_dead_fall_with_their_armour_on')));
const TAG = arg('tag', 'AFTER'), ONLY = arg('profile', ''), SLOW = +arg('throttle', 4);
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.css': 'text/css', '.jpg': 'image/jpeg' };
const PROFILES = {
  phone: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, hasTouch: true, isMobile: true },
  laptop: { viewport: { width: 1366, height: 768 }, deviceScaleFactor: 1, hasTouch: false, isMobile: false } };
const FACES = [[0, 'TOWARD THE GLASS'], [2, 'TO THE SIDE'], [4, 'AWAY'], [7, 'ON THE DIAGONAL']];
const HEAD = 'nasal_helmet', BODY = 'basic_mail_shirt';   /* a police riot helmet and a police vest (the armour gate's pair) */
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function until(p, fn, a, ms) { const t = Date.now(); for (;;) { try { const v = await p.evaluate(fn, a); if (v) return v; } catch (e) {} if (Date.now() - t > (ms || 30000)) return null; await sleep(250); } }
function serve() {
  const srv = http.createServer((rq, rs) => {
    const f = path.join(ROOT, decodeURIComponent(rq.url.split('?')[0]).replace(/^\/+/, ''));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; return rs.end(); }
    rs.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream'); rs.setHeader('content-length', fs.statSync(f).size);
    if (rq.method === 'HEAD') return rs.end();
    fs.createReadStream(f).pipe(rs);
  });
  return new Promise(r => srv.listen(0, '127.0.0.1', () => r(srv)));
}
async function company(b, base) {
  const ctx = await b.newContext(PROFILES.laptop);
  await ctx.addInitScript(() => { try { ['bohemia.company.v1', 'bohemia.company.line.v1', 'bohemia.hired.v1', 'bohemia.climb.v1', 'bohemia.bag.v1'].forEach(k => localStorage.removeItem(k)); } catch (e) {} });
  const p = await ctx.newPage();
  await p.goto(base + '/slices/BOHEMIA_ROSTER_SCREEN.html', { waitUntil: 'load' });
  await until(p, () => window.BohemiaRosterScreen && BohemiaRosterScreen.state.crew.length > 0 && window.BohemiaWear && BohemiaWear.ready(), null, 60000);
  const co = await p.evaluate(([h, bd]) => { const S = BohemiaRosterScreen.state; S.crew.forEach(m => { m.gear.head = BohemiaRoster.itemOf('head', h); m.gear.body = BohemiaRoster.itemOf('body', bd); }); return BohemiaRoster.company(S.crew); }, [HEAD, BODY]);
  await ctx.close();
  return co;
}
async function shoot(b, base, co, prof) {
  const ctx = await b.newContext(PROFILES[prof]);
  const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
  const cdp = await ctx.newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', { rate: SLOW });
  await p.addInitScript(c => { window.FIGHT_OPTS = { seed: 7, speed: 1, company: c.slice(0, 8) }; }, co);
  await p.goto(base + '/slices/BOHEMIA_FIGHT.html', { waitUntil: 'load' });
  await until(p, () => typeof FIGHT !== 'undefined' && FIGHT.S && FIGHT.S.units && FIGHT.S.units.length > 0, null, 120000);
  await until(p, () => ((BohemiaWear.seen.fight || {})['head:riot_helmet'] | 0) > 20, null, 90000);
  /* the slow device's way, every profile: the pictures read off the thread from here (the game turns it on itself after two slow
     reads; the switch makes it the same on every box; a build from before RIG ONE has no switch and goes its own way) */
  await p.evaluate(() => { BohemiaWear.offThread = true; });
  await sleep(4000);
  /* four of his men, each turned one way and struck dead where he stands; the fall plays whole (three keys a beat) and he lies */
  const ids = await p.evaluate(faces => {
    const mine = FIGHT.S.units.filter(v => v.side === 'you' && v.headRow && FIGHT.onField(v));
    return faces.map((f, i) => { const v = mine[i + 1] || mine[i]; return v ? v.id : null; });
  }, FACES.map(f => f[0]));
  /* each laid on a tile of his own on the glass (passable, nobody within two tiles, the four apart), so each picture is one dead man */
  await p.evaluate(([ids, faces]) => {
    const S = FIGHT.S, c = document.querySelector('canvas'), r = c.getBoundingClientRect(), taken = [];
    const near = (x, y, d) => S.units.some(u => !ids.includes(u.id) && (FIGHT.onField(u) || u.dead || u.down) && Math.max(Math.abs(u.x - x), Math.abs(u.y - y)) <= d) || taken.some(t => Math.max(Math.abs(t[0] - x), Math.abs(t[1] - y)) <= 3);
    const seen = (x, y) => { const X = sx((x + .5) * UI.tw), Y = sy((y + .9) * UI.th), h = manH(); return X > h * 1.2 && X < r.width - h * 1.2 && Y > h * 1.6 && Y < r.height - h * 0.8; };
    ids.forEach((id, i) => { const v = FIGHT.byId(id); if (!v) return;
      let best = null;
      for (let y = 0; y < S.h && !best; y++) for (let x = 0; x < S.w && !best; x++) if (FIGHT._t.passable(x, y) && !near(x, y, 2) && seen(x, y)) best = [x, y];
      if (best) { v.x = best[0]; v.y = best[1]; taken.push(best); }
      v._face = faces[i]; v.dead = true; v.seenFall = true; v._fallAt = performance.now(); });
  }, [ids, FACES.map(f => f[0])]);
  await sleep(6000);
  const shots = [];
  for (let i = 0; i < ids.length; i++) {
    const clip = await p.evaluate(id => { const v = FIGHT.byId(id), c = document.querySelector('canvas'), r = c.getBoundingClientRect();
      const X = sx((dx(v) + .5) * UI.tw), feet = sy((dy(v) + .9) * UI.th), h = manH();
      const w = h * 2.1, hh = h * 1.9;
      return { x: Math.max(0, r.left + X - w / 2), y: Math.max(0, r.top + feet - hh * 0.72), width: w, height: hh }; }, ids[i]);
    const f = path.join(OUT, TAG + '_' + prof + '_' + FACES[i][0] + '.png');
    await p.screenshot({ path: f, clip });
    shots.push({ f, label: FACES[i][1] });
  }
  const off = await p.evaluate(() => BohemiaWear.readsOffThread ? BohemiaWear.readsOffThread() : null);
  console.log('  ' + prof + ' the dead: ' + JSON.stringify(await p.evaluate(ids => ids.map(id => { const v = FIGHT.byId(id), a = BohemiaWear.at[id]; return { id, face: v._face, at: a ? { lie: a.lie, ang: a.ang, kl: a.kl, d: a.d } : null }; }), ids)));
  await ctx.close();
  return { shots, off, errs };
}
async function card(b, rows, file, title) {
  const ctx = await b.newContext({ viewport: { width: 1200, height: 400 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  const img = f => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
  const html = '<body style="margin:0;background:#141210;color:#e8dcc4;font:600 18px/1.2 Helvetica,Arial,sans-serif;padding:14px">'
    + '<div style="font-size:22px;margin:0 0 10px">' + title + '</div>'
    + rows.map(r => '<div style="display:flex;gap:10px;margin:0 0 10px;align-items:flex-start"><div style="width:120px;font-size:16px;padding-top:6px">' + r.name + '</div>'
      + r.shots.map(s => '<figure style="margin:0;text-align:center"><img style="height:220px;image-rendering:pixelated;border:2px solid #4a4238" src="' + img(s.f) + '"><figcaption style="font-size:13px;opacity:.8">' + s.label + '</figcaption></figure>').join('') + '</div>').join('')
    + '</body>';
  await p.setContent(html);
  await sleep(300);
  const h = await p.evaluate(() => document.body.scrollHeight), w = await p.evaluate(() => document.body.scrollWidth);
  await p.setViewportSize({ width: Math.max(600, w), height: h });
  await p.screenshot({ path: file, fullPage: true });
  await ctx.close();
}
/* --vote: the VOTE card from the two runs' pictures, BEFORE left and AFTER right, the phone's four dead men then the laptop's, words over
   each pair; written as a webp where the VOTE tab reads it (records/target/RIG_ONE_THE_DEAD_FALL_WITH_THEIR_ARMOUR_ON_12_7.webp) */
async function voteCard(b) {
  const rows = [];
  for (const prof of ['phone', 'laptop']) for (const [f, label] of FACES) {
    const bf = path.join(OUT, 'BEFORE_' + prof + '_' + f + '.png'), af = path.join(OUT, 'AFTER_' + prof + '_' + f + '.png');
    if (fs.existsSync(bf) && fs.existsSync(af)) rows.push({ label: (prof === 'phone' ? 'PHONE' : 'LAPTOP') + ', HE FALLS ' + label, b: fs.readFileSync(bf).toString('base64'), a: fs.readFileSync(af).toString('base64') });
  }
  const ctx = await b.newContext({ viewport: { width: 800, height: 600 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  const url = await p.evaluate(async rows => {
    const load = s => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = 'data:image/png;base64,' + s; });
    const W = 300, H = 272, pad = 10, head = 54, lab = 22, c = document.createElement('canvas');
    c.width = pad * 3 + W * 2; c.height = head + rows.length * (H + lab + pad) + pad;
    const g = c.getContext('2d'); g.fillStyle = '#141210'; g.fillRect(0, 0, c.width, c.height); g.imageSmoothingEnabled = false;
    g.fillStyle = '#e8dcc4'; g.font = '700 20px Helvetica, Arial, sans-serif'; g.textBaseline = 'top';
    g.fillText('BEFORE', pad, 8); g.fillText('AFTER', pad * 2 + W, 8);
    g.font = '600 13px Helvetica, Arial, sans-serif'; g.fillStyle = '#b8a888';
    g.fillText('his armour stands where he stood', pad, 33); g.fillText('his armour falls with him', pad * 2 + W, 33);
    for (let i = 0; i < rows.length; i++) {
      const y = head + i * (H + lab + pad), [bi, ai] = await Promise.all([load(rows[i].b), load(rows[i].a)]);
      g.fillStyle = '#e8dcc4'; g.font = '600 14px Helvetica, Arial, sans-serif'; g.fillText(rows[i].label, pad, y + 3);
      [[bi, pad], [ai, pad * 2 + W]].forEach(([im, x]) => { const k = Math.min(W / im.width, H / im.height), w = im.width * k, h = im.height * k;
        g.drawImage(im, x + (W - w) / 2, y + lab + (H - h) / 2, w, h); g.strokeStyle = '#4a4238'; g.lineWidth = 2; g.strokeRect(x + 1, y + lab + 1, W - 2, H - 2); });
    }
    return c.toDataURL('image/webp', 0.88);
  }, rows);
  const f = path.join(__dirname, '..', 'records/target/RIG_ONE_THE_DEAD_FALL_WITH_THEIR_ARMOUR_ON_12_7.webp');
  fs.writeFileSync(f, Buffer.from(url.split(',')[1], 'base64'));
  await ctx.close();
  console.log('the VOTE card: ' + path.relative(process.cwd(), f) + ' (' + rows.length + ' pairs)');
}
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  if (process.argv.includes('--vote')) { const { chromium } = require('playwright'), b = await chromium.launch(); try { await voteCard(b); } finally { await b.close(); } return; }
  const srv = await serve(), base = 'http://127.0.0.1:' + srv.address().port;
  const { chromium } = require('playwright');
  const b = await chromium.launch();
  try {
    const co = await company(b, base), rows = [];
    for (const prof of ['phone', 'laptop']) {
      if (ONLY && ONLY !== prof) continue;
      const r = await shoot(b, base, co, prof);
      console.log(TAG + ' ' + prof + ': ' + r.shots.length + ' dead men photographed; pictures read off the thread: ' + JSON.stringify(r.off) + (r.errs.length ? '; THREW ' + r.errs.slice(0, 2).join(' | ') : ''));
      rows.push({ name: prof === 'phone' ? 'PHONE' : 'LAPTOP', shots: r.shots });
    }
    const f = path.join(OUT, TAG + '.png');
    await card(b, rows, f, TAG + (TAG === 'BEFORE' ? ': THE DEAD MAN\'S ARMOUR STAYS WHERE HE STOOD' : ': THE ARMOUR FALLS WITH HIM'));
    console.log('card: ' + path.relative(process.cwd(), f));
  } finally { await b.close(); srv.close(); }
})().catch(e => { console.error(e); process.exit(1); });
