#!/usr/bin/env node
/* YOUR PLACE IS YOURS (HOME BASE TWELVE 12/13/26; VAMILY rule 632; research records/BOHEMIA_HOME_BASE_TWELVE_ONE_CLEAN_PLAN_12_12_26.md).
   Paolo 12/12: 'It pretends like it's not mine. It says custom settlement. Bro, it's my settlement. Like, it's part of whatever I name my
   faction to be.' MEASURED BEFORE: his company's name on 0 of 7 screens of his place; the walk in wore a town's card, a torn tag CUSTOM,
   THE ELDER, WHAT THEY THINK OF YOU: NEUTRAL; the hover card HELD BY CUSTOM; the desk's speaker YOU.
   S1 the engine's one name: unplanted his company over YOUR CAMP; planted his company over HOME; named, his name over his company; the
      slot's id 'Custom' as a company is never a title
   S2 the words: the walk round 3 to 6 lines, each short, calling him boss, draft:true; HOW IT WORKS and YOURS named
   S3 the wiring: the arrival's home branch comes before the town's opinion bar; the title reads placeShown; the hover card routes his place
      to its own card; the desk's speaker at his place is his people's; the feed says his company for his outfit; the relation never moves
   L1 (re-aimed by YOUR PLACE ONE 12/13, rule 645(e): the walk-in is a bubble of pictures over one of his people, no card)
   L1 THE DEMO, a new game, 'LOS PERROS' TYPED at the door, his place planted: the first walk in is HIS card (the tag his name, HOME, no
      relation bar, YOURS · LOS PERROS, one of his people speaking, never THE ELDER); the walk round steps by real taps through every line;
      once said it is not said again: the second walk in welcomes him back
   L2 every word on every frame of his place (title, camera line, gate sign, desk, phone) carries his name and never 'Custom'; the map's
      plates name him; the hover card says HELD BY LOS PERROS, TO YOU: YOURS; a job settled there moves no opinion of him
   S4 (rule 633) the three an empty lot offers are the ones that fix the pains he has (a man hurt: the roof's bed first; meat: the cold room
      when it is his; a pain already fixed halves); never a locked one; each its short line
   L5 (rule 633(a)) on the demo an empty lot after the first build shows three, each with what it fixes, MORE and HOW IT WORKS, none of
      the chips or the night box
   L3 HOW IT WORKS on the desk, by a real tap, says the walk round from his people's mouth; NAME IT 'EL RANCHO' puts it on top with
      LOS PERROS under it
   node gates/your_place_is_yours_gate.js [--static] [--profile phone_landscape] [--shots] */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined ? '  [' + x + ']' : '')); };
const HB = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/home_base.json'), 'utf8'));
const H = require(path.join(ROOT, 'engine/bohemia_home.js')); H.setData(HB);
const SCR = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_SETTLEMENT_SCREEN.html'), 'utf8');
const HOV = fs.readFileSync(path.join(ROOT, 'slices/bohemia_hover_map.js'), 'utf8');
const FS = fs.readFileSync(path.join(ROOT, 'engine/bohemia_feedstream.js'), 'utf8');
const CITY = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_CITY_WORLD.html'), 'utf8');

{ const r = H.make('g'), a = H.titleOf(r, 'los perros'); H.plant(r, { x: 1, y: 1 }, 2, { ok: true }); const b = H.titleOf(r, 'LOS PERROS'), c = H.titleOf(r, 'Custom'), d0 = H.titleOf(r, null);
  H.rename(r, 'el rancho'); const e = H.titleOf(r, 'LOS PERROS');
  ok('S1 one name: before planting ' + a.title + ' / ' + a.under + '; planted ' + b.title + ' / ' + b.under + '; named ' + e.title + ' / ' + e.under + '; the slot id as a company reads ' + c.title + ', none ' + d0.title,
    a.title === 'LOS PERROS' && a.under === 'YOUR CAMP' && b.title === 'LOS PERROS' && b.under === 'HOME' && e.title === 'EL RANCHO' && e.under === 'LOS PERROS' && e.named && !/CUSTOM/.test(c.title) && !/CUSTOM/.test(d0.title) && b.of === "LOS PERROS'"); }
{ const Y = HB.yours || {}, T = Y.tour || [];
  ok('S2 the walk round: ' + T.length + ' lines, longest ' + Math.max(...T.map(s => s.length)) + ' letters, calls him boss, draft, HOW IT WORKS and YOURS named, welcome lines ' + (Y.welcome || []).length,
    Y.draft === true && T.length >= 3 && T.length <= 6 && T.every(s => s.length <= 90) && T.some(s => /\bboss\b/i.test(s)) && /HOW IT WORKS/.test(Y.how || '') && Y.held_by === 'YOURS' && (Y.welcome || []).length >= 1 && (Y.welcome || []).every(s => /boss/i.test(s))); }
{ const ar = SCR.slice(SCR.indexOf('function arrive(){'), SCR.indexOf('function arrive(){') + 4000), hb = ar.indexOf('homeArrive(o)'), op = ar.indexOf('WHAT THEY THINK OF YOU');
  const legs = { arrival_home_first: hb > 0 && op > hb && /if\(!HA\)\{/.test(ar), title: /getElementById\('pname'\)\.textContent = S\.camp \? campTitle\(\) : placeShown\(\)/.test(SCR),
    hover: /if \(homeIs\(t && t\.name\)\) return homeCard\(t, key, box\);/.test(HOV), desk_voice: /if\(\(k === 'build' \|\| k === 'lot'\) && homeHere\(\)\) return homeSpeak\(line\);/.test(SCR),
    feed: /mineId\(d\.faction_id\)/.test(FS), relation: /homeHere\(\) && relId\(place\) === relId\(\)\) return null;/.test(SCR), city_title: /function homeTitle\(\)/.test(CITY) && /name: TT\.title \|\| BohemiaHome\.nameOf\(r\)/.test(CITY) };
  ok('S3 the wiring: ' + Object.keys(legs).map(k => k + (legs[k] ? '' : ' MISSING')).join(', '), Object.values(legs).every(Boolean)); }
{ const P = HB.pains || {}, a = H.painDesk(null, { standing: ['garden'], foodDays: 2, wounded: 1, bats: 80, meat: 1, bag: 2 }), b = H.painDesk({ coldroom: { open: false }, solar: { open: false } }, { standing: ['garden', 'tank', 'wall'], foodDays: 10, bats: 500, bag: 6 });
  const c = H.painDesk(null, { standing: [], foodDays: 1 }), d2 = H.painDesk(null, { standing: ['garden', 'field', 'vat'], foodDays: 1 });
  ok('S4 the three by pain: a man hurt, meat, low batteries -> ' + a.map(x => x.id).join(',') + '; fed, walled, cold room and panel locked -> ' + b.map(x => x.id).join(',') + '; hungry -> ' + c[0].id + '; three food builds standing -> food falls to ' + (d2.findIndex(x => x.pain === 'food')),
    P.draft === true && a.length === 3 && a[0].id === 'roof' && a.some(x => x.id === 'coldroom') && b.length === 3 && !b.some(x => x.id === 'coldroom' || x.id === 'solar') && b[0].id === 'shed' && c[0].pain === 'food' && d2.every(x => x.pain !== 'food' || x.score < 3) && [a, b, c].every(L => L.every(x => x.fix && x.fix.length <= 28))); }
if (process.argv.includes('--static')) { console.log('\n' + pass + '/' + fail); process.exit(fail ? 1 : 0); }

const arg = n => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };
const PROF = arg('--profile') || 'phone_portrait', SHOTS = process.argv.includes('--shots'), NAME = 'LOS PERROS';
const OUT = path.join(ROOT, 'records/target/home_base_twelve');
async function words(P) { const out = []; for (const f of P.frames()) { try { out.push(...await f.evaluate(() => { const r = [], w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
  while ((n = w.nextNode())) { const s = n.textContent.trim(), e = n.parentElement; if (!s || !e || /^(SCRIPT|STYLE)$/.test(e.tagName)) continue; const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden') continue; const b = e.getBoundingClientRect(); if (b.width < 1 || b.height < 1) continue; r.push(s); }
  document.querySelectorAll('canvas[data-title], canvas[data-line]').forEach(c => { r.push(c.dataset.title || ''); r.push(c.dataset.line || ''); }); return r; })); } catch (e) {} } return out; }
(async () => {
  const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const { throughTheTitle } = require(path.join(ROOT, 'tools/bohemia_through_the_title.js'));
  const d = await drive.open({ profile: PROF, keepCards: true, beforeTap: async (pg) => {
    for (let i = 0; i < 120; i++) { if (await pg.evaluate(() => !!window.__LOAD_READY && !!document.getElementById('title')).catch(() => false)) break; await pg.waitForTimeout(250); }
    await pg.waitForTimeout(1500); await throughTheTitle(pg); await pg.waitForTimeout(1800);
    for (let i = 0; i < 40; i++) { if (await pg.$('#newconame')) break; await pg.waitForTimeout(250); }
    const inp = await pg.$('#newconame'); if (inp) { await inp.tap().catch(() => {}); await inp.fill(NAME); await pg.evaluate(() => document.getElementById('newconame').blur()); await pg.waitForTimeout(400); } } });
  const P = d.page, F = d.fr;
  for (let i = 0; i < 60; i++) { if (await F.evaluate(() => !!(window.BohemiaHome && BohemiaHome.data() && window.BohemiaHomeMap)).catch(() => false)) break; await P.waitForTimeout(250); }
  await P.evaluate(() => { try { if (window.BohemiaCrashbox && BohemiaCrashbox.setHints) BohemiaCrashbox.setHints(false); } catch (e) {} });
  await F.evaluate(() => { try { loopClose(); } catch (e) {} DAY.day = 2; const x0 = city.x, y0 = city.y; let at = null;
    for (let r = 2; r < 30 && !at; r++) for (let dy = -r; dy <= r && !at; dy++) for (let dx = -r; dx <= r; dx++) { const x = x0 + dx, y = y0 + dy; if (!cityWalkable(x, y)) continue; const ch = BohemiaHomeMap.choose(x, y); if (ch && ch.g && ch.g.ok) { at = [ch.x, ch.y]; break; } }
    BohemiaHomeMap.plantAt(at[0], at[1]); const w = wagonGet() || {}; w.tape = 80; w.food = 20; wagonPut(w);
    const bk = lotBookFor(BohemiaBetween.mine()), P0 = purseGet(); BohemiaPurse.credit(P0, 'electricity', 600, 'gate', 'gate', DAY.day);
    try { BohemiaLotBuild.start(bk, P0, { x: 4, y: 0 }, 'garden', DAY.day, lotHoldFor(BohemiaBetween.mine())); } catch (e) {}
    for (const k in bk.lots) bk.lots[k].done = true; DAY.day = DAY.day + 1; try { lotWake(); } catch (e) {} T.min = 9 * 60; homeSave(); });
  const open = async () => { await F.evaluate(() => { try { loopClose(); } catch (e) {} });
    await P.waitForTimeout(800);
    await F.evaluate(() => { const bs = ctBases(), n = BohemiaBetween.mine(), t = { name: n, x: bs[n].x, y: bs[n].y, tier: mapTierOf(n) }; city.x = t.x; city.y = t.y; loopOpenTown(t); });
    let fr = null; for (let i = 0; i < 80 && !fr; i++) { await P.waitForTimeout(250); for (const x of P.frames()) if (/SETTLEMENT/.test(x.url()) && await x.evaluate(() => !!document.getElementById('arrive')).catch(() => false)) { fr = x; break; } }
    return fr; };
  /* the tape's label as the place pops out of the phone (it said PLAY CUSTOM): every one written is kept */
  await P.evaluate(() => { window.__TAPE_LABELS = []; new MutationObserver(() => { document.querySelectorAll('.bp-l').forEach(e => { const t = e.textContent; if (window.__TAPE_LABELS.indexOf(t) < 0) window.__TAPE_LABELS.push(t); }); }).observe(document.body, { childList: true, subtree: true }); });
  /* L1 the first walk in */
  await F.evaluate(() => { try { localStorage.removeItem('bohemia.firsttown.v1'); } catch (e) {} });
  let fr = await open();
  if (!fr) { ok('L1 his place opened', false); } else {
    for (let i = 0; i < 20; i++) { if (await fr.evaluate(() => !!window.__HOME_ARRIVE).catch(() => false)) break; await P.waitForTimeout(200); }
    /* YOUR PLACE ONE 12/13 (VAMILY rule 645(e), Paolo 12/13: 'it's still like this like text box UI dog shit'): the walk-in at his place is
       no longer a card (the torn tag, a paragraph, YOURS); it is a small bubble over the one of his people who says it, his face and what
       came in as pictures. L1 and L1b are re-aimed to that (nothing else of this gate is loosened): no tag, no relation bar, no YOURS row,
       no paragraph; said by one of HIS people; a real tap on the bubble puts it away and the walk round is marked said */
    const A = await fr.evaluate(() => { const a = document.getElementById('arrive'), b = a && a.querySelector('.ypbub'); return { home: a && a.dataset.home, band: a && a.dataset.band, ypb: !!(a && a.classList.contains('ypb')), bub: !!b,
      tag: !!(a && a.querySelector('canvas.tag')), op: !!(a && a.querySelector('.op')), fac: !!(a && a.querySelector('.fac')), face: !!(b && b.querySelector('canvas.ypf')), para: b && b.querySelector('p') ? b.querySelector('p').textContent : null,
      letters: a ? (a.innerText || '').replace(/[\s\d]/g, '').length : -1, who: (window.__YP_BUBBLE || {}).who || null, H: window.__HOME_ARRIVE }; });
    if (SHOTS) await P.screenshot({ path: path.join(OUT, 'gate_first_walk_in_' + PROF + '.jpg'), type: 'jpeg', quality: 80, scale: 'css' });
    const T = (HB.yours || {}).tour || [];
    ok('L1 the first walk in is a bubble of his own, not a card: ' + (A.ypb && A.bub ? 'a bubble' : 'NO BUBBLE') + ', ' + (A.tag ? 'A TORN TAG' : 'no tag') + ', ' + (A.op ? 'A RELATION BAR' : 'no relation bar') + ', ' + (A.fac ? 'A YOURS ROW' : 'no YOURS row') + ', his face ' + A.face + ', said by ' + A.who + ', ' + A.letters + ' letters' + (A.para ? ' "' + A.para + '"' : ''),
      A.home === '1' && A.band === 'yours' && A.ypb && A.bub && !A.tag && !A.op && !A.fac && A.face && A.who && !/ELDER|^YOU$|^YOUR MAN$/.test(A.who) && !A.para && A.letters === 0 && A.H && A.H.tour === true && A.H.lines.length === T.length);
    const fb = await (await fr.frameElement()).boundingBox();
    const bb = await fr.evaluate(() => { const b = document.querySelector('#arrive .ypbub.on'); if (!b) return null; const r = b.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }).catch(() => null);
    if (bb) { await P.touchscreen.tap(fb.x + bb[0], fb.y + bb[1]); await P.waitForTimeout(450); }
    const S2 = await fr.evaluate(() => ({ said: (window.__HOME_ARRIVE || {}).said || [], up: !!document.getElementById('arrive') }));
    const toured = await F.evaluate(() => BohemiaHomeMap.toured(false));
    ok('L1b a real tap on the bubble puts it away: ' + (bb ? 'tapped' : 'NOTHING TO TAP') + ', the card ' + (S2.up ? 'STILL UP' : 'gone') + ', the walk round marked said ' + toured + ', ' + S2.said.length + ' line(s) said as words', !!bb && !S2.up && toured && S2.said.length === 1);
    fr = await open(); for (let i = 0; i < 20; i++) { if (await fr.evaluate(() => !!window.__HOME_ARRIVE).catch(() => false)) break; await P.waitForTimeout(200); }
    const A2 = await fr.evaluate(() => window.__HOME_ARRIVE);
    ok('L1c the second walk in welcomes him back: "' + (A2 && A2.lines[0]) + '"', A2 && A2.tour === false && A2.lines.length === 1 && /boss/i.test(A2.lines[0]));
    for (let i = 0; i < 40; i++) { if (await fr.evaluate(() => !document.getElementById('arrive')).catch(() => false)) break; await P.waitForTimeout(250); }
    await P.waitForTimeout(2500);
    /* L2 every word, the plates, the hover card, the relation */
    const W = await words(P), bad = W.filter(s => /\bcustom\b/i.test(s)), named = W.filter(s => s.toUpperCase().indexOf(NAME) >= 0).length;
    const t2 = await fr.evaluate(() => ({ pname: document.getElementById('pname').textContent, sign: (window.parent.BohemiaHomeMap.state() || {}).name }));
    const hv = await F.evaluate(() => { const bs = ctBases(), n = BohemiaBetween.mine(); const c = BohemiaHoverMap.townCard({ name: n, x: bs[n].x, y: bs[n].y }, 'k', null); return { title: c.title, rows: c.rows.map(r => r[0] + ':' + r[1]) }; });
    const plates = await F.evaluate(() => (window.__MAP_PLATE_NAMES || []).filter(Boolean));
    const tapes = await P.evaluate(() => window.__TAPE_LABELS || []);
    const rel = await fr.evaluate(() => { try { return window.__HOME_YOURS.rel('done'); } catch (e) { return 'threw ' + e.message; } });
    ok('L2 his name everywhere: ' + named + ' words name ' + NAME + ', title ' + t2.pname + ', gate sign ' + t2.sign + ', the tape as it opens ' + JSON.stringify(tapes) + '; Custom on screen ' + bad.length + (bad.length ? ' (' + bad.slice(0, 3).join(' | ') + ')' : ''),
      bad.length === 0 && !tapes.some(t => /custom/i.test(t)) && named >= 1 && t2.pname === NAME && t2.sign === NAME);
    ok('L2b the hover card: ' + hv.title + ' ' + hv.rows.join(', ') + '; the map plates have no CUSTOM (' + plates.filter(p => /CUSTOM/i.test(p)).length + '); a job settled at his place moves his opinion: ' + JSON.stringify(rel),
      hv.title === NAME && hv.rows.indexOf('HELD BY:' + NAME) >= 0 && hv.rows.indexOf('TO YOU:YOURS') >= 0 && !plates.some(p => /CUSTOM/i.test(p)) && rel === null);
    /* L5 ONE PLAN: an empty lot after the first build offers three, each its price and what it fixes, MORE and HOW IT WORKS; the four widgets are gone.
       RE-AIMED 12/13 by HOME BASE THIRTEEN (rule 633(a), its own gate gates/one_plan_at_his_place_gate.js): the three may be his own buildings
       (data-place) as well as builds, and MORE is SOMETHING ELSE (the next three, [data-home=else]), there only when more than three are open */
    { const lot0 = await fr.evaluate(() => { const x = BohemiaSettlement.where('build'); return x ? [x.x, x.y] : null; });
      if (lot0) { await P.touchscreen.tap(fb.x + lot0[0], fb.y + lot0[1]); await P.waitForTimeout(1600); }
      const D = await fr.evaluate(() => { const q = s => Array.from(document.querySelectorAll(s)); return { picks: q('#sbody .act[data-build], #sbody .act[data-place]').map(e => ({ id: e.dataset.build || e.dataset.place, pain: e.dataset.pain || null, em: e.querySelector('em') ? e.querySelector('em').textContent : '' })),
        more: !!document.querySelector('#sbody .act.hmore, #sbody [data-home=else]') || ((window.__HOME_PLAN1 || {}).rest === 0), how: !!document.querySelector('#sbody .hhow'), can: !!document.querySelector('#sbody .hcan'), desk: !!document.querySelector('#sbody .hdesk'), who: document.querySelector('#sbody .who .nm') && document.querySelector('#sbody .who .nm').textContent,
        pics: q('#sbody .act[data-build], #sbody .act[data-place]').every(e => { const i = e.querySelector('img.ypp'); return !!(i && i.getAttribute('src')) && !!e.querySelector('.ypc img'); }), letters: (document.getElementById('sbody').innerText || '').replace(/[^A-Za-z]/g, '').length - ((document.querySelector('#sbody .yp2say') || {}).innerText || '').replace(/[^A-Za-z]/g, '').length, first: !!document.querySelector('#sbody .yp2say'), ghost: (window.__YB_STATE && window.__YB_STATE().ghost) || null }; });
      if (SHOTS) await P.screenshot({ path: path.join(OUT, 'gate_one_plan_' + PROF + '.jpg'), type: 'jpeg', quality: 80, scale: 'css' });
      /* RE-AIMED 12/13 by YOUR PLACE ONE (VAMILY rule 645(b)(e): a strip of PICTURES, never a list of words, a ghost on the plot): the three by pain
         are pictures with their counts, no mouth's paragraph and no letters on the strip, and the first already stands on the plot as a ghost
         (it was: said by one of his people) */
      ok('L5 one plan on an empty lot: ' + D.picks.map(x => x.id + ' (' + x.pain + ')').join(', ') + ', MORE ' + D.more + ', HOW IT WORKS ' + D.how + ', the chips ' + D.can + ', the night box ' + D.desk + ', pictures ' + D.pics + ', ' + D.letters + ' letters, said by ' + D.who + ', the ghost ' + JSON.stringify(D.ghost),
        /* RE-AIMED 12/15 by YOUR PLACE TWO (VAMILY rule 652(c): 'one line on the screen says what he is doing the first time'): the first strip carries
           ONE line from one of his people, 'Pick what we build here.' (.yp2say); nothing else on it has a letter */
        D.picks.length === 3 && D.picks.every(x => x.pain) && D.more && D.how && !D.can && !D.desk && (!D.who || D.first) && D.pics && D.letters === 0 && !!D.ghost);
      const cl = await fr.evaluate(() => { const e = document.getElementById('close'); if (!e) return null; const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
      if (cl) { await P.touchscreen.tap(fb.x + cl[0], fb.y + cl[1]); await P.waitForTimeout(900); } }
    /* L3 HOW IT WORKS by a real tap; NAME IT */
    const lot = await fr.evaluate(() => { const x = BohemiaSettlement.where('build'); return x ? [x.x, x.y] : null; });
    let how = null;
    if (lot) { await P.touchscreen.tap(fb.x + lot[0], fb.y + lot[1]); await P.waitForTimeout(1500);
      const more = await fr.evaluate(() => { const e = document.querySelector('#sbody .act.hmore'); if (!e) return null; const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
      if (more) { await P.touchscreen.tap(fb.x + more[0], fb.y + more[1]); await P.waitForTimeout(1200); }
      const hb = await fr.evaluate(() => { const e = document.querySelector('#sbody .hhow'); if (!e) return null; e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
      if (hb) { await P.waitForTimeout(400); await P.touchscreen.tap(fb.x + hb[0], fb.y + hb[1]); await P.waitForTimeout(1200); }
      how = await fr.evaluate(() => ({ H: window.__HOME_HOW, who: document.querySelector('#sbody .who .nm') && document.querySelector('#sbody .who .nm').textContent, said: document.querySelector('#sbody .who p') && document.querySelector('#sbody .who p').textContent }));
      if (SHOTS) await P.screenshot({ path: path.join(OUT, 'gate_how_it_works_' + PROF + '.jpg'), type: 'jpeg', quality: 80, scale: 'css' }); }
    ok('L3 HOW IT WORKS by a real tap: said by ' + (how && how.who) + ', ' + (how && how.H ? how.H.lines.length : 0) + ' lines', !!(how && how.H && how.H.lines.length >= 3 && how.who && !/^YOU$|ELDER/.test(how.who) && /boss/i.test(how.said || '')));
    await F.evaluate(() => { window.postMessage({ type: 'BOHEMIA_HOME_RENAME', name: 'el rancho' }, '*'); }); await P.waitForTimeout(800);
    const nt = await F.evaluate(() => BohemiaHomeMap.title());
    ok('L3b NAME IT: ' + nt.title + ' over ' + nt.under, nt.title === 'EL RANCHO' && nt.under === NAME);
  }
  const errs = (d.errs || []).filter(e => /homeArrive|homeSpeak|homeTitle|homeCard|homeHere|placeShown/.test(String(e)));
  ok('L4 no error from this build\'s code (' + errs.length + ')', errs.length === 0, errs.slice(0, 2).join(' | '));
  console.log('\n' + pass + '/' + fail); try { await d.browser.close(); } catch (e) {} process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
