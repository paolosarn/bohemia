#!/usr/bin/env node
/* UI SEVEN's VOTE card picture (12/4/26; VAMILY rule 506(b), Paolo 12/1: 'you can't even get their quest until your renown, your clout,
   is at a certain level... the important people don't think you're important enough to even talk to you'). The demo on his phone
   (390 x 844 at 3, and on its side), a new crew (0 FOLLOWERS), at Caravans, a fortress:
     BEFORE (main's map, town screen and UI materials, served as they were at origin/main): the map's plate says CARAVANS and nothing more
     NOW: the plate carries the red padlock and the number (JOBS 4's 1050); a held finger on it says when its men, stock and jobs come back
       and THE BOSSES TALK AT 1050 FOLLOWERS; the phone's tap in the fortress says the same; the board's label (JOBS 4's line, its keeper
       saying it) wears the padlock, upright and on its side
   Writes records/target/UI_SEVEN_THE_BIG_HOUSES_12_4.webp and records/target/vote_first/ui7-the-big-houses-12-4.webp.
   Run: node tools/bohemia_ui_seven_the_big_houses_card.js */
'use strict';
const path = require('path'), fs = require('fs'), { spawnSync, execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'records', 'target', 'ui7_the_big_houses');
const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
const MAIN = {};
['slices/BOHEMIA_CITY_WORLD.html', 'slices/BOHEMIA_SETTLEMENT_SCREEN.html', 'slices/bohemia_ui_materials.js', 'slices/bohemia_his_map.js'].forEach(f => {
  try { MAIN[path.basename(f)] = execFileSync('git', ['show', 'origin/main:' + f], { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 << 20 }); } catch (e) {} });
const FORT = 'Caravans';

async function run(before, profile) {
  const d = await open({ profile, noWorker: true, beforeGoto: before ? async (cdp, pg) => {
    for (const k of Object.keys(MAIN)) await pg.route(new RegExp(k.replace(/\./g, '\\.') + '$'), route => route.fulfill({ status: 200, contentType: /\.js$/.test(k) ? 'text/javascript' : 'text/html', body: MAIN[k] }));
  } : null });
  const fr = d.fr, pg = d.page, shots = {};
  const P = (k) => path.join(OUT, (before ? 'b_' : 'a_') + profile + '_' + k + '.png');
  try {
    for (let i = 0; i < 160; i++) { if (await fr.evaluate(() => typeof MODE !== 'undefined' && MODE === 'city' && !!ctBases() && !!window.BohemiaBoardShelf && BohemiaBoardShelf.ready()).catch(() => false)) break; await pg.waitForTimeout(500); }
    await pg.waitForTimeout(1500); await d.clearCards().catch(() => {});
    /* the map, standing at the fortress: a crop around its plate */
    if (profile === 'phone_portrait') {
      await fr.evaluate(async (n) => { try { loopClose(); } catch (e) {} await new Promise(r => setTimeout(r, 1200)); try { TOWN_EXIT = null; } catch (e) {}
        const b = ctBases()[n]; city.x = b.x | 0; city.y = b.y | 0; try { CITY_GLIDE.tx = null; } catch (e) {}
        for (let i = 0; i < 20; i++) { try { CONTACT_DEAD.holding = false; } catch (e) {} try { render(); } catch (e) {} await new Promise(r => setTimeout(r, 150)); } }, FORT);
      await d.clearCards().catch(() => {}); await fr.evaluate(() => { try { render(); } catch (e) {} });
      await pg.waitForTimeout(700);
      const fb = await (await fr.frameElement()).boundingBox();
      /* around him: the town's plate steps under his crew's feet when it would cover them, so the crop is the glass's middle */
      const Y = await fr.evaluate(() => (window.MAP_DREW && MAP_DREW.you) ? MAP_DREW.you.y : innerHeight / 2);
      await pg.screenshot({ path: P('map'), clip: { x: fb.x, y: Math.max(0, fb.y + Y - 110), width: Math.min(390, fb.width), height: 240 } }); shots.map = P('map');
      if (!before) {
        await fr.evaluate((n) => { const b = ctBases()[n]; BohemiaHisMap.menu([b.x | 0, b.y | 0], 195, 330); }, FORT);
        await pg.waitForTimeout(500);
        const m = await fr.evaluate(() => { const e = document.getElementById('hismapmenu'); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; });
        if (m) { await pg.screenshot({ path: P('held'), clip: { x: Math.max(0, fb.x + m.x - 40), y: Math.max(0, fb.y + m.y - 30), width: Math.min(390, m.w + 80), height: m.h + 60 } }); shots.held = P('held'); }
        await fr.evaluate(() => { try { BohemiaHisMap.close(); } catch (e) {} });
      }
    }
    /* the fortress's board */
    await fr.evaluate(async (n) => { try { loopClose(); } catch (e) {} const b = ctBases()[n]; loopOpenTown({ name: n, x: b.x | 0, y: b.y | 0, tier: mapTierOf(n) });
      for (let i = 0; i < 40; i++) { await new Promise(r => setTimeout(r, 250)); try { if (LOOP.frame.contentWindow.BohemiaSettlement.state.place.name === n) break; } catch (e) {} }
      await new Promise(r => setTimeout(r, 900)); try { LOOP.frame.contentWindow.document.querySelectorAll('#arrive, .talk, #talk').forEach(el => { el.style.display = 'none'; }); } catch (e) {}
      }, FORT);
    await pg.waitForTimeout(900);
    /* the phone's top line in the fortress, tapped: its words under it (UI SIX's reading, the bosses' line this lane's) */
    if (!before && profile === 'phone_portrait') {
      const ph = await pg.evaluate(async () => { const rd = document.querySelector('#bohphone .stat .rd3'), e = document.getElementById('bohphone'); if (!rd || !e) return null; rd.click(); await new Promise(r => setTimeout(r, 350));
        const a = rd.getBoundingClientRect(), t = document.getElementById('bohroundtip'), b = t && t.getBoundingClientRect().width ? t.getBoundingClientRect() : a;
        const x0 = Math.min(a.left, b.left), y0 = Math.min(a.top, b.top), x1 = Math.max(a.right, b.right), y1 = Math.max(a.bottom, b.bottom); return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 }; });
      if (ph) { await pg.screenshot({ path: P('phone'), clip: { x: Math.max(0, ph.x - 10), y: Math.max(0, ph.y - 10), width: Math.min(390, ph.w + 20), height: ph.h + 20 } }); shots.phone = P('phone'); }
      await pg.evaluate(() => { const t = document.getElementById('bohroundtip'); if (t) t.style.display = 'none'; });   /* its four seconds are up before he reads the board */
    }
    await fr.evaluate(() => { LOOP.frame.contentWindow.BohemiaSettlement._sheet('board'); });
    await pg.waitForTimeout(1200);
    await pg.screenshot({ path: P('board') }); shots.board = P('board');
  } finally { await d.close(); }
  return shots;
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const B = await run(true, 'phone_portrait'), A = await run(false, 'phone_portrait'), S = await run(false, 'phone_landscape');
  const shots = [
    { label: 'BEFORE  MAP: A NAME', file: B.map }, { label: 'NOW  MAP: THE PADLOCK', file: A.map },
    { label: 'NOW  HOLD A FINGER', file: A.held }, { label: 'NOW  THE PHONE, TAPPED', file: A.phone },
    { label: 'NOW  THE BOARD\'S PADLOCK', file: A.board }, { label: 'NOW  ON ITS SIDE', file: S.board }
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
    k = 0.5 if im.width > 1000 or im.height > 1000 else 1.0
    if im.width >= 2000: k = 0.23
    im = im.resize((int(im.width * k), int(im.height * k)))
    if im.width < 585: im = im.resize((585, int(im.height * 585 / im.width)), Image.NEAREST)
    ims.append((x, im))
W = max(i[1].width for i in ims); G = 16; T = 48; R = (len(ims) + 1) // 2
rows = [max(ims[k][1].height for k in range(r * 2, min(len(ims), r * 2 + 2))) for r in range(R)]
sheet = Image.new('RGB', (W * 2 + G, sum(h + T + G for h in rows)), (14, 12, 10)); d = ImageDraw.Draw(sheet)
Y = 0; first = None
for r in range(R):
    for c in range(2):
        k = r * 2 + c
        if k >= len(ims): break
        x, im = ims[k]; X = c * (W + G)
        d.text((X + 8, Y + 8), x['label'], fill=(216, 182, 87), font=F); sheet.paste(im, (X, Y + T))
        if k == 1: first = [X, Y + T, im.width, im.height]
    Y += rows[r] + T + G
sheet.save(a['out'], 'WEBP', quality=80, method=6)
ims[1][1].save(a['first'], 'WEBP', quality=88, method=6)
print(json.dumps({'sheet': [sheet.width, sheet.height], 'first': first}))
`;
  const r = spawnSync('python3', ['-c', py, JSON.stringify({ shots, out: path.join(ROOT, 'records', 'target', 'UI_SEVEN_THE_BIG_HOUSES_12_4.webp'),
    first: path.join(ROOT, 'records', 'target', 'vote_first', 'ui7-the-big-houses-12-4.webp') })], { encoding: 'utf8' });
  console.log(r.stdout.trim(), r.stderr.trim().slice(0, 400));
  for (const x of shots) { try { fs.unlinkSync(x.file); } catch (e) {} }
  try { fs.rmSync(OUT, { recursive: true, force: true }); } catch (e) {}
})();
