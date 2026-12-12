#!/usr/bin/env node
/* ============================================================================
   GATE: A BIG FIGHT READS (FIGHT SCREEN 5, 12/1/26; the coordinator's round of 12/1: 'The fights are bigger now (BESTIARY 6, BUILD 12/1d):
   make a 10 to 13 man fight read clear and punchy on a phone (who is who, who is hurt, whose turn), and the new Swing and Split tiles and the
   dog's Unleash read at a glance'; VAMILY rules 482, 495, 499 notes 4 and 5).
   MEASURED BEFORE (tools/bohemia_fight_screen_the_walk.js demo upright <out> big, BIG=1, COMPANY=twelve men, BUILD 11/28zh): twelve a side
   on the demo; the phone's card said MEMO and on the board the man acting was told only by four tape corners on his tile among twelve bars
   like his at the far zoom; SWING, SPLIT and the dog were 20-point squares with no word under a STRIKE well five times their size.
   The real demo through its own front door, his company swapped for twelve men (one with the longsword: SWING and SPLIT; three with a
   guard dog on the belt: LET GO is pressed by one with a free tile beside him, as a man packed in honestly cannot let it go), a road crew of twelve met on the map's own card, FIGHT pressed by a finger; on his first turn:
     B1  THE BIG FIGHT: twelve of his on the field and ten or more of theirs
     B2  WHOSE TURN: at every still of his turn the man acting is known (the phone card's name) and NO name tag stands over him
         (RE-AIMED 12/12 by FIGHT SCREEN 14, rule 605(i): his face's frame is lit instead; the tag was a word over the board)
     B3  THE WEAPON'S OWN AT A GLANCE: his big-blade man armed with SWING, then SPLIT, his dog man with LET GO (through the fight's own
         buttons): each is a well of the phone's big row with its word beside STRIKE, lit when armed, as tall as STRIKE's
     B4  NOTHING CUT, NOTHING OFF: every card of the glass at those stills whole and on the glass
     errors  no page error
     planted: BIG_PLANT (the words woken, his name tag over him again; the swings and the dog kept off the big row): B2 and B3 red
   Run: node gates/a_big_fight_reads_gate.js      (about 12 minutes: three boots of the demo)
        or in parts, each under ten minutes (VAMILY rule 461(c)): --part=upright, --part=sideways, --part=plant
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), { spawnSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const PART = ((process.argv.find(a => a.indexOf('--part=') === 0) || '').split('=')[1]) || '';
let pass = 0, fail = 0;
const check = (ok, name, msg) => { if (ok) pass++; else fail++; console.log((ok ? 'PASS ' : 'FAIL ') + name + '  ' + msg); return ok; };
/* the twelve, as the crew screen keeps them (bohemia.company.v1) */
const NAMES = ['YOU', 'DESI', 'RAUL', 'LUPE', 'CHUY', 'MARISOL', 'TEO', 'BRENDA', 'NACHO', 'ROSA', 'MEMO', 'PILAR'];
const KIT = [['longsword', null, null], ['fighting_axe', 'buckler', 'guard_dog'], ['guard_carbine', null, null], ['militia_spear', 'buckler', 'guard_dog'], ['boar_spear', 'buckler', null],
  ['ranch_ar', null, null], ['pump_shotgun', null, null], ['hatchet', 'buckler', 'guard_dog'], ['winged_mace', 'buckler', null], ['lever_rifle', null, null], ['box_smg', null, null], ['double_shotgun', null, null]];
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'bigfight-')), CO = path.join(TMP, 'company12.json');
fs.writeFileSync(CO, JSON.stringify(NAMES.map((n, i) => ({ name: n, main: i === 0, background: 'sellsword', level: 8, perks: [], marks: [],
  gear: Object.assign({ bag: [null, null], main: KIT[i][0], off: KIT[i][1], body: 'riot_gear_jacket', head: 'football_helmet' }, KIT[i][2] ? { belt: KIT[i][2] } : {}) }))));
const run = (way, env) => { const out = path.join(TMP, way + (env && env.BIG_PLANT ? '_plant' : ''));
  spawnSync('node', [path.join(ROOT, 'tools/bohemia_fight_screen_the_walk.js'), 'demo', way, out, 'big'], { env: Object.assign({}, process.env, { BIG: '1', COMPANY: CO }, env || {}), stdio: 'ignore', timeout: 560000 });
  let W = null; try { W = JSON.parse(fs.readFileSync(path.join(out, 'walk.json'), 'utf8')); } catch (e) {} return W; };
const STILLS = ['07_his_turn', '07b_board', '07c_swing', '07d_split', '07e_unleash'];
const at = (W, n) => ((W && W.stills) || []).filter(s => s.n === n)[0] || null;
const b1 = (W) => !!W && !!W.big && W.big.board && W.big.board.you === 12 && W.big.board.them >= 10;
const turnRead = (W) => STILLS.map(n => { const s = at(W, n), g = s && s.g; if (!g || !g.S) return n + ' NO STILL';
  const who = String(g.S.mine || '').split(':')[1] || '', t = (g.up || []).filter(c => c.id === 'turntag')[0], lies = (g.over || []).filter(o => /turntag/.test(o));
  return { n, who, tag: t ? t.text : null, off: t ? t.off : null, lies }; });
/* RE-AIMED 12/12 by FIGHT SCREEN 14 (VAMILY rule 605(i), Paolo 12/12: 'Remove all the numbers and wavering bullshit ui text that's
   flooding the whole battle'): whose turn is his face's lit frame and the phone's card, NEVER his name on a tag over him */
const b2 = (W) => turnRead(W).every(r => typeof r === 'object' && r.who && r.tag === null && !r.lies.length);
const row = (W, n) => (W && W.big && W.big[n] && W.big[n].phone) || [];
const lit = (W, n, word) => { const R = row(W, n), s = R.filter(b => /STRIKE/.test(b.w))[0], m = R.filter(b => b.w === word)[0]; return !!s && !!m && m.on && m.h >= s.h - 1; };
const b3 = (W) => lit(W, '07c_swing', 'SWING') && row(W, '07c_swing').some(b => b.w === 'SPLIT') && lit(W, '07d_split', 'SPLIT') && lit(W, '07e_unleash', 'LET GO');
const b4 = (W) => STILLS.every(n => { const s = at(W, n), g = s && s.g; return !!g && (g.up || []).every(c => !c.off && !(c.cut || []).length) && !(g.over || []).length; });
const say = (W) => JSON.stringify(turnRead(W)).slice(0, 400);
const rows = (W) => ['07c_swing', '07d_split', '07e_unleash'].map(n => n.slice(4) + ' ' + row(W, n).map(b => b.w + (b.on ? '*' : '') + (b.off ? '(dim)' : '') + ' ' + b.h).join('|') + (W && W.big && W.big[n] && !W.big[n].ok ? ' [' + W.big[n].why + ']' : '') + (W && W.big && W.big[n] && W.big[n].fightNow ? ' fight ' + JSON.stringify(W.big[n].fightNow) : '')).join('; ');
const glass = (W) => STILLS.map(n => { const s = at(W, n), g = s && s.g; if (!g) return n + ' -'; const bad = (g.up || []).filter(c => c.off || (c.cut || []).length).map(c => c.id + (c.off ? ' OFF' : '') + ((c.cut || []).length ? ' CUT' : '')); return bad.length || (g.over || []).length ? n + ' ' + bad.concat(g.over || []).join(',') : null; }).filter(Boolean).join('; ') || 'clean';
const ways = PART === 'plant' ? [] : PART ? [PART] : ['upright', 'sideways'];
for (const way of ways) {
  const W = run(way);
  check(b1(W), 'B1 ' + way, 'the big fight: ' + JSON.stringify(W && W.big ? W.big.board : null));
  check(!!W && b2(W), 'B2 ' + way, 'whose turn, over him: ' + say(W));
  check(!!W && b3(W), 'B3 ' + way, 'the weapon\'s own at a glance (word, lit, height): ' + rows(W));
  check(!!W && b4(W), 'B4 ' + way, 'nothing cut, nothing off, nothing on another: ' + glass(W));
  check(!!W && !(W.errs || []).length, 'errors ' + way, (W ? (W.errs || []).length : '-') + ' page errors' + (W && (W.errs || []).length ? ': ' + W.errs.slice(0, 2).join(' | ').slice(0, 200) : ''));
}
if (!PART || PART === 'plant') {
  const P = run('upright', { BIG_PLANT: '1' });
  check(!!P && b1(P) && !b2(P) && !b3(P), 'planted', 'the words woken (his name over him) and the swings and the dog kept off the big row: B2 reads ' + say(P).slice(0, 160) + '; B3 reads ' + rows(P) + ' (both red)');
}
try { fs.rmSync(TMP, { recursive: true, force: true }); } catch (e) {}
console.log('\nA BIG FIGHT READS' + (PART ? ' (' + PART + ')' : '') + ': ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
