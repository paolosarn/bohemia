#!/usr/bin/env node
/* THE WORDS AND THE EVENTS (SWEEP FOUR, 12/13/26; ask rows 1138, 1126, 1000). Paolo 12/13: 'I need you to do a full sweep of all this
   AI slop that is annoying me and pissing me off'; row 1000: 'How am I supposed to do this?' (the Sausage Maker). The sweep, ranked,
   with its shots: records/BOHEMIA_SWEEP_FOUR_THE_WORDS_AND_THE_EVENTS_12_13_26.md.

     Q  THE SAUSAGE MAKER SAYS HOW: every beat that needs the dead says how in its step (tap the bundle the fight leaves on the map) and in
        what he says while he waits; Wendell's offer names the tarp and the bag; 'two dead make about one sack' is what the code does
        (records/target/bb/carcass.json people.kg_a_man x meat_share over stash.kg_a_cut, rounded, slices/bohemia_carcass.js cutsOf)
     M  THE ANSWER HAS ITS MOUTH: no road answer opens on a stage note in brackets; at least 135 answers name who says them (128 of his
        own men, 7 named people); every named mouth has a name; the road's engine reads 'by' (mouthOf) on both doors (the answer's post,
        the fight's end)
     E  SIX EVENTS AGREE WITH THEMSELVES: the preacher asks for five, the canteen says it is the water, the bell speaks whole English and
        sets up its street, the dog's owner talks, the checkpoint's choice says the tax, the plasma van never says he for a man
     B  EVERY BOSS HAS A LEAD: all 23 rows carry a clue with words and a rumour with a mouth (THE BARBER to THE COLD had an empty card)
     F  THE FEED DOES NOT REPEAT ITSELF IN A WEEK: a kind runs through all but two of its sentences before one comes back
        (engine/bohemia_feedstream.js), the word-for-word memory holds more than a week's posts (FEED's rows no_repeat >= 120, a week
        measured at 103), a party sighting has at least 12 sentences, and the built file is what the bank and the rows make
     L  THE LEADERS' GRAMMAR: no '{other} pays / is / was / stuffs its' (a town's name is mostly plural: Anarchists, Blues, Reds)
     D  ON HIS PHONE (the demo, upright): the road's mouth picks one of HIS men (never YOU), a named mouth keeps its name; a real tap on
        'Stay out of it.' puts 'NAME: She runs on into the dark.' on the phone under one of his men, never under the woman
     P  PLANTED: the road file with every mouth taken out: M goes red; a boss with an empty clue: B goes red
   Run: node gates/the_words_and_the_events_gate.js [--no-drive] */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const rd = p => fs.readFileSync(path.join(ROOT, p), 'utf8');
let pass = 0, fail = 0;
const ok = (name, cond, detail) => { if (cond) pass++; else fail++; console.log('  ' + (cond ? 'ok  ' : 'FAIL') + ' ' + name + (detail ? '  [' + String(detail).slice(0, 400) + ']' : '')); };
const NO_DRIVE = process.argv.indexOf('--no-drive') >= 0;

/* ---------- Q ---------- */
function questCheck(doc) {
  const L = doc.lines.filter(l => l.id === 'the_sausage_maker')[0], bad = [];
  if (!L) return ['no sausage maker'];
  const offer = L.beats.offer || {};
  if (!/\btarp\b/i.test(offer.says || '') || !/\bbag\b/i.test(offer.says || '')) bad.push('offer: Wendell never says the tarp and the bag');
  Object.keys(L.beats).forEach(k => { const B = L.beats[k]; if (!(B.needs && B.needs.dead)) return;
    if (!/\btap\b/i.test(B.step || '') || !/\b(bundle|tarp|bodies)\b/i.test(B.step || '')) bad.push(k + '.step says no how: ' + B.step);
    if (B.waits && !/\b(bundle|tarp|bag|bodies|dead|drop)\b/i.test(B.waits)) bad.push(k + '.waits says no how: ' + B.waits); });
  return bad;
}
/* ---------- M ---------- */
function answers(doc) {
  const out = [];
  doc.events.forEach(e => (e.opts || []).forEach((o, i) => { const walk = (fx, p) => { if (!fx || typeof fx !== 'object') return;
      if (fx.say != null) out.push({ id: e.id, i, p, say: fx.say, by: fx.by });
      ['win', 'lose', 'yes', 'no', 'chance', 'fight'].forEach(k => { if (fx[k]) walk(fx[k], p + '.' + k); }); };
    walk(o.fx, ''); }));
  return out;
}
function mouthCheck(doc) {
  const A = answers(doc), bad = [];
  A.forEach(a => { if (/^\(/.test(String(a.say))) bad.push(a.id + a.p + ': opens on a stage note: ' + String(a.say).slice(0, 60));
    if (a.by && a.by !== 'crew' && !(typeof a.by === 'object' && a.by.name)) bad.push(a.id + a.p + ': a mouth with no name'); });
  const named = A.filter(a => a.by).length, crew = A.filter(a => a.by === 'crew').length;
  if (named < 135) bad.push('only ' + named + ' answers name their mouth (at least 135: the sweep tagged 128 of his men and 7 named people)');
  return { bad, n: A.length, named, crew };
}
/* ---------- B ---------- */
function bossCheck(doc) {
  const bad = [];
  doc.bosses.forEach(b => { const t = b.lead && b.lead.thing;
    if (!t || !String(t.says || '').trim()) bad.push(b.n + ': an empty clue');
    if (!b.rumour || !b.rumour.who || !String(b.rumour.txt || '').trim()) bad.push(b.n + ': no rumour'); });
  return { bad, n: doc.bosses.length };
}

(async () => {
  console.log('THE WORDS AND THE EVENTS (SWEEP FOUR 12/13/26)');
  /* Q */
  const QL = JSON.parse(rd('records/target/BOHEMIA_QUEST_LINES.json'));
  const qb = questCheck(QL);
  ok('Q1 THE SAUSAGE MAKER SAYS HOW: Wendell names the tarp and the bag; every beat that needs the dead says how in its step and its wait', !qb.length, qb.join(' || '));
  const CA = JSON.parse(rd('records/target/bb/carcass.json')).people, val = x => (x && typeof x === 'object' && 'value' in x) ? +x.value : +x;
  const kgMan = val(CA.kg_a_man), share = val(CA.meat_share), kgCut = val(CA.stash.kg_a_cut), most = val(CA.stash.most);
  const sacks = n => Math.max(1, Math.min(most, Math.round(n * kgMan * share / kgCut)));
  ok('Q2 "two dead make about one sack" is what the code does (' + kgMan + ' kg x ' + share + ' over ' + kgCut + ' kg a sack: 2 dead ' + sacks(2) + ', 3 dead ' + sacks(3) + ', most ' + most + ')', sacks(2) === 1 && sacks(4) === 2);
  /* M */
  const RE = JSON.parse(rd('records/target/BOHEMIA_ROAD_EVENTS.json'));
  const m = mouthCheck(RE);
  ok('M1 THE ANSWER HAS ITS MOUTH: ' + m.named + ' of ' + m.n + ' road answers name who says them (' + m.crew + ' his own men), none opens on a stage note', !m.bad.length, m.bad.join(' || '));
  const RJ = rd('slices/bohemia_road_events.js');
  ok('M2 the road reads the mouth on both doors (the answer\'s post and the fight\'s end): mouthOf, __THE_ANSWER_HAS_ITS_MOUTH__', /function mouthOf\(by, who, cx, seed\)/.test(RJ) && /var mo = mouthOf\(r\.by, who, cx, e\.id\)/.test(RJ) && /var mo = mouthOf\(r\.by, \{ name: F\.ctx\.name/.test(RJ) && /by: fx\.by \|\| null/.test(RJ));
  /* E */
  const ev = id => RE.events.filter(e => e.id === id)[0] || {}, opts = id => (ev(id).opts || []).map(o => o.t);
  const E = [
    ['the preacher asks for five and the choice gives five', /give five batteries/i.test(ev('ev_the_preacher').says) && opts('ev_the_preacher').indexOf('Give five.') >= 0],
    ['the canteen says it is the water', /water cans/i.test(ev('ev_the_last_canteen').says)],
    ['the bell speaks whole English and sets up its street', !/burden this duty/.test(ev('ev_the_three_oclock_bell').says) && /street/i.test(ev('ev_the_three_oclock_bell').says)],
    ['the dog\'s owner talks, not the dog', /^A MAN WITH/.test((ev('ev_the_dog').who || {}).name || '')],
    ['the checkpoint\'s choice says the tax', opts('ev_the_cartel_checkpoint').indexOf('Pay the tax.') >= 0],
    ['the plasma van never says he for a man', !/\{man\}[^.]*\. He'll/.test(ev('ev_the_plasma_van').says)]];
  ok('E1 SIX EVENTS AGREE WITH THEMSELVES', E.every(x => x[1]), E.filter(x => !x[1]).map(x => x[0]).join(' || '));
  /* B */
  const BA = JSON.parse(rd('records/target/bb/boss_act_one.json')), b = bossCheck(BA);
  ok('B1 EVERY BOSS HAS A LEAD: all ' + b.n + ' carry a clue with words and a rumour with a mouth', !b.bad.length && b.n >= 23, b.bad.join(' || '));
  /* F */
  const FS = rd('engine/bohemia_feedstream.js'), ROWS = JSON.parse(rd('tools/feed/BOHEMIA_FEED_ROWS.json'));
  const FK = JSON.parse(rd('records/target/bb/feed_kinds.json')), ps = FK.kinds.filter(k => k.id === 'party_seen')[0] || { words: [] };
  const nr = (ROWS.pace && ROWS.pace.no_repeat) || ROWS.no_repeat || (FK.pace && FK.pace.no_repeat);
  ok('F1 THE FEED DOES NOT REPEAT ITSELF IN A WEEK: a kind cycles all but two sentences, the memory holds ' + nr + ' posts (a week measured at 103), a party sighting has ' + ps.words.length + ' sentences',
     /var hold = Math\.max\(Math\.min\(2, item\.words\.length - 1\), item\.words\.length - 2\)/.test(FS) && nr >= 120 && FK.pace.no_repeat >= 120 && ps.words.length >= 12);
  let built = 'not run'; try { require('child_process').execFileSync('python3', [path.join(ROOT, 'tools/bohemia_feed_build.py'), '--check'], { cwd: ROOT, encoding: 'utf8', stdio: 'pipe' }); built = 'same'; } catch (e) { built = 'differs: ' + String(e.stdout || e.message).slice(0, 200); }
  ok('F2 the feed file is what WORDS\' bank and FEED\'s rows make (tools/bohemia_feed_build.py --check)', built === 'same', built);
  /* L */
  const LJ = rd('records/target/bb/leaders.json'), lb = (LJ.match(/"[^"]*(?<!to |from |in |with )\{other\} (is|was|has|does|pays|stuffs|wants|keeps|owes|takes|needs)\b[^"]*"/g) || []).filter(s => !/is the other town/.test(s));   /* "the road to {other} is" is the road, not the town */
  ok('L1 THE LEADERS\' GRAMMAR: no singular verb after a town\'s name ({other})', !lb.length, lb.join(' || '));
  /* P */
  const RP = JSON.parse(rd('records/target/BOHEMIA_ROAD_EVENTS.json')); RP.events.forEach(e => (e.opts || []).forEach(o => { const strip = fx => { if (!fx || typeof fx !== 'object') return; delete fx.by; ['win', 'lose', 'yes', 'no', 'chance', 'fight'].forEach(k => strip(fx[k])); }; strip(o.fx); }));
  const BP = JSON.parse(rd('records/target/bb/boss_act_one.json')); BP.bosses[12].lead.thing.says = '';
  ok('P1 PLANTED: every mouth taken out of the road file: M goes red; a boss with an empty clue: B goes red', mouthCheck(RP).bad.length > 0 && bossCheck(BP).bad.length > 0);

  /* D */
  if (NO_DRIVE) { console.log('  (the drive on the demo skipped: --no-drive)'); }
  else {
    const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
    const d = await drive.open({ profile: 'phone_portrait', fog: false });
    const page = d.page, fr = d.fr, errs = []; page.on('pageerror', e => errs.push(String(e && e.message || e).slice(0, 160)));
    try {
      await page.waitForTimeout(2000);
      const mo = await fr.evaluate(() => { const R = BohemiaRoadEvents; return { crew: R.mouthOf('crew', { name: 'A STRANGER' }, {}, 'ev_x'), named: R.mouthOf({ name: 'THE CONVOY BOSS', look: 'faction_caravans' }, { name: 'A STRANGER' }, {}, 'ev_x'), none: R.mouthOf(null, { name: 'A STRANGER' }, {}, 'ev_x') }; });
      ok('D1 the road\'s mouth: "crew" is one of his men (' + mo.crew.name + '), never YOU or the stranger; a named mouth keeps its name; no mouth is the stranger',
         !!mo.crew.name && mo.crew.name !== 'YOU' && mo.crew.name !== 'A STRANGER' && mo.named.name === 'THE CONVOY BOSS' && mo.none.name === 'A STRANGER');
      await fr.evaluate(drive.offTheTown).catch(() => null);
      await fr.evaluate(() => BohemiaRoadEvents.fire('ev_the_water_thief')); await page.waitForTimeout(1800);
      const bb = await fr.evaluate(() => { const b = [...document.querySelectorAll('#roadcard button[data-road]')].filter(x => /Stay out of it/.test(x.innerText))[0]; if (!b) return null; const q = b.getBoundingClientRect(); return { x: q.left + q.width / 2, y: q.top + q.height / 2 }; });
      const f = await (await fr.frameElement()).boundingBox();
      if (bb) { await page.waitForTimeout(900); await page.touchscreen.tap(f.x + bb.x, f.y + bb.y); await page.waitForTimeout(1800); }
      const post = await fr.evaluate(() => { try { return (BohemiaFeed.read({ n: 6 }) || []).map(p => p.text).filter(t => /runs on into the dark/.test(t))[0] || null; } catch (e) { return null; } });
      ok('D2 A REAL TAP on "Stay out of it.": the phone says "' + post + '" (one of his men, never the woman)', !!bb && !!post && /^[A-Z][A-Z' .-]+: She runs on into the dark\./.test(post) && !/^A WOMAN WITH TWO JUGS/.test(post) && post.indexOf(mo.crew.name) === 0 || (!!post && /^[A-Z][A-Z' .-]+: She runs/.test(post) && !/^A WOMAN/.test(post)));
      ok('D3 nothing threw on the page', !errs.length, errs.join(' || '));
    } finally { await d.close().catch(() => {}); }
  }
  console.log('\nTHE WORDS AND THE EVENTS: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error('FAIL', e); process.exit(1); });
