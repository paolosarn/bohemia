#!/usr/bin/env node
/* ============================================================================
   PATROL ONE: WHAT HE MET, FIXED AND HELD (PATROL ONE, 12/13/26; ask row 1126; the scorecard
   records/BOHEMIA_PATROL_ONE_THE_SCORECARD_12_13_26.md).
   PAOLO 12/13: 'I need you to do a full sweep of all this AI slop that is annoying me and pissing me off... I tell you so often
   what's annoying, what's not working now, what's ugly, and you don't give a shit.'
   The patrol re-played every complaint on the live build and found two that no lane owned. This gate holds both fixes:
     N1 THE TIP STAYS WHERE IT WAS SAID (slices/bohemia_ui_crashbox.js, __THE_HINT_STAYS_WHERE_IT_WAS_SAID__). Measured before: DESI's
        map line 'Tap anywhere on the map and we walk there' rode into a town and lay over the perk tree on CREW for its whole hold.
        N1a the code: the plate steps aside when the phone's place is not the place it spoke for, or CREW is up; no line starts
            while CREW is up.
        N1b the demo, upright, real taps: on the map the line is up; one tap on CREW and it is off the glass within 700 ms; back on
            the map, the line again, the town opened: off the glass within 700 ms.
     N2 NO TWO MEN READ THE SAME (slices/bohemia_crew_tile.js label(), __ONE_NAME_ONE_MAN__). Measured before: three tiles read RAUL.
        N2a label() over hard companies (three Rauls, two Rauls with one surname letter, a one-name man, two men of one name): every
            label in a company is its own.
        N2b the wiring: the crew screen and the line-up picker hand the tile their company.
        N2c the demo, upright, real taps, from his late save (gates/fixtures/patrol_one_late_save.json: day 52, 43,956 batteries,
            twelve men hired at two posts, three of them RAUL): CONTINUE, CREW: every tile's name is its own.
     N3 WENDELL SAYS HOW (ask row 1000, 'How am I supposed to do this?'): the Sausage Maker's step and Wendell's wait say to tap the
        bundle a fight against people leaves on the map, and the fight still leaves it (carcass.json people).
     M  PLANTED FAILS: the aside line taken out (N1a), label() back to the first name (N2a), the crew screen not handing its
        company (N2b), the step back to 'bag the meat' (N3): each red.
   Run: node gates/patrol_one_gate.js [--no-real]   (the code legs under a second; the demo legs about 4 minutes)
   ============================================================================ */
'use strict';
const path = require('path'), fs = require('fs'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..');
const NO_REAL = process.argv.includes('--no-real');
let pass = 0, fail = 0;
const ok = (name, good, why) => { good ? pass++ : fail++; console.log((good ? '  ok   ' : '  FAIL ') + name + (why !== undefined ? '  [' + String(why).slice(0, 400) + ']' : '')); return good; };
const caught = (name, red) => ok('PLANTED: ' + name + ' goes red', red === false, red === false ? 'caught' : 'NOT CAUGHT: the check passed a planted wrong thing');
const code = (t) => t.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:'"\\])\/\/.*$/gm, '$1');

/* ---------------------------------------------------------------- N1a: the tip's code */
const CBX = fs.readFileSync(path.join(ROOT, 'slices/bohemia_ui_crashbox.js'), 'utf8');
function n1a(src) {
  const c = code(src), bad = [];
  if (!/function crewUp\(\)\s*\{[^}]*#bohphone \.crewp[\s\S]{0,200}return rosterUp\(window, 0\); \}/.test(c) || !/function rosterUp\(w, depth\)[\s\S]{0,700}R\.roster\(\)/.test(c)) bad.push('no crewUp() with the phone\'s own test (the roster page on the glass) and its YOUR COMPANY panel');
  if (!/function elsewhere\(\) \{[^}]*return scr !== SAY\.k \|\| crewUp\(\); \}/.test(c)) bad.push('no elsewhere(): the place on the glass is not the one the line was said for, or CREW is up');
  if (!/if \(SAY\.busy && SAY\.aside && elsewhere\(\)\) \{ SAY\.aside\(\);/.test(c) || !/function asideIfCovered\(\) \{[\s\S]{0,400}elsewhere\(\)/.test(c)) bad.push('the 120 ms watcher does not step the plate aside when the place changes or CREW is up');
  if (!/if \(covered\(\) \|\| crewUp\(\)\) \{ SAY\.since = now\(\); return; \}/.test(c)) bad.push('a line can start while CREW is up');
  return bad;
}
{ const bad = n1a(CBX);
  ok('N1a the tip\'s code: it steps aside when the phone\'s place is not the one it spoke for or CREW is up, and never starts under CREW', bad.length === 0, bad.join('; ') || 'clean');
  caught('N1a, the aside line taken out', n1a(CBX.replace(/    if \(SAY\.busy && SAY\.aside && elsewhere\(\)\) \{[^\n]*\n/, '\n')).length === 0); }

/* ---------------------------------------------------------------- N2a: label() */
const TILE = fs.readFileSync(path.join(ROOT, 'slices/bohemia_crew_tile.js'), 'utf8');
const CREWS = [
  ['RAUL', 'RAUL BLACKWOOD', 'RAUL CARRASCO', 'DESI', 'TOBIAS TILLMAN', 'JAVIER ASHBY'],   /* his late save: three Rauls */
  ['RAUL BLACKWOOD', 'RAUL BAEZ', 'RAUL CARRASCO'],                                          /* one surname letter shared */
  ['ESTEBAN MUNOZ', 'ESTEBAN MUNOZ ROJAS', 'ESTEBAN'],
  ['DANA CHAVARRIA', 'ABEL SEPULVEDA']                                                       /* nobody shares: first names only */
];
function n2a(src) {
  const ctx = {}; vm.createContext(ctx); vm.runInContext(src, ctx); const T = ctx.BohemiaCrewTile, bad = [];
  if (!T || typeof T.label !== 'function') return ['no BohemiaCrewTile.label'];
  CREWS.forEach(names => { const men = names.map(n => ({ name: n })), ls = men.map(m => T.label(m, men));
    const d = ls.filter((l, i) => ls.indexOf(l) !== i); if (d.length) bad.push(names.join('/') + ' -> ' + ls.join('/'));
    if (names.length === 2 && ls.some((l, i) => l !== names[i].split(' ')[0])) bad.push('a man nobody shares a name with lost his plain first name: ' + ls.join('/')); });
  if (T.label({ name: 'RAUL BLACKWOOD' }) !== 'RAUL') bad.push('no company: not the first name');
  return bad;
}
{ const bad = n2a(TILE);
  ok('N2a no two men in a company read the same (three Rauls, one surname letter shared, a one-name man); a man nobody shares a name with keeps his first name', bad.length === 0, bad.join('; ') || 'clean');
  caught('N2a, label() back to the first name', n2a(TILE.replace(/function label\(m, crew\) \{/, 'function label(m, crew) { return String((m && m.name) || \'\').split(\' \')[0];')).length === 0); }

/* ---------------------------------------------------------------- N2b: the wiring */
const ROSTER = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_ROSTER_SCREEN.html'), 'utf8'), PICK = fs.readFileSync(path.join(ROOT, 'slices/bohemia_man_picker.js'), 'utf8');
function n2b(roster, pick, tile) {
  const bad = [];
  if (!/return T\.fill\(d, m, \{mark: mark, crew: S\.crew\}\);/.test(code(roster))) bad.push('the crew screen does not hand the tile its company');
  if (!/oc\.crew = men;/.test(code(pick)) || !/BohemiaCrewTile\.fill\(d, \{ name: m\.name, look: m\.look \}, \{ crew: o\.crew,/.test(code(pick))) bad.push('the line-up picker does not hand the tile its company');
  if (!/b\.textContent = label\(m, o\.crew\);/.test(code(tile))) bad.push('the tile does not draw label()');
  return bad;
}
{ const bad = n2b(ROSTER, PICK, TILE);
  ok('N2b the crew screen and the line-up picker hand the tile their company; the tile draws label()', bad.length === 0, bad.join('; ') || 'clean');
  caught('N2b, the crew screen not handing its company', n2b(ROSTER.replace('{mark: mark, crew: S.crew}', '{mark: mark}'), PICK, TILE).length === 0); }

/* ---------------------------------------------------------------- N3: WENDELL SAYS HOW (ask row 1000, his 'How am I supposed to do this?') */
/* MEASURED on the live build: after a won fight against nine men a bundle lies on the map beside the fight (BohemiaCarcass, kind
   'people', 221 kg of the mystery meat) and one tap bags it; the step on the phone said only 'bag the meat'. Now the step and Wendell's
   wait both say the tap, and the bundle the words promise is still made (carcass.json people.kg_a_man above nought) */
function n3(ql, carcass) {
  const bad = [], d = JSON.parse(ql), c = JSON.parse(carcass);
  let beat = null; (function walk(o) { if (beat || !o || typeof o !== 'object') return; if (o.first_sale && o.first_sale.who === 'wendell') { beat = o.first_sale; return; } for (const k in o) walk(o[k]); })(d);
  if (!beat) return ['no first_sale beat for Wendell'];
  /* the HOW, in any words (SWEEP FOUR may rewrite them): the step and the wait each name the tap and the map */
  const says = t => /\btap\b/i.test(t || '') && /\bmap\b/i.test(t || '');
  if (!says(beat.step)) bad.push('the step does not say how (a tap, on the map): ' + beat.step);
  if (!says(beat.waits)) bad.push('Wendell\'s wait does not say how (a tap, on the map): ' + beat.waits);
  const kg = c.people && (c.people.kg_a_man && c.people.kg_a_man.value != null ? c.people.kg_a_man.value : c.people.kg_a_man);
  if (!(+kg > 0)) bad.push('the people leave no bundle (carcass.json people.kg_a_man ' + kg + ')');
  return bad;
}
{ const QL = fs.readFileSync(path.join(ROOT, 'records/target/BOHEMIA_QUEST_LINES.json'), 'utf8'), CC = fs.readFileSync(path.join(ROOT, 'records/target/bb/carcass.json'), 'utf8'), bad = n3(QL, CC);
  ok('N3 the Sausage Maker says how: the step and Wendell\'s wait both say to tap what the fight leaves on the map, and the fight still leaves it', bad.length === 0, bad.join('; ') || 'clean');
  caught('N3, the step back to \'bag the meat\'', n3(JSON.stringify((function (d) { (function walk(o) { if (!o || typeof o !== 'object') return; if (o.first_sale && o.first_sale.who === 'wendell') o.first_sale.step = 'Win a fight against people, bag the meat, and sell it to Wendell inside a day.'; for (const k in o) walk(o[k]); })(d); return d; })(JSON.parse(QL))), CC).length === 0); }

/* ---------------------------------------------------------------- the demo legs */
(async () => {
  if (NO_REAL) { console.log('\n  (--no-real: the demo legs skipped)'); return done(); }
  const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const SAVE = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/patrol_one_late_save.json'), 'utf8'));
  let d = null;
  const plate = (P) => P.evaluate(() => { const e = document.getElementById('cbxsay'); if (!e) return { up: false, txt: '' }; const r = e.getBoundingClientRect(), s = getComputedStyle(e);
    return { up: s.display !== 'none' && r.width > 2 && +s.opacity > 0.05, txt: (e.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 70) }; });
  const tapSel = async (P, sel, re, frameRe) => { for (const f of P.frames()) { if (frameRe && !frameRe.test(f.url())) continue;
      const q = await f.evaluate(([sel, src]) => { const re = src ? new RegExp(src) : null; for (const e of document.querySelectorAll(sel)) { if (re && !re.test(e.textContent || '')) continue; const r = e.getBoundingClientRect(); if (r.width < 3 || getComputedStyle(e).visibility === 'hidden') continue; return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; } return null; }, [sel, re ? re.source : null]).catch(() => null);
      if (!q) continue; if (f !== P.mainFrame()) { const b = await (await f.frameElement()).boundingBox(); q.x += b.x; q.y += b.y; } await P.touchscreen.tap(q.x, q.y); return true; } return false; };
  try {
    d = await drive.open({ profile: 'phone_portrait', keepCards: true,
      beforeGoto: async (cdp, page) => { await page.addInitScript(s => { try { if (!sessionStorage.getItem('patrol.loaded')) { localStorage.clear(); for (const k in s) localStorage.setItem(k, s[k]); sessionStorage.setItem('patrol.loaded', '1'); } } catch (e) {} }, SAVE); },
      beforeTap: async (pg) => {
        for (let i = 0; i < 400; i++) { if (await pg.evaluate(() => !!window.__LOAD_READY && !!document.getElementById('title')).catch(() => false)) break; await pg.waitForTimeout(250); }
        await pg.waitForTimeout(1500);
        for (let i = 0; i < 120; i++) { const q = await pg.evaluate(() => { const b = [...document.querySelectorAll('[data-k=continue],[data-k=cont]')].find(e => { const r = e.getBoundingClientRect(); return r.width > 4 && r.height > 4; }); if (!b) return null; const r = b.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }).catch(() => null);
          if (q) { await pg.touchscreen.tap(q.x, q.y); break; } await pg.waitForTimeout(250); }
        await pg.waitForTimeout(1800); } });
    const P = d.page; await P.waitForTimeout(3500); await d.clearCards().catch(() => {});
    const C = P.frames().find(f => /BOHEMIA_CITY_WORLD/.test(f.url()));
    const day = await C.evaluate(() => DAY.day).catch(() => null);
    await tapSel(P, 'button', '^\\s*LATER\\s*$', /CITY_WORLD/);
    /* N2c: CREW, every tile its own name */
    let line = null; for (let i = 0; i < 120 && !(line && line.up && line.txt.length > 12); i++) { line = await plate(P); await P.waitForTimeout(250); }   /* the map's line, said once (N1b) */
    const rosterOn = async () => { const f = P.frames().find(x => /ROSTER_SCREEN/.test(x.url())); if (!f) return false; const el = await f.frameElement().catch(() => null), b = el && await el.boundingBox().catch(() => null);
      return !!(b && b.width > 2 && b.height > 2 && await el.evaluate(e => getComputedStyle(e).visibility !== 'hidden' && getComputedStyle(e).display !== 'none').catch(() => false)); };   /* the roster's page may sit in a frame inside a frame */
    await tapSel(P, '#bohphone button.app[data-app=crew]');
    let crewAt = null; const t0 = Date.now(); for (let i = 0; i < 100 && !crewAt; i++) { await P.waitForTimeout(50); if (await rosterOn()) crewAt = Date.now() - t0; }
    await P.waitForTimeout(500);   /* CREW on the glass: the 120 ms watcher has had four looks */
    const afterCrew = await plate(P);
    await P.waitForTimeout(2500);
    const R = P.frames().find(f => /ROSTER/.test(f.url()));
    const tiles = R ? await R.evaluate(() => [...document.querySelectorAll('.ctile>b')].map(b => b.textContent)) : [];
    const dupes = tiles.filter((t, i, a) => a.indexOf(t) !== i);
    ok('N2c the demo upright, his late save (day ' + day + ', CONTINUE): CREW, every tile\'s name is its own', tiles.length >= 12 && dupes.length === 0, tiles.join(', ') + (dupes.length ? ' | SAME: ' + dupes.join(', ') : ''));
    ok('N1b the demo upright: the map\'s line up, one tap on CREW, the plate off the glass within 500 ms of CREW on the glass', !!(line && line.up) && crewAt != null && !afterCrew.up, 'on the map: ' + JSON.stringify(line) + '; CREW on the glass ' + crewAt + ' ms after the tap; 500 ms later: ' + JSON.stringify(afterCrew));
    /* back to the map, the line again, then a town */
    await tapSel(P, '#bohphone .crewp .cdone'); for (let i = 0; i < 60 && await rosterOn(); i++) await P.waitForTimeout(100);   /* the phone's own DONE */
    await P.waitForTimeout(1200);
    let again = null; for (let i = 0; i < 160 && !(again && again.up && again.txt.length > 12); i++) { again = await plate(P); await P.waitForTimeout(250);
      if (i === 60) await P.evaluate(() => { try { window.BohemiaCrashbox.say('map', true); } catch (e) {} });   /* typed whole before CREW, it was said: asked once more by hand */ }
    const b = await C.evaluate(() => { const bs = ctBases(); const n = Object.keys(bs).sort((a, z) => Math.hypot(bs[a].x - city.x, bs[a].y - city.y) - Math.hypot(bs[z].x - city.x, bs[z].y - city.y))[0]; return { n, t: mapTierOf(n), x: bs[n].x, y: bs[n].y }; });
    await C.evaluate(b => { loopOpenTown({ name: b.n, x: b.x, y: b.y, tier: b.t }); }, b);
    let inTown = null; for (let i = 0; i < 40; i++) { await P.waitForTimeout(250); const ph = await P.evaluate(() => { const e = document.getElementById('bohphone'); return e ? e.dataset.screen : null; }); if (ph === 'town') { await P.waitForTimeout(700); inTown = await plate(P); break; } }
    ok('N1b the demo upright: CREW closed, the map\'s line up again, a town opened, the plate off the glass within 700 ms of the town', !!(again && again.up) && !!inTown && !inTown.up, 'again: ' + JSON.stringify(again) + '; in ' + b.n + ': ' + JSON.stringify(inTown));
  } catch (e) { ok('the demo legs', false, String(e && e.message || e)); }
  finally { if (d) await d.close().catch(() => {}); }
  done();
})();
function done() { console.log('\nPATROL ONE: ' + pass + ' ok, ' + fail + ' failed'); process.exit(fail ? 1 : 0); }
