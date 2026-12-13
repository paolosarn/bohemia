/* THE LEVEL-UP SPEAKS TO YOU (LEDGER ONE 12/13/26, ask row 672, found by EYES; ask row 1136, Paolo 12/13: 'if there was feedback
   I gave you a week ago, but you didn't implement it, then it's gone'; records/BOHEMIA_LEDGER_ONE_NOTHING_IS_LOST_12_13_26.md).
   MEASURED before: picking the stats of his OWN level-up on the crew screen, the line under the picks said 'RAISE THEM puts them on
   him.' to YOU, the man he plays (slices/BOHEMIA_ROSTER_SCREEN.html, the raise pick's say()); the row sat FILED since 11/21 with no fix.
   THE RULE (UI TEN, the same file: 'YOU is spoken to, never about'): the line says 'you' for YOU and a hire's own name for a hire.
     L1 the old line ('puts them on him.') is gone from the crew screen
     L2 the raise line branches on m.main: YOU hears 'you.', a hire is named
     L3 the expression, lifted out of the file and run: YOU -> 'RAISE THEM puts them on you.', DESI -> 'RAISE THEM puts them on DESI.'
     P  PLANTED: the old line put back into a copy of the file is caught by L1
   node gates/the_level_up_speaks_to_you_gate.js */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const SRC = fs.readFileSync(path.join(ROOT, 'slices', 'BOHEMIA_ROSTER_SCREEN.html'), 'utf8');
let pass = 0, fail = 0;
const ok = (n, c, x) => { c ? pass++ : fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (x !== undefined ? '  [' + x + ']' : '')); };
const OLD = /RAISE THEM puts them on him\./;
const NEW = /' RAISE THEM puts them on ' \+ \(m\.main \? 'you\.' : \(m\.name \|\| 'him'\) \+ '\.'\)/;
console.log('THE LEVEL-UP SPEAKS TO YOU');
ok('L1 the old line is gone from the crew screen', !OLD.test(SRC));
const hit = SRC.match(NEW);
ok('L2 the raise line branches on m.main (YOU hears you, a hire is named)', !!hit);
let said = [];
if (hit) {
  const expr = hit[0];
  const run = m => { try { return (new Function('m', 'return ' + expr.replace(/^' /, "'"))) (m); } catch (e) { return 'THREW ' + e.message; } };
  said = [run({ main: true, name: 'YOU' }), run({ main: false, name: 'DESI' })];
}
ok('L3 run: YOU is spoken to', said[0] === 'RAISE THEM puts them on you.', said[0]);
ok('L3 run: a hire is named', said[1] === 'RAISE THEM puts them on DESI.', said[1]);
const planted = SRC.replace(NEW, "' RAISE THEM puts them on him.'");
ok('P  PLANTED: the old line put back is caught', planted !== SRC && OLD.test(planted));
console.log('\nTHE LEVEL-UP SPEAKS TO YOU: ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
