#!/usr/bin/env node
// BESTIARY 9 12/5 -- EVERY BAND A REASON FOR THE CAMP, ON THE GLASS (VAMILY rule 515(b)): the shipped fight page at phone size
// (390 x 844), eight of his men (level 3) with his camp (the cook, the scout, the surgeon) against a band on day 20, both sides on
// AUTO at the song's pace. Two fights on the same seed: a raiders' band (brigands, reason loot: 'They came for what you carry') caught
// the moment their first blow lands on his camp, and a bison herd (reason threat: 'It fights what is in front of it') caught at the
// same round, his camp untouched. Writes the two frames (to the box's temp folder), a side-by-side sheet for the VOTE card (records/target) and what happened by then.
// Nothing in the game reads this.   node tools/bohemia_bestiary_nine_the_camp_frames.js [--seed 3]
'use strict';
const fs = require('fs'), path = require('path'), http = require('http'), cp = require('child_process');
const ROOT = path.join(__dirname, '..'), PORT = 8897;
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const SEED = +arg('--seed', 3);
const OUT = path.join(require('os').tmpdir(), 'bestiary9_camp');   /* the two full frames stay off the site (rule 512: the published site's budget); the card's sheet is small */
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.webp': 'image/webp', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const srv = http.createServer((rq, rs) => {
  const f = path.join(ROOT, decodeURIComponent(rq.url.split('?')[0]).replace(/^\/+/, ''));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; return rs.end(); }
  rs.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(rs);
});
const store = {};
global.window = { localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } } };
require(path.join(ROOT, 'engine/bohemia_people_mix.js')); require(path.join(ROOT, 'engine/bohemia_names.js'));
const CAMP = require(path.join(ROOT, 'engine/bohemia_camp.js'));
['cook', 'scout', 'surgeon'].forEach(id => CAMP.hire(id)); const STAFF = CAMP.staff();
const company = []; for (let i = 0; i < 8; i++) company.push({ background: 'daytaler', level: 3 });

async function one(br, faction, until) {
  const c = await br.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const p = await c.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  const opts = { seed: SEED, speed: 1, auto: true, teach: false, cap: 12, formation: null, company, staff: STAFF, raid: false, party: { count: 9, faction, days: 20, difficulty: 1 } };
  await p.addInitScript(o => { try { localStorage.clear(); } catch (e) {} window.FIGHT_OPTS = o; }, opts);
  await p.goto('http://127.0.0.1:' + PORT + '/slices/BOHEMIA_FIGHT.html');
  await p.waitForFunction(() => typeof FIGHT !== 'undefined' && FIGHT.S && FIGHT.S.units && UI.board && UI.t0, null, { timeout: 90000 });
  const read = () => p.evaluate(() => { const by = {}; FIGHT.S.units.forEach(u => { by[u.id] = u; });
    const onCamp = FIGHT.S.log.filter(e => e.t === 'attack' && by[e.id] && by[e.id].side === 'them' && by[e.to] && by[e.to].staff);
    const all = FIGHT.S.log.filter(e => e.t === 'attack' && by[e.id] && by[e.id].side === 'them' && by[e.to] && by[e.to].side === 'you');
    const first = onCamp[0] ? { who: by[onCamp[0].id].name, kind: by[onCamp[0].id].kind, why: (FIGHT.campReason(by[onCamp[0].id]) || {}).says, to: by[onCamp[0].to].name, role: by[onCamp[0].to].role || 'his camp' } : null;
    const them = FIGHT.S.units.filter(u => u.side === 'them'), r0 = them[0] ? FIGHT.campReason(them[0]) : null;
    return { round: FIGHT.S.round, over: !!FIGHT.S.over, onCamp: onCamp.length, all: all.length, first, reason: r0 && r0.id, says: r0 && r0.says, them: them.length,
      campDead: FIGHT.S.units.filter(u => u.staff && u.dead).length }; });
  const T = Date.now(); let r = await read();
  while (Date.now() - T < 150000 && !r.over && !until(r)) { await p.waitForTimeout(80); r = await read(); }
  const shot = path.join(OUT, 'BESTIARY9_THE_CAMP_' + faction.toUpperCase() + '_12_5.png');
  await p.screenshot({ path: shot });
  await c.close();
  return Object.assign(r, { shot, errs });
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  await new Promise(r => srv.listen(PORT, '127.0.0.1', r));
  let chromium; try { chromium = require('playwright').chromium; } catch (e) { chromium = require('/opt/node22/lib/node_modules/playwright').chromium; }
  const br = await chromium.launch();
  const loot = await one(br, 'brigands', r => r.onCamp > 0);
  const herd = await one(br, 'bison', r => r.round >= Math.max(3, loot.round) && r.all > 0);
  await br.close(); srv.close();
  const sheet = path.join(ROOT, 'records/target/BESTIARY9_EVERY_BAND_A_REASON_12_5.webp');
  cp.execFileSync('python3', ['-c', [
    'import sys', 'from PIL import Image, ImageDraw',
    'a=Image.open(sys.argv[1]).convert("RGB"); b=Image.open(sys.argv[2]).convert("RGB")',
    'W,H=a.size; s=0.5; a=a.resize((int(W*s),int(H*s))); b=b.resize((int(W*s),int(H*s)))',
    'im=Image.new("RGB",(a.width*2+12,a.height),(12,10,9)); im.paste(a,(0,0)); im.paste(b,(a.width+12,0))',
    'im.save(sys.argv[3],"WEBP",quality=80)'].join('\n'), loot.shot, herd.shot, sheet]);
  console.log(JSON.stringify({ seed: SEED, loot, herd, sheet: path.relative(ROOT, sheet) }, null, 1));
})().catch(e => { console.error(e); try { srv.close(); } catch (e2) {} process.exit(1); });
