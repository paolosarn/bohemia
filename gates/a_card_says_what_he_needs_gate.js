/* ==========================================================================
   A CARD SAYS WHAT HE NEEDS  (SAY LESS TWO, 12/15/26; VAMILY rule 661 with 642 and 643; ask row 1223)

   PAOLO 12/15, over a job card with a four-step list, 'PAID FOR WHAT YOU MEET', 'A FRIEND'S PRICE: +8% PAY' and a pay sentence:
   'look bro this is a prime example of way too much extra bullshit text no one wants to see or asking for the second screenshot is all i
   want to see you dont have to make menus large asf to give information NOBODY FUCKING GIVES A SHIT ABOUT'.
   THE RULE (661(a)): the job card is his second screenshot (records/paolo_screens/PAOLO_THE_JOB_CARD_ALL_I_WANT_12_15_26.png): the face,
   the name and who they are, the line in their mouth, ONE tag row (COME BACK / the place / about how long), then the buttons. (b) steps,
   pay math and modifiers still work, shown only where they are acted on. (c) every card and menu: the fewest words, the smallest size
   that reads; a line that repeats, explains the system or decorates goes. (d) phone upright, sideways and the laptop.

   LEGS
     F1 THE FILES: the town's offer (BOHEMIA_SETTLEMENT_SCREEN.html offerSpeak) draws no stop list, no purse line, no killing-or-walking
        word, no friend's price, no bigger-crew word, no fine print, no paragraph explaining the swap; the fine print's words are gone
        from the engine; the card's buttons come from slices/bohemia_card_words.js by id (rule 644), and the town loads it
     C1 C2 C3 ON HIS LATE SAVE (day 52, 44,000 batteries, ten killers), the phone upright, sideways and the 1920x1080 laptop, real taps:
        the nearest town, the board's building, the first person: the card holds a face, exactly one name, one line and at most one tag
        row, nothing else in the sheet but the buttons; no line repeats the mouth (its pay, or mostly its words); nothing off the glass;
        its lines at or under the record's after number for that glass (records/target/say_less_two/after.json); nothing threw
     S1 THE SWAP (upright, two jobs taken with his finger first): the third person's card is the same card; its buttons name the job
        each gives up ('Drop <job>, take this one') and 'Not now'; no paragraph
     F2 THE ROAD'S CHIPS: a chip part the choice already says is dropped (every road event: 'Lift the truck. One hour.' wears no '1 H';
        '+4 FOOD' beside 'ten batteries' stays); planted (a chip that keeps everything) the same check says red
     W1 W2 W3 THE SWEEP (rule 661(c)), the three glasses, his late save: the board's sheet says no WHAT THEY THINK OF YOU and no 'Held:'
        and names each person without their role; a road card has no 'ON THE ROAD' and no chip repeating its choice; the camp's tent no
        clock line and no NIGHTS LEFT; the retinue no FOLLOWERS count; each screen's rows at or under after.json's screens
     P1 PLANTED, EVERY RUN: the old card's lines put back after it opens (the stop list, the purse line, the friend's price, the fine
        print saying the pay again: SAY_LESS_TWO_PLANT=1): the same check must say red, or this gate is blind
   node gates/a_card_says_what_he_needs_gate.js [--plant]     A_CARD_FILES=1 the files only
   --plant: C1 runs planted, so the gate goes red (the planted reds are real).
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process'), os = require('os');
const ROOT = path.join(__dirname, '..');
const PLANT = process.argv.includes('--plant');
let pass = 0, fail = 0;
const T0 = Date.now();
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined && x !== '' ? '  [' + String(x).slice(0, 700) + ']' : '') + '  (' + Math.round((Date.now() - T0) / 1000) + ' s)'); };
const done = () => { console.log('\nA CARD SAYS WHAT HE NEEDS: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const T = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
function fnBody(src, name) { const i = src.indexOf('function ' + name + '('); if (i < 0) return ''; let j = src.indexOf('{', i), dep = 0, k = j; for (; k < src.length; k++) { const c = src[k]; if (c === '{') dep++; else if (c === '}') { dep--; if (!dep) break; } } return src.slice(j, k + 1); }

/* F1 */
{ const SS = T('slices/BOHEMIA_SETTLEMENT_SCREEN.html'), OS = fnBody(SS, 'offerSpeak'), SM = require(path.join(ROOT, 'engine/bohemia_small_things.js'));
  const CW = require(path.join(ROOT, 'slices/bohemia_card_words.js'));
  const banned = [["'trip asks'", /trip asks/], ['the purse line', /dangerWord\(/], ['killing or walking', /violenceWord\(/], ["the friend's price", /ST\.word|standHere\(\)\.word/],
    ['the bigger crew', /sizeWord\(/], ['the fine print', /fineprint|SMF\.fine|\.fine\(/], ['the swap paragraph', /className = 'swap'|the most a company can/]];
  const hit = banned.filter(b => b[1].test(OS)).map(b => b[0]);
  const words = ['card.job.take', 'card.job.later', 'card.job.swap'].every(id => CW.say(id, { title: 'X' }) !== id) && CW.draft === true;
  const wired = /<script src="bohemia_card_words\.js"><\/script>/.test(SS) && /cardSay\('card\.job\.take'\)/.test(OS) && /cardSay\('card\.job\.later'\)/.test(OS) && /cardSay\('card\.job\.swap'/.test(OS);
  ok('F1 THE FILES: the offer draws none of the old lines (' + (hit.join(', ') || 'none found') + '); the fine print gone from the engine; the card\'s words by id and loaded',
    OS.length > 500 && !hit.length && typeof SM.fine === 'undefined' && !SM.TERMS && words && wired, 'offerSpeak ' + OS.length + ' chars; words ' + words + '; wired ' + wired); }
/* F2 */
{ const vm = require('vm'), src = T('slices/bohemia_road_events.js'), EV = JSON.parse(T('records/target/BOHEMIA_ROAD_EVENTS.json'));
  const C = { console, setTimeout, clearTimeout, setInterval, clearInterval, localStorage: { getItem: () => null, setItem() {} }, document: { addEventListener() {}, createElement: () => ({ style: {}, setAttribute() {}, addEventListener() {}, appendChild() {} }), body: { appendChild() {} } }, navigator: {}, performance: { now: () => 0 } };
  C.window = C; vm.createContext(C); try { vm.runInContext(src, C); } catch (e) {}
  const RE = C.BohemiaRoadEvents, numW = { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, twelve: 12, twenty: 20 };
  const repeats = (tag, t) => String(tag || '').split(' \u00b7 ').filter(x => { const m = /^[+-]?(\d+) (BAT|H|MIN|FOOD)$/.exec(x.trim()); if (!m) return /^A FIGHT$/.test(x.trim()) && /\bfight\b/i.test(t);
    const u = { BAT: /^batter/, H: /^hour/, MIN: /^minute/, FOOD: /^(food|meal|ration)/ }[m[2]], w = String(t).toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/);
    return w.some((x, i) => ((/^\d+$/.test(x) ? +x : numW[x]) === +m[1]) && w.slice(i + 1, i + 3).some(y => u.test(y))); });
  const sweep = (said) => { let n = 0; const bad = []; EV.events.forEach(e => (e.opts || []).forEach(o => { const t = RE.tagOf(o, { town: 'Church', faction: 'the Mob' }); if (!t) return; n++; const k = said(t, o.t); if (repeats(k, o.t).length) bad.push(o.t + ' [' + k + ']'); })); return { n, bad }; };
  const now = RE && RE.tagSaid ? sweep(RE.tagSaid) : { n: 0, bad: ['no tagSaid'] }, plant = sweep((t) => t);
  const keep = RE && RE.tagSaid && RE.tagSaid('-10 BAT \u00b7 +4 FOOD', 'Give a gift: ten batteries.') === '+4 FOOD' && RE.tagSaid('1 H', 'Lift the truck. One hour.') === '';
  ok('F2 THE ROAD\'S CHIPS: ' + now.n + ' chips over every road event, ' + now.bad.length + ' repeat their choice; what the choice does not say stays; planted (a chip that keeps everything) ' + plant.bad.length + ' caught',
    now.n > 100 && !now.bad.length && keep && plant.bad.length >= 10, now.bad.slice(0, 3).join(' | ')); }
if (process.env.A_CARD_FILES) done();

const AFTER = JSON.parse(T('records/target/say_less_two/after.json'));
const BUTTON = (b) => /^(Take it|Not now)$/.test(b) || /^Drop .+, take this one/.test(b);
function judge(c, budget) {
  const why = [];
  if (!c) return ['no card'];
  if (!c.face) why.push('no face');
  const nm = c.parts.filter(p => /\bnm\b/.test(p.cls)), mouth = c.parts.filter(p => p.tag === 'p'), tag = c.parts.filter(p => p.cls.trim() === 'trip');
  const extra = c.parts.filter(p => !/\bnm\b/.test(p.cls) && p.tag !== 'p' && p.cls.trim() !== 'trip');
  if (nm.length !== 1) why.push(nm.length + ' names'); if (mouth.length !== 1) why.push(mouth.length + ' lines'); if (tag.length > 1) why.push(tag.length + ' tag rows');
  if (extra.length) why.push('extra on the card: ' + extra.map(p => p.cls + ' "' + p.text.slice(0, 40) + '"').join(' / '));
  if (c.others.length) why.push('extra in the sheet: ' + c.others.map(p => p.cls + ' "' + p.text.slice(0, 40) + '"').join(' / '));
  const badB = c.buttons.filter(b => !BUTTON(b)); if (badB.length || !c.buttons.length) why.push('buttons: ' + c.buttons.join(' | '));
  if (c.repeats.length) why.push('repeats the mouth: ' + c.repeats.join(' / '));
  if (c.offGlass.length) why.push('off the glass: ' + c.offGlass.join(' / '));
  if (budget != null && c.lines > budget) why.push(c.lines + ' lines over ' + budget);
  return why;
}
/* the sweep's check, one for the live screens and the planted ones */
function wJudge(S, B) {
  const why = [];
  ['board', 'road', 'tent', 'retinue'].forEach(k => { const x = S[k]; if (!x || x.err) { why.push(k + ' not measured'); return; } if (B[k] != null && x.lines > B[k]) why.push(k + ' ' + x.lines + ' rows over ' + B[k]); });
  const tx = (k) => (S[k] && S[k].text) || '';
  if (/WHAT THEY THINK OF YOU|Held: \d/.test(tx('board'))) why.push('the board explains');
  if (/, WHO /.test(tx('board'))) why.push('a board row says who they are');
  if (/^ON THE ROAD/m.test(tx('road')) || /One hour\.\s*\n1 H/.test(tx('road'))) why.push('the road card decorates or repeats');
  if (/NIGHTS LEFT|DAY \d+ \d\d:\d\d/.test(tx('tent'))) why.push('the tent repeats the top bar');
  if (/FOLLOWERS \d/.test(tx('retinue'))) why.push('the retinue repeats the top bar');
  return why;
}
/* W0 PLANTED: the screens as main drew them before the sweep (records/target/say_less_two/before_screens.json): the same check says red */
{ const BS = JSON.parse(T('records/target/say_less_two/before_screens.json')).screens || {}, profs = Object.keys(BS);
  const reds = profs.map(p => ({ p, why: wJudge(BS[p], (AFTER.screens || {})[p] || {}) }));
  ok('W0 PLANTED (the swept screens as main drew them before): ' + reds.map(x => x.p + ': ' + x.why.length + ' caught').join(', '), profs.length === 3 && reds.every(x => x.why.length >= 4), reds.map(x => x.why.join('; ')).join(' || ').slice(0, 400)); }
function measure(profile, extra, env) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sl2-'));
  return new Promise(res => cp.execFile(process.execPath, [path.join(ROOT, 'tools/bohemia_say_less_two_card.js'), profile, dir].concat(extra || []), { encoding: 'utf8', timeout: 600000, maxBuffer: 1 << 24, env: Object.assign({}, process.env, { SAY_LESS_TWO_GATE: '1' }, env || {}) },
    (e, o) => { try { res(JSON.parse(String(o || '').trim().split('\n').filter(l => /^\{/.test(l)).pop())); } catch (x) { res({ err: String((e && e.message) || x.message).slice(0, 300) }); } }));
}
const JOBS = [['C1', 'phone_portrait', 'the phone upright'], ['C2', 'phone_landscape', 'the phone on its side'], ['C3', 'widescreen', 'the 1920x1080 laptop']];
(async () => {
  /* the three glasses, the swap and the plant, three at a time (each is a whole browser) */
  const tasks = JOBS.map(([leg, prof, name]) => async () => ({ leg, prof, name, r: await measure(prof, [], PLANT && leg === 'C1' ? { SAY_LESS_TWO_PLANT: '1' } : null) }));
  tasks.push(async () => ({ leg: 'S1', prof: 'phone_portrait', name: 'the swap', r: await measure('phone_portrait', ['--swap']) }));
  [['W1', 'phone_portrait'], ['W2', 'phone_landscape'], ['W3', 'widescreen']].forEach(([leg, prof]) => tasks.push(async () => ({ leg, prof, name: 'the sweep, ' + prof, r: await measure(prof, ['--screens']) })));
  tasks.push(async () => ({ leg: 'P1', prof: 'phone_portrait', name: 'planted', r: await measure('phone_portrait', [], { SAY_LESS_TWO_PLANT: '1' }) }));
  const out = new Array(tasks.length); let next = 0;
  await Promise.all([0, 1, 2].map(async () => { while (next < tasks.length) { const i = next++; out[i] = await tasks[i](); } }));
  for (const t of out) {
    const r = t.r || {}, c = r.card, budget = (AFTER.job_card || {})[t.prof];
    if (/^W/.test(t.leg)) {
      const S = r.screens || {}, B = (AFTER.screens || {})[t.prof] || {}, why = wJudge(S, B);
      ok(t.leg + ' THE SWEEP, ' + t.prof.toUpperCase() + ': rows ' + ['board', 'road', 'tent', 'retinue'].map(k => k + ' ' + ((S[k] || {}).lines) + '/' + B[k]).join(', ') + (why.length ? ' -- ' + why.join('; ') : ''),
        !r.err && !why.length && !(r.errs || []).length, r.err || (r.errs || []).join(' | '));
      continue;
    }
    if (t.leg === 'P1') {
      const why = judge(c, budget);
      ok('P1 PLANTED (the old card\'s lines put back): the check says red: ' + (why.join('; ') || 'NOTHING (the gate is blind)'), !!c && why.some(w => /extra on the card/.test(w)) && why.some(w => /repeats the mouth/.test(w)) && why.some(w => /lines over/.test(w)), r.err || '');
      continue;
    }
    const why = judge(c, t.leg === 'S1' ? (AFTER.swap_card || {})[t.prof] : budget);
    const swapOk = t.leg !== 'S1' || (r.held === 2 && c && c.buttons.filter(b => /^Drop .+, take this one/.test(b)).length === 2 && c.buttons.indexOf('Not now') >= 0);
    ok(t.leg + ' ' + t.name.toUpperCase() + ' (' + (r.town || '?') + ', ' + ((c && c.offer) || 'no card') + '): ' + (c ? c.parts.length + ' parts, ' + c.buttons.length + ' buttons [' + c.buttons.map(b => b.slice(0, 28)).join(' | ') + '], ' + c.lines + ' lines (after ' + (t.leg === 'S1' ? (AFTER.swap_card || {})[t.prof] : budget) + '), sheet ' + c.sheet.h + ' px' : 'none') + (why.length ? ' -- ' + why.join('; ') : ''),
      !r.err && !!c && r.person && !why.length && swapOk && !(r.errs || []).length, r.err || (r.errs || []).join(' | '));
  }
  done();
})();
