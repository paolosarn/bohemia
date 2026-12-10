#!/usr/bin/env node
/* THE FIGHT CAMERA HOLDS STILL, AND HE SEES EVERY ENEMY THE WHOLE FIGHT (FIGHT SCREEN 11, 12/10/26; VAMILY rule 588, Paolo 12/7:
   'during combat the camera be moving way too much, bro... I'm not even a big fan of the sight shit, bro. I feel like you can see
   everything at all times... Fuck it, bro, you just can see them'; records/BOHEMIA_FIGHT_SCREEN_ELEVEN_THE_STILL_CAMERA_AND_NO_SIGHT_12_10_26.md).

   THE REAL FIGHT PAGE through tools/bohemia_fight_screen_the_still_camera.js, his phone upright (the phone up in its corner, a
   finger) and the cheap laptop (a mouse), seed 5, the suburb, AUTO from the bell to the end, every frame read through the page's
   own draw:
   C1 THE OPEN: the first frame after the board comes up holds every man of both sides on the glass.
   C2 IT HOLDS: the camera starts a glide only when a man on the field (or a walk still to play) would stand off the glass, every
      such glide goes OUT (never closer), and there are at most four in the fight (main before: 28 on the laptop, 100 on the phone).
   C3 SLOWLY: every glide after the open is ours.the_still_camera.glide_out_beats of the song (two beats), never a half-beat swing.
   C4 NEVER A SNAP: the camera never moves between two frames without a glide or his touch.
   C5 HIS TOUCH: his drag (the phone, a real touch through the browser) or his wheel (the laptop) at the second round moves it, and
      through his next man's turn and every turn after for three rounds it does not move a point, and it is still his.
   S1 NO SIGHT: on no frame of the AUTO fight is a man of theirs on the field not drawn, and no tile wears the dark; at night with
      his men on one edge and theirs on the other (19 tiles off, behind the houses) every man of theirs is seen and drawn.
   S2 THE FAR STOP: his pinch's farthest shows the whole board on the laptop (every tile on the glass); on the upright phone it is
      said, never claimed (the map's no-black ring holds the far stop on a tall glass).
   S3 THE RULES, headless (tools/bohemia_fight_headless.js): sideSees says yes for every man of the other side, any distance, at
      night, behind houses, for both sides; the water cutter lurking is SEEN (drawn) and still lies in wait until a man comes within
      two; nothing in the fight's code reads vision() but the dormant function itself.
   S4 THE WORDS: a roof's line says nothing of sight; an eye wound's card shows no SIGHT chip and no 'sight' word, and keeps its
      other loss.
   PLANTED: STILL_PLANT (the old auto-frame, window.__CAM_FOLLOWS) turns C2 red; SIGHT_PLANT (a crew that sees four tiles) turns S1
   red. node gates/the_fight_camera_holds_still_gate.js   (about 4 min) */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const ROOT = path.dirname(__dirname);
let pass = 0, fail = 0;
const leg = (ok, m, x) => { ok ? pass++ : fail++; console.log((ok ? '  ok   ' : '  FAIL ') + m + (x !== undefined ? '  [' + x + ']' : '')); };
const OUT = fs.mkdtempSync(path.join(os.tmpdir(), 'still-gate-'));
const run = (way, dir, env) => new Promise((res) => {
  const c = spawn(process.execPath, [path.join(ROOT, 'tools/bohemia_fight_screen_the_still_camera.js'), way, dir], { cwd: ROOT, env: Object.assign({}, process.env, env || {}), stdio: ['ignore', 'pipe', 'pipe'] });
  let out = ''; c.stdout.on('data', d => out += d); c.stderr.on('data', d => out += d);
  const t = setTimeout(() => c.kill('SIGKILL'), 420000);
  c.on('close', code => { clearTimeout(t); let j = null; try { j = JSON.parse(fs.readFileSync(path.join(dir, 'still.json'), 'utf8')); } catch (_e) {} res({ code, out, j }); });
});
const OURS = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/ours.json'), 'utf8')), K = OURS.the_still_camera.value;

(async () => {
  console.log('=== THE FIGHT CAMERA HOLDS STILL (rule 588) ===');
  /* ---- S3 and S4 first: the rules and the words, no browser ---- */
  {
    const { engine } = require(path.join(ROOT, 'tools/bohemia_fight_headless.js')), ctx = engine(), F = ctx.FIGHT, T = F._t;
    ctx.setSeed(5); F.setup({ seed: 5, auto: true, kind: 'suburb' }); const S = F.S;
    const mine = S.units.filter(v => v.side === 'you' && F.onField(v)), them = S.units.filter(v => v.side !== 'you' && F.onField(v));
    const free = (x, y) => T.passable(x, y) && !S.units.some(o => F.onField(o) && o.x === x && o.y === y);
    let k = 0; for (let x = 0; x < S.w && k < mine.length; x++) for (let y = 0; y < S.h && k < mine.length; y++) if (free(x, y)) { mine[k].x = x; mine[k].y = y; k++; }
    k = 0; for (let x = S.w - 1; x >= 0 && k < them.length; x--) for (let y = S.h - 1; y >= 0 && k < them.length; y--) if (free(x, y)) { them[k].x = x; them[k].y = y; them[k].lurking = false; k++; }
    S.night = true; S.lit = null;
    const theySeen = them.filter(t => F.sideSees('you', t)).length, weSeen = mine.filter(t => F.sideSees('them', t)).length, shown = them.filter(t => F.shown(t)).length;
    const blocked = them.filter(t => !mine.some(m => T.sees ? T.sees(m, t) : true)).length;
    leg(theySeen === them.length && weSeen === mine.length && shown === them.length,
      'S3 sideSees yes for every man of the other side at night, his on the west edge, theirs on the east, both sides; every man of theirs drawn',
      'theirs seen ' + theySeen + '/' + them.length + ' (' + blocked + ' behind houses from every man of his), his seen by them ' + weSeen + '/' + mine.length + ', drawn ' + shown);
    /* the water cutter: drawn while he lurks, and still lies in wait until a man is within two */
    let cut = null;
    try {
      ctx.setSeed(9); F.setup({ seed: 9, party: [{ kind: 'water_cutter', count: 1 }] }); const S2 = F.S, u = S2.units.filter(x => x.kind === 'water_cutter')[0], me = S2.units.filter(x => x.side === 'you')[0];
      S2.units.forEach(v => { if (v !== u && v !== me) v.fled = true; });
      const put = (v, x, y) => { v.x = x; v.y = y; };
      put(u, 5, 5); put(me, 5, 9); u.lurking = true; const far = F.sideSees('you', u), drawnFar = F.shown(u), waitsFar = u.lurking;
      put(me, 5, 7); F.sideSees('you', u); const waitsNear = u.lurking;
      cut = { far, drawnFar, waitsFar, waitsNear };
    } catch (e) { cut = { err: String(e.message).slice(0, 120) }; }
    leg(!!cut && cut.far && cut.drawnFar && cut.waitsFar && !cut.waitsNear, 'S3 THE WATER CUTTER lurking four tiles off is seen and drawn, and still lies in wait until a man is within two', JSON.stringify(cut));
    const src = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_FIGHT.html'), 'utf8');
    const reads = (src.match(/[^.\w]vision\(/g) || []).length;   /* 'function vision(' is one; any other bare call reads it */
    leg(reads === 1 && !/drawFog\(now\)/.test(src) && !/function fogSeen/.test(src), 'S3 nothing in the fight reads vision() (the dormant function alone); the dark is not drawn', 'vision( ' + reads + ', drawFog ' + /drawFog\(now\)/.test(src));
    const hs = ((src.match(/const HEIGHT_SAYS = \{[^\n]*/) || [''])[0]).replace(/\/\*[\s\S]*?\*\//g, '');   /* the words, not the comments */
    leg(!!hs && !/sees|sight/i.test(hs), 'S4 a roof\'s line says nothing of sight', hs.slice(0, 120));
  }
  /* ---- the browser: both sizes at once ---- */
  const [L, P] = await Promise.all([run('laptop', path.join(OUT, 'laptop')), run('phone', path.join(OUT, 'phone'))]);
  for (const [name, r] of [['laptop', L], ['phone upright', P]]) {
    const j = r.j;
    if (!j || !j.auto || !j.touch || !j.night) { leg(false, name + ': the tool ran', 'exit ' + r.code + ': ' + r.out.split('\n').slice(-4).join(' | ')); continue; }
    const A = j.auto, after = A.glides.filter(g => !g.bell);
    leg(A.open && A.open.framed, 'C1 [' + name + '] the open holds every man of both sides on the glass', JSON.stringify(A.open));
    const why = after.filter(g => !g.off), inn = after.filter(g => g.zoomIn);
    leg(A.frames > 200 && why.length === 0 && inn.length === 0 && after.length <= 4,
      'C2 [' + name + '] it holds: a glide only when a man would stand off the glass, out only, at most four in the fight',
      after.length + ' glides in ' + A.rounds + ' rounds (' + why.length + ' with nobody off, ' + inn.length + ' closer): ' + after.map(g => 'r' + g.round + ' ' + g.fz + '->' + g.tz + ' ' + g.by).join(', '));
    leg(after.every(g => Math.abs(g.beats - K.glide_out_beats) < 0.05), 'C3 [' + name + '] every glide is ' + K.glide_out_beats + ' beats of the song', after.map(g => g.beats).join(', ') || 'none');
    leg(A.snaps === 0, 'C4 [' + name + '] never a snap', A.snaps + ' ' + (A.snapWhy || []).join('; '));
    const t = j.touch;
    leg(t.took && t.until >= t.at + 2 && t.movedAfter === 0 && t.stillHis, 'C5 [' + name + '] his ' + (name === 'laptop' ? 'wheel' : 'drag') + ' at round ' + t.at + ' moves it, and to round ' + t.until + ' it never moves again and is still his',
      'moved after on ' + t.movedAfter + ' of ' + t.frames + ' frames ' + (t.why || []).join('; '));
    const N = j.night;
    leg(A.hiddenFrames === 0 && A.fogMost === 0 && A.lostMost === 0 && N.night && N.sees === N.them && N.shown === N.them,
      'S1 [' + name + '] no man of theirs hidden on any frame, no dark tile, no last-seen ring; at night ' + N.mostTilesAway + ' tiles off every one seen and drawn',
      'hidden frames ' + A.hiddenFrames + ', dark ' + A.fogMost + ', rings ' + A.lostMost + ', night seen ' + N.sees + '/' + N.them + ' drawn ' + N.shown);
    if (name === 'laptop') leg(N.tilesOnGlass === N.tiles && N.themDrawnOnGlass === N.them, 'S2 [laptop] his farthest pinch shows the whole board and every man of theirs on it', N.tilesOnGlass + '/' + N.tiles + ' tiles, ' + N.themDrawnOnGlass + '/' + N.them + ' of theirs');
    else console.log('  said  S2 [' + name + '] his farthest pinch shows ' + N.tilesOnGlass + ' of ' + N.tiles + ' tiles (the no-black ring holds the far stop on a tall glass); he pans for the rest');
    leg(!(A.errs || []).length && !(t.errs || []).length && !(N.errs || []).length, 'P [' + name + '] no page error', [].concat(A.errs || [], t.errs || [], N.errs || []).join(' | '));
  }
  /* ---- S4 the injury card, in a page ---- */
  {
    const { open } = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
    const d = await open({ file: 'BOHEMIA_FIGHT.html', bare: true, profile: 'laptop', arm: 'window.FIGHT_OPTS={seed:5,kind:"suburb",auto:true,teach:false,odds:false};' });
    try {
      await d.page.addScriptTag({ path: path.join(ROOT, 'slices/bohemia_injury_card.js') });
      const c = await d.page.evaluate(() => { const inj = { wound: { mark: 'missing_eye', left: 5, of: 6 }, fresh: { name: 'Grazed Eye Socket' }, penalties: [{ stat: 'vision', value: -2, unit: '', from: 'fresh' }, { stat: 'ranged_skill', value: -10, unit: '%', from: 'fresh' }] };
        const el = BohemiaInjuryCard.build(document, inj, {}); document.body.appendChild(el); const t = el.textContent, chips = el.querySelectorAll('.injk').length, ln = BohemiaInjuryCard.line(inj); el.remove();
        return { text: t, chips, line: ln, stats: Array.from(el.querySelectorAll('.injk')).map(k => k.dataset.stat) }; });
      leg(!/SIGHT/i.test(c.text) && !/sight/i.test(c.line) && c.chips === 1 && c.stats[0] === 'ranged_skill', 'S4 an eye wound\'s card: no SIGHT chip, no sight in its line, its ranged loss kept', JSON.stringify(c));
    } finally { await d.close(); }
  }
  /* ---- the plants: the old camera, a crew that sees four tiles ---- */
  {
    const [pc, ps] = await Promise.all([run('laptop', path.join(OUT, 'plant_cam'), { STILL_PLANT: '1', STILL_ONLY: 'auto' }), run('laptop', path.join(OUT, 'plant_sight'), { SIGHT_PLANT: '1', STILL_ONLY: 'night' })]);
    const a = pc.j && pc.j.auto, n = ps.j && ps.j.night;
    const c2 = !!a && a.glides.filter(g => !g.bell).length <= 4 && a.glides.filter(g => !g.bell && (!g.off || g.zoomIn)).length === 0;
    leg(!!a && !c2, 'PLANTED the old auto-frame: C2 sees it', a ? a.glides.length + ' glides, ' + a.glides.filter(g => g.zoomIn).length + ' closer' : 'no run: ' + pc.out.split('\n').slice(-3).join(' | '));
    leg(!!n && n.shown < n.them, 'PLANTED a crew that sees four tiles: S1 sees it', n ? 'drawn ' + n.shown + '/' + n.them : 'no run: ' + ps.out.split('\n').slice(-3).join(' | '));
  }
  console.log('=== THE FIGHT CAMERA HOLDS STILL GATE: ' + pass + ' passed, ' + fail + ' failed ===   (pictures in ' + OUT + ')');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e && e.stack || e); process.exit(2); });
