/* THE TOWN FILLS THE WIDE GLASS (WIDE TWO 12/15/26; ask row 1220, a bug of standing screen law 17; record
   records/BOHEMIA_WIDE_TWO_THE_TOWN_FILLS_THE_LAPTOP_12_15_26.md). Paolo 12/15 on his laptop, about 1910 x 800, the Mob's town with THE PIT:
   'why is the left side of the screen so empty and my phone is on the right side hello???'.
   MEASURED from his screen: the picture's left edge on the glass's left edge (ox 0 at s 0.73), the town's own middle 365 px right of the
   middle of the room the phone leaves, the left third its plain opened ground (RUN FIVE's 600 px each side, 11/6), the post's crowd against
   the phone. From his late save the fit itself was right (ox -383, 0 px off); the camera was not on it (a held centre outlived what it was
   made for). And even on the fit, the room's two edges were that plain ground: 7 to 14 percent of the room, runs up to 136 px.
   From his late save (day 52, 44,000 batteries, ten killers), never a fresh game, every town the map has, at the wide glasses where the
   town's own frame fits the room the phone leaves (his 1910 x 850, the town 1910 x 800 under the top bar; a 2560 x 1080 ultrawide; a cheap
   laptop's browser at 1366 x 657):
     W1 THE TOWN IN THE MIDDLE OF THE ROOM: the town's own middle within 32 px of the middle of the room the phone leaves
     W2 THE MIDDLE HOLDS: a centre held from somewhere else (as the burnt-house look; a centre from another picture), then the town lays
        itself out again (a resize): the camera is back on the fit, within 32 px
     W3 NO BARE GROUND IN THE ROOM: at most 4 percent of the room's width is plain ground top to bottom (no thing a metre across or more,
        nobody standing), and no such strip wider than 48 px
     W4 NOTHING THAT MATTERS UNDER THE PHONE: no keeper, crowd, post man or crew man and no door under the phone or its 14 px gap
     W5 THE PHONE KEEPS ITS PLACE AND SIZE: in its corner at WIDE ONE's computer size (60 percent of the glass's height, at most 13 percent
        of its width, 1.25 to 2); upright 1 and on its side 0.9 (a phone never grows)
     W6 ITS PEOPLE: on his glass, a walker's round reaches into the room's strips past the town's old frame in at least two thirds of
        the towns that have a strip (a strip the new things pack full leaves no lane: 9 of 13 measured)
   And at the full 16:9 screens (1920 x 1080, 1366 x 768), where the town's 2060 px frame at the height the picture must cover is WIDER
   than the room: W2 (back on its own fit), W3 and W5 hold; the door the fit leaves under the phone there (MEASURED: the armourer, four
   towns at 1920 x 1080) is printed as OPEN, ask row 1276: it needs taller wide pictures (records/BOHEMIA_WIDE_TWO_...md section 6).
     X  nothing threw
   PLANTED (WIDE_TWO_PLANT=1): window.__WIDE_TWO_OFF (the held centre stays: W2 and W4 red) and the walk blocks as they were before the town
   went on (only what stands inside the town's old frame: W3 red).
   node gates/the_town_fills_the_wide_glass_gate.js [--quick] [--glass=his,ultra,browser,laptop,cheap,up,side]   (about 60 minutes;
   --quick: his glass, five towns) */
'use strict';
const path = require('path'), os = require('os'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const W2 = require(path.join(ROOT, 'tools/bohemia_wide_two_towns.js'));
const PLANT = process.env.WIDE_TWO_PLANT === '1', QUICK = process.argv.includes('--quick');
let pass = 0, fail = 0;
const ok = (n, c, x) => { c ? pass++ : fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (x !== undefined ? '  [' + String(x).slice(0, 900) + ']' : '')); };
const OUT = fs.mkdtempSync(path.join(os.tmpdir(), 'wide_two_'));
(async () => {
  const towns = QUICK ? ['Mob', 'Church', 'Homeless', 'Caravans', 'Network'] : W2.TOWNS;
  const GL = (process.argv.find(a => /^--glass=/.test(a)) || '').slice(8).split(',').filter(Boolean);   /* --glass=ultra,browser: those glasses only (a re-check) */
  const glasses = GL.length ? GL.filter(g => g !== 'up' && g !== 'side') : QUICK ? ['his'] : ['his', 'ultra', 'browser', 'laptop', 'cheap'];
  const PHONES = GL.length ? GL.filter(g => g === 'up' || g === 'side') : ['up', 'side'];
  const SIXTEEN = { laptop: 1, cheap: 1 };   /* the full 16:9 screens: the town's frame wider than the room (section 6, ask row 1276) */
  const errs = [];
  let reachN = 0, reachOf = 0;
  for (const g of glasses) {
    /* five towns a boot: a boot that walks all fourteen keeps every town's pictures in one browser and can run out of memory */
    const R = { towns: {}, errs: [], phone: null, size: null };
    for (let i = 0; i < towns.length; i += 5) {
      const Ri = await W2.walk(OUT, g, towns.slice(i, i + 5), { plant: PLANT, noShots: true });
      Object.assign(R.towns, Ri.towns); R.errs.push(...(Ri.errs || [])); R.phone = R.phone || Ri.phone; R.size = R.size || Ri.size;
      if (Ri.error) R.errs.push('walk: ' + Ri.error);
    }
    if (PLANT && g === 'his') {   /* the bare plant runs on his glass, on its own boot (the walk file is read once a boot) */
      const B = await W2.walk(OUT, g, towns.slice(0, 5), { bare: true, noShots: true });
      const bad = Object.entries(B.towns).filter(([, m]) => !m.error && (m.bare > 0.04 || m.bareRun > 48)).map(([t, m]) => t + ' ' + m.bare + '/' + m.bareRun);
      ok('W3 (planted) the old walk blocks read bare', !bad.length, bad.join('; ') || 'none bare');
    }
    errs.push(...(R.errs || []));
    const T = Object.entries(R.towns).filter(([, m]) => !m.error);
    const gone = Object.entries(R.towns).filter(([, m]) => m.error).map(([t, m]) => t + ': ' + m.error);
    if (gone.length) console.log('  (not on this map: ' + gone.join('; ') + ')');
    if (!SIXTEEN[g]) ok('W1 THE TOWN IN THE MIDDLE OF THE ROOM ' + g + ' (' + R.size + ')', T.length >= 5 && T.every(([, m]) => Math.abs(m.off) <= 32), T.map(([t, m]) => t + ' ' + m.off).join(', '));
    if (!SIXTEEN[g]) ok('W2 THE MIDDLE HOLDS ' + g, T.length >= 5 && T.every(([, m]) => m.afterHeld && Math.abs(m.afterHeld.off) <= 32), T.map(([t, m]) => t + ' ' + (m.afterHeld ? m.afterHeld.off : '?')).join(', '));
    else ok('W2 THE CAMERA HOLDS ITS FIT ' + g + ' (' + R.size + ', the town wider than the room)', T.length >= 5 && T.every(([, m]) => m.afterHeld && Math.abs(m.afterHeld.off - m.off) <= 2), T.map(([t, m]) => t + ' ' + m.off + '->' + (m.afterHeld ? m.afterHeld.off : '?')).join(', '));
    if (!PLANT) ok('W3 NO BARE GROUND IN THE ROOM ' + g, T.every(([, m]) => m.bare <= 0.04 && m.bareRun <= 48), T.map(([t, m]) => t + ' ' + Math.round(m.bare * 100) + '%/' + m.bareRun + 'px').join(', '));
    const bad = q => !!q && ((q.peopleUnder || []).filter(k => k !== 'walker').length > 0 || (q.doorsUnder || []).length > 0);
    const under = T.filter(([, m]) => bad(m) || bad(m.afterHeld));
    const said = under.map(([t, m]) => t + ' ' + JSON.stringify(m.peopleUnder) + JSON.stringify(m.doorsUnder) + ' then ' + JSON.stringify(m.afterHeld && m.afterHeld.peopleUnder) + JSON.stringify(m.afterHeld && m.afterHeld.doorsUnder)).join('; ');
    if (!SIXTEEN[g]) ok('W4 NOTHING THAT MATTERS UNDER THE PHONE ' + g + ' (on arrival and after a held centre)', !under.length, said || 'nobody, no door');
    else {
      const folk = T.filter(([, m]) => (m.peopleUnder || []).filter(k => k !== 'walker').length || (m.afterHeld && (m.afterHeld.peopleUnder || []).filter(k => k !== 'walker').length));
      ok('W4 NOBODY UNDER THE PHONE ' + g + ' (the town wider than the room)', !folk.length, folk.map(([t, m]) => t + ' ' + JSON.stringify(m.peopleUnder)).join('; ') || 'nobody');
      console.log('  OPEN (ask row 1276) ' + g + ': a door the fit leaves under the phone: ' + (said || 'none'));
    }
    const ph = R.phone, Wg = R.size[0], Hg = R.size[1], want = Math.max(1.25, Math.min(2, Math.floor(Math.min(Hg * 0.6 / 276, Wg * 0.13 / 124) * 100) / 100));
    ok('W5 THE PHONE KEEPS ITS PLACE AND SIZE ' + g, !!ph && Math.abs((ph.scale || 0) - want) <= 0.02 && ph.left + ph.width >= Wg - 24 && ph.top + ph.height >= Hg - 24, ph ? 'scale ' + ph.scale + ' (WIDE ONE: ' + want + ') at ' + ph.left + ',' + ph.top + ', ' + Math.round(ph.height / Hg * 100) + '% of ' + Hg : 'no phone');
    if (g === 'his') T.forEach(([, m]) => { const L = (m.laneReach || []).filter(v => v !== null); if (L.length) { reachOf++; if (L.some(Boolean)) reachN++; } });
  }
  if (!PLANT && glasses.indexOf('his') >= 0) ok('W6 ITS PEOPLE: walkers reach the room\'s strips (his glass)', reachN >= Math.ceil(reachOf * 2 / 3), reachN + ' of ' + reachOf + ' towns with a strip');
  if (!QUICK && !PLANT) {
    for (const g of PHONES) {
      const R = await W2.walk(OUT, g, ['Mob', 'Church'], { noShots: true });
      errs.push(...(R.errs || []));
      const want = g === 'up' ? 1 : 0.9;
      ok('W5 THE PHONE KEEPS ITS SIZE ON A PHONE ' + g, !!R.phone && Math.abs((R.phone.scale || 0) - want) < 0.01, R.phone ? 'scale ' + R.phone.scale : 'no phone');
      const T = Object.entries(R.towns).filter(([, m]) => !m.error);
      ok('W2 A PHONE KEEPS ITS OWN CAMERA ' + g, T.length > 0 && T.every(([, m]) => m.hold === false), T.map(([t, m]) => t + ' hold ' + m.hold).join(', '));
    }
  }
  ok('X nothing threw', !errs.length, errs.slice(0, 3).join(' | '));
  console.log('THE TOWN FILLS THE WIDE GLASS: ' + pass + ' ok, ' + fail + ' fail' + (PLANT ? ' (PLANTED: W2, W3 and W4 must be red)' : ''));
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('FAIL ' + e); process.exit(1); });
