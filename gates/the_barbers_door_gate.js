/* THE BARBER'S DOOR GATE (RUN TWO, row [the barber's door], 10/16/26; RE-AIMED 12/6 by CHARACTER TEN to VAMILY rule 518(d)).
   His third votes (37i) and his 9/27 note: 'you can only customize your face and portrait at the barber in the
   settlement menu.' AMENDED 12/6 (rule 518(d), 'the barber is the same screen later', rule 263): the barber's chair opens THE
   SAME MAKER he made himself in before the game (engine/bohemia_main_man.js, mode 'barber'), on the man he is now; the alpha's
   old flat face maker (PORTRAIT's sliders on the CHARACTER tab) stays the workshop's, never the game's door.
   On his phone's profile, in the REAL alpha: the settlement screen sits inside it (as the city does, a frame below the top);
   every tier's picture has the barber as a building; tap it, sit in the chair (one battery), tap 'The mirror' and the maker
   opens over the whole glass with DONE at the thumb, on the man he made; a tap on a cut and DONE writes him (look 'main').
   Nothing else in the settlement opens it.
   Run: node gates/the_barbers_door_gate.js */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.dirname(__dirname), PORT = 8871;
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.webp': 'image/webp', '.wav': 'audio/wav', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.txt': 'text/plain' };
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined ? '  [' + x + ']' : '')); };
const srv = http.createServer((rq, rs) => {
  const f = path.join(ROOT, decodeURIComponent(rq.url.split('?')[0]).replace(/^\/+/, ''));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; return rs.end(); }
  rs.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(rs);
});
(async () => {
  await new Promise(r => srv.listen(PORT, '127.0.0.1', r));
  const { chromium } = require('playwright');
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
  const p = await ctx.newPage(); const errs = [];
  await p.goto('http://127.0.0.1:' + PORT + '/slices/BOHEMIA_ALPHA_0_9.html', { waitUntil: 'load' });
  await require(require('path').join(__dirname, '..', 'tools', 'bohemia_open_the_game.js')).openTheGame(p).catch(() => false);   /* RUN EIGHT 12/7, rule 579: the alpha opens on VOTE; its game waits for RUN */
  await p.waitForFunction(() => document.getElementById('portraitCv') && typeof buildFaceEditor === 'function', null, { timeout: 120000 });
  await p.evaluate(() => { const f = document.getElementById('front'); if (f) f.click(); });
  await p.waitForTimeout(800);
  const before = await p.evaluate(() => document.getElementById('faceEd').classList.contains('on'));
  /* the settlement, a frame below the top, the way the city hosts it */
  await p.evaluate(() => { const f = document.createElement('iframe'); f.id = '__settle'; f.src = 'BOHEMIA_SETTLEMENT_SCREEN.html';
    f.style.cssText = 'position:fixed;inset:0;width:390px;height:844px;z-index:99999;border:0;background:#000'; document.body.appendChild(f); });
  let S = null;
  for (let i = 0; i < 120 && !S; i++) { await p.waitForTimeout(250); S = p.frames().find(f => /SETTLEMENT_SCREEN/.test(f.url())); if (S && !(await S.evaluate(() => window.BohemiaSettlement && BohemiaSettlement.ready()).catch(() => false))) S = null; }
  S.on && 0; p.on('pageerror', e => errs.push(e.message));
  for (const tier of ['camp', 'town', 'fortress']) {
    await S.evaluate(t => BohemiaSettlement.open({ place: { tier: t, name: 'X ' + t }, traits: [], batteries: 20 }), tier); await S.waitForTimeout(500);
    const has = await S.evaluate(() => BohemiaSettlement.order().indexOf('barber') >= 0);
    ok(tier + ': the barber is a building in the picture', has);
  }
  await S.evaluate(() => BohemiaSettlement.open({ place: { tier: 'town', name: 'THE WASH, NORTH LAS VEGAS' }, traits: [], batteries: 20 })); await S.waitForTimeout(700);
  ok('nothing in the settlement opened the face maker on its own', !before && !(await p.evaluate(() => document.getElementById('faceEd').classList.contains('on'))));
  const fb = await (await S.frameElement()).boundingBox();
  await S.evaluate(() => BohemiaSettlement.where('barber')); await S.waitForTimeout(200);
  const pt = await S.evaluate(() => BohemiaSettlement.where('barber'));
  await p.mouse.click(fb.x + pt.x, fb.y + pt.y + 20); await S.waitForTimeout(600);
  ok('tap the barber and his chair is offered', (await S.evaluate(() => BohemiaSettlement.state.open)) === 'barber');
  await S.click('#sbody .act:has-text("Sit in the chair")'); await S.waitForTimeout(400);
  /* he made himself before (a made man on the record): the barber opens on him */
  await S.evaluate(() => localStorage.setItem('bohemia.main.v1', JSON.stringify({ look: 'main', name: 'CHUY', parts: { skin: 'tan', hair: 'temple_taper', colour: 'black', beard: 'goatee', mark: null }, made: true, at: Date.now() - 5000 })));
  await S.click('#sbody .act:has-text("The mirror")'); await p.waitForTimeout(2600);
  const mk = await p.evaluate(() => { const w = document.getElementById('mainmaker'); return w ? { up: true, armed: w.dataset.armed === '1', go: (w.querySelector('.go') || {}).textContent || '',
    tiles: w.querySelectorAll('.tile').length, tabs: w.querySelectorAll('.tab').length, faceEd: document.getElementById('faceEd').classList.contains('on') } : { up: false }; });
  const m0 = await S.evaluate(() => window.__MAIN_MAKER ? JSON.parse(JSON.stringify(window.__MAIN_MAKER)) : null);
  ok('sit, tap The mirror: the same maker as the start opens over the whole glass, DONE at the thumb, the old face maker shut', mk.up && mk.armed && mk.go === 'DONE' && mk.tiles >= 5 && mk.tabs >= 6 && !mk.faceEd && m0 && m0.mode === 'barber', JSON.stringify(mk));
  ok('  it opens on the man he is (his parts: ' + (m0 && m0.parts ? m0.parts.hair + ', ' + m0.parts.beard : 'none') + ')', !!m0 && !!m0.parts && m0.parts.hair === 'temple_taper' && m0.parts.beard === 'goatee');
  /* (CHARACTER ELEVEN 12/6, rule 518(a): the chair opens on CLOTHES; the cuts are one real tap on HAIR away) */
  const ht = await p.evaluate(() => { const t = document.querySelector('#mainmaker .tab[data-tab="hair"]'); if (!t) return null; const r = t.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
  if (ht) { await p.touchscreen.tap(ht.x, ht.y); await p.waitForTimeout(600); }
  const cut = await p.evaluate(() => { const t = [...document.querySelectorAll('#mainmaker .tile[data-row="hair"]')].filter(x => !x.classList.contains('on'))[4]; if (!t) return null; const r = t.getBoundingClientRect(); return { v: t.dataset.v, x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
  if (cut) { await p.touchscreen.tap(cut.x, cut.y); await p.waitForTimeout(800); }
  const go = await p.evaluate(() => { const r = document.querySelector('#mainmaker .go').getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
  await p.touchscreen.tap(go.x, go.y); await p.waitForTimeout(1500);
  const rec = await S.evaluate(() => JSON.parse(localStorage.getItem('bohemia.main.v1') || 'null'));
  ok('a tap on a cut and DONE: he is written once with that cut (' + (rec && rec.parts && rec.parts.hair) + '), the chair gone', !!cut && !!rec && rec.look === 'main' && rec.parts && rec.parts.hair === cut.v && rec.name === 'CHUY'
    && !(await p.evaluate(() => !!document.getElementById('mainmaker'))), JSON.stringify(rec));
  await b.close(); srv.close();
  console.log('\nTHE BARBER\'S DOOR GATE: ' + pass + ' ok, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
