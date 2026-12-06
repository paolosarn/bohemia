#!/usr/bin/env node
/* CHARACTER TEN (12/6/26, VAMILY rule 518): THE MAN IS PARTS, the VOTE card. BEFORE: the old chair as it opened on main (a
   screenshot made by tools/bohemia_drive_the_demo.js on a worktree of the sha before). AFTER: the new chair on the same phone,
   and twelve men off the dice, each put together in a real browser by engine/bohemia_man_kit.js from the kit in slices/man_kit:
   his face, his eight turns standing as the fight draws him, and his walk on the map, at the game's own pixels.
     node tools/bohemia_character_ten_the_man_is_parts_card.js <before.png> <after.png> <out.webp>
   Words on the card are attempts, draft:true. */
'use strict';
const path = require('path'), fs = require('fs'), http = require('http');
const ROOT = path.dirname(__dirname);
const [BEFORE, AFTER, OUT] = process.argv.slice(2);
const MIME = { '.html': 'text/html', '.js': 'application/javascript', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); let f = path.join(ROOT, u);
  if (u.startsWith('/__shot/')) f = u === '/__shot/before' ? BEFORE : AFTER;
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'image/png' }); fs.createReadStream(f).pipe(r); });
(async () => {
  const { chromium } = require('playwright');
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const B = 'http://127.0.0.1:' + srv.address().port;
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 1200 } });
  await p.goto(B + '/slices/man_kit/kit.json'); await p.setContent('<html><body style="margin:0;background:#0b0907"></body></html>');
  await p.addScriptTag({ url: B + '/engine/bohemia_man_kit.js' });
  const png = await p.evaluate((B) => new Promise(res => {
    window.BOHEMIA_MAN_KIT_BASE = B + '/slices/man_kit/';
    const MK = BohemiaManKit, img = (u) => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = u; });
    MK.load(async () => {
      const bef = await img(B + '/__shot/before'), aft = await img(B + '/__shot/after');
      const W = 1600, sh = 900, sw = Math.round(sh * bef.width / bef.height), men = [];
      for (let i = 0; i < 12; i++) men.push(i === 0 ? MK.own() : MK.random(i * 7919 + 3));
      const C = document.createElement('canvas'); C.width = W; C.height = 40 + sh + 40 + 215; const x = C.getContext('2d');
      x.fillStyle = '#0b0907'; x.fillRect(0, 0, W, C.height); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high';
      x.font = 'bold 22px ui-monospace,Menlo,monospace'; x.fillStyle = '#d9a85a';
      x.fillText('BEFORE: PICK A STRANGER', 40, 30); x.fillText('NOW: MAKE HIM, PART BY PART', 60 + sw, 30);
      x.drawImage(bef, 40, 40, sw, sh); x.drawImage(aft, 60 + sw, 40, sw, sh);
      x.strokeStyle = '#3b3024'; x.lineWidth = 2; x.strokeRect(40, 40, sw, sh); x.strokeRect(60 + sw, 40, sw, sh);
      /* the twelve off the dice, at the game's pixels: face, the eight turns, the map walk */
      const ox = 80 + 2 * sw; x.fillText('TWELVE MEN OFF THE DICE', ox, 30);
      x.font = '13px ui-monospace,Menlo,monospace';
      let n = 0; const put = (M, m, i) => {
        const col = i % 2, row = (i / 2) | 0, X = ox + col * ((W - ox - 30) / 2), Y = 40 + row * 150;
        x.drawImage(M.faces.rest_128, X, Y, 96, 96);
        x.imageSmoothingEnabled = false;
        ['S', 'E', 'N'].forEach((d, j) => { const c = M.stills[d]; if (c) x.drawImage(c, X + 100 + j * 52, Y + 110 - c.height, c.width, c.height); });
        x.imageSmoothingEnabled = true;
        x.fillStyle = '#cdbb98'; const R = MK.rows(), w = (r, v) => ((R[r].find(o => o.id === v) || {}).label || 'CLEAN');
        x.fillText(w('skin', m.skin) + ' · ' + w('hair', m.hair), X, Y + 126); x.fillText(w('colour', m.colour) + ' · ' + (m.beard ? w('beard', m.beard) : 'NO BEARD'), X, Y + 142);
      };
      for (let i = 0; i < men.length; i++) await new Promise(r => MK.make(men[i], () => { put(MK.made(), MK.clean(men[i]), i); r(); }));
      /* the fight's own cells of three of them, and the map's walk, at one to one */
      const yy = 40 + sh + 50; x.font = 'bold 18px ui-monospace,Menlo,monospace'; x.fillStyle = '#d9a85a';
      x.fillText('THE SAME MEN WHERE THE GAME DRAWS THEM: THE FIGHT (STAND, WALK, SWING, HIT, FALL) AND THE MAP, AT THE GAME\'S OWN PIXELS', 40, yy - 12);
      for (let k = 0; k < 4; k++) await new Promise(r => MK.make(men[k * 3], () => { const M = MK.made(), F = M.fight, t = F.meta.t; x.imageSmoothingEnabled = false;
        /* his stand, a walk key, the swing, the blow that rocks him and the fall, in YOU's cells at one to one (facing SE), then his map walk */
        [0, 2, 11, 14, 17].forEach((c, j) => { const i = (1 * F.meta.cols + c) * 6; if (t[i + 4]) x.drawImage(F.atlas, t[i], t[i + 1], t[i + 4], t[i + 5], 40 + k * 390 + j * 58 - 40 + t[i + 2], yy + 6 + t[i + 3], t[i + 4], t[i + 5]); });
        x.drawImage(M.map.img, 98 * 2, 143, 98, 143, 40 + k * 390 + 300, yy + 30, 98, 143); r(); }));
      res(C.toDataURL('image/png'));
    });
  }), B);
  const buf = Buffer.from(png.split(',')[1], 'base64');
  const tmp = OUT.replace(/\.webp$/, '.png'); fs.writeFileSync(tmp, buf);
  await b.close(); srv.close();
  console.log('card', tmp);
})();
