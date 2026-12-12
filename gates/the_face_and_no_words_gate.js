#!/usr/bin/env node
/* ============================================================================
   GATE: THE FACE, AND NO WORDS ON THE BOARD (FIGHT SCREEN 14, 12/12/26; VAMILY rule 605(h)(i)(k) with 607; Paolo 12/12, right after
   12/11e's big face was reverted ('Bro are you fucking insane'): 'have there be 2-3 rows of the data colors in there and have the mouth
   even inside of those colors doing the mouth things. Remove all the numbers and wavering bullshit ui text that's flooding the whole
   battle too i hate it. The faces will show, no one gives a fuck about the numbers fr.'; then 'during combat I don't even wanna see
   anything other than the proper emoticon face with the three bars in them looking fun, unique, no game has had UI like this ever
   before'). Record: records/BOHEMIA_FIGHT_SCREEN_FOURTEEN_THE_FACE_12_12_26.md.
   Replaces THE FACE HOLDS THE BARS (12/11e's gate, reverted with its build). tools/bohemia_fight_screen_the_face.js, a staged fight (six
   of his and his dog against six brigands, both sides hurt and tired, the nerve across every state, the still camera's own frame)
   upright, sideways and on the cheap laptop; the beasts and the machines on the laptop; the same fight on AUTO upright:
     F1  ONE FACE OVER EVERY MAN: every man on the field drawn wears one face, his dog too, every beast too
     F2  THE BARS ARE THE FACE: every band inside the face's box (FIGHT SCREEN 16: the whole of it, top to chin)
     F3  THREE ON HIS, TWO ON THEIRS: his men STAMINA, ARMOUR, HEALTH, top to bottom (FIGHT SCREEN 16: every man of his, a man who never
         tires wearing it full); theirs ARMOUR, HEALTH; nobody another set
     F4  EACH BAR READS AS AN AMOUNT: every bar's fill is its amount of its width, and the glass shows its own colour that far (to a
         point and a half, the row the mouth crosses least)
     F5  THE MOUTH IS INSIDE THE COLOURS: every mouth cell lies on the face's lower half, and the mouth and the eyes are seen on the glass
         as drawn (FIGHT SCREEN 16: the dark over a band's colour, the band's own colour over its lost part; nine faces in ten whole;
         sideways, where faces crowd, six in ten of every face); a man with no nerve (the machines) has no mouth
     F6  SMALL, ABOVE HIM, ON THE GLASS: never under 14 points, never wider than the old strip of bars at his size (rule 605(h)), never
         more than three cells a face pixel, its foot over his head (never on it), wholly on the glass
     F7  KEPT: the damage tick (what a blow took bright on the bars), the changed face's pop (twice the size for a beat), Breaking's
         pulse, and the broken man's scream (the shake, HIS WILL GOES)
     W1  NO WORDS ON THE BOARD: over the staged board, the first tap, the blow landing, a man breaking, and AUTO up to nine rounds, no
         word or number stands over the board (no tag of the page outside the bar and the cards that talk with a face; nothing written
         on the board's canvas); the tiles' tape says HIGH, COVER, ONLY 2, the aim and the damage in pictures, never letters or figures
     K1  THE FIGHT SAYS LESS: the hint line, the top strip, the bottom bar and the cards that talk stand on a see-through backing (alpha
         0.4 or less, rule 607's 20 to 40), never a solid panel
     M1  THE FILL IS ONLY THE BAND COLOURS (FIGHT SCREEN 16, rule 605(m); Paolo 12/12 on 12/12p's grey face: 'Why can't you just fill
         the square circle of this emoticon guy with only the 3 colors for my team and the 2 colors for the other team?'): every face cell
         no feature crosses, read off the glass, is its band's colour or its band's dark and nothing else (nine faces in ten with 95 in a
         hundred of their cells so; sideways six in ten); no band colour is a grey (its channels 60 or more apart) or a nerve's colour or
         the old bone; his armour and health are theirs; every man of a side wears the same colours in every state and on every beat
     M2  THE EYES AND THE MOUTH TELL IT: every two of the five states differ in their eyes by four face pixels or more AND in their mouth
         by four or more, on both ways he wears his bands; a man breaking shows his eyes move on the beat (two pictures seen), never his
         colour (F7)
     R1  THE BANDS FILL THE FACE, AND EACH EMPTIES AS IT IS LOST: his three bands a third of the face each, theirs two a half each, edge
         to edge and top to chin, as laid and as drawn; his three colours and theirs differ from each other by 90 or more (the sum of the
         three channels); read off the glass, every band is its colour left of its edge and dark right of it (nine faces in ten with 95 in
         a hundred of each side's cells so; sideways six in ten), and its dark is a third or less as bright as its colour
     errors  no page error
     planted: FACE_PLANT (the bands drawn under the face): F2 red; WORDS_PLANT (the tags woken): W1 red; MOOD_PLANT (the armour band in
     the nerve's colour, every state the Steady face, the bands no longer a third or a half): M1, M2 and R1 red
   RE-AIMED 12/12 by FIGHT SCREEN 15 (rule 605(l)): the face 20 x 23 face pixels (the bars rows 11 to 21, edge to edge); F7's pulse is
   the eyes' beat now (the bone never changes); M1, M2, R1 and MOOD_PLANT new.
   RE-AIMED 12/12 by FIGHT SCREEN 16 (rule 605(m), THE FACE IS THE BARS): the face 20 x 24, its whole inside the bands (his three of 8
   rows, theirs two of 12); F2, F3, F5 re-aimed; M1 the fill is only the band colours; M2 without the whites; R1 the bands fill the face
   and empty to dark; MOOD_PLANT re-aimed; F7 reads the bands' colours for the bone.
   Run: node gates/the_face_and_no_words_gate.js      (about 5 minutes)
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const check = (ok, name, msg) => { if (ok) pass++; else fail++; console.log((ok ? 'PASS ' : 'FAIL ') + name + '  ' + msg); return ok; };
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'face14-'));
const run = (tag, args, env) => new Promise((res) => { const out = path.join(TMP, tag);
  const c = spawn('node', [path.join(ROOT, 'tools/bohemia_fight_screen_the_face.js')].concat(args.slice(0, 2), [out], args.slice(2)), { env: Object.assign({}, process.env, env || {}), stdio: 'ignore' });
  const t = setTimeout(() => { try { c.kill('SIGKILL'); } catch (e) {} }, 360000);
  c.on('exit', () => { clearTimeout(t); let W = null; try { W = JSON.parse(fs.readFileSync(path.join(out, 'face.json'), 'utf8')); } catch (e) {} res(W); }); });
const men = (W) => W && W.fights ? W.fights.reduce((a, f) => a.concat((f.men || []).map(m => Object.assign({ fight: f.faction }, m))), []) : [];
const FW = 20, FH = 24, TOP = 12;   /* FIGHT SCREEN 16: the face 20 x 24 face pixels, the bands its whole inside; the brows and eyes rows 0..11, the mouth 12..23 */
const inFace = (b, F) => b.x >= F.ix - .01 && b.x + b.w <= F.ix + FW * F.cell + .01 && b.y >= F.iy - .01 && b.y + b.h <= F.iy + FH * F.cell + .01;
const F1 = (W) => { const M = men(W); return M.length >= 10 && M.every(m => !!m.face) && (M.some(m => m.dog && m.face && m.face.face !== 'None') || M.every(m => !m.dog)); };
const F2 = (W) => { const M = men(W); return M.length >= 10 && M.every(m => m.face && m.face.bars.length >= 2 && m.face.bars.every(b => inFace(b, m.face))); };
const F3 = (W) => { const M = men(W); return M.length >= 10 && M.every(m => { const k = m.face ? m.face.bars.map(b => b.kind).join(',') : '';
  return m.side === 'you' ? k === 'stamina,armour,health' : k === 'armour,health'; }) && M.some(m => m.side === 'you' && m.wind) && M.some(m => m.side !== 'you'); };   /* FIGHT SCREEN 16: every man of his wears three */
const barOk = (b) => Math.abs(b.fill - b.want * b.w) <= .75 && (b.want <= 0 ? b.fill === 0 : true);
const seenOk = (b) => b.want <= .02 || b.want >= .98 ? true : Math.abs(b.seenFill - b.fill) <= Math.max(1.5, (b.cell || 0) + .5);   /* FIGHT SCREEN 15: a mouth line on the fill's edge hides it by a face pixel at most */
const F4share = (W) => { const B = men(W).reduce((a, m) => a.concat(m.face ? m.face.bars : []), []); return { n: B.length, ok: B.filter(barOk).length, seen: B.filter(seenOk).length }; };
const F4 = (W, share) => { const s = F4share(W); return s.n >= 20 && s.ok === s.n && s.seen >= s.n * share; };
const F5 = (W, crowd) => { const M = men(W).filter(m => m.face); if (M.length < 10) return false;
  const whole = M.filter(m => m.face.mouthSeen === m.face.mouth && m.face.eyesSeen === m.face.eyes).length, machines = M.filter(m => m.fight === 'machines' && !m.nerve);
  return M.every(m => m.face.mouthInRows !== false && m.face.eyesSeen >= m.face.eyes * (crowd ? .6 : .5) && m.face.mouthSeen >= m.face.mouth * (crowd ? .6 : .5)) && (crowd || whole >= M.length * .9)
    && M.filter(m => m.face.face !== 'None').every(m => m.face.mouth >= 6) && machines.every(m => m.face.face === 'None' && m.face.mouth === 0); };
const strip = (m) => Math.round(Math.max(18, m.man.h * .42)) + 4 + 1;   /* the old strip of bars at his size, its rim and a point of rounding */
const F6 = (W) => { const M = men(W); return M.length >= 10 && M.every(m => m.face && m.face.w >= 14 && m.face.h >= 14 && m.face.w <= strip(m) && m.face.k <= 3 && m.face.overHead >= -1 && m.face.inGlass); };
const F7 = (W) => { const f = W && W.fights && W.fights[0], t = f && f.tick, b = f && f.breaks; return !!t && !!t.chip && (t.chip.hp > 0 || t.chip.armour > 0)
  && !!b && b.to === 'Breaking' && b.snapFrames > 0 && b.ks.length >= 2 && Math.max.apply(null, b.ks) === 2 * Math.min.apply(null, b.ks) && (b.frs || []).length >= 2 && b.skins.length === 1 && b.shakes > 0 && b.heard.indexOf('will_goes') >= 0; };   /* FIGHT SCREEN 15: the pulse is the eyes' beat; FIGHT SCREEN 16: the bands' colours one set through it */
/* FIGHT SCREEN 15 (rule 605(l)); FIGHT SCREEN 16 (rule 605(m)) */
const rgb = (h) => { const n = parseInt(String(h).slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const dist = (a, b) => !a || !b ? 0 : Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]);
const fights0 = (W) => (W && W.fights) || [];
const chroma = (c) => Math.max.apply(null, c) - Math.min.apply(null, c);
const cellsOk = (f, part) => { const r = f.fillRead; if (!r) return false; if (part === 'left') return !r.left || r.leftOk >= r.left * .95; if (part === 'right') return !r.right || r.rightOk >= r.right * .95;
  const n = r.left + r.right; return n >= 100 && r.leftOk + r.rightOk >= n * .95; };
const M1 = (W, crowd) => { const F = fights0(W)[0], ink = F && F.inks; if (!ink) return false; const M = men(W).filter(m => m.face); if (M.length < 10) return false;
  const B = ink.bars, cols = [B.stamina, B.winded, B.armour, B.health].map(rgb), bad = [rgb(ink.bone)].concat(ink.moods.map(rgb));
  const inks = cols.every(c => chroma(c) >= 60 && bad.every(x => dist(c, x) >= 24));   /* no grey, no nerve's colour, not the old bone */
  const same = M.every(m => m.face.barInks.every((c, i) => { const k = m.face.bars[i].kind; return k === 'stamina' ? (c === B.stamina || c === B.winded) : k === 'armour' ? c === B.armour : c === B.health; }));   /* his armour and health are theirs; nothing by the mood */
  const glass = M.filter(m => cellsOk(m.face)).length >= M.length * (crowd ? .6 : .9);
  const states = new Set(M.map(m => m.face.face)); return inks && same && glass && states.size >= (M.some(m => m.fight === 'machines') ? 5 : 4); };
const pairsDiffer = (W) => { const F = fights0(W)[0], S = F && F.shapes; if (!S) return { ok: false, worst: 'no shapes' }; const ST = ['Confident', 'Steady', 'Wavering', 'Breaking', 'Fleeing'];
  const cnt = (a, b) => { const A = new Set(a), B = new Set(b); let d = 0; A.forEach(x => { if (!B.has(x)) d++; }); B.forEach(x => { if (!A.has(x)) d++; }); return d; };
  let worst = null, ok = true;
  [2, 3].forEach(n => ST.forEach((a, i) => ST.slice(i + 1).forEach(b => { const A = S[a + '|' + n + '|0'], B = S[b + '|' + n + '|0'];
    const e = cnt(A.eyes, B.eyes), m = cnt(A.mouth, B.mouth);   /* FIGHT SCREEN 16: the eyes are all dark now, no whites */
    if (!worst || Math.min(e, m) < worst.min) worst = { pair: a + '/' + b + ' (' + n + ' rows)', eyes: e, mouth: m, min: Math.min(e, m) }; if (e < 4 || m < 4) ok = false; })));
  return { ok, worst }; };
const M2 = (W) => { const M = men(W).filter(m => m.face); return M.length >= 10 && pairsDiffer(W).ok; };
const rowsOk = (R, n) => !!R && R.length === n && R.every((q, i) => q[1] === FH / n && q[0] === i * FH / n);   /* a third each or a half each, edge to edge, top to chin */
const R1 = (W, crowd) => { const F = fights0(W)[0], ink = F && F.inks; if (!ink) return false; const M = men(W).filter(m => m.face); if (M.length < 10) return false;
  const laid = ink.h === FH && ink.w === FW && rowsOk(ink.rows && ink.rows[3], 3) && rowsOk(ink.rows && ink.rows[2], 2);
  const drawn = M.every(m => rowsOk(m.face.rows, m.face.n) && m.face.bands.every((b, i) => Math.abs(b.h - m.face.cell * FH / m.face.n) < .01 && Math.abs(b.y - (m.face.iy + i * m.face.cell * FH / m.face.n)) < .01));
  const his = [ink.bars.stamina, ink.bars.armour, ink.bars.health].map(rgb), theirs = [ink.bars.armour, ink.bars.health].map(rgb);
  const apart = dist(his[0], his[1]) >= 90 && dist(his[0], his[2]) >= 90 && dist(his[1], his[2]) >= 90 && dist(theirs[0], theirs[1]) >= 90;
  const empties = M.filter(m => cellsOk(m.face, 'left') && cellsOk(m.face, 'right')).length >= M.length * (crowd ? .6 : .9) && M.some(m => m.face.fillRead && m.face.fillRead.right > 20);
  const dark = M.filter(m => m.face.barInks.every((c, i) => { const d = m.face.deadInks[i]; return !d || dist(d, [0, 0, 0]) <= dist(rgb(c), [0, 0, 0]) / 3 + 12; })).length >= M.length * (crowd ? .6 : .9);   /* a face a later man stands over may hide its edge */
  return laid && drawn && apart && empties && dark; };
/* every look at the board a run made: the staged frame, the first tap, the blow landing, the break, AUTO */
const looks = (W) => { const L = []; (W && W.fights || []).forEach(f => { (f.words || []).forEach(w => L.push(w)); const b = f.blow; if (b && b.first) L.push(b.first); (b && b.land || []).forEach(w => L.push(w)); (f.breaks && f.breaks.words || []).forEach(w => L.push(w)); }); return L; };
const said = (W) => looks(W).filter(w => (w.dom && w.dom.length) || w.canvasN);
const tapeOk = (W) => (W && W.fights || []).every(f => (f.tape || []).every(t => !/[A-Za-z0-9]/.test(t.drawn)));
const W1 = (W) => { const f = W && W.fights && W.fights[0]; return !!f && looks(W).length >= (f.blow ? 2 : 1) && !said(W).length && tapeOk(W) && (f.tape || []).length >= 5 && (!f.blow || f.blow.none || f.blow.picked === true); };   /* the staged frame and the first tap at least (the blow's landing, the break and AUTO add a look only when a word stood); the first tap really picked him */
const K1 = (W) => { const q = W && W.fights && W.fights[0] && W.fights[0].quiet; return !!q && ['say', 'top', 'bot', 'why'].every(k => q[k] !== undefined && q[k] <= .4); };
const say = (W) => { const M = men(W); if (!M.length) return 'no run';
  return M.length + ' men: ' + M.map(m => m.side[0] + (m.dog ? 'dog' : '') + ' ' + m.morale.slice(0, 4) + '->' + (m.face ? m.face.face.slice(0, 4) + ' ' + Math.round(m.face.w) + 'x' + Math.round(m.face.h) + ' ' + m.face.bars.map(b => b.kind[0] + Math.round(b.fill) + '/' + Math.round(b.w)).join(' ') + (m.face.inGlass ? '' : ' OFF') : 'none')).join(', '); };
const wsay = (W) => { const s = said(W); return looks(W).length + ' looks, ' + s.length + ' with words' + (s.length ? ': ' + s.slice(0, 3).map(w => (w.dom || []).map(x => x.id + '=' + x.text).join(' ') + (w.canvasN ? ' canvas ' + w.canvas.join(',') : '')).join(' | ').slice(0, 260) : '')
  + '; tape ' + ((W && W.fights && W.fights[0] && W.fights[0].tape) || []).map(t => t.said + '>' + t.drawn).join(' ').slice(0, 160); };
(async () => {
  const [U, S, L, B] = await Promise.all([run('upright', ['staged', 'phone']), run('side', ['staged', 'side']), run('laptop', ['staged', 'laptop']), run('beasts', ['beasts', 'laptop'])]);
  const [A, X, Y, Z] = await Promise.all([run('auto', ['auto', 'phone']), run('faceplant', ['staged', 'laptop'], { FACE_PLANT: '1' }), run('wordsplant', ['staged', 'phone'], { WORDS_PLANT: '1' }), run('moodplant', ['staged', 'phone'], { MOOD_PLANT: '1' })]);
  const ALL = [U, S, L, B], NAMES = ['upright', 'sideways', 'laptop', 'beasts'];
  /* the mouth's cells on the bars' rows, from each face's own shape (rows TOP..TOP+DATA-1) */
  ALL.forEach(W => men(W).forEach(m => { if (m.face) m.face.mouthInRows = m.face.mouthRows ? m.face.mouthRows.every(r => r >= TOP && r < FH) : true; }));
  check(ALL.every(F1), 'F1 one face over every man', 'upright: ' + say(U).slice(0, 700) + ' | sideways ' + men(S).filter(m => m.face).length + '/' + men(S).length + ' | laptop ' + men(L).filter(m => m.face).length + '/' + men(L).length + ' | beasts and machines ' + men(B).filter(m => m.face).length + '/' + men(B).length);
  check(ALL.every(F2), 'F2 the bars are the face', ALL.map((W, i) => NAMES[i] + ' ' + men(W).filter(m => m.face && m.face.bars.every(b => inFace(b, m.face))).length + '/' + men(W).length).join(', '));
  check(ALL.every(F3), 'F3 three on his, two on theirs', ALL.map((W, i) => NAMES[i] + ' his ' + men(W).filter(m => m.side === 'you' && m.face).map(m => m.face.bars.length).join('') + ' theirs ' + men(W).filter(m => m.side !== 'you' && m.face).map(m => m.face.bars.length).join('')).join(', '));
  check(F4(U, 1) && F4(L, 1) && F4(B, 1) && F4(S, .85), 'F4 each bar reads as an amount', ALL.map((W, i) => { const s = F4share(W); return NAMES[i] + ' ' + s.ok + '/' + s.n + ' drawn true, ' + s.seen + '/' + s.n + ' seen on the glass'; }).join(', '));
  check(F5(U) && F5(L) && F5(B) && F5(S, true), 'F5 the mouth is inside the colours', ALL.map((W, i) => NAMES[i] + ' mouth and eyes seen ' + men(W).filter(m => m.face).map(m => m.face.mouthSeen + '/' + m.face.mouth + ':' + m.face.eyesSeen + '/' + m.face.eyes).join(' ')).join(' | ').slice(0, 900));
  check(ALL.every(F6), 'F6 small, above him, on the glass', ALL.map((W, i) => { const M = men(W).filter(m => m.face); return NAMES[i] + ' ' + (M.length ? Math.min.apply(null, M.map(m => Math.min(m.face.w, m.face.h))) + '..' + Math.max.apply(null, M.map(m => m.face.w)) + ' pt wide (strip ' + Math.min.apply(null, M.map(strip)) + '), k ' + Math.max.apply(null, M.map(m => m.face.k)) + ', foot over the head ' + Math.min.apply(null, M.map(m => m.face.overHead)) + ' pt at least' : 'none') + ', ' + M.filter(m => m.face.inGlass).length + '/' + men(W).length + ' on the glass'; }).join(', '));
  check(F7(U) && F7(S) && F7(L), 'F7 the tick, the pop, the pulse, the scream', [U, S, L].map(W => { const f = W && W.fights && W.fights[0]; return f ? JSON.stringify({ tick: f.tick && f.tick.chip, pop: f.breaks && [f.breaks.snapFrames, f.breaks.ks, 'eyes ' + (f.breaks.frs || []).join('/'), 'bone ' + (f.breaks.skins || []).join('/'), f.breaks.shakes, (f.breaks.heard || []).indexOf('will_goes') >= 0] }) : 'no run'; }).join(' | '));
  const fillSay = (W, i) => { const M = men(W).filter(m => m.face), r = M.map(m => m.face.fillRead || {}); return NAMES[i] + ' ' + M.filter(m => cellsOk(m.face)).length + '/' + M.length + ' faces only band colours (' + r.reduce((a, x) => a + (x.leftOk || 0) + (x.rightOk || 0), 0) + '/' + r.reduce((a, x) => a + (x.left || 0) + (x.right || 0), 0) + ' cells' + (M.filter(m => !cellsOk(m.face)).slice(0, 2).map(m => '; ' + m.name + ' ' + (m.face.fillRead ? m.face.fillRead.foreign.slice(0, 3).join(' ') : 'none')).join('')) + ', states ' + [...new Set(M.map(m => m.face.face))].join(' ') + ')'; };
  check(M1(U) && M1(L) && M1(B) && M1(S, true), 'M1 the fill is only the band colours', ALL.map(fillSay).join(', ') + '; inks ' + JSON.stringify(U && U.fights && U.fights[0] && U.fights[0].inks && U.fights[0].inks.bars));
  check(M2(U) && M2(L) && M2(B) && M2(S, true), 'M2 the eyes and the mouth tell it', 'closest pair ' + JSON.stringify(pairsDiffer(U).worst));
  check(R1(U) && R1(L) && R1(B) && R1(S, true), 'R1 the bands fill the face, and each empties as it is lost', 'rows ' + JSON.stringify(U && U.fights && U.fights[0] && U.fights[0].inks && U.fights[0].inks.rows) + '; ' + ALL.map((W, i) => { const M = men(W).filter(m => m.face); return NAMES[i] + ' colour left of the edge ' + M.filter(m => cellsOk(m.face, 'left')).length + '/' + M.length + ', dark right of it ' + M.filter(m => cellsOk(m.face, 'right')).length + '/' + M.length + ', the dark read ' + JSON.stringify((M[0] && M[0].face.deadInks) || []); }).join(' | '));
  check([U, S, L, A].every(W1) && (A && A.fights && A.fights[0] && A.fights[0].autoLooks >= 20), 'W1 no words on the board', 'upright ' + wsay(U) + ' || sideways ' + wsay(S).slice(0, 120) + ' || laptop ' + wsay(L).slice(0, 120) + ' || AUTO ' + (A && A.fights && A.fights[0] ? A.fights[0].autoLooks + ' looks over ' + A.fights[0].autoRounds + ' rounds, ' : '') + wsay(A).slice(0, 200));
  check([U, S, L].every(K1), 'K1 the fight says less', [U, S, L].map((W, i) => NAMES[i] + ' ' + JSON.stringify(W && W.fights && W.fights[0] && W.fights[0].quiet)).join(' | '));
  const errs = ALL.concat([A]).reduce((a, W) => a.concat(W && W.fights ? W.fights.reduce((b, f) => b.concat(f.errs || []), []) : ['no run']), []);
  check(ALL.concat([A]).every(Boolean) && !errs.length, 'errors', errs.length + ' page errors' + (errs.length ? ': ' + errs.slice(0, 2).join(' | ').slice(0, 200) : ''));
  check(!!X && men(X).length >= 10 && !F2(X), 'planted (face)', 'the bars drawn under the face: ' + men(X).filter(m => m.face && m.face.bars.every(b => inFace(b, m.face))).length + '/' + men(X).length + ' inside (red)');
  check(!!Y && !W1(Y), 'planted (words)', 'the tags woken: ' + wsay(Y).slice(0, 300) + ' (red)');
  check(!!Z && men(Z).length >= 10 && !M1(Z) && !M2(Z) && !R1(Z), 'planted (mood)', 'the armour band in the nerve\'s colour: M1 ' + (M1(Z) ? 'GREEN' : 'red') + ' (' + men(Z).filter(m => m.face && cellsOk(m.face)).length + '/' + men(Z).length + ' faces band colours only); every state the Steady face: ' + JSON.stringify(pairsDiffer(Z).worst) + '; the bands not a third or a half: R1 ' + (R1(Z) ? 'GREEN' : 'red') + ' (all red)');
  try { fs.rmSync(TMP, { recursive: true, force: true }); } catch (e) {}
  console.log('\nTHE FACE, AND NO WORDS ON THE BOARD: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
