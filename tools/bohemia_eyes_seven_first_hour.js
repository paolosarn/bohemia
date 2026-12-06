#!/usr/bin/env node
/* ============================================================================
   EYES 7: HIS FIRST HOUR, AS A STRANGER, AFTER EVERY BUILD (12/6/26; the coordinator: 'Play his first hour as a stranger, on a slowed
   phone and on a cheap laptop, after every build': the character maker (rule 518), the crew screen with a level waiting, a full stash
   and a dog (519), the swap (520(a)), the ammo at zero (521), the meat and the butcher (522), the followers per fight and job (523:
   measure the first hour before and after), an implant at a clinic (524), the sausage maker (525), the leaders' news on the feed (527),
   the sell number red and green (528)).
   The kit opens the demo (EYES_PAGE=alpha the alpha) on the phone at 4x (EYES_LAPTOP=1 EYES_STRIPPED=1 the cheap laptop), valley K7QM9X.
   Every move is a real touch (or click) where the glass draws it, except where a line says SEEDED.
   EYES_PART (chain with commas):
     chair   (518) THE DOOR'S CHAIR, read before its GO: its rows and tiles, then four single taps down the first row of parts (the cut)
             and one double tap: after each, the mirror's facts (what the man in the mirror is) and how many of them changed.
     town    the first town: (524) a finger on the CLINIC, its sheet (an implant, an eye, a knee, an arm?); (528) a finger on the STALL, a
             trade good MADE HERE bought with a double tap, then its SELL box read (the number, its colour, what he paid);
             (519) the KENNEL's dog bought with a double tap (what the buy says: who has it); the CREW door with a level waiting
             (SEEDED: the crew screen's own levelUp on the second man) and the stash filled to the brim (SEEDED: its own items again,
             said so), the flip BAG / LEVEL UP three times each way, the dog's slot word, every page error; (527) the feed's posts.
     job     the board's first job, TAKE IT, the road, the fight: (523) his FOLLOWERS (renown) before the job, after the fight, after
             the pay; (521) SEEDED, the company's rounds set to 0 before the fight (bohemia.supplies.v1 rounds), then every shot of
             ours the fight's log fires; (520(a)) the squares at his first turn (a SWAP square? its words on the phone); AUTO to the
             end; (522) the end screen's words (BUTCHER? MEAT?), the map's kill tapped (BohemiaCarcass hits), FOOD and the stash before
             and after.
   node tools/bohemia_eyes_seven_first_hour.js <outdir>
   ========================================================================== */
'use strict';
const K = require('./bohemia_eyes_stranger_kit.js');
const fs = require('fs'), path = require('path');
const OUT = process.argv[2] || '/tmp/eyes_seven_hour';
const PART = process.env.EYES_PART || 'chair,town,job';
const HAS = (p) => PART.split(',').indexOf(p) >= 0;
const FEED_RE = /\b(leader|boss|met|meet|meeting|deal|trade[sd]?|feud|married|marry|wedding|betray|envoy|truce|war|threat|owes|debt|hostage|feast)\b/i;

(async () => {
  const k = await K.open({ out: OUT, page: process.env.EYES_PAGE === 'alpha' ? 'alpha' : 'demo', side: !!process.env.EYES_SIDE, cpu: +(process.env.EYES_CPU || 4), world: process.env.EYES_WORLD || 'K7QM9X',
    laptop: !!process.env.EYES_LAPTOP, stripped: !!process.env.EYES_STRIPPED });
  const { page, log, wait, until, city, settle, where, findText, tap, step } = k;
  const C = () => city(); const note = { part: PART, laptop: k.laptop, feed: [] };
  const saveNote = () => fs.writeFileSync(path.join(OUT, 'notes.json'), JSON.stringify(note, null, 1));
  const sheet = async () => { const s = await settle(); if (!s) return null; return s.f.evaluate(() => { const e = document.getElementById('sheet'); return e && e.classList.contains('on') ? e.innerText.replace(/\s+/g, ' ').slice(0, 1400) : null; }).catch(() => null); };
  const closeSheet = async () => { const s = await settle(); if (!s) return; await k.tapIn(s.f, '#close'); await wait(1500); };
  const building = async (key) => { const s = await settle(); if (!s) return null; const q = await s.f.evaluate((key) => { try { return BohemiaSettlement.where(key); } catch (e) { return null; } }, key).catch(() => null);
    return q ? { x: s.b.x + q.x, y: s.b.y + q.y } : null; };
  const leaveBtn = async () => (await findText('button,div,.act', '^LEAVE$')) || (await settle() && await where((await settle()).f, '#leave'));
  const store = async (key) => page.evaluate((key) => { try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { return 'THREW'; } }, key).catch(() => null);
  const bar = async () => page.evaluate(() => { const b = document.querySelector('#bmtb, #topbar, .topbar'); return b ? b.innerText.replace(/\s+/g, ' ').trim().slice(0, 140) : null; }).catch(() => null);
  const renown = async () => { const r = await store('bohemia.renown.v1'); return r && typeof r === 'object' ? { score: r.score, last: (r.log || []).slice(-4) } : r; };
  /* the phone's feed, every line that starts with a handle, kept as they come */
  const feed = async (at) => { const t = await page.evaluate(() => { const p = document.getElementById('bohphone'); if (!p) return []; const L = (p.innerText || '').split('\n').map(s => s.trim()).filter(Boolean); const o = [];
      L.forEach((s, i) => { if (/^@\w/.test(s)) o.push(s + ' ' + (L[i + 1] || '') + ' ' + (L[i + 2] && !/^@/.test(L[i + 2]) ? L[i + 2] : '')); }); return o; }).catch(() => []);
    t.forEach(s => { if (!note.feed.some(f => f.post === s)) note.feed.push({ at, post: s.slice(0, 220), leaderish: FEED_RE.test(s) }); }); };
  try {
    /* (518) THE CHAIR, read before its GO */
    const chairHook = { beforeGo: async () => {
      if (!HAS('chair') || note.chair) return;
      const on = await page.evaluate(() => { const w = document.getElementById('mainmaker'); if (!w) return null; const r = w.getBoundingClientRect(); return r.width > 4 && r.height > 4 && getComputedStyle(w).display !== 'none'; }).catch(() => null);
      if (!on) return;
      await wait(2500);
      const READ = () => { const w = document.getElementById('mainmaker'); const rows = [...w.querySelectorAll('.row')].map(r => ({ word: (r.querySelector('b') || {}).textContent || '', id: (r.querySelector('.tile') || { dataset: {} }).dataset.row || null,
          tiles: r.querySelectorAll('.tile').length, dim: r.querySelectorAll('.tile.dim, .tile[disabled]').length, lit: [...r.querySelectorAll('.tile')].filter(t => /lit|on|taken|sel/.test(t.className)).map(t => t.dataset.v + ':' + t.className.replace('tile', '').trim()) }));
        const facts = (w.querySelector('.facts') || {}).innerText || '';
        return { rows, facts: facts.replace(/\s+/g, ' ').trim().slice(0, 400), factLines: facts.split('\n').map(s => s.trim()).filter(Boolean), said: ((w.querySelector('.who') || {}).innerText || '').replace(/\s+/g, ' ').slice(0, 200),
          name: ((w.querySelector('.namebar input') || {}).value || (w.querySelector('.namebar') || {}).innerText || '').slice(0, 40) }; };
      const r0 = await page.evaluate(READ).catch(e => ({ err: String(e).slice(0, 160) }));
      note.chair = { first: r0, taps: [] }; saveNote();
      await step('the chair (the main man) as it opens', null, null, 0, async () => r0);
      const firstRow = r0.rows && r0.rows.find(r => r.tiles > 1); const rowId = firstRow && firstRow.id;
      if (rowId) {
        const vals = await page.evaluate((rid) => [...document.querySelectorAll('#mainmaker .tile[data-row="' + rid + '"]')].map(t => t.dataset.v), rowId);
        for (let i = 1; i <= Math.min(4, vals.length - 1); i++) {
          const before = await page.evaluate(READ);
          const t = await where(page.mainFrame(), '#mainmaker .tile[data-row="' + rowId + '"][data-v="' + vals[i] + '"]');
          await tap(t); await wait(1600);
          const after = await page.evaluate(READ);
          const changed = after.factLines.filter(l => before.factLines.indexOf(l) < 0);
          note.chair.taps.push({ row: firstRow.word, v: vals[i], factsBefore: before.factLines, factsAfter: after.factLines, changed, otherRowsLit: after.rows.filter(r => r.id !== rowId).map(r => r.word + ' ' + r.lit.join(',')) }); saveNote();
          log('  THE CHAIR: one tap on', firstRow.word, vals[i], '| what changed in the mirror:', JSON.stringify(changed)); }
        const t2 = await where(page.mainFrame(), '#mainmaker .tile[data-row="' + rowId + '"][data-v="' + vals[1] + '"]');
        if (t2) { await tap(t2); await wait(180); await tap(t2); await wait(1600); }
        const dd = await page.evaluate(READ); note.chair.afterDouble = dd; saveNote();
        await step('the chair: four single taps on ' + firstRow.word + ', then a double tap', null, null, 0, async () => ({ taps: note.chair.taps.map(x => ({ v: x.v, changed: x.changed })), dimAfterDouble: dd.rows.map(r => r.word + ' ' + r.dim + '/' + r.tiles) }));
      }
    } };
    const d = await k.door(chairHook); note.door = d.times; if (!d.inGame) throw new Error('the door never reached the first town');
    if (HAS('chair') && !note.chair) { note.chair = 'NOT MET: no chair (#mainmaker) on the glass before any GO of the door'; log('  THE CHAIR NOT MET'); }
    await wait(4000); await feed('the first town');
    note.start = { renown: await renown(), bar: await bar(), supplies: await store('bohemia.supplies.v1') }; saveNote();
    log('  START', JSON.stringify(note.start).slice(0, 400));

    if (HAS('town')) {
      /* (524) the clinic */
      const mixHere = async () => { const s = await settle(); return s ? s.f.evaluate(() => window.__TOWN_MIX_HERE ? JSON.parse(JSON.stringify({ place: __TOWN_MIX_HERE.place, boxes: __TOWN_MIX_HERE.boxes, boarded: __TOWN_MIX_HERE.boarded })) : null).catch(() => null) : null; };
      note.town = { mix: await mixHere() };
      const cl = await building('clinic');
      await step('a finger on the clinic', cl, async () => !!(await sheet()), 12000, async () => ({ sheet: await sheet() }));
      const cs = await sheet(); note.town.clinic = { sheet: cs, implantWords: cs ? (cs.match(/implant|cyber|knee|arm\b|eye\b|pacemaker|cochlear|surgeon|fit(ted)?\b/gi) || []) : null }; await closeSheet(); saveNote();
      /* (528) the stall: a trade good made here, bought with a double tap, then its SELL box read */
      const sb = await building('stall');
      await step('a finger on the stall', sb, async () => !!(await sheet()), 12000, async () => ({ sheet: (await sheet() || '').slice(0, 600) }));
      const s1 = await settle();
      const tg = s1 && await s1.f.evaluate(() => { const L = [...document.querySelectorAll('#stallgoods .tgline')].map(l => ({ key: l.dataset.key, good: l.dataset.good, made: l.dataset.made, buy: l.dataset.buy, sell: l.dataset.sell, have: l.dataset.have, left: l.dataset.left }));
        return L; }).catch(() => null);
      note.town.trade = { lines: tg };
      const pickLine = (tg || []).find(l => l.made === '1' && l.buy !== '' && +l.left > 0) || (tg || []).find(l => l.buy !== '');
      if (pickLine) {
        const sel = '#stallgoods .tgline[data-key="' + pickLine.key + '"] button';
        const bbtn = await s1.f.evaluate((sel) => { const b = [...document.querySelectorAll(sel)].filter(x => /^Buy/i.test(x.getAttribute('aria-label') || ''))[0]; if (!b) return null; b.setAttribute('data-eyes-buy', '1'); return b.getAttribute('aria-label'); }, sel).catch(() => null);
        const bh = await s1.f.$('[data-eyes-buy="1"]'); const bbb = bh && await bh.boundingBox();
        if (bbb) { const P = { x: bbb.x + bbb.width / 2, y: bbb.y + bbb.height / 2 }; await tap(P); await wait(200); await tap(P); await wait(1800); }
        const readSell = async () => { const s = await settle(); return s && s.f.evaluate((key) => { const l = document.querySelector('#stallgoods .tgline[data-key="' + key + '"]'); if (!l) return null;
          const sb = [...l.querySelectorAll('button')].filter(x => /^Sell/i.test(x.getAttribute('aria-label') || ''))[0]; const sp = sb && sb.querySelector('.sp');
          const col = sp ? getComputedStyle(sp).color : null, bcol = sb ? getComputedStyle(sb).color : null;
          return { aria: sb && sb.getAttribute('aria-label'), text: sp ? sp.textContent.trim() : (sb ? sb.textContent.trim() : null), colour: col, buttonColour: bcol, cls: sb && sb.className, have: l.dataset.have, sell: l.dataset.sell, buy: l.dataset.buy,
            said: ((document.querySelector('.ss-said') || {}).textContent || '').slice(0, 200) }; }, pickLine.key).catch(e => 'THREW ' + e); };
        const after = await readSell();
        const stash = await store('bohemia.bag.v1'); const paid = Array.isArray(stash) ? stash.filter(it => it && (it.good === pickLine.good || it.id === pickLine.good || it.trade === pickLine.good)).map(it => it.paid) : null;
        note.town.trade.bought = { line: pickLine, aria: bbtn, after, paidInStash: paid }; saveNote();
        await step('a trade good bought (' + pickLine.good + '), its SELL box read', null, null, 0, async () => note.town.trade.bought);
        log('  THE SELL BOX after buying', pickLine.good, 'for', pickLine.buy, ':', JSON.stringify(after));
      }
      await closeSheet();
      /* (519) the kennel's dog, a double tap: what the buy says */
      const kb = await building('dogs');
      if (kb) { await step('a finger on the kennel', kb, async () => !!(await sheet()), 12000, async () => ({ sheet: (await sheet() || '').slice(0, 500) }));
        const s0 = await settle(); const buy = s0 && await where(s0.f, '#sbody button, #sbody .act', 'BUY');
        if (buy) { await tap(buy); await wait(200); await tap(buy); await wait(1800); }
        note.town.dog = { said: await sheet(), bag: (await store('bohemia.bag.v1') || []).filter(Boolean).map(x => (x.name || x.id)).slice(0, 20), wear: await store('bohemia.wear.v1') };
        await step('the dog bought with a double tap', null, null, 0, async () => ({ said: (note.town.dog.said || '').slice(0, 400) })); await closeSheet(); }
      else note.town.dog = 'no kennel in the first town';
      saveNote();
      /* (519) the crew screen: SEEDED a level waiting on the second man, the stash filled to the brim with its own items again */
      const crewApp = await where(page.mainFrame(), '#bohphone .app[data-app=crew]') || (await settle() && await where((await settle()).f, '#crew'));
      await step('the crew door tapped', crewApp, async () => !!k.roster(), 20000);
      const rf = await until(async () => { const f = k.roster(); return f && await f.evaluate(() => !!window.BohemiaRosterScreen && BohemiaRosterScreen.state.ready).catch(() => false) ? f : null; }, 30000);
      if (rf) {
        const seeded = await rf.evaluate(() => { const R = BohemiaRosterScreen, S = R.state; const i = S.crew.length > 1 ? 1 : 0; const m = S.crew[i]; try { BohemiaRoster.levelUp(m, Math.random); } catch (e) {}
          let cap = null, n0 = (S.stash || S.bag || []).length; try { const st = S.stash || S.bag; cap = R.BAG_SLOTS || S.bagSlots || 40; const items = st.filter(Boolean); let j = 0; while (items.length && st.length < cap && j < 200) { st.push(JSON.parse(JSON.stringify(items[j % items.length]))); j++; } } catch (e) {}
          try { R.choose(i); } catch (e) {} return { man: m.name, level: m.level, rolls: (m.rolls || []).length, stashWas: n0, stashNow: (S.stash || S.bag || []).length, cap }; }).catch(e => 'THREW ' + e);
        log('  SEEDED a level waiting and a full stash', JSON.stringify(seeded)); note.crew = { seeded, flips: [] };
        const READ = () => { const S = BohemiaRosterScreen.state, m = S.crew[S.sel];
          const slotWords = [...document.querySelectorAll('[data-slot], .gslot, .slotname, .gear .lab, .gear b')].map(e => (e.getAttribute('data-slot') || '') + ':' + (e.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 30)).filter(s => /acc|belt|dog/i.test(s)).slice(0, 6);
          return { view: S.view, man: m ? { name: m.name, level: m.level, rolls: (m.rolls || []).length, acc: m.gear && (m.gear.acc || m.gear.accessory || m.gear.belt) || null } : null, stash: (S.stash || S.bag || []).length,
            dogWords: slotWords, said: ((document.getElementById('said') || {}).textContent || '').trim().slice(0, 200), raises: document.querySelectorAll('#levelup [data-raise]').length, perks: document.querySelectorAll('#plist button').length,
            nothing: /Nothing to pick/i.test(document.body.innerText) }; };
        const flipAt = async () => (await findText('button', '^(BAG \\d+ ?/ ?\\d+|LEVEL UP|BAG)$')) || await where(rf, '#viewflip');
        note.crew.open = await rf.evaluate(READ).catch(e => 'THREW ' + e);
        await step('the crew screen, a level waiting, the stash full', null, null, 0, async () => note.crew.open);
        for (let i = 0; i < 6; i++) { const e0 = k.errs.length; const fl = await flipAt(); await tap(fl); await wait(1500); const r = await rf.evaluate(READ).catch(e => 'THREW ' + e);
          note.crew.flips.push({ i, tapped: fl && fl.t, read: r, newErrors: k.errs.slice(e0).map(x => x.e) }); saveNote(); }
        await step('the flip tapped six times', null, null, 0, async () => note.crew.flips.map(f => ({ to: f.read && f.read.view, errors: f.newErrors.length, nothing: f.read && f.read.nothing })));
        const done = (await findText('button,div', '^DONE$')) || await where(rf, '#done'); await step('the crew screen: DONE', done, null, 0); await wait(1500);
      } else note.crew = 'the crew screen never opened';
      await feed('after the town'); saveNote();
    }

    if (HAS('job')) {
      const b = await building('board');
      await step('a finger on the board', b, async () => !!(await sheet()), 15000, async () => ({ sheet: await sheet() }));
      const s2 = await settle(); await tap(s2 && await where(s2.f, '#sbody .act.client')); await wait(1500);
      await step('TAKE IT', s2 && await where(s2.f, '#sbody .acts .act', 'take it'), null, 0, async () => ({ sheet: await sheet() }));
      note.job = { took: await sheet(), renownTaken: await renown() };
      await closeSheet();
      /* (521) SEEDED: the company's rounds to 0 before the fight */
      if (process.env.EYES_ZERO !== '0') note.job.roundsBefore = await page.evaluate(() => { try { const s = JSON.parse(localStorage.getItem('bohemia.supplies.v1') || '{}'); const was = s.rounds; s.rounds = 0; localStorage.setItem('bohemia.supplies.v1', JSON.stringify(s)); return { was, now: 0 }; } catch (e) { return 'THREW ' + e; } });
      for (const f of page.frames()) { await f.evaluate(() => { try { if (window.SUP && 'rounds' in SUP) SUP.rounds = 0; } catch (e) {} }).catch(() => null); }
      if (process.env.EYES_BAG) note.job.bagSeeded = await page.evaluate((w) => { try { const c = JSON.parse(localStorage.getItem('bohemia.company.v1') || 'null'); const men = Array.isArray(c) ? c : c && (c.men || c.fighters); if (!men || !men.length) return 'no company record (' + typeof c + ')';
          const m = men[0]; m.gear = m.gear || {}; m.gear.bag = [w, (m.gear.bag || [])[1] || null]; localStorage.setItem('bohemia.company.v1', JSON.stringify(c)); return { man: m.name, bag: m.gear.bag }; } catch (e) { return 'THREW ' + e; } }, process.env.EYES_BAG);
      log('  SEEDED a weapon in the first man\'s bag', JSON.stringify(note.job.bagSeeded));
      log('  SEEDED the company\'s rounds to 0', JSON.stringify(note.job.roundsBefore), '| the bar', await bar());
      await step('LEAVE the town', await leaveBtn(), async () => !(await C().evaluate(() => LOOP.open)), 20000); await wait(3000);
      const jc = await where(page.mainFrame(), '#bohphone .jc'); await step('the job on his phone tapped', jc, null, 0);
      const t0 = Date.now(); let ff = null;
      while (Date.now() - t0 < 200000 && !ff) {
        const st = await C().evaluate(() => { const rc = document.getElementById('roadcard'); return { road: rc && rc.offsetParent !== null ? rc.innerText.replace(/\s+/g, ' ').slice(0, 200) : null, meet: !!(window.MEET && MEET.up), going: !!(typeof TRAVEL !== 'undefined' && TRAVEL && TRAVEL.i < TRAVEL.path.length) }; }).catch(() => null);
        if (st && st.road) { const rb = await where(C(), '#roadcard button'); log('  a road card:', st.road); if (rb) await tap(rb); await wait(2500); continue; }
        if (st && st.meet) { const e = await findText('button', 'ENGAGE|FIGHT'); if (e) await tap(e); await wait(3000); }
        const f = await k.fightNow(); if (f && await f.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!FIGHT.S.board && FIGHT.S.units.length > 0).catch(() => false)) { ff = f; break; }
        if (st && !st.going && !st.meet && Date.now() - t0 > 30000) { const j = await where(page.mainFrame(), '#bohphone .jc'); if (j) await tap(j); }
        await wait(1200); }
      await feed('on the road');
      if (!ff) { note.job.fight = 'NO FIGHT CAME'; throw new Error('no fight came'); }
      const bell = await ff.evaluate(() => ({ them: FIGHT.S.units.filter(u => u.side === 'them').map(u => u.kind), mine: FIGHT.S.units.filter(u => u.side === 'you' && !u.staff).map(u => ({ name: u.name, weapon: u.weapon && u.weapon.id, ranged: FIGHT._t.isRanged(u.weapon), rounds: u.rounds, ammo: u.ammo, bag: (u.bag || []).filter(Boolean).map(x => x.id || x.name) })) })).catch(e => 'THREW ' + e);
      note.job.bell = bell; note.job.poolAtBell = await ff.evaluate(() => { try { return FIGHT.pool ? JSON.parse(JSON.stringify(FIGHT.pool())) : 'no FIGHT.pool'; } catch (e) { return 'THREW ' + e; } }).catch(() => null);
      log('  THE BELL', JSON.stringify(bell).slice(0, 600), '| the pool', JSON.stringify(note.job.poolAtBell));
      /* the lineup's FIGHT is on his phone upright (#bohphone); measured 12/6e and 12/6i: a FIGHT found in another frame left the lineup up */
      const go = (await where(page.mainFrame(), '#bohphone button, #bohphone .act', '^FIGHT$')) || await findText('button,div', '^FIGHT$'); await step('FIGHT tapped (the lineup, ' + (go && go.t) + ')', go, async () => ff.evaluate(() => !FIGHT.S.deploy).catch(() => false), 8000); await wait(2500);
      /* (520(a)) the squares at his first turn, the phone's and the fight's */
      const myTurn = await until(async () => ff.evaluate(() => { try { const u = FIGHT.current(); return u && u.side === 'you' && !u.staff && !UI.auto ? { name: u.name, weapon: u.weapon && u.weapon.id, anim: UI.anim.length, round: FIGHT.S.round } : null; } catch (e) { return null; } }).catch(() => null), 40000);
      const sq = async () => { const a = await ff.evaluate(() => [...document.querySelectorAll('button')].filter(b => { const r = b.getBoundingClientRect(), st = getComputedStyle(b); return r.width > 4 && r.height > 4 && st.display !== 'none' && st.visibility !== 'hidden' && +st.opacity > 0.05; }).map(b => ({ t: (b.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 30), title: b.title || null, w: Math.round(b.getBoundingClientRect().width), h: Math.round(b.getBoundingClientRect().height) }))).catch(() => []);
        const p = await page.evaluate(() => { const ph = document.getElementById('bohphone'); if (!ph) return []; return [...ph.querySelectorAll('button')].filter(b => { const r = b.getBoundingClientRect(); return r.width > 4 && r.height > 4 && r.bottom > 0 && r.top < innerHeight; }).map(b => ({ t: (b.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 30), aria: b.getAttribute('aria-label'), w: Math.round(b.getBoundingClientRect().width), h: Math.round(b.getBoundingClientRect().height) })); }).catch(() => []);
        return { fight: a, phone: p, swap: [...a, ...p].filter(b => /swap|4 AP|AP\b/i.test((b.t || '') + ' ' + (b.title || '') + ' ' + (b.aria || ''))) }; };
      if (myTurn) await wait(1500);
      note.job.firstTurn = { who: myTurn, squares: myTurn ? await sq() : null, autoAtStart: await ff.evaluate(() => ({ auto: !!UI.auto, cur: (FIGHT.current() || {}).name || null, round: FIGHT.S.round, over: !!FIGHT.S.over })).catch(() => null) }; saveNote();
      await step('his first turn: the squares (a SWAP?)', null, null, 0, async () => ({ who: myTurn, swap: note.job.firstTurn.squares && note.job.firstTurn.squares.swap, phone: note.job.firstTurn.squares && note.job.firstTurn.squares.phone.map(b => b.t + (b.aria ? ' (' + b.aria + ')' : '')) }));
      const fbar = async () => ff.evaluate(() => { const b = document.getElementById('bar') || document.querySelector('.bar'); return b ? b.innerText.replace(/\s+/g, ' ').trim().slice(0, 200) : null; }).catch(() => null);
      note.job.fightBarAtFirstTurn = await fbar();
      const au = await where(page.mainFrame(), '[aria-label=auto]'); const auOn = await page.evaluate(() => { const b = document.querySelector('[aria-label=auto]'); return b ? b.classList.contains('on') : null; }).catch(() => null);
      if (!auOn && au) await tap(au); else if (!au) { const a2 = await ff.$('#bauto'); const bb = a2 && await a2.boundingBox(); if (bb) await tap({ x: bb.x + bb.width / 2, y: bb.y + bb.height / 2 }); }
      const over = await until(async () => ff.evaluate(() => FIGHT.S.over ? (FIGHT.S.result || 'over') : null).catch(() => null), 300000);
      const shots = await ff.evaluate(() => { const S = FIGHT.S, U = {}; S.units.forEach(u => { U[u.id] = u; });
        const ours = S.log.filter(e => e.t === 'attack' && U[e.id] && U[e.id].side === 'you' && !U[e.id].staff);
        const sh = ours.filter(e => e.shot); const by = {}; sh.forEach(e => { const k = U[e.id].name + ' ' + e.arm; by[k] = (by[k] || 0) + 1 + (e.burst ? 0 : 0); });
        return { result: S.result, rounds: S.round, oursBlows: ours.length, shots: sh.length, burstRounds: sh.reduce((a, e) => a + (e.burst || 0), 0), shotsBy: by, fists: ours.filter(e => e.arm === 'fists').length, dry: S.log.filter(e => e.t === 'dry').length,
          reloads: S.log.filter(e => e.t === 'reload' && U[e.id] && U[e.id].side === 'you').length, roundsLeft: S.units.filter(u => u.side === 'you').map(u => u.name + ':' + u.rounds) }; }).catch(e => 'THREW ' + e);
      note.job.shots = shots; note.job.fightBarAtEnd = await fbar(); note.job.poolAtEnd = await ff.evaluate(() => { try { return FIGHT.pool ? JSON.parse(JSON.stringify(FIGHT.pool())) : 'no FIGHT.pool'; } catch (e) { return 'THREW ' + e; } }).catch(() => null); saveNote();
      log('  (521) WITH THE COMPANY\'S ROUNDS AT 0:', JSON.stringify(shots));
      await step('the fight on AUTO to its end (' + over + ')', null, null, 0, async () => shots);
      note.job.renownAfterFight = await renown();
      /* (522) the end screen's words, then LEAVE */
      await wait(2500);
      const endWords = async () => { const o = []; for (const f of page.frames()) { try { const t = await f.evaluate(() => [...document.querySelectorAll('button, .act, h1, h2, b, .line, .said, .says')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 4 && r.height > 4; }).map(e => (e.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 60)).filter(Boolean).slice(0, 40)); o.push(...t); } catch (e) {} } return o; };
      note.job.endScreen = await endWords(); note.job.endMeat = note.job.endScreen.filter(s => /butcher|meat|carcass|hide|skin/i.test(s));
      await step('the end screen (BUTCHER? MEAT?)', null, null, 0, async () => ({ meat: note.job.endMeat, words: note.job.endScreen.slice(0, 24) }));
      const food0 = await store('bohemia.supplies.v1'), bag0 = (await store('bohemia.bag.v1') || []).filter(Boolean).map(x => x.name || x.id);
      for (let i = 0; i < 10; i++) { const sp = k.spoils(); const f = await k.fightNow(); if (!sp && !f) break; const lb = await findText('button', '^LEAVE$|^DONE$'); if (lb) await tap(lb); await wait(2500); }
      await wait(3000);
      const kills = await C().evaluate(() => { try { const cv = document.getElementById('cv').getBoundingClientRect(); return (BohemiaCarcass.hits() || []).map(h => { const b = h.box || h; return b && b.w ? { x: cv.left + (b.x + b.w / 2) * cv.width / CVW, y: cv.top + (b.y + b.h / 2) * cv.height / CVH, w: Math.round(b.w * cv.width / CVW), h: Math.round(b.h * cv.height / CVH) } : null; }).filter(Boolean); } catch (e) { return 'THREW ' + e; } }).catch(e => 'THREW ' + e);
      note.job.kills = kills; const fb = await k.box(C());
      const clock = async () => C().evaluate(() => ({ day: DAY.day, min: Math.round(DAY.min) })).catch(() => null);
      note.job.clockBeforeKill = await clock();
      if (Array.isArray(kills) && kills.length) { const h = kills[0];
        await step('a finger on the kill on the map (' + h.w + ' x ' + h.h + ' px)', { x: fb.x + h.x, y: fb.y + h.y }, null, 0, async () => ({ last: await C().evaluate(() => JSON.parse(JSON.stringify(BohemiaCarcass.last() || null))).catch(() => null), state: await C().evaluate(() => JSON.parse(JSON.stringify(BohemiaCarcass.state() || null))).catch(() => null) }));
        await wait(2500); }
      await wait(4000); note.job.clockAfterKill = await clock();
      const food1 = await store('bohemia.supplies.v1'), bag1 = (await store('bohemia.bag.v1') || []).filter(Boolean).map(x => x.name || x.id);
      note.job.meatTiles = (await store('bohemia.bag.v1') || []).filter(x => x && /meat|cut|sack|ham|venison/i.test((x.name || '') + ' ' + (x.id || ''))).map(x => ({ name: x.name, id: x.id, at: x.at || x.made || null, hours: x.hours || x.left || null }));
      note.job.meat = { foodBefore: food0 && food0.food, foodAfter: food1 && food1.food, stashNew: bag1.filter(x => bag0.indexOf(x) < 0), barAfter: await bar() }; saveNote();
      log('  (522) THE MEAT: food', note.job.meat.foodBefore, '->', note.job.meat.foodAfter, '| new in the stash', JSON.stringify(note.job.meat.stashNew));
      await feed('after the fight');
      /* (523) the pay: back to the client's town by the phone's job card, if it says so */
      const t1 = Date.now(); let paid = null;
      while (Date.now() - t1 < 260000 && !paid) { const st = await C().evaluate(() => ({ town: LOOP.open ? LOOP.open.name : null, going: !!(typeof TRAVEL !== 'undefined' && TRAVEL && TRAVEL.i < TRAVEL.path.length), held: (LOOP.held || []).map(j => ({ title: j.title, done: !!j.done, stage: j.stage || null })) })).catch(() => null);
        if (Date.now() - t1 > 5000 && ((Date.now() - t1) / 1000 | 0) % 20 < 3) log('  the way back', JSON.stringify(st).slice(0, 300));
        if (st && st.town && Date.now() - t1 > 5000) { paid = st; break; }
        const rc = await C().evaluate(() => { const rc = document.getElementById('roadcard'); return rc && rc.offsetParent !== null; }).catch(() => false); if (rc) { const rb = await where(C(), '#roadcard button'); if (rb) await tap(rb); await wait(2000); continue; }
        if (st && !st.going) { const j = await where(page.mainFrame(), '#bohphone .jc'); if (j) await tap(j); else break; }
        const meet = await C().evaluate(() => !!(window.MEET && MEET.up)).catch(() => false);
        if (meet) { const e = await findText('button', '^ENGAGE$'); if (e) { await tap(e); await wait(3000); note.job.more = (note.job.more || 0) + 1; } }
        const f2 = await k.fightNow();
        if (f2 && await f2.evaluate(() => typeof FIGHT !== 'undefined' && FIGHT.S && FIGHT.S.units.length && !FIGHT.S.over).catch(() => false)) {
          const g2 = (await where(page.mainFrame(), '#bohphone button, #bohphone .act', '^FIGHT$')) || await findText('button,div', '^FIGHT$'); if (g2) { await tap(g2); await wait(2000); }
          const a2 = await where(page.mainFrame(), '[aria-label=auto]'); const on2 = await page.evaluate(() => { const b = document.querySelector('[aria-label=auto]'); return b ? b.classList.contains('on') : null; }).catch(() => null); if (!on2 && a2) await tap(a2);
          await until(async () => f2.evaluate(() => FIGHT.S.over).catch(() => true), 240000);
          (note.job.moreFights = note.job.moreFights || []).push({ result: await f2.evaluate(() => FIGHT.S.result).catch(() => null), renown: await renown() });
          for (let i = 0; i < 10; i++) { const sp = k.spoils(); const f3 = await k.fightNow(); if (!sp && !f3) break; const lb = await findText('button', '^LEAVE$|^DONE$'); if (lb) await tap(lb); await wait(2500); }
          continue; }
        await wait(2500); }
      note.job.after = { where: paid, renown: await renown(), bar: await bar() }; saveNote();
      await step('after the job (' + (paid && paid.town || 'not back in a town') + ')', null, null, 0, async () => note.job.after);
      log('  (523) FOLLOWERS: start', JSON.stringify(note.start.renown), '| job taken', JSON.stringify(note.job.renownTaken), '| after the fight', JSON.stringify(note.job.renownAfterFight), '| after', JSON.stringify(note.job.after.renown));
    }
    if (HAS('rich')) {
      /* SEEDED (the map's own door, loopOpenTown): a richer town with an open clinic (EYES_RICH, default Cartel: its clinic is open on K7QM9X):
         (524) the clinic's sheet; (528) the stall: the carried good's SELL box here (the number, its colour, what he paid) */
      note.rich = {};
      for (const nm of (process.env.EYES_RICH || 'Cartel').split(',')) {
      try { if (await C().evaluate(() => !!LOOP.open)) { const lb = await leaveBtn(); if (lb) { await tap(lb); await wait(3000); } } } catch (e) {}
      await C().evaluate((nm) => { const b = ctBases()[nm]; if (!b) return; try { loopOpenTown({ name: nm, x: b.x | 0, y: b.y | 0, tier: mapTierOf(nm) }); } catch (e) {} }, nm);
      await until(async () => C().evaluate(() => !!(LOOP.frame && LOOP.frame.style.display === 'block' && LOOP.open)).catch(() => false), 30000); await wait(4500);
      const mix = await (async () => { const s = await settle(); return s ? s.f.evaluate(() => window.__TOWN_MIX_HERE ? JSON.parse(JSON.stringify({ place: __TOWN_MIX_HERE.place, boxes: __TOWN_MIX_HERE.boxes, boarded: __TOWN_MIX_HERE.boarded })) : null).catch(() => null) : null; })();
      const card = await C().evaluate(() => { const rc = document.getElementById('roadcard'); return rc && rc.offsetParent !== null ? rc.innerText.replace(/\s+/g, ' ').slice(0, 600) : null; }).catch(() => null);
      const meetUp = await C().evaluate(() => !!(window.MEET && MEET.up)).catch(() => false);
      note.rich[nm] = { town: nm, mix, card, meetUp, day: await C().evaluate(() => DAY.day).catch(() => null) };
      if (card) { await step(nm + ': a card on walking in', null, null, 0, async () => ({ card })); const cb = await where(C(), '#roadcard button'); log('  ' + nm + ' card:', card.slice(0, 300)); if (cb) { await tap(cb); await wait(2000); } }
      await step('the town of ' + nm + ' (SEEDED)', null, null, 0, async () => mix);
      const cl = await building('clinic');
      if (cl) { await step(nm + ': a finger on the clinic', cl, async () => !!(await sheet()), 12000, async () => ({ sheet: await sheet() }));
        const cs = await sheet(); note.rich[nm].clinic = { sheet: cs, implantWords: cs ? (cs.match(/implant|cyber|knee|arm\b|eye\b|pacemaker|cochlear|surgeon|chrome|part\b/gi) || []) : null }; await closeSheet(); }
      else note.rich[nm].clinic = 'no clinic to tap in ' + nm;
      const sb = await building('stall');
      if (sb) { await step(nm + ': a finger on the stall', sb, async () => !!(await sheet()), 12000, async () => ({ sheet: (await sheet() || '').slice(0, 600) }));
        const s1 = await settle();
        note.rich[nm].trade = s1 && await s1.f.evaluate(() => [...document.querySelectorAll('#stallgoods .tgline')].map(l => { const sb = [...l.querySelectorAll('button')].filter(x => /^Sell/i.test(x.getAttribute('aria-label') || ''))[0]; const sp = sb && sb.querySelector('.sp');
          return { good: l.dataset.good, made: l.dataset.made, have: l.dataset.have, buy: l.dataset.buy, sell: l.dataset.sell, text: sp ? sp.textContent.trim() : null, colour: sp ? getComputedStyle(sp).color : null, cls: sb && sb.className, aria: sb && sb.getAttribute('aria-label') }; })).catch(e => 'THREW ' + e);
        const stash = await store('bohemia.bag.v1'); note.rich[nm].paid = Array.isArray(stash) ? stash.filter(it => it && it.paid != null).map(it => ({ what: it.name || it.id, paid: it.paid, from: it.from })) : null;
        await step(nm + ': the trade goods\' SELL boxes', null, null, 0, async () => ({ trade: note.rich[nm].trade, paid: note.rich[nm].paid }));
        log('  (528) IN', nm, ': the SELL boxes', JSON.stringify(note.rich[nm].trade).slice(0, 700), '| what he paid', JSON.stringify(note.rich[nm].paid));
        /* sell the carried good with a double tap: what the strip says */
        const mine = Array.isArray(note.rich[nm].trade) ? note.rich[nm].trade.find(t => +t.have > 0) : null;
        if (mine) { const hb = await s1.f.evaluate((g) => { const l = document.querySelector('#stallgoods .tgline[data-good="' + g + '"]'); const b = l && [...l.querySelectorAll('button')].filter(x => /^Sell/i.test(x.getAttribute('aria-label') || ''))[0]; if (!b) return false; b.setAttribute('data-eyes-sell', '1'); return true; }, mine.good).catch(() => false);
          const h = hb && await s1.f.$('[data-eyes-sell="1"]'); const bb = h && await h.boundingBox();
          if (bb) { const P = { x: bb.x + bb.width / 2, y: bb.y + bb.height / 2 }; await tap(P); await wait(900);
            note.rich[nm].sellOnce = await s1.f.evaluate(() => ((document.querySelector('.st-what') || {}).innerText || '').replace(/\s+/g, ' ').slice(0, 300) + ' | ' + ((document.querySelector('.ss-said') || {}).innerText || '')).catch(() => null);
            await tap(P); await wait(200); await tap(P); await wait(1600);
            note.rich[nm].sold = await s1.f.evaluate(() => ((document.querySelector('.ss-said') || {}).innerText || '').replace(/\s+/g, ' ').slice(0, 300)).catch(() => null);
            await step(nm + ': the carried ' + mine.good + ' sold (a tap, then a double tap)', null, null, 0, async () => ({ once: note.rich[nm].sellOnce, sold: note.rich[nm].sold })); } }
        await closeSheet(); }
      await feed('in ' + nm); saveNote();
      try { const lb = await leaveBtn(); if (lb) { await tap(lb); await wait(3000); } } catch (e) {}
      } }
  } catch (e) { log('STOPPED:', String(e.stack || e).slice(0, 300)); note.stopped = String(e).slice(0, 200); }
  note.leaderishPosts = note.feed.filter(f => f.leaderish).length; saveNote();
  log('THE FEED:', note.feed.length, 'posts,', note.leaderishPosts, 'with a leader\'s word:', JSON.stringify(note.feed.filter(f => f.leaderish).map(f => f.post)).slice(0, 600));
  const r = await k.finish(); log('page errors', r.errs.length, '| trouble', JSON.stringify(r.trouble).slice(0, 300));
})().catch(e => { console.error(e.stack || e.message); process.exit(1); });
