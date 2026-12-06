#!/usr/bin/env node
/* ============================================================================
   GATE: THE COMPANY'S ROUNDS ON THE BAR (FIGHT SCREEN 8, 12/6/26; VAMILY rule 521(d), ask row 931; Paolo 12/6: 'how the fuck do I have
   the ability to shoot... Each bullet that I buy matches that I shoot... with a gun's rapid shoot, each round of shooting is one ammo').
   MEASURED BEFORE (BUILD 12/6r): AMMO ONE's FIGHT.pool() counted the company's rounds; nothing on the fight's bar or the phone showed it.
   tools/bohemia_fight_screen_the_pool.js:
     B1  THE BAR SHOWS THE POOL: the fight page, the company holding N rounds, upright and on a laptop: the bar beside the round shows N, the
         same as FIGHT.pool()
     B2  SHOT BY SHOT: on AUTO to the end with a box SMG's bursts among his guns, every change of the number is one round down (never two at
         once, never up), never under the pool, and at the end it is the pool's
     B3  THE WARNING BEFORE IT RUNS DRY: crossing ours.gun_rounds low_at the number turns LOW (amber) and flashes once
     B4  DRY: at none it says DRY (red), flashed as it got there
     B5  A TEST BOARD SHOWS NOTHING: a board with no company count has no number
     B6  THE PHONE SAYS IT TOO: the real demo on a phone upright, a road fight: the phone's top line shows the bar's number, the pool's; the
         count staged to under low_at says LOW on both, to none says DRY on both
     B7  ROW 943 (EYES 7): a fight that opens with the company at none: every gun slung, his fists up, the STRIKE square shows bare fists
         (BRAWNY's arm), never the gun's picture (planted: the picture by his job as before, red)
     errors  no page error
     planted: POOL_PLANT (the bar never drawn): B1, B2, B6 red
   Run: node gates/the_company_rounds_on_the_bar_gate.js      (about 4 minutes)
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const check = (ok, name, msg) => { if (ok) pass++; else fail++; console.log((ok ? 'PASS ' : 'FAIL ') + name + '  ' + msg); return ok; };
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'poolbar-'));
const run = (tag, args, env) => new Promise((res) => { const out = path.join(TMP, tag);
  const c = spawn('node', [path.join(ROOT, 'tools/bohemia_fight_screen_the_pool.js')].concat(args, [out]), { env: Object.assign({}, process.env, env || {}), stdio: 'ignore' });
  const t = setTimeout(() => { try { c.kill('SIGKILL'); } catch (e) {} }, 300000);
  c.on('exit', () => { clearTimeout(t); let W = null; try { W = JSON.parse(fs.readFileSync(path.join(out, 'pool.json'), 'utf8')); } catch (e) {} res(W); }); });
const B1 = (W) => !!W && !!W.start && W.start.shown && W.start.n === W.rounds && !!W.start.pool && W.start.pool.left === W.rounds;
const B1say = (W) => W && W.start ? ('the company ' + W.rounds + ': the bar ' + (W.start.shown ? '"' + W.start.text + '"' : 'NOT SHOWN') + ', the pool ' + (W.start.pool && W.start.pool.left)) : 'no run';
const steps = (W) => { const ch = []; let prev = null; (W.frames || []).forEach(f => { const n = f[1]; if (prev != null && n != null && n !== prev) ch.push({ t: f[0], from: prev, to: n, left: f[2] }); if (n != null) prev = n; }); return ch; };
const B2 = (W) => { if (!W || !W.frames || !W.end) return false; const ch = steps(W);
  return ch.length >= 5 && ch.every(c => c.from - c.to === 1) && W.frames.every(f => f[1] == null || f[2] == null || f[1] >= f[2]) && W.end.n === W.end.pool.left && W.bursts >= 1 && W.fired === W.rounds - W.end.pool.left; };
const B2say = (W) => { if (!W || !W.frames) return 'no run'; const ch = steps(W); return ch.length + ' changes (' + ch.slice(0, 16).map(c => c.to).join(' ') + (ch.length > 16 ? ' ...' : '') + '), largest ' + Math.max(0, ...ch.map(c => c.from - c.to)) + ', any rise ' + ch.some(c => c.to > c.from) + '; ' + W.bursts + ' bursts, ' + W.fired + ' rounds fired; at the end the bar ' + (W.end && W.end.n) + ', the pool ' + (W.end && W.end.pool && W.end.pool.left); };
(async () => {
  const [PU, PL, BA] = await Promise.all([run('upright', ['page', 'phone'], { ROUNDS: '14' }), run('laptop', ['page', 'laptop'], { ROUNDS: '30' }), run('bare', ['bare', 'laptop'])]);
  const [DE, XP, XD] = await Promise.all([run('demo', ['demo']), run('plant', ['page', 'phone'], { ROUNDS: '14', POOL_PLANT: '1' }), run('plantdemo', ['demo'], { POOL_PLANT: '1' })]);
  const [ZE, XZ] = await Promise.all([run('zero', ['zero', 'phone']), run('plantzero', ['zero', 'phone'], { STRIKE_PLANT: '1' })]);
  check(B1(PU) && B1(PL), 'B1 the bar shows the pool', 'upright: ' + B1say(PU) + '; laptop: ' + B1say(PL));
  check(B2(PU) && B2(PL), 'B2 shot by shot', 'upright: ' + B2say(PU) + ' | laptop: ' + B2say(PL));
  const lowAt = PU && PU.start ? PU.start.lowAt : 12;
  const B3 = (W) => !!W && !!W.frames && (W.warns || []).filter(w => w.low).length === 1 && W.warns.filter(w => w.low)[0].n === lowAt && W.frames.some(f => f[1] === lowAt && f[4] === 1 && f[6] === 1) && W.frames.every(f => f[1] == null || f[1] > lowAt || f[1] === 0 || f[4] === 1);
  check(B3(PU), 'B3 the warning before it runs dry', PU ? ('warnings ' + JSON.stringify(PU.warns) + ' (low_at ' + lowAt + '); every number from ' + lowAt + ' to 1 LOW: ' + (PU.frames || []).every(f => f[1] == null || f[1] > lowAt || f[1] === 0 || f[4] === 1)) : 'no run');
  const B4 = (W) => !!W && !!W.end && W.end.n === 0 && W.end.dry && /DRY/.test(W.end.text) && (W.warns || []).some(w => w.dry && w.n === 0);
  check(B4(PU), 'B4 dry', PU && PU.end ? ('at the end "' + PU.end.text + '", red ' + PU.end.dry + ', ' + PU.fired + ' of ' + PU.rounds + ' fired') : 'no run');
  check(!!BA && !!BA.start && !BA.start.shown && BA.start.pool === null, 'B5 a test board shows nothing', BA && BA.start ? ('no company count: the pool ' + JSON.stringify(BA.start.pool) + ', the bar shown ' + BA.start.shown) : 'no run');
  const B6 = (W) => !!W && !!W.open && !!W.open.phone && W.open.phone.shown && W.open.bar.n === W.open.bar.pool.left && W.open.phone.n === W.open.bar.n
    && !!W.low.phone && W.low.phone.low && /LOW/.test(W.low.phone.text) && W.low.bar.low && W.low.phone.n === W.low.bar.n
    && !!W.dry.phone && W.dry.phone.dry && /DRY/.test(W.dry.phone.text) && W.dry.bar.dry && W.dry.phone.n === 0;
  check(B6(DE), 'B6 the phone says it too', DE && DE.open ? ('open: the pool ' + JSON.stringify(DE.open.bar.pool) + ', the bar "' + DE.open.bar.text + '", the phone "' + (DE.open.phone && DE.open.phone.text) + '"; staged low: "' + DE.low.bar.text + '" / "' + (DE.low.phone && DE.low.phone.text) + '"; dry: "' + DE.dry.bar.text + '" / "' + (DE.dry.phone && DE.dry.phone.text) + '"') : 'no run' + (DE && DE.noFight ? ' (no fight)' : ''));
  /* B7 ROW 943 (EYES 7): a fight that opens with no rounds: every gun slung, his fists up, and the STRIKE square shows bare fists (BRAWNY's arm) */
  const B7 = (W) => !!W && !!W.turns && W.turns.length >= 3 && W.turns.every(t => t.pool && t.pool.dry && (t.fists ? t.pic === 'brawny' && !!t.slung : t.pic !== 'brawny')) && W.turns.filter(t => t.fists).length >= 2;
  const B7say = (W) => W && W.turns ? W.turns.map(t => t.who + ' ' + (t.fists ? 'fists (' + t.slung + ' slung)' : t.weapon) + ': ' + t.pic).join('; ') : 'no run';
  check(B7(ZE), 'B7 STRIKE shows what he will hit with (row 943)', B7say(ZE));
  const errs = [PU, PL, BA, DE, ZE].reduce((a, W) => a.concat((W && W.errs) || []), []);
  check(!!PU && !!PL && !!BA && !!DE && !errs.length, 'errors', errs.length + ' page errors' + (errs.length ? ': ' + errs.slice(0, 2).join(' | ').slice(0, 200) : ''));
  check(!!XZ && !B7(XZ), 'planted B7', 'the STRIKE picture by his job as before: ' + B7say(XZ) + ' (red)');
  check(!!XP && !B1(XP) && !B2(XP) && !!XD && !B6(XD), 'planted', 'the bar never drawn: B1 ' + B1say(XP) + '; B6 ' + (XD && XD.open ? 'the phone ' + JSON.stringify(XD.open.phone) : 'no run') + ' (red)');
  try { fs.rmSync(TMP, { recursive: true, force: true }); } catch (e) {}
  console.log('\nTHE COMPANY\'S ROUNDS ON THE BAR: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
