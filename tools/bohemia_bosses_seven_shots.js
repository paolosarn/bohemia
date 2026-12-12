#!/usr/bin/env node
/* BOSSES SEVEN 12/12 (VAMILY rule 568(b); Paolo 12/12 on the map's phone showing 'COOK: HEAL YOUR MEN': 'when we kill bosses, I don't
   want their little bullshit action trophy like cook food, heal quicker on my phone either'). THE PICTURES, before and after, at phone
   size (rule 565): a new game on the demo, his place planted, THE POT fallen the map's own way (his sign read, BohemiaHisMap.fell), then
     1 the map with the phone, standing off a town (where the old band said COOK: HEAL YOUR MEN)
     2 his place's screen (the kitchen on its lot)
     3 the kitchen's sheet, a real tap on it (what it does at his place)
   node tools/bohemia_bosses_seven_shots.js <tag> [profile] [--bosses "THE POT,THE TAP"]
   Pictures: records/target/bosses_seven/<tag>_<profile>_<n>.png */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const TAG = process.argv[2] || 'shot', PROF = process.argv[3] && !/^--/.test(process.argv[3]) ? process.argv[3] : 'phone_portrait';
const bi = process.argv.indexOf('--bosses'), BOSSES = bi > 0 ? process.argv[bi + 1].split(',').map(s => s.trim()) : ['THE POT'];
const OUT = path.join(ROOT, 'records/target/bosses_seven'); fs.mkdirSync(OUT, { recursive: true });
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));

(async () => {
  const d = await drive.open({ profile: PROF, fog: true }), P = d.page, F = d.fr, errs = [];
  P.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  for (let i = 0; i < 120; i++) { await P.waitForTimeout(500); if (await F.evaluate(() => !!(window.__FRESH_START && window.__FRESH_START.at) && !!window.BohemiaHisMap && !!BohemiaHisMap.data() && !!window.BohemiaBosses && !!BohemiaBosses.data() && !!window.BohemiaHomeMap && !!(window.BohemiaHome && BohemiaHome.data())).catch(() => false)) break; }
  await P.evaluate(() => { try { if (window.BohemiaCrashbox && BohemiaCrashbox.setHints) BohemiaCrashbox.setHints(false); } catch (e) {} });
  await F.evaluate(() => { window.__BOSSES_TALK = true; });   /* the bosses' own cards talk to this walk (canTalk) */
  const clear = async () => { for (let k = 0; k < 8; k++) { const up = await F.evaluate(() => !!document.getElementById('roadcard')).catch(() => false); if (!up) return;
      await F.evaluate(() => { const b = document.querySelector('#roadcard button[data-road="0"]'); if (b) b.click(); }).catch(() => {}); await P.waitForTimeout(700); } };
  /* out of the start town, his place planted beside where he stands, a day on */
  const planted = await F.evaluate(() => { try { loopClose(); } catch (e) {} DAY.day = Math.max(DAY.day | 0, 2);
    const x0 = city.x, y0 = city.y; let at = null;
    for (let r = 2; r < 30 && !at; r++) for (let dy = -r; dy <= r && !at; dy++) for (let dx = -r; dx <= r; dx++) { const x = x0 + dx, y = y0 + dy; if (!cityWalkable(x, y)) continue; const ch = BohemiaHomeMap.choose(x, y); if (ch && ch.g && ch.g.ok) { at = [ch.x, ch.y]; break; } }
    if (at) BohemiaHomeMap.plantAt(at[0], at[1]); homeSave(); return at; });
  await P.waitForTimeout(2500);
  /* planting's own card (HOME BASE's GO IN) and the town it opens are not this picture: answered and closed */
  for (let k = 0; k < 4; k++) { await F.evaluate(() => { try { const b = document.querySelector('#roadcard button'); if (b) b.click(); } catch (e) {} try { loopClose(); } catch (e) {} }).catch(() => {}); await P.waitForTimeout(800); }
  /* GO IN once (planting's own next step), then out: his place's glass steps aside for the bosses' cards */
  await F.evaluate(() => { try { const bs = ctBases(), n = BohemiaBetween.mine(), t = { name: n, x: bs[n].x, y: bs[n].y, tier: mapTierOf(n) }; loopOpenTown(t); } catch (e) {} }); await P.waitForTimeout(4000);
  await F.evaluate(() => { try { loopClose(); } catch (e) {} }); await P.waitForTimeout(2000);
  const fell = [];
  for (const n of BOSSES) {
    for (let i = 0; i < 90; i++) { const s = await F.evaluate((n) => { const H = BohemiaHisMap.state(); return { sign: H.boss.sign && H.boss.sign.n, found: !!H.boss.found[n], fallen: !!H.boss.fallen[n] }; }, n);
      if (s.found || s.fallen) break;
      if (s.sign === n) { await F.evaluate(() => { try { BohemiaHisMap.readSign(); } catch (e) {} }); await P.waitForTimeout(800); await clear(); continue; }
      await F.evaluate(() => { try { T.min += 120; if (T.min >= 1440) { T.min -= 1440; DAY.day += 1; } } catch (e) {} }); await P.waitForTimeout(500); }
    await F.evaluate((n) => { try { BohemiaHisMap.fell(n); } catch (e) {} }, n);
    if (!fell.length) {   /* her card the moment the first one falls: where his thing went and what it does there */
      for (let i = 0; i < 60; i++) { await P.waitForTimeout(500); const up = await F.evaluate(() => { const c = window.__BOSS_CARD; return !!(c && c.kind === 'after' && document.getElementById('roadcard')); }).catch(() => false); if (up) break; }
      await P.waitForTimeout(1200); await P.screenshot({ path: path.join(OUT, TAG + '_' + PROF + '_0_her_card.png'), scale: 'css' });
      const tb = await F.$('#roadcard button[data-road="0"]'); const bb = tb && await tb.boundingBox(); if (bb) { await P.touchscreen.tap(bb.x + bb.width / 2, bb.y + bb.height / 2); await P.waitForTimeout(300); await P.screenshot({ path: path.join(OUT, TAG + '_' + PROF + '_0b_it_flies_home.png'), scale: 'css' }); await P.waitForTimeout(1500); }
    }
    for (let i = 0; i < 40; i++) { await P.waitForTimeout(500); await clear(); if (await F.evaluate((n) => !!BohemiaHisMap.state().boss.fallen[n] && !!(BohemiaBosses.state().verbs || {})).catch(() => false) && i > 6) break; }
    fell.push({ n, fallen: await F.evaluate((n) => !!BohemiaHisMap.state().boss.fallen[n], n) }); console.log('  fell ' + n + ' ' + JSON.stringify(fell[fell.length - 1]));
  }
  await P.waitForTimeout(3000); await clear();
  /* 1 the map with the phone: off a town, where the old band said COOK: HEAL YOUR MEN */
  const spot = await F.evaluate(() => { const h = [city.x, city.y]; let best = null, bd = 1e9; const n = om.n;
    for (let y = 2; y < n - 2; y++) for (let x = 2; x < n - 2; x++) { if (!cityWalkable(x, y) || loopTownAt(x, y, 1)) continue; const dd = Math.max(Math.abs(x - h[0]), Math.abs(y - h[1])); if (dd >= 4 && dd < bd) { bd = dd; best = [x, y]; } }
    if (best) { city.x = best[0]; city.y = best[1]; try { render(); } catch (e) {} } return best; });
  await P.waitForTimeout(2500);
  const band = await P.evaluate(() => { const b = document.querySelector('#bohphone .bpctx .vb'); const c = document.querySelector('#bohphone .bpctx');
    return { vbExists: !!b, shown: !!(c && c.classList.contains('verb')), text: b ? b.textContent : null }; });
  const vh = await F.evaluate(() => { try { return BohemiaBosses.verbHere(); } catch (e) { return 'n/a'; } });
  await P.screenshot({ path: path.join(OUT, TAG + '_' + PROF + '_1_map_phone.png'), scale: 'css' });
  /* 2 his place's screen */
  await F.evaluate(() => { const bs = ctBases(), n = BohemiaBetween.mine(), t = { name: n, x: bs[n].x, y: bs[n].y, tier: mapTierOf(n) }; city.x = t.x; city.y = t.y; loopOpenTown(t); });
  let fr = null; for (let i = 0; i < 80 && !fr; i++) { await P.waitForTimeout(400); for (const x of P.frames()) if (/SETTLEMENT/.test(x.url()) && await x.evaluate(() => { try { return BohemiaSettlement.ready(); } catch (e) { return false; } }).catch(() => false)) { fr = x; break; } }
  let sheet = null, home = null;
  if (fr) {
    for (let i = 0; i < 40; i++) { if (await fr.evaluate(() => { const a = document.getElementById('arrive'); return !(a && a.classList.contains('on')); }).catch(() => false)) break; await P.waitForTimeout(250); }
    await P.waitForTimeout(2500);
    await P.screenshot({ path: path.join(OUT, TAG + '_' + PROF + '_2_his_place.png'), scale: 'css' });
    home = await F.evaluate(() => { const r = BohemiaHomeMap.rec(); return (r.things || []).map(t => ({ id: t.id, kind: t.kind, name: t.name, lot: t.lot, does: t.does || null })); });
    const key = await F.evaluate(() => { const t = (BohemiaHomeMap.rec().things || []).filter(x => /^prize:/.test(x.id) && x.lot != null && x.lot >= 0)[0]; return t ? 'h' + t.lot : null; });
    if (key) { const w = await fr.evaluate(k => { const x = BohemiaSettlement.where(k); return x ? { x: x.x, y: x.y } : null; }, key);
      if (w) { const fb = await (await fr.frameElement()).boundingBox(); await P.touchscreen.tap(fb.x + w.x, fb.y + w.y); await P.waitForTimeout(1500);
        sheet = await fr.evaluate(() => window.__HOME_THING || null);
        await P.screenshot({ path: path.join(OUT, TAG + '_' + PROF + '_3_prize_sheet.png'), scale: 'css' });
        const bm = await fr.evaluate(() => { const e = document.querySelector('#sbody [data-home="more"]'); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
        if (bm) { const fb2 = await (await fr.frameElement()).boundingBox(); await P.touchscreen.tap(fb2.x + bm.x, fb2.y + bm.y); await P.waitForTimeout(1500); await P.screenshot({ path: path.join(OUT, TAG + '_' + PROF + '_4_desk.png'), scale: 'css' }); } } }
  }
  /* the help at his place: a day on (the morning pays), the crew on its doorstep (resting there) */
  const help = await F.evaluate(() => { try { const r0 = BohemiaHomeMap.rec(); city.x = r0.planted.x; city.y = r0.planted.y; DAY.day += 1; BohemiaBosses.homeTick(); const H = BohemiaBosses.home(); return H ? JSON.parse(JSON.stringify(H)) : null; } catch (e) { return String(e); } });
  const deskLine = fr ? await fr.evaluate(() => window.__HOME_BOSS_LINE || null).catch(() => null) : null;
  const out = { tag: TAG, profile: PROF, planted, fell, spot, band, verbHere: vh, home, sheet, help, deskLine, errs };
  fs.writeFileSync(path.join(OUT, TAG + '_' + PROF + '.json'), JSON.stringify(out, null, 1));
  console.log(JSON.stringify(out, null, 1));
  await d.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
