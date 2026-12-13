/* ============================================================================
   THE ONE PICKER FOR MEN (UI ELEVEN, 12/6/26; VAMILY rule 547, Paolo 12/6 with his screenshot of the pit's WHO GOES IN:
   'why does it look like it's not meshing with the other UI we already have for picking characters... it's so fucking ugly').
   The research and the cooked design: records/BOHEMIA_UI_ELEVEN_ONE_WAY_TO_PICK_YOUR_MEN_12_6_26.md (rule 556).

   THE PICKER THE GAME ALREADY HAS is the crew screen's LINE CELL (slices/BOHEMIA_ROSTER_SCREEN.html #strip): a man is his head
   (PORTRAIT's fresh face, engine/bohemia_crew_faces.js) in a square, his first name on a receipt tag, a gold outline when he is the
   one picked, the gold + when a level waits, his wound's days in red. Its LOOK is written once in the shared materials
   (slices/bohemia_ui_materials.js manCellCss and the KIT table, for the crew screen's line and for '.bm-mp'); its SIZE is the crew
   screen's at the same screen (46 on a phone, 52 from 700 wide and 500 tall, 72 from 1100 wide and 600 tall). Every screen where
   he picks men draws through here: the rows are Battle Brothers' formation strip read as a coach's board, IN (the places, the
   order they walk in) and OUT (everybody else), a tap moves a man between them. A place's own rule is ONE plain line at the top,
   never a mark on every man (rule 547(c)). The buttons are the calling screen's own (host.act), in capitals.

   BohemiaManPicker.draw(el, o) -> { el, picked() }
     o.title 'WHO GOES IN'; o.rule the place's one rule; o.say one line of what this is (both optional)
     o.men [{name, look, level, you, days, up}]   the company in the screen's order (days: a fresh wound's days; up: a level waits)
     o.places how many go (1 for a doctor's patient or a yard's man); o.picked the names already in (default the first o.places)
     o.rows ['IN', 'OUT']; o.about(m) the line under the rows for a man in (default 'LEVEL n'); o.none what to say with no men
     o.act(label, right, fn, off) the screen's own button; o.back {label, fn}; o.go {label(n), fn(names)}; o.change(names)
   BohemiaManPicker.cell(m, o) -> one man's cell, the crew screen's; BohemiaManPicker.css() puts the geometry in once.
   Gate: gates/one_way_to_pick_your_men_gate.js.
   ============================================================================ */
(function (root) {
  'use strict';
  var D = root.document;
  /* the cell's geometry, the crew screen's own numbers (its lines 57 to 71 and the no-scroll floor's 11 px name); the look (tin,
     tray, receipt, the gold outline) comes from the materials, written once for both places */
  var CSS = ''
    + '.bm-mp{display:flex;flex-direction:column;gap:6px}'
    + '.bm-mp .mp-top{display:flex;justify-content:space-between;align-items:center;gap:8px;min-height:44px;padding:0 52px}'   /* the sheet's close X stands in a top corner: room for it on either side */
    + '.bm-mp .mp-top b{font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-weight:400;font-size:15px;letter-spacing:.8px;color:var(--gold,#f4cf7c)}'
    + '.bm-mp .mp-top span{font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-size:13px;letter-spacing:.8px;color:#e2d3ab;white-space:nowrap}'
    + '.bm-mp .mp-rule{font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-size:12px;letter-spacing:.8px;color:#f0e4c8;border-left:3px solid #b8281c;padding:2px 0 2px 8px}'
    + '.bm-mp .mp-say{font-family:"BohemiaROM",ui-monospace,monospace;font-size:12px;letter-spacing:.3px;color:#e8dcc4;line-height:1.35}'
    + '.bm-mp .mp-rows{display:grid;grid-template-columns:auto 1fr;align-items:center;column-gap:4px;row-gap:4px;margin-top:2px}'
    + '.bm-mp .ln{font-family:"BohemiaCasing",ui-sans-serif,sans-serif;font-size:11px;letter-spacing:0;color:#e2d3ab;writing-mode:vertical-rl;transform:rotate(180deg);text-align:center}'
    + '.bm-mp .line{--cw:46px;display:flex;flex-wrap:wrap;gap:2px;min-width:0}'
    + '.bm-mp .cell{flex:0 0 var(--cw);width:var(--cw);height:var(--cw);box-sizing:border-box;position:relative;overflow:hidden;background:#16110c;border:1px solid var(--line,#4a3b2c);border-radius:3px;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}'
    + '.bm-mp .cell.full{background:linear-gradient(#2e241a,#1d1610);border-color:#4a3b2c}'
    + '.bm-mp{--ct-name:11px;--ct-name-long:11px;--ct-band:13px}'   /* ROSTER TWO 12/12: the shared tile's name keeps this sheet's 11 px floor (BohemiaNoScroll.FLOOR) */
    + '.bm-mp .cell.sel{outline:2px solid var(--gold,#f4cf7c);outline-offset:-1px}'
    + '.bm-mp .cell:not(.full){cursor:default}'
    + '.bm-mp .cell canvas.head{position:absolute;left:50%;top:0;height:100%;width:auto;aspect-ratio:1;transform:translateX(-50%);image-rendering:pixelated;pointer-events:none}'
    + '.bm-mp .cell canvas[data-face=fresh]{image-rendering:auto}'
    + 'html body .bm-mp.bm-mp .cell b{position:absolute;left:2px;right:2px;bottom:2px;padding:1px 2px;font-size:11px;line-height:12px;letter-spacing:0;text-align:left;pointer-events:none;white-space:nowrap;overflow:hidden}'
    + '.bm-mp .cell i.up{position:absolute;top:1px;right:1px;width:13px;height:13px;border-radius:7px;background:var(--gold,#f4cf7c);color:#120c06;font:700 11px/13px ui-monospace,monospace;text-align:center;font-style:normal;pointer-events:none}'
    + '.bm-mp .cell i.days{position:absolute;top:1px;left:1px;padding:0 2px;background:#5a1c12;color:#fbe9dc;font:700 11px/12px ui-monospace,monospace;font-style:normal;pointer-events:none}'
    + '.bm-mp .cell.wounded{border-color:#6e2a20}'
    + '.bm-mp .mp-who{display:flex;flex-direction:column;gap:2px;font-family:"BohemiaROM",ui-monospace,monospace;font-size:12px;color:#e8dcc4;min-height:16px}'
    + '.bm-mp .mp-who div{display:flex;gap:8px;align-items:baseline;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + '.bm-mp .mp-who i{font-style:normal;font-family:"BohemiaCasing",ui-sans-serif,sans-serif;color:var(--gold,#f4cf7c);min-width:12px}'
    + '.bm-mp .mp-who b{font-weight:400;font-family:"BohemiaCasing",ui-sans-serif,sans-serif;letter-spacing:.6px;color:#f2e4c6}'
    + '.bm-mp .mp-who em{font-style:normal;color:#c9bca2;overflow:hidden;text-overflow:ellipsis}.bm-mp .mp-who em.hurt{color:#e07a62}'
    + '.bm-mp .mp-go{display:flex;gap:8px;margin-top:4px}.bm-mp .mp-go .act{flex:1 1 0;justify-content:center;margin:0}.bm-mp .mp-go .act.mp-fight{flex:2 1 0}'
    + '.bm-mp .mp-body{display:flex;flex-direction:column;gap:6px;min-width:0}'
    /* A PHONE ON ITS SIDE (390 tall): the list of who is in stands beside the rows, so the buttons stay on the glass */
    + '@media (max-height:499px){.bm-mp{gap:4px}.bm-mp .mp-body{flex-direction:row;align-items:flex-start;gap:16px}.bm-mp .mp-rows{flex:0 1 auto}.bm-mp .mp-who{flex:1 1 0;padding-top:2px}.bm-mp .mp-go{margin-top:2px}}'
    /* THE TOWN'S LAST STEP (FIXES FOURTEEN 12/12, VAMILY rule 621): where the town's sheet still does not fit (the no-scroll layer's ns-d3),
       the picker is tighter and, on a short wide glass, its buttons stand beside its rows, so a second row under it (the yard's punch man)
       stays on the glass too; nothing changes on a glass where the sheet fits */
    + 'html body #sheet.ns-d3 .bm-mp{gap:3px}html body #sheet.ns-d3 .bm-mp .mp-top{min-height:36px}'
    + '@media (max-height:499px){html body #sheet.ns-d3 .bm-mp{display:grid;grid-template-columns:minmax(0,1fr) minmax(180px,34%);column-gap:12px;align-items:end}'
    +   'html body #sheet.ns-d3 .bm-mp>*{grid-column:1/-1}html body #sheet.ns-d3 .bm-mp>.mp-body{grid-column:1}'
    +   'html body #sheet.ns-d3 .bm-mp>.mp-go{grid-column:2;flex-direction:column;margin-top:0}html body #sheet.ns-d3 .bm-mp>.mp-go .act{flex:0 0 auto}}'
    + '@media (min-width:700px) and (min-height:500px){.bm-mp .line{--cw:52px}}'
    + '@media (min-width:1100px) and (min-height:600px){.bm-mp .line{--cw:72px}}';
  function css() {
    if (D.getElementById('bm-mp-css')) return;
    var s = D.createElement('style'); s.id = 'bm-mp-css'; s.textContent = CSS; D.head.appendChild(s);
    /* the look is the materials' (the settlement screen and the crew screen already carry it); a page that has the materials but
       not that scope gets it from the one function, never a copy */
    try { var M = root.BohemiaMaterials; if (M && M.manCellCss && !D.getElementById('bm-mp-look') && !hasLook()) { var l = D.createElement('style'); l.id = 'bm-mp-look'; l.textContent = M.manCellCss('html body .bm-mp '); D.head.appendChild(l); } } catch (e) {}
  }
  function hasLook() { var s = D.getElementById('bm-settle'); return !!(s && /\.bm-mp \.cell/.test(s.textContent)); }
  function el(t, cls, txt) { var e = D.createElement(t); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function first(n) { return String(n || '').split(' ')[0]; }

  /* the head, the crew screen's (its faceCanvas): PORTRAIT's fresh face for his look once the manifest is in, the dim head before */
  function face(look) {
    var c = el('canvas', 'head'); c.width = c.height = 64; c.dataset.face = 'none'; if (look) c.dataset.look = look;
    var x = c.getContext('2d'); x.imageSmoothingEnabled = false;
    var dim = function () { c.width = c.height = 64; var y = c.getContext('2d'); y.fillStyle = '#1a1410'; y.fillRect(0, 0, 64, 64); y.fillStyle = '#3b3026'; y.fillRect(22, 12, 20, 24); y.fillRect(14, 40, 36, 18); };
    dim();
    var F = root.BohemiaCrewFaces;
    if (look && F) F.ready(function () { if (!F.has(look)) return; c.width = c.height = F.SIZE; c.dataset.face = 'fresh'; F.draw(c.getContext('2d'), look, F.SIZE, dim); });
    return c;
  }
  /* ROSTER TWO 12/12 (VAMILY rule 624, Paolo 12/12: the crew's tiles 'ugly and cluttered... the top of their helmets'): the crew
     screen's tile is now ONE function, slices/bohemia_crew_tile.js (his bare face on his eyes, his name in a band, one mark), and
     this picker draws the very same tile in its own box. A page that has not loaded it gets it here, from this file's own folder */
  var TILE_ASKED = false;
  function wantTile() {
    if (root.BohemiaCrewTile || TILE_ASKED || !D) return; TILE_ASKED = true;
    var me = D.querySelector('script[src*="bohemia_man_picker.js"]'), base = me ? me.getAttribute('src').replace(/bohemia_man_picker\.js.*$/, '') : '';
    var a = D.createElement('script'); a.src = base + 'bohemia_crew_tile_eyes.js'; a.async = false; D.head.appendChild(a);
    var b = D.createElement('script'); b.src = base + 'bohemia_crew_tile.js'; b.async = false; D.head.appendChild(b);
  }
  wantTile();
  /* one man's cell: the crew screen's tile, the same parts in the same places */
  function cell(m, o) {
    o = o || {};
    var d = el('div', 'cell' + (m ? ' full' : ''));
    if (!m) { d.setAttribute('aria-label', 'an empty place'); return d; }
    d.dataset.pick = m.name; d.setAttribute('role', 'button'); d.tabIndex = 0;
    if (root.BohemiaCrewTile) {
      if (m.days > 0) d.classList.add('wounded');
      root.BohemiaCrewTile.fill(d, { name: m.name, look: m.look }, { crew: o.crew, mark: m.days > 0 ? { kind: 'days', text: m.days + 'd' } : m.up ? { kind: 'up', text: '+' } : null });   /* PATROL ONE (__ONE_NAME_ONE_MAN__): two men never read the same */
      d.setAttribute('aria-label', m.name + (m.days > 0 ? ', hurt ' + m.days + ' days' : ''));
      return d;
    }
    d.appendChild(face(m.look));
    d.appendChild(el('b', null, first(m.name)));
    if (m.up) { var up = el('i', 'up', '+'); up.setAttribute('aria-hidden', 'true'); d.appendChild(up); }
    if (m.days > 0) { d.classList.add('wounded'); d.appendChild(el('i', 'days', m.days + 'd')); }
    d.setAttribute('aria-label', m.name + (m.days > 0 ? ', hurt ' + m.days + ' days' : ''));
    return d;
  }

  function draw(host, o) {
    css();
    var men = (o.men || []).filter(function (m) { return m && m.name; }), N = Math.max(1, o.places | 0 || 1), by = {};
    men.forEach(function (m) { by[m.name] = m; });
    var slots = new Array(N).fill(null);
    (o.picked || men.slice(0, N).map(function (m) { return m.name; })).filter(function (n) { return by[n]; }).slice(0, N).forEach(function (n, i) { slots[i] = n; });
    var rows = o.rows || ['IN', 'OUT'];
    var w = el('div', 'bm-mp'); if (o.id) w.id = o.id; w.dataset.places = N;
    var top = el('div', 'mp-top'); top.appendChild(el('b', null, o.title || 'WHO GOES')); var count = el('span'); top.appendChild(count); w.appendChild(top);
    if (o.rule) w.appendChild(el('div', 'mp-rule', o.rule));
    if (o.say) w.appendChild(el('div', 'mp-say', o.say));
    var grid = el('div', 'mp-rows'), lnIn = el('div', 'ln', rows[0]), inRow = el('div', 'line mp-in'), lnOut = el('div', 'ln', rows[1]), outRow = el('div', 'line mp-out');
    grid.appendChild(lnIn); grid.appendChild(inRow); grid.appendChild(lnOut); grid.appendChild(outRow);
    var mid = el('div', 'mp-body'), who = el('div', 'mp-who'); mid.appendChild(grid); mid.appendChild(who); w.appendChild(mid);   /* on a short glass the list stands beside the rows */
    if (!men.length) w.appendChild(el('div', 'mp-say', o.none || 'NOBODY IN THE COMPANY CAN GO.'));
    var go = el('div', 'mp-go'), back = null, fight = null;
    if (o.back && o.act) { back = o.act(o.back.label || 'BACK', '', function () { o.back.fn(); }); back.classList.add('mp-back'); go.appendChild(back); }
    if (o.go && o.act) { fight = o.act('', '', function () { var p = picked(); if (p.length) o.go.fn(p); }); fight.classList.add('mp-fight'); go.appendChild(fight); }
    w.appendChild(go);
    /* the same nodes every paint, so a tap never rebuilds a face (the head draws once a man) */
    var cells = {}, oc = {}; for (var ok in o) oc[ok] = o[ok]; oc.crew = men; men.forEach(function (m) { var c = cell(m, oc); c.addEventListener('click', function () { tap(m.name); }); c.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(m.name); } }); cells[m.name] = c; });
    var empties = slots.map(function () { return cell(null); });
    function picked() { return slots.filter(function (n) { return n; }); }
    function tap(n) {
      var at = slots.indexOf(n);
      if (at >= 0) slots[at] = null;   /* IN: he steps out, his place stays empty for the next */
      else { var e = slots.indexOf(null); slots[e >= 0 ? e : N - 1] = n; }   /* OUT: the first empty place, else the last place */
      paint(); if (o.change) o.change(picked());
    }
    function paint() {
      slots.forEach(function (n, i) { var c = n ? cells[n] : empties[i]; if (inRow.children[i] !== c) inRow.insertBefore(c, inRow.children[i] || null); if (n) { c.classList.add('sel'); c.setAttribute('aria-pressed', 'true'); } });
      while (inRow.children.length > N) inRow.removeChild(inRow.lastChild);
      var outs = men.filter(function (m) { return slots.indexOf(m.name) < 0; });
      outs.forEach(function (m, i) { var c = cells[m.name]; c.classList.remove('sel'); c.setAttribute('aria-pressed', 'false'); if (outRow.children[i] !== c) outRow.insertBefore(c, outRow.children[i] || null); });
      while (outRow.children.length > outs.length) outRow.removeChild(outRow.lastChild);
      lnOut.style.display = outRow.style.display = outs.length ? '' : 'none';
      var p = picked(); count.textContent = p.length + ' OF ' + N;
      who.textContent = '';
      slots.forEach(function (n, i) { if (!n) return; var m = by[n], r = el('div'); r.dataset.pick = n; r.appendChild(el('i', null, String(i + 1)));
        r.appendChild(el('b', null, String(m.name).toUpperCase() + (m.you && !/^YOU$/i.test(m.name) ? ' (YOU)' : '')));
        var ab = o.about ? o.about(m) : 'LEVEL ' + (m.level || 1); var e = el('em', m.days > 0 ? 'hurt' : null, ab); r.appendChild(e); who.appendChild(r); });
      if (fight) { var s = fight.querySelector('span'); var t = p.length ? (o.go.label ? o.go.label(p.length) : 'GO WITH ' + p.length) : (o.go.empty || 'PICK SOMEBODY'); if (s && s.textContent !== t) s.textContent = t; fight.disabled = !p.length; }
    }
    paint();
    host.appendChild(w);
    return { el: w, picked: picked, tap: tap };
  }

  /* ==== __TWO_OF_YOUR_BEST__ (EVENTS ONE 12/12/26, VAMILY rule 631; Paolo 12/12: 'me and my brother versus 2 of your best men... and
     then the fight starts and it's my whole squad against 2 of his men... why weren't we able to choose, okay, these are the 2 best
     men'). THE COMPANY A PICK OFFERS, and HIS BEST FIRST, written once for every place that asks only some of his men (the road's
     challenge in the phone; the pit's own list, slices/bohemia_arena_town.js crewList, is the same read): the crew screen's hand-over,
     the bench, the hires since, never a man who walked, was taken or died; an origin's unnamed men named the way the fight names them
     (engine/bohemia_condition.js named), so the names the pick hands over are the names the fight finds. BEST: a fresh wound last,
     then the higher level, then the more gear worn (weapon, off hand, body, head), then the crew screen's order. ==== */
  function J(k, d) { try { var v = JSON.parse(root.localStorage.getItem(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  function company() {
    var co = J('bohemia.company.v1', null), line = J('bohemia.company.line.v1', null), hired = J('bohemia.hired.v1', []) || [];
    if (!Array.isArray(co) || !co.length) { try { var BS = root.BOH_START || (root.top && root.top.BOH_START), tp = BS && BS.picks(); if (tp && tp.company) co = tp.company; } catch (e) {} }
    try { if (Array.isArray(co) && root.BohemiaCondition && root.BohemiaCondition.named) co = root.BohemiaCondition.named(co); } catch (e) {}
    var walked = (J('bohemia.walked.v1', []) || []).filter(function (x) { return x && x.dismissed; }).map(function (x) { return x.name; });
    (J('bohemia.taken.v1', []) || []).forEach(function (t) { ((t && t.names) || []).forEach(function (n) { walked.push(n); }); });
    var dead = function (n) { try { return !!(root.BohemiaCondition && root.BohemiaCondition.isDead && root.BohemiaCondition.isDead(n)); } catch (e) { return false; } };
    var out = [], have = {}, mm = J('bohemia.main.v1', null);
    var add = function (m, you) { if (!m || !m.name || have[m.name] || walked.indexOf(m.name) >= 0 || dead(m.name)) return; have[m.name] = 1;
      out.push({ name: m.name, level: m.level || 1, look: m.look || (you && mm && mm.look) || null, gear: m.gear || {}, you: !!you }); };
    (co || []).forEach(function (m, i) { if (!m) return; var c = {}; for (var k in m) c[k] = m[k]; if (!c.name) c.name = i === 0 ? 'YOU' : 'MAN ' + (i + 1); add(c, i === 0 || m.main === true); });
    if (line && Array.isArray(line.bench)) line.bench.forEach(function (b) { add(b && b.man, false); });
    hired.forEach(function (h) { add(h, false); });
    return out;
  }
  function hurtOf(n) { try { var c = root.BohemiaCondition && root.BohemiaCondition.condFor && root.BohemiaCondition.condFor(n); return c && c.injury && c.injury.days > 0 ? Math.ceil(c.injury.days) : (c && c.hpCut > 0.25 ? 1 : 0); } catch (e) { return 0; } }
  function gearOf(m) { var g = (m && m.gear) || {}; return ['main', 'off', 'body', 'head'].filter(function (k) { return !!g[k]; }).length; }
  function best(men, n) {
    return (men || []).map(function (m, i) { return { m: m, i: i, h: hurtOf(m.name) > 0 ? 1 : 0 }; })
      .sort(function (a, b) { return (a.h - b.h) || ((b.m.level | 0) - (a.m.level | 0)) || (gearOf(b.m) - gearOf(a.m)) || (a.i - b.i); })
      .slice(0, Math.max(0, n | 0)).map(function (x) { return x.m.name; });
  }
  /* ==== /__TWO_OF_YOUR_BEST__ ==== */

  root.BohemiaManPicker = { draw: draw, cell: cell, face: face, css: css, company: company, best: best, hurt: hurtOf };
})(typeof window !== 'undefined' ? window : this);
