#!/usr/bin/env node
/* HOME BASE TWELVE 12/13/26 (VAMILY rules 632, 633): PLAY HIS PLACE AND PHOTOGRAPH EVERY SCREEN, the way he meets it.
   A new game on the demo; at the door the crew's name is TYPED ('LOS PERROS', a real fill of #newconame, as he would); his place
   planted near him with a few builds standing and two people living there; then: the map over his place, the phone's YOUR PLACE
   page, the walk in (the arrival), the place itself, a tap on an empty lot (the desk), a tap on a built thing (its sheet), the
   HOW IT WORKS sheet when there is one. Every player-facing word on every screen is read back and any 'Custom' is listed.
   Writes records/target/home_base_twelve/<tag>_<n>_<what>_<profile>.jpg and <tag>_words_<profile>.json.
   node tools/bohemia_home_base_twelve_shots.js --tag before|after [--only phone_portrait|phone_landscape] */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(ROOT, 'records/target/home_base_twelve');
fs.mkdirSync(OUT, { recursive: true });
const arg = n => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };
const TAG = arg('--tag') || 'before', NAME = arg('--name') || 'LOS PERROS';
const PROFS = ['phone_portrait', 'phone_landscape'].filter(p => !arg('--only') || p === arg('--only'));

async function words(P) {   /* every visible word in the shell, the city and the settlement screen */
  const out = [];
  for (const f of P.frames()) { try { const t = await f.evaluate(() => { const r = []; const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let n; while ((n = w.nextNode())) { const s = n.textContent.trim(); if (!s) continue; const e = n.parentElement; if (!e) continue; const cs = getComputedStyle(e);
        if (cs.display === 'none' || cs.visibility === 'hidden' || /^(SCRIPT|STYLE)$/.test(e.tagName)) continue; const b = e.getBoundingClientRect(); if (b.width < 1 || b.height < 1) continue; r.push(s); }
      return r; }); out.push(...t.map(s => s.slice(0, 160))); } catch (e) {} }
  return out;
}
async function run(prof) {
  const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const { throughTheTitle } = require(path.join(ROOT, 'tools/bohemia_through_the_title.js'));
  const d = await drive.open({ profile: prof, keepCards: true, beforeTap: async (pg) => {
    for (let i = 0; i < 120; i++) { if (await pg.evaluate(() => !!window.__LOAD_READY && !!document.getElementById('title')).catch(() => false)) break; await pg.waitForTimeout(250); }
    await pg.waitForTimeout(1500); await throughTheTitle(pg); await pg.waitForTimeout(1800);
    /* he names his crew at the door: a real fill and a blur, as a thumb and the keyboard's DONE do */
    for (let i = 0; i < 40; i++) { if (await pg.$('#newconame')) break; await pg.waitForTimeout(250); }
    const inp = await pg.$('#newconame'); if (inp) { await inp.fill(NAME); await pg.evaluate(() => document.getElementById('newconame').blur()); await pg.waitForTimeout(400); } } });
  const P = d.page, F = d.fr, said = {};
  for (let i = 0; i < 60; i++) { if (await F.evaluate(() => !!(window.BohemiaHome && BohemiaHome.data() && window.BohemiaHomeMap)).catch(() => false)) break; await P.waitForTimeout(250); }
  await P.evaluate(() => { try { if (window.BohemiaCrashbox && BohemiaCrashbox.setHints) BohemiaCrashbox.setHints(false); } catch (e) {} });
  let n = 0; const shot = async (what) => { const k = String(++n).padStart(2, '0'); await P.screenshot({ path: path.join(OUT, TAG + '_' + k + '_' + what + '_' + prof + '.jpg'), type: 'jpeg', quality: 80, scale: 'css' }); said[k + '_' + what] = await words(P); };
  /* planted near him, three builds standing, two people living there, a night passed */
  await F.evaluate(() => { try { loopClose(); } catch (e) {} DAY.day = 2; const x0 = city.x, y0 = city.y; let at = null;
    for (let r = 2; r < 30 && !at; r++) for (let dy = -r; dy <= r && !at; dy++) for (let dx = -r; dx <= r; dx++) { const x = x0 + dx, y = y0 + dy; if (!cityWalkable(x, y)) continue; const ch = BohemiaHomeMap.choose(x, y); if (ch && ch.g && ch.g.ok) { at = [ch.x, ch.y]; break; } }
    BohemiaHomeMap.plantAt(at[0], at[1]); const w = wagonGet() || {}; w.tape = 80; w.food = 20; wagonPut(w);
    const bk = lotBookFor(BohemiaBetween.mine()), P0 = purseGet(); BohemiaPurse.credit(P0, 'electricity', 600, 'shots', 'shots', DAY.day);
    [['shed', 4], ['garden', 6]].forEach(([id, x]) => { try { BohemiaLotBuild.start(bk, P0, { x: x, y: 0 }, id, DAY.day, lotHoldFor(BohemiaBetween.mine())); } catch (e) {} });
    const r = homeRec(); try { BohemiaHome.buildPlace(r, 'yard', 1, DAY.day); } catch (e) {}
    ['RAMON', 'LUPE'].forEach(nm => { try { BohemiaHome.addResident(r, { name: nm, why: 'came', day: 1 }); } catch (e) {} });
    for (const k in bk.lots) bk.lots[k].done = true; DAY.day = DAY.day + 1; try { lotWake(); } catch (e) {}
    T.min = 21 * 60; homeSave(); const bs = ctBases(), m = BohemiaBetween.mine(); city.x = bs[m].x; city.y = bs[m].y + 3; try { render(); } catch (e) {} });
  await P.waitForTimeout(2500); await shot('map');
  /* the phone's YOUR PLACE page: its band on the map */
  const hb = await P.evaluate(() => { const b = document.querySelector('#bohphone .home .bpctx .hm'); if (!b) return null; const r = b.getBoundingClientRect(); return r.width > 2 && getComputedStyle(b).display !== 'none' ? [r.left + r.width / 2, r.top + r.height / 2] : null; });
  if (hb) { await P.touchscreen.tap(hb[0], hb[1]); await P.waitForTimeout(1500); await shot('phone_your_place'); }
  /* walk in */
  await F.evaluate(() => { const bs = ctBases(), n = BohemiaBetween.mine(), t = { name: n, x: bs[n].x, y: bs[n].y, tier: mapTierOf(n) }; city.x = t.x; city.y = t.y; loopOpenTown(t); });
  let fr = null; for (let i = 0; i < 80 && !fr; i++) { await P.waitForTimeout(400); for (const x of P.frames()) if (/SETTLEMENT/.test(x.url()) && await x.evaluate(() => { try { return BohemiaSettlement.ready(); } catch (e) { return false; } }).catch(() => false)) { fr = x; break; } }
  if (!fr) { console.log(prof + ': his place did not open'); await d.browser.close(); return; }
  for (let i = 0; i < 40; i++) { const up = await fr.evaluate(() => !!document.getElementById('arrive')).catch(() => false), tape = await P.evaluate(() => !!document.querySelector('.bp-p, .bp-w')).catch(() => false); if (up && !tape) break; await P.waitForTimeout(150); }
  await P.waitForTimeout(300); await shot('walk_in');
  for (let i = 0; i < 40; i++) { if (await fr.evaluate(() => { const a = document.getElementById('arrive'); return !(a && a.classList.contains('on')); }).catch(() => false)) break; await P.waitForTimeout(250); }
  await P.waitForTimeout(3500); await shot('inside');
  for (let i = 0; i < 12; i++) { await P.waitForTimeout(1500); } await shot('inside_later');
  const fb = await (await fr.frameElement()).boundingBox();
  const tapKey = async (k) => { const w = await fr.evaluate(k => { const x = BohemiaSettlement.where(k); return x ? [x.x, x.y] : null; }, k); if (!w) return false; await P.touchscreen.tap(fb.x + w[0], fb.y + w[1]); await P.waitForTimeout(1600); return true; };
  const close = async () => { const c = await fr.evaluate(() => { const e = document.getElementById('close'); if (!e) return null; const r = e.getBoundingClientRect(); return r.width > 2 ? [r.left + r.width / 2, r.top + r.height / 2] : null; }); if (c) { await P.touchscreen.tap(fb.x + c[0], fb.y + c[1]); await P.waitForTimeout(900); } };
  if (await tapKey('build')) { await shot('empty_lot_desk'); await close(); }
  const keys = await fr.evaluate(() => { try { return (BohemiaSettlement.keys ? BohemiaSettlement.keys() : []).slice(0, 12); } catch (e) { return []; } });
  const H = await F.evaluate(() => { const H = BohemiaHomeMap.state(); return (H.places || []).map(p => ({ id: p.id, lot: p.lot })); });
  for (const p of H.slice(0, 2)) { if (p.lot == null) continue; if (await tapKey('h' + p.lot)) { await shot('sheet_' + p.id); await close(); } }
  const bk = await F.evaluate(() => { const bk = lotBookFor(BohemiaBetween.mine()), o = []; for (const k in bk.lots) o.push({ k: parseInt(k, 10), id: bk.lots[k].id }); return o; });
  for (const p of bk.slice(0, 2)) { if (await tapKey('h' + p.k)) { await shot('sheet_' + p.id); await close(); } }
  const how = await fr.evaluate(() => { const e = document.querySelector('[data-k=how], .how, #how'); if (!e) return null; const r = e.getBoundingClientRect(); return r.width > 2 ? [r.left + r.width / 2, r.top + r.height / 2] : null; });
  if (how) { await P.touchscreen.tap(fb.x + how[0], fb.y + how[1]); await P.waitForTimeout(1500); await shot('how_it_works'); await close(); }
  const custom = {}; Object.keys(said).forEach(k => { const c = said[k].filter(s => /custom/i.test(s)); if (c.length) custom[k] = c; });
  const named = {}; Object.keys(said).forEach(k => { named[k] = said[k].some(s => s.toUpperCase().indexOf(NAME) >= 0); });
  fs.writeFileSync(path.join(OUT, TAG + '_words_' + prof + '.json'), JSON.stringify({ name: NAME, custom, named, keys, said }, null, 1));
  console.log(prof + ': ' + n + ' shots; Custom on ' + Object.keys(custom).length + ' screens ' + JSON.stringify(custom).slice(0, 600) + '; his name on ' + Object.keys(named).filter(k => named[k]).join(',') + '; errors ' + (d.errs || []).length);
  await d.browser.close(); if (d.server) try { d.server.close(); } catch (e) {}
}
(async () => { for (const p of PROFS) await run(p); process.exit(0); })().catch(e => { console.error(e); process.exit(1); });
