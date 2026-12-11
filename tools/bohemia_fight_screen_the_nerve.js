#!/usr/bin/env node
/* ============================================================================
   FIGHT SCREEN 8: A MAN'S NERVE OVER HIM (12/6/26; FIGHT SCREEN 6's and 7's NEXT (1); the routine of 12/1: 'make a 10 to 13 man fight
   read clear and punchy on a phone (who is who, who is hurt, whose turn)').
   MEASURED BEFORE (BUILD 12/6zd): a man's morale showed as a word popped once when it changed and a fleeing man drawn faint; nothing stayed.
   node tools/bohemia_fight_screen_the_nerve.js <staged|auto> <laptop|phone> <out>
     staged  the fight page, six of his against six: two of his and two of theirs set to each state (CONFIDENT, WAVERING, BREAKING, FLEEING)
             and two STEADY; a frame drawn: every man's mark (its state, where), a still of the board
     auto    the same board on AUTO for 40 s at 2x: every frame, every man on the field: his state against his mark
     card    (FIGHT SCREEN 9) the fight page: the man on the card (his own, then one of theirs picked) set to each state: the card's
             photo carries the same mark (#cnerve: its state, its picture, its word), none when STEADY; a still of the card
     demo    (FIGHT SCREEN 9) the real demo upright, a road fight, his turn: the phone's card pins the same mark to his photo for each state
   NERVE_PLANT=1: the fight served with the mark never drawn, so the gate can see itself fail; CARD_PLANT=1: the card's mark never set.
   Writes <out>/nerve.json and <out>/*.png.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os');
const ROOT = path.join(__dirname, '..');
const PART = process.argv[2] || 'staged', WAY = process.argv[3] === 'phone' ? 'phone_portrait' : 'laptop', OUT = process.argv[4] || '/tmp/fight_nerve';
fs.mkdirSync(OUT, { recursive: true });
const { open } = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), a.join(' '));
const serve = {};
if (process.env.NERVE_PLANT) { const src = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_FIGHT.html'), 'utf8'), a = 'const nm = nerveFace(v);';
  if (src.indexOf(a) < 0) throw new Error('NERVE_PLANT: the fight no longer carries its line'); const o = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'nerveplant-')), 'BOHEMIA_FIGHT.html');
  fs.writeFileSync(o, src.replace(a, 'const nm = null;')); serve['/slices/BOHEMIA_FIGHT.html'] = o; }
if (process.env.CARD_PLANT) { const src = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_FIGHT.html'), 'utf8'), a = "nvS = nerveFace(show) && FIGHT.onField(show) ? show.morale : '';";
  if (src.indexOf(a) < 0) throw new Error('CARD_PLANT: the fight no longer carries its card line'); const o = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'cardplant-')), 'BOHEMIA_FIGHT.html');
  fs.writeFileSync(o, src.replace(a, "nvS = '';")); serve['/slices/BOHEMIA_FIGHT.html'] = o; }
const STATES = ['Steady', 'Confident', 'Wavering', 'Breaking', 'Fleeing'];
const g = (main, off, body, head) => ({ main, off, body: body || null, head: head || null, bag: [] });
const SIX = ['YOU', 'DESI', 'RAUL', 'LUPE', 'CHUY', 'TEO'].map((n, i) => ({ background: 'sellsword', name: n, main: i === 0, gear: g(['longsword', 'fighting_axe', 'hatchet', 'winged_mace', 'militia_spear', 'boar_spear'][i], i % 2 ? 'buckler' : null, 'riot_gear_jacket', 'football_helmet') }));
(async () => {
  const W = { part: PART, way: WAY, plant: !!process.env.NERVE_PLANT || !!process.env.CARD_PLANT };
  if (PART === 'demo') {   /* FIGHT SCREEN 9: the phone's card on the real demo */
    const { roadFightOffTheTown } = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
    const d = await open({ profile: 'phone_portrait', serve }), p = d.page, errs = []; p.on('pageerror', e => errs.push(String(e && e.message || e))); W.errs = errs;
    const f = await roadFightOffTheTown(d);
    if (!f) { W.noFight = true; fs.writeFileSync(path.join(OUT, 'nerve.json'), JSON.stringify(W, null, 1)); await d.close(); return; }
    for (let i = 0; i < 80; i++) { const st = await f.evaluate(() => ({ dep: !!FIGHT.S.deploy, round: FIGHT.S.round })); if (!st.dep && st.round) break; if (st.dep) await f.evaluate(() => { try { fightNow(); } catch (e) {} }); await p.waitForTimeout(400); }
    for (let i = 0; i < 80; i++) { if (await p.evaluate(() => !!document.querySelector('#bohphone.on .fight.on') && !document.querySelector('#bohphone .cmb.on')).catch(() => false)) break; await p.waitForTimeout(250); }
    for (let i = 0; i < 160; i++) { if (await f.evaluate(() => { const u = FIGHT.current(); return !!u && crewControlled(u) && !UI.anim.length && !FIGHT.S.over; })) break; await p.waitForTimeout(250); }
    await p.waitForTimeout(600);
    W.card = [];
    for (const st of STATES) {
      const who = await f.evaluate((st) => { const u = FIGHT.current(); if (!u) return null; UI.pend = null; u.morale = st; hud(); return u.name; }, st);
      /* FIGHT SCREEN 13: the card read as soon as it carries the state, inside the same 700 ms: a man set FLEEING runs on his own
         (rule 516) and his turn passes to the next man about 0.7 s on (measured 12/11: THUG's Steady card at 800 ms), so one read at
         700 ms raced the run */
      let r = null;
      for (let t = 0; t < 7; t++) { await p.waitForTimeout(100);
        r = await p.evaluate(() => { const e = document.querySelector('#bohphone .fh .fme .nv'), n = document.querySelector('#bohphone .fh b'); if (!e) return { name: n && n.textContent, nv: null };
          const b = e.getBoundingClientRect(); return { name: n && n.textContent, nv: e.dataset.s, pic: /data:image\/svg/.test(e.style.backgroundImage), say: e.getAttribute('aria-label'), box: [b.x, b.y, b.width, b.height].map(x => Math.round(x * 10) / 10) }; });
        if (r && r.nv === st && r.name === who) break; }
      W.card.push(Object.assign({ state: st, who }, r));
      if (st === 'Wavering' || st === 'Fleeing') { const ph = await p.evaluate(() => { const r = document.querySelector('#bohphone .fh').getBoundingClientRect(); return { x: r.x - 4, y: r.y - 4, width: r.width + 8, height: r.height + 8 }; }); await p.screenshot({ path: path.join(OUT, 'demo_card_' + st.toLowerCase() + '.png'), clip: ph }); }
    }
    log('demo', JSON.stringify(W.card));
    fs.writeFileSync(path.join(OUT, 'nerve.json'), JSON.stringify(W, null, 1)); log('errors', errs.length, errs.slice(0, 2).join(' | '));
    await d.close(); return;
  }
  const o = { seed: 13, kind: 'desert', company: SIX, cap: 12, formation: null, party: { count: 6, days: 3, difficulty: 1, faction: 'brigands' }, teach: false, deploy: false, auto: PART === 'auto', speed: 2 };
  const d = await open({ file: 'BOHEMIA_FIGHT.html', bare: true, profile: WAY, serve, arm: "try{localStorage.clear()}catch(e){}window.FIGHT_OPTS=" + JSON.stringify(o) + ';' });
  const errs = []; d.page.on('pageerror', e => errs.push(String(e && e.message || e))); W.errs = errs;
  await d.page.waitForFunction(() => typeof FIGHT_UI !== 'undefined' && FIGHT_UI.board && FIGHT.S && FIGHT.S.round, null, { timeout: 90000 });
  await d.page.waitForTimeout(800);
  if (PART === 'card') {   /* FIGHT SCREEN 9: the laptop's card, his man then one of theirs picked */
    for (let i = 0; i < 160; i++) { if (await d.page.evaluate(() => { const u = FIGHT.current(); return !!u && crewControlled(u) && !UI.anim.length && !FIGHT.S.over; })) break; await d.page.waitForTimeout(250); }
    W.card = [];
    for (const side of ['you', 'them']) for (const st of STATES) {
      const r = await d.page.evaluate(([side, st]) => { const u = FIGHT.current(), t = side === 'you' ? u : FIGHT.S.units.filter(v => v.side === 'them' && FIGHT.onField(v) && FIGHT.sideSees('you', v))[0];
        if (!t) return { none: true }; UI.pend = side === 'you' ? null : { target: t, pv: FIGHT.preview(u, t) }; t.morale = st; hud();
        const e = document.getElementById('cnerve'), b = e.getBoundingClientRect(), f = document.getElementById('face').getBoundingClientRect();
        return { side, state: st, who: t.name, card: document.getElementById('cnm').textContent, nv: e.hidden ? null : e.dataset.s, pic: /data:image\/svg/.test(e.style.backgroundImage), say: e.getAttribute('aria-label'),
          onFace: !e.hidden && b.width > 6 && b.right >= f.right - 2 && b.top <= f.top + 2 && b.left < f.right && b.bottom > f.top }; }, [side, st]);
      W.card.push(r);
      if (st === 'Wavering' && side === 'you') { const c = await d.page.evaluate(() => { const r = document.getElementById('card').getBoundingClientRect(); return { x: Math.max(0, r.x - 6), y: Math.max(0, r.y - 6), width: r.width + 12, height: r.height + 12 }; }); await d.page.screenshot({ path: path.join(OUT, WAY + '_card_wavering.png'), clip: c }); }
    }
    await d.page.evaluate(() => { UI.pend = null; });
    log('card', JSON.stringify(W.card.map(c => c.side + ' ' + c.state + '->' + c.nv + (c.onFace ? '' : '(off)'))));
  } else if (PART === 'staged') {
    W.set = await d.page.evaluate(() => { const S = ['Confident', 'Wavering', 'Breaking', 'Fleeing', 'Steady', 'Steady'], out = [];
      ['you', 'them'].forEach(side => FIGHT.S.units.filter(v => v.side === side && FIGHT.onField(v) && FIGHT.fighter(v)).slice(0, 6).forEach((v, i) => { v.morale = S[i]; out.push({ id: v.id, name: v.name, side, state: S[i] }); }));
      /* the camera on the whole board, near enough that every man's bars are drawn */
      UI.zoom = Math.max(UI.far, Math.min(UI.max, UI.near || UI.zoom)); return out; });
    await d.page.waitForTimeout(700);
    W.marks = await d.page.evaluate(() => { const now = performance.now(); return FIGHT.S.units.filter(v => FIGHT.onField(v) && FIGHT.fighter(v)).map(v => ({ id: v.id, side: v.side, state: v.morale,
      bars: !!(v._bar && now - v._bar.at < 400), mark: v._nerve && now - v._nerve.at < 400 ? v._nerve.state : null, at: v._nerve ? [Math.round(v._nerve.x), Math.round(v._nerve.y)] : null, bar: v._bar ? [Math.round(v._bar.x), Math.round(v._bar.y)] : null })); });
    await d.page.screenshot({ path: path.join(OUT, WAY + '_staged.png') });
    log('staged', JSON.stringify(W.marks.map(m => m.side[0] + ':' + m.state + '->' + m.mark + (m.bars ? '' : '(no bars)'))));
  } else {
    W.frames = await d.page.evaluate(() => new Promise(res => { const t0 = performance.now(), seen = {}, bad = [], n = { frames: 0, marked: 0, steady: 0, states: {} };
      const f = (now) => { n.frames++;
        FIGHT.S.units.forEach(v => { if (!FIGHT.onField(v) || !v._bar || now - v._bar.at > 60) return;   /* drawn this frame with its bars */
          const m = v._nerve && now - v._nerve.at <= 60 ? v._nerve.state : null;
          /* COMBAT FOURTEEN (rule 591(c), newest wins): a Steady man wears the quiet face too; a man with no nerve (immune) none */
          const none = v.morale === 'Unbreakable' || v.resolve === null || v.resolve === undefined || (v.immune && v.immune.indexOf('Morale') >= 0) || v.decoy;   /* DOGS ONE (rule 603) and FIGHT SCREEN 13 (rule 605(b)): a dog wears his nerve like a man */
          if (none) { if (m) bad.push([Math.round(now - t0), v.id, v.morale, m]); }
          else if (v.morale === 'Steady') { n.steady++; if (m !== 'Steady') bad.push([Math.round(now - t0), v.id, v.morale, m]); }
          else { n.marked++; n.states[v.morale] = (n.states[v.morale] | 0) + 1; if (m !== v.morale) bad.push([Math.round(now - t0), v.id, v.morale, m]); } });
        if (now - t0 < 40000 && !FIGHT.S.over) requestAnimationFrame(f); else res({ n, bad: bad.slice(0, 40), badN: bad.length, over: FIGHT.S.over }); };
      requestAnimationFrame(f); }));
    log('auto', JSON.stringify(W.frames));
  }
  fs.writeFileSync(path.join(OUT, 'nerve.json'), JSON.stringify(W, null, 1));
  log('errors', errs.length, errs.slice(0, 2).join(' | '));
  await d.close();
})().catch(e => { console.error('FAILED', e && e.stack || e); process.exit(1); });
