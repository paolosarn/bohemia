#!/usr/bin/env node
/* THE DEAD FALL WITH THEIR ARMOUR ON  (RIG ONE [armour falls], VAMILY rule 578, Paolo 12/7, his screenshot
   records/paolo_screens/BOHEMIA_PAOLO_DEAD_MANS_ARMOUR_FLOATS_12_7_26.jpg: 'Look at this bro, when mfs die their armor floats above
   them, so fucking bad'; records/BOHEMIA_RIG_ONE_THE_DEAD_FALL_WITH_THEIR_ARMOUR_ON_12_7_26.md).

   578(b): when anyone dies, everything he wears falls WITH him, drawn on the fallen body in the same pose, every frame of the fall
   and after; nothing he wore is left standing or floating. 578(c): in a seeded fight, every death leaves no worn piece drawn upright
   or above the body, at a phone's size and a laptop's, with a picture.

   MEASURED ON THE GLASS, never on the module's word. On the fight's own page (seed 7), his company each in a helmet and a vest (four
   kinds of each, so several pieces are tried), theirs dressed the way a champion is seen dressed (seenWearing). For a fallen man the
   frame is drawn twice at one frozen instant, his pieces on and off (BohemiaWear.off); the pixels that change are WHAT HE WEARS (A).
   (only these men's pieces are stood down for the second drawing: the fight's call into the armour module, wearOver, held for them).
   His BODY (B) is his own cell drawn alone where the fight lays it (his rig sheet, his fall's key, his feet on his tile: the fight's
   own placement, read off the rig, not off the armour module). Then, for each fallen man:
     ON HIM      A lies on B (B grown by two of his pixels) as much as it did when he stood (a car door is wider than a man),
                 85% always enough, 60% never; and 97% of A within a helmet's dome of his outline: nothing in the air beside or
                 over him (a man a quarter hidden behind a house in front of him is judged by what shows: the dome test, not the
                 share; his whole man drawn and left out tells where he shows)
     NOT ABOVE   A's top is not above B's top by more than a helmet's dome over a skull: nothing stands up off a man lying down
     NOT UPRIGHT a man lying flat across the glass (his long way within 25 degrees of level): A stands no taller than 1.3 times as
                 wide as it is (his vest and helmet laid along him, never stood up on him)
     HEAD END    A's middle lies toward his head from B's middle (four of his pixels' slack: a man curled small at the fall's
                 second key is nearly all chest) (his head lies at his facing + 4: the rig's fall puts him on his back, head away
                 from the man he faced): his helmet and vest on his head and chest, never on his legs
     WITH HIM    A is there: what he wore did not vanish (a quarter of what he wore standing, at least: a vest seen from behind
                 and a man foreshortened by the camera are smaller)
   LEGS, each at the phone's size (390 x 844, 3 pixels a point) and the laptop's (1366 x 768):
     F1 THE EIGHT WAYS HE FALLS: eight of his men, each on a tile of his own, each turned one way (S SE E NE N NW W SW) and struck
        dead; measured at the fall's second key (he goes over), its third (he lands) and lying after (two seconds on)
     F2 THE SLOW DEVICE: F1 again with the pictures read off the thread (BohemiaWear.offThread: the phone's way after two slow reads;
        the way his screenshot was made: a packed fight sheet the browser would not cut was read as nothing, and nothing wore his
        pieces where he stood)
     F3 A REAL FIGHT: the same seed played on AUTO, the rules killing whom they kill: every dressed man who dies or is struck down,
        once his fall has played, measured where he lies (at least three deaths, or the gate says the fight gave too few)
     F4 THE CRAWL: a man of his struck down who lives, dragging himself away: what he wears drags with him (A on B, the crawl's own
        cell where the fight lays it)
     F5 nothing threw
   PLANTED (the phone, F1's measure): the old way switched back on (BohemiaWear.lieOff: a fallen man dressed as if he stood): the
   gate sees pieces off him or above him.
   node gates/the_dead_fall_with_their_armour_on_gate.js [--legs=F1,F2,F3,F4] [--phone-only|--laptop-only] */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.dirname(__dirname);
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.css': 'text/css', '.jpg': 'image/jpeg' };
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined ? '  [' + x + ']' : '')); };
const LEGS = (process.argv.find(a => a.startsWith('--legs=')) || '--legs=F1,F2,F3,F4').slice(7).split(',');
const PROFILES = {
  phone: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, hasTouch: true, isMobile: true },
  laptop: { viewport: { width: 1366, height: 768 }, deviceScaleFactor: 1, hasTouch: false, isMobile: false } };
const ONLY = process.argv.includes('--phone-only') ? 'phone' : process.argv.includes('--laptop-only') ? 'laptop' : '';
/* four helmets and four body pieces (armor.json rows, records/target/bb/armour_looks.json classes): a police riot helmet and a police
   vest; an army steel pot and a car door strapped on; a welder's mask and a plated jacket; a motorcycle helmet and full riot armour */
const DRESS = [['nasal_helmet', 'basic_mail_shirt'], ['kettle_hat', 'coat_of_plates'], ['crude_faceguard_helmet', 'leather_scale_armor'], ['closed_scrap_metal_helmet', 'footman_s_armor']];
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function until(p, fn, a, ms) { const t = Date.now(); for (;;) { try { const v = await p.evaluate(fn, a); if (v) return v; } catch (e) {} if (Date.now() - t > (ms || 30000)) return null; await sleep(250); } }
function serve() {
  const srv = http.createServer((rq, rs) => {
    const f = path.join(ROOT, decodeURIComponent(rq.url.split('?')[0]).replace(/^\/+/, ''));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; return rs.end(); }
    rs.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream'); rs.setHeader('content-length', fs.statSync(f).size);
    if (rq.method === 'HEAD') return rs.end();
    fs.createReadStream(f).pipe(rs);
  });
  return new Promise(r => srv.listen(0, '127.0.0.1', () => r(srv)));
}
async function company(b, base, errs) {
  const ctx = await b.newContext(PROFILES.laptop);
  await ctx.addInitScript(() => { try { ['bohemia.company.v1', 'bohemia.company.line.v1', 'bohemia.hired.v1', 'bohemia.climb.v1', 'bohemia.bag.v1'].forEach(k => localStorage.removeItem(k)); } catch (e) {} });
  const p = await ctx.newPage(); p.on('pageerror', e => errs.push('crew: ' + e.message));
  await p.goto(base + '/slices/BOHEMIA_ROSTER_SCREEN.html', { waitUntil: 'load' });
  await until(p, () => window.BohemiaRosterScreen && BohemiaRosterScreen.state.crew.length > 0 && window.BohemiaWear && BohemiaWear.ready(), null, 60000);
  const co = await p.evaluate(D => { const S = BohemiaRosterScreen.state;
    S.crew.forEach((m, i) => { const d = D[i % D.length]; m.gear.head = BohemiaRoster.itemOf('head', d[0]) || BohemiaRoster.itemOf('head', D[0][0]); m.gear.body = BohemiaRoster.itemOf('body', d[1]) || BohemiaRoster.itemOf('body', D[0][1]); });
    return BohemiaRoster.company(S.crew); }, DRESS);
  await ctx.close();
  return co;
}
async function openFight(b, base, co, prof, errs, opts) {
  const ctx = await b.newContext(PROFILES[prof]);
  const p = await ctx.newPage(); p.on('pageerror', e => errs.push(prof + ' fight: ' + e.message));
  await p.addInitScript(([c, o]) => { window.FIGHT_OPTS = Object.assign({ seed: 7, speed: 1, company: c.slice(0, 12) }, o || {}); }, [co, opts || null]);
  await p.goto(base + '/slices/BOHEMIA_FIGHT.html', { waitUntil: 'load' });
  await until(p, () => typeof FIGHT !== 'undefined' && FIGHT.S && FIGHT.S.units && FIGHT.S.units.length > 0 && window.BohemiaWear && BohemiaWear.ready(), null, 120000);
  await until(p, () => Object.keys(BohemiaWear.seen.fight || {}).some(k => /^head:/.test(k) && BohemiaWear.seen.fight[k] > 10), null, 60000);
  /* theirs dressed the way a champion is seen dressed (drawn only, never weighed) */
  await p.evaluate(D => { FIGHT.S.units.filter(v => v.side === 'them' && !v.beast && !v.machine && !v.ghost).forEach((v, i) => { const d = D[(i + 1) % D.length]; v.seenWearing = { head: d[0], body: d[1] }; }); }, DRESS);
  await sleep(1500);
  return { ctx, p };
}

/* ---- the measure, in the page: one frozen instant drawn twice (his pieces on, then off), and his own cell alone ---- */
const MEASURE = function (arg) {
  const ids = arg.ids, K = arg.k, keyMs = beatMs() / DB.rig.keys_per_beat, T = performance.now(), pn = performance.now;
  const keep = {}; ids.forEach(id => { const v = FIGHT.byId(id); keep[id] = v._fallAt; if (K !== null) v._fallAt = T - (K + 0.5) * keyMs; });
  const glass = cx.canvas, W = glass.width, H = glass.height;
  const boxes = {}, bodies = {};
  performance.now = function () { return T; };
  let on, off, bare;
  const w0 = wearOver, b0 = blitMan;
  try {
    draw(T);   /* the camera settles on this instant first (a glide steps by the clock, and the clock is held) */
    ids.forEach(id => {
      const v = FIGHT.byId(id), L = lookOf(v), s = rigScale() * bodyK(v);
      const X = sx((dx(v) + .5) * UI.tw), feet = sy((dy(v) + .9) * UI.th);
      const ox = Math.round(X * DPR) - L.foot[0] * s, oy = Math.round(feet * DPR) - L.foot[1] * s;
      /* his own cell: the crawl's when he crawls (its drawing, read back off the fight's note of it), else his pose's on his sheet */
      let cell = null;
      const ca = UI.crawlAt && UI.crawlAt[id], CK = window.BohemiaCrawl;
      if (arg.crawl && ca && CK) { const c = CK.at(L._key, ca.key, ca.face); if (c) cell = { img: c.img, x: c.x, y: c.y, w: c.w, h: c.h, X: ox + (c.dx + c.sx) * s, Y: oy + (c.dy + c.sy) * s }; }
      if (!cell) { const p = poseOf(v, T); cell = { img: UI.imgs['fight_rig/' + L.file] || sheetOf(v), x: p.col * L.w, y: (v._face || 0) * L.h, w: L.w, h: L.h, X: ox, Y: oy, clip: p.clip }; }
      const bx = Math.max(0, Math.floor(cell.X - cell.w * s * .6)), by = Math.max(0, Math.floor(cell.Y - cell.h * s * .6));
      const bw = Math.min(W - bx, Math.ceil(cell.w * s * 2.2)), bh = Math.min(H - by, Math.ceil(cell.h * s * 2.2));
      boxes[id] = [bx, by, bw, bh, s];
      const sc = document.createElement('canvas'); sc.width = bw; sc.height = bh;
      const g = sc.getContext('2d'); g.imageSmoothingEnabled = false;
      g.drawImage(cell.img, cell.x, cell.y, cell.w, cell.h, Math.round(cell.X - bx), Math.round(cell.Y - by), cell.w * s, cell.h * s);
      bodies[id] = g.getImageData(0, 0, bw, bh).data; sc.width = 0;
    });
    draw(T); on = cx.getImageData(0, 0, W, H).data;
    /* off for one man at a time (the fight's own call into the armour module, wearOver, stood down for him alone): his neighbours'
       pieces, standing or fallen, stay in both drawings and never count as his */
    off = {}; bare = {};
    ids.forEach(id => { const [bx, by, bw, bh] = boxes[id];
      wearOver = function (v) { return v.id === id ? false : w0.apply(this, arguments); };
      draw(T); off[id] = cx.getImageData(bx, by, bw, bh).data; wearOver = w0;
      /* and the whole man left out (his body and what he wears; his pool stays): where his body shows at all, behind a house or not */
      blitMan = function (v) { return v.id === id ? undefined : b0.apply(this, arguments); };
      draw(T); bare[id] = cx.getImageData(bx, by, bw, bh).data; blitMan = b0; });
  } finally { wearOver = w0; blitMan = b0; performance.now = pn; ids.forEach(id => { const v = FIGHT.byId(id); if (K !== null) v._fallAt = keep[id]; }); }
  const out = {};
  ids.forEach(id => {
    const [bx, by, bw, bh, s] = boxes[id], B = bodies[id], O = off[id], N = bare[id], grow = Math.max(2, Math.round(2 * s)), dome = Math.round(0.4 * 25 * s) + grow;
    /* his outline grown by two of his pixels (inB) and by a helmet's dome over a skull (nearB) */
    const inB = new Uint8Array(bw * bh), nearB = new Uint8Array(bw * bh);
    let bt = Infinity, bn = 0, shows = 0;
    for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) { const j = (y * bw + x) * 4; if (B[j + 3] < 128) continue; bn++; if (y < bt) bt = y;
      if (Math.abs(O[j] - N[j]) + Math.abs(O[j + 1] - N[j + 1]) + Math.abs(O[j + 2] - N[j + 2]) > 24) shows++;
      for (let yy = Math.max(0, y - dome); yy <= Math.min(bh - 1, y + dome); yy++) for (let xx = Math.max(0, x - dome); xx <= Math.min(bw - 1, x + dome); xx++) {
        nearB[yy * bw + xx] = 1; if (Math.abs(yy - y) <= grow && Math.abs(xx - x) <= grow) inB[yy * bw + xx] = 1; } }
    let an = 0, aon = 0, anear = 0, at = Infinity;
    const SA = [0, 0, 0, 0, 0, 0], SB = [0, 0, 0, 0, 0, 0];   /* n, x, y, xx, yy, xy of his pieces' pixels and of his body's */
    const add = (S, x, y) => { S[0]++; S[1] += x; S[2] += y; S[3] += x * x; S[4] += y * y; S[5] += x * y; };
    for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) { const i = ((by + y) * W + bx + x) * 4, j = (y * bw + x) * 4;
      if (B[j + 3] >= 128) add(SB, x, y);
      if (Math.abs(on[i] - O[j]) + Math.abs(on[i + 1] - O[j + 1]) + Math.abs(on[i + 2] - O[j + 2]) > 24) { an++; add(SA, x, y); if (inB[y * bw + x]) aon++; if (nearB[y * bw + x]) anear++; if (y < at) at = y; } }
    /* the middle and the long way of a set of pixels (the eigenvector of their spread) and how long it is against how wide */
    const shape = S => { if (S[0] < 12) return null; const mx = S[1] / S[0], my = S[2] / S[0], vx = S[3] / S[0] - mx * mx, vy = S[4] / S[0] - my * my, c = S[5] / S[0] - mx * my;
      const a = 0.5 * Math.atan2(2 * c, vx - vy), t = (vx + vy) / 2, d = Math.sqrt(Math.max(0, (vx - vy) * (vx - vy) / 4 + c * c));
      return { mx, my, a, vx, vy, long: (t + d) / Math.max(1e-6, t - d) }; };
    const sa = shape(SA), sb = shape(SB), v = FIGHT.byId(id), a = BohemiaWear.at[id];
    /* fallen past the fall's first key (the knees go): his head lies at his facing + 4 on the glass (the rig puts him on his back, his
       head away from the man he faced; the crawl faces that way too, head first) */
    const keyNow = v._fallAt === undefined ? -1 : K !== null ? K : Math.floor((T - v._fallAt) / keyMs);
    const fallen = (v.dead || v.down) && keyNow >= 1;
    const LV = [[0, 1], [1, 0.7], [1, 0], [1, -0.7], [0, -1], [-1, -0.7], [-1, 0], [-1, 0.7]], hv = LV[((v._face || 0) + 4) % 8];
    let tall = null, headSide = null;
    if (fallen && sa && sb) {
      /* a man lying flat across the glass (his long way within 25 degrees of level): how tall his pieces stand against how wide */
      const lvl = Math.abs(Math.sin(sb.a)); if (sb.long >= 3 && lvl <= Math.sin(25 * Math.PI / 180)) tall = Math.round(Math.sqrt(sa.vy / Math.max(1e-6, sa.vx)) * 100) / 100;
      const hn = Math.hypot(hv[0], hv[1]); headSide = Math.round(((sa.mx - sb.mx) * hv[0] + (sa.my - sb.my) * hv[1]) / hn * 10) / 10;
    }
    out[id] = { face: v._face, body: bn, armour: an, onHim: an ? aon / an : 1, near: an ? anear / an : 1, hidden: bn ? Math.round((1 - shows / bn) * 100) / 100 : 0,
      above: at === Infinity || bt === Infinity ? 0 : bt - at, grow: grow, dome: dome,
      tall: tall, headSide: headSide, feetSlack: Math.round(4 * s * 10) / 10, fallen: fallen, lie: a && a.lie !== undefined ? a.lie : null, ang: a ? a.ang : null, name: v.name, side: v.side };
  });
  return out;
};
/* standing (st, the same man measured on his feet first) is the ruler for how much of his pieces hangs past his own outline (a car
   door is wider than a man): a fallen man may hang over no more than he did standing (five points' slack), never under 60% on him,
   and 85% is always enough; with no ruler (a real fight's dead), 75%. A man a quarter or more hidden behind something drawn in front
   of him (a house south of where he lies) is judged by what shows: what shows of his pieces is near him and not above him, on his
   head end and not upright; how much of them shows is the house's business */
function judge(r, st) {
  const bad = [];
  for (const [id, m] of Object.entries(r)) {
    const s0 = st && st[id], need = Math.max(30, Math.round((s0 ? s0.armour : 0) / 4)), seen = m.hidden < 0.25;
    const onNeed = s0 ? Math.max(0.6, Math.min(0.85, s0.onHim - 0.05)) : 0.75, who = id + ' (face ' + m.face + (seen ? '' : ', ' + Math.round(m.hidden * 100) + '% of him hidden') + ')';
    if (!m.body) { bad.push(id + ' no body drawn to measure'); continue; }
    if (m.armour < (seen ? need : 1)) { bad.push(who + ' wears nothing: ' + m.armour + ' px < ' + need); continue; }
    if (seen && m.onHim < onNeed) bad.push(who + ' ' + Math.round((1 - m.onHim) * 100) + '% of his pieces off him');
    if (m.near < 0.97) bad.push(who + ' ' + Math.round((1 - m.near) * 100) + '% of his pieces farther off him than a helmet\'s dome');
    if (m.above > m.dome) bad.push(who + ' pieces ' + m.above + ' px above his body (a helmet\'s dome is ' + m.dome + ')');
    if (m.tall !== null && m.tall > 1.3) bad.push(who + ' pieces stand upright on a man lying flat (' + m.tall + ' as tall as wide)');
    if (m.headSide !== null && m.headSide < -m.feetSlack) bad.push(who + ' pieces on his feet end (' + m.headSide + ' px toward his head)');
  }
  return bad;
}
const worst = r => { const v = Object.values(r), al = v.map(m => m.tall).filter(x => x !== null), hs = v.map(m => m.headSide).filter(x => x !== null);
  return 'on him >= ' + Math.round(Math.min(...v.map(m => m.onHim)) * 100) + '%, above <= ' + Math.max(...v.map(m => m.above)) + ' px, pieces ' + Math.min(...v.map(m => m.armour)) + '..' + Math.max(...v.map(m => m.armour)) + ' px'
    + (al.length ? ', on a man lying flat as tall as wide <= ' + Math.max(...al) : '') + (hs.length ? ', toward his head >= ' + Math.min(...hs) + ' px' : ''); };

/* eight of his men, each laid on a tile of his own on the glass and turned one way; returns their ids and what each wears standing */
async function eight(p) {
  return p.evaluate(MS => {
    const S = FIGHT.S, r = cx.canvas.getBoundingClientRect(), taken = [];
    const mine = S.units.filter(v => v.side === 'you' && FIGHT.onField(v) && (v.headRow || v.bodyRow)).slice(0, 8), ids = mine.map(v => v.id);
    const near = (x, y) => S.units.some(u => !ids.includes(u.id) && (FIGHT.onField(u) || u.dead || u.down) && Math.max(Math.abs(u.x - x), Math.abs(u.y - y)) <= 2) || taken.some(t => Math.max(Math.abs(t[0] - x), Math.abs(t[1] - y)) <= 2);
    const shown = (x, y) => { const X = sx((x + .5) * UI.tw), Y = sy((y + .9) * UI.th), h = manH(); return X > h && X < r.width - h && Y > h * 1.4 && Y < r.height - h * .6; };
    mine.forEach((v, i) => { let best = null;
      for (let y = 0; y < S.h && !best; y++) for (let x = 0; x < S.w && !best; x++) if (FIGHT._t.passable(x, y) && !near(x, y) && shown(x, y)) best = [x, y];
      if (best) { v.x = best[0]; v.y = best[1]; taken.push(best); }
      UI.drag = null; });
    return ids;
  });
}
/* struck dead where he lies, the i-th turned the i-th way (turned in the same instant: a standing man turns to his nearest foe) */
async function kill(p, ids) { await p.evaluate(ids => ids.forEach((id, i) => { const v = FIGHT.byId(id); v._face = i % 8; v.dead = true; v.seenFall = true; v._fallAt = performance.now(); }), ids); }

async function eightWays(p, label, plantOnly) {
  const ids = await eight(p);
  await sleep(1500);
  const standing = await p.evaluate(MEASURE, { ids, k: null });   /* standing: what each wears, his crown, his overhang: the ruler */
  await kill(p, ids);
  const res = {};
  for (const k of [1, 2]) res['key ' + (k + 1)] = await p.evaluate(MEASURE, { ids, k });
  await sleep(2500);
  res.lying = await p.evaluate(MEASURE, { ids, k: null });
  if (process.argv.includes('--verbose')) for (const [when, r] of Object.entries(Object.assign({ standing }, res))) console.log('    ' + label + ' ' + when + ': ' + Object.entries(r).map(([id, m]) => id + ' f' + m.face + ' on ' + Math.round(m.onHim * 100) + '% up ' + m.above + ' near ' + Math.round(m.near * 100) + '% hid ' + m.hidden + ' tall ' + m.tall + ' head ' + m.headSide + ' ' + m.armour + '/' + m.body).join(' | '));
  if (plantOnly) return { res, standing, ids };
  for (const [when, r] of Object.entries(res)) {
    const bad = judge(r, standing);
    ok(label + ': the eight ways he falls, ' + (when === 'lying' ? 'lying after' : 'the fall\'s ' + when) + ': his pieces on him, none above him, none gone', bad.length === 0,
      bad.length ? bad.slice(0, 4).join('; ') : Object.keys(r).length + ' men; ' + worst(r));
  }
  return { res, standing, ids };
}

(async () => {
  const srv = await serve(), base = 'http://127.0.0.1:' + srv.address().port;
  const { chromium } = require('playwright');
  const b = await chromium.launch();
  const errs = [];
  try {
    const co = await company(b, base, errs);
    for (const prof of ['phone', 'laptop']) {
      if (ONLY && ONLY !== prof) continue;
      console.log('\n' + prof);
      if (LEGS.includes('F1')) {
        const f = await openFight(b, base, co, prof, errs);
        await eightWays(f.p, 'F1 ' + prof);
        await f.ctx.close();
      }
      if (LEGS.includes('F2')) {
        const f = await openFight(b, base, co, prof, errs);
        await f.p.evaluate(() => { BohemiaWear.offThread = true; });
        await eightWays(f.p, 'F2 ' + prof + ' (the slow device: read off the thread)');
        const rd = await f.p.evaluate(() => BohemiaWear.readsOffThread());
        ok('F2 ' + prof + ': the slow device read every fight cell it was given (a picture the browser would not cut is read on the thread, never left as nothing)', rd.on && rd.landed + rd.refused >= rd.asked - 2 && (rd.refused === 0 || rd.here > 0),
          rd.asked + ' asked off the thread, ' + rd.landed + ' landed, ' + rd.refused + ' refused and read here (' + rd.here + ' reads, ' + rd.hereMs + ' ms in all, ' + (rd.here ? Math.round(rd.hereMs / rd.here * 10) / 10 : 0) + ' ms each)');
        await f.ctx.close();
      }
      if (prof === 'phone' && LEGS.includes('F1')) {
        const f = await openFight(b, base, co, prof, errs);
        await f.p.evaluate(() => { BohemiaWear.lieOff = true; });
        const r = await eightWays(f.p, 'PLANTED', true);
        const bad = [].concat(...Object.values(r.res).map(x => judge(x, r.standing)));
        ok('PLANTED: the old way (a fallen man dressed as if he stood): the gate sees pieces off him or above him', bad.length > 0, bad.length + ' found, e.g. ' + bad.slice(0, 2).join('; '));
        await f.ctx.close();
      }
      if (LEGS.includes('F3')) {
        const f = await openFight(b, base, co, prof, errs, { speed: 4 });
        await f.p.evaluate(() => { try { if (FIGHT.S.deploy) fightNow(); } catch (e) {} FIGHT_UI.auto = true; });
        const seen = new Set(), results = {};
        const t0 = Date.now();
        while (Date.now() - t0 < 150000 && seen.size < 4) {
          const fell = await f.p.evaluate(() => FIGHT.S.units.filter(v => (v.dead || v.down) && v._fallAt !== undefined && (v.side === 'you' || v.seenFall) && !v.beast && !v.machine && !v.ghost
            && BohemiaWear.of(v) && (BohemiaWear.of(v).head || BohemiaWear.of(v).body) && performance.now() - v._fallAt > beatMs() * 3).map(v => v.id));
          const fresh = fell.filter(id => !seen.has(id));
          if (fresh.length) { const r = await f.p.evaluate(MEASURE, { ids: fresh, k: null }); fresh.forEach(id => { seen.add(id); results[id] = r[id]; }); }
          if (await f.p.evaluate(() => FIGHT.S.over)) break;   /* the board rests under the end screen: what fell is measured above */
          await sleep(700);
        }
        const bad = judge(results, null);
        ok('F3 ' + prof + ': a real fight (seed 7 on AUTO): every dressed man who fell lies in his pieces, none off him, none above him', seen.size >= 3 && bad.length === 0,
          seen.size + ' fell (' + Object.values(results).map(m => m.side + ' ' + m.name + ' face ' + m.face).join(', ') + ')' + (seen.size >= 3 ? '; ' + (bad.length ? bad.slice(0, 3).join('; ') : worst(results)) : '; TOO FEW DEATHS TO SAY'));
        await f.ctx.close();
      }
      if (LEGS.includes('F4')) {
        const f = await openFight(b, base, co, prof, errs);
        /* the crawl is drawn for the looks that have its pictures (slices/rig_crawl: cast_barearms, the golden piece): two of his men
           are put in that look, its fight sheet asked for the way the fight asks a late sheet */
        const ids = (await eight(f.p)).slice(0, 2);
        const look = await f.p.evaluate(ids => { const I = Object.keys((window.BohemiaCrawl && BohemiaCrawl._K.index && BohemiaCrawl._K.index.looks) || {})[0] || 'cast_barearms', L = DB.rig.looks[I];
          if (!L) return [];
          ids.forEach(id => { FIGHT.byId(id).look = I; }); rigLater('fight_rig/' + L.file); BohemiaCrawl.want(I); return ids; }, ids);
        await until(f.p, ids => ids.every(id => { const L = lookOf(FIGHT.byId(id)); return UI.imgs['fight_rig/' + L.file] && BohemiaCrawl.has(L._key || (L._key = Object.keys(DB.rig.looks).filter(k => DB.rig.looks[k] === L)[0])); }), look, 30000);
        await sleep(1500);
        await f.p.evaluate(ids => ids.forEach(id => { const v = FIGHT.byId(id); v.down = true; v.dead = false; v.seenFall = true; v._fallAt = performance.now(); }), look);
        const crawling = await until(f.p, ids => { const c = ids.filter(id => UI.crawlAt && UI.crawlAt[id]); return c.length ? c : null; }, look, 40000);
        if (!crawling) ok('F4 ' + prof + ': the crawl: a man struck down drags himself away in what he wore', false, 'nobody crawled in 40 s (' + look.length + ' looks with a crawl asked for)');
        else {
          await sleep(1200);
          const r = await f.p.evaluate(MEASURE, { ids: crawling, k: null, crawl: true }), bad = judge(r, null);
          ok('F4 ' + prof + ': the crawl: a man struck down drags himself away in what he wore, on him, none above him', bad.length === 0, bad.length ? bad.slice(0, 3).join('; ') : crawling.length + ' crawling; ' + worst(r));
        }
        await f.ctx.close();
      }
    }
    ok('F5 nothing threw on any screen', errs.length === 0, errs.slice(0, 3).join(' | '));
  } finally { await b.close(); srv.close(); }
  console.log('\nTHE DEAD FALL WITH THEIR ARMOUR ON: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
