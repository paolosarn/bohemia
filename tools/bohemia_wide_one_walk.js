/* WIDE ONE 12/14 (standing screen law 17; Paolo 12/13: 'You don't know how to serve me for my phone and then my widescreen laptop monitor'):
   walk every screen of the game from his late save (day 52, 44,000 batteries, ten killers; tools/bohemia_coordinator_late_save_eyes.js's
   company) at one glass and shoot each, the WHOLE screen (the top bar too). The pictures are what a lane checks by eye against law 17
   line by line; the numbers it prints are what gates/the_laptop_is_held_like_the_phone_gate.js holds.
     node tools/bohemia_wide_one_walk.js <outdir> <glass> [screens]
   glass: up (390 x 844, a phone upright), side (844 x 390, on its side), laptop (1920 x 1080, his widescreen), his (1917 x 863, his
   laptop's own browser), cheap (1366 x 657, a cheap laptop's browser). screens (comma list, default all): map, town, hall, board, stall,
   bar, smith, armourer, barber, clinic, lot, crew, relations, settings, fight, end. */
'use strict';
const path = require('path'), fs = require('fs');
const drive = require(path.join(__dirname, 'bohemia_drive_the_demo.js'));
const GLASS = { up: ['phone_portrait', 0, 0], side: ['phone_landscape', 0, 0], laptop: ['widescreen', 1920, 1080], his: ['widescreen', 1917, 863], cheap: ['laptop', 1366, 657] };
const HIRES = [['THE ROAD KNIGHT', 'hedge_knight', 9], ['THE BLADE', 'swordmaster', 8], ['THE GUN FOR HIRE', 'sellsword', 9], ['OLD SARGE', 'retired_soldier', 8], ['WILD ONE', 'wildman', 8], ['THE PIT', 'gladiator', 8], ['THE HUNTER', 'hunter', 8], ['THE BUTCHER', 'butcher', 7], ['THE MASON', 'mason', 7]];
const ALL = ['map', 'town', 'hall', 'board', 'stall', 'bar', 'smith', 'armourer', 'barber', 'clinic', 'lot', 'crew', 'relations', 'settings', 'fight', 'end'];

async function walk(out, glass, screens, opts) {
  opts = opts || {};
  const G = GLASS[glass]; if (!G) throw new Error('no glass ' + glass);
  fs.mkdirSync(out, { recursive: true });
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const d = await drive.open({ profile: G[0], fog: false, engage: false, arm });
  const fr = d.fr, page = d.page, errs = [], R = { glass, shots: {}, phone: null, numbers: {} };
  page.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  try {
    if (G[1]) await page.setViewportSize({ width: G[1], height: G[2] });
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 180000 });
    await fr.evaluate(([H]) => {
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
      try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
      DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
      loopSettleBats(44000, 'late save');
    }, [HIRES]);
    await page.waitForTimeout(2500);
    const shot = async (name) => { const f = path.join(out, glass + '_' + name + '.png'); await page.screenshot({ path: f }); R.shots[name] = f; console.log('shot', glass, name); };
    const phone = async () => page.evaluate(() => { const p = document.getElementById('bohphone'); if (!p) return null; const r = p.getBoundingClientRect(), cs = getComputedStyle(p);
      return { left: Math.round(r.left), top: Math.round(r.top), width: Math.round(r.width), height: Math.round(r.height), shown: cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity > 0.05 && !p.classList.contains('away'),
        W: innerWidth, H: innerHeight, scale: window.BohemiaPhone && BohemiaPhone.state && BohemiaPhone.state() && BohemiaPhone.state().rect ? BohemiaPhone.state().rect.scale : null }; });
    const sf = () => page.frames().find(f => /SETTLEMENT_SCREEN/.test(f.url()));
    const want = s => screens.indexOf(s) >= 0;
    if (want('map')) { await shot('map'); R.phone = await phone(); R.numbers.map = { phone: R.phone }; }
    const TOWN = opts.town || 'Church';
    const townScreens = ['town', 'hall', 'board', 'stall', 'bar', 'smith', 'armourer', 'barber', 'clinic', 'lot'].filter(want);
    if (townScreens.length) {
      await fr.evaluate((T) => { const b = ctBases()[T]; loopOpenTown({ name: T, x: b.x | 0, y: b.y | 0, tier: mapTierOf(T) }); }, TOWN);
      for (let i = 0; i < 90; i++) { const s0 = sf(); if (s0 && await s0.evaluate(() => !!(window.BohemiaSettlement && BohemiaSettlement.picIn && BohemiaSettlement.picIn())).catch(() => false)) break; await page.waitForTimeout(500); }   /* the town's own picture in, never a brown glass */
      await page.waitForTimeout(3500);
      const s = sf();
      const cam = async () => s.evaluate(() => { const c = BohemiaSettlement._cam ? BohemiaSettlement._cam() : null; return c ? { ox: c.ox, oy: c.oy, s: +(+c.s).toFixed(4), W: c.W, H: c.H, town: c.town, pic: c.pic } : null; });
      if (want('town')) { await shot('town'); R.numbers.town = { cam: await cam(), phone: await phone() }; }
      const order = await s.evaluate(() => BohemiaSettlement.order ? BohemiaSettlement.order() : []);
      for (const k of ['hall', 'board', 'stall', 'bar', 'smith', 'armourer', 'barber', 'clinic', 'lot'].filter(want)) {
        if (order.indexOf(k) < 0) { console.log('no', k, 'in', TOWN); continue; }
        const before = await cam();
        await s.evaluate((k) => BohemiaSettlement._sheet(k), k);
        await page.waitForTimeout(1800);
        await shot(k);
        const sheet = await s.evaluate(() => { const sh = document.getElementById('sheet'); if (!sh || !sh.classList.contains('on')) return null; const r = sh.getBoundingClientRect(); return { left: Math.round(r.left), top: Math.round(r.top), width: Math.round(r.width), height: Math.round(r.height), W: innerWidth, H: innerHeight }; });
        const off = await (await s.frameElement()).boundingBox();
        const ph = await phone();
        await s.evaluate(() => BohemiaSettlement._hide());
        await page.waitForTimeout(700);
        R.numbers[k] = { sheet, frameTop: off ? Math.round(off.y) : 0, phone: ph, camBefore: before, camAfter: await cam() };
      }
      if (want('barber') && order.indexOf('barber') >= 0) {
        await s.evaluate(() => BohemiaSettlement._sheet('barber')); await page.waitForTimeout(800);
        await s.evaluate(() => { const a = [...document.querySelectorAll('#sheet .act')].find(a => /chair/i.test(a.textContent)); if (a) a.click(); }); await page.waitForTimeout(900);
        await s.evaluate(() => { const a = [...document.querySelectorAll('#sheet .act, #sheet button')].find(a => /mirror/i.test(a.textContent)); if (a) a.click(); }); await page.waitForTimeout(9000);
        await shot('mirror');
        R.numbers.mirror = await page.evaluate(() => { const m = document.getElementById('mainmaker'); if (!m) return null; const b = m.querySelector('.mirror canvas.body'), g = m.querySelector('.grid'), rt = m.querySelector('.right');
          const box = e => { if (!e) return null; const r = e.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)]; };
          const tiles = [...m.querySelectorAll('.grid .tile')].map(box), lo = tiles.length ? Math.min(...tiles.map(t => t[1])) : null, hi = tiles.length ? Math.max(...tiles.map(t => t[1] + t[3])) : null;
          return { body: b ? { kind: b.dataset.body, facing: b.dataset.facing } : null, right: box(rt), grid: box(g), tilesTop: lo, tilesBottom: hi, W: innerWidth, H: innerHeight, state: window.__MAIN_MAKER || null }; });
        await page.evaluate(() => { const m = document.getElementById('mainmaker'); const b = m && [...m.querySelectorAll('button')].find(x => /^(DONE|GO)$/.test(x.textContent.trim())); if (b) b.click(); });
        await page.waitForTimeout(1500);
      }
      await fr.evaluate(() => { try { loopClose(); } catch (e) {} }); await page.waitForTimeout(1500);
    }
    for (const a of ['crew', 'relations', 'settings'].filter(want)) {
      await page.evaluate((a) => { if (a === 'settings') BohemiaPhone.open('settings'); else BohemiaPhone.press(a); }, a);
      await page.waitForTimeout(3500);
      await shot(a);
      R.numbers[a] = { phone: await phone() };
      await page.keyboard.press('Escape'); await page.waitForTimeout(600);
      await page.evaluate(() => { try { const s = document.getElementById('setwrap'); if (s && s.classList.contains('on')) s.classList.remove('on'); } catch (e) {} for (const f of [window].concat([...document.querySelectorAll('iframe')].map(i => i.contentWindow))) { try { const b = [...f.document.querySelectorAll('button')].find(x => /^(DONE|CLOSE|BACK|×)$/.test(x.textContent.trim()) && x.getBoundingClientRect().width > 0); if (b) b.click(); } catch (e) {} } });
      await page.waitForTimeout(1200);
    }
    if (want('fight')) {
      const ff = await drive.roadFightOffTheTown(d, null, 90000).catch(e => null);
      await page.waitForTimeout(9000);
      await shot('fight');
      R.numbers.fight = { up: !!ff, phone: await phone() };
    }
    if (want('end')) {   /* the fight's end screen: the fight as it stands, won (every level waits gate's way), and its spoils */
      let f = null; for (let i = 0; i < 60 && !f; i++) { const hh = await page.$('#fightFrame'); if (hh) { const c = await hh.contentFrame(); if (c && await c.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && FIGHT.S.units.length > 0).catch(() => false)) f = c; } if (!f) await page.waitForTimeout(250); }
      if (f) { await f.evaluate(() => { const S = FIGHT.S; S.units.filter(u => u.side === 'them').forEach(u => { u.dead = true; }); S.over = true; S.result = 'won'; showOver('won'); });
        const SF = () => page.frames().find(x => /SPOILS_SCREEN/.test(x.url()));
        for (let i = 0; i < 100 && !(SF() && await SF().evaluate(() => window.BohemiaSpoilsScreen && BohemiaSpoilsScreen.state.opened).catch(() => false)); i++) await page.waitForTimeout(200);
        await page.waitForTimeout(2500); await shot('end'); R.numbers.end = { phone: await phone() }; }
      else console.log('no fight for the end screen');
    }
  } catch (e) { console.log('ERR', String(e).slice(0, 300)); R.err = String(e).slice(0, 300); }
  R.errs = errs.slice(0, 6);
  await d.close();
  fs.writeFileSync(path.join(out, glass + '_numbers.json'), JSON.stringify(R, null, 1));
  return R;
}
module.exports = { walk, GLASS, ALL };
if (require.main === module) {
  const out = process.argv[2], glass = process.argv[3] || 'his', screens = process.argv[4] ? process.argv[4].split(',') : ALL;
  walk(out, glass, screens).then(R => { console.log(JSON.stringify(R.numbers).slice(0, 3000)); console.log('errs', JSON.stringify(R.errs)); });
}
