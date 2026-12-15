#!/usr/bin/env node
/* SLOP HUNT FIGHT (12/15/26, ask row 1226). Paolo 12/15: 'BRO IS IT POSSIBLE YOU JUST FR HUNT DOWN ALL THE DOGSHIT AI SLOP IN THE GAME TO
   CLEAN IT UP HOLY FUCK THAT WOULD BE FUCKING NICE'. Scorecard: records/BOHEMIA_SLOP_HUNT_FIGHT_12_15_26.md (every find with its picture).
   The walk that found them: tools/bohemia_slop_hunt_fight_walk.js (his late save, every kind of fight, the three glasses).
   One leg per class of slop this lane fixed; every leg can see itself fail (a plant, a gate's own window flag or an old line).

   STATIC (the words and the doors, read off the files the game loads):
     W1 THE END SCREEN SAYS IT LIKE A MAN: a man struck down reads 'STRUCK DOWN. <HIS WOUND>.', never a stat sheet's '1 HP:' or 'HITPOINT'
        on his glass                                                                   planted: the old line, red
     W2 NO CODER'S MARK ON HIS NAME: the phone's card names his own man with no ' *' after it          planted: the old line, red
     W3 A WIPE IS NOT A RUN: the followers line for a company put down to the last man says so (renown.json said.wiped), a run still says
        it ran (engine/bohemia_renown.js, in node, on the real words file)                  planted: a wipe read as a run, red
     W4 THE PIT TAKES NOBODY: a wipe in the Mob's pit has the pit's own words (the fight's WIPE_SAYS nextPit) and the map lets it be
        (no drag to the nearest town, no man taken, no rescue job)                         planted: the branch cut, red
   LIVE (the demo, his late save, his phone upright, a coyote pack through the map's one door):
     B1 A BEAST WEARS ITS FACE ON ITS HEAD: every coyote's face stands on its own drawn head (under three quarters of a man's height over
        its feet), and no face sits on another beast's body                     planted: window.__BEAST_FACE_PLANT (a man's height), red
     B2 THE WARNING ENDS WITH THE FIGHT: the 'outclasses you' chevrons are drawn while the fight is on and never once it is over
                                                                                 planted: window.__CLASS_OVER_PLANT, red
     B3 THE MAP WAITS FOR THE MAP: over a finished fight the phone is its wallpaper and its apps (no MAIN, no job boxes, no feed, no PLAY
        or HEAL)                                                                  planted: window.__FOVER_PLANT, red
     B5 HIS MEN STAY ON THE GLASS: the Mob's pit upright, wider than the glass: at his first turn every man of his is on the glass
                                                                                 planted: window.__HIS_MEN_PLANT (the old centred frame), red
     B4 nothing threw
   Run: node gates/slop_hunt_fight_gate.js [--static]      (about two minutes; --static: the words only, seconds) */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const rd = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
let pass = 0, fail = 0;
const check = (ok, name, msg) => { if (ok) pass++; else fail++; console.log((ok ? 'PASS ' : 'FAIL ') + name + '  ' + msg); return ok; };

/* ---------------- W1: the struck-down line ---------------- */
const SLOP_WORD = /\b1 HP\b|HITPOINT|\bHP:/i;
function struckLines(src) { const out = []; const re = /textContent = '(STRUCK DOWN[^']*)'/g; let m; while ((m = re.exec(src))) out.push(m[1]); return out; }
{
  const sp = rd('slices/BOHEMIA_SPOILS_SCREEN.html'), L = struckLines(sp);
  const bad = L.filter(s => SLOP_WORD.test(s));
  const plant = struckLines("x.textContent = 'STRUCK DOWN. ONE HITPOINT, STILL IN THE CREW: '; y.textContent = 'STRUCK DOWN, 1 HP: ';").filter(s => SLOP_WORD.test(s));
  check(L.length >= 2 && bad.length === 0 && plant.length === 2, 'W1', 'THE END SCREEN SAYS IT LIKE A MAN: ' + L.length + ' struck-down lines on the end screen (' + L.map(s => JSON.stringify(s)).join(', ') + '), ' + bad.length + ' with a stat word; the old two planted: ' + plant.length + ' of 2 caught');
}
/* ---------------- W2: no ' *' on his name ---------------- */
{
  const ph = rd('slices/bohemia_phone.js'), star = /M\.main \? ' \*'/;
  check(!star.test(ph) && star.test("nb.textContent = (M.name || '') + (M.main ? ' *' : '');"), 'W2', "NO CODER'S MARK ON HIS NAME: the phone's card writes his name with no ' *' (" + (star.test(ph) ? 'STILL THERE' : 'gone') + '); the old line planted: caught');
}
/* ---------------- W3: a wipe is not a run ---------------- */
async function renownSays(o, plant) {
  const words = rd('records/target/bb/renown.json'), store = {};
  const j = JSON.parse(words); if (plant) delete j.said.value.wiped;
  const box = { localStorage: { getItem: (k) => store[k] || null, setItem: (k, v) => { store[k] = String(v); } }, fetch: () => Promise.resolve({ ok: true, json: () => Promise.resolve(j) }), console };
  box.window = box; vm.createContext(box); vm.runInContext(rd('engine/bohemia_renown.js'), box);
  await new Promise(r => setTimeout(r, 30));
  return box.BohemiaRenown.fightSays(o, { where: 'the dry wash' });
}
/* ---------------- W4: the pit takes nobody ---------------- */
function pitLeg(cw, fh) {
  const i1 = cw.indexOf("if(!won && o.wipe && (o.arena || ARENA_FIGHTING)"), i2 = cw.indexOf("if(!won && o.wipe){ try{ window.parent.postMessage({bohemiaCitySfx:{ev:'went_down'}},'*'); }catch(_e){} try{ setTimeout(function(){ wipeWake(o); }, 300);");
  const branch = i1 > 0 && i2 > i1 && cw.slice(i1, i2).indexOf('return;') > 0 && cw.slice(i1, i2).indexOf('wipeWake') < 0;
  const words = /nextPit: '(?:[^'\\]|\\.)*pit/.test(fh) && /next: pit \? WIPE_SAYS\.nextPit/.test(fh) && !/nextPit[^\n]*road crew/i.test(fh);
  return { branch, words };
}

(async () => {
  {
    const wipe = await renownSays({ wipe: true, result: 'loss', reason: 'wipe', victory: false }), run = await renownSays({ result: 'loss', victory: false });
    const planted = await renownSays({ wipe: true, result: 'loss', reason: 'wipe', victory: false }, true);
    const ok = wipe && !/\bran\b/i.test(wipe.line) && /down/i.test(wipe.line) && run && /\bran\b/i.test(run.line) && planted && /\bran\b/i.test(planted.line);
    check(!!ok, 'W3', 'A WIPE IS NOT A RUN: a wipe says ' + JSON.stringify(wipe && wipe.line) + ', a run ' + JSON.stringify(run && run.line) + '; with the wipe\'s words cut it says ' + JSON.stringify(planted && planted.line) + ' (caught)');
  }
  {
    const cw = rd('slices/BOHEMIA_CITY_WORLD.html'), fh = rd('slices/BOHEMIA_FIGHT.html'), now = pitLeg(cw, fh);
    const cut = pitLeg(cw.replace("if(!won && o.wipe && (o.arena || ARENA_FIGHTING)", 'if(false'), fh.replace('next: pit ? WIPE_SAYS.nextPit :', 'next:'));
    check(now.branch && now.words && !cut.branch && !cut.words, 'W4', 'THE PIT TAKES NOBODY: the map\'s pit branch before the drag to town ' + (now.branch ? 'there' : 'MISSING') + ', the fight\'s own pit words ' + (now.words ? 'there' : 'MISSING') + '; both cut: ' + (!cut.branch && !cut.words ? 'caught' : 'NOT CAUGHT'));
  }
  /* W5 A CROWD IS NOT A LINE-UP: the pit's rim laid for eight cards (in node, the file's own lay): the gaps between neighbours in a row
     vary (their spread over their mean at least 0.45; the old even line's is about 0.1), some stand shoulder to shoulder, some talk */
  {
    const crowd = (plant, id) => { const box = { console, Math, performance: { now: () => 0 }, addEventListener: () => {}, setTimeout, fetch: () => Promise.reject(new Error('no')) };
      box.window = box; box.document = { createElement: () => ({}), head: { appendChild: () => {} }, getElementById: () => null };
      box.BohemiaRigBodies = { cast: (n) => Array.from({ length: n }, (_, i) => 'look' + i) }; if (plant) box.__CROWD_LINE_PLANT = true;
      vm.createContext(box); vm.runInContext(rd('slices/bohemia_pit_crowd.js'), box); return box.BohemiaPitCrowd.lay({ w: 20, h: 12, arena: { id: id } }); };
    const spread = (men) => { const xs = men.filter(m => m.row === 1).map(m => m.x).sort((a, b) => a - b), g = []; for (let i = 1; i < xs.length; i++) g.push(xs[i] - xs[i - 1]);
      const mu = g.reduce((a, b) => a + b, 0) / Math.max(1, g.length), sd = Math.sqrt(g.reduce((a, b) => a + (b - mu) * (b - mu), 0) / Math.max(1, g.length)); return { n: xs.length, cv: mu ? sd / mu : 0, close: g.filter(x => x < 0.75).length }; };
    const ids = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'], now = ids.map(id => crowd(false, id)), old = ids.map(id => crowd(true, id));
    const sN = now.map(spread), sO = old.map(spread), talkN = now.reduce((a, m) => a + m.filter(x => x.talk).length, 0), talkO = old.reduce((a, m) => a + m.filter(x => x.talk).length, 0);
    const close = sN.reduce((a, x) => a + x.close, 0), closeO = sO.reduce((a, x) => a + x.close, 0), every = sN.every(x => x.close >= 1);
    check(every && close >= 8 && talkN >= 2 && closeO === 0 && talkO === 0, 'W5', 'A CROWD IS NOT A LINE-UP: eight cards, ' + close + ' shoulder-to-shoulder pairs in the front rows (one or more on every card), ' + talkN + ' talking, the gaps\' spread ' + Math.min.apply(null, sN.map(x => x.cv)).toFixed(2) + ' to ' + Math.max.apply(null, sN.map(x => x.cv)).toFixed(2) + '; the old even line planted: ' + closeO + ' pairs, ' + talkO + ' talking (caught)');
  }
  /* W6 THE PIT'S OWN WORDS ON ITS END SCREEN: a wipe in the pit is never voiced as gear taken (the spoils' survivor line asks for 'lost' there),
     and its followers line says where it happened ('the pit', off the map's own ARENA_FIGHTING when the outcome does not say) */
  {
    const sp = rd('slices/BOHEMIA_SPOILS_SCREEN.html'), rn = rd('engine/bohemia_renown.js');
    const voice = /result:\(kind === 'wipe' && f\.arena[^)]*\) \? 'lost' : kind/.test(sp), where = /\(o && o\.arena\) \|\| root\.ARENA_FIGHTING \? 'the pit'/.test(rn);
    const pitSays = await renownSays({ wipe: true, result: 'loss', reason: 'wipe', victory: false, arena: { id: 'x' } }), won = await renownSays({ victory: true, result: 'win', foes: [{ xp: 100 }], dead: 3, arena: { id: 'x' } });
    const ok = voice && where && pitSays && /the dry wash/.test(pitSays.line);   /* an explicit where still wins */
    check(!!ok, 'W6', "THE PIT'S OWN WORDS ON ITS END SCREEN: the survivor line asks for a loss in the pit, not a taking (" + (voice ? 'yes' : 'NO') + '); the followers line falls back to the pit (' + (where ? 'yes' : 'NO') + '); ' + JSON.stringify(won && won.line));
  }
  if (process.argv.indexOf('--static') > 0) { console.log('\n' + pass + ' passed / ' + fail + ' failed (static only)'); process.exit(fail ? 1 : 0); }

  const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const d = await drive.open({ profile: 'phone_portrait', fog: false, engage: false, arm });
  const fr = d.fr, page = d.page, errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  const wait = (ms) => page.waitForTimeout(ms);
  const until = async (fn, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { try { const v = await fn(); if (v) return v; } catch (e) {} await wait(250); } return null; };
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && typeof loopSettleBats === 'function', null, { timeout: 180000 });
    await fr.evaluate(() => { DAY.day = 52; loopSettleBats(44000, 'late save'); });
    await wait(2000);
    await fr.evaluate(() => { try { if (LOOP.open) loopClose(); } catch (e) {} try { travelStop(); } catch (e) {} try { HUNT = null; } catch (e) {} try { contactClear(); } catch (e) {} });
    await wait(1000); await fr.evaluate(drive.offTheTown).catch(() => null);
    await fr.evaluate(() => cityHandOver({ type: 'BOHEMIA_CITY_ENCOUNTER', label: 'coyotes', faction: null, draft: true, roster: [1, 2, 3, 4].map(() => ({ arch: 'beast' })), party: { count: 4, faction: 'coyotes', days: 52, difficulty: 1 }, street: true, why: 'gate:slop', at: { gx: city.x | 0, gy: city.y | 0 }, __met: true }));
    const f = await until(async () => { const h = await page.$('#fightFrame'), c = h && await h.contentFrame(); return c && await c.evaluate(() => typeof FIGHT !== 'undefined' && FIGHT.S && FIGHT.S.units.length > 0 && !!UI.board).catch(() => false) ? c : null; }, 90000);
    if (!f) { check(false, 'B1', 'no fight came up'); throw new Error('no fight'); }
    await until(() => page.evaluate(() => !window.NFC || NFC.state === 'off'), 25000); await wait(2500);
    /* B1: the faces over the coyotes */
    const read = () => f.evaluate(() => { const now = performance.now(); const B = FIGHT.S.units.filter(u => u.beast && FIGHT.onField(u) && u._faceBox && u._seenBox && now - u._faceBox.at < 500);
      const man = manH(); return { man, n: B.length, beasts: B.map(u => ({ id: u.id, rise: u._seenBox.feet - (u._faceBox.y + u._faceBox.h), fx: u._faceBox.x, fy: u._faceBox.y, fw: u._faceBox.w, fh: u._faceBox.h, x: u._seenBox.x, feet: u._seenBox.feet, top: u._seenBox.feet - headH(u, man) })) }; });
    /* the most of any one beast's drawn body (its box: its width a man's 0.7, its own drawn height) that OTHER faces hide, as a share */
    const covers = (r) => { let worst = 0; r.beasts.forEach(b => { const bx0 = b.x - r.man * 0.35, bx1 = b.x + r.man * 0.35, by0 = b.top, by1 = b.feet, area = Math.max(1, (bx1 - bx0) * (by1 - by0));
      const W = Math.ceil(bx1 - bx0), H = Math.ceil(by1 - by0), hid = new Uint8Array(Math.max(1, W * H)); let n = 0;
      r.beasts.forEach(a => { if (a === b) return; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const px = bx0 + x + 0.5, py = by0 + y + 0.5; if (px >= a.fx && px < a.fx + a.fw && py >= a.fy && py < a.fy + a.fh && !hid[y * W + x]) { hid[y * W + x] = 1; n++; } } });
      worst = Math.max(worst, n / Math.max(1, W * H)); }); return Math.round(worst * 100) / 100; };
    const r0 = await read();
    await f.evaluate(() => { window.__BEAST_FACE_PLANT = true; }); await wait(700); const rP = await read(); await f.evaluate(() => { window.__BEAST_FACE_PLANT = false; }); await wait(500);
    const hi = r0.beasts.length ? Math.max.apply(null, r0.beasts.map(b => b.rise)) : 999, hiP = rP.beasts.length ? Math.max.apply(null, rP.beasts.map(b => b.rise)) : 0;
    const c0 = covers(r0), cP = covers(rP);
    check(r0.n === 4 && hi < 0.75 * r0.man && hi > 0 && c0 < 0.5 && hiP >= 0.95 * rP.man, 'B1', 'A BEAST WEARS ITS FACE ON ITS HEAD: ' + r0.n + ' coyotes with faces, the highest face foot ' + Math.round(hi) + ' px over its feet against a man\'s ' + Math.round(r0.man) + ' (under ' + Math.round(0.75 * r0.man) + '), the most of one coyote other faces hide ' + c0 + ' (under 0.5); planted at a man\'s height: ' + Math.round(hiP) + ' px, ' + cP + ' of a coyote hidden (caught)');
    /* B2 + B3: the warning and the phone once it is over (classOf made to say every man of theirs outclasses him, classMark counted) */
    const countMarks = async (ms) => f.evaluate((ms) => new Promise(res => { let n = 0; const real = window.classMark; window.classMark = function () { n++; return real.apply(this, arguments); };
      setTimeout(() => { window.classMark = real; res(n); }, ms); }), ms);
    await f.evaluate(() => { window.__REAL_CLASS_OF = window.classOf; window.classOf = function (t) { const c = window.__REAL_CLASS_OF(t); return Object.assign({}, c, { outclass: t.side === 'them' }); }; });
    const during = await countMarks(1200);
    await f.evaluate(() => { FIGHT.S.over = true; });
    const after = await countMarks(1200);
    await f.evaluate(() => { window.__CLASS_OVER_PLANT = true; }); const afterP = await countMarks(1200); await f.evaluate(() => { window.__CLASS_OVER_PLANT = false; });
    check(during > 0 && after === 0 && afterP > 0, 'B2', 'THE WARNING ENDS WITH THE FIGHT: the chevrons drawn ' + during + ' times in 1.2 s while it is on, ' + after + ' once it is over; planted: ' + afterP + ' (caught)');
    const phoneRead = () => page.evaluate(() => { const ph = document.getElementById('bohphone'); if (!ph) return null; const vis = (sel) => { const e = ph.querySelector(sel); return !!e && getComputedStyle(e).visibility !== 'hidden' && getComputedStyle(e).display !== 'none' && e.getBoundingClientRect().height > 2; };
      return { fover: ph.classList.contains('fover'), jobs: vis('.home .jobs'), feed: vis('.home .bpfd'), two: vis('.home .bptwo'), apps: [].filter.call(ph.querySelectorAll('.app'), a => a.getBoundingClientRect().width > 2 && getComputedStyle(a).visibility !== 'hidden').length }; });
    const ph0 = await until(async () => { const p = await phoneRead(); return p && p.fover ? p : null; }, 4000) || await phoneRead();
    await page.evaluate(() => { window.__FOVER_PLANT = true; }); await wait(1200); const phP = await phoneRead(); await page.evaluate(() => { window.__FOVER_PLANT = false; });
    check(!!ph0 && ph0.fover && !ph0.jobs && !ph0.feed && !ph0.two && phP && (phP.feed || phP.two || phP.jobs), 'B3', 'THE MAP WAITS FOR THE MAP: over the finished fight the phone ' + JSON.stringify(ph0) + '; planted: ' + JSON.stringify(phP) + ' (the map\'s face back: caught)');
  } catch (e) { errs.push('gate: ' + String(e).slice(0, 200)); }
  await d.close();
  /* B5 HIS MEN STAY ON THE GLASS: the Mob's pit on his phone upright (a pool wider than the glass at the far stop): at his first turn after
     FIGHT his own men stand whole on the glass (the fight's own stillOff measure); planted (window.__HIS_MEN_PLANT, the old centred frame
     past the bell): they are off it */
  {
    const pit = async (plant) => { const d2 = await drive.open({ profile: 'phone_portrait', fog: false, engage: false }); const p2 = d2.page, f2r = d2.fr, out = { off: null, n: 0 };
      p2.on('pageerror', e => errs.push(String(e).slice(0, 200)));
      try {
        await f2r.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && typeof loopDay === 'function' && window.BohemiaArena && BohemiaArena.ready(), null, { timeout: 180000 });
        await p2.waitForTimeout(2000);
        await f2r.evaluate(() => { try { if (LOOP.open) loopClose(); } catch (e) {} try { travelStop(); } catch (e) {} DAY.day = 52; });   /* his late save's day: the pit's card is the four hyenas that found it */
        await f2r.evaluate(() => { const t = BohemiaArena.today('Mob', loopDay()); return arenaFight({ card: t.card, men: (LOOP.start.company || []).slice(0, 3).map(m => m.name) }, 'Mob'); });
        let f2 = null; for (let i = 0; i < 200 && !f2; i++) { const h = await p2.$('#fightFrame'), c = h && await h.contentFrame(); if (c && await c.evaluate(() => typeof FIGHT !== 'undefined' && FIGHT.S && FIGHT.S.board && UI.board).catch(() => false)) f2 = c; else await p2.waitForTimeout(400); }
        if (!f2) return out;
        if (plant) await f2.evaluate(() => { window.__HIS_MEN_PLANT = true; });
        await p2.waitForFunction(() => !window.NFC || NFC.state === 'off', null, { timeout: 30000 }).catch(() => {}); await p2.waitForTimeout(2000);
        await p2.evaluate(() => { const b = document.querySelector('#bohphone .fgo'); if (b) b.click(); });
        for (let i = 0; i < 60; i++) { await p2.waitForTimeout(250); if (await f2.evaluate(() => { const u = FIGHT.current(); return !!u && u.side === 'you' && !UI.anim.length && !UI.glide && !FIGHT.S.deploy; }).catch(() => false)) break; }
        await p2.waitForTimeout(1500);
        const r = await f2.evaluate(() => { const mine = FIGHT.S.units.filter(u => u.side === 'you' && FIGHT.onField(u)); return { n: mine.length, them: FIGHT.S.units.filter(u => u.side === 'them').map(u => u.kind).join(','), w: FIGHT.S.w, off: stillOff(mine.map(u => ({ x: u.x, y: u.y, id: u.id }))).length, wide: !allFramed() }; });
        Object.assign(out, r);
      } catch (e) { errs.push('pit: ' + String(e).slice(0, 160)); }
      await d2.close(); return out; };
    const now = await pit(false), was = await pit(true);
    check(now.n > 0 && now.off === 0 && was.off > 0, 'B5', 'HIS MEN STAY ON THE GLASS: the pit upright (' + now.them + ' on ' + now.w + ' tiles), a fight wider than the glass (' + now.wide + '): at his first turn ' + now.off + ' of his ' + now.n + ' men off the glass; planted, the old centred frame: ' + was.off + ' of ' + was.n + ' off (caught)');
  }
  check(errs.length === 0, 'B4', 'nothing threw' + (errs.length ? ': ' + errs.slice(0, 3).join(' | ') : ''));
  console.log('\n' + pass + ' passed / ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
