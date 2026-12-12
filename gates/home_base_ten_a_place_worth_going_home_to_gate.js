#!/usr/bin/env node
/* HOME BASE TEN: A PLACE WORTH GOING HOME TO (12/12/26; VAMILY rule 611, 568, 566(b), 584(c); research
   records/BOHEMIA_HOME_BASE_TEN_A_PLACE_WORTH_GOING_HOME_TO_12_12_26.md). Paolo 12/12: 'The settlement building is so ass... When the people
   are on screen they still have color on them... night vision at night, maybe regular vision during the day... things that I can get
   upgraded over time.'
   S1 the ranks are data: five things (yard, forge, lookout, shed, roof), three ranks each, every rank II/III at or over the floor (100
      batteries, rule 566(b)) and at least a day, every thing with its three names, its feel line and what each rank gives
   S2 the engine's ranks: short is refused, a rank is paid and goes up, no second while one goes up, it stands on its day and says so in
      the place's story, no skipping, the top refuses
   S3 the storehouse: the shed's rank is its room; DROP keeps meat and a dog on the road; TAKE brings one back
   S4 the hoard (568): a planted place holds it; none refuses (the bosses pay the purse then); TAKE sums it; a boss's lairFell hands it home
   S5 the people's tint is the pixels', never the canvas filter (iPhone Safari ignores ctx.filter: the bug he saw)
   S6 the day footage is on the disk: the manifest's hi.day names plates, lens layer and pieces, every picture there
   L1 NIGHT on the demo (23:00): the footage is the infrared; after the frame's IR pass no pixel of it carries colour; the camera says IR
   L2 DAY on the demo (14:00): the day's plate and the day's pieces are drawn; the frame is not the infrared
   L3 the visit: the hoard at the gate is the best man's first line with TAKE IT; a real tap puts it in the purse and the crates go
   L4 a rank bought by a real tap on the yard's sheet: the purse pays, the yard is taped on the camera, the sheet says GOING UP
   L5 the shed's sheet: DROP IT OFF by a real tap moves the stash into the shed (meat stays); TAKE brings one back
   node gates/home_base_ten_a_place_worth_going_home_to_gate.js [--static] [--shots] [--leg night|day|store] */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined ? '  [' + x + ']' : '')); };
const J = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const HB = J('records/target/bb/home_base.json'), RK = HB.ranks || {};
const H = require(path.join(ROOT, 'engine/bohemia_home.js')); H.setData(HB);

/* ---- S1 ---- */
const THINGS = ['yard', 'forge', 'lookout', 'shed', 'roof'], floor = +(RK.floor && RK.floor.value) || 0, badS1 = [];
THINGS.forEach(id => { const t = (RK.things || {})[id]; if (!t) { badS1.push(id + ' missing'); return; }
  if (!t.ranks || t.ranks.length !== 3) badS1.push(id + ' ranks'); if (!t.names || t.names.length !== 3) badS1.push(id + ' names'); if (!t.feel || t.feel.length < 20) badS1.push(id + ' feel');
  (t.ranks || []).slice(1).forEach((r, i) => { if (!((r.cost | 0) >= floor)) badS1.push(id + ' II/III cost ' + r.cost); if (!((r.days | 0) >= 1)) badS1.push(id + ' days'); if (Object.keys(r).filter(k => k !== 'cost' && k !== 'days').length < 1) badS1.push(id + ' gives nothing'); }); });
ok('S1 five things in three ranks, every rank over the floor (' + floor + ' batteries) and a day or more: ' + THINGS.map(id => id + ' ' + ((RK.things || {})[id] || { ranks: [] }).ranks.slice(1).map(r => r.cost + '/' + r.days + 'd').join(' ')).join('; '),
  floor >= 100 && badS1.length === 0 && RK.draft === true, badS1.join(', '));

/* ---- S2 ---- */
{ const r = H.make('g'); H.plant(r, { x: 1, y: 1 }, 2, { ok: true });
  const a = H.rankUp(r, 'yard', 2, 100, true), b = H.rankUp(r, 'yard', 2, 9999, true), c = H.rankUp(r, 'yard', 3, 9999, true), early = H.rankOf(r, 'yard', 3);
  const stood = H.rankSettle(r, b.ready), after = H.rankOf(r, 'yard', b.ready), story = (r.story || []).some(e => e.kind === 'ranked' && /DRILL GROUND/.test(e.what));
  const d = H.rankUp(r, 'yard', b.ready, 9999, true); H.rankSettle(r, d.ready); const top = H.rankUp(r, 'yard', d.ready, 99999, true), notStanding = H.rankUp(r, 'forge', 9, 9999, false);
  ok('S2 the yard: short ' + a.why + ', paid ' + b.cost + ' to II ready day ' + b.ready + ', again ' + c.why + ', on day 3 still I, on its day ' + after.name + ' (+' + Math.round((after.eff.mult - 1) * 100) + '% XP, ' + after.eff.fights + ' fights), story said, III then ' + top.why + ', a forge not standing ' + notStanding.why,
    a.why === 'SHORT' && b.ok && b.cost === 150 && c.why === 'GOING_UP' && early.rank === 1 && stood.length === 1 && after.rank === 2 && after.eff.mult === 1.5 && story && d.ok && d.cost === 400 && top.why === 'TOP' && notStanding.why === 'NOT_STANDING'); }

/* ---- S3 ---- */
{ const r = H.make('s'); H.plant(r, { x: 1, y: 1 }, 2, { ok: true });
  const bag = [{ id: 'w_rifle', name: 'a rifle' }, { id: 'b_vest', name: 'a vest' }, { id: 'meat1', kind: 'meat' }, { id: 'dog1', kind: 'dog' }];
  const keep = it => it.kind === 'meat' || it.kind === 'dog';
  const none = H.storeDrop(r, bag, false, keep), dr = H.storeDrop(r, bag, true, keep), room1 = H.storeRoom(r, true);
  H.rankUp(r, 'shed', 2, 9999, true); H.rankSettle(r, 9); const room2 = H.storeRoom(r, true), tk = H.storeTake(r, 0, 5);
  ok('S3 the storehouse: no shed ' + none.why + '; DROP took ' + dr.n + ' (meat and the dog stay: ' + (dr.bag || []).map(x => x.id).join(',') + '); room at I ' + room1 + ' of 12, at II ' + room2 + ' of 30; TAKE gave back ' + (tk.item && tk.item.id),
    none.why === 'NO_STORE' && dr.ok && dr.n === 2 && dr.bag.length === 2 && room1 === 10 && room2 === 28 && tk.ok && tk.item.id === 'w_rifle'); }

/* ---- S4 ---- */
{ const r = H.make('h'), r2 = H.make('h2'); H.plant(r, { x: 1, y: 1 }, 2, { ok: true });
  const no = H.hoardAdd(r2, { from: 'THE TOOTH', batteries: 820 }), a = H.hoardAdd(r, { id: 'boss-lair:THE TOOTH', from: 'THE TOOTH', batteries: 820, day: 5 }), again = H.hoardAdd(r, { id: 'boss-lair:THE TOOTH', from: 'THE TOOTH', batteries: 820 });
  H.hoardAdd(r, { id: 'boss-lair:THE LENS', from: 'THE LENS', batteries: 850 }); const t = H.hoardTake(r), empty = H.hoardTake(r);
  const src = fs.readFileSync(path.join(ROOT, 'slices/bohemia_bosses.js'), 'utf8'), lf = src.slice(src.indexOf('function lairFell'), src.indexOf('function lairFell') + 2600);
  const v = H.step({ planted: true, booked: 1, inside: true, visit: { hoard: { from: 'THE TOOTH', batteries: 820 } } });
  const LINES = [v.line, H.visit({ news: { name: 'THE BARRACKS YARD' } }).line, H.visit({ drop: 12 }).line, H.visit({ can: { thing: 'drill ground', name: 'THE BARRACKS YARD', cost: 400 } }).line, H.visit({ hoard: { from: 'THE CISTERN', batteries: 1000 } }).line];   /* rule 492: a glass line 40 letters at most */
  ok('S4 the hoard: unplanted ' + no.why + '; held ' + a.ok + ', twice is once ' + !!again.again + '; TAKE ' + t.batteries + ' then ' + empty.why + '; lairFell hands it home first, the purse only without a place; the best man: "' + v.line + '" [' + v.buttons.map(b => b.label).join(',') + '], every visit line 40 letters or fewer (longest ' + Math.max.apply(null, LINES.map(l => l.length)) + ')',
    no.why === 'NOT_PLANTED' && a.ok && again.again && t.batteries === 1670 && empty.why === 'NOTHING' && /HMh\.hoard\(/.test(lf) && /else if \(haul > 0\)/.test(lf) && v.id === 'hoard' && v.buttons[0].id === 'take' && /820/.test(v.buttons[0].label) && LINES.every(l => l.length <= 40)); }

/* ---- S5 ---- */
{ const s = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_SETTLEMENT_SCREEN.html'), 'utf8');
  const lit = s.slice(s.indexOf('function hfLit('), s.indexOf('function hfLit(') + 900), gr = s.slice(s.indexOf('function hfGraded('), s.indexOf('function hfGraded(') + 900);
  ok('S5 the people and his things on the footage are tinted in the pixels (hfGradePx), no canvas filter left on them (iPhone Safari ignores it)',
    /hfGradePx\(/.test(lit) && /hfGradePx\(/.test(gr) && !/\.filter\s*=/.test(lit) && !/\.filter\s*=/.test(gr) && /function hfGradePx\(/.test(s)); }

/* ---- S6 ---- */
{ const M = J('records/target/home_settlement/manifest.json'), D = M.hi && M.hi.day, B = path.join(ROOT, 'records/target/home_settlement');
  let files = 0, missing = []; const need = (f) => { files++; if (!fs.existsSync(path.join(B, f))) missing.push(f); };
  if (D) { ['tall', 'wide'].forEach(sh => { for (let f = 0; f < 3; f++) { need(D.plates + '/block_cam1_' + sh + '_' + f + '.png'); need(D.near + '/cam1_' + sh + '_' + f + '.png'); } });
    Object.keys(D.pieces || {}).forEach(pid => Object.values(D.pieces[pid].states).forEach(st => Object.values(st.pics).forEach(e => e.pictures.forEach(p => need(D.pieces_dir + '/' + p))))); }
  const night = Object.keys((M.hi && M.hi.pieces) || {}), day = Object.keys((D && D.pieces) || {}), lack = night.filter(p => day.indexOf(p) < 0);
  ok('S6 the day footage on the disk: ' + (D ? D.plates + ', ' + D.near + ', ' + day.length + ' of ' + night.length + ' pieces, ' + files + ' pictures' : 'NONE'), !!D && missing.length === 0 && lack.length === 0, missing.slice(0, 4).concat(lack).join(', ')); }

if (process.argv.includes('--static')) { console.log('\n' + pass + '/' + fail); process.exit(fail ? 1 : 0); }

/* ---- the live legs: the demo, a phone held upright ---- */
const SHOTS = process.argv.includes('--shots'), OUT = path.join(ROOT, 'records/target/home_base');
async function setUp(F, hour, pre) {
  return F.evaluate(({ hour, pre }) => { try { loopClose(); } catch (e) {} DAY.day = 2;
    const x0 = city.x, y0 = city.y; let at = null;
    for (let r = 2; r < 30 && !at; r++) for (let dy = -r; dy <= r && !at; dy++) for (let dx = -r; dx <= r; dx++) { const x = x0 + dx, y = y0 + dy; if (!cityWalkable(x, y)) continue; const ch = BohemiaHomeMap.choose(x, y); if (ch && ch.g && ch.g.ok) { at = [ch.x, ch.y]; break; } }
    BohemiaHomeMap.plantAt(at[0], at[1]); const w = wagonGet() || {}; w.tape = 80; w.food = 20; wagonPut(w);
    const bk = lotBookFor(BohemiaBetween.mine()), P0 = purseGet(); BohemiaPurse.credit(P0, 'electricity', 1500, 'gate', 'gate', DAY.day);
    [['shed', 4], ['roof', 8], ['garden', 6]].forEach(([id, x]) => { try { BohemiaLotBuild.start(bk, P0, { x: x, y: 0 }, id, DAY.day, lotHoldFor(BohemiaBetween.mine())); } catch (e) {} });
    const r = homeRec(); ['yard', 'forge', 'lookout'].forEach((id, i) => { try { BohemiaHome.buildPlace(r, id, [1, 5, 9][i], DAY.day); } catch (e) {} });
    ['RAMON', 'LUPE'].forEach(nm => { try { BohemiaHome.addResident(r, { name: nm, why: 'came', day: 1 }); } catch (e) {} });
    for (let q = 0; q < 2; q++) { for (const k in bk.lots) bk.lots[k].done = true; DAY.day = DAY.day + 1; try { lotWake(); } catch (e) {} }
    T.min = hour * 60;
    if (pre === 'ranks') { const up = id => BohemiaHome.rankUp(r, id, DAY.day, 9999, true); up('yard'); up('shed'); up('lookout'); DAY.day += 5; BohemiaHome.rankSettle(r, DAY.day); up('shed'); DAY.day += 5; BohemiaHome.rankSettle(r, DAY.day); up('forge'); }
    if (pre === 'hoard') BohemiaHome.hoardAdd(r, { id: 'boss-lair:THE TOOTH', from: 'THE TOOTH', word: 'HIS HOARD', batteries: 820, day: DAY.day });
    if (pre === 'stash') { const C = BohemiaCarcass, b = C.bag().filter(it => it && it.kind !== 'meat'); b.push({ id: 'w_pipe', name: 'a pipe', looted: true }, { id: 'w_pipe2', name: 'a pipe', looted: true }, { id: 'b_vest', name: 'a vest' }, { id: 'w_bat', name: 'a bat' }, C.cutItem('meat', 'boar', 40, 'boar')); C.bagPut(b); }
    homeSave(); return { at, bats: BohemiaPurse.balance(P0, 'electricity') }; }, { hour, pre });
}
async function openHis(P, F) {
  await F.evaluate(() => { const bs = ctBases(), n = BohemiaBetween.mine(), t = { name: n, x: bs[n].x, y: bs[n].y, tier: mapTierOf(n) }; city.x = t.x; city.y = t.y; loopOpenTown(t); });
  let fr = null; for (let i = 0; i < 80 && !fr; i++) { await P.waitForTimeout(400); for (const x of P.frames()) if (/SETTLEMENT/.test(x.url()) && await x.evaluate(() => { try { return BohemiaSettlement.ready() && !!(window.__HOME_FEED && window.__HOME_FEED.on); } catch (e) { return false; } }).catch(() => false)) { fr = x; break; } }
  if (!fr) return null;
  for (let i = 0; i < 40; i++) { if (await fr.evaluate(() => { const a = document.getElementById('arrive'); return !(a && a.classList.contains('on')); }).catch(() => false)) break; await P.waitForTimeout(250); }
  for (let i = 0; i < 30; i++) { if (await fr.evaluate(() => { const D = window.__HOME_FEED_DRAWN && window.__HOME_FEED_DRAWN(); return !!(D && Object.keys(D.pieces || {}).length); }).catch(() => false)) break; await P.waitForTimeout(300); }
  await P.waitForTimeout(1200); return fr;
}
async function tapIn(P, fr, x, y) { const fb = await (await fr.frameElement()).boundingBox(); await P.touchscreen.tap(fb.x + x, fb.y + y); }
async function openThing(P, fr, id) {
  const key = await fr.evaluate(id => { const H = window.parent.BohemiaHomeMap.state(); let lot = null; (H.places || []).forEach(p => { if (p.id === id) lot = p.lot; });
    if (lot == null) { const bk = window.parent.lotBookFor(window.parent.BohemiaBetween.mine()); for (const k in bk.lots) if (bk.lots[k].id === id) lot = parseInt(k, 10); } return lot == null ? null : 'h' + lot; }, id);
  for (let t = 0; t < 3 && key; t++) { const w = await fr.evaluate(k => { const x = BohemiaSettlement.where(k); return x ? { x: x.x, y: x.y } : null; }, key); if (w) await tapIn(P, fr, w.x, w.y);
    for (let i = 0; i < 15; i++) { await P.waitForTimeout(200); if (await fr.evaluate(() => !!(BohemiaSettlement.state && BohemiaSettlement.state.open) && !!document.querySelector('#sbody .act')).catch(() => false)) return key; } }
  return null;
}
async function tapAct(P, fr, sel) { const b = await fr.evaluate(sel => { const e = document.querySelector(sel); if (!e) return null; e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, off: e.disabled, text: e.textContent }; }, sel);
  if (!b) return null; await P.waitForTimeout(500); const b2 = await fr.evaluate(sel => { const r = document.querySelector(sel).getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }, sel); await tapIn(P, fr, b2.x, b2.y); await P.waitForTimeout(900); return b; }
async function shot(P, name) { if (!SHOTS) return; fs.mkdirSync(OUT, { recursive: true }); await P.screenshot({ path: path.join(OUT, name + '.png'), scale: 'css' }); }

(async () => {
  const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const { throughTheTitle } = require(path.join(ROOT, 'tools/bohemia_through_the_title.js'));
  const GL = require(path.join(ROOT, 'tools/bohemia_your_place_glass.js'));
  const boot = async (prof) => { const d = await drive.open({ profile: prof || 'phone_portrait', keepCards: true, beforeTap: async (pg) => {
      for (let i = 0; i < 120; i++) { if (await pg.evaluate(() => !!window.__LOAD_READY && !!document.getElementById('title')).catch(() => false)) break; await pg.waitForTimeout(250); }
      await pg.waitForTimeout(1500); await throughTheTitle(pg); await pg.waitForTimeout(1800); } });
    for (let i = 0; i < 60; i++) { if (await d.fr.evaluate(() => !!(window.BohemiaHome && BohemiaHome.data() && window.BohemiaHomeMap && window.BohemiaCarcass)).catch(() => false)) break; await d.page.waitForTimeout(250); }
    await d.page.evaluate(() => { try { if (window.BohemiaCrashbox && BohemiaCrashbox.setHints) BohemiaCrashbox.setHints(false); } catch (e) {} });
    return d; };
  const LEG = (() => { const i = process.argv.indexOf('--leg'); return i > 0 ? process.argv[i + 1] : null; })();
  /* L1 night + L3 the hoard */
  if (!LEG || LEG === 'night') { const d = await boot(), P = d.page, F = d.fr; await setUp(F, 23, 'hoard'); const fr = await openHis(P, F);
    if (!fr) { ok('L1 his place opened at night', false); } else {
      await P.waitForTimeout(1500); const L = await fr.evaluate(() => window.__HOME_LIGHT()), D = await fr.evaluate(() => window.__HOME_FEED_DRAWN());
      ok('L1 NIGHT: the infrared footage (' + L.plate + '), the camera says IR; where the ' + Object.keys(D.people || {}).length + ' people and ' + (D.walkers || []).length + ' walkers stand, ' + L.offTint + ' of ' + L.peoplePx + ' pixels off the infrared tint',
        L.night && /plates_hi\//.test(L.plate) && D.light === 'ir' && L.peoplePx > 300 && L.offTint < L.peoplePx * 0.01 && Object.keys(D.people || {}).length >= 2);
      await shot(P, 'hb10_night_hoard_phone_portrait');
      /* the proof the check bites: the tint off, as his phone drew the men before (Safari ignored the canvas filter) */
      await fr.evaluate(() => window.__HOME_GRADE_OFF(true)); await P.waitForTimeout(1500); const Lx = await fr.evaluate(() => window.__HOME_LIGHT());
      await shot(P, 'hb10_night_as_his_phone_drew_it_before_phone_portrait'); await fr.evaluate(() => window.__HOME_GRADE_OFF(false)); await P.waitForTimeout(800);
      ok('L1b the check bites: with the tint off (his phone before), ' + Lx.offTint + ' of ' + Lx.peoplePx + ' pixels where the people stand carry colour the infrared cannot', Lx.offTint > Lx.peoplePx * 0.03);
      let st = null; for (let i = 0; i < 30; i++) { st = await GL.state(F).catch(() => null); if (st && st.step === 'hoard') break; await P.waitForTimeout(300); }
      const before = await F.evaluate(() => BohemiaPurse.balance(purseGet(), 'electricity')), crates = D.hoard && D.hoard.crates;
      const b = await GL.button(P, F, 'take'); if (b) await P.touchscreen.tap(b.x, b.y); await P.waitForTimeout(1600);
      const after = await F.evaluate(() => BohemiaPurse.balance(purseGet(), 'electricity')), D2 = await fr.evaluate(() => window.__HOME_FEED_DRAWN());
      ok('L3 the visit: the best man\'s first line is the hoard ("' + (st && st.line) + '"), crates at the gate ' + crates + '; a real tap on TAKE IT: the purse ' + before + ' -> ' + after + ', the crates ' + (D2.hoard ? 'still there' : 'gone'),
        !!st && st.step === 'hoard' && /THE TOOTH/.test(st.line || '') && crates > 0 && !!b && after - before === 820 && !D2.hoard); }
    await d.close(); }
  /* L2 day + L4 a rank bought on the yard */
  if (!LEG || LEG === 'day') { const d = await boot(), P = d.page, F = d.fr; await setUp(F, 14, 'ranks'); const fr = await openHis(P, F);
    if (!fr) { ok('L2 his place opened by day', false); } else {
      await P.waitForTimeout(1500); const L = await fr.evaluate(() => window.__HOME_LIGHT()), D = await fr.evaluate(() => window.__HOME_FEED_DRAWN());
      ok('L2 DAY: the sun\'s footage (' + L.plate + '), ' + L.dayPieces + ' of his things from the day\'s pictures, where the people stand ' + L.colourful + ' of ' + L.peoplePx + ' pixels in colour; the ranks on the camera: ' + Object.keys(D.ranks || {}).map(k => k + ' ' + D.ranks[k].rank + (D.ranks[k].up ? ' going up' : '') + ' ' + D.ranks[k].lamps + ' lamps').join(', '),
        !L.night && /plates_hi_day\//.test(L.plate) && D.light === 'day' && L.dayPieces >= 3 && L.colourful > 0 && D.ranks && D.ranks.shed && D.ranks.shed.lamps === 2 && D.ranks.shed.flag && D.ranks.forge && D.ranks.forge.up);
      await shot(P, 'hb10_day_ranks_phone_portrait');
      const key = await openThing(P, fr, 'yard'); const b0 = await F.evaluate(() => BohemiaPurse.balance(purseGet(), 'electricity'));
      const row = key ? await tapAct(P, fr, '#sbody .act.hrank[data-rank-id="yard"][data-rank="up"]') : null;
      await P.waitForTimeout(800);
      const b1 = await F.evaluate(() => BohemiaPurse.balance(purseGet(), 'electricity')), going = await fr.evaluate(() => { const e = document.querySelector('#sbody .act.hrank[data-rank-id="yard"]'); return e ? e.dataset.rank + ' ' + e.textContent : null; });
      await shot(P, 'hb10_day_yard_sheet_phone_portrait');
      await fr.evaluate(() => { const c = document.getElementById('close'); if (c && BohemiaSettlement.state.open) c.click(); }); await P.waitForTimeout(1500);
      const D3 = await fr.evaluate(() => window.__HOME_FEED_DRAWN());
      ok('L4 a real tap on the yard\'s "' + (row && row.text) + '": the purse ' + b0 + ' -> ' + b1 + '; the row now "' + going + '"; the camera tapes the yard (' + JSON.stringify(D3.ranks && D3.ranks.yard) + ')',
        !!row && !row.off && b0 - b1 === 400 && /^going/.test(going || '') && D3.ranks && D3.ranks.yard && D3.ranks.yard.up); }
    await d.close(); }
  /* L5 the storehouse */
  if (!LEG || LEG === 'store') { const d = await boot(), P = d.page, F = d.fr; await setUp(F, 14, 'stash'); const fr = await openHis(P, F);
    if (!fr) { ok('L5 his place opened', false); } else {
      const key = await openThing(P, fr, 'shed'); const n0 = await F.evaluate(() => BohemiaHomeMap.store().held.length);
      const acts0 = await fr.evaluate(() => [...document.querySelectorAll('#sbody .act')].map(e => (e.dataset.store || e.dataset.rank || '-') + ':' + e.textContent.slice(0, 30)).join(' | ')), st0 = await F.evaluate(() => JSON.stringify(BohemiaHomeMap.store()) + ' ' + JSON.stringify(BohemiaHomeMap.rank('shed')));
      if (process.env.DEBUG) console.log('L5 key', key, acts0, st0);
      const drop = key ? await tapAct(P, fr, '#sbody .act[data-store="drop"]') : null; await P.waitForTimeout(600);
      const S1 = await F.evaluate(() => ({ held: BohemiaHomeMap.store().held.length, meat: BohemiaCarcass.bag().filter(it => it.kind === 'meat').length, bag: BohemiaCarcass.bag().length }));
      await shot(P, 'hb10_day_shed_sheet_phone_portrait');
      const take = await tapAct(P, fr, '#sbody .act[data-store="take"]'); await P.waitForTimeout(600);
      const S2 = await F.evaluate(() => ({ held: BohemiaHomeMap.store().held.length, bag: BohemiaCarcass.bag().length }));
      ok('L5 the shed\'s sheet: a real tap on DROP IT OFF ("' + (drop && drop.text) + '"): the shed ' + n0 + ' -> ' + S1.held + ', the meat stays on the road (' + S1.meat + '); TAKE: the shed ' + S2.held + ', the stash ' + S1.bag + ' -> ' + S2.bag,
        !!drop && !drop.off && S1.held >= 4 && S1.meat === 1 && !!take && S2.held === S1.held - 1 && S2.bag === S1.bag + 1); }
    await d.close(); }
  console.log('\n' + pass + '/' + fail); process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
