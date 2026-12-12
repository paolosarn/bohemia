/* BOHEMIA COMPANY BOOK -- how long a man stayed, what he cost, what he brought in, how he left, and the name the company gave him
   (SMALL ONE 12/12, VAMILY rule 619 (a) to (g); Paolo: 'if I dismiss someone who's been with my group a long time, do I have to pay
   compensation like Battle Brothers?' and 'the most token efficient friendly things that don't require a lot but would drastically
   improve the game... simple but I want it to feel so good: economic apocalypse, realistic and morbid').

   BATTLE BROTHERS FIRST: the dismiss dialog offers compensation by the days he served (10 crowns a day; ours one battery, crowns at
   ten to one), and 'dismissed men without compensation' sinks the rest of the company's mood (the wiki's Mood page). Going unpaid or
   unfed drops mood and an angry man deserts in the night (Mood, Game Mechanics). A brother's sheet keeps his battles and kills.
   OURS ON TOP: a dead man's bill (hired, paid, fed, against what he brought in), one plain line from a crewmate on the phone when he
   dies, the dead counted on the crew screen, and a nickname earned by a feat (the words and the feats: records/target/bb/company_book.json,
   moddable; the numbers: ours.json the_company_book, TUNING's).

   ONE STORE, localStorage 'bohemia.book.v1' { men: { KEY: { joined, wages, fed, f:{ boss, lived, kinds:{} }, nick } }, dead: [], unpaid,
   fought: [{ d, n:[KEY] }] }, a man's KEY his name in capitals, YOU for the main character (the mood's own key).

     BohemiaBook.joined(name, main, today)   the day he joined (the hire's own day, else day one: the founding crew)
     BohemiaBook.days(name, main, today)     the days he has served, never under one
     BohemiaBook.payoff(days)                (a) what letting him go fairly costs, in batteries
     BohemiaBook.night(o)                    (g) one night's bill: { men:[{name, main, wage}], food, share, short, day } ->
                                             { unpaid, warn, desert } (two short nights in a row: somebody walks)
     BohemiaBook.leastLoyal(men, moodOf)     (g) who walks: the lowest mood, the newest on a tie; never YOU
     BohemiaBook.deserted(name, day)         (g) the count starts again
     BohemiaBook.fought(day, rows)           who stood in a fight that day (what he brought in is split by it)
     BohemiaBook.earned(name, main, purse, until)  (c) his share of every job paid on a day he fought
     BohemiaBook.bill(name, main, o)         (c) { hire, wages, fed, cost, earned, days }
     BohemiaBook.died(row, o)                (b)(d) kept once: { name, nick, joined, day, days }
     BohemiaBook.dead()                      (d) the dead, oldest first
     BohemiaBook.deadLine(rec, seed)         (b) the crewmate's one line on the phone
     BohemiaBook.feat(name, main, row, kind) (f) one fight's feats: a boss put down, kills with this kind, struck down and lived
     BohemiaBook.nick(name, main, today)     (f) his nickname (the first feat he earned keeps it for life), or null
     BohemiaBook.named(name, nick)           (f) 'RAFA "NOT YET" REYES'
     BohemiaBook.deadCard(doc, list, at)     (c)(d) the dead and their bills, a card over the finger; the next touch closes it
   Words are attempts, draft:true. */
(function (root) {
  'use strict';
  var KEY = 'bohemia.book.v1', WK = 'bohemia.book.words.v1', TK = 'bohemia.book.table.v1', BASE = '../records/target/bb/';
  /* the copies until the files land (THE COMPANY BOOK gate holds them equal to ours.json the_company_book and company_book.json) */
  var TABLE = { payoff_per_day: 1, payoff_min: 1, payoff_skipped_mood: -6, desert_after_unpaid_nights: 2, warn_after_unpaid_nights: 1,
    nick_boss: 1, nick_kills_one_kind: 10, nick_lived_at_one: 1, nick_days: 100 };
  var WORDS = {
    lines: {
      dead: ['{first}. {days} with us. He still owed me {n} batteries.',
        '{first}. {days} with us. His name comes off the ration count tonight.',
        '{first}. {days} with us. I took his boots. He would have taken mine.',
        "{first}. {days} with us. Nobody here knew his mother's name. I asked.",
        '{first}. {days} with us. Le cerramos los ojos. That was all we had for him.',
        "{first}. {days} with us. His share goes back in the pot. That's how it works now.",
        '{first}. {days} with us. Dug for an hour. The ground out here does not want anybody.'],
      deserted: ["Two nights, no pay. I'm gone before you wake up. Don't come looking.",
        'Sin paga no hay lealtad, jefe. Two nights. I took my blanket and nothing else.',
        "Nobody eats loyalty. Two nights unpaid. I'm out.",
        'I got people waiting on me. Two nights with nothing to bring them. Lo siento.'],
      warn: ['Nobody got paid tonight. Somebody is already packing a bag.',
        "No pay tonight. The men are counting what they're owed out loud.",
        'Short again tonight. One more like this and somebody walks.'],
      deserted_log: '{name} walked in the night: two nights with no pay.',
      paid_off: '{name} takes {pay} and shakes your hand. His wage stops.',
      let_go_cold: '{name} walks with nothing. The others watch him go.',
      skipped_why: 'saw {first} let go with nothing'
    },
    feats: [
      { id: 'boss', test: 'boss_kills', at: 'nick_boss', why: 'put down a boss', nicks: ['THE RECEIPT', 'HEADSMAN', 'BIG GAME'] },
      { id: 'one_kind', test: 'kind_kills', at: 'nick_kills_one_kind', why: 'ten kills with one kind of weapon',
        by_kind: { sword: 'BLADE', dagger: 'SHIV', mace: 'PIPE', hammer: 'HAMMER', axe: 'HATCHET', cleaver: 'CLEAVER', flail: 'CHAIN', spear: 'PIKE', polearm: 'POLE', bow: 'STRING', crossbow: 'BOLT', firearm: 'BUCKSHOT', throwing: 'BOTTLES', throwable_item: 'BOTTLES' },
        nicks: ['TEN OF A KIND'] },
      { id: 'one_hp', test: 'lived_at_one', at: 'nick_lived_at_one', why: 'struck down to one and lived', nicks: ['NOT YET', 'STILL WARM', 'THE COUGH'] },
      { id: 'hundred', test: 'days', at: 'nick_days', why: 'a hundred days with the company', nicks: ['OLD MONEY', 'FURNITURE', 'THE DEPOSIT'] }]
  };
  function store() { try { return root.localStorage || null; } catch (e) { return null; } }
  function json(k) { var L = store(); try { return L ? JSON.parse(L.getItem(k) || 'null') : null; } catch (e) { return null; } }
  function keep(k, v) { var L = store(); try { if (L) L.setItem(k, JSON.stringify(v)); } catch (e) {} return v; }
  var T = null, W = null, asked = false;
  function load() {
    if (asked) return; asked = true;
    try { if (!root.fetch) return;
      root.fetch(BASE + 'ours.json').then(function (r) { return r.json(); }).then(function (j) { var t = j && j.the_company_book; setTable(t && (t.value || t)); }).catch(function () {});
      root.fetch(BASE + 'company_book.json').then(function (r) { return r.json(); }).then(function (j) { setWords(j); }).catch(function () {}); } catch (e) {}
  }
  function setTable(t) { if (t && typeof t.payoff_per_day === 'number') { T = Object.assign({}, TABLE, t); keep(TK, T); } return T; }
  function setWords(w) { if (w && w.lines && Array.isArray(w.feats)) { W = { lines: w.lines, feats: w.feats }; keep(WK, W); } return W; }
  function table() { if (!T) { var c = json(TK); if (c && typeof c.payoff_per_day === 'number') T = c; } if (!T) load(); return T || TABLE; }
  function words() { if (!W) { var c = json(WK); if (c && c.lines && Array.isArray(c.feats)) W = c; } if (!W) load(); return W || WORDS; }
  function up(n) { return String(n == null ? '' : n).trim().toUpperCase(); }
  function key(name, main) { return main ? 'YOU' : up(name); }
  function first(name) { var n = String(name || '').trim().split(/\s+/)[0] || ''; return n.charAt(0).toUpperCase() + n.slice(1).toLowerCase(); }
  function get() { var s = json(KEY); if (!s || typeof s !== 'object') s = {}; if (!s.men || typeof s.men !== 'object') s.men = {};
    if (!Array.isArray(s.dead)) s.dead = []; if (!Array.isArray(s.fought)) s.fought = []; s.unpaid = s.unpaid | 0; return s; }
  function put(s) { return keep(KEY, s); }
  function man(s, name, main) { var k = key(name, main); return s.men[k] || (s.men[k] = { joined: null, wages: 0, fed: 0, f: { boss: 0, lived: 0, kinds: {} }, nick: null }); }
  function hiredDef(name) { var h = json('bohemia.hired.v1'), U = up(name); if (!Array.isArray(h)) return null;
    for (var i = h.length - 1; i >= 0; i--) if (h[i] && up(h[i].name) === U) return h[i]; return null; }
  function seed(str) { var h = 2166136261; str = String(str); for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function pick(list, s) { return list && list.length ? list[seed(s) % list.length] : ''; }
  function fill(t, o) { return String(t || '').replace(/\{(\w+)\}/g, function (m, k) { return o[k] == null ? m : String(o[k]); }); }

  /* ---------- the days he served ---------- */
  function joined(name, main, today) {
    var s = get(), r = s.men[key(name, main)];
    if (r && r.joined != null) return r.joined;
    var d = main ? null : hiredDef(name), j = d && d.day != null ? d.day | 0 : 1;   /* a hire's own day; the founding crew and YOU, day one */
    if (today != null && j > (today | 0)) j = today | 0;
    r = man(s, name, main); r.joined = j; put(s); return j;
  }
  function days(name, main, today) { return Math.max(1, (today | 0) - joined(name, main, today)); }
  function dayWord(n) { n = n | 0; return n === 1 ? 'one day' : n + ' days'; }
  /* (a) Battle Brothers' compensation: a day's worth a day served */
  function payoff(d) { var t = table(); return Math.max(t.payoff_min | 0, Math.round((d | 0) * t.payoff_per_day)); }

  /* ---------- (g) the night ---------- */
  function night(o) {
    o = o || {}; var s = get(), t = table(), men = (o.men || []).filter(function (m) { return m && (m.name || m.main); }), share = o.share == null ? 1 : Math.max(0, Math.min(1, +o.share || 0));
    var food = Math.max(0, +o.food || 0), each = men.length ? food / men.length : 0;
    men.forEach(function (m) { var r = man(s, m.name, !!m.main); if (r.joined == null) { var d = m.main ? null : hiredDef(m.name); r.joined = d && d.day != null ? d.day | 0 : 1; }
      r.wages = Math.round(((r.wages || 0) + (+m.wage || 0) * share) * 10) / 10; r.fed = Math.round(((r.fed || 0) + each * share) * 10) / 10; });
    s.unpaid = o.short ? (s.unpaid | 0) + 1 : 0;
    put(s);
    var dn = t.desert_after_unpaid_nights | 0, wn = t.warn_after_unpaid_nights | 0;
    return { unpaid: s.unpaid, warn: !!o.short && s.unpaid === wn && s.unpaid < dn, desert: !!o.short && dn > 0 && s.unpaid >= dn };
  }
  function leastLoyal(men, moodOf) {
    var best = null, bm = Infinity, bj = -Infinity;
    (men || []).forEach(function (m, i) { if (!m || m.main || !m.name) return;
      var md = typeof moodOf === 'function' ? +moodOf(m.name, false) : 50; if (!isFinite(md)) md = 50;
      var j = joined(m.name, false); if (md < bm || (md === bm && j >= bj)) { best = m; bm = md; bj = j; } });
    return best;
  }
  function deserted(name, day) { var s = get(); s.unpaid = 0; var r = man(s, name, false); r.left = { why: 'deserted', day: day == null ? null : day }; put(s); return true; }
  function unpaid() { return get().unpaid | 0; }

  /* ---------- (c) what he brought in ---------- */
  function fought(day, rows) {
    var s = get(), n = (rows || []).filter(function (r) { return r && (r.name || r.main); }).map(function (r) { return key(r.name, !!r.main); });
    if (!n.length) return false; s.fought.push({ d: day | 0, n: n }); if (s.fought.length > 800) s.fought = s.fought.slice(-800); put(s); return true;
  }
  /* a job's pay on a day he fought, split by every man who fought that day (the ledger's contract pay, engine/bohemia_purse.js) */
  function isJobPay(e) { return e && e.amount > 0 && e.currency === 'electricity' && (/^(contract|soldout):/.test(String(e.ref || '')) || /^(contract:|paid by the other side|the pit)/.test(String(e.reason || ''))); }
  function earned(name, main, purse, until) {
    var s = get(), k = key(name, main), byDay = {}; s.fought.forEach(function (f) { var a = byDay[f.d] || (byDay[f.d] = {}); (f.n || []).forEach(function (x) { a[x] = 1; }); });
    var sum = 0; ((purse && purse.entries) || []).forEach(function (e) { if (!isJobPay(e)) return; var d = e.day | 0; if (until != null && d > (until | 0)) return;
      var a = byDay[d]; if (!a || !a[k]) return; sum += e.amount / Object.keys(a).length; });
    return Math.round(sum);
  }
  function bill(name, main, o) {
    o = o || {}; var s = get(), r = s.men[key(name, main)] || {}, d = main ? null : hiredDef(name);
    var hire = d && +d.paid > 0 ? Math.round(+d.paid) : 0, wages = Math.round(r.wages || 0), fed = Math.round(r.fed || 0);
    var dd = o.days != null ? o.days | 0 : days(name, main, o.today);
    return { hire: hire, wages: wages, fed: fed, cost: hire + wages + fed, earned: earned(name, main, o.purse, o.until), days: dd };
  }

  /* ---------- (b)(d) the dead ---------- */
  function died(row, o) {
    o = o || {}; if (!row || row.main || !row.name) return null; var s = get(), k = key(row.name, false);
    for (var i = 0; i < s.dead.length; i++) if (s.dead[i] && s.dead[i].k === k) return s.dead[i];
    var j = joined(row.name, false, o.day), nk = nick(row.name, false, o.day);
    s = get(); var rec = { k: k, name: up(row.name), nick: nk || null, joined: j, day: o.day == null ? null : o.day | 0,
      days: Math.max(1, (o.day | 0) - j) };
    s.dead.push(rec); put(s); return rec;
  }
  function dead() { return get().dead.slice(); }
  function deadLine(rec, sd) { var L = words().lines; return fill(pick(L.dead, (rec && rec.name) + ':' + (sd == null ? '' : sd)), { first: first(rec && rec.name), days: dayWord(rec && rec.days), n: 1 + seed('owed:' + (rec && rec.name)) % 9 }); }
  /* who says it: the man who served beside him longest, alive */
  function speaker(rows, rec) { var best = null, bj = Infinity;
    (rows || []).forEach(function (r) { if (!r || r.dead || r.main || !r.name || (rec && up(r.name) === rec.name)) return; var j = joined(r.name, false); if (j < bj) { bj = j; best = r; } }); return best; }

  /* ---------- (f) the nickname ---------- */
  function feat(name, main, row, kind) {
    if (!row || row.dead) return null; var s = get(), r = man(s, name, main), f = r.f || (r.f = { boss: 0, lived: 0, kinds: {} });
    if (row.best && row.best.boss && (row.kills | 0) > 0) f.boss = (f.boss | 0) + 1;
    if (row.down && !main) f.lived = (f.lived | 0) + 1;
    if (kind && (row.kills | 0) > 0) { f.kinds = f.kinds || {}; f.kinds[kind] = (f.kinds[kind] | 0) + (row.kills | 0); }
    put(s); return f;
  }
  function featMet(ft, r, d) {
    var t = table(), at = +t[ft.at] || 0, f = r.f || {};
    if (ft.test === 'boss_kills') return (f.boss | 0) >= at ? {} : null;
    if (ft.test === 'lived_at_one') return (f.lived | 0) >= at ? {} : null;
    if (ft.test === 'days') return d >= at ? {} : null;
    if (ft.test === 'kind_kills') { var ks = f.kinds || {}, top = null; Object.keys(ks).forEach(function (k) { if (ks[k] >= at && (!top || ks[k] > ks[top])) top = k; }); return top ? { kind: top } : null; }
    return null;
  }
  function nick(name, main, today) {
    var s = get(), k = key(name, main), r = s.men[k];
    if (r && r.nick && r.nick.word) return r.nick.word;
    if (main) return null;   /* YOU are YOU */
    r = r || man(s, name, main); var d = today == null ? 0 : days(name, main, today); s = get(); r = s.men[k] || r;
    var fs = words().feats || [];
    for (var i = 0; i < fs.length; i++) { var m = featMet(fs[i], r, d); if (!m) continue;
      var w = m.kind && fs[i].by_kind && fs[i].by_kind[m.kind] ? fs[i].by_kind[m.kind] : pick(fs[i].nicks, k + ':' + fs[i].id);
      if (!w) continue; r.nick = { id: fs[i].id, word: w, why: fs[i].why, day: today == null ? null : today | 0 }; s.men[k] = r; put(s); return w; }
    return null;
  }
  function nickWhy(name, main) { var r = get().men[key(name, main)]; return r && r.nick ? r.nick.why || null : null; }
  function named(name, nk) { var n = String(name || '').trim(); if (!nk) return n; var p = n.split(/\s+/); return p.length > 1 ? p[0] + ' "' + nk + '" ' + p.slice(1).join(' ') : n + ' "' + nk + '"'; }

  /* ---------- (c)(d) the card ---------- */
  var CSS = '.bkb-card{position:fixed;z-index:2147483000;min-width:220px;max-width:min(330px,calc(100vw - 32px));max-height:calc(100vh - 32px);overflow:hidden;padding:8px 10px 9px;background:#1c1611;color:#efe3c8;border:1px solid #5a4630;border-radius:6px;box-shadow:0 6px 18px rgba(0,0,0,.6);font:12px/1.35 BohemiaROM,ui-monospace,Menlo,monospace;pointer-events:none}'
    + '.bkb-card>b{display:block;font:14px/1.1 BohemiaCasing,ui-sans-serif,sans-serif;letter-spacing:1.5px;color:#c4553f;margin-bottom:4px}'
    + '.bkb-card .bkb-row{padding:4px 0}.bkb-card .bkb-row+.bkb-row{border-top:1px solid #3a2f24}'
    + '.bkb-card .bkb-n{font:13px/1.2 BohemiaCasing,ui-sans-serif,sans-serif;letter-spacing:1px;color:#e2bd6a}.bkb-card .bkb-d{color:#c4b190;font-size:11px;letter-spacing:.3px}'
    + '.bkb-card.bkb-many .bkb-row{padding:2px 0}.bkb-card.bkb-many .bkb-n{display:inline;font-size:12px;margin-right:6px}.bkb-card.bkb-many .bkb-d{display:inline;font-size:10px}';
  function hideCard(doc) { doc = doc || root.document; var c = doc && doc.getElementById('bkb-card'); if (c) c.remove(); }
  function deadCard(doc, list, at) {
    doc = doc || root.document; hideCard(doc);
    if (!doc.getElementById('bkb-css')) { var st = doc.createElement('style'); st.id = 'bkb-css'; st.textContent = CSS; (doc.head || doc.documentElement).appendChild(st); }
    var el = doc.createElement('div'); el.id = 'bkb-card'; el.className = 'bkb-card' + ((list || []).length > 3 ? ' bkb-many' : ''); el.setAttribute('role', 'status');
    var h = doc.createElement('b'); h.textContent = 'THE DEAD: ' + (list || []).length; el.appendChild(h);
    (list || []).slice(-12).reverse().forEach(function (d) {
      var row = doc.createElement('div'); row.className = 'bkb-row'; row.dataset.dead = d.name;
      var n = doc.createElement('div'); n.className = 'bkb-n'; n.textContent = named(d.name, d.nick) + '  ' + dayWord(d.days).toUpperCase(); row.appendChild(n);
      var b = d.bill || {}, x = doc.createElement('div'); x.className = 'bkb-d';
      x.textContent = 'COST ' + (b.cost | 0) + ' (HIRED ' + (b.hire | 0) + ', PAID ' + (b.wages | 0) + ', FED ' + (b.fed | 0) + ')  BROUGHT IN ' + (b.earned | 0);   /* draft:true */
      row.appendChild(x); el.appendChild(row); });
    doc.body.appendChild(el);
    var Wd = doc.documentElement.clientWidth || 390, Hh = doc.documentElement.clientHeight || 844, r = el.getBoundingClientRect();
    var x0 = Math.max(16, Math.min(Wd - r.width - 16, ((at && at.x) || Wd / 2) - r.width / 2)), y0 = ((at && at.y) || Hh / 2) - r.height - 20;
    if (y0 < 16) y0 = Math.min(Hh - r.height - 16, ((at && at.y) || 0) + 20);
    el.style.left = Math.round(x0) + 'px'; el.style.top = Math.round(Math.max(16, y0)) + 'px';
    var off = function () { doc.removeEventListener('pointerdown', off, true); setTimeout(function () { hideCard(doc); }, 0); };
    setTimeout(function () { doc.addEventListener('pointerdown', off, true); }, 0);
    root.__DEAD_CARD = { at: Date.now(), n: (list || []).length };
    return el;
  }
  function line(k, o) { return fill(words().lines[k], o || {}); }
  function pickLine(k, sd, o) { return fill(pick(words().lines[k], sd), o || {}); }

  root.BohemiaBook = { KEY: KEY, TABLE: TABLE, WORDS: WORDS, table: table, words: words, setTable: setTable, setWords: setWords, key: key, first: first,
    joined: joined, days: days, dayWord: dayWord, payoff: payoff, night: night, leastLoyal: leastLoyal, deserted: deserted, unpaid: unpaid,
    fought: fought, earned: earned, bill: bill, died: died, dead: dead, deadLine: deadLine, speaker: speaker,
    feat: feat, nick: nick, nickWhy: nickWhy, named: named, deadCard: deadCard, hideCard: hideCard, line: line, pickLine: pickLine };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.BohemiaBook;
})(typeof window !== 'undefined' ? window : this);
