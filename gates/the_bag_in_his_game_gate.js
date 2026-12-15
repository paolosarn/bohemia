#!/usr/bin/env node
/* ============================================================================
   THE BAG IN HIS GAME  (UI NINE, 12/6/26; VAMILY rule 519(a)(b)(c), Paolo 12/6: 'Bro sos the inventory level up shit is broken rn
   its insane'; 'I bought a dog idk how to equip it'; rule 499(f) his note 5; rules 495, 512)

   WHY THIS GATE PLAYS A GAME. The coordinator opened the crew screen alone with a clean crew and it worked, and THE BAG AND THE MAN
   was green: one piece in the stash, a level given by hand. The break lived in HIS game's state, so this gate walks it the way he
   does, on a phone, through the published site (tools/bohemia_eyes_stranger_kit.js), with real touches where the glass draws them:
   a new game through the door, the kennel's dog bought with a thumb's double tap, the board's job, the road, a real fight to its
   end, LOOT ALL, LEAVE, then the crew screen through the phone's CREW. Two things are SEEDED and said so, both through the game's own
   doors: the fight queue the crew screen climbs from (bohemia.fight.after.v1, the shell's nfAfterKeep) carries the first man enough
   XP for a level (the fights after this one would), and the stash is filled to its cap from the roster's own rows (a run of fights
   would) the way the screen keeps it (bohemia.bag.v1), then the screen is shut and opened again.

   WHAT IT FOUND, MEASURED (records/BOHEMIA_UI_NINE_THE_BAG_IN_HIS_GAME_12_6_26.md): with the full stash the BAG side reached the fit's
   fourth step, which stood his eight in the open middle of his paper doll; in the game that middle is HIM (the town or the camp draws
   him there, html.bm-camp-live), so his numbers lay over his body, the stat words cut, the arrows loose; the stash stood four across
   in nine rows beside the phone while the room above the phone stood empty; a weapon's card stood under the phone.

     D1 THE KENNEL'S BUY (rule 519(a); RE-AIMED by FIXES TWELVE 12/7, VAMILY rule 581: a bought dog lands in the STASH like any item,
        never on a man unasked): two taps buy the dog; it is in the stash and on nobody; the inventory opens at once on the man one tap
        gives it to, his ACCESSORY slot lit (rule 540) and its label whole, the dog's picture in the stash, the line saying the stash and
        his ACCESSORY, the phone up (its DONE); ONE tap on the dog puts it in his ACCESSORY, its picture and name there
     D2 DONE: back at the kennel, the kennel says its dog is bought and no man's face claims a dog (RE-AIMED by FIXES TWELVE, rule 581:
        UI NINE's 'his face says he has it' named the man the buy chose; nobody is chosen now, the crew screen shows who carries it)
     D3 (rule 519(b)) his belt tapped twice: the dog to the stash; the second man picked; ONE tap on the dog in the stash puts it on
        his ACCESSORY (rule 540, FIXES ELEVEN 12/6: it said BELT (DOG) on every card), the line says so
     F1 a real fight: the board's job taken, the road, AUTO to its end, the end screen, LOOT ALL, LEAVE
     L1 the crew screen through the phone's CREW opens on LEVEL UP on the man whose level waits: his raise picks on the glass, his
        body and every gear slot clear of anything laid over them, the page no taller than the glass
     L2 RAISE THEM (his picks), then a perk taken by two taps: his perk shown, no stash
     RE-AIMED 12/6 UI TEN (VAMILY rule 549, Paolo 12/6: 'the stats and the perks one screen and then the inventory another screen'): the
     sides are STATS and INVENTORY now; L1 and L2 are STATS (his picks, his tree), S1 is INVENTORY and carries NO stat row (his eight are
     on STATS: on the inventory they are the combined screen he refused twice)
     S1 THE FULL STASH, INVENTORY (the phone's INVENTORY): every piece of the cap on the glass, none under the phone, none under another;
        his eight NOT over his body (the doll's middle column, where he stands) and every stat row inside the glass; the page fits
     S2 a weapon in the stash tapped: its card is on the glass and clear of the phone
     S3 nothing threw (every frame)
   ON ITS SIDE (the same save, resumed through CONTINUE): S1 and S2 again.
   PLANTED (upright, the same save): the fitter as it was (his eight into the doll's middle, the phone's gap down the whole stash):
   S1 must go red.
   node gates/the_bag_in_his_game_gate.js [--no-side] [--no-plant]
   ============================================================================ */
'use strict';
const path = require('path'), fs = require('fs'), os = require('os');
const ROOT = path.join(__dirname, '..');
const K = require(path.join(ROOT, 'tools', 'bohemia_eyes_stranger_kit.js'));
const ARGS = process.argv.slice(2);
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'bag_in_his_game_'));
let pass = 0, fail = 0;
const ok = (n, c, w) => { c ? pass++ : fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null && w !== '' ? '  [' + String(w).slice(0, 500) + ']' : '')); return c; };

/* in the crew screen's frame: what stands where, in the frame's own pixels (the frame fills the glass) */
const READ = () => {
  const R = e => { if (!e) return null; const r = e.getBoundingClientRect(); return r.width < 1 || r.height < 1 ? null : [r.left, r.top, r.right, r.bottom].map(Math.round); };
  const ov = (a, b) => !!a && !!b && a[0] < b[2] - 0.5 && a[2] > b[0] + 0.5 && a[1] < b[3] - 0.5 && a[3] > b[1] + 0.5;
  const S = BohemiaRosterScreen.state, m = S.crew[S.sel], H = innerHeight, W = innerWidth;
  const cs = getComputedStyle(document.documentElement), v = k => parseFloat(cs.getPropertyValue(k)) || 0;
  const phoneOn = document.documentElement.classList.contains('boh-phone-on');
  const ph = phoneOn && v('--boh-phone-w') > 0 ? [v('--boh-phone-left'), v('--boh-phone-top'), v('--boh-phone-left') + v('--boh-phone-w'), v('--boh-phone-top') + v('--boh-phone-h')] : null;
  const doll = document.querySelector('#card .doll'), dr = R(doll);
  /* his body: the doll's middle column, where he stands (the town or the camp draws him there; on a bare screen his own canvas) */
  let mid = null;
  if (dr) { const dc = getComputedStyle(doll), cols = String(dc.gridTemplateColumns || '').split(' ').map(parseFloat).filter(x => x > 0), gap = parseFloat(dc.columnGap) || 0;
    const slots = [...doll.querySelectorAll('.gslot')].map(R).filter(Boolean);
    const L = Math.max(...slots.filter(s => s[2] < (dr[0] + dr[2]) / 2).map(s => s[2]), dr[0] + (cols[0] || 0)), Rt = Math.min(...slots.filter(s => s[0] > (dr[0] + dr[2]) / 2).map(s => s[0]), dr[2] - (cols[2] || 0));
    mid = [Math.round(L + 2), dr[1], Math.round(Rt - 2), dr[3]]; }
  const slots = [...document.querySelectorAll('#card .doll .gslot')].map(R).filter(Boolean);
  const pieces = [...document.querySelectorAll('#bag .slot.full')].map(R);
  const stats = R(document.querySelector('#card .stats')), rows = [...document.querySelectorAll('#card .stats > *')].map(R).filter(Boolean);
  const lu = R(document.getElementById('levelup'));
  const overlapPieces = pieces.some((p, i) => p && pieces.some((q, j) => j > i && q && ov(p, q)));
  const card = document.getElementById('bwcard'), cardR = card && getComputedStyle(card).display !== 'none' ? R(card) : null;
  return { view: S.view, man: m && m.name, level: m && m.level, rolls: m && (m.rolls || []).length, points: m && m.points, perks: m && m.perks, cap: window.BohemiaCamp ? BohemiaCamp.stashSlots() : 36, bag: S.bag.length,
    pieces: pieces.length, piecesOff: pieces.filter(p => !p || p[1] < 0 || p[3] > H + 1 || p[0] < 0 || p[2] > W + 1).length, piecesUnderPhone: ph ? pieces.filter(p => p && ov(p, ph)).length : 0, overlapPieces,
    stats, statRows: rows.length, statsOverHim: !!(stats && mid && ov(stats, mid)), rowsOff: rows.filter(r => r[3] > H + 1 || r[1] < 0).length,
    picks: [...document.querySelectorAll('#levelup [data-raise]')].filter(e => R(e)).length, perkCards: [...document.querySelectorAll('#ptree .pk')].filter(e => R(e)).length,
    had: [...document.querySelectorAll('#ptree .pk.had')].filter(e => R(e)).length, luOver: !!(lu && (ov(lu, mid) || slots.some(s => ov(lu, s)))), statsOverSlots: !!(stats && slots.some(s => ov(stats, s))),
    fit: window.BohemiaNoScroll && BohemiaNoScroll.crew().state, sh: (document.scrollingElement || document.documentElement).scrollHeight, vh: H, vw: W, phone: ph && ph.map(Math.round), mid,
    card: cardR, cardUnderPhone: !!(cardR && ph && ov(cardR, ph)), cardOff: !!(cardR && (cardR[0] < 0 || cardR[2] > W + 1 || cardR[1] < 0 || cardR[3] > H + 1)),
    said: (document.getElementById('said') || {}).textContent || '' };
};

async function boot(o) {
  const out = path.join(TMP, o.tag.replace(/[^a-z0-9]+/gi, '_'));
  const k = await K.open({ out, page: 'demo', side: !!o.side, cpu: 1, world: o.ls ? null : 'K7QM9X', serve: o.serve || null });
  if (o.ls) await k.ctx.addInitScript({ content: 'try { if (!sessionStorage.getItem("bag.seeded")) { const o = ' + JSON.stringify(o.ls) + '; localStorage.clear(); for (const k in o) localStorage.setItem(k, o[k]); sessionStorage.setItem("bag.seeded", "1"); } } catch (e) {}' });
  return k;
}
const sheetOf = async (k) => { const s = await k.settle(); if (!s) return null; return s.f.evaluate(() => { const e = document.getElementById('sheet'); return e && e.classList.contains('on') ? e : null; }).then(x => x ? s : null).catch(() => null); };
const building = async (k, key) => { const s = await k.settle(); if (!s) return null; const q = await s.f.evaluate((key) => { try { return BohemiaSettlement.where(key); } catch (e) { return null; } }, key).catch(() => null); return q ? { x: s.b.x + q.x, y: s.b.y + q.y } : null; };
const rosterReady = async (k, ms) => k.until(async () => { for (const f of k.page.frames()) if (/ROSTER_SCREEN/.test(f.url()) && await f.evaluate(() => !!window.BohemiaRosterScreen && BohemiaRosterScreen.state.ready).catch(() => false)) {
  const fe = await f.frameElement().catch(() => null); const bb = fe && await fe.boundingBox().catch(() => null); if (bb && bb.width > 50) return f; } return null; }, ms || 30000);
const openCrew = async (k) => { let a = null; for (let i = 0; i < 40 && !a; i++) { a = await k.where(k.page.mainFrame(), '#bohphone .app[data-app=crew]'); if (!a) await k.wait(1000); }
  await k.tap(a); const rf = await rosterReady(k, 30000); if (rf) await k.wait(2000); return rf; };
const done = async (k) => { const d = await k.findText('button,div', '^DONE$'); if (d) { await k.tap(d); await k.wait(2500); } return !!d; };
const tapSel = async (k, f, sel, re) => { const p = await k.where(f, sel, re); if (p) { await k.tap(p); await k.wait(900); } return !!p; };

/* S1 and S2: the full stash on the BAG side, then a weapon tapped */
async function fullStash(k, rf, tag) {
  if ((await rf.evaluate(() => BohemiaRosterScreen.state.view)) !== 'bag') { const b = await k.findText('button', '^INVENTORY'); if (b) { await k.tap(b); await k.wait(1500); } }
  const a = await rf.evaluate(READ);
  ok(tag + ' S1 THE FULL STASH, BAG: ' + a.pieces + ' of ' + a.bag + ' pieces (cap ' + a.cap + ') on the glass, ' + a.piecesOff + ' off it, ' + a.piecesUnderPhone + ' under the phone' + (a.overlapPieces ? ', two on one place' : '') +
     '; his eight ' + (a.stats ? 'ON THE INVENTORY (rule 549: they are STATS\'s)' : 'not here (on STATS)') + (a.statsOverHim ? ', OVER HIS BODY' : '') + ' (' + JSON.stringify(a.stats) + ' against where he stands ' + JSON.stringify(a.mid) + '), ' + a.rowsOff + ' rows off the glass' + (a.statsOverSlots ? ', OVER HIS SLOTS' : '') +
     '; the page ' + a.sh + ' of ' + a.vh + ' (fit step ' + (a.fit && a.fit.level) + ')',
     a.view === 'bag' && a.bag >= a.cap && a.pieces === a.bag && !a.piecesOff && !a.piecesUnderPhone && !a.overlapPieces && !a.stats && a.statRows === 0 && !a.statsOverHim && !a.statsOverSlots && !a.rowsOff && a.sh <= a.vh + 1,
     JSON.stringify({ fit: a.fit, phone: a.phone }));
  /* S2 a weapon in the stash tapped, the way a thumb does */
  const wi = await rf.evaluate(() => { const S = BohemiaRosterScreen.state; const i = S.bag.findIndex(x => x && x.kind === 'weapon'); const e = document.querySelector('#bag .slot.full[data-bag="' + i + '"]'); if (!e) return null; e.setAttribute('data-bag-gate', '1'); return i; });
  if (wi != null) await tapSel(k, rf, '[data-bag-gate="1"]');
  const c = await rf.evaluate(READ);
  ok(tag + ' S2 a weapon in the stash tapped: its card ' + JSON.stringify(c.card) + (c.cardUnderPhone ? ' UNDER THE PHONE ' + JSON.stringify(c.phone) : ' clear of the phone') + (c.cardOff ? ', OFF THE GLASS' : ''),
     wi != null && !!c.card && !c.cardUnderPhone && !c.cardOff, JSON.stringify({ said: c.said.slice(0, 120) }));
  return a;
}

async function walkNew(errsAll) {
  const tag = 'demo upright, a new game';
  console.log('\n' + tag);
  const k = await boot({ tag });
  let saved = null;
  try {
    const d = await k.door(); if (!ok(tag + ': the door reaches the first town', d.inGame)) return null;
    await k.wait(4000);
    /* D1 the kennel */
    const kb = await building(k, 'dogs');
    if (kb) { await k.tap(kb); await k.until(async () => !!(await sheetOf(k)), 12000); await k.wait(1200); }
    /* RE-AIMED by DOGS THREE 12/12 (VAMILY rule 630): the kennel is THE SHOP. One tap on the dog on THEIR SHELF, then TO THE STASH: the
       dog in YOUR BAG like any item; then he opens his crew (the crew door the phone's CREW opens) to put it on a man */
    const s0 = await k.settle(); const tile = s0 && await s0.f.$('#shelfgrid .slot.full');
    if (tile) { await tile.evaluate(t => t.scrollIntoView({ block: 'center' })); await k.wait(300); await k.tap(await k.where(s0.f, '#shelfgrid .slot.full', '')); await k.wait(700);
      const ts = await s0.f.$('#buystash'); if (ts) { await ts.evaluate(t => t.scrollIntoView({ block: 'center' })); await k.wait(300); await k.tap(await k.where(s0.f, '#buystash', '')); } await k.wait(1200); }
    const bought = s0 && await s0.f.evaluate(() => window.__DOG_BOUGHT || null).catch(() => null);
    if (bought && s0) await s0.f.evaluate((b) => { const m = { name: b.opensOn, main: b.main }; window.BohemiaCrewDoor.open({ select: b.opensOn, say: window.BohemiaDogBelt ? BohemiaDogBelt.stashLine('Guard Dog', b.dogs || 1, m) : '', slot: 'belt' }); }, bought).catch(() => null);
    const rf0 = await rosterReady(k, 15000);
    let r0 = null, r1 = null;
    const slotNow = () => rf0.evaluate(() => { const S = BohemiaRosterScreen.state, m = S.crew[S.sel], b = document.querySelector('#card .gslot[data-slot="belt"]'), lab = b && b.querySelector('i'), i = S.bag.findIndex(x => x && x.kind === 'dog'), t = i >= 0 ? document.querySelector('#bag .slot.full[data-bag="' + i + '"]') : null;
      return { man: m && m.name, view: S.view, belt: m && m.gear.belt && m.gear.belt.kind, nobody: S.crew.every(x => !(x.gear && x.gear.belt)), inBag: S.bag.filter(x => x && x.kind === 'dog').length, bagPic: !!(t && t.querySelector('img')), label: lab && lab.textContent, labWhole: lab ? lab.scrollWidth <= lab.clientWidth + 1 : false, pic: !!(b && b.querySelector('img.bm-icon')), text: b && b.innerText.replace(/\s+/g, ' '),
        lit: !!(b && b.classList.contains('cmp')), said: (document.getElementById('said') || {}).textContent || '' }; });
    if (rf0) { await k.wait(1500); r0 = await slotNow();
      /* his ONE tap on the dog in the stash (rule 519(b)) */
      await rf0.evaluate(() => { const S = BohemiaRosterScreen.state, i = S.bag.findIndex(x => x && x.kind === 'dog'); const e = document.querySelector('#bag .slot.full[data-bag="' + i + '"]'); if (e) e.setAttribute('data-gate-dog0', '1'); });
      const t0 = await tapSel(k, rf0, '[data-gate-dog0="1"]'); r1 = await slotNow(); r1.tapped = t0; }
    const phoneUp = await k.page.evaluate(() => { const p = document.getElementById('bohphone'); return !!(p && p.classList.contains('on') && !p.classList.contains('away')); }).catch(() => false);
    const doneOnPhone = !!(await k.where(k.page.mainFrame(), '#bohphone button', '^DONE$'));
    ok(tag + ' D1 THE KENNEL\'S BUY: in the stash (' + (bought && bought.stash) + '), on nobody; the inventory opened on ' + (r0 && r0.man) + ' (' + (r0 && r0.view) + '), the stash ' + (r0 && r0.inBag) + ' dog' + (r0 && r0.bagPic ? ' with its picture' : ' NO PICTURE') + ', his ' + (r0 && r0.label) + ' slot' + (r0 && r0.lit ? ' lit' : ' NOT LIT') + (r0 && r0.labWhole ? '' : ' (THE LABEL CUT)') + '; said "' + (r0 && r0.said) + '"; ONE tap (' + (r1 && r1.tapped) + '): his slot ' + (r1 && r1.text) + '; the phone up with DONE: ' + (phoneUp && doneOnPhone),
       !!(bought && bought.stash && !bought.man && r0 && r0.man === bought.opensOn && r0.view === 'bag' && r0.nobody && r0.inBag === 1 && r0.bagPic && r0.label === 'ACCESSORY' && r0.labWhole && r0.lit && /stash/i.test(r0.said) && /ACCESSORY/.test(r0.said) && (bought.main ? /your ACCESSORY/i.test(r0.said) : r0.said.toUpperCase().indexOf(String(bought.opensOn).toUpperCase()) >= 0) &&
          r1 && r1.belt === 'dog' && r1.inBag === 0 && r1.pic && /GUARD DOG/.test(r1.text || '') && phoneUp && doneOnPhone));
    /* D3 (rule 519(b)) the dog off his belt (two taps on the slot), the next man picked, ONE tap on the dog in the stash */
    let d3 = null;
    if (rf0) {
      await tapSel(k, rf0, '#card .gslot[data-slot="belt"]'); await tapSel(k, rf0, '#card .gslot[data-slot="belt"]');
      const offOk = await rf0.evaluate(() => BohemiaRosterScreen.state.bag.some(x => x && x.kind === 'dog'));
      const nxt = await rf0.evaluate(() => { const S = BohemiaRosterScreen.state; const i = S.crew.findIndex((m, j) => j !== S.sel && !m.dead && !(m.gear && m.gear.belt)); return i; });
      if (nxt >= 0) { const cells = await rf0.evaluate((i) => { const name = BohemiaRosterScreen.state.crew[i].name; const c = [...document.querySelectorAll('.cell.full')].find(x => (x.textContent || '').indexOf(name) >= 0); if (c) c.setAttribute('data-gate-man', '1'); return !!c; }, nxt);
        if (cells) await tapSel(k, rf0, '[data-gate-man="1"]'); else { await rf0.evaluate((i) => BohemiaRosterScreen.choose(i), nxt); await k.wait(900); } }
      if ((await rf0.evaluate(() => BohemiaRosterScreen.state.view)) !== 'bag') { const b = await k.findText('button', '^INVENTORY'); if (b) { await k.tap(b); await k.wait(1500); } }
      await rf0.evaluate(() => { const S = BohemiaRosterScreen.state, i = S.bag.findIndex(x => x && x.kind === 'dog'); const e = document.querySelector('#bag .slot.full[data-bag="' + i + '"]'); if (e) e.setAttribute('data-gate-dog', '1'); });
      const dogTap = await tapSel(k, rf0, '[data-gate-dog="1"]');
      d3 = await rf0.evaluate(() => { const S = BohemiaRosterScreen.state, m = S.crew[S.sel], b = document.querySelector('#card .gslot[data-slot="belt"]'); return { man: m.name, belt: m.gear.belt && m.gear.belt.kind, inBag: S.bag.some(x => x && x.kind === 'dog'), slot: b && b.innerText.replace(/\s+/g, ' '), said: (document.getElementById('said') || {}).textContent || '' }; });
      ok(tag + ' D3 the dog off his belt to the stash (' + offOk + '), ' + d3.man + ' picked, ONE tap on the dog (' + dogTap + '): his belt "' + d3.slot + '", said "' + d3.said + '"',
         offOk && nxt >= 0 && dogTap && d3.belt === 'dog' && !d3.inBag && /GUARD DOG/.test(d3.slot) && d3.said.indexOf(d3.man) >= 0);
      await done(k);
    }
    /* D2 back at the kennel: his face says it */
    const s1 = await sheetOf(k);
    const who = s1 && await s1.f.evaluate(() => ({ heads: [...document.querySelectorAll('#sbody .who')].map(w => ({ nm: (w.querySelector('.nm') || {}).textContent || '', p: (w.querySelector('p') || {}).textContent || '' })), kennel: document.getElementById('shelfgrid') ? [...document.querySelectorAll('#shelfgrid .slot.full')].filter(t => t.__it && t.__it.kind === 'dog').length + ' DOGS LEFT' : '' })).catch(() => null);   /* RE-AIMED DOGS THREE (rule 630): the shop's shelf */
    const claims = ((who && who.heads) || []).filter(w => !/AT THE KENNEL/i.test(w.nm) && /GUARD DOG|ACCESSORY/i.test(w.p));   /* RE-AIMED FIXES TWELVE 12/7 (rule 581): no man of his says the buy gave him the dog (the kennel's own keeper says where it is) */
    ok(tag + ' D2 DONE: back at the kennel, "' + ((who && who.kennel) || '').slice(0, 60) + '"; a man\'s face claiming the dog: ' + JSON.stringify(claims), !!who && /^0 DOGS LEFT/.test(who.kennel) && claims.length === 0, JSON.stringify(who));
    /* F1 a real fight */
    if (s1) { await k.tapIn(s1.f, '#close'); await k.wait(1500); }
    const bb = await building(k, 'board'); if (bb) { await k.tap(bb); await k.until(async () => !!(await sheetOf(k)), 15000); await k.wait(1000); }
    const s2 = await k.settle(); if (s2) { await k.tapIn(s2.f, '#sbody .act.client'); await k.wait(1500); await k.tapIn(s2.f, '#sbody .acts .act', 'take it'); await k.wait(1500); await k.tapIn(s2.f, '#close'); await k.wait(1500); }
    const lv = (await k.findText('button,div,.act', '^LEAVE$')); if (lv) await k.tap(lv);
    await k.until(async () => !(await k.city().evaluate(() => LOOP.open)), 20000); await k.wait(3000);
    const jc = await k.where(k.page.mainFrame(), '#bohphone .jc'); if (jc) await k.tap(jc);
    const t0 = Date.now(); let ff = null;
    while (Date.now() - t0 < 200000 && !ff) {
      const st = await k.city().evaluate(() => { const rc = document.getElementById('roadcard'); return { road: rc && rc.offsetParent !== null, meet: !!(window.MEET && MEET.up), town: LOOP.open ? LOOP.open.name : null,
        going: !!(typeof TRAVEL !== 'undefined' && TRAVEL && TRAVEL.i < TRAVEL.path.length) }; }).catch(() => null);
      if (st && st.road) { const b = await k.where(k.city(), '#roadcard button'); if (b) await k.tap(b); await k.wait(2500); continue; }
      if (st && st.meet) { const e = await k.findText('button', 'ENGAGE|FIGHT'); if (e) await k.tap(e); await k.wait(3000); }
      const f = await k.fightNow(); if (f && await f.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!FIGHT.S.board && FIGHT.S.units.length > 0).catch(() => false)) { ff = f; break; }
      if (st && st.town && Date.now() - t0 > 20000) { const l2 = await k.findText('button,div,.act', '^LEAVE$'); if (l2) await k.tap(l2); }
      if (st && !st.going && !st.meet && Date.now() - t0 > 30000) { const j = await k.where(k.page.mainFrame(), '#bohphone .jc'); if (j) await k.tap(j); }
      await k.wait(1200);
    }
    let res = null, sp = null;
    if (ff) {
      const go = await k.findText('button,div', '^FIGHT$'); if (go) await k.tap(go); await k.wait(2500);
      const au = await k.where(k.page.mainFrame(), '[aria-label=auto]'); if (au) await k.tap(au);
      const T0 = Date.now(); while (Date.now() - T0 < 400000) { const st = await ff.evaluate(() => ({ over: !!FIGHT.S.over, result: FIGHT.S.result })).catch(() => null); if (!st) break; if (st.over) { res = st.result; break; } await k.wait(1500); }
      sp = await k.until(async () => { const s = k.spoils(); return s && await s.evaluate(() => window.BohemiaAftermath && BohemiaAftermath.state().on).catch(() => false) ? s : null; }, 60000);
      if (sp) { const la = await k.where(sp, '#lootall'); if (la) { await k.tap(la); await k.wait(1500); } const l3 = (await k.where(sp, '#leave')) || (await k.findText('button', '^LEAVE$')); if (l3) await k.tap(l3);
        await k.until(async () => !(await k.fightNow()), 30000); await k.wait(5000); }
    }
    const queue = await k.page.evaluate(() => { try { return JSON.parse(localStorage.getItem('bohemia.fight.after.v1') || '[]'); } catch (e) { return []; } });
    ok(tag + ' F1 a real fight: the job taken, the road, AUTO to its end (' + res + '), the end screen (' + !!sp + '), LOOT ALL, LEAVE; ' + queue.length + ' fight(s) waiting on the crew screen', !!ff && !!res && !!sp && queue.length >= 1);
    /* SEEDED, said: the first man of the fight's rows gets the XP more fights would give (a level waits) */
    await k.page.evaluate(() => { const q = JSON.parse(localStorage.getItem('bohemia.fight.after.v1') || '[]'); if (q[0] && q[0].rows && q[0].rows[0]) q[0].rows[0].xpGained += 600; localStorage.setItem('bohemia.fight.after.v1', JSON.stringify(q)); });
    let rf = await openCrew(k);
    if (!ok(tag + ' the crew screen opens through the phone\'s CREW', !!rf)) return null;
    /* L1 */
    let a = await rf.evaluate(READ);
    ok(tag + ' L1 STATS opens on ' + a.man + ' (level ' + a.level + ', ' + a.rolls + ' level(s) to raise): ' + a.picks + ' raise picks, his body and slots ' + (a.luOver ? 'COVERED' : 'clear') + ', the page ' + a.sh + ' of ' + a.vh,
       a.view === 'man' && a.rolls >= 1 && a.picks === 8 && !a.luOver && a.sh <= a.vh + 1, JSON.stringify(a.fit));
    /* L2 RAISE THEM, then a perk by two taps */
    const n = await rf.evaluate(() => (BohemiaRosterScreen.state.crew[BohemiaRosterScreen.state.sel].rolls[0] || {}).pick || 3);
    for (let i = 0; i < n; i++) await tapSel(k, rf, '#levelup [data-raise]:not(.on)');
    await tapSel(k, rf, '#raise');
    const p1 = await tapSel(k, rf, '#ptree .pk.can'); const p2 = await tapSel(k, rf, '#ptree .pk.can.lit');   /* RE-AIMED 12/6 UI TEN (rule 543): the perk is a square on his tree, the first tap rings it, the second takes it */
    a = await rf.evaluate(READ);
    ok(tag + ' L2 RAISE THEM, then a perk by two taps (' + p1 + ', ' + p2 + '): ' + (a.perks || []).join(', ') + ' taken, ' + a.had + ' shown, ' + a.pieces + ' stash pieces on the LEVEL UP side; the page ' + a.sh + ' of ' + a.vh,
       a.view === 'man' && a.rolls === 0 && (a.perks || []).length >= 1 && a.had >= 1 && a.pieces === 0 && a.sh <= a.vh + 1);
    /* SEEDED, said: the stash to its cap from the roster's own rows, kept the screen's way, the screen shut and opened again */
    await rf.evaluate(() => { const S = BohemiaRosterScreen.state, C = BohemiaRoster, D = C.data, ids = [];
      (D.weapons.rows || []).slice(0, 60).forEach(r => ids.push(['weapon', r.id])); (D.armor.head || []).slice(0, 10).forEach(r => ids.push(['head', r.id])); (D.armor.body || []).slice(0, 10).forEach(r => ids.push(['body', r.id])); (D.armor.shields || []).slice(0, 6).forEach(r => ids.push(['shield', r.id]));
      const cap = window.BohemiaCamp ? BohemiaCamp.stashSlots() : 99; let i = 0; while (S.bag.length < cap && i < ids.length * 3) { const q = ids[i % ids.length], it = C.itemOf(q[0], q[1]); if (it) S.bag.push(it); i++; }   /* RE-AIMED 12/15 BY CART ONE (rule 656(a)): the cap is Battle Brothers' 99 now, more than the 86 rows it fills from, so the rows go round again */
      localStorage.setItem('bohemia.bag.v1', JSON.stringify(S.bag)); });
    await done(k);
    rf = await openCrew(k);
    if (!rf) { ok(tag + ' the crew screen opens again', false); return null; }
    await fullStash(k, rf, tag);
    saved = await k.page.evaluate(() => Object.assign({}, localStorage));
    await done(k);
  } catch (e) { ok(tag + ': the walk ran', false, String(e && e.stack || e).slice(0, 400)); }
  const r = await k.finish(); errsAll.push(...r.errs.map(e => tag + ': ' + e.e));
  return saved;
}

async function walkSaved(ls, o, errsAll) {
  const tag = 'demo ' + (o.side ? 'on its side' : 'upright') + ', his save' + (o.plant ? ' PLANTED (the fitter as it was)' : '');
  console.log('\n' + tag);
  const k = await boot({ tag, side: o.side, ls, serve: o.serve });
  let a = null;
  try {
    await k.page.goto('https://paolosarn.github.io/bohemia/slices/BOHEMIA_DEMO.html', { waitUntil: 'load', timeout: 300000 });
    const cont = await k.until(async () => k.findText('div,button,span', '^CONTINUE'), 120000); if (cont) await k.tap(cont); await k.wait(3000);
    for (let i = 0; i < 8; i++) { const b = await k.findText('button,div', '^GO$'); if (!b) break; await k.tap(b); await k.wait(2500); }
    await k.until(async () => { const c = k.city(); return c && await c.evaluate(() => typeof LOOP !== 'undefined' && MODE === 'city').catch(() => false); }, 120000); await k.wait(8000);
    const rf = await openCrew(k);
    if (!ok(tag + ': the crew screen opens on his save', !!rf)) return null;
    if (o.plant) { a = await (async () => { if ((await rf.evaluate(() => BohemiaRosterScreen.state.view)) !== 'bag') { const b = await k.findText('button', '^INVENTORY'); if (b) { await k.tap(b); await k.wait(1500); } } return rf.evaluate(READ); })(); }
    else a = await fullStash(k, rf, tag);
  } catch (e) { ok(tag + ': the walk ran', false, String(e && e.stack || e).slice(0, 400)); }
  const r = await k.finish(); if (!o.plant) errsAll.push(...r.errs.map(e => tag + ': ' + e.e));
  return a;
}

(async () => {
  const errs = [];
  const ls = await walkNew(errs);
  if (ls && !ARGS.includes('--no-side')) await walkSaved(ls, { side: true }, errs);
  ok('S3 nothing threw (every frame, every walk)', errs.length === 0, errs.slice(0, 4).join(' | '));
  if (ls && !ARGS.includes('--no-plant')) {
    /* the fitter as it was: no hole round the phone, his eight into the doll's middle again */
    const src = fs.readFileSync(path.join(ROOT, 'slices', 'bohemia_ui_no_scroll.js'), 'utf8');
    /* RE-AIMED 12/6 UI TEN (VAMILY rule 549): his eight left the inventory for good (two screens for a man), so the doll's-middle half of
       this plant has no line to undo; the plant is the fitter without the hole round the phone AND the inventory drawing his eight again */
    const planted = src.replace("var over = function () { phoneHole(); return", 'var over = function () { return');
    const pf = path.join(TMP, 'planted_no_scroll.js'); fs.writeFileSync(pf, planted);
    const rsrc = fs.readFileSync(path.join(ROOT, 'slices', 'BOHEMIA_ROSTER_SCREEN.html'), 'utf8'), rp = path.join(TMP, 'planted_roster.html');
    fs.writeFileSync(rp, rsrc.replace("if(S.view === 'bag') drawDoll(m, el); else drawMan(m, el);", "drawDoll(m, el); drawMan(m, el);"));
    const keep = { pass, fail }; pass = 0; fail = 0;
    const a = await walkSaved(ls, { side: false, plant: true, serve: { 'slices/bohemia_ui_no_scroll.js': pf, 'slices/BOHEMIA_ROSTER_SCREEN.html': rp } }, []);
    const red = !!a && (!!a.stats || a.statsOverHim || a.piecesUnderPhone > 0 || a.sh > a.vh + 1 || a.rowsOff > 0);
    pass = keep.pass; fail = keep.fail;
    ok('PLANTED (upright, his save, the fitter as it was and his eight on the inventory): S1 goes red (his eight on the inventory: ' + !!(a && a.stats) + ', over his body: ' + (a && a.statsOverHim) + ', fit step ' + (a && a.fit && a.fit.level) + ')', red, JSON.stringify(a && { stats: a.stats, mid: a.mid, fit: a.fit }));
  }
  console.log('\nTHE BAG IN HIS GAME: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
