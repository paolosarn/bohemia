/* CAMP EIGHT 12/6 (VAMILY rule 522(c)): the picture for the VOTE card THE MEAT GOES FIRST: the demo upright, a turning coyote and a fresh
   elk in the stash, the wagon full, the map's own nightfall bill: the crew's post on the phone says the coyote went first.
   node tools/bohemia_camp8_the_meat_picture.js [out.webp] */
'use strict';
const path = require('path'); const { execFileSync } = require('child_process');
const ROOT = path.dirname(__dirname); const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const OUT = process.argv[2] || path.join(ROOT, 'records/target/camp8/CAMP_EIGHT_THE_MEAT_GOES_FIRST.webp');
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
(async () => {
  const d = await D.open({ profile: 'phone_portrait', door: 180000, engage: true });
  try {
    const fr = d.fr;
    for (let i = 0; i < 180; i++) { if (await fr.evaluate(() => MODE === 'city' && typeof RESTORE_ANSWERED !== 'undefined' && RESTORE_ANSWERED && window.BohemiaCarcass && BohemiaCarcass.ready()).catch(() => false)) break; await sleep(500); }
    const r = await fr.evaluate(() => { const C = BohemiaCarcass, b = []; [['elk', 1200], ['coyote', 140]].forEach(x => { const it = C.cutItem('meat', x[0], 40, x[0]); it.fresh = x[1]; b.push(it); });
      localStorage.setItem('bohemia.bag.v1', JSON.stringify(b)); const W = JSON.parse(localStorage.getItem('bohemia.supplies.v1') || '{}'); W.food = 10; localStorage.setItem('bohemia.supplies.v1', JSON.stringify(W));
      const n = crewBillNight(); return n.meat; });
    for (let i = 0; i < 80; i++) { const on = await d.page.evaluate(() => /coyote/.test((document.getElementById('bohphone') || {}).innerText || '')).catch(() => false); if (on) break; await sleep(500); }   /* the phone reads each post a while: wait for the crew's */
    await sleep(600);
    const png = OUT.replace(/\.webp$/, '.png'); require('fs').mkdirSync(path.dirname(OUT), { recursive: true });
    await d.page.screenshot({ path: png });
    execFileSync('python3', ['-c', 'import sys; from PIL import Image; im = Image.open(sys.argv[1]).convert("RGB"); im = im.resize((780, round(im.height * 780 / im.width)), Image.LANCZOS); im.save(sys.argv[2], "WEBP", quality=72, method=6)', png, OUT]);
    require('fs').unlinkSync(png); console.log(JSON.stringify(r), '->', OUT);
  } finally { await d.close(); }
})().catch(e => { console.error(e); process.exit(1); });
