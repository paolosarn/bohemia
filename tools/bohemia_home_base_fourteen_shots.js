#!/usr/bin/env node
/* HOME BASE FOURTEEN 12/13/26 (VAMILY rule 639(b)(c), ask rows 1134 and 1135): PLAY HIS PLACE FROM A LATE SAVE LIKE HIS AND
   PHOTOGRAPH EVERY CASE HE NAMED.
   Paolo 12/13: 'It doesn't like recognize that a building's already there. It keeps saying build more, and then I click it, and
   then it gives me things to switch it out to, or I don't see the upgrade button.' 'I pull up to my own settlement and I can't even
   buy a single thing of food or medicine.' 'When can I get jobs at my settlement?'
   HIS STATE: day 52, 40,000 batteries, him and nine hired killers (ENDGAME ONE's company). His place planted near him; then on his
   own place, by REAL TAPS on the demo at phone size: the desk (the open ground), a build bought off it, the night passes, the desk
   again (does it know what stands?), every built thing's sheet (its rank, its NEXT, BUILD MORE), the desk BUILD MORE opens, the
   stall, the board. Every visible word read back.
   Writes records/target/home_base_fourteen/<tag>_<n>_<what>_<profile>.jpg and <tag>_words_<profile>.json.
   node tools/bohemia_home_base_fourteen_shots.js --tag before|after [--only phone_portrait|phone_landscape|widescreen] */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(ROOT, 'records/target/home_base_fourteen');
fs.mkdirSync(OUT, { recursive: true });
const arg = n => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };
const TAG = arg('--tag') || 'before', NAME = arg('--name') || 'LOS PERROS';
const PROFS = ['phone_portrait', 'phone_landscape', 'widescreen'].filter(p => !arg('--only') || p === arg('--only'));
const HIRES = [['THE ROAD KNIGHT', 'hedge_knight', 9], ['THE BLADE', 'swordmaster', 8], ['THE GUN FOR HIRE', 'sellsword', 9], ['OLD SARGE', 'retired_soldier', 8],
  ['WILD ONE', 'wildman', 8], ['THE PIT', 'gladiator', 8], ['THE HUNTER', 'hunter', 8], ['THE BUTCHER', 'butcher', 7], ['THE MASON', 'mason', 7]];

async function words(P) {
  const out = [];
  for (const f of P.frames()) { try { const t = await f.evaluate(() => { const r = []; const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let n; while ((n = w.nextNode())) { const s = n.textContent.trim(); if (!s) continue; const e = n.parentElement; if (!e) continue; const cs = getComputedStyle(e);
        if (cs.display === 'none' || cs.visibility === 'hidden' || /^(SCRIPT|STYLE)$/.test(e.tagName)) continue; const b = e.getBoundingClientRect(); if (b.width < 1 || b.height < 1) continue; r.push(s); }
      return r; }); out.push(...t.map(s => s.slice(0, 160))); } catch (e) {} }
  return out;
}
/* the sheet's buttons as he sees them: label, small line, greyed or not, on the glass or not */
async function acts(fr) {
  return fr.evaluate(() => [].map.call(document.querySelectorAll('#sbody button, #sbody .act'), b => { const r = b.getBoundingClientRect();
    return { t: (b.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 80), off: !!b.disabled || b.classList.contains('off') || b.getAttribute('aria-disabled') === 'true',
      build: b.dataset.build || null, place: b.dataset.place || null, home: b.dataset.home || null, rank: b.dataset.rank || null, on: r.width > 2 && r.height > 2 && r.bottom > 0 && r.top < innerHeight }; })).catch(() => []);
}
async function run(prof) {
  const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const { throughTheTitle } = require(path.join(ROOT, 'tools/bohemia_through_the_title.js'));
  const d = await drive.open({ profile: prof, keepCards: true, fog: false, beforeTap: async (pg) => {
    for (let i = 0; i < 120; i++) { if (await pg.evaluate(() => !!window.__LOAD_READY && !!document.getElementById('title')).catch(() => false)) break; await pg.waitForTimeout(250); }
    await pg.waitForTimeout(1500); await throughTheTitle(pg); await pg.waitForTimeout(1800);
    for (let i = 0; i < 40; i++) { if (await pg.$('#newconame')) break; await pg.waitForTimeout(250); }
    const inp = await pg.$('#newconame'); if (inp) { await inp.fill(NAME); await pg.evaluate(() => document.getElementById('newconame').blur()); await pg.waitForTimeout(400); } } });
  const P = d.page, F = d.fr, said = {}, log = { prof, cases: {} };
  const errs = []; P.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  const press = async (x, y) => { if (prof === 'widescreen') await P.mouse.click(x, y); else await P.touchscreen.tap(x, y); };   /* his laptop has a mouse (standing screen law 17) */
  for (let i = 0; i < 80; i++) { if (await F.evaluate(() => !!(window.BohemiaHome && BohemiaHome.data() && window.BohemiaHomeMap && window.LOOP && LOOP.start)).catch(() => false)) break; await P.waitForTimeout(250); }
  await P.evaluate(() => { try { if (window.BohemiaCrashbox && BohemiaCrashbox.setHints) BohemiaCrashbox.setHints(false); } catch (e) {} });
  let n = 0; const shot = async (what) => { const k = String(++n).padStart(2, '0'); await P.screenshot({ path: path.join(OUT, TAG + '_' + k + '_' + what + '_' + prof + '.jpg'), type: 'jpeg', quality: 80, scale: 'css' }); said[k + '_' + what] = await words(P); return k; };
  /* HIS STATE: day 52, 40,000 batteries, ten men; his place planted near him (nothing built yet) */
  log.state = await F.evaluate(([H]) => { try { loopClose(); } catch (e) {}
    localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
    try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
    DAY.day = 52; try { loopSettleBats(40000, 'HOME BASE FOURTEEN: his day 52'); } catch (e) {}
    try { const R = BohemiaRenown, sc = R.score(); if (2700 - sc) R.add(2700 - sc, 'HOME BASE FOURTEEN: a day-52 company', 'hb14-seed'); } catch (e) {}
    const x0 = city.x, y0 = city.y; let at = null;
    for (let r = 2; r < 30 && !at; r++) for (let dy = -r; dy <= r && !at; dy++) for (let dx = -r; dx <= r; dx++) { const x = x0 + dx, y = y0 + dy; if (!cityWalkable(x, y)) continue; const ch = BohemiaHomeMap.choose(x, y); if (ch && ch.g && ch.g.ok) { at = [ch.x, ch.y]; break; } }
    BohemiaHomeMap.plantAt(at[0], at[1]); const w = wagonGet() || {}; w.tape = 60; w.food = 40; wagonPut(w);
    T.min = 11 * 60; homeSave(); const bs = ctBases(), m = BohemiaBetween.mine(); city.x = bs[m].x; city.y = bs[m].y + 3; try { render(); } catch (e) {}
    return { day: DAY.day, bats: loopBats(), men: crewCount(), home: m }; }, [HIRES]);
  await P.waitForTimeout(2000);
  const walkIn = async () => {
    await F.evaluate(() => { try { loopClose(); } catch (e) {} const bs = ctBases(), n = BohemiaBetween.mine(), t = { name: n, x: bs[n].x, y: bs[n].y, tier: mapTierOf(n) }; city.x = t.x; city.y = t.y; loopOpenTown(t); });
    let fr = null; for (let i = 0; i < 80 && !fr; i++) { await P.waitForTimeout(400); for (const x of P.frames()) if (/SETTLEMENT/.test(x.url()) && await x.evaluate(() => { try { return BohemiaSettlement.ready() && !!(window.__HOME_DESK && __HOME_DESK.home && __HOME_DESK.home.planted) && !!(window.__HOME_FEED && __HOME_FEED.on); } catch (e) { return false; } }).catch(() => false)) { fr = x; break; } }
    if (!fr) return null;
    for (let i = 0; i < 40; i++) { if (await fr.evaluate(() => !!document.getElementById('arrive')).catch(() => false)) break; await P.waitForTimeout(150); }
    /* the walk round (632(c)): his man's bubble, tapped through, as he would */
    for (let i = 0; i < 12; i++) { const b = await fr.evaluate(() => { const a = document.getElementById('arrive'); if (!a || !a.classList.contains('on')) return null; const r = a.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }).catch(() => null);
      if (!b) break; const fb0 = await (await fr.frameElement()).boundingBox(); await press(fb0.x + b[0], fb0.y + b[1]); await P.waitForTimeout(900); }
    await P.waitForTimeout(2500); return fr;
  };
  let fr = await walkIn(); if (!fr) { console.log(prof + ': his place did not open'); await d.browser.close(); return; }
  await shot('his_place_planted');
  let fb = await (await fr.frameElement()).boundingBox();
  const tapAt = async (x, y) => { await press(fb.x + x, fb.y + y); await P.waitForTimeout(1500); };
  const tapKey = async (k) => { const w = await fr.evaluate(k => { const x = BohemiaSettlement.where(k); return x ? [x.x, x.y] : null; }, k); if (!w) return false; await tapAt(w[0], w[1]); return true; };
  const tapAct = async (pred) => { const b = await fr.evaluate(src => { const f = new Function('b', 'return (' + src + ')(b)'); const L = [].slice.call(document.querySelectorAll('#sbody button, #sbody .act')).filter(b => { const r = b.getBoundingClientRect(); return r.width > 2 && f(b); });
      if (!L.length) return null; L[0].scrollIntoView({ block: 'nearest' }); const r = L[0].getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, (L[0].innerText || '').replace(/\s+/g, ' ').trim()]; }, pred.toString());
    if (!b) return null; await tapAt(b[0], b[1]); return b[2]; };
  const close = async () => { const c = await fr.evaluate(() => { const e = document.getElementById('close'); if (!e) return null; const r = e.getBoundingClientRect(); return r.width > 2 ? [r.left + r.width / 2, r.top + r.height / 2] : null; }); if (c) { await tapAt(c[0], c[1]); } else await fr.evaluate(() => { try { BohemiaSettlement._hide(); } catch (e) {} }); await P.waitForTimeout(500); };
  const sheetText = () => fr.evaluate(() => { const b = document.getElementById('sbody'); return b ? b.innerText.replace(/\s+/g, ' ').trim().slice(0, 600) : ''; });
  const keys = async () => fr.evaluate(() => { try { return BohemiaSettlement.order(); } catch (e) { return []; } });
  const feed = async () => fr.evaluate(() => { const F = window.__HOME_FEED || {}; const o = {}; for (const n in (F.slots || {})) o[n] = F.slots[n].key + (F.slots[n].id ? ':' + F.slots[n].id : ''); return { cam: F.cam, slots: o }; });
  log.keys0 = await keys();
  /* CASE 1: the open ground (BUILD) on his bare place: the first desk */
  await tapKey('build'); let k = await shot('desk_bare'); log.cases[k] = { what: 'the desk, nothing built', sheet: await sheetText(), acts: await acts(fr) };
  /* buy one off it by a real tap: the first that is not greyed */
  const bought1 = await tapAct(b => !!b.dataset.build && !b.disabled && !b.classList.contains('off') && !b.dataset.locked);
  log.bought1 = bought1; await P.waitForTimeout(1200); k = await shot('after_first_buy'); log.cases[k] = { what: 'right after the first buy', sheet: await sheetText() };
  await close();
  /* MORE builds through the same desk, by real taps (MORE first): a second of what stands, the shed (it ranks), the vendor stall
     (the stall's door), the training yard (one of his own buildings) */
  for (const want of ['garden', 'shed', 'stall', 'yard']) {
    await tapKey('build'); await P.waitForTimeout(500);
    const more = await tapAct(b => b.classList.contains('hmore')); if (more) await P.waitForTimeout(800);
    const row = await fr.evaluate(w => { const b = document.querySelector('#sbody [data-build="' + w + '"], #sbody [data-place="' + w + '"]'); return b ? (b.innerText || '').replace(/\s+/g, ' ').trim() + (b.disabled ? ' [GREYED]' : '') + (b.dataset.locked ? ' [LOCKED]' : '') : null; }, want);
    const got = await tapAct(new Function('b', 'return b.dataset.build === "' + want + '" || b.dataset.place === "' + want + '"'));
    await P.waitForTimeout(600); const after = await sheetText();
    (log.bought = log.bought || []).push({ want, row, tapped: got, said: after.slice(0, 160) }); await close();
  }
  /* the night passes on the map (the map's own morning finishes them) and he walks back in */
  log.night = await F.evaluate(() => { try { loopClose(); } catch (e) {} const bk = lotBookFor(BohemiaBetween.mine()); const before = Object.keys(bk.lots).map(k => bk.lots[k].id + (bk.lots[k].done ? '*' : ''));
    try { for (let i = 0; i < 2; i++) { DAY.day++; lotWake(); } } catch (e) {} for (const kk in bk.lots) bk.lots[kk].done = true; homeSave();
    return { before, after: Object.keys(bk.lots).map(k => bk.lots[k].id + (bk.lots[k].done ? '*' : '')), places: (BohemiaHomeMap.state().places || []).map(p => p.id) }; });
  fr = await walkIn(); fb = await (await fr.frameElement()).boundingBox();
  await shot('his_place_built');
  log.keys1 = await keys();
  /* CASE 2: the open ground again, with buildings standing: does it know what stands? */
  await tapKey('build'); k = await shot('desk_with_builds'); log.cases[k] = { what: 'the desk, builds standing', sheet: await sheetText(), acts: await acts(fr) };
  const more2 = await tapAct(b => b.classList.contains('hmore')); if (more2) { k = await shot('desk_more'); log.cases[k] = { what: 'MORE on the desk', sheet: await sheetText(), acts: await acts(fr) }; }
  await close();
  /* CASE 3: every built thing's sheet: its rank, its NEXT, BUILD MORE */
  const things = await fr.evaluate(() => (window.__HOME_DOORS || []).slice());
  for (const hk of things.slice(0, 6)) {
    if (!(await tapKey(hk))) continue; k = await shot('sheet_' + hk); log.cases[k] = { what: 'a built thing: ' + hk, sheet: await sheetText(), acts: await acts(fr) };
    const bm = await tapAct(b => b.dataset.home === 'more');
    if (bm && hk === things[0]) { k = await shot('build_more_from_' + hk); log.cases[k] = { what: 'BUILD MORE off a built thing ' + hk, sheet: await sheetText(), acts: await acts(fr) }; }
    await close();
  }
  /* CASE 3b: a rank up by a real tap on the first sheet that offers one */
  for (const hk of things) { if (!(await tapKey(hk))) continue; const r = await fr.evaluate(() => { const b = document.querySelector('#sbody .hrank'); return b ? { t: (b.innerText || '').replace(/\s+/g, ' ').trim(), rank: b.dataset.rank } : null; });
    if (r && r.rank === 'up') { k = await shot('rank_offer_' + hk); log.cases[k] = { what: 'the rank row on ' + hk, sheet: await sheetText(), acts: await acts(fr) };
      await tapAct(b => b.dataset.rank === 'up'); await P.waitForTimeout(900); k = await shot('rank_bought_' + hk); log.cases[k] = { what: 'after the rank tap on ' + hk, sheet: await sheetText(), acts: await acts(fr) }; await close(); break; }
    await close(); }
  /* CASE 4: on the camera, a tap on every plot: what answers on a plot with a building on it, and on an empty one */
  log.feed = await feed();
  const plots = await fr.evaluate(() => { const o = []; for (let n = 0; n < 40; n++) { const q = window.__HOME_PLOT_AT ? __HOME_PLOT_AT(n) : null; if (q) o.push({ n, x: q.x, y: q.y, empty: q.empty, row: q.row }); } return o; });
  log.plots = plots;
  for (const q of plots) { if (q.y < 0 || q.x < 0) continue; await close(); await tapAt(q.x, q.y); const tap = await fr.evaluate(() => window.__HOME_FEED_TAP || null);
    const st = await fr.evaluate(() => { try { return BohemiaSettlement.state.open || null; } catch (e) { return null; } });
    k = await shot('plot_' + q.n + (q.empty ? '_empty' : '_built')); log.cases[k] = { what: 'a tap on plot ' + q.n + (q.empty ? ' (empty)' : ' (built)'), tap, open: st, sheet: await sheetText(), acts: await acts(fr) }; }
  await close();
  /* CASE 5: food and medicine: the stall and the clinic at his place */
  log.keys2 = await keys();
  for (const sk of ['stall', 'trade', 'clinic', 'doc', 'shop', 'guns']) { if (!log.keys2.includes(sk)) continue; if (await tapKey(sk)) { k = await shot('door_' + sk); log.cases[k] = { what: 'his place: ' + sk, sheet: await sheetText(), acts: await acts(fr) }; await close(); } }
  /* CASE 6: jobs: a board at his place */
  log.board = await fr.evaluate(() => { try { return BohemiaSettlement.campView(); } catch (e) { return String(e); } });
  for (const bk of ['board', 'jobs', 'hall']) { if (!log.keys2.includes(bk)) continue; if (await tapKey(bk)) { k = await shot('door_' + bk); log.cases[k] = { what: 'his place: ' + bk, sheet: await sheetText(), acts: await acts(fr) }; await close(); } }
  log.home = await fr.evaluate(() => { const H = (window.__HOME_DESK || {}).home || {}; const W = window.parent, bk = W.lotBookFor(W.BohemiaBetween.mine());
    return { opens: H.opens, lotsOpen: H.lotsOpen, places: (H.places || []).map(p => p.id + '@' + p.lot), lots: Object.keys(bk.lots).map(k => k + ':' + bk.lots[k].id + (bk.lots[k].done ? '*' : '')) }; });
  log.errs = errs;
  fs.writeFileSync(path.join(OUT, TAG + '_words_' + prof + '.json'), JSON.stringify({ name: NAME, log, said }, null, 1));
  console.log(JSON.stringify(log, null, 1).slice(0, 9000));
  await d.browser.close(); if (d.server) try { d.server.close(); } catch (e) {}
}
(async () => { for (const p of PROFS) await run(p); process.exit(0); })().catch(e => { console.error(e); process.exit(1); });
