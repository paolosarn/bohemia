#!/usr/bin/env node
/* ============================================================================
   EYES 5: THE 12/4 BUILDS, WALKED AS A STRANGER (12/4/26; the coordinator: 'Re-walk every build lettered 12/4 that shipped after EYES
   FOUR, as a stranger on a slowed phone and on a cheap laptop'; Paolo 12/4: 'I don't want 1% decrease in effort'). The kit
   (tools/bohemia_eyes_stranger_kit.js) opens the demo (EYES_PAGE=alpha the alpha) on the phone at 4x (EYES_SIDE=1 on its side,
   EYES_LAPTOP=1 the cheap laptop), valley EYES_WORLD (K7QM9X), a new game through the door; then the part:
     houses  12/4zr THE BIG HOUSES SAY THEIR PRICE (UI SEVEN, rule 506(b)): off the first town, the valley pinched out; every plate the map
             drew with a padlock (MAP_DREW.locks) cropped and enlarged; a HELD finger (900 ms) on each locked plate: what his map says;
             a short tap on it: what the phone says. Then the first small town's plate the same way (no padlock wanted).
     towns   12/4zzi THE SHOPS READ, 12/4zzk THE KENNEL AND THE YARD (COOK EIGHT, rule 503): SEEDED (said so: the map's own door,
             loopOpenTown, the way his path's walker opens a town) every town of the valley opened in turn; its picture whole; the town's
             mix (open shops, boarded shops) and where the screen says each one stands (BohemiaSettlement.where), so a still can be
             labelled: does a shut shop read shut and an open shop read open, does the front say what the shop sells. And the stall's shelf:
             which town sells a dog (12/4zc THE DOG FOR SALE).
     fight   12/4w THE HURT SHOWS ON HIM, 12/4zt THE FACE BLEEDS TOO (FIGHT SCREEN 6), 12/4b EVERY SHIELD WALLS (COMBAT 9), 12/4d/12/4t
             the perks' halves (PERKS 3), 12/4zx THE CART TURNS TO THE GUN, 12/4zz THE SCOUT SAYS IT HIMSELF (STAFF 5): the board's
             first job taken, the road walked, the fight; at his first turn every word on the glass (a SHIELD WALL square?); FIGHT, AUTO;
             every 1.5 s who is hurt (the fight's own hurtLevel): the first of his and the first of theirs bloodied are cropped from the
             glass, enlarged, with the phone's card (his face) beside; the end screen's words.
   node tools/bohemia_eyes_five_the_new_builds.js <outdir>      (EYES_PART=houses|towns|fight)
   ========================================================================== */
'use strict';
const K = require('./bohemia_eyes_stranger_kit.js');
const fs = require('fs'), path = require('path');
const OUT = process.argv[2] || '/tmp/eyes_five_new';
const PART = process.env.EYES_PART || 'houses';

(async () => {
  const k = await K.open({ out: OUT, page: process.env.EYES_PAGE === 'alpha' ? 'alpha' : 'demo', side: !!process.env.EYES_SIDE, cpu: +(process.env.EYES_CPU || 4), world: process.env.EYES_WORLD || 'K7QM9X',
    laptop: !!process.env.EYES_LAPTOP, stripped: !!process.env.EYES_STRIPPED });
  const { page, log, wait, until, city, settle, where, findText, tap, step } = k;
  const C = () => city(); const note = {};
  const saveNote = () => fs.writeFileSync(path.join(OUT, 'notes.json'), JSON.stringify(note, null, 1));
  const crop = async (name, x, y, w, h) => { const p = path.join(OUT, 'crop_' + name.replace(/[^a-z0-9]+/gi, '_').slice(0, 50) + '.png');
    const vp = page.viewportSize(); x = Math.max(0, Math.round(x)); y = Math.max(0, Math.round(y)); w = Math.min(Math.round(w), vp.width - x); h = Math.min(Math.round(h), vp.height - y);
    if (w < 4 || h < 4) return null; try { await page.screenshot({ path: p, clip: { x, y, width: w, height: h } }); } catch (e) { return null; } return path.basename(p); };
  const leaveBtn = async () => (await findText('button,div,.act', '^LEAVE$')) || (await settle() && await where((await settle()).f, '#leave'));
  const sheet = async () => { const s = await settle(); if (!s) return null; return s.f.evaluate(() => { const e = document.getElementById('sheet'); return e && e.classList.contains('on') ? e.innerText.replace(/\s+/g, ' ').slice(0, 900) : null; }).catch(() => null); };
  const closeSheet = async () => { const s = await settle(); if (!s) return; await k.tapIn(s.f, '#close'); await wait(1500); };
  const building = async (key) => { const s = await settle(); if (!s) return null; const q = await s.f.evaluate((key) => { try { return BohemiaSettlement.where(key); } catch (e) { return null; } }, key).catch(() => null);
    return q ? { x: s.b.x + q.x, y: s.b.y + q.y } : null; };
  const phoneText = async () => page.evaluate(() => { const p = document.getElementById('bohphone'); return p ? p.innerText.replace(/\s+/g, ' ').trim().slice(0, 400) : null; }).catch(() => null);
  try {
    const d = await k.door(); note.door = d.times; if (!d.inGame) return;
    /* EYES_FOG_OFF=1, SEEDED and said so: after the door, the map's own fog lifted (FOG.on false) so the whole valley is drawn, as it is
       once he has been everywhere (the boot switch bohemia.fog.off is the checkers' bench: with it the door never reached a town in 185 s) */
    if (process.env.EYES_FOG_OFF) await C().evaluate(() => { try { FOG.on = false; } catch (e) {} }).catch(() => null);
    await wait(4000);

    if (PART === 'houses') {
      await step('LEAVE the first town', await leaveBtn(), async () => !(await C().evaluate(() => LOOP.open)), 20000);
      await wait(3000);
      /* EYES_VISIT=<town>, SEEDED and said so: that town opened and closed by the map's own door (loopOpenTown, loopClose) so his map
         knows it, the way a visit does (a plate is drawn for a place he has been) */
      for (const nm of (process.env.EYES_VISIT || '').split(',').filter(Boolean)) {
        await C().evaluate((nm) => { const bs = ctBases(), b = bs[nm]; if (!b) return; try { loopOpenTown({ name: nm, x: b.x | 0, y: b.y | 0, tier: mapTierOf(nm) }); } catch (e) {} }, nm);
        await until(async () => C().evaluate(() => !!(LOOP.frame && LOOP.frame.style.display === 'block' && LOOP.open)).catch(() => false), 30000); await wait(4000);
        await step('a visit to ' + nm + ' (SEEDED)', null, null, 0, async () => ({ town: await C().evaluate(() => LOOP.open && LOOP.open.name).catch(() => null) }));
        await C().evaluate(() => { try { loopClose(); } catch (e) {} }); await until(async () => !(await C().evaluate(() => !!(LOOP.frame && LOOP.frame.style.display === 'block')).catch(() => true)), 20000); await wait(2500); }
      /* EYES_STAND=<town>, SEEDED and said so: his party set down three blocks off that town (city.x, city.y), the map drawn there a few
         seconds so the fog lifts round it as it does when he walks up; then back where he was */
      for (const nm of (process.env.EYES_STAND || '').split(',').filter(Boolean)) {
        const was = await C().evaluate((nm) => { const b = ctBases()[nm]; if (!b) return null; const w = [city.x, city.y]; city.x = (b.x | 0) + 3; city.y = (b.y | 0) + 3; try { render(); } catch (e) {} return w; }, nm);
        await wait(5000); await step('stood beside ' + nm + ' (SEEDED)', null, null, 0, async () => ({ was, fogHides: await C().evaluate((nm) => { const b = ctBases()[nm]; return typeof fogHides === 'function' ? fogHides(b.x | 0, b.y | 0) : null; }, nm).catch(() => null) })); }
      /* the whole valley on the glass: the map's own zoom pinched all the way out (EYES 3's way), then every plate the map drew */
      await C().evaluate(() => { try { setZoomAt(0.01); camHold(); render(); } catch (e) {} }); await wait(3500);
      const drawn = async () => C().evaluate(() => { const cv = document.getElementById('cv').getBoundingClientRect(), sx = cv.width / CVW, sy = cv.height / CVH;
        return { locks: JSON.parse(JSON.stringify((window.MAP_DREW && MAP_DREW.locks) || {})), towns: (MAP_TOWN_HIT || []).filter(t => t.plate).map(t => ({ name: t.name, tier: (typeof mapTierOf === 'function' && mapTierOf(t.name)) || null,
          bosses: (typeof townBosses === 'function' && townBosses(t.name)) || null, plate: { x: cv.left + t.plate.x * sx, y: cv.top + t.plate.y * sy, w: t.plate.w * sx, h: t.plate.h * sy } })) }; }).catch(e => 'THREW ' + e);
      const D0 = await drawn(); note.drawn = D0;
      note.allTowns = await C().evaluate(() => { const bs = ctBases(); return Object.keys(bs).map(n => ({ name: n, tier: mapTierOf(n), bosses: townBosses(n) })); }).catch(e => 'THREW ' + e); saveNote();
      await step('the valley pinched out: every plate', null, null, 0, async () => ({ locks: D0.locks, towns: (D0.towns || []).map(t => t.name + (t.bosses ? ' LOCK ' + t.bosses.need : '') + ' (' + t.tier + ')') }));
      const fb = await k.box(C());
      const big = (D0.towns || []).filter(t => t.bosses), small = (D0.towns || []).filter(t => !t.bosses).slice(0, 1);
      for (const t of big.concat(small)) {
        const P = { x: fb.x + t.plate.x + t.plate.w / 2, y: fb.y + t.plate.y + t.plate.h / 2 };
        const vp = page.viewportSize(); if (P.x < 5 || P.y < 5 || P.x > vp.width - 5 || P.y > vp.height - 5) { note[t.name] = 'plate off the glass'; continue; }
        const cr = await crop('plate ' + t.name, fb.x + t.plate.x - 30, fb.y + t.plate.y - 30, t.plate.w + 60, t.plate.h + 60);
        /* a HELD finger (the phone) or a held mouse (the laptop), 900 ms */
        const t0 = await k.meter();
        if (k.laptop) { await page.mouse.move(P.x, P.y); await page.mouse.down(); await wait(900); await page.mouse.up(); }
        else { await k.cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: P.x, y: P.y, id: 5 }] }); await wait(900); await k.cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); }
        await wait(1500);
        const menu = await C().evaluate(() => { const m = document.getElementById('hismapmenu'); return m && m.style.display !== 'none' ? m.innerText.replace(/\s+/g, ' ').slice(0, 400) : null; }).catch(() => null);
        const S = await step('a held finger on ' + t.name + "'s plate" + (t.bosses ? ' (a padlock: ' + t.bosses.need + ')' : ' (a small town)'), null, null, 0, async () => ({ town: t.name, bosses: t.bosses, menu, crop: cr, frames: await k.span(t0) }));
        log('  HELD', t.name, '| his map says', JSON.stringify(menu));
        await C().evaluate(() => { try { BohemiaHisMap.close(); } catch (e) {} }); await wait(800);
        /* a short tap on the same plate: what the phone says (rule 506(b): the door says so in a face's mouth) */
        await tap(P); await wait(2500);
        const ph = await phoneText(); const g = await k.glass();
        await step('a tap on ' + t.name + "'s plate", null, null, 0, async () => ({ phone: ph, said: g.said, buttons: g.buttons }));
        note['tap ' + t.name] = { phone: ph, said: g.said, menu }; saveNote();
        const back = await findText('button,div', '^(CLOSE|BACK|NOT NOW|×|✕)$'); if (back) { await tap(back); await wait(800); }
      }
    }

    if (PART === 'towns') {
      await step('LEAVE the first town', await leaveBtn(), async () => !(await C().evaluate(() => LOOP.open)), 20000);
      await wait(2500);
      const towns = await C().evaluate(() => { const bs = ctBases(); return Object.keys(bs).map(n => ({ name: n, x: bs[n].x | 0, y: bs[n].y | 0, tier: mapTierOf(n) })); });
      log('  the valley\'s towns', towns.length, JSON.stringify(towns.map(t => t.name + ':' + t.tier)));
      note.towns = [];
      for (const t of towns.slice(0, +(process.env.EYES_TOWNS || 20))) {
        await C().evaluate((t) => { try { loopOpenTown({ name: t.name, x: t.x, y: t.y, tier: t.tier }); } catch (e) {} }, t);
        const up = await until(async () => C().evaluate(() => !!(LOOP.frame && LOOP.frame.style.display === 'block' && LOOP.open)).catch(() => false), 30000);
        await wait(4500);
        const s = await settle();
        const info = s ? await s.f.evaluate(() => { const M = window.__TOWN_MIX_HERE ? JSON.parse(JSON.stringify(window.__TOWN_MIX_HERE)) : null; const at = {};
          const keys = (M && (M.boxes || []).concat(M.boarded || [])) || []; keys.forEach(kk => { try { const q = BohemiaSettlement.where(kk); if (q) at[kk] = [Math.round(q.x), Math.round(q.y)]; } catch (e) {} });
          return { mix: M, at }; }).catch(e => 'THREW ' + e) : null;
        const S = await step('the town of ' + t.name + ' (' + t.tier + ')', null, null, 0, async () => ({ up: !!up, frameAt: s && [Math.round(s.b.x), Math.round(s.b.y), Math.round(s.b.width), Math.round(s.b.height)], info }));
        /* the stall's shelf: does this town sell a dog (12/4zc) */
        let stall = null;
        if (info && info.mix && (info.mix.boxes || []).indexOf('stall') >= 0) { const b = await building('stall'); if (b) { await tap(b); await until(async () => !!(await sheet()), 10000); stall = await sheet(); await closeSheet(); } }
        note.towns.push({ name: t.name, tier: t.tier, up: !!up, pic: S.pic, frameAt: S.more && S.more.frameAt, mix: info && info.mix, at: info && info.at, stall: stall && stall.slice(0, 500), dog: !!(stall && /dog/i.test(stall)) });
        saveNote(); log('  ', t.name, JSON.stringify(info && info.mix && { boxes: info.mix.boxes, boarded: info.mix.boarded }), 'dog on the stall:', !!(stall && /dog/i.test(stall)));
        await C().evaluate(() => { try { loopClose(); } catch (e) {} });
        await until(async () => !(await C().evaluate(() => !!(LOOP.frame && LOOP.frame.style.display === 'block')).catch(() => true)), 20000); await wait(1500);
      }
    }

    if (PART === 'fight' && process.env.EYES_HIRE) {
      /* EYES 5: the stranger hires the hall's BEST man first (the first Hire on the sheet: a riot shield on the first town of K7QM9X) */
      await step('a finger on the hall', await building('hall'), async () => !!(await sheet()), 15000, async () => ({ sheet: await sheet() }));
      const s = await settle(); const hb = s && await s.f.evaluate(() => { const b = [...document.querySelectorAll('#sbody button.act')].filter(x => /Hire/i.test(x.textContent) && x.offsetParent !== null)[0]; if (!b) return null; b.setAttribute('data-eyes-first', '1'); return b.textContent.trim().slice(0, 60); }).catch(() => null);
      const hh = s && await s.f.$('[data-eyes-first="1"]'); const bb = hh && await hh.boundingBox();
      await step('HIRE the best (' + hb + ')', bb ? { x: bb.x + bb.width / 2, y: bb.y + bb.height / 2 } : null, null, 0, async () => ({ sheet: await sheet() }));
      await closeSheet();
    }
    if (PART === 'fight' && process.env.EYES_ROAD) {
      /* SEEDED, said so: a road card's fight (EYES_ROAD, e.g. toll_crew) handed over by the map's own door off the town's ground (the one
         driver's offTheTown and roadContactFight, the way PLUMBER's checks bring a road fight), so his own men get hurt */
      await step('LEAVE the town', await leaveBtn(), async () => !(await C().evaluate(() => LOOP.open)), 20000);
      await wait(3000);
      const D = require('./bohemia_drive_the_demo.js');
      await C().evaluate(D.offTheTown).catch(() => null);
      let handed = false; for (let i = 0; i < 40 && !handed; i++) { handed = await C().evaluate((e) => { try { return !!roadContactFight(e); } catch (_e) { return false; } }, { id: process.env.EYES_ROAD, name: process.env.EYES_ROAD.replace(/_/g, ' '), seq: 1 }).catch(() => false); if (!handed) await wait(1000); }
      note.road = { id: process.env.EYES_ROAD, handed };
      const e = await until(async () => findText('button', 'ENGAGE'), 8000); if (e) await tap(e);
    } else if (PART === 'fight') {
      await step('a finger on the board', await building('board'), async () => !!(await sheet()), 15000, async () => ({ sheet: await sheet() }));
      const s2 = await settle(); await tap(s2 && await where(s2.f, '#sbody .act.client')); await wait(1500);
      await step('TAKE IT', s2 && await where(s2.f, '#sbody .acts .act', 'take it'), null, 0, async () => ({ sheet: await sheet() }));
      await closeSheet();
      await step('LEAVE the town', await leaveBtn(), async () => !(await C().evaluate(() => LOOP.open)), 20000);
      await wait(3000);
      const jc = await where(page.mainFrame(), '#bohphone .jc'); await step('the job on his phone tapped', jc, null, 0);
    }
    if (PART === 'fight') {
      /* the road: cards answered the stranger's way (the last choice), a meet: ENGAGE */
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
      if (!ff) { log('  no fight came'); return; }
      const roster = async () => ff.evaluate(() => FIGHT.S.units.map(u => ({ id: u.id, name: u.name, side: u.side, hp: u.hp, max: u.hpMax, lv: typeof hurtLevel === 'function' ? hurtLevel(u) : null, dead: !!u.dead, down: !!u.down,
        shield: !!(u.shield || (u.gear && (u.gear.offhand || u.gear.shield))), kind: u.kind || u.type || null }))).catch(e => 'THREW ' + e);
      await step('the fight at the bell', null, null, 0, roster);
      const go = await findText('button,div', '^FIGHT$'); await step('FIGHT tapped (the lineup)', go, null, 0);
      await wait(2500);
      /* his first turn, before AUTO: every word and button on the glass (a shield's SHIELD WALL square, the perks' moves) */
      const firstTurn = await until(async () => ff.evaluate(() => { try { const u = FIGHT.current(); return u && u.side === "you" ? u.name : null; } catch (e) { return null; } }).catch(() => null), 30000);
      const words = await ff.evaluate(() => [...document.querySelectorAll('button, .sk, .skill, [data-skill], .sq')].filter(b => b.offsetParent !== null).map(b => (b.getAttribute('aria-label') || b.dataset.skill || b.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 30)).filter(Boolean)).catch(() => []);
      await step('his first turn: the squares on the glass', null, null, 0, async () => ({ who: firstTurn, squares: words, glass: await k.glass(), shieldWall: words.filter(w => /shield|wall/i.test(w)) }));
      /* EYES 5: up to four of his turns by hand before AUTO: the squares his phone offers each man (12/4b: a man with a shield has SHIELD
         WALL, two taps, a blue car-door mark over his bars); a SHIELD WALL square is tapped twice and the man cropped; else END TURN */
      note.turns = [];
      for (let i = 0; i < 4; i++) {
        const who = await ff.evaluate(() => { try { const u = FIGHT.current(); return u && u.side === 'you' ? { name: u.name, id: u.id, hp: u.hp, kind: u.kind || null, offhand: (u.offhand && (u.offhand.name || u.offhand.id)) || null } : null; } catch (e) { return null; } }).catch(() => null);
        if (!who) { await wait(2500); continue; }
        const g = await k.glass(); const sw = await findText('button,div', 'SHIELD ?WALL');
        const T = { who, buttons: g.buttons, shieldWall: !!sw }; note.turns.push(T); log('  HIS TURN', JSON.stringify(T).slice(0, 400));
        if (sw) { await tap(sw); await wait(700); const sw2 = await findText('button,div', 'SHIELD ?WALL|TAP IT AGAIN'); if (sw2) await tap(sw2); await wait(1500);
          T.walled = await ff.evaluate((id) => { const v = FIGHT.byId(id); return v ? { walled: !!(v.walled || v.wall || (v.fx && v.fx.wall)), ap: v.ap } : null; }, who.id).catch(() => null);
          const b = await ff.evaluate((id) => { const v = FIGHT.byId(id), cv = document.getElementById('cv'), r = cv.getBoundingClientRect(); try { const tall = manH(), ft = sy((dy(v) + .9) * UI.th); return { x: r.left + sx((dx(v) + .5) * UI.tw), feet: r.top + ft, head: r.top + ft - tall }; } catch (e) { return null; } }, who.id).catch(() => null);
          if (b) { const fb2 = await k.box(ff), tall = b.feet - b.head; T.crop = await crop('shield wall ' + who.name, fb2.x + b.x - tall, fb2.y + b.head - tall * 0.6, tall * 2, tall * 2); }
          await k.shot('shield wall ' + who.name); saveNote(); }
        const et = await findText('button,div', '^END TURN$'); if (et) { await tap(et); await wait(2500); } else break;
      }
      saveNote();
      const au = await where(page.mainFrame(), '[aria-label=auto]'); const auOn = await page.evaluate(() => { const b = document.querySelector('[aria-label=auto]'); return b ? b.classList.contains('on') : null; }).catch(() => null);
      if (!auOn && au) await tap(au);
      /* the fight plays: who is hurt, every 1.5 s; the first of his and of theirs bloodied, cropped */
      const fbox = await k.box(ff); const got = {}; const T0 = Date.now(); note.hurt = [];
      while (Date.now() - T0 < 240000) {
        const st = await ff.evaluate(() => { const cv = document.getElementById('cv'); const r = cv.getBoundingClientRect(); const o = [];
          FIGHT.S.units.forEach(v => { if (v.dead) return; const lv = hurtLevel(v); if (!lv) return; let b = null; try { const tall = manH(), ft = sy((dy(v) + .9) * UI.th); b = { x: r.left + sx((dx(v) + .5) * UI.tw), feet: r.top + ft, head: r.top + ft - tall, hw: tall * 0.42 }; } catch (e) {}
            o.push({ id: v.id, name: v.name, side: v.side, lv, hp: v.hp, max: v.hpMax, b }); }); return { over: !!FIGHT.S.over, result: FIGHT.S.result, hurt: o }; }).catch(() => null);
        if (!st) break;
        for (const side of ['you', 'them']) for (const lv of [1, 2]) { const key = side + lv; if (got[key]) continue; const v = st.hurt.find(h => h.side === side && h.lv === lv && h.b); if (!v) continue;
          got[key] = true; const b = v.b, tall = b.feet - b.head;
          const c1 = await crop('hurt ' + key + ' ' + v.name, fbox.x + b.x - tall, fbox.y + b.head - tall * 0.4, tall * 2, tall * 1.8);
          const ph = await page.$('#bohphone'); const pb = ph && await ph.boundingBox(); const c2 = pb ? await crop('the phone at hurt ' + key, pb.x, pb.y, pb.width, Math.min(pb.height, 260)) : null;
          const full = await k.shot('hurt ' + key + ' ' + v.name);
          note.hurt.push({ key, name: v.name, side, lv, hp: v.hp, max: v.max, crop: c1, phone: c2, full, atSecs: Math.round((Date.now() - T0) / 1000) }); saveNote(); log('  HURT', key, v.name, v.hp + '/' + v.max, c1, c2); }
        if (st.over) { note.result = st.result; break; }
        await wait(1500);
      }
      await step('the fight over (' + note.result + ')', null, null, 0, roster);
      const sp = await until(async () => { const s = k.spoils(); return s && await s.evaluate(() => window.BohemiaAftermath && BohemiaAftermath.state().on).catch(() => false) ? s : null; }, 60000);
      await step('the end screen', null, null, 0, async () => sp ? sp.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').slice(0, 700)) : 'NO END SCREEN');
    }
  } catch (e) { log('THE WALK THREW', String(e && e.stack || e).slice(0, 400)); k.trouble.push({ kind: 'TOOL', at: 'the walk', e: String(e).slice(0, 200) }); }
  saveNote();
  const r = await k.finish();
  console.log('DONE steps', r.steps.length, 'errors', r.errs.length, 'trouble', JSON.stringify(r.trouble).slice(0, 600), 'acts', r.acts.length);
})();
