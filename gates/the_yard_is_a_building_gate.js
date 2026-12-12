#!/usr/bin/env node
/* ============================================================================
   THE YARD IS A BUILDING (WORLD 29, 12/6/26; VAMILY rule 546(e): 'the yard offers one lesson, chosen per man, opened only from its
   building', and rule 545's law inside the towns: a tap does one real thing, and the thing is where it looks like it is).
   Paolo 12/6, his screenshot of RAUL BARAJAS, AT THE YARD: 'this guy didn't even have a building. I accidentally clicked him... you
   can only do it by person... just 5 fights... That's the only option you get.' Research and design (rule 556):
   records/BOHEMIA_WORLD_29_THE_TRAINING_YARD_RESEARCH_AND_DESIGN_12_6_26.md.
     STATIC (node)
     S1 ONE LESSON, BY THE MAN: records/target/bb/training_hall.json holds one lesson, Rigorous Schooling's +20% for the next 5; the
        yard's module draws his men through the one picker (BohemiaManPicker.draw, one place) and lists no lessons
     S2 A BUILDING IN ITS PICTURES: in every yard town (town_mix.json stations.pictured.train) and both shapes, the scene the shipped
        picture was rendered from has the yard as a building at least 2.5 m tall (its container gym, tools/bohemia_cook8_the_shops_
        read_12_4_26.py yard), and the shipped picture shows its rust red in the yard's box (day and night are one scene)
     ON THE PAGE (the town screen alone; a phone upright 390 x 844 and a computer 1280 x 800), the five yard towns
     P1 THE KEEPER STANDS AT HIS BUILDING: the yard's keeper's feet are on the yard's own ground (its box, a finger's room round it), and
        nobody else in the town (the crowd, the post's men, another keeper, his own men) stands within a man's room (31 points) of him
     P2 A REAL FINGER on the yard's building opens the yard; a real finger on its keeper opens the yard
     P3 NO SHOP FROM THE CROWD (rule 545): a real finger on every man of the crowd opens a talk, never a shop
     P4 ONE LESSON, BY THE MAN (rule 546(c)): before a man is picked nothing can be paid ('PICK SOMEBODY', the pit's word); a tap on a man: the button is
        THE LONG DRILL and that man's price (the module's, by his level and the town); a tap on it pays and keeps +20% for 5 fights; a
        man already drilling can be picked and pays nothing
     P5 KEEPERS APART (rule 545): in every fortress no two keepers stand within a man's room (31 points, EYES' rule 150) of each other (the gun shop and the barber
        upstairs share one door)
     P6 THE SHUT BARBER UPSTAIRS (rule 545; RE-AIMED by WORLD 33 12/12, rule 620): in every fortress with its barber shut and its gun
        shop open, the gun shop's door stays open and lit (the barber is the floor over it, one street door) and the barber's board
        upstairs goes dark with the rest of its front (WORLD 26's patches); no shutter, no red X: those are deleted from the game
        (THE TOWNS READ TRUE proves it on the glass, pixel for pixel)
     P7 NO BARE GROUND IS A DOOR (rule 545, rule 86): on somebody else's ground the BUILD spot is no door
     P8 A YARD UNDER ANOTHER PLACE'S PICTURE (the Mob upright, the pit laid over it) has no door and no keeper in the crowd there
     A town whose yard another place's picture covers (the Mob upright: the pit pasted over it, ARENA THREE's rule 548 build) is
     printed OWED with its owner, never passed and never hidden.
     Z  nothing threw
   node gates/the_yard_is_a_building_gate.js [static]
   ============================================================================ */
'use strict';
const path = require('path'), fs = require('fs'), http = require('http');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0; const owed = [];
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + String(w).slice(0, 600) + ']' : '')); };
const J = p => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8')), rd = p => fs.readFileSync(path.join(ROOT, p), 'utf8');
const F = J('records/target/bb/town_mix.json'), Y = J('records/target/bb/training_hall.json');
const G = J('slices/settlement_ground_towns/settlement_ground.json').towns;
const YARDS = F.stations.pictured.train.towns.slice();
const FORTS = ['Caravans', 'Cartel', 'Mob', 'Network', 'Remnants'];
/* a yard town whose pictures are still being drawn again: printed OWED with its owner (never passed), struck the build its pictures ship */
const OWED_PICTURES = {};   /* WORLD 29 12/6: all five drawn (the Network, the Remnants 12/6zzzg; Caravans 12/6zzzn; the Mob ARENA THREE's 12/6zzzl; the Cartel the last) */

function statics() {
  console.log('\n-- static --');
  const L = Y.lessons || [], mod = rd('slices/bohemia_town_yard.js');
  ok('S1 one lesson, by the man: ' + L.map(l => l.name + ' +' + Math.round((l.mult - 1) * 100) + '% next ' + l.fights).join(', ') + '; the module draws the men through the one picker with one place (' + /BohemiaManPicker\.draw\(body, \{[^]*?places: 1,/.test(mod) + '), lists no lessons (' + !/lessons \|\| \[\]\)\.forEach/.test(mod) + ')',
     L.length === 1 && L[0].mult === 1.2 && L[0].fights === 5 && /BohemiaManPicker\.draw\(body, \{[^]*?places: 1,/.test(mod) && !/lessons \|\| \[\]\)\.forEach/.test(mod));
  const { PNG } = (() => { try { return require('pngjs'); } catch (e) { return {}; } })();
  const rows = [];
  for (const n of YARDS) for (const [sh, dir] of [['wide', 'wide'], ['tall', 'tall']]) {
    const slug = n.toLowerCase(), rec = path.join(ROOT, 'records/target/cook_town_screens', dir, 'render', slug + '.json');
    let h = null; try { const m = JSON.parse(fs.readFileSync(rec, 'utf8')); const o = (m.outlines || []).filter(x => x.name === 'yard_train')[0]; h = o ? o.h : null; } catch (e) {}
    rows.push({ n, sh, h });
  }
  const due = rows.filter(r => !OWED_PICTURES[r.n]);
  rows.filter(r => OWED_PICTURES[r.n] && !(r.h >= 2.5)).forEach(r => owed.push('S2 ' + r.n + ' ' + r.sh + ' (the yard ' + (r.h == null ? 'none' : r.h.toFixed(2) + ' m') + '): ' + OWED_PICTURES[r.n]));
  ok('S2 a building in its pictures: the yard\'s scene height, every yard town both shapes: ' + rows.map(r => r.n + ' ' + r.sh + ' ' + (r.h == null ? 'none' : r.h.toFixed(2) + ' m')).join(', '),
     due.length > 0 && due.every(r => r.h != null && r.h >= 2.5));
}

function serve() {
  const types = { '.html': 'text/html', '.js': 'application/javascript', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.ttf': 'font/ttf' };
  const srv = http.createServer((q, s) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
    fs.readFile(f, (e, b) => { if (e) { s.writeHead(404); s.end(); return; } s.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); s.end(b); }); });
  return new Promise(r => srv.listen(0, '127.0.0.1', () => r(srv)));
}

async function pages() {
  const srv = await serve(), PORT = srv.address().port, { chromium } = require('playwright'), b = await chromium.launch(), errs = [];
  const CO = [{ name: 'YOU', look: 'cast_apron', main: true, gear: {}, stats: { hp: 60 } }, { name: 'RAUL BARAJAS', look: 'cast_shortcoat', gear: {}, stats: { hp: 55 } }, { name: 'DESI PIKE', look: 'cast_skirt', gear: {}, stats: { hp: 50 } }];
  const P1 = [], P2 = [], P3 = [], P5 = [], P6 = [], P7 = [], P8 = []; let P4 = null;
  try {
    for (const [sz, vp] of [['phone', { width: 390, height: 844, isMobile: true, hasTouch: true }], ['computer', { width: 1280, height: 800, hasTouch: true }]]) {
      console.log('\n-- the town screen, ' + sz + ' --');
      const ctx = await b.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 1, isMobile: !!vp.isMobile, hasTouch: true });
      const p = await ctx.newPage(); p.on('pageerror', e => errs.push(sz + ': ' + e.message));
      await p.addInitScript(([co]) => { try { if (!sessionStorage.getItem('__w')) { sessionStorage.setItem('__w', 1); localStorage.clear();
        localStorage.setItem('bohemia.company.v1', JSON.stringify(co)); localStorage.setItem('bohemia.climb.v1', JSON.stringify({ YOU: { level: 2 }, 'RAUL BARAJAS': { level: 4 }, 'DESI PIKE': { level: 1 } })); } } catch (e) {} }, [CO]);
      await p.goto('http://127.0.0.1:' + PORT + '/slices/BOHEMIA_SETTLEMENT_SCREEN.html', { waitUntil: 'load' });
      await p.addScriptTag({ url: '/engine/bohemia_home.js' });   /* the one trainer: in the game it is the map's, this page's parent */
      await p.waitForFunction(() => window.BohemiaSettlement && BohemiaSettlement.ready() && window.BohemiaTownYard && BohemiaTownYard.ready() && window.BohemiaManPicker, null, { timeout: 30000 });
      for (const t of FORTS) {
        /* P6, P7: the barber shut over an open gun shop, on somebody else's ground */
        const pl6 = { tier: 'fortress', name: t, mixFor: t, mix: ['smith', 'armourer', 'bar', 'clinic'], shops: ['armourer', 'bar', 'smith', 'clinic'], posts: [] };
        await p.evaluate(pl => BohemiaSettlement.open({ place: pl, traits: [], batteries: 400, held: false }), pl6); await p.waitForTimeout(2600);
        let s6 = null; for (let w = 0; w < 20; w++) { s6 = await p.evaluate(() => { const B = BohemiaSettlement; B.drawMs(1); const D = B.dark(), o = B.order(), f = B._front('barber');
          return { shut: Object.keys(D), barberDark: D.barber === true, patches: f ? f.at.length : null, smithOpen: o.indexOf('smith') >= 0, build: o.indexOf('build') >= 0, old: typeof B.shut === 'function' || typeof B.planks === 'function' }; });
          if (s6.barberDark) break; await p.waitForTimeout(300); }
        P6.push({ w: sz + ' ' + t, good: s6.shut.indexOf('barber') >= 0 && s6.smithOpen && !s6.old, dark: s6.barberDark && s6.patches > 0, say: 'shut ' + s6.shut.join('+') + ', the gun shop open ' + s6.smithOpen + ', the barber\'s front dark ' + s6.barberDark + ' (' + s6.patches + ' patches)' });
        P7.push({ w: sz + ' ' + t, good: !s6.build, say: 'BUILD a door ' + s6.build });
        const yard = YARDS.indexOf(t) >= 0, pl = { tier: 'fortress', name: t, mixFor: t, mix: ['smith', 'armourer', 'bar', 'barber', 'clinic'].concat(yard ? ['train'] : []), shops: ['armourer', 'bar', 'smith', 'barber', 'clinic'].concat(yard ? ['training'] : []), posts: [] };
        await p.evaluate(pl => BohemiaSettlement.open({ place: pl, traits: [], batteries: 400 }), pl); await p.waitForTimeout(2600);
        /* the room a man keeps (EYES' rule 150 at the fit: a man at least 31 points from the next, the screen's own spreadFolk) */
        const st = await p.evaluate(() => { const B = BohemiaSettlement, v = B._view(), L = B.folk(), fing = 31 / v.s, out = { src: B.drawnSrc(), order: B.order() };
          const K = L.filter(q => q.keeper), k = K.filter(q => q.k === 'train')[0], bx = B._raw('train'), ar = B._raw('arena');
          out.keepers = K.map(q => q.k + '@' + Math.round(q.x) + ',' + Math.round(q.y));
          out.pairs = []; K.forEach((a, i) => K.slice(i + 1).forEach(c => { if (Math.abs(a.x - c.x) < fing && Math.abs(a.y - c.y) < fing * .6) out.pairs.push(a.k + '+' + c.k + ' ' + Math.round(Math.abs(a.x - c.x) * v.s) + 'pt'); }));
          if (k && bx) { out.on = k.x >= bx[0] - fing && k.x <= bx[2] + fing && k.y >= bx[1] - fing && k.y <= bx[3] + fing;
            out.near = L.filter(q => q !== k && Math.abs(q.x - k.x) < fing && Math.abs(q.y - k.y) < fing * .6).map(q => q.keeper ? 'keeper ' + q.k : q.crowd ? 'crowd' : q.post ? 'post' : q.crewMan ? 'his man' : 'somebody');
            out.k = { x: k.x, y: k.y }; out.box = bx;
            out.covered = !!(ar && ar[0] < bx[2] && ar[2] > bx[0] && ar[1] < bx[3] && ar[3] > bx[1] && ((Math.min(ar[2], bx[2]) - Math.max(ar[0], bx[0])) * (Math.min(ar[3], bx[3]) - Math.max(ar[1], bx[1]))) > .5 * (bx[2] - bx[0]) * (bx[3] - bx[1])); }
          out.crowd = L.filter(q => q.crowd).length;
          return out; });
        P5.push(sz + ' ' + t + ': ' + (st.pairs.length ? 'ON ONE SPOT ' + st.pairs.join(', ') : 'apart'));
        if (!yard) continue;
        const cov = await p.evaluate(() => { const B = BohemiaSettlement; return { covered: !!(B._covered && B._covered().train), door: B.order().indexOf('train') >= 0, keeper: B.folk().some(q => q.keeper && q.k === 'train') }; });
        if (cov.covered) { P8.push({ w: sz + ' ' + t, good: !cov.door && !cov.keeper, say: 'covered by the pit: a door ' + cov.door + ', a keeper ' + cov.keeper });
          owed.push(sz + ' ' + t + ' (' + st.src + '): the pit\'s picture covers the yard, so it has no door there -> ARENA THREE, rule 548(a) (the pit on its own ground, a place of the town\'s plan)'); continue; }
        P1.push({ w: sz + ' ' + t, good: !!st.on && !st.near.length, say: (st.on ? 'on its ground' : 'OFF its ground ' + JSON.stringify(st.k) + ' box ' + JSON.stringify(st.box)) + (st.near.length ? ', beside ' + st.near.join('/') : ', nobody within a finger') });
        /* P2: a real finger on the building, then on the keeper */
        /* a real finger: the sheet put away first (on a computer the glass re-fits when it goes), the point brought to the glass
           and asked again once it settles, then the tap */
        const tapAt = async where => { await p.evaluate(() => { if (BohemiaSettlement.state.open) BohemiaSettlement._hide(); }); await p.waitForTimeout(400);
          let c = await p.evaluate(where); if (!c) return null; await p.waitForTimeout(300); c = await p.evaluate(where); if (!c) return null;
          await p.touchscreen.tap(c.x, c.y); await p.waitForTimeout(700); return p.evaluate(() => BohemiaSettlement.state.open); };
        const atYard = () => BohemiaSettlement.where('train');
        const atKeeper = () => { const k = BohemiaSettlement.folk().filter(q => q.keeper && q.k === 'train')[0]; return k ? BohemiaSettlement.lookAt(k.x, k.y - BohemiaSettlement.scale().person * .5) : null; };
        const byBuilding = await tapAt(atYard), byKeeper = await tapAt(atKeeper);
        P2.push({ w: sz + ' ' + t, good: byBuilding === 'train' && byKeeper === 'train', say: 'the building opens ' + byBuilding + ', the keeper ' + byKeeper });
        /* P3: every man of the crowd */
        const crowd = await p.evaluate(() => BohemiaSettlement.folk().filter(q => q.crowd).map(q => q.slot));
        const opened = {};
        for (const slot of crowd) {
          const o = await tapAt(new Function('const q = BohemiaSettlement.folk().filter(x => x.crowd && x.slot === ' + slot + ')[0]; return q ? BohemiaSettlement.lookAt(q.x, q.y - BohemiaSettlement.scale().person * .45) : null;'));
          opened[o] = (opened[o] | 0) + 1;
        }
        const shops = Object.keys(opened).filter(o => o !== 'person' && o !== 'null' && o !== 'undefined');
        P3.push({ w: sz + ' ' + t, good: crowd.length > 0 && !shops.length, say: crowd.length + ' in the crowd: ' + JSON.stringify(opened) });
        /* P4: once, on the phone, at the Remnants */
        if (!P4 && t === 'Remnants') {
          await p.evaluate(() => localStorage.removeItem('bohemia.home.trained.v1'));
          await tapAt(atYard);
          const before = await p.evaluate(() => { const b = document.querySelector('#yard-pick .mp-go button.mp-fight'); return { dis: !!(b && b.disabled), txt: b ? b.textContent : '', bats: BohemiaSettlement._bats(), lessons: (window.__TOWN_YARD || {}).lessons, mult: (window.__TOWN_YARD || {}).mult }; });
          await p.tap('#yard-pick .cell[data-pick="RAUL BARAJAS"]'); await p.waitForTimeout(400);
          const mid = await p.evaluate(m => { const b = document.querySelector('#yard-pick .mp-go button.mp-fight'); return { dis: !!(b && b.disabled), txt: b ? b.textContent : '', price: BohemiaTownYard.price('drill', 4, m), said: (document.querySelector('#sbody .say p') || {}).textContent || '' }; }, before.mult);
          await p.tap('#yard-pick .mp-go button.mp-fight'); await p.waitForTimeout(600);
          const after = await p.evaluate(() => ({ bats: BohemiaSettlement._bats(), store: JSON.parse(localStorage.getItem('bohemia.home.trained.v1') || '{}') }));
          await p.tap('#yard-pick .cell[data-pick="RAUL BARAJAS"]').catch(() => {}); await p.waitForTimeout(400);
          const again = await p.evaluate(() => { const b = document.querySelector('#yard-pick .mp-go button.mp-fight'); return { dis: !!(b && b.disabled), txt: b ? b.textContent : '' }; });
          const R = after.store['RAUL BARAJAS'];
          P4 = { good: before.dis && /PICK SOMEBODY/.test(before.txt) && before.lessons === 1 && !mid.dis && /THE LONG DRILL/.test(mid.txt) && mid.txt.indexOf(String(mid.price)) >= 0 && /Raul Barajas/.test(mid.said) && mid.said.indexOf(String(mid.price)) >= 0 && before.bats - after.bats === mid.price && R && R.mult === 1.2 && R.left === 5 && again.dis && /DRILLING/.test(again.txt),
            say: 'before a pick "' + before.txt + '" (off ' + before.dis + '); RAUL: "' + mid.txt + '", the keeper "' + mid.said.slice(0, 70) + '"; paid ' + (before.bats - after.bats) + ' of ' + mid.price + ', kept ' + JSON.stringify(R) + '; picked again "' + again.txt + '" (off ' + again.dis + ')' };
        }
      }
      await ctx.close();
    }
  } finally { await b.close(); srv.close(); }
  const all = (n, L) => ok(n + ': ' + L.map(x => x.w + ' ' + x.say).join(' | '), L.length > 0 && L.every(x => x.good));
  all('P1 the keeper stands at his building', P1);
  all('P2 a real finger on the building and on its keeper opens the yard', P2);
  all('P3 no shop from the crowd', P3);
  ok('P4 one lesson, by the man: ' + (P4 ? P4.say : 'not reached'), !!P4 && P4.good);
  ok('P5 keepers apart in every fortress: ' + P5.join(' | '), P5.length === 10 && P5.every(x => /apart$/.test(x)));
  all('P6 the shut barber upstairs: the gun shop under it open, no shutter or sign of the old look left to call', P6);
  ok('P6 its board upstairs goes dark with its front (WORLD 26\'s patches), nothing drawn on it: ' + P6.filter(x => x.dark).length + ' of ' + P6.length + (P6.some(x => !x.dark) ? ' (not dark: ' + P6.filter(x => !x.dark).map(x => x.w).join(', ') + ')' : ''), P6.length > 0 && P6.every(x => x.dark));
  all('P7 no bare ground is a door: BUILD on somebody else\'s ground', P7);
  ok('P8 a yard another place\'s picture covers has no door and no keeper there (EYES 8 w18: Raul in the crowd by the pit): ' + (P8.map(x => x.w + ' ' + x.say).join(' | ') || 'none covered'), P8.every(x => x.good));
  return errs;
}

(async () => {
  statics();
  if (process.argv[2] !== 'static') { const e = await pages(); ok('Z nothing threw', !e.length, e.slice(0, 3).join(' | ')); }
  owed.forEach(s => console.log('  OWED ' + s));
  console.log('\nTHE YARD IS A BUILDING: ' + pass + ' passed, ' + fail + ' failed' + (owed.length ? ', ' + owed.length + ' OWED (named above)' : ''));
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('  FAIL threw: ' + (e && e.stack || e)); process.exit(1); });
