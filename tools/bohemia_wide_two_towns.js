/* WIDE TWO 12/15 (ask row 1220, standing screen law 17; Paolo 12/15 on his laptop, about 1910 x 800, the Mob's town with THE PIT:
   'why is the left side of the screen so empty and my phone is on the right side hello???'). Open every town from his late save (day 52,
   44,000 batteries, ten killers; tools/bohemia_coordinator_late_save_eyes.js's company), never a fresh game, at one glass, shoot the WHOLE
   screen and measure each town:
     bare    the share of the room the phone leaves (and of the whole glass) whose columns carry no building, no thing and nobody:
             plain ground from the top of the glass to the bottom
     off     the town's middle (the middle of what is built in the picture) off the middle of the room the phone leaves, in px
     under   the people, doors and things that stand under the phone (and its 14 px gap), and the share of the phone's rect they cover
     phone   the phone's rect and its scale (it must not change)
   node tools/bohemia_wide_two_towns.js <outdir> <glass> [Town,Town,...] [--plant]
   glass: his (1910 x 850: the town 1910 x 800 under the top bar, his screen), laptop (1920 x 1080), cheap (1366 x 768), ultra (2560 x 1080),
   browser (1366 x 657, a cheap laptop's browser), up (390 x 844), side (844 x 390), or WxH.
   The numbers go to <outdir>/<glass>.json; gates/the_town_fills_the_wide_glass_gate.js holds them. */
'use strict';
const path = require('path'), fs = require('fs');
const drive = require(path.join(__dirname, 'bohemia_drive_the_demo.js'));
const GLASS = { his: ['widescreen', 1910, 850], laptop: ['widescreen', 1920, 1080], cheap: ['laptop', 1366, 768], ultra: ['widescreen', 2560, 1080], browser: ['laptop', 1366, 657],
  up: ['phone_portrait', 0, 0], side: ['phone_landscape', 0, 0] };
const TOWNS = ['Anarchists', 'Blues', 'Caravans', 'Cartel', 'Church', 'Colorful', 'Custom', 'Homeless', 'Mob', 'Network', 'Reds', 'Remnants', 'Trades', 'Volunteers'];
const HIRES = [['THE ROAD KNIGHT', 'hedge_knight', 9], ['THE BLADE', 'swordmaster', 8], ['THE GUN FOR HIRE', 'sellsword', 9], ['OLD SARGE', 'retired_soldier', 8], ['WILD ONE', 'wildman', 8], ['THE PIT', 'gladiator', 8], ['THE HUNTER', 'hunter', 8], ['THE BUTCHER', 'butcher', 7], ['THE MASON', 'mason', 7]];

async function walk(out, glass, towns, opts) {
  opts = opts || {};
  let G = GLASS[glass];
  if (!G) { const m = /^(\d+)x(\d+)$/.exec(glass); if (!m) throw new Error('no glass ' + glass); G = ['widescreen', +m[1], +m[2]]; }
  fs.mkdirSync(out, { recursive: true });
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const d = await drive.open(Object.assign({ profile: G[0], fog: false, engage: false, arm }, (opts.slow || opts.bare) ? { noWorker: true } : {}));
  const fr = d.fr, page = d.page, errs = [], R = { glass, size: null, towns: {}, phone: null };
  page.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  try {
    if (G[1]) await page.setViewportSize({ width: G[1], height: G[2] });
    if (opts.slow) {   /* a real connection: the town's own picture list, its walk file and its pictures land seconds after the town opens */
      const late = ms => async route => { await new Promise(r => setTimeout(r, ms)); try { await route.continue(); } catch (e) {} };
      await page.context().route(/settlement_ground_towns\/settlement_ground\.json/, late(opts.slow));
      await page.context().route(/settlement_ground_towns\/settlement_walk\.json/, late(opts.slow + 1500));
      await page.context().route(/settlement_ground_towns\/[a-z_]+\.webp/, late(opts.slow + 3000));
    }
    if (opts.bare) {   /* PLANTED: the pictures' walk blocks as they were before the town went on (only what stands inside the town's old frame) */
      await page.context().route(/settlement_ground_towns\/settlement_walk\.json/, async route => {
        const r = await route.fetch(); const j = await r.json();
        for (const k of Object.keys(j.pictures || {})) { const P = j.pictures[k]; if (/_tall/.test(k) || !P.blocks) continue; P.blocks = P.blocks.filter(b => b[2] > 600 && b[0] < 2660); }
        await route.fulfill({ response: r, body: JSON.stringify(j), headers: { 'content-type': 'application/json' } }); });
    }
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 180000 });
    await fr.evaluate(([H]) => {
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
      try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
      DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
      loopSettleBats(44000, 'late save');
    }, [HIRES]);
    await page.waitForTimeout(2500);
    R.size = await page.evaluate(() => [innerWidth, innerHeight]);
    R.phone = await page.evaluate(() => { const p = document.getElementById('bohphone'); if (!p) return null; const r = p.getBoundingClientRect();
      return { left: Math.round(r.left), top: Math.round(r.top), width: Math.round(r.width), height: Math.round(r.height), scale: window.BohemiaPhone && BohemiaPhone.state && BohemiaPhone.state() && BohemiaPhone.state().rect ? BohemiaPhone.state().rect.scale : null }; });
    const sf = () => page.frames().find(f => /SETTLEMENT_SCREEN/.test(f.url()));
    for (const T of towns) {
      const ok = await fr.evaluate((T) => { const b = ctBases()[T]; if (!b) return false; loopOpenTown({ name: T, x: b.x | 0, y: b.y | 0, tier: mapTierOf(T) }); return true; }, T).catch(e => String(e));
      if (ok !== true) { console.log('no town', T, ok); R.towns[T] = { error: 'no town ' + ok }; continue; }
      for (let i = 0; i < 90; i++) { const s0 = sf(); if (s0 && await s0.evaluate((T) => !!(window.BohemiaSettlement && BohemiaSettlement.picIn && BohemiaSettlement.picIn() && S.place && S.place.name === T), T).catch(() => false)) break; await page.waitForTimeout(500); }
      if (opts.plant) { const s0 = sf(); if (s0) await s0.evaluate(() => { window.__WIDE_TWO_OFF = true; }).catch(() => {}); }
      await page.waitForTimeout(3500);
      const s = sf();
      const m = await s.evaluate(() => BohemiaSettlement._wideTwo ? BohemiaSettlement._wideTwo() : { error: 'no _wideTwo' }).catch(e => ({ error: String(e).slice(0, 300) }));
      /* a centre held from somewhere else (as the burnt-house look does, or a centre taken on another picture or another phone), then the
         town lays itself out again (a resize, the phone speaking, a picture landing): the camera must be back on the fit */
      await s.evaluate(() => { const B = BohemiaSettlement, c = B._cam(); B.lookAt(c.pic[0] * 0.25, c.pic[1] / 2); window.dispatchEvent(new Event('resize')); }).catch(() => {});
      await page.waitForTimeout(700);
      m.afterHeld = await s.evaluate(() => { const r = BohemiaSettlement._wideTwo(); return { off: r.off, ox: r.ox, bare: r.bare, hold: r.hold, peopleUnder: r.peopleUnder, doorsUnder: r.doorsUnder }; }).catch(e => ({ error: String(e).slice(0, 200) }));
      const ph = await page.evaluate(() => { const p = document.getElementById('bohphone'); if (!p) return null; const r = p.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)]; });
      m.phonePage = ph;
      const file = path.join(out, glass + '_' + T.toLowerCase() + (opts.plant ? '_PLANT' : '') + (opts.bare ? '_BARE' : '') + '.png');
      if (!opts.noShots) await page.screenshot({ path: file });
      m.shot = file; R.towns[T] = m;
      console.log(glass, T, 'held->off', m.afterHeld && m.afterHeld.off, 'bare', m.bare, 'run', m.bareRun, 'glass', m.bareGlass, 'off', m.off, 'under', JSON.stringify(m.peopleUnder), JSON.stringify(m.doorsUnder), 'things', m.thingsUnder, 's', m.s, 'ox', m.ox);
      await fr.evaluate(() => { try { loopClose(); } catch (e) {} }); await page.waitForTimeout(1200);
    }
  } catch (e) { console.log('ERR', String(e).slice(0, 400)); R.error = String(e).slice(0, 400); }
  R.errs = errs.slice(0, 8);
  fs.writeFileSync(path.join(out, glass + (opts.plant ? '_PLANT' : '') + (opts.bare ? '_BARE' : '') + '.json'), JSON.stringify(R, null, 1));
  await d.close();
  return R;
}
module.exports = { walk, TOWNS, GLASS };
if (require.main === module) {
  const out = process.argv[2], glass = process.argv[3] || 'his', towns = process.argv[4] && !/^--/.test(process.argv[4]) ? process.argv[4].split(',') : TOWNS;
  const sl = process.argv.find(a => /^--slow=/.test(a));
  walk(out, glass, towns, { plant: process.argv.includes('--plant'), slow: sl ? +sl.split('=')[1] : 0 }).then(() => process.exit(0), e => { console.log(e); process.exit(1); });
}
