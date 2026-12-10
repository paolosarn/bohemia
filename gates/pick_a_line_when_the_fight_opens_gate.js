#!/usr/bin/env node
/* PICK A LINE WHEN THE FIGHT OPENS (FORMATIONS TWO 12/10, VAMILY rule 600, ask rows 1042 to 1044; Paolo 12/9: 'one thing I hate
   about Battle Brothers is that you can't have a template of your formations, or different formations, or the amount of people that
   are out... I think it should be at the very beginning, you can choose a template... if I just want to send out 3 people and it take
   less time, then that's what I want to do, because sometimes with these encounters I still want to get experience').
   The research and the design: records/BOHEMIA_FORMATIONS_ONE_PICK_A_LINE_WHEN_THE_FIGHT_OPENS_12_10_26.md (s1 to s4; s5 is this build).
   The one module: engine/bohemia_formations.js. The fight: slices/BOHEMIA_FIGHT.html __PICK_A_LINE__ (squadOf, lineUse, lineNew,
   toCamp, fromCamp; the strip linesHud). Played on the rebuilt fight at his phone's size (390x844 at 3x) with a REAL finger:
     A. the module alone (node): EVERYONE is never a saved line and never deleted, six lines at most, a name is cleaned, who goes is
        the main man first and the line's men up to the cap, a picked line that is deleted picks EVERYONE;
     1. a fourteen-man company with nothing saved opens on EVERYONE (gold), twelve stand, the two past the cap are faces on CAMP;
     2. + NEW stands him alone (thirteen at camp), the card is picked; THE ENEMY DOES NOT CHANGE (the same men of the same kinds);
     3. two faces tapped on CAMP come in (three stand); a man dragged off the board onto CAMP goes back; the main man dragged there
        stays; every move is kept in the card;
     4. the cap: the thirteenth man brought in is refused, said;
     5. the name: tapped, typed, kept;
     6. the next fight opens on the last line used, with only its men (the open says so); EVERYONE and back is one tap each;
     7. EXPERIENCE goes only to the men who fought, Battle Brothers' way: three men earn four times a man's share of twelve, a man at
        camp earns nothing; a whole fight played on AUTO hands back only its three in crew and the rest as waiting it out;
     8. AUTO opens on the picked line with no strip; the X tapped twice deletes the card and EVERYONE stands again;
     9. the strip sits over the bar and under nothing: no box of the strip on the bar, the speech slip over it, no dev text on it.
   Pictures (--shoot): records/target/formations_two/FORMATIONS_PICK_A_LINE_PHONE_12_10.jpg (the phone: EVERYONE, then THE THREE picked) and
   records/target/formations_two/FORMATIONS_PICK_A_LINE_LAPTOP_12_10.jpg (a cheap laptop's).
   Run: node gates/pick_a_line_when_the_fight_opens_gate.js [--shoot] */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const F = require(path.join(ROOT, 'engine/bohemia_formations.js'));
let pass = 0, fail = 0;
const leg = (ok, what, why) => { if (ok) pass++; else fail++; console.log((ok ? '  ok   ' : '  FAIL ') + what + (why !== undefined ? '  [' + why + ']' : '')); };
const SHOOT = process.argv.includes('--shoot');

/* ---------------- A. the module alone ---------------- */
(function moduleLegs() {
  const mem = {}, store = { getItem: k => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = String(v); } };
  let st = F.read(store);
  leg(st.pick === F.EVERYONE && st.lines.length === 0, 'A1 nothing saved: EVERYONE is picked and no line is kept');
  const a = F.make(st, [{ name: 'YOU', line: 0, off: 0 }, { name: 'RAUL', line: 1, off: 2 }]);
  leg(a && st.pick === a.id && a.name === 'LINE 1', 'A2 + NEW makes LINE 1 and picks it (the last used is the default)', a && a.name);
  for (let i = 0; i < 9; i++) F.make(st, []);
  leg(st.lines.length === F.MAX && F.MAX === 6 && F.make(st, []) === null, 'A3 six saved lines at most (Legends\' six), plus EVERYONE', st.lines.length);
  leg(F.rename(st, a.id, '  the three\u0007 killers and more\n ') && F.byId(st, a.id).name === 'THE THREE KILL' && !F.rename(st, a.id, '   '), 'A4 a name is cleaned: capitals, no marks, fourteen letters, never empty', F.byId(st, a.id).name);
  leg(F.remove(st, 'everyone') === false && F.remove(st, st.pick) === true && st.pick === F.EVERYONE, 'A5 EVERYONE can never be deleted; the picked line deleted picks EVERYONE');
  F.write(st, store); st = F.read(store);
  leg(st.lines.length === 5 && F.byId(st, a.id) && F.byId(st, a.id).placed.length === 2, 'A6 the lines come back from the store as they were written', st.lines.length);
  const roster = ['RAUL', 'YOU', 'ANA', 'DEKE', 'IVY'].map(n => ({ name: n, main: n === 'YOU' }));
  const s3 = F.stand(roster, { placed: [{ name: 'IVY' }, { name: 'GONE' }, { name: 'ANA' }, { name: 'RAUL' }] }, 3);
  leg(JSON.stringify(s3.stand) === JSON.stringify([1, 4, 2]) && JSON.stringify(s3.camp) === JSON.stringify([0, 3]), 'A7 who goes: the main man first, then the line\'s men in its order to the cap; a man not in the company skipped', JSON.stringify(s3));
  leg(F.stand(roster, null, 12) === null, 'A8 EVERYONE (no line) leaves the company\'s own line to the fight');
})();

async function main() {
  const { open } = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const names = ['YOU', 'RAUL', 'MARISOL', 'DEKE', 'TOMMY', 'ANA', 'BIG LOU', 'CHUY', 'REN', 'PEPE', 'NINA', 'OTIS', 'SAL', 'IVY'];
  const company = names.map((n, i) => ({ name: n, level: 1 + (i % 4), main: i === 0 }));
  const OPTS = { seed: 22, speed: 6, kind: 'suburb', night: false, company: company };
  const ARM = 'window.FIGHT_OPTS=' + JSON.stringify(OPTS) + ';';
  const d = await open({ file: 'BOHEMIA_FIGHT.html', bare: true, arm: ARM, profile: 'phone_portrait' });
  const p = d.page, perr = [];
  p.on('pageerror', e => perr.push(String(e.message || e)));
  const ev = (f, a) => p.evaluate(f, a);
  const until = async (fn, ms, arg) => { const t = Date.now(); while (Date.now() - t < ms) { if (await p.evaluate(fn, arg).catch(() => false)) return true; await p.waitForTimeout(80); } return false; };
  const ready = () => until(() => typeof FIGHT_UI !== 'undefined' && !!FIGHT_UI.board && FIGHT.S.deploy && performance.now() > FIGHT_UI.openUntil, 40000);
  const restart = (o) => ev(o => { FIGHT_UI.auto = false; window.FIGHT_OPTS = o; return start(); }, o);
  const state = () => ev(() => { const S = FIGHT.S, el = document.getElementById('lines');
    return { line: S.lineId, name: S.lineName, stand: FIGHT.standingMen().map(u => u.name), camp: S.camp.map(u => u.name), them: S.units.filter(u => u.side === 'them').map(u => u.kind + ':' + u.hp + ':' + (u.weapon && u.weapon.name)).join(' '),
      shown: !!el && !el.hidden, cards: [].slice.call(document.querySelectorAll('#lncards .lnc')).map(c => ({ id: c.dataset.line, on: c.classList.contains('on'), text: c.textContent.trim() })),
      faces: document.querySelectorAll('#lnfaces canvas').length, say: document.getElementById('say').textContent,
      store: BohemiaFormations.read(), order: S.order.filter(id => FIGHT.byId(id).side === 'you').length }; });
  /* the thumb swipes the strip until the thing is in sight, then presses its middle */
  const center = (sel) => ev(sel => { const e = document.querySelector(sel); if (!e) return null; try { e.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } catch (_e) {} const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }, sel);
  const tap = async (sel) => { const c = await center(sel); if (!c) return false; await p.mouse.click(c.x, c.y); await p.waitForTimeout(250); return true; };
  /* a man's body on the glass, where his own finger-down (manAt) finds him */
  const body = (name) => ev(n => { const v = FIGHT.S.units.filter(u => u.name === n && u.side === 'you')[0]; if (!v) return null;
    const X = sx((v.x + .5 + stagger(v.y)) * FIGHT_UI.tw), Yf = sy((v.y + .9) * FIGHT_UI.th), Y = Yf - manH() * .35; const m = manAt(X, Y);
    return { x: X, y: Y, hit: !!m && m.name === n }; }, name);
  const drag = async (a, b) => { await p.mouse.move(a.x, a.y); await p.mouse.down(); await p.waitForTimeout(60);
    for (let i = 1; i <= 8; i++) { await p.mouse.move(a.x + (b.x - a.x) * i / 8, a.y + (b.y - a.y) * i / 8); await p.waitForTimeout(40); }
    await p.mouse.up(); await p.waitForTimeout(300); };
  try {
    leg(await ready(), 'the fight loads and waits for his line');
    await ev(() => { try { localStorage.removeItem(BohemiaFormations.KEY); localStorage.removeItem(FIGHT.FORMATION_KEY); } catch (_e) {} });
    await restart(Object.assign({}, OPTS, { formation: null }));
    leg(await ready(), 'a clean start, nothing saved');
    await p.waitForTimeout(600);
    /* ---- 1 ---- */
    const s1 = await state();
    leg(s1.shown && s1.line === 'everyone' && s1.cards[0] && s1.cards[0].id === 'everyone' && s1.cards[0].on && s1.stand.length === 12 && s1.camp.length === 2 && s1.faces === 2,
      '1 *** THE STRIP AT THE OPEN *** EVERYONE first and picked (gold), twelve stand, the two past the cap are faces on CAMP', s1.stand.length + ' stand, ' + s1.faces + ' faces, cards ' + s1.cards.map(c => c.id + (c.on ? '*' : '')).join(','));
    const picsOk = await ev(() => [].slice.call(document.querySelectorAll('#lncards .lnc canvas')).every(c => { const g = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let lit = 0; for (let i = 0; i < g.length; i += 4) if (g[i] + g[i + 1] + g[i + 2] > 180) lit++; return lit > 20; }));
    leg(picsOk, '1 every card is a picture of its line with the men\'s faces in it (lit pixels in every card\'s picture)');
    if (SHOOT) { fs.mkdirSync(TMP, { recursive: true }); await p.waitForTimeout(2500); await p.screenshot({ path: path.join(TMP, '_fm_a.png') }); }
    const them0 = s1.them;
    /* ---- 2 ---- */
    await tap('#lncards .lnc.add');
    const s2 = await state();
    const made = s2.store.lines[0];
    leg(made && s2.line === made.id && s2.stand.length === 1 && s2.stand[0] === 'YOU' && s2.camp.length === 13 && s2.cards.some(c => c.id === made.id && c.on),
      '2 *** + NEW STANDS HIM ALONE *** the new card is picked, thirteen at camp', s2.stand.join(',') + ' / ' + s2.camp.length + ' at camp');
    leg(s2.them === them0 && s2.them.length > 0, '2 *** THE ENEMY DOES NOT CHANGE *** the same men of the same kinds stand against one man as against twelve', them0.split(' ').length + ' of theirs');
    /* ---- 3 ---- */
    await tap('#lnfaces canvas[title="RAUL"]'); await tap('#lnfaces canvas[title="IVY"]'); await tap('#lnfaces canvas[title="ANA"]');
    const s3 = await state();
    const kept3 = (s3.store.lines.filter(l => l.id === made.id)[0] || { placed: [] }).placed.map(m => m.name).sort().join(',');
    leg(s3.stand.length === 4 && ['RAUL', 'IVY', 'ANA'].every(n => s3.stand.indexOf(n) >= 0) && kept3 === 'ANA,IVY,RAUL,YOU' && s3.order === 4,
      '3 *** A TAP ON A FACE AT CAMP BRINGS HIM IN *** (three taps: four stand, the card keeps them, round one\'s order holds four of his)', s3.stand.join(',') + ' | kept ' + kept3);
    const ana = await body('ANA'), campBox = await center('#lncamp');
    await drag(ana, campBox);
    const s3b = await state();
    leg(ana.hit && s3b.stand.length === 3 && s3b.camp.indexOf('ANA') >= 0 && (s3b.store.lines.filter(l => l.id === made.id)[0] || { placed: [] }).placed.every(m => m.name !== 'ANA'),
      '3 *** A MAN DRAGGED ONTO CAMP GOES BACK *** (a real drag off the board; the card forgets him)', (ana.hit ? 'picked up; ' : 'NOT picked up; ') + s3b.stand.join(','));
    const you = await body('YOU');
    await drag(you, campBox);
    const s3c = await state();
    leg(s3c.stand.indexOf('YOU') >= 0 && s3c.stand.length === 3 && /always go/i.test(s3c.say), '3 the main man dragged onto CAMP stays: "' + s3c.say + '"');
    /* ---- 4 ---- */
    await ev(() => { FIGHT.S.camp.slice().forEach(u => { if (FIGHT.standingMen().length < FIGHT.S.capN) FIGHT.fromCamp(u); }); hud(); });
    const full = await state();
    await tap('#lnfaces canvas');
    const s4 = await state();
    leg(full.stand.length === 12 && s4.stand.length === 12 && /12 is the most that fight/.test(s4.say), '4 *** THE CAP STANDS *** the thirteenth man brought in is refused, said', s4.say);
    /* back to the three for the rest */
    await ev(names => { FIGHT.standingMen().forEach(u => { if (names.indexOf(u.name) < 0) FIGHT.toCamp(u); }); hud(); }, ['YOU', 'RAUL', 'IVY']);
    /* ---- 5 ---- */
    await tap('#lncards .lnc.on .nm b');
    const hasInput = await ev(() => !!document.querySelector('#lncards .lnc.on input'));
    await p.keyboard.press('Control+A'); await p.keyboard.type('the three'); await p.keyboard.press('Enter'); await p.waitForTimeout(250);
    const s5 = await state();
    leg(hasInput && s5.name === 'THE THREE' && s5.store.lines[0].name === 'THE THREE' && s5.cards.some(c => c.on && /THE THREE\s*3\b/.test(c.text)),
      '5 *** THE NAME *** tapped, typed, kept on the card and in the store', s5.cards.filter(c => c.on).map(c => c.text).join(''));
    /* ---- 6 ---- */
    await restart(OPTS);
    leg(await ready(), 'the next fight loads');
    await p.waitForTimeout(500);
    const s6 = await state();
    leg(s6.line === made.id && s6.stand.slice().sort().join(',') === 'IVY,RAUL,YOU' && s6.camp.length === 11 && /THE THREE: 3 go/.test(s6.say) && s6.them === them0,
      '6 *** THE LAST LINE USED IS THE ONE THAT OPENS *** only its three stand, the open says so, the same enemy', s6.say);
    if (SHOOT) { await p.waitForTimeout(2500); await p.screenshot({ path: path.join(TMP, '_fm_b.png') }); }
    await tap('#lncards .lnc[data-line="everyone"]');
    const s6b = await state();
    await tap('#lncards .lnc[data-line="' + made.id + '"]');
    const s6c = await state();
    leg(s6b.line === 'everyone' && s6b.stand.length === 12 && s6c.line === made.id && s6c.stand.length === 3 && s6c.store.pick === made.id,
      '6 EVERYONE is one tap (twelve stand), and back to THE THREE one tap (three)', s6b.stand.length + ' then ' + s6c.stand.length);
    /* ---- 7 ---- */
    const xp = await ev(() => { const S = FIGHT.S, foe = S.units.filter(u => u.side === 'them')[0], killer = FIGHT.standingMen().filter(u => !u.main)[0];
      const run = function () { S.squad.forEach(u => { u.xpGained = 0; }); FIGHT._t.experience(foe, killer); const r = {}; S.squad.forEach(u => { r[u.name] = u.xpGained; }); S.squad.forEach(u => { u.xpGained = 0; }); return r; };
      const three = run(); FIGHT.lineUse('everyone'); const twelve = run(); FIGHT.lineUse(BohemiaFormations.read().lines[0].id);
      return { three: three, twelve: twelve, killer: killer.name }; });
    const share3 = xp.three.YOU, share12 = xp.twelve.YOU, ratio = share3 / share12;
    leg(share3 > 0 && Math.abs(ratio - 4) < 0.05 && xp.three.MARISOL === 0 && xp.three.SAL === 0 && xp.twelve.SAL === 0,
      '7 *** EXPERIENCE ONLY TO THE MEN WHO FOUGHT *** a man of three earns ' + ratio.toFixed(2) + 'x a man of twelve; at camp nothing', 'YOU ' + Math.round(share3) + ' of three, ' + Math.round(share12) + ' of twelve; MARISOL at camp ' + xp.three.MARISOL);
    await ev(() => { FIGHT_UI.auto = true; });
    await tap('#bend');
    await until(() => FIGHT.S.over, 150000);
    const home = await ev(() => { const m = homeMessage(FIGHT.S.result); return { crew: m.crew.map(c => c.name + ':' + c.xpGained), reserve: m.reserve, result: FIGHT.S.result }; });
    leg(home.crew.length === 3 && home.crew.every(c => /^(YOU|RAUL|IVY):/.test(c)) && home.reserve.length === 11 && home.reserve.indexOf('MARISOL') >= 0,
      '7 *** THE FIGHT HANDS BACK ONLY ITS THREE *** the eleven at camp wait it out, as they were', home.result + '; crew ' + home.crew.join(' ') + '; at camp ' + home.reserve.length);
    /* ---- 8 ---- */
    await ev(o => { FIGHT_UI.auto = true; window.FIGHT_OPTS = Object.assign({}, o, { auto: true }); return start(); }, OPTS);
    await until(() => typeof FIGHT_UI !== 'undefined' && !!FIGHT_UI.board && FIGHT.S.round >= 1, 40000);
    const s8 = await state();
    leg(!s8.shown && s8.line === made.id && s8.stand.length === 3, '8 *** AUTO TAKES THE LAST LINE *** no lineup, no strip, its three stand', s8.stand.join(','));
    await restart(OPTS); await ready(); await p.waitForTimeout(300);
    await tap('#lncards .lnc.on .x');
    const armed = await state();
    await tap('#lncards .lnc.on .x');
    const s8b = await state();
    leg(armed.line === made.id && armed.cards.some(c => c.on && /DELETE\?/.test(c.text)) && s8b.line === 'everyone' && s8b.store.lines.length === 0 && s8b.stand.length === 12,
      '8 *** THE X TAPPED TWICE DELETES IT *** (once arms it, twice it is gone; EVERYONE stands)', s8b.say);
    /* ---- 9 ---- */
    await tap('#lncards .lnc.add');
    const lay = await ev(() => { const r = id => document.getElementById(id).getBoundingClientRect(), L = r('lines'), B = r('bot'), Y = r('say');
      const text = document.getElementById('lines').textContent;
      return { gap: B.top - L.bottom, sayAbove: Y.bottom <= L.top + 1, inside: L.left >= 0 && L.right <= innerWidth, text: text,
        small: [].slice.call(document.querySelectorAll('#lncards .lnc, #lnfaces canvas')).filter(e => { const b = e.getBoundingClientRect(); return b.height < 36 || b.width < 36; }).length }; });
    leg(lay.gap >= 0 && lay.sayAbove && lay.inside && lay.small === 0, '9 the strip sits over the bar (gap ' + Math.round(lay.gap) + ' px), the speech slip over the strip, every card and face a thumb\'s size');
    leg(!/\brule\b|draft|seed|\bid\b|undefined|null|NaN|\{|\}/i.test(lay.text), '9 no dev text on the strip (rule 569): names, faces and counts only', lay.text.replace(/\s+/g, ' ').slice(0, 80));
    leg(perr.length === 0, 'nothing threw on the page', perr.slice(0, 2).join(' | '));
    if (SHOOT) await shots(p, ev, d, open, ARM, OPTS);
  } catch (e) { leg(false, 'the run finished', String(e && e.stack || e).slice(0, 300)); }
  await d.close();
  console.log('\nPICK A LINE WHEN THE FIGHT OPENS: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
}

/* the picture for the VOTE tab (written only with --shoot, tools/bohemia_proof_shot.js): the phone at the open (EVERYONE) beside the phone
   with THE THREE picked; and a cheap laptop's */
const os = require('os');
const TMP = path.join(os.tmpdir(), 'bohemia_proof_shots');
async function shots(p, ev, d, open, ARM, OPTS) {
  const { proofShot } = require(path.join(ROOT, 'tools', 'bohemia_proof_shot.js'));
  const a = path.join(TMP, '_fm_a.png'), b = path.join(TMP, '_fm_b.png'), out = proofShot(path.join(ROOT, 'records/target/formations_two/FORMATIONS_PICK_A_LINE_PHONE_12_10.jpg'));
  if (fs.existsSync(a) && fs.existsSync(b)) {
    const q = await p.context().newPage();
    const img = f => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
    await q.setViewportSize({ width: 390 * 2 + 12, height: 844 });
    await q.setContent('<meta name="viewport" content="width=device-width,initial-scale=1"><body style="margin:0;background:#0f1013;display:flex;gap:12px"><img style="width:390px;height:844px" src="' + img(a) + '"><img style="width:390px;height:844px" src="' + img(b) + '"></body>');
    await q.waitForTimeout(300);
    await q.screenshot({ path: out, type: 'jpeg', quality: 80, scale: 'css' });
    await q.close();
    console.log('  shot ' + path.relative(ROOT, out));
  }
  [a, b].forEach(f => { try { fs.unlinkSync(f); } catch (_e) {} });
  const L = await open({ file: 'BOHEMIA_FIGHT.html', bare: true, arm: ARM, profile: 'laptop' });
  try {
    const t = Date.now(); while (Date.now() - t < 40000) { if (await L.page.evaluate(() => typeof FIGHT_UI !== 'undefined' && !!FIGHT_UI.board && FIGHT.S.deploy && performance.now() > FIGHT_UI.openUntil).catch(() => false)) break; await L.page.waitForTimeout(100); }
    await L.page.evaluate(() => { const F = BohemiaFormations, st = F.read(); if (!st.lines.length) { F.make(st, [{ name: 'YOU', line: 0, off: 0 }, { name: 'RAUL', line: 0, off: -1 }, { name: 'IVY', line: 1, off: 0 }], 'THE THREE'); F.write(st); } FIGHT.lineUse(F.read().lines[0].id); hud(); });
    await L.page.waitForTimeout(1500);
    const lp = proofShot(path.join(ROOT, 'records/target/formations_two/FORMATIONS_PICK_A_LINE_LAPTOP_12_10.jpg'));
    await L.page.screenshot({ path: lp, type: 'jpeg', quality: 78 });
    console.log('  shot ' + path.relative(ROOT, lp));
  } catch (e) { console.log('  laptop shot failed: ' + String(e.message || e).slice(0, 120)); }
  await L.close();
}

main().catch(e => { console.error(e); process.exit(1); });
