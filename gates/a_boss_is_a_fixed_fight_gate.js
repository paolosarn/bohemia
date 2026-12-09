#!/usr/bin/env node
/* ============================================================================
   A BOSS IS A FIXED FIGHT, AND THE LADDER CLIMBS (BOSSES SIX, 12/8/26, VAMILY rule 599; ask rows 1039, 1040).

   PAOLO 12/7: 'for the Valheim-like mini-bosses, that you kill them and the stuff goes in your settlement, I think those will always be
   a fixed amount of enemies... ascending by how difficult it is... they don't have to be radically a lot of them... the first boss, the
   pot, is like 3 enemies, and then the next one is like 9, I don't know, whatever you think is best... I hope you're keeping track of
   the combat strength of companies'. Record (research first, rule 556): records/BOHEMIA_BOSSES_SIX_A_BOSS_IS_A_FIXED_FIGHT_12_8_26.md.
   Code: slices/bohemia_bosses.js (3) __A_BOSS_IS_A_FIXED_FIGHT__ and (35) __HE_CAN_TELL_BEFORE_HE_GOES__, slices/bohemia_his_map.js
   (his mark), BOHEMIA_FIGHT.html champRoll (a fixed fight rolls no champion). Data: records/target/bb/boss_act_one.json (each row's
   crew, lair.guards and fixed {days, against}; the file's 'warn' words).

   THE LADDER, read off the data (every boss who fights, in his order: boss_map.json; THE MIDWIFE is met, never fought):
     L1 THE POT is 3 (his number)
     L2 the ladder never goes down: each boss has as many men as the one before or more, dressed for the same day or later
     L3 no growth left: no row carries rule 502's 'rises', and the boss module never reads them
     L4 every boss has a fixed day and the crew he was measured against (fixed.days, fixed.against: men, level, kit)
     L5 the top fits the phone: no band over 20 (PLUMBER EIGHTEEN measured the fight at 12, 20 and 33 a side; 20 fits a phone's memory)
     L6 every man is a real row of the bestiary (records/target/bb/enemies.json)
   ON THE DEMO, a new game at phone size, through the one driver:
     F1 THE SAME MEN WHATEVER HIS STRENGTH OR THE DAY: every boss's door (BohemiaHisMap.doorMsg, the one builder) hands the fight the
        same band and the same day, marked fixed, for a fresh crew on day 2 and a strong one on day 150, and the band is the row's
     W1 HIS PLACE ON THE MAP SAYS IT: THE POT found, his mark carries his count on his plate and one to three skulls, the skulls the
        fight played against the crew now (BohemiaBosses.warn, the job board's own reader)
     W2 THE CARD AT HIS SIGN SAYS IT: one of yours reads his sign out and the card says how many stand there, how many we are, and how
        it compares
     W3 HIS RUMOUR SAYS IT: his post on the phone's feed says how many stand at his door and how it compares for your crew
     W4 NO DEV TEXT (rule 569): the card's and the rumour's warning hold no digit, no percent, no range, no rule, no odds
   PLANTED FAILS (each must turn its own check red): P1 THE POT at 4; P2 a ladder that goes down; P3 a row with 'rises' back; P4 a row
   with no fixed day; P5 a band of 21; P6 a strong crew meeting one more man (the old rise); P7 a plate with no count; P8 a card line
   with no compare; P9 a rumour with no count; P10 a card line with a percent.
   C0 nothing threw. Pictures with BOSSES_SHOTS=1: records/target/bosses_six/raw/ (the record's small copies sit beside it). Run in the foreground, about 4 minutes.
   ============================================================================ */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.dirname(__dirname);
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + w + ']' : '')); };
const J = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const D = J('records/target/bb/boss_act_one.json'), MAP = J('records/target/bb/boss_map.json');
const ENEMIES = new Set(J('records/target/bb/enemies.json').rows.map(r => r.id));
const MEET = new Set(MAP.bosses.filter(m => m.how === 'meet').map(m => m.n));
const ORDER = MAP.bosses.map(m => m.n);
const menOf = b => { const band = [b.boss.kind].concat(b.crew || []); ((b.lair && b.lair.guards) || []).forEach(g => { for (let i = 0; i < (g.count | 0); i++) band.push(g.kind); }); return band; };
const fought = rows => rows.filter(b => b.boss && b.boss.kind && !MEET.has(b.n)).sort((a, b) => ORDER.indexOf(a.n) - ORDER.indexOf(b.n));
const KITS = new Set(['start', 'middle', 'late', 'endgame']);
const SHOTS = process.env.BOSSES_SHOTS === '1' ? path.join(ROOT, 'records', 'target', 'bosses_six', 'raw') : null;   /* BOSSES_SHOTS=1: the full pictures (the record keeps small copies) */
console.log('\nA BOSS IS A FIXED FIGHT, AND THE LADDER CLIMBS (rule 599)\n');

/* ---------- the ladder, off the data ---------- */
const L1 = rows => { const p = rows.find(b => b.n === 'THE POT'); return !!p && menOf(p).length === 3; };
const L2 = rows => { const F = fought(rows); return F.length >= 20 && F.every((b, i) => i === 0 || (menOf(b).length >= menOf(F[i - 1]).length && +b.fixed.days >= +F[i - 1].fixed.days)); };
const SRC = fs.readFileSync(path.join(ROOT, 'slices/bohemia_bosses.js'), 'utf8');
const L3 = (rows, src) => rows.every(b => !('rises' in b)) && !/\.rises\b/.test(src) && !/risesFor/.test(src);
const L4 = rows => fought(rows).every(b => b.fixed && +b.fixed.days > 0 && b.fixed.against && +b.fixed.against.men > 0 && +b.fixed.against.level > 0 && KITS.has(b.fixed.against.kit));
const L5 = rows => fought(rows).every(b => menOf(b).length <= 20);
const L6 = rows => fought(rows).every(b => menOf(b).every(k => ENEMIES.has(k)));
const F = fought(D.bosses);
const said = F.map(b => b.n.replace(/^THE /, '') + ' ' + menOf(b).length + '/d' + (b.fixed ? b.fixed.days : '?')).join(', ');
ok('L1 THE POT is 3 (his number)', L1(D.bosses), (D.bosses.find(b => b.n === 'THE POT') ? menOf(D.bosses.find(b => b.n === 'THE POT')).join(', ') : 'no POT'));
ok('L2 the ladder never goes down: as many men or more, the same day or later, boss after boss (' + F.length + ' who fight)', L2(D.bosses), said);
ok('L3 no growth left: no row has rule 502\'s rises, the boss module never reads them', L3(D.bosses, SRC), D.bosses.filter(b => 'rises' in b).map(b => b.n).join(', ') || 'none');
ok('L4 every boss has a fixed day and the crew he was measured against', L4(D.bosses), F.filter(b => !(b.fixed && b.fixed.against)).map(b => b.n).join(', ') || F.map(b => b.fixed.against.men + 'xL' + b.fixed.against.level + ' ' + b.fixed.against.kit).join(', '));
ok('L5 the top fits the phone: no band over 20', L5(D.bosses), 'most ' + Math.max.apply(null, F.map(b => menOf(b).length)));
ok('L6 every man is a real row of the bestiary', L6(D.bosses), F.map(b => menOf(b).filter(k => !ENEMIES.has(k)).join(',')).filter(Boolean).join('; ') || 'all real');
const cp = () => JSON.parse(JSON.stringify(D.bosses));
const p1 = cp(); p1.find(b => b.n === 'THE POT').crew.push('militia');
ok('P1 planted: THE POT at 4 turns L1 red', !L1(p1), '4');
const p2 = cp(); { const t = p2.find(b => b.n === 'THE TAP'); t.crew = t.crew.slice(0, 1); }
ok('P2 planted: THE TAP down to 2 turns L2 red', !L2(p2), 'THE TAP 2');
const p3 = cp(); p3[0].rises = { from: 60, per: 12, max: 8, guards: ['militia'] };
ok('P3 planted: a row with rises back turns L3 red', !L3(p3, SRC), 'THE POT rises');
const p4 = cp(); delete p4.find(b => b.n === 'THE LENS').fixed;
ok('P4 planted: a boss with no fixed day turns L4 red', !L4(p4), 'THE LENS');
const p5 = cp(); { const t = p5.find(b => b.n === 'THE COLD'); t.lair.guards.push({ kind: 'mercenary', count: 21 - menOf(t).length }); }
ok('P5 planted: a band of 21 turns L5 red', !L5(p5), 'THE COLD 21');

/* ---------- on the demo ---------- */
const F1 = (m) => !!m && m.fresh.length === F.length && m.fresh.every((a, i) => { const b = m.strong[i], row = F.find(r => r.n === a.n);
  return !!row && !!b && a.n === b.n && Array.isArray(a.band) && JSON.stringify(a.band) === JSON.stringify(b.band) && JSON.stringify(a.band) === JSON.stringify(menOf(row))
    && a.days === b.days && a.days === +row.fixed.days && a.fixed && b.fixed; });
const W1 = (m) => !!m && !!m.mark && m.mark.skulls >= 1 && m.mark.skulls <= 3 && m.mark.skulls === Math.max(1, m.warn.skulls) && m.warn.read && m.mark.men === 3 && /· 3$/.test(m.mark.plate || '');
const NOdev = (t) => !!t && !/[0-9%]|\brule\b|\bodds\b|\bchance\b|\bdraft\b/i.test(t);
const W2 = (m) => !!m && !!m.card && /^THREE OF THEM,/.test(m.card) && /OF US\./.test(m.card) && m.card.split('.').filter(s => s.trim()).length >= 2;
const W3 = (m) => !!m && !!m.rumour && /Three of them/.test(m.rumour) && !!m.rumourCompare;
const W4 = (m) => !!m && NOdev(m.card) && NOdev(m.rumourTail);

async function run(prof) {
  const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
  console.log('\n-- ' + prof + ' --');
  if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
  const d = await open({ profile: prof, fog: true });
  const fr = d.fr, page = d.page, errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 140)));
  const shot = async (name) => { if (SHOTS) { try { await d.shot(path.join(SHOTS, name + '.png')); } catch (e) {} } };
  const tapEl = async (h) => { const b = h && await h.boundingBox(); if (!b) return false; await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2); return true; };
  for (let i = 0; i < 80; i++) { await page.waitForTimeout(500); if (await fr.evaluate(() => !!(window.__FRESH_START && window.__FRESH_START.at) && !!window.BohemiaHisMap && !!BohemiaHisMap.data() && !!window.BohemiaBosses && !!BohemiaBosses.data()).catch(() => false)) break; }
  await fr.evaluate(() => { window.__BOSSES_TALK = true; });
  const inTown = () => fr.evaluate(() => { const sf = document.getElementById('settleFrame'); return !!sf && sf.style.display === 'block'; }).catch(() => false);
  const leaveTown = async () => { for (let k = 0; k < 3 && await inTown(); k++) { await page.waitForTimeout(900);
    if (!await tapEl(await page.$('#bohphone .bpctx.town .lv'))) { const sfr = page.frames().find(f => /SETTLEMENT/.test(f.url())); if (sfr) await tapEl(await sfr.$('#leave')); } await page.waitForTimeout(1300); } };
  for (let i = 0; i < 80; i++) { const t = await fr.evaluate(() => ({ on: !!(window.__START_IN_TOWN), opened: !!(window.__START_IN_TOWN && window.__START_IN_TOWN.opened) })).catch(() => ({})); if (t.opened || (i > 12 && !t.on)) break; await page.waitForTimeout(500); }
  await leaveTown();

  /* F1: every boss's door at a fresh crew on day 2 and a strong crew on day 150 (the map's own strength and day, swapped and put back) */
  const f1 = await fr.evaluate(() => {
    const names = BohemiaBosses.data().bosses.filter(b => b.boss && b.boss.kind && b.boss.kind !== 'citizen' && !b.meet).map(b => b.n);
    const keep = { prs: window.partyRosterStrength, pd: window.partyDays, js: BohemiaJobKinds.strength, cs: window.__COMPANY_STRENGTH };
    const take = () => names.map(n => { const m = BohemiaHisMap.doorMsg(n); return { n, band: m && m.party && m.party.band ? m.party.band.slice() : null, days: m && m.party ? m.party.days : null, fixed: !!(m && m.boss && m.boss.fixed), count: m && m.party ? m.party.count : null }; });
    const set = (s, dd, men) => { window.partyRosterStrength = () => s; window.partyDays = () => dd; BohemiaJobKinds.strength = () => ({ strength: s, men: men, counted: men, levels: s, kit: 0 }); window.__COMPANY_STRENGTH = { strength: s, men: men, counted: men }; };
    let out = null;
    try { set(30, 2, 3); const fresh = take(); set(600, 150, 12); const strong = take(); out = { fresh, strong }; }
    finally { window.partyRosterStrength = keep.prs; window.partyDays = keep.pd; BohemiaJobKinds.strength = keep.js; window.__COMPANY_STRENGTH = keep.cs; }
    return out;
  });
  ok('F1 ' + prof + ': every boss stands the same men on the same day for a fresh crew on day 2 and a strong one on day 150', F1(f1),
    f1 ? f1.fresh.map((a, i) => a.n.replace(/^THE /, '') + ' ' + (a.band || []).length + '/' + ((f1.strong[i].band || []).length) + ' d' + a.days + '/' + f1.strong[i].days).join(', ') : 'no doors');
  const p6 = f1 && JSON.parse(JSON.stringify(f1)); if (p6) p6.strong[0].band.push('brigand_marauder');
  ok('P6 planted: a strong crew meeting one more man at THE POT (the old rise) turns F1 red', !F1(p6), 'THE POT +1');

  /* W: THE POT's sign up, his rumour on the feed, the sign read (found), the read played, his mark and his card */
  await fr.evaluate(() => { const H = BohemiaHisMap.state(); if (!H.boss.sign && !H.boss.found['THE POT']) BohemiaHisMap.placeSign(); });
  for (let i = 0; i < 40; i++) { if (await fr.evaluate(() => !!BohemiaHisMap.state().boss.sign || !!BohemiaHisMap.state().boss.found['THE POT']).catch(() => false)) break; await page.waitForTimeout(500); }
  let warn = null;
  for (let i = 0; i < 150; i++) { warn = await fr.evaluate(() => { const W = BohemiaBosses.warnRead('THE POT'); return W ? JSON.parse(JSON.stringify(W)) : null; }).catch(() => null); if (warn && warn.read) break; await page.waitForTimeout(600); }
  /* the rumour: posted while his sign is in the world, once the read is in (or after the wait) */
  let rum = null;
  for (let i = 0; i < 90; i++) { rum = await fr.evaluate(() => { try { render(); } catch (e) {} const L = BohemiaBosses.last(), P = (window.BOHEMIA_FEED && BOHEMIA_FEED.posts()) || [];
      const row = BohemiaBosses.data().bosses.find(b => b.n === 'THE POT'), post = P.find(p => p && row.rumour && p.who === row.rumour.who && String(p.txt).indexOf(row.rumour.txt.slice(0, 24)) === 0);
      return { said: L.rumourSaid || null, post: post ? String(post.txt) : null, base: row.rumour.txt }; }).catch(() => null); if (rum && rum.post) break; await page.waitForTimeout(500); }
  const found = await fr.evaluate(() => { if (!BohemiaHisMap.state().boss.found['THE POT']) BohemiaHisMap.readSign(); const f = BohemiaHisMap.state().boss.found['THE POT']; return f ? { x: f.x, y: f.y } : null; });
  /* his card, read out at his sign */
  let card = null;
  for (let i = 0; i < 80; i++) { card = await fr.evaluate(() => { const el = document.querySelector('#roadcard .rcwarn'); return el ? el.textContent : null; }).catch(() => null);
    if (card && card.split('.').filter(s => s.trim()).length >= 2) break; await page.waitForTimeout(500); }
  await shot('after_the_card_' + prof);
  for (let k = 0; k < 6; k++) { const up = await fr.evaluate(() => { const b = document.querySelector('#roadcard .rcb button'); if (!b) return false; const r = b.getBoundingClientRect(), cs = getComputedStyle(document.getElementById('roadcard')); return r.width > 0 && r.height > 0 && cs.display !== 'none' && cs.visibility !== 'hidden'; }).catch(() => false);
    if (!up) break; await page.waitForTimeout(800); await tapEl(await fr.$('#roadcard .rcb button')); await page.waitForTimeout(900); }   /* GOT IT, by a finger */
  /* his mark: the camera on his place, the map drawn, what it drew */
  const mark = found ? await fr.evaluate((f) => { try { camLetGo(); } catch (e) {} for (let k = 0; k < 3; k++) { const L = BohemiaHisMap.last(), p = iso(f.x, f.y, L.ox, L.oy); panX += CVW / 2 - p.sx; panY += CVH / 2 - (p.sy + TH * 0.5); try { clampPan(); } catch (e) {} render(); }
    const B = (BohemiaHisMap.last().drew.boss || []).find(b => b.n === 'THE POT'); return B ? JSON.parse(JSON.stringify(B)) : null; }, found) : null;
  await shot('after_the_map_' + prof);
  /* the picture of before: the same mark with no warning (the old mark: one skull, his name) */
  if (found) { await fr.evaluate(() => { window.__W_KEEP = BohemiaBosses.warn; BohemiaBosses.warn = () => null; render(); }); await shot('before_the_map_' + prof); await fr.evaluate(() => { BohemiaBosses.warn = window.__W_KEEP; render(); }); }
  const tail = rum && rum.post ? rum.post.slice(String(rum.base).length).trim() : null;
  const m = { mark, warn: warn || {}, card, rumour: rum && rum.post, rumourTail: tail, rumourCompare: !!(tail && /[.!]\s*\S/.test(tail)) };
  ok('W1 ' + prof + ': THE POT\'s mark on the map says his count and how he compares (one to three skulls, the fight played)', W1(m),
    mark ? 'plate "' + mark.plate + '", ' + mark.skulls + ' skull(s), the read ' + (warn && warn.skulls) + (warn && warn.read ? '' : ' (NOT READ)') : 'not drawn' + (found ? '' : ', not found'));
  ok('W2 ' + prof + ': the card at his sign says how many stand there, how many we are, and how it compares', W2(m), card || 'no line');
  ok('W3 ' + prof + ': his rumour on the feed says how many and how it compares for your crew', W3(m), rum && rum.post ? '...' + tail : 'no post');
  ok('W4 ' + prof + ': no dev text in the warning (no digit, percent, range, rule, odds)', W4(m), (card || '') + ' | ' + (tail || ''));
  ok('P7 planted: a plate with no count turns W1 red', !W1(Object.assign({}, m, { mark: mark && Object.assign({}, mark, { plate: 'THE POT', men: null }) })), 'THE POT');
  ok('P8 planted: a card line with no compare turns W2 red', !W2(Object.assign({}, m, { card: 'THREE OF THEM, FIVE OF US.' })), 'count only');
  ok('P9 planted: a rumour with no count turns W3 red', !W3(Object.assign({}, m, { rumour: rum && rum.base })), 'the old post');
  ok('P10 planted: a card line with a percent turns W4 red', !W4(Object.assign({}, m, { card: 'THREE OF THEM, FIVE OF US. 72% TO WIN.' })), '72%');
  ok('C0 ' + prof + ': nothing threw', errs.length === 0, errs.slice(0, 3).join(' | ') || '0 errors');
  await d.close();
}

(async () => {
  try { await run('phone_portrait'); } catch (e) { ok('the demo walk ran', false, String(e && e.stack || e).slice(0, 300)); }
  console.log('\nA BOSS IS A FIXED FIGHT: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
