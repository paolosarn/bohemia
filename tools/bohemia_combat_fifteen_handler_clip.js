#!/usr/bin/env node
// COMBAT FIFTEEN 12/13 -- KILL THE HANDLER, HIS EXACT CASE, BEFORE AND NOW (VAMILY rule 639(a), ask row 1133; Paolo 12/13: 'he was like
// one tile away. And then I pressed auto, and then he went back to attack the robots'). The shipped fight page at phone size
// (390 x 844), THE FILTER's band as his row hands it (the keeper and his robots), the same seed twice: his main man with a club two
// tiles from the keeper, robots round him, AUTO pressed. LEFT the rule off (ours.kill_the_handler.on false: the brain as it was),
// RIGHT the page now. The robots beside him are slowed for the clip only (their free swings miss), so the push is seen getting through.
// A strip over each says which. Writes records/target/combat_fifteen/: one side-by-side mp4, its first and last frames, and the two
// clips' last frames. Nothing in the game reads this.
//   node tools/bohemia_combat_fifteen_handler_clip.js [--seed 3] [--secs 14]
'use strict';
const fs = require('fs'), path = require('path'), http = require('http'), cp = require('child_process');
const ROOT = path.join(__dirname, '..'), PORT = 8913;
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const SEED = +arg('--seed', 3), SECS = +arg('--secs', 14);
const OUT = path.join(ROOT, 'records/target/combat_fifteen'), TMP = path.join(OUT, 'tmp_clip');
const BAND = ['necromancer', 'wiederganger', 'wiederganger', 'armored_wiederganger', 'armored_wiederganger', 'armored_wiederganger', 'armored_wiederganger', 'armored_wiederganger', 'armored_wiederganger'];
const COMPANY = [
  { name: 'YOU', main: true, background: 'butcher', level: 4, gear: { main: 'bludgeon', bag: [] } },
  { name: 'RAUL', background: 'hunter', level: 3, gear: { main: 'light_crossbow', bag: ['bludgeon'] } },
  { name: 'TINA', background: 'butcher', level: 3, gear: { main: 'bludgeon', bag: [] } }];
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.webp': 'image/webp', '.woff2': 'font/woff2', '.css': 'text/css', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav' };
const srv = http.createServer((rq, rs) => {
  const f = path.join(ROOT, decodeURIComponent(rq.url.split('?')[0]).replace(/^\/+/, ''));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; return rs.end(); }
  rs.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(rs);
});
async function record(br, on, label, name) {
  const dir = path.join(TMP, name); fs.mkdirSync(dir, { recursive: true });
  const c = await br.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, recordVideo: { dir: dir, size: { width: 390, height: 844 } } });
  const p = await c.newPage();
  await p.addInitScript((o) => { try { localStorage.clear(); } catch (e) {} window.FIGHT_OPTS = o; },
    { seed: SEED, speed: 1, auto: false, teach: false, deploy: false, company: COMPANY, band: BAND, boss: { kind: 'necromancer', name: 'THE FILTER', hp_x: 4, weapon: "Butcher's Cleaver", look: 'boss_filter_0' } });
  const t0 = Date.now();
  await p.goto('http://127.0.0.1:' + PORT + '/slices/BOHEMIA_FIGHT.html');
  await p.waitForFunction(() => typeof FIGHT !== 'undefined' && FIGHT.S && FIGHT.S.units && FIGHT.S.units.length && typeof UI !== 'undefined' && UI.board && UI.t0, null, { timeout: 120000 });
  await p.waitForTimeout(2500);
  /* his case: the keeper where the board put him, his main man two tiles in front of him, three robots round his man, the rest off */
  const placed = await p.evaluate((on) => {
    DB.ours.kill_the_handler.value.on = on;
    const S = FIGHT.S, me = S.units.filter(u => u.side === 'you' && u.main)[0], K = S.units.filter(u => u.boss)[0], R = S.units.filter(u => u.side === 'them' && !u.boss);
    const dx = me.x < K.x ? -1 : 1, free = (x, y) => FIGHT._t.passable(x, y);
    let kx = K.x, ky = K.y;
    const spots = (x, y) => [[x + 2 * dx, y], [x + dx, y - 1], [x + dx, y + 1], [x + 3 * dx, y], [x + dx, y]];
    for (let yy = 2; yy < S.h - 2 && !spots(kx, ky).every(q => free(q[0], q[1])); yy++) { ky = yy; }
    K.x = kx; K.y = ky; const sp = spots(kx, ky);
    S.units.forEach(u => { if (u !== me && u !== K && R.indexOf(u) > 2) u.fled = true; if (u.side === 'you' && u !== me) u.fled = true; });
    me.x = sp[0][0]; me.y = sp[0][1]; R[0].x = sp[1][0]; R[0].y = sp[1][1]; R[1].x = sp[2][0]; R[1].y = sp[2][1]; R[2].x = sp[3][0]; R[2].y = sp[3][1];
    R.slice(0, 3).forEach(r => { r.mskill = -200; });
    me.armB = me.armBMax = 160; me.armH = me.armHMax = 160;
    S.order = [me.id].concat(S.units.filter(v => v !== me && !v.fled).map(v => v.id)); S.idx = 0; me.ap = me.apTurn; me.fat = 0; me.begun = true; S.focus = null; S.keep = null;
    try { if (typeof redraw === 'function') redraw(); } catch (e) {}
    return { me: [me.x, me.y], K: [K.x, K.y], R: R.slice(0, 3).map(r => [r.x, r.y]) };
  }, on);
  await p.evaluate((label) => {
    const d = document.createElement('div');
    d.style.cssText = 'position:fixed;left:0;right:0;top:0;z-index:99999;background:rgba(0,0,0,.78);color:#fff;font:700 15px/1.25 system-ui,sans-serif;padding:6px 10px;pointer-events:none';
    document.body.appendChild(d);
    const draw = () => { const S = FIGHT.S, me = S.units.filter(u => u.main)[0], K = S.units.filter(u => u.boss)[0];
      const his = S.log.filter(e => e.id === me.id && e.t === 'attack' && !e.free), onK = his.filter(e => e.to === K.id).length, onR = his.length - onK;
      d.innerHTML = label + '<br><span style="font-weight:600;font-size:13px">his blows: on the keeper <b style="color:#7dff8a">' + onK + '</b> &middot; on a robot <b style="color:#ff6b5b">' + onR + '</b>' + (S.log.some(e => e.id === me.id && e.t === 'push') ? ' &middot; <b style="color:#ffd36b">PUSHED THROUGH</b>' : '') + '</span>';
      if (!S.over) setTimeout(draw, 150); };
    draw();
  }, label);
  const tPlay = Date.now() - t0;
  await p.screenshot({ path: path.join(TMP, name + '_first.png') });
  await p.evaluate(() => { try { document.getElementById('bauto').click(); } catch (e) {} });
  await p.waitForTimeout(SECS * 1000);
  await p.screenshot({ path: path.join(TMP, name + '_last.png') });
  const stats = await p.evaluate(() => { const S = FIGHT.S, me = S.units.filter(u => u.main)[0], K = S.units.filter(u => u.boss)[0];
    return { his: S.log.filter(e => e.id === me.id && (e.t === 'attack' || e.t === 'push' || e.t === 'step' || e.t === 'held')).slice(0, 6).map(e => e.t + (e.to != null ? (e.to === K.id ? '>KEEPER' : '>robot') : '')), keeperHp: K.hp, keeperHpMax: K.hpMax }; });
  const vid = await p.video().path();
  await c.close();
  const mp4 = path.join(TMP, name + '.mp4');
  cp.execSync(`ffmpeg -y -loglevel error -ss ${(tPlay / 1000).toFixed(2)} -i ${JSON.stringify(vid)} -t ${SECS} -c:v libx264 -pix_fmt yuv420p -crf 28 -preset veryfast ${JSON.stringify(mp4)}`);
  return { mp4, stats, placed };
}
(async () => {
  fs.mkdirSync(TMP, { recursive: true });
  await new Promise(r => srv.listen(PORT, '127.0.0.1', r));
  let chromium; try { chromium = require('playwright').chromium; } catch (e) { chromium = require('/opt/node22/lib/node_modules/playwright').chromium; }
  const br = await chromium.launch();
  let a, b;
  try {
    a = await record(br, false, 'BEFORE: one tile from the keeper, AUTO', 'before');
    b = await record(br, true, 'NOW: one tile from the keeper, AUTO', 'now');
  } finally { await br.close(); srv.close(); }
  const out = path.join(OUT, 'COMBAT15_KILL_THE_HANDLER_BEFORE_NOW_12_13.mp4');
  cp.execSync(`ffmpeg -y -loglevel error -i ${JSON.stringify(a.mp4)} -i ${JSON.stringify(b.mp4)} -filter_complex "[0:v][1:v]hstack=inputs=2[v]" -map "[v]" -c:v libx264 -pix_fmt yuv420p -crf 28 -preset veryfast ${JSON.stringify(out)}`);
  cp.execSync(`ffmpeg -y -loglevel error -sseof -0.2 -i ${JSON.stringify(out)} -frames:v 1 -q:v 4 ${JSON.stringify(path.join(OUT, 'COMBAT15_KILL_THE_HANDLER_BEFORE_NOW_12_13_last.png'))}`);
  fs.copyFileSync(path.join(TMP, 'before_first.png'), path.join(OUT, 'COMBAT15_HIS_CASE_BEFORE_first.png'));
  fs.copyFileSync(path.join(TMP, 'before_last.png'), path.join(OUT, 'COMBAT15_HIS_CASE_BEFORE_last.png'));
  fs.copyFileSync(path.join(TMP, 'now_last.png'), path.join(OUT, 'COMBAT15_HIS_CASE_NOW_last.png'));
  console.log(JSON.stringify({ before: a.stats, now: b.stats, placed: a.placed, out }, null, 1));
  try { fs.rmSync(TMP, { recursive: true, force: true }); } catch (e) {}
})().catch(e => { console.error(e); process.exit(1); });
