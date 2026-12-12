/* ==========================================================================
   THE MAP STANDS UP  (RUN, 10/23/26, VAMILY [the map stands up], rules 121 and 123)

   PAOLO, his YES on the painted map he opens on: "yes but it's flat, not elevated".
   And the coordinator's words for the round: "the painted map he opens on gets height (buildings,
   hills and the Strip standing up, shadows that read as height)".

   MEASURED BEFORE ANYTHING WAS WRITTEN (the painting at 24 texels a block, his opening zoom a block
   18 CSS px): a house rose Q = 2 texels (0.75 CSS px, under one phone pixel of wall), a works block
   0.75 to 1.5 px, the freeway, the rail and the trees lay on the ground, and nothing cast a shadow.
   Only the towers, the casinos and the rim stood. NOW (__THE_MAP_STANDS_UP__, the city file's
   vbCityCore): houses a wall under a gable, works blocks one to three boxes with a parapet, the
   freeway on a berm, towers on a podium, trees as crowns, and the land's own sun casting all of it.

   LEGS (the painting re-baked in the page from the demo's own valley, and read):
     U1 built blocks show walls: of the texels the painting gives to houses, works and freeway, at least
        a sixth are wall faces (a flat carpet shows almost none)
     U2 a house stands: the tallest house is at least 15 T (T = one texel at 24 a block; 3.5 until RUN 10/25 __THE_MAP_STANDS_TALLER__,
        rule 196(a): houses three times their 2165008f height, the tallest 5.6 T there; THE MAP STANDS TALLER measures every kind)
     U3 the freeway is on its berm: the freeway is lifted at least 5.5 T (2.5 until 10/25: the berm twice its 3 T)
     U4 the sun casts: at least 6% of the painting's visible tops are in shade
     U5 the opening zoom is the standing painting (over the block pictures' grain, the pixel floor's reading), and
        the hand-over to the block pictures is short (two cities never ghost through a long fade)
     U6..U8 MUTATIONS, each must turn its leg red: the sun put out (U4), the houses laid flat (U1/U2),
        the berm cut (U3). A leg that cannot go red proves nothing.
     D1 the districts read apart on the painting (RUN [the districts connect on the map]; the painter's own families, COOK's dials off, 10/24): six families' mean colours,
        the closest two at least 10 apart in RGB; D2 the mutation (no families handed over) turns it red; D3 the painted
        suburb within 14 of COOK's suburb picture as the map draws it, so the hand-over at 26 to 30 px is one city
     U9 nothing threw
   node gates/the_map_stands_up_gate.js
   ========================================================================== */
'use strict';
const path = require('path');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));

let pass = 0, fail = 0;
const ok = (n, c) => { if (c) { pass++; console.log('  ok   ' + n); } else { fail++; console.log('  FAIL ' + n); } };
const done = () => { console.log('THE MAP STANDS UP: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const pc = v => Math.round(v * 1000) / 10 + '%';

function legs(st) {
  return {
    walls: st.wall / Math.max(1, st.built), house: st.houseMax / st.T, fwy: st.fwyMax / st.T, shade: st.shade / Math.max(1, st.top),
  };
}
const holds = L => ({ U1: L.walls >= 1 / 6, U2: L.house >= 15, U3: L.fwy >= 5.5, U4: L.shade >= 0.06 });

(async () => {
  let d;
  try { d = await drive.open({ keepCards: true }); }
  catch (e) { ok('the demo boots [' + String(e.message).slice(0, 120) + ']', false); return done(); }
  try {
    for (let i = 0; i < 90; i++) { if (await d.fr.evaluate(() => !!(window.VBC && typeof vbCityCore === 'function' && om && om.n))) break; await d.page.waitForTimeout(500); }
    /* the core run in the page, as written, and three times with one line of it broken */
    const MUT = {
      sun: ['SUN_DROP = 0.78', 'SUN_DROP = 1e9'],
      flat: ['wall + 1.6 * T * (1 - dr)', 'Q', 'lwall + 1.6 * T * (1 - ldr)', 'Q'],   /* __A_STREET_IN_FRONT_OF_EVERY_HOUSE__ (WORLD THIRTEEN 11/7): a house on its street stands by its own line; both laid flat */
      berm: ['lift = Math.min(top3, (fwEnd + 0.5) * 0.25);', 'lift = 0;', 'if (kl > 0) { lift = kl;', 'if (kl > 0) { lift = 0;'],   /* CITY ONE 12/12 (rule 622(b)): the berm is a deck on straight sides now (__THE_FREEWAYS_ARE_FREEWAYS__); cutting it lays the deck and the interchange's flyovers flat */
    };
    const runs = await d.fr.evaluate((MUT) => {
      const inp = vbCityInput(), out = {}, src = vbCityCore.toString();
      out.real = vbCityCore(inp).stand;
      for (const k in MUT) {
        let ms = src, miss = null; for (let i = 0; i < MUT[k].length; i += 2) { if (ms.indexOf(MUT[k][i]) < 0) { miss = MUT[k][i]; break; } ms = ms.replace(MUT[k][i], MUT[k][i + 1]); }
        if (miss) { out[k] = { missing: miss }; continue; }
        const f = (0, eval)('(' + ms + ')');
        out[k] = f(inp).stand;
      }
      return out;
    }, MUT);
    const R = legs(runs.real), H = holds(R);
    ok('U1 built blocks show walls: ' + pc(R.walls) + ' of the houses\', works\' and freeway\'s texels are wall faces (at least 16.7%)', H.U1);
    ok('U2 a house stands: the tallest house ' + R.house.toFixed(1) + ' T (at least 15 T; it was 2 T, then 5.6 T)', H.U2);
    ok('U3 the freeway is on its berm: ' + R.fwy.toFixed(1) + ' T (at least 5.5 T; it was 0, then 3 T)', H.U3);
    ok('U4 the sun casts: ' + pc(R.shade) + ' of the painting\'s visible tops are in shade (at least 6%; there were none)', H.U4);

    const fade = await d.fr.evaluate(() => { setZoomAt(1); MAP_GROUND.key = ''; VBC.alpha = -1; render(); return { TW, a: TW >= VB_CITY_NONE ? 0 : VBC.alpha, hand: VB_CITY_NONE - VB_CITY_HOLD }; });
    ok('U5 the opening zoom (a block ' + Math.round(fade.TW) + ' px) is the standing painting over the block pictures\' grain (alpha ' + fade.a + ', at least 0.85), and the hand-over is short (' + fade.hand + ' px of zoom, at most 6)', fade.a >= 0.85 && fade.hand <= 6);

    const m = (k, leg) => {
      const r = runs[k];
      if (!r || r.missing) return ok('U' + leg + ' mutation "' + k + '" found its line in the painter [' + (r && r.missing) + ']', false);
      const Lm = holds(legs(r));
      return Lm;
    };
    const ms = m('sun', 6); if (ms) ok('U6 mutation, the sun put out: U4 goes red (' + pc(legs(runs.sun).shade) + ' in shade)', !ms.U4);
    const mf = m('flat', 7); if (mf) ok('U7 mutation, the houses laid flat: U2 goes red (' + legs(runs.flat).house.toFixed(1) + ' T)', !mf.U2);
    const mb = m('berm', 8); if (mb) ok('U8 mutation, the berm cut: U3 goes red (' + legs(runs.berm).fwy.toFixed(1) + ' T)', !mb.U3);
    /* D1 (RUN [the districts connect on the map], 10/23, his 'the districts are looking like shit'): the families read apart.
       Each family's blocks averaged off the painting itself (day picture, the texels of its own blocks); the closest two of the
       six families must sit at least DMIN apart in RGB. The mutation hands the painter no families (every house a suburb,
       every works block civic): the same leg must go red. */
    const fam = await d.fr.evaluate(() => {
      const FAM = { suburb: /^(suburb|town)$/, trailer: /^trailer$/, apartment: /^apartment$/, estate: /^(estate|gated)$/, shop: /^(commercial|mall|convention)$/, works: /^(industrial|warehouse|storage)$/ };
      /* RUN 10/25 (__THE_MAP_STANDS_TALLER__, rule 196): each picture texel is read for the family of the block that OWNS it (what
         stands there, the painter's own depth: the owner is k texels toward the camera), never the ground under it: at three
         times the height a block's own ground is mostly the walls of the block in front of it, so a family read off its ground
         was its neighbours' walls (shop/trailer 4.7 apart that way, 11.2 by owner; by owner the old heights read 8.3) */
      /* __A_STREET_IN_FRONT_OF_EVERY_HOUSE__ (WORLD THIRTEEN 11/7, rule 426(a)): a house block's own street down its middle is the
         street's, not the family's: its texels (the painter's own class, road) are left out of the family's mean, as the mile
         streets always were (they are no family) */
      const read = (inp) => { inp = Object.assign({}, inp, { coli: true }); const r = vbCityCore(inp), P = r.P, S = r.S, PAD = r.PAD, N = inp.N, acc = {}, FK = Object.keys(FAM), fam = new Int8Array(N * N).fill(-1), CO = r.coli;
        for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const dd = om.at(x, y).district; for (let i = 0; i < FK.length; i++) if (FAM[FK[i]].test(dd)) fam[y * N + x] = i; }
        for (let v = 0; v < P; v += 2) for (let u = 0; u < P; u += 2) { const k = r.dep[v * P + u], bx = Math.floor((u + k) / S) - PAD, by = Math.floor((v + k) / S) - PAD;
          if (bx < 0 || by < 0 || bx >= N || by >= N) continue; const fi = fam[by * N + bx]; if (fi < 0) continue;
          if (CO && v + k < P && u + k < P && ((CO[(v + k) * P + (u + k)] >> 4) & 31) === VB_CLASS.road) continue;   /* the texel the picture shows there (k toward the camera) */
          const a = acc[FK[fi]] || (acc[FK[fi]] = [0, 0, 0, 0]), o = (v * P + u) * 4; a[0] += r.day[o]; a[1] += r.day[o + 1]; a[2] += r.day[o + 2]; a[3]++; }
        const m = {}; for (const k in acc) m[k] = acc[k].slice(0, 3).map(v => v / acc[k][3]);
        let lo = 1e9, pair = ''; const ks = Object.keys(m);
        for (let i = 0; i < ks.length; i++) for (let j = i + 1; j < ks.length; j++) { const q = Math.hypot(m[ks[i]][0] - m[ks[j]][0], m[ks[i]][1] - m[ks[j]][1], m[ks[i]][2] - m[ks[j]][2]); if (q < lo) { lo = q; pair = ks[i] + '/' + ks[j]; } }
        return { lo, pair, fams: ks.length, m: Object.fromEntries(Object.entries(m).map(([k, v]) => [k, v.map(Math.round)])) }; };
      /* the rim laid down for this reading: the estates and the gated blocks are the foothills' (x 83 to 93, y 2 to 10; x 4),
         and the ranges in front of them own their texels in the picture, so the reading would be the mountain's colour */
      /* RUN 10/24 (__THE_PAINTING_WEARS_COOK__): D1 and D2 read the painter's OWN families (COOK's dials off: thm null), the
         structure the families are drawn with; D4 reads the painting as he sees it, in COOK's colour */
      const inp0 = vbCityInput(), inpC = Object.assign({}, inp0, { cls: inp0.cls.map(c => c === VB_CLASS.mountain ? VB_CLASS.land : c) }), inp = Object.assign({}, inpC, { thm: null, cook: null }), real = read(inp);
      const flat = Object.assign({}, inp, { sub: new Uint8Array(inp.sub.length) });
      const cook = inpC.thm ? read(inpC) : null;
      /* the sand family on the city's texels in COOK's colour (COOK's own bar, rule 137(b)): warm, low chroma, mid light */
      let sand = null, chroma = null; if (inpC.thm) { const r = vbCityCore(inpC), P = r.P; let n = 0, k = 0, cs = 0; for (let o = 0; o < P * P * 4; o += 4 * 7) { if (!r.day[o + 3]) continue; const R = r.day[o], G = r.day[o + 1], B = r.day[o + 2], mx = Math.max(R, G, B), mn = Math.min(R, G, B);
        n++; cs += mx - mn; if (R >= G && G >= B && mx - mn > 12 && mx - mn < 70 && mx > 80 && mx < 210 && (R - B) > 18) k++; } sand = n ? k / n : null; chroma = n ? cs / n : null; }
      /* ONE MAP (rule 142): the painting's weight at every zoom, and whether the old per-block pictures are switched off */
      const tw0 = TW, one = [6, 18, 28, 40, 85].map(t => { TW = t; return vbCityAlpha(); }); TW = tw0;
      /* D3: the suburb picture as the map draws it (COOK's 3D picture under the family cast), its mean over its painted pixels */
      let pic = null; try { const im = heroTint('suburb', HERO_IMG.suburb), c = document.createElement('canvas'); c.width = im.naturalWidth || im.width; c.height = im.naturalHeight || im.height;
        const x = c.getContext('2d'); x.drawImage(im, 0, 0); const a = x.getImageData(0, 0, c.width, c.height).data, m = [0, 0, 0]; let n = 0;
        for (let i = 0; i < a.length; i += 4) if (a[i + 3] > 200) { m[0] += a[i]; m[1] += a[i + 1]; m[2] += a[i + 2]; n++; } pic = m.map(v => v / n); } catch (_e) {}
      return { real, flat: read(flat), pic, cook, sand, chroma, one, oneMap: typeof VB_ONE_MAP !== 'undefined' && VB_ONE_MAP, dials: !!(window.VB_COOK && VB_COOK.themes) };
    });
    const DMIN = 10; console.log('  family means ' + JSON.stringify(fam.real.m));
    ok('D1 the districts read apart: ' + fam.real.fams + ' families on the painting, the closest two (' + fam.real.pair + ') ' + fam.real.lo.toFixed(1) + ' apart in RGB (at least ' + DMIN + ')', fam.real.fams >= 5 && fam.real.lo >= DMIN);
    /* D3 RE-AIMED 10/24 (rule 142, ONE MAP AT EVERY ZOOM): there is no hand-over any more; the painting is the map at full weight
       at every zoom and the old per-block pictures are off (was: the painted suburb within 14 of the block picture it handed to) */
    ok('D3 one map: the painting at full weight at a block 6, 18, 28, 40 and 85 px (' + fam.one.join(', ') + '), the per-block pictures off', fam.oneMap && fam.one.every(a => a === 1));
    /* D4 RE-AIMED THE SAME ROUND by rule 159 ('it is an economic apocalypse, there shouldn't be so much colour'): the painting reads
       COOK's dials, the sand family is a third of the city at most (137(b)) and the colour stays low (159(b): faded, dirty, rare) */
    ok('D4 the painting wears COOK\'s act-one dials: read ' + fam.dials + ', the sand family ' + (fam.sand == null ? '?' : (fam.sand * 100).toFixed(0) + '%') + ' of the city\'s texels (a third at most), the colour ' + (fam.chroma == null ? '?' : fam.chroma.toFixed(1)) + ' on average (max minus min of a texel, 24 at most)',
      fam.dials && fam.sand != null && fam.sand <= 1 / 3 && fam.chroma != null && fam.chroma <= 24);
    ok('D2 mutation, no families handed to the painter: D1 goes red (closest ' + fam.flat.pair + ' ' + fam.flat.lo.toFixed(1) + ')', fam.flat.lo < DMIN);
    ok('U9 nothing threw (' + d.errs.length + (d.errs.length ? ': ' + String(d.errs[0]).slice(0, 100) : '') + ')', d.errs.length === 0);
  } catch (e) {
    ok('the gate ran without throwing [' + String(e.message).slice(0, 160) + ']', false);
  }
  await d.close();
  done();
})();
