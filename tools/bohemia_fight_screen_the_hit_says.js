#!/usr/bin/env node
/* ============================================================================
   FIGHT SCREEN 8: A HIT SAYS WHAT IT DID (12/6/26; VAMILY rule 517(a), ask row 926; Paolo 12/5: 'in Battle Brothers you're not
   seeing like a -12 damage done... I'm seeing -6, -12, that's not how Battle Brothers is').
   MEASURED BEFORE (BUILD 12/6g): the tag over a struck man said '-' + the health alone; the attack event carried the armour too.
   Opens the real demo, meets a road crew through the map's own contact, and:
     staged  on his turn, three blows laid on the fight's own queue at a man of theirs (the weight tool's way): one into his helmet
             (armour 45, health 12), one into his body armour (armour 30, health 6), one into bare skin (armour 0, health 9); the tag
             read and photographed at its landing
     auto    the fight played on AUTO to its end: every tag the glass showed (its armour, its health, its words), paired with the attack
             event it came from in the fight's own log (S.log)
   node tools/bohemia_fight_screen_the_hit_says.js <phone|side|laptop> <out>     HIT_PLANT=1: the tag served as before (the health
   alone), so the gate can see itself fail.  BEFORE=<sha>: that build's fight page (the VOTE card's left side).
   Writes <out>/hit.json and <out>/shots/*.png.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os');
const ROOT = path.join(__dirname, '..');
const WAY = process.argv[2] || 'phone', OUT = process.argv[3] || '/tmp/fight_hit_says';
for (const d of ['', 'shots']) fs.mkdirSync(path.join(OUT, d), { recursive: true });
const { open, roadFightOffTheTown } = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), a.join(' '));
const serve = {}, tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'hitsays-'));
if (process.env.BEFORE) { const o = path.join(tmp, 'before_fight.html'); fs.writeFileSync(o, require('child_process').execSync('git show ' + process.env.BEFORE + ':slices/BOHEMIA_FIGHT.html', { cwd: ROOT, maxBuffer: 64 << 20 })); serve['/slices/BOHEMIA_FIGHT.html'] = o; }
if (process.env.HIT_PLANT) {
  const src = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_FIGHT.html'), 'utf8'), a = "{ hp: e.hp, armour: e.armour || 0, head: !!e.head }";
  if (src.indexOf(a) < 0) throw new Error('HIT_PLANT: the fight no longer carries its line');
  const o = path.join(tmp, 'BOHEMIA_FIGHT.html'); fs.writeFileSync(o, src.split(a).join("'-' + e.hp")); serve['/slices/BOHEMIA_FIGHT.html'] = o;
}
(async () => {
  const d = await open({ profile: WAY === 'phone' ? 'phone_portrait' : WAY === 'side' ? 'phone_landscape' : 'laptop', serve });
  const p = d.page, errs = []; p.on('pageerror', e => errs.push(String(e && e.message || e)));
  const W = { way: WAY, plant: !!process.env.HIT_PLANT, errs };
  const done = () => { fs.writeFileSync(path.join(OUT, 'hit.json'), JSON.stringify(W, null, 1)); };
  const f = await roadFightOffTheTown(d);
  if (!f) { W.noFight = true; done(); await d.close(); return; }
  for (let i = 0; i < 80; i++) { const s = await f.evaluate(() => ({ dep: !!FIGHT.S.deploy, round: FIGHT.S.round })); if (!s.dep && s.round) break; if (s.dep) await f.evaluate(() => { try { fightNow(); } catch (e) {} }); await p.waitForTimeout(400); }
  const myTurn = async () => { for (let i = 0; i < 160; i++) { const m = await f.evaluate(() => { const u = FIGHT.current(); return !!u && crewControlled(u) && !UI.anim.length && !FIGHT.S.over; }); if (m) return true;
    if (await f.evaluate(() => !!FIGHT.S.over)) return false; await p.waitForTimeout(250); } return false; };
  if (!(await myTurn())) { W.noTurn = true; done(); await d.close(); return; }
  await p.waitForTimeout(800);
  /* every change of the tag: its words, its two numbers, whose it is, its pictures */
  await f.evaluate(() => { window.__HS = []; const el = document.getElementById('num');
    new MutationObserver(() => { const ar = el.querySelector('i.ar'), hp = el.querySelector('i.hp');
      window.__HS.push({ t: Math.round(performance.now()), id: UI.tag && UI.tag.id, text: el.textContent, armour: el.dataset.armour, hp: el.dataset.hp, head: el.dataset.head,
        ar: ar ? { text: ar.textContent, pic: !!ar.querySelector('img,svg'), head: ar.classList.contains('head') } : null, hpPart: hp ? { text: hp.textContent, pic: !!hp.querySelector('img') } : null }); })
      .observe(el, { childList: true, characterData: true, subtree: true }); });
  /* STAGED: three blows on the fight's own queue, each read at its landing */
  const blows = [{ k: 'helmet', armour: 45, hp: 12, head: true }, { k: 'body', armour: 30, hp: 6, head: false }, { k: 'skin', armour: 0, hp: 9, head: false }];
  W.staged = [];
  for (const b of blows) {
    await myTurn();
    const tag = await f.evaluate((b) => { const u = FIGHT.current(), t = FIGHT.S.units.filter(v => v.side !== u.side && FIGHT.onField(v)).sort((p, q) => Math.hypot(p.x - u.x, p.y - u.y) - Math.hypot(q.x - u.x, q.y - u.y))[0];
      if (!t) return null; window.__HS = [];
      UI.anim.push({ k: 'attack', e: { t: 'attack', id: u.id, to: t.id, hit: true, head: b.head, hp: b.hp, armour: b.armour, chance: 61, staged: true }, dur: beatMs() });
      return { to: t.id, name: t.name, beat: beatMs() }; }, b);
    if (!tag) break;
    await p.waitForTimeout(Math.round(tag.beat * 0.6));
    for (let i = 0; i < 40; i++) { if (await f.evaluate(() => window.__HS.some(h => h.hpPart || /^-\d+$/.test(h.text)))) break; await p.waitForTimeout(100); }   /* its landing (a slow box starts the blow late) */
    await p.waitForTimeout(120);
    const shot = path.join(OUT, 'shots', WAY + '_' + b.k + '.png');
    const r = await f.evaluate(() => { const el = document.getElementById('num'), q = el.getBoundingClientRect(); return { x: q.x, y: q.y, w: q.width, h: q.height, shown: getComputedStyle(el).display !== 'none' }; });
    const vp = p.viewportSize(), cx = Math.max(0, Math.min(vp.width - 220, r.x + r.w / 2 - 110)), cy = Math.max(0, Math.min(vp.height - 150, r.y + r.h / 2 - 60));
    await p.screenshot({ path: shot, clip: { x: cx, y: cy, width: 220, height: 150 } });   /* the tag and the man under it, at once (a whole phone's still outlasts the tag) */
    const fb = { x: cx, y: cy };
    W.staged.push({ blow: b, to: tag, tags: await f.evaluate(() => window.__HS.slice()), box: r, frame: fb });
    log('staged', b.k, JSON.stringify(W.staged[W.staged.length - 1].tags.slice(-1)[0] || null));
    await p.waitForTimeout(Math.round(tag.beat * 1.5));
    await f.evaluate(() => { UI.anim.length = 0; });
  }
  /* AUTO to the end: every tag the glass showed, against the fight's own log */
  await f.evaluate(() => { window.__HS = []; window.__LOG0 = FIGHT.S.log.length; });
  await f.evaluate(() => { try { document.getElementById('bauto').click(); } catch (e) {} });
  for (let i = 0; i < 360; i++) { if (await f.evaluate(() => !!FIGHT.S.over)) break; await p.waitForTimeout(500); }
  W.auto = await f.evaluate(() => ({ over: !!FIGHT.S.over, tags: window.__HS.filter(h => h.hpPart || /^-\d+$/.test(h.text)),
    blows: FIGHT.S.log.slice(window.__LOG0).filter(e => e.t === 'attack' && e.hit && e.skill !== 'Disarm').map(e => ({ to: e.to, hp: e.hp, armour: e.armour || 0, head: !!e.head })) }));
  log('auto', JSON.stringify({ over: W.auto.over, tags: W.auto.tags.length, blows: W.auto.blows.length, two: W.auto.tags.filter(t => +t.armour > 0).length, sample: W.auto.tags.slice(0, 4).map(t => t.text) }));
  done(); log('errors', errs.length, errs.slice(0, 2).join(' | '));
  await d.close();
})().catch(e => { console.error('FAILED', e && e.stack || e); process.exit(1); });
