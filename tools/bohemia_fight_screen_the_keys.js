#!/usr/bin/env node
/* ============================================================================
   FIGHT SCREEN 7: BATTLE BROTHERS' KEYS ON A LAPTOP, THE SAME THREE AS BUTTONS ON THE PHONE (12/5/26; VAMILY rule 515(c), Paolo 12/5,
   NOTE 14: 'cycling through the combat is really annoying in my game because when I play on the laptop on my shit, I can press
   spacebar, I can press R to end the round once everyone I wanted to do anything. So that's the first thing, and we gotta find a way
   to do that on phone').
   Opens the real demo, meets a road crew through the map's own contact, sets the line with FIGHT and on his turn presses what he
   presses, the focus on the game's page (where a tap on the phone leaves it), never on the board:
     laptop (1366 x 768, a mouse, no touch; the phone on the glass as he plays it):
       space waits this man; Tab opens the sheet on the next of his men and the camera goes to him, Tab again the next, Shift+Tab
       the one before, Esc shuts the sheet; R asks once, R again ends the round (his men skip to the next); Enter ends this man's turn.
     phone upright (390 x 844, a finger): the phone's END TURN (the big button), WAIT and END ROUND, each on top where it is drawn and
       its reach; a finger on END ROUND asks once (the line on the glass, the phone's button lit), a second finger ends the round;
       a finger on WAIT waits; a finger on END TURN ends the turn. A still of the phone with END ROUND asking (shots/).
   node tools/bohemia_fight_screen_the_keys.js <laptop|phone> <out>        KEYS_PLANT=1: the fight served with Tab unbound and the
   round's door shut (endRound never asks), the card's face never drawn again when his strip arrives, the phone served without its
   END ROUND, so the gate can see itself fail.
   Writes <out>/keys.json and <out>/shots/*.png.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os');
const ROOT = path.join(__dirname, '..');
const WAY = process.argv[2] || 'laptop', OUT = process.argv[3] || '/tmp/fight_keys';
for (const d of ['', 'shots']) fs.mkdirSync(path.join(OUT, d), { recursive: true });
const { open, roadFightOffTheTown } = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), a.join(' '));
const serve = {};
if (process.env.KEYS_PLANT) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'keysplant-')), cut = (f, a, b) => { const src = fs.readFileSync(path.join(ROOT, f), 'utf8');
    if (src.indexOf(a) < 0) throw new Error('KEYS_PLANT: ' + f + ' no longer carries its line: ' + a.slice(0, 60)); const o = path.join(tmp, path.basename(f)); fs.writeFileSync(o, (fs.existsSync(o) ? fs.readFileSync(o, 'utf8') : src).split(a).join(b)); serve['/' + f] = o; };
  cut('slices/BOHEMIA_FIGHT.html', "if (k === 'Tab') { e.preventDefault(); tabMan(e.shiftKey ? -1 : 1); return; }", '');
  cut('slices/BOHEMIA_FIGHT.html', 'function endRound(via) {', 'function endRound(via) { return false;');
  cut('slices/BOHEMIA_FIGHT.html', " + ':' + (faceCell(show).img ? 1 : 0);", ';');
  cut('slices/bohemia_phone.js', "'<button type=\"button\" class=\"fc\" data-c=\"round\"", "'<button type=\"button\" hidden class=\"fc\" data-c=\"round\"");
}
(async () => {
  const d = await open({ profile: WAY === 'phone' ? 'phone_portrait' : 'laptop', serve });
  const p = d.page, errs = []; p.on('pageerror', e => errs.push(String(e && e.message || e)));
  const f = await roadFightOffTheTown(d);
  const W = { way: WAY, plant: !!process.env.KEYS_PLANT, errs };
  const done = () => { fs.writeFileSync(path.join(OUT, 'keys.json'), JSON.stringify(W, null, 1)); };
  if (!f) { W.noFight = true; done(); await d.close(); return; }
  f.on && f.page && 0;
  for (let i = 0; i < 80; i++) { const s = await f.evaluate(() => ({ dep: !!FIGHT.S.deploy, round: FIGHT.S.round })); if (!s.dep && s.round) break; if (s.dep) await f.evaluate(() => { try { fightNow(); } catch (e) {} }); await p.waitForTimeout(400); }
  /* his turn by his hand, nothing moving */
  const myTurn = async () => { for (let i = 0; i < 160; i++) { const m = await f.evaluate(() => { const u = FIGHT.current(); return !!u && crewControlled(u) && !UI.anim.length && !FIGHT.S.over; }); if (m) return true;
    if (await f.evaluate(() => !!FIGHT.S.over)) return false; await p.waitForTimeout(250); } return false; };
  const st = () => f.evaluate(() => { const u = FIGHT.current(), dr = document.getElementById('drawer'), pk = dr.dataset.peek, pv = pk ? FIGHT.byId(isNaN(+pk) ? pk : +pk) : null;
    return { id: u && u.id, who: u && u.name, side: u && u.side, round: FIGHT.S.round, idx: FIGHT.S.idx, waited: !!(u && u.waited), say: document.getElementById('say').textContent,
      endRound: UI.endRound == null ? null : UI.endRound, over: !!FIGHT.S.over, sheet: !!dr.style.display && dr.style.display !== 'none', peek: pv ? { id: pv.id, name: pv.name, side: pv.side, fighter: !!FIGHT.fighter(pv) } : null,
      sheetName: (dr.querySelector('.sh-name') || {}).textContent || '', cam: [Math.round(UI.cx), Math.round(UI.cy)], tabs: UI.tabs | 0,
      his: FIGHT.S.units.filter(v => v.side === 'you' && FIGHT.onField(v) && FIGHT.fighter(v)).length,
      roundBtn: (function () { const b = document.getElementById('bround'); return b ? { off: b.disabled, arm: b.classList.contains('arm') } : null; })() }; });
  const shellFocus = () => p.evaluate(() => { try { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); } catch (e) {} window.focus(); return document.activeElement ? document.activeElement.tagName : null; });
  if (!(await myTurn())) { W.noTurn = true; done(); await d.close(); return; }
  await p.waitForTimeout(700);
  W.start = await st(); log('start', JSON.stringify(W.start));
  if (WAY !== 'phone') {
    /* SPACE: wait */
    W.focus = await shellFocus();
    const s0 = await st(); await p.keyboard.press('Space'); await p.waitForTimeout(500); const s1 = await st();
    W.space = { before: s0, after: s1, waited: s1.id !== s0.id || s1.waited };
    log('space', JSON.stringify({ from: s0.who, to: s1.who, waited: W.space.waited }));
    await myTurn(); await p.waitForTimeout(400);
    /* TAB, TAB, SHIFT+TAB, ESC */
    await shellFocus();
    const t0 = await st(); await p.keyboard.press('Tab'); await p.waitForTimeout(350); const t1 = await st();
    await p.keyboard.press('Tab'); await p.waitForTimeout(350); const t2 = await st();
    await p.keyboard.press('Shift+Tab'); await p.waitForTimeout(350); const t3 = await st();
    await p.screenshot({ path: path.join(OUT, 'shots', 'laptop_tab.png') });
    await p.keyboard.press('Escape'); await p.waitForTimeout(300); const t4 = await st();
    W.tab = { before: t0, tab1: t1, tab2: t2, back: t3, esc: t4, focusAfter: await p.evaluate(() => document.activeElement ? document.activeElement.tagName : null) };
    log('tab', JSON.stringify({ t1: t1.peek, t2: t2.peek, back: t3.peek, sheetAfterEsc: t4.sheet, cam: [t0.cam, t1.cam, t2.cam] }));
    /* R once (asks), R again (ends the round) */
    await myTurn(); await p.waitForTimeout(300); await shellFocus();
    const r0 = await st(); await p.keyboard.press('r'); await p.waitForTimeout(400); const r1 = await st();
    await p.keyboard.press('r'); await p.waitForTimeout(300); const r2 = await st();
    let r3 = r2; for (let i = 0; i < 160; i++) { r3 = await st(); if (r3.round > r0.round || r3.over) break; await p.waitForTimeout(250); }
    W.round = { before: r0, once: r1, twice: r2, later: r3 };
    log('R', JSON.stringify({ asked: r1.say, roundOnce: r1.round, endRound: r2.endRound, round: [r0.round, r3.round] }));
    /* ENTER: end this man's turn */
    await myTurn(); await p.waitForTimeout(300); await shellFocus();
    const e0 = await st(); await p.keyboard.press('Enter'); await p.waitForTimeout(500); const e1 = await st();
    W.enter = { before: e0, after: e1, ended: e1.id !== e0.id || e1.round !== e0.round };
    log('enter', JSON.stringify({ from: e0.who, to: e1.who }));
  } else {
    /* the phone's fight presses: each drawn on top where it is, its box and reach */
    const phoneRead = () => p.evaluate(() => { const ph = document.getElementById('bohphone'); if (!ph) return null;
      const one = (sel) => { const b = ph.querySelector(sel); if (!b) return null; const r = b.getBoundingClientRect(), st = getComputedStyle(b); const h = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
        return { x: +(r.x + r.width / 2).toFixed(1), y: +(r.y + r.height / 2).toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1), shown: r.width > 0 && st.display !== 'none' && st.visibility !== 'hidden', top: !!h && b.contains(h),
          off: !!b.disabled, on: b.classList.contains('on'), note: ((b.querySelector('i') || {}).textContent || ''), label: b.getAttribute('aria-label') || '', text: (b.textContent || '').trim() }; };
      return { go: one('.fight .fgo'), wait: one('.fight .fc[data-c=wait]'), round: one('.fight .fc[data-c=round]'), flee: one('.fight .fc[data-c=flee]'), auto: one('.fight .fc[data-c=auto]'), speed: one('.fight .fc[data-c=speed]'),
        cmds: [...ph.querySelectorAll('.fight [data-c]')].filter(b => { const r = b.getBoundingClientRect(), h = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return r.width > 0 && h && b.contains(h); }).map(b => b.dataset.c),
        phone: (function () { const r = ph.getBoundingClientRect(); return [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)]; })() }; });
    const tap = async (k) => { const R = await phoneRead(); const b = R && R[k]; if (!b || !b.shown || !b.top) return false; await p.touchscreen.tap(b.x, b.y); return true; };
    /* the phone's fight face up and COMBAT TIME's strike gone (the F527 gate's wait), so a finger lands on the phone's own buttons */
    for (let i = 0; i < 80; i++) { if (await p.evaluate(() => !!document.querySelector('#bohphone.on .fight.on') && !document.querySelector('#bohphone .cmb.on')).catch(() => false)) break; await p.waitForTimeout(250); }
    await myTurn(); await p.waitForTimeout(600);
    W.phone0 = await phoneRead();
    /* HIS FACE ON THE CARD (FIGHT SCREEN 7: drawn before his strip arrived it stayed an empty frame all fight): the share of the card's
       face that is lit, on the fight's own card and on the phone's copy */
    const litOf = (c) => { const g = c.getContext('2d'), px = g.getImageData(0, 0, c.width, c.height).data; let n = 0, lit = 0; for (let i = 0; i < px.length; i += 4) { n++; if (px[i] + px[i + 1] + px[i + 2] > 120) lit++; } return +(lit / n).toFixed(3); };
    for (let i = 0; i < 40; i++) { if (await f.evaluate(() => !!faceCell(FIGHT.byId(UI.cardId)).img)) break; await p.waitForTimeout(250); }   /* his face strip has arrived (a slow box: seconds) */
    /* THE LATE STRIP, made to happen every time: the face strips taken away, the card painted without them, then the strips arrive again */
    await f.evaluate(() => { UI.__faces = {}; Object.keys(UI.imgs).filter(k => /fight_rig\/faces/.test(k)).forEach(k => { UI.__faces[k] = UI.imgs[k]; delete UI.imgs[k]; }); UI.faceKey = null; });
    await p.waitForTimeout(700);
    W.faceEmpty = await f.evaluate('(' + litOf.toString() + ')(document.getElementById("face"))');
    await f.evaluate(() => { Object.assign(UI.imgs, UI.__faces); UI.__faces = null; });
    await p.waitForTimeout(900);
    W.face = { fight: await f.evaluate('(' + litOf.toString() + ')(document.getElementById("face"))'), phone: await p.evaluate('(function(){ var c = document.querySelector("#bohphone .fh .fme canvas"); return c ? (' + litOf.toString() + ')(c) : null; })()'),
      who: await f.evaluate(() => { const v = FIGHT.byId(UI.cardId); return v ? v.name : null; }), drawn: await f.evaluate(() => UI.faceN | 0) }; log('phone', JSON.stringify(W.phone0 && { cmds: W.phone0.cmds, round: W.phone0.round, wait: W.phone0.wait, go: W.phone0.go && W.phone0.go.text }));
    await p.screenshot({ path: path.join(OUT, 'shots', 'phone_turn.png') });
    /* END ROUND: once asks, twice ends */
    const r0 = await st(), c0 = await f.evaluate(() => window.__PHONE_CMD | 0); const tapped1 = await tap('round'); await p.waitForTimeout(450); const r1 = await st(); const ph1 = await phoneRead();
    r1.pressed = (await f.evaluate(() => [window.__PHONE_CMD | 0, window.__PHONE_CMD_LAST || null]));
    r1.pressedNew = r1.pressed[0] - c0;
    await p.screenshot({ path: path.join(OUT, 'shots', 'phone_end_round_asks.png') });
    const tapped2 = await tap('round'); await p.waitForTimeout(300); const r2 = await st();
    let r3 = r2; for (let i = 0; i < 160; i++) { r3 = await st(); if (r3.round > r0.round || r3.over) break; await p.waitForTimeout(250); }
    W.round = { tapped1, tapped2, before: r0, once: r1, phoneOnce: ph1 && ph1.round, twice: r2, later: r3 };
    log('END ROUND', JSON.stringify({ tapped1, asked: r1.say, lit: ph1 && ph1.round && ph1.round.on, note: ph1 && ph1.round && ph1.round.note, endRound: r2.endRound, round: [r0.round, r3.round] }));
    /* WAIT */
    await myTurn(); await p.waitForTimeout(500);
    const w0 = await st(); const tw = await tap('wait'); await p.waitForTimeout(500); const w1 = await st();
    W.wait = { tapped: tw, before: w0, after: w1, waited: w1.id !== w0.id || w1.waited };
    log('WAIT', JSON.stringify({ tw, from: w0.who, to: w1.who }));
    /* END TURN (the big button, nothing picked) */
    await myTurn(); await p.waitForTimeout(500);
    const g0 = await st(), goTxt = ((await phoneRead()) || {}).go; const tg = await tap('go'); await p.waitForTimeout(500); const g1 = await st();
    W.endTurn = { tapped: tg, label: goTxt && goTxt.text, before: g0, after: g1, ended: g1.id !== g0.id || g1.round !== g0.round };
    log('END TURN', JSON.stringify({ tg, label: goTxt && goTxt.text, from: g0.who, to: g1.who }));
  }
  done(); log('errors', errs.length, errs.slice(0, 2).join(' | '));
  await d.close();
})().catch(e => { console.error('FAILED', e && e.stack || e); process.exit(1); });
