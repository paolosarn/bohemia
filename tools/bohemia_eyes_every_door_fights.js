/* ============================================================================
   EYES: EVERY DOOR INTO A FIGHT, ENTERED (VAMILY rule 502(c): 'a number from a test of one function is not proof'; Paolo 11/30: 'I'm
   just getting a bunch of killers... and then I'm still facing like one or two enemies').
   The page he plays (EYES_PAGE=alpha|demo, upright), a new game through the door, the first town; then his company is swapped for
   killers made by the crew screen's own climb (EYES_KILLERS, from tools/bohemia_eyes_five_killers.js --company-out), both clocks set to
   EYES_DAY, his name at EYES_CLOUT. Then each door, through the map's OWN code, the fight it hands over entered (ENGAGE), and the board
   read at the bell: how many of theirs stand, their kinds, their blood and armour, how many of his; then AUTO at 4x to the end, LEAVE.
     band:<agenda>   a party on the map he chases (PARTY_CHASE, mapContact: partySizeOf)
     hunt:<event>    a road event that comes for him (huntSpawn, the forced events: crazed_wanderer, bounty_squad, casino_security_bot)
     card:<event>    a road event he takes on from its card (roadContactFight: scavenger_shakedown, toll_crew, patrols_collide)
   EYES_DOORS=band:patrol,band:caravan,band:crew,hunt:crazed_wanderer,hunt:bounty_squad,card:scavenger_shakedown,card:toll_crew
   node tools/bohemia_eyes_every_door_fights.js <outdir>        writes <outdir>/doors.json
   ========================================================================== */
'use strict';
const { chromium } = (function () { try { return require('/opt/node22/lib/node_modules/playwright'); } catch (e) { return require('playwright'); } })();
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const OUT = process.argv[2] || '/tmp/eyes_doors';
const BASE = 'https://paolosarn.github.io/bohemia/', PUBLISHED = ['slices/', 'engine/', 'records/target/'];
const FILE = process.env.EYES_PAGE === 'alpha' ? 'slices/BOHEMIA_ALPHA_0_9.html' : 'slices/BOHEMIA_DEMO.html';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp',
  '.jpg': 'image/jpeg', '.gif': 'image/gif', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.m4a': 'audio/mp4', '.webm': 'audio/webm',
  '.opus': 'audio/ogg', '.glb': 'model/gltf-binary', '.bin': 'application/octet-stream', '.txt': 'text/plain', '.woff2': 'font/woff2' };
const DOORS = (process.env.EYES_DOORS || 'band:patrol,band:caravan,band:crew,hunt:crazed_wanderer,hunt:bounty_squad,card:scavenger_shakedown,card:toll_crew').split(',');
const DAY = +(process.env.EYES_DAY || 40), CLOUT = +(process.env.EYES_CLOUT || 500);
fs.mkdirSync(OUT, { recursive: true });
const LOG = path.join(OUT, 'run.log');
const log = (...a) => { const s = new Date().toISOString().slice(11, 19) + ' ' + a.join(' '); fs.appendFileSync(LOG, s + '\n'); console.log(s); };
/* ENGAGE on every meet card, the way the demo driver's engage does (MEET_DONE(true)) */
const ENGAGE = "setInterval(function(){ try { if (window.MEET && MEET.up && window.MEET_DONE) { window.__EYES_ENGAGED = (window.__EYES_ENGAGED|0) + 1; MEET_DONE(true); } } catch (e) {} }, 250);";

(async () => {
  const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true, serviceWorkers: 'block' });
  await ctx.route('**/*', async (route) => {
    const u = route.request().url(); if (!u.startsWith(BASE)) return route.abort();
    const rel = decodeURIComponent(u.slice(BASE.length).split('?')[0].split('#')[0]), f = path.join(ROOT, rel);
    if (!PUBLISHED.some(p => rel.startsWith(p)) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) return route.fulfill({ status: 404, body: '' });
    return route.fulfill({ status: 200, body: fs.readFileSync(f), headers: { 'Content-Type': MIME[path.extname(f).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'max-age=600' } });
  });
  await ctx.addInitScript({ content: ENGAGE });
  if (process.env.EYES_WORLD) await ctx.addInitScript({ content: "try { if (!sessionStorage.getItem('eyes.seeded')) { localStorage.setItem('bohemia.world.next.v1', " + JSON.stringify(process.env.EYES_WORLD) + "); sessionStorage.setItem('eyes.seeded', '1'); } } catch (e) {}" });
  const page = await ctx.newPage(), errs = [];
  page.on('pageerror', e => { errs.push(String(e).slice(0, 200)); log('PAGEERROR', String(e).slice(0, 160)); });
  const wait = (ms) => page.waitForTimeout(ms);
  const until = async (fn, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { try { const v = await fn(); if (v) return v; } catch (e) {} await wait(300); } return null; };
  const frame = (re) => page.frames().find(f => re.test(f.url())) || null;
  const city = () => frame(/BOHEMIA_CITY_WORLD/), fightF = () => frame(/BOHEMIA_FIGHT\.html/);
  const box = async (f) => { if (f === page.mainFrame()) return { x: 0, y: 0 }; const h = await f.frameElement(); return h ? h.boundingBox() : null; };
  const tapText = async (sel, re) => { for (const f of page.frames()) { try {
      const b = await f.evaluate(([sel, re]) => { const e = [...document.querySelectorAll(sel)].filter(x => new RegExp(re, 'i').test((x.textContent || '').trim())).filter(x => { const r = x.getBoundingClientRect(), st = getComputedStyle(x); return r.width > 4 && r.height > 4 && st.visibility !== 'hidden' && st.display !== 'none'; }).pop();
        if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }, [sel, re]);
      if (b) { const fb = await box(f); if (fb) { await page.touchscreen.tap(fb.x + b.x, fb.y + b.y); return true; } } } catch (e) {} } return false; };

  await page.goto(BASE + FILE, { waitUntil: 'load', timeout: 300000 });
  await require(require('path').join(__dirname, '..', 'tools', 'bohemia_open_the_game.js')).openTheGame(page).catch(() => false);   /* RUN EIGHT 12/7, rule 579: the alpha opens on VOTE; its game waits for RUN */
  if (FILE.indexOf('ALPHA') < 0) await until(async () => tapText('div,button,span', '^NEW GAME$'), 120000); else await until(async () => tapText('div,button,span', '^NEW GAME$'), 15000);
  await wait(2000); await until(async () => tapText('#fronttap', 'BEGIN'), 120000); await wait(3500);
  for (let i = 0; i < 20; i++) { if (!(await tapText('button,div', '^GO$'))) { if (i > 2) break; await wait(2500); continue; } await wait(3000); }
  if (FILE.indexOf('ALPHA') >= 0) { await wait(2000); await page.evaluate(() => { const t = document.querySelector('.tab[data-p="run"]'); if (!t) throw new Error('THE RUN TAB IS GONE from the alpha'); t.click(); }); }   /* RUN EIGHT 12/7: a missing tab is loud, never skipped (one_world_tab_gate) */
  await until(async () => { const c = city(); return c && await c.evaluate(() => typeof LOOP !== 'undefined' && MODE === 'city' && !!LOOP.open); }, 120000);
  await wait(4000);
  const co = process.env.EYES_KILLERS ? JSON.parse(fs.readFileSync(process.env.EYES_KILLERS, 'utf8')) : null;
  await page.evaluate(([co, clout]) => { if (co) { localStorage.setItem('bohemia.company.v1', JSON.stringify(co)); localStorage.removeItem('bohemia.company.line.v1'); localStorage.setItem('bohemia.hired.v1', '[]'); }
    localStorage.setItem('bohemia.renown.v1', JSON.stringify({ score: clout, keys: [], log: [] })); }, [co, CLOUT]);
  await city().evaluate((D) => { T.day = D; if (typeof DAY !== 'undefined' && DAY) DAY.day = D; }, DAY);
  await tapText('button', '^LEAVE$'); await until(async () => city().evaluate(() => !LOOP.open), 30000); await wait(2000);
  const who = await city().evaluate(() => ({ strength: BohemiaJobKinds.strength(), men: BohemiaJobKinds.roster().men.map(m => m.name + ' L' + m.level) }));
  log('the company', JSON.stringify(who).slice(0, 400), 'day', DAY, 'clout', CLOUT, 'page', FILE);
  const rows = [];
  for (const door of DOORS) {
    const [how, what] = door.split(':');
    /* the demo keeps a fight page warm under the map: mark the fight standing now, so only a NEW fight handed over is read */
    for (const f of page.frames()) { if (!/BOHEMIA_FIGHT\.html/.test(f.url())) continue; await f.evaluate(() => { try { if (FIGHT.S) FIGHT.S.__eyesOld = 1; } catch (e) {} }).catch(() => {}); }
    const clock0 = await city().evaluate(() => ({ day: DAY.day, min: Math.round(DAY.min) })).catch(() => null);   /* rule 505: a fight costs an hour */
    /* off the towns: stand him where the first party of the map stands (a road), so a hunter does not wait off a town's ground */
    const fired = await city().evaluate(([how, what]) => {
      try {
        if (LOOP.open) return 'in a town';
        try { contactClear(); } catch (e) {}   /* the map's own 'a contact is posted' latch, left set by the door before */
        const P = (partiesAll() || []).filter(p => p && p.at);
        const off = P.filter(p => { try { return !loopTownAt(p.at.x | 0, p.at.y | 0, 2); } catch (e) { return true; } });
        if (how === 'band') { const p = off.filter(q => q.agenda === what)[0] || P.filter(q => q.agenda === what)[0]; if (!p) return 'no ' + what + ' on the map (' + P.map(q => q.agenda).join(',') + ')';
          city.x = p.at.x | 0; city.y = p.at.y | 0; PARTY_CHASE = p.id; const n = partySizeOf(p); mapContact(); return { party: p.id, faction: p.from && p.from.faction, sized: n }; }
        const spot = off[0]; if (spot) { city.x = spot.at.x | 0; city.y = spot.at.y | 0; }
        if (how === 'hunt') { HUNT = null; const ok = huntSpawn({ id: what, name: what.replace(/_/g, ' '), kind: 'forced' }); if (!HUNT) return 'no hunter made (' + ok + ')';
          const c = HUNT.count; HUNT.at = [city.x, city.y]; mapContact(); return { hunter: HUNT ? HUNT.id : 'caught', sized: c }; }
        if (how === 'card') { roadContactFight({ id: what, name: what.replace(/_/g, ' '), seq: 1 }); return { card: what }; }
        return 'unknown door';
      } catch (e) { return 'THREW ' + String(e).slice(0, 120); } }, [how, what]);
    const got = await until(async () => { const f = fightF(); if (!f) return null; return await f.evaluate(() => (typeof FIGHT !== 'undefined' && FIGHT.S && !FIGHT.S.__eyesOld && FIGHT.S.units && FIGHT.S.units.length && typeof FIGHT_OPTS !== 'undefined' && FIGHT_OPTS && FIGHT_OPTS.party) ? true : null).catch(() => null); }, 45000);
    if (!got) { log('DOOR', door, '| fired', JSON.stringify(fired), '| NO FIGHT CAME'); rows.push({ door, fired, fight: null }); continue; }
    await wait(1500);
    const S = await fightF().evaluate(() => { const U = FIGHT.S.units, them = U.filter(u => u.side !== 'you'), mine = U.filter(u => u.side === 'you'), k = {};
      them.forEach(u => { k[u.kind] = (k[u.kind] || 0) + 1; });
      return { them: them.length, mine: mine.length, kinds: k, champ: them.filter(u => u.champion).length, boss: them.filter(u => u.boss).length,
        theirHp: them.reduce((a, u) => a + (u.hpMax || 0), 0), theirArmour: them.reduce((a, u) => a + (u.armHMax || 0) + (u.armBMax || 0), 0),
        myHp: mine.reduce((a, u) => a + (u.hpMax || 0), 0), myArmour: mine.reduce((a, u) => a + (u.armHMax || 0) + (u.armBMax || 0), 0),
        faction: (typeof FIGHT_OPTS !== 'undefined' && FIGHT_OPTS.party && FIGHT_OPTS.party.faction) || null, days: (typeof FIGHT_OPTS !== 'undefined' && FIGHT_OPTS.party && FIGHT_OPTS.party.days) || null }; });
    log('DOOR', door, '| fired', JSON.stringify(fired).slice(0, 160), '| THEIRS', S.them, 'vs HIS', S.mine, '| kinds', JSON.stringify(S.kinds).slice(0, 200), '| blood+armour theirs', S.theirHp + '+' + S.theirArmour, 'his', S.myHp + '+' + S.myArmour, '| dressed d' + S.days);
    /* AUTO at 4x to the end, then LEAVE */
    await fightF().evaluate(() => { try { UI.auto = true; UI.hand = 4; } catch (e) {} });
    const over = await until(async () => { const f = fightF(); if (!f) return 'closed'; return await f.evaluate(() => FIGHT.S.over ? (FIGHT.S.result || 'over') : null).catch(() => null); }, 100000);
    S.result = over || 'NOT OVER IN 100 s';
    /* did he lose a man: his men dead or struck down at the end, read off the fight's own units */
    try { const f = fightF(); if (f) S.lost = await f.evaluate(() => { const m = FIGHT.S.units.filter(u => u.side === 'you'); return { dead: m.filter(u => u.dead).length, down: m.filter(u => u.down).length, fled: m.filter(u => u.fled).length }; }); } catch (e) {}
    log('  ended', S.result, 'his men', JSON.stringify(S.lost || null));
    rows.push({ door, fired, fight: S });
    fs.writeFileSync(path.join(OUT, 'doors.json'), JSON.stringify({ page: FILE, day: DAY, clout: CLOUT, who, rows, errs }, null, 1));
    for (let i = 0; i < 10; i++) { const sp = frame(/SPOILS_SCREEN/); if (!sp && !fightF()) break; await tapText('button', '^LEAVE$'); await wait(2500); }
    await until(async () => !fightF() && !frame(/SPOILS_SCREEN/) && await city().evaluate(() => !LOOP.fighting), 40000);
    try { if (await city().evaluate(() => !!LOOP.open)) { await tapText('button', '^LEAVE$'); await wait(2500); } } catch (e) {}
    { const clock1 = await city().evaluate(() => ({ day: DAY.day, min: Math.round(DAY.min) })).catch(() => null);
      if (clock0 && clock1) { const dm = (clock1.day - clock0.day) * 1440 + clock1.min - clock0.min; rows[rows.length - 1].clock = { before: clock0, after: clock1, minutes: dm }; log('  the clock', JSON.stringify(clock0), '->', JSON.stringify(clock1), '=', dm, 'min'); } }
    await city().evaluate((D) => { T.day = D; if (typeof DAY !== 'undefined' && DAY) DAY.day = D; }, DAY).catch(() => {});
    await wait(1500);
  }
  fs.writeFileSync(path.join(OUT, 'doors.json'), JSON.stringify({ page: FILE, day: DAY, clout: CLOUT, who, rows, errs }, null, 1));
  log('page errors', errs.length); await browser.close();
})().catch(e => { console.error(e.stack || e.message); process.exit(1); });
