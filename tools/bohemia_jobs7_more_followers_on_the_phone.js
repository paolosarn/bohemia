#!/usr/bin/env node
// JOBS 7 [more followers] 12/6 -- VAMILY rule 523 (Paolo 12/6, a fresh game: 'I appreciate the new gameplay mechanic and I appreciate the
// thought of the thresholds. I think you should probably get more followers at this rate... I feel like I could have more followers based
// on the stuff that I did'). The demo (or --alpha) on his phone, upright, a new crew:
//   F1 A REAL ROAD FIGHT through the map's own door (drive.roadFightOffTheTown), its band as the fight dealt it. A champion of theirs: the
//      band's own roll when it gave one, else one man of theirs made the champion (said: rolled or planted), so the line names him. The
//      fight is ended won the way the fight ends one (every man of theirs down, showOver('won')).
//   F2 THE END SCREEN says '+N FOLLOWERS' first under the result, and what earned it, with N worked out HERE from the fight's own men
//      (their Battle Brothers worth over renown.json won_fight.worth_per_follower, never under the least nor over the most, a champion
//      and a boss on top), never read back from the engine.
//   F3 HOME by his own tap on LEAVE: the count rises by exactly N, and the phone's feed carries the company's post '+N FOLLOWERS ...'
//      (the FEED page opened with a finger, the post on the glass).
//   F4 A JOB DONE (the job kinds' own settle, a two-skull contract from Church): +65, said on the feed; a nobody's five days: nothing.
//   P  nothing threw
//   node tools/bohemia_jobs7_more_followers_on_the_phone.js [--alpha] [--out dir]     writes <out>/more_followers_<tag>.json and pictures
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { throughTheTitle } = require(path.join(ROOT, 'tools/bohemia_through_the_title.js'));
const A = process.argv.slice(2), ALPHA = A.includes('--alpha'), TAG = ALPHA ? 'alpha' : 'demo';
const OUTD = path.resolve(ROOT, (A.indexOf('--out') >= 0 ? A[A.indexOf('--out') + 1] : 'records/target/jobs7_more_followers'));
fs.mkdirSync(OUTD, { recursive: true });
const RN = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/renown.json'), 'utf8')), G = RN.gains.value, W = RN.won_fight.value;
setTimeout(() => { console.log('DEADLINE'); process.exit(3); }, 480000);
(async () => {
  const R = { tag: TAG }; const d = await drive.open({ profile: 'phone_portrait', alpha: ALPHA, keepCards: true, engage: true, beforeTap: async (p) => { await throughTheTitle(p); } });
  const p = d.page, fr = d.fr, errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  const waitFor = async (fn, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await fn().catch(() => false)) return true; await p.waitForTimeout(300); } return false; };
  try {
    await fr.waitForFunction(() => window.BohemiaRenown && BohemiaRenown.data().won && BohemiaRenown.data().said && window.BohemiaFeed && BohemiaFeed.mouth && BohemiaFeed.where && window.BohemiaJobKinds && BohemiaJobKinds.ready(), null, { timeout: 180000 });
    await p.waitForTimeout(2500);
    await p.evaluate(() => { window.__PLAY_BEGAN = true; });
    await fr.evaluate(() => { localStorage.setItem('bohemia.renown.v1', JSON.stringify({ score: 0, keys: [], log: [] })); localStorage.removeItem('bohemia.clout.fade.v1'); try { BohemiaJobKinds.step(); } catch (e) {} });
    R.s0 = await fr.evaluate(() => BohemiaRenown.score());
    /* F1 */
    const c = await drive.roadFightOffTheTown(d, { id: 'toll_crew', name: 'the toll crew', seq: 523 });
    if (!c) throw new Error('no road fight stood');
    await p.waitForTimeout(1200);
    R.band = await c.evaluate(() => { const them = FIGHT.S.units.filter(u => u.side === 'them'); let ch = them.filter(x => x.champion)[0], how = 'rolled';
      if (!ch) { ch = them.filter(x => !x.beast && !x.machine && !x.boss)[0] || null; how = ch ? 'planted' : 'none'; if (ch) { ch.champion = true; ch.champTitle = ch.champTitle || 'the toll man'; } }
      return { how, champ: ch ? ch.name : null, men: them.map(u => ({ kind: u.kind, xp: u.xp | 0, champion: !!u.champion, boss: !!u.boss })) }; });
    const xp = R.band.men.reduce((t, u) => t + u.xp, 0), champs = R.band.men.filter(u => u.champion && !u.boss).length, bosses = R.band.men.filter(u => u.boss).length;
    R.want = Math.max(G.fight_won, Math.min(W.most, Math.round(xp / W.worth_per_follower))) + champs * W.champion + bosses * W.boss;
    R.xp = xp;
    await c.evaluate(() => { const S = FIGHT.S; S.units.filter(u => u.side === 'them').forEach(u => { u.dead = true; }); S.over = true; S.result = 'won'; showOver('won'); });
    /* F2 */
    let sp = null; const t0 = Date.now();
    while (Date.now() - t0 < 60000) { const h = await p.$('#spoilsdoor iframe'); sp = h && await h.contentFrame();
      if (sp && await sp.evaluate(() => !!(window.BohemiaSpoilsScreen && BohemiaSpoilsScreen.state.opened && document.getElementById('fame'))).catch(() => false)) break; sp = null; await p.waitForTimeout(400); }
    if (!sp) throw new Error('the end screen never said the followers');
    await p.waitForTimeout(1500);
    R.screen = await sp.evaluate(() => { const e = document.getElementById('fame'), b = e && e.querySelector('b'), r = e && e.getBoundingClientRect(), h = r && document.elementFromPoint(r.x + Math.min(20, r.width / 2), r.y + r.height / 2);
      const ln = document.getElementById('lines'), first = ln && ln.firstElementChild;
      return { head: b ? b.textContent : null, text: e ? e.textContent : null, first: first === e, seen: !!h && (h === e || e.contains(h)), onGlass: !!r && r.width > 0 && r.top >= 0 && r.bottom <= innerHeight }; });
    const f1 = path.join(OUTD, TAG + '_upright_the_end_screen_says_it.png'); await p.screenshot({ path: f1 }); R.png = [path.relative(ROOT, f1)];
    /* F3 */
    await sp.click('#leave', { timeout: 10000 }).catch(e => { R.leaveErr = String(e.message).slice(0, 120); });
    await waitFor(async () => !(await p.evaluate(() => !!(window.SPOILS && SPOILS.frame))), 20000);
    await p.waitForTimeout(3000);
    R.s1 = await fr.evaluate(() => BohemiaRenown.score());
    R.fed = await fr.evaluate(() => (BohemiaFeed.read({ limit: 30 }) || []).filter(x => /FOLLOWERS/.test(x.text || '')).map(x => ({ handle: x.handle, text: x.text })).slice(0, 5));
    /* the phone's FEED page, opened with a finger */
    const openFeed = async () => { for (let k = 0; k < 3; k++) { const bb = await p.evaluate(() => { const e = document.querySelector('#bohphone .bpfd'); if (!e) return null; const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
        if (bb) await p.touchscreen.tap(bb[0], bb[1]); if (await waitFor(() => p.evaluate(() => !!document.querySelector('#bohphone .page.on .co')), 4000)) return true; } return false; };
    R.feedOpened = await openFeed();
    await p.waitForTimeout(1200);
    R.onPhone = await p.evaluate((n) => { const L = Array.from(document.querySelectorAll('#bohphone .page.on .po .t')).map(e => e.textContent); const hit = L.filter(t => t.indexOf('+' + n + ' FOLLOWERS') === 0)[0] || null;
      const el = hit ? Array.from(document.querySelectorAll('#bohphone .page.on .po .t')).filter(e => e.textContent === hit)[0] : null, r = el && el.getBoundingClientRect();
      return { hit, posts: L.slice(0, 4), seen: !!r && r.width > 0 && r.bottom > 0 && r.top < innerHeight }; }, R.want);
    const f2 = path.join(OUTD, TAG + '_upright_the_feed_says_it.png'); await p.screenshot({ path: f2 }); R.png.push(path.relative(ROOT, f2));
    /* F4 */
    R.job = await fr.evaluate(() => { const b = BohemiaRenown.score(); BohemiaJobKinds.settleJob({ id: 'jobs7-two-skulls-' + Date.now(), from: 'Church', skulls: 2, title: 'a two-skull job' }, 'civilian_contract_done'); const a = BohemiaRenown.score();
      const said = (window.__RENOWN_SAID || []).slice(-1)[0] || null; return { gain: a - b, said: said && said.line, fed: !!(said && said.fed) }; });
    R.nobody = await fr.evaluate(() => { localStorage.setItem('bohemia.renown.v1', JSON.stringify({ score: 120, keys: [], log: [] })); localStorage.removeItem('bohemia.clout.fade.v1'); BohemiaJobKinds.step();
      for (let k = 0; k < 5; k++) advance(24 * 60); BohemiaJobKinds.step(); return BohemiaRenown.score(); });
  } catch (e) { R.err = String(e && e.message || e).slice(0, 300); }
  const s = R.screen || {};
  R.F1 = !!R.band && R.band.men.length > 0 && !!R.band.champ && R.xp > 0;
  R.F2 = !!s.head && s.head === '+' + R.want + ' FOLLOWERS' && s.first && s.seen && s.onGlass && !!R.band && (s.text || '').indexOf(R.band.champ) > 0;
  R.F3 = typeof R.s0 === 'number' && R.s1 - R.s0 === R.want && (R.fed || []).some(x => (x.text || '').indexOf('+' + R.want + ' FOLLOWERS') === 0) && R.feedOpened && !!(R.onPhone && R.onPhone.hit && R.onPhone.seen);
  R.F4 = !!R.job && R.job.gain === G.civilian_contract_done + RN.job_skulls.value && /^\+65 FOLLOWERS\. The job for Church is done\.$/.test(R.job.said || '') && R.job.fed && R.nobody === 120;
  R.P = !R.err && !errs.length; R.errs = errs.slice(0, 3);
  console.log(JSON.stringify({ F1: R.F1, F2: R.F2, F3: R.F3, F4: R.F4, P: R.P }));
  console.log('  ' + JSON.stringify({ band: R.band && { how: R.band.how, champ: R.band.champ, men: R.band.men.length }, xp: R.xp, want: R.want, screen: s, s0: R.s0, s1: R.s1, fed: R.fed, onPhone: R.onPhone, job: R.job, nobody: R.nobody, err: R.err, errs: R.errs }).slice(0, 2000));
  fs.writeFileSync(path.join(OUTD, 'more_followers_' + TAG + '.json'), JSON.stringify(R, null, 1));
  await d.close().catch(() => {});
  process.exit(R.F1 && R.F2 && R.F3 && R.F4 && R.P ? 0 : 1);
})();
