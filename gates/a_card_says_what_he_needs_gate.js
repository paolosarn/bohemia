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
  tasks.push(async () => ({ leg: 'P1', prof: 'phone_portrait', name: 'planted', r: await measure('phone_portrait', [], { SAY_LESS_TWO_PLANT: '1' }) }));
  const out = new Array(tasks.length); let next = 0;
  await Promise.all([0, 1, 2].map(async () => { while (next < tasks.length) { const i = next++; out[i] = await tasks[i](); } }));
  for (const t of out) {
    const r = t.r || {}, c = r.card, budget = (AFTER.job_card || {})[t.prof];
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
