#!/usr/bin/env node
/* PERKS 4, 12/4/26, VAMILY rule 509(f): THE LAST TWELVE, the VOTE card's sheet (a stand-in: it shows, it asks nothing).
   It changes no game file and the game never reads what it writes.

   PAOLO 12/3 (on the tree card): 'lets try to see what sort of combination we can make. battle brothers has good pers too dont
   get me wrong'. RULED 509(e): Battle Brothers' tree is the base and the number-only perks each get a job. PERKS 3 built twelve;
   this round built the last twelve (slices/BOHEMIA_FIGHT.html, 'PERKS 4' under OUR HALF OF EVERY PERK; numbers in
   records/target/bb/ours.json perk_* and dazed), so no perk on his phone is only a number any more. The sheet shows each: its icon
   as it ships, its name and the new thing it does, off perk_translation.json's own 'job' and 'skin' (one place for the words), and
   one from the game's own camera (the second votes: SHOW IT FROM THE GAME'S CAMERA): the real fight at his phone's size, a bottle
   man of his two houses from a thug, then his bottle thrown and MISSED on purpose, and the ground under the thug burning anyway.
   The look of the sheet and the words' reader are PERKS 3's card tool's (required, never copied).
   Output records/target/perks4_the_last_twelve_12_4/the_last_twelve.webp only. Run: node tools/bohemia_perks4_the_last_twelve_card_12_4_26.js */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { CSS, U, row, ICONS } = require('./bohemia_perks3_our_half_card_12_4_26.js');
const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'records/target/perks4_the_last_twelve_12_4');
const TWELVE = ['colossus', 'head_hunter', 'steel_brow', 'crippling_strikes', 'executioner', 'bullseye', 'brawny', 'relentless', 'killing_frenzy',
  'hammer_mastery', 'throwing_mastery', 'axe_mastery'];

/* the real fight, his phone upright, the suburb board: a bottle man of his two houses from a thug, then one bottle that misses */
async function frames() {
  const { open } = require('./bohemia_drive_the_demo.js');
  const d = await open({ file: 'BOHEMIA_FIGHT.html', bare: true, profile: 'phone_portrait', arm: 'window.FIGHT_OPTS={seed:21,speed:1,board:"suburb"}' });
  const p = d.page, t0 = Date.now();
  while (Date.now() - t0 < 30000 && !(await p.evaluate(() => typeof FIGHT_UI !== 'undefined' && !!FIGHT_UI.board))) await p.waitForTimeout(100);
  await p.waitForTimeout(1200);
  await p.evaluate(() => {
    const T = FIGHT._t, S = FIGHT.S, free = (x, y) => x >= 0 && y >= 0 && x < S.w && y < S.h && T.passable(x, y) && !T.unitAt(x, y);
    S.units.forEach(u => { u.fled = true; }); S.deploy = false; S.fire = [];
    let r = null; for (let y = 4; y < S.h - 4 && !r; y++) for (let x = 3; x + 4 <= S.w - 3 && !r; x++) { let ok = true; for (let i = 0; i < 4 && ok; i++) ok = free(x + i, y) && T.level(x + i, y) === T.level(x, y) && !T.hides(x + i, y); if (ok) r = { x: x, y: y }; }
    const bottle = Object.assign({}, DB.weapons.rows.find(w => w.id === 'bundle_of_javelins'));
    const me = S.units.filter(u => u.side === 'you')[0], it = S.units.filter(u => u.side === 'them')[0];
    Object.assign(me, { fled: false, perks: ['throwing_mastery'], weapon: bottle, x: r.x, y: r.y, ap: me.apTurn, fat: 0, rounds: null, ammo: null });
    Object.assign(it, { fled: false, x: r.x + 2, y: r.y, netted: null });
    S.over = false; S.order = [me.id, it.id]; S.idx = 0;
    const a = aimAt(r.x + 1, r.y); UI.pinched = false; glideTo(a[0], a[1], 1.05, 1);
    window.__sh = { me, it, at: { x: it.x, y: it.y } };
  });
  await p.waitForTimeout(900);
  const before = path.join(OUT, 'frame_before.png'), after = path.join(OUT, 'frame_after.png');
  await p.screenshot({ path: before });
  const thrown = await p.evaluate(() => { const q = FIGHT.strike(__sh.me, __sh.it, { roll: 100 }); take(); return { did: !!q, hit: !!(q && q.hit) }; });
  await p.waitForTimeout(2600);
  await p.screenshot({ path: after });
  const lit = await p.evaluate(() => { const f = FIGHT._t.fireAt(__sh.at.x, __sh.at.y); FIGHT.S.over = true; return { burning: !!f, arm: __sh.me.weapon.name }; });
  if (d.errs.length) throw new Error('the fight threw: ' + d.errs.slice(0, 2).join(' | '));
  if (!thrown.did || thrown.hit || !lit.burning) throw new Error('the missed bottle did not light the ground on the real board: ' + JSON.stringify([thrown, lit]));
  await d.close();
  /* the two men, his phone's middle band (the strip and the bar stay off the crop) */
  execFileSync('python3', ['-c', 'import sys\nfrom PIL import Image\nfor f in sys.argv[1:]:\n  im=Image.open(f).convert("RGB"); w,h=im.size; im.crop((0,int(h*.22),w,int(h*.58))).save(f)', before, after]);
  return lit;
}

function sheet(lit) {
  const rows = TWELVE.map(id => { const r = row(id);
    return `<div class="r"><img src="${U('slices/perk_icons/' + id + '.png')}"><div><div class="nm">${r.name}<em>ALWAYS ON</em></div>`
      + `<div class="job"><b>NEW:</b> ${r.job}</div><div class="skin">On his phone: ${r.skin}</div></div></div>`; }).join('');
  return `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body><div class="sheet">
<h1>THE LAST TWELVE: NO PERK IS ONLY A NUMBER NOW</h1>
<div class="lede">Battle Brothers' half of every perk stays. These were the last twelve that only added a number. Now each does a thing in the fight that a real man with that knack would do, and every perk you can pick on LEVEL UP changes how you play.</div>
<div class="wrap"><div class="list">${rows}</div>
<div class="cam"><h2>IN THE REAL FIGHT, HIS PHONE</h2>
<figure><img src="${U('records/target/perks4_the_last_twelve_12_4/frame_before.png')}"><figcaption>Before: his man with his bottles, two houses from a thug.</figcaption></figure>
<figure><img src="${U('records/target/perks4_the_last_twelve_12_4/frame_after.png')}"><figcaption>He throws and MISSES. BOTTLE WORK: the bottle breaks under the thug anyway and the ground burns. Stay there at the end of his turn and he burns.</figcaption></figure>
<div class="key">The fight writes no words on the board (your rule), so these two frames are as you see them in the fight.</div>
<div class="not">STILL WAITING, NOT BUILT: the implant perks (your D, E or F) and the tree's look (X, Y or Z, Y by default).</div>
</div></div></div></body></html>`;
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const lit = await frames();
  const html = path.join(OUT, 'the_last_twelve.html'); fs.writeFileSync(html, sheet(lit));
  const { chromium } = require('playwright');
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1640, height: 1200 }, deviceScaleFactor: 1 });
  await p.goto('file://' + html); await p.waitForTimeout(500);
  const png = path.join(OUT, 'the_last_twelve.png');
  await p.screenshot({ path: png, fullPage: true }); await b.close();
  /* one picture published (rule 512, small and light); the frames live only inside the sheet */
  execFileSync('python3', ['-c', 'import sys\nfrom PIL import Image\nim=Image.open(sys.argv[1]).convert("RGB")\nim.save(sys.argv[2],quality=60,method=6)\nprint(im.size)', png, path.join(OUT, 'the_last_twelve.webp')], { stdio: 'inherit' });
  ['the_last_twelve.png', 'the_last_twelve.html', 'frame_before.png', 'frame_after.png'].forEach(f => fs.unlinkSync(path.join(OUT, f)));
  console.log('wrote', path.relative(ROOT, path.join(OUT, 'the_last_twelve.webp')), JSON.stringify(lit));
})().catch(e => { console.error(e); process.exit(1); });
