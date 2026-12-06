#!/usr/bin/env node
// COMBAT THIRTEEN 12/6 -- THE BIG SWING ON THE REAL PAGE, BEFORE AND NOW (VAMILY rules 551 with (g), 530, 562(b); rule 565(d): a real
// picture from the live build). The shipped fight page (phone upright 390 x 844, and a laptop 1280 x 800), a tiny fight (YOU alone
// with the CLAYMORE and the pistol in his bag, three brigands with hatchets), set on the gate's planted board (gates/the_big_swing_gate.js
// LINEUP: one man holding YOU from the north, two more side by side a diagonal step away, his defence high and theirs weak), then
// YOU's one turn played by AUTO's own brain (FIGHT.aiStep), on the page BEFORE this round (git show <before>:slices/BOHEMIA_FIGHT.html)
// and NOW. Two stills each: the board set, and after his turn; a strip says what he did. Writes the VOTE card's picture.
//   node tools/bohemia_combat_thirteen_lineup_stills.js --before <sha>
'use strict';
const fs = require('fs'), path = require('path'), http = require('http'), cp = require('child_process');
const ROOT = path.join(__dirname, '..'), PORT = 8899;
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const BEFORE = arg('--before', 'HEAD'), SEED = +arg('--seed', 9101);
const OUT = path.join(ROOT, 'records/target/combat13'), TMP = path.join(OUT, 'tmp_stills');
const BEFORE_PAGE = 'slices/BOHEMIA_FIGHT_BEFORE_COMBAT_THIRTEEN_STILLS_TMP.html';
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.webp': 'image/webp', '.woff2': 'font/woff2', '.css': 'text/css', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.jpg': 'image/jpeg' };
const srv = http.createServer((rq, rs) => {
  const f = path.join(ROOT, decodeURIComponent(rq.url.split('?')[0]).replace(/^\/+/, ''));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; return rs.end(); }
  rs.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(rs);
});
const COMPANY = [{ name: 'YOU', main: true, background: 'sellsword', level: 5, gear: { main: 'greatsword', off: null, body: 'mail_hauberk', head: 'padded_flat_top_helmet', bag: ['switched_pistol'] } }];
async function shoot(br, page, label, name, vp) {
  const c = await br.newContext({ viewport: vp, deviceScaleFactor: 1, isMobile: vp.width < 600, hasTouch: vp.width < 600 });
  const p = await c.newPage();
  await p.addInitScript((o) => { try { localStorage.clear(); } catch (e) {} window.FIGHT_OPTS = o; },
    { seed: SEED, speed: 1, auto: false, teach: false, met: 5, cap: 1, deploy: false, company: COMPANY, party: { count: 3, faction: 'brigands', days: 30, difficulty: 1 } });
  await p.goto('http://127.0.0.1:' + PORT + '/' + page);
  await p.waitForFunction(() => typeof FIGHT !== 'undefined' && FIGHT.S && FIGHT.S.units && typeof UI !== 'undefined' && UI.board && UI.t0, null, { timeout: 120000 });
  await p.waitForTimeout(1500);
  const set = await p.evaluate(() => {
    const F = FIGHT, S = F.S, T = F._t, you = S.units.filter(u => u.side === 'you' && u.main)[0], them = S.units.filter(u => u.side === 'them');
    S.deploy = false;
    let c = null;
    for (let y = 3; y < S.h - 4 && !c; y++) for (let x = 2; x < S.w - 4 && !c; x++) {
      let open = true;
      for (let dy = -2; dy <= 3 && open; dy++) for (let dx = -1; dx <= 3 && open; dx++) if (!T.passable(x + dx, y + dy) || T.level(x + dx, y + dy) !== 0) open = false;
      if (open) c = { x: x, y: y };
    }
    if (!c) return null;
    them.slice(3).forEach(u => { u.fled = true; });
    const m = them.slice(0, 3), hatchet = F.DB ? null : null;
    const row = (typeof DB !== 'undefined' && DB.weapons) ? DB.weapons.rows.filter(r => r.id === 'hatchet')[0] : null;
    m.forEach(t => { if (row) t.weapon = row; t.ammo = null; t.shield = null; t.bag = []; t.mskill = 25; t.hp = t.hpMax; });
    you.mdef = 30; you.x = c.x; you.y = c.y; m[0].x = c.x; m[0].y = c.y - 1; m[1].x = c.x + 2; m[1].y = c.y + 1; m[2].x = c.x + 2; m[2].y = c.y + 2;
    you.ap = you.apTurn; you.fat = 0; you.turnLog = S.log.length; you.btMoves = 0; you.btSwaps = 0;
    S.order = [you.id].concat(m.map(u => u.id)); S.idx = 0; S.focus = null; S.keep = null;
    window.__L0 = S.log.length; window.__C = c;
    return { c: c, hatchet: !!row };
  });
  if (!set) { await c.close(); return null; }
  /* the camera on them: the page frames what it draws; wait a beat for it */
  await p.waitForTimeout(1200);
  await p.screenshot({ path: path.join(TMP, name + '_a.png') });
  const did = await p.evaluate(() => {
    const F = FIGHT, S = F.S, you = S.units.filter(u => u.side === 'you' && u.main)[0];
    for (let i = 0; i < 8 && F.current() === you && !S.over; i++) F.aiStep(you);
    const L = S.log.slice(window.__L0).filter(e => e.id === you.id);
    const first = L.filter(e => e.t === 'attack' && !e.free && !e.sweep)[0];
    return { lineup: L.filter(e => e.t === 'lineup').map(e => e.pass)[0] || null, held: L.some(e => e.t === 'held'), skill: first ? (first.skill || 'a single blow') : null,
      caught: first ? 1 + L.filter(e => e.t === 'attack' && e.sweep).length : 0, moved: you.x !== window.__C.x || you.y !== window.__C.y, drew: L.some(e => e.t === 'swap') };
  });
  await p.evaluate((o) => {
    const d = document.createElement('div');
    d.style.cssText = 'position:fixed;left:0;right:0;top:0;z-index:99999;background:rgba(0,0,0,.8);color:#fff;font:700 15px/1.3 system-ui,sans-serif;padding:7px 10px;pointer-events:none';
    d.innerHTML = o.label + '<br><span style="font-weight:600;font-size:13px">' + (o.did.lineup ? 'stepped out (' + o.did.lineup + '% clear of the free hit), ' : o.did.moved ? 'walked, ' : 'stayed put, ') + (o.did.skill ? o.did.skill.toUpperCase() + ' reached <b style="color:#ffb36b">' + o.did.caught + (o.did.caught === 1 ? ' man' : ' men') + '</b>' : 'no blow') + (o.did.drew ? ' &middot; drew the pistol' : '') + '</span>';
    document.body.appendChild(d);
  }, { label: label, did: did });
  await p.waitForTimeout(2600);
  await p.screenshot({ path: path.join(TMP, name + '_b.png') });
  await c.close();
  return did;
}
(async () => {
  fs.mkdirSync(TMP, { recursive: true });
  fs.writeFileSync(path.join(ROOT, BEFORE_PAGE), cp.execSync('git show ' + BEFORE + ':slices/BOHEMIA_FIGHT.html', { cwd: ROOT, maxBuffer: 1 << 28 }));
  await new Promise(r => srv.listen(PORT, '127.0.0.1', r));
  let chromium; try { chromium = require('playwright').chromium; } catch (e) { chromium = require('/opt/node22/lib/node_modules/playwright').chromium; }
  const br = await chromium.launch(), res = {};
  try {
    for (const [vp, tag] of [[{ width: 390, height: 844 }, 'phone'], [{ width: 1280, height: 800 }, 'laptop']]) {
      res[tag] = { before: await shoot(br, BEFORE_PAGE, 'BEFORE: AUTO hits the one man holding him', tag + '_before', vp),
                   now: await shoot(br, 'slices/BOHEMIA_FIGHT.html', 'NOW: AUTO lines up the big swing', tag + '_now', vp) };
    }
  } finally { await br.close(); srv.close(); try { fs.unlinkSync(path.join(ROOT, BEFORE_PAGE)); } catch (e) {} }
  /* the card: the phone's two 'after' stills side by side; the laptop's pair beside it in the record folder */
  const py = 'import sys\nfrom PIL import Image\na=Image.open(sys.argv[1]).convert("RGB");b=Image.open(sys.argv[2]).convert("RGB");W,H=a.size\nim=Image.new("RGB",(W*2+6,H));im.paste(a,(0,0));im.paste(b,(W+6,0))\nw=int(sys.argv[4]);im.resize((w,int(H*w/(W*2+6)))).save(sys.argv[3],quality=80)';
  const card = path.join(ROOT, 'records/target/vote_first/combat13-the-big-swing-12-6.webp');
  cp.execFileSync('python3', ['-c', py, path.join(TMP, 'phone_before_b.png'), path.join(TMP, 'phone_now_b.png'), card, '396']);
  const big = path.join(OUT, 'COMBAT13_THE_BIG_SWING_PHONE_12_6.webp'), lap = path.join(OUT, 'COMBAT13_THE_BIG_SWING_LAPTOP_12_6.webp');
  cp.execFileSync('python3', ['-c', py, path.join(TMP, 'phone_before_b.png'), path.join(TMP, 'phone_now_b.png'), big, '786']);
  cp.execFileSync('python3', ['-c', py, path.join(TMP, 'laptop_before_b.png'), path.join(TMP, 'laptop_now_b.png'), lap, '1600']);
  fs.rmSync(TMP, { recursive: true, force: true });
  console.log(JSON.stringify({ res: res, card: path.relative(ROOT, card), phone: path.relative(ROOT, big), laptop: path.relative(ROOT, lap) }));
})().catch(e => { console.error(e); try { srv.close(); } catch (e2) {} try { fs.unlinkSync(path.join(ROOT, BEFORE_PAGE)); } catch (e3) {} process.exit(1); });
