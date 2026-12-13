/* SAY LESS AND LET HIM SCROLL (SAY LESS ONE, 12/13/26; VAMILY rule 643, with 642(a)). Record: records/BOHEMIA_SAY_LESS_ONE_12_13_26.md.
   PAOLO 12/13, his clinic after one tap on the doc: 'the UI still like that shit that I hate bro so much description for nothing a
   bunch of icons and UI garbage for nothing when in doubt allow me to scroll down, bro I'm so confused why it's so difficult for you
   to understand this for all you guys for all stores for everything in the settlement.'
   HOW: tools/bohemia_say_less_measure.js on his late save (day 52, 44,000 batteries, ten killers, three of them struck down with a
   wound each and scars from before), every screen a settlement opens in three towns of different sizes and his camp, on the phone
   upright (390 x 844), on its side (844 x 390) and his widescreen (1920 x 1080) (standing screen law 17).
   LEGS, at each size:
     S1 NOTHING CUT (643(c)): no line on any sheet ends in '...', is clipped by an ellipsis or clamped short
     S2 NOTHING LOST (643(c)): nothing a finger cannot reach: a sheet longer than the glass scrolls; no word sits under the glass
        where nothing scrolls
     S3 THE KEEPER'S ONE SENTENCE (643(d)): every keeper's line whole (never clamped) and one sentence (a hall whose beside place
        burned may add its own short line)
     S4 THE CLINIC'S ROW (643(a)): a row a man (his name, the wound, 'N days to M', TREAT with the price); no riveted card, and
        nothing it cannot treat on the sheet (no scars, no 'MAX HP FOR GOOD', no 'NO PENALTY', no 'CLINIC >', no rule said)
     S5 THE CAMP SAYS LESS (643(b)): no 'AN HOUR A BEAT WHILE YOU REST', no list of what each man does, no dead NOT YET box under a
        follower not earned yet
     S6 NO WAIT MENU (642(a)): no 1 HOUR, TILL MORNING or TILL HEALED on any sheet or on the camp's ground
     S7 A SERVICE A TOWN LACKS IS SIMPLY NOT THERE (his vote 12/13, ask row 1154): no sheet says a service is not there ('no doctor',
        'NO PARTS HERE', 'A PLACE THIS SIZE NEVER GETS THEM')
     S8 nothing threw
   PLANTED (--plant): the old squeeze put back on every sheet (locked, the keeper clamped to one line): S1 or S2 and S3 go red.
   node gates/say_less_and_let_him_scroll_gate.js [--only phone_portrait] [--plant]   (about 3 minutes a size) */
'use strict';
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const ROOT = path.join(__dirname, '..');
const PLANT = process.argv.includes('--plant');
const oi = process.argv.indexOf('--only'), ONLY = oi >= 0 ? process.argv[oi + 1] : null;
const PROFILES = ['phone_portrait', 'phone_landscape', 'widescreen'].filter(p => !ONLY || p === ONLY);
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined && !g ? '  [' + String(x).slice(0, 900) + ']' : '')); };
const JUNK = /SCARS FOR LIFE|MAX HP FOR GOOD|NO PENALTY|CLINIC >|cannot touch|half the wound|Scars cost nothing/i;
const CAMPJUNK = /AN HOUR A BEAT|WHILE YOU REST|BINDS A CUT|CLEANS A GUN|NOT YET/i;
const MENU = /\b1 HOUR\b|TILL MORNING|TILL HEALED/i;
const NOTHERE = /no doctor|NO PARTS HERE|NEVER GETS THEM|isn't here|is not here|not in this town/i;
console.log('\nSAY LESS AND LET HIM SCROLL (rule 643, 642(a))' + (PLANT ? ', PLANTED' : ''));
for (const prof of PROFILES) {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), 'sayless-'));
  const env = Object.assign({}, process.env, { SAY_LESS_GATE: '1' }, PLANT ? { SAY_LESS_PLANT: '1' } : {});
  console.log('--- ' + prof + ' ---');
  let log = '';
  try { log = cp.execFileSync('node', [path.join(ROOT, 'tools/bohemia_say_less_measure.js'), prof, out, '3'], { cwd: ROOT, env, timeout: 600000, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }); }
  catch (e) { log = String(e.stdout || '') + String(e.stderr || ''); }
  let J = null; try { J = JSON.parse(fs.readFileSync(path.join(out, prof + '.json'), 'utf8')); } catch (e) {}
  if (!J || !J.places || !J.places.length) { ok(prof + ': the late save walked', false, log.slice(-600)); continue; }
  const all = []; J.places.forEach(pl => Object.keys(pl.sheets).forEach(k => all.push({ at: pl.name + ' ' + k, k, camp: !!pl.camp, m: pl.sheets[k] })));
  const clinics = all.filter(x => x.k === 'clinic'), camp = J.places.find(p => p.camp);
  const cut = all.filter(x => x.m.cut.length).map(x => x.at + ': ' + x.m.cut.slice(0, 2).join(' / '));
  ok(prof + ': S1 NOTHING CUT: ' + all.length + ' sheets, ' + cut.length + ' with a line cut', all.length >= 12 && cut.length === 0, cut.join(' | '));
  const lost = all.filter(x => x.m.lostN > 0).map(x => x.at + ' (' + x.m.lostN + ': ' + x.m.lost.slice(0, 3).join(' / ') + ')');
  ok(prof + ': S2 NOTHING LOST: every word on the glass or in a box that scrolls (' + all.filter(x => x.m.scrollers.length).length + ' sheets scroll)', lost.length === 0, lost.join(' | '));
  /* a one-word Spanish opener ('Bueno.', 'Mira.': the keeper's word of Spanglish, rule 143a) is not a sentence */
  const sentences = (t) => (String(t).replace(/^\s*[A-Za-z\u00c0-\u017f\u00a1\u00bf]+[.!]\s+/, '').match(/[.!?](\s|$)/g) || []).length;
  const k3 = all.filter(x => x.m.keeper != null && (x.m.keeperCut || sentences(x.m.keeper) > (x.k === 'hall' && /burned/.test(x.m.keeper) ? 2 : 1))).map(x => x.at + ': "' + x.m.keeper + '"' + (x.m.keeperCut ? ' CUT' : ''));
  ok(prof + ': S3 THE KEEPER\'S ONE SENTENCE, whole, on every sheet', k3.length === 0, k3.join(' | '));
  const c4 = clinics.map(x => { const t = x.m.text || '', rows = (t.match(/\d+ days to \d+/g) || []).length; return { at: x.at, rows, treat: (t.match(/\bTREAT\b/g) || []).length, junk: (t.match(JUNK) || [])[0] || null, words: x.m.words }; });
  ok(prof + ': S4 THE CLINIC\'S ROW: ' + c4.map(c => c.at + ' ' + c.rows + ' rows, ' + c.treat + ' TREAT, ' + c.words + ' words').join('; '),
    c4.length >= 1 && c4.every(c => c.rows >= 3 && c.treat === c.rows && !c.junk && c.words <= 30 + 12 * c.rows), JSON.stringify(c4));
  const c5 = camp ? Object.keys(camp.sheets).map(k => ({ k, j: ((camp.sheets[k].text || '').match(CAMPJUNK) || [])[0] || null })).filter(x => x.j) : null;
  ok(prof + ': S5 THE CAMP SAYS LESS (' + (camp ? Object.keys(camp.sheets).join(', ') : 'no camp') + ')', !!camp && Object.keys(camp.sheets).length >= 4 && c5.length === 0, JSON.stringify(c5));
  const m6 = all.filter(x => MENU.test(x.m.text || '')).map(x => x.at).concat(camp && (camp.ground || []).some(t => MENU.test(t)) ? ['the camp ground'] : []);
  ok(prof + ': S6 NO WAIT MENU on any sheet or the camp ground', m6.length === 0, m6.join(' | '));
  const m7 = all.filter(x => NOTHERE.test(x.m.text || '')).map(x => x.at + ': ' + (x.m.text.match(NOTHERE) || [])[0]);
  ok(prof + ': S7 A SERVICE A TOWN LACKS IS SIMPLY NOT THERE', m7.length === 0, m7.join(' | '));
  ok(prof + ': S8 nothing threw', !(J.errors || []).length, JSON.stringify(J.errors));
  try { fs.rmSync(out, { recursive: true, force: true }); } catch (e) {}
}
console.log('\nSAY LESS AND LET HIM SCROLL: ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
