#!/usr/bin/env node
/* EVERY BOSS HIS OWN MOUTH (BOSSES EIGHT 12/12/26; VAMILY rule 623 (a) and (b), ask rows 1096 and 1097).
   PAOLO 12/12, his screenshot of THE TAP's fight card saying his own line 'You got some beef? You better fucking shoot me before I
   stuff your fucking face in.': 'This was for the cook. Why can't you come up with witty morbid shit for the rest of the bosses. Why
   am I even killing these bosses, what do I benefit, for me and my settlement.'
   MEASURED BEFORE (main 80c6bba97, the demo upright, records/target/bosses_eight/before_*): his line sat in the shared boss.men pool of
   records/target/bb/fight_reasons.json, so THE TAP said it on his second card and THE POT said the pool's other line on his first;
   no card said what a boss's fall gives his place.
   THE LAW NOW: a boss's fight opens with HIS OWN line (records/target/bb/boss_lines.json, by his name); the shared pool is only for
   a boss with none; Paolo's line is THE POT's alone, verbatim; the boss's card and the tracker's boss line carry ONE short line,
   WIN: what goes home to YOUR PLACE.
   THE LEGS:
     M1  EVERY BOSS HAS A MOUTH: each of the bosses in records/target/bb/boss_act_one.json has a line or more and a WIN line in
         boss_lines.json, and the file names no boss that is not one (a typo is a line nobody ever hears); draft:true
     M2  THE WORDS: no line and no WIN line over 16 words; no em dash, no en dash, no '--'
     M3  HIS LINE IS THE POT'S ALONE: his registry answer for card words-two-hw01-12 letter for letter at THE POT; in no rule of the
         why table and no other boss's lines; the table's 'his' list and boss_lines.json's 'his' both point at it; THE PICKER, driven
         with every other boss on his real band (with the bosses' file and without it, every fact off and on, alone and not, 240
         times each) never says it, and a boss of no lines never says it; THE POT says it and only his own lines
     M4  HIS OWN FIRST: every boss on his own fight ('boss:<his name>', the map's own word) says only his own lines, each of them,
         never the same one twice running; with his lines taken out (a copy) the shared pool speaks
     M5  THE BELL KEEPS IT: every boss's pick rides on a rule the why table knows and that is true there, as the fight's bell checks
         the card's note (slices/BOHEMIA_FIGHT.html whyOpen), so the bell says the card's words again
     M6  THE WIRING: the card's file asks the bosses' file and the boss's name and puts 'WIN:' in the card; the tracker's boss line
         asks the same WIN line; the file's address from slices/ is the file; the site publishes it (tools/bohemia_publish_list.js)
     M7  ON THE DEMO (a phone upright, 390 x 844; the map's own meet card from his door's own message): THE POT's card and THE TAP's
         card, each twice: the line on the card is that boss's own, never his POT line from THE TAP; the WIN line sits inside the
         card, in the boss's own column, in the tip's type, and reads his WIN; the card fits the glass; off the start town, the
         tracker's boss line carries THE POT's WIN line inside its list, small, nothing over it
     M8  THE BELL ON THE FIGHT'S OWN PAGE (slices/BOHEMIA_FIGHT.html, upright): a boss's fight opened the way his door hands it: the
         first sentence is one of his own, from his own mouth; with the card's note the bell says the card's words again
     planted: his line put back in the shared pool (M3 red, THE TAP says it); a boss's lines taken out (M1 red)
   node gates/every_boss_his_own_mouth_gate.js        (about 3 minutes; BOSS_NO_PAGE=1 skips M7 and says so, which fails) */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8'), J = f => JSON.parse(rd(f));
const WHY = require(path.join(ROOT, 'slices/bohemia_fight_why.js'));
let pass = 0, fail = 0;
const check = (ok, name, msg) => { if (ok) pass++; else fail++; console.log((ok ? 'PASS ' : 'FAIL ') + name + '  ' + msg); return ok; };
const done = () => { console.log('\nEVERY BOSS HIS OWN MOUTH: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const die = (a) => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const words = s => String(s).trim().split(/\s+/).filter(Boolean).length;
const DASH = /[—–]|--/;

const BL = J('records/target/bb/boss_lines.json'), D = J('records/target/bb/fight_reasons.json'), ACT = J('records/target/bb/boss_act_one.json');
const OURS = J('records/target/bb/ours.json'), BEASTS = (OURS.beast_looks && OURS.beast_looks.value) || {};
const REG = J('records/target/BOHEMIA_VOTE_REGISTRY.json'), CARD = 'words-two-hw01-12-a-boss-meets-you-11-17';
const HIS = ((REG.verdicts || []).filter(v => v.id === CARD && v.vote === 'up' && v.said)[0] || {}).said || null;
const NAMES = (ACT.bosses || []).map(b => String(b.n || '').toUpperCase());
/* a boss's real band, the way slices/bohemia_bosses.js menOf stands it: the boss, his crew, his lair's guards */
const bandOf = (n) => { const b = (ACT.bosses || []).filter(x => String(x.n).toUpperCase() === n)[0]; if (!b || !b.boss) return [];
  const band = [b.boss.kind].concat(b.crew || []); ((b.lair && b.lair.guards) || []).forEach(g => { for (let i = 0; i < (g.count | 0); i++) band.push(g.kind); }); return band; };
const unitsOf = (n) => bandOf(n).map((k, i) => ({ kind: k, beast: i > 0 && !!BEASTS[k], ghost: false, machine: false }));

/* ---- M1 ---- */
function mouths(B) {
  const bad = [];
  if (B.draft !== true) bad.push('the file is not draft:true');
  NAMES.forEach(n => { const L = WHY.boss.lines(n, B); if (!L.length) bad.push(n + ': no line'); if (!WHY.boss.win(n, B)) bad.push(n + ': no WIN line'); });
  Object.keys(B.bosses || {}).concat(Object.keys(B.win || {})).forEach(k => { if (NAMES.indexOf(String(k).toUpperCase()) < 0) bad.push(k + ': no boss of that name'); });
  return bad;
}
{ const bad = mouths(BL), n = NAMES.reduce((s, k) => s + WHY.boss.lines(k, BL).length, 0);
  check(NAMES.length >= 23 && !bad.length, 'M1', 'EVERY BOSS HAS A MOUTH: ' + NAMES.length + ' bosses, ' + n + ' lines of their own, ' + Object.keys(BL.win || {}).length + ' WIN lines' + (bad.length ? '; BAD: ' + bad.slice(0, 6).join(' | ') : ''));
  const P = JSON.parse(JSON.stringify(BL)); delete P.bosses['THE TAP'];
  check(mouths(P).some(b => /THE TAP: no line/.test(b)), 'M1 planted', 'THE TAP\'s lines taken out of a copy: the leg sees a boss with no mouth'); }

/* ---- M2 ---- */
{ const bad = [], all = [];
  Object.keys(BL.bosses || {}).forEach(k => (BL.bosses[k] || []).forEach((s, i) => all.push([k + '[' + i + ']', s])));
  Object.keys(BL.win || {}).forEach(k => all.push([k + ' WIN', 'WIN: ' + BL.win[k]]));
  all.forEach(([tag, s]) => { if (typeof s !== 'string' || !s.trim()) bad.push(tag + ': empty'); else { if (words(s) > 16) bad.push(tag + ': ' + words(s) + ' words'); if (DASH.test(s)) bad.push(tag + ': a dash'); } });
  const longest = all.reduce((m, x) => Math.max(m, words(x[1])), 0);
  check(!bad.length, 'M2', 'THE WORDS: ' + all.length + ' lines (the WIN lines counted with their WIN:), the longest ' + longest + ' words of 16, no dash' + (bad.length ? '; BAD: ' + bad.slice(0, 6).join(' | ') : '')); }

/* ---- M3 ---- */
function hisLeaks(T, B, runs) {
  const leaks = [], facts = [{}, { holds_ground: Object.keys(T.who || {}), lives_here: true, has_food: true, known: true, night: true }];
  NAMES.filter(n => n !== 'THE POT').concat(['THE NOBODY']).forEach((n, ni) => {
    const them = n === 'THE NOBODY' ? [{ kind: 'militia_captain' }, { kind: 'militia' }] : unitsOf(n);
    [B, null].forEach((data, di) => { WHY.boss.load(data || { bosses: {} }); const last = {}, r = die(ni * 131 + di * 17 + 7);
      for (let k = 0; k < runs; k++) { const p = WHY.pick({ why: 'boss:' + n, opts: { boss: true }, them, facts: facts[k % 2], last, alone: k % 3 === 0, rnd: r }, T);
        if (p) { if (p.line === HIS) leaks.push(n + (data ? '' : ' (no bosses\' file)')); last[p.key] = p.i; if (p.said) last[p.said] = p.saidAs; } } });
  });
  WHY.boss.load(BL);
  return leaks;
}
{ const atPot = WHY.boss.lines('THE POT', BL), inTable = WHY.lines(D).filter(l => l.text === HIS), inOthers = NAMES.filter(n => n !== 'THE POT' && WHY.boss.lines(n, BL).indexOf(HIS) >= 0);
  const hp = (D.his || []).filter(h => h.card === CARD)[0] || {}, bp = BL.his || {};
  const points = hp.file === 'records/target/bb/boss_lines.json' && String(hp.boss).toUpperCase() === 'THE POT' && atPot[hp.i] === HIS && String(bp.boss).toUpperCase() === 'THE POT' && atPot[bp.i] === HIS && bp.card === CARD;
  check(!!HIS && atPot.indexOf(HIS) >= 0 && !inTable.length && !inOthers.length && points, 'M3 his line',
    'his answer to card ' + CARD + ' ("' + (HIS || 'NOT FOUND') + '") is at THE POT letter for letter: ' + (atPot.indexOf(HIS) >= 0) + '; in the why table: ' + inTable.length + ' times; in another boss\'s lines: ' + (inOthers.join(', ') || 'none') + '; both pointers find it: ' + points);
  const leaks = hisLeaks(D, BL, 240);
  check(!leaks.length, 'M3 the picker', (NAMES.length - 1) + ' other bosses on their real bands and a boss of no lines, with the bosses\' file and without it, every fact off and on, alone and not, 240 picks each: his line came out ' + leaks.length + ' times' + (leaks.length ? ' (' + [...new Set(leaks)].join(', ') + ')' : ''));
  WHY.boss.load(BL); const last = {}, r = die(99), said = {}; let other = 0;
  for (let k = 0; k < 240; k++) { const p = WHY.pick({ why: 'boss:THE POT', opts: { boss: true }, them: unitsOf('THE POT'), facts: {}, last, rnd: r }, D); if (!p) continue;
    said[p.line] = (said[p.line] | 0) + 1; if (atPot.indexOf(p.line) < 0) other++; last[p.key] = p.i; last[p.said] = p.saidAs; }
  check(said[HIS] > 0 && !other, 'M3 THE POT', 'THE POT, 240 fights: his POT line ' + (said[HIS] | 0) + ' times, his own other line ' + ((said[atPot.filter(s => s !== HIS)[0]]) | 0) + ', anything else ' + other);
  /* planted: his line put back in the shared pool */
  const P = JSON.parse(JSON.stringify(D)); P.rules.filter(x => x.id === 'boss.men')[0].them.push(HIS);
  const pl = hisLeaks(P, { bosses: {} }, 60);
  check(pl.length > 0 && WHY.lines(P).some(l => l.text === HIS), 'M3 planted', 'his line put back in the shared boss.men pool on a copy: the picker hands it to ' + [...new Set(pl)].slice(0, 3).join(', ') + ' and the leg sees it in the table'); }

/* ---- M4, M5 ---- */
{ WHY.boss.load(BL); const bad = [], bell = [];
  NAMES.forEach((n, ni) => { const own = WHY.boss.lines(n, BL); if (!own.length) return; const last = {}, r = die(ni * 7 + 3), seen = {}; let prev = null, twice = 0;
    for (let k = 0; k < 60; k++) { const f = k % 2 ? {} : { holds_ground: Object.keys(D.who), lives_here: true, has_food: true, known: true, night: true };
      const p = WHY.pick({ why: 'boss:' + n, opts: { boss: true }, them: unitsOf(n), facts: f, last, alone: k % 4 === 1, rnd: r }, D);
      if (!p) { bad.push(n + ': nothing said'); break; }
      if (own.indexOf(p.line) < 0 || !p.own || p.boss !== n || p.side !== 'them') { bad.push(n + ': said "' + p.line + '"'); break; }
      if (own.length > 1 && p.line === prev) twice++; prev = p.line; seen[p.line] = 1; last[p.key] = p.i; last[p.said] = p.saidAs;
      /* the bell's own check of the card's note (BOHEMIA_FIGHT.html whyOpen): the note's rule is in the table and its sentence true there */
      const rule = D.rules.filter(x => x.id === p.rule)[0];
      if (!rule || !WHY.trueAt(rule, p.side, p.i, f)) bell.push(n + ': ' + p.rule); }
    if (Object.keys(seen).length !== own.length) bad.push(n + ': said ' + Object.keys(seen).length + ' of his ' + own.length);
    if (twice) bad.push(n + ': the same line twice running ' + twice + ' times'); });
  const P = JSON.parse(JSON.stringify(BL)); delete P.bosses['THE TAP']; WHY.boss.load(P);
  const pool = (D.rules.filter(x => x.id === 'boss.men')[0] || {}).them || [], q = WHY.pick({ why: 'boss:THE TAP', opts: { boss: true }, them: unitsOf('THE TAP'), facts: {}, rnd: die(5) }, D);
  WHY.boss.load(BL);
  check(!bad.length && !!q && pool.indexOf(q.line) >= 0 && !q.own, 'M4', 'HIS OWN FIRST: every boss on his own fight, 60 fights each: only his own lines, each of them, never twice running' + (bad.length ? '; BAD: ' + bad.slice(0, 5).join(' | ') : '') + '; THE TAP with his lines taken out (a copy) says the shared pool\'s "' + (q && q.line) + '"');
  check(!bell.length, 'M5', 'THE BELL KEEPS IT: every boss\'s pick rides on a rule the why table knows and is true there (' + [...new Set(NAMES.map(n => { const p = WHY.pick({ why: 'boss:' + n, opts: { boss: true }, them: unitsOf(n), facts: {}, rnd: die(1) }, D); return p && p.rule; }))].join(', ') + ')' + (bell.length ? '; BAD: ' + bell.slice(0, 4).join(' | ') : '')); }

/* ---- M6 ---- */
{ const strip = s => s.replace(/\/\*[\s\S]*?\*\//g, ''), op = strip(rd('slices/bohemia_fight_opener.js')), wy = rd('slices/bohemia_fight_why.js'), ml = strip(rd('slices/bohemia_map_says_less.js'));
  const card = /W0\.boss\.ready\(\)/.test(op) && /boss:\s*msg\.boss\s*\?\s*\(msg\.boss\.n/.test(op) && /className\s*=\s*'mcwin'/.test(op) && /'<b>WIN:<\/b> '\s*\+\s*esc\(t\)/.test(op) && /W\.boss\.win\(n\)/.test(op);
  const tracker = /FW\.boss\.win\(n\)/.test(ml) && /'WIN: '\s*\+\s*l\.win/.test(ml);
  const url = (/BOSS_URL\s*=\s*'([^']+)'/.exec(wy) || [])[1] || '', to = path.normalize(path.join(ROOT, 'slices', url));
  let pub = null; try { pub = require(path.join(ROOT, 'tools/bohemia_publish_list.js')).compute(); } catch (e) { pub = { err: String(e && e.message || e) }; }
  const has = pub && pub.files && (pub.files instanceof Set ? pub.files.has('records/target/bb/boss_lines.json') : [].concat(pub.files).indexOf('records/target/bb/boss_lines.json') >= 0);
  check(card && tracker && to === path.join(ROOT, 'records/target/bb/boss_lines.json') && fs.existsSync(to) && has, 'M6', 'THE WIRING: the card asks the bosses\' file and the boss\'s name and writes WIN: ' + card + '; the tracker\'s boss line asks his WIN line: ' + tracker + '; the address from slices/ (' + url + ') is the file: ' + (to === path.join(ROOT, 'records/target/bb/boss_lines.json')) + '; the site publishes it: ' + (pub && pub.err ? pub.err : has)); }

/* ---- M7 ---- */
(async () => {
  if (process.env.BOSS_NO_PAGE) { check(false, 'M7', 'ON THE DEMO: skipped (BOSS_NO_PAGE)'); return done(); }
  let drive = null; try { drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js')); } catch (e) { check(false, 'M7', 'no driver: ' + e.message); return done(); }
  let d = null;
  try {
    d = await drive.open({ profile: 'phone_portrait', fog: true }); const P = d.page, F = d.fr, errs = [];
    P.on('pageerror', e => errs.push(String(e).slice(0, 140)));
    for (let i = 0; i < 120; i++) { await P.waitForTimeout(500); if (await F.evaluate(() => !!(window.__FRESH_START && window.__FRESH_START.at) && !!window.BohemiaHisMap && !!BohemiaHisMap.data() && !!window.BohemiaBosses && !!BohemiaBosses.data() && typeof meetShow === 'function').catch(() => false)) break; }
    await P.waitForTimeout(2000);
    const clear = async () => { for (let k = 0; k < 8; k++) { const up = await F.evaluate(() => !!document.getElementById('roadcard')).catch(() => false); if (!up) return;
      await F.evaluate(() => { const b = document.querySelector('#roadcard button[data-road="0"]'); if (b) b.click(); }).catch(() => {}); await P.waitForTimeout(600); } };
    await clear();
    const cardOf = async (n) => {
      await F.evaluate(() => { try { const c = document.getElementById('meetcard'); if (c) c.remove(); if (window.MEET) MEET.up = null; } catch (e) {} });
      await F.evaluate((n) => { const m = BohemiaHisMap.doorMsg(n); meetShow(m); }, n);
      let st = null; for (let i = 0; i < 80; i++) { await P.waitForTimeout(250); st = await F.evaluate(() => { const L = window.BohemiaFightOpener && BohemiaFightOpener.last, w = document.querySelector('#meetcard .mcwin'), tip = document.querySelector('#meetcard .mcboss > div > div:nth-child(2)');
        return L && L.read ? { typed: !!L.typed, line: L.read.line, own: !!L.read.own, boss: L.read.boss, speaker: L.read.speaker && L.read.speaker.name, fits: !!(L.fit && L.fit.fits),
          win: w ? w.textContent : null, inCard: !!(w && w.closest('#meetcard .mc')), inBoss: !!(w && w.closest('.mcboss')), winFont: w ? getComputedStyle(w).fontSize + ' ' + getComputedStyle(w).fontFamily.split(',')[0] : null,
          tipFont: tip ? getComputedStyle(tip).fontSize + ' ' + getComputedStyle(tip).fontFamily.split(',')[0] : null } : null; }).catch(() => null); if (st && st.typed && st.win) break; }
      await F.evaluate(() => { try { if (typeof MEET_DONE === 'function') MEET_DONE(false); } catch (e) {} try { const c = document.getElementById('meetcard'); if (c) c.remove(); } catch (e) {} });
      await P.waitForTimeout(900); await clear();
      return st || {};
    };
    const R = {}; for (const n of ['THE POT', 'THE POT', 'THE TAP', 'THE TAP']) (R[n] = R[n] || []).push(await cardOf(n));
    const bad = [];
    Object.keys(R).forEach(n => { const own = WHY.boss.lines(n, BL), win = 'WIN: ' + WHY.boss.win(n, BL);
      R[n].forEach((s, i) => { const tag = n + ' card ' + (i + 1);
        if (own.indexOf(s.line) < 0 || !s.own) bad.push(tag + ': said "' + s.line + '"');
        if (n !== 'THE POT' && s.line === HIS) bad.push(tag + ': HIS POT LINE');
        if (s.speaker !== n) bad.push(tag + ': said by ' + s.speaker);
        if (s.win !== win || !s.inCard || !s.inBoss) bad.push(tag + ': WIN "' + s.win + '" in the card ' + s.inCard + ', in his column ' + s.inBoss);
        if (!s.winFont || s.winFont !== s.tipFont) bad.push(tag + ': the WIN line in ' + s.winFont + ', his tip in ' + s.tipFont);
        if (!s.fits) bad.push(tag + ': off the glass'); }); });
    const two = R['THE TAP'].map(s => s.line);
    check(!bad.length && two[0] !== two[1], 'M7 the cards', 'ON THE DEMO upright: THE POT said "' + R['THE POT'].map(s => s.line).join('" then "') + '"; THE TAP said "' + two.join('" then "') + '"; WIN: "' + (R['THE TAP'][0].win || '') + '" in the tip\'s type (' + R['THE TAP'][0].winFont + ')' + (bad.length ? '; BAD: ' + bad.slice(0, 5).join(' | ') : ''));
    /* out of the start town (its screen stands over the map), then the tracker's list, as he opens it on the map */
    await F.evaluate(() => { try { loopClose(); } catch (e) {} }); await P.waitForTimeout(1500); await clear();
    await F.evaluate(() => { try { BohemiaMapLess.openList(); } catch (e) {} }); await P.waitForTimeout(700);
    const T = await F.evaluate(() => { const L = BohemiaMapLess.list && BohemiaMapLess.list(), b = L && L.querySelector('button.bs'), w = b && b.querySelector('.mlwin');
      const lr = L && L.getBoundingClientRect(), wr = w && w.getBoundingClientRect(), hit = wr ? document.elementFromPoint(wr.left + Math.min(20, wr.width / 2), wr.top + wr.height / 2) : null;
      return { win: w ? w.textContent : null, name: b ? (b.querySelector('b') || {}).textContent : null, inside: !!(lr && wr && wr.left >= lr.left - 1 && wr.right <= lr.right + 1 && wr.bottom <= lr.bottom + 1 && wr.height > 0),
        seen: !!(hit && w && (hit === w || w.contains(hit) || hit === b)), fontPx: w ? parseFloat(getComputedStyle(w).fontSize) : 0 }; });
    const seenTop = await P.evaluate(() => { const e = document.elementFromPoint(40, 120); return e ? e.id || e.tagName : null; });
    await F.evaluate(() => { try { BohemiaMapLess.close(); } catch (e) {} });
    const want = 'WIN: ' + WHY.boss.win(T.name || '', BL);
    check(T.name === 'THE POT' && T.win === want && T.inside && T.seen && seenTop === 'cityFrame' && T.fontPx >= 10, 'M7 the tracker', 'off the town, on the map: the tracker\'s boss line ' + T.name + ', "' + T.win + '" inside its list ' + T.inside + ', nothing over it ' + (T.seen && seenTop === 'cityFrame') + ', ' + T.fontPx + ' px (small)');
    check(!errs.length, 'M7 no throw', errs.length + ' page errors' + (errs.length ? ': ' + errs.slice(0, 3).join(' | ') : ''));
  } catch (e) { check(false, 'M7', 'ON THE DEMO: ' + String(e && e.message || e).slice(0, 200)); }
  try { if (d) await d.close(); } catch (e) {}
  await bell();
  done();
})();

/* ---- M8 THE BELL ON THE FIGHT'S OWN PAGE: a boss's fight opened the way his door hands it (why 'boss:<his name>', his band, his row),
   a phone upright: the fight's first sentence is one of HIS OWN, from his own mouth; with the card's note for that band the bell says
   the card's words again (UI.whySaid.card.line); THE TAP never says the POT line ---- */
async function bell() {
  const http = require('http');
  let chromium = null; try { chromium = (function () { try { return require('/opt/node22/lib/node_modules/playwright'); } catch (e) { return require('playwright'); } })().chromium; } catch (e) {}
  if (!chromium) { check(false, 'M8', 'no browser on this box'); return; }
  const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.css': 'text/css', '.woff2': 'font/woff2', '.ttf': 'font/ttf' };
  const srv = http.createServer((q, r) => { const rel = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, rel);
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'Content-Type': MIME[path.extname(f).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' }); r.end(fs.readFileSync(f)); });
  await new Promise(res => srv.listen(0, '127.0.0.1', res));
  const port = srv.address().port, b = await chromium.launch(), ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  const COMPANY = [{ background: 'militia', level: 2, gear: { main: 'snub_revolver' } }, { name: 'DESI', background: 'militia', level: 3, gear: { main: 'handgonne' } }, { name: 'RAUL', background: 'militia', level: 5, gear: { main: 'shortsword' } }];
  const bad = [], said = [];
  try {
    for (const [n, note] of [['THE TAP', false], ['THE TAP', true], ['THE POT', false]]) {
      const B = (ACT.bosses || []).filter(x => String(x.n).toUpperCase() === n)[0], band = bandOf(n), own = WHY.boss.lines(n, BL);
      const o = { why: 'boss:' + n, deploy: false, teach: false, met: 3, district: 'suburb', cell: { gx: 40, gy: 40 }, company: COMPANY,
        party: { count: band.length, days: (B.fixed && +B.fixed.days) || 1, difficulty: 1, band: band, rolled: true, faction: 'brigands', boss: true },
        boss: { n: B.n, kind: B.boss.kind, name: B.boss.name || B.n, title: B.boss.title || null, hp_x: +B.boss.hp_x || 1, weapon: B.boss.weapon || null, shield: B.boss.shield || null, look: B.boss.look || null, lesson: B.lesson || null, tip: B.tip || null, fixed: true } };
      const N = note ? { at: Date.now(), why: 'boss:' + n, band: band.join(','), rule: 'boss.men', key: 'boss@' + n + '/them', i: own.length - 1, side: 'them', line: own[own.length - 1], how: 'boss', reason: 'came_for_him', look: B.boss.look, name: n } : null;
      const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(String(e.message).slice(0, 140)));
      await p.addInitScript(([o, N]) => { window.FIGHT_OPTS = o; try { localStorage.clear(); if (N) localStorage.setItem('bohemia.fight.opener.v1', JSON.stringify(N)); } catch (e) {} }, [o, N]);
      await p.goto('http://127.0.0.1:' + port + '/slices/BOHEMIA_FIGHT.html');
      await p.waitForFunction(() => typeof UI !== 'undefined' && !!UI.board && !!UI.t0, null, { timeout: 60000 });
      let s = null; for (let i = 0; i < 60 && !s; i++) { await p.waitForTimeout(250); s = await p.evaluate(() => UI.whySaid ? { line: UI.whySaid.line, by: UI.whySaid.by, rule: UI.whySaid.rule, card: UI.whySaid.card, none: UI.whySaid.none } : null).catch(() => null); }
      await p.close();
      const tag = n + (note ? ' with the card\'s note' : '');
      said.push(tag + ': ' + (s ? s.by + ' "' + s.line + '"' + (note ? ' card ' + JSON.stringify(s.card) : '') : 'nothing'));
      if (!s || own.indexOf(s.line) < 0) bad.push(tag + ': said ' + JSON.stringify(s));
      else if (s.by !== n) bad.push(tag + ': by ' + s.by);
      if (s && n !== 'THE POT' && s.line === HIS) bad.push(tag + ': HIS POT LINE');
      if (note && !(s && s.card && s.card.line && s.card.face && s.line === N.line)) bad.push(tag + ': the card\'s words not kept ' + JSON.stringify(s && s.card));
      if (errs.length) bad.push(tag + ': ' + errs[0]);
    }
  } catch (e) { bad.push(String(e && e.message || e).slice(0, 160)); }
  try { await b.close(); } catch (e) {} srv.close();
  check(!bad.length, 'M8', 'THE BELL ON THE FIGHT\'S OWN PAGE (upright): ' + said.join('; ') + (bad.length ? '; BAD: ' + bad.join(' | ') : ''));
}
