#!/usr/bin/env node
/* ============================================================================
   SOUNDS FIVE: THE SOUNDS ALIVE, BY FILE (12/5/26; ask row 869, VAMILY rule 512(c); EYES 5's probe made whole).
   EYES 5 (records/BOHEMIA_EYES_FIVE_THE_12_4_BUILDS_AND_THE_CHEAP_LAPTOP_12_04_26.md 1b) wrapped decodeAudioData and counted the
   decoded sounds alive: 26 at the first town, 112 MB; 31 after two fights, 166 MB; the biggest songs decoded whole (230 s = 39 MB).
   This is the same count with the file each one came from, so a before and an after say WHICH sounds hold the memory:
     every fetch's ArrayBuffer is tagged with its URL (and every slice of it), every decodeAudioData (a live context's or an offline
     one's) registers its AudioBuffer as a WeakRef in the top page with that URL, its seconds, rate and channels; after two
     collections the ones still alive are summed by file and by folder.
   USE: node tools/bohemia_sounds_five_audio_alive.js [out.json] [--plan ffTTTTT] [--profile laptop|phone_portrait] [--alpha]
   The walk is tools/bohemia_his_path.js (rule 495(b): one walker); the laptop is EYES 5's (1366 x 768, the decode at 44.1 kHz).
   ============================================================================ */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.dirname(__dirname);
const HP = require(path.join(ROOT, 'tools', 'bohemia_his_path.js'));
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const OUT = args[0] && !args[0].startsWith('--') ? args[0] : '/tmp/claude-0/sounds_five_alive.json';

/* in every frame: tag buffers with their file, register every decoded sound in the top page */
const ARM = "(function(){ try {" +
  " var T = window.top; if (window === T) T.__AUD = { list: [], made: 0 };" +
  " var TAG = new WeakMap(); window.__AUDTAG = TAG;" +
  " var f0 = window.fetch; if (f0) window.fetch = function (u) { var url = String(u && u.url || u); return f0.apply(this, arguments).then(function (r) {" +
  "   try { var ab0 = r.arrayBuffer; r.arrayBuffer = function () { return ab0.call(r).then(function (ab) { try { TAG.set(ab, url); } catch (e) {} return ab; }); }; } catch (e) {} return r; }); };" +
  " var sl = ArrayBuffer.prototype.slice; ArrayBuffer.prototype.slice = function () { var o = sl.apply(this, arguments); try { var t = TAG.get(this); if (t) TAG.set(o, t); } catch (e) {} return o; };" +
  " var B = window.BaseAudioContext || window.AudioContext; if (!B || !B.prototype.decodeAudioData) return;" +
  " var d0 = B.prototype.decodeAudioData;" +
  " B.prototype.decodeAudioData = function (ab, ok, bad) { var url = (TAG.get(ab) || '?'), page = String(location.pathname).split('/').pop(), bytes = ab && ab.byteLength || 0;" +
  "   var reg = function (b) { try { var A = window.top.__AUD; A.made++; A.list.push({ r: new WeakRef(b), url: url, page: page, s: b.duration, sr: b.sampleRate, ch: b.numberOfChannels, mb: b.length * b.numberOfChannels * 4 / 1048576, bytes: bytes }); } catch (e) {} return b; };" +
  "   var p = d0.call(this, ab, ok ? function (b) { reg(b); ok(b); } : undefined, bad); if (p && p.then && !ok) return p.then(reg); return p; };" +
  " } catch (e) {} })();";

async function alive(M) {
  return M(() => {
    const A = window.__AUD; if (!A) return null;
    const by = {}, dirs = {}; let n = 0, mb = 0; const each = [];
    A.list = A.list.filter(x => !!x.r.deref());
    A.list.forEach(x => { n++; mb += x.mb; const f = x.url.replace(/^.*\/slices\//, '').replace(/\?.*$/, ''); by[f] = (by[f] || 0) + x.mb;
      const dir = f.split('/').slice(0, -1).join('/') || '.'; dirs[dir] = (dirs[dir] || 0) + x.mb; each.push([f, +x.s.toFixed(1), +x.mb.toFixed(2), x.sr]); });
    each.sort((a, b) => b[2] - a[2]);
    const r = o => Object.fromEntries(Object.entries(o).sort((a, b) => b[1] - a[1]).map(([k, v]) => [k, +v.toFixed(2)]));
    let pieces = null; try { pieces = window.SONGBOOK && SONGBOOK.held ? SONGBOOK.held() : null; } catch (e) {}
    return { n, mb: +mb.toFixed(1), made: A.made, byFile: r(by), byDir: r(dirs), biggest: each.slice(0, 12), songs: window.SONGBOOK ? SONGBOOK.state() : null, pieces };
  });
}

(async () => {
  const plan = HP.planSteps(opt('--plan', 'ffTTTTT'), 1), rows = [], t0 = Date.now();
  let D = null;
  const gc = async () => { try { const s = await D.page.context().newCDPSession(D.page); await s.send('HeapProfiler.collectGarbage'); await s.send('HeapProfiler.collectGarbage'); await s.detach(); } catch (e) {} };
  const take = async (label, M) => { await gc(); const a = await alive(M); rows.push({ label, secs: Math.round((Date.now() - t0) / 1000), a });
    console.log(label.padEnd(22), a ? (a.n + ' alive, ' + a.mb + ' MB (made ' + a.made + ') | ' + Object.entries(a.byDir).slice(0, 6).map(([k, v]) => k + ' ' + v).join(', ')) : 'no registry');
    fs.writeFileSync(OUT, JSON.stringify({ plan: opt('--plan', 'ffTTTTT'), profile: opt('--profile', 'laptop'), rows }, null, 1)); };
  await HP.walk({ steps: plan, profile: opt('--profile', 'laptop'), stripped: true, throttle: 1, collect: false, label: 'alive', log: false, alpha: args.includes('--alpha'), arm: ARM,
    onOpen: async (d) => { D = d; await new Promise(r => setTimeout(r, 6000)); await take('the first town', (fn, a) => d.page.evaluate(fn, a)); },
    onStep: async (kind, k, M) => { await take('after ' + kind + ' ' + k, M); } });
  console.log('wrote', OUT); process.exit(0);
})().catch(e => { console.error('THREW', e && e.stack || e); process.exit(1); });
