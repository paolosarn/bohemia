/* BOHEMIA -- THE STRIP OF HIS SAVED LINES (FORMATIONS TWO, 12/10/26; VAMILY rule 600, ask rows 1042 to 1044; rules 495(b), 542, 565,
   569, 597). Paolo 12/9: 'at the very beginning, you can choose a template... if I just want to send out 3 people and it take less
   time, then that's what I want to do'. The research and the design: records/BOHEMIA_FORMATIONS_ONE_PICK_A_LINE_WHEN_THE_FIGHT_OPENS_12_10_26.md s4.

   WHAT HE SEES while he sets his line (the lineup, before turn one): a strip on the tape over the bar. EVERYONE first (the company's own
   line, never deleted), then his saved lines (engine/bohemia_formations.js, six at most), then + NEW. Each card is a cassette on the
   shelf: the line's two rows as a picture (the crew screen's two rows of nine) with every man's face in his place, its name and how
   many go. The last one used is already picked (THE STANDARD's one gold, and its PLAY mark), so a routine fight is FIGHT, one tap.
   ONE TAP on another card and his men stand in it at once; everyone else walks back to CAMP (their faces on the tray). + NEW stands him
   alone; a face on CAMP comes in at a tap; a man dragged onto CAMP (or picked on the board and CAMP tapped) goes back. With a card picked
   every move is kept in it; with EVERYONE picked the first man sent back makes a new card of the board as it stands. The picked card's
   name is tapped to rename it; its X tapped twice deletes it. The main man always goes; the cap stands. The enemy never changes
   (slices/BOHEMIA_FIGHT.html squadOf: the band is dealt from the whole company). No dev text (rule 569): names, faces, counts.
   WHERE: over the bar while the bar is on the glass; in the game, where the docked phone does the bar's job, in the room the phone
   leaves, beside it or over it (rule 542: nothing under the phone).

   PHONE ONE 12/12 (VAMILY rule 238(a)(h), Paolo 12/12 with his screenshot of this strip beside the phone: 'anything that's a
   clickable button can be in the phone, especially since there's nothing to do in the phone before I'm actually in control of the
   guys'): IN THE GAME THE LINE-UP IS THE PHONE'S OWN SCREEN before turn one (slices/bohemia_phone.js luPaint), and this strip never
   shows on the board. The phone draws from model() (plain words and numbers), asks picFor()/faceFor() for the pictures, and presses
   through act(); a man dragged off the board is let go over the phone's CAMP (overCamp reads the phone's tray). The strip below is
   the bench's alone (BOHEMIA_FIGHT.html opened on its own, COMBAT's bench, where no phone is drawn).

   The fight owns who stands (FIGHT.lineUse, lineNew, toCamp, fromCamp); this file owns the strip. It is mounted once by the fight with
   the few things of the fight it draws and speaks with, and holds no copy of them:
     BohemiaLinesStrip.mount(h)      h: { fight(), ui, say(s), sfx(ev), hud(), fitNow(ms), beatMs(), keepLine(), drawPortrait(g, v, px),
                                          faceCanvas(v, css), size() -> { W, H } }
     BohemiaLinesStrip.hud()         shows, places and draws it when it changed (the fight's hud calls it)
     BohemiaLinesStrip.box()         its box on the glass while it shows, else null (the camera's edges)
     BohemiaLinesStrip.overCamp(x,y) the CAMP tray under a finger;  .glow(x, y) marks it while a man is carried over it
     BohemiaLinesStrip.out(u)        a man to camp, said;  .openSay() the open's words when a saved line opened the fight, else ''
     BohemiaLinesStrip.SAYS          the words (drafts for WORDS)
     BohemiaLinesStrip.model()       PHONE ONE: what the phone's line-up draws (plain data), null when the line is not his to set
     BohemiaLinesStrip.picFor(id, c) a line's picture at cell c;  .faceFor(manId, css) a man's face (canvases of this page, drawn and let go)
     BohemiaLinesStrip.act(k, a)     a press from the phone: 'use' id, 'new', 'bring' manId, 'out' (the man picked on the board), 'del' id, 'rename' [id, name]
   Gate: gates/pick_a_line_when_the_fight_opens_gate.js */
(function (root) {
  'use strict';
  var SAYS = { everyone: 'EVERYONE', add: '+ NEW', del: 'DELETE?', none: 'DRAG A MAN HERE', camp: 'CAMP',   /* draft:true, for WORDS */
    picked: '{line}: {n} go.', all: 'Everyone goes.', cap: '{cap} is the most that fight.', you: 'You always go.', full: 'Six lines kept. Delete one to make another.',
    sent: '{name} stays at camp.', came: '{name} is in the line.', made: '{line}: just you. Tap a face at camp to bring them in.', gone: '{line} is gone.',
    open: '{line}: {n} go. FIGHT when ready.', sendTo: '{name} TO CAMP' };
  var PIC = { slots: 9, cell: 12, gap: 1, face: 48, rim: 3, band: 6 };   /* the card's picture: two rows of nine, a face to a place */
  var MIN_W = 220, FACE = 36;   /* the narrowest the strip stands beside the phone; a face on CAMP, a thumb's size with its rim */
  var CSS = [
    '#lines{position:fixed;left:8px;right:8px;z-index:4;display:flex;flex-direction:column;gap:6px;padding:6px;background:var(--u-tape-board-plain,#15110d);box-shadow:var(--u-tape-board-edge,0 2px 4px rgba(0,0,0,.5));border-radius:var(--u-tape-r,1px);touch-action:pan-x}',
    '#lines[hidden]{display:none}',
    '#lncards{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;padding:2px}',
    '#lncards::-webkit-scrollbar,#lnfaces::-webkit-scrollbar{display:none}',
    '.lnc{flex:0 0 auto;position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:3px;min-width:44px;min-height:44px;padding:5px 6px 4px;border:0;margin:0;cursor:pointer;background:var(--u-tape-dim,#23242a);box-shadow:var(--u-tape-dim-edge,none);color:var(--u-osd,#f4f3ec);font:var(--u-t1,10px)/1.2 var(--u-f-label,ui-sans-serif,sans-serif);letter-spacing:var(--u-track,.1em);text-shadow:var(--u-osd-shadow,none);border-radius:var(--u-tape-r,1px);-webkit-tap-highlight-color:transparent}',
    '.lnc:active{transform:translateY(1px)}',
    '.lnc canvas{display:block;background:var(--u-tape-pocket,#08090b);box-shadow:var(--u-tape-pocket-edge,none)}',
    '.lnc .nm{display:flex;align-items:baseline;gap:6px;width:100%;white-space:nowrap;overflow:hidden;min-height:14px}',
    '.lnc .nm b{font-weight:normal;overflow:hidden;text-overflow:ellipsis;flex:1 1 auto}',
    '.lnc .nm i{font-style:normal;font-family:var(--u-f-num,ui-monospace,monospace);color:var(--u-osd-2,#c9c6bb)}',
    '.lnc.on{outline:2px solid var(--u-gold,#d9a85a);outline-offset:-2px}',
    '.lnc.on .nm b{color:var(--u-gold,#d9a85a)}',
    '.lnc .nm input{width:96px;font:inherit;letter-spacing:inherit;text-transform:uppercase;color:var(--u-osd-ink,#111114);background:var(--u-tape-key,#ecebe4);border:0;padding:1px 3px;border-radius:1px}',
    '.lnc .x{position:absolute;top:2px;right:2px;min-width:18px;height:18px;padding:0 4px;display:flex;align-items:center;justify-content:center;background:var(--u-tape-dim,#23242a);box-shadow:var(--u-tape-dim-edge,none);color:var(--u-osd,#f4f3ec);font:inherit;line-height:1}',
    '.lnc .x::after{content:"";position:absolute;inset:-13px -6px -13px -13px}',   /* a thumb's 44 round the small mark */
    '.lnc .x.arm{color:#fff;background:var(--u-tape-warnplate,#c92a1a);box-shadow:var(--u-fringe,none)}',
    '.lnc.add{justify-content:center;align-items:center;font-size:var(--u-t2,13px)}',
    '#lncamp{display:flex;align-items:center;gap:6px;min-height:44px;padding:3px 6px;background:var(--u-tape-tray,#0c0d10);box-shadow:var(--u-tape-tray-edge,none);border-radius:var(--u-tape-r,1px)}',
    '#lncamp>b{flex:0 0 auto;font:normal var(--u-t1,10px)/1.2 var(--u-f-label,ui-sans-serif,sans-serif);letter-spacing:var(--u-track,.1em);color:var(--u-osd-2,#c9c6bb);text-shadow:var(--u-osd-shadow,none)}',
    '#lnfaces{display:flex;gap:4px;overflow-x:auto;scrollbar-width:none;align-items:center;min-height:36px;flex:1 1 auto}',
    '#lnfaces canvas{flex:0 0 auto;cursor:pointer}',
    '#lnfaces .none{font:var(--u-t1,10px)/1.2 var(--u-f-label,ui-sans-serif,sans-serif);letter-spacing:var(--u-track,.1em);color:var(--u-osd-2,#c9c6bb);text-shadow:var(--u-osd-shadow,none)}',
    '#lncamp.drop{outline:2px dashed var(--u-gold,#d9a85a);outline-offset:-2px}',
    'html:not([data-screen=phone_portrait]) #lines{flex-direction:row;align-items:stretch}',
    'html:not([data-screen=phone_portrait]) #lncards{flex:1 1 auto;min-width:0}',
    'html:not([data-screen=phone_portrait]) #lncamp{flex:0 1 38%;min-width:0}'
  ].join('\n');
  var h = null, el = null, faces = new Map(), shown = null, del = null, edit = null;
  function fill(t, o) { return String(t).replace(/\{(\w+)\}/g, function (m, k) { return o[k] !== undefined ? String(o[k]) : m; }); }
  function F() { return root.BohemiaFormations || null; }
  function S() { var f = h && h.fight(); return f ? f.S : null; }
  function $(id) { return root.document.getElementById(id); }
  function mount(hooks) {
    h = hooks; var d = root.document;
    if (!d.getElementById('lines-css')) { var st = d.createElement('style'); st.id = 'lines-css'; st.textContent = CSS; d.head.appendChild(st); }
    el = $('lines');
    if (!el) { el = d.createElement('div'); el.id = 'lines'; el.hidden = true; el.innerHTML = '<div id="lncards"></div><div id="lncamp"><b></b><div id="lnfaces"></div></div>'; d.body.appendChild(el); }
    el.querySelector('#lncamp>b').textContent = SAYS.camp;
    /* a man picked on the board (tapped) and CAMP tapped: he stays back, the phone's way of the drag */
    $('lncamp').addEventListener('click', function (e) { var u = h.ui.dsel; if (u && !(e.target && e.target.dataset && e.target.dataset.man)) out(u); });
  }
  /* the line is his to set (before turn one, not on AUTO, not the pit's own picks) */
  function live() { var s = S(); return !!(h && F() && s && s.deploy && !h.ui.auto && !s.over && s.squad && s.squad.length && !s.arena && !h.ui.resumed); }
  /* PHONE ONE (rule 238(h)): the game's phone is up over this fight, so the line-up is its screen and the strip stays off the board */
  function inPhone() { try { var r = root.BOH_PHONE_RECT ? root.BOH_PHONE_RECT() : null; return !!(r && r.on && r.screen === 'fight' && r.width > 0); } catch (_e) { return false; } }
  function on() { return !!el && live() && !inPhone(); }
  function man(name) { return (S().squad || []).filter(function (u) { return u.name === name; })[0] || null; }
  /* a face for the card: the fight's own portrait of the man, drawn once and kept (the turn strip's way, __AUTO_AT_4X_NEVER_CRASHES__) */
  function faceSrc(v) {
    var k = v.id + '|' + v.name + '|' + v.look + '|' + (h.ui.faceGen | 0), c = faces.get(k); if (c && c.width) return c;   /* a canvas the fight let go of after the last fight is drawn again */
    c = root.document.createElement('canvas'); c.width = c.height = PIC.face; h.drawPortrait(c.getContext('2d'), v, PIC.face);
    if (!h.faceReady || h.faceReady(v)) faces.set(k, c);   /* PHONE ONE: a face drawn before the faces' picture came is drawn again next time, never kept */
    return c;
  }
  /* PHONE ONE: the faces' state, so a line-up drawn before the faces' picture came (or before a man's helmet was framed) is drawn again */
  function faceGen() { var s = S(), r = 0; try { (s.squad || []).forEach(function (u) { if (!h.faceReady || h.faceReady(u)) r++; }); } catch (_e) {} return (h.ui.faceGen | 0) + ':' + r; }
  /* EVERYONE's places: the board's when it stands, else as he last left it, else the company's line from the door (crew indices) */
  function everyonePlaced() {
    var s = S(), fg = h.fight(); if (s.lineId === 'everyone') return fg.formationNow().placed;
    var f = s.everyoneNow || s.everyoneKept; if (f && Array.isArray(f.placed)) return f.placed;
    var men = s.squad.filter(function (u) { return s.everyone.indexOf(u.id) >= 0; }), out = [];
    if (f && (f.front || f.back)) { [['front', 0], ['back', 1]].forEach(function (r) { (f[r[0]] || []).forEach(function (k, i) { var u = k != null ? men[k] : null; if (u) out.push({ name: u.name, line: r[1], off: i - 4 }); }); }); return out; }
    return men.map(function (u, i) { return { name: u.name, line: fg.isRanged(u.weapon) ? 1 : 0, off: i - 4 }; });
  }
  /* the card's picture: the front row on top, the back row under it, every place a pit, every man his face in his place, his own gold under the main man */
  function pic(placed, cell) {
    var n = PIC.slots, c0 = cell || PIC.cell, gp = PIC.gap, w = n * c0 + (n + 1) * gp, ht = 2 * c0 + 3 * gp, d = Math.min(root.devicePixelRatio || 1, 3);
    var c = root.document.createElement('canvas'); c.width = Math.round(w * d); c.height = Math.round(ht * d); c.style.width = w + 'px'; c.style.height = ht + 'px';
    var g = c.getContext('2d'); g.scale(d, d); g.imageSmoothingEnabled = true;
    for (var r = 0; r < 2; r++) for (var k = 0; k < n; k++) { g.fillStyle = '#1a1b20'; g.fillRect(gp + k * (c0 + gp), gp + r * (c0 + gp), c0, c0); }
    var taken = {};
    (placed || []).forEach(function (p) {
      var u = man(p.name); if (!u) return;
      var row = p.line === 1 ? 1 : 0, at = Math.max(0, Math.min(n - 1, (p.off | 0) + 4));
      while (taken[row + ':' + at] && at < n - 1) at++; while (taken[row + ':' + at] && at > 0) at--; taken[row + ':' + at] = true;
      var x = gp + at * (c0 + gp), y = gp + row * (c0 + gp), fs = PIC.face, rim = PIC.rim;
      g.drawImage(faceSrc(u), rim, rim, fs - rim * 2, fs - rim - PIC.band, x, y, c0, c0);
      if (u.main) { g.fillStyle = '#d9a85a'; g.fillRect(x, y + c0 - 2, c0, 2); }
    });
    return c;
  }
  function key() {
    var s = S(), st = F().read(), fg = h.fight();
    return [s.lineId, fg.standingMen().map(function (u) { return u.id + '@' + u.x + ',' + u.y; }).join(' '), s.camp.map(function (u) { return u.id; }).join(' '),
      JSON.stringify(st.lines), del || '', edit || '', root.document.documentElement.dataset.screen || '', h.ui.dsel ? h.ui.dsel.id : '', faceGen()].join('|');
  }
  /* WHERE IT STANDS: over the bar when the bar is on the glass; else in the room the docked phone leaves (rule 542) */
  function place() {
    var sz = h.size(), W = sz.W, H = sz.H, b = $('bot').getBoundingClientRect(), barOn = b.top < H - 1 && b.left < W - 1 && b.right > 1;
    var wide = (root.document.documentElement.dataset.screen || 'phone_portrait') !== 'phone_portrait';
    var bottom = barOn ? H - b.top + 8 : 8, l = barOn && wide ? b.left + 6 : 8, r = barOn && wide ? W - b.right + 6 : 8, ph = null;
    try { ph = root.BOH_PHONE_RECT ? root.BOH_PHONE_RECT() : null; } catch (_e) { ph = null; }
    if (ph && ph.on && ph.width > 0) {
      if (ph.side === 'left') l = Math.max(l, ph.right + 8); else r = Math.max(r, W - ph.left + 8);
      if (W - l - r < MIN_W) { l = 8; r = 8; bottom = Math.max(bottom, H - ph.top + 8); }
    }
    [['bottom', bottom], ['left', l], ['right', r]].forEach(function (p) { var v = Math.round(p[1]) + 'px'; if (el.style[p[0]] !== v) el.style[p[0]] = v; });
  }
  function hud() {
    if (!el) return;
    var o = on(); if (el.hidden === o) el.hidden = !o;
    if (!o) { if (!live()) { del = null; edit = null; } el.dataset.key = ''; return; }   /* PHONE ONE: the phone's line-up keeps its armed X while the strip is off */
    place();
    var k = key(); if (el.dataset.key === k) return; el.dataset.key = k;
    draw();
  }
  function box() { if (!el || el.hidden) return null; var r = el.getBoundingClientRect(); return r.height ? r : null; }
  function card(id, name, placed, count, picked) {
    var b = root.document.createElement('div'); b.className = 'lnc' + (picked ? ' on' : ''); b.dataset.line = id; b.setAttribute('role', 'button'); b.setAttribute('aria-pressed', picked ? 'true' : 'false');
    b.appendChild(pic(placed));
    var nm = root.document.createElement('div'); nm.className = 'nm';
    if (picked && edit === id) {
      var inp = root.document.createElement('input'); inp.value = name; inp.maxLength = F().NAME_MAX; inp.setAttribute('aria-label', 'name');
      var done = function (keep) { if (edit !== id) return; edit = null; if (keep) rename(id, inp.value); else h.hud(); };
      inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') done(true); else if (e.key === 'Escape') done(false); e.stopPropagation(); });
      inp.addEventListener('blur', function () { done(true); });
      inp.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
      nm.appendChild(inp); root.setTimeout(function () { try { inp.focus(); inp.select(); } catch (_e) {} }, 0);
    } else {
      var t = root.document.createElement('b'); t.textContent = name; if (picked) t.className = 'u-mark-play'; nm.appendChild(t);
      if (picked && id !== 'everyone') t.addEventListener('click', function (e) { e.stopPropagation(); del = null; edit = id; h.hud(); });
    }
    var ct = root.document.createElement('i'); ct.textContent = String(count); nm.appendChild(ct);
    b.appendChild(nm);
    if (picked && id !== 'everyone') {
      var x = root.document.createElement('span'); x.className = 'x' + (del === id ? ' arm' : ''); x.textContent = del === id ? SAYS.del : '×'; x.setAttribute('role', 'button'); x.setAttribute('aria-label', 'delete');
      x.addEventListener('click', function (e) { e.stopPropagation(); remove(id); }); b.appendChild(x);
    }
    b.addEventListener('click', function () { tap(id); });
    return b;
  }
  function draw() {
    var s = S(), f = F(), st = f.read(), fg = h.fight(), cards = $('lncards'), fc = $('lnfaces'), keepX = cards.scrollLeft;
    cards.textContent = '';
    cards.appendChild(card('everyone', SAYS.everyone, everyonePlaced(), s.everyone.length, s.lineId === 'everyone'));
    st.lines.forEach(function (l) { var pk = l.id === s.lineId; cards.appendChild(card(l.id, l.name, pk ? fg.formationNow().placed : l.placed, pk ? fg.standingMen().length : f.stand(s.squad, l, s.capN).stand.length, pk)); });
    if (st.lines.length < f.MAX) { var a = root.document.createElement('div'); a.className = 'lnc add'; a.dataset.line = 'new'; a.setAttribute('role', 'button'); a.textContent = SAYS.add; a.addEventListener('click', add); cards.appendChild(a); }
    cards.scrollLeft = keepX;
    var pk = cards.querySelector('.lnc.on'); if (pk && shown !== s.lineId) { shown = s.lineId; try { pk.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } catch (_e) {} }
    fc.textContent = '';
    if (!s.camp.length) { var none = root.document.createElement('span'); none.className = 'none'; none.textContent = SAYS.none; fc.appendChild(none); }
    s.camp.forEach(function (u) { var c = h.faceCanvas(u, FACE); c.dataset.man = u.id; c.title = u.name; c.addEventListener('click', function () { bring(u); }); fc.appendChild(c); });
  }
  /* every change of the line: the camera finds both lines again, the card and the board agree */
  function after(words) { h.ui.dsel = null; h.ui.drag = null; del = null; if (words) h.say(words); h.fitNow(h.beatMs() * 2); h.keepLine(); h.hud(); }
  function deny(words) { h.sfx('ui_deny'); h.say(words); }
  function tap(id) {
    var s = S(), fg = h.fight(); if (!live()) return;
    if (id === s.lineId) { if (del) { del = null; h.hud(); } return; }
    if (!fg.lineUse(id)) return;
    h.sfx('ui_tap'); after(id === 'everyone' ? SAYS.all : fill(SAYS.picked, { line: s.lineName, n: fg.standingMen().length }));
  }
  function add() { if (!live()) return; var l = h.fight().lineNew(); if (!l) { deny(SAYS.full); return; } h.sfx('ui_tap'); after(fill(SAYS.made, { line: l.name })); }
  function bring(u) {
    if (!live()) return; var r = h.fight().fromCamp(u);
    if (r === 'cap') { deny(fill(SAYS.cap, { cap: S().capN })); return; }
    if (r === 'full') { deny(SAYS.full); return; }
    if (r) { h.sfx('ui_tap'); after(fill(SAYS.came, { name: u.name })); }
  }
  function out(u) {
    if (!live() || !u) return false;
    if (u.main) { deny(SAYS.you); return false; }
    var r = h.fight().toCamp(u);
    if (r === 'full') { deny(SAYS.full); return false; }
    if (r) { h.sfx('ui_tap'); after(fill(SAYS.sent, { name: u.name })); return true; }
    return false;
  }
  function rename(id, name) { var f = F(), st = f.read(), l = f.rename(st, id, name); if (l) { f.write(st); if (S().lineId === id) S().lineName = l.name; } h.hud(); }
  function remove(id) {
    var f = F(); if (!live()) return;
    if (del !== id) { del = id; h.sfx('ui_tap'); h.hud(); return; }
    var st = f.read(), l = f.byId(st, id), nm = l ? l.name : ''; del = null;
    if (!f.remove(st, id)) return; f.write(st);
    h.fight().lineUse('everyone'); h.sfx('ui_back'); after(fill(SAYS.gone, { line: nm }));
  }
  /* PHONE ONE: the phone's CAMP tray (the host page's #bohphone), and its box in this page's own pixels (BohemiaPhone.offset) */
  function tray() { try { var B = root.BohemiaPhone, hw = B && B.host ? B.host() : null; return hw && hw.document ? hw.document.querySelector('#bohphone .fight.lu-on .lucamp') : null; } catch (_e) { return null; } }
  function trayBox() {
    var t = tray(); if (!t) return null; var r = t.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return null;
    var o = { x: 0, y: 0 }; try { o = root.BohemiaPhone.offset(); } catch (_e) {}
    return { left: r.left - o.x, top: r.top - o.y, right: r.right - o.x, bottom: r.bottom - o.y };
  }
  function overCamp(x, y) {
    if (inPhone()) { if (!live()) return false; var b = trayBox(); return !!b && x >= b.left && x <= b.right && y >= b.top && y <= b.bottom; }
    if (!el || el.hidden) return false; var r = $('lncamp').getBoundingClientRect(); return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
  }
  function glow(x, y) {
    var g = h && h.ui.drag ? overCamp(x, y) : false;
    var c = inPhone() ? tray() : $('lncamp'); if (!c) return; if (c.classList.contains('drop') !== g) c.classList.toggle('drop', g);
  }
  /* ---- PHONE ONE: THE LINE-UP ON THE PHONE (rule 238(h)). Plain words and numbers for the phone to draw; the phone keeps none of this
     page's things (PLUMBER 15, rule 507: a press carries an id and asks the fight that is up) ---- */
  function model() {
    if (!live()) return null;
    var s = S(), f = F(), st = f.read(), fg = h.fight(), sel = h.ui.dsel && h.ui.dsel.side === 'you' && !h.ui.dsel.main ? h.ui.dsel : null;
    var lines = [{ id: 'everyone', name: SAYS.everyone, n: s.everyone.length, on: s.lineId === 'everyone' }];
    st.lines.forEach(function (l) { var pk = l.id === s.lineId; lines.push({ id: l.id, name: l.name, n: pk ? fg.standingMen().length : f.stand(s.squad, l, s.capN).stand.length, on: pk }); });
    return { key: key(), fgen: faceGen(), lines: lines, add: st.lines.length < f.MAX, del: del, nameMax: f.NAME_MAX,
      camp: s.camp.map(function (u) { return { id: String(u.id), name: u.name }; }),
      sel: sel ? { id: String(sel.id), name: sel.name } : null,
      says: { camp: SAYS.camp, none: SAYS.none, add: SAYS.add, del: SAYS.del, sendTo: sel ? fill(SAYS.sendTo, { name: sel.name }) : '' } };
  }
  function placedOf(id) {
    var s = S(), fg = h.fight(); if (id === 'everyone') return everyonePlaced();
    if (id === s.lineId) return fg.formationNow().placed;
    var l = F().byId(F().read(), id); return l ? l.placed : [];
  }
  function picFor(id, cell) { if (!live()) return null; try { return pic(placedOf(id), cell); } catch (_e) { return null; } }
  function faceFor(mid, css) { if (!live()) return null; var u = (S().camp || []).filter(function (v) { return String(v.id) === String(mid); })[0]; try { return u ? h.faceCanvas(u, css || FACE) : null; } catch (_e) { return null; } }
  function act(k, a) {
    if (!live()) return false;
    if (k === 'use') { tap(String(a)); return true; }
    if (k === 'new') { add(); return true; }
    if (k === 'bring') { var u = (S().camp || []).filter(function (v) { return String(v.id) === String(a); })[0]; if (u) bring(u); return !!u; }
    if (k === 'out') { var d = h.ui.dsel; if (!d || d.side !== 'you') { h.say(SAYS.none + '.'); return false; } return out(d); }
    if (k === 'del') { remove(String(a)); return true; }
    if (k === 'rename' && a && a.length === 2) { rename(String(a[0]), String(a[1])); return true; }
    return false;
  }
  function openSay() { var s = S(); return s && s.lineId && s.lineId !== 'everyone' && s.lineName ? fill(SAYS.open, { line: s.lineName, n: h.fight().standingMen().length }) : ''; }
  var api = { mount: mount, hud: hud, box: box, overCamp: overCamp, glow: glow, out: out, openSay: openSay, SAYS: SAYS, model: model, picFor: picFor, faceFor: faceFor, act: act, inPhone: inPhone };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.BohemiaLinesStrip = api;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
