#!/usr/bin/env node
/* EVERY MAN IS DRAWN WHOLE (ARMS ONE 12/15/26, ask row 1196; Paolo 12/15 on his phone, a picture of a night fight in the desert, his
   men flat grey and red with no weapon in any hand: 'weapons arent loading in combat'; records/BOHEMIA_ARMS_ONE_EVERY_MAN_WHOLE_12_15_26.md).
   HIS LATE SAVE (the coordinator's seed: day 52, 44,000 batteries, ten killers), every man of his handed a real weapon BEFORE the fight
   opens (the fight's orders armed as the shell hands them: guns, a crossbow, one-handers, two-handers, a spear, a pike), a road fight,
   AUTO, and the men's pictures DROPPED (a share of the first asks of every man's picture file fail, a phone's lost fetch) and LATE
   (every one lands LATE_MS late, a phone's slow decode). Every draw of a sheet while a man is drawn is counted, sorted by what it is
   (his body off his own look's sheets, his weapon off a gun's, an own gun's or a melee thing's sheet), with the fight's own mark where
   the tables say his weapon is behind him on that facing (or his own model carries it).
     W1 *** EVERY DRAWN MAN HOLDS HIS WEAPON *** every draw of a standing man of either side who carries one (not fists) after the open:
        his weapon drawn, or behind him by the tables: at least WHOLE_MIN of them, at each of the three glasses;
     W2 *** HIS OWN BODY, NEVER A STAND-IN *** every draw of a standing man draws his body off his own look's sheets (no other look's);
     W3 *** NOBODY LEFT OUT *** every standing man is drawn at least once after the open, and the open waited for him (the fight's
        __ARMS.opened.waiting is 0);
     W4 *** DROPPED IS FETCHED AGAIN *** pictures were dropped (the route aborted some) and the fight asked again (its __ARMS.missed and
        a sheet built after a failure);
     P1 *** PLANTED: THE WAY IT WAS *** window.__ARMS_OLD (MEMORY ONE's held cells as shipped: 400 ms on his last cell, then his bare
        fight sheet): W1 red, his picture;
     P2 *** PLANTED: NOTHING ASKED AGAIN *** window.__ARMS_NO_RETRY (+ the idles' and the armour's): with every first ask of the men's
        picture files dropped, men are left without their weapon or waiting: red.
   Run: node gates/every_man_is_drawn_whole_gate.js [--quick] [--shoot] */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const QUICK = process.argv.includes('--quick'), SHOOT = process.argv.includes('--shoot');
const OUTDIR = path.join(ROOT, 'records/target/arms_one');
const WHOLE_MIN = 0.995, DROP = 0.3, LATE_MS = 900, RUN_MS = 24000;
let pass = 0, fail = 0;
const leg = (ok, what, why) => { if (ok) pass++; else fail++; console.log((ok ? '  ok   ' : '  FAIL ') + what + (why !== undefined ? '  [' + why + ']' : '')); };
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];
const KIT = ['greataxe', 'pump_shotgun', 'lever_rifle', 'warbrand', 'snub_revolver', 'boar_spear', 'light_crossbow', 'military_cleaver', 'pike', 'scoped_deer_rifle', 'falchion', 'two_handed_mace'];

/* the init script: the late save's start, the plants, and the fight's orders armed the moment the shell hands them */
function armScript(plant) {
  return "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}"
    + (plant === 'old' ? ' window.__ARMS_OLD = true;' : '') + (plant === 'noretry' ? ' window.__ARMS_NO_RETRY = true; window.__IDLES_NO_RETRY = true; window.__WEAR_NO_RETRY = true;' : '')
    + " if (/BOHEMIA_FIGHT\\.html/.test(location.pathname)) { var __o; var KIT = " + JSON.stringify(KIT) + ";"
    + "  Object.defineProperty(window, 'FIGHT_OPTS', { configurable: true, get: function () { return __o; }, set: function (v) {"
    + "    try { if (v && Array.isArray(v.company)) v.company.forEach(function (c, i) { if (c && typeof c === 'object') c.gear = Object.assign({}, c.gear || {}, { main: KIT[i % KIT.length] }); }); } catch (e) {}"
    + "    __o = v; } }); }";
}

/* in the fight's page: the count (every draw of a sheet while a man is drawn) */
const COUNT_ARM = () => {
  if (window.__ARMS_COUNT) return 'already';
  window.__MAN_DRAWN_EVERY_FRAME = true;   /* every man drawn straight each frame: the same layers, every one seen */
  const C = window.__ARMS_COUNT = { men: {}, t0: performance.now() };
  const propFiles = () => { const s = new Set(); try { Object.keys(MELEE.looks).forEach((k) => { const d = MELEE.looks[k].d; if (d && d.props && d.props.sheets) Object.keys(d.props.sheets).forEach((q) => s.add('rig_melee/' + d.props.sheets[q].file)); }); } catch (e) {} return s; };
  let props = new Set(), propsAt = 0, cur = null;
  const srcOf = (img) => { let o = img; for (let i = 0; i < 4 && o; i++) { if (o.base) o = o.base; else break; } return String((o && (o.key || o.src)) || ''); };
  const bn = blitManNow;
  blitManNow = function (v) {
    const was = cur, t0 = performance.now(); cur = { v: v, w: 0, b: 0, other: '' };
    try { return bn.apply(this, arguments); } finally {
      const c = cur; cur = was;
      if (!v.dead && !v.down && v._fallAt === undefined && !v.ghost && !v.machine && !v.beast && FIGHT.onField(v)) {
        const M = C.men[v.id] || (C.men[v.id] = { draws: 0, armed: 0, body: 0, waited: 0, other: 0, otherSrc: '', bare: [] });
        if (v._armsWaited !== undefined && v._armsWaited >= t0) M.waited++;
        else if (c.w || c.b) {
          M.draws++; if (c.b) M.body++; if (c.other) { M.other++; M.otherSrc = c.other; }
          if (c.w || (v._armsHid !== undefined && v._armsHid >= t0)) M.armed++;
          else if (M.bare.length < 4) M.bare.push({ t: Math.round(t0 - C.t0), face: v._face, clip: UI.clipSeen ? '' : '' });
        }
      }
    }
  };
  const sd = sheetDraw;
  sheetDraw = function (ctx, a) {
    try {
      if (ctx === cx && cur && !MANC.on) {
        const v = cur.v, now = performance.now(); if (now - propsAt > 1000) { props = propFiles(); propsAt = now; }
        const u = srcOf(a[0]).replace(/^.*\/slices\//, '').replace(/#cells$/, '');
        const L = lookOf(v), key = L && L._key || v.look;
        if (/_guns(\.|_)|own_guns\/|_props/.test(u) || props.has(u)) cur.w++;
        else if (key && u.indexOf(key) >= 0) cur.b++;
        else if (/^(fight_rig|rig_hold|rig_melee|rig_idles|rig_crawl)\//.test(u) && !/fight_rig\/(faces|staff_cart)/.test(u)) cur.other = u.slice(0, 60);
      }
    } catch (e) {}
    return sd(ctx, a);
  };
  return 'armed';
};
const COUNT_READ = () => {
  const C = window.__ARMS_COUNT; if (!C) return null;
  const men = FIGHT.S.units.filter((v) => !v.beast && !v.machine && !v.ghost).map((v) => { const M = C.men[v.id] || {}; const w = v.weapon || {};
    return { id: v.id, side: v.side, look: v.look, weapon: w.id || w.name || null, fists: !!w.fists || !v.weapon, standing: !v.dead && !v.down && FIGHT.onField(v),
      draws: M.draws | 0, armed: M.armed | 0, body: M.body | 0, waited: M.waited | 0, other: M.other | 0, otherSrc: M.otherSrc || '', bare: M.bare || [] }; });
  const cs = window.__CELLS || {};
  return { men: men, arms: window.__ARMS ? JSON.parse(JSON.stringify(window.__ARMS)) : null, cells: { built: cs.built, failed: cs.failed }, pics: window.FIGHT_PICS ? FIGHT_PICS() : null };
};

async function run(profile, plant) {
  const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const d = await drive.open({ profile: profile, fog: false, engage: false, arm: armScript(plant) });
  const fr = d.fr, page = d.page, errs = [], out = { profile: profile, plant: plant || null, dropped: 0, late: 0 };
  page.on('pageerror', (e) => errs.push(String(e).slice(0, 200)));
  /* the men's pictures dropped and late (a phone's lost fetch, a phone's slow decode): fight_rig, rig_hold, rig_melee, rig_idles, the armour */
  const seen = new Set(); let n = 0, on = false;   /* on from the road fight (the map's own boot is not this gate's) */
  await d.ctx.route(/\/(fight_rig|rig_hold|rig_melee|rig_idles|wear)\/.*\.(webp|png|json)$/, async (route) => {
    const u = route.request().url().replace(/^.*\/slices\//, '');
    if (!on || route.request().method() === 'HEAD' || /fight_rig\/fight_rig\.json$/.test(u)) return route.continue();
    await new Promise((r) => setTimeout(r, LATE_MS)); out.late++;
    const first = !seen.has(u); seen.add(u);
    if (first && (plant === 'noretry' || ((++n * 0.6180339887) % 1) < DROP)) { out.dropped++; return route.abort('failed'); }
    return route.continue();
  });
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 240000 });
    await fr.evaluate(([H]) => {
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
      try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
      DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
      loopSettleBats(44000, 'late save');
    }, [HIRES]);
    await page.waitForTimeout(2000);
    on = true;
    const ff = await drive.roadFightOffTheTown(d, null, 180000).catch(() => null);
    if (!ff) throw new Error('no road fight came up');
    /* the board revealed (the loading screen gone): the open is over */
    const t0 = Date.now(); while (Date.now() - t0 < 60000) { const up = await ff.evaluate(() => !!UI.board && document.getElementById('load').style.display === 'none').catch(() => false); if (up) break; await page.waitForTimeout(200); }
    out.armedMen = await ff.evaluate(() => FIGHT.S.units.filter((u) => u.side === 'you').map((u) => u.weapon && (u.weapon.id || u.weapon.name))).catch(() => null);
    await ff.evaluate(COUNT_ARM);
    await ff.evaluate(() => { try { if (FIGHT.S.deploy && FIGHT.startFight) FIGHT.startFight(); } catch (_e) {} try { UI.auto = true; } catch (_e) {} });
    await page.waitForTimeout(RUN_MS);
    if (SHOOT) { fs.mkdirSync(OUTDIR, { recursive: true }); await page.screenshot({ path: path.join(OUTDIR, 'ARMS_ONE_' + (plant ? 'PLANT_' + plant.toUpperCase() + '_' : '') + profile.toUpperCase() + '.jpg'), type: 'jpeg', quality: 80 }); }
    out.read = await ff.evaluate(COUNT_READ);
  } catch (e) { out.err = String(e).slice(0, 300); }
  out.errs = errs.slice(0, 5);
  await d.close();
  return out;
}

function judge(r) {
  const men = (r.read && r.read.men) || [];
  const armed = men.filter((m) => !m.fists && m.weapon), draws = armed.reduce((a, m) => a + m.draws, 0), held = armed.reduce((a, m) => a + m.armed, 0);
  const bareMen = armed.filter((m) => m.draws && m.armed < m.draws).map((m) => m.id + ':' + m.weapon + ' ' + (m.draws - m.armed) + '/' + m.draws);
  const standing = men.filter((m) => m.standing), never = standing.filter((m) => !m.draws).map((m) => m.id + (m.waited ? ' waited ' + m.waited : ''));
  const others = men.filter((m) => m.other).map((m) => m.id + ' ' + m.other + 'x ' + m.otherSrc);
  return { share: draws ? held / draws : 0, draws: draws, held: held, bareMen: bareMen, never: never, others: others, standing: standing.length, arms: r.read && r.read.arms, cells: r.read && r.read.cells, pics: r.read && r.read.pics };
}

async function main() {
  const t0 = Date.now();
  const profiles = QUICK ? ['phone_portrait'] : ['phone_portrait', 'phone_landscape', 'widescreen'];
  const results = await Promise.all(profiles.map((p) => run(p, null)));
  for (const r of results) {
    const j = judge(r), A = j.arms || {};
    leg(!r.err && j.draws > 200 && j.share >= WHOLE_MIN, 'W1 *** EVERY DRAWN MAN HOLDS HIS WEAPON *** ' + r.profile + ': ' + j.held + ' of ' + j.draws + ' draws of an armed standing man with his weapon in his hands or behind him (' + (100 * j.share).toFixed(2) + '%, at least ' + (100 * WHOLE_MIN) + '%), pictures dropped ' + r.dropped + ' and every one ' + LATE_MS + ' ms late',
      r.err || (j.bareMen.length ? 'bare: ' + j.bareMen.slice(0, 6).join(', ') : 'his killers: ' + JSON.stringify(r.armedMen)));
    leg(!r.err && j.others.length === 0, 'W2 *** HIS OWN BODY, NEVER A STAND-IN *** ' + r.profile + ': every draw of a man off his own look\'s sheets', j.others.slice(0, 4).join(' | ') || undefined);
    leg(!r.err && j.standing > 10 && j.never.length === 0 && A.opened && !A.opened.waiting, 'W3 *** NOBODY LEFT OUT *** ' + r.profile + ': all ' + j.standing + ' standing men drawn; the open waited ' + (A.opened ? A.opened.ms + ' ms, ' + A.opened.waiting + ' still waiting' : '?'),
      j.never.length ? 'never drawn: ' + j.never.join(', ') : undefined);
    leg(!r.err && r.dropped > 0 && (A.missed | 0) > 0 && (j.cells && j.cells.built > 0), 'W4 *** DROPPED IS FETCHED AGAIN *** ' + r.profile + ': ' + r.dropped + ' picture files dropped, ' + (A.missed | 0) + ' failed reads asked again, ' + (j.cells ? j.cells.built : 0) + ' cell sheets built (' + (j.cells ? j.cells.failed : 0) + ' builds failed first)',
      'people pictures held ' + (j.pics ? j.pics.held : '?') + ' MB');
    leg(r.errs.length === 0, r.profile + ': no page error', r.errs.join(' | ') || undefined);
  }
  /* the plants, one glass each */
  const plants = await Promise.all([run('phone_portrait', 'old'), QUICK ? null : run('widescreen', 'noretry')].filter(Boolean));
  for (const r of plants) {
    const j = judge(r);
    if (r.plant === 'old') leg(!r.err && j.draws > 200 && j.share < WHOLE_MIN, 'P1 *** PLANTED: THE WAY IT WAS *** (__ARMS_OLD) ' + r.profile + ': only ' + j.held + ' of ' + j.draws + ' draws with the weapon (' + (100 * j.share).toFixed(2) + '%): red, his picture', r.err || j.bareMen.slice(0, 4).join(', '));
    else leg(!r.err && (j.share < WHOLE_MIN || j.never.length > 0), 'P2 *** PLANTED: NOTHING ASKED AGAIN *** (__ARMS_NO_RETRY, every first ask dropped) ' + r.profile + ': ' + (100 * j.share).toFixed(2) + '% of draws with the weapon, ' + j.never.length + ' men never drawn: red', r.err || j.never.slice(0, 4).join(', '));
  }
  console.log('\nEVERY MAN IS DRAWN WHOLE: ' + pass + ' passed, ' + fail + ' failed (' + Math.round((Date.now() - t0) / 1000) + ' s)');
  process.exit(fail ? 1 : 0);
}
main().catch((e) => { console.error(e); process.exit(1); });
