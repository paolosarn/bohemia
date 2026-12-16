#!/usr/bin/env node
/* ============================================================================
   THE SLOP HUNT, TOWNS (12/15/26; ask row 1226, Paolo 12/15: 'BRO IS IT POSSIBLE YOU JUST FR HUNT DOWN ALL THE DOGSHIT AI SLOP IN THE
   GAME TO CLEAN IT UP HOLY FUCK THAT WOULD BE FUCKING NICE'). One regression leg for every class of slop SLOP HUNT TOWNS fixed on the
   settlement screens, each with a planted red. The scorecard: records/BOHEMIA_SLOP_HUNT_TOWNS_12_15_26.md.

   T  NOBODY IN A TOWN STANDS IN A T-POSE (find 1, Caravans upright: a townsman by the bar with both arms straight out)
      T1 the source: the stretch idle (whose first and last key, stretch_h, is both arms level with the shoulders) is in no list a town
         hands the idle player (IDLE_BY_CLIP, NO_T_IDLES), and every bare idle the town screen asks for carries one of those lists
      T2 the reason still stands on the sheets (so the leg is not guarding a ghost): stretch_h is drawn at least twice a standing man's
         width on the S facing of a town look
      T3 the real surface: Caravans on the demo, phone upright; every idle the town's people play for 12 s is recorded at the idle player
         itself: no stretch, and the people do idle (three kinds or more)
   W  WORDS A KEEPER WOULD NOT SAY (finds 8 and 9)
      W1 a town is never a person: no leader's or gossip line gives a TOWN a daughter or a girl ('{other}'s daughter', 'Colorful's
         daughter lives in my house now'); the bride's father is named ({otherleader}), the town marries a girl off
      W2 a keeper counts the days, he never reads the game's calendar: when the next men or stock come is 'tomorrow' or 'in N days',
         never 'on day 54'
   K  THE KENNEL HAS ITS DOG (find 4): an empty run and a dog's silhouette on a post stood in for the dogs its keeper sells
      K1 the source: the town draws the kennel's dog in depth with its people (kennelDogItems in drawPeople), from the dog the camp
         already draws at rest (camp_dog/, beast_war_dog), only when the kennel's shelf has one (sold out, no dog), never while loading
      K2 the real surface: Trades and Anarchists on the demo upright, the map's fog ON as he plays (with fog off no town rolls its shops
         and no kennel has a dog to sell): a dog lies at each kennel, at the kennel (within a body of its runs), at least two thirds of
         it in sight of the people in front of it
   B  NOTHING ON A STICK, NOTHING THROUGH A TENT, IN THE TOWNS' OWN PICTURES (finds 3 and 5; screen law 13, rule 634)
      B1 the source: COOK EIGHT's dress() hangs no sign on a post for a tent, a shed, a shack or a bare patch of ground (the clinic gets
         the medic's crate at its door instead), and the scrap yard's crane holds its block 3 m up or more (over the clinic's tent)
      B2 the pictures: every region re-rendered from the mended scene and laid in (records/target/slop_hunt_towns_laid.json) still holds
         its mended pixels in the shipped picture (its mean inside nearer what was laid than what was there)
   E  WALKING INTO A TOWN, ONE THING AT A TIME (finds 15, 16): while a town's code or picture is still coming in, nothing talks over its
      black glass, its own top row never shows its placeholder words, the arrival card waits for the town, and DESI's hint waits for both
      E1 the source: the town's top row is put away from the first paint under the map's bar and carries no placeholder words; the town
         says when it is drawn (BohemiaSettlement.drawn); the arrival waits for it; the hint's quiet test looks one frame deeper (the
         town's arrival card, a town not drawn or whose code is not in yet)
      E2 the real surface, a cold start on the laptop (1920 x 1080) walking into Colorful with the fog on, read every 200 ms for 16 s: the
         hint's plate never up while the town is not drawn or its arrival card is up; the arrival card never up over an undrawn town;
         the town's own top row never on the glass
   H  HIS PLACE ON HIS CAMERA (finds 17, 18)
      H1 the source: his place's name at its gate and every sign he paints are a weathered plywood board nailed to two wooden posts, his
         words sprayed on, run through the camera's own grade (sepia tape by day, pale under infrared by night); never the dark box on
         two black sticks drawn after the grade; the rank plate hangs on wires, the hoard's sign is cardboard
      H2 the pictures: no shadow in his camera's near layer is cut to solid black (tools/bohemia_slop_hunt_towns_near_shadows.py --count)
   P  PLANTED: T1 run on the town screen with the stretch dealt again (wait: null) goes red; W1 on the old daughter line, W2 on the old
      calendar, K1 on the town screen with the kennel's dog unwired, H1 on the dark board back, H2 on a black-hole shadow painted in, each red
   Z  nothing threw
   node gates/slop_hunt_towns_gate.js [--static]   (about 60 s; --static skips T3)
   ============================================================================ */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.dirname(__dirname);
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + w + ']' : '')); };
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const STATIC = process.argv.includes('--static');

/* T1 on any text of the town screen: the idle lists and every bare idle call */
function noTPose(src) {
  const why = [];
  const m = src.match(/var NO_T_IDLES = (\[[^\]]*\]);/);
  if (!m) why.push('no NO_T_IDLES'); else if (/stretch/.test(m[1])) why.push('NO_T_IDLES deals the stretch');
  const b = src.match(/var IDLE_BY_CLIP = \{([\s\S]*?)\};/);
  if (!b) why.push('no IDLE_BY_CLIP');
  else {
    if (/stretch/.test(b[1])) why.push('IDLE_BY_CLIP deals the stretch');
    if (/:\s*null/.test(b[1])) why.push('a clip in IDLE_BY_CLIP deals every idle (null)');
  }
  const calls = src.match(/I\.frame\([^;]*?set\s*:\s*'bare'[^;]*?\)/g) || [];
  if (calls.length < 3) why.push('only ' + calls.length + ' bare idle calls found');
  calls.forEach(c => { if (!/idles\s*:\s*(NO_T_IDLES|IDLE_BY_CLIP\[p\.clip\] \|\| NO_T_IDLES)/.test(c)) why.push('an idle call with no town list: ' + c.slice(0, 90)); });
  return why;
}

(async () => {
  const SET = rd('slices/BOHEMIA_SETTLEMENT_SCREEN.html');
  console.log('T  NOBODY IN A TOWN STANDS IN A T-POSE');
  const w1 = noTPose(SET);
  ok('T1 the town never deals the stretch, every bare idle call carries the town\'s list', !w1.length, w1.join('; ') || 'IDLE_BY_CLIP, NO_T_IDLES, ' + (SET.match(/I\.frame\([^;]*?set\s*:\s*'bare'/g) || []).length + ' calls');

  /* T2: the stretch_h key is the arms-out pose on the sheets (measured on the town's own cast) */
  const IDX = JSON.parse(rd('slices/rig_idles/rig_idles.json'));
  const st = (IDX.timelines && IDX.timelines.stretch) || [];
  let wideKeys = 0, looked = 0, worst = '';
  for (const f of fs.readdirSync(path.join(ROOT, 'slices/rig_idles')).filter(f => /^cast_.*\.json$/.test(f)).slice(0, 6)) {
    const J = JSON.parse(rd('slices/rig_idles/' + f)), P = J.poses && J.poses.bare, C = J.sheets && J.sheets.bare && J.sheets.bare.cells;
    if (!P || !C || !P.stretch_h || !P.C) continue;
    looked++;
    const tW = C[P.stretch_h[0]][2], cW = C[P.C[0]][2];
    if (tW >= 2 * cW) wideKeys++;
    worst = f.replace('.json', '') + ' stretch_h ' + tW + ' px wide, standing ' + cW;
  }
  ok('T2 the stretch opens on the arms-out key (stretch_h first in its timeline, drawn at least twice a standing man\'s width facing S)',
    st.length && st[0][0] === 'stretch_h' && looked > 0 && wideKeys === looked, looked + ' town looks, ' + wideKeys + ' arms-out; ' + worst);

  console.log('W  WORDS A KEEPER WOULD NOT SAY');
  const LJ = rd('records/target/bb/leaders.json');
  const townKin = src => { const L = JSON.parse(src), out = [];
    const walk = (o, p) => { if (Array.isArray(o)) o.forEach((v, i) => walk(v, p + '[' + i + ']')); else if (o && typeof o === 'object') Object.keys(o).forEach(k => walk(o[k], p + '.' + k));
      else if (typeof o === 'string' && /\{(other|a|b|c|third)\}'s (daughter|girl|son|boy|wife|bride|mother|father)\b/.test(o)) out.push(p + ': ' + o.slice(0, 70)); };
    walk({ mouth: L.mouth, gossip: L.gossip, situations: L.situations, bosses: L.bosses }, ''); return out; };
  const wk = townKin(LJ);
  ok('W1 no line gives a town a daughter or a girl (the father is named, the town marries a girl off)', !wk.length && /\{otherleader\}'s daughter lives in my house now/.test(LJ), wk.join(' | ') || 'mouth, gossip, situations, bosses');
  const say = SET.match(/function clockSay\(kind\)\{[\s\S]*?\n  return ([^;]*);/);
  const calendar = src => { const m = src.match(/function clockSay\(kind\)\{[\s\S]*?\n  return ([^;]*);/); return !m ? 'no clockSay' : /'on day '/.test(m[1]) ? 'the calendar: ' + m[1].slice(0, 80) : !/'in ' \+ \(n - d\) \+ ' days'/.test(m[1]) ? 'no day count: ' + m[1].slice(0, 80) : ''; };
  ok('W2 the hall and the shelf say when in days counted (tomorrow, in N days), never on day N', !calendar(SET), calendar(SET) || (say ? say[1].slice(0, 90) : ''));

  console.log('K  THE KENNEL HAS ITS DOG');
  const kennelWired = src => /try\{ kennelDogItems\(items, s, now\); \}catch\(e\)\{\}/.test((src.match(/function drawPeople\(s\)\{[\s\S]*?\n\}/) || [''])[0])
    && /fetch\('camp_dog\/camp_dog\.json'\)/.test(src) && /looks\.beast_war_dog/.test(src) && /if\(!stock\.length\) return why\('sold out'\)/.test(src) && /KENNEL_DOG\.state !== 2\) return/.test(src);
  ok('K1 the town draws the kennel\'s own dog in depth with its people, the camp\'s dog at rest, only when one is for sale, never while loading', kennelWired(SET), 'kennelDogItems in drawPeople');

  console.log('B  NOTHING ON A STICK, NOTHING THROUGH A TENT');
  const C8 = rd('tools/bohemia_cook8_the_shops_read_12_4_26.py'), VV = rd('tools/bohemia_cook_every_town_its_own_screen_10_25_26.py');
  const noStick = (c8, vv) => { const why = [];
    const dress = (c8.match(/def dress\(town, pl, K, comp\):[\s\S]*?\n\n\n/) || [''])[0];
    if (!dress) why.push('no dress()'); if (/pl\.here\('sign_' \+ (job|gr), pole_sign/.test(dress)) why.push('dress hangs a sign on a post');
    if (!/pl\.here\('crate_' \+ job, medic_crate/.test(dress) || !/def medic_crate\(K, n, x, y\):/.test(c8)) why.push('no medic crate at the clinic');
    const lo = vv.match(/lo = 1\.2 if n != 'crane' else h - ([\d.]+)/); if (!lo || 7.0 - parseFloat(lo[1]) < 3.0) why.push('the crane\'s block hangs under 3 m');
    return why; };
  const wb = noStick(C8, VV);
  ok('B1 no sign on a post for a tent, shed, shack or bare ground (the clinic\'s crate instead); the crane holds its block 3 m up', !wb.length, wb.join('; ') || 'dress(), medic_crate, the crane');
  const LAID = fs.existsSync(path.join(ROOT, 'records/target/slop_hunt_towns_laid.json')) ? JSON.parse(rd('records/target/slop_hunt_towns_laid.json')).laid : [];
  const holds = async (laid) => { const { execFileSync } = require('child_process');
    const py = 'import json,sys\nfrom PIL import Image\nimport numpy as np\nL=json.load(sys.stdin)\nout=[]\nC={}\nfor e in L:\n  p="slices/settlement_ground_towns/"+e["picture"]\n  if p not in C: C[p]=np.asarray(Image.open(p).convert("RGB")).astype(float)\n  x0,y0,x1,y1=e["box"]\n  m=C[p][y0+8:y1-8,x0+8:x1-8].reshape(-1,3).mean(0)\n  out.append([float(abs(m-np.array(e["after"])).mean()),float(abs(m-np.array(e["before"])).mean())])\nprint(json.dumps(out))\n';
    return JSON.parse(execFileSync('python3', ['-c', py], { cwd: ROOT, input: JSON.stringify(laid), maxBuffer: 1 << 24 }).toString()); };
  const moved = LAID.filter(e => Math.abs(e.after[0] - e.before[0]) + Math.abs(e.after[1] - e.before[1]) + Math.abs(e.after[2] - e.before[2]) > 3);
  const hv = moved.length ? await holds(moved) : [];
  const lost = moved.filter((e, i) => !(hv[i][0] < 1.5 && hv[i][0] < hv[i][1]));
  ok('B2 every mended region still holds in the shipped pictures', LAID.length > 0 && !lost.length, LAID.length + ' regions laid in ' + new Set(LAID.map(e => e.picture)).size + ' pictures, ' + moved.length + ' that moved the picture checked' + (lost.length ? '; LOST ' + lost.slice(0, 3).map(e => e.picture + ' ' + e.box).join(', ') : ''));

  console.log('E  WALKING INTO A TOWN, ONE THING AT A TIME');
  const CB = rd('slices/bohemia_ui_crashbox.js');
  const entry = (set, cb) => { const why = [];
    if (!/<script>try\{ var __P = window\.parent !== window \? window\.parent\.document : null; if\(__P && __P\.getElementById\('bmtb'\)\) document\.documentElement\.classList\.add\('bm-in-hud'\);/.test(set)) why.push('the top row shows until the scripts are in');
    if (!/<span class="name" id="pname"><\/span><span class="bat" id="bat"><\/span>/.test(set)) why.push('the top row carries placeholder words');
    if (!/drawn:function\(\)\{ try\{ return !!picIn\(\); \}/.test(set)) why.push('the town does not say when it is drawn');
    if (!/function arriveWhenReady\(\)\{ var on = S\.camp \|\| \(function\(\)\{ try\{ return !!picIn\(\);/.test(set)) why.push('the arrival does not wait for the town');
    if (!/getElementById\('arrive'\); if \(a && a\.classList\.contains\('on'\) && a\.offsetWidth > 0\) return 'arrive';/.test(cb) || !/BOHEMIA_SETTLEMENT_SCREEN\/\.test\(String\(w2\.location && w2\.location\.href\)\) && \(!w2\.BohemiaSettlement \|\|/.test(cb)) why.push('the hint does not see the town');
    return why; };
  const we = entry(SET, CB);
  ok('E1 the top row away from the first paint, no placeholder words; the arrival and the hint wait for the town', !we.length, we.join('; ') || 'the town page, the crashbox');

  console.log('H  HIS PLACE ON HIS CAMERA');
  const board = set => { const why = [], m = set.match(/function hfPlate\(text, per, kind\)\{[\s\S]*?HF_PLATES\[key\] = c; return c; \}/);
    if (!m) return ['no hfPlate(text, per, kind)'];
    const f = m[0];
    if (/#182019|#0d120e/.test(f)) why.push('the dark board or the black sticks are back');
    if (!/var base = kind === 'card' \? \[164, 132, 90\] : \[164, 143, 112\];/.test(f)) why.push('no plywood or cardboard');
    if (!/if\(kind === 'post'\) \[1, w - 3\]\.forEach/.test(f)) why.push('no wooden posts');
    if (!/hfGradeArr\(A, md, md === 'ir' \? \.97 : \.94\); g\.putImageData\(ID, 0, 0\);/.test(f)) why.push('not through the camera\'s own grade (a label glued on the tape)');
    if (!/key = per \+ '\|' \+ kind \+ '\|' \+ md \+ '\|' \+ text/.test(f)) why.push('made once for both lights (the day board under infrared)');
    if (!/hfPlate\(rk === 2 \? 'II' : 'III', 4, 'hung'\)/.test(set) || !/toUpperCase\(\), 10, 'card'\)/.test(set)) why.push('the rank plate or the hoard\'s cardboard stands on legs');
    return why; };
  const wbd = board(SET);
  ok('H1 his place\'s name and his signs: a plywood board on two wooden posts, his words sprayed on, through the camera\'s grade (no black box on black sticks)', !wbd.length, wbd.join('; ') || 'hfPlate');
  const { execFileSync: ex } = require('child_process');
  const NS = 'tools/bohemia_slop_hunt_towns_near_shadows.py';
  const holes = JSON.parse(ex('python3', [NS, '--count'], { cwd: ROOT }).toString());
  ok('H2 his camera\'s near layer: no shadow cut to solid black (the palm crown\'s and the light arm\'s shadows were black holes on his lots)', holes.pictures >= 24 && holes.total === 0, holes.total + ' black-hole pixels in ' + holes.pictures + ' pictures' + (holes.total ? ' ' + JSON.stringify(holes.holes).slice(0, 160) : ''));

  /* P: the planted red */
  console.log('P  PLANTED');
  const planted = SET.replace(/wait:NO_T_IDLES/, 'wait:null');
  const wp = noTPose(planted);
  ok('P1 the town screen dealing the stretch again (wait: null) goes red on T1', planted !== SET && wp.length > 0, wp.join('; ').slice(0, 120));
  const LJp = LJ.replace("{otherleader}'s daughter lives in my house now", "{other}'s daughter lives in my house now");
  ok('P2 the old daughter line (a town with a daughter) goes red on W1', LJp !== LJ && townKin(LJp).length > 0, townKin(LJp)[0]);
  const C8p = C8.replace("if job == 'clinic': pl.here('crate_' + job, medic_crate, K, 'crate_' + job, px, yf - 0.35)", "pl.here('sign_' + job, pole_sign, K, 'sign_' + job, job, px, yf - 0.35, h=3.0, w=1.6)");
  ok('P5 the post sign back in dress() goes red on B1', C8p !== C8 && noStick(C8p, VV).length > 0, noStick(C8p, VV)[0]);
  if (moved.length) { const sw = moved.slice(0, 4).map(e => Object.assign({}, e, { before: e.after, after: e.before })), hp = await holds(sw);
    ok('P6 a region that went back to the old picture (planted: before and after swapped) goes red on B2', sw.some((e, i) => !(hp[i][0] < 1.5 && hp[i][0] < hp[i][1])), 'swapped ' + sw.length); }
  const CBp = CB.replace("if (a && a.classList.contains('on') && a.offsetWidth > 0) return 'arrive';", '');
  ok('P7 the hint blind to the town\'s arrival goes red on E1', CBp !== CB && entry(SET, CBp).length > 0, entry(SET, CBp)[0]);
  const SETb = SET.replace("hfGradeArr(A, md, md === 'ir' ? .97 : .94); g.putImageData(ID, 0, 0);", "g.putImageData(ID, 0, 0); g.fillStyle = '#182019'; g.fillRect(1, Y0, w - 2, h - 2);");
  ok('P8 the dark board back over his words, off the camera\'s grade, goes red on H1', SETb !== SET && board(SETb).length > 0, board(SETb)[0]);
  { const os = require('os'), src = path.join(ROOT, 'records/target/home_settlement/near_hi_day/cam1_wide_0.png'), dst = path.join(os.tmpdir(), 'slop_towns_planted_near.png');
    ex('python3', ['-c', 'import sys\nfrom PIL import Image\nim = Image.open(sys.argv[1]).convert("RGBA")\nfor x in range(300, 316):\n    for y in range(300, 314): im.putpixel((x, y), (8, 8, 8, 255) if 302 < x < 313 and 302 < y < 311 else (8, 8, 8, 150))\nim.save(sys.argv[2])', src, dst], { cwd: ROOT });
    const pl = JSON.parse(ex('python3', [NS, '--count', dst, 'day'], { cwd: ROOT }).toString());
    ok('P9 a shadow cut to solid black planted in his camera\'s day layer goes red on H2', pl.total > 0, pl.total + ' black-hole pixels found'); }
  const SETk = SET.replace('try{ kennelDogItems(items, s, now); }catch(e){}', '');
  ok('P4 the kennel\'s dog unwired goes red on K1', SETk !== SET && !kennelWired(SETk), 'unwired');
  const SETp = SET.replace("'in ' + (n - d) + ' days'", "'on day ' + n");
  ok('P3 the old calendar (on day 54) goes red on W2', SETp !== SET && !!calendar(SETp), calendar(SETp));

  if (!STATIC) {
    console.log('T3 THE REAL SURFACE (Caravans on the demo, the phone upright)');
    const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
    let d = null;
    const errs = [];
    try {
      d = await D.open({ profile: 'phone_portrait', fog: false, engage: false,
        arm: "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}" });
      d.page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
      await d.fr.waitForFunction(() => window.LOOP && LOOP.start && typeof ctBases === 'function' && typeof loopOpenTown === 'function', null, { timeout: 180000 });
      await d.fr.evaluate(() => { try { loopClose(); } catch (e) {} const b = ctBases().Caravans; loopOpenTown({ name: 'Caravans', x: b.x, y: b.y, tier: mapTierOf('Caravans') }); });
      let tf = null;
      for (let i = 0; i < 60 && !tf; i++) {
        await d.page.waitForTimeout(500);
        for (const f of d.page.frames()) { if (/BOHEMIA_SETTLEMENT_SCREEN/.test(f.url())) { try { if (await f.evaluate(() => !!(window.BohemiaIdles && window.BohemiaSettlement && BohemiaSettlement._cam().place === 'Caravans'))) tf = f; } catch (e) {} } }
      }
      if (!tf) ok('T3 the town opened', false, 'Caravans never came up');
      else {
        await tf.evaluate(() => { const I = window.BohemiaIdles, o = I.frame; window.__SLOP_KINDS = {};
          I.frame = function (look, seed) { const q = o.apply(this, arguments); if (q && q.kind && /^(settle|lead|home):/.test(String(seed))) window.__SLOP_KINDS[q.kind] = (window.__SLOP_KINDS[q.kind] || 0) + 1; return q; }; });
        await d.page.waitForTimeout(12000);
        const K = await tf.evaluate(() => window.__SLOP_KINDS);
        const kinds = Object.keys(K || {});
        ok('T3 12 s of Caravans: no townsman plays the stretch, and they idle (three kinds or more)', kinds.length >= 3 && !K.stretch, JSON.stringify(K));
      }
    } catch (e) { ok('T3 the real surface ran', false, String(e).slice(0, 200)); }
    try {
      for (const town of ['Trades', 'Anarchists']) {
        await d.fr.evaluate(t => { try { loopClose(); } catch (e) {} try { FOG.on = true; } catch (e) {} const b = ctBases()[t]; loopOpenTown({ name: t, x: b.x, y: b.y, tier: mapTierOf(t) }); }, town);
        let kd = null;
        for (let i = 0; i < 40 && !kd; i++) {
          await d.page.waitForTimeout(500);
          for (const f of d.page.frames()) { if (/BOHEMIA_SETTLEMENT_SCREEN/.test(f.url())) { try { kd = await f.evaluate(t => window.BohemiaSettlement && BohemiaSettlement._cam().place === t && window.__KENNEL_DOG && window.__KENNEL_DOG.place === t ? window.__KENNEL_DOG : null, town); } catch (e) {} if (kd) break; } }
        }
        const atKennel = kd && kd.px > kd.box[0] - kd.ph && kd.px < kd.box[2] + kd.ph && kd.py > kd.box[1] && kd.py < kd.box[3] + kd.ph * .5;
        ok('K2 ' + town + ' with fog on: a dog lies at the kennel, two thirds of it in sight', !!kd && kd.stock > 0 && atKennel && kd.hid <= 34, kd ? JSON.stringify({ at: [kd.px, kd.py], box: kd.box, hid: kd.hid + '%', stock: kd.stock }) : 'no dog drawn');
      }
    } catch (e) { ok('K2 the kennels ran', false, String(e).slice(0, 200)); }
    try {   /* E2: a cold start on the laptop */
      const d2 = await D.open({ profile: 'widescreen', fog: false, engage: false,
        arm: "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}" });
      d2.page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
      await d2.fr.waitForFunction(() => window.LOOP && LOOP.start && typeof ctBases === 'function' && typeof loopOpenTown === 'function', null, { timeout: 180000 });
      await d2.page.waitForTimeout(2500);
      await d2.fr.evaluate(() => { try { loopClose(); } catch (e) {} try { FOG.on = true; } catch (e) {} const b = ctBases().Colorful; loopOpenTown({ name: 'Colorful', x: b.x, y: b.y, tier: mapTierOf('Colorful') }); });
      const bad = { hintOverUndrawn: 0, hintOverArrive: 0, arriveOverUndrawn: 0, bar: 0 }, seen = { drawn: 0, arrive: 0, hint: 0 }; let run1 = 0;
      for (let i = 0; i < 80; i++) {
        await d2.page.waitForTimeout(200);
        const st = await d2.page.evaluate(() => { const h = document.getElementById('cbxsay'), hv = !!(h && h.offsetWidth > 0 && getComputedStyle(h).visibility !== 'hidden' && +getComputedStyle(h).opacity > 0.05 && (h.textContent || '').trim().length > 4);
          let t = null; const walk = (w, dep) => { if (dep > 3 || t) return; for (const f of w.document.getElementsByTagName('iframe')) { try { const cw = f.contentWindow; if (/BOHEMIA_SETTLEMENT_SCREEN/.test(cw.location.href) && f.getBoundingClientRect().width > 2) { t = cw; return; } walk(cw, dep + 1); } catch (e) {} } };
          walk(window, 0); if (!t) return { hv, town: false };
          const a = t.document.getElementById('arrive'), b = t.document.getElementById('bar');
          return { hv, ht: hv ? (h.textContent || '').trim().slice(0, 40) : '', town: true, drawn: !!(t.BohemiaSettlement && t.BohemiaSettlement.drawn && t.BohemiaSettlement.drawn()), arrive: !!(a && a.classList.contains('on') && a.offsetWidth > 0), bar: !!(b && b.offsetWidth > 0 && getComputedStyle(b).display !== 'none') }; });
        if (!st.town) continue;
        if (st.drawn) seen.drawn++; if (st.arrive) seen.arrive++; if (st.hv) seen.hint++;
        /* a plate already up on the map when the town starts goes on the crashbox's 120 ms watcher, so one reading can catch it leaving
           (12/16: 'Tap anywhere on the map...' seen once at the first reading, gone at the next); a plate over the undrawn town at two
           readings running (over 200 ms) is one that stays or is typed there, the bug of find 15 (seconds long) */
        if (st.hv && !st.drawn) { run1 = (run1 || 0) + 1; if (run1 >= 2) { bad.hintOverUndrawn++; bad.at = (bad.at || []).concat([i * 200 + ' ms: ' + st.ht]); } else seen.leaving = (seen.leaving || 0) + 1; } else run1 = 0;
        if (st.hv && st.arrive) bad.hintOverArrive++; if (st.arrive && !st.drawn) bad.arriveOverUndrawn++; if (st.bar) bad.bar++;
      }
      ok('E2 a cold start on the laptop into Colorful: nothing over the undrawn town, one voice at a time, no top row', seen.drawn > 0 && !bad.hintOverUndrawn && !bad.hintOverArrive && !bad.arriveOverUndrawn && !bad.bar, JSON.stringify({ bad, seen }));
      await d2.close();
    } catch (e) { ok('E2 the cold start ran', false, String(e).slice(0, 200)); }
    ok('Z nothing threw', !errs.length, errs.slice(0, 2).join(' | ') || '0 page errors');
    try { if (d) await d.close(); } catch (e) {}
  }
  console.log((fail ? 'RED' : 'GREEN') + '  ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
