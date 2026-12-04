/* ============================================================================
   IS A MODULE ON THE PAGE, ONCE? (PLUMBER 9, 12/4/26, VAMILY rule 495(a) and (b))

   The one answer every gate asks when it checks that a page carries an engine module. A module reaches a page one of
   two ways: LOADED FROM ITS FILE by a plain tag (<script src="../engine/x.js"></script>, the road's R1: one thing, one
   place), or PASTED between its banners (the older way, the same code in two places). A check that only knows the
   banners goes red the day the module moves to its file, though the game is the same; that check is stale, not right
   (rule 495(a): a stale check comes back to the truth). The truth it guarded is kept whole here: the module is on the
   page EXACTLY ONCE, by one tag or by one opener and one closer, never both, never twice.

     const { onPage } = require('./bohemia_on_the_page.js');
     onPage(html, 'engine/bohemia_pockets.js')  ->  { ok, tagged, opened, closed, how }
   ============================================================================ */
'use strict';
const count = (s, sub) => s.split(sub).length - 1;

function onPage(html, rel, from) {
  const file = String(rel).replace(/^\.?\//, '');
  const src = (from || '../') + file;                       // the pages live in slices/, so ../engine/x.js
  const tagged = count(html, '<script src="' + src + '"></script>');
  const opened = count(html, '/* ==== ' + file + ' ==== */');
  const closed = count(html, '/* ==== /' + file + ' ==== */');
  const byTag = tagged === 1 && opened === 0 && closed === 0;
  const pasted = tagged === 0 && opened === 1 && closed === 1;
  return { ok: byTag || pasted, tagged, opened, closed, how: byTag ? 'its file' : pasted ? 'pasted' :
    'tag ' + tagged + ', opener ' + opened + ', closer ' + closed };
}

module.exports = { onPage };
