/* BOHEMIA TEACH -- THE GAME TELLS YOU HOW, AT THE MOMENT YOU NEED IT (TEACH ONE, VAMILY rule 635, 12/13/26).
   Paolo 12/13, LOCKED: 'How do I grow my inventory space again? You don't make it clear to the player how they can do that. It's
   really sad, bro. So many things that are like this.' The bag grows at camp (THE CART, four steps of twelve) and nothing in play
   ever said so. Record: records/BOHEMIA_TEACH_ONE_EVERY_LIMIT_AND_HOW_IT_GROWS_12_13_26.md (every limit, how it grows, where it
   shows, how Battle Brothers tells you).
   TWO HALVES, ONE FILE (rule 495(b): one thing, one place; every screen calls it):
     (a) THE LIMIT MOMENT: when he hits a limit he can raise, ONE OF HIS MEN says the way out in one short line from his own mouth
         with his face, with the price; once, and again only if he hits it later (he left the limit, and at least again_after_min
         real minutes went by, or the limit itself grew). Never a popup, never a box: the line floats at the top over a thin VHS
         backing and takes no finger (rule 607, the 9/20 law: text comes from a mouth).
     (b) THE SHEET SAYS IT: wherever the limit shows (the bag's 36/36, a full crew, the retinue's places) one small line under it says
         how it grows. No box (rule 607).
   The words live in records/target/bb/teach_limits.json, a modder's file (draft:true, the crew's voice; the player never speaks
   Spanglish, and these lines carry a price, so they are said plain). LIMITS below is that file's copy (gates/every_limit_says_how_
   gate.js holds them equal).
     BohemiaTeach.hit(id, ctx)        the limit is hit: {id, line, who:{name, look, type}} once, else null. ctx fills the line's
                                      {keys} ({more}, {price}, {next}, {cap}, {n}, {where}...); ctx.key is what makes 'later' (the
                                      cap he hit: a grown limit is a new moment); ctx.men may hand the screen's own men
     BohemiaTeach.clear(id)           he is off the limit (the bag has room again): the next hit, later, may speak
     BohemiaTeach.check(id, n, cap, ctx)  n >= cap ? hit : clear
     BohemiaTeach.sheet(id, ctx)      the small line for under the count ('' when the file has none for that state)
     BohemiaTeach.say(doc, said, o)   the moment drawn: his face (BohemiaCrewFaces, his mouth on the beat), his name, the line, at
                                      the top of doc, 6.5 s, pointer-events none; o.into puts it in a screen's own mouth instead
     BohemiaTeach.speaker(id, men)    which of his men says it (never a dead man; YOU only when nobody else stands with him)
     BohemiaTeach.typeOf(man)         his voice type, the fight's own pick (crew_voices.json: off his look, FNV-1a, the types sorted)
     BohemiaTeach.cart()              the bag's next step, read off the camp (BohemiaCamp): {more, price, word, next, max}
     BohemiaTeach.line(id, who, ctx)  the line alone, with no memory (a caller that keeps its own 'once')
     BohemiaTeach.reset()             the memory forgotten (a new game; NEW GAME wipes bohemia.teach.v1 too)
   window.__TEACH_SAID: every moment said, newest last, for the gate. node: require('./bohemia_teach.js') */
(function (root) {
  'use strict';
  var KEY = 'bohemia.teach.v1';
  var LIMITS = /* __TEACH_LIMITS__ */ {"_about":"THE GAME TELLS YOU HOW, AT THE MOMENT YOU NEED IT (TEACH ONE, VAMILY rule 635, Paolo 12/13: 'How do I grow my inventory space again? You don't make it clear to the player how they can do that. It's really sad, bro. So many things that are like this'). Every limit he can raise, in a modder's file: the line ONE OF HIS MEN says the moment he hits it (moment.en, a type's own lines in moment.by, the crew's voice: records/target/bb/crew_voices.json; short, the way out and its price, said once and again only when he hits it later), and the small line under the count wherever the limit shows (sheet; sheet_<state> for a state such as max). {keys} are filled by the screen that hits it: {word} the next thing to buy in lower case, {more} and {moreWord} how much more it holds, {price} its price in batteries, {cap} the limit, {n} the count, {at} the next mark, {where} where it sells. A key the screen does not hand is dropped, never shown. The player never speaks Spanglish; these lines carry a price, so the men say them plain. wire names the screens that say the moment and show the sheet line (gates/every_limit_says_how_gate.js holds every one). engine/bohemia_teach.js carries a copy (node tools/bohemia_teach_bake.js). Record: records/BOHEMIA_TEACH_ONE_EVERY_LIMIT_AND_HOW_IT_GROWS_12_13_26.md. draft:true, every line (ALWAYS MAKE AN ATTEMPT, 8/11).","source":"VAMILY.md rule 635 (Paolo 12/13); rule 607 (small, no box); the 9/20 law (text comes from a mouth with a portrait); Battle Brothers' Ambitions ('the men want a cart', reference/library/grok/wiki/CORE_WIKITEXT.md, the Ambitions page) and its Retinue page (the cart's upgrades at the campfire, the follower slots 'unlocked when you reach a certain Renown level')","draft":true,"value":{"again_after_min":20,"hold_ms":6500,"why":"once; again only when he hits it later: he left the limit (the bag had room again) and at least again_after_min real minutes went by, or the limit itself grew (a new cap is a new moment). hold_ms: how long the line stays on the glass (the camp's own line holds seven seconds, rule 522(e))"},"types":["believer","bruiser","deadpan","dreamer","gambler","hothead","hustler","hype","joker","kid","mother","old_hand","quiet","sergeant","shellshock","snob","truther","worrier"],"limits":{"bag":{"what":"the bag (the stash): Battle Brothers' own start, 99 slots (its origins' own: 90 the Lone Wolf and the Gladiators, 81 the Poachers, 108 the Militia and the Manhunters), the cart he pushes is the stash (a shopping cart, one man on it); 27 more a step of THE CART at camp, three steps as Battle Brothers' Cart, Wagon and Big Wagon (a pickup bed 500 batteries, two on the bar; a trailer 1,000, three; a dead car 2,000, four on the ropes), 180 at the most (CART ONE, VAMILY rule 656; engine/bohemia_camp.js stashSlots is the one number)","moment":{"en":["We're out of room. Make camp and buy {word}: {moreWord} more slots, {price} batteries.","Bag's full. At camp, {word} holds {moreWord} more. {price} batteries.","No room left. Make camp, THE CART: {word}, {moreWord} more, {price} batteries."],"by":{"hustler":["Can't carry a dime more. {word} at camp, {price} batteries, {moreWord} more slots. Pays for itself."],"worrier":["We can't fit another thing. Please, at camp, {word}. {moreWord} more slots for {price}."],"old_hand":["Bag's full, boss. Make camp and buy {word}. {moreWord} more slots, {price} batteries."],"deadpan":["Out of room. {word} at camp. {moreWord} more. {price} batteries."],"hothead":["We're full, goddamn it. Camp, buy {word}, {price} batteries. {moreWord} more slots."],"joker":["I'm not carrying this in my teeth. {word} at camp, {moreWord} more, {price} batteries."],"sergeant":["We're at capacity. Make camp, buy {word}: {moreWord} more slots, {price} batteries."],"kid":["It won't fit! At camp there's {word}, {moreWord} more slots. {price} batteries."]}},"moment_max":{"en":["The car's packed to the roof. Sell something or leave it.","No bigger cart than this. Sell some junk, boss."]},"sheet":"More room: {word} at camp, {more} more for {price} batteries.","sheet_max":"The biggest cart. Sell to make room.","wire":{"moment":["slices/BOHEMIA_SPOILS_SCREEN.html teachBag","slices/BOHEMIA_ROSTER_SCREEN.html teachBag","slices/BOHEMIA_SETTLEMENT_SCREEN.html teachBag"],"sheet":["slices/BOHEMIA_SPOILS_SCREEN.html stashgrow","slices/BOHEMIA_ROSTER_SCREEN.html baggrow","slices/BOHEMIA_SETTLEMENT_SCREEN.html baggrow"]}},"company":{"what":"the company: the origin's cap (origins.json roster_cap 20; 25 watch and debt; 18 promise; 12 pit and wolf), his camp's people counted (rule 468). It never grows (Battle Brothers: fixed by origin); the way out is to let a man or a follower go","moment":{"en":["We're full, {cap} of us. To hire him, let somebody go on the crew screen.","No more room, boss. {cap} is all we can run with. Let a man go first.","That's {cap}. Nobody else fits unless somebody walks. Crew screen."],"by":{"sergeant":["Company's at {cap}. Release a man on the crew screen, then hire."],"worrier":["There's no room for him. {cap} is all of us. Someone has to go first."],"hothead":["We're full up, {cap}. Cut somebody loose first."],"old_hand":["{cap} is the most we feed. Let one go if you want this one."],"hustler":["Full house, {cap}. Trade somebody out, crew screen, then sign him."]}},"sheet":"{left} more can join. Hire at a town hall.","sheet_full":"Full at {cap}, camp people too. Let a man go to hire.","wire":{"moment":["slices/BOHEMIA_SETTLEMENT_SCREEN.html teachCompany"],"sheet":["slices/BOHEMIA_SETTLEMENT_SCREEN.html hallgrow","slices/BOHEMIA_ROSTER_SCREEN.html crewgrow"]}},"retinue":{"what":"the retinue's places: 0 to 5 by the company's FOLLOWERS (engine/bohemia_renown.js slots: 250, 750, 1,400, 2,250, 3,350); followers come from jobs done, fights won, a place destroyed, a kind choice; they fade 3 a day past 250","moment":{"en":["No place by the fire for him. At {at} followers another opens. Win fights, finish jobs.","We can't feed another one yet. Get us to {at} followers: jobs and won fights.","Not yet. At {at} followers there's room by the fire. Jobs get us there."],"by":{"mother":["Not one more mouth yet, mijo. At {at} followers we make room. Finish jobs."],"dreamer":["One day he rides with us. {at} followers. Win fights, finish jobs."],"sergeant":["No billet for him. {at} followers opens one. Jobs and won fights."]}},"moment_max":{"en":["All five places by the fire are taken. Let one go to take him on."]},"sheet":"The next place at {at} followers. Jobs done and fights won bring them.","sheet_max":"All five places are open. Let one go to make room.","wire":{"moment":["slices/BOHEMIA_SETTLEMENT_SCREEN.html teachRetinue"],"sheet":["slices/BOHEMIA_SETTLEMENT_SCREEN.html retinuegrow"]}},"perks":{"what":"a man's perk points: one a level to 11, one more at 12 (rules.json, engine/bohemia_roster.js pointsFor), eleven in all; the main character's main quest +1; Student +1","moment":{"en":["No points left. I get one every level, up to eleven, and one more at twelve.","Nothing to spend yet. My next level brings a point.","I'm out of points, boss. One comes with every level."]},"moment_max":{"en":["That's all my points. Eleven, and I spent them."]},"sheet":"A point every level up to 11, one more at 12.","sheet_max":"Every point earned. Levels now raise his numbers only.","wire":{"moment":["slices/BOHEMIA_ROSTER_SCREEN.html teachPerks"],"sheet":["slices/BOHEMIA_ROSTER_SCREEN.html perkgrow"]}},"meds":{"what":"medicine: no cap; the limit is none: men down on hit points and no MEDS stop the camp's clock (CAMP EIGHT, rule 564). Every town's stall sells meds (records/target/bb/stall_prices.json, a battery a dose; three times that in a town short of medicine)","moment":{"en":["Bag's empty, jefe. Nobody heals without meds. Any town's stall sells them, {price} batteries a dose.","No meds, nobody heals. Every town's stall has them, {price} batteries a dose.","We're out of meds. A town's stall sells them, {price} batteries a dose."]},"sheet":"Any town's stall sells meds, {price} batteries a dose.","wire":{"moment":["slices/BOHEMIA_SETTLEMENT_SCREEN.html teachMeds"],"sheet":["slices/BOHEMIA_SETTLEMENT_SCREEN.html medsgrow"]}},"dog":{"what":"the dog's belt: one dog a man, on his ACCESSORY (records/target/bb/hounds.json one_a_man). More dogs need more men","moment":{"en":["Every man's got a dog already. Hire another man to walk this one."]},"sheet":"One dog a man, on his ACCESSORY.","routed":"DOGS THREE / STORE ONE: the kennel is a shop STORE ONE owns; the line waits for them to call BohemiaTeach.hit('dog')"},"manbag":{"what":"a man's bag slots: two (BAG and SPARE); the Bags and Belts perk adds two (rules.json, perks.json)","moment":{"en":["His bag's full. Bags and Belts, the perk, gives him two more."]},"sheet":"Two bag slots a man. The Bags and Belts perk adds two.","routed":"STORE ONE: the shop's put-it-on-him ('His bag is full') is its screen; the line waits for it to call BohemiaTeach.hit('manbag')"}}} /* __END_TEACH_LIMITS__ */;
  var MEM = null;   /* node, or a phone with no storage: the memory lives here */
  function L() { return LIMITS || { limits: {}, value: {} }; }
  function V() { var v = L().value || {}; return { again_after_min: typeof v.again_after_min === 'number' ? v.again_after_min : 20, hold_ms: v.hold_ms || 6500 }; }
  function store() { try { return root.localStorage || null; } catch (e) { return null; } }
  function read() {
    var s = store(), o = null;
    if (s) { try { o = JSON.parse(s.getItem(KEY) || 'null'); } catch (e) { o = null; } } else o = MEM;
    if (!o || typeof o !== 'object') o = {};
    if (!o.said || typeof o.said !== 'object') o.said = {};
    return o;
  }
  function write(o) { var s = store(); if (s) { try { s.setItem(KEY, JSON.stringify(o)); } catch (e) {} } else MEM = o; return o; }
  function now() { return Date.now(); }
  function seedOf(text) { var h = 2166136261; text = String(text); for (var i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function money(t, o) {
    var M = root.BohemiaMoneyWords;
    if (M && M.fill) return M.fill(t, o);
    return String(t).replace(/\{(\w+)\}/g, function (m, k) { return o && o[k] != null ? String(o[k]) : m; });
  }
  function count(n) { var M = root.BohemiaMoneyWords; return M && M.count ? M.count(n) : String(n); }
  function fill(t, ctx) {
    var o = {}; for (var k in (ctx || {})) if (ctx[k] != null && typeof ctx[k] !== 'object') o[k] = ctx[k];
    if (typeof o.more === 'number') o.moreWord = count(o.more);
    var s = money(t, o);
    s = s.replace(/\s*\{\w+\}/g, '').replace(/\s+([,.!?:])/g, '$1').replace(/:\s*([,.!?])/g, '$1').trim();   /* a key the screen did not hand is dropped, never shown */
    return s.replace(/(^|[.!?]\s+)([a-z])/g, function (m, a, b) { return a + b.toUpperCase(); });   /* a sentence opens with a capital ('a hand cart' first) */
  }
  /* ---- who says it ---- */
  function readJ(k, d) { var s = store(); if (!s) return d; try { var v = JSON.parse(s.getItem(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  function gone() {
    var g = {};
    (readJ('bohemia.fight.after.v1', []) || []).forEach(function (f) { ((f && f.rows) || []).forEach(function (r) { if (r && r.dead && !r.main && r.name) g[r.name] = 1; }); });
    (readJ('bohemia.walked.v1', []) || []).forEach(function (x) { if (x && x.dismissed && x.name) g[x.name] = 1; });
    (readJ('bohemia.taken.v1', []) || []).forEach(function (t) { ((t && t.names) || []).forEach(function (n) { g[n] = 1; }); });
    return g;
  }
  function men(handed) {
    var out = [], seen = {}, g = gone();
    var add = function (m) { if (!m || !m.name || m.main || m.dead || m.down || m.beast || g[m.name] || seen[m.name]) return; if (!m.look || m.look === 'you') return; seen[m.name] = 1; out.push({ name: String(m.name), look: m.look, personality: m.personality || null }); };
    (Array.isArray(handed) ? handed : []).forEach(add);
    if (!out.length) { (readJ('bohemia.company.v1', []) || []).forEach(add); (readJ('bohemia.hired.v1', []) || []).forEach(add); }
    return out;
  }
  function you() {
    var m = readJ('bohemia.main.v1', null), K = root.BohemiaManKit, look = 'you';
    try { if (K && (K.ready() || K.record())) look = 'main'; } catch (e) {}
    return { name: (m && m.name) ? String(m.name) : 'YOU', look: look, you: true };
  }
  function typeOf(m) {
    var T = L().types || [];
    if (!m) return null;
    if (m.personality && T.indexOf(m.personality) >= 0) return m.personality;
    return T.length ? T[seedOf('type:' + (m.look || m.name)) % T.length] : null;
  }
  function speaker(id, handed) {
    var M = men(handed);
    if (!M.length) return you();   /* FIXES 11/10 (row 552): never a man with no name; with nobody else up, he says it himself */
    var n = ((read().said[id] || {}).n | 0);
    var m = M[seedOf('teach:' + id + ':' + n) % M.length];
    return { name: m.name, look: m.look, type: typeOf(m) };
  }
  /* ---- the line ---- */
  function lineFor(id, who, ctx, state) {
    var R = L().limits[id]; if (!R) return '';
    var mo = (state && R['moment_' + state]) || R.moment || {};
    var by = (mo.by && who && who.type && mo.by[who.type]) || null;
    var pool = (by && by.length ? by : mo.en) || [];
    if (!pool.length) return '';
    var n = ((read().said[id] || {}).n | 0);
    return fill(pool[seedOf(id + ':' + (who ? who.name : '') + ':' + n) % pool.length], ctx);
  }
  /* ---- the moment ---- */
  function hit(id, ctx) {
    ctx = ctx || {};
    var R = L().limits[id]; if (!R) return null;
    var o = read(), s = o.said[id], key = ctx.key == null ? '' : String(ctx.key), t = now(), v = V();
    if (s && s.key === key && !(s.off && t - (s.at || 0) >= v.again_after_min * 60000)) { s.on = true; write(o); return null; }   /* said; still at it, or not later enough */
    var state = ctx.state || null, who = ctx.who || speaker(id, ctx.men);   /* ctx.who: the man the limit is his own (his perk points) */
    var line = lineFor(id, who, ctx, state);
    if (!line) return null;
    o.said[id] = { key: key, at: t, n: ((s && s.n) | 0) + 1, off: false, on: true };
    write(o);
    var r = { id: id, line: line, who: who, key: key, state: state, at: t };
    try { (root.__TEACH_SAID = root.__TEACH_SAID || []).push(r); } catch (e) {}
    return r;
  }
  function clear(id) { var o = read(), s = o.said[id]; if (s && !s.off) { s.off = true; s.on = false; write(o); } return !!s; }
  function check(id, n, cap, ctx) { if (typeof n === 'number' && typeof cap === 'number' && n >= cap) return hit(id, ctx); clear(id); return null; }
  function sheet(id, ctx) {
    var R = L().limits[id]; if (!R || !R.sheet) return '';
    ctx = ctx || {};
    var t = (ctx.state && R['sheet_' + ctx.state]) || R.sheet;
    return t ? fill(t, ctx) : '';
  }
  function reset() { var s = store(); if (s) { try { s.removeItem(KEY); } catch (e) {} } MEM = null; try { root.__TEACH_SAID = []; } catch (e) {} }
  /* ---- the bag's next step (the camp keeps the cart) ---- */
  function cart() {
    var C = root.BohemiaCamp; if (!C || !C.cart) return null;
    var c = C.cart(), nx = c.next;
    return nx ? { more: nx.slots | 0, price: nx.price | 0, word: String(nx.word || '').toLowerCase(), next: String(nx.word || ''), max: false, cap: C.stashSlots() }
      : { more: 0, price: 0, word: '', next: '', max: true, cap: C.stashSlots() };
  }
  /* ---- the moment drawn ---- */
  var STYLE = '#teachsay{position:fixed;left:50%;top:max(8px,env(safe-area-inset-top));transform:translate(-50%,-6px);z-index:2147483000;width:min(340px,calc(100vw - 24px));'
    + 'display:flex;align-items:center;gap:8px;padding:5px 9px 5px 5px;box-sizing:border-box;pointer-events:none;opacity:0;transition:opacity .25s,transform .25s;'
    + 'background:repeating-linear-gradient(0deg,rgba(255,255,255,.035) 0 1px,transparent 1px 3px),linear-gradient(90deg,rgba(9,10,12,.38),rgba(9,10,12,.26));'
    + 'border-radius:4px;font:11px/1.3 ui-monospace,Menlo,monospace;color:#e7d8bb;text-shadow:0 1px 0 #000,0 0 3px #000}'
    + '#teachsay.on{opacity:1;transform:translate(-50%,0)}'
    + '#teachsay canvas{width:36px;height:36px;flex:0 0 36px;border-radius:5px;image-rendering:pixelated;background:rgba(0,0,0,.25)}'
    + '#teachsay b{display:block;font-size:9px;letter-spacing:1.5px;color:#d9a85a;text-transform:uppercase}'
    + '#teachsay q{display:block;quotes:none}#teachsay q:before,#teachsay q:after{content:none}'
    + '@media (prefers-reduced-motion:reduce){#teachsay{transition:none}}';
  function faceInto(cv, who, line) {
    var F = root.BohemiaCrewFaces, x = cv.getContext && cv.getContext('2d'); if (!x) return;
    x.imageSmoothingEnabled = false;
    var look = who && who.look ? who.look : 'you';
    if (!F || !F.has || !F.has(look)) look = 'you';
    try { if (F && F.draw) F.draw(x, look, 64, function () { if (look !== 'you') F.draw(x, 'you', 64); }); } catch (e) {}
    try { if (F && F.talk && line) setTimeout(function () { try { F.talk(cv, look, line); } catch (e2) {} }, 300); } catch (e) {}
    cv.dataset.look = look;
  }
  function say(doc, said, o) {
    o = o || {}; doc = doc || root.document; if (!doc || !said || !said.line) return null;
    try {
      var into = o.into || null;
      if (into && into.nodeType === 1) {   /* a screen's own mouth (the loot screen's word): his face, his name, the line, in place */
        into.textContent = ''; into.classList.add('said'); into.dataset.teach = said.id; into.dataset.who = said.who.name;
        var cv0 = doc.createElement('canvas'); cv0.width = 64; cv0.height = 64; cv0.className = o.faceClass || 'face'; into.appendChild(cv0); faceInto(cv0, said.who, said.line);
        var w0 = doc.createElement('span'); w0.className = o.wrapClass || 'sw';
        var b0 = doc.createElement('b'); b0.className = o.nameClass || 'swho'; b0.textContent = said.who.name; w0.appendChild(b0);
        var q0 = doc.createElement('q'); q0.textContent = said.line; w0.appendChild(q0); into.appendChild(w0);
        return into;
      }
      if (!doc.getElementById('teachsay-css')) { var st = doc.createElement('style'); st.id = 'teachsay-css'; st.textContent = STYLE; (doc.head || doc.documentElement).appendChild(st); }
      var old = doc.getElementById('teachsay'); if (old) old.remove();
      var el = doc.createElement('div'); el.id = 'teachsay'; el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite');
      el.dataset.teach = said.id; el.dataset.who = said.who.name;
      var cv = doc.createElement('canvas'); cv.width = 64; cv.height = 64; el.appendChild(cv); faceInto(cv, said.who, said.line);
      var w = doc.createElement('span');
      var b = doc.createElement('b'); b.textContent = said.who.name; w.appendChild(b);
      var q = doc.createElement('q'); q.textContent = said.line; w.appendChild(q); el.appendChild(w);
      (doc.body || doc.documentElement).appendChild(el);
      var raf = root.requestAnimationFrame || function (f) { return setTimeout(f, 16); };
      raf(function () { el.classList.add('on'); });
      var hold = o.hold || V().hold_ms;
      setTimeout(function () { el.classList.remove('on'); setTimeout(function () { try { el.remove(); } catch (e) {} }, 300); }, hold);
      try { var W = root.top || root; if (W.postMessage && W !== root) W.postMessage({ type: 'BOHEMIA_VOICE', speaker: 'face:' + (said.who.look || 'you'), text: said.line }, '*'); } catch (e) {}   /* heard in his own voice, the shell's one voice */
      return el;
    } catch (e) { return null; }
  }
  /* the screens and spots the gate holds wired (every limit in the file names its moment and its sheet line) */
  function wired() { var o = {}, Lm = L().limits; Object.keys(Lm).forEach(function (k) { o[k] = { moment: (Lm[k].wire || {}).moment || [], sheet: (Lm[k].wire || {}).sheet || [] }; }); return o; }
  /* the line alone, no memory: for a caller that keeps its own 'once' (the camp's empty-bag line, CAMP EIGHT) */
  function line(id, who, ctx) { ctx = ctx || {}; return lineFor(id, who || speaker(id, ctx.men), ctx, ctx.state || null); }
  var API = { KEY: KEY, hit: hit, clear: clear, check: check, sheet: sheet, say: say, line: line, speaker: speaker, typeOf: typeOf, cart: cart, reset: reset, wired: wired,
    limits: function () { return Object.keys(L().limits); }, data: function () { return L(); }, _set: function (d) { LIMITS = d; } };
  root.BohemiaTeach = API;
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
