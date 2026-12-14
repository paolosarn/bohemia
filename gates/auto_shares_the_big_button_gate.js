#!/usr/bin/env node
/* ============================================================================
   AUTO SHARES THE BIG BUTTON, A TAP ON A MAN TAKES HIM BACK, AND YOUR BEST MAN LEADS
   (AUTO ONE, 12/14/26; VAMILY rule 640 (a)(b)(c), ask rows 1142, 1143, 1144).

   PAOLO 12/13: 'I also want the auto combat button to be bigger maybe like where there would be like that big turn button maybe you
   can be split in half for the auto combat and the [end turn] they can share that space... when it's running, you can click it to
   stop it'; 'if auto combat [is on] but then I click on a man, the auto combat will stop when it gets to that man's turn, so I can
   easily jump in'; 'I have the main guy start off with hella [stats]. He pretty much [can] take anything on his own and then for some
   reason he's not the first person taking the lead in charge of killing a bunch of enemies, he's playing defensively, and then
   someone else with worse stats than him ends up in front of the enemies rather than him.'

   Record: records/BOHEMIA_AUTO_ONE_THE_BIG_BUTTON_AND_YOUR_BEST_MAN_LEADS_12_14_26.md. Code: slices/BOHEMIA_FIGHT.html
   (__YOUR_BEST_MAN_LEADS__, __THE_BIG_BUTTON_SPLITS__, __TAP_A_MAN_TO_TAKE_HIM_BACK__), slices/bohemia_phone.js (.fbig, .fau).

   (c) headless, the live fight's own rules, his day-52 road fight as the map handed it (records/target/auto_one/late_opts.json):
     C1 THE RULE IS DATA: ours.auto_best_man_leads sourced with his words, on, its numbers
     C2 HIS MAN LEADS: the main man made the one who can take anything is the best man, and over 8 seeded AUTO fights he is the front of
        his melee line when the lines meet in at least 6 and the first of his beside them in at least 5
     C2p PLANTED: the rule off (on false) leads in at most 1 of the same 8 (the brain before: 0 of 12)
     C3 NOBODY WEAKER WALKS PAST HIM: before the lines meet, no clearly worse man of his ends a step nearer them than his best man stands
        (a kill on offer or a handler excepted, counted apart)
     C4 KILL THE HANDLER STANDS OVER IT (rule 639(a)): with a handler of theirs on the field nobody is held
     C5 A CREW OF EQUALS KEEPS ITS OWN BRAIN: nobody within worse_by of the best man is held
   (a)(b) on the live demo, his late save, a road fight, REAL TAPS on the phone and the board, the phone upright (390 x 844):
     A1 the big row is two halves: FIGHT (then END TURN) and AUTO side by side, each at least 40% of the row, as tall as the row; AUTO is
        no longer in the small row
     A2 a tap on AUTO's half: AUTO runs at once, its half lit and saying STOP, END TURN's half dim but pressable
     A3 a tap on AUTO's half while it runs stops it at once; again on, a tap on END TURN's half stops it too, and ends no turn
     A3p PLANTED: the stop door taken out (window.autoOff a no-op): a tap on STOP leaves AUTO running, caught
     B1 while AUTO runs a tap on the face of a man of his still to come marks him: the ring is drawn round his face
     B2 AUTO plays on (at least one other turn) and stops at his turn: it is his, by hand, his whole AP, he did nothing on AUTO
     B3 a second tap on a marked man takes the mark off
     B3p PLANTED: the stop at his turn taken out (window.takeBackDue never due): AUTO plays his turn, caught
     B9 nothing threw
   Run: node gates/auto_shares_the_big_button_gate.js [--no-browser]
   ============================================================================ */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..');
const { engine } = require(path.join(ROOT, 'tools/bohemia_fight_headless.js'));
const LEADS = require(path.join(ROOT, 'tools/bohemia_auto_one_who_leads.js'));
let pass = 0, fail = 0;
const leg = (ok, what, why) => { if (ok) pass++; else fail++; console.log((ok ? '  ok   ' : '  FAIL ') + what + (why !== undefined ? '  [' + (typeof why === 'string' ? why : JSON.stringify(why)) + ']' : '')); };
const OPTS = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/auto_one/late_opts.json'), 'utf8'));
const WP = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/weapons.json'), 'utf8'));
const wpn = id => Object.assign({}, WP.rows.filter(r => r.id === id)[0]);

/* C1 */
{
  const O = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/ours.json'), 'utf8')).auto_best_man_leads;
  leg(!!O && O.value.on === true && O.value.hurt_below > 0 && O.value.worse_by > 1 && O.value.follow_slack_tiles >= 0 && /640\(c\)/.test(O.source) && /hella/.test(O.source) && (O.why || '').length > 200,
    'C1 THE RULE IS DATA: ours.auto_best_man_leads, sourced with his words (rule 640(c)), on', O ? O.value : 'no row');
}
/* C2, C2p */
{
  const N = 8, on = [], off = [];
  for (let s = 1; s <= N; s++) { on.push(LEADS.fight(s * 7919, { front: false })); off.push(LEADS.fight(s * 7919, { front: false, off: true })); }
  const lead = R => R.filter(r => r.rankC && r.rankC.rank === 1).length, first = R => R.filter(r => r.first === 'MAIN').length;
  const ctx = engine(), F = ctx.FIGHT; ctx.setSeed(7919);
  const o = JSON.parse(JSON.stringify(OPTS)); o.keep = false; o.resume = false; o.auto = true; F.setup(o);
  const main = F.S.units.filter(u => u.side === 'you' && u.main)[0]; main.weapon = wpn('greataxe'); main.hpMax = main.hp = 130; main.armB = main.armBMax = 300; main.armH = main.armHMax = 260; main.mskill = 95; main.mdef = 30; main.shield = null;
  F.S.units.filter(u => u.side === 'you' && u !== main && /Fists/.test((u.weapon || {}).name || '')).forEach(u => { u.weapon = wpn('military_cleaver'); });
  if (F.S.deploy) F.startFight();
  const b = F._t.bestMan('you');
  leg(b === main && lead(on) >= 6 && first(on) >= 5, 'C2 HIS MAN LEADS: the main man who can take anything is the best man; in ' + N + ' AUTO fights the front of his line when they meet, and the first of his beside them',
    'best ' + (b ? b.name : null) + ', front at contact ' + lead(on) + '/' + N + ', first beside them ' + first(on) + '/' + N + ' (firsts ' + on.map(r => r.first).join(',') + ')');
  leg(lead(off) <= 1, 'C2p PLANTED: the rule off, the same fights: he leads at most 1', 'front at contact ' + lead(off) + '/' + N + ', first ' + first(off) + '/' + N);
}
/* C3: every step of his men before the lines meet, in 6 fights: no clearly worse man ends a step nearer them than the best man stands */
{
  let steps = 0, past = 0, apart = 0; const e = [];
  for (let s = 1; s <= 6; s++) {
    const ctx = engine(), F = ctx.FIGHT, T = F._t; ctx.setSeed(s * 104729);
    const o = JSON.parse(JSON.stringify(OPTS)); o.keep = false; o.resume = false; o.auto = true; F.setup(o);
    const S = F.S, main = S.units.filter(u => u.side === 'you' && u.main)[0];
    main.weapon = wpn('greataxe'); main.hpMax = main.hp = 130; main.armB = main.armBMax = 300; main.armH = main.armHMax = 260; main.mskill = 95; main.mdef = 30; main.shield = null;
    S.units.filter(u => u.side === 'you' && u !== main && /Fists/.test((u.weapon || {}).name || '')).forEach(u => { u.weapon = wpn('military_cleaver'); });
    if (S.deploy) F.startFight();
    const L = ctx.DB.ours.auto_best_man_leads.value;
    let g = 0;
    while (!S.over && !S.contact && g++ < 3000) {
      const u = F.current(); if (!u) break;
      const b = T.bestMan('you'), before = { x: u.x, y: u.y }, w = S.leadWorths || {};
      const watched = u.side === 'you' && b && u !== b && !T.hasMet(b) && !T.hasMet(u) && w[u.id] !== undefined && w[b.id] >= L.worse_by * w[u.id] && !T.handlersFor(u).length;
      const hl = watched ? T.leadField(u) : null, hb = hl ? hl(b.x, b.y) : null;
      const n0 = S.log.length;
      F.aiStep(u);
      if (watched && (u.x !== before.x || u.y !== before.y)) {
        steps++;
        const kill = S.log.slice(n0).some(ev => ev.id === u.id && ev.t === 'attack' && !ev.free && ev.to != null && (() => { const t = F.byId(ev.to); return !!t && (t.dead || t.down); })());
        if (isFinite(hb) && hl(u.x, u.y) < hb - L.follow_slack_tiles) { if (kill) apart++; else { past++; if (e.length < 3) e.push(s + ':' + u.name + '@' + u.x + ',' + u.y); } }
      }
    }
  }
  leg(steps > 0 && past === 0, 'C3 NOBODY WEAKER WALKS PAST HIM before the lines meet', steps + ' steps of clearly worse men watched, ' + past + ' past him' + (apart ? ', ' + apart + ' for a kill on offer' : '') + (e.length ? ' e.g. ' + e.join('; ') : ''));
}
/* C4, C5 on his late road fight before the lines meet: a clearly worse man of his and a tile nearer them than his best man stands */
{
  const setup = (opt) => {
    const ctx = engine(), F = ctx.FIGHT, T = F._t; ctx.setSeed(7919);
    if (opt && opt.cmd) ctx.DB.ours.kill_the_handler.value.commands = opt.cmd;
    const o = JSON.parse(JSON.stringify(OPTS)); o.keep = false; o.resume = false; o.auto = true; F.setup(o);
    const S = F.S, main = S.units.filter(u => u.side === 'you' && u.main)[0];
    main.weapon = wpn('greataxe'); main.hpMax = main.hp = 130; main.armB = main.armBMax = 300; main.armH = main.armHMax = 260; main.mskill = 95; main.mdef = 30; main.shield = null;
    S.units.filter(u => u.side === 'you' && u !== main && /Fists/.test((u.weapon || {}).name || '')).forEach(u => { u.weapon = wpn('military_cleaver'); });
    if (S.deploy) F.startFight();
    S.leadKey = null; const b = T.bestMan('you'), W = S.leadWorths, L = ctx.DB.ours.auto_best_man_leads.value;
    const w = S.units.filter(u => u.side === 'you' && u !== b && W[u.id] !== undefined && W[b.id] >= L.worse_by * W[u.id])[0];
    const hl = T.leadField(w), hb = hl(b.x, b.y);
    let tile = null; for (let y = 0; y < S.h && !tile; y++) for (let x = 0; x < S.w && !tile; x++) if (T.passable(x, y) && !S.units.some(v => F.onField(v) && v.x === x && v.y === y) && hl(x, y) < hb && hl(x, y) >= 2) tile = { x, y };
    return { ctx, F, T, S, b, w, hl, tile, L };
  };
  /* C4: a raider of theirs who commands their marauders (kill_the_handler.commands, the data's own door) is a handler */
  const A = setup(), heldPlain = !!A.tile && A.T.pastHisBest(A.w, A.tile.x, A.tile.y, A.hl);
  const H = setup({ cmd: { brigand_raider: ['brigand_marauder'] } }), seen = H.T.handlersFor(H.w).length, heldHandler = !!H.tile && H.T.pastHisBest(H.w, H.tile.x, H.tile.y, H.hl);
  leg(heldPlain === true && seen > 0 && heldHandler === false, 'C4 a clearly worse man is held behind his best man; with a handler of theirs on the field (rule 639(a)) nobody is',
    { worse: A.w && A.w.name, best: A.b && A.b.name, tile: A.tile, held: heldPlain, handlers: seen, heldThen: heldHandler });
  /* C5: the same man made his best man's equal (his kit and his numbers, beside him) */
  const E = setup(), w = E.w, b = E.b;
  ['weapon', 'hp', 'hpMax', 'armB', 'armBMax', 'armH', 'armHMax', 'mskill', 'mdef', 'rdef', 'level', 'shield'].forEach(k => { w[k] = b[k]; });
  E.S.leadKey = null; E.T.bestMan('you');
  const ratio = E.S.leadWorths[b.id] / Math.max(1e-9, E.S.leadWorths[w.id] || 0), heldEq = !!E.tile && E.T.pastHisBest(w, E.tile.x, E.tile.y, E.hl);
  leg(heldEq === false && ratio < E.L.worse_by, 'C5 A CREW OF EQUALS KEEPS ITS OWN BRAIN: a man within worse_by of the best man is never held', { held: heldEq, ratio: +ratio.toFixed(2) });
}

if (process.argv.includes('--no-browser')) { console.log('AUTO SHARES THE BIG BUTTON: ' + pass + ' passed, ' + fail + ' failed (no browser legs)'); process.exit(fail ? 1 : 0); }

/* (a)(b) on the live demo */
(async () => {
  const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const d = await drive.open({ profile: 'phone_portrait', fog: false, engage: false, arm });
  const page = d.page, fr = d.fr, errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  const tap = (x, y) => page.touchscreen.tap(x, y);
  const rectOf = sel => page.evaluate(s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(), cs = getComputedStyle(e);
    return r.width && cs.display !== 'none' && cs.visibility !== 'hidden' ? { x: r.x, y: r.y, w: r.width, h: r.height, cx: r.x + r.width / 2, cy: r.y + r.height / 2, text: (e.textContent || '').trim(), cls: String(e.className), dis: !!e.disabled, op: +cs.opacity } : null; }, sel);
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 180000 });
    await fr.evaluate(([H]) => { localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
      try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {} DAY.day = 52; loopSettleBats(44000, 'late save'); }, [HIRES]);
    await sleep(2000);
    const ff = await drive.roadFightOffTheTown(d, null, 90000);
    if (!ff) throw new Error('no road fight handed over');
    const frameAt = () => page.evaluate(() => { const r = document.getElementById('fightFrame').getBoundingClientRect(); return { x: r.x, y: r.y }; });
    for (let i = 0; i < 80; i++) { const g = await rectOf('#bohphone .fight .fgo'); if (g && /FIGHT/.test(g.text)) break; await sleep(250); }
    /* A1 */
    const row = await rectOf('#bohphone .fight .fbig'), g1 = await rectOf('#bohphone .fight .fgo'), a1 = await rectOf('#bohphone .fight .fau'), small = await rectOf('#bohphone .fight .fcm [data-c=auto]');
    const halves = !!row && !!g1 && !!a1 && Math.abs(g1.y - a1.y) < 2 && g1.w >= 0.4 * row.w && a1.w >= 0.4 * row.w && g1.h >= row.h - 1 && a1.h >= row.h - 1 && a1.x > g1.x;
    leg(halves && /FIGHT/.test(g1.text) && /AUTO/.test(a1.text) && !small, 'A1 the big row is two halves, FIGHT and AUTO side by side, each 40% of the row or more, as tall as it; AUTO is out of the small row',
      { row, go: g1 && [g1.w, g1.h, g1.text], auto: a1 && [a1.w, a1.h, a1.text], small: !!small });
    await tap(g1.cx, g1.cy);
    let mine = false; for (let i = 0; i < 160 && !mine; i++) { mine = await ff.evaluate(() => { const u = FIGHT.current(); return !FIGHT.S.deploy && !!u && u.side === 'you' && !FIGHT_UI.auto && !FIGHT_UI.anim.length; }).catch(() => false); if (!mine) await sleep(250); }
    await sleep(600);
    /* A2 */
    const g2 = await rectOf('#bohphone .fight .fgo'), a2 = await rectOf('#bohphone .fight .fau');
    await tap(a2.cx, a2.cy); await sleep(150);
    const on = await ff.evaluate(() => FIGHT_UI.auto); await sleep(350);
    const g3 = await rectOf('#bohphone .fight .fgo'), a3 = await rectOf('#bohphone .fight .fau');
    leg(mine && /END TURN/.test(g2.text) && /AUTO/.test(a2.text) && on === true && /STOP/.test(a3.text) && /\bon\b/.test(a3.cls) && /\bdim\b/.test(g3.cls) && !g3.dis,
      'A2 his turn: END TURN | AUTO; a tap on AUTO\'s half and it runs at once, lit and saying STOP; END TURN\'s half dim and pressable', { his: mine, before: [g2.text, a2.text], on, after: [g3.text, g3.cls, a3.text, a3.cls] });
    /* A3 */
    await tap(a3.cx, a3.cy); await sleep(120);
    const off1 = await ff.evaluate(() => FIGHT_UI.auto);
    const a4 = await rectOf('#bohphone .fight .fau'); await tap(a4.cx, a4.cy); await sleep(300);
    const on2 = await ff.evaluate(() => FIGHT_UI.auto);
    const turn0 = await ff.evaluate(() => { const u = FIGHT.current(); return u ? u.id + ':' + FIGHT.S.round + ':' + FIGHT.S.idx : null; });
    const g4 = await rectOf('#bohphone .fight .fgo'); await tap(g4.cx, g4.cy); await sleep(120);
    const off2 = await ff.evaluate(() => FIGHT_UI.auto);
    leg(off1 === false && on2 === true && off2 === false, 'A3 a tap on STOP stops AUTO at once; on again, a tap on END TURN\'s half stops it too', { stopTap: off1, again: on2, endTurnHalf: off2, turn: turn0 });
    /* A3p */
    await ff.evaluate(() => { window.__autoOffKeep = window.autoOff; window.autoOff = function () { return false; }; });
    const a5 = await rectOf('#bohphone .fight .fau'); await tap(a5.cx, a5.cy); await sleep(300); const a6 = await rectOf('#bohphone .fight .fau'); await tap(a6.cx, a6.cy); await sleep(200);
    const stuck = await ff.evaluate(() => FIGHT_UI.auto);
    await ff.evaluate(() => { window.autoOff = window.__autoOffKeep; autoOff('gate'); });
    leg(stuck === true, 'A3p PLANTED: the stop door taken out, a tap on STOP leaves AUTO running: caught', { auto: stuck });
    /* B: AUTO on, a man of his still to come, his face tapped */
    const markOne = async () => {
      for (let i = 0; i < 60; i++) { const ok = await ff.evaluate(() => { const u = FIGHT.current(); return !!u && u.side === 'you' && !FIGHT_UI.auto && !FIGHT_UI.anim.length; }).catch(() => false); if (ok) break; await sleep(250); }
      const a = await rectOf('#bohphone .fight .fau'); await tap(a.cx, a.cy); await sleep(400);
      const pick = await ff.evaluate(() => { const S = FIGHT.S, cur = FIGHT.current(), order = S.order || [], at = order.indexOf(cur ? cur.id : null);
        const later = order.slice(at + 1).concat(order.slice(0, Math.max(0, at)));
        const his = later.map(i => FIGHT.byId(i)).filter(v => v && v.side === 'you' && FIGHT.onField(v) && FIGHT.fighter(v) && !v.decoy && v !== cur && v.morale !== 'Fleeing' && v._faceBox && v._faceBox.x !== undefined);
        const v = his[Math.min(2, his.length - 1)]; if (!v) return null; const B = v._faceBox; return { id: v.id, name: v.name, x: B.x + B.w / 2, y: B.y + B.h / 2, n0: S.log.length }; });
      if (pick) { const o = await frameAt(); await tap(o.x + pick.x, o.y + pick.y); }
      return pick;
    };
    const pick = await markOne(); await sleep(250);
    const m1 = pick ? await ff.evaluate((id) => { const v = FIGHT.byId(id); return { mark: !!(FIGHT_UI.takeBack && FIGHT_UI.takeBack[id]), ring: !!(v._faceBox && v._faceBox.taken), auto: FIGHT_UI.auto }; }, pick.id) : null;
    leg(!!m1 && m1.mark && m1.ring && m1.auto, 'B1 AUTO runs, a tap on the face of a man of his still to come marks him: the ring round his face', { pick: pick && pick.name, m1 });
    let b2 = null; const t0 = Date.now();
    while (Date.now() - t0 < 60000) {
      b2 = await ff.evaluate(([id, n0]) => { const u = FIGHT.current(), L = FIGHT.S.log.slice(n0); return { auto: FIGHT_UI.auto, cur: u ? u.id : null, ap: u ? u.ap : null, apTurn: u ? u.apTurn : null, over: FIGHT.S.over,
        others: L.filter(e => e.id !== id && (e.t === 'attack' || e.t === 'step' || e.t === 'turn')).length, his: L.filter(e => e.id === id && (e.t === 'attack' || e.t === 'step') && !e.free).length, hand: typeof crewControlled === 'function' && !!u && crewControlled(u) }; }, [pick.id, pick.n0]);
      if (!b2 || b2.over || !b2.auto) break; await sleep(150);
    }
    leg(!!b2 && !b2.auto && b2.cur === pick.id && b2.hand && b2.his === 0 && b2.ap === b2.apTurn && b2.others > 0, 'B2 AUTO plays on and stops at his turn: it is his by hand, his whole AP, nothing of his played on AUTO', b2);
    /* B3: on again, a man marked and tapped again: no mark */
    const pick2 = await markOne(); await sleep(200);
    if (pick2) { const B = await ff.evaluate((id) => { const B = FIGHT.byId(id)._faceBox; return { x: B.x + B.w / 2, y: B.y + B.h / 2 }; }, pick2.id); const o = await frameAt(); await tap(o.x + B.x, o.y + B.y); }
    await sleep(250);
    const m3 = pick2 ? await ff.evaluate((id) => ({ mark: !!(FIGHT_UI.takeBack && FIGHT_UI.takeBack[id]), auto: FIGHT_UI.auto }), pick2.id) : null;
    leg(!!m3 && !m3.mark && m3.auto, 'B3 a second tap on a marked man takes the mark off (AUTO keeps running)', { pick: pick2 && pick2.name, m3 });
    /* B3p: the stop at his turn taken out; mark him again and watch his turn go by on AUTO */
    if (pick2) { const B = await ff.evaluate((id) => { const B = FIGHT.byId(id)._faceBox; return { x: B.x + B.w / 2, y: B.y + B.h / 2 }; }, pick2.id); const o = await frameAt(); await tap(o.x + B.x, o.y + B.y); }
    await ff.evaluate(() => { window.__tbKeep = window.takeBackDue; window.takeBackDue = function () { return false; }; });
    let p3 = null; const t1 = Date.now();
    while (Date.now() - t1 < 40000) {
      p3 = await ff.evaluate(([id, n0]) => ({ auto: FIGHT_UI.auto, his: FIGHT.S.log.slice(n0).filter(e => e.id === id && (e.t === 'attack' || e.t === 'step' || e.t === 'turn')).length, over: FIGHT.S.over }), [pick2.id, pick2.n0]);
      if (!p3 || p3.over || !p3.auto || p3.his > 0) break; await sleep(150);
    }
    await ff.evaluate(() => { window.takeBackDue = window.__tbKeep; try { autoOff('gate'); } catch (e) {} });
    leg(!!p3 && (p3.his > 0 || p3.over) && p3.auto, 'B3p PLANTED: the stop at his turn taken out, AUTO plays his marked man: caught', p3);
  } catch (e) { leg(false, 'the browser legs ran', String(e).slice(0, 300)); }
  leg(errs.length === 0, 'B9 nothing threw', errs.slice(0, 3));
  await d.close();
  console.log('AUTO SHARES THE BIG BUTTON: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
