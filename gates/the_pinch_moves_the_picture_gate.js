#!/usr/bin/env node
/* __BOHEMIA_SOLO__ -- THIS GATE MEASURES TIME, SO IT RUNS WITH THE BOX TO ITSELF (gates/bohemia_gates.py reads the marker).
   ============================================================================
   THE PINCH MOVES THE PICTURE (PLUMBER 11, 11/30/26; ask row 803, VAMILY rule 480(c) 'the map with its pan and pinch... no slideshow,
   no hitch', rule 495(a) the fix where the cause lives; records/BOHEMIA_PLUMBER_ELEVEN_THE_PINCH_MOVES_THE_PICTURE_11_30_26.md).
   MEASURED BEFORE (the demo upright, the CPU slowed 4x, the census's pinch out from the street to the far stop): 124 map draws, all 124
   painted the whole ground again (83 for the new size, 41 'still' at the clamp), 21 of the whole paints asked by the places' timer from
   outside the map's frames; under the fingers the median frame 200 ms. A pinch moves the camera, not the ground, so while two fingers
   hold the map the ground is the last picture laid at the camera's new size and place, painted again only when it runs out, and the
   lift brings the exact paint. One boot of the demo (tools/bohemia_the_pinch_probe.js --plants), the same gestures as the census:
     G1 THE PINCH LAYS THE PICTURE: of the map draws while two fingers hold the map, at least 70 in 100 lay the last picture
     G2 A PINCH'S PICTURE RUNS AS FAR AS IT CAN: each gesture paints the ground whole at most once per 1.3 times of zoom it crosses, + 2
     G3 EVERY PINCH SETTLES EXACT: after each lift a picture painted whole within 500 ms, and the glass's last draw is one
     G4 THE QUIET LIFT: on a map nobody else redraws, one frame laid from the last picture, then the lift through the map's own
        pointerup: the exact paint within four frames, the glass no longer on the pinch's picture
     G5 UNDER THE FINGERS: the frames between first finger and lift, against the old way in the same boot: the median frame at most
        0.75 of the old way's and the frames a second at least 1.15 times (measured on this box, three runs: 100 to 117 against 183 ms,
        8.8 to 9.1 against 6.1 to 6.6 a second; the laid frame here is mostly this box's software GPU drawing the people and the strip)
     G6 INSIDE THE IPHONE'S ROOM: the biggest ground picture a pinch paints is the glass's own size (no margin: the memory a pinch
        holds is what a standing map holds)
     G7 NEVER A BARE EDGE: every frame whose laid picture leaves an edge of the glass bare (worked out from the picture's own place and
        size, not read from the map) lays the land and the whole painting under it, and a pinch out has such frames
     G8 THE QUIET EDGE: the glass painted a colour nothing in the game uses, then one frame of a pinch out laid from the last picture:
        that colour is gone from all four corners of the glass (the land and the painting went under the shrunk picture)
     E1 nothing threw
     P1 PLANT the old way (MAP_GROUND.zoomSlide = false: every move painted whole): G1 reads red
     P2 PLANT the lift owes nothing (mapGroundGestureEnd emptied): G4 reads red
     P3 PLANT nothing under the picture (mapGroundUnder emptied): G8 reads red
   This box draws through SwiftShader: a picture painted whole costs it about three times a phone's (the pixels); the structure (G1 to
   G4, G6) travels to his phone as it is. About 7 minutes.
   ============================================================================ */
'use strict';
const path = require('path');
const ROOT = path.dirname(__dirname);
const P = require(path.join(ROOT, 'tools', 'bohemia_the_pinch_probe.js'));
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + w + ']' : '')); };

const LAID = 0.70, PER_ZOOM = 1.3, SETTLE_MS = 500, MEDIAN_K = 0.75, FPS_K = 1.15;
const held = (o) => (o.gestures || []).filter(g => g.draws > 0);
const laidShare = (o) => { const G = held(o), d = G.reduce((q, g) => q + g.draws, 0); return d ? G.reduce((q, g) => q + g.laid, 0) / d : 0; };
const g4 = (q) => !!q && q.laid && q.laid.laid === 1 && q.laid.fromGesture && q.afterLift && q.afterLift.builds >= 1 && !q.afterLift.fromGesture && !q.afterLift.down;

(async () => {
  const o = await P.probe({ plants: true });
  console.log(P.report(o));
  const G = held(o);
  ok('G1 THE PINCH LAYS THE PICTURE: at least ' + Math.round(LAID * 100) + ' in 100 of the draws under the fingers lay the last picture',
    G.length >= 3 && laidShare(o) >= LAID, Math.round(laidShare(o) * 100) + ' in 100 (' + G.map(g => g.laid + '/' + g.draws).join(', ') + ')');
  const allow = (g) => Math.ceil(Math.abs(Math.log((g.zoom[1] || 1) / (g.zoom[0] || 1))) / Math.log(PER_ZOOM)) + 2;
  ok('G2 A PINCH\'S PICTURE RUNS AS FAR AS IT CAN: painted whole at most once per ' + PER_ZOOM + ' times of zoom crossed, + 2, each gesture',
    G.length >= 3 && G.every(g => g.whole <= allow(g)), G.map(g => g.whole + '/' + allow(g) + ' (' + g.zoom.map(z => z != null ? z.toFixed(2) : '?').join(' -> ') + ')').join(', '));
  ok('G3 EVERY PINCH SETTLES EXACT: a picture painted whole within ' + SETTLE_MS + ' ms of each lift, and the last draw is one',
    G.length >= 3 && G.every(g => g.settledAfterMs != null && g.settledAfterMs >= 0 && g.settledAfterMs <= SETTLE_MS && /^build/.test(g.settledHow || '')),
    G.map(g => g.settledHow + ' ' + g.settledAfterMs + ' ms').join(', '));
  ok('G4 THE QUIET LIFT: one frame laid, then the lift alone brings the exact paint (the glass off the pinch\'s picture within four frames)', g4(o.quietLift), JSON.stringify(o.quietLift));
  const F = o.fingers, F0 = o.plantOldWay && o.plantOldWay.fingers;
  ok('G5 UNDER THE FINGERS: the median frame at most ' + MEDIAN_K + ' of the old way\'s, the frames a second at least ' + FPS_K + ' times (the same boot)',
    !!F && !!F0 && F.frames > 20 && F0.frames > 20 && F.p50 <= F0.p50 * MEDIAN_K && F.fps >= F0.fps * FPS_K,
    F && F0 ? 'median ' + F.p50 + ' against ' + F0.p50 + ' ms, ' + F.fps + ' against ' + F0.fps + ' a second, past 50 ms ' + F.over50 + ' against ' + F0.over50 + ', the worst ' + F.worst + ' against ' + F0.worst : 'not measured');
  ok('G6 INSIDE THE IPHONE\'S ROOM: the biggest ground picture of the pinch is the glass\'s own size', !!o.px && o.px.most > 0 && o.px.most <= o.px.glass * 1.02,
    o.px ? (o.px.most / 1e6).toFixed(2) + ' million px, the glass ' + (o.px.glass / 1e6).toFixed(2) : 'not measured');
  ok('G7 NEVER A BARE EDGE: every laid frame that leaves an edge bare lays the land and the painting under it (and the pinch out has some)', !!o.edges && o.edges.bare > 0 && o.edges.filled === o.edges.bare,
    o.edges ? o.edges.filled + ' of ' + o.edges.bare + ' frames' : 'not measured');
  const g8 = (q) => !!q && q.laid === 1 && q.testColourLeft === 0;
  ok('G8 THE QUIET EDGE: one pinch out frame laid over a glass painted #ff00fe leaves none of it at the four corners', g8(o.quietEdge), JSON.stringify(o.quietEdge));
  ok('E1 nothing threw', !(o.errs || []).length, (o.errs || []).join(' | ') || 'none');
  const Q = o.plantOldWay;
  ok('P1 PLANT the old way (every move painted whole): G1 reads red', !!Q && held(Q).length >= 3 && laidShare(Q) < LAID, Q ? Math.round(laidShare(Q) * 100) + ' in 100 laid' : 'the plant did not run');
  ok('P2 PLANT the lift owes nothing: G4 reads red', !!o.plantNoSettle && !g4(o.plantNoSettle), JSON.stringify(o.plantNoSettle));
  ok('P3 PLANT nothing under the picture: G8 reads red', !!o.plantNoUnder && o.plantNoUnder.laid === 1 && !g8(o.plantNoUnder), JSON.stringify(o.plantNoUnder));
  console.log('\nTHE PINCH MOVES THE PICTURE: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); console.log('\nTHE PINCH MOVES THE PICTURE: ' + pass + ' passed, ' + (fail + 1) + ' failed'); process.exit(1); });
