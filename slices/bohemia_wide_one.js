/* ======================================================================================================================
   WIDE ONE (12/14/26): THE TOWN'S SHEETS ON A COMPUTER'S GLASS
   Standing screen law 17 (Paolo 12/13: 'You don't know how to serve me for my phone and then my widescreen laptop monitor'):
   on the laptop the game uses the width, nothing tiny in a corner, nothing hugging one side, the phone in its one place.
   The coordinator's eyes 12/13 round three (records/BOHEMIA_COORDINATOR_EYES_12_13_26.md), on his 1920 x 1080:
     L3  the shop sat in a 1040 px middle strip, the left and right thirds just the town behind dark glass; the prices 9 px.
     L4  no phone in the shop (law 16, ONE GAME, ONE PHONE).
     and after STORE THREE: 'the panel is see-through, so the town's people and buildings show through the bag, which reads as
         faint lines with no slots drawn'.
   WHAT THIS DOES ON A COMPUTER (a mouse, a glass at least 1100 x 560, held wide), and on EVERY glass the cells' wells (the last item):
     - the phone stays in its corner under a town's sheet (slices/bohemia_phone.js staysForSheets) and a shop, the stall and the hall
       take the whole width it leaves (BOHEMIA_SETTLEMENT_SCREEN.html placeChrome);
     - a shop is three columns side by side, the shelf, the bag and the compare, each a third of that width, the cells 60 px with
       their prices at 13 px;
     - every cell is a dark well of its own (the VHS backing of the sheet stays the 20 to 40 percent tape, rule 607; the pieces
       sit in wells so the town under the tape never reads through a slot).
   window.__WIDE_ONE_OFF = true before load: the old laptop sheet (a checker's switch).
   [bb Battle Brothers' marketplace on a 1080p screen: the stash on the left, the shop's goods on the right, both full height,
    big cells with the price under each; nothing is a strip in the middle of the screen.]
   [analog horror: the shop is a pawnbroker's case seen through a camcorder's viewfinder, the goods each in their own black felt hole.]
   ==================================================================================================================== */
(function () {
  'use strict';
  if (window.BohemiaWideOne || window.__WIDE_ONE_OFF) return;
  var Q = '(pointer:fine) and (hover:hover) and (min-width:1100px) and (min-height:560px) and (min-aspect-ratio:4/3)';
  var X = 'html:not(#wo-x) body #sheet.on:has(>#sbody>.acts>#shopbox)', P = X + ' #sbody #shopbox';   /* STORE THREE's one fixed shop (BOHEMIA_SETTLEMENT_SCREEN.html __THE_SHOP_IS_ONE_FIXED_SCREEN__), one id more than its rules */
  var CELL = 60;
  var CSS = '@media ' + Q + '{'
    /* MEASURED on his 1917 x 863: the sheet was 1643 wide and the shop's box 1151 of it (the body's column held the box to its
       content's width), and STORE THREE's big cells waited for a glass 900 tall: his is 863, so the prices stood at 11 px */
    + X + '>#sbody>.acts{align-self:stretch!important;width:auto!important}'
    + P + '{grid-template-columns:minmax(0,1.15fr) minmax(0,1fr) minmax(400px,1fr)!important;column-gap:18px!important}'
    /* the cells: 60 px, the piece 36 px, the price 13 px, each in a dark well of its own (the tape behind stays the tape, rule 607) */
    + P + ' .grid{grid-template-columns:repeat(auto-fill,minmax(' + CELL + 'px,1fr))!important;gap:4px!important}'
    + P + ' .slot{height:' + CELL + 'px!important;min-height:' + CELL + 'px!important}'
    + P + ' .slot img.pk{height:36px!important}'
    + P + ' .slot em,' + P + ' .grid.bag .slot em{font-size:13px!important;line-height:14px!important}'
    + P + ' .slot em.money::before{width:11px!important;height:11px!important}'
    + P + ' .sx-head>.gridh,' + P + ' .grow{font-size:12px!important}'
    + '}'
    /* EVERY GLASS: every cell a dark well of its own, the bag's empty room quiet but drawn. MEASURED: over a busy town the bag's empty
       slots at 32 percent read as faint lines, no slots (the coordinator, 12/13q, on the laptop); on a phone they sat on a dark band the
       walk-up left under the shop, which is gone now (BOHEMIA_SETTLEMENT_SCREEN.html leadLiftWant), so the phone needs the wells too */
    + P + ' .slot{background-color:rgba(8,9,8,.84)!important;box-shadow:inset 0 0 0 1px rgba(224,173,58,.16),inset 0 2px 6px rgba(0,0,0,.7)}'
    + P + ' #baggrid>.slot:not(.full){opacity:.6!important}';
  function plant(doc) {
    if (!doc || doc.getElementById('wide-one-css')) return;
    var st = doc.createElement('style'); st.id = 'wide-one-css'; st.textContent = CSS;
    (doc.head || doc.documentElement).appendChild(st);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { plant(document); }); else plant(document);
  window.BohemiaWideOne = { query: Q, cell: CELL, on: function () { try { return matchMedia(Q).matches; } catch (e) { return false; } } };
})();
