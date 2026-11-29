/* SERVE THE SITE (FIXES 6, 11/28/26, rule 495(b)): a checker's local server that answers what GitHub Pages publishes and nothing
   more: the repo's files under the publish list's own roots (tools/bohemia_publish_list.js ROOTS: slices, engine, records/target),
   at the paths the site has them (/slices/BOHEMIA_DEMO.html, /engine/..., /records/target/...), so a page's ../engine/ and
   ../records/target/ resolve as they do live.
   MEASURED: six old checkers (FORETOLD, SCREEN FACE, CASING FACE, PHONE OBJECT, CITY RAIL, INSTALL PATH) each pasted a server
   rooted at slices/ alone, so the map's own ../engine/bohemia_job_pay.js (ECONOMY FIVE 11/28) 404'd under them and the map threw
   'BohemiaJobPay is not defined', a red the live site never shows (Pages publishes engine/). One server here; they call it.
     const S = require('../tools/bohemia_serve_the_site.js');
     const srv = await S.serve(PORT);           // PORT 0 for any free port
     await page.goto(S.url(srv, 'BOHEMIA_DEMO.html'));   // http://127.0.0.1:<port>/slices/BOHEMIA_DEMO.html  */
'use strict';
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.dirname(__dirname);
const { ROOTS } = require(path.join(ROOT, 'tools', 'bohemia_publish_list.js'));
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.gif': 'image/gif', '.mp3': 'audio/mpeg',
  '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.txt': 'text/plain', '.webmanifest': 'application/manifest+json' };
function published(rel) { return ROOTS.some(r => rel === r || rel.indexOf(r + '/') === 0); }
function serve(port) {
  return new Promise((res, rej) => {
    const s = http.createServer((rq, rs) => {
      const rel = decodeURIComponent(rq.url.split('?')[0]).replace(/^\/+/, '');
      const f = path.join(ROOT, rel);
      if (!f.startsWith(ROOT + path.sep) || !published(rel) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; return rs.end('no'); }
      rs.setHeader('content-type', TYPE[path.extname(f).toLowerCase()] || 'application/octet-stream');
      fs.createReadStream(f).pipe(rs);
    });
    s.on('error', rej);
    s.listen(port || 0, '127.0.0.1', () => res(s));
  });
}
const url = (srv, file) => 'http://127.0.0.1:' + srv.address().port + '/slices/' + String(file).replace(/^\/+/, '');
module.exports = { serve, url, published, ROOT };
