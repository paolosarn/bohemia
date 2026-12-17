/* EXACT ONE 12/17 (VAMILY rule 670(h), ask row 1324; Paolo 12/17 after BUILD 12/17a rebuilt his fault veterans' numbers: 'Why cant their
   stats stay exactly the same??? Moving forward man wtf'). A MAN LET GO COMES BACK WITH EXACTLY THE NUMBERS HE LEFT WITH.
   THE WALK, on the demo from his late save (day 52, 44,000 batteries, nine hired veterans; tools/bohemia_coordinator_late_save_eyes.js's
   seed), every press a finger (the mouse on the laptop):
     1. the crew screen: THE ROAD KNIGHT made a whole man the way a long game makes him (a perk bought, XP, a scar for life, a trait, his
        mood moved, the gear he holds at the post in his hire row, a weapon, armour and a helmet on him); EVERY FIELD of him read
     2. DISMISS, NOTHING on the phone (the stash full or not, by case: full, he walks off in his gear)
     3. N nights pass on the map's own day
     4. a town opened (his own line's town, or another town's: any hall sends for him), the hall, TAKE BACK with a finger
     5. the crew screen opened: EVERY FIELD of him read again; then the crew screen closed and opened again; then the page reloaded
        (his phone's save, nothing else) and the crew screen opened a third time
   Every field: the eight stats, stars, level, XP, perks, points, trait, traits, the wound and the marks for life, his mood, the gear on
   him (by slot), his look, his background, his tally; plus his hire row's numbers (what the fight reads for a man the crew screen has
   not kept yet) and the stash (nothing doubled, nothing lost).
     node tools/bohemia_exact_one_let_go_and_back.js <profile> [nights,hall,stash ...]   e.g. phone_portrait 0,own,room 1,other,full 9,own,full
   module: walk(profile, cases, opts) -> [{ case, before, after, again, reload, row, stash, diffs, ... }] */
'use strict';
const path = require('path'), fs = require('fs'), ROOT = path.dirname(__dirname);
const NAME0 = 'THE ROAD KNIGHT';
const FIND = `function (n) { var S = BohemiaRosterScreen.state; return S.crew.filter(function (x) { return x.name === n || x.was === n || (n === 'THE ROAD KNIGHT' && /^THE ROAD /.test(x.name)); })[0] || null; }`;
const HIRES = [['THE ROAD KNIGHT', 'hedge_knight', 9], ['THE BLADE', 'swordmaster', 8], ['THE GUN FOR HIRE', 'sellsword', 9], ['OLD SARGE', 'retired_soldier', 8], ['WILD ONE', 'wildman', 8], ['THE PIT', 'gladiator', 8], ['THE HUNTER', 'hunter', 8], ['THE BUTCHER', 'butcher', 7], ['THE MASON', 'mason', 7]];
const FIELDS = ['stats', 'stars', 'level', 'xp', 'perks', 'points', 'trait', 'traits', 'hurt', 'mark', 'marks', 'mood', 'gear', 'look', 'bg', 'tally'];

/* every field of one man on the crew screen (the roster frame) */
const READ = `(function (name) {
  var S = BohemiaRosterScreen.state, m = (${FIND})(name); if (!m) return null;
  var id = function (it) { return it ? (it.id || null) : null }, g = {};
  ['main', 'off', 'body', 'head', 'bag1', 'bag2', 'belt'].forEach(function (k) { g[k] = id(m.gear && m.gear[k]); });
  var c = function (v) { return v == null ? null : JSON.parse(JSON.stringify(v)); };
  return { stats: c(m.stats), stars: c(m.stars || {}), level: m.level, xp: m.xp, perks: (m.perks || []).slice(), points: m.points | 0, trait: m.trait || null,
    traits: c(m.traits || null), hurt: c(m.hurt || null), mark: c(m.mark || null), marks: c(m.marks || null), gear: g, look: m.look || null, bg: m.bgId || null,
    tally: c(m.tally || null), mood: window.BohemiaMood ? BohemiaMood.of(m.name, false) : null };
})`;

const OTHERS = `(function (skip) { var o = {}; BohemiaRosterScreen.state.crew.forEach(function (m) { if (m.name === skip) return; o[m.name] = JSON.parse(JSON.stringify({ stars: m.stars || {}, stats: m.stats || {}, level: m.level, xp: m.xp, perks: m.perks || [], points: m.points | 0 })); }); return o; })`;
function same(a, b) { return JSON.stringify(a) === JSON.stringify(b); }
function diffs(a, b) { if (!a || !b) return ['(missing: ' + (!a ? 'before' : 'after') + ')']; const out = [];
  FIELDS.forEach(k => { if (k === 'stats' || k === 'stars' || k === 'gear') { const ks = Array.from(new Set(Object.keys(a[k] || {}).concat(Object.keys(b[k] || {}))));
      ks.forEach(s => { if (!same((a[k] || {})[s], (b[k] || {})[s])) out.push(k + '.' + s + ' ' + JSON.stringify((a[k] || {})[s]) + ' -> ' + JSON.stringify((b[k] || {})[s])); }); }
    else if (!same(a[k], b[k])) out.push(k + ' ' + JSON.stringify(a[k]).slice(0, 80) + ' -> ' + JSON.stringify(b[k]).slice(0, 80)); });
  return out; }

async function walk(profile, cases, opts) {
  opts = opts || {};
  const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const { openCrew } = require(path.join(ROOT, 'tools/bohemia_open_the_crew.js'));
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const mouse = profile === 'widescreen' || profile === 'laptop', out = [];
  for (const cs of cases) {
    const r = { profile, case: cs, errs: [] }; out.push(r); let NAME = NAME0;
    let d;
    try { d = await drive.open({ profile, fog: false, engage: false, arm }); } catch (e) { r.err = 'the demo did not open: ' + String(e).slice(0, 160); continue; }
    let fr = d.fr; const page = d.page;
    page.on('pageerror', e => r.errs.push(String(e).slice(0, 200)));
    const tapAt = async (x, y) => { if (mouse) return page.mouse.click(x, y); try { await page.touchscreen.tap(x, y); } catch (e) { await page.mouse.click(x, y); } };
    const crewFrame = async (want) => { let rf = null; for (let i = 0; i < 160 && !rf; i++) { for (const f of page.frames().filter(f => /ROSTER_SCREEN/.test(f.url()))) { const okk = await f.evaluate('!!(window.BohemiaRosterScreen && BohemiaRosterScreen.state.ready && BohemiaRosterScreen.state.crew.length > 8 && (' + (want ? '(' + FIND + ')(' + JSON.stringify(want) + ')' : 'true') + '))').catch(() => false); if (okk) { rf = f; break; } } if (!rf) await page.waitForTimeout(250); } return rf; };
    const openIt = async (want) => { const who = await openCrew(page, fr, { mouse }); if (!who) await fr.evaluate(() => { if (window.BohemiaCrewDoor && !BohemiaCrewDoor.isOpen()) BohemiaCrewDoor.open(); }); const rf = await crewFrame(want); if (rf) await page.waitForTimeout(1200); return rf; };
    const closeIt = async () => { await page.evaluate(() => { const b = document.querySelector('#bohphone .crewp .cdone'); if (b) b.click(); }); await page.waitForTimeout(1400); await fr.evaluate(() => { try { if (window.BohemiaCrewDoor && BohemiaCrewDoor.isOpen && BohemiaCrewDoor.isOpen()) BohemiaCrewDoor.close && BohemiaCrewDoor.close(); } catch (e) {} }); await page.waitForTimeout(600); };
    const store = (k) => fr.evaluate((k) => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }, k);
    try {
      if (opts.plant) await page.evaluate((p) => { (Array.isArray(p) ? p : [p]).forEach(x => { window['__PLANT_' + x] = true; }); }, opts.plant);
      await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 180000 });
      const A = await fr.evaluate(() => { const t = startTownPick(); return t && t.name; });
      await fr.evaluate(([H]) => {
        const hired = H.map(h => ({ name: h[0], background: h[1], level: h[2] }));
        localStorage.setItem('bohemia.hired.v1', '[]'); hired.forEach((h, i) => { h.hid = 'hlate' + i; try { const lk = window.BohemiaRoster && BohemiaRoster.freshLook ? BohemiaRoster.freshLook('late:' + i) : null; if (lk) h.look = lk; } catch (e) {} localStorage.setItem('bohemia.hired.v1', JSON.stringify(hired.slice(0, i + 1))); });   /* a post's hire: his own face and hire id (a hire with neither is lent a crew man's face by his place and renamed every open: engine/bohemia_hire_lock.js) */
        hired[0].gear = { main: 'dagger', off: null, body: null, head: null }; hired[0].trait = { id: 'iron_jaw', name: 'Iron Jaw', says: 'Takes a punch.', line: '' };   /* a post's hire walks in holding what he held there (RUN TWO, his hire row) */
        localStorage.setItem('bohemia.hired.v1', JSON.stringify(hired));
        try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
        DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
        loopSettleBats(44000, 'late save');
        const mo = JSON.parse(localStorage.getItem('bohemia.mood.v1') || '{}') || {}; mo.men = mo.men || {}; mo.men['THE ROAD KNIGHT'] = { m: 73, why: [{ d: 8, what: 'won a fight', day: 51 }] }; localStorage.setItem('bohemia.mood.v1', JSON.stringify(mo));
      }, [HIRES]);
      if (opts.seed) await fr.evaluate(opts.seed);
      await page.waitForTimeout(2500);
      /* 1. the crew screen: a whole man, every field read */
      let rf = await openIt(NAME); if (!rf) throw new Error('no crew screen');
      await rf.evaluate((full) => {
        const S = BohemiaRosterScreen.state, C = BohemiaRoster, m = S.crew.find(x => x.name === 'THE ROAD KNIGHT' || /^THE ROAD /.test(x.name));
        m.perks = (m.perks || []).concat(['dodge']).filter((p, i, a) => a.indexOf(p) === i); m.points = Math.max(0, (m.points | 0) - 1); m.xp = (m.xp | 0) + 333;
        m.marks = [{ id: 'broken_knee', name: 'Broken Knee' }]; m.mark = { id: 'broken_knee', name: 'Broken Knee' };
        const ar = C.data.armor || {}, rw = (x) => Array.isArray(x) ? x : ((x && (x.rows || x.value)) || []), b0 = rw(ar.body)[6], h0 = rw(ar.head)[6];
        m.gear.main = C.itemOf('weapon', 'rondel_dagger') || m.gear.main; if (b0) m.gear.body = C.itemOf('body', b0.id); if (h0) m.gear.head = C.itemOf('head', h0.id);
        m.tally = m.tally || { fights: 12, kills: 9 };
        if (full) { const BAG = window.BAG_SLOTS || 99; while (S.bag.length < BAG) S.bag.push(C.itemOf('weapon', 'knife')); }   /* the stash full: he walks off in his gear */
        BohemiaRosterScreen.choose(S.crew.indexOf(m)); try { localStorage.setItem('bohemia.bag.v1', JSON.stringify(S.bag)); } catch (e) {}
      }, cs.stash === 'full');
      await rf.evaluate(() => { try { BohemiaRosterScreen.keep ? BohemiaRosterScreen.keep() : null; } catch (e) {} });
      await closeIt();
      rf = await openIt(NAME);
      if (!rf) { r.dbg = await fr.evaluate(() => ({ open: window.BohemiaCrewDoor && BohemiaCrewDoor.isOpen && BohemiaCrewDoor.isOpen() })); r.dbg.frames = page.frames().map(f => f.url().split('/').pop().slice(0, 40)); r.dbg.crew = await Promise.all(page.frames().filter(f => /ROSTER/.test(f.url())).map(f => f.evaluate(() => window.BohemiaRosterScreen ? { ready: BohemiaRosterScreen.state.ready, n: BohemiaRosterScreen.state.crew.length, names: BohemiaRosterScreen.state.crew.map(m => m.name).slice(0, 14) } : null).catch(e => String(e)))); throw new Error('reopen failed ' + JSON.stringify(r.dbg)); }
      NAME = await rf.evaluate('(' + FIND + ')(' + JSON.stringify(NAME0) + ').name'); r.name = NAME;
      await rf.evaluate((n) => { const mo = JSON.parse(localStorage.getItem('bohemia.mood.v1') || '{}') || {}; mo.men = mo.men || {}; mo.men[String(n).toUpperCase()] = { m: 73, why: [{ d: 8, what: 'won a fight', day: 51 }] }; localStorage.setItem('bohemia.mood.v1', JSON.stringify(mo)); }, NAME);
      r.before = await rf.evaluate(READ + '(' + JSON.stringify(NAME) + ')');
      r.othersBefore = await rf.evaluate(OTHERS + '(' + JSON.stringify(NAME) + ')');
      r.bagBefore = await rf.evaluate(() => BohemiaRosterScreen.state.bag.map(x => x && x.id));
      /* 2. DISMISS, NOTHING, a finger on his row and the phone's keys */
      const fb = await (await rf.frameElement()).boundingBox();
      const rowAt = (i) => rf.evaluate((i) => { const e = document.querySelector('[data-man="' + i + '"]'); if (!e) return null; e.scrollIntoView({ block: 'nearest' }); const q = e.getBoundingClientRect(); return { x: q.x + q.width / 2, y: q.y + q.height / 2 }; }, i);
      const press = async (t) => { const b = await page.evaluate((t) => { const e = [...document.querySelectorAll('#bohphone .crewp .ctabs button')].find(x => x.textContent.trim() === t && x.getBoundingClientRect().width > 0); if (!e) return null; const q = e.getBoundingClientRect(); return { x: q.x + q.width / 2, y: q.y + q.height / 2 }; }, t); if (!b) return false; await tapAt(b.x, b.y); await page.waitForTimeout(900); return true; };
      const i = await rf.evaluate((n) => BohemiaRosterScreen.state.crew.findIndex(m => m.name === n), NAME);
      const c = await rowAt(i); if (c) { await tapAt(fb.x + c.x, fb.y + c.y); await page.waitForTimeout(800); }
      r.pressed = [await press('DISMISS'), await press('NOTHING')];
      r.said = await rf.evaluate(() => (document.getElementById('said') || {}).textContent || '');
      r.letGoRow = ((await store('bohemia.walked.v1')) || []).find(w => w && w.name === NAME) || null;
      r.bagLeft = await rf.evaluate(() => BohemiaRosterScreen.state.bag.map(x => x && x.id));
      await closeIt();
      /* 3. N nights */
      await fr.evaluate((n) => { DAY.day = 52 + n; }, cs.nights | 0);
      /* 4. a town (his line's, or another's), the hall, TAKE BACK with a finger */
      const cands = await fr.evaluate((A) => { const bs = ctBases() || {}; return Object.keys(bs).filter(n => !homeIsMine(n) && loopIsSettlement({ name: n, x: bs[n].x, y: bs[n].y })).map(n => ({ name: n, x: bs[n].x | 0, y: bs[n].y | 0, tier: (function () { try { return mapTierOf(n) || 'camp'; } catch (e) { return 'camp'; } })(), d: Math.hypot((bs[n].x | 0) - city.x, (bs[n].y | 0) - city.y) })).sort((a, b) => a.d - b.d); }, A);
      const want = cs.hall === 'own' ? cands.filter(t => t.name === A) : cands.filter(t => t.name !== A);
      let tf = null;
      for (const t of want.slice(0, 5)) {
        await fr.evaluate((t) => { try { loopClose(); } catch (e) {} loopOpenTown({ name: t.name, x: t.x, y: t.y, tier: t.tier, blocks: 0 }); }, t);
        let f0 = null; for (let k = 0; k < 160 && !f0; k++) { for (const f of page.frames().filter(f => /SETTLEMENT_SCREEN/.test(f.url()))) { const okk = await f.evaluate((n) => !!(window.__SHELTER && window.BohemiaSettlement && BohemiaSettlement._cam && BohemiaSettlement._cam().place === n), t.name).catch(() => false); if (okk) { f0 = f; break; } } if (!f0) await page.waitForTimeout(250); }
        if (!f0) continue; await page.waitForTimeout(2500);
        if (await f0.evaluate(() => !!(window.__SHELTER.town && window.__SHELTER.town())).catch(() => false)) { tf = f0; r.town = t.name; break; }
      }
      r.lineTown = A;
      if (!tf) throw new Error('no town with a hall (' + cs.hall + ')');
      let mfb = { x: 0, y: 0 }; try { mfb = await (await fr.frameElement()).boundingBox() || mfb; } catch (e) {}
      const answer = async (tries) => { let n = 0; for (let k = 0; k < tries; k++) { const q = await fr.evaluate(() => { const cc = document.querySelector('.rc'); if (!cc || !(cc.getBoundingClientRect().width > 0)) return null;
          const bs = [...cc.querySelectorAll('.rcb button')].filter(b => b.getBoundingClientRect().width > 0 && !b.disabled); const b = bs.find(x => /somebody else|not now|walk on|leave it/i.test(x.textContent)) || bs[bs.length - 1]; if (!b) return null;
          const q = b.getBoundingClientRect(); return { x: q.x + q.width / 2, y: q.y + q.height / 2 }; }).catch(() => null);
        if (q) { await page.waitForTimeout(700); await tapAt(mfb.x + q.x, mfb.y + q.y); n++; await page.waitForTimeout(1200); continue; } if (n) return true; await page.waitForTimeout(500); } return n > 0; };
      await answer(20); await page.waitForTimeout(600);
      await tf.evaluate(() => window.__SHELTER.hall()); await page.waitForTimeout(1500); await answer(3);
      r.card = await tf.evaluate((n) => { const e = document.querySelector('#sbody .shelf[data-name="' + n + '"]'); return e ? e.innerText.replace(/\s+/g, ' ') : null; }, NAME);
      if (opts.shots) { const shot = path.join(opts.shots, profile + '_hall_' + cs.nights + '_' + cs.hall + '.jpg'); await tf.evaluate((n) => { const e = document.querySelector('#sbody .shelf[data-name="' + n + '"]'); if (e) e.scrollIntoView({ block: 'center' }); }, NAME); await page.waitForTimeout(500); await page.screenshot({ path: shot, type: 'jpeg', quality: 82 }); r.hallShot = path.relative(ROOT, shot); }
      const tfb = await (await tf.frameElement()).boundingBox(), sel = '#sbody .shelf[data-name="' + NAME + '"] button.act';
      const at = () => tf.evaluate((s) => { const e = document.querySelector(s); if (!e) return null; e.scrollIntoView({ block: 'center' }); const q = e.getBoundingClientRect(); return { x: q.x + q.width / 2, y: q.y + q.height / 2, dis: !!e.disabled }; }, sel);
      r.bats0 = await tf.evaluate(() => window.__SHELTER.bats());
      let k1 = await at(); await page.waitForTimeout(300); k1 = await at();
      if (k1 && !k1.dis) { await tapAt(tfb.x + k1.x, tfb.y + k1.y); await page.waitForTimeout(1300); }
      if (!(await tf.evaluate(() => !!window.__SHELTER_BACK).catch(() => false))) { await answer(4); k1 = await at(); r.retap = true; if (k1 && !k1.dis) { await tapAt(tfb.x + k1.x, tfb.y + k1.y); await page.waitForTimeout(1300); } }   /* a quest's person walked up over the hall: answered, the key pressed again */
      r.k1 = k1;
      r.bats1 = await tf.evaluate(() => window.__SHELTER.bats());
      r.keeper = await tf.evaluate(() => ((document.querySelector('#sbody') || {}).innerText || '').replace(/\s+/g, ' ').slice(0, 200));
      r.row = ((await store('bohemia.hired.v1')) || []).find(h => h && h.name === NAME) || null;
      r.ledger = await fr.evaluate((n) => { try { return (purseGet().entries || []).filter(e => e.reason === 'shelter:' + n).map(e => ({ amount: e.amount, day: e.day })); } catch (e) { return 'n/a'; } }, NAME);
      await tf.evaluate(() => { try { const cc = document.querySelector('#sheet.on .close, #sheet.on [data-close]'); if (cc) cc.click(); } catch (e) {} }); await page.waitForTimeout(600);
      await fr.evaluate(() => { try { loopClose(); } catch (e) {} }); await page.waitForTimeout(1500);   /* he walks out of the town to the map */
      if (opts.beforeCrew) r.beforeCrew = await opts.beforeCrew(d, r);
      /* 5. the crew screen, again, and after a reload */
      rf = await openIt(NAME); r.after = rf ? await rf.evaluate(READ + '(' + JSON.stringify(NAME) + ')') : null;
      if (!r.after) r.dbgTop = await page.evaluate(() => ({ crewp: !!document.querySelector('#bohphone .crewp'), phone: (document.querySelector('#bohphone') || {}).className || null, frames: [...document.querySelectorAll('iframe')].map(f => (f.src || '').split('/').pop().slice(0, 30) + ':' + getComputedStyle(f).display), apps: [...document.querySelectorAll('#bohphone .app')].map(a => a.dataset.app + ':' + (a.getBoundingClientRect().width > 0)) })).catch(e => String(e));
      if (!r.after) r.dbgAfter = await Promise.all(page.frames().filter(f => /ROSTER/.test(f.url())).map(f => f.evaluate(() => window.BohemiaRosterScreen ? { ready: BohemiaRosterScreen.state.ready, n: BohemiaRosterScreen.state.crew.length, names: BohemiaRosterScreen.state.crew.map(m => m.name + (m.was ? '<' + m.was : '')) } : null).catch(e => String(e))));
      r.othersAfter = rf ? await rf.evaluate(OTHERS + '(' + JSON.stringify(NAME) + ')') : null;
      r.bagAfter = rf ? await rf.evaluate(() => BohemiaRosterScreen.state.bag.map(x => x && x.id)) : null;
      if (opts.shots && rf) { await rf.evaluate((n) => { const S = BohemiaRosterScreen.state; S.view = 'man'; BohemiaRosterScreen.choose(S.crew.findIndex(m => m.name === n)); }, NAME); await page.waitForTimeout(900); const shot = path.join(opts.shots, profile + '_crew_' + cs.nights + '_' + cs.hall + '.jpg'); await page.screenshot({ path: shot, type: 'jpeg', quality: 82 }); r.crewShot = path.relative(ROOT, shot); }
      await closeIt();
      rf = await openIt(NAME); r.again = rf ? await rf.evaluate(READ + '(' + JSON.stringify(NAME) + ')') : null;
      await closeIt();
      if (!opts.noReload) {
        r.saved = await fr.evaluate(() => { try { if (typeof saveNow === 'function') { saveNow('exact'); return true; } } catch (e) {} return false; });
        await page.waitForTimeout(1500);
        const e2 = await drive.open({ again: d, profile, fog: false, engage: false });
        e2.page.on('pageerror', e => r.errs.push(String(e).slice(0, 200)));
        await e2.fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaCrewDoor, null, { timeout: 180000 }).catch(() => null);
        await e2.page.waitForTimeout(2500);
        const fr0 = fr; fr = e2.fr; const page0 = page;
        const who = await openCrew(e2.page, e2.fr, { mouse }); if (!who) await e2.fr.evaluate(() => { if (window.BohemiaCrewDoor && !BohemiaCrewDoor.isOpen()) BohemiaCrewDoor.open(); });
        let rf3 = null; for (let i = 0; i < 160 && !rf3; i++) { for (const f of e2.page.frames().filter(f => /ROSTER_SCREEN/.test(f.url()))) { const okk = await f.evaluate('!!(window.BohemiaRosterScreen && BohemiaRosterScreen.state.ready && BohemiaRosterScreen.state.crew.length > 8 && (' + FIND + ')(' + JSON.stringify(NAME) + '))').catch(() => false); if (okk) { rf3 = f; break; } } if (!rf3) await e2.page.waitForTimeout(250); }
        if (rf3) await e2.page.waitForTimeout(1200);
        r.reload = rf3 ? await rf3.evaluate(READ + '(' + JSON.stringify(NAME) + ')') : null;
        r.reloadVia = e2.title && e2.title.via || null;
        try { await e2.close(); } catch (e) {}
        fr = fr0; void page0;
      }
      r.others = []; Object.keys(r.othersBefore || {}).forEach(n => { const a = r.othersBefore[n], b = (r.othersAfter || {})[n]; if (!b) { r.others.push(n + ' missing'); return; } ['stars', 'stats', 'level', 'xp', 'perks', 'points'].forEach(k => { if (!same(a[k], b[k])) r.others.push(n + ' ' + k + ' ' + JSON.stringify(a[k]) + ' -> ' + JSON.stringify(b[k])); }); });
      r.diffs = { after: diffs(r.before, r.after), again: diffs(r.after, r.again), reload: r.reload === undefined ? [] : diffs(r.after, r.reload) };
    } catch (e) { r.err = String(e.stack || e).slice(0, 400); }
    try { await d.close(); } catch (e) {}
  }
  return out;
}

module.exports = { walk, diffs, FIELDS, NAME0, READ, FIND };

if (require.main === module) {
  (async () => {
    const profile = process.argv[2] || 'phone_portrait';
    const cases = (process.argv.slice(3).length ? process.argv.slice(3) : ['0,own,room', '1,other,full', '9,own,full']).map(s => { const [n, h, st] = s.split(','); return { nights: +n, hall: h || 'own', stash: st || 'room' }; });
    const outDir = process.env.EXACT_SHOTS || null; if (outDir) fs.mkdirSync(outDir, { recursive: true });
    const res = await walk(profile, cases, { shots: outDir });
    res.forEach(r => { console.log('\n== ' + r.profile + ' ' + JSON.stringify(r.case) + (r.err ? '  ERR ' + r.err : ''));
      console.log('town', r.town, 'line', r.lineTown, 'card', r.card, 'paid', (r.bats0 | 0) - (r.bats1 | 0), 'ledger', JSON.stringify(r.ledger));
      console.log('before', JSON.stringify(r.before)); console.log('after ', JSON.stringify(r.after));
      console.log('row   ', JSON.stringify(r.row && { stats: r.row.stats, level: r.row.level, perks: r.row.perks, gear: r.row.gear, stars: r.row.stars, trait: r.row.trait }));
      console.log('bag   ', JSON.stringify({ before: (r.bagBefore || []).length, left: (r.bagLeft || []).length, after: (r.bagAfter || []).length }));
      console.log('diffs ', JSON.stringify(r.diffs)); console.log('others', JSON.stringify(r.others)); console.log('said', r.said, '| keeper', r.keeper); if (r.dbgAfter) console.log('dbgAfter', JSON.stringify(r.dbgAfter)); if (r.dbgTop) console.log('dbgTop', JSON.stringify(r.dbgTop)); console.log('reload', JSON.stringify(r.reload), r.reloadVia); console.log('errs', JSON.stringify(r.errs.slice(0, 3))); });
  })();
}
