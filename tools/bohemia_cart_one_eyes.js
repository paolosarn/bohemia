/* CART ONE (VAMILY rule 656(b)): look at who pushes the stash on the map. A fresh game on the demo with the origin armed (no late save
   unless asked), then optionally the cart he has and men hired, then the whole screen and a 2x crop round his party.
   node tools/bohemia_cart_one_eyes.js <profile> <outdir> [origin=wolf] [cartLevel=0] [hires=0] [late=0] [face=S]
   prints MAP_DREW.cart (kind, need, have, main, pace, who, face) and the stash's size. */
'use strict';
const path = require('path'), fs = require('fs');
const drive = require(path.join(__dirname, 'bohemia_drive_the_demo.js'));
const [PROFILE = 'phone_portrait', OUT = '/tmp', ORIGIN = 'wolf', LEVEL = '0', HIRES = '0', LATE = '0', FACE = ''] = process.argv.slice(2);
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = " + JSON.stringify(ORIGIN) + "; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const d = await drive.open({ profile: PROFILE, fog: false, engage: false, arm });
  const fr = d.fr, page = d.page, errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  let out = {};
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && window.BohemiaCamp && typeof mapCartPushers === 'function', null, { timeout: 180000 });
    await fr.evaluate(([lv, hires, late]) => {
      if (+lv) localStorage.setItem('bohemia.camp.v1', JSON.stringify(Object.assign(BohemiaCamp.state(), { cart: +lv, cv: BohemiaCamp.CART_V })));
      if (+hires) { const M = (window.BOHEMIA_PEOPLE_MIX && BOHEMIA_PEOPLE_MIX.people || []).filter(p => p && p.fight && /^person_town_/.test(p.look)).slice(20, 20 + +hires);
        localStorage.setItem('bohemia.hired.v1', JSON.stringify(M.map((p, i) => ({ name: 'HIRE ' + (i + 1), background: i === 0 ? 'caravan_hand' : 'farmhand', level: 2, look: p.look })))); }
      if (+late) { try { DAY.day = 52; loopSettleBats(44000, 'late save'); } catch (e) {} }
      MAP_CART.at = 0; MAP_CREW_LOOKS.at = 0;
    }, [LEVEL, HIRES, LATE]);
    if (FACE) await fr.evaluate((f) => { try { const want = { S: [0, 1], N: [0, -1], E: [1, 0], W: [-1, 0], SE: [1, 1], NW: [-1, -1], NE: [1, -1], SW: [-1, 1] }[f]; for (let i = 0; i < DIRS.length; i++) if (DIRS[i][0] === want[0] && DIRS[i][1] === want[1]) ROAD_LASTDIR = i; } catch (e) {} }, FACE);
    await page.waitForTimeout(6000);
    await fr.evaluate(() => { try { render(); } catch (e) {} });
    await page.waitForTimeout(800);
    out = await fr.evaluate(() => ({ cart: MAP_DREW.cart || null, err: MAP_DREW.cartErr || null, at: MAP_DREW.cartAt || null, you: MAP_DREW.you || null,
      slots: BohemiaCamp.stashSlots(), base: BohemiaCamp.baseSlots(), origin: BohemiaCamp.originId(), rolling: BohemiaCamp.cart().rolling.word, pace: mapCartPace(),
      mins: (typeof cityStepMins === 'function' && typeof city !== 'undefined') ? cityStepMins(city.x, city.y) : null, dpr: devicePixelRatio,
      frame: (() => { const f = window.frameElement; if (!f) return [0, 0]; const r = f.getBoundingClientRect(); return [r.left, r.top]; })() }));
    const full = path.join(OUT, PROFILE + '_' + ORIGIN + '_L' + LEVEL + '_H' + HIRES + (FACE ? '_' + FACE : '') + '.png');
    await page.screenshot({ path: full });
    console.log(JSON.stringify(out));
    try {
      const { execFileSync } = require('child_process');
      const you = out.you || {}, s = out.dpr || 1, fx = (out.frame || [0, 0])[0], fy = (out.frame || [0, 0])[1];
      const cx = Math.round((fx + (you.x || 0)) * s), cy = Math.round((fy + (you.y || 0)) * s), r = Math.round(170 * s);
      execFileSync('python3', ['-c', 'import sys\nfrom PIL import Image\nim=Image.open(sys.argv[1]);cx,cy,r=int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4])\nc=im.crop((max(0,cx-r),max(0,cy-r),cx+r,cy+int(r*0.6)));c=c.resize((c.width*2//max(1,int(sys.argv[5])),c.height*2//max(1,int(sys.argv[5]))),Image.NEAREST);c.save(sys.argv[6])',
        full, String(cx), String(cy), String(r), String(Math.round(s)), full.replace('.png', '_party.png')]);
    } catch (e) { console.log('crop', String(e).slice(0, 120)); }
  } catch (e) { console.log('ERR', String(e).slice(0, 300)); }
  console.log('errs', JSON.stringify(errs.slice(0, 5)));
  await d.close();
})();
