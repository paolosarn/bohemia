/* ONE DOG, ONE BODY (DOGS ONE 12/15/26, ask row 1205; Paolo: 'also the dogs are weird bro they look like a coyote but when they
   attack they look like a dog its buggy and ugly asf man'). Record: records/BOHEMIA_DOGS_ONE_ONE_DOG_ONE_BODY_12_15_26.md.
   MEASURED before the fix, from his late save (a road fight, the guard dog let go, every draw of it logged by its sheet): standing it
   was slices/rig_idles/beast_feral_dog_shepherd_beast.webp (the 10/23 idles, rendered from the fox-built OLD model: a coyote), every
   move slices/fight_rig/beast_feral_dog_shepherd.webp (the 11/3 mutt), and both were the wild Feral Dogs' own sheets.
     D1 HIS DOG IS ITS OWN ANIMAL: every dog row of records/target/bb/hounds.json names a fight look (look.fight) that is in the fight's
        index, a beast with every move (stand, walk, bite, hit, fall), and is NOT a wild animal's: no enemy kind wears it
        (ours.beast_rig_looks, the enemy rows' beast.rig) and it is never the coyote's
     D2 ONE MODEL: the row's model (look.model) is in the repo, and its idles (slices/rig_idles) and its camp rest (slices/camp_dog) both
        say they were rendered from that same model, and the idles' fight sheet is the row's
     P1 THE SAME BODY IN EVERY PICTURE (pixels, at the sheets' own size, every facing): his dog's resting idle lies on its standing
        picture (silhouette overlap 0.85 or more) and every idle pose wears its coat (mean colour within 15); the camp's rest and the icon
        wear the same coat (mean colour within 20 of the standing pictures). The wild beasts that have idles (the mutt, the dire wolf, the
        cave hyena) are held to the same overlap and coat: no animal in the fight changes body when it stops
     L1 IN HIS GAME: his late save (tools/bohemia_coordinator_late_save_eyes.js: day 52, ten killers), a road fight, the guard dog on a
        man, LET GO through the fight's own Unleash, then AUTO: every time the fight draws his dog, the sheet it draws from is logged;
        he is drawn standing (its idle) and moving, and every draw comes from his own look's two sheets, never a coyote's or a wild dog's
   PLANTED: --plant wild (his row's look.fight put back on the wild mutt's sheet: D1 and L1 red), --plant coyote (on the coyote's: D1
   and L1 red), --plant idle (his idles swapped for the dire wolf's, in the check only: P1 red). Each plant must turn its legs red.
   node gates/one_dog_one_body_gate.js [--plant wild|coyote|idle] [--no-live] [--profile phone_portrait] */
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process'), os = require('os');
const ROOT = path.join(__dirname, '..');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const PLANT = arg('--plant', null), LIVE = !process.argv.includes('--no-live'), PROFILE = arg('--profile', 'phone_portrait');
const J = p => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
let pass = 0, fail = 0;
const ok = (name, cond, why) => { if (cond) { pass++; console.log('  ok   ' + name + (why ? '  [' + why + ']' : '')); } else { fail++; console.log('  FAIL ' + name + (why ? '  [' + why + ']' : '')); } };
const keyOf = f => f ? String(f).split('/').pop().replace(/\.webp$/, '') : null;

const H = J('records/target/bb/hounds.json'), FR = J('slices/fight_rig/fight_rig.json'), OURS = J('records/target/bb/ours.json');
const EN = J('records/target/bb/bohemia_enemies.json'), IDX = J('slices/rig_idles/rig_idles.json'), CAMP = J('slices/camp_dog/camp_dog.json');
const PLANT_FILE = { wild: 'slices/fight_rig/beast_feral_dog_shepherd.webp', coyote: 'slices/fight_rig/beast_coyote.webp' }[PLANT] || null;
if (PLANT_FILE) H.dogs.forEach(d => { d.look.fight = PLANT_FILE; });

/* the looks the wild animals wear: every enemy kind's rig look, every enemy row's beast.rig, and the coyote */
function wildLooks() {
  const s = new Set(Object.values((OURS.beast_rig_looks || {}).value || {}));
  (function walk(o) { if (!o || typeof o !== 'object') return; if (o.beast && typeof o.beast === 'object' && o.beast.rig) s.add(o.beast.rig);
    for (const k in o) walk(o[k]); })(EN);
  s.add('beast_coyote');
  return s;
}

(async () => {
  console.log('ONE DOG, ONE BODY' + (PLANT ? ' -- PLANTED: ' + PLANT : ''));
  const wild = wildLooks();
  /* D1 */
  const dogs = H.dogs || [];
  const d1 = dogs.map(d => { const k = keyOf(d.look && d.look.fight), L = k && FR.looks[k];
    const clips = L && L.clips ? ['stand', 'walk', 'bite', 'hit', 'fall'].filter(c => !(L.clips[c] && L.clips[c].length)) : ['all'];
    return { id: d.id, look: k, inIndex: !!L, beast: !!L && L.kind === 'beast', file: !!L && fs.existsSync(path.join(ROOT, 'slices/fight_rig', L.file)), missing: clips, wild: wild.has(k) }; });
  ok('D1 HIS DOG IS ITS OWN ANIMAL: ' + JSON.stringify(d1), dogs.length > 0 && d1.every(r => r.inIndex && r.beast && r.file && !r.missing.length && !r.wild),
    'the wild looks: ' + [...wild].filter(k => /dog|coyote|wolf|hound/.test(k)).join(', '));
  /* D2 */
  const d2 = dogs.map(d => { const k = keyOf(d.look && d.look.fight), m = d.look && d.look.model, ij = IDX.looks && IDX.looks[k] ? J('slices/rig_idles/' + IDX.looks[k].json) : null;
    const camp = CAMP.looks && CAMP.looks[k];
    return { id: d.id, model: m, modelInRepo: !!m && fs.existsSync(path.join(ROOT, m)), idles: !!ij, idleModel: ij && ij.model, idleFight: ij && ij.fight, fight: FR.looks[k] && FR.looks[k].file, camp: !!camp, campModel: camp && camp.model }; });
  ok('D2 ONE MODEL: ' + JSON.stringify(d2), d2.every(r => r.modelInRepo && r.idles && r.idleModel === r.model && r.idleFight === r.fight && r.camp && r.campModel === r.model));

  /* P1 and L1 need a browser: the pixels are read by the browser's own decoder (data URLs, so nothing taints) */
  const { chromium } = require('playwright');
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    const url = p => 'data:image/' + (p.endsWith('.png') ? 'png' : 'webp') + ';base64,' + fs.readFileSync(path.join(ROOT, p)).toString('base64');
    const looks = [...new Set(dogs.map(d => keyOf(d.look && d.look.fight)))].filter(k => FR.looks[k]).map(k => ({ k, his: true }))
      .concat(['beast_feral_dog_shepherd', 'beast_dire_wolf', 'beast_cave_hyena'].filter(k => FR.looks[k] && IDX.looks[k]).map(k => ({ k, his: false })));
    const jobs = looks.map(({ k, his }) => {
      const L = FR.looks[k]; let ik = k;
      if (PLANT === 'idle' && his) ik = 'beast_dire_wolf';
      const ij = IDX.looks[ik] ? J('slices/rig_idles/' + IDX.looks[ik].json) : null, camp = CAMP.looks[k];
      return { k, his, L, dirs: FR.dirs, fight: url('slices/fight_rig/' + L.file), idle: ij && url('slices/rig_idles/' + ij.sheets.beast.file), ij,
        camp: his && camp ? { url: url('slices/camp_dog/' + camp.file), w: camp.w, h: camp.h } : null,
        icon: his ? url('slices/' + (dogs.filter(d => keyOf(d.look.fight) === k)[0].look.icon)) : null };
    });
    const res = await page.evaluate(async (jobs) => {
      const img = u => new Promise((r, x) => { const i = new Image(); i.onload = () => r(i); i.onerror = x; i.src = u; });
      const px = (i) => { const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d'); g.drawImage(i, 0, 0); return g.getImageData(0, 0, i.width, i.height); };
      const cell = (D, x, y, w, h) => { const o = new Uint8ClampedArray(w * h * 4); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const a = ((y + j) * D.width + x + i) * 4, b = (j * w + i) * 4; if (x + i < 0 || y + j < 0 || x + i >= D.width || y + j >= D.height) continue; for (let c = 0; c < 4; c++) o[b + c] = D.data[a + c]; } return o; };
      const mean = (A) => { let n = 0, s = [0, 0, 0]; for (let i = 0; i < A.length; i += 4) if (A[i + 3] > 0) { n++; s[0] += A[i]; s[1] += A[i + 1]; s[2] += A[i + 2]; } return n ? s.map(v => v / n) : null; };
      const gap = (a, b) => a && b ? (Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2])) / 3 : 999;
      const out = [];
      for (const j of jobs) {
        const F = px(await img(j.fight)), w = j.L.w, h = j.L.h, r = { k: j.k, his: j.his, rest: [], coat: 0 };
        const stands = j.dirs.map((d, row) => cell(F, j.L.clips.stand[0] * w, row * h, w, h));
        const standMean = mean(stands.reduce((acc, s) => { const o = new Uint8ClampedArray(acc.length + s.length); o.set(acc); o.set(s, acc.length); return o; }, new Uint8ClampedArray(0)));
        if (j.idle) {
          const I = px(await img(j.idle)), poses = Object.keys(j.ij.poses.beast);
          j.dirs.forEach((d, row) => {
            poses.forEach((p, pi) => {
              const ci = j.ij.poses.beast[p][row]; if (ci == null) return; const [x, y, cw, ch, dx, dy] = j.ij.sheets.beast.cells[ci];
              const B = new Uint8ClampedArray(w * h * 4), src = cell(I, x, y, cw, ch);
              for (let jj = 0; jj < ch; jj++) for (let ii = 0; ii < cw; ii++) { const X = dx + ii, Y = dy + jj; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; const a = (jj * cw + ii) * 4, b = (Y * w + X) * 4; for (let c = 0; c < 4; c++) B[b + c] = src[a + c]; }
              const A = stands[row]; let and = 0, or = 0;
              for (let i = 3; i < A.length; i += 4) { const u = A[i] > 0, v = B[i] > 0; if (u && v) and++; if (u || v) or++; }
              const g = gap(mean(A), mean(B));
              if (pi === 0) r.rest.push({ d, iou: +(and / Math.max(1, or)).toFixed(2), coat: +g.toFixed(1) });
              r.coat = Math.max(r.coat, +g.toFixed(1));
            });
          });
        }
        if (j.camp) { const C = px(await img(j.camp.url)); r.camp = +gap(mean(C.data), standMean).toFixed(1); }
        if (j.icon) { const C = px(await img(j.icon)); r.icon = +gap(mean(C.data), standMean).toFixed(1); }
        out.push(r);
      }
      return out;
    }, jobs);
    res.forEach(r => {
      const minIou = Math.min(...r.rest.map(x => x.iou)), worst = r.rest.filter(x => x.iou === minIou)[0];
      const good = r.rest.length === 8 && minIou >= 0.85 && r.coat <= 15 && (!r.his || (r.camp <= 20 && r.icon <= 20));
      ok('P1 ' + (r.his ? 'HIS DOG ' : 'THE WILD ') + r.k + ' IS ONE BODY: its resting idle on its standing picture, the least overlap ' + minIou + ' (' + (worst && worst.d) + '), the widest coat gap of any idle ' + r.coat +
        (r.his ? ', the camp rest ' + r.camp + ', the icon ' + r.icon : ''), good, 'the bar: overlap 0.85, coat 15, camp and icon 20; the fox-built idles measured 0.18 to 0.60 and 28 to 76');
    });

    /* L1: his game */
    if (LIVE) {
      const out = fs.mkdtempSync(path.join(os.tmpdir(), 'one_dog_'));
      const hook = fs.readFileSync(path.join(__dirname, 'one_dog_one_body_hook.js'), 'utf8').split('__PLANT__').join(JSON.stringify(PLANT_FILE));
      const auto = "(() => { if (typeof FIGHT === 'undefined' || !FIGHT.S) return null; UI.auto = true; return 'auto'; })()";
      const steps = ['F:', 'w:3000', 'e:' + hook, 'w:2000', 'e:' + hook, 'w:2000', 'e:' + hook, 'w:3000', 'e:' + hook, 'e:' + auto, 'w:9000', 'e:' + hook, 'w:9000', 'e:' + hook];   /* the let-go is tried until it is one of his men's turns */
      fs.writeFileSync(path.join(out, 'steps.json'), JSON.stringify(steps));
      const log = cp.spawnSync('node', [path.join(ROOT, 'tools/bohemia_coordinator_late_save_eyes.js'), PROFILE, out, path.join(out, 'steps.json')], { cwd: ROOT, encoding: 'utf8', timeout: 600000, maxBuffer: 64 << 20 }).stdout || '';
      const lines = log.split('\n').filter(l => l.startsWith('BOHEMIA_FIGHT.html ')).map(l => { try { return JSON.parse(l.slice(19)); } catch (e) { return null; } }).filter(Boolean);
      const first = lines.filter(x => x.let)[0], last = lines.filter(x => x.tally).slice(-1)[0];
      const mine = first && first.dog ? first.dog.sheet : null, his = keyOf(mine);
      const t = last ? last.tally : {}, keys = Object.keys(t);
      const own = his ? ['slices/fight_rig/' + his + '.webp', 'slices/rig_idles/' + his + '_beast.webp'] : [];
      const stood = keys.some(k => /^stand/.test(k)), moved = keys.some(k => /^(walk|bite|hit|fall)/.test(k));
      const strangers = keys.filter(k => own.indexOf(k.split(' <- ')[1]) < 0);
      const wildDrawn = keys.filter(k => [...wild].some(w => k.indexOf('/' + w + '.webp') >= 0 || k.indexOf('/' + w + '_beast.webp') >= 0));
      ok('L1 IN HIS GAME (his late save, a road fight, ' + PROFILE + '): LET GO by ' + (first && first.man) + ', the dog ' + JSON.stringify(first && first.dog) + '; every draw of it: ' + JSON.stringify(t),
        !!first && !!first.dog && stood && moved && !strangers.length && !wildDrawn.length && wild.has(his) === false,
        strangers.length ? 'drawn from another sheet: ' + strangers.join('; ') : (wildDrawn.length ? 'a wild sheet: ' + wildDrawn.join('; ') : (stood && moved ? 'stood and moved, every draw its own' : 'it was not seen both standing and moving')));
      if (!lines.length) console.log(log.split('\n').slice(-12).join('\n'));
    }
  } finally { await browser.close(); }
  console.log('\nONE DOG, ONE BODY: ' + pass + ' passed, ' + fail + ' failed' + (PLANT ? ' (planted ' + PLANT + ': red is right)' : ''));
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('GATE ERROR', e && e.stack || e); process.exit(1); });
