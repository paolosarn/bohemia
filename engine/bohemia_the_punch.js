/* ============================================================================
   THE MAN WHO PUNCHES IT OUT OF YOU (PERKS EIGHT, 12/6/26; VAMILY rule 531(c)(d)(e)).
   PAOLO 12/6: 'I accidentally picked a perk I didn't want, that happens sometimes, and this is basically Iron Man mode so I can't go
   back to a previous save... maybe there's someone in town that can reset your perks... they just punch you in the face, and depending
   on how long you've had a perk, that's how many more batteries it takes for this guy... and maybe you have a debuff for one day'.
   Research and design first (rule 556): records/BOHEMIA_PERKS_SEVEN_THE_MAN_WHO_PUNCHES_IT_OUT_12_6_26.md (Battle Brothers' one undo is
   the rare Potion of Oblivion: every perk, every point back, a door's free perks never refunded). Built: records/BOHEMIA_PERKS_EIGHT_THE_
   PUNCH_BUILT_12_6_26.md. His QUEST LINE (531(f)) is a MAIN quest (rule 555), QUEST LINES TWO's: this builds only the mechanic, and the
   hook the line will use (the_punch.json needs_quest).
     WHERE   one man, one town, for good: the_punch.json stands (the bar of the town the Mob holds; if this game's mix opened no bar there,
             the first of the others it did open); never a camp, never his own place.
     WHO     a person with a face: one of the valley's rolled people (the screen's own stand(), the same man every visit), his name rolled
             like a keeper's by the place (BohemiaNames), the role in the data file.
     WHAT    one perk of a man's: what he spent a point on AND what he walked in with (his door's gift, the main man's too: PUNCH TWO
             12/15, VAMILY rule 531(g) amended, ask row 1203, Paolo 12/15: 'im trying to punch out lone wolf on my main guy and it wont
             let me i dont like that'); never a part's perk (those go with the part), never the stars (531(b));
             BohemiaRoster.punchable lists them as his record is saved, each with gift (he walked in with it) and why one cannot go.
     PRICE   BohemiaRoster.punchPrice (ours.json perk_punch_out: the longer he carried it, the dearer, never past the top; a gift at the
             top, gift_at, because it was his from the start), and he says so (the_punch.json pick_gift).
     TWO TAPS (rule 249, 531(a)): one tap on a perk lights it and he says the trade; a second pays, punches: BohemiaRoster.punchOut (the
             perk off his SAVED record and the point back, where the crew screen and the fight read him), then a day dazed
             (BohemiaCondition.operated with the_punch.json's daze row for ours.json daze_days), never a mark, never death.
     LOOK    THE STANDARD (slices/bohemia_ui_standard.css, rule 565): the panel, the head with his face, the label, the row of pressable
             squares (an icon each, its price under it), one card for the lit one, the price, red when short. No hand-typed size.
   The town screen hands what it borrows (PUNCH_OUT in slices/BOHEMIA_SETTLEMENT_SCREEN.html) and calls sheet() at the foot of every
   building's sheet; this answers only in his building of his town.
   Gate: gates/the_man_who_punches_it_out_gate.js.   node: require('./bohemia_the_punch.js')
   ============================================================================ */
(function (root) {
  'use strict';
  var HASREQ = (typeof module !== 'undefined' && module.exports && typeof require !== 'undefined');
  var D = { punch: null }, HOST = null, SEL = { man: null, id: null }, SAID = null;
  function V(o) { return o && o.value != null ? o.value : null; }
  function RO() { return root.BohemiaRoster || null; }
  function CO() { return root.BohemiaCondition || null; }
  function LI() { return root.BohemiaLongInjury || null; }
  function W() { return V(D.punch && D.punch.words) || {}; }
  function fill(t, o) { return String(t || '').replace(/\{(\w+)\}/g, function (a, k) { return o[k] != null ? o[k] : a; }); }
  function set(punch) { D.punch = punch || D.punch; return D; }
  function load(base) {
    base = base || '../records/target/bb/';
    return root.fetch(base + 'the_punch.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { set(j); again(); return D; }).catch(function () { return D; });
  }
  function ready() { return !!D.punch; }
  function numsIn() { return !!(RO() && RO().data && RO().data.ours && RO().data.ours.perk_punch_out && RO().punchable); }
  function again() { if (!HOST) return; try { var k = HOST.S().open; if (k && here(k)) HOST.openB(k); } catch (e) {} }
  function norm(s) { return String(s || '').toUpperCase().replace(/[\s_]/g, ''); }

  /* his building in this town, this visit, or null: his town, the first of his list its mix opened (the screen's doors) */
  function building() {
    var S = HOST && HOST.S(), st = V(D.punch && D.punch.stands); if (!st || !S || !S.place || S.camp) return null;
    if (norm(S.place.name) !== norm(st.town)) return null;
    var q = V(D.punch.needs_quest); if (q && !(root.BohemiaQuestLines && root.BohemiaQuestLines.done && root.BohemiaQuestLines.done(q))) return null;   /* his main quest first, when QUEST LINES TWO names it (rule 555) */
    var doors = HOST.doors ? HOST.doors() : [];
    for (var i = 0; i < st['in'].length; i++) if (doors.indexOf(st['in'][i]) >= 0) return st['in'][i];
    return null;
  }
  /* he answers twice: in his building, one row with his face (the building's own sheet stays whole: no sheet scrolls, Paolo 11/4); and
     his own sheet, 'punch', which that row opens */
  function here(k) { if (!k || !ready()) return false; var b = building(); return !!b && (k === b || k === 'punch'); }

  /* ---------- his words ---------- */
  function nm(m) { return m.main ? 'YOU' : String(m.name).toUpperCase(); }
  function first(m) { return nm(m).split(/\s+/)[0]; }
  function say(m) { return m.main ? 'you' : String(m.name).charAt(0) + String(m.name).slice(1).toLowerCase(); }
  function cap(s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); }
  function perkWord(p) { return String(p.name || p.id).toUpperCase(); }
  function nameOf() {
    var S = HOST.S(), who = V(D.punch.who) || {}, N = root.BohemiaNames;
    var full = N && N.roll ? (N.roll('punch:' + S.place.name, { sex: who.sex || 'm' }) || {}).full : null;
    return (full ? full + ', ' : '') + (who.role || '');
  }
  /* his face: one of the valley's rolled people of this town (the screen's stand), the first of them whose face reads as a man's (the
     keepers' own test, BohemiaNames.faceReads, else the body's sex): the man who punches is a man, and his name is a man's name */
  function manLook() {
    var N = root.BohemiaNames, B = root.BohemiaRigBodies, first = null;
    for (var i = 0; i < 24; i++) { var lk = HOST.stand ? HOST.stand(i ? 'punch:' + i : 'punch') : null; if (!lk) continue; if (first == null) first = lk;
      var sx = (N && N.faceReads && N.faceReads(lk)) || (B && B.person && (B.person(lk) || {}).sex) || null; if (sx === 'm') return lk; }
    return first;
  }
  function heldWords(h) { return h == null ? null : h < 1 ? (W().under_a_day || 'UNDER A DAY') : h === 1 ? '1 DAY' : h + ' DAYS'; }
  function daze() { var d = V(D.punch.daze) || {}, O = V(RO().data.ours.perk_punch_out) || {};
    var f = LI() && LI().freshOf ? LI().freshOf(d.row) : null;
    return { row: d.row, days: O.daze_days || 1, name: f ? f.name : String(d.row || '').replace(/_/g, ' '), fx: f && f.effects_text ? f.effects_text.join(', ') : '' }; }

  /* ---------- the sheet ---------- */
  var CSS = '#punch{display:flex;flex-direction:column;gap:var(--u-s2)}'
    + '#punch .u-head .u-face{image-rendering:pixelated}#punch .u-say{margin:0}'
    + '#punch .pmmen{display:flex;flex-wrap:wrap;gap:var(--u-s2) var(--u-s4)}'
    + '#punch .pmman{display:flex;align-items:center;gap:var(--u-s2)}#punch .pmman>.u-tag{min-width:calc(40px * var(--u-k));max-width:calc(72px * var(--u-k));overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
    + '#punch .pmrow{display:flex;flex-wrap:wrap;gap:var(--u-s1)}'
    + '#punch .pmk{flex-direction:column;gap:0;padding:2px;min-width:var(--u-hit);min-height:var(--u-hit);background:var(--u-plate);color:var(--u-ink)}'
    + '#punch .pmk img{width:var(--u-icon);height:var(--u-icon);image-rendering:pixelated}'
    + '#punch .pmk .u-price{font-size:var(--u-t1)}#punch .pmk .u-tag{font-size:var(--u-t1);color:var(--u-ink-3)}'
    + '#punch .pmk.on{outline:2px solid var(--u-gold);outline-offset:-2px}'
    + '#punch .pmcard{background:var(--u-plate);padding:var(--u-s2) var(--u-s3);display:flex;flex-direction:column;gap:2px}'
    + '#punch .pmcard .pmtop{display:flex;align-items:center;gap:var(--u-s2)}#punch .pmcard .pmtop img{width:var(--u-icon);height:var(--u-icon);image-rendering:pixelated}'
    + '#punch .pmcard .u-name{flex:1 1 auto;min-width:0}#punch .pmcard .pmgo{color:var(--u-gold)}'
    + '#punch>.u-label{min-height:var(--u-hit);display:flex;align-items:center;padding-left:calc(var(--u-hit) + var(--u-s3))}'   /* the sheet\'s close stands at its top left, as beside every keeper */
    + '#punchman{margin-top:var(--u-s2);width:100%;text-align:left}#punchman canvas{width:var(--u-icon-l);height:var(--u-icon-l);flex:0 0 var(--u-icon-l);image-rendering:pixelated}'
    /* FIXES FOURTEEN 12/12 (VAMILY rule 621): on a glass where the town's sheet takes its denser steps (the no-scroll layer's ns-d2), his
       row is a short one (--u-row1, his face at --u-icon), so it stays on the glass under the yard's picker instead of under the sheet's
       edge (measured: 52 px of row 60 px past a 316 px sheet on a phone on its side) */
    + 'html body #sheet.ns-d2 #punchman{min-height:var(--u-row1,44px)!important;margin-top:4px;padding-top:2px!important;padding-bottom:2px!important}html body #sheet.ns-d2 #punchman canvas{width:var(--u-icon);height:var(--u-icon);flex:0 0 var(--u-icon)}'
    + 'html body #sheet.ns-d3 #punchman .u-tag{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    /* PUNCH TWO 12/15 (standing screen law 17, measured from his late save on a phone on its side, 844 x 390): with a perk lit his card
       stood over his squares and pushed them 46 px under the sheet's edge, so the second tap had nothing to land on. On a short, wide
       glass the card and the squares stand side by side under his head; nothing is cut, no word is hidden */
    + '@media (max-height:560px) and (min-aspect-ratio:3/2){#punch{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);grid-template-areas:"lab lab" "head head" "card men";column-gap:var(--u-s3);align-items:start}'
    + '#punch>.u-label{grid-area:lab}#punch>.u-head{grid-area:head}#punch>.pmcard{grid-area:card}#punch>.pmmen{grid-area:men;align-content:flex-start}'
    /* and the card's short lines run on one after another (his name and how long, what it does, the daze, the second tap), the face
       the size of a press: measured on the town in a frame at 844 x 390, the card's last line stood 32 px under the edge without it */
    + '#punch>.u-label{margin-top:0;min-height:0}'   /* where he stands is one line here, not a press-tall row (measured: 16 px over it and 44 px tall) */
    + '#punch .u-head .u-face{width:var(--u-hit);height:var(--u-hit);flex:0 0 var(--u-hit)}#punch .pmcard{display:block}#punch .pmcard>.pmtop{display:flex}'
    + '#punch .pmcard>div:not(.pmtop){display:inline;margin-right:var(--u-s3)}}';
  function style() { if (document.getElementById('punch-css')) return; var s = document.createElement('style'); s.id = 'punch-css'; s.textContent = CSS; (document.head || document.documentElement).appendChild(s); }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function price(n, short) { var e = el('span', 'u-price' + (short ? ' u-short' : ''), String(n)); return e; }
  function icon(p) { var i = document.createElement('img'); i.alt = ''; i.src = p.icon; i.onerror = function () { i.style.visibility = 'hidden'; }; return i; }

  /* the men and their perks as saved: [{ man, perks: punchable(...) }] (a man with none is left off) */
  function offers() {
    var R = RO(), day = HOST.day(), out = [];
    (HOST.crew() || []).forEach(function (m) { var ps = R.punchable(m, day); if (ps.length) out.push({ man: m, perks: ps }); });
    return out;
  }
  function card(o, have) {
    var c = el('div', 'pmcard', null); c.id = 'punchcard';
    if (!o) { c.appendChild(el('div', 'u-text', W().card_hint)); c.dataset.perk = ''; return c; }
    var p = o.p, m = o.m, z = daze(), short = p.price != null && p.price > have;
    c.dataset.perk = p.id; c.dataset.man = m.name; c.dataset.price = p.price;
    var top = el('div', 'pmtop', null); top.appendChild(icon(p)); top.appendChild(el('span', 'u-name', perkWord(p)));
    if (!p.why) top.appendChild(price(p.price, short)); c.appendChild(top);
    c.appendChild(el('div', 'u-tag', p.gift ? fill(W().card_held_gift, { man: nm(m) }) : p.held == null ? fill(W().card_held_unknown, { man: nm(m) }) : fill(W().card_held, { man: nm(m), days: heldWords(p.held) })));
    c.appendChild(el('div', 'u-text', p.says));
    if (p.why) { c.appendChild(el('div', 'u-tag u-loss', W().spent_out)); return c; }
    c.appendChild(el('div', 'u-text', fill(W().card_daze, { wound: z.name + (z.fx ? ' (' + z.fx + ')' : '') })));
    if (short) c.appendChild(el('div', 'u-tag u-loss', fill(W().have, { have: have }) + ' · ' + fill(W().short_by, { short: p.price - have })));
    else c.appendChild(el('div', 'u-tag pmgo', W().card_again));
    return c;
  }
  /* in his building: one pressable row, his face, his name, what he does; it opens his own sheet */
  function row(acts) {
    var b = el('button', 'u-row u-pick', null); b.type = 'button'; b.id = 'punchman';
    var fc = HOST.face(manLook()); fc.classList.add('u-ic'); b.appendChild(fc);
    var bd = el('span', 'u-body', null); bd.appendChild(el('span', 'u-name', nameOf())); bd.appendChild(el('span', 'u-tag', W().row)); b.appendChild(bd);
    b.addEventListener('click', function () { SEL.man = SEL.id = null; SAID = null; HOST.openB('punch'); });
    acts.appendChild(b); return 1;
  }
  function sheet(host, k, body, acts) {
    HOST = host || HOST; if (!here(k)) return 0;
    style();
    if (k !== 'punch') return row(acts);
    if (HOST.load && !HOST.load()) return 0;   /* the company is read with the hall's own loader; the sheet opens again when it is in */
    if (!numsIn()) return 0;
    var S = HOST.S(), have = HOST.bats(), list = offers(), lit = null, at = building();
    list.forEach(function (o) { o.perks.forEach(function (p) { if (SEL.man === o.man.name && SEL.id === p.id) lit = { m: o.man, p: p }; }); });
    if (!lit) SEL.man = SEL.id = null;
    var box = el('div', null, null); box.id = 'punch'; box.dataset.place = S.place.name; box.dataset.building = at;
    box.setAttribute('data-no-tip', '');   /* his card says the lit perk's words; the hold-tooltip (slices/bohemia_ui_nothing_pops.js) would lay the same words over it */
    box.appendChild(el('div', 'u-label', (W().head || {})[at] || ''));   /* where he stands in this town */
    var hd = el('div', 'u-head', null), fc = HOST.face(manLook()); fc.classList.add('u-face'); hd.appendChild(fc);
    var hw = el('div', null, null); hw.appendChild(el('div', 'u-who', nameOf()));
    var line = SAID || (list.length ? W().intro : W().nobody);
    if (root.BohemiaSpanglish && line) line = root.BohemiaSpanglish.say('keeper:punch:' + S.place.name, line, 'settle:punch');
    var sp = el('p', 'u-say', line); sp.id = 'punchsay'; hw.appendChild(sp); hd.appendChild(hw); box.appendChild(hd);
    if (HOST.mouth) HOST.mouth(fc, line);   /* his mouth says it, in his own voice, like every keeper (8/27) */
    if (list.length) box.appendChild(card(lit, have));
    var men = el('div', 'pmmen', null);
    list.forEach(function (o) {
      var mm = el('div', 'pmman', null); mm.dataset.man = o.man.name; mm.appendChild(el('span', 'u-tag', first(o.man)));
      var rw = el('div', 'pmrow', null);
      o.perks.forEach(function (p) {
        var b = el('button', 'u-btn pmk', null); b.type = 'button'; b.dataset.perk = p.id; b.dataset.man = o.man.name; b.dataset.price = p.price; b.dataset.why = p.why || '';
        b.setAttribute('aria-label', o.man.name + ': ' + p.name + (p.why ? '' : ', ' + p.price));
        b.appendChild(icon(p)); b.appendChild(p.why ? el('span', 'u-tag', W().used_short) : price(p.price, p.price > have));   /* PUNCH TWO: a gift shows its price like any perk */
        if (p.gift) b.dataset.gift = '1';
        if (lit && lit.m.name === o.man.name && lit.p.id === p.id) b.classList.add('on');
        if (p.why) b.classList.add('u-dead');
        b.addEventListener('click', function () { tap(o.man, p, 'punch'); });
        rw.appendChild(b);
      });
      mm.appendChild(rw); men.appendChild(mm);
    });
    box.appendChild(men);
    acts.appendChild(box);
    root.__THE_PUNCH = { place: S.place.name, building: at, said: line, lit: lit ? { man: lit.m.name, id: lit.p.id, price: lit.p.price } : null,
      men: list.map(function (o) { return { name: o.man.name, main: !!o.man.main, perks: o.perks.map(function (p) { return { id: p.id, price: p.price, held: p.held, gift: !!p.gift, why: p.why || null }; }) }; }),
      n: ((root.__THE_PUNCH || {}).n | 0) + 1, last: (root.__THE_PUNCH || {}).last || null };
    SAID = null;
    return list.length;
  }
  /* one tap lights it and he says the trade (or why not); the second on the same perk pays and punches */
  function tap(m, p, k) {
    var w = W(), have = HOST.bats();
    if (p.why) { SEL.man = m.name; SEL.id = p.id; SAID = fill(w[m.main && w[p.why + '_you'] ? p.why + '_you' : p.why], { man: say(m) }); HOST.openB(k); return; }
    if (SEL.man === m.name && SEL.id === p.id) { SAID = punch(m, p); SEL.man = SEL.id = null; HOST.openB(k); return; }
    SEL.man = m.name; SEL.id = p.id;
    SAID = fill(p.gift ? (m.main ? w.pick_gift_you : w.pick_gift) : (m.main ? w.pick_you : w.pick), { PERK: perkWord(p), man: say(m), Man: cap(say(m)), price: HOST.money(p.price) });   /* PUNCH TWO: what he walked in with, he will do; it costs more */
    HOST.openB(k);
  }
  function punch(m, p) {
    var w = W(), have = HOST.bats(), R = RO(), day = HOST.day();
    if (have < p.price) return fill(w.short, { price: HOST.money(p.price), have: HOST.money(have) });
    var r = R.punchOut(m, p.id, day);
    if (!r.ok) return fill(w[r.why] || w.used, { man: say(m) });
    HOST.pay(p.price, 'punch:' + p.id + ':' + m.name);
    var z = daze(), dz = CO() && CO().operated && z.row ? CO().operated(m.main ? 'YOU' : m.name, !!m.main, z.row, z.days, day | 0, 'punch') : null;
    root.__THE_PUNCH = Object.assign(root.__THE_PUNCH || {}, { last: { man: m.name, id: p.id, price: p.price, points: r.points, gift: !!r.gift, daze: dz ? { row: dz.row, left: dz.left, kept: !!dz.kept } : null } });
    HOST.post('punch', { who: m.name, perk: p.id, price: p.price, held: p.held, points: r.points, gift: !!r.gift, daze: z.row, days: z.days });
    HOST.sfx('hit'); HOST.shelf();
    return fill(m.main ? w.done_you : w.done, { PERK: perkWord(p), man: say(m), Man: cap(say(m)) });
  }
  function attach(host) { HOST = host; if (!D.punch && root.fetch && root.document) load(); }

  var API = { load: load, set: set, ready: ready, attach: attach, sheet: sheet, here: here, building: building, daze: daze, data: D };
  if (HASREQ) module.exports = API;
  root.BohemiaThePunch = API;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
