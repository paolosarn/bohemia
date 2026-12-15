/* ==== __THE_HARVEST_SCENE__ (HARVEST ONE 12/15/26; VAMILY rule 648(b), ask row 1184) ====
   PAOLO 12/15: 'we have to show a little like harvesting meat some love real like we talked a little bit about how people would do
   it'. Rule 648(b): 'Harvesting is shown, short and real: the field dressing the way people really do it (bleed, open, skin,
   quarter, cool the meat), drawn in our pixels and analog horror, NEVER gore (silhouette, the knife, the steam, the bag filling),
   on the beat, skippable after the first time.'
   WHAT IT IS: a camcorder left running by a lantern at night (by the low sun on a day fight), 256 x 144 pixels shown whole on the
   glass with no smoothing: the dead animal and the man kneeling at it are SILHOUETTES against the lantern, a one-pixel rim of its
   light on their tops; the knife is the only bright thing in the frame; the opened animal steams in the cold desert air (body heat
   meeting the night: what a hunter sees); the hide comes off as one piece and is rolled; the body is cut in four and each quarter
   goes into the game bag, which fills on the beat; then the bag goes into the shade and the cold comes in. The animal is its own
   fight picture (the dead key of its fight sheet, handed in as o.beast.src by the end screen), thresholded to a clean silhouette.
   THE DEAD MEN (rule 388, never named): o.part 'tarp' holds a blue tarp under the lantern while the choice is asked; 'people' plays
   the tarp: the man kneels, the knife catches the light once, and the TAPE LOSES ITS TRACKING (the camcorder does not show it);
   when the picture comes back the sacks stand by the tarp. 'Never the head.' is said by a mouth on the end screen, not here.
   On the beat: 120 BPM, a step every two beats; the frame jolts a pixel on every beat like a tape over a bad head.
   API: BohemiaHarvestScene.play(canvas, o) -> { stop(), skip(), state() }
     o = { part: 'beasts' | 'people' | 'tarp', beat: 500, steps: [{id, beats}], beast: { src: canvas|null, kg }, sacks: n, cuts: n,
           night: bool, seed, onStep(id, i), onBeat(n), onDone() }
   No words are drawn in the picture (law 18): the step's word and the man's line are the end screen's, from the words file.
   [bb Battle Brothers shows no harvest at all: its loot screen hands the trophy over. Ours shows it, short, because he asked.]
   [analog horror: the tape's own faults (the tracking band, the head jolt, the snow) are the only effects; nothing is a filter laid
    over a clean picture: the frame is MADE at the camcorder's size and drawn on the glass whole.] ==== */
(function (root) {
  'use strict';
  var W = 192, H = 144, GROUND = 84, FPS = 24, K = 2;   /* a 4:3 camcorder frame (VHS was 4:3), close on the work; the man drawn at twice his bitmap */
  var INK = [12, 9, 8], RIM = [214, 150, 86], STEAM = [222, 204, 178], KNIFE = [236, 240, 242], TARP = [42, 54, 66];
  function rnd(seed) { var x = (seed >>> 0) || 1; return function () { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; return ((x >>> 0) % 100000) / 100000; }; }
  function mk(w, h) { var c = root.document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function ease(u) { u = Math.max(0, Math.min(1, u)); return u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; }
  function lerp(a, b, u) { return a + (b - a) * u; }

  /* ---------- the ground, the sky, the dead city on the horizon, the lantern: made once a scene ---------- */
  function backdrop(seed, night) {
    var c = mk(W, H), g = c.getContext('2d'), r = rnd(seed ^ 0x51ce);
    var sky = g.createLinearGradient(0, 0, 0, GROUND);
    if (night) { sky.addColorStop(0, '#06070c'); sky.addColorStop(0.7, '#11111a'); sky.addColorStop(1, '#2a1c18'); }
    else { sky.addColorStop(0, '#1c1414'); sky.addColorStop(0.6, '#4a2a1c'); sky.addColorStop(1, '#9a5a2c'); }
    g.fillStyle = sky; g.fillRect(0, 0, W, GROUND);
    if (night) for (var i = 0; i < 34; i++) { var a = 0.25 + r() * 0.55; g.fillStyle = 'rgba(170,170,190,' + a.toFixed(2) + ')'; g.fillRect(Math.floor(r() * W), Math.floor(r() * (GROUND - 30)), 1, 1); }
    else { g.fillStyle = 'rgba(232,170,96,.9)'; g.beginPath(); g.arc(150, GROUND + 2, 11, Math.PI, 0); g.fill(); }
    /* the Strip, dead, on the horizon: towers with their tops broken, one with a mast */
    var x = 64; g.fillStyle = night ? '#0a090d' : '#2a1812';
    while (x < W - 4) { var w = 4 + Math.floor(r() * 9), h = 5 + Math.floor(r() * (x > 104 && x < 160 ? 26 : 12));
      g.fillRect(x, GROUND - h, w, h); if (r() < 0.35) g.fillRect(x + 1 + Math.floor(r() * (w - 2)), GROUND - h - 2 - Math.floor(r() * 3), 1 + Math.floor(r() * 2), 3);
      if (r() < 0.18) g.fillRect(x + Math.floor(w / 2), GROUND - h - 8, 1, 8);
      x += w + Math.floor(r() * 4); }
    for (var k = 0; k < 4; k++) { var hx = 4 + Math.floor(r() * 54), hh = 2 + Math.floor(r() * 4); g.fillRect(hx, GROUND - hh, 5 + Math.floor(r() * 8), hh); }
    /* the ground: dark, a little gravel, two creosote bushes */
    var gr = g.createLinearGradient(0, GROUND, 0, H); gr.addColorStop(0, night ? '#17120e' : '#3a2618'); gr.addColorStop(1, night ? '#0b0907' : '#1c120c');
    g.fillStyle = gr; g.fillRect(0, GROUND, W, H - GROUND);
    for (var j = 0; j < 180; j++) { var gy = GROUND + 2 + Math.floor(r() * (H - GROUND - 2)); g.fillStyle = 'rgba(' + (night ? '60,48,38' : '120,86,56') + ',' + (0.25 + r() * 0.4).toFixed(2) + ')'; g.fillRect(Math.floor(r() * W), gy, 1, 1); }
    [[12, GROUND + 8], [182, GROUND + 5]].forEach(function (b) { g.fillStyle = night ? '#090706' : '#1a100a';
      for (var q = 0; q < 26; q++) { var dx = Math.round((r() - 0.5) * 14), dy = -Math.round(r() * 9); g.fillRect(b[0] + dx, b[1] + dy, 1, Math.max(1, -dy)); } });
    return c;
  }
  /* the lantern's light on the ground and in the air (added, warm): behind the animal and the man, so they read as silhouettes */
  function lanternLight(night) {
    var c = mk(W, H), g = c.getContext('2d'), L = night ? [126, 92] : [150, GROUND];
    var rg = g.createRadialGradient(L[0], L[1], 2, L[0], L[1], night ? 104 : 130);
    rg.addColorStop(0, night ? 'rgba(255,190,110,.55)' : 'rgba(255,190,120,.30)'); rg.addColorStop(0.35, night ? 'rgba(200,120,60,.20)' : 'rgba(200,120,70,.12)'); rg.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = rg; g.fillRect(0, 0, W, H);
    if (night) { g.fillStyle = 'rgba(255,214,150,.95)'; g.fillRect(L[0] - 1, L[1] - 3, 3, 4); g.fillStyle = '#0c0908'; g.fillRect(L[0] - 2, L[1] + 1, 5, 2); g.fillRect(L[0], L[1] - 5, 1, 2); }
    return { c: c, at: L };
  }

  /* ---------- a silhouette from any picture: scaled, thresholded, its top rimmed by the light behind it ---------- */
  function silhouette(src, tw) {
    var sw = src.width, sh = src.height, s = tw / sw, w = Math.max(1, Math.round(sw * s)), h = Math.max(1, Math.round(sh * s));
    var c = mk(w, h), g = c.getContext('2d'); g.imageSmoothingEnabled = true; g.drawImage(src, 0, 0, w, h);
    var d = g.getImageData(0, 0, w, h), p = d.data, top = [], bot = [];
    for (var x = 0; x < w; x++) { top[x] = -1; bot[x] = -1; }
    for (var y = 0; y < h; y++) for (var x2 = 0; x2 < w; x2++) { var i = (y * w + x2) * 4, on = p[i + 3] > 110;
      p[i] = INK[0]; p[i + 1] = INK[1]; p[i + 2] = INK[2]; p[i + 3] = on ? 255 : 0; if (on) { if (top[x2] < 0) top[x2] = y; bot[x2] = y; } }
    g.putImageData(d, 0, 0);
    return { c: c, w: w, h: h, top: top, bot: bot };
  }
  /* an animal lying on its side, when there is no fight picture to read (the screen on its own): a body, a head, legs out */
  function lyingBeast(kg) {
    var c = mk(120, 60), g = c.getContext('2d'); g.fillStyle = '#000';
    g.beginPath(); g.ellipse(60, 38, 38, 14, -0.05, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(20, 34, 12, 8, 0.35, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.moveTo(8, 32); g.lineTo(1, 30); g.lineTo(6, 37); g.fill();
    g.fillRect(28, 24, 4, 6); g.fillRect(33, 23, 3, 6);
    [[44, 48, 30, 56], [54, 49, 46, 58], [80, 47, 96, 57], [88, 46, 104, 54]].forEach(function (l) { g.lineWidth = 4; g.strokeStyle = '#000'; g.beginPath(); g.moveTo(l[0], l[1]); g.lineTo(l[2], l[3]); g.stroke(); });
    g.lineWidth = 3; g.beginPath(); g.moveTo(98, 36); g.quadraticCurveTo(112, 30, 116, 40); g.stroke();
    return c;
  }
  /* the man kneeling, facing left (his work in front of him): one knee down, one knee up, bent over; the knife arm is drawn live */
  function kneeler() {
    var c = mk(20 * K, 26 * K), g = c.getContext('2d'); g.fillStyle = 'rgb(' + INK.join(',') + ')';
    var line = function (x0, y0, x1, y1, t) { x0 *= K; y0 *= K; x1 *= K; y1 *= K; t *= K; var n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2 + 1; for (var i = 0; i <= n; i++) { var u = i / n; g.fillRect(Math.round(lerp(x0, x1, u) - t / 2), Math.round(lerp(y0, y1, u) - t / 2), Math.round(t), Math.round(t)); } };
    g.beginPath(); g.arc(6 * K, 4 * K, 3 * K, 0, Math.PI * 2); g.fill(); g.fillRect(4 * K, 0, 5 * K, 2 * K); g.fillRect(1 * K, 1 * K, 3 * K, 1 * K);   /* the head, a cap, its bill to the front */
    line(7, 7, 12, 14, 5);                                                                      /* the back, bent over the work */
    line(6, 8, 10, 15, 4);
    line(12, 15, 13, 23, 3); line(13, 23, 19, 24, 2);                                           /* the knee down, the shin back along the ground */
    line(10, 15, 5, 15, 3); line(5, 15, 5, 23, 3); line(3, 24, 7, 24, 2);                       /* the knee up, the foot planted */
    line(7, 9, 6, 14, 2);                                                                       /* the other arm on the knee */
    return { c: c, shoulder: [7 * K, 9 * K], foot: [12 * K, 25 * K] };
  }
  function rimTop(g, img, x0, y0, col, a) {
    /* the light behind lands on the top edge of what stands in front of it */
    var w = img.width, h = img.height, d; try { d = img.getContext('2d').getImageData(0, 0, w, h).data; } catch (e) { return; }
    g.fillStyle = 'rgba(' + col.join(',') + ',' + a + ')';
    for (var x = 0; x < w; x++) for (var y = 0; y < h; y++) if (d[(y * w + x) * 4 + 3] > 0) { g.fillRect(x0 + x, y0 + y, 1, 1); break; }
  }

  /* ---------- the tape's own faults, at the source ---------- */
  function tape(g, t, r, beatN, lost) {
    var d = g.getImageData(0, 0, W, H), p = d.data;
    /* the head jolt on the beat: a few rows pushed a pixel; the tracking band rolling up the frame */
    var band = Math.floor((H + 20) - ((t / 22) % (H + 40))), bandH = lost ? 22 : 4, jolt = (t % 500) < 70 ? 1 : 0;
    var row = new Uint8ClampedArray(W * 4);
    for (var y = 0; y < H; y++) {
      var sh = 0; if (y >= band && y < band + bandH) sh = lost ? Math.round((r() - 0.5) * 18) : 2 + Math.floor(r() * 2); else if (jolt && (y % 11 < 4)) sh = 1;
      if (lost) sh += Math.round(Math.sin((y + t / 9) / 7) * 5);
      if (sh) { var o = y * W * 4; row.set(p.subarray(o, o + W * 4)); for (var x = 0; x < W; x++) { var sx = Math.max(0, Math.min(W - 1, x - sh)); p[o + x * 4] = row[sx * 4]; p[o + x * 4 + 1] = row[sx * 4 + 1]; p[o + x * 4 + 2] = row[sx * 4 + 2]; } }
      var dark = (y & 1) ? 0.82 : 1;   /* every other line a little darker: the frame's own fields */
      for (var x2 = 0; x2 < W; x2++) { var i = (y * W + x2) * 4;
        var n = (y >= band && y < band + bandH) ? (r() < (lost ? 0.6 : 0.1) ? (lost ? 110 : 40) + r() * (lost ? 120 : 70) : 0) : (r() < (lost ? 0.12 : 0.012) ? (r() < 0.5 ? -40 : 60) : 0);
        p[i] = (p[i] + n) * dark; p[i + 1] = (p[i + 1] + n * 0.95) * dark; p[i + 2] = (p[i + 2] + n * 1.05) * dark; } }
    g.putImageData(d, 0, 0);
    /* the corners go dark, the counter in the corner (numbers only), the PLAY mark */
    var vg = g.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.66); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.62)');
    g.fillStyle = vg; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(232,232,220,.8)'; g.beginPath(); g.moveTo(9, 8); g.lineTo(9, 15); g.lineTo(15, 11.5); g.fill();
    digits(g, W - 34, 9, beatN);
  }
  var FONT = { '0': '111101101101111', '1': '010110010010111', '2': '111001111100111', '3': '111001111001111', '4': '101101111001001', '5': '111100111001111', '6': '111100111101111', '7': '111001010010010', '8': '111101111101111', '9': '111101111001111', ':': '000010000010000' };
  function digits(g, x, y, beatN) {
    var s = Math.floor(beatN / 2), txt = '0:' + (s < 10 ? '0' : '') + s + ':' + ((beatN % 2) * 5) + '0';
    g.fillStyle = 'rgba(232,232,220,.78)';
    for (var k = 0; k < txt.length; k++) { var m = FONT[txt[k]]; if (!m) continue; for (var b = 0; b < 15; b++) if (m[b] === '1') g.fillRect(x + k * 4 + (b % 3), y + Math.floor(b / 3), 1, 1); }
  }

  /* ---------- the scene ---------- */
  function play(cv, o) {
    o = o || {};
    var part = o.part || 'beasts', beat = o.beat || 500, steps = (o.steps && o.steps.length) ? o.steps : [{ id: 'bleed', beats: 2 }, { id: 'open', beats: 2 }, { id: 'skin', beats: 2 }, { id: 'quarter', beats: 2 }, { id: 'cool', beats: 2 }];
    var night = o.night !== false, seed = (o.seed >>> 0) || 7, r = rnd(seed ^ 0x9e37);
    cv.width = W; cv.height = H; var g = cv.getContext('2d', { willReadFrequently: true }); g.imageSmoothingEnabled = false;
    var bg = backdrop(seed, night), lamp = lanternLight(night), man = kneeler();
    var kg = (o.beast && o.beast.kg) || 60, tw = Math.max(34, Math.min(150, Math.round(46 * 0.38 * Math.pow(kg, 1 / 3))));   /* its length beside a kneeling man (about a metre: 46 px) */
    var srcB = o.beast && o.beast.src ? o.beast.src : lyingBeast(kg), B = silhouette(srcB, tw);
    var bx = Math.round(110 - B.w), by = GROUND + 50 - B.h;   /* the animal lies left of the man, its belly toward him, near the camera */
    var mx = 108, my = GROUND + 51 - man.c.height;              /* the man, kneeling at its belly */
    var bag = { x: 158, y: GROUND + 51, fill: 0, shade: 0 };
    var total = 0; steps.forEach(function (s) { total += s.beats | 0 || 2; });
    if (part === 'people') total = o.peopleBeats || 4; if (part === 'tarp') total = Infinity;
    /* the animal's parts: the hide (its top band) and the body cut in four, each its own canvas cut from the silhouette */
    var cutY = Math.round(B.h * 0.42), hide = mk(B.w, B.h), body = mk(B.w, B.h);
    hide.getContext('2d').drawImage(B.c, 0, 0, B.w, cutY, 0, 0, B.w, cutY);
    body.getContext('2d').drawImage(B.c, 0, cutY, B.w, B.h - cutY, 0, cutY, B.w, B.h - cutY);
    var quarters = [0, 1, 2, 3].map(function (q) { var x0 = Math.floor(B.w * q / 4), x1 = Math.floor(B.w * (q + 1) / 4), c = mk(B.w, B.h); c.getContext('2d').drawImage(body, x0, 0, x1 - x0, B.h, x0, 0, x1 - x0, B.h); return { c: c, x0: x0, x1: x1 }; });
    var belly = function (u) { var x = Math.round(lerp(B.w * 0.28, B.w * 0.8, u)); x = Math.max(0, Math.min(B.w - 1, x)); var t = B.top[x] >= 0 ? B.top[x] : 0, b = B.bot[x] >= 0 ? B.bot[x] : B.h - 1; return [bx + x, by + Math.round(lerp(t, b, 0.62))]; };
    var throat = (function () { for (var x = 0; x < B.w; x++) if (B.top[x] >= 0) return [bx + x + 2, by + Math.round((B.top[x] + B.bot[x]) / 2)]; return [bx, by + B.h / 2]; })();
    var steam = [], S = { t0: 0, frames: 0, step: -1, beatN: -1, done: false, stopped: false, part: part, total: total, drawn: 0, ink: 0, tw: tw, stepAt: [], lost: 0 };
    var stepOf = function (bt) { var acc = 0; for (var i = 0; i < steps.length; i++) { var n = steps[i].beats | 0 || 2; if (bt < acc + n) return { i: i, u: (bt - acc) / n, id: steps[i].id }; acc += n; } return { i: steps.length - 1, u: 1, id: steps[steps.length - 1].id }; };
    var raf = 0, last = 0;
    function arm(hand, slash) {
      var sx = mx + man.shoulder[0], sy = my + man.shoulder[1], ex = Math.round((sx + hand[0]) / 2 + 1), ey = Math.round(Math.max(sy, hand[1]) + 2);
      g.fillStyle = 'rgb(' + INK.join(',') + ')';
      [[sx, sy, ex, ey, 4], [ex, ey, hand[0], hand[1], 3]].forEach(function (l) { var n = Math.max(Math.abs(l[2] - l[0]), Math.abs(l[3] - l[1])) * 2 + 1; for (var i = 0; i <= n; i++) { var u = i / n; g.fillRect(Math.round(lerp(l[0], l[2], u)) - 1, Math.round(lerp(l[1], l[3], u)) - 1, l[4], l[4]); } });
      /* the knife: the one bright thing in the frame, a flash on the stroke */
      g.fillStyle = 'rgba(' + KNIFE.join(',') + ',' + (slash ? 1 : 0.75) + ')';
      g.fillRect(hand[0] - 7, hand[1], 7, 1); g.fillRect(hand[0] - 5, hand[1] + 1, 4, 1); if (slash) { g.fillStyle = 'rgba(255,255,255,.95)'; g.fillRect(hand[0] - 8, hand[1] - 1, 1, 1); g.fillRect(hand[0] - 6, hand[1] - 3, 1, 2); g.fillRect(hand[0] - 9, hand[1], 2, 1); }
    }
    function puff(x, y, n) { for (var i = 0; i < n; i++) steam.push({ x: x + (r() - 0.5) * 6, y: y, vx: (r() - 0.5) * 3, vy: -(4 + r() * 5), a: 0.38 + r() * 0.3, t: 0, life: 1.4 + r() * 1.4 }); }
    function drawSteam(dt, fade) {
      steam = steam.filter(function (s) { s.t += dt; return s.t < s.life; });
      steam.forEach(function (s) { s.x += (s.vx + Math.sin((s.t + s.y) * 2) * 1.5) * dt; s.y += s.vy * dt; var a = s.a * (1 - s.t / s.life) * fade;
        var lit = 1 - Math.min(1, Math.hypot(s.x - lamp.at[0], s.y - lamp.at[1]) / 90) * 0.55;
        g.fillStyle = 'rgba(' + STEAM.join(',') + ',' + (a * lit).toFixed(3) + ')'; g.fillRect(Math.round(s.x), Math.round(s.y), s.t > s.life * 0.5 ? 2 : 1, 1); });
    }
    function sack(x, y, fill, cool) {
      var h = Math.round(7 + 19 * Math.max(0, Math.min(1, fill))), w = 15 + Math.round(fill * 4);
      g.fillStyle = 'rgb(' + INK.join(',') + ')'; g.beginPath(); g.ellipse(x, y - h / 2, w / 2, h / 2, 0, 0, Math.PI * 2); g.fill(); g.fillRect(x - w / 2, y - h / 2, w, h / 2);
      g.fillRect(x - 1, y - h - 4, 3, 4); g.fillRect(x - 4, y - h - 5, 8, 2);   /* the neck, tied */
      g.fillStyle = cool ? 'rgba(150,180,210,.7)' : 'rgba(' + RIM.join(',') + ',.65)'; for (var k = -w / 2 + 1; k < w / 2 - 1; k++) g.fillRect(Math.round(x + k), Math.round(y - h + Math.abs(k) * 0.35), 1, 1);
    }
    function tarp(x, y, n) {
      var P = [[-42, 0], [-37, -11], [-22, -16], [-8, -10], [6, -17], [24, -13], [38, -6], [44, 0]];
      g.fillStyle = 'rgb(' + TARP.join(',') + ')'; g.beginPath(); P.forEach(function (q, i) { if (i) g.lineTo(x + q[0], y + q[1]); else g.moveTo(x + q[0], y + q[1]); }); g.closePath(); g.fill();
      g.fillStyle = 'rgba(120,150,176,.55)'; [[-36, -11], [-21, -16], [5, -17], [23, -13]].forEach(function (q) { g.fillRect(x + q[0], y + q[1], 7, 1); });   /* its folds catch the lantern */
      g.fillStyle = 'rgba(70,86,100,.6)'; [[-30, -6], [-12, -8], [12, -9]].forEach(function (q) { g.fillRect(x + q[0], y + q[1], 1, 5); });
      g.fillStyle = 'rgba(12,9,8,.9)'; g.fillRect(x - 43, y, 88, 2);
      for (var i = 0; i < (n | 0); i++) { g.fillStyle = 'rgba(200,200,190,.8)'; g.fillRect(x - 40 + i * 28, y - 3, 1, 3); }   /* the stakes that hold it */
    }
    function frame(now) {
      if (S.stopped) return;
      raf = root.requestAnimationFrame(frame);
      if (!S.t0) S.t0 = now;
      if (now - last < 1000 / FPS) return; var dt = last ? Math.min(0.1, (now - last) / 1000) : 1 / FPS; last = now;
      var t = now - S.t0, bt = t / beat, bN = Math.floor(bt);
      if (bN !== S.beatN) { S.beatN = bN; try { if (o.onBeat) o.onBeat(bN); } catch (e) {} }
      g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.drawImage(bg, 0, 0);
      g.globalCompositeOperation = 'lighter'; g.drawImage(lamp.c, 0, 0); g.globalCompositeOperation = 'source-over';
      var cool = 0;
      if (part === 'tarp' || part === 'people') {
        var lost = part === 'people' && bt >= 1.25 && bt < 3;
        tarp(72, GROUND + 48, 3);
        if (part === 'people' && bt >= 3) for (var k = 0; k < Math.max(1, o.sacks | 0); k++) sack(150 + k * 18, GROUND + 51, 1, false);
        var pmx = part === 'people' && bt >= 3 ? mx + 6 : mx;
        g.drawImage(man.c, pmx, my); rimTop(g, man.c, pmx, my, RIM, 0.8);
        if (part === 'people') { var slash = bt >= 0.9 && bt < 1.3; arm(slash ? [92, GROUND + 40] : [102, GROUND + 36], slash); }
        S.lost = lost ? S.lost + 1 : S.lost;
        tape(g, t, r, Math.max(0, bN), lost);
        if (part === 'people' && bt >= total && !S.done) finish();
        S.frames++; return;
      }
      var st = stepOf(bt); if (st.i !== S.step) { S.step = st.i; S.stepAt.push(Math.round(t)); try { if (o.onStep) o.onStep(st.id, st.i); } catch (e) {} }
      var id = st.id, u = st.u, hand = [mx + 2 * K, my + 12 * K], slash = false;
      /* the dark of the ground where it bled (never red: in this light it is only the ground going dark) */
      var stain = id === 'bleed' ? ease(u) : 1;
      if (stain > 0) { g.fillStyle = 'rgba(7,4,4,' + (0.72 * stain).toFixed(2) + ')'; g.beginPath(); g.ellipse(throat[0] - 2, by + B.h + 1, 4 + 9 * stain, 2 + 2 * stain, 0, 0, Math.PI * 2); g.fill(); }
      var before = ['bleed', 'open'].indexOf(id) >= 0, skinning = id === 'skin', quartering = id === 'quarter', cooling = id === 'cool';
      /* the hide: on the animal until SKIN, lifted off and laid down, then rolled beside it */
      var hu = skinning ? ease(u) : (quartering || cooling) ? 1 : 0;
      var rollX = Math.max(16, bx - 14), rollY = GROUND + 50;
      if (hu < 0.85) { g.save(); var lift = Math.sin(Math.min(1, hu / 0.85) * Math.PI) * 10, hx = lerp(bx, rollX - B.w * 0.3, Math.min(1, hu / 0.85)), hy = lerp(by, rollY - cutY * 0.6, Math.min(1, hu / 0.85)) - lift;
        g.translate(hx + B.w / 2, hy + cutY / 2); g.rotate(-0.5 * Math.min(1, hu / 0.85)); g.scale(1, lerp(1, 0.6, Math.min(1, hu / 0.85))); g.drawImage(hide, -B.w / 2, -cutY / 2); g.restore(); }
      else { var rw = Math.round(lerp(B.w * 0.5, 10 + B.w * 0.08, (hu - 0.85) / 0.15)); g.fillStyle = 'rgb(' + INK.join(',') + ')'; g.beginPath(); g.ellipse(rollX, rollY - 4, rw / 2, 4, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = 'rgba(' + RIM.join(',') + ',.55)'; g.fillRect(rollX - rw / 2 + 2, rollY - 8, Math.max(1, rw - 4), 1); }
      /* the body: whole until QUARTER, then cut in four, each quarter into the bag on its own half-beat */
      var gone = 0;
      quarters.forEach(function (q, k) {
        var cutAt = 0.1 + k * 0.14, flyAt = 0.45 + k * 0.12, fu = quartering ? Math.max(0, Math.min(1, (u - flyAt) / 0.12)) : cooling ? 1 : 0, gap = quartering && u > cutAt ? 1 : (cooling ? 1 : 0);
        if (fu >= 1) { gone++; return; }
        var x = bx + (k - 1.5) * gap, y = by;
        if (fu > 0) { var tx = bag.x - (q.x0 + q.x1) / 2, ty = bag.y - 10 - by - B.h * 0.7; x = lerp(bx, bx + tx, fu); y = by + ty * fu - Math.sin(fu * Math.PI) * 14; }
        g.drawImage(q.c, Math.round(x), Math.round(y));
      });
      rimTop(g, before ? B.c : body, bx, by, RIM, before ? 0.85 : 0.55);
      /* the man's knife, step by step */
      if (id === 'bleed') { hand = u < 0.5 ? [throat[0] + lerp(16, 3, ease(u * 2)), throat[1] - 2] : [throat[0] + 3, throat[1]]; slash = u > 0.35 && u < 0.55; }
      else if (id === 'open') { var bl = belly(ease(Math.max(0, (u - 0.1) / 0.8))); hand = [bl[0] + 4, bl[1]]; slash = (bt % 1) < 0.25;
        var x0b = belly(0.0), opened = Math.max(0, (u - 0.1) / 0.8); g.fillStyle = 'rgba(' + STEAM.join(',') + ',.28)'; g.fillRect(x0b[0], x0b[1], Math.max(0, Math.round(bl[0] - x0b[0])), 1);
        if (r() < 0.9) puff(lerp(x0b[0], bl[0], r()), bl[1] - 1, 2 + Math.round(opened * 3)); }
      else if (skinning) { hand = [lerp(bx + B.w * 0.7, bx + B.w * 0.25, ease(u)), by + cutY]; slash = (bt % 1) < 0.2; if (r() < 0.7) puff(bx + B.w * (0.3 + r() * 0.5), by + cutY, 2); }
      else if (quartering) { var qk = Math.min(3, Math.floor(u / 0.12)); hand = u < 0.5 ? [bx + B.w * (0.25 + 0.25 * Math.min(2, Math.floor(u / 0.14))), by + cutY + 3] : [bag.x - 6, bag.y - 12]; slash = u < 0.5 && ((u * 7) % 1) < 0.3; if (r() < 0.6) puff(bx + B.w * r(), by + cutY + 2, 2); void qk; }
      else if (cooling) { cool = ease(u); hand = [mx + 3 * K, my + 13 * K]; }
      var bagX = lerp(bag.x, 176, cooling ? ease(Math.min(1, u * 1.6)) : 0);
      bag.fill = quartering ? Math.min(1, gone / 4 + 0.08) : cooling ? 1 : 0.05;
      sack(Math.round(bagX), bag.y, bag.fill, cooling && u > 0.4);
      g.drawImage(man.c, mx, my); rimTop(g, man.c, mx, my, RIM, 0.85);
      arm([Math.round(hand[0]), Math.round(hand[1])], slash);
      drawSteam(dt, cooling ? 1 - ease(u) : 1);
      /* the cold comes in: the light falls, a blue over the frame (the night air on the meat) */
      if (cool > 0) { g.fillStyle = 'rgba(30,48,74,' + (0.38 * cool).toFixed(3) + ')'; g.fillRect(0, 0, W, H); }
      tape(g, t, r, Math.max(0, bN), false);
      S.frames++; try { var px = g.getImageData(bx + (B.w >> 1), by + B.h - 3, 1, 1).data; S.ink = px[0] + px[1] + px[2]; } catch (e) {}
      if (bt >= total && !S.done) finish();
    }
    function finish() {
      if (S.done) return; S.done = true;
      /* the tape stops: the picture folds to a white line and is gone */
      var t1 = root.performance.now(), shot = mk(W, H); shot.getContext('2d').drawImage(cv, 0, 0);
      root.cancelAnimationFrame(raf);
      var fold = function (now) { var u = Math.min(1, (now - t1) / 260); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
        var h = Math.max(1, Math.round(H * (1 - u))); g.drawImage(shot, 0, Math.round((H - h) / 2), W, h); if (u > 0.7) { g.fillStyle = 'rgba(240,240,232,' + (1 - u) * 3 + ')'; g.fillRect(0, H / 2 - 1, W, 2); }
        if (u < 1 && !S.stopped) raf = root.requestAnimationFrame(fold); else { S.stopped = true; try { if (o.onDone) o.onDone(); } catch (e) {} } };
      raf = root.requestAnimationFrame(fold);
    }
    raf = root.requestAnimationFrame(frame);
    return {
      stop: function () { S.stopped = true; root.cancelAnimationFrame(raf); },
      skip: function () { if (S.done) return; S.done = true; S.skipped = true; S.stopped = true; root.cancelAnimationFrame(raf); try { if (o.onDone) o.onDone(); } catch (e) {} },
      state: function () { return { part: part, frames: S.frames, step: S.step, beat: S.beatN, done: S.done, skipped: !!S.skipped, stepAt: S.stepAt.slice(), lost: S.lost, ink: S.ink, beastW: B.w, beastH: B.h, total: total }; }
    };
  }
  root.BohemiaHarvestScene = { play: play, W: W, H: H, silhouette: silhouette };
})(typeof window !== 'undefined' ? window : this);
