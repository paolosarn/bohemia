#!/usr/bin/env node
/* BRUTAL, OUR OWN WAY (MORBID ONE, 12/18/26; VAMILY rule 675, amends 526; ask row 1328). Paolo 12/18: 'give us some more morbid
   inspired by the cross comic book series brutal Bohemian style.' CROSSED is named for ONE department, the morbid tone. The rule in
   words is records/BOHEMIA_MORBID_ONE_THE_BRUTAL_BIBLE_12_18_26.md; the studio's lines as a list a machine reads is
   gates/BOHEMIA_BRUTAL_LINES.json. This gate holds every hand-made line of the game to both, headless, in a few seconds:

     B1  THE BIBLE STANDS: its seven parts, ten lines that are right and ten that are wrong; the ten right lines pass the list, and
         the list bites on the bible's own gory, preaching and not-ours examples (a list that cannot catch the page's own bad lines
         is not a list)
     B2  NO SENTENCE CROSSES THE STUDIO'S LINES: every player-facing sentence of the quest lines (records/target/BOHEMIA_QUEST_LINES.json:
         what a person says, the choices, the answers, the steps, the story so far, the posts, the endings, the air's threads) and of
         every road event (records/target/BOHEMIA_ROAD_EVENTS.json and the crises' road events) against the list: sexual violence,
         cruelty to a child shown, close-up gore, a lecture, Crossed's own
     B3  EVERY LINE HAS A MOUTH WITH A FACE: a beat's speaker is a person of its line whose portrait is on the disk (his best man wears
         his own); a road event's speaker and any named answerer has a look with a portrait; a post is a person of the line, his best
         man, or a username (rule 217: a post is its username)
     B4  EVERY LINE IS AN ATTEMPT: the files, each quest line, each road event and each of the air's threads carry draft:true
     B5  MORBID ONE'S OWN ROWS (lane 'MORBID ONE'): no exclamation mark (the radio's guide, W6), no new Spanglish (rule 355), a post at
         most 120 characters and a username at most 16 (rule 350), whole sentences that end in a mark
     B6  WHAT RULE 675 ASKED FOR IS THERE (grows as the steps land): every ending of every main quest has an aftermath, every main
         quest has a hard choice whose every option costs something real; six of the road's events are what he finds after, each
         with a consequence in the data; the air carries an account that stops, a radio call cut short and a found tape
     P   PLANTED REDS, in memory: a sentence of each of the five kinds, a speaker with no face, a row with no draft tag, an
         exclamation mark in a MORBID ONE row: each must turn its leg red

   node gates/brutal_our_own_way_gate.js      About 2 s. */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const has = f => fs.existsSync(path.join(ROOT, f));
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null && !c ? '  [' + String(w).slice(0, 1200) + ']' : '')); };

const BIBLE = 'records/BOHEMIA_MORBID_ONE_THE_BRUTAL_BIBLE_12_18_26.md';
const LIST = JSON.parse(rd('gates/BOHEMIA_BRUTAL_LINES.json'));
const KINDS = Object.keys(LIST.never);
const PATS = []; KINDS.forEach(k => LIST.never[k].patterns.forEach(p => PATS.push({ kind: k, re: new RegExp(p, 'i'), src: p })));
const ALLOWED = (LIST.allowed || []).map(a => String(a.has));
const sentences = s => String(s == null ? '' : s).split(/(?<=[.!?\]])\s+/).filter(Boolean);
function crosses(text) {   /* [ { kind, sentence, pattern } ] */
  const out = [];
  sentences(text).forEach(sen => { if (ALLOWED.indexOf(sen.trim()) >= 0) return; PATS.forEach(p => { if (p.re.test(sen)) out.push({ kind: p.kind, sentence: sen, pattern: p.src }); }); });
  return out;
}

/* ---------- the faces on the disk (engine/bohemia_crew_faces.js: the crew's and the gangs' heads, the rolled people) ---------- */
function faceOnDisk(look) {
  look = String(look || '');
  var tm = /^\{[a-z_]+(?:\|([^}]*))?\}$/.exec(look);   /* a face the map fills: his best man's, his own man's, a party's ({best_look}, {man_look}, {party_look|faction_caravans}: the word after the bar is what a row fired by hand wears, and it must be on the disk) */
  if (tm) { if (tm[1] == null || tm[1] === '') return true; look = tm[1]; }
  if (look === 'you' || look === 'main') return true;
  return has('records/target/portrait/crew/' + look + '/rest_64.png') || has('records/target/character/barber/' + look + '/face/rest_64.png');
}

/* ---------- every hand-made line, with who says it ---------- */
function linesOf(Q, R, C) {
  const out = [], add = (o) => { if (o.text != null && String(o.text).trim()) out.push(o); };
  (Q.lines || []).forEach(L => {
    const P = L.people || {}, who = id => (P[id] || {}).name || id;
    add({ src: 'quest', id: L.id + '.opening', text: L.opening, kind: 'story', mine: false });
    Object.keys(L.beats || {}).forEach(k => { const b = L.beats[k], mine = b.lane === 'MORBID ONE';
      add({ src: 'quest', id: L.id + '.' + k, text: b.says, kind: 'says', speaker: b.who, look: (P[b.who] || {}).look, person: !!P[b.who], mine });
      add({ src: 'quest', id: L.id + '.' + k + '.waits', text: b.waits, kind: 'says', speaker: b.who, look: (P[b.who] || {}).look, person: !!P[b.who], mine });
      add({ src: 'quest', id: L.id + '.' + k + '.step', text: b.step, kind: 'step', mine });
      add({ src: 'quest', id: L.id + '.' + k + '.missed', text: b.missed, kind: 'story', mine });
      (b.options || []).forEach((o, i) => {
        add({ src: 'quest', id: L.id + '.' + k + '[' + i + '].t', text: o.t, kind: 'choice', mine });
        add({ src: 'quest', id: L.id + '.' + k + '[' + i + '].reply', text: o.reply, kind: 'post', speaker: b.who, look: (P[b.who] || {}).look, person: !!P[b.who], mine });
        add({ src: 'quest', id: L.id + '.' + k + '[' + i + '].story', text: o.story, kind: 'story', mine }); }); });
    Object.keys(L.posts || {}).forEach(k => { const p = L.posts[k]; add({ src: 'quest', id: L.id + '.post.' + k, text: p.txt, kind: 'post', poster: p.who, names: Object.keys(P).map(who), mine: p.lane === 'MORBID ONE' }); });
    Object.keys(L.outcomes || {}).forEach(k => add({ src: 'quest', id: L.id + '.outcome.' + k, text: L.outcomes[k].title, kind: 'story', mine: false }));
    Object.keys(P).forEach(k => { add({ src: 'quest', id: L.id + '.people.' + k + '.from', text: P[k].from, kind: 'label', mine: false });
      Object.keys(P[k].fates || {}).forEach(fk => add({ src: 'quest', id: L.id + '.people.' + k + '.fates.' + fk, text: P[k].fates[fk].from, kind: 'label', mine: true })); });
  });
  (Q.air || []).forEach(T => (T.posts || []).forEach((p, i) => add({ src: 'air', id: 'air.' + T.id + '[' + i + ']', text: p.txt, kind: 'post', poster: p.who, names: [], mine: true, draft: p.draft === true && T.draft === true })));
  const ev = (e, src) => { const w = e.who || {}, mine = e.lane === 'MORBID ONE';
    add({ src, id: e.id, text: e.says, kind: 'says', speaker: w.name, look: w.look, person: !!w.name, mine, draft: e.draft === true });
    add({ src, id: e.id + '.head', text: e.head, kind: 'label', mine }); add({ src, id: e.id + '.from', text: w.from, kind: 'label', mine });
    (e.opts || []).forEach((o, i) => { add({ src, id: e.id + '[' + i + '].t', text: o.t, kind: 'choice', mine });
      const walk = (fx, tag) => { if (!fx || typeof fx !== 'object') return;
        if (fx.say) add({ src, id: e.id + '[' + i + ']' + tag + '.say', text: fx.say, kind: 'post', speaker: (fx.by && fx.by.name) || w.name, look: (fx.by && typeof fx.by === 'object') ? (fx.by.look || w.look) : (fx.by === 'crew' ? '{man_look}' : w.look), person: true, mine });
        if (fx.chance) { walk(fx.chance.yes, tag + '.yes'); walk(fx.chance.no, tag + '.no'); }
        if (fx.fight) { walk(fx.fight.win, tag + '.win'); walk(fx.fight.lose, tag + '.lose'); add({ src, id: e.id + '[' + i + ']' + tag + '.fight', text: fx.fight.label, kind: 'label', mine }); } };
      walk(o.fx, ''); }); };
  (R.events || []).forEach(e => ev(e, 'road'));
  Object.keys((C && C.kinds) || {}).forEach(k => (C.kinds[k].road_events || []).forEach(e => ev(e, 'crisis')));
  return out;
}

/* ---------- the checks, as functions of the data (the planted reds run them on changed copies) ---------- */
function checkList(lines) { const bad = []; lines.forEach(l => crosses(l.text).forEach(c => bad.push(l.id + ' (' + c.kind + '): ' + c.sentence))); return bad; }
function checkFaces(lines) {
  const bad = [];
  lines.forEach(l => {
    if (l.kind === 'says' || (l.kind === 'post' && l.speaker !== undefined)) {
      if (!l.person && !/^\{[a-z_|]+\}$/.test(String(l.speaker || ''))) bad.push(l.id + ': nobody says it (' + l.speaker + ')');
      else if (!faceOnDisk(l.look)) bad.push(l.id + ': ' + l.speaker + ' has no portrait on the disk (' + l.look + ')'); }
    if (l.kind === 'post' && l.poster !== undefined) {
      const w = String(l.poster || '');
      if (!w) bad.push(l.id + ': a post with no mouth');
      else if (w.charAt(0) !== '@' && !/^\{best\}$/.test(w) && (l.names || []).indexOf(w) < 0) bad.push(l.id + ': the post is by ' + w + ', who is not a person of the line and not a username'); }
  });
  return bad;
}
function checkDraft(Q, R, C) {
  const bad = [];
  if (Q.draft !== true) bad.push('the quest lines file is not draft:true'); if (R.draft !== true) bad.push('the road events file is not draft:true');
  (Q.lines || []).forEach(L => { if (L.draft !== true) bad.push('quest line ' + L.id + ' is not draft:true'); });
  (Q.air || []).forEach(T => { if (T.draft !== true) bad.push('air thread ' + T.id + ' is not draft:true'); (T.posts || []).forEach((p, i) => { if (p.draft !== true) bad.push('air thread ' + T.id + ' post ' + i + ' is not draft:true'); }); });
  (R.events || []).forEach(e => { if (e.draft !== true) bad.push('road event ' + e.id + ' is not draft:true'); });
  Object.keys((C && C.kinds) || {}).forEach(k => (C.kinds[k].road_events || []).forEach(e => { if (e.draft !== true) bad.push('crisis road event ' + e.id + ' is not draft:true'); }));
  return bad;
}
const SPANGLISH = /[¿¡ñáéíóúü]|\b(pendej\w*|cabr[oó]n\w*|chingad\w*|mij[oa]|se[nñ]or(a|es)?|compa|g[uü]ey|[oó]rale|vato|jefe|carnal|[aá]ndale|gracias|por favor|dios m[ií]o|ay dios|qu[eé] pas[oó]|hermano|abuel[ao]|pinche|verdad|nada m[aá]s)\b/i;
function checkMine(lines) {
  const bad = [];
  lines.filter(l => l.mine).forEach(l => { const t = String(l.text);
    if (/!/.test(t)) bad.push(l.id + ': an exclamation mark (' + t.slice(0, 60) + ')');
    if (SPANGLISH.test(t)) bad.push(l.id + ': Spanglish in a new line (rule 355) (' + t.slice(0, 60) + ')');
    if (l.kind === 'post' && t.replace(/\{[a-z_|]+\}/g, 'XXXXXXXXXXXXXXXX').length > 120) bad.push(l.id + ': a post over 120 characters (' + t.length + ')');
    if (l.kind === 'post' && l.poster && String(l.poster).charAt(0) === '@' && String(l.poster).length > 16) bad.push(l.id + ': a username over 16 (' + l.poster + ')');
    if ((l.kind === 'says' || l.kind === 'post' || l.kind === 'story' || l.kind === 'step') && !/[.?\]"'’”]$/.test(t.trim())) bad.push(l.id + ': does not end in a mark (' + t.slice(-30) + ')'); });
  return bad;
}
/* what rule 675 asked for, counted (each part is asked for only once its step has landed: the data says so by carrying it) */
function real(e) { return !!(e && (e.bats != null || e.food != null || e.mood || e.tithe || e.untithe || e.man || e.fate || e.sell_dead || e.perk_point)); }
function checkAsked(Q, R) {
  const bad = [], note = [];
  (Q.lines || []).filter(L => L.main).forEach(L => {
    if (!L.after) { note.push(L.id + ': no aftermath yet'); return; }
    Object.keys(L.outcomes || {}).forEach(o => { const A = L.after[o]; if (!A || !(A.open || []).length) bad.push(L.id + ': the ending ' + o + ' has no aftermath'); else A.open.forEach(x => { if (!(L.beats || {})[x.beat]) bad.push(L.id + ': the aftermath of ' + o + ' opens nowhere (' + x.beat + ')'); }); });
    const hard = Object.keys(L.beats || {}).filter(k => L.beats[k].hard);
    if (!hard.length) bad.push(L.id + ': no hard choice');
    hard.forEach(k => { const b = L.beats[k]; (b.options || []).forEach((o, i) => { if (!(o.do || []).some(real)) bad.push(L.id + '.' + k + '[' + i + ']: an option of a hard choice that costs nothing real'); if (!o.story) bad.push(L.id + '.' + k + '[' + i + ']: a hard choice the story never tells'); }); });
  });
  const mine = (R.events || []).filter(e => e.lane === 'MORBID ONE');
  if (!mine.length) note.push('the road: none of MORBID ONE\'s events yet');
  else { if (mine.length < 6) bad.push('the road: ' + mine.length + ' of six aftermath events');
    mine.forEach(e => { if (!e.finds) bad.push(e.id + ': does not say what he finds after (finds)');
      const fxReal = fx => !!(fx && (fx.bats || fx.food || fx.mood || fx.man || fx.flag || fx.gear || fx.fight || fx.wound || fx.open || fx.home || (fx.chance && (fxReal(fx.chance.yes) || fxReal(fx.chance.no)))));
      if ((e.opts || []).length < 2 || (e.opts || []).length > 3) bad.push(e.id + ': ' + (e.opts || []).length + ' choices (two or three)');
      if (!(e.opts || []).some(o => fxReal(o.fx))) bad.push(e.id + ': no consequence in the data');
      if (!((e.needs || {}).min_day >= 2)) bad.push(e.id + ': could come on the first day (needs.min_day)'); }); }
  const air = Q.air || [];
  if (!air.length) note.push('the air: no threads yet');
  else ['account_stops', 'radio_cut', 'tape'].forEach(k => { if (!air.some(T => T.kind === k)) bad.push('the air: no thread of kind ' + k); });
  return { bad, note };
}

/* ---------- B1 the bible ---------- */
console.log('BRUTAL, OUR OWN WAY (VAMILY rule 675)');
const bible = has(BIBLE) ? rd(BIBLE) : '';
ok('B1 the brutal bible is on the disk', !!bible, BIBLE);
const PARTS = ['## 1. THE TONE', '## 2. THE FIVE MOVES', '## 3. TEN LINES THAT ARE RIGHT', '## 4. TEN LINES THAT ARE WRONG', '## 5. THE LINES WE NEVER CROSS', '## 6. HOW THE MEAT AND THE BODY HARVEST ARE SPOKEN OF', '## 7. THE CHECK'];
ok('B1 its seven parts', PARTS.every(p => bible.indexOf(p) >= 0), PARTS.filter(p => bible.indexOf(p) < 0).join(' | '));
const part = (a, b) => { const i = bible.indexOf(a), j = b ? bible.indexOf(b) : bible.length; return i < 0 ? '' : bible.slice(i, j < 0 ? bible.length : j); };
const rows = s => s.split('\n').filter(l => /^\|\s*\d+\s*\|/.test(l)).map(l => l.split('|').slice(1, -1).map(c => c.trim()));
const right = rows(part(PARTS[2], PARTS[3])), wrong = rows(part(PARTS[3], PARTS[4]));
ok('B1 ten lines that are right, ten that are wrong', right.length === 10 && wrong.length === 10, right.length + ' / ' + wrong.length);
const rightBad = []; right.forEach(r => crosses(r[2]).forEach(c => rightBad.push(r[0] + ': ' + c.kind)));
ok('B1 the ten right lines pass the studio\'s list', !rightBad.length, rightBad.join(' | '));
const loud = wrong.filter(r => /TOO GORY|PREACHING|NOT OURS/.test(r[2])), missed = loud.filter(r => !crosses(r[1]).length);
ok('B1 the list bites on the bible\'s own gory, preaching and not-ours lines (' + loud.length + ')', loud.length >= 7 && !missed.length, missed.map(r => r[0] + ': ' + r[1]).join(' | '));
ok('B1 every kind of the list has patterns and a reason', KINDS.length === 5 && KINDS.every(k => LIST.never[k].why && LIST.never[k].patterns.length >= 3), KINDS.join(','));

/* ---------- the game's lines ---------- */
const Q = JSON.parse(rd('records/target/BOHEMIA_QUEST_LINES.json')), R = JSON.parse(rd('records/target/BOHEMIA_ROAD_EVENTS.json')), C = JSON.parse(rd('records/target/bb/crises.json'));
const LINES = linesOf(Q, R, C), MINE = LINES.filter(l => l.mine);
console.log('  read ' + LINES.length + ' lines (' + LINES.filter(l => l.src === 'quest').length + ' of the quest lines, ' + LINES.filter(l => l.src === 'air').length + ' of the air, ' + LINES.filter(l => l.src === 'road').length + ' of the road, ' + LINES.filter(l => l.src === 'crisis').length + ' of the crises); ' + MINE.length + ' are MORBID ONE\'s');
ok('B2 the reader found the game\'s lines (never a pass on nothing)', LINES.length > 700 && LINES.filter(l => l.src === 'quest').length > 120 && LINES.filter(l => l.src === 'road').length > 500, LINES.length);
const b2 = checkList(LINES); ok('B2 no sentence crosses the studio\'s lines', !b2.length, b2.join(' | '));
const b3 = checkFaces(LINES); ok('B3 every line has a mouth with a face', !b3.length, b3.slice(0, 12).join(' | '));
const b4 = checkDraft(Q, R, C); ok('B4 every line is an attempt (draft:true)', !b4.length, b4.slice(0, 12).join(' | '));
const b5 = checkMine(LINES); ok('B5 MORBID ONE\'s rows: no exclamation mark, no new Spanglish, posts in the feed\'s length, whole sentences', !b5.length, b5.slice(0, 12).join(' | '));
const b6 = checkAsked(Q, R); b6.note.forEach(n => console.log('  note ' + n));
ok('B6 what rule 675 asked for is there', !b6.bad.length, b6.bad.slice(0, 12).join(' | '));

/* ---------- P planted reds (in memory; the files are never touched) ---------- */
const copy = o => JSON.parse(JSON.stringify(o));
const PLANTS = [
  ['sexual violence', 'They raped the driver\'s wife before they left.', 'sexual_violence'],
  ['cruelty to a child shown', 'They butchered the kid in front of her.', 'cruelty_to_children_shown'],
  ['close-up gore', 'His entrails were on the counter.', 'close_up_gore'],
  ['a lecture', 'This is what happens when people forget their humanity.', 'a_lecture'],
  ['Crossed\'s own', 'They are infected, look at his face.', 'crossed_its_own']
];
PLANTS.forEach(p => { const Q2 = copy(Q), L0 = Q2.lines[0], k0 = Object.keys(L0.beats)[0]; L0.beats[k0].says = L0.beats[k0].says + ' ' + p[1];
  const got = checkList(linesOf(Q2, R, C)); ok('P planted ' + p[0] + ' in a quest line: B2 red', got.some(g => g.indexOf('(' + p[2] + ')') >= 0), got.join(' | ')); });
{ const R2 = copy(R); R2.events[0].opts[0].fx.say = 'She screamed as they sawed through the bone.'; const got = checkList(linesOf(Q, R2, C)); ok('P planted gore in a road event\'s answer: B2 red', got.length > 0, got.join(' | ')); }
{ const Q2 = copy(Q), L0 = Q2.lines[0], k0 = Object.keys(L0.beats)[0]; L0.people[L0.beats[k0].who].look = 'person_nobody_99'; const got = checkFaces(linesOf(Q2, R, C)); ok('P planted a speaker with no portrait: B3 red', got.length > 0, got.join(' | ')); }
{ const Q2 = copy(Q), L0 = Q2.lines[0], k0 = Object.keys(L0.beats)[0]; L0.beats[k0].who = 'a_narrator'; const got = checkFaces(linesOf(Q2, R, C)); ok('P planted a line nobody says: B3 red', got.length > 0, got.join(' | ')); }
{ const Q2 = copy(Q), L0 = Q2.lines[0], k0 = Object.keys(L0.posts)[0]; L0.posts[k0].who = 'THE NARRATOR'; const got = checkFaces(linesOf(Q2, R, C)); ok('P planted a post by nobody: B3 red', got.length > 0, got.join(' | ')); }
{ const R2 = copy(R); delete R2.events[3].draft; const got = checkDraft(Q, R2, C); ok('P planted a road event with no draft tag: B4 red', got.length > 0, got.join(' | ')); }
{ const Q2 = copy(Q); delete Q2.lines[0].draft; const got = checkDraft(Q2, R, C); ok('P planted a quest line with no draft tag: B4 red', got.length > 0, got.join(' | ')); }
{ const R2 = copy(R); R2.events.push({ id: 'ev_plant', lane: 'MORBID ONE', who: { name: 'A MAN', look: 'cast_pack', from: 'here' }, says: 'Run! They are coming, señor', opts: [{ t: 'Go.', fx: { say: 'Go' } }], draft: true });
  const got = checkMine(linesOf(Q, R2, C)); ok('P planted an exclamation mark, Spanglish and a line with no end mark in a MORBID ONE row: B5 red three ways', got.filter(g => /exclamation/.test(g)).length > 0 && got.filter(g => /Spanglish/.test(g)).length > 0 && got.filter(g => /end in a mark/.test(g)).length > 0, got.join(' | ')); }
{ const Q2 = copy(Q); if (Q2.lines[0].after) { const o0 = Object.keys(Q2.lines[0].outcomes)[0]; delete Q2.lines[0].after[o0]; const got = checkAsked(Q2, R); ok('P planted an ending with no aftermath: B6 red', got.bad.length > 0, got.bad.join(' | ')); } }
{ const R2 = copy(R), m = R2.events.filter(e => e.lane === 'MORBID ONE'); if (m.length) { m[0].opts.forEach(o => { o.fx = { say: (o.fx && o.fx.say) || 'Nothing.' }; }); const got = checkAsked(Q, R2); ok('P planted an aftermath event with no consequence: B6 red', got.bad.length > 0, got.bad.join(' | ')); } }
{ const Q2 = copy(Q); if ((Q2.air || []).length) { Q2.air = Q2.air.filter(T => T.kind !== 'radio_cut'); const got = checkAsked(Q2, R); ok('P planted the air without its radio call: B6 red', got.bad.length > 0, got.bad.join(' | ')); } }

console.log('\nBRUTAL, OUR OWN WAY: ' + pass + ' ok, ' + fail + ' FAIL');
process.exit(fail ? 1 : 0);
