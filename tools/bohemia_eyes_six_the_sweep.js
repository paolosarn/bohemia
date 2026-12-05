#!/usr/bin/env node
/* ============================================================================
   EYES 6: THE FULL SWEEP, AND RULE 515's FIVE FIGHT NOTES FROM HIS SEAT (12/5/26; the coordinator: 'VAMILY. You are EYES SIX... Check
   whether rows 868 to 875 are fixed, and whether rule 515's five fight fixes landed and feel right'; VAMILY rules 480, 482, 495,
   499(h), 500 to 515; Paolo 12/5, NOTE 14, playing Battle Brothers' fight).
   The kit (tools/bohemia_eyes_stranger_kit.js) opens the demo (EYES_PAGE=alpha the alpha) on the phone at 4x (EYES_SIDE=1 on its side,
   EYES_LAPTOP=1 the cheap laptop, EYES_STRIPPED=1 the deploy's code), valley EYES_WORLD (K7QM9X), a new game through the door. Every
   move is a real touch (or click, or key on the laptop) where the glass draws it, except where a line says SEEDED.
   EVERY PAGE CARRIES THE EARS (an init script in every frame, before the page's own code): every sound decoded (its file, its length,
   its megabytes as decoded PCM, held by a weak reference so a collected one drops out), every sound started (which file), every
   <audio>/<video> played, every BOHEMIA_SFX the fight asked the shell to play (its event and its facts). Row 869 is read from it:
   how many decoded sounds are alive and how many megabytes, after a collection, at the first town and after the fight.
   EYES_PART=fight  (rule 515 and row 875) the board's first job taken, the road, the fight; then, before AUTO:
     (e) THE CAMERA at the bell and at his first turn: every man's place on the glass, both front lines in view or not, the camp (his
         staff) on the glass or not, the room behind their line on the right (Paolo: 'focus on the main battle... back room behind the
         enemy's lines to the right').
     (d) THE LONG CLICK: a tile in the enemy's direction past this turn's AP, tapped (and again, as Battle Brothers' double click and
         our rule 206 two-tap): where he stands after, his AP, and WHETHER HIS TURN ENDED (Paolo: 'it will still complete that action and
         end my turn').
     (c) THE KEYS, the laptop: with nothing clicked inside the fight (the way he lands in it), Space: did the turn move; then a click on
         his own man and Space again; Tab (Battle Brothers' next man); R and R (end the round, asks once). The phone: which of WAIT, END
         TURN, END ROUND its fight screen offers (Paolo: 'we gotta find a way to do that on phone').
     (875) every square on the glass at each of his turns, a shield's SHIELD WALL square read as the phone shows it.
     then AUTO to the end, sampled every 1.2 s and on every frame:
     (a) WEIGHT: every blow the fight asked to be heard (its event, blunt/cutting/piercing, heavy, the weapon), every sound file the
         shell started for it, a grunt on a hit taken or not; THE KICK (the glass's shake on a blow, KICK in px) on every frame: how many
         blows shook it, how far at the most, and how long.
     (b) THE CARAVAN: the camp's people on the board (how many, in a road fight), where each stood at the bell and every 1.2 s after:
         did they move, did the enemy go for them, who of them was hit.
   EYES_PART=audio  the door, the first town, a collection, the ears' read (row 869), the first town's sounds as files.
   node tools/bohemia_eyes_six_the_sweep.js <outdir>
   ========================================================================== */
'use strict';
const K = require('./bohemia_eyes_stranger_kit.js');
const fs = require('fs'), path = require('path');
const OUT = process.argv[2] || '/tmp/eyes_six';
const PART = process.env.EYES_PART || 'fight';
const HAS = (p) => PART.split(',').indexOf(p) >= 0;

/* THE EARS: in every frame, before the page's own code */
const EARS = `(function () { if (window.__EYES6) return; const E = window.__EYES6 = { bufs: [], played: [], media: [], sfx: [], made: 0 };
  const urlOf = new WeakMap(), tagged = new WeakSet();
  try { const ra = Response.prototype.arrayBuffer; Response.prototype.arrayBuffer = function () { const u = this.url; return ra.call(this).then(function (ab) { try { urlOf.set(ab, u); } catch (e) {} return ab; }); }; } catch (e) {}
  try { const xo = XMLHttpRequest.prototype.open; XMLHttpRequest.prototype.open = function (m, u) { this.__eyesU = u; return xo.apply(this, arguments); };
    const d = Object.getOwnPropertyDescriptor(XMLHttpRequest.prototype, 'response'); Object.defineProperty(XMLHttpRequest.prototype, 'response', { configurable: true, get: function () { const r = d.get.call(this); if (r instanceof ArrayBuffer && this.__eyesU) { try { urlOf.set(r, String(this.__eyesU)); } catch (e) {} } return r; } }); } catch (e) {}
  const tag = function (b, u, enc) { try { if (!b || tagged.has(b)) return b; tagged.add(b); b.__eyesUrl = u || 'made';
      E.bufs.push({ ref: new WeakRef(b), url: u, dur: b.duration, ch: b.numberOfChannels, sr: b.sampleRate, mb: b.length * b.numberOfChannels * 4 / 1048576, enc: enc }); if (E.bufs.length > 6000) E.bufs.splice(0, 3000); } catch (e) {} return b; };
  try { const BAC = window.BaseAudioContext || window.AudioContext; const dd = BAC.prototype.decodeAudioData;
    BAC.prototype.decodeAudioData = function (ab, ok, bad) { let u = null, enc = null; try { u = urlOf.get(ab) || null; enc = ab && ab.byteLength; } catch (e) {}
      const p = dd.call(this, ab, ok ? function (b) { tag(b, u, enc); ok(b); } : ok, bad); return p && p.then ? p.then(function (b) { return tag(b, u, enc); }) : p; };
    const cb = BAC.prototype.createBuffer; BAC.prototype.createBuffer = function () { const b = cb.apply(this, arguments); E.made++; return tag(b, 'made', null); }; } catch (e) {}
  try { const st = AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start = function (w, off, len) { try { const b = this.buffer; E.played.push([Math.round(performance.now() + performance.timeOrigin), b ? (b.__eyesUrl || 'made') : null, b ? +b.duration.toFixed(2) : null, off == null ? null : +(+off).toFixed(2), len == null ? null : +(+len).toFixed(2)]); if (E.played.length > 4000) E.played.splice(0, 2000); } catch (e) {} return st.apply(this, arguments); }; } catch (e) {}
  try { const pl = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { try { E.media.push([Math.round(performance.now() + performance.timeOrigin), String(this.currentSrc || this.src).split('/').pop(), this.tagName]); } catch (e) {} return pl.apply(this, arguments); }; } catch (e) {}
  try { window.addEventListener('message', function (m) { const d = m && m.data; if (d && d.type === 'BOHEMIA_SFX') { const f = {}; Object.keys(d).forEach(function (k) { if (k !== 'type' && k !== 'ev' && (typeof d[k] !== 'object')) f[k] = d[k]; });
    E.sfx.push([Math.round(performance.now() + performance.timeOrigin), d.ev, f]); if (E.sfx.length > 4000) E.sfx.splice(0, 2000); } }); } catch (e) {} })();`;

/* the ears read in one frame, after a collection: what is alive */
const EARS_READ = () => { try { if (window.gc) window.gc(); } catch (e) {} const E = window.__EYES6; if (!E) return null;
  const alive = E.bufs.filter(b => b.ref.deref()); const byUrl = {};
  alive.forEach(b => { const k = String(b.url || 'made').split('/').pop(); const o = byUrl[k] || (byUrl[k] = { n: 0, mb: 0, dur: 0 }); o.n++; o.mb += b.mb; o.dur = Math.max(o.dur, b.dur); });
  const top = Object.entries(byUrl).sort((a, b) => b[1].mb - a[1].mb).slice(0, 12).map(([k, v]) => [k, v.n, +v.mb.toFixed(1), Math.round(v.dur)]);
  const els = [...document.querySelectorAll('audio,video')].map(x => ({ src: String(x.currentSrc || x.src).split('/').pop(), paused: x.paused, t: +x.currentTime.toFixed(1) }));
  return { page: location.pathname.split('/').pop(), decodedEver: E.bufs.length, alive: alive.length, aliveMB: +alive.reduce((a, b) => a + b.mb, 0).toFixed(1), made: E.made, top, mediaEls: els.slice(0, 8), mediaPlayed: E.media.slice(-8) }; };

(async () => {
  const k = await K.open({ out: OUT, page: process.env.EYES_PAGE === 'alpha' ? 'alpha' : 'demo', side: !!process.env.EYES_SIDE, cpu: +(process.env.EYES_CPU || 4), world: process.env.EYES_WORLD || 'K7QM9X',
    laptop: !!process.env.EYES_LAPTOP, stripped: !!process.env.EYES_STRIPPED });
  await k.ctx.addInitScript({ content: EARS });
  const { page, log, wait, until, city, settle, where, findText, tap, step } = k;
  const C = () => city(); const note = { part: PART, laptop: k.laptop };
  const saveNote = () => fs.writeFileSync(path.join(OUT, 'notes.json'), JSON.stringify(note, null, 1));
  const ears = async (label) => { const o = []; for (const f of page.frames()) { try { const r = await f.evaluate(EARS_READ); if (r && (r.decodedEver || r.mediaPlayed.length || r.mediaEls.length)) o.push(r); } catch (e) {} }
    const all = { at: label, alive: o.reduce((a, r) => a + r.alive, 0), aliveMB: +o.reduce((a, r) => a + r.aliveMB, 0).toFixed(1), pages: o };
    (note.ears = note.ears || []).push(all); saveNote(); log('  THE EARS at', label, '| decoded sounds alive', all.alive, '=', all.aliveMB, 'MB |', o.map(r => r.page + ': ' + r.alive + ' alive ' + r.aliveMB + ' MB, top ' + JSON.stringify(r.top.slice(0, 5)) + ', media ' + JSON.stringify(r.mediaPlayed.slice(-3))).join(' || ')); return all; };
  const sheet = async () => { const s = await settle(); if (!s) return null; return s.f.evaluate(() => { const e = document.getElementById('sheet'); return e && e.classList.contains('on') ? e.innerText.replace(/\s+/g, ' ').slice(0, 900) : null; }).catch(() => null); };
  const closeSheet = async () => { const s = await settle(); if (!s) return; await k.tapIn(s.f, '#close'); await wait(1500); };
  const building = async (key) => { const s = await settle(); if (!s) return null; const q = await s.f.evaluate((key) => { try { return BohemiaSettlement.where(key); } catch (e) { return null; } }, key).catch(() => null);
    return q ? { x: s.b.x + q.x, y: s.b.y + q.y } : null; };
  const leaveBtn = async () => (await findText('button,div,.act', '^LEAVE$')) || (await settle() && await where((await settle()).f, '#leave'));
  const crop = async (name, x, y, w, h) => { const p = path.join(OUT, 'crop_' + name.replace(/[^a-z0-9]+/gi, '_').slice(0, 50) + '.png');
    const vp = page.viewportSize(); x = Math.max(0, Math.round(x)); y = Math.max(0, Math.round(y)); w = Math.min(Math.round(w), vp.width - x); h = Math.min(Math.round(h), vp.height - y);
    if (w < 4 || h < 4) return null; try { await page.screenshot({ path: p, clip: { x, y, width: w, height: h } }); } catch (e) { return null; } return path.basename(p); };
  try {
    const d = await k.door(); note.door = d.times; if (!d.inGame) throw new Error('the door never reached the first town');
    /* EYES_STAFF=cook,scout,..., SEEDED and said so: those followers join his camp by the camp's own hire (BohemiaCamp.hire), the way a
       hall's HIRE does, so the fight brings his camp (rule 515(b)(e): the caravan and the camera on the backline) */
    if (process.env.EYES_STAFF) { const ids = process.env.EYES_STAFF.split(',').filter(Boolean); let done = null;
      for (const f of [page.mainFrame(), C()]) { if (done || !f) continue; done = await f.evaluate((ids) => { if (!window.BohemiaCamp || !BohemiaCamp.hire) return null; ids.forEach(id => BohemiaCamp.hire(id)); return BohemiaCamp.retinue ? BohemiaCamp.retinue() : ids; }, ids).catch(() => null); }
      note.staffSeeded = done; log('  SEEDED his camp:', JSON.stringify(done)); }
    await wait(4000);
    await ears('the first town');
    if (HAS('stars')) {
      /* 12/5e HIS STARS ON A HELD FINGER (CHARACTER 9, rule 499(j)): the hall's sheet, a held finger (700 ms) on each stat row of the first
         man and on his name; what the game's own tip (#bptip, any frame) says */
      await step('a finger on the hall', await building('hall'), async () => !!(await sheet()), 15000, async () => ({ sheet: await sheet() }));
      const s = await settle(); const rows = await s.f.evaluate(() => { const card = [...document.querySelectorAll('#sbody .card, #sbody .hcard, #sbody > div')].find(c => c.querySelector('[data-stat]'));
        const host = card || document; const vis = e => { const r = e.getBoundingClientRect(); return r.width > 2 && r.height > 2; };
        const st = [...host.querySelectorAll('[data-stat]')].filter(vis).slice(0, 8).map((e, i) => { e.setAttribute('data-eyes-stat', String(i)); return { i, stat: e.getAttribute('data-stat'), text: (e.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40) }; });
        const nm = host.querySelector('.hname, .name, b, h3'); if (nm) nm.setAttribute('data-eyes-name', '1');
        return { stats: st, name: nm ? nm.textContent.trim().slice(0, 40) : null }; }).catch(e => ({ err: String(e).slice(0, 120) }));
      const tipNow = async () => { for (const f of page.frames()) { const t = await f.evaluate(() => { const e = document.getElementById('bptip'); if (!e) return null; const r = e.getBoundingClientRect(), st = getComputedStyle(e); return r.width > 4 && st.display !== 'none' && st.visibility !== 'hidden' && +st.opacity > 0.05 ? e.innerText.replace(/\s+/g, ' ').trim().slice(0, 300) : null; }).catch(() => null); if (t) return t; } return null; };
      const hold = async (sel) => { const h = await s.f.$(sel); const bb = h && await h.boundingBox(); if (!bb) return { none: true };
        const P = { x: bb.x + bb.width / 2, y: bb.y + bb.height / 2 };
        if (k.laptop) { await page.mouse.move(P.x, P.y); await page.mouse.down(); await wait(800); const t = await tipNow(); await page.mouse.up(); await wait(600); return { tip: t }; }
        await k.cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: P.x, y: P.y, id: 7 }] }); await wait(800); const t = await tipNow();
        await k.cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await wait(600); return { tip: t }; };
      note.stars = { rows, held: [] };
      for (const r of (rows.stats || [])) { const o = await hold('[data-eyes-stat="' + r.i + '"]'); note.stars.held.push(Object.assign({ stat: r.stat, row: r.text }, o)); log('  HELD', r.stat, '|', r.text, '->', o.tip); }
      const on = await hold('[data-eyes-name="1"]'); note.stars.name = on; log('  HELD his name', rows.name, '->', on.tip); saveNote();
      await step('held fingers on the first man\'s stats', null, null, 0, async () => note.stars);
    }
    if (HAS('kennel')) {
      /* 12/5k THE KENNEL AND THE YARD OPEN (WORLD 26, rows 871 to 873): a finger on the first town's kennel (Anarchists has one), its sheet;
         then SEEDED (the map's own door, loopOpenTown) Caravans, a finger on its yard, its sheet; every shop's place and the town's still */
      const shopAt = async () => { const s = await settle(); return s ? s.f.evaluate(() => { const M = window.__TOWN_MIX_HERE ? JSON.parse(JSON.stringify(window.__TOWN_MIX_HERE)) : null; const at = {};
        ((M && (M.boxes || []).concat(M.boarded || [])) || []).forEach(kk => { try { const q = BohemiaSettlement.where(kk); at[kk] = q ? [Math.round(q.x), Math.round(q.y)] : null; } catch (e) { at[kk] = 'THREW'; } }); return { place: M && M.place, boxes: M && M.boxes, boarded: M && M.boarded, at }; }).catch(e => 'THREW ' + e) : null; };
      note.kennel = { first: await shopAt() };
      await step('the first town: every shop\'s place', null, null, 0, async () => note.kennel.first);
      for (const key of ['dogs', 'hall']) { const b = await building(key); await step('a finger on the ' + key, b, async () => !!(await sheet()), 12000, async () => ({ sheet: await sheet() })); note.kennel[key] = await sheet();
        if (key === 'dogs' && process.env.EYES_BUY) {
          /* EYES_BUY=1: BUY at the kennel, then the crew screen: the dog in the stash tapped once (its words) and again (worn) */
          const bar0 = await page.evaluate(() => { const b = document.querySelector('#bmtb'); return b ? b.innerText.replace(/\s+/g, ' ').trim().slice(0, 80) : null; }).catch(() => null);
          const s0 = await settle(); const buy = s0 && await where(s0.f, '#sbody button, #sbody .act', 'BUY');
          /* a thumb's double tap (the stall's way, rule 249: two taps inside 450 ms) */
          if (buy) { await tap(buy); await wait(220); }
          await step('BUY, a double tap (' + (buy && buy.t) + ')', buy, null, 0, async () => ({ sheet: await sheet(), barBefore: bar0, barAfter: await page.evaluate(() => { const b = document.querySelector('#bmtb'); return b ? b.innerText.replace(/\s+/g, ' ').trim().slice(0, 80) : null; }).catch(() => null),
            bag: await page.evaluate(() => { try { return (JSON.parse(localStorage.getItem('bohemia.bag.v1') || '[]') || []).filter(Boolean).map(x => (x.name || x.id) + (x.slot ? ' [' + x.slot + ']' : '')).slice(0, 12); } catch (e) { return 'THREW'; } }) }));
          note.kennel.bought = (k.steps[k.steps.length - 1] || {}).more;
        }
        await closeSheet(); }
      saveNote();
      if (process.env.EYES_BUY) {
        const crewApp = await where(page.mainFrame(), '#bohphone .app[data-app=crew]') || (await settle() && await where((await settle()).f, '#crew'));
        await step('the crew door tapped', crewApp, async () => !!k.roster(), 20000);
        const rf = await until(async () => { const f = k.roster(); return f && await f.evaluate(() => !!window.BohemiaRosterScreen && BohemiaRosterScreen.state.ready).catch(() => false) ? f : null; }, 30000);
        if (rf) { await wait(1500);
          if ((await rf.evaluate(() => BohemiaRosterScreen.state.view)) !== 'bag') { const fl = (await findText('button', '^(BAG \\d+ ?/ ?\\d+|BAG)$')) || await where(rf, '#viewflip'); await tap(fl); await wait(1500); }
          const dogSlot = await rf.evaluate(() => { const els = [...document.querySelectorAll('[data-item], .slot, .cell')].filter(e => /dog/i.test((e.getAttribute('title') || '') + ' ' + (e.dataset.item || '') + ' ' + (e.getAttribute('aria-label') || '') + ' ' + (e.textContent || '') + ' ' + ((e.querySelector('img') || {}).src || ''))); const e = els.find(x => { const r = x.getBoundingClientRect(); return r.width > 4 && r.height > 4; }); if (!e) return null; e.setAttribute('data-eyes-dog', '1'); return (e.getAttribute('title') || e.dataset.item || e.textContent || '').trim().slice(0, 60); }).catch(() => null);
          const said = async () => rf.evaluate(() => { const e = document.getElementById('said') || document.querySelector('.said, #cmp, .cmp'); return e ? e.innerText.replace(/\s+/g, ' ').trim().slice(0, 300) : null; }).catch(() => null);
          const dh = dogSlot && await rf.$('[data-eyes-dog="1"]'); const db = dh && await dh.boundingBox();
          await step('the dog in the stash tapped once (' + dogSlot + ')', db && { x: db.x + db.width / 2, y: db.y + db.height / 2 }, null, 0, async () => ({ said: await said() }));
          const dh2 = await rf.$('[data-eyes-dog="1"]'); const db2 = dh2 && await dh2.boundingBox();
          await step('the dog tapped again (worn)', db2 && { x: db2.x + db2.width / 2, y: db2.y + db2.height / 2 }, null, 0, async () => ({ said: await said(), man: await rf.evaluate(() => { const m = BohemiaRosterScreen.state.crew[BohemiaRosterScreen.state.sel]; return m ? { name: m.name, gear: m.gear ? JSON.parse(JSON.stringify(m.gear)) : null } : null; }).catch(() => null) }));
          note.kennel.worn = (k.steps[k.steps.length - 1] || {}).more; saveNote();
          const done = (await findText('button,div', '^DONE$')) || await where(rf, '#done'); await step('the crew screen: DONE', done, null, 0); await wait(1500); }
      }
      if (!process.env.EYES_BUY) await step('LEAVE the first town', await leaveBtn(), async () => !(await C().evaluate(() => LOOP.open)), 20000); await wait(2500);
      for (const nm of (process.env.EYES_BUY ? [] : (process.env.EYES_VISIT || 'Caravans').split(','))) {
        await C().evaluate((nm) => { const b = ctBases()[nm]; if (!b) return; try { loopOpenTown({ name: nm, x: b.x | 0, y: b.y | 0, tier: mapTierOf(nm) }); } catch (e) {} }, nm);
        await until(async () => C().evaluate(() => !!(LOOP.frame && LOOP.frame.style.display === 'block' && LOOP.open)).catch(() => false), 30000); await wait(4500);
        const at = await shopAt(); note.kennel[nm] = { at };
        await step('the town of ' + nm + ' (SEEDED): every shop\'s place', null, null, 0, async () => at);
        for (const key of ['train', 'dogs']) { if (!at || !at.at || !(key in at.at)) continue; const b = await building(key); await step(nm + ': a finger on the ' + key, b, async () => !!(await sheet()), 12000, async () => ({ sheet: await sheet() })); note.kennel[nm][key] = await sheet(); await closeSheet(); }
        saveNote();
        await C().evaluate(() => { try { loopClose(); } catch (e) {} }); await until(async () => !(await C().evaluate(() => !!(LOOP.frame && LOOP.frame.style.display === 'block')).catch(() => true)), 20000); await wait(1500);
      }
    }
    if (HAS('raft')) {
      /* 12/5f, 12/5g (WORLD 25, row 874): his first rain (EYES 4's way: BohemiaWeather.nextFlow, the day set), LEAVE, and a finger on
         EVERY raft target the map draws (the raft's own box and its RAFT plate), each: what opened (the raftman's card, or the town) */
      const flow = await C().evaluate(() => { const nf = BohemiaWeather.nextFlow(BOH_ONE_SEED() >>> 0, 1, 0, 60); if (!nf) return null; DAY.day = nf.day; DAY.min = Math.round((nf.t + 0.01) * 1440); daySync(); return { day: nf.day }; }).catch(e => 'THREW ' + e);
      await tap(await leaveBtn()); await wait(4000);
      const hits = await until(async () => C().evaluate(() => { const cv = document.getElementById('cv').getBoundingClientRect(); const h = (BohemiaRainRaft.hits || []).map(x => x.box).filter(Boolean);
        return h.length ? h.map(b => ({ x: cv.left + (b.x + b.w / 2) * cv.width / CVW, y: cv.top + (b.y + b.h / 2) * cv.height / CVH, w: Math.round(b.w * cv.width / CVW), h: Math.round(b.h * cv.height / CVH) })) : null; }).catch(() => null), 30000);
      note.raft = { flow, hits, taps: [] }; const fb = await k.box(C());
      await step('the rain on the map: the raft targets', null, null, 0, async () => ({ hits, drew: await C().evaluate(() => JSON.parse(JSON.stringify(BohemiaRainRaft.drew || null))).catch(() => null) }));
      const readHits = async () => C().evaluate(() => { const cv = document.getElementById('cv').getBoundingClientRect(); return (BohemiaRainRaft.hits || []).map(x => x.box).filter(Boolean).map(b => ({ x: cv.left + (b.x + b.w / 2) * cv.width / CVW, y: cv.top + (b.y + b.h / 2) * cv.height / CVH, w: Math.round(b.w * cv.width / CVW), h: Math.round(b.h * cv.height / CVH) })).sort((p, q) => p.w * p.h - q.w * q.h); }).catch(() => []);
      for (let i = 0; i < (hits || []).length; i++) {
        const now = await readHits(); const h = now[i]; if (!h) break;   /* the smallest first (the plate), read again before each tap */
        const P = { x: fb.x + h.x, y: fb.y + h.y }; await C().evaluate(() => { window.__MAP_TAP = null; }).catch(() => null); await tap(P); await wait(3000);
        const what = await C().evaluate(() => { const rc = document.getElementById('roadcard'); return { card: rc && rc.offsetParent !== null ? rc.innerText.replace(/\s+/g, ' ').slice(0, 300) : null, town: LOOP.open ? LOOP.open.name : null, tap: window.__MAP_TAP ? JSON.parse(JSON.stringify(window.__MAP_TAP)) : null }; }).catch(e => 'THREW ' + e);
        note.raft.taps.push({ i, at: [Math.round(P.x), Math.round(P.y)], box: [h.w, h.h], what }); saveNote();
        await step('a finger on raft target ' + i + ' (' + h.w + ' x ' + h.h + ' px)', null, null, 0, async () => what);
        /* EYES_RIDE=1: the raftman's first trip taken by a finger, the ride watched to its landing (his town, the clock, his batteries) */
        const trip = process.env.EYES_RIDE ? await findText('button,div', '^TO [A-Z]') : null;
        if (trip) { const before = await C().evaluate(() => ({ day: DAY.day, min: DAY.min, at: [city.x, city.y] })).catch(() => null);
          const bar0 = await page.evaluate(() => { const b = document.querySelector('#bmtb, #topbar, .topbar'); return b ? b.innerText.replace(/\s+/g, ' ').trim().slice(0, 100) : null; }).catch(() => null);
          await step('the raftman: ' + trip.t + ' tapped', trip, null, 0);
          const T0 = Date.now(); let landed = null;
          while (Date.now() - T0 < 150000) { await wait(3000); landed = await C().evaluate(() => ({ town: LOOP.open ? LOOP.open.name : null, riding: !!(window.BohemiaRainRaft && BohemiaRainRaft.riding && BohemiaRainRaft.riding()), going: !!(typeof TRAVEL !== 'undefined' && TRAVEL && TRAVEL.i < TRAVEL.path.length), day: DAY.day, min: DAY.min, at: [city.x, city.y], card: (function () { const rc = document.getElementById('roadcard'); return rc && rc.offsetParent !== null ? rc.innerText.replace(/\s+/g, ' ').slice(0, 200) : null; })() })).catch(() => null);
            if (landed && landed.card) { const b = await where(C(), '#roadcard button'); if (b) { log('  a card on the ride:', landed.card); await tap(b); } }
            if (landed && !landed.riding && !landed.going && Date.now() - T0 > 9000) break; }
          note.raft.ride = { trip: trip.t, before, after: landed, secs: Math.round((Date.now() - T0) / 1000), barBefore: bar0, barAfter: await page.evaluate(() => { const b = document.querySelector('#bmtb, #topbar, .topbar'); return b ? b.innerText.replace(/\s+/g, ' ').trim().slice(0, 100) : null; }).catch(() => null) }; saveNote();
          await step('the ride over', null, null, 0, async () => note.raft.ride); break; }
        if (what && what.town) { const lb = await leaveBtn(); if (lb) { await tap(lb); await wait(3500); } }
        else if (what && what.card) { const nb = await findText('button', 'NOT NOW|LATER|NO|CLOSE|WALK ON'); if (nb) { await tap(nb); await wait(2000); } }
      }
    }
    if (HAS('audio')) { await step('the first town, standing 20 s', null, null, 0, async () => ({ ears: await ears('the first town after 20 s') })); }

    if (HAS('fight') && process.env.EYES_HIRE) {
      /* EYES_HIRE=1: the stranger hires the hall's first man on the sheet (EYES 5's way: on K7QM9X a riot shield, row 875) */
      await step('a finger on the hall', await building('hall'), async () => !!(await sheet()), 15000, async () => ({ sheet: await sheet() }));
      const s = await settle(); const hb = s && await s.f.evaluate(() => { const b = [...document.querySelectorAll('#sbody button.act')].filter(x => /Hire/i.test(x.textContent) && x.offsetParent !== null)[0]; if (!b) return null; b.setAttribute('data-eyes-first', '1'); return b.textContent.trim().slice(0, 60); }).catch(() => null);
      const hh = s && await s.f.$('[data-eyes-first="1"]'); const bb = hh && await hh.boundingBox();
      await step('HIRE the first (' + hb + ')', bb ? { x: bb.x + bb.width / 2, y: bb.y + bb.height / 2 } : null, null, 0, async () => ({ sheet: await sheet() }));
      await closeSheet();
    }
    if (HAS('fight')) {
      /* EYES_ROAD=<card id>, SEEDED and said so: a road card's fight handed over off the town's ground (EYES 5's way) */
      if (process.env.EYES_ROAD) {
        await step('LEAVE the town', await leaveBtn(), async () => !(await C().evaluate(() => LOOP.open)), 20000);
        await wait(3000);
        const D = require('./bohemia_drive_the_demo.js');
        await C().evaluate(D.offTheTown).catch(() => null);
        let handed = false; for (let i = 0; i < 40 && !handed; i++) { handed = await C().evaluate((e) => { try { return !!roadContactFight(e); } catch (_e) { return false; } }, { id: process.env.EYES_ROAD, name: process.env.EYES_ROAD.replace(/_/g, ' '), seq: 1 }).catch(() => false); if (!handed) await wait(1000); }
        note.road = { id: process.env.EYES_ROAD, handed };
        const e = await until(async () => findText('button', 'ENGAGE'), 8000); if (e) await tap(e);
      } else {
        await step('a finger on the board', await building('board'), async () => !!(await sheet()), 15000, async () => ({ sheet: await sheet() }));
        const s2 = await settle(); await tap(s2 && await where(s2.f, '#sbody .act.client')); await wait(1500);
        await step('TAKE IT', s2 && await where(s2.f, '#sbody .acts .act', 'take it'), null, 0, async () => ({ sheet: await sheet() }));
        await closeSheet();
        await step('LEAVE the town', await leaveBtn(), async () => !(await C().evaluate(() => LOOP.open)), 20000);
        await wait(3000);
        const jc = await where(page.mainFrame(), '#bohphone .jc'); await step('the job on his phone tapped', jc, null, 0);
      }
      const t0 = Date.now(); let ff = null;
      while (Date.now() - t0 < 200000 && !ff) {
        const st = await C().evaluate(() => { const rc = document.getElementById('roadcard'); return { road: rc && rc.offsetParent !== null ? rc.innerText.replace(/\s+/g, ' ').slice(0, 200) : null, meet: !!(window.MEET && MEET.up), town: LOOP.open ? LOOP.open.name : null,
          going: !!(typeof TRAVEL !== 'undefined' && TRAVEL && TRAVEL.i < TRAVEL.path.length) }; }).catch(() => null);
        if (st && st.road) { const b = await where(C(), '#roadcard button'); log('  a road card:', st.road); if (b) await tap(b); await wait(2500); continue; }
        if (st && st.meet) { const e = await findText('button', 'ENGAGE|FIGHT'); log('  a meet: ENGAGE'); if (e) await tap(e); await wait(3000); }
        const f = await k.fightNow(); if (f && await f.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!FIGHT.S.board && FIGHT.S.units.length > 0).catch(() => false)) { ff = f; break; }
        if (st && !st.going && !st.meet && Date.now() - t0 > 30000) { const j = await where(page.mainFrame(), '#bohphone .jc'); if (j) await tap(j); }
        await wait(1200);
      }
      if (!ff) { log('  no fight came'); note.noFight = true; throw new Error('no fight came'); }
      /* every man's place on the glass (the page's own sx/sy, the way its pointer reads a tile), the camera, the camp */
      const SEEN = async () => { const fb = await k.box(ff); const vp = page.viewportSize();
        const r = await ff.evaluate(() => { const cv = document.getElementById('cv'), R = cv.getBoundingClientRect(), S = FIGHT.S;
          const men = S.units.filter(v => FIGHT.onField(v)).map(v => { let x = null, y = null; try { x = R.left + sx((dx(v) + .5) * UI.tw); y = R.top + sy((dy(v) + .9) * UI.th); } catch (e) {}
            return { id: v.id, name: v.name, side: v.side, staff: !!v.staff, tx: v.x, ty: v.y, x: Math.round(x), y: Math.round(y) }; });
          return { cam: { cx: Math.round(UI.cx), cy: Math.round(UI.cy), zoom: +UI.zoom.toFixed(3), far: +UI.far.toFixed(3), near: +UI.near.toFixed(3) }, cvRect: [Math.round(R.left), Math.round(R.top), Math.round(R.width), Math.round(R.height)], board: [S.w, S.h], men,
            hb: (function () { const b = document.getElementById('bar') || document.querySelector('.bar'); return b ? Math.round(b.getBoundingClientRect().top) : null; })() }; }).catch(e => ({ err: String(e).slice(0, 200) }));
        if (!r || r.err) return r;
        const W = vp.width, H = vp.height, ph = await page.evaluate(() => { const p = document.getElementById('bohphone'); if (!p || getComputedStyle(p).display === 'none') return null; const b = p.getBoundingClientRect(); if (b.width < 4 || b.height < 4) return null; return [Math.round(b.left), Math.round(b.top), Math.round(b.width), Math.round(b.height)]; }).catch(() => null);
        r.men.forEach(m => { m.gx = m.x + fb.x; m.gy = m.y + fb.y; m.onGlass = m.gx >= 0 && m.gx <= W && m.gy >= 0 && m.gy <= H; m.underPhone = !!(ph && m.gx >= ph[0] && m.gx <= ph[0] + ph[2] && m.gy >= ph[1] && m.gy <= ph[1] + ph[3]); });
        const fighters = s => r.men.filter(m => m.side === s && !m.staff), you = fighters('you'), them = fighters('them'), staff = r.men.filter(m => m.staff);
        const xs = a => a.map(m => m.gx), mean = a => a.length ? Math.round(a.reduce((p, q) => p + q, 0) / a.length) : null;
        const themRight = mean(xs(them)) > mean(xs(you));
        r.read = { glass: [W, H], phone: ph, you: you.length, them: them.length, staff: staff.length, youOn: you.filter(m => m.onGlass && !m.underPhone).length, themOn: them.filter(m => m.onGlass && !m.underPhone).length,
          staffOn: staff.filter(m => m.onGlass).length, theirSide: themRight ? 'right' : 'left',
          roomBehindThem: them.length ? (themRight ? W - Math.max(...xs(them)) : Math.min(...xs(them))) : null, roomBehindYou: you.length ? (themRight ? Math.min(...xs(you)) : W - Math.max(...xs(you))) : null,
          staffX: xs(staff), youX: [Math.min(...xs(you)), Math.max(...xs(you))], themX: them.length ? [Math.min(...xs(them)), Math.max(...xs(them))] : null };
        return r; };
      const bell = await SEEN(); note.camAtBell = bell && bell.read; note.staffAtBell = bell && bell.men && bell.men.filter(m => m.staff);
      await step('the fight at the bell (the camera)', null, null, 0, async () => bell && bell.read);
      /* the frame sampler inside the fight: THE KICK on every frame, his staff's tiles */
      await ff.evaluate(() => { if (window.__EYES6F) return; const F = window.__EYES6F = { frames: 0, kickFrames: 0, kickMax: 0, kicks: 0, was: 0, long: 0, runs: [] , staffMoves: {}, staffAt: {} };
        (FIGHT.S.units || []).filter(v => v.staff).forEach(v => { F.staffAt[v.id] = v.x + ',' + v.y; F.staffMoves[v.id] = 0; });
        const f = function () { try { F.frames++; const a = Math.hypot(KICK.x || 0, KICK.y || 0); if (a > 0.01) { F.kickFrames++; F.kickMax = Math.max(F.kickMax, a); if (!F.was) { F.kicks++; F.start = performance.now(); } F.was = 1; }
            else if (F.was) { F.was = 0; F.runs.push(Math.round(performance.now() - F.start)); if (F.runs.length > 400) F.runs.shift(); }
            FIGHT.S.units.forEach(v => { if (!v.staff) return; const at = v.x + ',' + v.y; if (F.staffAt[v.id] !== undefined && F.staffAt[v.id] !== at) { F.staffMoves[v.id]++; F.staffAt[v.id] = at; } }); } catch (e) {}
          if (!FIGHT.S.over) requestAnimationFrame(f); }; requestAnimationFrame(f); }).catch(() => null);
      const go = await findText('button,div', '^FIGHT$'); await step('FIGHT tapped (the lineup)', go, null, 0);
      await wait(2500);
      const myTurn = async (ms) => until(async () => ff.evaluate(() => { try { const u = FIGHT.current(); return u && u.side === 'you' && !u.staff && !UI.auto && !UI.anim.length ? { id: u.id, name: u.name, ap: u.ap, x: u.x, y: u.y, round: FIGHT.S.round } : null; } catch (e) { return null; } }).catch(() => null), ms || 30000);
      const cur = async () => ff.evaluate(() => { try { const u = FIGHT.current(); return u ? { id: u.id, name: u.name, side: u.side, ap: u.ap, x: u.x, y: u.y, round: FIGHT.S.round, say: (document.getElementById('say') || {}).textContent || '' } : null; } catch (e) { return null; } }).catch(() => null);
      const squares = async () => { const fsq = await ff.evaluate(() => [...document.querySelectorAll('button')].filter(b => { const r = b.getBoundingClientRect(), st = getComputedStyle(b); return r.width > 4 && r.height > 4 && st.display !== 'none' && st.visibility !== 'hidden' && +st.opacity > 0.05; }).map(b => ({ t: (b.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 30), title: b.title || null, aria: b.getAttribute('aria-label'), id: b.id || null }))).catch(e => [{ t: 'THREW ' + String(e).slice(0, 80) }]);
        const psq = await page.evaluate(() => { const p = document.getElementById('bohphone'); if (!p || getComputedStyle(p).display === 'none') return []; return [...p.querySelectorAll('button')].filter(b => { const r = b.getBoundingClientRect(), st = getComputedStyle(b); return r.width > 4 && r.height > 4 && st.display !== 'none' && st.visibility !== 'hidden' && +st.opacity > 0.05 && r.bottom > 0 && r.top < innerHeight; }).map(b => ({ t: (b.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 30), title: b.title || null, aria: b.getAttribute('aria-label'), c: b.dataset.c || null })); }).catch(e => [{ t: 'THREW ' + String(e).slice(0, 80) }]);
        return { fight: fsq, phone: psq }; };
      const t1 = await myTurn(40000); note.firstTurn = t1;
      const first = await SEEN(); note.camAtFirstTurn = first && first.read;
      const sq1 = await squares(); note.squaresFirstTurn = sq1;
      /* the camp's people as he sees them at his first turn: each cropped close (12/5l THE COOK AND THE SCAVENGER IN PLAIN CLOTH) */
      if (first && first.men) for (const m of first.men.filter(x => x.staff && x.onGlass)) { const c = await crop('camp ' + m.name, m.gx - 50, m.gy - 110, 100, 130); (note.campCrops = note.campCrops || []).push({ name: m.name, crop: c }); }
      await step('his first turn: the camera and the squares', null, null, 0, async () => ({ who: t1, cam: first && first.read, fightButtons: sq1.fight.map(b => b.t + (b.title ? ' [' + b.title + ']' : '')), phoneButtons: sq1.phone.map(b => (b.t || '') + (b.aria ? ' (' + b.aria + ')' : '')) }));
      const hasEndRound = [...sq1.fight, ...sq1.phone].some(b => /END ?ROUND/i.test(b.t + ' ' + (b.aria || '') + ' ' + (b.title || '')));
      const lab = b => (b.t || '') + ' ' + (b.aria || '') + ' ' + (b.title || '') + ' ' + (b.c || ''); const hasWait = [...sq1.fight, ...sq1.phone].some(b => /\bwait\b/i.test(lab(b))), hasEnd = [...sq1.fight, ...sq1.phone].some(b => /END TURN/i.test(lab(b)));
      note.keysOnGlass = { wait: hasWait, endTurn: hasEnd, endRound: hasEndRound, phone: sq1.phone.map(lab), fight: sq1.fight.map(lab) };
      /* (d) THE LONG CLICK: a tile toward their nearest man, past this turn's AP */
      if (t1) {
        const far = await ff.evaluate(() => { const u = FIGHT.current(), S = FIGHT.S; const foes = S.units.filter(v => v.side === 'them' && FIGHT.onField(v));
          if (!foes.length) return null; foes.sort((a, b) => (Math.abs(a.x - u.x) + Math.abs(a.y - u.y)) - (Math.abs(b.x - u.x) + Math.abs(b.y - u.y))); const t = foes[0];
          const occ = (x, y) => S.units.some(v => FIGHT.onField(v) && v.x === x && v.y === y); const near = FIGHT.reach(u, null, true); const inReach = (x, y) => near.best[near.key(x, y)] !== undefined;
          /* walk the line from him toward the foe; the first free tile past his reach, a tile or two short of the foe */
          const n = Math.max(Math.abs(t.x - u.x), Math.abs(t.y - u.y)); let pick = null;
          for (let i = 1; i < n; i++) { const x = Math.round(u.x + (t.x - u.x) * i / n), y = Math.round(u.y + (t.y - u.y) * i / n); if (x === t.x && y === t.y) break;
            if (!inReach(x, y) && !occ(x, y) && FIGHT.farWalk(u, x, y) && Math.max(Math.abs(t.x - x), Math.abs(t.y - y)) >= 2) { pick = { x, y }; break; } }
          if (!pick) for (let i = 1; i < n; i++) { const x = Math.round(u.x + (t.x - u.x) * i / n), y = Math.round(u.y + (t.y - u.y) * i / n); if (!inReach(x, y) && !occ(x, y)) { pick = { x, y }; break; } }
          if (!pick) return { none: true, foe: [t.x, t.y], me: [u.x, u.y] };
          const cv = document.getElementById('cv'), R = cv.getBoundingClientRect();
          const fw = FIGHT.farWalk(u, pick.x, pick.y);
          return { tile: pick, me: [u.x, u.y], foe: [t.x, t.y], ap: u.ap, px: R.left + sx((pick.x + .5) * UI.tw), py: R.top + sy((pick.y + .5) * UI.th), farWalk: fw ? { n: fw.n, len: fw.path.length, stop: fw.stop, cost: fw.cost } : null }; }).catch(e => ({ err: String(e).slice(0, 200) }));
        note.longClick = { far };
        if (far && far.px != null) {
          const fb = await k.box(ff); const P = { x: fb.x + far.px, y: fb.y + far.py };
          const vp = page.viewportSize(); far.onGlass = P.x > 0 && P.y > 0 && P.x < vp.width && P.y < vp.height;
          const before = await cur();
          await tap(P); await wait(1500); const after1 = await cur();
          await crop('the long click, one tap', P.x - 160, P.y - 160, 320, 320);
          let after2 = null, after3 = null;
          if (after1 && after1.id === before.id && after1.x === before.x && after1.y === before.y) { await tap(P); await wait(4000); after2 = await cur(); }
          await wait(2500); after3 = await cur();
          const moved = after3 && before && (after3.id !== before.id ? 'the turn passed' : (after3.x !== before.x || after3.y !== before.y) ? 'he walked, his turn goes on' : 'he did not move');
          const him = await ff.evaluate((id) => { const v = FIGHT.byId(id); return v ? { x: v.x, y: v.y, ap: v.ap } : null; }, before.id).catch(() => null);
          note.longClick = Object.assign(note.longClick, { before, afterOneTap: after1, afterTwoTaps: after2, after: after3, him, read: moved, turnEnded: !!(after3 && after3.id !== before.id), walked: !!(him && (him.x !== before.x || him.y !== before.y)) });
          await step('THE LONG CLICK: a tile past his AP, tapped (twice)', null, null, 0, async () => note.longClick);
        }
      }
      /* (c) THE KEYS: the laptop's keyboard, the way he lands in the fight (nothing clicked inside it since FIGHT) */
      if (k.laptop) {
        const kn = note.keys = [];
        const press = async (key, label) => { const b = await cur(); const fo = await page.evaluate(() => { const a = document.activeElement; return a ? a.tagName + (a.id ? '#' + a.id : '') : null; }).catch(() => null);
          await page.keyboard.press(key); await wait(1800); const a = await cur(); const row = { key, label, focusBefore: fo, before: b && { who: b.name, side: b.side, round: b.round, ap: b.ap }, after: a && { who: a.name, side: a.side, round: a.round, ap: a.ap, say: a.say.slice(0, 160) },
            moved: !!(a && b && (a.id !== b.id || a.round !== b.round)) }; kn.push(row); log('  KEY', key, label, '| focus', fo, '| before', b && b.name, '-> after', a && a.name, '| said', a && a.say.slice(0, 120)); saveNote(); return row; };
        let t2 = await myTurn(60000);
        if (t2) await press('Space', 'Space, nothing clicked in the fight since FIGHT');
        t2 = await myTurn(60000);
        if (t2) { const me = await ff.evaluate((id) => { const v = FIGHT.byId(id), cv = document.getElementById('cv'), R = cv.getBoundingClientRect(); return { x: R.left + sx((dx(v) + .5) * UI.tw), y: R.top + sy((dy(v) + .5) * UI.th) }; }, t2.id).catch(() => null);
          const fb = await k.box(ff); if (me) { await page.mouse.click(fb.x + me.x, fb.y + me.y); await wait(1200); }
          await press('Space', 'Space, after a click on his own man'); }
        t2 = await myTurn(60000); if (t2) await press('Tab', 'Tab (Battle Brothers: the next man)');
        t2 = await myTurn(60000); if (t2) { await press('KeyR', 'R once (end the round: asks)'); await press('KeyR', 'R again'); }
        t2 = await myTurn(60000); if (t2) await press('KeyF', 'F (end the turn)');
        await step('THE KEYS on the laptop', null, null, 0, async () => kn);
      }
      /* (875) his turns by hand on the phone: the squares, a SHIELD WALL square as the phone shows it */
      note.turns = [];
      for (let i = 0; i < 3; i++) { const who = await myTurn(20000); if (!who) break; const sq = await squares();
        const wall = [...sq.fight, ...sq.phone].filter(b => /shield|wall/i.test(b.t + ' ' + (b.title || '') + ' ' + (b.aria || '')));
        note.turns.push({ who: who.name, fight: sq.fight.map(b => b.t + (b.title ? ' [' + b.title + ']' : '')), phone: sq.phone.map(b => (b.t || '') + (b.aria ? ' (' + b.aria + ')' : '') + (b.title ? ' [' + b.title + ']' : '')), shieldWall: wall }); saveNote();
        /* EYES_LETGO=1 (Paolo's note 5, rule 499(f)): his LET GO square tapped (and again if it asks), the dog on the board or not */
        if (process.env.EYES_LETGO && !note.letGo) { const lg = await findText('button', '^LET GO'); if (lg) {
          const before = await ff.evaluate(() => FIGHT.S.units.filter(v => v.dog).map(v => v.name + '@' + v.x + ',' + v.y)).catch(() => null);
          await tap(lg); await wait(900);
          /* the second tap goes on a lit tile beside him (Battle Brothers: 'any adjacent and unoccupied hex'), never on the square again (that puts it away) */
          const t = await ff.evaluate((id) => { const u = FIGHT.byId(id); let L = []; try { L = FIGHT.skillTargets(u, 'unleash') || []; } catch (e) {} const q = L[0]; if (!q) return null; const cv = document.getElementById('cv'), R = cv.getBoundingClientRect();
            const x = q.x != null ? q.x : q[0], y = q.y != null ? q.y : q[1]; return { tile: [x, y], n: L.length, px: R.left + sx((x + .5) * UI.tw), py: R.top + sy((y + .5) * UI.th), say: (document.getElementById('say') || {}).textContent || '' }; }, who.id).catch(e => ({ err: String(e).slice(0, 120) }));
          if (t && t.px != null) { const fb3 = await k.box(ff); await tap({ x: fb3.x + t.px, y: fb3.y + t.py }); await wait(1800); }
          note.letGoTile = t;
          const after = await ff.evaluate(() => ({ dogs: FIGHT.S.units.filter(v => v.dog).map(v => ({ name: v.name, at: v.x + ',' + v.y, hp: v.hp, side: v.side })), say: (document.getElementById('say') || {}).textContent || '' })).catch(e => 'THREW ' + e);
          note.letGo = { who: who.name, before, after }; saveNote(); await step('LET GO tapped (' + who.name + ')', null, null, 0, async () => note.letGo); } }
        if (note.letGo && note.letGo.who === who.name && !note.letGoEnded) { note.letGoEnded = true; }
        const et = await findText('button,div', '^END TURN$'); if (et) { await tap(et); await wait(2500); } else break; }
      /* the dog let go: what it did over the fight (its blows in the fight's log) */
      /* AUTO to the end */
      const au = await where(page.mainFrame(), '[aria-label=auto]'); const auOn = await page.evaluate(() => { const b = document.querySelector('[aria-label=auto]'); return b ? b.classList.contains('on') : null; }).catch(() => null);
      if (!auOn && au) await tap(au); else if (!au) { const a2 = await ff.$('#bauto'); if (a2) { const bb = await a2.boundingBox(); if (bb) await tap({ x: bb.x + bb.width / 2, y: bb.y + bb.height / 2 }); } }
      const T0 = Date.now(); note.staffTrack = []; let res = null;
      while (Date.now() - T0 < 300000) {
        const st = await ff.evaluate(() => ({ over: !!FIGHT.S.over, result: FIGHT.S.result, round: FIGHT.S.round, staff: FIGHT.S.units.filter(v => v.staff).map(v => ({ id: v.id, name: v.name, x: v.x, y: v.y, hp: v.hp, max: v.hpMax, dead: !!v.dead, down: !!v.down, fled: !!v.fled })) })).catch(() => null);
        if (!st) break; note.staffTrack.push({ s: Math.round((Date.now() - T0) / 1000), round: st.round, staff: st.staff.map(v => v.name + '@' + v.x + ',' + v.y + ' ' + v.hp + '/' + v.max + (v.dead ? ' DEAD' : v.down ? ' DOWN' : v.fled ? ' FLED' : '')) });
        if (st.over) { res = st.result; break; } await wait(1200); }
      note.result = res;
      /* (a) and (b) read from the fight's own books and the ears */
      const books = await ff.evaluate(() => { const F = window.__EYES6F || {}; const S = FIGHT.S;
        const hits = (S.log || []).filter(e => e && (e.t === 'hit' || e.t === 'attack' || e.t === 'shot' || e.t === 'miss' || e.t === 'dmg')).length;
        const onStaff = (S.log || []).filter(e => { if (!e || !e.to) return false; const t = FIGHT.byId(e.to); return t && t.staff && (e.t === 'hit' || e.t === 'attack' || e.t === 'dmg' || e.t === 'miss'); }).map(e => e.t + ' ' + (FIGHT.byId(e.id) || {}).name + ' -> ' + (FIGHT.byId(e.to) || {}).name);
        const sent = (UI.sent || []).map(x => x[0]); const count = {}; sent.forEach(e => { count[e] = (count[e] || 0) + 1; });
        return { frames: F.frames, kicks: F.kicks, kickFrames: F.kickFrames, kickMaxPx: +(F.kickMax || 0).toFixed(1), kickRunsMs: (F.runs || []).slice(0, 30), staffMoves: F.staffMoves, staffAtEnd: F.staffAt, heardAll: UI.heardAll || 0, sentCount: count,
          deaths: (UI.deaths || []).slice(0, 12), logKinds: (function () { const c = {}; (S.log || []).forEach(e => { if (e && e.t) c[e.t] = (c[e.t] || 0) + 1; }); return c; })(), onStaff: onStaff.slice(0, 30),
          weapons: S.units.map(v => (v.side + ' ' + (v.staff ? 'STAFF ' : '') + v.name + ': ' + ((v.weapon && (v.weapon.name || v.weapon.id)) || '-') + ' (' + ((v.weapon && ((v.weapon.of && v.weapon.of.class) || v.weapon.class)) || '-') + ')')) }; }).catch(e => ({ err: String(e).slice(0, 200) }));
      note.books = books;
      if (note.letGo) note.letGo.fight = await ff.evaluate(() => { const S = FIGHT.S, dogs = S.units.filter(v => v.dog); const ids = dogs.map(v => v.id);
        return { dogs: dogs.map(v => ({ name: v.name, hp: v.hp, max: v.hpMax, dead: !!v.dead })), blows: (S.log || []).filter(e => e && ids.indexOf(e.id) >= 0 && (e.t === 'attack' || e.t === 'hit')).length,
          kills: (S.log || []).filter(e => e && e.t === 'dead' && ids.indexOf(e.by) >= 0).length }; }).catch(e => 'THREW ' + e);
      const sfx = await page.evaluate(() => (window.__EYES6 && window.__EYES6.sfx || []).slice(-600)).catch(() => []);
      const played = await page.evaluate(() => (window.__EYES6 && window.__EYES6.played || []).slice(-1200)).catch(() => []);
      /* every blow asked to be heard, by its kind, and the files the shell started within 400 ms of it */
      /* the punches' sheet by name (slices/fight_punch/index.json: every voice's takes [at, dur]) so a slice is heard as what it is */
      let PIDX = {}; try { PIDX = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'slices/fight_punch/index.json'), 'utf8')).voices || {}; } catch (e) {}
      const punchName = (off) => { for (const [nm, v] of Object.entries(PIDX)) for (const t of (v.takes || [])) if (Math.abs(t[0] - off) < 0.03) return nm; return '@' + off; };
      played.forEach(p => { if (/fight_punch\/punch\.mp3$|punch\.mp3$/.test(String(p[1])) && p[3] != null) p[1] = 'punch:' + punchName(p[3]); });
      const blows = sfx.filter(x => /hit|miss|vital|hurt|melee|swing|kill|went_down|shot|grunt|groan|pain/.test(x[1]));
      const byKind = {}; blows.forEach(x => { const f = x[2] || {}; const key = x[1] + (f.blow ? ' ' + f.blow : '') + (f.heavy ? ' heavy' : '') + (f.weapon ? ' ' + f.weapon : '') + (f.striker ? ' ' + f.striker : '');
        const files = played.filter(p => p[0] >= x[0] - 20 && p[0] <= x[0] + 400 && !(p[2] > 20 && !(p[4] > 0 && p[4] < 4))).map(p => String(p[1]).split('/').pop() + (p[3] != null && p[2] > 4 && !/^punch:/.test(String(p[1])) ? '@' + p[3] : '') + (p[1] === 'made' ? ' ' + p[2] + 's' : '')); const o = byKind[key] || (byKind[key] = { n: 0, files: {} }); o.n++; files.forEach(fl => { o.files[fl] = (o.files[fl] || 0) + 1; }); });
      note.weight = { sfxEvents: sfx.length, blowsAsked: blows.length, byKind, grunts: sfx.filter(x => /grunt|groan|pain|moan|ugh/i.test(x[1] + ' ' + JSON.stringify(x[2] || {}))).length,
        criesPlayed: played.filter(p => /^punch:(grunt|groan|beast_)/i.test(String(p[1]))).length,
        punchVoices: (function () { const c = {}; played.filter(p => /^punch:/.test(String(p[1]))).forEach(p => { c[p[1]] = (c[p[1]] || 0) + 1; }); return c; })(),
        filesPlayed: (function () { const c = {}; played.forEach(p => { const f = String(p[1]).split('/').pop(); c[f] = (c[f] || 0) + 1; }); return Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, 40); })() };
      saveNote();
      await step('the fight over (' + res + '): the weight and the camp', null, null, 0, async () => ({ kicks: books.kicks, kickMaxPx: books.kickMaxPx, staffMoves: books.staffMoves, onStaff: books.onStaff, weight: { blows: note.weight.blowsAsked, kinds: Object.keys(byKind).length, grunts: note.weight.grunts } }));
      await ears('after the fight');
      const sp = await until(async () => { const s = k.spoils(); return s && await s.evaluate(() => window.BohemiaAftermath && BohemiaAftermath.state().on).catch(() => false) ? s : null; }, 60000);
      await step('the end screen', null, null, 0, async () => sp ? sp.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').slice(0, 600)) : 'NO END SCREEN');
      /* EYES_AFTER=wipe (12/4zzr THE ROAD BACK, rule 500): a lost fight's LEAVE, then what he wakes to: the town, his men, the phone's jobs */
      if (process.env.EYES_AFTER === 'wipe' && sp && res !== 'won') {
        const lv = (await where(sp, '#leave')) || (await findText('button', '^LEAVE$'));
        await step('LEAVE the lost fight', lv, async () => !(await k.fightNow()), 30000);
        await wait(6000);
        const woke = async () => ({ phone: await page.evaluate(() => { const p = document.getElementById('bohphone'); return p ? p.innerText.replace(/\s+/g, ' ').trim().slice(0, 500) : null; }).catch(() => null),
          map: await C().evaluate(() => { let co = null; try { co = BohemiaPhone.P.company(); } catch (e) {} return { town: LOOP.open ? LOOP.open.name : null, woke: window.__WIPE_WOKE ? JSON.parse(JSON.stringify(window.__WIPE_WOKE)) : null, day: DAY.day, min: DAY.min,
            men: co && co.men ? co.men.map(m => (m.name || m.id) + (m.hp != null ? ' ' + m.hp + '/' + (m.hpMax || m.max || '') : '') + (m.taken ? ' TAKEN' : '') + (m.injuries && m.injuries.length ? ' ' + m.injuries.map(i => i.name || i.id || i).join('+') : '')) : co,
            held: (LOOP.held || []).map(j => j && (j.title || j.kind || j.id)) }; }).catch(e => 'THREW ' + String(e).slice(0, 120)), said: (await k.glass()).said });
        const w1 = await woke(); note.wipe = { at0: w1 }; saveNote();
        await step('where he wakes after the wipe', null, null, 0, async () => w1);
        await wait(8000); const w2 = await woke(); note.wipe.at14 = w2; saveNote();
        await step('14 s later', null, null, 0, async () => w2);
      }
      /* EYES_AFTER=camp (12/5b THE CARAVAN PITCHES THE CAMP): MAKE CAMP from the end screen, the camp's set-up watched 8 s and stilled */
      if (process.env.EYES_AFTER === 'camp' && sp) {
        const mc = (await where(sp, '#camp')) || (await where(sp, 'button', 'MAKE CAMP')) || (await findText('button', 'MAKE CAMP'));
        await step('MAKE CAMP from the end screen (' + (mc && mc.t) + ')', mc, async () => C().evaluate(() => !!(window.BohemiaMapCamp && BohemiaMapCamp.on())).catch(() => false), 20000);
        for (let i = 1; i <= 4; i++) { await wait(2000); await step('the camp pitching, ' + (i * 2) + ' s', null, null, 0, async () => ({ said: (await k.glass()).said, camp: await C().evaluate(() => !!(window.BohemiaMapCamp && BohemiaMapCamp.on())).catch(() => null), meet: await C().evaluate(() => !!(window.MEET && MEET.up)).catch(() => null) })); }
        /* a band that finds him camped: ENGAGE, and at the bell where each of the camp's people stands (12/5b: by his own piece, 'camp:own') */
        const meetUp = await C().evaluate(() => !!(window.MEET && MEET.up)).catch(() => false);
        if (meetUp) { const e = await findText('button', 'ENGAGE'); await step('a band found the camp: ENGAGE', e, null, 0);
          const f2 = await until(async () => { const f = await k.fightNow(); return f && await f.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && FIGHT.S.units.length > 0).catch(() => false) ? f : null; }, 60000);
          if (f2) { await wait(2500);
            const at = await f2.evaluate(() => ({ camp: !!(window.FIGHT_OPTS && FIGHT_OPTS.camp), pieces: window.FIGHT_OPTS && FIGHT_OPTS.camp && Array.isArray(FIGHT_OPTS.camp.pieces) ? FIGHT_OPTS.camp.pieces.filter(p => p && p.follower).map(p => p.follower + '@' + Math.floor(p.u) + ',' + Math.floor(p.v)) : null,
              staff: FIGHT.S.units.filter(v => v.staff).map(v => ({ name: v.name, id: v.staffId, at: v.x + ',' + v.y, slot: v.slot || null })), you: FIGHT.S.units.filter(v => v.side === 'you' && !v.staff).map(v => v.name + '@' + v.x + ',' + v.y) })).catch(e => 'THREW ' + e);
            note.campFight = at; saveNote();
            await step('the fight at camp: the bell (who stands where)', null, null, 0, async () => at); } }
      }
    }
  } catch (e) { log('THE WALK THREW', String(e && e.stack || e).slice(0, 400)); k.trouble.push({ kind: 'TOOL', at: 'the walk', e: String(e).slice(0, 200) }); }
  saveNote();
  const r = await k.finish();
  console.log('DONE steps', r.steps.length, 'errors', r.errs.length, 'trouble', JSON.stringify(r.trouble).slice(0, 600), 'acts', r.acts.length);
})();
