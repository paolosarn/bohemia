#!/usr/bin/env node
/* CHARACTER TEN (12/6/26, rule 518 (a)): THE MADE MAN BREATHES, the VOTE card. Three men off the dice, put together in a real browser
   by engine/bohemia_man_kit.js: ANIMATION's idle poses (the breath, a look, a scratch, a smoke, a stretch) facing the camera and his
   standing breath in all eight turns, at three screen pixels a render pixel.
     node tools/bohemia_character_ten_he_breathes_card.js <out.png> */
'use strict';
const path = require('path'), fs = require('fs'), http = require('http');
const ROOT = path.dirname(__dirname), OUT = process.argv[2];
const MIME = { '.js': 'application/javascript', '.json': 'application/json', '.webp': 'image/webp' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
(async () => {
  const { chromium } = require('playwright'); await new Promise(r => srv.listen(0, '127.0.0.1', r)); const B = 'http://127.0.0.1:' + srv.address().port;
  const b = await chromium.launch(); const p = await b.newPage(); await p.goto(B + '/engine/bohemia_man_kit.js'); await p.setContent('<html><body></body></html>');
  await p.addScriptTag({ url: B + '/engine/bohemia_man_kit.js' });
  const png = await p.evaluate((B) => new Promise(res => { window.BOHEMIA_MAN_KIT_BASE = B + '/slices/man_kit/'; const MK = BohemiaManKit;
    MK.load(async () => { const K = MK.loaded(), z = 3, poses = ['C', 'R_mid', 'lookL', 'scratch_a', 'smoke_mouth', 'stretch_up'].filter(x => K.idles.indexOf(x) >= 0);
      const men = [MK.random(11), MK.random(4242), MK.random(90210)], cw = 70 * z, ch = 125 * z;
      const C = document.createElement('canvas'); C.width = 40 + (poses.length + 8) * 64 * z * 0.5 + 60; C.height = 60 + men.length * (ch + 30); const x = C.getContext('2d');
      x.fillStyle = '#0b0907'; x.fillRect(0, 0, C.width, C.height); x.font = 'bold 22px ui-monospace,Menlo,monospace'; x.fillStyle = '#d9a85a';
      x.fillText('YOUR MAN BREATHES: HIS IDLE AND HIS EIGHT TURNS, PUT TOGETHER FROM HIS PARTS', 40, 34); x.imageSmoothingEnabled = false;
      const R = MK.rows(), w = (r, v) => ((R[r].find(o => o.id === v) || {}).label || 'CLEAN');
      for (let m = 0; m < men.length; m++) await new Promise(r => MK.want(men[m], () => {
        const Y = 60 + m * (ch + 30), F = [K.fight.foot[0] + K.fight.origin[0], K.fight.foot[1] + K.fight.origin[1]]; let X = 40;
        const put = (name) => { const c = MK.frame(men[m], name); if (c) x.drawImage(c, Math.round(X + 48 - F[0] * z), Math.round(Y + ch - 10 - F[1] * z), c.width * z, c.height * z); X += 32 * z; };
        poses.forEach(ps => put('IdleBare_S_k' + ('0' + K.idles.indexOf(ps)).slice(-2)));
        X += 40; K.dirs.forEach(d => put('IdleBare_' + d + '_k00'));
        x.font = '14px ui-monospace,Menlo,monospace'; x.fillStyle = '#cdbb98'; const q = MK.clean(men[m]);
        x.fillText(w('skin', q.skin) + ' · ' + w('hair', q.hair) + ' · ' + w('colour', q.colour) + ' · ' + (q.beard ? w('beard', q.beard) : 'NO BEARD'), 40, Y + ch + 14); r(); }));
      res(C.toDataURL('image/png')); }); }), B);
  fs.writeFileSync(OUT, Buffer.from(png.split(',')[1], 'base64')); await b.close(); srv.close(); console.log('card', OUT);
})();
