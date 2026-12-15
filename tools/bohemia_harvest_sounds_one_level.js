/* THE HARVEST IS HEARD: THE LEVELS, THROUGH THE GAME'S OWN OUTPUT CHAIN (HARVEST SOUNDS ONE 12/15/26; VAMILY rule 648(f), ask row 1207).
   The bullets' way and the punch's (tools/bohemia_bullet_lands_level.js PAGE_LIB: MUS.audio's compressor and brickwall in a real
   Chromium's OfflineAudioContext): each of slices/harvest_heard/'s two sounds gets the gain that lands its loudest 100 ms at its MARK
   after the chain, never past the gain where the chain's own output would peak over -1 dBFS.
   THE MARKS: the harvest plays on the end screen with the music going on under it (nothing ducks it); its loudest moment is the give,
   and the give sits where the fight's blows sit (a blow -15, a beast's bite -15, a big sweep -19; tools/bohemia_sounds_the_punch_level.js),
   so he hears it every harvest and it sits in the mix, never over it. The joint's snap a dB over the opening's give (bone is louder
   than hide). Everything else in each sound (the creak in the pause, the drips) is 8 to 30 dB under its give, so the body of each
   sound sits under the music and only the give comes through it.
   Also measured: WHERE THE GIVE IS in the decoded file (an mp3's encoder delay can move it): the first sharp rise after the sound's 0
   + 0.40 s; written as give_dec_s, and the gate holds it within 15 ms of at_s + give_s.
   Run after tools/bohemia_harvest_sounds_one.py:  node tools/bohemia_harvest_sounds_one_level.js */
'use strict';
const fs = require('fs');
const path = require('path');
const http = require('http');
const { chromium } = require('playwright');
const { PAGE_LIB, CAP } = require('./bohemia_bullet_lands_level.js');
const ROOT = path.dirname(__dirname);
const OUT = path.join(ROOT, 'slices', 'harvest_heard');
const MARK = { harvest_open: -16, harvest_joint: -15 };

/* the give's onset in a decoded buffer (shared with the gate): the first 2 ms window, after from_s, whose level is 14 dB over the
   40 ms before it */
const ONSET_LIB = `
  window.onsetAfter = function (d, from_s, to_s) {
    const w = Math.round(0.002 * SR), back = Math.round(0.04 * SR);
    const pw = (i, n) => { let s = 0; for (let j = Math.max(0, i - n); j < i; j++) s += d[j] * d[j]; return s / n + 1e-14; };
    for (let i = Math.round(from_s * SR); i < Math.min(d.length - w, Math.round(to_s * SR)); i += 8) {
      const now = pw(i + w, w), before = pw(i - w, back);
      if (10 * Math.log10(now / before) > 14 && now > 1e-5) return i / SR;
    }
    return -1;
  };
`;

function serve() {
  return http.createServer((rq, rs) => {
    const f = path.join(ROOT, decodeURIComponent(rq.url.split('?')[0]).replace(/^\/+/, ''));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; return rs.end('no'); }
    rs.setHeader('content-type', f.endsWith('.json') ? 'application/json' : f.endsWith('.mp3') ? 'audio/mpeg' : 'text/html');
    fs.createReadStream(f).pipe(rs);
  });
}

async function measure(page, dir) {
  return page.evaluate(async ({ MARK, CAP, dir }) => {
    const man = await (await fetch(dir + 'manifest.json')).json();
    const out = {};
    for (const [name, v] of Object.entries(man.voices)) {
      const buf = await dec(dir + v.file), takes = [[v.at_s, v.dur_s]];
      const pkAt = async (db) => peakOf(() => voiceDb(buf, takes, db, false));
      let ceil = CAP;
      if ((await pkAt(CAP)) > -1.0) { let a = -40, b = CAP; for (let i = 0; i < 12; i++) { const m = (a + b) / 2; if ((await pkAt(m)) > -1.0) b = m; else a = m; } ceil = a; }
      const mark = MARK[name];
      let r;
      const top = await voiceDb(buf, takes, ceil, false);
      if (top < mark) r = { db: +ceil.toFixed(2), capped: ceil < CAP ? 'peak' : 'gain', heard: +top.toFixed(2), peak: +(await pkAt(ceil)).toFixed(2) };
      else {
        let lo = -40, hi = ceil;
        for (let i = 0; i < 14; i++) { const mid = (lo + hi) / 2; if ((await voiceDb(buf, takes, mid, false)) < mark) lo = mid; else hi = mid; }
        const db = (lo + hi) / 2;
        r = { db: +db.toFixed(2), heard: +(await voiceDb(buf, takes, db, false)).toFixed(2), peak: +(await pkAt(db)).toFixed(2) };
      }
      const d = buf.getChannelData(0);
      r.give_dec_s = +onsetAfter(d, v.at_s + v.give_s - 0.1, v.at_s + v.give_s + 0.1).toFixed(4);
      r.len_dec_s = +(buf.length / buf.sampleRate).toFixed(3);
      out[name] = Object.assign({ file: v.file, at_s: v.at_s, dur_s: v.dur_s, give_s: v.give_s, mark }, r);
    }
    return out;
  }, { MARK, CAP, dir });
}

async function run() {
  const srv = serve();
  await new Promise(r => srv.listen(0, r));
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('http://127.0.0.1:' + srv.address().port + '/slices/harvest_heard/manifest.json');
  await page.addScriptTag({ content: PAGE_LIB + ONSET_LIB });
  const r = await measure(page, '/slices/harvest_heard/');
  await browser.close(); srv.close();
  const idx = { _readme: 'THE HARVEST IS HEARD, WHAT THE GAME READS (HARVEST SOUNDS ONE 12/15/26, VAMILY rule 648(f)): each sound\'s file, where its 0 is in '
    + 'the file (at_s), its length, its give one beat after its 0 (give_s) and where the give really is in the decoded file (give_dec_s), and the gain (db) '
    + 'that lands its loudest 100 ms at its mark after the game\'s own compressor and brickwall (tools/bohemia_harvest_sounds_one_level.js). '
    + 'Made by tools/bohemia_harvest_sounds_one.py from physical models; no recording, no voice.',
    made: '12/15/26', chain: 'MUS.audio: compressor -14 dB 6:1 knee 8 2 ms/120 ms, brickwall -5 dB 20:1 1 ms/80 ms', beat_s: 0.5, voices: r };
  fs.writeFileSync(path.join(OUT, 'index.json'), JSON.stringify(idx, null, 1));
  for (const [n, v] of Object.entries(r)) console.log('  ' + n.padEnd(14) + (v.db >= 0 ? '+' : '') + v.db.toFixed(1).padStart(5) + ' dB -> ' + v.heard.toFixed(1) + ' (mark ' + v.mark + ', peak ' + v.peak + ')' + (v.capped ? ' CAPPED by ' + v.capped : '') + '; the give at ' + v.give_dec_s + ' s in the file (wants ' + (v.at_s + v.give_s).toFixed(3) + '); ' + v.len_dec_s + ' s decoded');
}

module.exports = { MARK, ONSET_LIB, serve, measure };
if (require.main === module) run().catch(e => { console.error(e); process.exit(1); });
