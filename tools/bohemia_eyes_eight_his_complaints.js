#!/usr/bin/env node
/* ============================================================================
   EYES 8: HIS 12/6 COMPLAINTS, WALKED THE WAY HE MET THEM (12/6/26; the coordinator: 'You are EYES EIGHT: you play the build the way he
   will and say what is true... as each lane's build lands this round, walk HIS complaint the way he met it and say plainly whether it is
   fixed in his hands'). VAMILY rules 536 to 556. One fresh game through the door (the kit: tools/bohemia_eyes_stranger_kit.js), the
   demo on a phone at 4x (EYES_LAPTOP=1 EYES_STRIPPED=1 the cheap laptop), valley K7QM9X. A real touch where the glass draws a thing,
   except where a line says SEEDED (and then it says what was seeded).
   EYES_PART (chain with commas):
     map    (536, 536(f)) LEAVE the first town; on the map with the fog on: every gang post, traffic line, roaming party and job band the
            map DREW this frame, and which of them stand where mapSees says he cannot see; a still at his zoom and one pinched out.
     gate   (545) a finger on the first town's own GATE post (its drawn box): what opens (WHICH ONE? MOB GATE / the town?), then the
            town's plate: does it ask WHICH ONE?
     stall  (544, 550) the first town's market stall: its sheet's YOUR GEAR block, any weapon / armour / dog row.
     dog    (540) one dog bought (the kennel, else the stall's dog row) with a double tap; then the crew screen: every man's accessory;
            then (with 'fight') every man of ours on the board with a dog.
     crew   (542, 543, 549, 541(c)) the crew door from the phone, SEEDED a level waiting on the second man; the screen read: the phone's
            box against every stat row, raise button, perk and the BAG; whether stats / perks and the stash show at once; the perk
            boxes' sizes; the stars and ranges shown beside each roll. Both views, a still of each.
     towns  (546, 548, 547, 550) SEEDED through the map's own door (loopOpenTown): every town's buildings; in a town with the yard
            ('train') a finger on it (is it a building or a man in the crowd? its sheet's lessons); in the Mob's town the pit: its box
            against every car / prop it covers (a still), then a finger on it (the picker: its look, a still).
     road   (538, 552, 553) SEEDED road events through the road's own door (BohemiaRoadEvents.fire) with a kind choice: the chips on
            the glass ('THEY WILL HEAR'?), the choice pressed, his followers (bohemia.renown.v1) before and after.
     quest  (537) SEEDED the road's quest door (quest:bq_last_good_doctor): does a pop-up quest card still come? its words.
     fight  (529(d), 530, 554) the board's first job, TAKE IT, the road, the fight; what the job's words promised against what stands
            on the board; at his first turn a still (the wind bars over his men's heads?); AUTO to the end.
   node tools/bohemia_eyes_eight_his_complaints.js <outdir>
   ========================================================================== */
'use strict';
const K = require('./bohemia_eyes_stranger_kit.js');
const fs = require('fs'), path = require('path');
const OUT = process.argv[2] || '/tmp/eyes_eight';
const PART = process.env.EYES_PART || 'map,gate,stall,dog,crew,road,quest,fight,towns';
const HAS = (p) => PART.split(',').indexOf(p) >= 0;

(async () => {
  const k = await K.open({ out: OUT, page: process.env.EYES_PAGE === 'alpha' ? 'alpha' : 'demo', side: !!process.env.EYES_SIDE, cpu: +(process.env.EYES_CPU || 4), world: process.env.EYES_WORLD || 'K7QM9X',
    laptop: !!process.env.EYES_LAPTOP, stripped: !!process.env.EYES_STRIPPED, vp: process.env.EYES_VP ? { width: +process.env.EYES_VP.split('x')[0], height: +process.env.EYES_VP.split('x')[1] } : undefined });
  const { page, log, wait, until, city, settle, where, findText, tap, step } = k;
  const C = () => city(); const note = { part: PART, laptop: k.laptop };
  const saveNote = () => fs.writeFileSync(path.join(OUT, 'notes.json'), JSON.stringify(note, null, 1));
  let crops = 0;
  const crop = async (name, x, y, w, h) => { const vp = page.viewportSize(); const X = Math.max(0, Math.round(x)), Y = Math.max(0, Math.round(y)); const W = Math.min(vp.width - X, Math.round(w)), H = Math.min(vp.height - Y, Math.round(h));
    if (W < 8 || H < 8) return null; const p = path.join(OUT, 'crop_' + String(++crops).padStart(2, '0') + '_' + name.replace(/[^a-z0-9]+/gi, '_').slice(0, 40) + '.png'); try { await page.screenshot({ path: p, clip: { x: X, y: Y, width: W, height: H } }); } catch (e) { return null; } return path.basename(p); };
  const sheet = async () => { const s = await settle(); if (!s) return null; return s.f.evaluate(() => { const e = document.getElementById('sheet'); return e && e.classList.contains('on') ? e.innerText.replace(/\s+/g, ' ').slice(0, 1600) : null; }).catch(() => null); };
  const closeSheet = async () => { const s = await settle(); if (!s) return; await k.tapIn(s.f, '#close'); await wait(1500); };
  const building = async (key) => { const s = await settle(); if (!s) return null; const q = await s.f.evaluate((key) => { try { return BohemiaSettlement.where(key); } catch (e) { return null; } }, key).catch(() => null);
    return q ? { x: s.b.x + q.x, y: s.b.y + q.y } : null; };
  const leaveBtn = async () => (await findText('button,div,.act', '^LEAVE$')) || (await settle() && await where((await settle()).f, '#leave'));
  const store = async (key) => page.evaluate((key) => { try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { return 'THREW'; } }, key).catch(() => null);
  const renown = async () => { const r = await store('bohemia.renown.v1'); let bar = null; for (const f of page.frames()) { const v = await f.evaluate(() => { try { return window.BohemiaRenown && BohemiaRenown.have ? BohemiaRenown.have() : null; } catch (e) { return null; } }).catch(() => null); if (v != null) { bar = v; break; } }
    return { bar, score: r && typeof r === 'object' ? r.score : null, last: r && typeof r === 'object' ? (r.log || []).slice(-2) : null }; };
  const inTown = async () => C().evaluate(() => !!(LOOP.frame && LOOP.frame.style.display === 'block' && LOOP.open)).catch(() => false);
  /* the road's card (position fixed: offsetParent is always null for it, so its box is read): in whichever frame holds it */
  const rcFrame = async () => { for (const f of page.frames()) { const ok = await f.evaluate(() => { const rc = document.getElementById('roadcard'); if (!rc) return false; const r = rc.getBoundingClientRect(); return r.width > 4 && r.height > 4; }).catch(() => false); if (ok) return f; } return null; };
  const rcRead = async () => { const f = await rcFrame(); if (!f) return null; return f.evaluate(() => { const rc = document.getElementById('roadcard'); return { text: rc.innerText.replace(/\s+/g, ' ').slice(0, 800), buttons: [...rc.querySelectorAll('button')].map(x => x.innerText.replace(/\s+/g, ' ').trim()) }; }).catch(() => null); };
  const phoneText = async () => page.evaluate(() => { const p = document.getElementById('bohphone'); return p ? p.innerText.replace(/\s+/g, ' ').slice(0, 400) : null; }).catch(() => null);
  /* (542) what the phone covers on the glass right now: every visible button, choice and number box in every frame, in page pixels,
     that the phone's box overlaps AND where the phone is what a finger finds (the phone on top) */
  const underPhone = async (label) => { const ph = await phoneBox(); if (!ph) return { label, phone: null, under: [] }; const under = [];
    for (const f of page.frames()) { if (f === page.mainFrame()) continue; let fb = null; try { fb = await k.box(f); } catch (e) {} if (!fb) continue;
      const fe = await f.frameElement().catch(() => null); const fbb = fe && await fe.boundingBox().catch(() => null); const vw = await f.evaluate(() => innerWidth).catch(() => 0); const sc = fbb && vw ? fbb.width / vw : 1;
      const L = await f.evaluate(() => [...document.querySelectorAll('button, [role=button], .act, .tile, [data-raise], .opt, .choice')].filter(x => { const r = x.getBoundingClientRect(), st = getComputedStyle(x); return r.width > 6 && r.height > 6 && r.bottom > 0 && r.right > 0 && r.top < innerHeight && r.left < innerWidth && st.visibility !== 'hidden' && st.display !== 'none' && +st.opacity > 0.05; })
        .map(x => { const r = x.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height, t: (x.textContent || x.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 30) }; })).catch(() => []);
      for (const b of L) { const X = fbb.x + b.x * sc, Y = fbb.y + b.y * sc, W = b.w * sc, H = b.h * sc;
        const ix = Math.max(X, ph.x), iy = Math.max(Y, ph.y), ax = Math.min(X + W, ph.x + ph.w), ay = Math.min(Y + H, ph.y + ph.h); if (ax - ix < 4 || ay - iy < 4) continue;
        const onTop = await page.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return !!(e && e.closest && e.closest('#bohphone')); }, [(ix + ax) / 2, (iy + ay) / 2]).catch(() => null);
        if (onTop) under.push((f.url().split('/').pop().split('?')[0].replace('.html', '')) + ': ' + (b.t || '(no words)') + ' [' + Math.round(X) + ',' + Math.round(Y) + ' ' + Math.round(W) + 'x' + Math.round(H) + ']'); } }
    const o = { label, phone: ph, under: under.slice(0, 20), n: under.length }; (note.phoneCovers = note.phoneCovers || []).push(o); saveNote(); log('  UNDER THE PHONE', label, '|', o.n, JSON.stringify(o.under.slice(0, 6))); return o; };
  const openTown = async (nm) => { await C().evaluate((nm) => { const b = ctBases()[nm]; if (!b) return; try { loopOpenTown({ name: nm, x: b.x | 0, y: b.y | 0, tier: mapTierOf(nm) }); } catch (e) {} }, nm);
    await until(inTown, 30000); await wait(4500); };
  const closeTown = async () => { await C().evaluate(() => { try { loopClose(); } catch (e) {} }); await until(async () => !(await inTown()), 20000); await wait(2000); };
  const mix = async () => { const s = await settle(); return s ? s.f.evaluate(() => { const M = window.__TOWN_MIX_HERE ? JSON.parse(JSON.stringify(window.__TOWN_MIX_HERE)) : null; return M ? { place: M.place, boxes: M.boxes, boarded: M.boarded } : null; }).catch(() => null) : null; };
  /* the phone's own box on the glass */
  const phoneBox = async () => page.evaluate(() => { const p = document.getElementById('bohphone'); if (!p) return null; const r = p.getBoundingClientRect(), st = getComputedStyle(p);
    return r.width > 4 && r.height > 4 && st.display !== 'none' && st.visibility !== 'hidden' && +st.opacity > 0.05 ? { x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height) } : null; }).catch(() => null);
  /* the map: every person-drawing layer's latest frame, and what stands outside his sight */
  const MAPREAD = () => { const out = {}; const sees = (x, y) => { try { return mapSees(x | 0, y | 0); } catch (e) { return null; } };
    out.at = [city.x, city.y]; out.fog = !!(window.FOG && FOG.on); out.sight = (window.SIGHT ? { on: SIGHT.on, ring: SIGHT.ring, street: SIGHT.street } : null);
    try { const GP = BohemiaGangPosts; out.posts = { drew: GP.drew, hits: (GP.hits || []).map(h => ({ id: h.id, kind: h.P && h.P.kind, town: h.P && h.P.town, at: h.P ? [h.P.x, h.P.y] : null, seen: h.P ? sees(h.P.x, h.P.y) : null })) };
      out.posts.unseen = out.posts.hits.filter(h => h.seen === false).length; } catch (e) { out.posts = 'THREW ' + e; }
    try { const TR = BohemiaTraffic; const ks = Object.keys(TR.at || {}); out.traffic = { drew: TR.drew, people: ks.length, unseen: ks.filter(kk => { const a = TR.at[kk]; return sees(a[0], a[1]) === false; }).length }; } catch (e) { out.traffic = 'THREW ' + e; }
    try { const P = (partiesAll() || []).filter(p => p && p.at); out.parties = { all: P.length, inSight: P.filter(p => mapSeesParty(p)).length,
        drawnFlag: P.filter(p => p.box || p.plateBox).length, drawnUnseen: P.filter(p => (p.box || p.plateBox) && sees(p.at.x, p.at.y) === false).map(p => ({ id: p.id, agenda: p.agenda, at: [p.at.x | 0, p.at.y | 0], coming: !!p.hunting || p.agenda === 'crew' })) }; } catch (e) { out.parties = 'THREW ' + e; }
    try { const JK = BohemiaJobKinds; const H = JK.hits ? JK.hits() : []; out.jobMarks = H.length; } catch (e) { out.jobMarks = 'THREW ' + e; }
    try { const GC = (window.MAP_DREW && MAP_DREW.gateCrowd) || {}; const bs = ctBases(); out.gateCrowds = Object.keys(GC).map(n => ({ town: n, count: GC[n].count, seen: bs[n] ? sees(bs[n].x, bs[n].y) : null, fogged: bs[n] && typeof fogHides === 'function' ? fogHides(bs[n].x | 0, bs[n].y | 0) : null })); out.gateCrowdsUnseen = out.gateCrowds.filter(g => g.seen === false).length; } catch (e) { out.gateCrowds = 'THREW ' + e; }
    try { out.drew = JSON.parse(JSON.stringify(window.MAP_DREW || {}, (kk, v) => (Array.isArray(v) && v.length > 12 ? v.length + ' items' : v))); } catch (e) { out.drew = 'THREW ' + e; }
    return out; };
  try {
    const d = await k.door(); note.door = d.times; if (!d.inGame) throw new Error('the door never reached the first town');
    await wait(4000);
    note.start = { town: await C().evaluate(() => LOOP.open && LOOP.open.name).catch(() => null), renown: await renown(), crew: await C().evaluate(() => { try { return (BohemiaRoster.list ? BohemiaRoster.list() : []).length; } catch (e) { return null; } }).catch(() => null),
      mix: await mix() };
    saveNote(); log('  START', JSON.stringify(note.start).slice(0, 500));

    /* (542) THE PHONE AT HIS GLASS: what it covers on the town, two shops' sheets, the map, a road card, a band's fight and its end */
    if (HAS('phone')) { try {
      await underPhone('the first town');
      for (const key of ['stall', 'smith', 'hall', 'board']) { const b = await building(key); if (!b) continue; await step('a finger on the ' + key, b, async () => !!(await sheet()), 12000); await underPhone('the ' + key + "'s sheet"); await closeSheet(); }
      await step('LEAVE the first town', await leaveBtn(), async () => !(await inTown()), 20000); await wait(4000); await underPhone('the map');
      await C().evaluate(() => { try { return BohemiaRoadEvents.fire('ev_the_sick_man'); } catch (e) { return null; } }).catch(() => null); await wait(2500); await step('a road card (the sick man)', null, null, 0); await underPhone('a road card');
      for (const f of page.frames()) await f.evaluate(() => { try { if (window.BohemiaRoadEvents) BohemiaRoadEvents.close(); } catch (e) {} }).catch(() => null); await wait(1500);
      await C().evaluate(K.FIRE_DOOR, ['band', 'crew']).catch(() => null); await wait(3000);
      const eng = await findText('button', '^ENGAGE'); if (eng) { await underPhone('the meet card'); await tap(eng); await wait(3000); }
      const ff = await until(async () => { const f = await k.fightNow(); return f && await f.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && FIGHT.S.units.length > 0).catch(() => false) ? f : null; }, 40000);
      if (ff) { await wait(2500); await step('the fight: the lineup', null, null, 0); await underPhone('the fight: the lineup');
        const go = (await where(page.mainFrame(), '#bohphone button, #bohphone .act', '^FIGHT$')) || await findText('button,div', '^FIGHT$'); if (go) { await tap(go); await wait(3000); }
        await until(async () => ff.evaluate(() => { try { const u = FIGHT.current(); return u && u.side === 'you' && !u.staff; } catch (e) { return false; } }).catch(() => false), 30000); await wait(1500);
        await step('the fight: his turn', null, null, 0); await underPhone('the fight: his turn');
        const au = await where(page.mainFrame(), '[aria-label=auto]'); if (au) await tap(au);
        await until(async () => ff.evaluate(() => FIGHT.S.over).catch(() => null), 240000); await wait(4000);
        await step('the fight: its end', null, null, 0); await underPhone('the fight: its end'); }
    } catch (e) { log('  phone part threw', String(e).slice(0, 200)); } }

    /* (544) gear in his stash the way he gets it: a piece bought at the town's smith with a double tap (EYES_PART=gear) */
    if (HAS('gear')) { try {
      const shop = (await building('smith')) ? 'smith' : (await building('arms')) ? 'arms' : 'armourer';
      const sb = await building(shop);
      await step('a finger on the ' + shop, sb, async () => !!(await sheet()), 12000, async () => ({ sheet: (await sheet() || '').slice(0, 600) }));
      const s0 = await settle(); const buys = s0 && await s0.f.evaluate(() => [...document.querySelectorAll('#sheet button')].filter(b => /^Buy/i.test(b.getAttribute('aria-label') || '') || /\bBUY\b/.test(b.textContent || '')).map(b => (b.getAttribute('aria-label') || b.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60))).catch(() => []);
      note.gear = { shop, buys };
      /* the shelf's tiles (tap a piece to see it, twice to buy it): the two cheapest */
      for (let i = 0; i < 2; i++) { const s1 = await settle(); const b = s1 && await s1.f.evaluate((i) => { const sh = document.getElementById('sheet'); if (!sh) return null;
          const T = [...sh.querySelectorAll('*')].filter(e => { const r = e.getBoundingClientRect(); const t = (e.innerText || '').trim(); return r.width >= 24 && r.width <= 70 && r.height >= 24 && r.height <= 70 && /^\D{0,3}\d{1,4}$/.test(t.replace(/\s+/g, '')); })
            .map(e => ({ e, n: +((e.innerText || '').replace(/\D/g, '')) })).sort((a, b) => a.n - b.n);
          const x = T[i]; if (!x) return null; x.e.setAttribute('data-eyes-gbuy', String(i)); return x.n; }, i).catch(() => null);
        const h = s1 && await s1.f.$('[data-eyes-gbuy="' + i + '"]'); const bb = h && await h.boundingBox(); if (bb) { const P = { x: bb.x + bb.width / 2, y: bb.y + bb.height / 2 }; await tap(P); await wait(220); await tap(P); await wait(2200); }
        note.gear['bought' + i] = b; }
      await step('two pieces of gear bought at the ' + shop + ' (double taps)', null, null, 0, async () => note.gear);
      await closeSheet(); saveNote();
    } catch (e) { log('  gear part threw', String(e).slice(0, 200)); } }

    /* (544, 550) the stall */
    if (HAS('stall')) { try {
      const sb = await building('stall');
      await step('a finger on the market stall', sb, async () => !!(await sheet()), 12000, async () => ({ sheet: await sheet() }));
      const s = await settle();
      note.stall = s ? await s.f.evaluate(() => { const sh = document.getElementById('sheet'); const t = sh ? sh.innerText.replace(/\s+/g, ' ') : '';
        const gear = document.getElementById('stallgear'); const r = sh ? sh.getBoundingClientRect() : null;
        return { yourGear: /YOUR GEAR/i.test(t), gearBlock: gear ? gear.innerText.replace(/\s+/g, ' ').slice(0, 400) : null, gearLines: gear ? gear.querySelectorAll('button,.tgline,.line,li').length : 0,
          dogRow: (t.match(/[^.]{0,40}\bDOG\b[^.]{0,60}/i) || [null])[0], gearWords: (t.match(/YOUR GEAR[^.]{0,120}|(pistol|revolver|rifle|shotgun|crossbow|dagger|machete|bat|hammer|axe|vest|helmet|jacket)[^.]{0,40}SELL[^.]{0,20}/gi) || []).slice(0, 6), scrollH: sh ? sh.scrollHeight : null, clientH: sh ? sh.clientHeight : null, words: t.slice(0, 1400) }; }).catch(e => 'THREW ' + e) : 'no town screen';
      saveNote(); log('  THE STALL', JSON.stringify(note.stall).slice(0, 600));
      await closeSheet();
    } catch (e) { log('  stall part threw', String(e).slice(0, 200)); } }

    /* (540) one dog */
    if (HAS('dog')) { try {
      note.dog = { mix: await mix() };
      let kb = await building('dogs'), via = 'kennel';
      if (!kb) { kb = await building('stall'); via = 'stall'; }
      await step('a finger on the ' + via + ' to buy a dog', kb, async () => !!(await sheet()), 12000, async () => ({ sheet: (await sheet() || '').slice(0, 500) }));
      const s0 = await settle(); const buy = s0 && (await where(s0.f, '#sbody button, #sbody .act, #sheet button', via === 'kennel' ? 'BUY' : 'DOG|BUY 40|40'));
      note.dog.via = via; note.dog.buyButton = buy && buy.t;
      if (buy) { await tap(buy); await wait(220); await tap(buy); await wait(2000); }
      note.dog.said = await sheet();
      if (buy && /twice to buy/i.test(note.dog.said || '') && !/Sold|on my belt|on your belt/i.test(note.dog.said || '')) {   /* the second tap missed the window: once more, as a thumb would */
        const s1 = await settle(); const b2 = s1 && (await where(s1.f, '#sbody button, #sbody .act, #sheet button', via === 'kennel' ? 'BUY' : 'DOG|BUY 40|40'));
        if (b2) { await tap(b2); await wait(150); await tap(b2); await wait(2000); } note.dog.said = await sheet(); note.dog.retried = true; }
      note.dog.wearAfterBuy = await store('bohemia.wear.v1');
      await step('one dog bought with a double tap (' + via + ')', null, null, 0, async () => ({ said: (note.dog.said || '').slice(0, 400) }));
      saveNote(); await closeSheet();
    } catch (e) { log('  dog part threw', String(e).slice(0, 200)); } }

    /* (542, 543, 549, 541(c)) the crew screen */
    if (HAS('crew') || HAS('dog')) { try {
      const s = await settle();
      const crewApp = await where(page.mainFrame(), '#bohphone .app[data-app=crew]') || (s && await where(s.f, '#crew'));
      await step('the crew door tapped (the phone)', crewApp, async () => !!k.roster(), 20000);
      const rf = await until(async () => { const f = k.roster(); return f && await f.evaluate(() => !!window.BohemiaRosterScreen && BohemiaRosterScreen.state.ready).catch(() => false) ? f : null; }, 30000);
      if (!rf) note.crew = 'the crew screen never opened';
      else {
        await wait(1500);
        const DOGS = () => { const S = BohemiaRosterScreen.state; return S.crew.map(m => ({ name: m.name, acc: m.gear ? (m.gear.acc || m.gear.accessory || m.gear.belt || null) : null })); };
        if (HAS('dog')) { note.dog = note.dog || {}; note.dog.crewScreen = await rf.evaluate(DOGS).catch(e => 'THREW ' + e); log('  THE DOG on the crew screen', JSON.stringify(note.dog.crewScreen)); saveNote(); }
        if (HAS('crew')) {
          const seeded = await rf.evaluate(() => { const R = BohemiaRosterScreen, S = R.state; const i = S.crew.length > 1 ? 1 : 0; const m = S.crew[i]; let ok = null; try { ok = BohemiaRoster.levelUp(m, Math.random); } catch (e) { ok = 'THREW ' + e; }
            try { R.choose(i); } catch (e) {} return { man: m.name, level: m.level, stars: m.stars || null, ok: !!ok }; }).catch(e => 'THREW ' + e);
          note.crew = { seeded, views: [] }; log('  SEEDED a level waiting', JSON.stringify(seeded));
          await wait(1500);
          /* what is on the glass, read from the roster frame in page pixels: the frame's box + its scale */
          const READ = async (label) => {
            const fr = await k.box(rf); const ph = await phoneBox();
            const r = await rf.evaluate(() => { const vis = (x) => { const r = x.getBoundingClientRect(), st = getComputedStyle(x); return r.width > 2 && r.height > 2 && st.visibility !== 'hidden' && st.display !== 'none' && +st.opacity > 0.05; };
              const bx = (e) => { const r = e.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height, t: (e.textContent || e.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 40) }; };
              const S = BohemiaRosterScreen.state, m = S.crew[S.sel];
              const raises = [...document.querySelectorAll('#levelup [data-raise], [data-raise]')].filter(vis).map(bx);
              const statRows = [...document.querySelectorAll('.stat, .srow, .statrow, [data-stat]')].filter(vis).map(bx);
              const perks = [...document.querySelectorAll('#plist button, .perk, [data-perk]')].filter(vis).map(bx);
              const stash = [...document.querySelectorAll('#stash .cell, .stash .cell, [data-stash], .bagcell, .scell')].filter(vis).map(bx);
              const slots = [...document.querySelectorAll('[data-slot], .gslot')].filter(vis).map(bx);
              const buttons = [...document.querySelectorAll('button')].filter(vis).map(bx);
              const sc = document.scrollingElement || document.body;
              return { view: S.view, man: m && { name: m.name, level: m.level, stars: m.stars || null, rolls: m.rolls || null }, raises, statRows: statRows.length, perks, stash: stash.length, slots: slots.length, buttons,
                text: document.body.innerText.replace(/\s+/g, ' ').slice(0, 900), scroll: [sc.scrollHeight, innerHeight], vw: innerWidth, vh: innerHeight }; }).catch(e => 'THREW ' + e);
            if (typeof r === 'string') return r;
            /* the frame may be drawn scaled: its box against its own width */
            const sx = fr && r.vw ? (await (await rf.frameElement()).boundingBox()).width / r.vw : 1;
            const toPage = (b) => ({ x: fr.x + b.x * sx, y: fr.y + b.y * sx, w: b.w * sx, h: b.h * sx, t: b.t });
            const over = (b) => ph && b.x < ph.x + ph.w && b.x + b.w > ph.x && b.y < ph.y + ph.h && b.y + b.h > ph.y;
            const all = [].concat(r.raises.map(b => Object.assign(toPage(b), { k: 'raise' })), r.perks.map(b => Object.assign(toPage(b), { k: 'perk' })), r.buttons.map(b => Object.assign(toPage(b), { k: 'button' })));
            const under = all.filter(over).map(b => b.k + ':' + b.t);
            const perkSizes = r.perks.map(b => Math.round(b.w * sx) + 'x' + Math.round(b.h * sx));
            const out = { label, view: r.view, man: r.man, phone: ph, frameScale: +sx.toFixed(3), raises: r.raises.length, statRows: r.statRows, perks: r.perks.length, perkSizes: perkSizes.slice(0, 8), stash: r.stash, slots: r.slots,
              bothOnOne: (r.raises.length > 0 || r.statRows > 0) && (r.stash > 0 || r.slots > 0), underPhone: under, scroll: r.scroll, starsWords: (r.text.match(/\d+ ?TO ?\d+|STARS?/gi) || []).slice(0, 8), text: r.text.slice(0, 600) };
            note.crew.views.push(out); saveNote(); log('  THE CREW SCREEN', label, JSON.stringify(out).slice(0, 700)); return out; };
          await step('the crew screen, a level waiting', null, null, 0, async () => READ('as it opens'));
          const flipAt = async () => (await findText('button', '^(BAG \\d+ ?/ ?\\d+|LEVEL UP|BAG|STATS|THE MAN|PERKS)$')) || await where(rf, '#viewflip');
          for (let i = 0; i < 2; i++) { const fl = await flipAt(); await step('the crew screen flipped (' + (fl && fl.t) + ')', fl, null, 0, async () => READ('after flip ' + (i + 1) + ' (' + (fl && fl.t) + ')')); }
        }
        const done = (await findText('button,div', '^DONE$')) || await where(rf, '#done'); await step('the crew screen: DONE', done, null, 0); await wait(1500);
        if (await sheet()) await closeSheet();   /* the shop's sheet the buy left open under the crew screen */
      }
    } catch (e) { log('  crew part threw', String(e).slice(0, 200)); } }

    /* (540) THE DOG AFTER A SAVE AND A LOAD: the page closed and opened again (the title's CONTINUE), then the crew screen read again:
       every man's belt, and the stores that hold a dog (EYES_PART=dogload, after dog) */
    if (HAS('dogload')) { try {
      const stores = async () => page.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const kk = localStorage.key(i); const v = localStorage.getItem(kk) || ''; const n = (v.match(/guard_dog/g) || []).length; if (n) o[kk] = n; } return o; }).catch(() => null);
      note.dogload = { before: await stores() }; log('  DOG IN THE STORES before the reload', JSON.stringify(note.dogload.before));
      await page.reload({ waitUntil: 'load', timeout: 120000 }); await wait(6000);
      const cont = await until(async () => findText('div,button,span', '^CONTINUE$'), 90000);
      await step('the page opened again: CONTINUE', cont, async () => C() && await C().evaluate(() => typeof LOOP !== 'undefined' && !!LOOP.open).catch(() => false), 90000);
      await wait(5000); note.dogload.after = await stores();
      const crewApp = await where(page.mainFrame(), '#bohphone .app[data-app=crew]') || (await settle() && await where((await settle()).f, '#crew'));
      await step('the crew door after the reload', crewApp, async () => !!k.roster(), 20000);
      const rf = await until(async () => { const f = k.roster(); return f && await f.evaluate(() => !!window.BohemiaRosterScreen && BohemiaRosterScreen.state.ready).catch(() => false) ? f : null; }, 30000);
      if (rf) { await wait(1500); note.dogload.crew = await rf.evaluate(() => BohemiaRosterScreen.state.crew.map(m => ({ name: m.name, acc: m.gear ? (m.gear.acc && (m.gear.acc.id || m.gear.acc)) || null : null }))).catch(e => 'THREW ' + e);
        await step('the crew screen after the reload: whose belt has the dog', null, null, 0, async () => note.dogload.crew);
        const inv = (await findText('button', '^INVENTORY$')) || (await findText('button', '^(BAG \\d+ ?/ ?\\d+|BAG)$'));
        if (inv) { await step('INVENTORY after the reload: his belt', inv, null, 0, async () => rf.evaluate(() => [...document.querySelectorAll('[data-slot], .gslot')].map(e => (e.innerText || '').replace(/\s+/g, ' ').trim()).filter(t => /BELT|DOG/i.test(t))).catch(() => null)); }
        note.dogload.saved = await page.evaluate(() => { try { const c = JSON.parse(localStorage.getItem('bohemia.company.v1') || 'null'); const men = Array.isArray(c) ? c : c && (c.men || c.fighters || c.crew); return men ? men.map(m => ({ name: m.name, acc: m.gear && m.gear.acc ? (m.gear.acc.id || m.gear.acc) : null })) : Object.keys(c || {}); } catch (e) { return 'THREW ' + e; } }).catch(() => null);
        const done = (await findText('button,div', '^DONE$')) || await where(rf, '#done'); await tap(done); await wait(2000); }
      saveNote(); log('  THE DOG AFTER A RELOAD', JSON.stringify(note.dogload).slice(0, 700));
      if (process.env.EYES_DOGFIGHT) { if (await inTown()) { await step('LEAVE', await leaveBtn(), async () => !(await inTown()), 20000); await wait(3000); }
        await C().evaluate(K.FIRE_DOOR, ['band', 'crew']).catch(() => null); await wait(3000); const eng = await findText('button', '^ENGAGE'); if (eng) { await tap(eng); await wait(3000); }
        const ff = await until(async () => { const f = await k.fightNow(); return f && await f.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && FIGHT.S.units.length > 0).catch(() => false) ? f : null; }, 40000);
        if (ff) { await wait(2000); note.dogload.bell = await ff.evaluate(() => FIGHT.S.units.filter(u => u.side === 'you' && !u.staff).map(u => ({ name: u.name, belt: u.belt ? (u.belt.id || JSON.stringify(u.belt).slice(0, 40)) : null, acc: u.acc ? (u.acc.id || u.acc) : null }))).catch(e => 'THREW ' + e);
          await step('a fight after the reload: who carries a dog', null, null, 0, async () => note.dogload.bell); saveNote(); log('  THE DOG IN THE FIGHT AFTER A RELOAD', JSON.stringify(note.dogload.bell)); } }
    } catch (e) { log('  dogload part threw', String(e).slice(0, 200)); } }

    /* (538, 552, 553) the road's kind choices, SEEDED through the road's own door */
    if (HAS('road') || HAS('quest')) { try {
      await step('LEAVE the first town', await leaveBtn(), async () => !(await inTown()), 20000); await wait(4000);
    } catch (e) { log('  leave threw', String(e).slice(0, 200)); } }
    if (HAS('road')) { try {
      note.road = [];
      for (const id of (process.env.EYES_ROADEV || 'ev_the_lost_drone,ev_the_sick_man,ev_the_stuck_child').split(',')) {
        const r0 = await renown();
        const fired = await C().evaluate((id) => { try { return BohemiaRoadEvents.fire(id); } catch (e) { return 'THREW ' + e; } }, id).catch(e => 'THREW ' + e);
        await wait(2500);
        const card = await rcRead();
        const st = await step('a road event: ' + id + ' (SEEDED through the road\'s door)', null, null, 0, async () => ({ fired, card }));
        const kind = card ? card.buttons.findIndex(b => /HEAR|FOLLOWER|LIKES/i.test(b)) : -1;
        let after = null;
        if (card && kind >= 0) { const RF = await rcFrame(); const rb = RF && await RF.evaluate((i) => { const b = document.querySelectorAll('#roadcard button')[i]; if (!b) return null; b.setAttribute('data-eyes-kind', '1'); return true; }, kind);
          const h = RF && await RF.$('[data-eyes-kind="1"]'); const bb = h && await h.boundingBox(); if (bb) { await tap({ x: bb.x + bb.width / 2, y: bb.y + bb.height / 2 }); await wait(2500); }
          after = await rcRead(); note.roadSaid = (note.roadSaid || []).concat([await phoneText()]);
          await step('the kind choice pressed (' + card.buttons[kind] + ')', null, null, 0, async () => ({ after })); }
        const r1 = await renown();
        note.road.push({ id, fired, card, pressed: kind >= 0 ? card.buttons[kind] : null, after, renownBefore: r0, renownAfter: r1, shot: st.pic }); saveNote();
        log('  ROAD', id, '| chips', JSON.stringify(card && card.buttons), '| pressed', kind >= 0 && card ? card.buttons[kind] : null, '| followers', JSON.stringify(r0), '->', JSON.stringify(r1), '| after', JSON.stringify(after).slice(0, 200));
        for (const f of page.frames()) await f.evaluate(() => { try { if (window.BohemiaRoadEvents) BohemiaRoadEvents.close(); } catch (e) {} }).catch(() => null); await wait(1500);
      }
    } catch (e) { log('  road part threw', String(e).slice(0, 200)); } }

    /* (541(a)(b)) THE ROAD MAN: a man who joins on the road (ev_the_volunteer, '+1 MAN' pressed by a finger), then the crew screen
       opened twice: his stars, his name both times, his level-up roll against his stars (SEEDED: one level on him) */
    if (HAS('roadman')) { try {
      if (await inTown()) { await step('LEAVE the first town', await leaveBtn(), async () => !(await inTown()), 20000); await wait(4000); }
      for (const id of (process.env.EYES_MANEV || 'ev_the_volunteer,ev_the_kid_comes_back').split(',')) {
        await C().evaluate((id) => { try { return BohemiaRoadEvents.fire(id); } catch (e) { return 'THREW ' + e; } }, id).catch(() => null); await wait(2500);
        const card = await rcRead(); const RF = await rcFrame(); const b = RF && await where(RF, '#roadcard button', '\\+1 MAN');
        note.roadman = note.roadman || []; note.roadman.push({ id, card: card && card.text.slice(0, 300), plus: b && b.t });
        if (b) { await step('the road: ' + id + ', +1 MAN pressed', b, null, 0); await wait(2000); break; }
        for (const f of page.frames()) await f.evaluate(() => { try { if (window.BohemiaRoadEvents) BohemiaRoadEvents.close(); } catch (e) {} }).catch(() => null); await wait(1000);
      }
      for (const f of page.frames()) await f.evaluate(() => { try { if (window.BohemiaRoadEvents) BohemiaRoadEvents.close(); } catch (e) {} }).catch(() => null); await wait(1500);
      for (let o = 0; o < 2; o++) {
        const crewApp = await where(page.mainFrame(), '#bohphone .app[data-app=crew]');
        await step('the crew door (open ' + (o + 1) + ')', crewApp, async () => !!k.roster(), 20000);
        const rf = await until(async () => { const f = k.roster(); return f && await f.evaluate(() => !!window.BohemiaRosterScreen && BohemiaRosterScreen.state.ready).catch(() => false) ? f : null; }, 30000);
        if (!rf) break; await wait(1500);
        const men = await rf.evaluate((o) => { const S = BohemiaRosterScreen.state; const L = S.crew.map(m => ({ name: m.name, stars: m.stars || null, level: m.level }));
          let lv = null; if (o === 1) { const m = S.crew[S.crew.length - 1]; try { BohemiaRoster.levelUp(m, Math.random); lv = { name: m.name, stars: m.stars, gains: (m.rolls || []).slice(-1)[0] }; BohemiaRosterScreen.choose(S.crew.length - 1); } catch (e) { lv = 'THREW ' + e; } }
          return { men: L, lv }; }, o).catch(e => 'THREW ' + e);
        await wait(1500);
        const st = await step('the crew screen (open ' + (o + 1) + '): the road man', null, null, 0, async () => men);
        note.roadman.push({ open: o + 1, men, shot: st.pic }); saveNote(); log('  ROAD MAN open', o + 1, JSON.stringify(men).slice(0, 600));
        const done = (await findText('button,div', '^DONE$')) || await where(rf, '#done'); await step('the crew screen: DONE', done, null, 0); await wait(2000);
      }
    } catch (e) { log('  roadman part threw', String(e).slice(0, 200)); } }

    /* (537) the pop-up quest, SEEDED through the road's quest door */
    if (HAS('quest')) { try {
      const live = await C().evaluate(() => { try { return { quests: window.BohemiaRoadEvents && BohemiaRoadEvents.ready() ? 'ready' : 'not ready' }; } catch (e) { return 'THREW ' + e; } }).catch(() => null);
      const fired = await C().evaluate(() => { try { return BohemiaRoadEvents.fire('quest:bq_last_good_doctor'); } catch (e) { return 'THREW ' + e; } }).catch(e => 'THREW ' + e);
      await wait(3000);
      const card = await rcRead();
      const st = await step('the road\'s quest door: THE LAST GOOD DOCTOR (SEEDED)', null, null, 0, async () => ({ live, fired, card }));
      note.quest = { live, fired, card, shot: st.pic }; saveNote(); log('  QUEST', JSON.stringify(note.quest).slice(0, 600));
      for (const f of page.frames()) await f.evaluate(() => { try { if (window.BohemiaRoadEvents) BohemiaRoadEvents.close(); } catch (e) {} }).catch(() => null); await wait(1500);
    } catch (e) { log('  quest part threw', String(e).slice(0, 200)); } }

    /* (536, 536(f)) the map: who is drawn where he cannot see */
    if (HAS('map') || HAS('gate')) { try {
      if (await inTown()) { await step('LEAVE the first town', await leaveBtn(), async () => !(await inTown()), 20000); await wait(5000); }
      const fb = await k.box(C());
      if (HAS('map')) {
        const m0 = await C().evaluate(MAPREAD).catch(e => 'THREW ' + e);
        await step('the map at his zoom: who is drawn out of his sight', null, null, 0, async () => m0);
        note.map = { hisZoom: m0 };
        /* SEEDED, said so: the ground he would have walked in his first hour, revealed through the fog's own memory (fogReveal, 22
           blocks round him), his sight left on: the map as it looked in his screenshot (explored ground, his sight ring) */
        note.map.seededReveal = await C().evaluate(() => { try { fogReveal(city.x | 0, city.y | 0, +(window.__EYES_REVEAL || 22)); FOG.dirty = true; render(); return true; } catch (e) { return 'THREW ' + e; } }).catch(e => 'THREW ' + e);
        await wait(2500);
        const m2 = await C().evaluate(MAPREAD).catch(e => 'THREW ' + e);
        await step('the walked ground revealed (SEEDED), his zoom: who is drawn out of his sight', null, null, 0, async () => m2);
        note.map.revealedHisZoom = m2;
        for (const z of [0.6, 0.4]) {
          await C().evaluate((z) => { try { setZoomAt(z); camHold(); render(); } catch (e) {} }, z).catch(() => null); await wait(3500);
          const m1 = await C().evaluate(MAPREAD).catch(e => 'THREW ' + e);
          await step('the walked ground revealed, pinched out to ' + z + ': who is drawn out of his sight', null, null, 0, async () => m1);
          note.map['pinched' + z] = m1; }
        /* a crop round an unseen post */
        const P = await C().evaluate(() => { const cv = document.getElementById('cv').getBoundingClientRect(); const h = (BohemiaGangPosts.hits || []).filter(x => x.P && !mapSees(x.P.x | 0, x.P.y | 0)).map(x => x.box).filter(Boolean)[0];
          return h ? { x: cv.left + h.x * cv.width / CVW, y: cv.top + h.y * cv.height / CVH, w: h.w * cv.width / CVW, h: h.h * cv.height / CVH } : null; }).catch(() => null);
        if (P) note.map.unseenPostCrop = await crop('a post he cannot see', fb.x + P.x - 60, fb.y + P.y - 50, P.w + 120, P.h + 100);
        saveNote(); log('  THE MAP', JSON.stringify(note.map).slice(0, 900));
        await C().evaluate(() => { try { setZoomAt(1); camHold(); render(); } catch (e) {} }).catch(() => null); await wait(2500);
      }
      if (HAS('gate')) {
        /* (545) the first town's own gate post; EYES_GATETOWN=<town>: SEEDED, his party set down at that town's door first (his Mob) */
        let town = note.start.town;
        if (process.env.EYES_GATETOWN) { town = process.env.EYES_GATETOWN;
          note.gateStand = await C().evaluate((nm) => { const b = ctBases()[nm]; if (!b) return 'no ' + nm; const G = (BohemiaGangPosts.list ? null : null); city.x = (b.x | 0) + 2; city.y = (b.y | 0) + 2; try { TRAVEL = null; } catch (e) {} try { fogReveal(city.x, city.y, 6); FOG.dirty = true; } catch (e) {} try { setZoomAt(+(window.__EYES_GATEZOOM || 1.4)); camHold(); render(); } catch (e) {} return [city.x, city.y]; }, town).catch(e => 'THREW ' + e);
          await wait(5000); }
        const g = await C().evaluate((town) => { const cv = document.getElementById('cv').getBoundingClientRect(); const h = (BohemiaGangPosts.hits || []).filter(x => x.P && x.P.kind === 'gate' && x.box).sort((a, b) => (a.P.town === town ? -1 : 0) - (b.P.town === town ? -1 : 0))[0];
          return h ? { id: h.id, town: h.P.town, x: cv.left + (h.box.x + h.box.w / 2) * cv.width / CVW, y: cv.top + (h.box.y + h.box.h / 2) * cv.height / CVH, w: h.box.w * cv.width / CVW, h: h.box.h * cv.height / CVH } : null; }, town).catch(() => null);
        note.gate = { post: g };
          const which = async () => page.evaluate(() => { let o = null; document.querySelectorAll('div').forEach(d => { if (!o && d.children.length < 2 && /^WHICH ONE\?$/.test((d.textContent || '').trim())) { const w = d.parentElement; const r = w.getBoundingClientRect(); if (r.width > 4) o = w.innerText.replace(/\s+/g, ' ').slice(0, 200); } }); return o; }).catch(() => null);
          const whichC = async () => C().evaluate(() => { let o = null; document.querySelectorAll('div').forEach(d => { if (!o && d.children.length < 2 && /^WHICH ONE\?$/.test((d.textContent || '').trim())) { const w = d.parentElement; const r = w.getBoundingClientRect(); if (r.width > 4) o = w.innerText.replace(/\s+/g, ' ').slice(0, 200); } }); return o; }).catch(() => null);
        if (g) {
          const P = { x: fb.x + g.x, y: fb.y + g.y };
          note.gate.crop = await crop('the gate post', P.x - 80, P.y - 70, 160, 140);
          const st = await step('a finger on ' + g.town + "'s gate post", P, null, 0, async () => ({ which: (await which()) || (await whichC()), town: await C().evaluate(() => LOOP.open && LOOP.open.name).catch(() => null), finger: await C().evaluate(() => { const M = BohemiaMapFinger; return { taps: M.taps, asked: M.asked, last: M.last ? JSON.parse(JSON.stringify(M.last, (kk, v) => typeof v === 'function' ? undefined : v)) : null }; }).catch(() => null), phone: await page.evaluate(() => { const p = document.getElementById('bohphone'); return p ? p.innerText.replace(/\s+/g, ' ').slice(0, 300) : null; }).catch(() => null) }));
          note.gate.tap = st.more; saveNote(); log('  THE GATE', JSON.stringify(st.more).slice(0, 700));
          if (await inTown()) await closeTown();
          const x = await findText('button,div', '^(×|✕|CLOSE|NOT NOW|BACK)$'); if (x) { await tap(x); await wait(1000); }
        }
        {
          /* then the town itself: its picture's middle and its plate, each a finger (his WHICH ONE? MOB GATE / MOB) */
          const tw = await C().evaluate((town) => { const cv = document.getElementById('cv').getBoundingClientRect(), sx = cv.width / CVW, sy = cv.height / CVH;
            const t = (MAP_TOWN_HIT || []).find(h => h.name === town) || (MAP_TOWN_HIT || [])[0]; if (!t) return null; const o = { name: t.name };
            if (t.plate) o.plate = { x: cv.left + (t.plate.x + t.plate.w / 2) * sx, y: cv.top + (t.plate.y + t.plate.h / 2) * sy };
            const b = t.bld || t.box || t.pic || null; if (b) o.pic = { x: cv.left + (b.x + b.w / 2) * sx, y: cv.top + (b.y + b.h / 2) * sy };
            const G = (BohemiaGangPosts.hits || []).find(h => h.P && h.P.kind === 'gate' && h.P.town === t.name); if (G && G.box) o.gateBox = { x: cv.left + (G.box.x + G.box.w / 2) * sx, y: cv.top + (G.box.y + G.box.h / 2) * sy };
            o.keys = Object.keys(t); return o; }, town).catch(e => 'THREW ' + e);
          note.gate.town = { tw, taps: [] };
          for (const kk of ['pic', 'plate']) { if (!tw || !tw[kk]) continue; const Q = { x: fb.x + tw[kk].x, y: fb.y + tw[kk].y };
            const st2 = await step('a finger on ' + tw.name + "'s " + kk, Q, null, 0, async () => ({ which: (await which()) || (await whichC()), town: await C().evaluate(() => LOOP.open && LOOP.open.name).catch(() => null), finger: await C().evaluate(() => { const M = BohemiaMapFinger; return { asked: M.asked, cands: M.last && (M.last.cands || []).map(c => c.name + ' (' + c.kind + ')') }; }).catch(() => null) }));
            note.gate.town.taps.push(Object.assign({ at: kk }, st2.more)); saveNote(); log('  THE TOWN TAPPED', kk, JSON.stringify(st2.more).slice(0, 400));
            if (await inTown()) await closeTown(); const x2 = await findText('button,div', '^(×|✕|CLOSE|NOT NOW|BACK)$'); if (x2) { await tap(x2); await wait(1000); } }
        }
        if (!g) note.gate.post = 'no gate post drawn';
        saveNote();
      }
    } catch (e) { log('  map/gate part threw', String(e).slice(0, 200)); } }

    /* (546, 548, 547) the towns, SEEDED through the map's own door */
    if (HAS('towns')) { try {
      if (await inTown()) await closeTown();
      const towns = await C().evaluate(() => { const bs = ctBases(); return Object.keys(bs).map(n => ({ name: n, tier: mapTierOf(n) })); }).catch(() => []);
      note.towns = []; let yardDone = 0, pitDone = 0;
      const only = (process.env.EYES_TOWNLIST || '').split(',').filter(Boolean);
      for (const t of towns.filter(t => !only.length || only.indexOf(t.name) >= 0).slice(0, +(process.env.EYES_TOWNS || 20))) {
        await openTown(t.name); const M = await mix(); const so = await settle();
        const keys = (so && await so.f.evaluate(() => { try { return BohemiaSettlement.order(); } catch (e) { return null; } }).catch(() => null)) || (M ? (M.boxes || []) : []);
        /* (550) every town's stall: a dog for sale on it? (the stall's own rows, read, not tapped) */
        const stallDog = so && await so.f.evaluate(() => { try { const L = window.BohemiaDogStall && BohemiaDogStall.stock ? BohemiaDogStall.stock() : null; return L ? JSON.parse(JSON.stringify(L)).length !== undefined ? JSON.parse(JSON.stringify(L)) : L : null; } catch (e) { return 'THREW ' + e; } }).catch(() => null);
        const T = { name: t.name, tier: t.tier, keys, stallDog }; note.towns.push(T); saveNote();
        const hasYard = keys.indexOf('train') >= 0, pitKey = keys.find(kk => /^(pit|arena)$/i.test(kk));
        if (hasYard && yardDone < 2) { yardDone++;
          const b = await building('train'); const s = await settle();
          const box = s && await s.f.evaluate(() => { try { const b = tapBox('train'); return { box: b, px: (b[2] - b[0]) * (b[3] - b[1]) }; } catch (e) { return 'THREW ' + e; } }).catch(() => null);
          if (b) T.yardCrop = await crop(t.name + ' the yard', b.x - 90, b.y - 110, 180, 200);
          const st = await step(t.name + ': a finger on the yard', b, async () => !!(await sheet()), 12000, async () => ({ sheet: await sheet() }));
          T.yard = { at: b, box, sheet: (st.more || {}).sheet, lessons: (((st.more || {}).sheet || '').match(/ONE BOUT|THE COURSE|THE LONG DRILL|\+\d+% ?· ?NEXT \d* ?FIGHTS?/gi) || []) };
          await closeSheet(); }
        if (pitKey && pitDone < 1) { pitDone++;
          const b = await building(pitKey); const s = await settle();
          const lay = s && await s.f.evaluate((pk) => { try { const B = VAR.boxes; const pb = B[pk]; const o = [];
            Object.keys(B).forEach(kk => { if (kk === pk) return; const q = B[kk]; if (q[0] < pb[2] && q[2] > pb[0] && q[1] < pb[3] && q[3] > pb[1]) o.push(kk); });
            return { pit: pb, overlapsBuildings: o, props: (window.__TOWN_PROPS || null) }; } catch (e) { return 'THREW ' + e; } }, pitKey).catch(() => null);
          if (b) T.pitCrop = await crop(t.name + ' the pit', b.x - 170, b.y - 150, 340, 300);
          const st = await step(t.name + ': a finger on the pit', b, async () => !!(await sheet()), 12000, async () => ({ sheet: await sheet() }));
          T.pit = { key: pitKey, at: b, lay, sheet: (st.more || {}).sheet };
          /* the picker: the pit's own WHO GOES IN, if a door to it shows */
          const s2 = await settle(); const enter = s2 && await where(s2.f, '#sheet button, #sbody .act, #sheet .act', '^(Pick your|PICK YOUR|WHO GOES|CHOOSE)');
          if (enter) { const st2 = await step(t.name + ': the pit\'s door (' + enter.t + ')', enter, null, 0, async () => ({ picker: await (async () => { for (const f of page.frames()) { const r = await f.evaluate(() => { const w = [...document.querySelectorAll('.ar-top, div')].find(d => /WHO GOES IN/.test(d.textContent || '') && d.children.length < 4); return w ? (w.closest('div[class]') || w).parentElement.innerText.replace(/\s+/g, ' ').slice(0, 500) : null; }).catch(() => null); if (r) return r; } return null; })() }));
            T.pit.picker = st2.more;
            /* the picker read: every man's card box, its type, the marks on each man; then FIGHT WITH N and the pit's board (the crowd?) */
            for (const f of page.frames()) { const r = await f.evaluate(() => { const w = [...document.querySelectorAll('div')].find(d => /^WHO GOES IN$/.test((d.textContent || '').trim()) && d.children.length === 0);
                const top = w && (w.closest('.ar-pick, .ar, [class*=pick]') || w.parentElement.parentElement); if (!top) return null;
                const cards = [...top.querySelectorAll('button, .ar-man, [class*=man]')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 60 && r.height > 60; }).map(e => { const r = e.getBoundingClientRect(); return Math.round(r.width) + 'x' + Math.round(r.height); });
                const sc = top.scrollHeight > top.clientHeight + 4; return { cards: cards.slice(0, 6), scrolls: sc, xMarks: (top.innerText.match(/accessory: does not count/gi) || []).length, text: top.innerText.replace(/\s+/g, ' ').slice(0, 300) }; }).catch(() => null); if (r) { T.pit.pickerRead = r; break; } }
            log('  THE PIT PICKER', JSON.stringify(T.pit.pickerRead));
            const go = await findText('button,div', '^FIGHT WITH'); 
            if (go && process.env.EYES_PITFIGHT !== '0') {
              await step(t.name + ': FIGHT WITH (the pit)', go, async () => { const f = await k.fightNow(); return f && await f.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && FIGHT.S.units.length > 0).catch(() => false); }, 60000);
              const ff = await k.fightNow();
              if (ff) { await wait(4000);
                const crowd = await ff.evaluate(() => { const o = {}; try { o.arena = !!(FIGHT.S.arena || FIGHT.S.pit || (FIGHT.S.ctx && (FIGHT.S.ctx.arena || FIGHT.S.ctx.pit))); } catch (e) {} o.keys = Object.keys(window).filter(kk => /CROWD|crowd|SPECTAT|Spectat|Arena/.test(kk)).slice(0, 10); return o; }).catch(e => 'THREW ' + e);
                const s3 = await step(t.name + ': the pit\'s board at the bell (a crowd round the rim?)', null, null, 0, async () => crowd);
                T.pit.fight = { crowd, shot: s3.pic };
                const go2 = (await where(page.mainFrame(), '#bohphone button, #bohphone .act', '^FIGHT$')) || await findText('button,div', '^FIGHT$'); if (go2) { await tap(go2); await wait(2500); }
                const au = await where(page.mainFrame(), '[aria-label=auto]'); if (au) await tap(au);
                await wait(12000); const s4 = await step(t.name + ': the pit fight, AUTO a few beats in', null, null, 0); T.pit.fight.mid = s4.pic;
                const over = await until(async () => ff.evaluate(() => FIGHT.S.over ? (FIGHT.S.result || 'over') : null).catch(() => null), 240000); T.pit.fight.over = over;
                await step(t.name + ': the pit fight over (' + over + ')', null, null, 0);
                const lv = await findText('button,div,.act', '^(LEAVE|DONE|CONTINUE|BACK TO)'); if (lv) { await tap(lv); await wait(4000); } } }
          }
          await closeSheet(); }
        await closeTown();
        if (yardDone >= 2 && pitDone >= 1 && !process.env.EYES_ALLTOWNS) break;
      }
      saveNote();
    } catch (e) { log('  towns part threw', String(e).slice(0, 200)); } }

    /* (539(f), 552, 553, 554) THE DOORS: each fired through the map's own code (the kit's FIRE_DOOR, EYES_DOORS), the meet card read
       (its why line, its words, who it says), ENGAGE, the bell read (who stands on the board, the why line said there), AUTO to the end */
    if (HAS('doors')) { try {
      if (await inTown()) { await step('LEAVE the first town', await leaveBtn(), async () => !(await inTown()), 20000); await wait(4000); }
      note.doors = [];
      for (const dd of (process.env.EYES_DOORS || 'band:crew,band:patrol,band:caravan,card:toll_crew,card:scavenger_shakedown,hunt:bounty_squad').split(',')) {
        const [how, what] = dd.split(':');
        const fired = process.env.EYES_DOORFACTION && how === 'band'
          ? await C().evaluate(([what, F]) => { try { try { contactClear(); } catch (e) {} const ps = (partiesAll() || []).filter(p => p && p.at && p.agenda === what);
              const L = ps.map(p => (p.from && p.from.faction) || '?'); const p = ps.filter(q => q.from && q.from.faction === F)[0]; if (!p) return 'no ' + F + ' ' + what + ' (' + L.join(',') + ')';
              city.x = p.at.x | 0; city.y = p.at.y | 0; PARTY_CHASE = p.id; mapContact(); return { party: p.id, faction: F, all: L }; } catch (e) { return 'THREW ' + e; } }, [what, process.env.EYES_DOORFACTION]).catch(e => 'THREW ' + e)
          : await C().evaluate(K.FIRE_DOOR, [how, what]).catch(e => 'THREW ' + e);
        const meet = await until(async () => C().evaluate(() => { const m = document.getElementById('meetcard'); if (!m) return null; const r = m.getBoundingClientRect(); return r.width > 4 && r.height > 4 ? m.innerText.replace(/\s+/g, ' ').slice(0, 700) : null; }).catch(() => null), 15000);
        const op = await C().evaluate(() => { try { const L = window.BohemiaFightOpener && BohemiaFightOpener.last; return L ? JSON.parse(JSON.stringify({ line: L.line, speaker: L.speaker && (L.speaker.name || L.speaker), them: L.them && (L.them.length || L.them), who: L.who || null })) : null; } catch (e) { return 'THREW ' + e; } }).catch(() => null);
        const rc = await rcRead();
        const st = await step('the door ' + dd + ': the card', null, null, 0, async () => ({ fired, meet, op, road: rc }));
        const D = { door: dd, fired, meet, opener: op, road: rc && rc.text, shot: st.pic }; note.doors.push(D); saveNote();
        log('  DOOR', dd, '| fired', JSON.stringify(fired).slice(0, 120), '| card', JSON.stringify(meet || (rc && rc.text)).slice(0, 300));
        if (rc && !meet) { const RF = await rcFrame(); const fb2 = RF && await where(RF, '#roadcard button', 'FIGHT|PUSH|STAND|DRAW|ENGAGE'); if (fb2) { await tap(fb2); await wait(2500); } }
        const eng = await findText('button', '^ENGAGE'); if (eng) { await tap(eng); await wait(3000); }
        const ff = await until(async () => { const f = await k.fightNow(); return f && await f.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && FIGHT.S.units.length > 0).catch(() => false) ? f : null; }, 40000);
        if (!ff) { D.board = 'NO FIGHT'; saveNote(); for (const f of page.frames()) await f.evaluate(() => { try { if (window.BohemiaRoadEvents) BohemiaRoadEvents.close(); } catch (e) {} try { if (window.MEET_DONE && window.MEET && MEET.up) MEET_DONE(false); } catch (e) {} }).catch(() => null); await wait(2000); continue; }
        await wait(2500);
        D.board = await ff.evaluate(() => { const th = FIGHT.S.units.filter(u => u.side === 'them'); return { them: th.map(u => u.kind), beasts: th.filter(u => u.beast).length, people: th.filter(u => !u.beast).length, why: (window.UI && UI.whySaid) ? JSON.parse(JSON.stringify(UI.whySaid)) : null }; }).catch(e => 'THREW ' + e);
        log('  BOARD', dd, JSON.stringify(D.board).slice(0, 400)); saveNote();
        const go = (await where(page.mainFrame(), '#bohphone button, #bohphone .act', '^FIGHT$')) || await findText('button,div', '^FIGHT$'); if (go) { await tap(go); await wait(2500); }
        const st2 = await step('the door ' + dd + ': the bell', null, null, 0, async () => D.board); D.bellShot = st2.pic;
        const au = await where(page.mainFrame(), '[aria-label=auto]'); if (au) await tap(au);
        const over = await until(async () => ff.evaluate(() => FIGHT.S.over ? (FIGHT.S.result || 'over') : null).catch(() => null), 240000); D.over = over;
        D.whyAfter = await ff.evaluate(() => (window.UI && UI.whySaid) ? JSON.parse(JSON.stringify(UI.whySaid)) : null).catch(() => null);
        await wait(2500); for (let i = 0; i < 4; i++) { const lv = await findText('button,div,.act', '^(LEAVE|DONE|CONTINUE|TAKE IT ALL|BACK TO THE MAP)$'); if (!lv) break; await tap(lv); await wait(2500); }
        saveNote();
      }
    } catch (e) { log('  doors part threw', String(e).slice(0, 200)); } }

    /* (529(d), 554, 540) a job's fight */
    if (HAS('fight')) for (const jt of (process.env.EYES_JOBTOWNS || note.start.town).split(',')) { try {
      if (await inTown()) { const cur = await C().evaluate(() => LOOP.open && LOOP.open.name).catch(() => null); if (cur !== jt) await closeTown(); }
      if (!(await inTown())) { await openTown(jt); }
      const b = await building('board');
      await step('a finger on the board', b, async () => !!(await sheet()), 15000, async () => ({ sheet: await sheet() }));
      const s2 = await settle(); await tap(s2 && await where(s2.f, '#sbody .act.client')); await wait(1500);
      const promised = await sheet();
      await step('TAKE IT', s2 && await where(s2.f, '#sbody .acts .act', 'take it'), null, 0, async () => ({ sheet: await sheet() }));
      note.fight = { town: jt, promised }; note.fights = (note.fights || []).concat([note.fight]);
      await closeSheet();
      await step('LEAVE the town', await leaveBtn(), async () => !(await inTown()), 20000); await wait(3000);
      const jc = await where(page.mainFrame(), '#bohphone .jc'); await step('the job on his phone tapped', jc, null, 0);
      const t0 = Date.now(); let ff = null;
      while (Date.now() - t0 < 200000 && !ff) {
        const rcx = await rcRead();
        const st = await C().evaluate(() => { return { road: null, meet: !!(window.MEET && MEET.up), going: !!(typeof TRAVEL !== 'undefined' && TRAVEL && TRAVEL.i < TRAVEL.path.length) }; }).catch(() => null);
        if (rcx) { const RF = await rcFrame(); const rb = RF && await where(RF, '#roadcard button'); log('  a road card:', rcx.text.slice(0, 200)); note.fight.roadCards = (note.fight.roadCards || []).concat([rcx.text.slice(0, 300)]); if (rb) await tap(rb); await wait(2500); continue; }
        if (st && st.meet) { const e = await findText('button', 'ENGAGE|FIGHT'); if (e) await tap(e); await wait(3000); }
        const f = await k.fightNow(); if (f && await f.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!FIGHT.S.board && FIGHT.S.units.length > 0).catch(() => false)) { ff = f; break; }
        if (st && !st.going && !st.meet && Date.now() - t0 > 30000) { const j = await where(page.mainFrame(), '#bohphone .jc'); if (j) await tap(j); }
        await wait(1200); }
      if (!ff) { note.fight.board = 'NO FIGHT CAME'; throw new Error('no fight came'); }
      note.fight.bell = await ff.evaluate(() => ({ them: FIGHT.S.units.filter(u => u.side === 'them').map(u => u.kind + (u.beast ? ' (beast)' : '')), mine: FIGHT.S.units.filter(u => u.side === 'you' && !u.staff).map(u => ({ name: u.name, weapon: u.weapon && u.weapon.id, acc: u.acc || (u.gear && u.gear.acc) || null, dog: !!(u.dog || u.hound || (u.belt && /dog/i.test(JSON.stringify(u.belt)))) })), dogsOnBoard: FIGHT.S.units.filter(u => /dog|hound/i.test(u.kind || '') && u.side === 'you').length,
        why: (document.getElementById('why') || document.querySelector('.why, #fwhy') || {}).innerText || null })).catch(e => 'THREW ' + e);
      log('  THE BELL', JSON.stringify(note.fight.bell).slice(0, 700)); saveNote();
      const go = (await where(page.mainFrame(), '#bohphone button, #bohphone .act', '^FIGHT$')) || await findText('button,div', '^FIGHT$'); await step('FIGHT tapped (the lineup)', go, async () => ff.evaluate(() => !FIGHT.S.deploy).catch(() => false), 8000); await wait(2500);
      const myTurn = await until(async () => ff.evaluate(() => { try { const u = FIGHT.current(); return u && u.side === 'you' && !u.staff ? { name: u.name, round: FIGHT.S.round } : null; } catch (e) { return null; } }).catch(() => null), 40000);
      await wait(1500);
      const wind = await ff.evaluate(() => { try { const o = { flags: Object.keys(window).filter(kk => /WIND|STAMINA|FATIGUE/i.test(kk)).slice(0, 8) }; o.units = FIGHT.S.units.filter(u => !u.dead).map(u => ({ side: u.side, fat: u.fat != null ? u.fat : u.fatigue, fatMax: u.fatMax || u.fatigueMax })); return o; } catch (e) { return 'THREW ' + e; } }).catch(e => 'THREW ' + e);
      const st = await step('his first turn: the wind over his men\'s heads?', null, null, 0, async () => ({ who: myTurn, wind }));
      note.fight.firstTurn = { who: myTurn, wind, shot: st.pic };
      const au = await where(page.mainFrame(), '[aria-label=auto]'); if (au) await tap(au); else { const a2 = await ff.$('#bauto'); const bb = a2 && await a2.boundingBox(); if (bb) await tap({ x: bb.x + bb.width / 2, y: bb.y + bb.height / 2 }); }
      await wait(9000); await step('AUTO, a few beats in', null, null, 0);
      const over = await until(async () => ff.evaluate(() => FIGHT.S.over ? (FIGHT.S.result || 'over') : null).catch(() => null), 300000);
      note.fight.over = over;
      note.fight.swaps = await ff.evaluate(() => { const S = FIGHT.S, U = {}; S.units.forEach(u => { U[u.id] = u; }); return S.log.filter(e => e.t === 'swap' && U[e.id] && U[e.id].side === 'you').map(e => ({ who: U[e.id].name, from: e.from, to: e.to, round: e.round })); }).catch(e => 'THREW ' + e);
      await step('the fight over (' + over + ')', null, null, 0, async () => ({ swaps: note.fight.swaps }));
      await wait(2500); for (let i = 0; i < 5; i++) { const lv = await findText('button,div,.act', '^(LEAVE|DONE|CONTINUE|TAKE IT ALL|BACK TO THE MAP|COLLECT)$'); if (!lv) break; await tap(lv); await wait(2500); }
      saveNote();
    } catch (e) { log('  fight part threw', String(e).slice(0, 200)); } }
  } catch (e) { log('THE WALK STOPPED:', String(e).slice(0, 300)); note.stopped = String(e).slice(0, 300); }
  saveNote(); const r = await k.finish(); log('DONE | page errors', r.errs.length, '| trouble', JSON.stringify(r.trouble).slice(0, 400));
})();
