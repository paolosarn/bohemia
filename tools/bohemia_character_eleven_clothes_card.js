#!/usr/bin/env node
/* CHARACTER ELEVEN (12/6/26, rule 518 (a)): THE CLOTHES ARE PARTS, the VOTE card. One man off the dice and his own man, put together in
   a real browser by engine/bohemia_man_kit.js, in every outfit on the rail (front, three-quarter, back, at three screen pixels a
   render pixel), the three marks FACES 1 draws on the head itself on his talking face, and the chair as a phone shows it.
     node tools/bohemia_character_eleven_clothes_card.js <out.png> [<phone chair screenshot.png>] */
'use strict';
const path = require('path'), fs = require('fs'), http = require('http');
const ROOT = path.dirname(__dirname), OUT = process.argv[2], SHOT = process.argv[3] || null;
const MIME = { '.js': 'application/javascript', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); const f = u === '/__shot.png' && SHOT ? SHOT : path.join(ROOT, u);
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
(async () => {
  const { chromium } = require('playwright'); await new Promise(r => srv.listen(0, '127.0.0.1', r)); const B = 'http://127.0.0.1:' + srv.address().port;
  const b = await chromium.launch(); const p = await b.newPage(); await p.goto(B + '/engine/bohemia_man_kit.js'); await p.setContent('<html><body></body></html>');
  await p.addScriptTag({ url: B + '/engine/bohemia_man_kit.js' });
  const png = await p.evaluate(([B, shot]) => new Promise(res => { window.BOHEMIA_MAN_KIT_BASE = B + '/slices/man_kit/'; const MK = BohemiaManKit;
    MK.load(async () => { const K = MK.loaded(), z = 3, R = MK.rows(), w = (r, v) => ((R[r].find(o => o.id === v) || {}).label || '-');
      const men = [Object.assign(MK.own(), {}), Object.assign(MK.random(4242), { beard: 'full_beard', mark: null }), MK.random(90210)];
      const outs = K.outfits.map(o => o.id), turns = ['S', 'SE', 'N'], colW = 3 * 30 * z + 24, rowH = 125 * z + 40;
      const shotImg = shot ? await new Promise(r => { const im = new Image(); im.onload = () => r(im); im.onerror = () => r(null); im.src = B + '/__shot.png'; }) : null;
      const C = document.createElement('canvas'); C.width = 40 + outs.length * colW + (shotImg ? 400 : 0); C.height = 70 + men.length * rowH + 330; const x = C.getContext('2d');
      x.fillStyle = '#0b0907'; x.fillRect(0, 0, C.width, C.height); x.font = 'bold 24px ui-monospace,Menlo,monospace'; x.fillStyle = '#d9a85a';
      x.fillText('THE CLOTHES ARE PARTS: EVERY OUTFIT ON THE RAIL ON THE MAN YOU MAKE', 40, 36);
      x.font = '15px ui-monospace,Menlo,monospace'; x.fillStyle = '#cdbb98'; x.fillText('front, three-quarter and back, put together in the game from his parts; three screen pixels a render pixel', 40, 58);
      x.imageSmoothingEnabled = false; const F = [K.fight.foot[0] + K.fight.origin[0], K.fight.foot[1] + K.fight.origin[1]];
      for (let m = 0; m < men.length; m++) for (let c = 0; c < outs.length; c++) {
        const q = Object.assign({}, men[m], { outfit: outs[c] }); await new Promise(r => MK.want(q, () => {
          const Y = 70 + m * rowH, X0 = 40 + c * colW;
          turns.forEach((d, i) => { const fr = MK.frame(q, d); if (fr) x.drawImage(fr, Math.round(X0 + 45 + i * 30 * z - F[0] * z), Math.round(Y + rowH - 40 - F[1] * z), fr.width * z, fr.height * z); });
          x.font = '14px ui-monospace,Menlo,monospace'; x.fillStyle = '#d9a85a'; if (m === 0) x.fillText(w('outfit', outs[c]), X0, Y + 14);
          r(); }));
      }
      for (let m = 0; m < men.length; m++) { const q = MK.clean(men[m]); x.font = '13px ui-monospace,Menlo,monospace'; x.fillStyle = '#9c8a6a';
        x.fillText(w('skin', q.skin) + ' SKIN · ' + (q.hair === 'own' ? 'HIS OWN CUT' : w('hair', q.hair)) + ' · ' + w('colour', q.colour) + ' HAIR · ' + (q.beard ? w('beard', q.beard) : 'NO BEARD'), 40, 70 + (m + 1) * rowH - 12); }
      /* the three marks on his talking face */
      const FY = 70 + men.length * rowH + 20; x.font = 'bold 18px ui-monospace,Menlo,monospace'; x.fillStyle = '#d9a85a'; x.fillText('THE THREE NEW MARKS, ON HIS FACE (128 PX)', 40, FY);
      const head = { outfit: K.own.outfit, skin: 'tan', hair: 'temple_taper', colour: 'black', beard: null };
      const ms = [null, 'broken_nose', 'cauliflower_ear', 'clouded_eye'];
      for (let i = 0; i < ms.length; i++) { const q = Object.assign({}, head, { mark: ms[i] }); await new Promise(r => MK.want(q, () => { const f = MK.face(q, 'rest', 256); if (f) { x.imageSmoothingEnabled = true; x.drawImage(f, 40 + i * 290, FY + 14, 256, 256); }
        x.font = '14px ui-monospace,Menlo,monospace'; x.fillStyle = '#cdbb98'; x.fillText(ms[i] ? w('mark', ms[i]) : 'NO MARK', 40 + i * 290, FY + 290); r(); }, 'face')); }
      if (shotImg) { const s = Math.min(380 / shotImg.width, (C.height - 90) / shotImg.height); x.imageSmoothingEnabled = true; x.drawImage(shotImg, C.width - 390, 70, shotImg.width * s, shotImg.height * s);
        x.font = '14px ui-monospace,Menlo,monospace'; x.fillStyle = '#d9a85a'; x.fillText('THE CHAIR ON A PHONE', C.width - 390, 62); }
      res(C.toDataURL('image/png')); }); }), [B, !!SHOT]);
  fs.writeFileSync(OUT, Buffer.from(png.split(',')[1], 'base64')); await b.close(); srv.close(); console.log('CARD', OUT);
})();
