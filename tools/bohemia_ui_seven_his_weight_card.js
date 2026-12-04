#!/usr/bin/env node
/* UI SEVEN's VOTE card picture (12/4/26; UI SIX's NEXT (2), UI THREE's sweep 'every box a bar', ask 406): the crew screen's BAG side on
   the demo upright (390 x 844 at 3), his numbers cropped:
     BEFORE (main's crew screen and UI materials, served as they were at origin/main): 'ARMOUR: LIGHT, WALKS FREE' in words
     NOW: the weight a row of his numbers, a man in light and the same man in a coat of plates on a full helm (HEAVIEST, a boot and -1)
   Writes records/target/UI_SEVEN_HIS_WEIGHT_12_4.webp and records/target/vote_first/ui7-his-weight-12-4.webp.
   Run: node tools/bohemia_ui_seven_his_weight_card.js */
'use strict';
const path = require('path'), fs = require('fs'), { spawnSync, execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'records', 'target', 'ui7_his_weight');
const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
const MAIN = {}; ['slices/BOHEMIA_ROSTER_SCREEN.html', 'slices/bohemia_ui_materials.js'].forEach(f => { try { MAIN[path.basename(f)] = execFileSync('git', ['show', 'origin/main:' + f], { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 << 20 }); } catch (e) {} });
async function run(before) {
  const d = await open({ profile: 'phone_portrait', noWorker: true, beforeGoto: before ? async (cdp, pg) => { for (const k of Object.keys(MAIN)) await pg.route(new RegExp(k.replace(/\./g, '\\.') + '$'), r => r.fulfill({ status: 200, contentType: /\.js$/.test(k) ? 'text/javascript' : 'text/html', body: MAIN[k] })); } : null });
  const pg = d.page, fr = d.fr, shots = {}, P = k => path.join(OUT, (before ? 'b_' : 'a_') + k + '.png');
  try {
    for (let i = 0; i < 160; i++) { if (await fr.evaluate(() => typeof MODE !== 'undefined' && MODE === 'city' && !!ctBases()).catch(() => false)) break; await pg.waitForTimeout(500); }
    await pg.waitForTimeout(2500); await pg.evaluate(() => BohemiaPhone.press('crew'));
    let rf = null; for (let i = 0; i < 60; i++) { rf = pg.frames().find(x => /ROSTER_SCREEN/.test(x.url())); if (rf && await rf.evaluate(() => !!window.BohemiaRosterScreen && BohemiaRosterScreen.state.ready).catch(() => false)) break; await pg.waitForTimeout(250); }
    await pg.waitForTimeout(1800);
    if (await rf.evaluate(() => BohemiaRosterScreen.state.view) !== 'bag') { await rf.evaluate(() => { const v = document.getElementById('viewflip'); if (v) v.click(); }); await pg.waitForTimeout(900); }
    const crop = async (k) => { const fb = await (await rf.frameElement()).boundingBox(); const q = await rf.evaluate(() => { const s = document.querySelector('.stats'), w = document.querySelector('.wcls'), a = s.getBoundingClientRect(), b = w ? w.getBoundingClientRect() : a; return { x: Math.min(a.left, b.left), y: a.top, r: Math.max(a.right, b.right), b: Math.max(a.bottom, b.bottom) }; });
      await pg.screenshot({ path: P(k), clip: { x: fb.x, y: Math.max(0, fb.y + q.y - 8), width: Math.min(390, fb.width), height: q.b - q.y + 16 } }); shots[k] = P(k); };
    await crop('light');
    if (!before) { await rf.evaluate(() => { const R = BohemiaRosterScreen, S = R.state, m = S.crew[S.sel]; const it = (k, id) => (BohemiaRoster.itemOf ? BohemiaRoster.itemOf(k, id) : id) || id; m.gear.body = it('body', 'coat_of_plates'); m.gear.head = it('head', 'full_helm'); R.choose(S.sel); }); await pg.waitForTimeout(900); await crop('heavy'); }
  } finally { await d.close(); }
  return shots;
}
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const B = await run(true), A = await run(false);
  const shots = [{ label: 'BEFORE  WORDS', file: B.light }, { label: 'NOW  LIGHT', file: A.light }, { label: 'NOW  HEAVIEST: -1 TILE', file: A.heavy }].filter(x => x.file);
  const py = `
import json, sys
from PIL import Image, ImageDraw, ImageFont
a = json.loads(sys.argv[1]); s = a['shots']
try: F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf', 30)
except Exception: F = ImageFont.load_default()
ims = [(x, Image.open(x['file']).convert('RGB')) for x in s]
ims = [(x, im.resize((im.width // 2, im.height // 2))) for x, im in ims]
W = max(im.width for x, im in ims); G = 16; T = 46
sheet = Image.new('RGB', (W, sum(im.height + T + G for x, im in ims)), (14, 12, 10)); d = ImageDraw.Draw(sheet); Y = 0
for x, im in ims:
    d.text((8, Y + 8), x['label'], fill=(216, 182, 87), font=F); sheet.paste(im, (0, Y + T)); Y += im.height + T + G
sheet.save(a['out'], 'WEBP', quality=82, method=6)
ims[2][1].save(a['first'], 'WEBP', quality=88, method=6)
print(json.dumps({'sheet': [sheet.width, sheet.height], 'first': [0, ims[0][1].height + T + G + ims[1][1].height + T + G + T, ims[2][1].width, ims[2][1].height]}))
`;
  const r = spawnSync('python3', ['-c', py, JSON.stringify({ shots, out: path.join(ROOT, 'records', 'target', 'UI_SEVEN_HIS_WEIGHT_12_4.webp'), first: path.join(ROOT, 'records', 'target', 'vote_first', 'ui7-his-weight-12-4.webp') })], { encoding: 'utf8' });
  console.log(r.stdout.trim(), r.stderr.trim().slice(0, 400));
  for (const x of shots) { try { fs.unlinkSync(x.file); } catch (e) {} } try { fs.rmSync(OUT, { recursive: true, force: true }); } catch (e) {}
})();
