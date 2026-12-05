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

/* THE CODE A PAGE RUNS (PLUMBER NINE D, 12/5/26, the same rule). The other question a gate asks of a page: "does the
   surface he walks carry X" (a colour, a name, a line). The page's own bytes are no longer the answer once a module
   loads from its file; the answer is the page AND every local file it loads by a plain <script src>, in load order.

     const { codeThePageRuns } = require('./bohemia_on_the_page.js');
     codeThePageRuns('slices/BOHEMIA_CITY_WORLD.html')  ->  { text, files }   (files: the loaded files it read)

   A file the page names but the tree does not have is skipped and left out of `files` (THE SITE SERVES WHAT THE GAME
   LOADS is the check that cares about a missing one). A src on another host is never read. */
function codeThePageRuns(pagePath) {
  const fs = require('fs');
  const path = require('path');
  const abs = path.resolve(pagePath);
  const html = fs.readFileSync(abs, 'utf8');
  const parts = [html], files = [], seen = new Set();
  const re = /<script\b[^>]*\bsrc="([^"]+)"[^>]*>\s*<\/script>/g;
  let m;
  while ((m = re.exec(html))) {
    const src = m[1].split(/[?#]/)[0];
    if (/^(?:[a-z]+:)?\/\//i.test(src) || /^data:/i.test(src)) continue;
    const f = path.resolve(path.dirname(abs), src);
    if (seen.has(f)) continue;
    seen.add(f);
    let t;
    try { t = fs.readFileSync(f, 'utf8'); } catch (e) { continue; }
    parts.push(t);
    files.push(f);
  }
  return { text: parts.join('\n'), files };
}

module.exports = { onPage, codeThePageRuns };
