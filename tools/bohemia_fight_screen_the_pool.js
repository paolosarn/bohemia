#!/usr/bin/env node
/* ============================================================================
   FIGHT SCREEN 8: THE COMPANY'S ROUNDS ON THE BAR (12/6/26; VAMILY rule 521(d), ask row 931; Paolo 12/6: 'how the fuck do I have the
   ability to shoot... Each bullet that I buy matches that I shoot... with a gun's rapid shoot, each round of shooting is one ammo').
   MEASURED BEFORE (BUILD 12/6r): AMMO ONE's FIGHT.pool() counted the company's rounds, and nothing on the fight's bar or the phone showed
   it; the man's card showed only his own gun's share.
   node tools/bohemia_fight_screen_the_pool.js <part> <out>
     page <laptop|phone>  the fight page alone, four gunmen of his (a pistol, a rifle, a box SMG that fires bursts, a shotgun) against a road
                          crew on AUTO, the company holding ROUNDS (default 30): every frame the bar's number (#pool), FIGHT.pool().left,
                          and the rounds of his still in the air; the warnings as they came; stills at the start, at LOW and at DRY
     bare <laptop>        the same board with no company count (a test board): the bar shows nothing
     zero <laptop|phone>  the fight page with the company at none (row 943): on each of his turns the STRIKE square's picture against what is in his hands
     demo                 the real demo on a phone upright, a road fight: the bar and the phone's top line against FIGHT.pool(); the
                          count staged to LOW and to DRY (his men's spend set on the fight's own units): both say it
   POOL_PLANT=1: the fight served with the bar never drawn (tickPool returns); STRIKE_PLANT=1: the STRIKE picture by his job as before; so the gate can see itself fail.
   Writes <out>/pool.json and <out>/*.png.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os');
const ROOT = path.join(__dirname, '..');
const PART = process.argv[2] || 'page', OUT = process.argv[process.argv.length - 1] || '/tmp/fight_pool', WAY = process.argv[3] === 'phone' ? 'phone_portrait' : 'laptop';
fs.mkdirSync(OUT, { recursive: true });
const { open, roadFightOffTheTown } = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), a.join(' '));
const serve = {}, ROUNDS = +(process.env.ROUNDS || 30);
if (process.env.STRIKE_PLANT) { const src = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_FIGHT.html'), 'utf8'), a = "const w = v && v.weapon; if (w && w.fists) return 'brawny';";   /* row 943 as it was: his job's picture */
  if (src.indexOf(a) < 0) throw new Error('STRIKE_PLANT: the fight no longer carries strikePic'); const o = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'strikeplant-')), 'BOHEMIA_FIGHT.html');
  fs.writeFileSync(o, src.replace(a, "return JOB_ICON[v && v.job] || 'mace_mastery';")); serve['/slices/BOHEMIA_FIGHT.html'] = o; }
if (process.env.POOL_PLANT) { const src = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_FIGHT.html'), 'utf8'), a = 'function tickPool(now) {';
  if (src.indexOf(a) < 0) throw new Error('POOL_PLANT: the fight no longer carries tickPool'); const o = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'poolplant-')), 'BOHEMIA_FIGHT.html');
  fs.writeFileSync(o, src.replace(a, a + ' return;')); serve['/slices/BOHEMIA_FIGHT.html'] = o; }
const g = (main, off, body, head) => ({ main, off, body: body || null, head: head || null, bag: [] });
const GUNS = [{ background: 'sellsword', name: 'YOU', main: true, gear: g('dagger', null, 'riot_gear_jacket', 'football_helmet') },
  { background: 'sellsword', name: 'DESI', gear: g('lever_rifle', null, 'riot_gear_jacket', null) },
  { background: 'sellsword', name: 'RAUL', gear: g('box_smg', null, null, 'football_helmet') },
  { background: 'sellsword', name: 'CHUY', gear: g('pump_shotgun', null, 'riot_gear_jacket', 'football_helmet') }];
const W = { part: PART, way: WAY, plant: !!process.env.POOL_PLANT, rounds: ROUNDS };
const done = () => fs.writeFileSync(path.join(OUT, 'pool.json'), JSON.stringify(W, null, 1));
const read = (f) => f.evaluate(() => { const el = document.getElementById('pool'), P = FIGHT.pool ? FIGHT.pool() : null, r = el ? el.getBoundingClientRect() : null;
  return { shown: !!el && !el.hidden && !!r && r.width > 0, n: el && el.dataset.left != null ? +el.dataset.left : null, text: el ? el.textContent : '', low: !!el && el.classList.contains('low'), dry: !!el && el.classList.contains('dry'),
    aria: el ? el.getAttribute('aria-label') : '', pool: P, inFlight: poolInFlight(performance.now()), box: r ? [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)] : null, lowAt: R('ours.gun_rounds').low_at }; });
(async () => {
  if (PART === 'page' || PART === 'bare') {
    const o = { seed: 9, kind: 'desert', company: GUNS, cap: 12, formation: null, party: { count: 6, days: 3, difficulty: 1, faction: 'brigands' }, teach: false, deploy: false, auto: true, speed: 2 };
    const pre = PART === 'bare' ? 'try{localStorage.clear()}catch(e){}' : "try{localStorage.clear();localStorage.setItem('bohemia.supplies.v1',JSON.stringify({food:10,tape:0,meds:0,rounds:" + ROUNDS + "}))}catch(e){}";
    const d = await open({ file: 'BOHEMIA_FIGHT.html', bare: true, profile: WAY, serve, arm: pre + 'window.FIGHT_OPTS=' + JSON.stringify(o) + ';' });
    const errs = []; d.page.on('pageerror', e => errs.push(String(e && e.message || e))); W.errs = errs;
    await d.page.waitForFunction(() => typeof FIGHT_UI !== 'undefined' && FIGHT_UI.board && FIGHT.S && FIGHT.S.round, null, { timeout: 90000 });
    await d.page.waitForTimeout(600);
    W.start = await read(d.page);
    await d.page.screenshot({ path: path.join(OUT, WAY + '_start.png') });
    if (PART === 'page') {
      /* every frame until the fight ends or 60 s: the bar's number, the pool, in flight; stills the frame LOW and DRY first show */
      W.frames = await d.page.evaluate(() => new Promise(res => { const out = [], t0 = performance.now();
        const f = (now) => { const el = document.getElementById('pool'), P = FIGHT.pool();
          out.push([Math.round(now - t0), el && el.dataset.left != null ? +el.dataset.left : null, P ? P.left : null, poolInFlight(now), el && el.classList.contains('low') ? 1 : 0, el && el.classList.contains('dry') ? 1 : 0, el && el.classList.contains('warn') ? 1 : 0]);
          if (now - t0 < 60000 && !FIGHT.S.over) requestAnimationFrame(f); else res(out); };
        requestAnimationFrame(f); }));
      W.warns = await d.page.evaluate(() => UI.poolWarns || []);
      W.end = await read(d.page);
      W.fired = await d.page.evaluate(() => FIGHT.S.units.filter(v => v.side === 'you').reduce((a, v) => a + (v.poolSpent | 0), 0));
      W.bursts = await d.page.evaluate(() => FIGHT.S.log.filter(e => e.t === 'attack' && e.burst && FIGHT.byId(e.id) && FIGHT.byId(e.id).side === 'you').length);
      await d.page.screenshot({ path: path.join(OUT, WAY + '_end.png') });
      log('page', WAY, JSON.stringify({ start: W.start.n, end: W.end.n, fired: W.fired, bursts: W.bursts, warns: W.warns, frames: W.frames.length }));
    } else log('bare', JSON.stringify(W.start));
    await d.close();
  } else if (PART === 'zero') {
    /* ROW 943 (EYES 7): a fight that opens with the company's rounds at none: every gun slung, his fists up; on each of his turns the STRIKE
       square's picture (the fight's own; the phone's big STRIKE well is a copy of it) against what is in his hands */
    const o = { seed: 9, kind: 'desert', company: GUNS.concat([{ background: 'sellsword', name: 'LUPE', gear: g('winged_mace', 'buckler', 'riot_gear_jacket', null) }]), cap: 12, formation: null,
      party: { count: 4, days: 3, difficulty: 1, faction: 'brigands' }, teach: false, deploy: false, auto: false };
    const d = await open({ file: 'BOHEMIA_FIGHT.html', bare: true, profile: WAY, serve, arm: "try{localStorage.clear();localStorage.setItem('bohemia.supplies.v1',JSON.stringify({food:10,tape:0,meds:0,rounds:0}))}catch(e){}window.FIGHT_OPTS=" + JSON.stringify(o) + ';' });
    const errs = []; d.page.on('pageerror', e => errs.push(String(e && e.message || e))); W.errs = errs;
    await d.page.waitForFunction(() => typeof FIGHT_UI !== 'undefined' && FIGHT_UI.board && FIGHT.S && FIGHT.S.round, null, { timeout: 90000 });
    W.turns = [];
    for (let k = 0; k < 6 && W.turns.length < 4; k++) {
      for (let i = 0; i < 160; i++) { if (await d.page.evaluate(() => { const u = FIGHT.current(); return !!u && crewControlled(u) && !UI.anim.length && !FIGHT.S.over; })) break; await d.page.waitForTimeout(250); }
      await d.page.waitForTimeout(300);
      const t = await d.page.evaluate(() => { const u = FIGHT.current(), sk = document.getElementById('skills'); if (sk) sk.dataset.key = ''; hud(); const c = document.querySelector('#bstrike canvas');
        return { who: u.name, weapon: u.weapon ? u.weapon.id : null, fists: !!(u.weapon && u.weapon.fists), slung: u.slung ? u.slung.id : null, job: u.job, pic: c ? c.dataset.perk : null, pool: FIGHT.pool() }; });
      if (!W.turns.some(x => x.who === t.who)) W.turns.push(t);
      if (W.turns.length === 1) { await d.page.screenshot({ path: path.join(OUT, WAY + '_zero.png') }); W.strikeBox = await d.page.evaluate(() => { const b = document.getElementById('bstrike').getBoundingClientRect(), k = document.getElementById('skills').getBoundingClientRect(); return { x: Math.min(b.x, k.x), y: Math.min(b.y, k.y), w: Math.max(b.right, k.right) - Math.min(b.x, k.x), h: Math.max(b.bottom, k.bottom) - Math.min(b.y, k.y) }; }); }
      await d.page.evaluate(() => { const u = FIGHT.current(); FIGHT.endTurn(u); take(); hud(); });
      await d.page.waitForTimeout(400);
    }
    log('zero', JSON.stringify(W.turns));
    await d.close();
  } else if (PART === 'demo') {
    const d = await open({ profile: 'phone_portrait', serve }), p = d.page, errs = []; p.on('pageerror', e => errs.push(String(e && e.message || e))); W.errs = errs;
    const f = await roadFightOffTheTown(d);
    if (!f) { W.noFight = true; done(); await d.close(); return; }
    for (let i = 0; i < 80; i++) { const s = await f.evaluate(() => ({ dep: !!FIGHT.S.deploy, round: FIGHT.S.round })); if (!s.dep && s.round) break; if (s.dep) await f.evaluate(() => { try { fightNow(); } catch (e) {} }); await p.waitForTimeout(400); }
    for (let i = 0; i < 80; i++) { if (await p.evaluate(() => !!document.querySelector('#bohphone.on .fight.on') && !document.querySelector('#bohphone .cmb.on')).catch(() => false)) break; await p.waitForTimeout(250); }
    await p.waitForTimeout(900);
    const settle = async (want) => { for (let i = 0; i < 30; i++) { const r = await read(f); if (r.n === want(r)) return; await p.waitForTimeout(200); } };   /* a box under load draws late: wait for the bar's own frame */
    const phone = () => p.evaluate(() => { const e = document.querySelector('#bohphone .stat .pool'); if (!e) return null; const r = e.getBoundingClientRect();
      return { shown: r.width > 0 && getComputedStyle(e).display !== 'none', n: e.dataset.n != null ? +e.dataset.n : null, text: e.textContent, low: e.classList.contains('low'), dry: e.classList.contains('dry'), box: [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)] }; });
    const phoneBox = () => p.evaluate(() => { const r = document.getElementById('bohphone').getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: 70 }; });
    await settle(r => r.pool && r.pool.left); await p.waitForTimeout(400);
    /* ROW 943: the STRIKE square's picture, what he will hit with (his turn: the square is his) */
    const strike = () => f.evaluate(() => { const u = FIGHT.current(), sk = document.getElementById('skills'); if (sk) sk.dataset.key = ''; hud();
      const c = document.querySelector('#bstrike canvas');
      return { who: u && u.name, mine: !!u && crewControlled(u), weapon: u && u.weapon ? u.weapon.id : null, fists: !!(u && u.weapon && u.weapon.fists), job: u && u.job, pic: c ? c.dataset.perk : null, drawn: c ? c.dataset.perk === strikePic(u) : false,
        men: FIGHT.S.units.filter(v => v.side === 'you' && FIGHT.fighter(v)).map(v => ({ name: v.name, weapon: v.weapon ? v.weapon.id : null, fists: !!(v.weapon && v.weapon.fists), slung: v.slung ? v.slung.id : null, job: v.job, pic: strikePic(v) })) }; });
    for (let i = 0; i < 160; i++) { if (await f.evaluate(() => { const u = FIGHT.current(); return !!u && crewControlled(u) && !UI.anim.length && !FIGHT.S.over; })) break; await p.waitForTimeout(250); }
    W.open = { bar: await read(f), phone: await phone(), strike: await strike() };
    await p.screenshot({ path: path.join(OUT, 'demo_open.png'), clip: await phoneBox() });
    /* the count staged on the fight's own units: LOW (one under low_at), then DRY */
    const stage = (to) => f.evaluate((to) => { const P = FIGHT.pool(); if (!P) return null; const u = FIGHT.S.units.filter(v => v.side === 'you' && typeof v.poolSpent === 'number')[0]; if (!u) return null;
      u.poolSpent += P.left - Math.max(0, to); return FIGHT.pool(); }, to);
    W.lowStaged = await stage((W.open.bar.lowAt | 0) - 1); await p.waitForTimeout(500); await settle(r => r.pool && r.pool.left); await p.waitForTimeout(400);
    W.low = { bar: await read(f), phone: await phone() }; await p.screenshot({ path: path.join(OUT, 'demo_low.png'), clip: await phoneBox() });
    W.dryStaged = await stage(0); await p.waitForTimeout(500); await settle(r => 0); await p.waitForTimeout(400);
    W.dry = { bar: await read(f), phone: await phone(), strike: await strike() }; await p.screenshot({ path: path.join(OUT, 'demo_dry.png'), clip: await phoneBox() });
    log('demo', JSON.stringify({ open: [W.open.bar.n, W.open.bar.pool, W.open.phone], low: [W.low.bar.text, W.low.phone && W.low.phone.text], dry: [W.dry.bar.text, W.dry.phone && W.dry.phone.text] }));
    await d.close();
  }
  done(); log('errors', (W.errs || []).length, (W.errs || []).slice(0, 2).join(' | '));
})().catch(e => { console.error('FAILED', e && e.stack || e); process.exit(1); });
