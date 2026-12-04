#!/usr/bin/env node
/* PERKS 3, 12/4/26, VAMILY rule 509(f): OUR HALF OF TWELVE PERKS (nine in BUILD 12/4d, three more in 12/4e), the VOTE card's sheet (a stand-in: it asks nothing about the look).
   It changes no game file and the game never reads what it writes.

   PAOLO 12/3 (on the tree card): 'lets try to see what sort of combination we can make. battle brothers has good pers too dont
   get me wrong'. RULED 509(e): Battle Brothers' tree is the base and the number-only perks each get a job. This round built nine
   (slices/BOHEMIA_FIGHT.html, 'OUR HALF OF EVERY PERK'; numbers in records/target/bb/ours.json perk_*). The sheet shows each one:
   its icon as it ships (slices/perk_icons, THE NAME THEY WHISPER now steel blue: a button), its name and the new thing it does,
   off perk_translation.json's own 'job' and 'skin' (one place for the words), and one of them from the game's own camera (the
   second votes: SHOW IT FROM THE GAME'S CAMERA): the real fight at his phone's size, a mallet man beside a thug, then one
   KEEPS YOU OUT hit later, the thug a house back. The fight draws no words on the board (rule 67, rule 46f), so the frames carry
   none; the captions are the card's.
   Output records/target/perks3_our_half_12_4/our_half.webp only (the frames live inside it). Run: node tools/bohemia_perks3_our_half_card_12_4_26.js */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'records/target/perks3_our_half_12_4');
const TR = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/perk_translation.json'), 'utf8'));
const ICONS = JSON.parse(fs.readFileSync(path.join(ROOT, 'slices/perk_icons/perk_icons.json'), 'utf8')).icons;
const NINE = ['fast_adaptation', 'reach_advantage', 'shield_expert', 'anticipation', 'sword_mastery', 'cleaver_mastery', 'crossbow_mastery', 'resilient', 'fearsome',
  'bow_mastery', 'fortified_mind', 'dodge'];   /* the name is the first cut's; BUILD 12/4e added the last three */
const NOT_YET = ['colossus', 'crippling_strikes', 'head_hunter', 'hammer_mastery', 'throwing_mastery', 'axe_mastery', 'bullseye', 'executioner', 'steel_brow', 'brawny', 'relentless', 'killing_frenzy'];
const U = p => 'file://' + path.join(ROOT, p);
const row = id => TR.rows.find(r => r.id === id);

/* the real fight, his phone upright, the suburb board: a mallet man of his beside a thug on open street, then one KEEPS YOU OUT hit */
async function frames(chromiumPage) {
  const { open } = require('./bohemia_drive_the_demo.js');
  const d = await open({ file: 'BOHEMIA_FIGHT.html', bare: true, profile: 'phone_portrait', arm: 'window.FIGHT_OPTS={seed:21,speed:1,board:"suburb"}' });
  const p = d.page, t0 = Date.now();
  while (Date.now() - t0 < 30000 && !(await p.evaluate(() => typeof FIGHT_UI !== 'undefined' && !!FIGHT_UI.board))) await p.waitForTimeout(100);
  await p.waitForTimeout(1200);
  await p.evaluate(() => {
    const T = FIGHT._t, S = FIGHT.S, free = (x, y) => x >= 0 && y >= 0 && x < S.w && y < S.h && T.passable(x, y) && !T.unitAt(x, y);
    S.units.forEach(u => { u.fled = true; }); S.deploy = false;
    let r = null; for (let y = 4; y < S.h - 4 && !r; y++) for (let x = 3; x + 4 <= S.w - 3 && !r; x++) { let ok = true; for (let i = 0; i < 4 && ok; i++) ok = free(x + i, y) && T.level(x + i, y) === T.level(x, y) && !T.hides(x + i, y); if (ok) r = { x, y }; }
    const two = S.units.map(u => u.weapon).filter(w => w && w.hands === 2 && !FIGHT.isRanged(w))[0];
    const me = S.units.filter(u => u.side === 'you')[0], it = S.units.filter(u => u.side === 'them')[0];
    Object.assign(me, { fled: false, perks: ['reach_advantage'], weapon: two, x: r.x, y: r.y, keptOut: 0 });
    Object.assign(it, { fled: false, x: r.x + 1, y: r.y, netted: null, indomitable: false, fat: 0, fatTaken: 0 });
    const a = aimAt(r.x + 1.5, r.y); UI.pinched = false; glideTo(a[0], a[1], 1.05, 1);
    window.__sh = { me, it, from: it.x };
  });
  await p.waitForTimeout(900);
  const before = path.join(OUT, 'frame_before.png'), after = path.join(OUT, 'frame_after.png');
  await p.screenshot({ path: before });
  await p.evaluate(() => { FIGHT._t.keepOut(__sh.me, __sh.it, {}); take(); });
  await p.waitForTimeout(2200);
  await p.screenshot({ path: after });
  const moved = await p.evaluate(() => ({ from: __sh.from, to: __sh.it.x, fat: Math.round(__sh.it.fat), arm: __sh.me.weapon.name }));
  if (d.errs.length) throw new Error('the fight threw: ' + d.errs.slice(0, 2).join(' | '));
  if (moved.to !== moved.from + 1) throw new Error('the shove did not happen on the real board: ' + JSON.stringify(moved));
  await d.close();
  /* the two men, his phone's middle band (the strip and the bar stay off the crop) */
  execFileSync('python3', ['-c', 'import sys\nfrom PIL import Image\nfor f in sys.argv[1:]:\n  im=Image.open(f).convert("RGB"); w,h=im.size; im.crop((0,int(h*.22),w,int(h*.58))).save(f)', before, after]);
  return moved;
}

const CSS = `
*{box-sizing:border-box;margin:0;padding:0}
body{background:#14110d;color:#e8dcc4;font:20px/1.3 ui-monospace,'DejaVu Sans Mono',monospace;width:1640px}
.sheet{padding:34px 40px 30px}
h1{font-size:40px;letter-spacing:2px;color:#f0e2c2}
.lede{font-size:22px;color:#cdbf9f;margin:10px 0 24px;max-width:1500px}
.wrap{display:flex;gap:36px}
.list{width:940px}
.r{display:flex;gap:18px;align-items:center;padding:12px 14px;border-bottom:1px solid #3a3024;background:#1b1712}
.r:nth-child(odd){background:#211c15}
.r img{width:84px;height:84px;image-rendering:pixelated;flex:none}
.nm{font-size:25px;color:#f3e6c8;letter-spacing:1px}
.nm i{font-style:normal;font-size:17px;color:#8fb8e0;margin-left:10px;letter-spacing:2px}
.nm em{font-style:normal;font-size:17px;color:#e0b062;margin-left:10px;letter-spacing:2px}
.job{font-size:22px;color:#fff4dc;margin-top:4px}
.job b{color:#e0b062}
.skin{font-size:16px;color:#a99878;margin-top:4px}
.cam{width:600px}
.cam h2{font-size:24px;color:#f0e2c2;letter-spacing:1px;margin-bottom:10px}
.cam figure{margin-bottom:16px;border:2px solid #4a3a24;background:#000}
.cam img{width:100%;display:block}
.cam figcaption{font-size:19px;color:#e8dcc4;background:#211c15;padding:8px 12px}
.not{margin-top:22px;font-size:18px;color:#a99878;border-top:1px solid #3a3024;padding-top:14px}
.not img{display:inline-block;width:40px;height:40px;vertical-align:middle;margin-right:4px;image-rendering:pixelated;opacity:.75}
.key{font-size:17px;color:#a99878;margin-top:10px}
`;

function sheet(moved) {
  const rows = NINE.map(id => { const r = row(id), pressed = ICONS[id] && ICONS[id].pressed;
    return `<div class="r"><img src="${U('slices/perk_icons/' + id + '.png')}"><div><div class="nm">${r.name}${pressed ? '<i>A BUTTON NOW</i>' : '<em>ALWAYS ON</em>'}</div>`
      + `<div class="job"><b>NEW:</b> ${r.job}</div><div class="skin">On his phone: ${r.skin}</div></div></div>`; }).join('');
  const not = NOT_YET.map(id => `<img src="${U('slices/perk_icons/' + id + '.png')}" title="${row(id).name}">`).join('');
  return `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body><div class="sheet">
<h1>OUR HALF OF TWELVE PERKS</h1>
<div class="lede">Battle Brothers' half of every perk stays. These twelve were only a number. Now each one does a thing in the fight that a real man with that knack would do. Gold rim: always on. Blue rim: a button he presses.</div>
<div class="wrap"><div class="list">${rows}</div>
<div class="cam"><h2>IN THE REAL FIGHT, HIS PHONE</h2>
<figure><img src="${U('records/target/perks3_our_half_12_4/frame_before.png')}"><figcaption>Before: his man with the ${moved.arm.toLowerCase()} next to a thug.</figcaption></figure>
<figure><img src="${U('records/target/perks3_our_half_12_4/frame_after.png')}"><figcaption>One hit later: KEEPS YOU OUT drove the thug back a house (+${moved.fat} breath). He has to walk back in to swing.</figcaption></figure>
<div class="key">The fight writes no words on the board (your rule), so these two frames are as you see them in the fight.</div>
<div class="not">STILL ONLY A NUMBER, NEXT (12): ${not}</div>
</div></div></div></body></html>`;
}

/* PERKS 4 reuses the sheet's look and the words' one place (rule 495(b): no second copy); run directly, this card is made */
module.exports = { CSS, U, row, ICONS, TR };
if (require.main === module) (async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const moved = await frames();
  const html = path.join(OUT, 'our_half.html'); fs.writeFileSync(html, sheet(moved));
  const { chromium } = require('playwright');
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1640, height: 1200 }, deviceScaleFactor: 1 });
  await p.goto('file://' + html); await p.waitForTimeout(500);
  const png = path.join(OUT, 'our_half.png');
  await p.screenshot({ path: png, fullPage: true }); await b.close();
  /* one picture published (rule 512, small and light: the published site sits at its 900 MB cap, PAGES PUBLISH); the frames live
     only inside the sheet */
  execFileSync('python3', ['-c', 'import sys\nfrom PIL import Image\nim=Image.open(sys.argv[1]).convert("RGB")\nim.save(sys.argv[2],quality=60,method=6)\nprint(im.size)', png, path.join(OUT, 'our_half.webp')], { stdio: 'inherit' });
  ['our_half.png', 'our_half.html', 'frame_before.png', 'frame_after.png'].forEach(f => fs.unlinkSync(path.join(OUT, f)));
  console.log('wrote', path.relative(ROOT, path.join(OUT, 'our_half.webp')), JSON.stringify(moved));
})().catch(e => { console.error(e); process.exit(1); });
