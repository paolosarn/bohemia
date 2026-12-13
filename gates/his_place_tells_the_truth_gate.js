#!/usr/bin/env node
/* HIS PLACE TELLS THE TRUTH, SELLS FOOD AND GIVES WORK (HOME BASE FOURTEEN 12/13/26; VAMILY rule 639(b)(c), ask rows 1134, 1135;
   record records/BOHEMIA_HOME_BASE_FOURTEEN_THE_BUILD_SCREEN_12_13_26.md). Paolo 12/13: 'It doesn't like recognize that a building's
   already there. It keeps saying build more, and then I click it, and then it gives me things to switch it out to, or I don't see the
   upgrade button'; 'I pull up to my own settlement and I can't even buy a single thing of food or medicine'; 'When can I get jobs at my
   settlement?'
   S1 ONE homeFill in the settlement screen (two of them made the rank button read MAKE IT {WHAT})
   S2 the work table: every row a kind the map plays, a client with a name and a look, {pay} in its words; one row open the day he plants
   S3 the work engine: a bare place has a job; a held one is not offered twice; the gate grows with the place; a boss opens his row
   S4 the ranks: every build that makes something (garden, tank, pump, fields, solar) and the stall rank in three, over the floor, each
      rank's 'more' or 'stock' read where it pays (the morning, the stall's shelf)
   S5 no BUILD MORE on a built thing's sheet; CLEAR asks once; the desk marks a kind that stands as YOURS
   ON THE DEMO, real taps, upright, sideways and his 1920x1080 laptop (standing screen law 17):
   L1 PLANTED, NOTHING BUILT: a stall stands, a tap on it sells food and meds (BUY rows); somebody stands at his gate with work, a tap
      on him is his job in his mouth with Take it; Take it puts it in the map's held jobs
   L2 a garden bought off an empty plot by a real tap; the night; back in: the desk never offers the garden as new (YOURS), a tap on its
      tile opens the garden's own sheet
   L3 every built thing's sheet: a rank row on the glass (MAKE IT ..., GOING UP or AS BIG AS IT GETS), no '{' in any word, no BUILD MORE
   L4 CLEAR asks once: one tap, a question and KEEP IT; KEEP IT and the building still stands
   L5 a rank bought on the garden by a real tap: the purse pays, the row says GOING UP
   node gates/his_place_tells_the_truth_gate.js [--static] [--only phone_portrait|phone_landscape|widescreen] */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined && x !== '' ? '  [' + x + ']' : '')); };
const J = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const SCREEN = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_SETTLEMENT_SCREEN.html'), 'utf8');
const MAP = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_CITY_WORLD.html'), 'utf8');
const HB = J('records/target/bb/home_base.json'), HJ = J('records/target/bb/home_jobs.json'), JK = J('records/target/BOHEMIA_JOB_KINDS.json');

/* ---- S1 ---- */
{ const n = (SCREEN.match(/function homeFill\s*\(/g) || []).length;
  ok('S1 one homeFill in the settlement screen (' + n + ')', n === 1); }
/* ---- S2 ---- */
{ const bad = []; (HJ.jobs || []).forEach(r => { if (!JK.kinds[r.kind]) bad.push(r.id + ' kind ' + r.kind); if (!r.client || !r.client.name || !r.client.look) bad.push(r.id + ' client');
    if (!/\{pay\}/.test(r.says || '')) bad.push(r.id + ' {pay}'); if (!(r.pay > 0) || !(r.skulls >= 1)) bad.push(r.id + ' pay/skulls'); });
  const open0 = (HJ.jobs || []).filter(r => !r.need || !Object.keys(r.need).length).length;
  ok('S2 the work at his place: ' + (HJ.jobs || []).length + ' rows, every kind the map plays, a face and {pay}; ' + open0 + ' open the day he plants', bad.length === 0 && open0 >= 1 && HJ.draft === true, bad.join(', ')); }
/* ---- S3 ---- */
{ const E = require(path.join(ROOT, 'engine/bohemia_home_jobs.js')); E.setData(HJ);
  const bare = E.deal({ standing: 0, ranks: 0, verbs: {} }, 1, {}), grown = E.deal({ standing: 8, ranks: 4, verbs: {} }, 1, {});
  const held = bare.length ? E.deal({ standing: 0, ranks: 0, verbs: {} }, 1, { held: [bare[0].id] }) : [];
  const boss = E.deal({ standing: 0, ranks: 0, verbs: { open: 1 } }, 1, {});
  ok('S3 the work engine: bare ' + bare.length + ' (' + bare.map(o => o.base).join(',') + '), grown ' + grown.length + ', held ' + (held[0] && held[0].base) + ', the Tap beaten ' + (boss[0] && boss[0].base),
    bare.length === 1 && bare[0].home && /-w\d+$/.test(bare[0].id) && grown.length === 3 && held.every(o => o.base !== bare[0].base) && boss[0] && boss[0].base === 'home-the-pump-house'); }
/* ---- S4 ---- */
{ const R = (HB.ranks && HB.ranks.things) || {}, floor = +(HB.ranks.floor && HB.ranks.floor.value) || 0, bad = [];
  ['garden', 'tank', 'pump', 'field', 'solar', 'stall'].forEach(id => { const t = R[id]; if (!t) { bad.push(id + ' missing'); return; }
    if (!t.ranks || t.ranks.length !== 3 || !t.names || t.names.length !== 3) bad.push(id + ' three');
    t.ranks.slice(1).forEach(r => { if (!((r.cost | 0) >= floor) || !((r.days | 0) >= 1)) bad.push(id + ' cost/days'); if (!r.more && !r.stock) bad.push(id + ' does nothing'); }); });
  const paid = /__RANKED_BUILDS_PAY__/.test(MAP) && /homeRankEff\(L\.id\)/.test(MAP), shelf = /__HIS_STALL__/.test(SCREEN) && /\.stock/.test(SCREEN);
  ok('S4 the builds that make something rank in three over the ' + floor + ' floor, and each rank pays (the morning ' + paid + ', the stall\'s shelf ' + shelf + ')', bad.length === 0 && paid && shelf, bad.join(', ')); }
/* ---- S5 ---- */
{ const sheets = SCREEN.slice(SCREEN.indexOf('function homeThingSheet('), SCREEN.indexOf('function homeCoolSheet('));
  const place = SCREEN.slice(SCREEN.indexOf('function homePlaceSheet('), SCREEN.indexOf('function homeSupplies('));
  ok('S5 no BUILD MORE on a built thing\'s or his own building\'s sheet; CLEAR asks once (homeClearAsk); the desk marks what stands (data-yours)',
    !/'BUILD MORE'/.test(sheets) && !/'BUILD MORE'/.test(place) && /function homeClearAsk\(/.test(SCREEN) && /dataset\.yours/.test(SCREEN)); }

if (process.argv.includes('--static')) { console.log('\n' + pass + '/' + fail); process.exit(fail ? 1 : 0); }

/* ---------------- ON THE DEMO ---------------- */
(async () => {
  const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const { throughTheTitle } = require(path.join(ROOT, 'tools/bohemia_through_the_title.js'));
  const only = (() => { const i = process.argv.indexOf('--only'); return i > 0 ? process.argv[i + 1] : null; })();
  const PROFS = ['phone_portrait', 'phone_landscape', 'widescreen'].filter(p => !only || p === only);
  const OUT = path.join(ROOT, 'records/target/home_base_fourteen'); fs.mkdirSync(OUT, { recursive: true });
  for (const prof of PROFS) {
    const d = await drive.open({ profile: prof, keepCards: true, fog: false, beforeTap: async (pg) => {
      for (let i = 0; i < 120; i++) { if (await pg.evaluate(() => !!window.__LOAD_READY && !!document.getElementById('title')).catch(() => false)) break; await pg.waitForTimeout(250); }
      await pg.waitForTimeout(1500); await throughTheTitle(pg); await pg.waitForTimeout(1800); } });
    const P = d.page, F = d.fr, tag = ' (' + prof + ')';
    const press = async (x, y) => { if (prof === 'widescreen') await P.mouse.click(x, y); else await P.touchscreen.tap(x, y); };
    for (let i = 0; i < 80; i++) { if (await F.evaluate(() => !!(window.BohemiaHome && BohemiaHome.data() && window.BohemiaHomeMap && window.LOOP && LOOP.start && window.BohemiaHomeJobs && BohemiaHomeJobs.data())).catch(() => false)) break; await P.waitForTimeout(250); }
    await P.evaluate(() => { try { if (window.BohemiaCrashbox && BohemiaCrashbox.setHints) BohemiaCrashbox.setHints(false); } catch (e) {} });
    /* his day-52 company, his place planted next to him, nothing built */
    await F.evaluate(() => { try { loopClose(); } catch (e) {} DAY.day = 52; try { loopSettleBats(40000, 'gate: day 52'); } catch (e) {}
      const x0 = city.x, y0 = city.y; let at = null;
      for (let r = 2; r < 30 && !at; r++) for (let dy = -r; dy <= r && !at; dy++) for (let dx = -r; dx <= r; dx++) { const x = x0 + dx, y = y0 + dy; if (!cityWalkable(x, y)) continue; const ch = BohemiaHomeMap.choose(x, y); if (ch && ch.g && ch.g.ok) { at = [ch.x, ch.y]; break; } }
      BohemiaHomeMap.plantAt(at[0], at[1]); const w = wagonGet() || {}; w.tape = 60; w.food = 40; wagonPut(w); T.min = 11 * 60; homeSave(); });
    const walkIn = async () => {
      await F.evaluate(() => { try { loopClose(); } catch (e) {} const bs = ctBases(), n = BohemiaBetween.mine(), t = { name: n, x: bs[n].x, y: bs[n].y, tier: mapTierOf(n) }; city.x = t.x; city.y = t.y; loopOpenTown(t); });
      let fr = null; for (let i = 0; i < 80 && !fr; i++) { await P.waitForTimeout(400); for (const x of P.frames()) if (/SETTLEMENT/.test(x.url()) && await x.evaluate(() => { try { return BohemiaSettlement.ready() && !!(window.__HOME_DESK && __HOME_DESK.home && __HOME_DESK.home.planted) && !!(window.__HOME_FEED && __HOME_FEED.on); } catch (e) { return false; } }).catch(() => false)) { fr = x; break; } }
      if (!fr) return null;
      for (let i = 0; i < 12; i++) { const b = await fr.evaluate(() => { const a = document.getElementById('arrive'); if (!a || !a.classList.contains('on')) return null; const r = a.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }).catch(() => null);
        if (!b) break; const fb0 = await (await fr.frameElement()).boundingBox(); await press(fb0.x + b[0], fb0.y + b[1]); await P.waitForTimeout(900); }
      await P.waitForTimeout(2500); return fr; };
    let fr = await walkIn(); if (!fr) { ok('L1 his place opened' + tag, false); await d.close(); continue; }
    let fb = await (await fr.frameElement()).boundingBox();
    const tapAt = async (x, y) => { await press(fb.x + x, fb.y + y); await P.waitForTimeout(1400); };
    const tapKey = async (k) => { const w = await fr.evaluate(k => { const x = BohemiaSettlement.where(k); return x ? [x.x, x.y] : null; }, k); if (!w) return false; await tapAt(w[0], w[1]); return true; };
    const tapSel = async (sel) => { const b = await fr.evaluate(s => { const e = [].slice.call(document.querySelectorAll(s)).filter(x => { const r = x.getBoundingClientRect(); return r.width > 2 && r.height > 2; })[0]; if (!e) return null; e.scrollIntoView({ block: 'nearest' }); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, (e.innerText || '').replace(/\s+/g, ' ').trim(), !!e.disabled]; }, sel);
      if (!b) return null; await tapAt(b[0], b[1]); return { text: b[2], off: b[3] }; };
    const close = async () => { await fr.evaluate(() => { try { BohemiaSettlement._hide(); } catch (e) {} }); await P.waitForTimeout(500); };
    const sheet = () => fr.evaluate(() => { const b = document.getElementById('sbody'); return b ? b.innerText.replace(/\s+/g, ' ').trim() : ''; });
    const onGlass = (sel) => fr.evaluate(s => { const e = document.querySelector(s); if (!e) return false; const r = e.getBoundingClientRect(); return r.width > 2 && r.top >= 0 && r.bottom <= innerHeight + 1 && r.left >= 0 && r.right <= innerWidth + 1; }, sel);
    const shot = async (n) => { try { await P.screenshot({ path: path.join(OUT, 'after_' + n + '_' + prof + '.jpg'), type: 'jpeg', quality: prof === 'widescreen' ? 62 : 78, scale: 'css' }); } catch (e) {} };
    /* L1 the stall and the work, nothing built */
    await shot('01_his_place_planted');
    const keys = await fr.evaluate(() => BohemiaSettlement.order());
    const st = keys.includes('stall') && await tapKey('stall'), stTxt = st ? await sheet() : '';
    const buys = await fr.evaluate(() => [].slice.call(document.querySelectorAll('#sbody .stline')).map(l => (l.innerText || '').replace(/\s+/g, ' ')).filter(t => /BUY/.test(t)));
    await shot('02_his_stall');
    ok('L1 PLANTED, NOTHING BUILT: a stall stands (' + keys.join(',') + '); a tap on it sells food and meds' + tag, !!st && buys.some(t => /food/i.test(t)) && buys.some(t => /meds/i.test(t)), stTxt.slice(0, 160));
    await close();
    const ask = await fr.evaluate(() => (window.__HOME_ASKERS_AT ? __HOME_ASKERS_AT() : []).filter(a => a.x > 0 && a.y > 0));
    let took = null;
    if (ask.length) { await tapAt(ask[0].x, ask[0].y); const said = await sheet(); await shot('03_a_neighbour_with_work');
      const t = await tapSel('#sbody .act[data-take="1"]'); await P.waitForTimeout(800);
      took = await F.evaluate(() => (LOOP.held || []).map(h => h.id).filter(id => /^home-/.test(id)));
      ok('L1b somebody at his gate with work (' + ask.map(a => a.name).join(', ') + '); his tap: "' + said.slice(0, 120) + '"; Take it -> the map holds ' + JSON.stringify(took) + tag, !!t && took.length >= 1); }
    else ok('L1b somebody at his gate with work' + tag, false, 'nobody stands at his gate');
    await close();
    /* L2 a garden off an empty plot, the night, back in */
    await tapKey('build'); await P.waitForTimeout(400);
    let g = await tapSel('#sbody .act[data-build="garden"]:not([disabled])');
    if (!g) { await tapSel('#sbody .act.hmore'); await P.waitForTimeout(600); g = await tapSel('#sbody .act[data-build="garden"]:not([disabled])'); }
    await close();
    await F.evaluate(() => { try { loopClose(); } catch (e) {} const bk = lotBookFor(BohemiaBetween.mine()); try { DAY.day++; lotWake(); } catch (e) {} for (const k in bk.lots) bk.lots[k].done = true; homeSave(); });
    fr = await walkIn(); fb = await (await fr.frameElement()).boundingBox();
    await tapKey('build'); await P.waitForTimeout(400); await tapSel('#sbody .act.hmore'); await P.waitForTimeout(700);
    const gt = await fr.evaluate(() => { const e = document.querySelector('#sbody .act[data-build="garden"]'); return e ? { yours: e.dataset.yours || null, t: (e.innerText || '').replace(/\s+/g, ' ').trim() } : null; });
    await shot('04_the_desk_knows_what_stands');
    const g2 = gt && gt.yours ? await tapSel('#sbody .act[data-build="garden"]') : null; const gs = g2 ? await sheet() : '';
    ok('L2 a garden bought by a real tap ("' + (g && g.text) + '"); the night; the desk says "' + (gt && gt.t) + '" and a tap opens the garden: "' + gs.slice(0, 90) + '"' + tag,
      !!g && !!gt && !!gt.yours && /garden/i.test(gs) && !/what goes (up|here)/i.test(gs));
    /* L3 every built thing's sheet */
    await close(); const doors = await fr.evaluate(() => (window.__HOME_DOORS || []).concat(BohemiaSettlement.order().filter(k => k === 'stall' || k === 'arms' || k === 'clinic')));
    const badL3 = []; let n3 = 0;
    for (const k of doors) { if (!(await tapKey(k))) continue; n3++; const txt = await sheet(), row = await onGlass('#sbody .hrank');
      if (/\{[a-z]+\}/i.test(txt)) badL3.push(k + ' has {'); if (/BUILD MORE/.test(txt)) badL3.push(k + ' BUILD MORE'); if (!row) badL3.push(k + ' no rank row on the glass');
      if (n3 === 1) await shot('05_a_built_thing'); await close(); }
    ok('L3 every built thing\'s sheet (' + n3 + '): a rank row on the glass, no {word}, no BUILD MORE' + tag, n3 >= 2 && badL3.length === 0, badL3.join('; '));
    /* L4 CLEAR asks once */
    const gk = await fr.evaluate(() => (window.__HOME_DOORS || [])[0]); await tapKey(gk);
    const c1 = await tapSel('#sbody .act[data-home="clear"]'), q = await sheet(); await shot('06_clear_asks');
    const keep = await tapSel('#sbody .act[data-home="keep"]'); const still = await F.evaluate(() => Object.keys(lotBookFor(BohemiaBetween.mine()).lots).length);
    ok('L4 CLEAR asks once ("' + q.slice(0, 80) + '"), KEEP IT keeps it (' + still + ' standing)' + tag, !!c1 && !!keep && still >= 2);
    await close();
    /* L5 a rank on the garden */
    const gk2 = await fr.evaluate(() => { const L = window.parent.lotBookFor(window.parent.BohemiaBetween.mine()).lots; for (const k in L) if (L[k].id === 'garden') return 'h' + parseInt(k, 10); return null; });
    await tapKey(gk2); const b0 = await F.evaluate(() => BohemiaPurse.balance(purseGet(), 'electricity'));
    const up = await tapSel('#sbody .act.hrank[data-rank="up"]'); await P.waitForTimeout(700);
    const b1 = await F.evaluate(() => BohemiaPurse.balance(purseGet(), 'electricity')), now = await fr.evaluate(() => { const e = document.querySelector('#sbody .act.hrank'); return e ? e.dataset.rank + ' ' + (e.innerText || '').replace(/\s+/g, ' ') : null; });
    await shot('07_the_garden_goes_up_a_rank');
    ok('L5 a real tap on the garden\'s "' + (up && up.text) + '": the purse ' + b0 + ' -> ' + b1 + ', the row "' + now + '"' + tag, !!up && b1 < b0 && /^going/.test(now || ''));
    await d.close();
  }
  console.log('\n' + pass + '/' + fail); process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
