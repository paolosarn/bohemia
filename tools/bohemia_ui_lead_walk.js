#!/usr/bin/env node
/* ============================================================================
   UI LEAD ONE: THE WHOLE GAME WALKED AS HE PLAYS IT, EVERY SCREEN PHOTOGRAPHED AND MEASURED (12/6/26; VAMILY rule 565(c)(d)).
   'please attempt to wow me... Please don't just do some hallucination bullshit. Please try to connect the dots' (Paolo 12/6).
   One fresh game through the door on the stranger's kit (tools/bohemia_eyes_stranger_kit.js, never forked), a real touch on every
   step: the title, his picks, the first town and every building in it, the crew screen (both views), the settings, the map, the
   phone, the camp, a job's fight (the lineup, his turn, AUTO, the end), the spoils, back on the map.
   AT EVERY SCREEN, THE TYPE CENSUS: every visible word on every frame, its face, size, tracking and case; every button's height;
   whether the frame reads THE STANDARD (slices/bohemia_ui_standard.css, the --u- tokens). That census is the BEFORE and the AFTER of
   rule 565(b), and the number gates/ui_standard_gate.js ratchets.
     UI_VP=390x844 (default, the phone upright) | UI_LAPTOP=1 (1366 x 768, a mouse) | UI_DPR=2 (pictures for him) | UI_CPU=1
     UI_PART=door,town,shops,crew,settings,map,phone,camp,fight (default all)
   node tools/bohemia_ui_lead_walk.js <outdir>
   ========================================================================== */
'use strict';
const K = require('./bohemia_eyes_stranger_kit.js');
const fs = require('fs'), path = require('path');
const OUT = process.argv[2] || '/tmp/ui_lead_walk';
const PART = process.env.UI_PART || 'door,town,shops,crew,settings,map,phone,camp,fight';
const HAS = (p) => PART.split(',').indexOf(p) >= 0;

/* the census, run inside one frame: every visible word's face/size/tracking/case, every press's box */
const CENSUS = () => {
  const vis = (x) => { const r = x.getBoundingClientRect(), st = getComputedStyle(x); return r.width > 2 && r.height > 2 && r.bottom > 0 && r.right > 0 && r.top < innerHeight && r.left < innerWidth && st.visibility !== 'hidden' && st.display !== 'none' && +st.opacity > 0.05; };
  const out = { words: 0, face: {}, size: {}, track: {}, upper: 0, lower: 0, btn: [], std: false, onScale: 0, offScale: 0 };
  const root = getComputedStyle(document.documentElement);
  out.std = !!root.getPropertyValue('--u-t2').trim();
  const SCALE = (root.getPropertyValue('--u-scale').trim() || '').split(/\s+/).map(Number).filter(Boolean);
  const w = document.createTreeWalker(document.body || document.documentElement, NodeFilter.SHOW_TEXT); let n; const seen = new Set();
  while ((n = w.nextNode())) {
    const t = (n.textContent || '').trim(); if (!t || t.length < 2) continue; const e = n.parentElement; if (!e || seen.has(e) || /^(SCRIPT|STYLE|NOSCRIPT|TITLE)$/.test(e.tagName)) continue;
    if (!vis(e)) continue; seen.add(e); const st = getComputedStyle(e);
    /* what reaches the glass: the computed size times every scale between the word and the page (a phone drawn at 0.4 and
       grown, a frame drawn scaled); the frame's own scale is applied by the walk (FRAME_K) */
    const sc = e.offsetHeight > 0 ? e.getBoundingClientRect().height / e.offsetHeight : 1;
    const f = st.fontFamily.split(',')[0].replace(/["']/g, '').trim(); const sz = Math.round(parseFloat(st.fontSize) * sc * (window.__UI_FRAME_K || 1) * 2) / 2; const tr = st.letterSpacing === 'normal' ? 0 : Math.round(parseFloat(st.letterSpacing) * 10) / 10;
    out.words++; out.face[f] = (out.face[f] || 0) + 1; out.size[sz] = (out.size[sz] || 0) + 1; out.track[tr] = (out.track[tr] || 0) + 1;
    if (SCALE.length) { if (SCALE.indexOf(sz) >= 0) out.onScale++; else out.offScale++; }
    const vis2 = st.textTransform === 'uppercase' || t === t.toUpperCase(); if (vis2) out.upper++; else out.lower++;
  }
  document.querySelectorAll('button, [role=button], .act, .btn').forEach(b => { if (!vis(b)) return; const r = b.getBoundingClientRect(); out.btn.push([Math.round(r.width), Math.round(r.height), (b.textContent || b.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 18)]); });
  out.btn = out.btn.slice(0, 60);
  return out;
};

(async () => {
  const VPs = process.env.UI_VP;
  const k = await K.open({ out: OUT, page: 'demo', cpu: +(process.env.UI_CPU || 1), world: process.env.UI_WORLD || 'K7QM9X', dpr: +(process.env.UI_DPR || 2),
    laptop: !!process.env.UI_LAPTOP, stripped: false, vp: VPs ? { width: +VPs.split('x')[0], height: +VPs.split('x')[1] } : undefined });
  const { page, log, wait, until, city, settle, where, findText, tap, step } = k;
  const C = () => city(); const note = { part: PART, laptop: k.laptop, screens: [] };
  const saveNote = () => fs.writeFileSync(path.join(OUT, 'notes.json'), JSON.stringify(note, null, 1));
  const census = async () => { const all = {}; for (const f of page.frames()) { const nm = f.url().split('/').pop().split('?')[0] || 'top'; try {
      let fk = 1; try { const h = await f.frameElement(); const bb = h && await h.boundingBox(); const iw = await f.evaluate(() => innerWidth); if (bb && iw) fk = bb.width / iw; } catch (e) {}
      const vis = await f.evaluate((fk) => { window.__UI_FRAME_K = fk; return true; }, Math.round(fk * 1000) / 1000).catch(() => false); if (!vis) continue;
      const c = await f.evaluate(CENSUS); c.frameK = Math.round(fk * 100) / 100; if (c.words || c.btn.length) all[nm] = c; } catch (e) {} } return all; };
  const screen = async (name, tapAt, answer, ms) => { const S = await step(name, tapAt, answer, ms, census); note.screens.push({ name, pic: S.pic, answered: S.answered, census: S.more }); saveNote(); return S; };
  const sheet = async () => { const s = await settle(); if (!s) return null; return s.f.evaluate(() => { const e = document.getElementById('sheet'); return e && e.classList.contains('on') ? e.innerText.replace(/\s+/g, ' ').slice(0, 600) : null; }).catch(() => null); };
  const closeSheet = async () => { const s = await settle(); if (!s) return; await k.tapIn(s.f, '#close'); await wait(1500); };
  const building = async (key) => { const s = await settle(); if (!s) return null; const q = await s.f.evaluate((key) => { try { return BohemiaSettlement.where(key); } catch (e) { return null; } }, key).catch(() => null);
    return q ? { x: s.b.x + q.x, y: s.b.y + q.y } : null; };
  const leaveBtn = async () => (await findText('button,div,.act', '^LEAVE$')) || (await settle() && await where((await settle()).f, '#leave'));
  const inTown = async () => C().evaluate(() => !!(LOOP.frame && LOOP.frame.style.display === 'block' && LOOP.open)).catch(() => false);
  const openTown = async (nm) => { await C().evaluate((nm) => { const b = ctBases()[nm]; if (!b) return; try { loopOpenTown({ name: nm, x: b.x | 0, y: b.y | 0, tier: mapTierOf(nm) }); } catch (e) {} }, nm);
    await until(inTown, 30000); await wait(4500); };
  try {
    const d = await k.door(); note.door = d.times; if (!d.inGame) throw new Error('the door never reached the first town');
    await wait(4000);
    note.town = await C().evaluate(() => LOOP.open && LOOP.open.name).catch(() => null);
    if (HAS('town')) await screen('the first town, at rest');
    if (HAS('shops')) { try {
      const s = await settle(); const order = s ? await s.f.evaluate(() => { try { return BohemiaSettlement.order(); } catch (e) { return null; } }).catch(() => null) : null;
      note.order = order; log('  THE TOWN\'S BUILDINGS', JSON.stringify(order));
      const keys = (Array.isArray(order) ? order : []).map(o => typeof o === 'string' ? o : (o && (o.key || o.k || o.id))).filter(Boolean).slice(0, 14);
      for (const key of keys) { try {
        const b = await building(key); if (!b) { log('  no door for', key); continue; }
        await screen('the town · ' + key, b, async () => !!(await sheet()), 10000);
        await closeSheet();
      } catch (e) { log('  building threw', key, String(e).slice(0, 160)); } }
    } catch (e) { log('  shops threw', String(e).slice(0, 200)); } }
    if (HAS('crew')) { try {
      const s = await settle();
      const crewApp = await where(page.mainFrame(), '#bohphone .app[data-app=crew]') || (s && await where(s.f, '#crew'));
      await screen('the crew screen (the man)', crewApp, async () => { const f = k.roster(); return f && await f.evaluate(() => !!window.BohemiaRosterScreen && BohemiaRosterScreen.state.ready).catch(() => false); }, 30000);
      const rf = k.roster();
      const bag = rf && (await where(rf, 'button,.act,div', '^BAG\\b|^THE BAG|^INVENTORY'));
      if (bag) { await screen('the crew screen (the bag)', bag, null, 0); }
      const done = (rf && await where(rf, 'button,.act,div', '^DONE$')) || await findText('button,.act', '^DONE$');
      if (done) { await tap(done); await wait(2500); }
    } catch (e) { log('  crew threw', String(e).slice(0, 200)); } }
    if (HAS('settings')) { try {
      /* settings open from the phone's own SETTINGS app (bohemia_phone.js settingsOpen), not the old #gearbtn, hidden on the demo */
      const g = (await where(page.mainFrame(), '#bohphone .app[data-app=settings]')) || (await where(page.mainFrame(), '#gearbtn'));
      await screen('the settings', g, async () => !!(await findText('.seth,div', '^SETTINGS$')), 8000);
      const x = (await findText('button,.act,div', '^(CLOSE|BACK|RESUME|DONE|X|×)$')); if (x) await tap(x); else if (g) await tap(g); await wait(1500);
    } catch (e) { log('  settings threw', String(e).slice(0, 200)); } }
    if (HAS('map') || HAS('phone') || HAS('camp')) { try {
      if (await inTown()) { await screen('LEAVE: the map', await leaveBtn(), async () => !(await inTown()), 20000); await wait(4000); }
      await screen('the map, settled');
    } catch (e) { log('  map threw', String(e).slice(0, 200)); } }
    if (HAS('phone')) { try {
      const apps = await page.evaluate(() => [...document.querySelectorAll('#bohphone .app[data-app]')].filter(a => { const r = a.getBoundingClientRect(); return r.width > 4 && r.height > 4; }).map(a => a.getAttribute('data-app'))).catch(() => []);
      note.apps = apps; log('  THE PHONE\'S APPS', JSON.stringify(apps));
      for (const a of apps.filter(a => !/crew|play|camp/.test(a)).slice(0, 8)) { try {
        const p = await where(page.mainFrame(), '#bohphone .app[data-app=' + a + ']'); if (!p) continue;
        await screen('the phone · ' + a, p, null, 0);
        const back = await where(page.mainFrame(), '#bohphone .back, #bohphone [data-back], #bohphone .home, #bohphone button', '^(‹|<|BACK|HOME|DONE|CLOSE)$'); if (back) { await tap(back); await wait(1200); }
        if (k.roster()) { const dn = await findText('button,.act', '^DONE$'); if (dn) { await tap(dn); await wait(2000); } }
      } catch (e) { log('  app threw', a, String(e).slice(0, 160)); } }
    } catch (e) { log('  phone threw', String(e).slice(0, 200)); } }
    if (HAS('camp')) { try {
      const cb = (await where(page.mainFrame(), '#bohphone .app[data-app=camp]')) || (await findText('button,.act,div', '^(CAMP|MAKE CAMP)$'));
      if (cb) { await screen('the camp', cb, null, 0); await wait(3000); await screen('the camp, settled');
        const out = await findText('button,.act,div', '^(BREAK CAMP|LEAVE|PACK UP|MOVE ON|DONE)$'); if (out) { await tap(out); await wait(4000); } }
      else log('  no camp door on the map');
    } catch (e) { log('  camp threw', String(e).slice(0, 200)); } }
    if (HAS('fight')) { try {
      for (let i = 0; i < 3; i++) { const hm = await where(page.mainFrame(), '#bohphone .home'); if (hm) { await tap(hm); await wait(800); } }
      if (k.roster()) { const dn = await findText('button,.act', '^DONE$'); if (dn) { await tap(dn); await wait(2000); } }
      if (!(await inTown())) { await openTown(note.town); }
      const b = await building('board');
      await screen('the town · the board', b, async () => !!(await sheet()), 15000);
      const s2 = await settle(); await tap(s2 && await where(s2.f, '#sbody .act.client')); await wait(1500);
      await screen('the board · a job offered', null, null, 0);
      await tap(s2 && await where(s2.f, '#sbody .acts .act', 'take it')); await wait(1500);
      await closeSheet();
      await step('LEAVE the town', await leaveBtn(), async () => !(await inTown()), 20000); await wait(3000);
      const jc = await where(page.mainFrame(), '#bohphone .jc'); await screen('the job on his phone tapped (the road)', jc, null, 0);
      const t0 = Date.now(); let ff = null, roadShot = false;
      while (Date.now() - t0 < 200000 && !ff) {
        const st = await C().evaluate(() => ({ meet: !!(window.MEET && MEET.up), going: !!(typeof TRAVEL !== 'undefined' && TRAVEL && TRAVEL.i < TRAVEL.path.length) })).catch(() => null);
        if (st && st.meet) { if (!roadShot) { await screen('the meet on the road'); roadShot = true; } const e = await findText('button', 'ENGAGE|FIGHT'); if (e) await tap(e); await wait(3000); }
        const f = await k.fightNow(); if (f && await f.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!FIGHT.S.board && FIGHT.S.units.length > 0).catch(() => false)) { ff = f; break; }
        if (st && !st.going && !st.meet && Date.now() - t0 > 30000) { const j = await where(page.mainFrame(), '#bohphone .jc'); if (j) await tap(j); }
        await wait(1200); }
      if (!ff) throw new Error('no fight came');
      await wait(2500); await screen('the fight · the lineup');
      const go = (await where(page.mainFrame(), '#bohphone button, #bohphone .act', '^FIGHT$')) || await findText('button,div', '^FIGHT$');
      await step('FIGHT tapped', go, async () => ff.evaluate(() => !FIGHT.S.deploy).catch(() => false), 8000);
      await until(async () => ff.evaluate(() => { try { const u = FIGHT.current(); return u && u.side === 'you' && !u.staff; } catch (e) { return null; } }).catch(() => null), 40000);
      await wait(1500); await screen('the fight · his turn');
      const au = await where(page.mainFrame(), '[aria-label=auto]'); if (au) await tap(au); else { const a2 = await ff.$('#bauto'); const bb = a2 && await a2.boundingBox(); if (bb) await tap({ x: bb.x + bb.width / 2, y: bb.y + bb.height / 2 }); }
      await wait(8000); await screen('the fight · AUTO');
      await until(async () => ff.evaluate(() => FIGHT.S.over ? (FIGHT.S.result || 'over') : null).catch(() => null), 300000);
      await wait(3000); await screen('the fight · over');
      await until(async () => !!k.spoils(), 30000); await wait(3000);
      if (k.spoils()) await screen('the spoils');
      const la = await findText('button,.act,div', '^(LOOT ALL|TAKE ALL)$'); if (la) { await tap(la); await wait(1500); }
      const dn = await findText('button,.act,div', '^(DONE|CONTINUE|LEAVE|BACK TO THE MAP)$'); if (dn) { await tap(dn); await wait(6000); }
      await screen('back on the map');
    } catch (e) { log('  fight threw', String(e).slice(0, 200)); } }
  } catch (e) { log('THE WALK STOPPED:', String(e).slice(0, 300)); note.stopped = String(e).slice(0, 300); }
  saveNote(); const r = await k.finish(); log('DONE | page errors', r.errs.length, '| trouble', JSON.stringify(r.trouble).slice(0, 400));
})();
