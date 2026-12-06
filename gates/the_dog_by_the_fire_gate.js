#!/usr/bin/env node
/* ============================================================================
   THE DOG BY THE FIRE (CAMP FOUR, 12/1/26; the coordinator's round on VAMILY rule 499(f): 'the dog at camp (the guard dog he carries,
   ARMORY's records/target/bb/hounds.json) lying by the fire').
   A dog is an item a man carries on his belt (hounds.json slot 'belt'). When a man of the company carries one, the camp lays it by the
   fire (slices/bohemia_camp_look.js __THE_DOG_BY_THE_FIRE__): the Shepherd the fight draws, AT REST (CAMP FIVE 12/4: its own rig sheet,
   slices/camp_dog/, lying head up by day, asleep at night; it was the middle of its fall, which read as a dead dog),
   facing the fire, at the fight's size, on the side of the fire farthest from his men, the dusk on it at night. The company's save
   carries the belt (engine/bohemia_roster.js company(): belt), the way the fight reads it.
   On the demo, a new valley (PTBTDN), the start's three men saved as his company with the guard dog on DESI's belt, HEAL off a town:
     D1 BY DAY, BY ITS MAN: the dog drawn, its owner DESI, lying with its head up, facing the fire, BESIDE DESI (within one man's height
        of his place at the camp). RE-AIMED 12/6 by CAMP SEVEN (rule 519, one dog): it was 'within two men's heights of the fire, on the
        side farthest from his men', nobody's dog; the belt's dog now lies beside the man whose belt carries it (gates/the_one_dog_gate.js)
     D2 OFF HIS MEN: no man's foot within half a man's height of it
     D3 AT NIGHT: the dog drawn with the night's dusk on it, asleep (or lifting its head a moment)
     D4 NOBODY CARRIES ONE, NO DOG: the belt empty, the camp made again: no dog drawn
     D6 THE NIGHT WATCH ON THE GLASS: the man who keeps the watch at night stands whole on the glass, upright and on its side (CAMP FIVE)
     D5 THE SAVE CARRIES THE BELT: BohemiaRoster.company() hands a man's belt (the dog's id) with his gear
   node gates/the_dog_by_the_fire_gate.js [--profile phone_portrait|phone_landscape]   (no flag: both)
   ============================================================================ */
'use strict';
const path = require('path');
const ROOT = path.dirname(__dirname);
const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
let pass = 0, fail = 0;
const ok = (n, c, x) => { c ? pass++ : fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (x != null ? '  [' + x + ']' : '')); };
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
async function waitFor(fn, ms) { const t = Date.now(); while (Date.now() - t < ms) { try { const v = await fn(); if (v) return v; } catch (e) {} await sleep(200); } return null; }

/* the start's men saved as his company, the dog on the first man who is not him (a shop's sale writes the same field) */
const SAVE = (dog) => { const c0 = JSON.parse(localStorage.getItem('bohemia.company.v1') || 'null');
  const cc = Array.isArray(c0) && c0.length ? c0 : (function () { const on = (typeof crewOriginNamed === 'function' ? crewOriginNamed() : null) || [], dl = (CREW_DEFS && CREW_DEFS.looks) || [], dm = (CREW_DEFS && CREW_DEFS.men) || [];
    const out = [{ name: 'YOU', look: 'you', main: true, gear: {} }]; for (let i = 1; i < Math.max(on.length, 3); i++) out.push({ name: (on[i] && on[i].name) || (dm[i] && dm[i].name) || ('MAN' + i), look: (on[i] && on[i].look) || dl[i] || null, gear: {} }); return out; })();
  cc.forEach(m => { if (m.gear) delete m.gear.belt; }); const m = cc.find(x => x && !x.dead && !x.main); if (dog && m) { m.gear = m.gear || {}; m.gear.belt = dog; }
  localStorage.setItem('bohemia.company.v1', JSON.stringify(cc)); return m ? m.name : null; };

async function run(profile) {
  const P = '[' + profile + '] ';
  let d; try { d = await D.open({ profile, pages: true, throttle: 1, gpu: true, door: 180000, engage: true, fog: true, arm: "try { localStorage.setItem('bohemia.world.next.v1', 'PTBTDN'); } catch (e) {}" }); }
  catch (e) { ok(P + 'the demo opened', false, String(e.message).slice(0, 160)); return; }
  const p = d.page, fr = d.fr;
  const camp = async (hour, dog) => {
    await fr.evaluate(() => { try { if (CAMP.on) BohemiaMapCamp.break(); } catch (e) {} try { if (LOOP.open) loopClose(); } catch (e) {} }); await sleep(1500);
    await fr.evaluate(D.offTheTown); await sleep(500);
    const owner = await fr.evaluate(([h, dog, save]) => { HUNT = null; T.min = h * 60; try { render(); } catch (e) {} return (new Function('return ' + save))()(dog); }, [hour, dog, SAVE.toString()]);
    await sleep(800); await fr.evaluate(() => BohemiaMapCamp.make());
    await waitFor(() => fr.evaluate(() => { const w = LOOP.frame && LOOP.frame.contentWindow, B = w && w.BohemiaCampBoard, C = w && w.BohemiaCampLook; return !!(B && C && B.state().state === 'in' && !(C.state().pitch && C.state().pitch.on)); }), 60000);
    await sleep(2500);
    const r = await fr.evaluate(() => { const w = LOOP.frame.contentWindow, C = w.BohemiaCampLook, st = C.state(), dn = C.dogNow ? C.dogNow() : null;
      const v = w.BohemiaSettlement && w.BohemiaSettlement.camp2 ? w.BohemiaSettlement.camp2().view : null;
      return { dog: dn, fire: st.fire, night: st.night, hour: st.hour, men: (st.drawnPos || []).filter(m => m.x != null), spots: st.spots || [], view: v, iw: w.innerWidth }; });
    r.owner = owner; return r;
  };
  try {
    await waitFor(() => fr.evaluate(() => typeof MODE !== 'undefined' && !!window.BohemiaMapCamp), 90000); await sleep(3000);
    await fr.evaluate(() => { try { if (LOOP.open) loopClose(); } catch (e) {} }); await sleep(1500);
    const day = await camp(12, 'guard_dog'), sh = day.dog && day.dog.shown;
    if (process.env.BOHEMIA_SHOT_DIR) await p.screenshot({ path: path.join(process.env.BOHEMIA_SHOT_DIR, 'dog_day_' + profile + '.png') });
    /* the fire and the men in the screen's own px: the camp look's positions are its picture's, laid by the screen's view */
    /* in the camp's own picture px (the fire's and his men's places, the dog's spot, a man's height) */
    const fx = day.fire ? day.fire.x : null, fy = day.fire ? day.fire.y : null, ph = sh ? sh.manH : 100;
    const dist = sh && fx != null ? Math.hypot(sh.sx - fx, sh.sy - fy) : null, faces = sh && fx != null ? (sh.mirror ? sh.sx < fx : sh.sx >= fx - 1) : false;
    const hisSpot = sh ? (day.spots || []).find(q => String(q.name).toUpperCase() === String(day.owner || '').toUpperCase()) : null, byHim = hisSpot ? Math.hypot(sh.sx - hisSpot.x, sh.sy - hisSpot.y) : null;
    /* RE-AIMED 12/4 by CAMP FIVE (CAMP FOUR's NEXT (2)): the fall's middle frame read as a dog killed in a fight; the dog lies AT REST
       from its own rig sheet (slices/camp_dog/camp_dog.json): by day head up ('lie'), at night asleep ('rest') with a lift of the head */
    ok(P + 'D1 BY DAY, BY ITS MAN: the dog drawn, its owner ' + (day.owner || '?') + ', lying with its head up (the rest sheet\'s lie), facing the fire, beside him (within one man\'s height of his place)',
      !!sh && sh.owner === day.owner && sh.by === day.owner && sh.sheet === 'rest' && sh.clip === 'lie' && byHim != null && byHim <= ph && faces && !sh.night, JSON.stringify({ shown: sh, fire: [fx, fy], his: hisSpot, byHim: byHim && Math.round(byHim), dist: dist && Math.round(dist), manPx: Math.round(ph), err: day.dog && day.dog.err }));
    const near = sh ? day.men.map(m => Math.hypot(m.x - sh.sx, m.y - sh.sy)) : [];
    ok(P + 'D2 OFF HIS MEN: no man\'s foot within half a man\'s height of it', !!sh && near.every(x => x > 0.5 * ph), JSON.stringify(near.map(Math.round)));
    const night = await camp(21, 'guard_dog'), nsh = night.dog && night.dog.shown;
    if (process.env.BOHEMIA_SHOT_DIR) await p.screenshot({ path: path.join(process.env.BOHEMIA_SHOT_DIR, 'dog_night_' + profile + '.png') });
    ok(P + 'D3 AT NIGHT: the dog drawn with the night\'s dusk on it, asleep (or lifting its head a moment)', !!nsh && nsh.night && night.night && nsh.sheet === 'rest' && (nsh.clip === 'rest' || nsh.clip === 'lie'), JSON.stringify({ shown: nsh, hour: night.hour }));
    /* CAMP FIVE 12/4 (CAMP FOUR's NEXT (3)): the man who keeps the watch at night stands on the glass, his whole body (a man's half-width
       on the glass, 14 px, in from either side); measured before: x 2 of 390 upright, half off the left edge */
    const ws = (night.spots || []).filter(q => q.act === 'watch'), vw = night.view, onGlass = ws.map(q => vw ? Math.round(vw.ox + q.x * vw.s) : null);
    ok(P + 'D6 THE NIGHT WATCH ON THE GLASS: ' + ws.map((q, i) => q.name + ' at ' + onGlass[i] + ' of ' + night.iw).join(', '),
      ws.length >= 1 && onGlass.every(x => x != null && x >= 14 && x <= night.iw - 14), JSON.stringify({ view: vw, watch: ws }));
    const none = await camp(12, null);
    ok(P + 'D4 NOBODY CARRIES ONE, NO DOG: the belt empty, the camp made again, no dog drawn', !!none.dog && !none.dog.row && !none.dog.shown, JSON.stringify(none.dog));
    if (profile === 'phone_portrait') {
      const d5b = await p.evaluate(() => { const ws = [window]; document.querySelectorAll('iframe').forEach(f => { try { ws.push(f.contentWindow); } catch (e) {} });
        for (const w of ws) { try { if (w.BohemiaRoster && w.BohemiaRoster.company) { const c = w.BohemiaRoster.company([{ name: 'DESI', bgId: 'x', level: 1, look: 'person_town_0', gear: { belt: { id: 'guard_dog' } } }]); return c[0].gear; } } catch (e) { return String(e); } }
        return 'no BohemiaRoster.company on the page'; });
      ok(P + 'D5 THE SAVE CARRIES THE BELT: BohemiaRoster.company() hands his belt with his gear', !!d5b && d5b.belt === 'guard_dog', JSON.stringify(d5b));
    }
  } catch (e) { ok(P + 'the gate ran to its end', false, String(e && e.message || e).slice(0, 300)); }
  finally { try { await d.close(); } catch (e) {} }
}
(async () => {
  console.log('\nTHE DOG BY THE FIRE (rule 499(f)): the demo, the guard dog on a man\'s belt, HEAL off a town\n');
  const i = process.argv.indexOf('--profile'), only = i > 0 ? process.argv[i + 1] : null;
  for (const pr of only ? [only] : ['phone_portrait', 'phone_landscape']) await run(pr);
  console.log('\nTHE DOG BY THE FIRE: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); console.log('THE DOG BY THE FIRE: ' + pass + ' passed, ' + (fail + 1) + ' failed (threw)'); process.exit(1); });
