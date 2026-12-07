#!/usr/bin/env node
/* BOHEMIA -- CHARACTER [hair four]: THE VOTE CARD'S PICTURES, FROM THE GAME'S OWN CAMERA (VAMILY rules 565(d), 580, 595, 596).

   Every picture here is composed by the game's own code (engine/bohemia_man_kit.js, the code the barber's mirror and NEW
   GAME's chair run), from the kit's own layers, on the made man at the size the maker draws him: nothing is painted for the
   card. The takes live only in a COPY of the kit (records/character/kit_renders/takes_kit, never published), packed by
   `python3 tools/bohemia_character_the_kit.py pack-takes records/character/kit_renders/takes_kit`; the game's own kit holds
   the first take of each cut (the one worn meanwhile).

   One sheet per cut: a row per take, his eight turns standing (three screen pixels a game pixel) and the face he talks with
   (two a pixel), in one hair colour.
       node tools/bohemia_character_hair_four_card.js            -> records/target/character/hair_four/HAIR_FOUR_<tag>.webp
*/
'use strict';
const path = require('path'), fs = require('fs'), http = require('http');
const ROOT = path.dirname(__dirname);
const KIT = process.env.BOHEMIA_TAKES_KIT || 'records/character/kit_renders/takes_kit/';
const OUT = path.join(ROOT, 'records/target/character/hair_four');
const MIME = { '.html': 'text/html', '.js': 'application/javascript', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png' };
/* the cuts and their takes, in the order the card asks them (tools/bohemia_character_hair_four.py ORDER and TAKES) */
const CARDS = [
  { tag: 'fauxhawk_wolf_cut', name: 'FAUXHAWK WOLF CUT', colour: 'brown', twin: 'shag',
    takes: [['fauxhawk_wolf_cut', 'A  THE PEAK: the ridge tall over the front, the sides kept over the ears, the back to the collar'],
            ['fauxhawk_wolf_cut_b', 'B  THE LOW RIDGE: lower and wider, messier, pushed forward more'],
            ['fauxhawk_wolf_cut_c', 'C  THE SHAG: the sides and the back grown longer and flicked out']] },
  { tag: 'emo_side_part', name: 'EMO SIDE PART', colour: 'dyed_black', twin: 'curtain_cut',
    takes: [['emo_side_part', 'A  TO THE SHOULDERS: a deep part, the bang over one eye to the cheek, straight'],
            ['emo_side_part_b', 'B  PAST THE SHOULDERS: the bang to the jaw, razor steps in the length']] },
  { tag: 'side_swoop', name: 'SIDE SWOOP', colour: 'black', twin: 'french_crop',
    takes: [['side_swoop', 'A  SHORT AND CHOPPY, the long fringe over one eye to the cheekbone'],
            ['side_swoop_b', 'B  THE SWOOP LONGER, to the jaw; the back a little longer']] },
  { tag: 'scene_chop', name: 'SCENE CHOP', colour: 'auburn', twin: 'layered_fall',
    takes: [['scene_chop', 'A  THE STACKED CROWN, razor layers past the shoulders, the side bang'],
            ['scene_chop_b', 'B  THE CROWN STACKED HIGHER over a shorter fall']] },
  { tag: 'straight_curtain', name: 'STRAIGHT CURTAIN', colour: 'black', twin: 'long_drop',
    takes: [['straight_curtain', 'A  A BLUNT FRINGE AT THE BROWS, the curtain to the chest'],
            ['straight_curtain_b', 'B  THE FRINGE DOWN TO THE LASHES, the curtain to the collarbone']] },
];
const FACINGS = ['S', 'SE', 'E', 'NE', 'N', 'NW', 'W', 'SW'];

const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); const f = path.join(ROOT, u);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });

(async () => {
  const { chromium } = require('playwright');
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const B = 'http://127.0.0.1:' + srv.address().port;
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 1000 } });
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.goto(B + '/' + KIT + 'kit.json');
  await p.setContent('<!doctype html><html><body style="margin:0;background:#000"></body></html>');
  await p.evaluate((k) => { window.BOHEMIA_MAN_KIT_BASE = location.origin + '/' + k; }, KIT);
  await p.addScriptTag({ url: B + '/engine/bohemia_man_kit.js' });
  fs.mkdirSync(OUT, { recursive: true });
  const only = process.argv[2] ? process.argv[2].split(',') : null;
  /* each card's TWIN (rule 82): the nearest cut already in the game, on the same man in the same colour, the same layout */
  const jobs = [];
  for (const C of CARDS) { jobs.push([C, '']); jobs.push([Object.assign({}, C, { name: C.name + ': THE NEAREST CUT IN THE GAME BEFORE IT',
    takes: [[C.twin, 'THE TWIN: ' + C.twin.replace(/_/g, ' ').toUpperCase() + ', the nearest cut the barber had before this one']] }), '_TWIN']); }
  for (const [C, suffix] of jobs) {
    if (only && only.indexOf(C.tag) < 0) continue;
    const url = await p.evaluate(async ([C, FACINGS]) => {
      const K = await new Promise(r => BohemiaManKit.load(ok => r(ok ? BohemiaManKit.loaded() : null)));
      if (!K) return 'NO KIT';
      const rows = [];
      for (const [id, words] of C.takes) {
        if (!K.layers[id]) return 'NO LAYER ' + id;
        const P = { outfit: K.own.outfit, skin: K.own.skin, hair: id, colour: C.colour, beard: null, mark: null };
        await new Promise(r => BohemiaManKit.want(P, r, 'both'));
        const men = FACINGS.map(f => BohemiaManKit.frame(P, f)); const face = BohemiaManKit.face(P, 'rest', 128);
        if (men.some(m => !m) || !face) return 'NOT DRAWN ' + id;
        rows.push({ words, men, face });
      }
      const S = 3, F = 2, PAD = 14, LH = 22;
      const bx = (c) => { const x = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1;
        for (let y = 0; y < c.height; y++) for (let xx = 0; xx < c.width; xx++) if (x[(y * c.width + xx) * 4 + 3]) { x0 = Math.min(x0, xx); x1 = Math.max(x1, xx); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
        return [x0, y0, x1, y1]; };
      /* one box for every man on the sheet (the head's top to the feet), so the takes stand on one line and nothing jitters */
      let U = [1e9, 1e9, -1, -1];
      rows.forEach(r => r.men.forEach(m => { const q = bx(m); U = [Math.min(U[0], q[0]), Math.min(U[1], q[1]), Math.max(U[2], q[2]), Math.max(U[3], q[3])]; }));
      const mw = (U[2] - U[0] + 1) * S, mh = (U[3] - U[1] + 1) * S, fw = rows[0].face.width * F, fh = rows[0].face.height * F;
      const rowH = Math.max(mh, fh) + LH + PAD, W = PAD + FACINGS.length * (mw + 6) + 18 + fw + PAD, H = 46 + rows.length * rowH + 30;
      const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'); x.imageSmoothingEnabled = false;
      x.fillStyle = '#16151a'; x.fillRect(0, 0, W, H);
      x.fillStyle = '#e8e0cc'; x.font = 'bold 20px monospace'; x.fillText(C.name + (C.takes.length > 1 ? ': ' + rows.length + ' TAKES, ON THE MAN YOU MAKE' : ''), PAD, 28);
      x.fillStyle = '#9a927e'; x.font = '13px monospace';
      x.fillText('the game\'s own picture: the barber\'s mirror and NEW GAME\'s chair draw him like this; 3 screen pixels a game pixel, the face 2', PAD, 44);
      rows.forEach((r, i) => {
        const y = 46 + i * rowH + 8;
        x.fillStyle = i ? '#cfc7b2' : '#f2d58a'; x.font = 'bold 15px monospace'; x.fillText(r.words + (i || C.takes.length < 2 ? '' : '   (worn in the game meanwhile)'), PAD, y + 14);
        r.men.forEach((m, j) => { const X = PAD + j * (mw + 6), Y = y + LH;
          x.fillStyle = '#2a2722'; x.fillRect(X, Y, mw, mh);
          x.drawImage(m, U[0], U[1], U[2] - U[0] + 1, U[3] - U[1] + 1, X, Y, mw, mh);
          x.fillStyle = '#6f6a5e'; x.font = '11px monospace'; x.fillText(FACINGS[j], X + 3, Y + 12); });
        const FX = PAD + FACINGS.length * (mw + 6) + 18; x.fillStyle = '#2a2722'; x.fillRect(FX, y + LH, fw, fh); x.drawImage(r.face, FX, y + LH, fw, fh);
      });
      x.fillStyle = '#6f6a5e'; x.font = '12px monospace'; x.fillText('turns: ' + FACINGS.join(' ') + '   |   right: the face he talks with (the portrait wears the cut the body wears)', PAD, H - 10);
      return c.toDataURL('image/webp', 1.0);
    }, [C, FACINGS]);
    if (!/^data:/.test(url)) { console.log('FAILED', C.tag, url); continue; }
    const f = path.join(OUT, 'HAIR_FOUR_' + C.tag + suffix + '.webp'); fs.writeFileSync(f, Buffer.from(url.split(',')[1], 'base64'));
    console.log('card', path.relative(ROOT, f));
  }
  if (errs.length) console.log('page errors', errs.slice(0, 3));
  await b.close(); srv.close();
})();
