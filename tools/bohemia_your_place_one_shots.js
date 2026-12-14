#!/usr/bin/env node
/* YOUR PLACE ONE 12/13/26 (VAMILY rule 645, Paolo 12/13: 'I want it like Stardew Valley, but on my phone... it's still like this
   like text box UI dog shit'). PLAY HIS PLACE FROM HIS LATE SAVE AND PHOTOGRAPH IT, at the three sizes of screen law 17 (the phone
   upright 390x844, on its side 844x390, his widescreen laptop 1920x1080). The coordinator's day-52 company (44,000 batteries, the
   nine hires) as tools/bohemia_coordinator_late_save_eyes.js seeds it; his place planted near him; the approved builds up (garden
   bed, water tank, solar panel) and a shed, a wall and a kennel; two people living there; somebody at his gate. Then: the map, his
   place, an empty plot tapped, a built thing tapped, the gate tapped. Every visible word of every screen is read back, and every
   box of words (a sheet, a card, a panel) is listed with its size, so the round can count the text boxes it kills.
   node tools/bohemia_your_place_one_shots.js --tag before [--only phone_portrait|phone_landscape|widescreen]
   Writes records/target/your_place_one/<tag>_<n>_<what>_<profile>.jpg and <tag>_words_<profile>.json. */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(ROOT, 'records/target/your_place_one');
fs.mkdirSync(OUT, { recursive: true });
const arg = n => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };
const TAG0 = arg('--tag') || 'before';
const PROFS = ['phone_portrait', 'phone_landscape', 'widescreen'].filter(p => !arg('--only') || p === arg('--only'));
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];

async function words(P) {
  const out = [];
  for (const f of P.frames()) { try { const t = await f.evaluate(() => { const r = []; const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let n; while ((n = w.nextNode())) { const s = n.textContent.trim(); if (!s) continue; const e = n.parentElement; if (!e) continue; const cs = getComputedStyle(e);
        if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0 || /^(SCRIPT|STYLE)$/.test(e.tagName)) continue; const b = e.getBoundingClientRect(); if (b.width < 1 || b.height < 1 || b.bottom < 0 || b.top > innerHeight) continue; r.push(s); }
      return r; }); out.push(...t.map(s => s.slice(0, 200))); } catch (e) {} }
  return out;
}
/* every box of words in the settlement frame: an element on screen holding 12 or more letters of text of its own children */
async function boxes(fr) {
  return fr.evaluate(() => { const out = []; for (const id of ['sheet', 'arrive', 'hplan', 'hstrip', 'hcard']) { const e = document.getElementById(id); if (!e) continue; const r = e.getBoundingClientRect(), cs = getComputedStyle(e);
    if (r.width < 4 || r.height < 4 || cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) continue; if (e.classList.contains('on') === false && (id === 'sheet' || id === 'arrive')) continue;
    out.push({ id, w: Math.round(r.width), h: Math.round(r.height), letters: (e.innerText || '').replace(/\s+/g, '').length, text: (e.innerText || '').replace(/\s+/g, ' ').slice(0, 160) }); } return out; }).catch(() => []);
}
async function run(prof, o) { o = o || {}; const TAG = o.tag || TAG0, SHOTS = o.shots !== false;
  const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const d = await drive.open({ profile: prof, fog: false, engage: false, arm });
  const P = d.page, F = d.fr, said = {}, box = {}, log = [], errs = [];
  P.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  await F.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function' && window.BohemiaHomeMap && window.BohemiaHome && BohemiaHome.data(), null, { timeout: 180000 });
  await P.evaluate(() => { try { if (window.BohemiaCrashbox && BohemiaCrashbox.setHints) BohemiaCrashbox.setHints(false); } catch (e) {} });
  let n = 0; const shot = async (what, fr) => { const k = String(++n).padStart(2, '0'); if (SHOTS) await P.screenshot({ path: path.join(OUT, TAG + '_' + k + '_' + what + '_' + prof + '.jpg'), type: 'jpeg', quality: 80, scale: 'css' }); said[k + '_' + what] = await words(P); if (fr) box[k + '_' + what] = await boxes(fr); log.push(k + '_' + what); };
  /* the late save (the coordinator's seed), then his place planted near him with the approved builds up */
  const setup = await F.evaluate(([H]) => {
    localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
    try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
    try { loopClose(); } catch (e) {}
    DAY.day = 50; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
    loopSettleBats(44000, 'late save');
    const x0 = city.x, y0 = city.y; let at = null;
    for (let r = 2; r < 30 && !at; r++) for (let dy = -r; dy <= r && !at; dy++) for (let dx = -r; dx <= r; dx++) { const x = x0 + dx, y = y0 + dy; if (!cityWalkable(x, y)) continue; const ch = BohemiaHomeMap.choose(x, y); if (ch && ch.g && ch.g.ok) { at = [ch.x, ch.y]; break; } }
    BohemiaHomeMap.plantAt(at[0], at[1]); const w = wagonGet() || {}; w.tape = 80; w.food = 20; wagonPut(w);
    try { const bag = JSON.parse(localStorage.getItem('bohemia.bag.v1') || '[]') || []; bag.push({ id: 'guard_dog', kind: 'dog', name: 'guard dog', keep: true }); localStorage.setItem('bohemia.bag.v1', JSON.stringify(bag)); } catch (e) {}
    const bk = lotBookFor(BohemiaBetween.mine()), P0 = purseGet(); BohemiaPurse.credit(P0, 'electricity', 600, 'shots', 'shots', DAY.day);
    [['garden', 6], ['tank', 4], ['solar', 2], ['shed', 0], ['kennel', 5]].forEach(([id, x]) => { try { BohemiaLotBuild.start(bk, P0, { x: x, y: 0 }, id, DAY.day, lotHoldFor(BohemiaBetween.mine())); } catch (e) {} });
    const r = homeRec(); ['RAMON', 'LUPE'].forEach(nm => { try { BohemiaHome.addResident(r, { name: nm, why: 'came', day: 1 }); } catch (e) {} });
    for (const k in bk.lots) bk.lots[k].done = true; DAY.day = DAY.day + 2; try { lotWake(); } catch (e) {}
    r.kennel = { since: DAY.day - 7, ready: 0 }; r.lastMorning = null; try { homeMorning(); } catch (e) {}
    r.toured = 1; r.gate = { name: 'MARISOL', line: 'They put us out of the church shelter three days ago. I have a boy, he\'s eight. He\'s quiet.', day: DAY.day, until: DAY.day + 2 };
    T.min = 21 * 60; homeSave(); const bs = ctBases(), m = BohemiaBetween.mine(); city.x = bs[m].x; city.y = bs[m].y + 3; try { render(); } catch (e) {}
    return { day: DAY.day, lots: Object.keys(bk.lots).map(k => k + ':' + bk.lots[k].id), bats: (purseGet() || {}).electricity, tier: typeof homeTier === 'function' ? homeTier() : null };
  }, [HIRES]);
  console.log(prof + ' setup', JSON.stringify(setup).slice(0, 500));
  await P.waitForTimeout(2500); await shot('map');
  await F.evaluate(() => { const bs = ctBases(), n = BohemiaBetween.mine(), t = { name: n, x: bs[n].x, y: bs[n].y, tier: mapTierOf(n) }; city.x = t.x; city.y = t.y; loopOpenTown(t); });
  let fr = null; for (let i = 0; i < 80 && !fr; i++) { await P.waitForTimeout(400); for (const x of P.frames()) if (/SETTLEMENT/.test(x.url()) && await x.evaluate(() => { try { return BohemiaSettlement.ready(); } catch (e) { return false; } }).catch(() => false)) { fr = x; break; } }
  if (!fr) { console.log(prof + ': his place did not open'); await d.close(); return { prof, opened: false }; }
  for (let i = 0; i < 40; i++) { const up = await fr.evaluate(() => !!document.getElementById('arrive')).catch(() => false), tape = await P.evaluate(() => !!document.querySelector('.bp-p, .bp-w')).catch(() => false); if (up && !tape) break; await P.waitForTimeout(150); }
  await P.waitForTimeout(300); await shot('walk_in', fr);
  for (let i = 0; i < 40; i++) { if (await fr.evaluate(() => { const a = document.getElementById('arrive'); return !(a && a.classList.contains('on')); }).catch(() => false)) break; await P.waitForTimeout(250); }
  await P.waitForTimeout(3500); await shot('inside', fr);
  const fb = await (await fr.frameElement()).boundingBox();
  const tapAt0 = async (pt) => { if (!pt) return false; if (prof === 'widescreen') await P.mouse.click(pt[0], pt[1]); else await P.touchscreen.tap(pt[0], pt[1]); return true; };
  const tapAt = async (pt) => { if (!pt) return false; if (prof === 'widescreen') await P.mouse.click(pt[0], pt[1]); else await P.touchscreen.tap(pt[0], pt[1]); await P.waitForTimeout(1500); return true; };
  const pageAt = async (fn, a) => { const p = await fr.evaluate(fn, a).catch(() => null); return p ? [fb.x + p[0], fb.y + p[1]] : null; };
  const close = async () => { const c = await pageAt(() => { const e = document.getElementById('close'); if (!e) return null; const r = e.getBoundingClientRect(); return r.width > 2 && getComputedStyle(e).display !== 'none' ? [r.left + r.width / 2, r.top + r.height / 2] : null; }); if (c) { await tapAt(c); } };
  const tapLot = async (n) => pageAt((n) => { const q = window.__HOME_FEED_AT && window.__HOME_FEED_AT(n); return q ? [q.x, q.y] : null; }, n);
  /* STEP 1 (rule 645(a)): his man walks where the ground is tapped; the camera pans with a drag and zooms with a pinch (the wheel on the laptop) */
  const yp = async () => fr.evaluate(() => window.__YP ? window.__YP() : null).catch(() => null);
  const step1 = { at_in: await yp() };
  const cdp = prof === 'widescreen' ? null : await P.context().newCDPSession(P);
  const touch = async (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map((p, i) => ({ x: p[0], y: p[1], id: i + 1 })) });
  const drag = async (a, b, n) => { n = n || 8; if (!cdp) { await P.mouse.move(a[0], a[1]); await P.mouse.down(); for (let i = 1; i <= n; i++) await P.mouse.move(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n); await P.mouse.up(); }
    else { await touch('touchStart', [a]); for (let i = 1; i <= n; i++) await touch('touchMove', [[a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]]); await touch('touchEnd', []); } await P.waitForTimeout(400); };
  const pinch = async (c, d0, d1) => { if (!cdp) { await P.mouse.move(c[0], c[1]); await P.mouse.wheel(0, d1 < d0 ? 400 : -400); await P.waitForTimeout(400); return; }
    const pts = d => [[c[0] - d / 2, c[1]], [c[0] + d / 2, c[1]]]; await touch('touchStart', pts(d0)); for (let i = 1; i <= 8; i++) await touch('touchMove', pts(d0 + (d1 - d0) * i / 8)); await touch('touchEnd', []); await P.waitForTimeout(400); };
  const lane = await pageAt(() => { const q = window.__YP_AT && window.__YP_AT(26, 17); return q ? [q.x, q.y] : null; });
  if (lane) { await tapAt(lane); await P.waitForTimeout(2500); step1.walk = await yp(); await shot('his_man_walks', fr); await close(); }
  const mid = [Math.round(fb.x + fb.width / 2), Math.round(fb.y + fb.height * .45)];
  await drag(mid, [mid[0] - Math.round(fb.width * .25), mid[1] + 20]); step1.panned = await yp(); await shot('panned', fr);
  await pinch(mid, 200, 80); await P.waitForTimeout(300); step1.out = await yp(); await shot('zoomed_out', fr);
  await pinch(mid, 80, 200); await P.waitForTimeout(300); step1.back = await yp();
  console.log(prof + ' step1', JSON.stringify(step1).slice(0, 900));
  const empty = await fr.evaluate(() => { const S0 = (window.__HOME_FEED || {}).slots || {}; for (const n of [6, 7, 8, 5, 10, 11, 9, 12, 1, 2, 3, 4]) if (!S0[n] && window.__HOME_PLOT_AT && window.__HOME_PLOT_AT(n)) { const p = window.__HOME_PLOT_AT(n), e = document.elementFromPoint(p.x, p.y); if (e && e.id === 'hfeed') return n; } return null; });
  const ep = empty ? await pageAt((n) => { const q = window.__HOME_PLOT_AT(n); return q ? [q.x, q.y] : null; }, empty) : null;
  /* STEP 2 (rule 645(b)): the strip of pictures and the ghost; another picture; the ghost tapped puts it up; a held thing carried to a lit plot */
  const step2 = {};
  const sel = async (q) => pageAt((q) => { const e = document.querySelector(q); if (!e) return null; const r = e.getBoundingClientRect(); return r.width > 2 ? [r.left + r.width / 2, r.top + r.height / 2] : null; }, q);
  if (await tapAt(ep)) { await shot('empty_plot', fr); step2.strip = await fr.evaluate(() => window.__YB_STATE ? window.__YB_STATE() : null);
    const two = await fr.evaluate(() => { const L = [...document.querySelectorAll('#sbody .act.ypt[data-build], #sbody .act.ypt[data-place]')].filter(b => !b.disabled); return L[1] ? (L[1].dataset.build || L[1].dataset.place) : null; });
    if (two) { await tapAt(await sel('#sbody .act.ypt[data-build="' + two + '"], #sbody .act.ypt[data-place="' + two + '"]')); await shot('ghost_two', fr); step2.two = await fr.evaluate(() => window.__YB_STATE()); }
    const gp = await pageAt((n) => { const q = window.__HOME_PLOT_AT(n); return q ? [q.x, q.y] : null; }, empty);
    if (gp) { if (prof === 'widescreen') await P.mouse.click(gp[0], gp[1]); else await P.touchscreen.tap(gp[0], gp[1]); await P.waitForTimeout(500); await shot('goes_up', fr); step2.up = await fr.evaluate(() => ({ s: window.__YB_STATE(), built: window.__YB_BUILT || null, bought: window.__HOME_BOUGHT || null, landed: window.__HOME_LANDED || null }));
      await P.waitForTimeout(1800); await shot('it_stands', fr); }
    await close(); }
  /* hold the garden and carry it */
  const gl = await fr.evaluate(() => { const S0 = (window.__HOME_FEED || {}).slots || {}; for (const n in S0) if (S0[n].id === 'garden') return +n; return null; });
  if (gl) { const a = await tapLot(gl);
    if (a) { if (cdp) await touch('touchStart', [a]); else { await P.mouse.move(a[0], a[1]); await P.mouse.down(); }
      await P.waitForTimeout(800); step2.lift = await fr.evaluate(() => window.__YB_LIFT || null);
      const to = step2.lift && step2.lift.can && step2.lift.can.length ? step2.lift.can[step2.lift.can.length - 1] : null;
      const b = to ? await pageAt((n) => { const q = window.__HOME_PLOT_AT(n); return q ? [q.x, q.y] : null; }, to) : null;
      if (b) { for (let i = 1; i <= 8; i++) { const x = a[0] + (b[0] - a[0]) * i / 8, y = a[1] + (b[1] - a[1]) * i / 8; if (cdp) await touch('touchMove', [[x, y]]); else await P.mouse.move(x, y); }
        await P.waitForTimeout(400); await shot('carry', fr); step2.carry = await fr.evaluate(() => window.__YB_STATE()); }
      if (cdp) await touch('touchEnd', []); else await P.mouse.up(); await P.waitForTimeout(900); step2.dropped = await fr.evaluate(() => ({ d: window.__YB_DROPPED || null, moved: window.__HOME_MOVED || null })); await shot('set_down', fr); await close(); } }
  console.log(prof + ' step2', JSON.stringify(step2).slice(0, 1500));
  /* STEP 3 (rule 645(c), 639(b)(c)): what each thing made waits on it as a bubble; a tap takes it (it flies to the stash); his stall sells
     food and medicine; the people with work stand at his gate */
  const step3 = {}; const yc = () => fr.evaluate(() => window.__YC ? window.__YC() : null).catch(() => null);
  step3.at = await yc(); await shot('bubbles', fr);
  const ycAt = async (w, id) => pageAt(([w, id]) => { const q = window.__YC_AT && window.__YC_AT(w, id); return q ? [q.x, q.y] : null; }, [w, id]);
  const bub = await ycAt('bubble', null);
  if (bub) { await tapAt0(bub); await P.waitForTimeout(260); await shot('it_flies', fr); await P.waitForTimeout(900); step3.took = await fr.evaluate(() => ({ taken: window.__YC_TAKEN || null, flew: window.__YC_FLEW || null })); step3.after = await yc(); }
  const st = await ycAt('stall');
  if (st) { await tapAt(st); await shot('his_stall', fr); step3.stall = await fr.evaluate(() => window.__YC_STALL || null);
    const fd = await sel('#sbody .act.ypt[data-stall="food"]'); if (fd) { await tapAt0(fd); await P.waitForTimeout(250); await shot('bought_food', fr); await P.waitForTimeout(900); step3.bought = await fr.evaluate(() => window.__YC_BOUGHT || null); }
    await close(); }
  const jb = await ycAt('job');
  if (jb) { await tapAt(jb); await shot('work_at_the_gate', fr); step3.job = await fr.evaluate(() => window.__YC_JOBOPEN || null);
    const fc = await sel('#sbody .act.ypt.ypface'); if (fc) { await tapAt(fc); await shot('he_says_it', fr); step3.said = await fr.evaluate(() => window.__YC_SAID || null); }
    const tk = await sel('#sbody .act.ypt.yptake'); if (tk) { await tapAt(tk); step3.taken = await fr.evaluate(() => window.__YC_JOB || null); await shot('work_taken', fr); }
    await close(); }
  console.log(prof + ' step3', JSON.stringify(step3).slice(0, 1500));
  /* STEP 4 (rule 645(d)(f)): his people round the fire at night, the garden's crop by what waits on it; its own song; every thing heard */
  const step4 = {};
  step4.yd = await fr.evaluate(() => window.__YD ? window.__YD() : null).catch(() => null);
  const fire = step4.yd && step4.yd.fire ? await pageAt(() => { const f = window.__YD && window.__YD().fire; if (!f) return null; const q = window.__YP_AT ? null : null; return null; }) : null;
  step4.song = await P.evaluate(() => { try { const c = CITYMUS.candidates(); return { home: window.__YP_SONG || null, candidates: c.map(x => (MLOOPS[x.fi - MFACTIONS.length] || {}).n) }; } catch (e) { return { err: String(e).slice(0, 120) }; } }).catch(() => null);
  step4.heard = await fr.evaluate(() => { try { return window.BohemiaHeard && BohemiaHeard.homeIds ? BohemiaHeard.homeIds() : null; } catch (e) { return null; } }).catch(() => null);
  await close(); await fr.evaluate(() => window.__YD_SHOW ? window.__YD_SHOW() : null).catch(() => null); await P.waitForTimeout(700); await shot('the_fire', fr);
  console.log(prof + ' step4', JSON.stringify(step4).slice(0, 900));
  for (const id of ['garden', 'kennel', 'tank']) { const L = await fr.evaluate((id) => { const S0 = (window.__HOME_FEED || {}).slots || {}; for (const n in S0) if (S0[n].id === id) return +n; return null; }, id);
    if (L && await tapAt(await tapLot(L))) { await shot('built_' + id, fr); await close(); } }
  const gate = await pageAt(() => { const q = window.__HOME_GATE_AT && window.__HOME_GATE_AT(); return q ? [q.x, q.y] : null; });
  if (await tapAt(gate)) { await shot('the_gate', fr); await close(); }
  const drawn = await fr.evaluate(() => { const S0 = (window.__HOME_FEED || {}).slots || {}, o = {}; for (const n in S0) o[n] = (S0[n].kind || '') + ':' + (S0[n].pid || S0[n].id || ''); return o; });
  const res = { prof, tag: TAG, opened: true, setup, empty, drawn, step1, step2, step3, step4, shots: log, boxes: box, errs: errs.slice(0, 8), said };
  if (SHOTS) fs.writeFileSync(path.join(OUT, TAG + '_words_' + prof + '.json'), JSON.stringify(res, null, 1));
  console.log(prof + ': ' + n + ' shots ' + log.join(' ') + '; errors ' + errs.length + ' ' + JSON.stringify(errs).slice(0, 300));
  console.log(prof + ' boxes', JSON.stringify(box).slice(0, 1500));
  await d.close();
  return res;
}
module.exports = { run };
if (require.main === module) (async () => { for (const p of PROFS) await run(p); process.exit(0); })().catch(e => { console.error(e); process.exit(1); });
