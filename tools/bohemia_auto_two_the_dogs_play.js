#!/usr/bin/env node
/* AUTO TWO (VAMILY rule 657(d), ask row 1204): ON AUTO THE DOGS WAIT, seen on the live demo from his late save (the coordinator's: day 52,
   44,000 batteries, his company at level 9), the guard dog on four of his hires' belts (their cards, the hand-over's own door), a road
   fight off the town, FIGHT, then AUTO by a real tap on its half. The hires carry plain kit on their cards (a weapon, padded leather,
   a mail coif): the late save hands them none and they would fight with their fists. Pictures: the line-up, AUTO running with every dog still on its belt
   while men of theirs are free, the moment a dog goes (every man of theirs beside a man of his), and the end. Each AUTO turn is read
   off the fight: who of theirs is free, his men against theirs, and every LET GO with the board as it stood.
   node tools/bohemia_auto_two_the_dogs_play.js <profile> <outdir> [json] [--few N]
     profile  phone_portrait | phone_landscape | widescreen (standing screen law 17)
     --few N  STAGED, said so in every record that uses it: the same fight with only the N weakest of theirs kept (the rest taken off at
              the line-up), so his side can hold them and the held moment comes; his late road fight is a loss on AUTO (eleven
              brigands at day 92), where the dogs never go by AUTO and only break loose under a fallen man */
'use strict';
const path = require('path'), fs = require('fs');
const drive = require(path.join(__dirname, 'bohemia_drive_the_demo.js'));
const PROFILE = process.argv[2] || 'phone_portrait', OUT = process.argv[3] || '.', JOUT = process.argv[4] && !/^--/.test(process.argv[4]) ? process.argv[4] : null;
const fi = process.argv.indexOf('--few'), FEW = fi > 0 ? Number(process.argv[fi + 1]) : 0;
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',8],['THE MONK','monk',8],['THE SQUIRE','squire',8]];
const DOGS = ['THE ROAD KNIGHT', 'OLD SARGE', 'THE HUNTER', 'THE BUTCHER'];
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const R = { profile: PROFILE, shots: [], letGo: [], turns: 0, earlyTurns: 0 }, errs = [];
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const d = await drive.open({ profile: PROFILE, fog: false, engage: false, arm });
  const page = d.page, fr = d.fr, touch = PROFILE !== 'widescreen';
  page.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  let P0 = ''; const shot = async n => { const f = path.join(OUT, PROFILE + '_' + P0 + n + '.png'); await page.screenshot({ path: f }); R.shots.push(path.basename(f)); };
  const tap = async (x, y) => { if (touch) await page.touchscreen.tap(x, y); else await page.mouse.click(x, y); };
  const rectOf = sel => page.evaluate(s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); const cs = getComputedStyle(e);
    return r.width && cs.display !== 'none' && cs.visibility !== 'hidden' ? { cx: r.x + r.width / 2, cy: r.y + r.height / 2, text: (e.textContent || '').trim() } : null; }, sel);
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 180000 });
    await fr.evaluate(([H, D]) => {
      /* plain kit on each hire's card (the late save hands them none: they would fight with fists, AUTO ONE's probe did the same) */
      const KIT = ['military_cleaver', 'boar_spear', 'handaxe', 'morning_star', 'falchion', 'military_pick', 'scramasax', 'hatchet', 'boar_spear', 'longsword'];
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map((h, i) => ({ name: h[0], background: h[1], level: h[2],
        gear: Object.assign({ main: KIT[i % KIT.length], body: 'padded_leather', head: 'mail_coif' }, D.indexOf(h[0]) >= 0 ? { belt: 'guard_dog' } : {}) }))));
      try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
      DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
      loopSettleBats(44000, 'late save');
    }, [HIRES, DOGS]);
    await sleep(2500);
    const ff = await drive.roadFightOffTheTown(d, null, 90000);
    if (!ff) throw new Error('no road fight handed over');
    await sleep(3500);
    R.belts = await ff.evaluate(() => FIGHT.S.units.filter(v => v.side === 'you' && v.belt).map(v => v.name));
    R.men = await ff.evaluate(() => FIGHT.S.units.filter(v => v.side === 'you').map(v => [v.id, v.name, v.weapon && v.weapon.id, v.hp, v.armB, v.armH, v.level, v.mskill, !!v.belt, v.x, v.y].join(':')));
    R.them = await ff.evaluate(() => FIGHT.S.units.filter(v => v.side === 'them').map(v => [v.kind, v.weapon && v.weapon.id, v.hp, v.armB, v.armH, v.mskill, v.x, v.y].join(':')));
    if (FEW) R.staged = await ff.evaluate(n => { const th = FIGHT.S.units.filter(v => v.side === 'them').sort((a, b) => (a.hp + a.armB + a.armH) - (b.hp + b.armB + b.armH));
      th.slice(n).forEach(v => { v.fled = true; v.x = -20; v.y = -20; }); return 'kept the ' + Math.min(n, th.length) + ' weakest of ' + th.length + ' of theirs: ' + th.slice(0, n).map(v => v.kind).join(', '); }, FEW);
    P0 = FEW ? 'few' + FEW + '_' : '';
    /* the line-up */
    for (let i = 0; i < 80; i++) { const g = await rectOf('#bohphone .fight .fgo'); if (g && /FIGHT/.test(g.text)) break; await sleep(250); }
    await shot('1_lineup');
    { const g = await rectOf('#bohphone .fight .fgo'); if (g) await tap(g.cx, g.cy); }
    let mine = false; for (let i = 0; i < 160 && !mine; i++) { mine = await ff.evaluate(() => { const u = FIGHT.current(); return !FIGHT.S.deploy && !!u && !FIGHT_UI.anim.length; }).catch(() => false); if (!mine) await sleep(250); }
    /* AUTO by its half */
    { const a = await rectOf('#bohphone .fight .fau'); if (a) await tap(a.cx, a.cy); R.autoTapped = !!a; }
    await sleep(800);
    /* watch: each turn as it opens, and each LET GO with the board as it stood */
    await ff.evaluate(() => {
      const S = FIGHT.S, cheb = (a, b) => Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y)), up = v => FIGHT.onField(v) && !v.decoy && v.morale !== 'Fleeing';
      window.__A2 = { turns: [], go: [], seen: S.log.length, last: null };
      const board = () => { const mine = S.units.filter(v => v.side === 'you' && up(v) && FIGHT.fighter(v)), theirs = S.units.filter(v => v.side === 'them' && up(v));
        return { men: mine.length, them: theirs.length, free: theirs.filter(t => !mine.some(m => cheb(m, t) === 1)).length, round: S.round }; };
      window.__A2.tick = () => { const A = window.__A2, u = FIGHT.current(), k = u ? u.id + ':' + S.round + ':' + S.idx : null;
        if (k && k !== A.last) { A.last = k; A.turns.push(Object.assign({ who: u.id, belt: !!(u.belt && !u.dogOut), auto: !!FIGHT_UI.auto }, board())); }
        S.log.slice(A.seen).forEach(e => { if (e.t === 'dog' && !e.loose) A.go.push(Object.assign({ by: e.by }, A.turns[A.turns.length - 1] || board())); if (e.t === 'dog' && e.loose) A.go.push({ by: e.by, loose: true, round: S.round }); });
        A.seen = S.log.length; };
      window.__A2.iv = setInterval(window.__A2.tick, 20);
    });
    let shotWait = false, shotGo = false, shotLoose = false; const t0 = Date.now();
    while (Date.now() - t0 < 240000) {
      const st = await ff.evaluate(() => ({ over: !!FIGHT.S.over, go: window.__A2.go.filter(g => !g.loose).length, loose: window.__A2.go.filter(g => g.loose).length, turns: window.__A2.turns.length, free: (window.__A2.turns[window.__A2.turns.length - 1] || {}).free,
        dogsOn: FIGHT.S.units.filter(v => v.dog && FIGHT.onField(v)).length, auto: FIGHT_UI.auto })).catch(() => null);
      if (!st) break;
      if (!st.auto && !st.over) { const a = await rectOf('#bohphone .fight .fau'); if (a) await tap(a.cx, a.cy); }   /* a rout's pause hands it back: AUTO again */
      if (!shotWait && st.turns > 6 && st.free > 0 && st.go === 0) { await shot('2_auto_runs_dogs_wait'); shotWait = true; }
      if (!shotGo && st.go > 0 && st.dogsOn > 0) { await sleep(900); await shot('3_a_dog_goes'); shotGo = true; }   /* AUTO's own LET GO, held */
      if (!shotLoose && st.loose > 0) { await shot('3b_a_dog_breaks_loose'); shotLoose = true; }   /* a man fell with his dog on him (Battle Brothers' rule) */
      if (st.over) break;
      await sleep(400);
    }
    await sleep(1500);
    await shot('4_end');
    const A = await ff.evaluate(() => { clearInterval(window.__A2.iv); window.__A2.tick(); return { turns: window.__A2.turns, go: window.__A2.go, result: FIGHT.S.result || null, over: !!FIGHT.S.over,
      dogs: FIGHT.S.units.filter(v => v.dog).map(v => ({ id: v.id, dead: !!(v.dead || v.down) })),
      onDog: FIGHT.S.log.filter(e => e.t === 'attack' && (FIGHT.byId(e.to) || {}).dog).length,
      onMen: FIGHT.S.log.filter(e => e.t === 'attack' && (FIGHT.byId(e.to) || {}).side === 'you' && !(FIGHT.byId(e.to) || {}).dog).length }; });
    R.turns = A.turns.length; R.letGo = A.go; R.result = A.result; R.over = A.over; R.dogs = A.dogs; R.onDog = A.onDog; R.onMen = A.onMen;
    R.earlyLetGo = A.go.filter(g => !g.loose && (g.free > 0 || g.men < g.them)).length;
    R.heldTurns = A.turns.filter(t => t.free === 0 && t.men >= t.them).length;
    /* a handler's turn that opened held with his dog on the belt, and the dog kept (AUTO's turns only: a rout's pause hands him one) */
    R.heldBeltTurns = A.turns.filter(t => t.belt && t.auto && t.free === 0 && t.men >= t.them).map(t => t.who + '@r' + t.round);
    R.keptWhenHeld = R.heldBeltTurns.filter(k => !A.go.some(g => !g.loose && g.by + '@r' + g.round === k));
  } catch (e) { R.err = String(e).slice(0, 300); }
  R.errs = errs.slice(0, 5);
  const line = JSON.stringify(R); console.log(line); if (JOUT) fs.writeFileSync(JOUT, line);
  await d.close();
})();
