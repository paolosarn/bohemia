#!/usr/bin/env node
/* EVERY MAN IS SEEN (SEEN ONE 12/14, ask rows 1170 and 1176; Paolo 12/14, twice: 'when i use the formation that people like showed
   up invisible bro was mad strange bro', then on his laptop with a picture of two face chips on a freeway board, the left one over
   nothing: 'look at this invisible guy after the formation template man cmon!!!').
   THE CAUSE (measured by SEEN ONE and MEMORY ONE the same hour, his late save, 1920 x 1080, THE UNDERPASS, a line of the main man
   alone, then EVERYONE: eleven face chips over nothing, for good): a fight that opens on a saved line sends the men it does not stand
   to camp before it loads the people sheets, so theirs were never asked for. MEMORY ONE's BUILD 12/14d asks them
   (__THE_MEN_FROM_CAMP_ARE_DRAWN__); SEEN ONE's __EVERY_MAN_IS_SEEN__ keeps a man's face off the board until his body is drawn.
   THIS GATE stands every saved line on every board kind he fights on, on his laptop (1920 x 1080) and his phone upright (390 x 844)
   (sideways, 844 x 390, leg C), and measures every one of his men ON THE GLASS: the board's own canvas read with him drawn and with only
   his body left out (window.__SEEN_HIDE), three pairs; the pixels that change all three times are his body as the glass shows it,
   after every roof, deck, wall, car and ceiling over him. A man is seen when that is at least SEEN_MIN of his box; his face chip must
   be drawn the same frame, over him. A man off the glass (the camera's business) is counted, not failed.
     P. *** THE PLANT GOES RED *** the fight as it was (window.__CAMP_SHEETS_OLD, MEMORY ONE's plant, and window.__SEEN_PLANT, the
        face that floats) on a fresh page: THE ONE opened, then EVERYONE: the men brought in are not on the glass (his picture);
     C. *** NO FACE OVER NOTHING *** every frame while the brought-in men's sheets come (MEMORY ONE's asks): a face is drawn only over
        a body; planted (window.__SEEN_PLANT) red;
     1. per board and glass: the fight opens on THE ONE (the main man alone); THE THREE; THE SPREAD (a line whose places run off the
        board's middle, so the fight must find each man ground); EVERYONE; THE ONE again with two men brought in from CAMP;
     2. the crew screen's formation with empty front slots (opts.formation, EVERYONE picked);
     3. a fight opened on THE THREE, EVERYONE tapped: all twelve.
   Run: node gates/every_man_is_seen_gate.js [--shoot] [--quick] */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const SHOOT = process.argv.includes('--shoot'), QUICK = process.argv.includes('--quick');
const OUTDIR = path.join(ROOT, 'records/target/seen_one');
let pass = 0, fail = 0;
const leg = (ok, what, why) => { if (ok) pass++; else fail++; console.log((ok ? '  ok   ' : '  FAIL ') + what + (why !== undefined ? '  [' + why + ']' : '')); };
const SEEN_MIN = 0.03;   /* healthy men measured 9.6% to 32.8% of their box on the freeway deck; a man left out is 0 */

const NAMES = ['YOU', 'RAUL', 'MARISOL', 'DEKE', 'TOMMY', 'ANA', 'BIG LOU', 'CHUY', 'REN', 'PEPE', 'NINA', 'OTIS'];
const COMPANY = NAMES.map((n, i) => ({ name: n, level: 1 + (i % 4), main: i === 0 }));
const LINES = { pick: 'l1', next: 4, lines: [
  { id: 'l1', name: 'THE ONE', placed: [] },
  { id: 'l2', name: 'THE THREE', placed: [{ name: 'YOU', line: 0, off: 0 }, { name: 'RAUL', line: 0, off: -1 }, { name: 'ANA', line: 1, off: 1 }] },
  { id: 'l3', name: 'THE SPREAD', placed: [{ name: 'YOU', line: 0, off: 0 }, { name: 'RAUL', line: 0, off: -7 }, { name: 'MARISOL', line: 0, off: 7 }, { name: 'DEKE', line: 1, off: -6 },
    { name: 'TOMMY', line: 1, off: 6 }, { name: 'ANA', line: 0, off: -3 }, { name: 'CHUY', line: 1, off: 3 }, { name: 'REN', line: 1, off: 0 }] }] };
const BASE = { seed: 22, speed: 6, night: false, company: COMPANY };
const FW = (kind) => ({ freeway: { v: 1, district: 'freeway', cell: null, kind: kind === 'interchange' ? 'interchange' : 'deck' }, freewayAsk: { kind: kind } });
/* the boards he fights on: the freeway first (his picture), its four, the insides with their ceilings (FIGHT SCREEN SEVENTEEN's),
   the garage's decks, the tunnels, the casino, a street */
const BOARDS_WIDE = [
  ['FREEWAY DECK', FW('deck')], ['FREEWAY UNDERPASS', FW('underpass')], ['FREEWAY OVERPASS', FW('overpass')], ['FREEWAY INTERCHANGE', FW('interchange')],
  ['PARKING GARAGE', { inside: 'garage' }], ['FLOOD TUNNELS', { inside: 'tunnels' }], ['CASINO FLOOR', { inside: 'casino' }],
  ['HOSPITAL', { inside: 'hospital' }], ['WAREHOUSE', { inside: 'warehouse' }], ['MALL', { inside: 'mall' }], ['A SUBURB STREET', { kind: 'suburb', inside: false, freeway: false }]];
const BOARDS_PHONE = [['FREEWAY DECK', FW('deck')], ['FREEWAY UNDERPASS', FW('underpass')], ['HOSPITAL', { inside: 'hospital' }]];

/* in the fight's page: every man of his who stands, measured on the glass */
function measureInPage(SEEN_MIN) {
  const raf = () => new Promise(r => requestAnimationFrame(() => r())), two = async () => { await raf(); await raf(); };
  const D = window.devicePixelRatio || 1, cv = document.getElementById('cv'), g = cv.getContext('2d');
  const diff = (a, b) => { let n = 0; for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 48) n++; return n; };
  return (async () => {
    const out = [];
    for (const v of FIGHT.standingMen()) {
      window.__SEEN_HIDE = null; await two();
      const b = v._seenBox, F = v._faceBox;
      if (!b) { out.push({ name: v.name, x: v.x, y: v.y, seen: false, why: 'never drawn' }); continue; }
      const chip = !!(F && F.at === b.at), fx = chip ? F.x + F.w / 2 : null, fy = chip ? F.y + F.h : null;
      const bx0 = (b.x - b.h * .4) * D, bx1 = (b.x + b.h * .4) * D, by0 = (b.feet - b.h * 1.02) * D, by1 = (b.feet + b.h * .04) * D;
      const x0 = Math.max(0, Math.floor(bx0)), x1 = Math.min(cv.width, Math.ceil(bx1)), y0 = Math.max(0, Math.floor(by0)), y1 = Math.min(cv.height, Math.ceil(by1));
      const full = (bx1 - bx0) * (by1 - by0), area = Math.max(0, x1 - x0) * Math.max(0, y1 - y0);
      if (area < .35 * full) { out.push({ name: v.name, x: v.x, y: v.y, off: true }); continue; }   /* off the glass (the camera's business, not a hidden man) */
      const rd = () => g.getImageData(x0, y0, x1 - x0, y1 - y0).data;
      /* three pairs, shown then hidden: a pixel is his body only when it changes in all three (a hint, a light or a passing thing
         that crosses his box changes some frames, never the same pixels three times over); noise is what changed between two shown frames */
      const S = [], H = [];
      for (let i = 0; i < 3; i++) { window.__SEEN_HIDE = null; await two(); S.push(rd()); window.__SEEN_HIDE = v.id; await two(); H.push(rd()); }
      window.__SEEN_HIDE = null;
      const ch = (a, b, i) => Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 48;
      let body = 0; for (let i = 0; i < S[0].length; i += 4) if (ch(S[0], H[0], i) && ch(S[1], H[1], i) && ch(S[2], H[2], i)) body++;
      const noise = diff(S[0], S[2]), k = body / area;
      const seen = k >= SEEN_MIN;
      const over = chip && Math.abs(fx - b.x) <= b.h * .3 && fy <= b.feet;
      out.push({ name: v.name, x: v.x, y: v.y, seen: seen, k: +(k * 100).toFixed(1), noise: noise, chip: chip, over: over, sheet: !!b.body, lay: v._layer ? v._layer.n : 0 });
    }
    return out;
  })();
}

/* in the fight's page: every frame for ms, every man of his: a face drawn this frame (its box stamped with his body's frame) over no
   body is astray; a man whose body is not in yet waited */
function watchFaces(ms) {
  return new Promise(done => { const t0 = performance.now(); const r = { frames: 0, astray: 0, waited: 0, drawn: 0, who: [] };
    const step = () => { r.frames++;
      FIGHT.standingMen().forEach(v => { const b = v._seenBox, F = v._faceBox; if (!b) return;
        if (!b.body) r.waited++;
        if (F && F.at === b.at && !b.body) { r.astray++; if (r.who.indexOf(v.name) < 0) r.who.push(v.name); } });
      if (performance.now() - t0 < ms) requestAnimationFrame(step);
      else { r.drawn = FIGHT.standingMen().filter(v => v._seenBox && v._seenBox.body).length; done(r); } };
    requestAnimationFrame(step); });
}

async function main() {
  const { open } = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const t0 = Date.now();
  const say = (rs) => rs.filter(r => !r.off && !(r.seen && r.chip && r.over)).map(r => r.name + '@' + r.x + ',' + r.y + (r.why ? ' ' + r.why : ' body ' + r.k + '% noise ' + r.noise + (r.sheet ? '' : ' NO SHEET') + (r.chip ? (r.over ? '' : ' chip astray') : ' no chip'))).join('; ');
  const good = (rs) => rs.length > 0 && rs.every(r => r.off || (r.seen && r.chip && r.over));
  for (const profile of QUICK ? ['widescreen'] : ['widescreen', 'phone_portrait', 'phone_landscape']) {
    const plant = profile === 'widescreen';
    const ARM = 'window.FIGHT_OPTS=' + JSON.stringify(Object.assign({}, BASE, FW('underpass'))) + ';' + (plant ? 'window.__CAMP_SHEETS_OLD=1;window.__SEEN_PLANT=1;' : '') +
      "try{localStorage.setItem('bohemia.lines.v1'," + JSON.stringify(JSON.stringify(LINES)) + ");localStorage.removeItem('bohemia.fight.formation.v1')}catch(e){}";
    const d = await open({ file: 'BOHEMIA_FIGHT.html', bare: true, arm: ARM, profile: profile });
    const p = d.page, perr = [];
    p.on('pageerror', e => perr.push(String(e.message || e)));
    const ev = (f, a) => p.evaluate(f, a);
    const until = async (fn, ms, arg) => { const t = Date.now(); while (Date.now() - t < ms) { if (await p.evaluate(fn, arg).catch(() => false)) return true; await p.waitForTimeout(100); } return false; };
    const ready = () => until(() => typeof FIGHT_UI !== 'undefined' && !!FIGHT_UI.board && FIGHT.S.deploy && performance.now() > FIGHT_UI.openUntil, 60000);
    const settle = async () => { await until(() => FIGHT.standingMen().every(v => !!FIGHT_UI.imgs['fight_rig/' + lookOf(v).file]), 10000); await p.waitForTimeout(300); };
    const measure = () => ev(measureInPage, SEEN_MIN);
    const lines = (pick) => ev(([L, pk]) => { const s = JSON.parse(L); s.pick = pk; localStorage.setItem('bohemia.lines.v1', JSON.stringify(s)); localStorage.removeItem('bohemia.fight.formation.v1'); }, [JSON.stringify(LINES), pick]);
    const restart = (o) => ev(o => { FIGHT_UI.auto = false; window.FIGHT_OPTS = o; return start(); }, o);
    const shot = async (name) => { if (!SHOOT) return; fs.mkdirSync(OUTDIR, { recursive: true }); await p.screenshot({ path: path.join(OUTDIR, name), type: name.endsWith('.jpg') ? 'jpeg' : 'png', quality: name.endsWith('.jpg') ? 82 : undefined }); };
    try {
      leg(await ready(), profile + ': the fight loads and waits for his line');
      /* ---- P ---- */
      if (plant) {
        const o = await ev(() => ({ line: FIGHT.S.lineId, stand: FIGHT.standingMen().length, plant: !!window.__SEEN_PLANT }));
        await ev(() => FIGHT.lineUse('everyone')); await p.waitForTimeout(2500);
        const rs = await measure(), lost = rs.filter(r => !r.off && !r.seen).length;
        leg(o.plant && o.line === 'l1' && o.stand === 1 && lost >= 10, 'P *** THE PLANT GOES RED *** the before on a fresh page: THE ONE, then EVERYONE: ' + lost + ' of ' + rs.length + ' men not on the glass (his picture)', say(rs).slice(0, 300));
        await shot('SEEN_ONE_BEFORE_THE_PLANT_LAPTOP.jpg');
        /* C planted: the sheets now asked (MEMORY ONE's fix on), the face still floating while they come */
        await ev(() => { delete window.__CAMP_SHEETS_OLD; });
        const cp = await ev(watchFaces, 3000);
        leg(cp.astray > 0, 'C *** NO FACE OVER NOTHING, PLANTED *** the face that floated (window.__SEEN_PLANT) is caught: ' + cp.astray + ' faces drawn over no body in ' + cp.frames + ' frames', JSON.stringify(cp));
        await ev(() => { delete window.__SEEN_PLANT; });
      } else {
        /* C: a fresh page, the fight opened on THE ONE, EVERYONE tapped: every frame while their sheets come */
        const o = await ev(() => ({ line: FIGHT.S.lineId, stand: FIGHT.standingMen().length }));
        await ev(() => FIGHT.lineUse('everyone'));
        const c = await ev(watchFaces, 4000);
        leg(o.line === 'l1' && o.stand === 1 && c.astray === 0 && c.drawn >= 11, 'C *** NO FACE OVER NOTHING *** ' + profile + ': THE ONE, then EVERYONE: in ' + c.frames + ' frames while the sheets came, no face over no body; ' + c.drawn + ' of 12 men drawn by the end' + (c.waited ? ' (' + c.waited + ' man-frames waited, face and all)' : ' (the sheets were already in: nothing waited)'), JSON.stringify(c));
      }
      /* ---- 1 ---- */
      /* sideways the bare page squeezes the board under its old bar (zoom 0.13: a man's face covers the man behind him, a layout the game
         never shows; his sideways phone is checked through the demo, records/BOHEMIA_SEEN_ONE_EVERY_MAN_IS_SEEN_12_14_26.md s3): C only */
      const SIDE = profile === 'phone_landscape';
      const boards = QUICK ? BOARDS_WIDE.slice(0, 2) : profile === 'widescreen' ? BOARDS_WIDE : SIDE ? [] : BOARDS_PHONE;
      for (const [label, cfg] of boards) {
        await lines('l1');
        await restart(Object.assign({}, BASE, cfg));
        if (!(await ready())) { leg(false, profile + ' ' + label + ': the fight loads'); continue; }
        const board = await ev(() => FIGHT.S.board);
        const steps = [['opens on THE ONE', null], ['THE THREE', 'l2'], ['THE SPREAD', 'l3'], ['EVERYONE', 'everyone'], ['THE ONE + two from CAMP', 'camp']];
        for (const [what, id] of steps) {
          if (id === 'camp') await ev(() => { FIGHT.lineUse('l1'); FIGHT.S.camp.slice(0, 2).forEach(u => FIGHT.fromCamp(u)); });
          else if (id) await ev(i => FIGHT.lineUse(i), id);
          await settle();
          const rs = await measure(), on = rs.filter(r => !r.off).length;
          leg(good(rs), '1 ' + profile + ' ' + label + ' (' + board + '), ' + what + ': ' + on + ' of ' + rs.length + ' men on the glass under their chips' + (on < rs.length ? ' (' + (rs.length - on) + ' off the glass)' : ''),
            good(rs) ? 'least body ' + Math.min.apply(null, rs.filter(r => !r.off).map(r => r.k)) + '% of his box' : say(rs).slice(0, 400));
          if (SHOOT && id === 'everyone' && /UNDERPASS/.test(label)) await shot('SEEN_ONE_AFTER_EVERYONE_' + profile.toUpperCase() + '.jpg');
        }
      }
      /* ---- 2 ---- */
      if (!SIDE) {
        await lines('everyone');
        const formation = { front: [null, null, null, null, 0, null, null, null, null], back: [1, 2, 3, 4, 5, null, null, null, null] };
        await restart(Object.assign({}, BASE, FW('deck'), { formation: formation }));
        await ready(); await settle();
        const rs = await measure(), st = await ev(() => FIGHT.standingMen().length);
        leg(st === 12 && good(rs), '2 ' + profile + ' the crew screen\'s formation, empty front slots: ' + rs.filter(r => !r.off).length + ' of ' + st + ' men on the glass under their chips', good(rs) ? undefined : say(rs).slice(0, 400));
      }
      /* ---- 3 ---- */
      if (!SIDE) {
        await lines('l2');
        await restart(Object.assign({}, BASE, FW('underpass')));
        await ready();
        const o = await ev(() => FIGHT.standingMen().length);
        await ev(() => FIGHT.lineUse('everyone')); await settle();
        const rs = await measure();
        leg(o === 3 && rs.length === 12 && good(rs), '3 ' + profile + ' a fight opened on THE THREE, EVERYONE tapped: ' + rs.filter(r => !r.off).length + ' of 12 men on the glass under their chips', good(rs) ? undefined : say(rs).slice(0, 400));
      }
      leg(perr.length === 0, profile + ': no page error', perr.slice(0, 2).join(' | '));
    } catch (e) { leg(false, profile + ': the run finished', String(e).slice(0, 300)); }
    await d.close();
  }
  console.log('\nEVERY MAN IS SEEN: ' + pass + ' passed, ' + fail + ' failed (' + Math.round((Date.now() - t0) / 1000) + ' s)');
  process.exit(fail ? 1 : 0);
}
main().catch(e => { console.error(e); process.exit(1); });
