#!/usr/bin/env node
/* ============================================================================
   FIGHT SCREEN 8: THE SWAP SAYS SWAP (12/6/26; VAMILY rule 520(a), Paolo 12/6: 'Is it easy to switch weapons mid combat or is it
   painful or is it some tiny ass button?').
   MEASURED BEFORE (BUILD 12/6e, the demo, his phone upright): a weapon in a man's bag showed on the phone as a 24 point square with the
   bag's picture and '4 AP'; its word SWAP and the weapon's name lived only in the hover title ('SWAP: PISTOL'), which a phone never
   shows (EYES 6, row 875's twin). The start crew's bags are empty, so the fight shows nothing, and nothing said how to pack one.
   Opens the real demo, meets a road crew through the map's own contact, and on his turn:
     none   the start crew's bags as the crew screen hands them: what the phone shows for a swap (nothing, with empty bags)
     one    a real weapon off the board laid in his first bag: the phone's big row, its well's word and name
     two    a second in his other bag: the second swap (the big row full) a wide well in the skills, its word and name
     press  a finger on the big row's SWAP: the weapon in his hands, his AP before and after, the line on the glass
   and opens the crew screen on its own: an empty bag slot's words, and what a tap on it says.
   node tools/bohemia_fight_screen_the_swap.js <phone|side|laptop> <out>     BEFORE=<sha>: that build's fight, phone and crew screen.
   SWAP_PLANT=1: the phone served without the weapon's name
   and the wide well, the crew screen without its SPARE, so the gate can see itself fail.
   Writes <out>/swap.json and <out>/shots/*.png.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), http = require('http');
const ROOT = path.join(__dirname, '..');
const WAY = process.argv[2] || 'phone', OUT = process.argv[3] || '/tmp/fight_swap';
for (const d of ['', 'shots']) fs.mkdirSync(path.join(OUT, d), { recursive: true });
const { open, roadFightOffTheTown } = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), a.join(' '));
const serve = {}, PLANT = !!process.env.SWAP_PLANT;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'swapplant-'));
const cut = (f, a, b) => { const src = fs.readFileSync(path.join(ROOT, f), 'utf8');
  if (src.indexOf(a) < 0) throw new Error('SWAP_PLANT: ' + f + ' no longer carries its line: ' + a.slice(0, 60));
  const o = path.join(tmp, path.basename(f)); fs.writeFileSync(o, (fs.existsSync(o) ? fs.readFileSync(o, 'utf8') : src).split(a).join(b)); serve['/' + f] = o; };
/* BEFORE=<sha>: the fight, the phone and the crew screen as they were at that build (the VOTE card's left side) */
if (process.env.BEFORE) for (const f of ['slices/bohemia_phone.js', 'slices/BOHEMIA_FIGHT.html', 'slices/BOHEMIA_ROSTER_SCREEN.html']) {
  const o = path.join(tmp, 'before_' + path.basename(f)); fs.writeFileSync(o, require('child_process').execSync('git show ' + process.env.BEFORE + ':' + f, { cwd: ROOT, maxBuffer: 64 << 20 })); serve['/' + f] = o; }
if (PLANT) {
  cut('slices/bohemia_phone.js', "if (a.what) { var nm = el('span', 'nm'); nm.textContent = a.what; b.appendChild(nm); }", '');
  cut('slices/bohemia_phone.js', "var wide = a.kind === 'bag' && a.word;", 'var wide = false;');
  cut('slices/BOHEMIA_ROSTER_SCREEN.html', "else if(BAG_GEAR.indexOf(sl) >= 0){", 'else if(false){');
}
/* the crew screen alone (its own page, a phone upright): an empty bag slot and a tap on it */
const crewScreen = (browser) => new Promise((res) => {
  const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); const f = serve[u] || path.join(ROOT, u);
    fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); return; }
      r.writeHead(200, { 'content-type': { '.html': 'text/html', '.js': 'application/javascript', '.json': 'application/json', '.png': 'image/png', '.css': 'text/css' }[path.extname(f)] || 'application/octet-stream' }); r.end(b); }); });
  srv.listen(0, async () => {
    const out = { errs: [] };
    try {
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
      const p = await ctx.newPage(); p.on('pageerror', e => out.errs.push(String(e && e.message || e)));
      await p.goto('http://127.0.0.1:' + srv.address().port + '/slices/BOHEMIA_ROSTER_SCREEN.html');
      for (let i = 0; i < 40; i++) { if (await p.evaluate(() => document.querySelectorAll('.gslot[data-slot=bag1]').length > 0).catch(() => false)) break; await p.waitForTimeout(250); }
      await p.waitForTimeout(600);
      out.slots = await p.evaluate(() => [...document.querySelectorAll('.gslot')].map(d => ({ slot: d.dataset.slot, text: (d.textContent || '').trim(), aria: d.getAttribute('aria-label') || '' })));
      await p.evaluate(() => { const d = document.querySelector('.gslot[data-slot=bag1]'); if (d) d.click(); });
      await p.waitForTimeout(500);
      out.said = await p.evaluate(() => (document.getElementById('said') || {}).textContent || '');
      await p.screenshot({ path: path.join(OUT, 'shots', 'crew_bag.png') });
      await ctx.close();
    } catch (e) { out.err = String(e).slice(0, 200); }
    srv.close(); res(out);
  });
});
(async () => {
  const d = await open({ profile: WAY === 'phone' ? 'phone_portrait' : WAY === 'side' ? 'phone_landscape' : 'laptop', serve });
  const p = d.page, errs = []; p.on('pageerror', e => errs.push(String(e && e.message || e)));
  const W = { way: WAY, plant: PLANT, errs };
  const done = () => { fs.writeFileSync(path.join(OUT, 'swap.json'), JSON.stringify(W, null, 1)); };
  W.crew = await crewScreen(d.browser || p.context().browser());
  log('crew', JSON.stringify({ bag: (W.crew.slots || []).filter(s => /^bag/.test(s.slot)), said: W.crew.said }));
  const f = await roadFightOffTheTown(d);
  if (!f) { W.noFight = true; done(); await d.close(); return; }
  for (let i = 0; i < 80; i++) { const s = await f.evaluate(() => ({ dep: !!FIGHT.S.deploy, round: FIGHT.S.round })); if (!s.dep && s.round) break; if (s.dep) await f.evaluate(() => { try { fightNow(); } catch (e) {} }); await p.waitForTimeout(400); }
  const myTurn = async () => { for (let i = 0; i < 160; i++) { const m = await f.evaluate(() => { const u = FIGHT.current(); return !!u && crewControlled(u) && !UI.anim.length && !FIGHT.S.over; }); if (m) return true;
    if (await f.evaluate(() => !!FIGHT.S.over)) return false; await p.waitForTimeout(250); } return false; };
  for (let i = 0; i < 80; i++) { if (await p.evaluate(() => !!document.querySelector('#bohphone.on .fight.on') && !document.querySelector('#bohphone .cmb.on')).catch(() => false)) break; await p.waitForTimeout(250); }
  if (!(await myTurn())) { W.noTurn = true; done(); await d.close(); return; }
  await p.waitForTimeout(800);
  /* what the phone shows: every well and square, its words, where it is drawn, on top or not */
  const phone = () => p.evaluate(() => { const ph = document.getElementById('bohphone'); if (!ph) return null;
    const one = (b) => { const r = b.getBoundingClientRect(), h = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
      return { cls: b.className, word: ((b.querySelector('b') || {}).textContent || ''), name: ((b.querySelector('.nm') || {}).textContent || ''), ap: ((b.querySelector('i') || {}).textContent || ''),
        title: b.title || '', x: +(r.x + r.width / 2).toFixed(1), y: +(r.y + r.height / 2).toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1), top: !!h && b.contains(h), off: !!b.disabled }; };
    return { big: [...ph.querySelectorAll('.fight .abig .bg')].filter(b => b.getBoundingClientRect().width).map(one), skills: [...ph.querySelectorAll('.fight .ab .sk')].filter(b => b.getBoundingClientRect().width && b.getAttribute('aria-label') !== 'empty').map(one) }; });
  const him = () => f.evaluate(() => { const u = FIGHT.current(); return { id: u.id, name: u.name, weapon: u.weapon && u.weapon.id, weaponName: u.weapon ? armName(u, u.weapon) : '', ap: u.ap,
    bag: (u.bag || []).map(w => w ? { id: w.id, name: bagName(u, w).toUpperCase() } : null), say: (document.getElementById('say') || {}).textContent || '' }; });
  W.none = { him: await him(), phone: await phone(), crew: await f.evaluate(() => FIGHT.S.units.filter(v => v.side === 'you' && FIGHT.fighter(v)).map(v => ({ name: v.name, bag: (v.bag || []).filter(Boolean).length, handed: !v.bagKit }))) };
  log('none', JSON.stringify({ crew: W.none.crew, big: W.none.phone && W.none.phone.big.map(b => b.word), skills: W.none.phone && W.none.phone.skills.length }));
  await p.screenshot({ path: path.join(OUT, 'shots', WAY + '_none.png') });
  /* a real weapon off the board, not the one in his hands, in his bag (the crew screen's way: handed, not the kit) */
  const lay = (n) => f.evaluate((n) => { const u = FIGHT.current(), mine = u.weapon && u.weapon.id;
    const pool = []; FIGHT.S.units.forEach(v => { if (v !== u && v.weapon && !v.weapon.fists && v.weapon.id !== mine && !pool.some(w => w.id === v.weapon.id)) pool.push(v.weapon); });
    if (!pool.length) return null; u.bag = n === 1 ? [pool[0]] : [pool[0], pool[1] || pool[0]]; u.bagKit = false; u.bagState = [];
    const sk = document.getElementById('skills'); if (sk) sk.dataset.key = ''; hud(); return u.bag.map(w => w.id); }, n);
  W.one = { laid: await lay(1) }; await p.waitForTimeout(900); W.one.him = await him(); W.one.phone = await phone();
  await p.screenshot({ path: path.join(OUT, 'shots', WAY + '_one.png') });
  log('one', JSON.stringify({ laid: W.one.laid, big: W.one.phone && W.one.phone.big.map(b => b.word + '/' + b.name + '/' + b.ap) }));
  W.two = { laid: await lay(2) }; await p.waitForTimeout(900); W.two.him = await him(); W.two.phone = await phone();
  await p.screenshot({ path: path.join(OUT, 'shots', WAY + '_two.png') });
  log('two', JSON.stringify({ laid: W.two.laid, big: W.two.phone && W.two.phone.big.map(b => b.word + '/' + b.name), skills: W.two.phone && W.two.phone.skills.map(b => b.cls + ':' + b.word + '/' + b.name) }));
  /* a finger on the big row's SWAP */
  await lay(1); await p.waitForTimeout(900);
  const ph = await phone(), sw = ph && (ph.big.find(b => /\bbag\b/.test(b.cls)) || ph.skills.find(b => /\bwide\b/.test(b.cls)));   /* the big row's SWAP, else (the big row full of the weapon's own) the wide one */
  W.press = { before: await him(), well: sw || null };
  if (sw && sw.top) { await p.touchscreen.tap(sw.x, sw.y); await p.waitForTimeout(900); }
  W.press.after = await him();
  log('press', JSON.stringify({ well: sw && (sw.word + ' ' + sw.name), from: W.press.before.weapon, to: W.press.after.weapon, ap: [W.press.before.ap, W.press.after.ap], say: W.press.after.say }));
  await p.screenshot({ path: path.join(OUT, 'shots', WAY + '_pressed.png') });
  W.cost = await f.evaluate(() => R('ap.swap_item'));
  done(); log('errors', errs.length, errs.slice(0, 2).join(' | '));
  await d.close();
})().catch(e => { console.error('FAILED', e && e.stack || e); process.exit(1); });
