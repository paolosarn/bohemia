#!/usr/bin/env node
/* BOSSES EIGHT 12/12 (VAMILY rule 623 (a) and (b); Paolo 12/12, his screenshot of THE TAP's fight card saying his own line
   'You got some beef? You better fucking shoot me before I stuff your fucking face in.': 'This was for the cook. Why can't you come
   up with witty morbid shit for the rest of the bosses. Why am I even killing these bosses, what do I benefit, for me and my
   settlement'). THE PICTURES at phone size (rule 565), on the demo, a new game:
     1 THE POT's fight card (his door's own message, the map's own meet card)
     2 THE TAP's fight card
     3 the tracker's list with the next boss (THE POT) on it
   Each card is opened twice in a row so the second wording shows too (a boss never says the same line twice running).
   node tools/bohemia_bosses_eight_shots.js <tag> [profile]
   Pictures: records/target/bosses_eight/<tag>_<profile>_<n>.png, what each card said in <tag>_<profile>.json */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const TAG = process.argv[2] || 'shot', PROF = process.argv[3] || 'phone_portrait';
const OUT = path.join(ROOT, 'records/target/bosses_eight'); fs.mkdirSync(OUT, { recursive: true });
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));

(async () => {
  const d = await drive.open({ profile: PROF, fog: true }), P = d.page, F = d.fr, errs = [];
  P.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  for (let i = 0; i < 120; i++) { await P.waitForTimeout(500); if (await F.evaluate(() => !!(window.__FRESH_START && window.__FRESH_START.at) && !!window.BohemiaHisMap && !!BohemiaHisMap.data() && !!window.BohemiaBosses && !!BohemiaBosses.data() && typeof meetShow === 'function').catch(() => false)) break; }
  await P.evaluate(() => { try { if (window.BohemiaCrashbox && BohemiaCrashbox.setHints) BohemiaCrashbox.setHints(false); } catch (e) {} });
  const clear = async () => { for (let k = 0; k < 8; k++) { const up = await F.evaluate(() => !!document.getElementById('roadcard')).catch(() => false); if (!up) return;
      await F.evaluate(() => { const b = document.querySelector('#roadcard button[data-road="0"]'); if (b) b.click(); }).catch(() => {}); await P.waitForTimeout(700); } };
  await P.waitForTimeout(2500); await clear();
  const said = [];
  /* a boss's card, the map's own way: his door's message (BohemiaHisMap.doorMsg, nothing sent), shown by the map's meetShow; the card is
     dressed by the opener and read off the fight's engine; wait until it has typed its sentence, then the picture */
  const card = async (n, k) => {
    await F.evaluate(() => { try { const c = document.getElementById('meetcard'); if (c) c.remove(); if (window.MEET) MEET.up = null; } catch (e) {} });
    const ok = await F.evaluate((n) => { try { const m = BohemiaHisMap.doorMsg(n); if (!m) return 'no message'; meetShow(m); return !!document.getElementById('meetcard'); } catch (e) { return String(e && e.message || e); } }, n);
    let st = null; for (let i = 0; i < 80; i++) { await P.waitForTimeout(250); st = await F.evaluate(() => { const L = window.BohemiaFightOpener && BohemiaFightOpener.last; return L && L.read ? { typed: !!L.typed, line: L.read.line || null, rule: L.read.rule || null, boss: L.read.boss || null, own: !!L.read.own, speaker: L.read.speaker && L.read.speaker.name, win: L.win || null, fit: L.fit } : null; }).catch(() => null); if (st && st.typed) break; }
    await P.waitForTimeout(900);
    const win = await F.evaluate(() => { const w = document.querySelector('#meetcard .mcwin'); return w ? w.textContent : null; }).catch(() => null);
    const file = TAG + '_' + PROF + '_' + k + '.png';
    await P.screenshot({ path: path.join(OUT, file), scale: 'css' });
    said.push({ n, shown: ok, file, state: st, winOnCard: win });
    await F.evaluate(() => { try { if (typeof MEET_DONE === 'function') MEET_DONE(false); } catch (e) {} try { const c = document.getElementById('meetcard'); if (c) c.remove(); } catch (e) {} });
    await P.waitForTimeout(1200); await clear();
  };
  await card('THE POT', '1_the_pot_card');
  await card('THE POT', '1b_the_pot_card_again');
  await card('THE TAP', '2_the_tap_card');
  await card('THE TAP', '2b_the_tap_card_again');
  /* 3 the tracker's list: the next boss on the ladder */
  let tracker = null;
  try {
    await F.evaluate(() => { try { loopClose(); } catch (e) {} }); await P.waitForTimeout(1500); await clear();   /* out of the start town: its screen stands over the map */
    await F.evaluate(() => { try { BohemiaMapLess.openList(); } catch (e) {} });
    await P.waitForTimeout(900);
    tracker = await F.evaluate(() => { const L = BohemiaMapLess.list && BohemiaMapLess.list(); const b = L && L.querySelector('button.bs'); return { rows: (BohemiaMapLess.listed || []).map(r => r.text), boss: b ? b.textContent : null, win: b && b.querySelector('.mlwin') ? b.querySelector('.mlwin').textContent : null, box: L ? (r => [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)])(L.getBoundingClientRect()) : null }; });
    await P.screenshot({ path: path.join(OUT, TAG + '_' + PROF + '_3_tracker.png'), scale: 'css' });
  } catch (e) { tracker = { err: String(e && e.message || e) }; }
  const out = { tag: TAG, profile: PROF, said, tracker, errs };
  fs.writeFileSync(path.join(OUT, TAG + '_' + PROF + '.json'), JSON.stringify(out, null, 1));
  console.log(JSON.stringify(out, null, 1));
  await d.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
