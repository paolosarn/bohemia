#!/usr/bin/env node
/* ============================================================================
   GATE: THE CAMERA ON THE MAIN FIGHT (FIGHT SCREEN 7, 12/5/26; VAMILY rule 515(e), Paolo 12/5, NOTE 14: 'I don't care about the camera
   being on the backline people. The camera can just focus on the main battle part... and you don't give a lot of back room to behind
   the enemy's lines to the right side').
   MEASURED BEFORE (BUILD 12/4zzt, the fight page on a phone upright, six of his and three of his camp against a road crew of six): the
   frame held the camp behind his line (all three whole on the glass) and left 0.69 of a tile behind their rearmost man; on the laptop
   2.34 tiles (the wide glass, not the frame, gave it).
   The real fight page, the camp from the camp's own book (tools/bohemia_fight_screen_the_camera.js), the fight's own frame (fitNow):
     C1  EVERY FIGHTER WHOLE: his and theirs, on the phone upright and on the laptop
     C2  THE CAMP IS NOT WHAT IT FRAMES: on the phone upright (where the glass is narrow) the frame leaves his camp out while every
         fighter stands whole
     C3  ROOM BEHIND THEM: at least ours.the_camera_on_the_fight.room_behind_them_tiles less a fifth of ground between their rearmost
         man and the glass's edge on their side, phone and laptop (or the board's own edge stops it)
     C4  THE CAMP IN THE FIGHT: a man of theirs beside one of his camp: the frame takes that camp man in, whole
     errors  no page error
     planted: BEFORE (the old frame: the camp always in it, half a tile past their back): C2 and C3 red on the phone
   Run: node gates/the_camera_on_the_fight_gate.js      (about 2 minutes: three boots of the fight page)
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const check = (ok, name, msg) => { if (ok) pass++; else fail++; console.log((ok ? 'PASS ' : 'FAIL ') + name + '  ' + msg); return ok; };
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'fightcam-'));
const ROOM = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/ours.json'), 'utf8')).the_camera_on_the_fight.value.room_behind_them_tiles;
const run = (tag, way, env) => new Promise((res) => { const out = path.join(TMP, tag);
  const c = spawn('node', [path.join(ROOT, 'tools/bohemia_fight_screen_the_camera.js'), way, out], { env: Object.assign({}, process.env, env || {}), stdio: 'ignore' });
  const t = setTimeout(() => { try { c.kill('SIGKILL'); } catch (e) {} }, 300000);
  c.on('exit', () => { clearTimeout(t); let W = null; try { W = JSON.parse(fs.readFileSync(path.join(out, 'camera.json'), 'utf8')); } catch (e) {} res(W); }); });
const F = (W) => W && W.frame;
const c2 = (W) => !!F(W) && F(W).fightersWhole && F(W).camp.length >= 3 && F(W).camp.every(c => !c.whole);
const c2say = (W) => F(W) ? ('camp on the glass ' + F(W).camp.filter(c => c.whole).length + ' of ' + F(W).camp.length + ' whole (' + F(W).camp.map(c => c.sx).join(', ') + ' pt), fighters whole ' + F(W).fightersWhole + ', zoom ' + F(W).z + ' (the old frame ' + W.oldZ + ')') : 'no run';
const c3 = (W) => !!F(W) && (F(W).roomTiles >= ROOM * 0.8 || F(W).boardEdge);
const c3say = (W) => F(W) ? (F(W).roomTiles + ' tiles (' + F(W).roomPx + ' pt) behind their rearmost man, their side ' + (F(W).east ? 'east' : 'west') + (F(W).boardEdge ? ', the board\'s edge' : '')) : 'no run';
(async () => {
  const [P, L] = await Promise.all([run('phone', 'phone'), run('laptop', 'laptop')]);
  const B = await run('before', 'phone', { BEFORE: '1' });
  check(!!F(P) && !!F(L) && F(P).fightersWhole && F(L).fightersWhole, 'C1 every fighter whole', 'phone ' + (F(P) ? F(P).notWhole.join(',') || 'all' : '-') + ' at ' + (F(P) && F(P).z) + ', laptop ' + (F(L) ? F(L).notWhole.join(',') || 'all' : '-') + ' at ' + (F(L) && F(L).z));
  check(c2(P), 'C2 the camp is not what it frames', 'phone upright: ' + c2say(P) + '; laptop: camp at ' + (F(L) ? F(L).camp.map(c => c.sx).join(', ') : '-') + ' pt');
  check(c3(P) && c3(L), 'C3 room behind them', 'want ' + ROOM + ' tiles: phone ' + c3say(P) + '; laptop ' + c3say(L));
  check(!!P && !!P.raid && P.raid.whole && !!L && !!L.raid && L.raid.whole, 'C4 the camp in the fight is framed', P && P.raid ? (P.raid.by + ' beside ' + P.raid.camp + ': whole ' + P.raid.whole + ' at ' + P.raid.z + '; laptop ' + (L && L.raid && L.raid.whole)) : 'no raid staged');
  const errs = [P, L].reduce((a, W) => a.concat((W && W.errs) || []), []);
  check(!!P && !!L && !errs.length, 'errors', errs.length + ' page errors' + (errs.length ? ': ' + errs.slice(0, 2).join(' | ').slice(0, 200) : ''));
  check(!!B && !c2(B) && !c3(B), 'planted', 'the old frame: C2 ' + c2say(B) + '; C3 ' + c3say(B) + ' (both red)');
  try { fs.rmSync(TMP, { recursive: true, force: true }); } catch (e) {}
  console.log('\nTHE CAMERA ON THE MAIN FIGHT: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
