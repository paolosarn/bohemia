/* THE WAIT STRIP (CAMP NINE, 12/6/26; VAMILY rule 567(b), Paolo 12/6: 'The mechanic of having time pass and camping in a town and
   healing in a town is just completely broken, bro. So fix that.'). Record: records/BOHEMIA_CAMP_NINE_THE_WAIT_12_6_26.md s3.
   At the top of a rest (the town's screen or his camp: this page, slices/BOHEMIA_SETTLEMENT_SCREEN.html), on THE STANDARD
   (slices/bohemia_ui_standard.css, rule 565): three tin keys, 1 HOUR, TILL MORNING, TILL HEALED; the one running lit gold with its
   arrows stepping on the beat (120 BPM), a tap on it stops the clock; under TILL HEALED the math he would do himself (how long, how
   many doses, red when the bag is short); under the keys one line a man: his name, his blood (red) over his armour (grey) filling
   hour by hour, a fresh wound as a red tag with its days. CAMP TEN (rule 572, Paolo 12/6: 'Just the hp is what matters'): TILL
   HEALED is the hit points only, its math the slowest man's hit points; with every man's hit points back it is grey, ON THEIR
   FEET, and a wound's days stay on his line (they close by the day wherever he is). The map (BOHEMIA_CITY_WORLD.html waitPost) sends what to draw as
   BOHEMIA_WAIT; a key posts BOHEMIA_WAIT_PICK back; what stops the clock is engine/bohemia_wait.js, never this file.
   Words are attempts, draft:true. window.__WAIT_STRIP: what is drawn (for the gates). */
(function (root) {
  'use strict';
  var doc = root.document; if (!doc) return;
  var S = { on: false, msg: null, el: null, sig: '', keys: {}, men: null };
  /* RULE 606 (Paolo 12/11, his screenshot of this strip over the camp: 'I want this gone from the camp page asap'): OFF THE GLASS.
     Nothing of it is drawn and the page makes no room for it; the wait itself still runs (a rest waits TILL HEALED and stops when
     every man's hit points are back, rule 572; BREAK CAMP / LEAVE ends it). The keys and the rows stay in this file, unshown, so
     anything he asks back is one switch. */
  var GONE = true;
  var KEYS = [['hour', '1 HOUR'], ['morning', 'TILL MORNING'], ['healed', 'TILL HEALED']];   /* draft:true */
  function two(n) { return (n < 10 ? '0' : '') + n; }
  function hhmm(abs) { var m = ((abs % 1440) + 1440) % 1440; return two(Math.floor(m / 60)) + ':' + two(Math.floor(m % 60)); }
  function said(h) { var W = root.BohemiaWait; if (W && W.said) return W.said(h); return Math.ceil(h) + ' H'; }
  function css() {
    if (doc.getElementById('waitstripcss')) return;
    var s = doc.createElement('style'); s.id = 'waitstripcss';
    s.textContent = ''
      + '#waitstrip{position:absolute;left:50%;top:var(--wait-top,8px);z-index:7;width:min(calc(420px * var(--u-k,1)),calc(100% - 16px));transform:translateX(-50%);'
      + 'box-sizing:border-box;padding:var(--u-s2,8px);display:none;pointer-events:none;box-shadow:0 2px 0 rgba(0,0,0,.55),0 8px 22px rgba(0,0,0,.5)}'
      + '#waitstrip.on{display:block}'
      + (GONE ? '#waitstrip,#waitstrip.on{display:none!important}' : '')
      + '#waitstrip .u-btn{pointer-events:auto}'   /* only the keys take a finger: a pinch or a pan over the board goes through to the ground */
      + '@media (max-height:520px){#waitstrip{width:min(calc(600px * var(--u-k,1)),calc(100% - 16px))}#waitstrip .wm{grid-template-columns:repeat(auto-fill,minmax(calc(136px * var(--u-k,1)),1fr))}#waitstrip .ws{margin-top:4px}}'
      + '#waitstrip .wk{display:flex;gap:var(--u-s2,8px)}'
      + '#waitstrip .wk .u-btn{flex:1 1 0;min-width:0;flex-direction:column;gap:2px;padding:6px 4px;position:relative}'
      + '#waitstrip .wk .u-btn b{font-weight:400;white-space:nowrap}'
      + '#waitstrip .wk .u-btn i{font-style:normal;font-family:var(--u-f-num);font-size:var(--u-t1);letter-spacing:0;line-height:1.2;color:#4b4033;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}'
      + '#waitstrip .wk .u-btn i.short{color:var(--u-bad-paper,#8a2f12)}'
      + '#waitstrip .wk .u-btn.on{background:#e0a64a}'
      + '#waitstrip .wk .u-btn.on::before,#waitstrip .wk .u-btn.on::after{content:"";position:absolute;top:6px;width:0;height:0;border-top:4px solid transparent;border-bottom:4px solid transparent;border-left:6px solid #120c06;animation:waitBeat .5s steps(1) infinite}'
      + '#waitstrip .wk .u-btn.on::before{right:12px}#waitstrip .wk .u-btn.on::after{right:5px}'
      + '@keyframes waitBeat{0%{opacity:1}60%{opacity:0}}'
      + '#waitstrip .ws{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin:var(--u-s2,8px) 0 0;font-family:var(--u-f-label);font-size:var(--u-t1);letter-spacing:var(--u-track);text-transform:uppercase;color:var(--u-ink-2)}'
      + '#waitstrip .ws b{font-weight:400;color:var(--u-ink)}'
      + '#waitstrip .ws b.stop{color:var(--u-gold)}'
      + '#waitstrip .ws em{font-style:normal;font-family:var(--u-f-num);color:var(--u-ink)}'
      + '#waitstrip .wm{display:grid;grid-template-columns:repeat(auto-fill,minmax(calc(150px * var(--u-k,1)),1fr));gap:2px var(--u-s3,12px);margin-top:var(--u-s1,4px)}'
      + '#waitstrip .wm .m{display:flex;align-items:center;gap:6px;min-height:calc(18px * var(--u-k,1))}'
      + '#waitstrip .wm .m span{font-family:var(--u-f-label);font-size:var(--u-t1);letter-spacing:var(--u-track);text-transform:uppercase;color:var(--u-ink);width:calc(52px * var(--u-k,1));flex:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
      + '#waitstrip .wm .m canvas{flex:1 1 auto;min-width:40px;height:calc(7px * var(--u-k,1));image-rendering:pixelated}'
      + '#waitstrip .wm .m em{font-style:normal;font-family:var(--u-f-label);font-size:var(--u-t1);letter-spacing:var(--u-track);color:var(--u-bad);flex:none;white-space:nowrap}'
      + '#waitstrip .wm .m em.ok{color:var(--u-good)}'
      + '#scene.waitup #campwarn{top:calc(var(--wait-bottom,0px) + 8px)}';
    (doc.head || doc.documentElement).appendChild(s);
  }
  function build() {
    if (S.el) return S.el;
    css();
    var host = doc.getElementById('scene') || doc.body; if (!host) return null;
    var el = doc.createElement('div'); el.id = 'waitstrip'; el.className = 'u-panel'; el.setAttribute('role', 'group'); el.setAttribute('aria-label', 'how long to wait'); el.dataset.draft = 'true';
    var wk = doc.createElement('div'); wk.className = 'wk';
    KEYS.forEach(function (k) {
      var b = doc.createElement('button'); b.type = 'button'; b.className = 'u-btn'; b.dataset.wait = k[0];
      b.innerHTML = '<b></b><i></i>'; b.querySelector('b').textContent = k[1];
      var stop = function (e) { try { e.stopPropagation(); } catch (_e) {} };
      ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown', 'mouseup'].forEach(function (t) { b.addEventListener(t, stop, { passive: true }); });
      b.addEventListener('click', function (e) { stop(e); if (b.disabled) return; pick(k[0]); });
      wk.appendChild(b); S.keys[k[0]] = b;
    });
    var ws = doc.createElement('div'); ws.className = 'ws'; ws.innerHTML = '<b></b><em></em>';
    var wm = doc.createElement('div'); wm.className = 'wm';
    el.appendChild(wk); el.appendChild(ws); el.appendChild(wm);
    host.appendChild(el); S.el = el;
    return el;
  }
  function pick(kind) {
    root.__WAIT_TAPPED = { kind: kind, at: Date.now(), n: ((root.__WAIT_TAPPED && root.__WAIT_TAPPED.n) | 0) + 1 };
    try { root.postMessage({ type: 'BOHEMIA_SFX', ev: 'phone_tap' }, '*'); } catch (_e) {}
    try { if (root.parent && root.parent !== root) root.parent.postMessage({ type: 'BOHEMIA_WAIT_PICK', kind: kind }, '*'); } catch (_e) {}
  }
  /* where it sits: under the camp's tape (its clock line under the top bar), else at the top of the scene */
  function place() {
    var top = 8;
    try { var L = root.BohemiaCampLook, st = L && L.state ? L.state() : null, tp = st && st.tape; if (tp && tp.top && typeof tp.y === 'number') top = Math.max(top, Math.round(tp.y + (tp.h || 0) + 6)); } catch (_e) {}
    var el = S.el; if (!el) return;
    el.style.setProperty('--wait-top', top + 'px');
    var host = el.parentNode; if (host && host.style) { host.style.setProperty('--wait-bottom', (top + el.offsetHeight) + 'px'); host.classList.toggle('waitup', S.on && !GONE); }
  }
  function manBar(cv, m) {
    var dpr = Math.max(1, Math.min(3, root.devicePixelRatio || 1)), r = cv.getBoundingClientRect(), W = Math.max(20, Math.round((r.width || 100) * dpr)), H = Math.max(5, Math.round((r.height || 7) * dpr));
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    var sum = { hp: m.hp, hpMax: m.hpMax || 1, arm: m.arm || 0, armMax: m.armMax || 0, blood: m.hpMax > 0 ? m.hp / m.hpMax : 1, armour: m.armMax > 0 ? (m.arm || 0) / m.armMax : 1 };
    var C = root.BohemiaCondition; if (C && C.drawBar) { C.drawBar(cv, sum); return; }
    var g = cv.getContext('2d'); g.fillStyle = '#0b0906'; g.fillRect(0, 0, W, H); g.fillStyle = '#b8281c'; g.fillRect(1, 1, Math.round((W - 2) * sum.blood), H - 2);
  }
  function woundWord(m) {
    var nm = 'WOUND';
    try { var C = root.BohemiaCondition, inj = C && C.injuryOf ? C.injuryOf(m.name, m.name === 'YOU') : null; if (inj && inj.fresh && inj.fresh.name) nm = String(inj.fresh.name).split(' ').slice(-1)[0].toUpperCase(); } catch (_e) {}
    return nm + ' ' + Math.ceil(m.wound.left - 1e-9) + 'D';   /* draft:true: 'EAR 3D' */
  }
  function draw() {
    var d = S.msg, el = build(); if (!el) return;
    if (!d || !d.on) { el.classList.remove('on'); S.on = false; place(); root.__WAIT_STRIP = { on: false }; return; }
    el.classList.add('on'); S.on = true;
    var W = d.wait, run = !!d.running, est = d.est, healedKind = W && W.kind === 'healed';
    KEYS.forEach(function (k) {
      var b = S.keys[k[0]], tag = b.querySelector('i'), on = run && W && W.kind === k[0], t = '', short = false, dead = false;
      if (k[0] === 'hour') t = on && W.until != null ? 'TO ' + hhmm(W.until) : 'TO ' + hhmm(d.now + 60);
      else if (k[0] === 'morning') { var mu = on && W.until != null ? W.until : d.morning; t = '06:00 · ' + said((mu - d.now) / 60); }
      else { if (d.hpFull) { t = 'ON THEIR FEET'; dead = true; }   /* draft:true; fits the key at a phone's width (ALL ON THEIR FEET was clipped) */ else if (est) { var mw = est.doses === 1 ? ' MED' : ' MEDS'; t = said(est.hours) + ' · ' + est.doses + mw; short = !!est.short; if (short) t = est.doses + mw + ' · YOU HAVE ' + (est.have | 0); } }
      b.classList.toggle('on', !!on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.disabled = dead && !on; b.classList.toggle('u-dead', dead && !on);
      tag.textContent = t; tag.classList.toggle('short', short);
      b.setAttribute('aria-label', (on ? 'stop: ' : 'wait ') + k[1].toLowerCase() + (t ? ', ' + t.toLowerCase() : ''));
    });
    var ws = el.querySelector('.ws'), wb = ws.querySelector('b'), we = ws.querySelector('em');
    var said0 = '';
    if (run) said0 = (healedKind ? 'HEALING' : 'WAITING') + ' · +' + (d.hours | 0) + ((d.hours | 0) === 1 ? ' HOUR' : ' HOURS');
    else if (d.stop) said0 = d.stop.why === 'held' ? 'PAUSED · PICK HOW LONG' : 'STOPPED · ' + d.stop.word;
    else said0 = 'PICK HOW LONG';
    wb.textContent = said0; wb.classList.toggle('stop', !run);   /* draft:true */
    we.textContent = 'DAY ' + d.day + ' ' + hhmm(d.min);
    var wm = el.querySelector('.wm'), men = d.men || [], key = men.map(function (m) { return m.name; }).join('|');
    if (S.menKey !== key) { wm.innerHTML = ''; men.forEach(function (m) { var r = doc.createElement('div'); r.className = 'm'; r.dataset.man = m.name; r.innerHTML = '<span></span><canvas></canvas><em></em>'; r.querySelector('span').textContent = m.name; wm.appendChild(r); }); S.menKey = key; }
    var rows = wm.querySelectorAll('.m'), shown = [];
    men.forEach(function (m, i) { var r = rows[i]; if (!r) return; manBar(r.querySelector('canvas'), m); var e = r.querySelector('em');
      var hurt = m.hp < m.hpMax - 0.5; e.textContent = m.wound ? woundWord(m) : (hurt ? Math.round(m.hp) + '/' + m.hpMax : 'OK'); e.classList.toggle('ok', !m.wound && !hurt);
      shown.push({ name: m.name, hp: m.hp, hpMax: m.hpMax, wound: m.wound ? m.wound.left : null, tag: e.textContent }); });
    place();
    root.__WAIT_STRIP = { on: true, gone: GONE, kind: W ? W.kind : null, running: run, stop: d.stop ? d.stop.why : null, line: said0, clock: we.textContent, keys: KEYS.map(function (k) { var b = S.keys[k[0]]; return { kind: k[0], on: b.classList.contains('on'), tag: b.querySelector('i').textContent, dead: !!b.disabled }; }), men: shown, at: Date.now() };
  }
  root.addEventListener('message', function (ev) {
    var d = ev && ev.data; if (!d || d.type !== 'BOHEMIA_WAIT') return;
    S.msg = d; draw();
  });
  /* the page came up under a rest already standing: ask once */
  try { if (root.parent && root.parent !== root) root.parent.postMessage({ type: 'BOHEMIA_WAIT_ASK' }, '*'); } catch (_e) {}
  setInterval(function () { if (S.on) place(); }, 1000);
  root.BohemiaWaitStrip = { state: function () { return root.__WAIT_STRIP || null; }, pick: pick, el: function () { return S.el; } };
})(typeof window !== 'undefined' ? window : this);
