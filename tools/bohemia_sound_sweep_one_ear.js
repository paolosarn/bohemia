#!/usr/bin/env node
/* SOUND SWEEP ONE: THE EAR AT THE BOTTOM DOOR (12/13/26, ask row 1138; record records/BOHEMIA_SOUND_SWEEP_ONE_EVERY_SOUND_12_13_26.md).

   Paolo 12/13: 'a full sweep of all this AI slop that is annoying me... the whole enchilada of the game.'

   WHY A NEW EAR. Every ear before this one hooked a DOOR the game itself names (playSFX, synthV, drumV, BOH_SFX.render, the
   BOHEMIA_SFX message), and every one of them learned the same lesson the hard way: a footstep, an hour chime, a radio, a cry
   comes through another door and the ear is deaf to it (tools/bohemia_ears_five_minutes.js says so in its own header). This one
   sits UNDER every door: the browser's own audio API, in every document (the shell, the map's frame, the fight's frame, the
   town's frame), before any page script runs.
     * every AudioBufferSourceNode.start: WHICH buffer (the file it was decoded from, or 'made' and who made it), who started it
       (the caller's function and line), when, and its LEVEL: the buffer's own peak times the largest gain on its path to the
       speaker (the graph is read off every connect(), each gain's largest value off every set and ramp);
     * every OscillatorNode.start, bucketed by caller (the music's voices are hundreds a minute: counted, not listed);
     * every HTMLMediaElement.play and every speechSynthesis.speak (a voice would break 'never a real person's voice');
     * every AudioContext made, per frame (one game, one clock);
     * THE END OF THE CHAIN: three AudioWorklet ears on the shell's own graph (the brickwall __LIMITER = everything he hears,
       the effects bus __SFXBUS, the music after his slider __MUSVOL), each 128-frame block's mean square and peak, and the
       brickwall's gain reduction every 100 ms (a limiter squashing hard is the digital 'clip' a phone plays);
     * optionally a recording of the end of the chain (--record), so a clip can be cut and heard.
   Every reading carries a SCENE label the route sets (title, door, map, travel, town, shop, phone, fight, spoils...).

   USE: node tools/bohemia_sound_sweep_one_ear.js [--route all|map|town|fight] [--record] [--alpha] [--out <json>]
        const EAR = require('./tools/bohemia_sound_sweep_one_ear.js');   EAR.ARM (the init script), EAR.open(opts), EAR.read(d)
   Nothing here decides anything: the record and the gate do. */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..');

/* ---- THE ARM: runs in EVERY document before its scripts ------------------------------------------------------------- */
const ARM = String.raw`(function(){
  if (window.__SW1) return;
  var E = window.__SW1 = { starts: [], sig: {}, ctx: 0, els: [], speech: [], decodes: 0, undecoded: [], errs: [],
    get frame(){ try { return window.top === window ? 'shell' : (location.pathname.split('/').pop() || '?'); } catch(e){ return '?'; } }, fb: [],
    scene: function(){ try { return (window.top.__SW1_SCENE) || '-'; } catch(e){ return '-'; } } };
  var abUrl = new WeakMap(), bufInfo = new WeakMap(), outs = new WeakMap(), pmax = new WeakMap(), nBuf = 0;
  function stackSig(){
    var s = ''; try { s = new Error().stack || ''; } catch(e){}
    var lines = s.split('\n').slice(1), keep = [];
    for (var i = 0; i < lines.length && keep.length < 3; i++) {
      var L = lines[i].trim();
      if (/__SW1|sw1wrap/.test(L)) continue;
      var m = L.match(/at (?:async )?([^ (]*) ?\(?(?:.*\/)?([^/:()]+):(\d+):\d+\)?$/);
      if (!m) { if (/<anonymous>/.test(L)) continue; keep.push(L.slice(0, 60)); continue; }
      keep.push((m[1] || 'anon') + '@' + m[2] + ':' + m[3]);
    }
    return keep.join(' < ');
  }
  /* the graph: who feeds whom, and every gain's largest value */
  try {
    var oc = AudioNode.prototype.connect;
    var earQ = new WeakMap();
    var frameEar = function(ctx){ if (window.top === window) return null; var e = earQ.get(ctx); if (e) return e; e = { node: null, pend: [] }; earQ.set(ctx, e);
      var src = "class F extends AudioWorkletProcessor{constructor(){super();this.s=[];this.p=[];}process(i){const c=i[0];let s=0,p=0;if(c&&c.length){const n=c[0].length;for(let k=0;k<c.length;k++){const a=c[k];for(let j=0;j<n;j++){const v=a[j];s+=v*v;const q=v<0?-v:v;if(q>p)p=q;}}s/=c.length*n;}this.s.push(s);this.p.push(p);if(this.s.length>=64){this.port.postMessage({s:this.s,p:this.p});this.s=[];this.p=[];}return true;}}registerProcessor('sw1-fear',F);";
      try { var url = URL.createObjectURL(new Blob([src], { type: 'application/javascript' }));
        ctx.audioWorklet.addModule(url).then(function(){ var w = new AudioWorkletNode(ctx, 'sw1-fear', { numberOfInputs: 1, numberOfOutputs: 1, outputChannelCount: [1] }); w.__sw1ear = true; var z = ctx.createGain(); z.gain.value = 0; oc.call(w, z); oc.call(z, ctx.destination);
          w.port.onmessage = function(ev){ if (E.fb.length < 20000) E.fb.push([Date.now(), E.scene(), ev.data.s, ev.data.p, ctx.sampleRate]); };
          e.node = w; e.pend.forEach(function(n){ try { oc.call(n, w); } catch(_e){} }); e.pend = []; }).catch(function(err){ E.errs.push('fear: ' + err); }); } catch(err){ E.errs.push('fear0: ' + err); }
      return e; };
    AudioNode.prototype.connect = function sw1wrapConnect(dst){ try { if (dst instanceof AudioNode) { var a = outs.get(this); if (!a) { a = []; outs.set(this, a); } if (a.indexOf(dst) < 0) a.push(dst);
        if (dst instanceof AudioDestinationNode && !this.__sw1ear) { var fe = frameEar(dst.context); if (fe) { if (fe.node) oc.call(this, fe.node); else fe.pend.push(this); } } } } catch(e){} return oc.apply(this, arguments); };
    var od = AudioNode.prototype.disconnect;
    AudioNode.prototype.disconnect = function sw1wrapDisconnect(dst){ try { if (!arguments.length) outs.delete(this); else if (dst instanceof AudioNode) { var a = outs.get(this); if (a) { var i = a.indexOf(dst); if (i >= 0) a.splice(i, 1); } } } catch(e){} return od.apply(this, arguments); };
    var AP = AudioParam.prototype, note = function(p, v){ try { v = Math.abs(+v); if (isFinite(v)) { var o = pmax.get(p) || 0; if (v > o) pmax.set(p, v); } } catch(e){} };
    ['setValueAtTime','linearRampToValueAtTime','exponentialRampToValueAtTime','setTargetAtTime'].forEach(function(k){ var r = AP[k]; AP[k] = function sw1wrapParam(v){ note(this, v); return r.apply(this, arguments); }; });
    var sc = AP.setValueCurveAtTime; AP.setValueCurveAtTime = function sw1wrapCurve(c){ try { for (var i = 0; i < c.length; i++) note(this, c[i]); } catch(e){} return sc.apply(this, arguments); };
    var vd = Object.getOwnPropertyDescriptor(AP, 'value');
    Object.defineProperty(AP, 'value', { configurable: true, enumerable: vd.enumerable, get: vd.get, set: function sw1wrapValue(v){ note(this, v); return vd.set.call(this, v); } });
  } catch(e){ E.errs.push('graph: ' + e.message); }
  function gainOf(node){ try { if (node instanceof GainNode) { var p = node.gain, m = pmax.get(p); return m !== undefined ? m : Math.abs(p.value); } } catch(e){} return 1; }   /* a param with automation reads its default until rendered: the largest value it was given wins */
  function chainGain(n){
    var best = -1, seen = 0;
    (function walk(node, g, depth){
      if (++seen > 600 || depth > 40) return;
      if (node instanceof AudioDestinationNode) { if (g > best) best = g; return; }
      if (node instanceof MediaStreamAudioDestinationNode) return;
      if (typeof AudioWorkletNode !== 'undefined' && node instanceof AudioWorkletNode && node.__sw1ear) return;
      var gg = g * gainOf(node);
      var a = outs.get(node); if (!a) return;
      for (var i = 0; i < a.length; i++) walk(a[i], gg, depth + 1);
    })(n, 1, 0);
    return best;
  }
  /* which file a buffer came from */
  try {
    var of = window.fetch;
    window.fetch = function sw1wrapFetch(input){ var url = ''; try { url = String(typeof input === 'string' ? input : (input && input.url) || ''); } catch(e){}
      return of.apply(this, arguments).then(function(r){ try { if (/\.(mp3|ogg|wav|m4a|opus|webm|bin|snd)(\?|$)/i.test(url) || /audio/.test(r.headers.get('content-type') || '')) {
        var oab = r.arrayBuffer; r.arrayBuffer = function(){ return oab.call(r).then(function(ab){ abUrl.set(ab, url.replace(/^https?:\/\/[^/]+/, '')); return ab; }); }; } } catch(e){} return r; }); };
    var xo = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function sw1wrapXo(m, u){ this.__sw1u = String(u || ''); return xo.apply(this, arguments); };
    var rd = Object.getOwnPropertyDescriptor(XMLHttpRequest.prototype, 'response');
    Object.defineProperty(XMLHttpRequest.prototype, 'response', { configurable: true, get: function(){ var v = rd.get.call(this); try { if (v instanceof ArrayBuffer && this.__sw1u && !abUrl.has(v)) abUrl.set(v, this.__sw1u.replace(/^https?:\/\/[^/]+/, '')); } catch(e){} return v; } });
  } catch(e){ E.errs.push('fetch: ' + e.message); }
  function peakOf(b){ try { var p = 0; for (var c = 0; c < b.numberOfChannels; c++) { var d = b.getChannelData(c), st = Math.max(1, Math.floor(d.length / 40000)); for (var i = 0; i < d.length; i += st) { var v = d[i] < 0 ? -d[i] : d[i]; if (v > p) p = v; } } return p; } catch(e){ return null; } }
  function rmsOf(b){ try { var s = 0, n = 0, d = b.getChannelData(0), st = Math.max(1, Math.floor(d.length / 40000)); for (var i = 0; i < d.length; i += st) { s += d[i] * d[i]; n++; } return n ? Math.sqrt(s / n) : 0; } catch(e){ return null; } }
  try {
    var BAC = (window.BaseAudioContext || window.AudioContext).prototype;
    var dad = BAC.decodeAudioData;
    BAC.decodeAudioData = function sw1wrapDecode(ab, ok, bad){
      var url = abUrl.get(ab) || null, who = url ? null : stackSig(), len = ab && ab.byteLength; E.decodes++;
      var tag = function(buf){ try { nBuf++; bufInfo.set(buf, { id: nBuf, url: url, who: who, bytes: len, dur: +buf.duration.toFixed(3), ch: buf.numberOfChannels, peak: peakOf(buf), rms: rmsOf(buf) }); } catch(e){} return buf; };
      var p = dad.call(this, ab, ok ? function(b){ tag(b); return ok(b); } : undefined, bad);
      return p && p.then ? p.then(tag) : p;
    };
    var cb = BAC.createBuffer;
    BAC.createBuffer = function sw1wrapCreateBuffer(){ var b = cb.apply(this, arguments); try { nBuf++; bufInfo.set(b, { id: nBuf, url: null, made: stackSig(), dur: +b.duration.toFixed(3), ch: b.numberOfChannels, peak: null, rms: null, late: true }); } catch(e){} return b; };
  } catch(e){ E.errs.push('decode: ' + e.message); }
  try {
    var AC0 = window.AudioContext || window.webkitAudioContext;
    if (AC0) { var W = function(){ E.ctx++; E.ctxAt = E.ctxAt || []; E.ctxAt.push({ t: Date.now(), who: stackSig() }); return Reflect.construct(AC0, arguments, new.target || W); }; W.prototype = AC0.prototype; try { Object.setPrototypeOf(W, AC0); } catch(e){} window.AudioContext = W; if (window.webkitAudioContext) window.webkitAudioContext = W; }
  } catch(e){ E.errs.push('ctx: ' + e.message); }
  function bucket(key, kind, extra){
    var s = E.sig[key]; if (!s) s = E.sig[key] = { k: kind, n: 0, t0: Date.now(), t1: 0, sec: {}, scenes: {}, g: 0, ex: extra || null };
    s.n++; s.t1 = Date.now(); var sec = Math.floor(s.t1 / 1000); s.sec[sec] = (s.sec[sec] || 0) + 1; var sc = E.scene(); s.scenes[sc] = (s.scenes[sc] || 0) + 1; return s;
  }
  try {
    var bs = AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start = function sw1wrapStart(when, off, dur){
      var node = this, who = stackSig(), t = Date.now(), b = node.buffer, info = (b && bufInfo.get(b)) || null;
      if (info && info.late && info.peak == null) { info.peak = peakOf(b); info.rms = rmsOf(b); }
      var key = info && info.url ? 'file:' + info.url : 'made:' + who;
      var s = bucket(key, 'buf', null);
      var row = { t: t, sc: E.scene(), fr: E.frame, key: key, who: who, url: info && info.url, buf: info && info.id, dur: info && info.dur, peak: info && info.peak, rms: info && info.rms,
        loop: !!node.loop, rate: +(node.playbackRate.value).toFixed(3), off: off || 0, len: dur || null, at: when || 0, g: null };
      try { var ac = node.context; row.lead = when ? +(when - ac.currentTime).toFixed(3) : 0; } catch(e){}
      if (E.starts.length < 30000) E.starts.push(row);
      setTimeout(function(){ try { var g = chainGain(node); row.g = g; if (g > s.g) s.g = g; if (row.peak != null) row.lvl = g * row.peak; } catch(e){} }, 30);
      return bs.apply(this, arguments);
    };
    var os = OscillatorNode.prototype.start;
    OscillatorNode.prototype.start = function sw1wrapOsc(){ var node = this, who = stackSig(); var s = bucket('osc:' + who, 'osc', node.type);
      if (s.n % 25 === 1) setTimeout(function(){ try { var g = chainGain(node); if (g > s.g) s.g = g; } catch(e){} }, 30);
      return os.apply(this, arguments); };
    if (window.ConstantSourceNode) { var cs = ConstantSourceNode.prototype.start; ConstantSourceNode.prototype.start = function sw1wrapConst(){ bucket('const:' + stackSig(), 'const'); return cs.apply(this, arguments); }; }
  } catch(e){ E.errs.push('start: ' + e.message); }
  try {
    var mp = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function sw1wrapPlay(){ try { E.els.push({ t: Date.now(), sc: E.scene(), fr: E.frame, src: String(this.currentSrc || this.src || '').replace(/^https?:\/\/[^/]+/, ''), vol: this.volume, muted: this.muted, tag: this.tagName, who: stackSig() }); } catch(e){} return mp.apply(this, arguments); };
  } catch(e){}
  try { if (window.speechSynthesis) { var sp = speechSynthesis.speak.bind(speechSynthesis); speechSynthesis.speak = function(u){ E.speech.push({ t: Date.now(), text: String(u && u.text || '').slice(0, 80), who: stackSig() }); return sp(u); }; } } catch(e){}
})();`;

/* ---- THE EARS on the shell's graph ----------------------------------------------------------------------------------- */
const EARS = `(() => {
  if (window.__SW1E) return window.__SW1E.on ? 'on' : 'arming';
  if (typeof MUS === 'undefined' || !MUS.AC || MUS.AC.state !== 'running' || !window.__LIMITER) return false;
  const ac = MUS.AC, L = window.__SW1E = { sr: ac.sampleRate, on: false, b: { op: [], x: [], m: [], f: [] }, red: [], errs: [], t0wall: Date.now(), t0ac: ac.currentTime };
  const src = "class E extends AudioWorkletProcessor{constructor(){super();this.s=[];this.p=[];this.f=-1;}process(i){const c=i[0];let s=0,p=0;if(c&&c.length){const n=c[0].length;for(let k=0;k<c.length;k++){const a=c[k];for(let j=0;j<n;j++){const v=a[j];s+=v*v;const q=v<0?-v:v;if(q>p)p=q;}}s/=c.length*n;}if(this.f<0)this.f=currentFrame;this.s.push(s);this.p.push(p);if(this.s.length>=64){this.port.postMessage({f:this.f,s:this.s,p:this.p});this.s=[];this.p=[];this.f=-1;}return true;}}registerProcessor('sw1-ear',E);";
  const url = URL.createObjectURL(new Blob([src], { type: 'application/javascript' }));
  ac.audioWorklet.addModule(url).then(() => {
    const ear = (from, key) => { if (!from) { L.errs.push('no ' + key); return; }
      const w = new AudioWorkletNode(ac, 'sw1-ear', { numberOfInputs: 1, numberOfOutputs: 1, outputChannelCount: [1] }); w.__sw1ear = true; const z = ac.createGain(); z.gain.value = 0;
      from.connect(w); w.connect(z); z.connect(ac.destination);
      w.port.onmessage = ev => { const B = L.b[key]; if (B.length < 40000) B.push([ev.data.f, ev.data.s, ev.data.p]); }; };
    L.mkEar = ear; ear(window.__LIMITER, 'op'); ear(window.__SFXBUS, 'x'); ear(window.__MUSVOL, 'm');
    L.on = true;
  }, e => L.errs.push('worklet: ' + (e && e.message || e)));
  /* every name the game asks the one dispatcher for, and whether anything stands behind it */
  L.asks = []; L.askN = {};
  try { const real = window.playSFX; if (typeof real === 'function' && !real.__sw1) { const w = function (ev) { try { const sc = window.__SW1_SCENE || '-', k = String(ev);
      const pool = window.__sfxPool ? __sfxPool(k).length : null, small = !!(window.BohemiaSmallSounds && BohemiaSmallSounds.has(k)), quiet = !!(window.__FRONT_QUIET && __FRONT_QUIET());
      L.askN[k] = L.askN[k] || { n: 0, pool: pool, small: small, quiet: 0, scenes: {} }; const A = L.askN[k]; A.n++; if (quiet) A.quiet++; A.scenes[sc] = (A.scenes[sc] || 0) + 1;
      if (L.asks.length < 6000) L.asks.push([Date.now(), k, sc]); } catch (e) {} return real.apply(this, arguments); }; w.__sw1 = true; window.playSFX = w; } } catch (e) { L.errs.push('ask: ' + e.message); }
  L.tick = setInterval(() => { try { const sc = window.__SW1_SCENE || '-';
    L.red.push([+ac.currentTime.toFixed(2), +(window.__LIMITER.reduction || 0).toFixed(2), sc]); if (L.red.length > 20000) L.red.splice(0, 5000);
    (L.sc = L.sc || []); const last = L.sc[L.sc.length - 1]; if (!last || last[1] !== sc) L.sc.push([+ac.currentTime.toFixed(3), sc]);
    try { if (window.__FIGHTTRIM && !L.fightEar && L.mkEar) { L.fightEar = true; L.mkEar(window.__FIGHTTRIM, 'f'); } } catch (e) {}
    try { L.ready = L.ready || {}; const R = { BULLET: window.BULLET, DEATH: window.DEATH, PUNCH: window.PUNCH, SQUIGGLE: window.SQUIGGLE, STEPS: window.__STEPS, CRIES: window.CRIES || window.BOH_CRIES };
      for (const k in R) { const o = R[k]; let r = false; try { r = !!(o && (typeof o.ready === 'function' ? o.ready() : o.ready)); } catch (e) {} if (r && !L.ready[k]) L.ready[k] = [+ac.currentTime.toFixed(2), sc]; } } catch (e) {}
    try { const S = window.SONGBOOK && SONGBOOK.state(); if (S) { (L.song = L.song || []); const q = L.song[L.song.length - 1], row = [+ac.currentTime.toFixed(2), S.song, S.level, S.fallback, S.playing, sc];
      if (!q || q[1] !== row[1] || q[2] !== row[2] || q[4] !== row[4] || (q[3] !== row[3] && (row[3] - (L.fb0 || 0)) % 50 === 1)) { L.song.push(row); } if (q && q[3] !== row[3] && !L.fbFirst) L.fbFirst = row; L.fbLast = row; } } catch (e) {}
  } catch (e) {} }, 100);
  return 'arming';
})()`;

async function open(opts) {
  opts = opts || {};
  const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const { throughTheTitle } = require(path.join(ROOT, 'tools/bohemia_through_the_title.js'));
  const d = await D.open(Object.assign({ profile: 'phone_portrait', door: 180000, engage: true, arm: ARM + (opts.arm || ''),
    beforeTap: async pg => { await pg.evaluate(() => { window.__SW1_SCENE = 'title'; }).catch(() => {}); await pg.waitForTimeout(opts.titleMs || 8000); await throughTheTitle(pg); await pg.evaluate(() => { window.__SW1_SCENE = 'door'; }).catch(() => {}); } },
    opts.alpha ? { alpha: true } : {}, opts.throttle ? { throttle: opts.throttle } : {}));
  return d;
}
async function scene(d, name) { await d.page.evaluate(n => { window.__SW1_SCENE = n; }, name).catch(() => {}); }
async function ears(d) {
  for (let i = 0; i < 240; i++) { const r = await d.page.evaluate(EARS).catch(() => false); if (r === 'on') return true; await d.page.waitForTimeout(500); }
  return false;
}
async function startRecord(d) {
  return d.page.evaluate(() => { const ac = MUS.AC, dst = ac.createMediaStreamDestination(); window.__LIMITER.connect(dst);
    const mr = new MediaRecorder(dst.stream, { mimeType: 'audio/webm;codecs=opus', audioBitsPerSecond: 160000 }), parts = [];
    mr.ondataavailable = e => { if (e.data && e.data.size) parts.push(e.data); }; window.__SW1REC = { mr, parts, t0: ac.currentTime, wall: Date.now() }; mr.start(1000); return true; }).catch(e => String(e));
}
async function stopRecord(d, file) {
  const b64 = await d.page.evaluate(async () => { const R = window.__SW1REC; if (!R) return null; await new Promise(r => { R.mr.onstop = r; R.mr.stop(); });
    const blob = new Blob(R.parts, { type: 'audio/webm' }), buf = new Uint8Array(await blob.arrayBuffer()); let s = ''; for (let i = 0; i < buf.length; i += 0x8000) s += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
    return { b64: btoa(s), t0: R.t0, wall: R.wall }; }).catch(() => null);
  if (b64 && file) fs.writeFileSync(file, Buffer.from(b64.b64, 'base64'));
  return b64 ? { t0: b64.t0, wall: b64.wall } : null;
}
/* everything every frame heard */
async function read(d) {
  const out = { frames: [] };
  for (const f of d.page.frames()) {
    const r = await f.evaluate(() => { const E = window.__SW1; if (!E) return null; return { frame: E.frame, url: location.pathname, fb: E.fb, ctx: E.ctx, ctxAt: E.ctxAt || [], starts: E.starts, sig: E.sig, els: E.els, speech: E.speech, decodes: E.decodes, errs: E.errs }; }).catch(() => null);
    if (r) out.frames.push(r);
  }
  out.ears = await d.page.evaluate(() => { const L = window.__SW1E; if (!L) return null; return { sr: L.sr, t0wall: L.t0wall, t0ac: L.t0ac, b: L.b, red: L.red, sc: L.sc, asks: L.asks || [], askN: L.askN || {}, ready: L.ready || {}, song: L.song || [], fbFirst: L.fbFirst || null, fbLast: L.fbLast || null, errs: L.errs }; }).catch(() => null);
  return out;
}
module.exports = { ARM, EARS, open, scene, ears, startRecord, stopRecord, read };

/* ---- THE ROUTE: what a stranger meets, scene by scene ------------------------------------------------------------- */
if (require.main === module) (async () => {
  const A = process.argv.slice(2), arg = (k, dflt) => { const i = A.indexOf(k); return i >= 0 ? A[i + 1] : dflt; };
  const OUT = arg('--out', path.join(require('os').tmpdir(), 'sound_sweep_one_heard.json'));   /* 13 to 15 MB a run: never in the repo; the record keeps the summaries */
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  const S = require(path.join(ROOT, 'tools/bohemia_small_two_drive.js'));
  const log = (...a) => console.log('  [ear]', ...a);
  const d = await open({ alpha: A.includes('--alpha'), throttle: +arg('--throttle', 0) || 0 });
  const P = d.page, fr = d.fr, errs = []; P.on('pageerror', e => errs.push(String(e && e.message || e).slice(0, 200)));
  const route = arg('--route', 'all');
  try {
    log('ears:', await ears(d));
    if (A.includes('--record')) log('record:', await startRecord(d));
    await S.waitFor(() => fr.evaluate(() => typeof MODE !== 'undefined' && MODE === 'city' && typeof RESTORE_ANSWERED !== 'undefined' && RESTORE_ANSWERED && typeof ctBases === 'function'), 150000, 500);
    await scene(d, 'start-town'); log('the town he starts in, 20 s'); await P.waitForTimeout(20000);
    for (const x of P.frames().filter(f => /SETTLEMENT_SCREEN/.test(f.url()))) { const r = await x.evaluate(() => { const e = document.getElementById('leave'); if (!e) return null; const q = e.getBoundingClientRect(); return q.width > 2 ? { x: q.left + q.width / 2, y: q.top + q.height / 2 } : null; }).catch(() => null);
      if (r) { const fb = await (await x.frameElement()).boundingBox(); await P.touchscreen.tap(fb.x + r.x, fb.y + r.y); log('left the town'); } }
    await P.waitForTimeout(3000);
    await scene(d, 'map'); log('the map, standing, 25 s'); await P.waitForTimeout(25000);
    /* travel: a real tap on the map, somewhere off the party */
    await scene(d, 'travel'); log('travel, 25 s');
    for (let k = 0; k < 3; k++) { const fb = await (await fr.frameElement()).boundingBox(); await P.touchscreen.tap(fb.x + fb.width * (0.25 + 0.25 * k), fb.y + fb.height * 0.3); await P.waitForTimeout(8000); }
    if (route === 'all' || route === 'town') {
      await scene(d, 'town'); log('a town');
      const sf = await S.town(d, 'church').catch(() => null);
      log('town frame', !!sf);
      if (sf) {
        await P.waitForTimeout(12000);
        const keys = await sf.evaluate(() => { try { return (window.__TOWN_MIX_HERE && __TOWN_MIX_HERE.boxes) || []; } catch (e) { return []; } }).catch(() => []);
        log('boxes', JSON.stringify(keys).slice(0, 300));
        for (const k of (keys || []).slice(0, 8)) { await scene(d, 'shop:' + k); const o = await S.openBox(d, sf, k).catch(() => null); log('open', k, !!o); await P.waitForTimeout(5000);
          await sf.evaluate(() => { try { const x = document.getElementById('close'); if (x) x.click(); } catch (e) {} }).catch(() => {}); await P.waitForTimeout(1500); }
        await scene(d, 'town-leave'); await sf.evaluate(() => { try { const x = document.getElementById('leave') || document.getElementById('close'); x && x.click(); } catch (e) {} }).catch(() => {});
        await P.waitForTimeout(5000);
      }
    }
    if (route === 'all' || route === 'phone') {
      await scene(d, 'phone'); log('the phone');
      const apps = await P.evaluate(() => [...document.querySelectorAll('button.app[data-app]')].filter(b => { const r = b.getBoundingClientRect(); return r.width > 4 && r.height > 4 && getComputedStyle(b).visibility !== 'hidden'; }).map(b => b.dataset.app)).catch(() => []);
      log('apps', JSON.stringify(apps));
      for (const a of apps.filter(a => !/^(play|settings)$/.test(a)).slice(0, 6)) {
        await scene(d, 'phone:' + a);
        const r = await P.evaluate((a) => { const b = document.querySelector('button.app[data-app="' + a + '"]'); if (!b) return null; const q = b.getBoundingClientRect(); return { x: q.left + q.width / 2, y: q.top + q.height / 2 }; }, a).catch(() => null);
        if (r) await P.touchscreen.tap(r.x, r.y); await P.waitForTimeout(3500);
        const bk = await P.evaluate(() => { const e = document.querySelector('.page.on .ph') || document.querySelector('.page .ph'); if (!e) return null; const q = e.getBoundingClientRect(); return q.width > 4 ? { x: q.left + 14, y: q.top + q.height / 2 } : null; }).catch(() => null);
        if (bk) await P.touchscreen.tap(bk.x, bk.y); await P.waitForTimeout(1500);
      }
    }
    if (route === 'all' || route === 'payday') {
      await scene(d, 'payday'); log('payday: the night comes');
      await fr.evaluate(() => { try { if (window.CAMP && CAMP.on) campBreak('left'); } catch (e) {} try { if (LOOP.open) loopClose(); } catch (e) {}
        const want = (DAY.NIGHT_MIN || 1320) - DAY.min; let left = want > 0 ? want : want + 1440; while (left > 0) { const s = Math.min(left, 120); advance(s); left -= s; } advance(5); return true; }).catch(e => log('payday', String(e).slice(0, 120)));
      await P.waitForTimeout(8000);
      await scene(d, 'payday-short');
      await fr.evaluate(() => { try { const W = JSON.parse(localStorage.getItem('bohemia.supplies.v1') || '{}'); W.food = 0; localStorage.setItem('bohemia.supplies.v1', JSON.stringify(W)); } catch (e) {}
        try { if (typeof G !== 'undefined' && G) { G.batteries = 0; } } catch (e) {}
        let left = 1440; while (left > 0) { const s = Math.min(left, 120); advance(s); left -= s; } return true; }).catch(e => log('short', String(e).slice(0, 120)));
      await P.waitForTimeout(8000);
    }
    if (route === 'all' || route === 'boss') {
      await scene(d, 'boss-coming'); log('a boss fight');
      const boss = await fr.evaluate(() => { try { if (window.CAMP && CAMP.on) campBreak('left'); } catch (e) {} try { if (LOOP.open) loopClose(); } catch (e) {}
        const r = (BohemiaBosses.data().bosses || [])[0]; const msg = { type: 'BOHEMIA_CITY_ENCOUNTER', label: r.n, draft: true, why: 'boss:' + r.n, at: { gx: city.x | 0, gy: city.y | 0 }, roster: [] };
        BohemiaBosses.dress(msg, { n: r.n }); return { n: r.n, sent: !!cityHandOver(msg) }; }).catch(e => ({ err: String(e).slice(0, 160) }));
      log('boss', JSON.stringify(boss));
      let bf = null; for (let i = 0; i < 160 && !bf; i++) { await P.waitForTimeout(500); const h = await P.$('#fightFrame'); if (h) { const x = await h.contentFrame(); if (x && await x.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!FIGHT.S.board && FIGHT.S.units.length > 0).catch(() => false)) bf = x; } }
      if (bf) { await scene(d, 'boss-first-turn'); await P.waitForTimeout(9000);
        await bf.evaluate(() => { FIGHT_UI.auto = true; if (FIGHT.S.deploy) fightNow(); }).catch(() => {});
        await scene(d, 'boss');
        for (let i = 0; i < 120; i++) { await P.waitForTimeout(1000); const st = await bf.evaluate(() => ({ over: !!FIGHT.S.over })).catch(() => ({ gone: true })); if (st.gone || st.over) break; }
        await scene(d, 'boss-over'); await P.waitForTimeout(12000); }
    }
    if (route === 'all' || route === 'fight') {
      await scene(d, 'fight-coming'); log('a road fight');
      const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
      const ff = await D.roadFightOffTheTown(d, null, 120000);
      log('fight frame', !!ff);
      if (ff) {
        await scene(d, 'fight-lineup'); await P.waitForTimeout(8000);
        await ff.evaluate(() => { FIGHT_UI.auto = true; if (FIGHT.S.deploy) fightNow(); }).catch(e => log('auto', String(e).slice(0, 100)));
        await scene(d, 'fight');
        for (let i = 0; i < 300; i++) { await P.waitForTimeout(1000); const st = await ff.evaluate(() => ({ over: !!FIGHT.S.over, r: FIGHT.S.round })).catch(() => ({ gone: true }));
          if (st.gone || st.over) { await scene(d, 'fight-over'); log('fight over', JSON.stringify(st)); break; } }
        await scene(d, 'after-fight'); await P.waitForTimeout(12000);
      }
    }
    await scene(d, 'end'); await P.waitForTimeout(2000);
    if (A.includes('--record')) log('recorded', JSON.stringify(await stopRecord(d, OUT.replace(/\.json$/, '.webm'))));
    const r = await read(d); r.errs = errs.concat(d.errs || []); r.route = route; r.when = new Date().toISOString();
    fs.writeFileSync(OUT, JSON.stringify(r));
    log('wrote', OUT, (fs.statSync(OUT).size / 1e6).toFixed(1) + ' MB');
  } catch (e) { console.error(e); }
  try { await d.close(); } catch (e) {}
  process.exit(0);
})();
