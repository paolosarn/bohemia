/* ==========================================================================================================
   YOUR PLACE, ON THE GLASS, SAID BY A FACE  (HOME BASE 6, 11/27/26; VAMILY rule 492(a)(b), plan C and B of
   records/BOHEMIA_HOME_BASE_YOUR_PLACE_WALKED_AS_A_STRANGER_11_27_26.md)

   PAOLO 11/27: 'the settlement stuff on my phone was so freaking confusing... I thought it'd be more intuitive and easy to
   navigate'; then 'build the easy shit man'. MEASURED BEFORE (the stranger's walk): the whole flow lived on the in-game phone's
   100 px page in 8 px letters with 18 px buttons, and nothing said the next step: not what PLANT is, not 'plant it' on arrival,
   not 'go in', not 'tap an empty lot'.

   NOW: the flow is on the map's glass, beside the phone, under the thumb: his crew's best man (his face, his name, his mouth on
   the beat) says the ONE next thing and the button for it is right there, 48 px tall, gold for the one next thing:
     day 2 on the map   flow.lines.offer                          LOOK FOR GROUND / LATER (LATER leaves a YOUR PLACE button)
     ground he stands on, read for real (GROUND ONE 12/15, VAMILY rule 658: no mouth praises bad ground):
       good             flow.lines.good                           PLANT HERE / CLOSE      (with what the ground gives: water,
       fair             flow.lines.good_fair (what is thin)       PLANT HERE / CLOSE       power, a road, how safe, scrap, food,
       weak             flow.lines.good_weak (what is wrong, and  WALK THERE / PLANT /     in pips; a tap on a pip and he says
                        where better ground is)                   CLOSE                    why, flow.whys)
     unplantable        flow.lines.bad (why, and the way)         WALK THERE / CLOSE
     walking            flow.lines.going
     there              flow.lines.arrived, only on good ground; arrived_fair / arrived_weak elsewhere
     PLANT HERE         flow.lines.sure                           PLANT HERE / NOT YET
     planted            flow.lines.planted                        GO IN
     inside his place   (said by the place itself since YOUR PLACE ONE, rule 645(e))
   One face at a time: it steps aside while a road card asks, while the map's own voice talks, while the hint plate is up.

   ONE OWNER, NO PATCHES (rule 495): which step is engine/bohemia_home.js step() (pure, the gate reads it); what the map knows is
   BohemiaHomeMap.flowFacts() and state(); the words are records/target/bb/home_base.json flow (draft:true). This file only draws,
   times and presses. The in-game phone keeps its YOUR PLACE page as the record (the bill, who lives there).
   API: window.BohemiaYourPlace = { state(), open(), press(id) }. Read hook: window.__YOUR_PLACE (the step on the glass, its rect).
   ========================================================================================================== */
(function () {
  'use strict';
  if (window.BohemiaYourPlace) return;
  var BEAT = 500, Z = 62;
  var S = { open: false, later: false, going: false, target: null, asked: false, builtAt: 0, entryBooked: null, wasInside: false, el: null, sig: '', faceSig: '', step: null, who: null, presses: 0, log: [], hidden: '' };
  var M = function () { return window.BohemiaMaterials || null; };
  function kit(name, s) { try { var m = M(); return m && m.kit ? m.kit(name, s || 1) : ''; } catch (e) { return ''; } }
  /* every word on the panel goes in as text (textContent), never as markup: no escaping to copy, nothing a name can inject */
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = String(text); return e; }

  /* ---------------- THE LOOK: the UI kit's tin and receipt, his letters at 10 or 20 css px (JUST THE FONT) ---------------- */
  var CSS_DONE = false;
  function css() {
    if (CSS_DONE || !document.head) return; CSS_DONE = true;
    var shadow = 'filter:drop-shadow(2px 1px 0 rgba(10,6,3,.6));', ink = 'color:#1f1710;';
    var t = '#yourplace{position:fixed;z-index:' + Z + ';display:none;box-sizing:border-box;flex-direction:column;gap:8px;padding:10px;'
      + 'font-family:"BohemiaROM",ui-monospace,monospace;color:#1f1710;background:#cdbf9c;' + kit('board_plain', 1) + shadow + 'touch-action:manipulation;-webkit-user-select:none;user-select:none}'
      + '#yourplace.on{display:flex}'
      + '#yourplace .top{display:flex;gap:8px;align-items:flex-start}'
      + '#yourplace .face{flex:0 0 auto;width:56px;height:56px;box-sizing:border-box;padding:4px;background:#0a0d0b;' + kit('well', 1) + '}'
      + '#yourplace .face canvas{display:block;width:48px;height:48px;image-rendering:pixelated}'
      + '#yourplace .say{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:4px}'
      + '#yourplace .who{align-self:flex-start;font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-size:10px;letter-spacing:2px;line-height:1;padding:4px 6px 5px;color:#120c06;background:#c8ab63;' + kit('tin_amber', .5) + '}'
      + '#yourplace .line{font-size:20px;line-height:22px;padding:6px 8px 7px;min-height:22px;background:#e8dcc0;' + kit('receipt', 1) + ink + '}'
      + '#yourplace .line i{font-style:normal;visibility:hidden}#yourplace .line i.on{visibility:visible}'
      + '#yourplace .marks{display:flex;flex-wrap:wrap;gap:6px;justify-content:space-between}'
      + '#yourplace .mk{flex:1 1 40px;min-width:40px;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;gap:3px;padding:4px 2px 5px;background:#26281f;color:#e7dcc6;' + kit('tin_dark', .5) + '}'
      + '#yourplace .mk svg{width:20px;height:20px;display:block}#yourplace .mk{cursor:pointer}#yourplace .mk.tip{outline:2px solid #e6c475;outline-offset:-2px}'
      + '#yourplace .mk b{font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-weight:400;font-size:10px;letter-spacing:1px;line-height:1}'
      + '#yourplace .mk s{display:flex;gap:2px;text-decoration:none}#yourplace .mk s u{display:block;width:8px;height:8px;background:#3d3a2e;box-shadow:inset 0 0 0 1px #0e0a05}'
      + '#yourplace .mk s u.f{background:#e6c475}#yourplace .mk.low s u.f{background:#c0533a}'
      + '#yourplace .facts{display:flex;gap:6px}#yourplace .facts span{flex:1 1 0;min-width:0;display:flex;align-items:center;gap:5px;padding:4px 6px 5px;background:#26281f;color:#e7dcc6;font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-size:11px;letter-spacing:1px;line-height:1.15;' + kit('tin_dark', .5) + '}'
      + '#yourplace .facts .tx{min-width:0;flex:1 1 auto}#yourplace .facts em{display:block;font-style:normal;color:#e6c475;white-space:nowrap}#yourplace .facts b{font-weight:400;color:#e6c475;font-size:13px;line-height:1}#yourplace .facts i{flex:0 0 auto;width:10px;height:10px;box-shadow:inset 0 0 0 1px #0e0a05}'   /* plan A2 */
      + '#yourplace .btns{display:flex;gap:8px}#yourplace .btns.three.stack{flex-wrap:wrap}'
      /* GROUND ONE (rule 658(a)): weak ground with better further off has three (WALK THERE, PLANT, CLOSE): the one next thing takes the
         whole first row, the other two share the row under it (measured: beside the phone, 235 px, WALK THERE was cut to 'WALK THER') */
      + '#yourplace .btns.three.stack button.gold{flex:1 1 100%}#yourplace .btns.three.stack button:not(.gold){flex:1 1 0}'
      + '#yourplace button{flex:0 0 auto;min-height:48px;min-width:48px;box-sizing:border-box;border:0;margin:0;padding:6px 12px;cursor:pointer;white-space:nowrap;'
      + 'font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-size:20px;letter-spacing:1px;line-height:1;color:#1f1710;background:#b9b39c;' + kit('tin', 1) + 'text-shadow:none}'
      + '#yourplace button.gold{flex:1 1 auto;white-space:normal;color:#120c06;background:#c8ab63;' + kit('tin_amber', 1) + '}'
      + '#yourplace button:active{transform:translateY(1px)}'
      + '#ypmarks{position:fixed;inset:0;z-index:' + (Z - 1) + ';pointer-events:none;display:none}#ypmarks.on{display:block}'
      + '#ypmarks button{position:absolute;left:0;top:0;width:48px;height:56px;margin:0;padding:0;border:0;background:none;pointer-events:auto;cursor:pointer;touch-action:manipulation;display:flex;flex-direction:column;align-items:center;justify-content:flex-end}'
      + '#ypmarks button b{display:flex;align-items:flex-end;gap:2px;height:20px;padding:3px 5px;box-sizing:border-box;background:#3a3d31;' + kit('tin', .5) + shadow + '}'
      + '#ypmarks button b i{display:block;width:4px;background:#3d3a2e;box-shadow:inset 0 0 0 1px #0e0a05}#ypmarks button b i.f{background:#e6c475}'
      + '#ypmarks button b i:nth-child(1){height:6px}#ypmarks button b i:nth-child(2){height:10px}#ypmarks button b i:nth-child(3){height:14px}'
      + '#ypmarks button.best b{background:#c8ab63;' + kit('tin_amber', .5) + '}#ypmarks button.best b i.f{background:#120c06}'
      + '#ypmarks button u{display:block;width:2px;height:14px;background:#5a3c1c;box-shadow:1px 0 0 #0e0a05}'
      + '#ypmarks button canvas{display:block;width:24px;height:24px;margin-bottom:2px;border:2px solid #0e0a05;background:#0a0d0b;image-rendering:pixelated}'
      + '#ypmarks button.on b{outline:2px solid #e6c475;outline-offset:1px}'
      + '#yourplace.pill{padding:6px;gap:0}#yourplace.pill button{padding:6px 14px 6px 10px;display:flex;align-items:center;gap:8px}'
      + '#yourplace.pill button i{display:block;width:18px;height:22px;flex:none;background:linear-gradient(#5a3c1c,#5a3c1c) 8px 4px/2px 18px no-repeat,linear-gradient(135deg,#a8341e 50%,transparent 50%) 10px 4px/8px 8px no-repeat}';
    var st = document.createElement('style'); st.id = 'yourplace-css'; st.textContent = t; document.head.appendChild(st);
  }
  /* the four things a spot gives, as a picture each (a tap of water, a bolt, a road, a shield) and three pips: more lit is better */
  var ICON = {
    water: '<svg viewBox="0 0 20 20"><path d="M10 2 5 10a5 5 0 0 0 10 0z" fill="#7fb6c9" stroke="#0e0a05"/></svg>',
    power: '<svg viewBox="0 0 20 20"><path d="M11 1 4 11h5l-1 8 8-11h-5z" fill="#e6c475" stroke="#0e0a05"/></svg>',
    road: '<svg viewBox="0 0 20 20"><path d="M6 1 2 19M14 1l4 18" stroke="#b9b39c" stroke-width="2"/><path d="M10 2v3m0 4v3m0 4v3" stroke="#e6c475" stroke-width="2"/></svg>',
    safe: '<svg viewBox="0 0 20 20"><path d="M10 1 3 4v6c0 5 7 9 7 9s7-4 7-9V4z" fill="#9fb0c4" stroke="#0e0a05"/></svg>',
    /* plan A2 (HOME BASE 8 12/5): a bent girder and a bolt; a can of beans */
    scrap: '<svg viewBox="0 0 20 20"><path d="M2 15 9 4h3l-6 11zM9 13l8-3v3l-8 3z" fill="#9a8f7a" stroke="#0e0a05"/><circle cx="15" cy="5" r="2.5" fill="#c0533a" stroke="#0e0a05"/></svg>',
    food: '<svg viewBox="0 0 20 20"><path d="M5 5h10v12H5z" fill="#b9b39c" stroke="#0e0a05"/><path d="M5 8h10v5H5z" fill="#c0533a" stroke="#0e0a05"/><ellipse cx="10" cy="5" rx="5" ry="1.6" fill="#d8d2bf" stroke="#0e0a05"/></svg>'
  };
  function marks(g, words) {
    var v = { water: g.water | 0, power: g.power | 0, road: g.road | 0, safe: Math.max(0, 3 - (g.danger | 0)), scrap: g.scrap | 0, food: g.food | 0 }, row = el('div', 'marks');
    ['water', 'power', 'road', 'safe', 'scrap', 'food'].forEach(function (k) {
      if ((k === 'scrap' || k === 'food') && g[k] == null) return;   /* a grade without the counted marks (an old mod's data): four */
      var m = el('div', 'mk' + (v[k] <= 1 ? ' low' : '') + (S.tip === k ? ' tip' : '')), pips = el('s'); m.dataset.mk = k; m.dataset.n = v[k];
      m.setAttribute('role', 'button'); m.setAttribute('aria-label', ((words && words[k]) || k) + ' ' + v[k] + ' of 3');   /* GROUND ONE (rule 658(b)): a tap says why */
      m.innerHTML = ICON[k]; m.appendChild(el('b', null, (words && words[k]) || k.toUpperCase()));
      for (var i = 0; i < 3; i++) pips.appendChild(el('u', i < v[k] ? 'f' : null)); m.appendChild(pips); row.appendChild(m); });
    return row;
  }

  /* ---------------- WHO SAYS IT: his crew's best man (the engine's bestMan), the company's own record ---------------- */
  function men() {
    var list = null;
    try { list = JSON.parse(localStorage.getItem('bohemia.company.v1') || 'null'); } catch (e) {}
    if (list && list.length) return list;
    try { var D = window.CREW_DEFS, ms = (D && D.men) || [], lk = (D && D.looks) || [];
      return ms.map(function (m, i) { return { name: m.name, look: lk[i], level: m.level, xp: m.xp, main: i === 0 || !!m.main, dead: !!m.dead }; }); } catch (e) { return []; }
  }
  function who() {
    var H = window.BohemiaHome, F = window.BohemiaCrewFaces; if (!H || !H.bestMan || !F) return null;
    var m = H.bestMan(men().filter(function (x) { return x && (!F.has || F.has(x.look)); }));
    return m ? { name: String(m.name).toUpperCase(), look: m.look } : null;
  }

  /* ---------------- ONE FACE AT A TIME: a card that asks, the map's voice, the hint plate, a setting card ---------------- */
  function someoneElse() {
    try { if (window.BohemiaRoadEvents && BohemiaRoadEvents.up && BohemiaRoadEvents.up()) return 'card'; } catch (e) {}
    try { var sf = document.getElementById('settleFrame'), sd = sf && sf.contentDocument; if (sd && sd.getElementById('arrive')) return 'arrive'; } catch (e) {}   /* HOME BASE TWELVE: his man at the gate card talks first */
    try { var v = document.getElementById('bmvoice'); if (v && v.classList.contains('on') && v.offsetWidth > 0) return 'voice'; } catch (e) {}
    try { var T = window.top.document, h = T.getElementById('cbxsay'); if (h && h.style.display !== 'none' && h.offsetWidth > 0) return 'hint';
      var sw = T.getElementById('setwrap'); if (sw && sw.classList.contains('on')) return 'settings';
      var fr = T.getElementById('front'); if (fr && fr.style.display !== 'none' && fr.offsetWidth > 0) return 'door'; } catch (e) {}
    try { if (window.MEET && MEET.up) return 'meet'; } catch (e) {}
    return '';
  }

  /* the moment the map's voice or the hint plate comes on, the panel goes (a tick is a quarter second: two faces for a quarter second
     is two faces) */
  var WATCHED = typeof WeakSet !== 'undefined' ? new WeakSet() : null;
  function watch() {
    if (!WATCHED) return;
    var els = [document.getElementById('bmvoice')]; try { els.push(window.top.document.getElementById('cbxsay')); } catch (e) {}
    els.forEach(function (e) { if (!e || WATCHED.has(e)) return; WATCHED.add(e);
      try { var MO = e.ownerDocument.defaultView.MutationObserver;
        new MO(function () { var o = someoneElse(); if (o && S.el && S.el.classList.contains('on')) { hide(o); marksShow(false); out(S.step); } }).observe(e, { attributes: true, attributeFilter: ['class', 'style'] }); } catch (x) {} });
  }

  /* ---------------- THE STEP ---------------- */
  function facts() {
    var HM = window.BohemiaHomeMap, H = window.BohemiaHome; if (!HM || !H || !H.data || !H.data() || !HM.flowFacts) return null;
    var s = null, f = null; try { s = HM.state(); f = HM.flowFacts(); } catch (e) { return null; } if (!s || !f) return null;
    var now = performance.now();
    /* the first build, booked on this visit to his place: said once he is back on his cameras (a build that was booked before he came in,
       or a game that came back with one, never hears it) */
    if (f.inside && !S.wasInside) S.entryBooked = f.booked; S.wasInside = f.inside;
    if (!f.inside) S.visitAt = 0; else if (!f.sheet && !S.visitAt) S.visitAt = now;   /* HOME BASE 10: the visit's line is said as he walks in, about eight seconds, then the glass is quiet again (rule 492); a hoard waits until he takes it */
    if (f.inside && !f.sheet && f.booked > 0 && S.entryBooked === 0 && !S.builtAt) S.builtAt = now;
    if (!f.travelling && S.going && S.target && f.at && Math.max(Math.abs(f.at[0] - S.target[0]), Math.abs(f.at[1] - S.target[1])) > 1 && S.wasTravelling === false) S.going = false;
    S.wasTravelling = f.travelling;
    var look = !s.planted && s.offer && S.open && !S.going;   /* the marks while he looks, not while he walks (a block a step would re-measure) */
    S.spots = look && HM.spots ? (HM.spots() || []) : [];
    if (S.picked && !S.spots.some(function (p) { return p.x === S.picked.x && p.y === S.picked.y; })) S.picked = null;   /* he moved: the marks are the new block's */
    return { away: f.away, picked: S.going ? null : S.picked, planted: s.planted, offer: !!s.offer, onMap: f.onMap, inside: f.inside, sheet: f.sheet, booked: f.booked, here: s.here, better: s.better, travelling: f.travelling,
      open: S.open, later: S.later, going: S.going, target: S.target, at: f.at, asked: S.asked, built: !!S.builtAt && now - S.builtAt < 14 * BEAT, words: s.words,
      visit: f.inside && !f.sheet && HM.visit ? (function () { var v = null; try { v = HM.visit(); } catch (e) { v = null; }
        if (v && !v.hoard && !(S.visitAt && now - S.visitAt < 16 * BEAT)) v = null; return v; })() : null };   /* HOME BASE 10 (rule 611): the one thing worth doing when he walks in */
  }

  /* ---------------- THE GLASS ---------------- */
  function box() {
    if (S.el) return S.el; css();
    var d = document.createElement('div'); d.id = 'yourplace'; d.setAttribute('role', 'group'); d.setAttribute('aria-label', 'your place');
    /* a press here is a press on the panel, never a walk on the map under it */
    ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown', 'mouseup', 'click', 'wheel'].forEach(function (k) { d.addEventListener(k, function (e) { try { e.stopPropagation(); } catch (_e) {} }, { passive: true }); });
    d.addEventListener('click', function (e) { var b = e.target && e.target.closest ? e.target.closest('button[data-yp]') : null; if (b) { press(b.dataset.yp); return; }
      var mk = e.target && e.target.closest ? e.target.closest('[data-mk]') : null; if (mk) tip(mk.dataset.mk); });
    document.body.appendChild(d); S.el = d; return d;
  }
  /* beside the phone, its bottoms level, under the thumb; above it when the room beside it is too narrow for a face and a few words */
  function place(d, pill) {
    var W = innerWidth, H = innerHeight, side = W >= H, r = null;
    try { r = window.BOH_PHONE_RECT ? BOH_PHONE_RECT() : null; } catch (e) {}
    d.style.left = d.style.right = d.style.top = d.style.bottom = d.style.width = '';
    var maxW = side ? 340 : 420;
    if (r && r.width > 0 && r.bottom > 0) {
      var right = r.side !== 'left', room = right ? r.left - 16 - 8 : W - r.right - 16 - 8, bottom = Math.max(16, Math.round(H - r.bottom));
      if (pill || room >= 220) { var w = pill ? null : Math.min(maxW, room);
        if (w) d.style.width = w + 'px';
        if (right) d.style.right = Math.round(W - r.left + 8) + 'px'; else d.style.left = Math.round(r.right + 8) + 'px';
        d.style.bottom = bottom + 'px'; return; }
      d.style.left = '16px'; d.style.width = Math.min(maxW, W - 32) + 'px'; d.style.bottom = Math.round(H - r.top + 8) + 'px'; return;
    }
    d.style.left = '16px'; if (!pill) d.style.width = Math.min(maxW, W - 32) + 'px'; d.style.bottom = '16px';
  }
  /* the map's own words at its foot (#packline: what the tracks underfoot say, the walk's own line) are never covered: the panel
     stands above them when the two would meet */
  function clear(d) {
    try { var p = document.getElementById('packline'); if (!p || p.style.display === 'none' || !p.textContent.trim() || p.offsetWidth < 2) return;
      var a = p.getBoundingClientRect(), meet = function () { var b = d.getBoundingClientRect(); return !(a.right <= b.left || a.left >= b.right || a.bottom <= b.top || a.top >= b.bottom); }, top = function () { return d.getBoundingClientRect().top; };
      if (!meet()) return;
      /* ROW 792 (EYES 2, sideways after LOOK FOR GROUND): it always stood above the line, and with the four marks it is taller than the room
         above it, so the face and his words went off the top of the glass. Now: beside the line, narrower, when that leaves a face and a
         few words (220 px); else above it when the whole panel fits under the top; else below it; never off the glass */
      var b = d.getBoundingClientRect(), W0 = d.style.width;
      if (a.left < b.left && b.right - a.right - 8 >= 220) { d.style.width = Math.round(b.right - a.right - 8) + 'px'; if (!d.style.right) d.style.left = Math.round(a.right + 8) + 'px'; if (!meet() && top() >= 8) return; d.style.width = W0; }
      b = d.getBoundingClientRect(); var h = b.height;
      if (a.top - 8 - h >= 8) { d.style.top = ''; d.style.bottom = Math.round(innerHeight - a.top + 8) + 'px'; return; }
      if (a.bottom + 8 + h <= innerHeight - 8) { d.style.bottom = ''; d.style.top = Math.round(a.bottom + 8) + 'px'; return; }
      if (top() < 8) { d.style.bottom = ''; d.style.top = '8px'; } } catch (e) {}
  }
  /* HIS PICK IS NEVER UNDER THE PANEL (sideways the panel beside the phone stands over the middle of the map, where he and the spots
     near him are): when the best man's mark would be under it, the panel goes to the other side of the glass, for as long as he looks */
  function avoidPick(d) {
    var HM = window.BohemiaHomeMap, pk = S.spots && S.spots[0]; if (!pk || !HM || !HM.screenOf || !d.classList.contains('on')) { S.flip = false; return; }
    var p = HM.screenOf(pk.x, pk.y); if (!p) return;
    var meets = function () { var b = d.getBoundingClientRect(); return !(p.x + 24 <= b.left || p.x - 24 >= b.right || p.y <= b.top || p.y - 56 >= b.bottom); };
    if (!S.flip && !meets()) return;
    S.flip = true; var W = innerWidth, H = innerHeight, r = null; try { r = window.BOH_PHONE_RECT ? BOH_PHONE_RECT() : null; } catch (e) {}
    var right = !r || r.side !== 'left', w = d.getBoundingClientRect().width;
    if (W >= H) { d.style.left = d.style.right = ''; if (right) d.style.left = '16px'; else d.style.right = '16px'; }   /* the far side from the phone */
    else { var h = d.getBoundingClientRect().height; d.style.left = '16px'; d.style.right = '';   /* upright: below the pick if it fits, else above it */
      if (p.y + 16 + h <= H - 8) { d.style.bottom = ''; d.style.top = Math.round(p.y + 16) + 'px'; } else { d.style.top = ''; d.style.bottom = Math.round(H - (p.y - 64)) + 'px'; } }
    if (meets()) { place(d, false); clear(d); S.flip = false; }   /* nowhere clear: where it stood */
  }
  /* a step with no words and one button is a button alone beside the phone (LATER's YOUR PLACE; the way home once planted) */
  function isPill(st) { return !!st && !st.line && st.buttons.length === 1; }
  function phoneUp() { try { return document.documentElement.classList.contains('boh-phone-on'); } catch (e) { return false; } }   /* PHONE ONE (238(i)) */
  function syl(w) { var m = String(w).toLowerCase().match(/[aeiouy]+/g); return Math.max(1, m ? m.length : 1); }
  function paint(st, man) {
    var d = box(), pill = isPill(st);
    d.classList.toggle('pill', pill);
    var g = st.id === 'spot' || st.id === 'pick' ? (S.picked && S.picked.g) : st.id === 'good' || st.id === 'bad' || st.id === 'arrived' ? (S.c && S.c.here && S.c.here.g) : null;
    /* GROUND ONE (rule 658(b)): a pip tapped, his man says why it reads what it reads (engine whyOf, the words by id); a tap on it again,
       or a new step, and he says the step's line again */
    var said = st.line; if (S.tip && g) { var wy = ''; try { wy = window.BohemiaHome.whyOf(g, S.tip); } catch (e) {} if (wy) said = wy; else S.tip = null; } else S.tip = null;
    S.said = said;
    var words = said.split(/\s+/);
    d.textContent = '';
    if (!pill) {
      var top = el('div', 'top'), face = el('div', 'face'), cv = el('canvas'), say = el('div', 'say'), line = el('div', 'line');
      cv.width = cv.height = 96; face.appendChild(cv);
      words.forEach(function (w, i) { if (i) line.appendChild(document.createTextNode(' ')); line.appendChild(el('i', null, w)); });
      say.appendChild(el('span', 'who', man.name)); say.appendChild(line); top.appendChild(face); top.appendChild(say); d.appendChild(top);
      if (g) d.appendChild(marks(g, (window.BohemiaHome.data().flow || {}).marks));
      if (g && (g.town || g.crew !== undefined)) d.appendChild(spotFacts(g, (window.BohemiaHome.data().flow || {}).facts || {}));   /* plan A2: the nearest town, whose streets */
    }
    if (st.buttons.length) { var bs = el('div', 'btns' + (st.buttons.length >= 3 ? ' three' : ''));
      st.buttons.forEach(function (b) { var e = el('button', b.gold ? 'gold' : null); e.type = 'button'; e.dataset.yp = b.id; if (pill) e.appendChild(el('i')); e.appendChild(document.createTextNode(b.label)); bs.appendChild(e); });
      d.appendChild(bs); }
    d.classList.add('on'); place(d, pill);
    /* GROUND ONE: the three stack only where the panel is narrow (upright beside the phone); sideways and on the laptop one row, so the
       panel never climbs over the top bar (measured sideways: two rows put its top over the batteries) */
    var b3 = d.querySelector('.btns.three'); if (b3) { b3.classList.toggle('stack', d.getBoundingClientRect().width < 320); place(d, pill); }
    clear(d); if (!pill) avoidPick(d);
    (S.wordT || []).forEach(clearTimeout); S.wordT = null;
    if (pill) return;
    var F = window.BohemiaCrewFaces, c = d.querySelector('canvas');
    try { F.draw(c.getContext('2d'), man.look, c.width); } catch (e) {}
    /* PLAN F (HOME BASE 7 12/4): as he says 'Tap an empty lot', the empty lots breathe once on his place's camera, so the words point at
       the ground they mean; once each time the line is said (the screen that draws the plots does the breath) */
    if (st.id === 'inside' && !S.cued) { try { S.cued = !!window.BohemiaHomeMap.cue('plots', stillMotion()); } catch (e) {} }
    var fresh = S.faceSig !== st.id + '|' + said, is = d.querySelectorAll('.line i');
    if (!fresh || stillMotion()) { [].forEach.call(is, function (x) { x.classList.add('on'); }); return; }
    S.faceSig = st.id + '|' + said;
    /* the words come as his mouth says them, half a beat a syllable (the map voice's own timing) */
    try { F.talk(c, man.look, said); } catch (e) {}
    try { window.top.postMessage({ type: 'BOHEMIA_VOICE', speaker: 'face:' + man.look, text: said }, '*'); } catch (e) {}
    var at = 0; S.wordT = words.map(function (w, i) { var t = at; at += syl(w) * BEAT / 2; return setTimeout(function () { if (is[i]) is[i].classList.add('on'); }, t); });
    S.log.push({ step: st.id, who: man.name, line: said, tip: S.tip || null, t: Math.round(performance.now()) });
  }
  /* PLAN A2 (HOME BASE 6 12/1): what else a spot gives, said as Battle Brothers' map says a town's goods, on the thing itself: the nearest
     town and how far (its board, its market), and whose streets these are in that crew's own colour (COLOUR IS TERRITORY: the colour
     measured off their clothes, BOHEMIA_FACTION_COLOURS), or nobody's */
  function spotFacts(g, W) {
    var f = el('div', 'facts'), t = el('span', 'ft'), c = el('span', 'fc'), sq = el('i');
    var near = g.town && g.town.d <= 1;
    var tx = el('div', 'tx', g.town ? String(near ? (W.next || '{town} NEXT DOOR') : (W.town || '{town} {d} BLOCKS')).replace('{town}', String(g.town.name).toUpperCase()).replace('{d}', g.town.d) : (W.no_town || 'NO TOWN NEAR'));
    t.appendChild(el('b', null, '\u2302')); t.appendChild(tx);
    /* HOME BASE 8 (12/5): and its board's jobs on the line under it, once he has been in that town (the map's own deal; never read from far off) */
    var jobs = null; try { jobs = g.town && window.BohemiaHomeMap && BohemiaHomeMap.townJobs ? BohemiaHomeMap.townJobs(g.town.name) : null; } catch (e) {}
    if (jobs != null) tx.appendChild(el('em', null, jobs === 0 ? (W.no_jobs || 'NO JOBS') : jobs === 1 ? (W.job || '1 JOB') : String(W.jobs || '{n} JOBS').replace('{n}', jobs)));
    t.dataset.jobs = jobs == null ? '' : jobs;
    var hex = null; try { var FC = window.BOHEMIA_FACTION_COLOURS && BOHEMIA_FACTION_COLOURS.factions; hex = g.crew && FC && FC[g.crew] ? FC[g.crew].hex : null; } catch (e) {}
    sq.style.background = hex || '#3d3a2e'; c.appendChild(sq);
    c.appendChild(document.createTextNode(g.crew ? String(W.crew || 'HELD BY {crew}').replace('{crew}', String(g.crew).toUpperCase()) : (W.nobody || 'NOBODY HOLDS IT')));
    t.dataset.town = g.town ? g.town.name : ''; t.dataset.d = g.town ? g.town.d : ''; c.dataset.crew = g.crew || '';
    f.appendChild(t); f.appendChild(c); return f;
  }
  function stillMotion() { try { return !!(window.top.BOHEMIA_SETTINGS && window.top.BOHEMIA_SETTINGS.motion && window.top.BOHEMIA_SETTINGS.motion()); } catch (e) { return false; } }
  function hide(why) { if (S.el && S.el.classList.contains('on')) { S.el.classList.remove('on'); (S.wordT || []).forEach(clearTimeout); } S.hidden = why; S.sig = ''; }

  function tick() {
    watch();
    var c = facts(); S.c = c;
    if (!c) { hide('not ready'); return out(null); }
    var st = window.BohemiaHome.step(c); S.step = st;
    if (S.tip && (S.tipStep !== st.id || performance.now() - S.tipAt > 24 * BEAT)) S.tip = null;   /* GROUND ONE: the why is said, then the step's line comes back */
    if (st.id !== 'inside' && st.id !== 'quiet') S.cued = false;   /* plan F: a sheet over it is not a new line; out of his place, the next 'Tap an empty lot' breathes the lots again */
    marksShow(['good', 'bad', 'spot', 'pick'].indexOf(st.id) >= 0 && !someoneElse());
    if (st.id === 'quiet') { hide('quiet'); return out(st); }
    /* YOUR PLACE ONE 12/13 (VAMILY rule 645(e): no text box anywhere at his place): inside his place the glass says nothing; the empty
       plots breathe instead of 'Tap an empty lot', and a rank he can buy is said by the thing itself. A hoard (TAKE) and the storehouse
       (DROP IT OFF) keep their one button until his place hands them over in the world */
    if (c.inside && st.id !== 'hoard' && st.id !== 'drop') { if (st.id === 'inside' && !S.cued) { try { S.cued = !!window.BohemiaHomeMap.cue('plots', stillMotion()); } catch (e) {} } hide('his place says it in the world'); return out(st); }
    var other = someoneElse(); if (other) { hide(other); return out(st); }
    /* PHONE ONE 12/12 (VAMILY rule 238(i), Paolo with his screenshot of this button beside the phone: 'why can't that be in the phone?'):
       a step with no words and one button (LATER's YOUR PLACE, the way home) is the phone's band button while the game's phone is up
       (slices/bohemia_phone.js: YOUR PLACE in the band, one tap presses it here); the glass draws nothing for it. Like the glass's own,
       it waits while a card, the map's voice or a meeting holds the glass (one thing at a time) */
    if (isPill(st) && phoneUp()) { hide('on the phone'); return out(st); }
    var man = who(); if (!man && !isPill(st)) { hide('no face'); return out(st); }
    S.who = man; S.hidden = '';
    var g = (S.picked && S.picked.g) || (c.here && c.here.g), sig = JSON.stringify([st.id, st.line, st.buttons.map(function (b) { return b.id; }), man && man.look, g && [g.water, g.power, g.road, g.danger, g.scrap, g.food, g.town && g.town.name, g.town && g.town.d, g.crew, g.verdict], S.tip || '', innerWidth, innerHeight]);
    if (sig !== S.sig || !S.el.classList.contains('on')) { S.sig = sig; paint(st, man); }
    else { place(S.el, isPill(st)); clear(S.el); if (!isPill(st)) avoidPick(S.el); }   /* the phone can move (turned, flipped to the other side); the map's line can come and go */
    out(st);
  }
  function out(st) {
    var r = null; try { if (S.el && S.el.classList.contains('on')) { var b = S.el.getBoundingClientRect(); r = { x: Math.round(b.left), y: Math.round(b.top), w: Math.round(b.width), h: Math.round(b.height) }; } } catch (e) {}
    window.__YOUR_PLACE = { step: st ? st.id : null, line: st ? st.line : '', buttons: st ? st.buttons.map(function (b) { return b.id; }) : [], shown: !!r, rect: r, hidden: S.hidden, who: S.who ? S.who.name : null,
      phone: S.hidden === 'on the phone',   /* PHONE ONE (238(i)): the lone button is the phone's band now */
      open: S.open, later: S.later, going: S.going, asked: S.asked, presses: S.presses, said: S.log.slice(-12),
      verdict: st && st.verdict ? st.verdict : (S.c && S.c.here && S.c.here.g ? S.c.here.g.verdict || null : null), tip: S.tip || null, shownLine: S.el && S.el.classList.contains('on') ? (S.said || '') : '',   /* GROUND ONE */
      marks: MK.el && MK.el.classList.contains('on') ? MK.list.map(function (p) { return { x: p.x, y: p.y, n: p.strength, rank: p.rank, d: p.d, walk: p.walk }; }) : [], picked: S.picked ? [S.picked.x, S.picked.y] : null };
  }

  /* ---------------- THE SPOTS ON THE MAP (plan A): a mark on each of the best blocks round him, more bars where it is better; his
     best man's face on the one he would pick; a tap on a mark says what it gives ---------------- */
  var MK = { el: null, sig: '', raf: 0, list: [] };
  function marksBox() {
    if (MK.el) return MK.el; css(); var d = el('div'); d.id = 'ypmarks';
    ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown', 'mouseup', 'click'].forEach(function (k) { d.addEventListener(k, function (e) { if (e.target && e.target.closest && e.target.closest('button')) { try { e.stopPropagation(); } catch (_e) {} } }, { passive: true }); });
    d.addEventListener('click', function (e) { var b = e.target && e.target.closest ? e.target.closest('button[data-i]') : null; if (b) pickSpot(+b.dataset.i); });
    document.body.appendChild(d); MK.el = d; return d;
  }
  function marksShow(on) {
    var d = marksBox(), want = on && S.spots && S.spots.length ? S.spots : [];
    var sig = JSON.stringify([want.map(function (p) { return [p.x, p.y, p.strength]; }), S.picked && [S.picked.x, S.picked.y], S.who && S.who.look]);
    if (sig !== MK.sig) { MK.sig = sig; MK.list = want; d.textContent = '';
      want.forEach(function (p, i) { var b = el('button', (p.rank === 0 ? 'best' : '') + (S.picked && S.picked.x === p.x && S.picked.y === p.y ? ' on' : ''));
        b.type = 'button'; b.dataset.i = i; b.dataset.x = p.x; b.dataset.y = p.y; b.dataset.n = p.strength;
        b.setAttribute('aria-label', 'a spot for your place, ' + p.strength + ' of 3');
        if (p.rank === 0 && S.who) { var c = el('canvas'); c.width = c.height = 48; try { window.BohemiaCrewFaces.draw(c.getContext('2d'), S.who.look, 48); } catch (e) {} b.appendChild(c); }
        var bars = el('b'); for (var k = 0; k < 3; k++) bars.appendChild(el('i', k < p.strength ? 'f' : null)); b.appendChild(bars); b.appendChild(el('u'));
        d.appendChild(b); }); }
    d.classList.toggle('on', want.length > 0);
    if (want.length && !MK.raf) MK.raf = requestAnimationFrame(marksPlace);
  }
  /* each frame they are up: on their blocks as the map moves, never under the panel, the phone or the top bar */
  function marksPlace() {
    MK.raf = 0; var d = MK.el; if (!d || !d.classList.contains('on')) return;
    var HM = window.BohemiaHomeMap, pr = null, ph = null; try { pr = S.el && S.el.classList.contains('on') ? S.el.getBoundingClientRect() : null; ph = window.BOH_PHONE_RECT ? BOH_PHONE_RECT() : null; } catch (e) {}
    var inR = function (x, y, r) { return r && r.width > 0 && x >= r.left - 4 && x <= r.right + 4 && y >= r.top - 4 && y <= r.bottom + 4; }, up = [];
    /* best first: a mark within a thumb of a better one on the glass steps back (zoomed out the blocks are a few pixels; two marks a
       finger cannot tell apart are one mark too many), and comes back when he zooms in */
    [].forEach.call(d.children, function (b) { var p = HM && HM.screenOf ? HM.screenOf(+b.dataset.x, +b.dataset.y) : null, show = !!p;
      if (p) { var bx = p.x - 24, by = p.y - 56; show = p.x > 8 && p.x < innerWidth - 8 && by > 60 && p.y < innerHeight - 8 && !inR(p.x, p.y, pr) && !inR(p.x, by + 28, pr) && !inR(p.x, p.y, ph) && !inR(p.x, by + 28, ph)
          && !up.some(function (q) { return Math.abs(q[0] - p.x) < 50 && Math.abs(q[1] - p.y) < 58; });
        if (show) { up.push([p.x, p.y]); b.style.transform = 'translate(' + Math.round(bx) + 'px,' + Math.round(by) + 'px)'; } }
      b.style.visibility = show ? '' : 'hidden'; });
    MK.raf = requestAnimationFrame(marksPlace);
  }
  function pickSpot(i) { var p = MK.list[i]; if (!p) return; S.presses++; S.picked = p; S.open = true; S.later = false;
    try { window.top.postMessage({ type: 'BOHEMIA_SFX', ev: 'phone_tap' }, '*'); } catch (e) {} S.sig = ''; tick(); }

  /* GROUND ONE (VAMILY rule 658(b)): a pip pressed: his man says why; the same pip again, the step's line */
  function tip(k) { S.presses++; try { window.top.postMessage({ type: 'BOHEMIA_SFX', ev: 'phone_tap' }, '*'); } catch (e) {}
    S.tip = S.tip === k ? null : k; S.tipStep = S.step ? S.step.id : null; S.tipAt = performance.now(); S.sig = ''; tick(); }

  /* ---------------- A PRESS ---------------- */
  function press(id) {
    S.presses++;
    try { window.top.postMessage({ type: 'BOHEMIA_SFX', ev: 'phone_tap' }, '*'); } catch (e) {}
    var HM = window.BohemiaHomeMap, step = S.step ? S.step.id : null;
    if (id === 'look' || id === 'pill') { S.open = true; S.later = false; }
    else if (id === 'later') { S.later = true; S.open = false; }
    else if (id === 'close') { S.open = false; S.going = false; S.asked = false; S.later = true; S.picked = null; }
    else if (id === 'no') S.asked = false;
    else if (id === 'walk') { var p = S.picked, b = S.c && S.c.better, to = p && p.walk ? p.walk : (b ? [b.x, b.y] : null);   /* the mark he tapped, else his best man's pick */
      if (to && HM) { S.going = true; S.target = to; S.wasTravelling = null; S.picked = null; try { HM.go(p && p.walk ? to : 'better'); } catch (e) {} } }
    else if (id === 'plant' || id === 'plant_weak') {   /* GROUND ONE: weak ground's PLANT is still his to press */
      if (step === 'sure') { var r = null; try { r = HM.plant(); } catch (e) {} S.asked = false; S.open = false; S.going = false; window.__YOUR_PLACE_PLANTED = r; }
      else S.asked = true;
    }
    else if (id === 'in' || id === 'home') { try { HM.goIn(); } catch (e) {} }   /* the map's own door: beside it, it opens; further, the walk home first */
    else if (id === 'take') { try { LOOP.frame.contentWindow.postMessage({ type: 'BOHEMIA_HOME_TAKE' }, '*'); window.__YOUR_PLACE_TOOK = { asked: Date.now() }; } catch (e) { try { window.__YOUR_PLACE_TOOK = HM.hoardTake(); } catch (e2) {} } }   /* HOME BASE 10 (rule 568): the hoard at his gate; the screen holds the purse while he is inside, it takes it in */
    else if (id === 'drop') { try { LOOP.frame.contentWindow.postMessage({ type: 'BOHEMIA_HOME_DROP' }, '*'); } catch (e) {} }   /* HOME BASE 10 (584(c)): the screen holds the stash; it drops */
    S.sig = ''; tick();
  }

  function boot() { css(); box(); setInterval(tick, 250); tick();
    /* the map's voice is made the first time it speaks: catch it being put on the page, so its very first line is alone too */
    try { new MutationObserver(function () { watch(); var o = someoneElse(); if (o && S.el && S.el.classList.contains('on')) { hide(o); marksShow(false); out(S.step); } }).observe(document.body, { childList: true }); } catch (e) {} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  window.BohemiaYourPlace = { state: function () { return window.__YOUR_PLACE || null; }, open: function () { press('pill'); return true; }, press: press, tip: tip, on: function () { return true; },
    /* STAFF 4 11/30 (rule 499(k)): his crew's best man, the one face the map's camp moments speak with too (slices/bohemia_camp_moments.js) */ who: who };
})();
