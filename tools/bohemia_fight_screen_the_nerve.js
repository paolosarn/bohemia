#!/usr/bin/env node
/* ============================================================================
   FIGHT SCREEN 8: A MAN'S NERVE OVER HIM (12/6/26; FIGHT SCREEN 6's and 7's NEXT (1); the routine of 12/1: 'make a 10 to 13 man fight
   read clear and punchy on a phone (who is who, who is hurt, whose turn)').
   MEASURED BEFORE (BUILD 12/6zd): a man's morale showed as a word popped once when it changed and a fleeing man drawn faint; nothing stayed.
   node tools/bohemia_fight_screen_the_nerve.js <staged|auto> <laptop|phone> <out>
     staged  the fight page, six of his against six: two of his and two of theirs set to each state (CONFIDENT, WAVERING, BREAKING, FLEEING)
             and two STEADY; a frame drawn: every man's mark (its state, where), a still of the board
     auto    the same board on AUTO for 40 s at 2x: every frame, every man on the field: his state against his mark
   NERVE_PLANT=1: the fight served with the mark never drawn, so the gate can see itself fail.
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
if (process.env.NERVE_PLANT) { const src = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_FIGHT.html'), 'utf8'), a = 'const nm = NERVE_MARK[v.morale];';
  if (src.indexOf(a) < 0) throw new Error('NERVE_PLANT: the fight no longer carries its line'); const o = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'nerveplant-')), 'BOHEMIA_FIGHT.html');
  fs.writeFileSync(o, src.replace(a, 'const nm = null;')); serve['/slices/BOHEMIA_FIGHT.html'] = o; }
const g = (main, off, body, head) => ({ main, off, body: body || null, head: head || null, bag: [] });
const SIX = ['YOU', 'DESI', 'RAUL', 'LUPE', 'CHUY', 'TEO'].map((n, i) => ({ background: 'sellsword', name: n, main: i === 0, gear: g(['longsword', 'fighting_axe', 'hatchet', 'winged_mace', 'militia_spear', 'boar_spear'][i], i % 2 ? 'buckler' : null, 'riot_gear_jacket', 'football_helmet') }));
(async () => {
  const W = { part: PART, way: WAY, plant: !!process.env.NERVE_PLANT };
  const o = { seed: 13, kind: 'desert', company: SIX, cap: 12, formation: null, party: { count: 6, days: 3, difficulty: 1, faction: 'brigands' }, teach: false, deploy: false, auto: PART === 'auto', speed: 2 };
  const d = await open({ file: 'BOHEMIA_FIGHT.html', bare: true, profile: WAY, serve, arm: "try{localStorage.clear()}catch(e){}window.FIGHT_OPTS=" + JSON.stringify(o) + ';' });
  const errs = []; d.page.on('pageerror', e => errs.push(String(e && e.message || e))); W.errs = errs;
  await d.page.waitForFunction(() => typeof FIGHT_UI !== 'undefined' && FIGHT_UI.board && FIGHT.S && FIGHT.S.round, null, { timeout: 90000 });
  await d.page.waitForTimeout(800);
  if (PART === 'staged') {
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
          if (v.morale === 'Steady' || v.morale === 'Unbreakable') { n.steady++; if (m) bad.push([Math.round(now - t0), v.id, v.morale, m]); }
          else { n.marked++; n.states[v.morale] = (n.states[v.morale] | 0) + 1; if (m !== v.morale) bad.push([Math.round(now - t0), v.id, v.morale, m]); } });
        if (now - t0 < 40000 && !FIGHT.S.over) requestAnimationFrame(f); else res({ n, bad: bad.slice(0, 40), badN: bad.length, over: FIGHT.S.over }); };
      requestAnimationFrame(f); }));
    log('auto', JSON.stringify(W.frames));
  }
  fs.writeFileSync(path.join(OUT, 'nerve.json'), JSON.stringify(W, null, 1));
  log('errors', errs.length, errs.slice(0, 2).join(' | '));
  await d.close();
})().catch(e => { console.error('FAILED', e && e.stack || e); process.exit(1); });
