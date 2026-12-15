/* EVERY ROAD CARD HAS A MOUTH (SLOP HUNT MAP 12/15, ask row 1226; the 9/20 law A QUEST IS PEOPLE, PLACES AND THINGS: 'text coming from
   people's voice, and when they speak it shows the character portrait'; ONE ID, ONE WHOLE PERSON; slop kind 6, a mismatch).
   MEASURED on the map from his late save: five road cards were 'spoken' by something with no mouth while a man's face stood beside the
   words: A CROW ON A BODY (a Remnants man's face over a bracketed scene), A DRONE IN THE DIRT and A RADIO ON A POLE (a Network man's
   face), CARTEL CHECKPOINT (a place for a name), THE PLASMA VAN (a van). Now his own man tells him what he sees ({man}, his face), and
   the checkpoint and the van are spoken by the person there (A CARTEL MAN, A MAN IN SCRUBS).
     R1 every card's speaker is a person: no name that is a thing, an animal or a place (DRONE, RADIO, CROW, VAN, CHECKPOINT, TRUCK, CAR,
        BUS, POLE, SIGN, BOX, BAG, BODY, TV, MACHINE...) at the head of the name
     R2 no card is only a bracketed scene: what a card says has spoken words outside the brackets (a stage direction may lead them)
     R3 a card spoken by one of his men ({man}) needs a man to speak it (needs.crew)
   PLANTED REDS (each through the same checks, each must go red): the crow's old row; the drone's old bracketed scene under a face; a
   {man} card with no crew needed.
   node gates/every_road_card_has_a_mouth_gate.js   About 1 s */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, x) => { c ? pass++ : fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (x !== undefined ? '  [' + String(x).slice(0, 400) + ']' : '')); };
const THINGS = /^(?:A |AN |THE )?(?:[A-Z'\-]+ )?(DRONE|RADIO|CROW|VAN|CHECKPOINT|TRUCK|CAR|BUS|POLE|SIGN|BOX|BAG|BODY|TV|MACHINE|SPEAKER|SCREEN|TAPE|CAMERA|BELL|GENERATOR|WAGON|CART|TANK|DOG|CAT|COYOTE|BIRD|RAT)\b/;
const speaker = e => String((e.who && e.who.name) || '').replace(/\{[a-z_]+\|([^}]*)\}/g, '$1').toUpperCase();
const onlyBrackets = s => { const t = String(s || '').replace(/\([^)]*\)/g, '').replace(/[\s.!?,'"-]+/g, ''); return t.length === 0; };
function check(events) {
  const r1 = [], r2 = [], r3 = [];
  events.forEach(e => {
    const n = speaker(e);
    if (n && n !== '{MAN}' && THINGS.test(n)) r1.push(e.id + ': ' + n);
    if (onlyBrackets(e.says)) r2.push(e.id);
    if (/\{man\}/.test(String(e.who && e.who.name)) && !(e.needs && e.needs.crew)) r3.push(e.id);
  });
  return { r1, r2, r3 };
}
const ev = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/BOHEMIA_ROAD_EVENTS.json'), 'utf8')).events;
const c = check(ev);
ok('R1 every road card is spoken by a person (' + ev.length + ' cards)', c.r1.length === 0, c.r1.join(' | '));
ok('R2 no card is only a bracketed scene under a face', c.r2.length === 0, c.r2.join(' | '));
ok('R3 a card his man speaks needs a man to speak it', c.r3.length === 0, c.r3.join(' | '));
/* the planted reds */
const crow = { id: 'planted_crow', who: { name: 'A CROW ON A BODY', look: 'faction_remnants' }, says: 'Courier. Two days dead.' };
const drone = { id: 'planted_drone', who: { name: 'A NETWORK RUNNER', look: 'faction_network' }, says: '(a delivery drone lies face-down in the dirt, its little speaker looping)' };
const nocrew = { id: 'planted_nocrew', who: { name: '{man}', look: '{man_look}' }, says: 'Boss.' };
ok('PLANTED: the crow\'s old row is caught', check([crow]).r1.length === 1);
ok('PLANTED: a bracketed scene under a face is caught', check([drone]).r2.length === 1);
ok('PLANTED: his man speaking with no man needed is caught', check([nocrew]).r3.length === 1);
console.log('=== EVERY ROAD CARD HAS A MOUTH: ' + pass + ' passed, ' + fail + ' failed ===');
process.exit(fail ? 1 : 0);
