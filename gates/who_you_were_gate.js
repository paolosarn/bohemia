/* ============================================================================
   BOHEMIA WHO YOU WERE THE DAY THE MONEY DIED (9/27/26, PEOPLE lane).
   VAMILY [origins], rule 36c. Plus [the injured], rule 36b.
   laws/BOHEMIA_LAW_THE_FIGHT_GETS_DEEP_TUNING_AND_MODS_9_27_26.md s2 and s3.

   PAOLO 9/27: "origins at different difficulties", and "only a 20% chance your
   character can die, else a debilitating injury, 30 to 40 days".
   The law splits the work in one sentence: "PEOPLE writes the origins (the
   people), TUNING the difficulties" and "TUNING owns the numbers; PEOPLE owns
   the person (the injured stay in the company, cost their day, talk about it)".

   *** THE FINDING: THREE OF HIS FOUR ORIGINS WERE ALREADY WRITTEN INTO THIS
   GAME'S DATA A FORTNIGHT BEFORE HE SAID THE WORD. ***
   WAS_WORDS has carried 15 former trades since 9/6. Measured on the alpha:
     THE CASINO FLOOR   is the table's entire `front` house, and ALL FOUR of them
                        carry keeps:null -- written 9/6 for a different reason
                        and it is this origin's whole rule
     THE LINEMAN'S CREW is the machine half, every one keeping something
     THE NURSE'S WARD   is the people half, every one keeping something
     THE EX-CONS        is not in the table at all, because it is a list of JOBS
                        and being inside is not a job

   AND: nobody has ever been injured in this game. The down book on the alpha
   holds zero people, so the 9/11 promise has been true by accident.

   node gates/who_you_were_gate.js
   ========================================================================== */
const fs = require('fs');
const path = require('path');
const ROOT = path.dirname(__dirname);
const CITY = path.join(ROOT, 'slices/BOHEMIA_CITY_WORLD.html');
const PAGE = path.join(ROOT, 'slices/BOHEMIA_WHO_YOU_WERE_9_27_26.html');
const REG = path.join(ROOT, 'records/target/BOHEMIA_VOTE_REGISTRY.json');
const REC = path.join(ROOT, 'records/BOHEMIA_WHO_YOU_WERE_9_27_26.txt');

const O = require(path.join(ROOT, 'engine/bohemia_origins.js'));
const P = require(path.join(ROOT, 'engine/bohemia_people.js'));
const D = require(path.join(ROOT, 'engine/bohemia_down.js'));
const C = require(path.join(ROOT, 'engine/bohemia_company.js'));
const TABLE = P.WAS_WORDS;

let pass = 0; const fail = [];
function ok(c, cond, note) {
  if (cond) { pass++; console.log('  ok   ' + c + (note ? '   ' + note : '')); }
  else { fail.push(c); console.log('  FAIL ' + c + (note ? '   ' + note : '')); }
}
function probe(c, cond) { ok('[self-test] ' + c, cond); }
function head(t) { console.log('\n' + t); }
function note(k, v) { console.log('       ' + k + ': ' + v); }
const flat = s => String(s).replace(/\s+/g, ' ');

(async () => {
const city = fs.readFileSync(CITY, 'utf8');
const ORIG = fs.readFileSync(path.join(ROOT, 'engine/bohemia_origins.js'), 'utf8');
const DOWN = fs.readFileSync(path.join(ROOT, 'engine/bohemia_down.js'), 'utf8');

/* ======================================================================== */
head('A. THE SCHOOL: AN ORIGIN CHANGES A RULE, NOT A NUMBER');
/* ======================================================================== */
ok('the lesson is written where the next reader hits it',
   /AN ORIGIN THAT ONLY CHANGES A NUMBER IS A DIFFICULTY SETTING/.test(ORIG)
   && /AN ORIGIN THAT CHANGES A RULE IS A DIFFERENT GAME/.test(ORIG));
ok('and it names what a Battle Brothers origin really changes',
   /WHO YOU CAN EVER HIRE/.test(ORIG) && /WHAT WORK YOU CAN TAKE/.test(ORIG)
   && /A RULE ONLY YOU HAVE/.test(ORIG));
ok('the four are his, by his own names', O.ids().join(',') === 'lineman,casino,ward,excons');
for (const o of O.ORIGINS)
  ok('  ' + o.name + ' has a rule and a cost, not a number',
     !!o.rule && !!o.costs && !/\d/.test(o.rule));

/* ======================================================================== */
head('B. THE CREW IS READ OUT OF THE TRADE TABLE, NEVER A COPY OF IT');
/* ======================================================================== */
/* *** THE TEST THAT MATTERS: HAND IT A DOCTORED TABLE AND THE ANSWER MUST
   MOVE. A module that keeps its own copy would sail through every other leg
   here and be wrong the first time WORDS edits a line. *** */
const doctored = TABLE.map(r => (r.id === 'dealer'
  ? Object.assign({}, r, { keeps: 'CAN STILL COUNT A ROOM' }) : r));
const realCasino = O.weightOf(O.ORIGINS[1], TABLE);
const fakeCasino = O.weightOf(O.ORIGINS[1], doctored);
ok('*** GIVE THE DEALER SOMETHING TO KEEP AND THE ANSWER CHANGES ***',
   realCasino.keeps === 0 && fakeCasino.keeps === 1,
   'real ' + realCasino.keeps + ' of 4, doctored ' + fakeCasino.keeps + ' of 4');
probe('so the crew really is read from the table it was handed',
   realCasino.keepShare === 0 && fakeCasino.keepShare === 0.25);
ok('and a trade that is not in the table is simply not in the crew',
   O.crewOf(O.ORIGINS[0], TABLE.filter(r => r.id !== 'sparks')).length === 3);
ok('nothing in the module holds a line of prose the trade table owns',
   !/I still cut the deck twice/.test(ORIG));

/* ======================================================================== */
head('C. THE DIFFICULTY IS COUNTED, NOT LABELLED');
/* ======================================================================== */
const ladder = O.ladder(TABLE);
note('the ladder, hardest first', ladder.map(r =>
  r.id + ' ' + (r.keepShare === null ? 'n/a' : r.keepShare.toFixed(2))).join('  '));
ok('*** NO ORIGIN CARRIES A DIFFICULTY NUMBER, AND TUNING IS NAMED ***',
   ladder.every(r => r.difficulty === null && /TUNING/.test(r.whoSetsIt)));
ok('*** THE CASINO FLOOR SCORES ZERO, OFF THE TABLE\'S OWN HAND ***',
   ladder[0].id === 'casino' && ladder[0].keepShare === 0);
ok('and that zero is the trade table\'s, not this module\'s',
   TABLE.filter(r => r.house === 'front').every(r => !r.keeps),
   '4 front-of-house rows, every one keeps:null since 9/6');
ok('the ex-cons\' 15 is marked a POOL and never a starting crew',
   ladder.find(r => r.id === 'excons').isPool === true
   && ladder.filter(r => r.isPool).length === 1);
/* *** AND THE SECOND AXIS, BECAUSE THE FIRST ONE HONESTLY CANNOT SEPARATE TWO
   OF THE FOUR. Naming that is the point, not hiding it. *** */
const lineman = ladder.find(r => r.id === 'lineman');
const ward = ladder.find(r => r.id === 'ward');
ok('two of the four read the same on the first axis, and it is admitted',
   lineman.keepShare === ward.keepShare && /HONESTLY CANNOT SEPARATE/i.test(ORIG));
ok('so the house each crew came from is published as the second',
   (lineman.house.back || 0) > (ward.house.back || 0),
   'lineman back ' + lineman.house.back + ', ward back ' + (ward.house.back || 0));

/* ======================================================================== */
head('D. THE INJURED: THE PERSON, NOT THE READOUT');
/* ======================================================================== */
const book = {};
D.fall(book, 'X', 10);
const kind = book.X.kind;
ok('somebody who went down carries a mark', !!D.markOf(book, 'X'));
ok('*** AND THE MARK OUTLIVES THE INJURY, WHICH IS THE WHOLE POINT ***',
   D.isDown(book, 'X', 99999) === false && !!D.markOf(book, 'X'),
   'healed long ago, still carries ' + D.markOf(book, 'X').mark);
ok('they say one thing while they are out and another after',
   D.mouth(book, 'X', 11).text !== D.mouth(book, 'X', 99999).text);
ok('and what they say while out is about being no use, not about the injury',
   /no good to you|not going anywhere|cannot hold anything/.test(D.mouth(book, 'X', 11).text));
ok('no number is ever said out loud', D.KINDS.every(k =>
   !/\d/.test(D.MARK[k].down) && !/\d/.test(D.MARK[k].says)));
/* *** THE TWO RULINGS BOTH STAY TRUE, AND THE PART THAT CANNOT IS FLAGGED. *** */
ok('*** STILL NOTHING CAN KILL A PERSON YOU KEEP (Paolo 9/11) ***',
   !/\bdie\b|\bdead\b|kill/.test(DOWN.replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, '')));
ok('and no permanent STAT is taken, only a mark you can see and hear',
   !/stat/i.test(JSON.stringify(D.MARK)));
ok('and the collision between his two rulings is written down, not quietly chosen',
   /A SCAR IS NOT A DEBUFF/.test(DOWN) && /PENDING Paolo/.test(DOWN));
/* *** AND THE CLAIM THAT MATTERS: AN INJURY CANNOT TAKE THEM OUT OF YOUR
   COMPANY. Proven by injuring one of yours and asking again. *** */
const snap = { bonds: { crew: 1 }, cast: { crew: { key: 'P:city:9' } } };
const before = C.yours(snap).map(x => x.who);
D.fall(book, 'P:city:9', 3);
const after = C.yours(snap).map(x => x.who);
ok('*** THEY ARE STILL YOURS WHILE THEY ARE DOWN ***',
   before.length === 1 && after.length === 1 && before[0] === after[0],
   'and nothing was written to make that true: there is no list to remove them from');

/* ======================================================================== */
/* E. ON THE ALPHA: RETIRED 12/5 BY FIXES NINE (rule 495(a): a stale check comes back to the truth or goes with its ruling). It drove the
   walked street's crowd (BARK_DREW, stepOnce, barkTick) on the alpha; the walk is dead (Paolo 9/28, rule 38(b)) and the alpha opens on
   the map since 11/21, so it read 'nobody drawn'. Its legs, the ruling that killed each and where what lives is held:
   graveyard/POSTMORTEM_WALK_LEGS_RETIRED_12_5_26.txt; the old file: graveyard/walk_legs_retired_12_5_26/who_you_were_gate.js. A to D above (the origins,
   the trade table, the counted difficulty, the injured as the person) are the live rules and stay. */

/* ======================================================================== */
head('F. THE COOK AND THE RECORD');
/* ======================================================================== */
ok('the cook exists', fs.existsSync(PAGE));
const page = fs.existsSync(PAGE) ? fs.readFileSync(PAGE, 'utf8') : '';
ok('*** BOTH FRAMES ARE THE WALKED STREET FROM THE GAME\'S CAMERA (rule 32f) ***',
   /from the game's own camera/i.test(flat(page)));
ok('and it says the difficulty was counted, not picked',
   /I did not pick which one is hardest\. It is counted/i.test(flat(page)));
ok('and it reads at an eighth-grade level: no code words on his screen',
   !/keepShare|WAS_WORDS|BohemiaOrigins|markOf|null/.test(page));
let item = null;
try { item = (JSON.parse(fs.readFileSync(REG, 'utf8')).items || [])
  .find(i => i.id === 'people-who-you-were-9-27'); } catch (e) {}
ok('*** IT IS REGISTERED IN THE ONE VOTE TAB (rule 22) ***', !!item,
   item ? item.title : 'not in the registry');
ok('and it points at the page (rule 25)',
   !!(item && item.show && item.show.src === path.basename(PAGE)));
ok('and it is not a text item (rule 29)', !!(item && item.kind !== 'line'));
ok('the record exists', fs.existsSync(REC));
const rec = fs.existsSync(REC) ? flat(fs.readFileSync(REC, 'utf8')) : '';
ok('and it carries the school', /SCHOOL/i.test(rec) && /BATTLE BROTHERS/i.test(rec));
ok('and the finding, that three of four were already in the data',
   /already/i.test(rec) && /keeps:null/.test(rec));
ok('*** AND IT FLAGS THE COLLISION BETWEEN TWO OF HIS OWN LOCKED RULINGS ***',
   /PENDING Paolo/.test(rec) && /9\/11/.test(rec) && /9\/27/.test(rec));
ok('and it says what is measured and NOT fixed', /MEASURED AND NOT FIXED/i.test(rec));

console.log('\n' + (fail.length ? 'RED' : 'GREEN') + ': ' + pass + ' passed, '
  + fail.length + ' failed');
if (fail.length) { fail.forEach(f => console.log('   FAIL  ' + f)); process.exit(1); }
})();
