#!/usr/bin/env node
// STAFF 3 [followers earned] 11/30 -- VAMILY rule 499, his note 3 ('the retinue guy that helps with more people that I can get at
// settlements, actually have to hire 12 people'); STAFF 4 11/30, rule 499(h) ('always think about how battle brothers did it and then
// we add to it') and 499(k) (his name's rank and a new place by the fire said by a face). The demo on his phone, a town, real taps:
//   F1 the hall's followers not earned stand shut, each saying how far he has come ('0 of 5 ...')
//   F1b each shut line counts Battle Brothers' own thing (men at once, pieces mended, men treated, places found, caravans, towns...)
//   F2 the twelfth man hired with the hall's own Hire: the hall says the Recruiter will work for him now (the moment it opens)
//   F3 the Recruiter with him: the same hall the same week puts 2 to 4 more men up for hire, each a tenth cheaper
//   F4 THE SMITH (Battle Brothers' Blacksmith: 'Repair 5 items at the smith in a settlement'): four pieces mended before (the camp
//      book's count, said), his body armour broken (the condition's own record, said); a real tap on MEND IT ALL at the town's smith:
//      the fifth piece, and the hall's line says the Blacksmith will work for him now
//   F5a THE FIRST PLACE BY THE FIRE (499(k), the coordinator's order): the same face says it and names who he can take on now
//   F5 ON THE MAP (499(k)): his name climbs to GOOD FOR IT; past the first sixty seconds his best man says it on the glass with his
//      face ("They're saying it about us now: good for it."), and the same line is his post on the phone's feed
//   P  nothing threw
//   node tools/bohemia_staff_followers_earned_on_the_phone.js [--alpha] [--out dir]
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { throughTheTitle } = require(path.join(ROOT, 'tools/bohemia_through_the_title.js'));
const A = process.argv.slice(2), ALPHA = A.includes('--alpha'), TAG = ALPHA ? 'alpha' : 'demo', OUTD = path.resolve(ROOT, (A.indexOf('--out') >= 0 ? A[A.indexOf('--out') + 1] : 'records/target/staff_cart'));
fs.mkdirSync(OUTD, { recursive: true });
const NOUN = { paymaster: /men\)/, blacksmith: /mended\)/, surgeon: /treated\)/, lookout: /found\)/, minstrel: /towns\)/, negotiator: /jobs\)/, scout: /beasts\)/, drill_sergeant: /let go\)/, cook: /towns\)/, recruiter: /hired\)/ };
(async () => {
  const R = {}; const d = await drive.open({ profile: 'phone_portrait', alpha: ALPHA, beforeTap: async (p) => { await throughTheTitle(p); } });
  const p = d.page, fr = d.fr, errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  const shot = async n => { const f = path.join(OUTD, TAG + '_upright_followers_' + n + '.png'); await p.screenshot({ path: f }); (R.png = R.png || []).push(path.relative(ROOT, f)); };
  try {
    await p.waitForTimeout(3000);
    R.town = await fr.evaluate(() => { const t = loopTownAt(city.x, city.y, 30); if (t) { loopOpenTown(t); return t.name || true; } return null; });
    await p.waitForTimeout(6000);
    let sf = null; for (let k = 0; k < 60 && !sf; k++) { for (const x of p.frames().filter(x => /SETTLEMENT_SCREEN/.test(x.url()))) if (await x.evaluate(() => { try { return BohemiaSettlement.ready() && !BohemiaSettlement.camp().camp; } catch (e) { return false; } }).catch(() => false)) sf = x; if (!sf) await p.waitForTimeout(300); }
    if (!sf) throw new Error('no town screen');
    /* eleven men hired and four pieces mended before this town (the camp book's own counts), a name for one place by the fire, batteries */
    await fr.evaluate(() => { BohemiaRenown.add(300, 'the walk: a first place', 'walk:followers'); loopSettleBats(loopBats() + 4000, 'the walk');
      var s = JSON.parse(localStorage.getItem('bohemia.camp.v1') || 'null') || { cart: 0, retinue: [] }; s.did = { n: { recruit: 11, mend: 4 }, keys: [] }; s.retinue = []; localStorage.setItem('bohemia.camp.v1', JSON.stringify(s)); });
    await p.waitForTimeout(800);
    const tapAt = async (k) => { const box = await (await sf.frameElement()).boundingBox(), w = await sf.evaluate((k) => BohemiaSettlement.where(k), k); if (!w) return false; await p.touchscreen.tap(box.x + w.x, box.y + w.y); await p.waitForTimeout(3000); return true; };
    const read = () => sf.evaluate(() => ({ followers: Array.from(document.querySelectorAll('#sbody .retf')).map(c => ({ id: c.dataset.id, locked: c.dataset.locked === '1', line: (c.querySelector('.rdoes') || {}).textContent })),
      hires: Array.from(document.querySelectorAll('#sbody .hire')).map(h => ({ id: h.dataset.id, price: +((h.querySelector('button.act') || {}).dataset || {}).price || null })), heard: (document.getElementById('heard') || {}).textContent }));
    const closeSheet = () => sf.evaluate(() => { const c = document.getElementById('close'); if (c) c.click(); });
    await tapAt('hall'); R.before = await read(); await shot('1_the_hall_shut');
    /* the twelfth man, the hall's own Hire */
    /* the first man on the post whose Hire is live (a man the purse or the cap shuts says so on his own button) */
    R.hireBtns = await sf.evaluate(() => Array.from(document.querySelectorAll('#sbody .hire')).map(h => { const b = h.querySelector('button.act'); return { id: h.dataset.id, off: !b || b.disabled || b.classList.contains('off'), t: b ? b.textContent.trim().slice(0, 40) : null }; }));
    R.hiredId = ((R.hireBtns || []).find(h => !h.off) || {}).id || null;
    const hb = R.hiredId ? await sf.$('#sbody .hire[data-id="' + R.hiredId + '"] button.act') : null; if (hb) { await hb.scrollIntoViewIfNeeded(); await p.waitForTimeout(300); const bb = await hb.boundingBox(); await p.touchscreen.tap(bb.x + bb.width / 2, bb.y + bb.height / 2); }
    await p.waitForTimeout(1500);
    R.after = await sf.evaluate(() => ({ opened: window.__CAMP_OPENED || [], heard: (document.getElementById('heard') || {}).textContent, recruited: BohemiaCamp.facts().recruited, earned: BohemiaCamp.earned('recruiter') }));
    await shot('2_the_recruiter_opens');
    /* she joins (the camp book, as the camp's list does), and the hall again */
    await sf.evaluate(() => { BohemiaCamp.hire('recruiter'); }); await closeSheet();
    await p.waitForTimeout(800); await tapAt('hall'); R.withHer = await read(); await shot('3_more_men_with_her'); await closeSheet(); await p.waitForTimeout(600);
    /* F4 THE SMITH: his body armour broken (the condition's own record: 30 of 100 gone, what a fight leaves), then MEND IT ALL */
    R.broke = await sf.evaluate(() => { var C = window.BohemiaCondition, s = C.get(), og = (function () { try { var pk = window.top.BOH_START.picks(); return pk && pk.company || null; } catch (e) { return null; } })(), ms = C.members ? C.members(og) : [], k = ms.length ? ms[0].key : null;
      if (!k) return { none: true };
      s.men = s.men || {}; s.men[k] = s.men[k] || {}; s.men[k].lostB = 30; s.men[k].armBMax = Math.max(100, s.men[k].armBMax | 0); localStorage.setItem(C.KEY, JSON.stringify(s)); return { key: k, broken: (C.broken(og) || []).length }; });
    let smith = null; for (const k of ['smith', 'armourer', 'arms']) { if (await tapAt(k)) { smith = k; if (await sf.$('#mendall')) break; await closeSheet(); await p.waitForTimeout(500); } }
    R.smith = smith; const ma = await sf.$('#mendall');
    R.mendBefore = await sf.evaluate(() => BohemiaCamp.facts().did.mend | 0);
    if (ma) { await ma.scrollIntoViewIfNeeded(); await p.waitForTimeout(300); const mb = await ma.boundingBox(); await p.touchscreen.tap(mb.x + mb.width / 2, mb.y + mb.height / 2); }
    await p.waitForTimeout(1500);
    R.mend = await sf.evaluate(() => ({ mended: BohemiaCamp.facts().did.mend | 0, earned: BohemiaCamp.earned('blacksmith'), opened: window.__CAMP_OPENED || [], heard: (document.getElementById('heard') || {}).textContent, MENDED: window.__MENDED || null }));
    await shot('4_the_smith_mends_the_blacksmith_opens'); await closeSheet(); await p.waitForTimeout(500);
    /* F5 ON THE MAP: out of the town; his name climbs past 500 (GOOD FOR IT); his best man says it once the first minute is past */
    await fr.evaluate(() => { try { loopClose(); } catch (e) {} });
    await p.evaluate(() => { window.__PLAY_BEGAN = true; });
    for (let k = 0; k < 90; k++) { const ok = await fr.evaluate(() => !!window.HUNT_T0 && performance.now() - window.HUNT_T0 > 61000).catch(() => false); if (ok) break; await p.waitForTimeout(1000); }
    /* F5a the first place by the fire (his name passed 250 in the town): the line names who he can take on now, said by the same face */
    let sv = null; for (let k = 0; k < 120 && !(sv && sv.on && /would come/.test(sv.text || '')); k++) { await p.waitForTimeout(500);
      sv = await fr.evaluate(() => { const e = document.getElementById('bmvoice'); return { on: !!(e && e.classList.contains('on') && e.offsetWidth > 0), text: e ? e.textContent : '', face: !!(e && e.querySelector('.face canvas')) }; }).catch(() => null); }
    /* the line types a word a beat: the shot once its last word is on the glass, before the next line takes its place */
    for (let k = 0; k < 40; k++) { const done = await fr.evaluate(() => { const e = document.getElementById('bmvoice'), is = e ? e.querySelectorAll('.line i') : []; return !!(e && /would come/.test(e.textContent) && is.length && is[is.length - 1].classList.contains('on')); }).catch(() => false); if (done) break; await p.waitForTimeout(250); }
    R.slotVoice = sv; await p.waitForTimeout(400); await shot('5a_by_the_fire_who_would_come');
    R.bandBefore = await fr.evaluate(() => BohemiaRenown.band().word);
    await fr.evaluate(() => { BohemiaRenown.add(250, 'the walk: a job well done', 'walk:followers2'); });
    let v = null; for (let k = 0; k < 160 && !(v && v.on && /good for it/.test(v.text || '')); k++) { await p.waitForTimeout(500);
      v = await fr.evaluate(() => { const e = document.getElementById('bmvoice'); return { on: !!(e && e.classList.contains('on') && e.offsetWidth > 0), text: e ? e.textContent : '', face: !!(e && e.querySelector('.face canvas')), log: (window.__CAMP_MOMENTS || []).slice(-3), why: (window.__VOICE || {}).last || null }; }).catch(() => null); }
    R.voice = v; await p.waitForTimeout(3500); await shot('5_his_best_man_says_the_rank');   /* the line types on the beat: the shot once it is all on the glass */
    R.feed = await fr.evaluate(() => { try { const F = window.BOHEMIA_FEED, L = (F && (F.posts || F.list || F.all)) ? (F.posts || F.list || F.all) : null; const arr = typeof L === 'function' ? L() : L; return Array.isArray(arr) ? arr.filter(x => /saying it about us/.test(x.txt || '')).map(x => ({ who: x.who, txt: x.txt })) : null; } catch (e) { return String(e); } });
  } catch (e) { R.err = String(e && e.message || e).slice(0, 300); }
  const b = R.before || {}, a = R.after || {}, w = R.withHer || {}, m = R.mend || {}, v = R.voice || {};
  const shut = (b.followers || []).filter(f => f.locked);
  R.F1 = (b.followers || []).length > 0 && shut.every(f => /\(\d+ of [\d?]+/.test(f.line || '')) && shut.length > 0;
  R.F1b = shut.length > 0 && shut.every(f => !NOUN[f.id] || NOUN[f.id].test(f.line || ''));
  R.F2 = a.recruited === 12 && a.earned === true && (a.opened || []).indexOf('recruiter') >= 0 && /will work for you now/.test(a.heard || '');
  const hired0 = R.hiredId, more = (w.hires || []).length - (b.hires || []).length + (hired0 && !(w.hires || []).some(h => h.id === hired0) ? 1 : 0);   /* the man he hired may stay on the post's list as hired */
  R.F3 = more >= 2 && more <= 4;
  R.F4 = R.mendBefore === 4 && m.mended >= 5 && m.earned === true && (m.opened || []).indexOf('blacksmith') >= 0 && /THE BLACKSMITH: Walt Hensley will work for you now/.test(m.heard || '');
  const sv = R.slotVoice || {};
  R.F5a = !!sv.on && sv.face && /BY THE FIRE/.test(sv.text || '') && /We can feed one more by the fire now\. .+, would come\. Find (her|him|them) in a town's hall\./.test(sv.text || '');
  R.F5 = !!v.on && v.face && /They're saying it about us now: good for it\./.test(v.text || '') && (v.log || []).some(l => l.kind === 'rank' && l.posted);
  R.more = more; R.P = !R.err && !errs.length; R.errs = errs.slice(0, 3);
  console.log(JSON.stringify({ F1: R.F1, F1b: R.F1b, F2: R.F2, F3: R.F3, F4: R.F4, F5a: R.F5a, F5: R.F5, P: R.P }));
  console.log('  ' + JSON.stringify({ town: R.town, shut: shut.map(f => f.id + ' ' + (f.line || '').replace(/^.*\(/, '(')), after: a, more, smith: R.smith, broke: R.broke, mend: m, band: R.bandBefore, slotVoice: R.slotVoice, voice: v, feed: R.feed, err: R.err, errs: R.errs }).slice(0, 2600));
  fs.writeFileSync(path.join(OUTD, 'followers_' + TAG + '.json'), JSON.stringify(R, null, 1));
  await d.close().catch(() => {});
  process.exit(R.F1 && R.F1b && R.F2 && R.F3 && R.F4 && R.F5a && R.F5 && R.P ? 0 : 1);
})();
