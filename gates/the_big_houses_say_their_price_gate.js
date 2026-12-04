/* THE BIG HOUSES SAY THEIR PRICE  (UI SEVEN, 12/4/26; VAMILY rule 506(b); rules 433, 441, 495)

   PAOLO 12/1: 'in Battle Brothers the biggest, most important cities, the castle cities... you can't even get their quest until your
   renown, your clout, is at a certain level... You can still pull up to the city, do everything else, but you're not getting their quest
   because the important people don't think you're important enough to even talk to you.' Rule 506(b): 'the big places let him in, trade
   with him and hire to him, but their bosses' jobs open only at his clout (FOLLOWERS) rank, and the door says so in a face's mouth
   ('come back when people know your name'); small towns serve anybody.'

   THE PRICE IS JOBS' (slices/bohemia_board_shelf.js waits over records/target/bb/job_clout.json; its gates THE TOWNS' BOOK and A NAME FADES
   hold the numbers). THIS GATE HOLDS HOW IT READS (UI SEVEN, slices/bohemia_ui_materials.js bigHouse, bigHouseLine, plateLock,
   plateLockDraw, lockLabel; called by the map, his map's held finger, the phone's tap and the town's board):
     B1 ONE READING: every fortress of the valley answers bigHouse with the board's own waits() number and his FOLLOWERS; every town and
        camp answers null (small towns serve anybody); the words name the number and FOLLOWERS
     B2 THE MAP: standing at a fortress, its plate carries the red padlock and that number, and its name reads as before (the plate's
        words are townPlateText's); standing at a town, no padlock
     B3 THE HELD FINGER: a held finger on a fortress says THE BOSSES TALK AT n FOLLOWERS; on a town it does not
     B4 THE PHONE: in a fortress, the phone's padlock is up and its tap says THE BOSSES TALK AT n
     B5 THE TOWN: a fortress's board: its label wears the padlock with the same number, and while its bosses' work is shut its keeper says
        JOBS 4's refusal from his face (job_clout.json words.keeper_shut, read, not copied); a town's board wears no padlock
     B6 HIS NAME GROWS: at the number the price moves to the next one (the map and the board say it); past the last, the padlocks are
        gone; his FOLLOWERS put back
     B7 nothing threw
   PLANTED (the demo upright, the service worker off): bigHouse answers null and the label's padlock is never put on: the plate and the
   board go quiet (B1, B2, B5 red).
   node gates/the_big_houses_say_their_price_gate.js [demo|alpha] [phone_portrait|phone_landscape] [--no-plant] */
'use strict';
const path = require('path');
const ROOT = path.dirname(__dirname);
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined && x !== '' ? '  [' + String(x).slice(0, 420) + ']' : '')); return g; };
const ARGS = process.argv.slice(2);
const RUNS = [['demo', 'phone_portrait'], ['demo', 'phone_landscape'], ['alpha', 'phone_portrait']]
  .filter(r => (!ARGS.some(a => a === 'demo' || a === 'alpha') || ARGS.includes(r[0])) && (!ARGS.some(a => /^phone_/.test(a)) || ARGS.includes(r[1])));

/* in the map's frame */
const OPEN_TOWN = async (nm) => {
  try { loopClose(); } catch (e) {}
  const bs = ctBases(), b = bs[nm]; loopOpenTown({ name: nm, x: b.x | 0, y: b.y | 0, tier: mapTierOf(nm) });
  for (let i = 0; i < 40; i++) { await new Promise(r => setTimeout(r, 250)); try { const W = LOOP.frame.contentWindow; if (W.BohemiaSettlement && W.BohemiaSettlement.state && W.BohemiaSettlement.state.place && W.BohemiaSettlement.state.place.name === nm) break; } catch (e) {} }
  await new Promise(r => setTimeout(r, 900));
  try { const W = LOOP.frame.contentWindow; W.document.querySelectorAll('#arrive, .talk, #talk').forEach(el => { el.style.display = 'none'; }); } catch (e) {}
  return true;
};
const LEAVE = () => { try { loopClose(); } catch (e) {} return true; };
/* the board as he opens it, read */
const BOARD = async () => { const W = LOOP.frame.contentWindow; W.BohemiaSettlement._sheet('board'); await new Promise(r => setTimeout(r, 500));
  for (let i = 0; i < 20; i++) { const m = W.document.querySelector('#sbody .slots.waits img.lk'), q = m && m.getBoundingClientRect(); if (!m || (m.complete && m.naturalWidth > 0 && q.bottom <= W.innerHeight + 0.5)) break; await new Promise(r => setTimeout(r, 200)); }   /* a picture decodes later on a busy phone, and the sheet slides up into the glass */
  const D = W.document, who = D.querySelector('#sbody > .who'), lab = D.querySelector('#sbody .slots.waits'), im = lab && lab.querySelector('img.lk'), q = im ? im.getBoundingClientRect() : null;
  const S = W.BohemiaSettlement.state.place, WN = W.BohemiaBoardShelf.waits(S.name, S.tier, typeof W.buildDay === 'function' ? W.buildDay() : loopDay());
  return { says: who ? who.innerText.replace(/\s+/g, ' ') : null, keeperShut: WN && WN.shut && WN.words ? WN.words.keeper_shut : null, shut: !!(WN && WN.shut),
    label: lab ? lab.textContent : null, lock: !!(im && im.complete && im.naturalWidth > 0 && q.width >= 5 && q.left >= 0 && q.right <= W.innerWidth + 0.5 && q.bottom <= W.innerHeight + 0.5) }; };
/* stand at a place on the map and let a few frames draw: what the plates said */
const STAND = async (nm) => { try { loopClose(); } catch (e) {}
  /* leaving a town puts him at its gate once its screen is off the glass (TOWN_EXIT): let that land first, then stand him at this one */
  for (let i = 0; i < 20 && typeof mapUnderAPlace === 'function' && mapUnderAPlace(); i++) await new Promise(r => setTimeout(r, 150));
  await new Promise(r => setTimeout(r, 900)); try { TOWN_EXIT = null; } catch (e) {}
  const b = ctBases()[nm]; city.x = b.x | 0; city.y = b.y | 0; try { CITY_GLIDE.tx = null; } catch (e) {}   /* a cut, not a walk: the map's glide resets to where he stands */
  /* the map paints again once the town is off the glass: wait for a frame that drew this town's plate with today's price. A plate is read
     by the town's name at its head: its words can grow while he stands there ('CARAVANS · NEW WORK' the moment his name opens work) */
  const NM = String(nm).toUpperCase(), lk = townBosses(nm), mine = (L) => { const k = Object.keys(L || {}).find(t => t === NM || t.indexOf(NM + ' ') === 0); return k ? L[k] : null; };
  /* the map paints when something changes (its clock stopped, a cut is not a change it hears): ask it for a frame, as the glide does;
     a road crew near the place he is cut to can stop him with its card, and under that card the picture stands (CONTACT_DEAD): this
     gate reads plates, not contact, so the picture is let go each step (the card itself stays the game's) */
  for (let i = 0; i < 40; i++) { if ((city.x | 0) !== (b.x | 0) || (city.y | 0) !== (b.y | 0)) { city.x = b.x | 0; city.y = b.y | 0; try { CITY_GLIDE.tx = null; } catch (e) {} }   /* a town left at boot can put him at its gate late: stand him here again */
    try { CONTACT_DEAD.holding = false; } catch (e) {} try { if (MODE === 'city') render(); } catch (e) {} await new Promise(r => setTimeout(r, 200)); const L = (window.MAP_DREW && MAP_DREW.locks) || {}; if (i > 6 && (window.__MAP_PLATE_NAMES || []).some(t => t === NM || t.indexOf(NM + ' ') === 0) && (lk ? mine(L) === lk.need : mine(L) == null)) break; }
  return { lock: mine((window.MAP_DREW && MAP_DREW.locks) || {}), plates: (window.__MAP_PLATE_NAMES || []).slice(), plate: townPlateText(nm), hid: (window.MAP_NAMES || {}).hid | 0, under: typeof mapUnderAPlace === 'function' ? mapUnderAPlace() : null }; };
const HELD = (nm) => { const b = ctBases()[nm]; BohemiaHisMap.menu([b.x | 0, b.y | 0], 200, 300); const el = document.querySelector('#hismapmenu [data-k="bosses"]'), t = el ? el.textContent : null; try { BohemiaHisMap.close(); } catch (e) {} return t; };
const PHONE_TAP = async () => { const rd = document.querySelector('#bohphone .stat .rd3'); if (!rd) return { tip: null, lock: false };
  const lock = !!rd.querySelector('i.rk[data-k="lock"]'); rd.click(); await new Promise(r => setTimeout(r, 250)); const t = document.getElementById('bohroundtip'); return { tip: t ? t.innerText : null, lock }; };

async function walk(page, profile, plant) {
  const tag = page + ' ' + (profile === 'phone_portrait' ? 'upright' : 'on its side');
  console.log('\n' + tag + (plant ? ' PLANTED' : ''));
  let d; const errs = [];
  try {
    d = await drive.open({ profile, alpha: page === 'alpha', noWorker: !!plant, beforeGoto: plant ? async (cdp, pg) => {
      await pg.route(/bohemia_ui_materials\.js/, async route => { const r = await route.fetch(); const b = (await r.text()).replace('function bigHouse(name, tier, day) {', 'function bigHouse(name, tier, day) { return null;').replace("function lockLabel(label) { if (!label || label.querySelector('img.lk')) return label;", "function lockLabel(label) { return label;"); await route.fulfill({ response: r, body: b }); });
    } : null });
  } catch (e) { ok(tag + ': the page boots', false, String(e.message).slice(0, 160)); return; }
  const P = d.page, fr = d.fr; P.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  try {
    for (let i = 0; i < 160; i++) { if (await fr.evaluate(() => typeof MODE !== 'undefined' && MODE === 'city' && !!ctBases() && !!window.BohemiaBoardShelf && BohemiaBoardShelf.ready() && !!window.BohemiaRenown && typeof townBosses === 'function')) break; await P.waitForTimeout(500); }
    const keep = await fr.evaluate(() => BohemiaRenown.score());
    /* ---- B1 one reading ---- */
    const all = await fr.evaluate(() => { const d = loopDay(), h = (typeof homeMine === 'function' ? homeMine() : null);
      return Object.keys(ctBases()).filter(n => n !== h).map(n => { const t = mapTierOf(n), W = BohemiaBoardShelf.waits(n, t, d); return { n, t, w: W && W.need ? W.need : null, b: townBosses(n), line: townBossesLine(n) }; }); });
    const forts = all.filter(x => x.t === 'fortress'), smalls = all.filter(x => x.t !== 'fortress');
    ok(tag + ' B1 ONE READING: ' + forts.length + ' fortresses say the board\'s own price (' + forts.map(x => x.n + ' ' + (x.b && x.b.need)).join(', ') + '); ' + smalls.length + ' towns and camps say none',
      forts.length >= 1 && forts.every(x => x.w && x.b && x.b.need === x.w && x.b.have === keep && /THE BOSSES TALK AT \d+ FOLLOWERS/.test(x.line)) && smalls.every(x => x.b === null && x.line === ''), JSON.stringify(all.slice(0, 6)));
    const fort = (forts.find(x => x.w) || forts[0] || {}).n, town = (smalls.find(x => x.t === 'town') || smalls[0] || {}).n;
    /* ---- B2 the map ---- */
    const sf = await fr.evaluate(STAND, fort), st = await fr.evaluate(STAND, town);
    const fp = sf.plate, need = (forts.find(x => x.n === fort) || {}).w;
    ok(tag + ' B2 THE MAP: standing at ' + fort + ', its plate "' + fp + '" carries the padlock and ' + need + '; at ' + town + ', none',
      sf.lock === need && fp.indexOf(String(fort).toUpperCase()) === 0 && st.lock == null,
      JSON.stringify({ fort: sf, town: st }));
    if (!plant) {
      /* ---- B3 the held finger ---- */
      const hf = await fr.evaluate(HELD, fort), ht = await fr.evaluate(HELD, town);
      ok(tag + ' B3 THE HELD FINGER: on ' + fort + ' "' + hf + '"; on ' + town + ' nothing', !!hf && new RegExp('THE BOSSES TALK AT ' + need + ' FOLLOWERS').test(hf) && !ht, JSON.stringify({ hf, ht }));
    }
    /* ---- B5 the town (and B4 the phone, in the same town) ---- */
    await fr.evaluate(OPEN_TOWN, fort);
    let ph = null; for (let i = 0; i < 20; i++) { ph = await P.evaluate(PHONE_TAP); if (ph.lock && ph.tip) break; await P.waitForTimeout(250); }
    if (!plant) ok(tag + ' B4 THE PHONE: in ' + fort + ' the padlock is up and a tap says "' + (ph && ph.tip ? ph.tip.split('\n').filter(l => /BOSSES/.test(l))[0] : '') + '"', !!ph && ph.lock && new RegExp('THE BOSSES TALK AT ' + need + ' FOLLOWERS').test(ph.tip || ''), JSON.stringify(ph));
    const bf = await fr.evaluate(BOARD);
    await fr.evaluate(OPEN_TOWN, town);
    const bt = await fr.evaluate(BOARD);
    ok(tag + ' B5 THE TOWN: ' + fort + '\'s board, its keeper (JOBS 4) says "' + (bf.keeperShut || '') + '" and its label "' + bf.label + '" wears the padlock; ' + town + '\'s board, no padlock',
      bf.lock && new RegExp('AT ' + need + ' FOLLOWERS').test(bf.label || '') && (!bf.shut || (!!bf.keeperShut && (bf.says || '').indexOf(bf.keeperShut.slice(-30)) >= 0)) && !bt.lock,
      JSON.stringify({ bf, bt }));
    await fr.evaluate(LEAVE);
    if (plant) { try { await d.close(); } catch (e) {} return; }
    /* ---- B6 his name grows ---- */
    const steps = [];
    for (let k = 0; k < 4; k++) {
      const b = await fr.evaluate((n) => { const x = townBosses(n); return x ? x.need : null; }, fort);
      if (b == null) { if (!steps.length) steps.push({ at: await fr.evaluate(() => BohemiaRenown.score()), need: null }); break; }
      await fr.evaluate((n) => BohemiaRenown.add(n - BohemiaRenown.score(), 'gate: the big houses'), b);
      /* the map's price read where he stands, then the board's, before he leaves (leaving moves the world on: a step, a fade) */
      const s = await fr.evaluate(STAND, fort);
      const nx = await fr.evaluate((n) => { const x = townBosses(n), W = BohemiaBoardShelf.waits(n, 'fortress', loopDay()); return { b: x ? x.need : null, w: W && W.need ? W.need : null }; }, fort);
      await fr.evaluate(OPEN_TOWN, fort); const bb = await fr.evaluate(BOARD); await fr.evaluate(LEAVE);
      steps.push({ at: b, need: nx.b, waits: nx.w, plate: s.lock, lock: bb.lock, label: bb.label });
    }
    await fr.evaluate((k) => BohemiaRenown.add(k - BohemiaRenown.score(), 'gate: put back'), keep);
    const last = steps[steps.length - 1];
    ok(tag + ' B6 HIS NAME GROWS: ' + steps.map(s => s.at + ' -> ' + (s.need == null ? 'open' : s.need)).join(', ') + '; past the last the padlocks are gone',
      steps.length >= 2 && steps.slice(0, -1).every(s => s.need === s.waits && (s.need == null ? !s.plate && !s.lock : s.plate === s.need && s.lock && new RegExp('AT ' + s.need + ' ').test(s.label || ''))) && last.need == null && (await fr.evaluate(() => BohemiaRenown.score())) === keep,
      JSON.stringify(steps));
    ok(tag + ' B7 nothing threw', errs.length === 0, errs.slice(0, 3).join(' | '));
  } catch (e) { ok(tag + ': the walk ran', false, String(e.message).slice(0, 300)); }
  try { await d.close(); } catch (e) {}
}

(async () => {
  for (const [page, prof] of RUNS) await walk(page, prof, false);
  if (!ARGS.includes('--no-plant') && RUNS.some(r => r[0] === 'demo' && r[1] === 'phone_portrait')) {
    const kept = { pass, fail }; pass = 0; fail = 0;
    await walk('demo', 'phone_portrait', true);
    const bit = fail;
    pass = kept.pass; fail = kept.fail;
    ok('PLANTED: bigHouse answers null and the label wears no padlock: the map and the board go quiet (B1, B2, B5 red)', bit >= 3, bit + ' red');
  }
  console.log('\nTHE BIG HOUSES SAY THEIR PRICE: ' + pass + ' pass, ' + fail + ' fail');
  process.exit(fail ? 1 : 0);
})();
