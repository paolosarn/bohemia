/* GRAVES WHERE YOU FOUGHT (SMALL TWO, 12/12/26; VAMILY rule 619(l)). Paolo: 'simple but I want it to feel so good: economic apocalypse,
   realistic and morbid.' THE RULE: after a fight with deaths, a few small crosses stay on that map spot for some days, then fade; no text
   (rule 608 keeps the map quiet). slices/bohemia_graves.js: the fight's end message (BOHEMIA_CITY_COMBAT_END, the shell's own) leaves
   them; the map's advance() ages them; loopJobsDraw draws them under the carcass, each cross asking the map's cap ('graves').
   LEGS (on the demo, phone upright, at the map; the fight's end handed to the map the way the shell hands it):
     D1 A FIGHT WITH DEATHS: one of his men dead and three of theirs: two crosses (his one and theirs one), the darker his, on the block
        beside the fight; a fight of beasts only, a withdrawal and a fight in the pit leave none; his man dead before never buried late
     D2 ON THE GLASS: the camera on the spot, the crosses drawn (the map's own draw count and real pixels changed where they stand, the
        old-wood dark), NO WORD drawn with them, the cap asked
     D3 THE DAYS: four days of the map's clock on, still standing, whole; a half day before the fifth ends, fading; past five days, gone
     D4 nothing threw
   PLANTED (--plant): the graves module's listener deaf (its public fightHome a no-op): D1, D2 and D3 red.
   BOHEMIA_SHOT_DIR=<dir> keeps the picture.
   node gates/graves_where_you_fought_gate.js [--plant] */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const PLANT = process.argv.includes('--plant'), SHOTS = process.env.BOHEMIA_SHOT_DIR || null;
let pass = 0, fail = 0;
function ok(name, good, why) { if (good) pass++; else fail++; console.log('  ' + (good ? 'ok  ' : 'FAIL') + ' ' + name + (why ? '  [' + String(why).slice(0, 900) + ']' : '')); }

(async () => {
  console.log('GRAVES WHERE YOU FOUGHT (rule 619(l))' + (PLANT ? ' -- PLANTED' : ''));
  const S = require(path.join(ROOT, 'tools/bohemia_small_two_drive.js'));
  const d = await S.demo('phone_portrait'), fr = d.fr;
  try {
    await S.waitFor(() => fr.evaluate(() => !!(window.BohemiaGraves && window.BohemiaCondition && typeof crewDead === 'function')), 30000);
    if (PLANT) await fr.evaluate(() => { BohemiaGraves.fightHome = function () { return null; }; });
    await fr.evaluate(() => { try { if (window.CAMP && CAMP.on) campBreak('left'); } catch (e) {} try { if (LOOP.open) loopClose(); } catch (e) {} BohemiaGraves.clear(); });
    const end = (o, at) => fr.evaluate(([o, at]) => { window.postMessage({ type: 'BOHEMIA_CITY_COMBAT_END', outcome: o, at: at }, '*'); }, [o, at]);
    const here = await fr.evaluate(() => ({ gx: city.x | 0, gy: city.y | 0 }));
    /* the leftovers first: beasts only, a withdrawal, the pit: none */
    await end({ result: 'win', victory: true, dead: 3, bodies: [{ kind: 'coyote', beast: true }, { kind: 'coyote', beast: true }, { kind: 'coyote', beast: true }] }, here);
    await end({ result: 'withdrew', withdrew: true, dead: 0 }, here);
    await end({ result: 'win', victory: true, arena: { id: 'pit' }, dead: 2, bodies: [{ kind: 'hired_gun' }, { kind: 'hired_duelist' }] }, here);
    await S.sleep(1400);
    const none = await fr.evaluate(() => BohemiaGraves.list().length);
    /* one of his men dies in the fight (the shell's own afterFight writes him dead before it hands the end over) */
    const who = await fr.evaluate(() => { const n = BohemiaCondition.company(LOOP.start && LOOP.start.company).names.filter(k => k !== 'YOU')[0]; BohemiaCondition.afterFight([{ name: n, dead: true }], { day: T.day }); return n; });
    await end({ result: 'win', victory: true, dead: 3, bodies: [{ kind: 'house_shield' }, { kind: 'house_hook' }, { kind: 'house_crossbow' }, { kind: 'coyote', beast: true }] }, here);
    await S.sleep(1400);
    const g1 = await fr.evaluate(() => ({ list: BohemiaGraves.list(), dead: crewDead() }));
    const site = g1.list[0] || {}, near = site.at ? Math.max(Math.abs(site.at[0] - here.gx), Math.abs(site.at[1] - here.gy)) : 99;
    /* a second fight: nobody of his new, two of theirs: one cross, and the dead man is not buried twice */
    await end({ result: 'win', victory: true, dead: 2, bodies: [{ kind: 'watch_neighbor' }, { kind: 'watch_bowman' }] }, here);
    await S.sleep(1400);
    const g2 = await fr.evaluate(() => BohemiaGraves.list());
    ok('D1 A FIGHT WITH DEATHS: beasts, a withdrawal and the pit left ' + none + '; ' + who + ' dead and three of theirs: ' + (site.n || 0) + ' crosses (' + (site.mine || 0) + ' his) ' + near + ' block from the fight; the next fight, two of theirs: ' + ((g2[1] || {}).n || 0) + ' (' + ((g2[1] || {}).mine || 0) + ' his)',
      none === 0 && site.n === 2 && site.mine === 1 && near === 1 && g2.length === 2 && g2[1].n === 1 && g2[1].mine === 0);
    /* D2: on the glass, the camera on the spot, close */
    let px = null, drew = null;
    if (site.at) {
      await fr.evaluate((at) => { try { city.x = at[0] + 0.5; city.y = at[1] + 0.5; } catch (e) {} try { if (typeof CZOOM !== 'undefined') CZOOM = Math.max(CZOOM, 2.5); } catch (e) {} }, site.at);
      await S.sleep(1500);
      const read = () => fr.evaluate(() => ({ drew: window.__GRAVES.drew, cap: (window.BohemiaAmbient && BohemiaAmbient.stats().graves) || null, tw: typeof TW !== 'undefined' ? TW : null, err: window.__GRAVES_ERR || null }));
      drew = await read();
      if (SHOTS) { fs.mkdirSync(SHOTS, { recursive: true }); fs.writeFileSync(path.join(SHOTS, 'graves_phone.png'), await d.page.screenshot()); }
      /* the map's own canvas where each cross landed, with the graves drawn and then not: what changed is theirs alone */
      const grab = () => fr.evaluate(() => { const B = (window.__GRAVES.boxes || []).slice(0, 6), cv = g.canvas, x = cv.getContext('2d'); return { boxes: B, px: B.map(b => { try { return Array.from(x.getImageData(b.x, b.y, Math.max(1, b.w), Math.max(1, b.h)).data); } catch (e) { return []; } }) }; });
      const on = await grab();
      await fr.evaluate(() => { window.__GRAVES_HIDE = BohemiaGraves.draw; BohemiaGraves.draw = function () {}; }); await S.sleep(700);
      const off = await fr.evaluate((B) => { const x = g.canvas.getContext('2d'); return B.map(b => { try { return Array.from(x.getImageData(b.x, b.y, Math.max(1, b.w), Math.max(1, b.h)).data); } catch (e) { return []; } }); }, on.boxes);
      await fr.evaluate(() => { BohemiaGraves.draw = window.__GRAVES_HIDE; }); await S.sleep(500);
      let diff = 0, dark = 0;
      on.px.forEach((a, k) => { const b = off[k] || []; for (let i = 0; i < a.length; i += 4) { const dd = Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]); if (dd > 24) { diff++; if (a[i] > 50 && a[i] < 180 && a[i] >= a[i + 2]) dark++; } } });
      px = { diff, dark, boxes: on.boxes.length };
    }
    const src = fs.readFileSync(path.join(ROOT, 'slices/bohemia_graves.js'), 'utf8'), words = /fillText|strokeText/.test(src);
    ok('D2 ON THE GLASS: ' + (drew ? drew.drew : 0) + ' crosses drawn (block ' + (drew && Math.round(drew.tw)) + ' px), the cap asked ' + (drew && drew.cap ? drew.cap.asked : 0) + ' (at most ' + (drew && drew.cap ? drew.cap.cap : '?') + '); ' + (px ? px.diff + ' pixels theirs in ' + px.boxes + ' boxes, ' + px.dark + ' of them the wood\'s colour' : 'no pixel read') + '; words drawn ' + words,
      !!drew && drew.drew >= 2 && !!drew.cap && drew.cap.asked >= 2 && !words && !!px && px.diff > 20 && px.dark > 10 && !drew.err, drew && drew.err);
    /* D3: the days */
    const age = (mins) => fr.evaluate((m) => { let left = m; while (left > 0) { const s = Math.min(left, 600); advance(s); left -= s; } return BohemiaGraves.list().map(x => ({ id: x.id, age: x.age, fade: BohemiaGraves.fade(x) })); }, mins);
    const a4 = await age(4 * 1440), a45 = await age(12 * 60), a5 = await age(13 * 60);
    const f1 = a4.find(x => x.id === site.id), f2 = a45.find(x => x.id === site.id), f3 = a5.find(x => x.id === site.id);
    ok('D3 THE DAYS: four days on ' + (f1 ? 'standing, fade ' + f1.fade.toFixed(2) : 'GONE') + '; four and a half ' + (f2 ? 'fading ' + f2.fade.toFixed(2) : 'GONE') + '; past five ' + (f3 ? 'STILL THERE' : 'gone'),
      !!f1 && f1.fade === 1 && !!f2 && f2.fade < 1 && f2.fade > 0 && !f3);
    const errs = d.errs.filter(e => /grave|small/i.test(e));
    ok('D4 nothing threw', !errs.length, errs.slice(0, 2).join(' | '));
  } finally { try { await d.close(); } catch (e) {} }
  console.log((fail ? 'RED' : 'GREEN') + ': ' + pass + ' ok, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('FAIL threw: ' + (e && e.stack || e)); process.exit(1); });
