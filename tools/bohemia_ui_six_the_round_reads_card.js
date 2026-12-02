#!/usr/bin/env node
/* UI SIX's VOTE card picture (12/2/26; VAMILY rule 504(a)(d), 506(b)): THE ROUND READS AT A GLANCE. The demo on his phone (390 x 844 at 3,
   and on its side), the same moments twice: BEFORE (main as it was: the phone's marks off, the plate deaf to the board) | NOW.
     row 1  a town, the phone's top line: BEFORE the name alone | NOW a man, a pinned note with its jobs, a crate, each with its days
     row 2  two days on, back at that town: the map's plate as he comes (BEFORE 'NEW MEN, NEW STOCK' | NOW '... WORK') and, walking in,
            the marks LIT for what came in
     row 3  NOW: every job taken, the note says when the next comes | NOW: a big place, the padlock, and a tap: the words
     row 4  NOW on its side
   Writes records/target/UI_SIX_THE_ROUND_READS_12_2.webp and records/target/vote_first/ui6-the-round-reads-12-2.webp (row 1, now).
   Run: node tools/bohemia_ui_six_the_round_reads_card.js */
'use strict';
const path = require('path'), fs = require('fs'), { spawnSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'records', 'target', 'ui6_the_round_reads');
const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));

const OPEN_TOWN = async (nm) => {
  try { loopClose(); } catch (e) {}
  const bs = ctBases(), b = bs[nm]; loopOpenTown({ name: nm, x: b.x | 0, y: b.y | 0, tier: mapTierOf(nm) });
  for (let i = 0; i < 40; i++) { await new Promise(r => setTimeout(r, 250)); try { const W = LOOP.frame.contentWindow; if (W.BohemiaSettlement && W.BohemiaSettlement.state && W.BohemiaSettlement.state.place && W.BohemiaSettlement.state.place.name === nm) break; } catch (e) {} }
  await new Promise(r => setTimeout(r, 1500));
  try { const W = LOOP.frame.contentWindow; W.document.querySelectorAll('#arrive, .talk, #talk').forEach(el => { el.style.display = 'none'; }); } catch (e) {}
};
const READ_BOARD = async () => { const W = LOOP.frame.contentWindow; if (W.BohemiaSettlement._sheet) { W.BohemiaSettlement._sheet('board'); W.BohemiaSettlement._sheet('board'); } await new Promise(r => setTimeout(r, 500)); try { loopClose(); } catch (e) {} };
const TAKE_ALL = async () => { const W = LOOP.frame.contentWindow, got = [];
  for (let n = 0; n < 5; n++) { if (W.BohemiaSettlement._sheet) W.BohemiaSettlement._sheet('board'); await new Promise(r => setTimeout(r, 400));
    const row = W.document.querySelector('#sheet .act.client:not([disabled]), #sbody .act.client:not([disabled])'); if (!row) break; row.click(); await new Promise(r => setTimeout(r, 500));
    const b = [].filter.call(W.document.querySelectorAll('#sheet .act, #sbody .act'), x => /Take it|take this one/i.test(x.textContent) && !x.disabled)[0]; if (!b) break; b.click(); got.push(row.dataset.id); await new Promise(r => setTimeout(r, 600)); }
  if (W.BohemiaSettlement._sheet) W.BohemiaSettlement._sheet('board'); return got; };

async function run(before, profile) {
  const d = await open({ profile, noWorker: true, beforeGoto: before ? async (cdp, pg) => {
    await pg.route(/bohemia_phone\.js/, async route => { const r = await route.fetch(); const b = (await r.text()).replace('try { roundPaint(rnd); } catch (e) {}', ''); await route.fulfill({ response: r, body: b }); });
    await pg.route(/BOHEMIA_CITY_WORLD\.html/, async route => { const r = await route.fetch(); const b = (await r.text()).replace('function townWorkNews(name){', 'function townWorkNews(name){ return false;'); await route.fulfill({ response: r, body: b }); });
  } : null });
  const fr = d.fr, pg = d.page, shots = {};
  try {
    for (let i = 0; i < 160; i++) { if (await fr.evaluate(() => typeof MODE !== 'undefined' && MODE === 'city' && !!ctBases() && !!window.TOWN_CLOCK && !!TOWN_CLOCK.data && !!window.BohemiaBoardShelf && BohemiaBoardShelf.ready())) break; await pg.waitForTimeout(500); }
    await pg.waitForTimeout(1500);
    const names = await fr.evaluate(() => { const bs = ctBases(), h = (typeof homeMine === 'function' ? homeMine() : null); return Object.keys(bs).filter(n => n !== h).map(n => [n, mapTierOf(n)]); });
    const town = (names.find(x => x[1] === 'town') || names[0])[0], fort = (names.find(x => x[1] === 'fortress') || names[1])[0];
    const phoneClip = async (h) => { const r = await pg.evaluate(() => { const q = document.getElementById('bohphone').getBoundingClientRect(); return { x: q.left, y: q.top, w: q.width, h: q.height }; });
      return { x: Math.max(0, r.x - 4), y: Math.max(0, r.y - 4), width: Math.min(r.w + 8, 844 - Math.max(0, r.x - 4)), height: Math.min(r.h * (h || 0.32), 260) }; };
    const P = (k) => path.join(OUT, (before ? 'b_' : 'a_') + profile + '_' + k + '.png');
    await fr.evaluate(OPEN_TOWN, town); await pg.waitForTimeout(1200);
    await pg.screenshot({ path: P('phone'), clip: await phoneClip() }); shots.phone = P('phone');
    if (profile === 'phone_portrait') {
      /* row 2: he reads the board and leaves; two days and the board's turn on, the plate as he comes, and the marks as he walks in */
      await fr.evaluate(READ_BOARD);
      const turn = await fr.evaluate((n) => { const now = BohemiaTownClock.now(); return Math.max(2, Math.ceil(BohemiaTownClock.jobsTurnsIn(n, now, (BohemiaBoardShelf.shelf() || {}).refresh_days || 3) / 1440)); }, town);
      const plate = await fr.evaluate(async (a) => { DAY.day = loopDay() + a.k; DAY.min = 8 * 60; daySync(); const bs = ctBases(), b = bs[a.n]; city.x = (b.x | 0) + 2; city.y = (b.y | 0) + 3; setZoomAt(2.2, CVW / 2, CVH / 2); panX = 0; panY = 0;
        for (let i = 0; i < 8; i++) { try { MAP_GROUND.key = ''; } catch (e) {} render(); await new Promise(r => setTimeout(r, 150)); } return townPlateText(a.n); }, { n: town, k: turn });
      await pg.screenshot({ path: P('map'), clip: { x: 0, y: 150, width: 390, height: 430 } }); shots.map = P('map'); shots.plate = plate;
      await fr.evaluate(OPEN_TOWN, town); await pg.waitForTimeout(1200);
      await pg.screenshot({ path: P('lit'), clip: await phoneClip() }); shots.lit = P('lit');
      if (!before) {
        const got = await fr.evaluate(TAKE_ALL); await pg.waitForTimeout(1200); shots.took = got.length;
        await pg.screenshot({ path: P('out'), clip: { x: 0, y: 250, width: 390, height: 594 } }); shots.out = P('out');
        await fr.evaluate(OPEN_TOWN, fort); await pg.waitForTimeout(1200);
        await pg.evaluate(() => { const rd = document.querySelector('#bohphone .stat .rd3'); if (rd) rd.click(); }); await pg.waitForTimeout(300);
        const tr = await pg.evaluate(() => { const t = document.getElementById('bohroundtip'), e = document.getElementById('bohphone'); const a = e.getBoundingClientRect(), b = t ? t.getBoundingClientRect() : a; return { x: Math.min(a.left, b.left) - 4, y: a.top - 4, r: Math.max(a.right, b.right) + 4, b: Math.max(b.bottom, a.top + 90) + 6 }; });
        await pg.screenshot({ path: P('fort'), clip: { x: Math.max(0, tr.x), y: Math.max(0, tr.y), width: Math.min(390, tr.r) - Math.max(0, tr.x), height: tr.b - Math.max(0, tr.y) } }); shots.fort = P('fort');
      }
    }
    shots.town = town; shots.fortName = fort;
  } finally { await d.close(); }
  return shots;
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const B = await run(true, 'phone_portrait'), A = await run(false, 'phone_portrait'), S = await run(false, 'phone_landscape');
  const T = String(A.town).toUpperCase();
  const shots = [
    { label: 'BEFORE  IN ' + T + ': THE NAME', file: B.phone }, { label: 'NOW  NEW MEN 2D, ' + 'JOBS, NEW STOCK 2D', file: A.phone },
    { label: 'BEFORE  BACK LATER: ' + String(B.plate || '').replace(T + ' · ', ''), file: B.map }, { label: 'NOW  ' + String(A.plate || '').replace(T + ' · ', ''), file: A.map },
    { label: 'BEFORE  WALKING IN: NOTHING SAYS SO', file: B.lit }, { label: 'NOW  WALKING IN: WHAT CAME IN, LIT', file: A.lit },
    { label: 'NOW  ' + (A.took || 0) + ' JOBS TAKEN: WHEN THE NEXT', file: A.out }, { label: 'NOW  ' + String(A.fortName).toUpperCase() + ': THE BOSSES WAIT', file: A.fort },
    { label: 'NOW  ON ITS SIDE', file: S.phone }
  ].filter(x => x.file);
  const py = `
import json, sys
from PIL import Image, ImageDraw, ImageFont
a = json.loads(sys.argv[1]); s = a['shots']
try: F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf', 30)
except Exception: F = ImageFont.load_default()
ims = []
for x in s:
    im = Image.open(x['file']).convert('RGB')
    if im.width < 600: im = im.resize((im.width * 2, im.height * 2), Image.NEAREST)
    ims.append((x, im))
W = max(i[1].width for i in ims); G = 16; T = 48; R = (len(ims) + 1) // 2
rows = [max(ims[k][1].height for k in range(r * 2, min(len(ims), r * 2 + 2))) for r in range(R)]
sheet = Image.new('RGB', (W * 2 + G, sum(h + T + G for h in rows)), (14, 12, 10)); d = ImageDraw.Draw(sheet)
Y = 0
for r in range(R):
    for c in range(2):
        k = r * 2 + c
        if k >= len(ims): break
        x, im = ims[k]; X = c * (W + G)
        d.text((X + 8, Y + 8), x['label'], fill=(216, 182, 87), font=F); sheet.paste(im, (X, Y + T))
    Y += rows[r] + T + G
sheet.save(a['out'], 'WEBP', quality=82, method=6)
ims[1][1].save(a['first'], 'WEBP', quality=90, method=6)
print(json.dumps({'sheet': [sheet.width, sheet.height], 'first': [W + G, T, ims[1][1].width, ims[1][1].height]}))
`;
  const r = spawnSync('python3', ['-c', py, JSON.stringify({ shots, out: path.join(ROOT, 'records', 'target', 'UI_SIX_THE_ROUND_READS_12_2.webp'),
    first: path.join(ROOT, 'records', 'target', 'vote_first', 'ui6-the-round-reads-12-2.webp') })], { encoding: 'utf8' });
  console.log(r.stdout.trim(), r.stderr.trim().slice(0, 400));
  for (const x of shots) { try { fs.unlinkSync(x.file); } catch (e) {} x.file = path.basename(x.file); }
  try { fs.rmdirSync(OUT); } catch (e) {}
  console.log(JSON.stringify({ before: { plate: B.plate }, now: { plate: A.plate, took: A.took, fort: A.fortName } }));
})();
