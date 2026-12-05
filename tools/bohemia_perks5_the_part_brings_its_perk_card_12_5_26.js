#!/usr/bin/env node
/* PERKS 5, 12/5/26, VAMILY rule 509(e)(f): THE PART BRINGS ITS PERK, the VOTE card's sheet (a stand-in: it shows, it asks nothing new;
   the implant card perks2-the-implant-perks-12-3 still holds his D / E / F, and D is what is built until he says otherwise).
   It changes no game file and the game never reads what it writes.

   PAOLO 12/3: 'battle brothers has good pers too dont get me wrong. but i feel like were also going to have cyberware shit going on so
   we can add a perk or 2 to that type shit'. Built (slices/BOHEMIA_FIGHT.html 'THE PART BRINGS ITS PERK', engine/bohemia_roster.js,
   records/target/bb/implant_perks.json): seven perks on five real parts, no level point, each awake once the part heals in. The sheet
   shows each, off implant_perks.json's own words (one place), and one from the game's own camera (SHOW IT FROM THE GAME'S CAMERA): the
   real fight at night on his phone, held sideways, their rifleman out in the dark past anyone's sight, then his shot (a miss, on
   purpose), and the camera eye of the man of his finds him by the flash.
   The look of the sheet is PERKS 3's card tool's (required, never copied).
   Output records/target/perks5_the_part_brings_its_perk_12_5/the_part_brings_its_perk.webp only.
   Run: node tools/bohemia_perks5_the_part_brings_its_perk_card_12_5_26.js */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { CSS, U } = require('./bohemia_perks3_our_half_card_12_4_26.js');
const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'records/target/perks5_the_part_brings_its_perk_12_5');
const IP = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/implant_perks.json'), 'utf8'));
const IMPL = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/implants.json'), 'utf8'));
const GAP = 6;

async function frames() {
  const { open } = require('./bohemia_drive_the_demo.js');
  const d = await open({ file: 'BOHEMIA_FIGHT.html', bare: true, profile: 'phone_landscape', arm: 'window.FIGHT_OPTS={seed:21,speed:1,board:"suburb",night:true}' });
  const p = d.page, t0 = Date.now();
  while (Date.now() - t0 < 30000 && !(await p.evaluate(() => typeof FIGHT_UI !== 'undefined' && !!FIGHT_UI.board))) await p.waitForTimeout(100);
  await p.waitForTimeout(1200);
  const set = await p.evaluate((GAP) => {
    const T = FIGHT._t, S = FIGHT.S, free = (x, y) => x >= 0 && y >= 0 && x < S.w && y < S.h && T.passable(x, y) && !T.unitAt(x, y);
    S.units.forEach(u => { u.fled = true; }); S.deploy = false;
    const rifle = Object.assign({}, DB.weapons.rows.filter(w => w.class === 'crossbow')[0]);
    const me = S.units.filter(u => u.side === 'you')[0], it = S.units.filter(u => u.side === 'them')[0];
    S.over = false; S.order = [it.id, me.id]; S.idx = 0;
    let r = null;   /* a dark line of GAP houses, flat, open, where the rifle can shoot him and his crew cannot see the rifleman */
    for (let y = 3; y < S.h - 3 && !r; y++) for (let x = 2; x + GAP < S.w - 2 && !r; x++) { let ok = true;
      for (let i = 0; i <= GAP && ok; i++) ok = free(x + i, y) && T.level(x + i, y) === T.level(x, y) && !T.hides(x + i, y) && !T.sightBlock(x + i, y) && !T.litAt(x + i, y);
      if (!ok) continue;
      Object.assign(me, { fled: false, implants: ['sees_the_flash'], x: x, y: y, ap: me.apTurn, fat: 0, morale: 'Steady' });
      Object.assign(it, { fled: false, weapon: rifle, x: x + GAP, y: y, ap: it.apTurn, fat: 0, rounds: null, ammo: null, loaded: true, flashAt: null, rskill: 60, morale: 'Steady' });
      if (FIGHT.canStrike(it, me) && !T.sideSees('you', it)) r = { x: x, y: y }; else { me.fled = true; it.fled = true; } }
    if (!r) return null;
    S.order = [me.id, it.id]; S.idx = 0;   /* his turn while the camera settles: the board waits on his thumb, their AI does not move */
    const a = aimAt(r.x + GAP / 2, r.y); UI.pinched = false; glideTo(a[0], a[1], 1.05, 1);
    window.__sh = { me, it };
    return { seen: T.sideSees('you', it), vision: T.vision(me, it), gap: GAP, night: S.night, rifle: rifle.name };
  }, GAP);
  if (!set) throw new Error('no clear dark line of ' + GAP + ' houses on the suburb board');
  await p.waitForTimeout(900);
  const before = path.join(OUT, 'frame_before.png'), after = path.join(OUT, 'frame_after.png');
  await p.screenshot({ path: before });
  const shot = await p.evaluate(() => { const S = FIGHT.S; S.order = [__sh.it.id, __sh.me.id]; S.idx = 0;
    const q = FIGHT.strike(__sh.it, __sh.me, { roll: 100 }); S.order = [__sh.me.id, __sh.it.id]; S.idx = 0; __sh.me.ap = __sh.me.apTurn; take();
    return { did: !!q, hit: !!(q && q.hit), seen: FIGHT._t.sideSees('you', __sh.it) }; });
  await p.waitForTimeout(2600);
  await p.screenshot({ path: after });
  await p.evaluate(() => { FIGHT.S.over = true; });
  if (d.errs.length) throw new Error('the fight threw: ' + d.errs.slice(0, 2).join(' | '));
  if (!set.night || set.seen || !shot.did || shot.hit || !shot.seen) throw new Error('the flash did not show him on the real board: ' + JSON.stringify([set, shot]));
  await d.close();
  execFileSync('python3', ['-c', 'import sys\nfrom PIL import Image\nfor f in sys.argv[1:]:\n  im=Image.open(f).convert("RGB"); w,h=im.size; im.crop((0,int(h*.12),w,int(h*.84))).save(f)', before, after]);
  return Object.assign(set, { after: shot });
}

const PART_NAME = id => (IMPL.implants.filter(r => r.id === id)[0] || {}).name || id;
function sheet(f) {
  const P = IP.parts.value;
  const rows = IP.perks.value.map(r => `<div class="r"><div class="pt">${PART_NAME(r.part).toUpperCase()}<br><small>${P[r.part].wakes_after_days ? 'WAKES IN ' + P[r.part].wakes_after_days + ' DAYS' : 'AT ONCE'}</small></div><div>`
    + `<div class="nm">${r.name}</div><div class="job">${r.does}</div><div class="skin">Real: ${r.real}</div></div></div>`).join('');
  return `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}
.pt{width:150px;flex:none;font-size:16px;color:#7fd6c4;letter-spacing:1px}.pt small{font-size:13px;color:#a99878}
.lede b{color:#7fd6c4}</style></head><body><div class="sheet">
<h1>THE PART BRINGS ITS PERK</h1>
<div class="lede">Your call (12/3): Battle Brothers' tree is the base, and each implant adds a perk or two. Built your card's <b>D</b>: fit the part and its perks are his, <b>no level point</b>. Each wakes when the part has healed in. Real parts only, salvaged, black market. No chrome superpowers.</div>
<div class="wrap"><div class="list">${rows}</div>
<div class="cam"><h2>IN THE REAL FIGHT, AT NIGHT</h2>
<figure><img src="${U('records/target/perks5_the_part_brings_its_perk_12_5/frame_before.png')}"><figcaption>Night. Their rifleman is ${f.gap} houses out in the dark. His man stands in a lamp's light and sees nobody.</figcaption></figure>
<figure><img src="${U('records/target/perks5_the_part_brings_its_perk_12_5/frame_after.png')}"><figcaption>The rifle fires (and misses). SEES THE FLASH: his camera eye catches the muzzle flash, and now his whole crew sees the shooter.</figcaption></figure>
<div class="key">Who has them now: the old guard (a rare hire) walks on a powered knee; the heavies' champion fights you with a powered arm. A back-room surgeon to fit one is next.</div>
<div class="not">STILL ON YOUR CARD: D (this), E (one slot on the tree, paid with a point) or F (the part sharpens a perk he took). Say a letter and it changes.</div>
</div></div></div></body></html>`;
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const f = await frames();
  const html = path.join(OUT, 'sheet.html'); fs.writeFileSync(html, sheet(f));
  const { chromium } = require('playwright');
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1640, height: 1200 }, deviceScaleFactor: 1 });
  await p.goto('file://' + html); await p.waitForTimeout(500);
  const png = path.join(OUT, 'sheet.png');
  await p.screenshot({ path: png, fullPage: true }); await b.close();
  execFileSync('python3', ['-c', 'import sys\nfrom PIL import Image\nim=Image.open(sys.argv[1]).convert("RGB")\nim.save(sys.argv[2],quality=60,method=6)\nprint(im.size)', png, path.join(OUT, 'the_part_brings_its_perk.webp')], { stdio: 'inherit' });
  ['sheet.png', 'sheet.html', 'frame_before.png', 'frame_after.png'].forEach(x => fs.unlinkSync(path.join(OUT, x)));
  console.log('wrote', path.relative(ROOT, path.join(OUT, 'the_part_brings_its_perk.webp')), JSON.stringify(f));
})().catch(e => { console.error(e); process.exit(1); });
