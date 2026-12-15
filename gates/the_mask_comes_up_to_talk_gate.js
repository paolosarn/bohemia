#!/usr/bin/env node
/* THE MASK COMES UP TO TALK (COORDINATOR 12/15/26, ask row 1182; Paolo on a road card: 'This not making sense... Its prob the
   weldwr mask'). A talking face drew a welder's mask over the whole face and the man's band-aid and blood on top of the mask.
   LEGS (static, a few milliseconds):
     M1  the wear file lifts every full face piece when a face talks (welder_mask, own_welding_mask, own_goalie_mask, gas_mask,
         own_riot_gas_helmet 'up'; dust_mask 'down'), and every such key is a real portrait piece in slices/wear/wear.json
     M2  the talking face asks for it: engine/bohemia_crew_faces.js talk() paints with talking true, and helmet() hands
         { talk: true } to BohemiaWear.face
     M3  the fight's faces are untouched: slices/bohemia_fight_face.js calls BohemiaWear.face with no 'how'
     M4  the water card makes sense: the accused can be asked, his own threat (WORDS FOUR card 2.12) is kept, and the water costs
         food and water
     planted: helmet() without { talk: true } (M2 red); the welder's mask left off the list (M1 red)
   Run: node gates/the_mask_comes_up_to_talk_gate.js */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let pass = 0, fail = 0;
function legs(W, C, FF, EV, quiet) {
  const out = [];
  const ok = (c, n, m) => out.push([!!c, n, m]);
  const m = W.match(/var OFF_FACE = (\{[^}]*\})/), off = m ? Function('return ' + m[1])() : {};
  const meta = JSON.parse(rd('slices/wear/wear.json')).pieces;
  const UP = ['welder_mask', 'own_welding_mask', 'own_goalie_mask', 'gas_mask', 'own_riot_gas_helmet'];
  ok(UP.every(k => off[k] === 'up') && off.dust_mask === 'down' && Object.keys(off).every(k => meta[k] && meta[k].portrait) && /how && how\.talk/.test(W),
    'M1 THE FULL MASKS LIFT WHEN HE TALKS', JSON.stringify(off));
  ok(/talking \? \{ talk: true \} : undefined/.test(C) && /paint\(x, im, size, look, frames\[key\] \? key : 'rest', 0, null, true\)/.test(C),
    'M2 THE TALKING FACE ASKS FOR IT', 'crew faces: helmet(..., talking) and talk() paints talking');
  ok(/W\.face\(t, img, R, look \|\| null, wear \|\| null, redo, crop\)/.test(FF) && !/W\.face\([^)]*talk/.test(FF), 'M3 THE FIGHT\'S FACES ARE AS BEFORE', 'no how in the fight');
  const e = (EV.events || []).filter(x => x.id === 'ev_the_last_canteen')[0] || {}, t = (e.opts || []).map(o => o.t).join(' | ');
  ok(/break \{other\}'s face unless you solve this shit right now/.test(e.says || '') && /water cans/.test(e.says || '') && /Ask \{other\}/.test(t) && /food and water/.test(t),
    'M4 THE WATER CARD MAKES SENSE', t);
  return out;
}
const W = rd('engine/bohemia_wear.js'), C = rd('engine/bohemia_crew_faces.js'), FF = rd('slices/bohemia_fight_face.js'), EV = JSON.parse(rd('records/target/BOHEMIA_ROAD_EVENTS.json'));
legs(W, C, FF, EV).forEach(([c, n, m]) => { if (c) pass++; else fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + '  ' + String(m).slice(0, 200)); });
/* planted */
const p1 = legs(W, C.replace('talking ? { talk: true } : undefined', 'undefined'), FF, EV).filter(x => x[1].startsWith('M2'))[0];
const p2 = legs(W.replace("welder_mask: 'up', ", ''), C, FF, EV).filter(x => x[1].startsWith('M1'))[0];
[[!p1[0], 'P1 PLANT: the talking face without the lift turns M2 red'], [!p2[0], 'P2 PLANT: the welder\'s mask off the list turns M1 red']].forEach(([c, n]) => { if (c) pass++; else fail++; console.log((c ? 'PASS ' : 'FAIL ') + n); });
console.log('\nTHE MASK COMES UP TO TALK: ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
