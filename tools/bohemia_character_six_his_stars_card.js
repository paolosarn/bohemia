#!/usr/bin/env node
/* ============================================================================
   HIS STARS, PLAINLY: the VOTE card (CHARACTER 6, 11/30/26; VAMILY rule 499(j), Paolo 11/30, note 11: 'stars in melee defense,
   melee offense, and health... ideally I would want him to have stars in fatigue').
   The same three screens on his phone upright (390 x 844, at 2 for a person's eyes), BEFORE (a checkout of the sha before the
   change) beside NOW (this tree): the crew card's eight (RAUL, the stranger's six), the level-up's eight picks (BOOKIE, a level
   waiting), and the first man at the hall as the game lays it (UI 9's fit). The crew screen is opened the game's way
   (engine/bohemia_crew_door.js via tools/bohemia_ui_company_screen_count.js openCrew).
     git worktree add /tmp/before d100429b0
     node tools/bohemia_character_six_his_stars_card.js --before /tmp/before [--squad]
   --squad makes the second card instead: a new game's close-up of his men, before beside now
   (records/target/character/his_stars/CHARACTER_SIX_THE_CLOSE_UP_SAYS_HIS_STARS.webp).
   Writes records/target/character/his_stars/CHARACTER_SIX_HIS_STARS_PLAINLY.webp and its first frame
   records/target/vote_first/character6-his-stars-plainly-11-30.webp (python3 + Pillow turn the page's PNG into WEBP).
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http'), cp = require('child_process');
const ROOT = path.dirname(__dirname);
const T = require(path.join(ROOT, 'tools', 'bohemia_ui_company_screen_count.js'));
const { chromium } = require('playwright');
const arg = k => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
const BEFORE = arg('--before');
if (!BEFORE || !fs.existsSync(path.join(BEFORE, 'engine', 'bohemia_stats.js'))) { console.error('need --before <a checkout of the sha before the change>'); process.exit(2); }
const OUT = path.join(ROOT, 'records/target/character/his_stars'), CARD = path.join(OUT, 'CHARACTER_SIX_HIS_STARS_PLAINLY.webp');
const FIRST = path.join(ROOT, 'records/target/vote_first/character6-his-stars-plainly-11-30.webp');
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.webp': 'image/webp', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav' };
const HOST = '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
  + '<style>html,body{margin:0;height:100%;background:#120e0a}</style></head><body>'
  + '<script>window.BOH_START={picks:function(){return window.__PICKS;}};window.__PICKS=null;</script>'
  + '<script src="engine/bohemia_crew_door.js"></script></body></html>';
function serve(root) {
  const srv = http.createServer((rq, rs) => {
    const u = decodeURIComponent(rq.url.split('?')[0]);
    if (u === '/__host.html') { rs.setHeader('content-type', 'text/html'); return rs.end(HOST); }
    const f = path.join(root, u.replace(/^\/+/, ''));
    if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; return rs.end(); }
    rs.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(rs);
  });
  return new Promise(r => srv.listen(0, '127.0.0.1', () => r(srv)));
}
const PHONE = Object.assign({}, T.PROFILES.phone, { deviceScaleFactor: 2 });
async function shoot(b, root) {
  const srv = await serve(root), port = srv.address().port, out = {};
  const ctx = await b.newContext(PHONE), page = await ctx.newPage();
  const fr = await T.openCrew(page, port);
  const man = n => fr.evaluate(n => { const S = BohemiaRosterScreen.state, i = S.crew.findIndex(m => m.name === n); return '.cell[data-man="' + i + '"]'; }, n);
  await fr.click(await man('RAUL')); await page.waitForTimeout(600);
  out.card = await (await fr.$('#card .stats')).screenshot();
  await fr.click(await man(T.THIRD)); await page.waitForTimeout(600);
  out.levelup = await (await fr.$('#levelup')).screenshot();
  await ctx.close();
  const c2 = await b.newContext(PHONE), p = await c2.newPage();
  await p.goto('http://127.0.0.1:' + port + '/slices/BOHEMIA_SETTLEMENT_SCREEN.html', { waitUntil: 'load' });
  await p.waitForFunction(() => window.BohemiaSettlement && BohemiaSettlement.ready() && window.BohemiaRoster, null, { timeout: 30000 });
  await p.addScriptTag({ url: 'bohemia_ui_no_scroll.js' });
  await p.evaluate(() => BohemiaSettlement.open({ place: { name: 'BLUE DIAMOND', tier: 'town' }, traits: [], day: 1, batteries: 3000 })); await p.waitForTimeout(600);
  const hx = await p.evaluate(() => BohemiaSettlement.where('hall')); if (hx) await p.touchscreen.tap(hx.x, hx.y);
  await p.waitForFunction(() => document.querySelectorAll('#sheet.on .hire .hstats .bst-row').length >= 8, null, { timeout: 20000 }).catch(() => {});
  await p.waitForTimeout(1500);
  const hires = await p.$$('#sheet.on .hire');
  out.hall = await hires[1].screenshot();   /* the second man: two starred stats and one, the trait line short */
  await c2.close(); srv.close();
  return out;
}
const img = buf => 'data:image/png;base64,' + buf.toString('base64');
/* --squad: the new game's close-up of his men (slices/bohemia_the_squad_up_close.js), before beside now: his Wildman's stars */
const SQUAD_HOST = '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0;background:#000}</style></head><body>'
  + '<script src="bohemia_ui_materials.js"></script><script src="bohemia_the_squad_up_close.js"></script></body></html>';
async function squadShot(b, root) {
  const f = path.join(root, 'slices', '__ch6_squad_card.html'); fs.writeFileSync(f, SQUAD_HOST);
  const srv = await serve(root), port = srv.address().port;
  const ctx = await b.newContext(PHONE), p = await ctx.newPage();
  try {
    await p.goto('http://127.0.0.1:' + port + '/slices/__ch6_squad_card.html', { waitUntil: 'load' });
    await p.evaluate(() => BohemiaSquadUpClose.play({ men: [{ name: 'THE WILDMAN', look: 'you', trade: 'wildman', stars: { melee_defense: 2, melee_skill: 1, hp: 3 } }], origin: 'wolf', base: '../engine/' }));
    await p.waitForTimeout(1900);
    const r = await p.evaluate(() => { const a = document.querySelector('#squadup .nm').getBoundingClientRect(), z = document.querySelector('#squadup .st').getBoundingClientRect(); return { x: 0, y: Math.max(0, a.top - 230), width: innerWidth, height: Math.min(innerHeight, z.bottom + 24) - Math.max(0, a.top - 230) }; });
    return await p.screenshot({ clip: r });
  } finally { await ctx.close(); srv.close(); fs.unlinkSync(f); }
}
async function squadCard(b) {
  const was = await squadShot(b, BEFORE), now = await squadShot(b, ROOT);
  const html = '<!doctype html><html><head><meta charset="utf-8"><style>body{margin:0;background:#18150f;color:#e2d6be;font:16px ui-monospace,monospace;width:1000px}'
    + 'h1{font-size:23px;margin:0;padding:18px 20px 4px;letter-spacing:1px}p{margin:0;padding:0 20px;color:#968a74;font-size:15px;line-height:21px}'
    + '.pair{display:flex;gap:20px;padding:14px 20px 16px}figure{margin:0;flex:1}figcaption{font-size:13px;color:#c9b27c;margin:0 0 4px}img{display:block;width:470px;border:1px solid #3b3326}</style></head><body>'
    + '<h1>A NEW GAME\'S CLOSE-UP SAYS HIS STARS IN WORDS</h1>'
    + '<p>The tape that opens a new game showed each man\'s stars as FAT, RES, INI. Now a line a starred stat, most stars first,</p>'
    + '<p>Battle Brothers\' word with yours: his Wildman, \'stars in melee defense, melee offense, and health\'.</p>'
    + '<div class="pair"><figure><figcaption>BEFORE</figcaption><img src="' + img(was) + '"></figure><figure><figcaption>NOW</figcaption><img src="' + img(now) + '"></figure></div></body></html>';
  const ctx = await b.newContext({ viewport: { width: 1000, height: 600 }, deviceScaleFactor: 1 }), p = await ctx.newPage();
  await p.setContent(html, { waitUntil: 'load' });
  const png = path.join(OUT, '_squad.png'); fs.mkdirSync(OUT, { recursive: true });
  await p.screenshot({ path: png, fullPage: true }); await ctx.close();
  const card = path.join(OUT, 'CHARACTER_SIX_THE_CLOSE_UP_SAYS_HIS_STARS.webp'), first = path.join(ROOT, 'records/target/vote_first/character6-the-close-up-says-his-stars-11-30.webp');
  cp.execFileSync('python3', ['-c', ['import sys', 'from PIL import Image', 'im = Image.open(sys.argv[1]).convert("RGB"); im.save(sys.argv[2], "WEBP", quality=90)',
    'f = im.resize((480, round(im.size[1] * 480 / im.size[0])), Image.LANCZOS); f.save(sys.argv[3], "WEBP", quality=86); print("card", im.size, "first", f.size)'].join('\n'), png, card, first], { stdio: 'inherit' });
  fs.unlinkSync(png);
}
(async () => {
  const b = await chromium.launch();
  if (process.argv.includes('--squad')) { await squadCard(b); await b.close(); return; }
  const was = await shoot(b, BEFORE), now = await shoot(b, ROOT);
  const row = (label, a, c) => '<div class="row"><h2>' + label + '</h2><div class="pair"><figure><figcaption>BEFORE</figcaption><img src="' + img(a) + '"></figure>'
    + '<figure><figcaption>NOW</figcaption><img src="' + img(c) + '"></figure></div></div>';
  const html = '<!doctype html><html><head><meta charset="utf-8"><style>'
    + 'body{margin:0;background:#18150f;color:#e2d6be;font:16px ui-monospace,monospace;width:1000px}'
    + 'h1{font-size:23px;margin:0;padding:18px 20px 4px;letter-spacing:1px}p{margin:0;padding:0 20px;color:#968a74;font-size:15px;line-height:21px}'
    + '.row{padding:14px 20px 4px}h2{font-size:15px;color:#968a74;margin:0 0 6px;letter-spacing:1px}'
    + '.pair{display:flex;gap:20px;align-items:flex-start}figure{margin:0;flex:1}figcaption{font-size:13px;color:#c9b27c;margin:0 0 4px}'
    + 'img{display:block;width:470px;image-rendering:pixelated;border:1px solid #3b3326}'
    + '</style></head><body>'
    + '<h1>HIS STARS, PLAINLY: A MAN READ BY HIS STARS</h1>'
    + '<p>Each stat a man has stars in now says its name on its bar, Battle Brothers\' word with yours beside it:</p>'
    + '<p>FATIGUE (stamina), RESOLVE (confidence), INITIATIVE (speed), HITPOINTS (health). The level-up names all eight.</p>'
    + '<p>At the hall his stars sit side by side on top of the stat, where two stars used to read like an arrow.</p>'
    + row('THE CREW CARD (CREW button), HIS PHONE UPRIGHT', was.card, now.card)
    + row('THE LEVEL-UP (a man with a + on his face)', was.levelup, now.levelup)
    + row('THE HALL, AS THE GAME LAYS IT ON HIS PHONE', was.hall, now.hall)
    + '<div style="height:16px"></div></body></html>';
  const ctx = await b.newContext({ viewport: { width: 1000, height: 800 }, deviceScaleFactor: 1 }), p = await ctx.newPage();
  await p.setContent(html, { waitUntil: 'load' });
  fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(path.dirname(FIRST), { recursive: true });
  const png = path.join(OUT, '_card.png');
  await p.screenshot({ path: png, fullPage: true });
  const firstH = await p.evaluate(() => { const r = document.querySelectorAll('.row')[0].getBoundingClientRect(); return Math.round(r.bottom); });
  await b.close();
  cp.execFileSync('python3', ['-c', [
    'import sys', 'from PIL import Image',
    'im = Image.open(sys.argv[1]).convert("RGB"); im.save(sys.argv[2], "WEBP", quality=90)',
    'h = int(sys.argv[4]); f = im.crop((0, 0, im.size[0], h)); w = 480; f = f.resize((w, round(h * w / im.size[0])), Image.LANCZOS); f.save(sys.argv[3], "WEBP", quality=86)',
    'print("card", im.size, "first", f.size)'].join('\n'), png, CARD, FIRST, String(firstH)], { stdio: 'inherit' });
  fs.unlinkSync(png);
})().catch(e => { console.error(e); process.exit(1); });
