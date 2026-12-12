#!/usr/bin/env node
/* ============================================================================
   GATE: THE NERVE MATTERS (COMBAT FOURTEEN, 12/10/26; VAMILY rule 591, Paolo 12/7: 'morale does not matter in my game for some reason.
   I've never seen it impact anything... there's like six different ones... three good, three bad... it's important, bro').
   records/BOHEMIA_COMBAT_FOURTEEN_MORALE_MATTERS_RESEARCH_12_10_26.md. MEASURED BEFORE (main 5ec8b8e59, 60 AUTO fights): the morale moved
   for 244 of 420 of his men and he never saw it (a ring for two beats, the words in a hidden log); no mood; no surround check.
     R1  EVERY CHANGE SAYS WHY: 16 AUTO fights through the live rules: every morale event carries its cause, and the causes include a
         big hit, a friend down, a kill and Battle Brothers' ENEMY SURROUNDS (planted: surroundCheck emptied -> no 'surrounded': red)
     R2  THE LEADER'S FALL: 400 rolls of the same man seeing an enemy fall next to him: their leader lifts him more often than a nobody;
         his own leader falling shakes him more often than a nobody
     R3  THE BIG SWING ON THREE: a sweep that lands on three lifts the swinger (400 rolls), one that lands on two never moves him
     R4  A WON DUEL: a kill nose to nose with nobody else near is a duel; a man of theirs beside the killer makes it not one
     R5  HIS MOOD SETS HIS START (Battle Brothers' Mood page): 1,000 men walked in at each step: Euphoric starts Confident 70-80%, Eager
         45-55%, Content 0%; Angry starts Breaking and a good check never lifts him over it; no mood handed draws no die
     R6  THE MOOD MOVES (engine/bohemia_mood.js): a fight won lifts every survivor, a brother dead drops them, his nerve breaking drops him,
         a night unpaid drops everyone, the nights drift back toward Content, the step and its why read back in plain words
     R7  ON THE GLASS (the fight page, a browser): a face over every man of both sides at every state, Steady included; one of his men
         breaking pops his face (twice the size, the frown), shakes the glass and asks HIS WILL GOES (will_goes), the step kept and NO WORD
         over him (RE-AIMED 12/12 by FIGHT SCREEN 14, rule 605(i): BREAKING over him was the word he hated); the card on hold names the
         step and why
     errors  no page error
   Run: node gates/the_nerve_matters_gate.js        (about 2 minutes)   --fast skips R7
   ========================================================================== */
'use strict';
process.env.BOHEMIA_THEIR_BRAIN = process.env.BOHEMIA_THEIR_BRAIN || 'today';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (c, name, msg) => { if (c) pass++; else fail++; console.log((c ? 'PASS ' : 'FAIL ') + name + '  ' + msg); return c; };
const B = require(path.join(ROOT, 'tools/bohemia_tuning_auto_brain.js'));
const FAST = process.argv.indexOf('--fast') >= 0;

async function rules() {
  /* R1: the live rules, every cause */
  const P = require(path.join(ROOT, 'tools/bohemia_combat_fourteen_morale_probe_12_10_26.js'));
  const all = await P.batch(16), sum = P.summary(all);
  const whys = Object.assign({}, sum.our_whys), tw = sum.their_whys; Object.keys(tw).forEach(k => { whys[k] = (whys[k] || 0) + tw[k]; });
  const none = whys.none || 0, need = ['struck', 'ally_dies', 'kill', 'surrounded'];
  ok(none === 0 && need.every(k => whys[k] > 0), 'R1 every change says why', JSON.stringify(whys) + (none ? ' (' + none + ' with no cause)' : ''));

  const ctx = await B.engineFor('today'), F = ctx.FIGHT, S = F.S, N = F._t.nerve;
  B.setupFight(ctx, B.fightOf(6, ctx.DB.boardKinds.districts)); S.deploy = false;   /* three of his against six brigands */
  const ours = S.units.filter(u => u.side === 'you' && F.onField(u)), theirs = S.units.filter(u => u.side === 'them' && F.onField(u) && u.resolve !== null && !(u.immune || []).length);
  const u = ours[0], t = theirs[0], f2 = ours[1];
  const at = (m, x, y) => { m.x = x; m.y = y; };
  /* everyone else far away, so only the two the test names count */
  S.units.forEach((m, i) => { if (m !== u && m !== t && m !== f2) at(m, 0, 0); });
  at(u, 5, 5); at(t, 6, 5); at(f2, 4, 5);
  const roll = (n, set, act) => { let up = 0; for (let i = 0; i < n; i++) { set(); act(); if (set.read()) up++; } return up; };
  /* R2: the leader's fall */
  const lift = (lead) => { let up = 0; for (let i = 0; i < 400; i++) { u.morale = 'Steady'; t.champion = lead; t.captain = false; N.ripple(t, null, 'dies'); if (u.morale === 'Confident') up++; } return up; };
  const liftLead = lift(true), liftNobody = lift(false); t.champion = false;
  const shake = (lead) => { let down = 0; const was = f2.main; for (let i = 0; i < 400; i++) { u.morale = 'Steady'; f2.main = lead; N.ripple(f2, null, 'dies'); if (u.morale !== 'Steady' && u.morale !== 'Confident') down++; } f2.main = was; return down; };
  const shakeLead = shake(true), shakeNobody = shake(false);
  ok(liftLead > liftNobody && shakeLead > shakeNobody, 'R2 the leader\'s fall', 'their leader down lifts him ' + liftLead + '/400 against a nobody ' + liftNobody + '/400; his own leader down shakes him ' + shakeLead + '/400 against a nobody ' + shakeNobody + '/400');
  /* R3: the big swing on three */
  let three = 0, two = 0; for (let i = 0; i < 400; i++) { u.morale = 'Steady'; N.sweepHeart(u, 3); if (u.morale === 'Confident') three++; u.morale = 'Steady'; N.sweepHeart(u, 2); if (u.morale === 'Confident') two++; }
  ok(three > 100 && two === 0, 'R3 the big swing on three', 'a sweep landing on three lifts him ' + three + '/400, on two ' + two + '/400');
  /* R4: a won duel */
  at(f2, 9, 9); const duel = N.wonDuel(u, t); const t2 = theirs[1]; let notDuel = null;
  if (t2) { at(t2, 5, 6); notDuel = N.wonDuel(u, t); at(t2, 0, 0); }
  ok(duel === true && notDuel === false, 'R4 a won duel', 'nose to nose alone: ' + duel + '; another of theirs beside the killer: ' + notDuel);
  /* R5: the mood sets the start */
  const start = (mood) => { const c = {}; for (let i = 0; i < 1000; i++) { u.morale = 'Steady'; u.moodTop = null; N.moodOn(u, mood); c[u.morale] = (c[u.morale] || 0) + 1; } return c; };
  const eu = start(95), ea = start(80), co = start(50), an = start(5);
  u.morale = 'Breaking'; u.moodTop = 'Breaking'; let over = 0; for (let i = 0; i < 300; i++) { u.morale = 'Breaking'; N.check(u, 'pos', 1000); if (u.morale !== 'Breaking') over++; }
  const seed0 = vm.runInContext('SEED', ctx); N.moodOn(u, undefined); const noDie = vm.runInContext('SEED', ctx) === seed0;
  u.moodTop = null; u.morale = 'Steady';
  const pc = (c) => (c.Confident || 0) / 10;
  ok(pc(eu) >= 70 && pc(eu) <= 80 && pc(ea) >= 45 && pc(ea) <= 55 && pc(co) === 0 && an.Breaking === 1000 && over === 0 && noDie, 'R5 his mood sets his start',
    'Euphoric ' + pc(eu) + '% Confident, Eager ' + pc(ea) + '%, Content ' + pc(co) + '%, Angry ' + JSON.stringify(an) + ', lifted over Breaking ' + over + '/300, no mood draws no die: ' + noDie);
}
function mood() {
  global.localStorage = (() => { const m = {}; return { getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); }, removeItem: k => { delete m[k]; } }; })();
  global.window = global; delete require.cache[require.resolve(path.join(ROOT, 'engine/bohemia_mood.js'))];
  const M = require(path.join(ROOT, 'engine/bohemia_mood.js'));
  M.setTable(JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/ours.json'), 'utf8')).morale_moves.value);
  const rows = [{ name: 'YOU', main: true, kills: 2 }, { name: 'RAUL', kills: 0 }, { name: 'DESI', kills: 0, broke: true }, { name: 'LUPE', dead: true }];
  const b = { you: M.of('YOU', true), raul: M.of('RAUL') };
  M.afterFight(rows, { result: 'won', day: 3 });
  const a = { you: M.of('YOU', true), raul: M.of('RAUL'), desi: M.of('DESI') };
  const won = a.you > b.you && a.raul !== b.raul;   /* won (+) and a brother dead (-): YOU killed, so he nets more */
  const youWhy = M.line('YOU', true), desiLower = a.desi < a.raul;
  for (let n = 0; n < 3; n++) M.night({ names: [{ name: 'YOU', main: true }, { name: 'RAUL' }, { name: 'DESI' }], paid: false, hungry: true, day: 4 + n });
  const after3 = M.of('RAUL'), unpaid = after3 < a.raul, angry = M.step('RAUL').name;
  for (let n = 0; n < 40; n++) M.night({ names: [{ name: 'RAUL' }], day: 10 + n });
  const back = Math.abs(M.of('RAUL') - 50) < 3;
  ok(won && desiLower && unpaid && back && /won a fight/.test(youWhy), 'R6 the mood moves',
    'after a win with LUPE dead: YOU ' + b.you + ' -> ' + a.you + ' ("' + youWhy + '"), RAUL ' + b.raul + ' -> ' + a.raul + ', DESI who broke ' + a.desi + '; three nights unpaid and hungry: RAUL ' + after3 + ' (' + angry + ') before 40 quiet nights brought him back to ' + M.of('RAUL'));
}
async function glass() {
  const { open } = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const g = (main, off) => ({ main, off: off || null, body: 'riot_gear_jacket', head: 'football_helmet', bag: [] });
  const SIX = ['YOU', 'DESI', 'RAUL', 'LUPE', 'CHUY', 'TEO'].map((n, i) => ({ background: 'sellsword', name: n, main: i === 0, gear: g(['longsword', 'fighting_axe', 'hatchet', 'winged_mace', 'militia_spear', 'boar_spear'][i], i % 2 ? 'buckler' : null) }));
  const o = { seed: 13, kind: 'desert', company: SIX, cap: 12, formation: null, party: { count: 6, days: 3, difficulty: 1, faction: 'brigands' }, teach: false, deploy: false, auto: false, speed: 1 };
  const d = await open({ file: 'BOHEMIA_FIGHT.html', bare: true, profile: 'phone_portrait', arm: "try{localStorage.clear()}catch(e){}window.FIGHT_OPTS=" + JSON.stringify(o) + ';' });
  const errs = []; d.page.on('pageerror', e => errs.push(String(e && e.message || e)));
  await d.page.waitForFunction(() => typeof FIGHT_UI !== 'undefined' && FIGHT_UI.board && FIGHT.S && FIGHT.S.round, null, { timeout: 90000 });
  await d.page.waitForTimeout(800);
  const W = await d.page.evaluate(() => { const S = ['Confident', 'Wavering', 'Breaking', 'Fleeing', 'Steady', 'Steady'];
    ['you', 'them'].forEach(side => FIGHT.S.units.filter(v => v.side === side && FIGHT.onField(v) && FIGHT.fighter(v)).slice(0, 6).forEach((v, i) => { v.morale = S[i]; }));
    UI.zoom = Math.max(UI.far, Math.min(UI.max, UI.near || UI.zoom)); return true; });
  await d.page.waitForTimeout(700);
  const faces = await d.page.evaluate(() => { const now = performance.now(); return FIGHT.S.units.filter(v => FIGHT.onField(v) && FIGHT.fighter(v) && v._bar && now - v._bar.at < 400).map(v => ({ side: v.side, state: v.morale, face: v._nerve && now - v._nerve.at < 400 ? v._nerve.state : null })); });
  const OUT = fs.mkdtempSync(path.join(require('os').tmpdir(), 'nerve-matters-'));   /* the stills for a look; the record's own are records/combat14/ */
  fs.mkdirSync(OUT, { recursive: true });
  await d.page.screenshot({ path: path.join(OUT, 'faces_phone.png') });
  const states = new Set(faces.map(f => f.state));
  ok(faces.length >= 8 && faces.every(f => f.face === f.state) && states.size >= 4, 'R7a a face over every man', faces.map(f => f.side[0] + ' ' + f.state + '->' + (f.face || 'none')).join(', '));
  /* his man breaks: the event through the page's own door (the rules' check, a fail forced by a mod of -1000) */
  const br = await d.page.evaluate(() => new Promise(res => { const v = FIGHT.S.units.filter(x => x.side === 'you' && FIGHT.onField(x) && x.morale === 'Wavering')[0];
    const s0 = UI.shakes | 0, h0 = (UI.heard || []).length; FIGHT._t.nerve.check(v, 'neg', -1000);
    /* RE-AIMED 12/12 by FIGHT SCREEN 14 (VAMILY rule 605(i), Paolo 12/12: 'Remove all the numbers and wavering bullshit ui text'): the
       break is SEEN ON HIS FACE (it pops twice the size, the frown under worried brows, the skin pulsing) and heard, never said in a word
       over him: the step is still kept (UI.nerveTags, the end of the fight's words) and no tag stands on the board */
    const t0 = performance.now(), seen = { pop: 0, face: null, words: 0 }, look = () => { const f = v._faceBox, now = performance.now();
      if (f && now - f.at < 60) { if (f.snap) seen.pop++; seen.face = f.face; }
      seen.words += Array.from(document.querySelectorAll('#winds > *')).filter(e => getComputedStyle(e).display !== 'none' && getComputedStyle(document.getElementById('winds')).display !== 'none').length;
      const kept = (UI.nerveTags || []).filter(t => t.id === v.id && t.state === 'Breaking').length;
      if ((kept && seen.pop && (UI.shakes | 0) > s0 && performance.now() - t0 > 900) || performance.now() - t0 > 6000) res({ id: v.id, name: v.name, to: v.morale, why: v.nerveWhy && v.nerveWhy.why, kept: kept, pop: seen.pop, face: seen.face, words: seen.words, shakes: (UI.shakes | 0) - s0, heard: (UI.heard || []).slice(-12) });
      else requestAnimationFrame(look); }; look(); }));
  await d.page.waitForTimeout(250);
  await d.page.screenshot({ path: path.join(OUT, 'breaks_phone.png') });
  ok(br.to === 'Breaking' && br.face === 'Breaking' && br.pop > 0 && br.kept > 0 && br.words === 0 && br.shakes > 0 && br.heard.indexOf('will_goes') >= 0, 'R7b his man breaks, he sees it on his face (never a word over him) and hears it', JSON.stringify(br));
  /* the card on hold names the step and why */
  const sheet = await d.page.evaluate((id) => { const v = FIGHT.byId(id); drawer(v); const d = document.getElementById('drawer'); d.style.display = 'block';
    const r = Array.from(d.querySelectorAll('.r')).filter(x => /Nerve/.test(x.textContent))[0]; return r ? r.textContent.replace(/\s+/g, ' ').trim() : null; }, br.id);
  await d.page.waitForTimeout(200);
  await d.page.screenshot({ path: path.join(OUT, 'hold_phone.png') });
  ok(!!sheet && /BREAKING/.test(sheet) && /%/.test(sheet) && /:/.test(sheet), 'R7c the card on hold says the step, why and what it does', String(sheet));
  ok(errs.length === 0, 'errors', errs.length + (errs.length ? ': ' + errs.slice(0, 2).join(' | ') : ''));
  await d.close();
}
(async () => {
  await rules();
  mood();
  if (!FAST) await glass();
  console.log('\nTHE NERVE MATTERS: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
