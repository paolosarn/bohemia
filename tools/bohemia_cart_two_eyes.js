/* CART TWO (VAMILY rule 656(b), ask row 1208; Paolo 12/15: 'also in the main map no one is pusshing the cart its just like being pushed by
   nobody a ghost its ugly man cmon'). Look at who is at the cart's handles on the map, on the real demo, the way he plays it:
     node tools/bohemia_cart_two_eyes.js <profile> <outdir> [mode=late|lone] [cartLevel=0] [slowMs=0]
   late: his day-52 company (the coordinator's late save: the founding crew and nine hires, twelve men), each hire with a real look off the
   post's own pool (the late-save tool's hires carry no look, so they never stand on the map; his real hires do). lone: a lone start.
   For three zooms (the whole valley, the default, the near stop) and all 8 facings, standing and walking: MAP_DREW.cart, where each man
   at the handles stood, and THE PIXEL TEST: the frame drawn again with only the pushers hidden, and the glass in each pusher's box must
   change (a man really on the glass), else the cart was drawn by nobody. Then a fight's round trip the iPhone's way (the map lets its
   people sheets go under the fight and asks them again after: __mapSheetsLetGo / __mapSheetsAgain), with every people sheet held back
   slowMs on the wire like a phone's: frames drawn while they come back must never show the cart without its men.
   Writes <outdir>/<profile>_<mode>_L<level>_<zoom>.png contact sheets (2x crops round the party, one per facing) and prints one JSON line
   a case; the last line is the verdict: GHOSTS n (a frame with the cart and nobody at its handles). */
'use strict';
const path = require('path'), fs = require('fs');
const drive = require(path.join(__dirname, 'bohemia_drive_the_demo.js'));
const [PROFILE = 'phone_portrait', OUT = '/tmp/cart_two', MODE = 'late', LEVEL = '0', SLOW = '0'] = process.argv.slice(2);
const FACES = ['S', 'SE', 'E', 'NE', 'N', 'NW', 'W', 'SW'];
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const origin = MODE === 'lone' ? 'wolf' : 'church';
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = " + JSON.stringify(origin) + "; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const d = await drive.open({ profile: PROFILE, fog: false, engage: false, arm });
  const fr = d.fr, page = d.page, errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  let ghosts = 0, cases = 0;
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaCamp && typeof mapCartPushers === 'function' && typeof render === 'function', null, { timeout: 180000 });
    const seeded = await fr.evaluate(([mode, lv, H]) => {
      if (mode === 'late') {
        const own = {}; try { (JSON.parse(localStorage.getItem('bohemia.company.v1') || '[]') || []).forEach(m => { if (m && m.look) own[m.look] = 1; }); } catch (e) {}
        (LOOP.start.company || []).forEach(m => { if (m && m.look) own[m.look] = 1; });
        const pool = ((window.BOHEMIA_PEOPLE_MIX && BOHEMIA_PEOPLE_MIX.people) || []).filter(p => p && p.fight && !p.company && p.sex !== 'f' && !own[p.look]);
        localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map((h, i) => ({ name: h[0], background: h[1], level: h[2], look: pool[(i * 5 + 3) % pool.length].look }))));
        try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
        try { DAY.day = 52; const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); loopSettleBats(44000, 'late save'); } catch (e) {}
      }
      localStorage.setItem('bohemia.camp.v1', JSON.stringify(Object.assign(BohemiaCamp.state(), { cart: +lv, cv: BohemiaCamp.CART_V })));
      MAP_CART.at = 0; MAP_CREW_LOOKS.at = 0;
      return { line: mapCartLine().map(m => m.look + ':' + (m.background || '')), cart: BohemiaCamp.cart().rolling.id };
    }, [MODE, LEVEL, HIRES]);
    console.log(JSON.stringify({ seeded }));
    if (process.env.CART_TWO_OLD) await fr.evaluate(() => { window.__CART_DRAWN_ALONE = true; window.__CART_PARTS_APART = true; });   /* the way it was, to look at side by side */
    await page.waitForTimeout(7000);
    /* the probe, in the map's frame: one face, one zoom; drawn, then drawn again with the pushers hidden, and the boxes compared */
    await fr.evaluate(() => {
      if (window.__CART_TWO_PROBE) return;
      const orig = window.mapPersonDraw;
      window.mapPersonDraw = function (set, face, beat, sx, footY, walkPh, look) { if (window.__CART_TWO_HIDE && look && window.__CART_TWO_HIDE[look]) return { w: 0, h: 0 }; return orig.apply(this, arguments); };
      const fixAt = (f) => { const want = { S: [1, 1], SE: [1, 0], E: [1, -1], NE: [0, -1], N: [-1, -1], NW: [-1, 0], W: [-1, 1], SW: [0, 1] }[f]; for (let i = 0; i < DIRS.length; i++) if (DIRS[i][0] === want[0] && DIRS[i][1] === want[1]) ROAD_LASTDIR = i; };
      const grab = (B) => { const c = document.getElementById('cv'), x = c.getContext('2d'), k = CV_DPR || 1;
        const X = Math.max(0, Math.round(B[0] * k)), Y = Math.max(0, Math.round(B[1] * k)), W = Math.max(1, Math.min(c.width - X, Math.round(B[2] * k))), Hh = Math.max(1, Math.min(c.height - Y, Math.round(B[3] * k)));
        return x.getImageData(X, Y, W, Hh).data; };
      const diff = (a, b) => { let n = 0; for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 24) n++; return n; };
      window.__CART_TWO_PROBE = function (f, walk) {
        fixAt(f); MAP_CART.at = 0; MAP_CREW_LOOKS.at = 0; window.__CART_TWO_HIDE = null;
        /* walking: the draw reads a journey on (TRAVEL); one step's worth, put back after each picture */
        const was = TRAVEL, drawOnce = () => { if (walk) TRAVEL = { path: [[city.x, city.y], [city.x, city.y]], i: 0, cells: 1, mins: 1, to: [city.x, city.y] }; try { render(); } finally { TRAVEL = was; } };
        try { MAP_DREW = {}; } catch (e) {}
        drawOnce();
        const D = MAP_DREW || {}, C = D.cart || null, at = (D.cartAt || []).slice(), you = D.you || null, P = mapCartPushers();
        const out = { f, cart: C && C.kind, drawn: !!(C && C.drawn), main: C && C.main, who: C && C.who, men: at.length, need: P && P.need, you: you && [you.x, you.y, you.how], ready: C && C.ready, err: D.cartErr || null, zoom: +CZOOM.toFixed(3) };
        /* the boxes: each pusher's body; alone, his own (he is at the handles) */
        const man = 56 * (MAP_CREW_K.on ? MAP_CREW_K.body : 1) * 100 / 112;
        const boxes = (C && C.main && you ? [[you.x - man * 0.3, you.y - man * 0.95, man * 0.6, man * 0.9]] : []).concat(at.map(a => [a[0] - man * 0.3, a[1] - man * 0.95, man * 0.6, man * 0.9]));
        out.boxes = boxes.map(b => b.map(v => Math.round(v)));
        if (C && C.drawn && boxes.length) {
          const before = boxes.map(grab);
          const hide = {}; (C.who || []).forEach(l => { hide[l] = 1; }); window.__CART_TWO_HIDE = hide;
          MAP_CART.at = 0; drawOnce();
          const after = boxes.map(grab);
          window.__CART_TWO_HIDE = null;
          out.px = before.map((b, i) => C.main && i === 0 ? null : diff(b, after[i]));
          MAP_CART.at = 0; drawOnce();
        }
        out.waiting = C && C.waiting || undefined; out.asOne = MAP_DEPTH.asOne | 0; out.depth = window.MAP_CART_DEPTH ? MAP_CART_DEPTH.last : null;
        out.ghost = !!(C && C.drawn && ((C.main && !(you && you.how && you.how !== 'waiting')) || (!C.main && (at.length < (C.who || []).length || (out.px || []).some((n, i) => n !== null && n < 40)))));
        return out;
      };
    });
    const zooms = await fr.evaluate(() => { const b = zoomBounds(); return [b[0] * 1.6, CZOOM, b[1]]; });
    const names = ['far', 'default', 'near'];
    for (let zi = 0; zi < zooms.length; zi++) {
      await fr.evaluate((z) => { try { setZoomAt(z, CVW / 2, CVH / 2); } catch (e) {} try { camHold(); CAMF.from = null; render(); } catch (e) {} }, zooms[zi]);   /* the camera back on him at this zoom */
      await page.waitForTimeout(2500);
      const crops = [];
      for (const f of FACES) for (const walk of [false, true]) {
        const r = await fr.evaluate(([f, w]) => window.__CART_TWO_PROBE(f, w), [f, walk]);
        r.zoomName = names[zi]; r.walk = walk; cases++; if (r.ghost) ghosts++;
        console.log(JSON.stringify(r));
        if (!walk) {
          const shot = path.join(OUT, '_t.png');
          await page.screenshot({ path: shot });
          const fp = await fr.evaluate(() => { const f = window.frameElement; if (!f) return [0, 0]; const q = f.getBoundingClientRect(); return [q.left, q.top]; });
          crops.push({ f, file: shot.replace('_t.png', PROFILE + '_' + MODE + '_L' + LEVEL + '_' + names[zi] + '_' + f + '_full.png'), you: r.you, fp });
          fs.copyFileSync(shot, crops[crops.length - 1].file);
        }
      }
      try {
        const { execFileSync } = require('child_process');
        const dpr = await page.evaluate(() => devicePixelRatio);
        const spec = JSON.stringify(crops.map(c => [c.file, c.f, Math.round(((c.fp[0]) + (c.you ? c.you[0] : 0)) * dpr), Math.round(((c.fp[1]) + (c.you ? c.you[1] : 0)) * dpr)]));
        execFileSync('python3', ['-c', [
          'import sys, json',
          'from PIL import Image, ImageDraw',
          'sp=json.loads(sys.argv[1]); s=float(sys.argv[2]); out=sys.argv[3]',
          'r=int(95*s); tiles=[]',
          'for f,face,cx,cy in sp:',
          '  im=Image.open(f).convert("RGB"); c=im.crop((cx-r,cy-int(r*1.15),cx+r,cy+int(r*1.0)))',
          '  k=max(1,int(round(s))); c=c.resize((c.width*2//k,c.height*2//k),Image.NEAREST); ImageDraw.Draw(c).text((6,4),face,fill=(255,230,120)); tiles.append(c)',
          'w,h=tiles[0].size; sheet=Image.new("RGB",(w*4,h*2),(0,0,0))',
          'for i,t in enumerate(tiles): sheet.paste(t,((i%4)*w,(i//4)*h))',
          'sheet.save(out)'].join('\n'), spec, String(dpr), path.join(OUT, PROFILE + '_' + MODE + '_L' + LEVEL + '_' + names[zi] + '.png')]);
        if (!process.env.CART_TWO_KEEP) crops.forEach(c => { try { fs.unlinkSync(c.file); } catch (e) {} });
      } catch (e) { console.log('sheet', String(e).slice(0, 200)); }
    }
    /* a fight's round trip, the iPhone's way: the people sheets let go and asked again, each held back on the wire like a phone's */
    if (+SLOW) await page.route(/rig_mix(_packed)?\//, async (route) => { await new Promise(r => setTimeout(r, +SLOW)); await route.continue(); });
    await fr.evaluate(() => { try { setZoomAt(zoomBounds()[0] * 1.6, CVW / 2, CVH / 2); } catch (e) {} });
    const trip = await fr.evaluate(async () => {
      const out = []; const let1 = window.__mapSheetsLetGo ? __mapSheetsLetGo() : -1;
      out.push(Object.assign({ at: 'under the fight', letGo: let1 }, window.__CART_TWO_PROBE('S', false)));
      const again = window.__mapSheetsAgain ? __mapSheetsAgain() : -1;
      for (let i = 0; i < 12; i++) { out.push(Object.assign({ at: 'back on the map +' + (i * 400) + 'ms', again: i ? undefined : again }, window.__CART_TWO_PROBE(['S', 'E', 'N', 'W'][i % 4], i % 2 === 1)));
        await new Promise(r => setTimeout(r, 400)); }
      return out;
    });
    trip.forEach(r => { cases++; if (r.ghost) ghosts++; console.log(JSON.stringify(r)); });
  } catch (e) { console.log('ERR', String(e).slice(0, 400)); }
  console.log('errs', JSON.stringify(errs.slice(0, 5)));
  console.log('GHOSTS ' + ghosts + ' of ' + cases);
  await d.close();
})();
