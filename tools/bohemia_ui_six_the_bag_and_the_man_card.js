#!/usr/bin/env node
/* UI SIX's VOTE card picture (12/2/26; VAMILY rule 508, Paolo 12/2: 'you keep trying to have the inventory and level up perk choice on the
   same screen, it should be toggle for real'). The demo on his phone (390 x 844 at 3, and on its side), the crew screen through the phone's
   CREW, his first man given a level and six pieces put in the stash:
     BEFORE (main's crew screen, served as it was at origin/main): the level-up picks on him and the stash beside them, the PERK a tab of the stash
     NOW: the BAG side (his numbers and the stash), the LEVEL UP side (his numbers as the picks, no stash), and after RAISE THEM his perks
   Writes records/target/UI_SIX_THE_BAG_AND_THE_MAN_12_2.webp and records/target/vote_first/ui6-the-bag-and-the-man-12-2.webp.
   Run: node tools/bohemia_ui_six_the_bag_and_the_man_card.js */
'use strict';
const path = require('path'), fs = require('fs'), { spawnSync, execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'records', 'target', 'ui6_the_bag_and_the_man');
const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
const MAIN_ROSTER = (() => { try { return execFileSync('git', ['show', 'origin/main:slices/BOHEMIA_ROSTER_SCREEN.html'], { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 << 20 }); } catch (e) { return null; } })();

async function run(before, profile) {
  const d = await open({ profile, noWorker: true, beforeGoto: before && MAIN_ROSTER ? async (cdp, pg) => {
    await pg.route(/BOHEMIA_ROSTER_SCREEN\.html/, route => route.fulfill({ status: 200, contentType: 'text/html', body: MAIN_ROSTER }));
  } : null });
  const fr = d.fr, pg = d.page, shots = {};
  const P = (k) => path.join(OUT, (before ? 'b_' : 'a_') + profile + '_' + k + '.png');
  try {
    for (let i = 0; i < 160; i++) { if (await fr.evaluate(() => typeof MODE !== 'undefined' && MODE === 'city' && !!ctBases())) break; await pg.waitForTimeout(500); }
    await pg.waitForTimeout(2500);
    await pg.evaluate(() => BohemiaPhone.press('crew'));
    let rf = null; for (let i = 0; i < 60; i++) { rf = pg.frames().find(x => /ROSTER_SCREEN/.test(x.url())); if (rf && await rf.evaluate(() => !!window.BohemiaRosterScreen && BohemiaRosterScreen.state.ready).catch(() => false)) break; await pg.waitForTimeout(250); }
    await pg.waitForTimeout(1800);
    await rf.evaluate(() => { const R = BohemiaRosterScreen, S = R.state, m = S.crew[S.sel]; BohemiaRoster.levelUp(m, Math.random);
      const g = [m.gear.head, m.gear.body, m.gear.main, m.gear.off].filter(Boolean); for (let k = 0; k < 6; k++) S.bag.push(JSON.parse(JSON.stringify(g[k % g.length]))); R.choose(S.sel); });
    await pg.waitForTimeout(900);
    if (before) { await pg.screenshot({ path: P('both') }); shots.both = P('both'); }
    else {
      const flip = async () => { await rf.evaluate(() => { const v = document.getElementById('viewflip'); if (v) v.click(); }); await pg.waitForTimeout(900); };
      const view = await rf.evaluate(() => BohemiaRosterScreen.state.view);
      if (view === 'level') { await pg.screenshot({ path: P('level') }); shots.level = P('level'); await flip(); await pg.screenshot({ path: P('bag') }); shots.bag = P('bag'); }
      else { await pg.screenshot({ path: P('bag') }); shots.bag = P('bag'); await flip(); await pg.screenshot({ path: P('level') }); shots.level = P('level'); await flip(); }
      if (profile === 'phone_portrait') {
        if (await rf.evaluate(() => BohemiaRosterScreen.state.view) !== 'level') await flip();
        await rf.evaluate(async () => { const ks = [...document.querySelectorAll('#levelup [data-raise]')], n = ((BohemiaRosterScreen.state.crew[BohemiaRosterScreen.state.sel].rolls || [])[0] || {}).pick || 3;
          for (const b of ks.slice(0, n)) { b.click(); await new Promise(r => setTimeout(r, 120)); } const r = document.getElementById('raise'); if (r) r.click(); });
        await pg.waitForTimeout(900); await pg.screenshot({ path: P('perk') }); shots.perk = P('perk');
      }
    }
  } finally { await d.close(); }
  return shots;
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const B = await run(true, 'phone_portrait'), A = await run(false, 'phone_portrait'), S = await run(false, 'phone_landscape');
  const shots = [
    { label: 'BEFORE  THE LEVEL-UP AND THE BAG ON ONE SCREEN', file: B.both }, { label: 'NOW  THE BAG SIDE: HIM AND HIS STASH', file: A.bag },
    { label: 'NOW  ONE TAP: LEVEL UP, NO BAG', file: A.level }, { label: 'NOW  RAISED: HIS PERK BESIDE HIM', file: A.perk },
    { label: 'NOW  ON ITS SIDE: THE BAG', file: S.bag }, { label: 'NOW  ON ITS SIDE: LEVEL UP', file: S.level }
  ].filter(x => x.file);
  const py = `
import json, sys
from PIL import Image, ImageDraw, ImageFont
a = json.loads(sys.argv[1]); s = a['shots']
try: F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf', 34)
except Exception: F = ImageFont.load_default()
ims = []
for x in s:
    im = Image.open(x['file']).convert('RGB')
    im = im.resize((im.width // 2, im.height // 2))
    ims.append((x, im))
W = max(i[1].width for i in ims); G = 16; T = 52; R = (len(ims) + 1) // 2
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
sheet.save(a['out'], 'WEBP', quality=80, method=6)
ims[1][1].save(a['first'], 'WEBP', quality=88, method=6)
print(json.dumps({'sheet': [sheet.width, sheet.height], 'first': [W + G, T, ims[1][1].width, ims[1][1].height]}))
`;
  const r = spawnSync('python3', ['-c', py, JSON.stringify({ shots, out: path.join(ROOT, 'records', 'target', 'UI_SIX_THE_BAG_AND_THE_MAN_12_2.webp'),
    first: path.join(ROOT, 'records', 'target', 'vote_first', 'ui6-the-bag-and-the-man-12-2.webp') })], { encoding: 'utf8' });
  console.log(r.stdout.trim(), r.stderr.trim().slice(0, 400));
  for (const x of shots) { try { fs.unlinkSync(x.file); } catch (e) {} }
  try { fs.rmdirSync(OUT); } catch (e) {}
})();
