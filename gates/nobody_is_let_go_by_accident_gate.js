/* NOBODY IS LET GO BY ACCIDENT  (CREW TWO 12/16/26, VAMILY rule 670(b), ask row 1311)

   PAOLO 12/16: 'you made me accidentally kick two of my fucking veterans and I can't get them back... I had a recruiter on me and because
   I couldn't hire anyone else and there's no easy dismissal... when I click on [her] it doesn't treat it like a full person so I'm trying
   to dismiss her and it was really the options of someone else because they were both highlighted bro you just made me kick two fucking
   veterans out of my crew'.

   MEASURED BEFORE (his late save, the phone upright, records/BOHEMIA_CREW_TWO_NOBODY_LET_GO_BY_ACCIDENT_12_16_26.md): a tap on RAUL then on
   the recruiter in CAMP drew HER card but left RAUL lit, RAUL'S PERKS under her card, and the phone's STATS / INVENTORY / DISMISS were
   RAUL's (they read the man picked, S.sel, which a camp tap never moved): DISMISS then NOTHING let RAUL go.

   On the DEMO through the one driver, his late save (day 52, his company and nine hired veterans), the recruiter and the cook in his camp,
   the crew screen opened by the phone's CREW, every press a finger on the glass or the phone; at the phone upright, on its side, and the
   1920x1080 laptop (screen law 17):
     L1 ONE PICK: RAUL, then the recruiter: exactly one lit, her; none of the line lit; the phone's keys carry no STATS or INVENTORY and its
        DISMISS is hers (data-who); the man's perk tree is off the glass
     L2 THE QUESTION NAMES HER: the phone's DISMISS asks LET YOLANDA GO? on the phone, with her face and LEVEL; YES and KEEP HER the keys
     L3 YES ACTS ON HER ALONE: the camp loses the recruiter and only her; every man of the company is still in it; nobody in the let-go list
     L4 NO OLD QUESTION SURVIVES A NEW PICK: RAUL's question open, then a tap on the cook: the phone no longer asks; no NOTHING, YES or PAY
        key anywhere; RAUL still in the company
     L5 A MAN'S LET-GO NAMES HIM AND TAKES HIM ALONE: THE ROAD KNIGHT picked, DISMISS asks LET THE ROAD KNIGHT GO? (his face, LEVEL), NOTHING:
        he alone is gone (the let-go list holds exactly him, the company one fewer)
     L6 A STALE PRESS ACTS ON NOBODY: THE BLADE's question open, the pick moved underneath it without a redraw (the old index fault), his
        NOTHING key pressed: nobody is let go
     L7 nothing thrown
   PLANTED (the phone upright, --plant or always on the first profile): P1 a camp tap that is not a pick (__PLANT_CAMP_NOT_A_PICK): L1 red; P2 the press
   never checked (__PLANT_PRESS_UNCHECKED): L6 red.
   node gates/nobody_is_let_go_by_accident_gate.js [profile ...] */
'use strict';
const path = require('path');
const ROOT = path.dirname(__dirname);
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { openCrew } = require(path.join(ROOT, 'tools/bohemia_open_the_crew.js'));
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];
const PROFILES = process.argv.slice(2).filter(a => !a.startsWith('--'));
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined ? '  [' + String(x).slice(0, 300) + ']' : '')); return g; };

async function session(profile, plant) {
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const d = await drive.open({ profile, fog: false, engage: false, arm });
  const fr = d.fr, page = d.page, errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function' && window.BohemiaCamp, null, { timeout: 180000 });
  await fr.evaluate(([H]) => {
    localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
    try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
    DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
    loopSettleBats(44000, 'late save');
    BohemiaCamp.hire('recruiter'); BohemiaCamp.hire('cook');
  }, [HIRES]);
  await page.waitForTimeout(2500);
  await openCrew(page, fr, { mouse: profile === 'widescreen' || profile === 'laptop' });
  let rf = null; for (let i = 0; i < 80 && !rf; i++) { rf = page.frames().find(f => /ROSTER_SCREEN/.test(f.url())); if (!rf) await page.waitForTimeout(250); }
  await rf.waitForFunction(() => window.BohemiaRosterScreen && BohemiaRosterScreen.state.crew.length > 8 && window.BohemiaCrewCamp, null, { timeout: 30000 });
  await page.waitForTimeout(1200);
  if (plant === 'P1') await rf.evaluate(() => { window.__PLANT_CAMP_NOT_A_PICK = true; });
  if (plant === 'P2') await rf.evaluate(() => { window.__PLANT_PRESS_UNCHECKED = true; });
  const fb = await (await rf.frameElement()).boundingBox();
  /* a finger on the phone sizes, the mouse on the laptop (no touch screen there) */
  async function tapAt(x, y) { try { await page.touchscreen.tap(x, y); } catch (e) { await page.mouse.click(x, y); } }
  const tapCell = async (sel) => { const c = await rf.evaluate((s) => { const e = document.querySelector(s); if (!e) return null; e.scrollIntoView({ block: 'nearest', inline: 'nearest' }); const r = e.getBoundingClientRect(); return r.width > 0 ? { x: r.x + r.width / 2, y: r.y + r.height / 2 } : null; }, sel); if (!c) return false; await tapAt(fb.x + c.x, fb.y + c.y); await page.waitForTimeout(800); return true; };
  const manCell = (name) => rf.evaluate((n) => { const i = BohemiaRosterScreen.state.crew.findIndex(m => m.name === n); return i; }, name);
  const st = () => rf.evaluate(() => { const S = BohemiaRosterScreen.state; return { sel: S.sel, selName: (S.crew[S.sel] || {}).name, camp: BohemiaCrewCamp.selected(),
    lit: [...document.querySelectorAll('.cell.sel')].map(e => e.dataset.man != null ? 'man:' + e.dataset.man : e.dataset.camp ? 'camp:' + e.dataset.camp : '?'),
    tree: (() => { const t = document.getElementById('tree'); return !!t && !t.hidden && t.getBoundingClientRect().height > 0; })(),
    crew: S.crew.map(m => m.name), walked: (JSON.parse(localStorage.getItem('bohemia.walked.v1') || '[]') || []).filter(w => w && w.dismissed).map(w => w.name), camp_ret: BohemiaCamp.retinue() }; });
  const phone = () => page.evaluate(() => { const c = document.querySelector('#bohphone .crewp .cman'); const keys = [...document.querySelectorAll('#bohphone .crewp .ctabs button')].filter(b => b.getBoundingClientRect().width > 0).map(b => b.textContent.trim());
    return { keys, b: c ? c.querySelector('b').textContent : '', em: c ? c.querySelector('em').textContent : '', asking: !!c && c.classList.contains('asking'), face: !!(c && c.querySelector('img.askface') && c.querySelector('img.askface').style.display !== 'none' && c.querySelector('img.askface').naturalWidth > 0) }; });
  const press = async (txt) => { const b = await page.evaluate((t) => { const e = [...document.querySelectorAll('#bohphone .crewp .ctabs button')].find(x => x.textContent.trim() === t && x.getBoundingClientRect().width > 0); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }, txt); if (!b) return false; await tapAt(b.x, b.y); await page.waitForTimeout(900); return true; };
  const viewsWho = () => rf.evaluate(() => [...document.querySelectorAll('#views button')].map(b => (b.id || b.textContent) + (b.dataset.who ? '=' + b.dataset.who : '')));
  return { d, page, fr, rf, errs, tapAt, tapCell, manCell, st, phone, press, viewsWho };
}

async function legs(profile) {
  console.log('\n' + profile);
  let s;
  try { s = await session(profile); } catch (e) { ok(profile + ' the demo and his late save opened', false, String(e.message || e).slice(0, 200)); return; }
  const { d, tapCell, manCell, st, phone, press, viewsWho, rf, errs } = s;
  try {
    const raul = await manCell('RAUL'); const yol = await rf.evaluate(() => (BohemiaCrewCamp && BohemiaCamp ? (BohemiaCamp.staff().find(p => p.id === 'recruiter') || {}).name : null));
    await tapCell('[data-man="' + raul + '"]'); await tapCell('[data-camp="recruiter"]');
    let a = await st(), ph = await phone(), vw = await viewsWho();
    ok(profile + ' L1 one pick: only the recruiter lit, nobody of the line', a.lit.length === 1 && a.lit[0] === 'camp:recruiter', JSON.stringify(a.lit));
    ok(profile + ' L1 the phone carries her DISMISS, never his STATS or INVENTORY', ph.keys.indexOf('STATS') < 0 && ph.keys.indexOf('INVENTORY') < 0 && ph.keys.indexOf('DISMISS') >= 0 && vw.some(v => v === 'campdismiss=' + yol), JSON.stringify(ph.keys) + ' ' + JSON.stringify(vw));
    ok(profile + ' L1 the man\'s perk tree is off the glass', !a.tree);
    await press('DISMISS'); ph = await phone();
    ok(profile + ' L2 the phone asks LET YOLANDA GO? with her face and her level', ph.asking && /^LET YOLANDA GO\?$/.test(ph.b) && /LEVEL \d/.test(ph.em) && ph.face, JSON.stringify(ph));
    ok(profile + ' L2 its keys are YES and KEEP HER', ph.keys.indexOf('YES') >= 0 && ph.keys.indexOf('KEEP HER') >= 0 && ph.keys.indexOf('NOTHING') < 0, JSON.stringify(ph.keys));
    const before = (await st()).crew.slice();
    await press('YES'); a = await st();
    ok(profile + ' L3 YES: the camp lost the recruiter and only her', a.camp_ret.indexOf('recruiter') < 0 && a.camp_ret.indexOf('cook') >= 0, JSON.stringify(a.camp_ret));
    ok(profile + ' L3 every man of the company is still in it, nobody let go', JSON.stringify(a.crew) === JSON.stringify(before) && a.walked.length === 0, a.crew.length + ' ' + JSON.stringify(a.walked));
    await tapCell('[data-man="' + raul + '"]'); await press('DISMISS'); ph = await phone();
    ok(profile + ' L4 (set-up) RAUL\'s question open on the phone', /^LET RAUL GO\?$/.test(ph.b) && ph.face, JSON.stringify(ph));
    await tapCell('[data-camp="cook"]'); ph = await phone(); a = await st();
    ok(profile + ' L4 a tap on the cook drops RAUL\'s question: the phone does not ask, no NOTHING / YES / PAY key', !ph.asking && !ph.keys.some(k => /^(NOTHING|YES|PAY\b|KEEP HIM)/.test(k)) && a.camp === 'cook' && a.lit.length === 1, JSON.stringify(ph) + ' ' + JSON.stringify(a.lit));
    ok(profile + ' L4 RAUL is still in the company', a.crew.indexOf('RAUL') >= 0 && a.walked.length === 0, JSON.stringify(a.walked));
    const rk = await manCell('THE ROAD KNIGHT'); await tapCell('[data-man="' + rk + '"]');
    a = await st(); ok(profile + ' L5 (set-up) a tap on THE ROAD KNIGHT drops the cook: he alone is lit', a.camp == null && a.lit.length === 1 && a.lit[0] === 'man:' + rk, JSON.stringify(a.lit));
    await press('DISMISS'); ph = await phone();
    ok(profile + ' L5 the phone asks LET THE ROAD KNIGHT GO? with his face and LEVEL', /^LET THE ROAD KNIGHT GO\?$/.test(ph.b) && /LEVEL \d/.test(ph.em) && ph.face, JSON.stringify(ph));
    const n0 = a.crew.length; await press('NOTHING'); a = await st();
    ok(profile + ' L5 NOTHING: he alone is gone', a.walked.length === 1 && a.walked[0] === 'THE ROAD KNIGHT' && a.crew.length === n0 - 1 && a.crew.indexOf('THE ROAD KNIGHT') < 0, JSON.stringify(a.walked) + ' ' + a.crew.length);
    const bl = await manCell('THE BLADE'); await tapCell('[data-man="' + bl + '"]'); await press('DISMISS');
    const moved = await rf.evaluate(() => { const S = BohemiaRosterScreen.state, b = document.getElementById('letgo'); if (!b) return 'no key'; const was = S.crew[S.sel].name; S.sel = S.crew.findIndex(m => m.name === 'THE GUN FOR HIRE'); S.ask = S.sel; b.click(); return was; });
    a = await st();
    ok(profile + ' L6 a stale NOTHING (the pick moved under it) lets nobody go', moved === 'THE BLADE' && a.walked.length === 1 && a.crew.indexOf('THE GUN FOR HIRE') >= 0 && a.crew.indexOf('THE BLADE') >= 0, moved + ' ' + JSON.stringify(a.walked));
    ok(profile + ' L7 nothing thrown', errs.length === 0, JSON.stringify(errs.slice(0, 3)));
  } catch (e) { ok(profile + ' the legs ran', false, String(e.stack || e).slice(0, 300)); }
  await d.close();
}

async function planted() {
  console.log('\nPLANTED (phone_portrait)');
  for (const P of ['P1', 'P2']) {
    let s; try { s = await session('phone_portrait', P); } catch (e) { ok(P + ' opened', false, String(e).slice(0, 200)); continue; }
    const { d, tapCell, manCell, st, rf } = s;
    try {
      if (P === 'P1') {
        const raul = await manCell('RAUL'); await tapCell('[data-man="' + raul + '"]'); await tapCell('[data-camp="recruiter"]');
        const a = await st(); const red = !(a.lit.length === 1 && a.lit[0] === 'camp:recruiter');
        ok('P1 a camp tap that is not a pick turns L1 red (two lit, or the man lit)', red, JSON.stringify(a.lit));
      } else {
        const bl = await manCell('THE BLADE'); await tapCell('[data-man="' + bl + '"]');
        await s.press('DISMISS');
        await rf.evaluate(() => { const S = BohemiaRosterScreen.state, b = document.getElementById('letgo'); S.sel = S.crew.findIndex(m => m.name === 'THE GUN FOR HIRE'); S.ask = S.sel; if (b) b.click(); });
        const a = await st(); const red = a.walked.length > 0;
        ok('P2 the press never checked turns L6 red (a man let go by a stale key)', red, JSON.stringify(a.walked));
      }
    } catch (e) { ok(P + ' ran', false, String(e).slice(0, 200)); }
    await d.close();
  }
}

(async () => {
  const profs = PROFILES.length ? PROFILES : ['phone_portrait', 'phone_landscape', 'widescreen'];
  for (const p of profs) await legs(p);
  if (!PROFILES.length || process.argv.includes('--plant')) await planted();
  console.log('\n' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
