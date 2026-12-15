/* THE CROWD WATCHES THE FIGHT (ARENA THREE, 12/6/26, VAMILY rule 548(b); Paolo 12/6: 'when I'm in the arena, like that's what Battle
   Brothers did with its arena. Like there were people on the outskirts like watching. Like what the fuck, bro?'). The research and the
   design: records/BOHEMIA_ARENA_THREE_THE_PIT_ON_ITS_GROUND_AND_THE_CROWD_12_6_26.md.

   MEASURED BEFORE: the pit's crowd was HEARD (slices/bohemia_arena_crowd.js, the shell: twelve reactions in one fight) and never SEEN:
   the people round the pool were painted into the board's render at the world's metre, a tenth of a fighter's height, still.
   Battle Brothers (Dev Blog 142): 'in front of cheering spectators. Your every move is commented with cheers and boos'.

   NOW, in the pit only, the town's own people stand round the rim at the fighters' own size (THE GROUND MAY ZOOM, THE PERSON MAY NOT):
     WHO     the hand the town deals (BohemiaRigBodies.cast with the town's own seed, the pit's town from slices/arena/arena_town.json),
             past the keepers' places, never one of his men; each his own standing render in eight facings (the 6 KB stills the town
             draws). Two rows on the north deck behind the ropes, a few at the steps and the ramp, one at each south corner: never on a
             tile, nobody on anybody, gaps where nobody comes any more (the Mob's duct tape)
     ALIVE   each breathes and shifts his weight on his own offset; all turn their heads toward the man whose turn it is, one eighth
             of a turn a beat, never a spin
     MOMENTS the shell's crowd decides (one brain: what plays is what they do), its word comes down as BOHEMIA_CROWD and lands on the
             next eighth of the beat: ROAR (cheer) four beats of jumping and a few casino chips and papers thrown in, the LONG ROAR
             (the win) eight; GASP everybody jolts up and freezes for two beats; BOOS they sway and stamp on the beat for four
     DRAGS   after the first blow, a whole round with no blood: the fight says 'arena_drag', the shell boos (counted in rounds, never
             while he is choosing)
     RUNS    a man who runs (his morale breaks, or he leaves): the fight says 'arena_ran', the shell boos (read here from the log)
   Nothing pops up, nothing says a word, nothing takes a tap. The fight loads this file only when a pit fight's board is set (arenaPit)
   and draws it (BohemiaPitCrowd.draw(now), under the fighters); it loads the two small engine files then. Cheap (rule 512): two dozen stills, one draw each a frame. */
(function () {
  'use strict';
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  var PC = window.BohemiaPitCrowd = { last: null };
  var N_FRONT = 15, N_BACK = 14, SKIP = 12;          /* the slots on the north deck; the keepers' places in the town's hand are skipped */
  var GAP_FRONT = 0.2, GAP_BACK = 0.45;              /* the gaps where nobody comes any more */
  var FIG_H = 108;                                    /* a still's bare-headed figure, foot to crown (BohemiaRigBodies.FIG_H) */
  var DIRS = ['S', 'SE', 'E', 'NE', 'N', 'NW', 'W', 'SW'];
  var BEATS = { cheer: 4, cheer_long: 8, gasp: 3, boo: 4 };
  var THROW = { cheer: 4, cheer_long: 9 };
  var CHIP = ['#9b3b2e', '#c9a43a', '#3f7f78', '#1c1a18', '#d8cfb8', '#d8cfb8'];
  var ST = null, LOADING = 0, TOWN = null;

  function F() { try { return typeof FIGHT !== 'undefined' ? FIGHT : null; } catch (e) { return null; } }
  function beat() { try { var b = beatMs(); return b > 50 && b < 3000 ? b : 500; } catch (e) { return 500; } }
  function grid(t, g) { try { return songGrid(t, g); } catch (e) { return Math.ceil(t / g) * g; } }
  function rnd(seed) { var h = 2166136261, s = String(seed); for (var i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0;
    return function () { h = (Math.imul(h ^ (h >>> 15), 2246822507) + 0x6d2b79f5) >>> 0; return (h >>> 8) / 16777216; }; }
  function script(src, ok) { var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = ok; document.head.appendChild(s); }

  /* the two engine files and the pit's town, once, when the first pit fight is drawn */
  function load() {
    if (LOADING) return; LOADING = 1;
    var left = 3, go = function () { if (--left === 0) LOADING = 2; };
    if (window.BOHEMIA_PEOPLE_MIX) go(); else script('../engine/bohemia_people_mix.js', go);
    if (window.BohemiaRigBodies) go(); else script('../engine/bohemia_rig_bodies.js', go);
    try { fetch('arena/arena_town.json').then(function (r) { return r.json(); }).then(function (j) { TOWN = (j && j.town) || 'Mob'; go(); }).catch(function () { TOWN = 'Mob'; go(); }); }
    catch (e) { TOWN = 'Mob'; go(); }
  }

  /* where they stand, in tiles (feet; the board's floor is y 0 to h, the decks stand 2.2 m over it: a quarter of a row up) */
  function lay(S) {
    var B = window.BohemiaRigBodies, W = S.w, H = S.h, key = (S.arena && S.arena.id) || 'pit', r = rnd(TOWN + ':pit:' + key), men = [], at = [];
    var UP = 0.26;                                     /* the deck's edge over the floor, in rows (2.2 m of 'up' on 8.48 a row) */
    /* __A_CROWD_IS_NOT_A_LINE_UP__ (SLOP HUNT FIGHT 12/15, ask row 1226; THE SLOP LIST kind 6): MEASURED from his late save on his phone
       on its side, the rim's people stood in a police line-up: fifteen slots a tile and a third apart, one depth, every one turned to the
       same man. A crowd at a rail comes in knots: ones and twos and a few threes, shoulder to shoulder, a little in front of and behind
       each other, gaps where nobody stands; in a knot of two or more, now and then two talk to each other and do not watch. Seeded by the
       pit's card as before (the same fight, the same crowd). window.__CROWD_LINE_PLANT (a gate's): the old even line */
    if (window.__CROWD_LINE_PLANT) {
      for (var i = 0; i < N_FRONT; i++) if (r() > GAP_FRONT) at.push({ x: -0.25 + (W + 0.5) * (i + 0.5) / N_FRONT + (r() - 0.5) * 0.12, y: -0.13 - UP - r() * 0.04, row: 1 });
      for (var j = 0; j < N_BACK; j++) if (r() > GAP_BACK) at.push({ x: -0.25 + (W + 0.5) * (j + 1) / (N_BACK + 1) + (r() - 0.5) * 0.12, y: -0.36 - UP - r() * 0.05, row: 0 });
    } else {
      var knots = function (row, y0, quota) {
        var x = -0.3 + r() * 0.9, n = 0;
        while (x < W + 0.25 && n < quota) {
          var g = 1 + Math.floor(r() * r() * 4), talk = g >= 2 && r() < 0.4 ? Math.floor(r() * (g - 1)) : -1;
          for (var q = 0; q < g && x < W + 0.25 && n < quota; q++, n++) {
            at.push({ x: x, y: y0 - r() * 0.09, row: row, talk: talk < 0 ? 0 : q === talk ? 2 : q === talk + 1 ? 6 : 0 });
            x += 0.5 + r() * 0.2;   /* shoulder to shoulder */
          }
          x += 0.6 + r() * 1.9;   /* the gap to the next knot */
        }
        /* a narrow pit: the rest join the widest gaps, one a gap, so the rim holds as many as it always did */
        while (n < quota) {
          var xs = at.filter(function (p) { return p.row === row; }).map(function (p) { return p.x; }).concat([-0.3, W + 0.25]).sort(function (a2, b2) { return a2 - b2; }), bi = 0, bg = -1;
          for (var gi = 1; gi < xs.length; gi++) if (xs[gi] - xs[gi - 1] > bg) { bg = xs[gi] - xs[gi - 1]; bi = gi; }
          if (bg < 0.9) break;
          at.push({ x: (xs[bi] + xs[bi - 1]) / 2 + (r() - 0.5) * 0.1, y: y0 - r() * 0.09, row: row, talk: 0 }); n++;
        }
      };
      knots(1, -0.11 - UP, Math.round(N_FRONT * (1 - GAP_FRONT)) - 2);   /* two fewer at the rail than the even line had: the gaps are the point */
      knots(0, -0.35 - UP, Math.round(N_BACK * (1 - GAP_BACK)));
    }
    [0.15, 0.95].forEach(function (f) { at.push({ x: -0.62 - r() * 0.1, y: H * f + 0.5 - UP, row: 2, end: 'W' }); at.push({ x: W + 0.62 + r() * 0.1, y: H * f + 0.5 - UP, row: 2, end: 'E' }); });
    at.push({ x: -0.8, y: H + 0.3 - UP, row: 3, end: 'SW' }); at.push({ x: W + 0.8, y: H + 0.3 - UP, row: 3, end: 'SE' });
    var hand = B.cast(SKIP + at.length, TOWN + ':people').slice(SKIP);
    at.sort(function (a, b) { return a.y - b.y; });      /* the far ones first: nobody stands on anybody */
    at.forEach(function (p, k) {
      men.push({ x: p.x, y: p.y, row: p.row, look: hand[k % hand.length], face: p.talk || (p.end === 'W' ? 2 : p.end === 'E' ? 6 : p.end ? 4 : 0), talk: !!p.talk, ph: r(), amp: 0.6 + 0.4 * r(), off: r() < 0.3,
        sway: r() < 0.5 ? 1 : -1, thrower: p.row === 1 && r() < 0.5 });
    });
    return men;
  }

  /* the face toward the action (S SE E NE N NW W SW, screen-wise: S is toward the glass) */
  function faceTo(m, fx, fy) {
    var ax = fx - m.x, ay = (fy - m.y) * 0.707, k = Math.round(Math.atan2(ax, ay) / (Math.PI / 4));   /* 0 down the glass (S), +2 right (E), -2 left (W) */
    return ((k % 8) + 8) % 8;
  }
  function stepFace(from, to) { var d = ((to - from) % 8 + 8) % 8; return d === 0 ? from : d <= 4 ? (from + 1) % 8 : (from + 7) % 8; }
  /* a man on the north deck never turns his back on the pool, nor a man at an end on its water */
  function allowed(m, f) {
    if (m.row <= 1) return f === 0 || f === 1 || f === 7 || f === 2 || f === 6;
    if (m.row === 2) return m.x < 0 ? (f >= 0 && f <= 3) || f === 7 : f === 0 || f === 1 || f >= 4;
    return m.x < 0 ? f >= 1 && f <= 4 : f >= 4 && f <= 7;
  }
  function focus(S) {
    var Fi = F(), u = null; try { u = Fi.current(); } catch (e) {}
    if (u && Fi.onField(u)) { try { return { x: dx(u) + 0.5, y: dy(u) + 0.9 }; } catch (e) { return { x: u.x + 0.5, y: u.y + 0.9 }; } }
    var xs = 0, ys = 0, n = 0; S.units.forEach(function (v) { if (!v.dead && !v.fled) { xs += v.x + 0.5; ys += v.y + 0.9; n++; } });
    return n ? { x: xs / n, y: ys / n } : { x: S.w / 2, y: S.h / 2 };
  }

  /* the shell's word: what the crowd does now, on the next eighth of the beat */
  var EARLY = [];                                      /* a word that came before the crowd stood (its files still loading): kept, then played */
  function word(d, at) {
    if (!d || !BEATS[d.k]) return;
    if (!ST) { EARLY.push([d, performance.now()]); if (EARLY.length > 12) EARLY.shift(); return; }
    var now = at || performance.now(), b = beat(), t0 = grid(now, b / 2);
    ST.react = { k: d.k, t0: t0, n: BEATS[d.k], ev: d.ev || null };
    ST.words.push([d.k, d.ev || null, Math.round(t0)]); if (ST.words.length > 40) ST.words.shift();
    if (THROW[d.k]) throwIn(THROW[d.k], t0);
  }
  function throwIn(n, t0) {
    var men = ST.men.filter(function (m) { return m.thrower; }), r = rnd('throw:' + ST.thrown);
    for (var i = 0; i < n && men.length; i++) {
      var m = men[Math.floor(r() * men.length)], to = { x: Math.max(0.1, Math.min(ST.w - 0.1, m.x + (r() - 0.5) * 0.9)), y: 0.12 + r() * 0.5 };
      ST.flying.push({ from: { x: m.x, y: m.y }, to: to, t0: t0 + (i % 3) * beat() / 4, c: CHIP[Math.floor(r() * CHIP.length)], paper: r() < 0.35, rot: r() * 6.28 });
      ST.thrown++;
    }
  }

  /* a man who runs: the crowd boos him (folded here 12/6 from the fight's play loop, rule 495(c)); the fight's log read as it grows */
  function runs(S) {
    var n = S.log.length; if (ST.logAt == null || ST.logAt > n) ST.logAt = 0;
    for (var i = ST.logAt; i < n; i++) { var e = S.log[i];
      if (e && (e.t === 'fled' || (e.t === 'morale' && e.to === 'Fleeing'))) { var u = null; try { u = F().byId(e.id); } catch (x) {} if (u) try { sfx('arena_ran', { side: u.side }); } catch (x) {} } }
    ST.logAt = n;
  }

  /* the fight's own count: a whole round after the first blow with no blood is a drag; the shell boos it */
  function drags(S) {
    if (S.round === ST.round) return;
    var was = ST.round; ST.round = S.round;
    if (was == null || S.over || S.deploy) return;
    var blow = false, blood = false;
    for (var i = S.log.length - 1; i >= 0; i--) { var e = S.log[i]; if (e.round != null && e.round < was) break;
      if (e.round !== was) continue;
      if (e.t === 'attack') { blow = true; if (e.hit) blood = true; }
      if (e.t === 'dead' || e.t === 'down' || e.t === 'bled') blood = true; }
    if (blow) ST.blown = true;
    if (!ST.blown || blood || (blow && !ST.blownBefore)) { ST.blownBefore = ST.blown; return; }
    ST.blownBefore = true; ST.drags++;
    try { sfx('arena_drag', { round: was }); } catch (e) {}
  }

  function draw(now) {
    var Fi = F(), S = Fi && Fi.S; if (!S || !S.arena) return;
    if (LOADING < 2) { load(); return; }
    var B = window.BohemiaRigBodies; if (!B) return;
    if (!ST || ST.fight !== S) {
      ST = { fight: S, men: lay(S), w: S.w, h: S.h, react: null, words: [], flying: [], lying: [], thrown: 0, round: S.round, blown: false, blownBefore: false, drags: 0, turnAt: 0, drawn: 0 };
      PC.last = ST;
      var early = EARLY.splice(0).filter(function (q) { return now - q[1] < 8000; }); early.forEach(function (q) { word(q[0], q[1]); });
    }
    try { runs(S); drags(S); } catch (e) {}
    var b = beat(), z = UI.zoom, th = UI.th, tw = UI.tw, k = manH() / FIG_H, night = !!S.night;
    /* the heads turn on the beat, together, one eighth at a time */
    var bi = Math.floor(now / b);
    if (bi !== ST.turnAt) { ST.turnAt = bi; var f = focus(S);
      ST.men.forEach(function (m) { if (m.talk && !ST.react) return; var want = faceTo(m, f.x, f.y); if (!allowed(m, want)) return;   /* __A_CROWD_IS_NOT_A_LINE_UP__: two talking keep talking till the crowd roars */ m.face = stepFace(m.face, want); if (!allowed(m, m.face)) m.face = want; }); }
    var R = ST.react, rb = R ? (now - R.t0) / b : -1; if (R && rb > R.n + 1) { ST.react = R = null; rb = -1; }
    cx.save(); cx.setTransform(DPR, 0, 0, DPR, 0, 0); cx.imageSmoothingEnabled = true;   /* the glass in css px, whatever the marks left it in */
    ST.size = { man: Math.round(manH() * 10) / 10, k: Math.round(k * 1000) / 1000, glass: Math.round(cx.getTransform().a * 100) / 100 };
    var drawn = 0, W0 = innerWidth, H0 = innerHeight;
    ST.men.forEach(function (m) {
      var e = B.standing(m.look, DIRS[m.face]) || B.standing(m.look, 'S'); if (!e || !e.im) return;
      var X = sx(m.x * tw), Y = sy(m.y * th), hgt = FIG_H * k;
      if (X < -hgt || X > W0 + hgt || Y < -8 || Y > H0 + hgt * 2) return;
      /* alive: a breath every two bars on his own offset, his weight from one leg to the other */
      var t = now / b, sy0 = 1 + 0.01 * Math.sin((t / 8 + m.ph) * 6.283), lift = 0, shear = 0, sq = 1, xo = 0.012 * hgt * Math.sin((t / 16 + m.ph) * 6.283);
      if (R && rb >= 0) {
        var p = rb + (m.off ? 0.5 : 0), fr = p - Math.floor(p), left = 1 - rb / (R.n + 1);
        if ((R.k === 'cheer' || R.k === 'cheer_long') && rb < R.n) {
          lift = Math.max(0, Math.sin(Math.PI * fr)) * 0.18 * hgt * m.amp * (0.55 + 0.45 * left); sq = fr < 0.12 ? 0.93 : 1; sy0 = 1;
        } else if (R.k === 'gasp') {
          var g = rb < 0.12 ? rb / 0.12 : rb < 2 ? 1 : Math.max(0, 1 - (rb - 2)); lift = 0.05 * hgt * g * m.amp; sq = 1 + 0.04 * g; sy0 = 1; xo = 0;
        } else if (R.k === 'boo' && rb < R.n) {
          var side = (Math.floor(rb) % 2 ? 1 : -1) * m.sway, env = Math.sin(Math.PI * fr);
          shear = 0.09 * side * env; lift = -0.02 * hgt * (fr < 0.15 ? 1 : 0);
        }
      }
      var im = night && typeof nightSheet === 'function' ? nightSheet(e.im) : e.im, w = e.im.naturalWidth * k, h = e.im.naturalHeight * k * sy0 * sq;
      cx.fillStyle = 'rgba(0,0,0,.28)'; cx.beginPath(); cx.ellipse(X, Y, hgt * 0.17 * (1 - lift / hgt), hgt * 0.05, 0, 0, 7); cx.fill();
      if (shear) cx.setTransform(DPR, 0, -shear * DPR, DPR, shear * Y * DPR, 0);   /* the sway leans him about his feet */
      cxDraw(im, X + xo - e.mid * k, Y - lift - e.foot * k * sy0 * sq, w, h);
      if (shear) cx.setTransform(DPR, 0, 0, DPR, 0, 0);
      drawn++;
    });
    /* what they throw in: a beat in the air, then it lies on the floor where it fell */
    ST.flying = ST.flying.filter(function (q) {
      var a = (now - q.t0) / b; if (a < 0) return true;
      if (a >= 1) { ST.lying.push(q); if (ST.lying.length > 40) ST.lying.shift(); return false; }
      var x = q.from.x + (q.to.x - q.from.x) * a, y = q.from.y - 1.3 + (q.to.y - q.from.y + 1.3) * a - 1.6 * Math.sin(Math.PI * a);
      chip(q, sx(x * tw), sy(y * th), z, a * 9); return true;
    });
    ST.lying.forEach(function (q) { chip(q, sx(q.to.x * tw), sy(q.to.y * th), z, 0); });
    cx.restore();
    ST.drawn = drawn;
  }
  function chip(q, X, Y, z, spin) {
    var s = Math.max(3, 0.085 * UI.tw * z);
    cx.save(); cx.translate(X, Y); cx.rotate(q.rot + spin); cx.fillStyle = q.c;
    if (q.paper) cx.fillRect(-s * 0.6, -s * 0.4, s * 1.2, s * 0.8); else { cx.beginPath(); cx.ellipse(0, 0, s * 0.5, s * 0.32, 0, 0, 7); cx.fill(); }
    cx.restore();
  }

  window.addEventListener('message', function (e) { var d = e && e.data; if (d && d.type === 'BOHEMIA_CROWD') { try { word(d); } catch (x) {} } });
  PC.draw = function (now) { try { draw(now); } catch (e) { PC.err = String(e && e.message || e); } };
  PC.word = word;
  PC.lay = function (S) { return lay(S); };   /* SLOP HUNT FIGHT: the layout alone, for the gate (no draw, no state kept) */
  PC.state = function () { return ST ? { men: ST.men.length, drawn: ST.drawn, looks: ST.men.map(function (m) { return m.look; }), react: ST.react ? ST.react.k : null,
    words: ST.words.slice(), thrown: ST.thrown, lying: ST.lying.length, drags: ST.drags, faces: ST.men.map(function (m) { return DIRS[m.face]; }),
    at: ST.men.map(function (m) { return [Math.round(m.x * 100) / 100, Math.round(m.y * 100) / 100]; }), rows: ST.men.map(function (m) { return m.row; }), talk: ST.men.filter(function (m) { return m.talk; }).length, town: TOWN, w: ST.w, h: ST.h, size: ST.size || null } : null; };
})();
