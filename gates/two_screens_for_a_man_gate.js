#!/usr/bin/env node
/* ============================================================================
   TWO SCREENS FOR A MAN  (UI TEN, 12/6/26; VAMILY rules 549, 543, 541(c), 542; rules 495, 512, 556)

   PAOLO 12/6, the second time after rule 508: 'I told you to make the stats and the perks one screen and then the inventory another
   screen. So 2 screens for anytime my crew or I'm checking out the inventory. They're separate and they're still combined right now.'
   Rule 508's gate passed while he saw them combined: it opened a clean crew and checked the stash, not what the screen SHOWED. So this
   gate plays his game on the published site's tree (tools/bohemia_eyes_stranger_kit.js), with real touches, and photographs every
   screen from every door:
     DOG   the kennel's buy (rule 519): the crew screen opens on the man who got the dog
     FIGHT a real fight (the board's job, the road, AUTO), its end screen's CHOOSE ... LEVEL-UP (a level he earned in it)
     CREW  the phone's CREW
     KEY   on the laptop, the C key (the man) and the I key (the inventory)
   at a phone upright (390 x 844), HIS GLASS (390 x 664, his iPhone in Safari, EYES 8), a phone on its side (844 x 390) and a cheap laptop (1366 x 768). On each door both screens, the
   switch pressed where his thumb presses it (the phone's crew page, else the screen's own tab):
     T1 THE MAN (screen one): his stats, and no stash piece, no stash tab and no gear slot on the glass
     T2 THE INVENTORY (screen two): his gear slots and the stash, and no stat row, no level-up roll and no perk on the glass
     T3 one tap switches, both ways; his name stays at the top of both
     T4 (rule 542) on both screens nothing he needs (a button, a number, a choice, his name, a perk, a slot, a piece) under the phone,
        none off the glass, the page no taller than the glass
     T5 (rule 543) THE TREE on screen one: all 51 perks on the glass at once, seven rows by tier, no perk box bigger than the set icon
        size (30 points; a stat row's icon is 24); taken lit, takeable bright, closed rows dim; one tap says it in one line, a second
        takes it (where a point waits)
     T6 (rule 569, AMENDS 541(c); Paolo 12/6: 'wym no stars 2-4 are u fucking insane') a level waiting: each of the eight rolls shows
        its green amount and NOTHING the player does not need: no star range, no 'NO STARS', no 'TO', no 'ALWAYS' beside it
     T7 nothing threw
   SEEDED, said, through the game's own keys: after the kennel every man one fight short of a level (the fight then gives it), the
   stash filled to its cap from the roster's own rows; before the CREW door a second level waiting on the first man.
   PLANTED (upright, his save): the inventory drawing his eight again (the screens combined), T2 must go red.
   node gates/two_screens_for_a_man_gate.js [--shots DIR] [--no-side] [--no-laptop] [--no-plant]
   ============================================================================ */
'use strict';
const path = require('path'), fs = require('fs'), os = require('os');
const ROOT = path.join(__dirname, '..');
const K = require(path.join(ROOT, 'tools', 'bohemia_eyes_stranger_kit.js'));
const ARGS = process.argv.slice(2);
const SHOTS = ARGS.includes('--shots') ? ARGS[ARGS.indexOf('--shots') + 1] : null;
const TMP = SHOTS || fs.mkdtempSync(path.join(os.tmpdir(), 'two_screens_'));
const ICON_MAX = 30;   /* the set icon size of a perk on the tree (rule 543(c): about a stat row's icon, 24, never a card) */
let pass = 0, fail = 0;
const ok = (n, c, w) => { c ? pass++ : fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null && w !== '' ? '  [' + String(w).slice(0, 600) + ']' : '')); return c; };
const STAR_TABLE = (() => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/rules.json'), 'utf8')).experience.stat_gains_by_stars.value; } catch (e) { return null; } })();

/* in the crew screen's frame: what stands on the glass, in the frame's own pixels (the frame fills the glass); ph = the phone's box */
const READ = (ph) => {
  const R = e => { if (!e) return null; const r = e.getBoundingClientRect(); return r.width < 1 || r.height < 1 ? null : [r.left, r.top, r.right, r.bottom].map(Math.round); };
  const ov = (a, b) => !!a && !!b && a[0] < b[2] - 0.5 && a[2] > b[0] + 0.5 && a[1] < b[3] - 0.5 && a[3] > b[1] + 0.5;
  const W = innerWidth, H = innerHeight;
  const vis = e => { const r = R(e); if (!r) return false; if (r[2] <= 0 || r[3] <= 0 || r[0] >= W || r[1] >= H) return false;
    for (let n = e; n && n.nodeType === 1; n = n.parentElement) { const s = getComputedStyle(n); if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity < 0.05) return false; } return true; };
  const all = q => [...document.querySelectorAll(q)].filter(vis);
  const S = BohemiaRosterScreen.state, m = S.crew[S.sel];
  const pieces = all('#bag .slot'), stashTabs = all('#tabs button').filter(b => /^(ALL|WEAPONS|ARMOUR|SORT)$/.test(b.textContent.trim()));
  const gear = all('#card .gslot'), statRows = all('#card [data-stat], #card .stats > div'), picks = all('#levelup [data-raise]');
  const perks = all('[data-perk], #phad .pk1, #card .perks .pk1, #card .perks .pki');
  const tree = all('#ptree .pk'), treeRows = all('#ptree .prow');
  /* what he needs: every press, every number, every choice, his name; none under the phone, none off the glass */
  const NEED = '#card button, #card [role=button], #levelup [data-raise], #raise, .gslot, #bag .slot, [data-stat], [data-perk], #ptree .pk, .nm, #views button, #viewflip, #tabs button, .who .behind';
  const need = all(NEED);
  const under = ph ? need.filter(e => ov(R(e), ph)).map(e => (e.id ? '#' + e.id : e.className ? '.' + String(e.className).split(' ')[0] : e.tagName) + ':' + (e.textContent || '').trim().slice(0, 18)) : [];
  const off = need.filter(e => { const r = R(e); return r[0] < -1 || r[1] < -1 || r[2] > W + 1 || r[3] > H + 1; }).map(e => (e.id || e.className || e.tagName) + ':' + (e.textContent || '').trim().slice(0, 14));
  const name = all('#card .nm')[0];
  const rng = picks.map(b => { const t = ((b.querySelector('b.bst-chg') || {}).textContent || '') + ((b.querySelector('.rng') || {}).textContent || ''); return { k: b.dataset.raise, t: t.replace(/\s+/g, ' ').trim() }; });   /* the arrow's amount, then why */
  const boxes = tree.map(e => { const r = R(e); return Math.max(r[2] - r[0], r[3] - r[1]); });
  const lit = tree.filter(e => e.classList.contains('had')).length, can = tree.filter(e => e.classList.contains('can')).length, shut = tree.filter(e => e.classList.contains('shut')).length;
  return { view: S.view, man: m && m.name, level: m && m.level, rolls: m && (m.rolls || []).length, points: m && m.points, perksHad: m && (m.perks || []).length, stars: m && m.stars,
    gains: m && m.rolls && m.rolls[0] ? m.rolls[0].gains : null,
    pieces: pieces.length, stashTabs: stashTabs.length, gear: gear.length, statRows: statRows.length, picks: picks.length, perks: perks.length,
    /* RE-AIMED 12/13 BY PERKS ONE (ask row 1117): row 4's twelve weapons stand as two lines of six (slices/bohemia_perk_tree.js), so a row is
       counted by its tier, not by its line */
    tree: tree.length, treeRows: new Set(treeRows.map(r => r.dataset.tier)).size, treeMax: boxes.length ? Math.max(...boxes) : 0, lit, can, shut,
    rowTiers: [...new Set(treeRows.map(r => r.dataset.tier))].map(t => treeRows.filter(r => r.dataset.tier === t).reduce((a, r) => a + r.querySelectorAll('.pk').length, 0)),
    name: name ? name.textContent.trim() : null, nameTop: name ? R(name)[1] : null, under, off, rng,
    sh: (document.scrollingElement || document.documentElement).scrollHeight, vh: H, vw: W, said: ((document.getElementById('said') || {}).textContent || '').trim() };
};

async function boot(o) {
  const out = path.join(TMP, o.tag.replace(/[^a-z0-9]+/gi, '_'));
  const k = await K.open({ out, page: 'demo', side: !!o.side, laptop: !!o.laptop, vp: o.vp || null, cpu: 1, world: o.ls ? null : 'K7QM9X', serve: o.serve || null });
  if (o.ls) await k.ctx.addInitScript({ content: 'try { if (!sessionStorage.getItem("two.seeded")) { const o = ' + JSON.stringify(o.ls) + '; localStorage.clear(); for (const k in o) localStorage.setItem(k, o[k]); sessionStorage.setItem("two.seeded", "1"); } } catch (e) {}' });
  return k;
}
const sheetOf = async (k) => { const s = await k.settle(); if (!s) return null; return s.f.evaluate(() => { const e = document.getElementById('sheet'); return e && e.classList.contains('on') ? e : null; }).then(x => x ? s : null).catch(() => null); };
const building = async (k, key) => { const s = await k.settle(); if (!s) return null; const q = await s.f.evaluate((key) => { try { return BohemiaSettlement.where(key); } catch (e) { return null; } }, key).catch(() => null); return q ? { x: s.b.x + q.x, y: s.b.y + q.y } : null; };
const rosterReady = async (k, ms) => k.until(async () => { for (const f of k.page.frames()) if (/ROSTER_SCREEN/.test(f.url()) && await f.evaluate(() => !!window.BohemiaRosterScreen && BohemiaRosterScreen.state.ready).catch(() => false)) {
  const fe = await f.frameElement().catch(() => null); const bb = fe && await fe.boundingBox().catch(() => null); if (bb && bb.width > 50) return f; } return null; }, ms || 30000);
const openCrew = async (k) => { let a = null; for (let i = 0; i < 40 && !a; i++) { a = await k.where(k.page.mainFrame(), '#bohphone .app[data-app=crew]'); if (!a) await k.wait(1000); }
  if (!a) return null; await k.tap(a); const rf = await rosterReady(k, 30000); if (rf) await k.wait(2200); return rf; };
const done = async (k) => { const d = await k.findText('button,div', '^DONE$'); if (d) { await k.tap(d); await k.wait(2500); } return !!d; };
/* the phone's box in the crew frame's pixels (the frame fills the glass; the phone is the top page's #bohphone) */
const phoneIn = async (k, rf) => {
  const p = await k.page.evaluate(() => { const e = document.getElementById('bohphone'); if (!e || !e.classList.contains('on') || e.classList.contains('away')) return null; const s = getComputedStyle(e);
    if (s.display === 'none' || s.visibility === 'hidden') return null; const r = e.getBoundingClientRect(); return r.width > 4 ? [r.left, r.top, r.right, r.bottom] : null; }).catch(() => null);
  if (!p) return null; const fe = await rf.frameElement().catch(() => null), bb = fe && await fe.boundingBox().catch(() => null); if (!bb) return null;
  const sc = await rf.evaluate(() => innerWidth).then(w => w / bb.width).catch(() => 1);
  return [(p[0] - bb.x) * sc, (p[1] - bb.y) * sc, (p[2] - bb.x) * sc, (p[3] - bb.y) * sc].map(Math.round);
};
/* the other screen, pressed where his thumb presses it: the phone's crew page when the phone carries the switch, else the screen's tab */
const flip = async (k, rf) => {
  const t = await rf.evaluate(() => { const S = BohemiaRosterScreen.state, b = [...document.querySelectorAll('[data-view]')].find(x => x.dataset.view !== S.view && x.tagName === 'BUTTON');
    if (!b) return null; b.setAttribute('data-gate-flip', '1'); return (b.textContent || '').replace(/\s+/g, ' ').trim(); });
  if (!t) return false;
  const pb = await k.where(k.page.mainFrame(), '#bohphone .crewp .ctabs button', '^' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$');
  if (pb) { await k.tap(pb); await k.wait(1500); return 'phone'; }
  const sb = await k.where(rf, '[data-gate-flip="1"]'); if (sb) { await k.tap(sb); await k.wait(1500); return 'screen'; }
  return false;
};
const isMan = a => a.view === 'man' || a.view === 'level';
const shotOf = async (k, name) => k.shot ? k.shot(name) : null;

/* one door: what opened, then the other screen, both measured and photographed */
async function door(k, rf, tag, door, want) {
  const ph1 = await phoneIn(k, rf); const a = await rf.evaluate(READ, ph1); const s1 = await shotOf(k, door + ' ' + (isMan(a) ? 'the man' : 'the inventory'));
  const how = await flip(k, rf);
  const ph2 = await phoneIn(k, rf); const b = await rf.evaluate(READ, ph2); const s2 = await shotOf(k, door + ' ' + (isMan(b) ? 'the man' : 'the inventory'));
  const back = await flip(k, rf); const c = await rf.evaluate(READ, await phoneIn(k, rf));
  const man = isMan(a) ? a : b, inv = isMan(a) ? b : a;
  const T = tag + ' ' + door + ': ';
  if (want) ok(T + 'opened on ' + (isMan(a) ? 'THE MAN' : 'THE INVENTORY') + ' (' + a.view + ', the door wants ' + want + ')', want === 'man' ? isMan(a) : !isMan(a));
  ok(T + 'T1 THE MAN (' + man.view + '): ' + man.statRows + ' stat rows, ' + man.picks + ' rolls, ' + man.perks + '/' + man.tree + ' perks; ' + man.pieces + ' stash pieces, ' + man.stashTabs + ' stash tabs, ' + man.gear + ' gear slots on the glass',
    isMan(man) && (man.statRows >= 8 || man.picks === 8) && man.pieces === 0 && man.stashTabs === 0 && man.gear === 0, s1 + ' | ' + s2);
  ok(T + 'T2 THE INVENTORY (' + inv.view + '): ' + inv.gear + ' gear slots, ' + inv.pieces + ' stash pieces; ' + inv.statRows + ' stat rows, ' + inv.picks + ' rolls, ' + (inv.perks + inv.tree) + ' perks on the glass',
    !isMan(inv) && inv.gear >= 8 && inv.statRows === 0 && inv.picks === 0 && inv.perks === 0 && inv.tree === 0);
  ok(T + 'T3 one tap switches both ways (' + how + ', then ' + back + '): ' + a.view + ' -> ' + b.view + ' -> ' + c.view + '; his name at the top of both (' + man.name + ' at ' + man.nameTop + ', ' + inv.name + ' at ' + inv.nameTop + ')',
    !!how && !!back && a.view !== b.view && c.view === a.view && !!man.name && man.name === inv.name && man.nameTop < man.vh * 0.25 && inv.nameTop < inv.vh * 0.25);
  [['the man', man], ['the inventory', inv]].forEach(([n, x]) => ok(T + 'T4 ' + n + ': ' + x.under.length + ' things he needs under the phone' + (x.under.length ? ' (' + x.under.slice(0, 6).join(', ') + ')' : '') + ', ' + x.off.length + ' off the glass' + (x.off.length ? ' (' + x.off.slice(0, 4).join(', ') + ')' : '') + ', the page ' + x.sh + ' of ' + x.vh,
    x.under.length === 0 && x.off.length === 0 && x.sh <= x.vh + 1));
  ok(T + 'T5 THE TREE: ' + man.tree + ' perks in ' + man.treeRows + ' rows (' + man.rowTiers.join('/') + '), the biggest box ' + man.treeMax + ' px; ' + man.lit + ' taken lit, ' + man.can + ' takeable, ' + man.shut + ' in closed rows',
    man.tree === 51 && man.treeRows === 7 && man.treeMax > 0 && man.treeMax <= ICON_MAX && man.lit === man.perksHad && man.lit + man.can + man.shut <= 51);
  return { a, b, man, inv };
}

/* T6 (rule 569): a level waiting, the eight rolls each with its amount and no dev text beside it */
function starsCheck(tag, man) {
  if (!man.rolls) return ok(tag + ' T6 no level waits on ' + man.man + ' here', true);
  const bad = man.rng.filter(r => { const g = man.gains && man.gains[r.k]; return r.t.indexOf('+' + g) < 0 || /STAR|\bTO\b|ALWAYS|ITS BEST/.test(r.t); });
  return ok(tag + ' T6 the eight rolls show their amount and no star range (' + man.rng.slice(0, 3).map(r => r.t).join(' | ') + ' ...)', man.rng.length === 8 && bad.length === 0, bad.length ? JSON.stringify(bad.slice(0, 3)) : '');
}
/* T5's taps: one says it, the second takes it */
async function treeTaps(k, rf, tag) {
  const id = await rf.evaluate(() => { const e = document.querySelector('#ptree .pk.can'); if (!e) return null; e.setAttribute('data-gate-pk', '1'); return e.dataset.perk; });
  if (!id) return ok(tag + ' T5 a perk to take (none takeable here)', false);
  const n0 = await rf.evaluate(() => { const S = BohemiaRosterScreen.state; return S.crew[S.sel].perks.length; });
  const p = await k.where(rf, '[data-gate-pk="1"]'); await k.tap(p); await k.wait(900);
  const one = await rf.evaluate(() => { const S = BohemiaRosterScreen.state; return { n: S.crew[S.sel].perks.length, said: (document.getElementById('said').textContent || '').trim() }; });
  const p2 = await k.where(rf, '[data-gate-pk="1"]') || await k.where(rf, '#ptree .pk[data-perk="' + id + '"]'); await k.tap(p2); await k.wait(1200);
  const two = await rf.evaluate((id) => { const S = BohemiaRosterScreen.state, m = S.crew[S.sel], e = document.querySelector('#ptree .pk[data-perk="' + id + '"]'); return { n: m.perks.length, has: m.perks.indexOf(id) >= 0, lit: !!(e && e.classList.contains('had')) }; }, id);
  ok(tag + ' T5 one tap says it in one line ("' + one.said.slice(0, 90) + '"), nothing taken (' + n0 + ' -> ' + one.n + '); the second takes ' + id + ' (' + two.n + ', lit ' + two.lit + ')',
    one.n === n0 && one.said.length > 4 && one.said.length <= 140 && two.has && two.n === n0 + 1 && two.lit);
}

async function walkNew(errsAll) {
  const tag = 'demo upright';
  console.log('\n' + tag + ', a new game');
  const k = await boot({ tag });
  let saved = null;
  try {
    const d = await k.door(); if (!ok(tag + ': the door reaches the first town', d.inGame)) return null;
    await k.wait(4000);
    /* DOG: the kennel's buy */
    const kb = await building(k, 'dogs');
    if (kb) { await k.tap(kb); await k.until(async () => !!(await sheetOf(k)), 12000); await k.wait(1200); }
    /* RE-AIMED by DOGS THREE 12/12 (VAMILY rule 630): the kennel is THE SHOP; one tap on the dog, TO THE STASH, then his crew (the door
       the phone's CREW opens) with the dog in the stash */
    const s0 = await k.settle(); const tile = s0 && await s0.f.$('#shelfgrid .slot.full');
    if (tile) { await tile.evaluate(t => t.scrollIntoView({ block: 'center' })); await k.wait(300); await k.tap(await k.where(s0.f, '#shelfgrid .slot.full', '')); await k.wait(700);
      const ts = await s0.f.$('#buystash'); if (ts) { await ts.evaluate(t => t.scrollIntoView({ block: 'center' })); await k.wait(300); await k.tap(await k.where(s0.f, '#buystash', '')); } await k.wait(1200); }
    if (s0) await s0.f.evaluate(() => { const b = window.__DOG_BOUGHT; if (b) window.BohemiaCrewDoor.open({ select: b.opensOn, slot: 'belt' }); }).catch(() => null);
    const rf0 = await rosterReady(k, 15000);
    if (ok(tag + ' DOG: the kennel\'s buy (the shop, to the stash), then his crew', !!rf0)) {
      await k.wait(1800); await door(k, rf0, tag, 'DOG', 'bag');
      /* SEEDED, said: every man one fight short of his next level (the fights before this one would), kept the screen's way */
      await rf0.evaluate(() => { const S = BohemiaRosterScreen.state, C = BohemiaRoster, o = {};
        S.crew.forEach(m => { if (!m.dead) m.xp = C.xpFor(m.level + 1) - 2; o[m.name] = { xp: m.xp, level: m.level, points: m.points || 0, perks: m.perks.slice(), stats: m.stats, gear: m.gear, hurt: m.hurt || null, mark: m.mark || null, marks: m.marks || null, dead: !!m.dead, rolls: m.rolls || [], tally: m.tally || null }; });
        localStorage.setItem('bohemia.climb.v1', JSON.stringify(o));
        /* SEEDED, said: the stash to its cap from the roster's own rows (a run of fights would), the hard case UI NINE found */
        const D = C.data, ids = [];
        (D.weapons.rows || []).slice(0, 60).forEach(r => ids.push(['weapon', r.id])); (D.armor.head || []).slice(0, 10).forEach(r => ids.push(['head', r.id])); (D.armor.body || []).slice(0, 10).forEach(r => ids.push(['body', r.id]));
        const cap = window.BohemiaCamp ? BohemiaCamp.stashSlots() : 99; let i = 0; while (S.bag.length < cap && i < ids.length) { const it = C.itemOf(ids[i][0], ids[i][1]); if (it) S.bag.push(it); i++; }
        localStorage.setItem('bohemia.bag.v1', JSON.stringify(S.bag)); });
      await done(k);
    }
    /* FIGHT: the board's job, the road, AUTO to its end, the end screen's level-up */
    const s1 = await sheetOf(k); if (s1) { await k.tapIn(s1.f, '#close'); await k.wait(1500); }
    const bb = await building(k, 'board'); if (bb) { await k.tap(bb); await k.until(async () => !!(await sheetOf(k)), 15000); await k.wait(1000); }
    const s2 = await k.settle(); if (s2) { await k.tapIn(s2.f, '#sbody .act.client'); await k.wait(1500); await k.tapIn(s2.f, '#sbody .acts .act', 'take it'); await k.wait(1500); await k.tapIn(s2.f, '#close'); await k.wait(1500); }
    const lv = (await k.findText('button,div,.act', '^LEAVE$')); if (lv) await k.tap(lv);
    await k.until(async () => !(await k.city().evaluate(() => LOOP.open)), 20000); await k.wait(3000);
    const jc = await k.where(k.page.mainFrame(), '#bohphone .jc'); if (jc) await k.tap(jc);
    const t0 = Date.now(); let ff = null, ambush = false;
    while (Date.now() - t0 < 200000 && !ff) {
      const st = await k.city().evaluate(() => { const rc = document.getElementById('roadcard'); return { road: rc && rc.offsetParent !== null, meet: !!(window.MEET && MEET.up), town: LOOP.open ? LOOP.open.name : null,
        going: !!(typeof TRAVEL !== 'undefined' && TRAVEL && TRAVEL.i < TRAVEL.path.length) }; }).catch(() => null);
      if (st && st.road) { const b = await k.where(k.city(), '#roadcard button'); if (b) await k.tap(b); await k.wait(2500); continue; }
      if (st && st.meet) { const e = await k.findText('button', 'ENGAGE|FIGHT'); if (e) await k.tap(e); await k.wait(3000); }
      const f = await k.fightNow(); if (f && await f.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!FIGHT.S.board && FIGHT.S.units.length > 0).catch(() => false)) { ff = f; break; }
      if (st && st.town && Date.now() - t0 > 20000) { const l2 = await k.findText('button,div,.act', '^LEAVE$'); if (l2) await k.tap(l2); }
      if (st && !st.going && !st.meet && Date.now() - t0 > 30000 && !ambush) { const j = await k.where(k.page.mainFrame(), '#bohphone .jc'); if (j) await k.tap(j); }
      /* 12/6 (UI TEN, measured): since JOBS NINE's 9b4695248 the seeded town's first job is 'Clear the old TV station' and its road
         brings no fight (the same walk passed on ef6286d28, before it); the door under test is the END SCREEN's level-up, so when the
         job brings none in a minute the road does: a toll crew on the road (roadContactFight, the shell's own road contact), a real fight */
      if (!ambush && st && !st.going && !st.meet && !st.town && Date.now() - t0 > 60000) { ambush = await k.city().evaluate(() => { try { roadContactFight({ id: 'toll_crew', name: 'the toll crew', seq: 1 }); return true; } catch (e) { return false; } }).catch(() => false); }
      await k.wait(1200);
    }
    let res = null, sp = null;
    if (ff) {
      const go = await k.findText('button,div', '^FIGHT$'); if (go) await k.tap(go); await k.wait(2500);
      const au = await k.where(k.page.mainFrame(), '[aria-label=auto]'); if (au) await k.tap(au);
      const T0 = Date.now(); while (Date.now() - T0 < 400000) { const st = await ff.evaluate(() => ({ over: !!FIGHT.S.over, result: FIGHT.S.result })).catch(() => null); if (!st) break; if (st.over) { res = st.result; break; } await k.wait(1500); }
      sp = await k.until(async () => { const s = k.spoils(); return s && await s.evaluate(() => window.BohemiaAftermath && BohemiaAftermath.state().on).catch(() => false) ? s : null; }, 60000);
    }
    ok(tag + ' FIGHT: a real fight to its end (' + res + '), its end screen up' + (ambush ? ' (the road\'s toll crew: the job brought none)' : ' (the job\'s)'), !!ff && !!res && !!sp);
    if (sp) {
      await k.wait(2500);
      const lu = await k.where(sp, 'button.perk[data-perk]');
      if (ok(tag + ' FIGHT: the end screen offers a level-up (' + (lu ? lu.t : 'none') + ')', !!lu)) {
        await k.tap(lu); const rf1 = await rosterReady(k, 20000);
        if (ok(tag + ' FIGHT: its level-up opens the crew screen', !!rf1)) {
          await k.wait(2000); const r = await door(k, rf1, tag, 'FIGHT', 'man');
          starsCheck(tag + ' FIGHT:', r.man);
          /* the rolls raised (his thumb on the picks), then a perk by two taps on the tree */
          const n = await rf1.evaluate(() => { const S = BohemiaRosterScreen.state; if (S.view !== 'man' && S.view !== 'level') return 0; const m = S.crew[S.sel]; return (m.rolls && m.rolls[0] || {}).pick || 0; });
          for (let i = 0; i < n; i++) { const p = await k.where(rf1, '#levelup [data-raise]:not(.on)'); if (p) { await k.tap(p); await k.wait(500); } }
          const rb = await k.where(rf1, '#raise'); if (rb) { await k.tap(rb); await k.wait(1200); }
          await treeTaps(k, rf1, tag + ' FIGHT:');
          await done(k);
        }
      }
      const la = await k.where(sp, '#lootall'); if (la) { await k.tap(la); await k.wait(1500); } const l3 = (await k.where(sp, '#leave')) || (await k.findText('button', '^LEAVE$')); if (l3) await k.tap(l3);
      await k.until(async () => !(await k.fightNow()), 30000); await k.wait(5000);
    }
    /* SEEDED, said: a second level waiting on the first man (the next fight would), through the crew screen's own read of a fight */
    await k.page.evaluate(() => { const q = JSON.parse(localStorage.getItem('bohemia.fight.after.v1') || '[]'); const c = JSON.parse(localStorage.getItem('bohemia.climb.v1') || '{}'), nm = Object.keys(c)[0];
      q.push({ rows: [{ name: nm, xpGained: 900 }], seeded: 'two screens gate' }); localStorage.setItem('bohemia.fight.after.v1', JSON.stringify(q)); });
    /* CREW: the phone's CREW */
    const rf2 = await openCrew(k);
    if (ok(tag + ' CREW: the phone\'s CREW opens the crew screen', !!rf2)) { const r = await door(k, rf2, tag, 'CREW', null); starsCheck(tag + ' CREW:', r.man); saved = await k.page.evaluate(() => Object.assign({}, localStorage)); await done(k); }
  } catch (e) { ok(tag + ': the walk ran', false, String(e && e.stack || e).slice(0, 400)); }
  const r = await k.finish(); errsAll.push(...r.errs.map(e => tag + ': ' + e.e));
  return saved;
}

async function walkSaved(ls, o, errsAll) {
  const tag = 'demo ' + (o.vp ? 'AT HIS GLASS (' + o.vp.width + ' x ' + o.vp.height + ', his iPhone in Safari)' : o.laptop ? 'on a laptop' : o.side ? 'on its side' : 'upright') + (o.plant ? ' PLANTED (the inventory draws his eight again)' : '');
  console.log('\n' + tag + ', his save');
  const k = await boot({ tag, side: o.side, laptop: o.laptop, vp: o.vp, ls, serve: o.serve });
  let out = null;
  try {
    await k.page.goto('https://paolosarn.github.io/bohemia/slices/BOHEMIA_DEMO.html', { waitUntil: 'load', timeout: 300000 });
    const cont = await k.until(async () => k.findText('div,button,span', '^CONTINUE'), 120000); if (cont) await k.tap(cont); await k.wait(3000);
    for (let i = 0; i < 8; i++) { const b = await k.findText('button,div', '^GO$'); if (!b) break; await k.tap(b); await k.wait(2500); }
    await k.until(async () => { const c = k.city(); return c && await c.evaluate(() => typeof LOOP !== 'undefined' && MODE === 'city').catch(() => false); }, 120000); await k.wait(8000);
    const rf = await openCrew(k);
    if (ok(tag + ': the phone\'s CREW opens the crew screen on his save', !!rf)) {
      if (o.plant) { await rf.evaluate(() => { const S = BohemiaRosterScreen.state; if (S.view === 'man' || S.view === 'level') { const b = [...document.querySelectorAll('[data-view]')].find(x => x.dataset.view !== S.view); if (b) b.click(); } }); await k.wait(1200);
        out = await rf.evaluate(READ, await phoneIn(k, rf)); }
      else { const r = await door(k, rf, tag, 'CREW', null); starsCheck(tag + ' CREW:', r.man); await done(k);
        if (o.vp) {   /* T8 WHY HE IS BEHIND (rule 562(a), UI TEN 12/6, records/BOHEMIA_UI_TEN_WHY_HE_IS_BEHIND_ON_THE_CREW_SCREEN_12_6_26.md):
                         the first man two or more levels under the rest with few kills: on STATS his head says the engine's own line under
                         his bar, whole, on the glass, not under the phone; INVENTORY's head stays one line (with it there the stash ran 729
                         of 664 at his glass, measured); a man level with the crew says none */
          const rb = await openCrew(k);
          if (ok(tag + ' T8: the crew screen opens again', !!rb)) {
            const seed = await rb.evaluate(() => { const S = BohemiaRosterScreen.state; if (S.crew.length < 2) return null;
              S.crew.forEach((m, i) => { m.tally = { kills: i === 0 ? 3 : 19, fights: 12 }; m.level = i === 0 ? 2 : 5; });
              const w = BohemiaKillTally.behind(S.crew); BohemiaRosterScreen.choose(0); return { want: w[S.crew[0].name] || null, other: S.crew[1].name, otherWant: w[S.crew[1].name] || null }; });
            await k.wait(1200);
            const look = async () => { const ph = await phoneIn(k, rb); return rb.evaluate((ph) => { const e = document.querySelector('#card .who .behind'); if (!e) return { t: null, view: BohemiaRosterScreen.state.view };
              const r = e.getBoundingClientRect(), b = [r.left, r.top, r.right, r.bottom], ov = ph && b[0] < ph[2] && b[2] > ph[0] && b[1] < ph[3] && b[3] > ph[1];
              return { t: e.textContent.trim(), view: BohemiaRosterScreen.state.view, under: !!ov, off: b[0] < -1 || b[2] > innerWidth + 1 || b[1] < -1 || b[3] > innerHeight + 1, whole: e.scrollWidth <= e.clientWidth + 1, h: Math.round(r.height), fs: parseFloat(getComputedStyle(e).fontSize) }; }, ph); };
            const fit = async () => { const r = await rb.evaluate(READ, await phoneIn(k, rb)); return { under: r.under, off: r.off, sh: r.sh, vh: r.vh, view: r.view }; };
            if (await rb.evaluate(() => BohemiaRosterScreen.state.view) !== 'man') { await flip(k, rb); await k.wait(900); }
            const a1 = await look(), f1 = await fit(); await k.page.screenshot({ path: path.join(TMP, '20_BEHIND_' + a1.view + '.png') }).catch(() => {});
            await flip(k, rb); await k.wait(900); const a2 = await look(), f2 = await fit(); await k.page.screenshot({ path: path.join(TMP, '21_BEHIND_' + a2.view + '.png') }).catch(() => {});
            ok(tag + ' T8 with his line drawn, both screens still fit: nothing he needs under the phone or off the glass, the page no taller than the glass',
              !f1.under.length && !f2.under.length && !f1.off.length && !f2.off.length && f1.sh <= f1.vh + 1 && f2.sh <= f2.vh + 1, JSON.stringify([f1, f2]));
            await rb.evaluate(() => BohemiaRosterScreen.choose(1)); await k.wait(900); const a3 = await rb.evaluate(() => !!document.querySelector('#card .who .behind'));
            ok(tag + ' T8 WHY HE IS BEHIND: on STATS (where his levels are) his line under his bar is the engine\'s own, whole, on the glass, not under the phone; INVENTORY keeps its head one line; a man level with the crew carries none',
              !!seed && !!seed.want && a1.view === 'man' && a1.t === seed.want && a2.view === 'bag' && a2.t === null && !a1.under && !a1.off && a1.whole && a1.fs >= 11 && !seed.otherWant && !a3,
              JSON.stringify({ want: seed && seed.want, a1, a2, other: seed && seed.other, otherLine: a3 }));
            const pl = await rb.evaluate(() => { const B = BohemiaKillTally, keep = B.behind; B.behind = () => ({}); BohemiaRosterScreen.choose(0); const t = !!document.querySelector('#card .who .behind'); B.behind = keep; BohemiaRosterScreen.choose(0); return t; });
            ok(tag + ' T8 PLANTED (the engine answers nothing): no line is drawn, so T8 would go red', pl === false);
            await done(k); } }
        if (o.laptop) {   /* KEY: the C key opens the man, the I key the inventory (the map's keys) */
          for (const [key, want] of [['c', 'man'], ['i', 'bag']]) {
            await k.page.keyboard.press(key); const rk = await rosterReady(k, 15000);
            if (ok(tag + ' KEY ' + key.toUpperCase() + ' opens the crew screen', !!rk)) { await k.wait(2000); await door(k, rk, tag, 'KEY ' + key.toUpperCase(), want); await done(k); } } } }
    }
  } catch (e) { ok(tag + ': the walk ran', false, String(e && e.stack || e).slice(0, 400)); }
  const r = await k.finish(); if (!o.plant) errsAll.push(...r.errs.map(e => tag + ': ' + e.e));
  return out;
}

(async () => {
  const errs = [];
  const ls = await walkNew(errs);
  /* EYES 8, 12/6 (records/BOHEMIA_EYES_EIGHT_HIS_COMPLAINTS_WALKED_12_06_26.md, rule 542): his bug showed only at HIS glass, 390 x 664
     (a 1170 px iPhone shot, Safari's bars), and passed at 390 x 844; so the CREW door walks his glass too, both screens, T1 to T4 */
  if (ls && !ARGS.includes('--no-glass')) await walkSaved(ls, { vp: { width: 390, height: 664 } }, errs);
  if (ls && !ARGS.includes('--no-side')) await walkSaved(ls, { side: true }, errs);
  if (ls && !ARGS.includes('--no-laptop')) await walkSaved(ls, { laptop: true }, errs);
  ok('T7 nothing threw (every frame, every walk)', errs.length === 0, errs.slice(0, 4).join(' | '));
  if (ls && !ARGS.includes('--no-plant')) {
    /* the screens combined again: the inventory draws his eight */
    const src = fs.readFileSync(path.join(ROOT, 'slices', 'BOHEMIA_ROSTER_SCREEN.html'), 'utf8');
    const planted = src.replace("if(S.view === 'bag') drawDoll(m, el); else drawMan(m, el);", "drawDoll(m, el); drawMan(m, el);");
    const pf = path.join(TMP, 'planted_roster.html'); fs.writeFileSync(pf, planted);
    const keep = { pass, fail }; pass = 0; fail = 0;
    const a = await walkSaved(ls, { plant: true, serve: { 'slices/BOHEMIA_ROSTER_SCREEN.html': pf } }, []);
    pass = keep.pass; fail = keep.fail;
    ok('PLANTED (upright, his save, the inventory drawing his eight): T2 goes red (' + (a ? a.statRows + ' stat rows on ' + a.view : 'no read') + ')', planted !== src && !!a && !isMan(a) && a.statRows > 0);
  }
  console.log('\nshots: ' + TMP);
  console.log('\nTWO SCREENS FOR A MAN: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
