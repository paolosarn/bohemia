/* THE PIT ON THE MOB'S TOWN SCREEN (ARENA lane, 11/3/26, VAMILY rule 375, ask lines 402 and 403; Paolo 11/3).
   'they host an arena with exotic DNA lab shits'; AMENDED: 'the mob, they're [held together] by fucking duct tape and a thread...
   barely able to.' Battle Brothers' way (bb_all/0620, bb_all/0131): the arena is a building in the town; you tap it and see the
   whole card before you sign: who, how many, the purse; a new card each day.

   THE PICTURE: slices/arena/pit_day.webp and slices/arena/pit_night.webp, rendered in the towns' own camera by tools/bohemia_arena_the_pit.py
   (a hotel pool drained to its tiles, the dead casino's velvet-rope stands taped where they broke, two poles and a string of
   bulbs with three still working, a breaker panel held shut with a belt, a generator, two patched cages, the crowd's chairs, a
   plywood sign painted by hand), laid on the ground its town's plan keeps for it. ARENA THREE 12/6 (VAMILY rule 548(a), Paolo 12/6:
   'the pool arena is like overlapping on top of a car'): MEASURED BEFORE, it was laid at a point written by hand per picture
   (arena_town.json 'pictures') over the Mob's car, its yard and a bench. NOW the pit is a place of the town's plan
   (tools/bohemia_cook8_the_shops_read_12_4_26.py, the scenery under it gone, the town rendered again) and its place is the
   composition's own box, boxes['arena'] in settlement_ground.json (upright, the corner the drawing's phone leaves open); a town
   whose plan has no pit has none. arena_town.json says only which town has it. The town screen asks this file for the tap box,
   the bookie's door and the ground nobody walks on, draws the piece after the picture and lights it under the finger from its
   own pixels. Gate: gates/the_pit_stands_on_its_own_ground_gate.py.

   THE SHEET: the bookie speaks (a line that knows tonight: the card, the dead generator, the night you already fought), the card
   in plain words (every foe in his own fight body, how many, the purse in batteries, the fifth night's prize), the house rules
   (no running, nothing off the dead; ARENA ONE 12/15, rule 660: nothing about accessories, ever). The numbers are engine/bohemia_arena.js's from records/target/bb/arena.json.
   Words are attempts, draft:true. */
(function(){
  'use strict';
  var A = {pit: null, places: null, ims: {}, sheets: {}}, waiting = [];
  function bats(n){ return window.BohemiaMoneyWords.bat(n); }   /* ECONOMY SEVEN 12/4: the purse is said the one way */
  function get(u, f){ try{ fetch(u).then(function(r){ return r.json(); }).then(f).catch(function(){}); }catch(e){} }
  function done(){ if(A.pit && A.places) waiting.splice(0).forEach(function(f){ try{ f(); }catch(e){} }); }
  get('arena/pit.json', function(j){ A.pit = j; done(); });
  get('arena/arena_town.json', function(j){ A.places = j; done(); });
  /* the screen re-lays its doors when the pit's numbers land after its own town did */
  function whenReady(f){ if(A.pit && A.places) f(); else waiting.push(f); }
  function img(u){ var im = A.ims[u]; if(!im){ im = A.ims[u] = new Image(); im.src = u; } return im; }
  function town(){ return A.places ? A.places.town : 'Mob'; }

  /* where the pit stands on this composition, in the picture's pixels: the plan's own box (its ground, the picture's left at the
     footprint's left, its top row at the box's top); null where the plan has no pit */
  function spot(VAR){
    if(!A.pit || !VAR || !VAR.comp || !VAR.comp.boxes || !VAR.comp.boxes.arena) return null;
    var b = VAR.comp.boxes.arena, f = A.pit.footprint, d = A.pit.door, ox = Math.round(b[0] - f[0]), oy = Math.round(b[1]);
    return (A.last = {x: ox, y: oy, w: A.pit.px[0], h: A.pit.px[1], box: [ox + f[0], oy + f[1] - 40, ox + f[2], oy + f[3]],
      block: [ox + f[0], oy + f[1], ox + f[2], oy + f[3] - 6], door: {x: ox + d[0], y: oy + d[1]},
      pool: [ox + A.pit.pool[0], oy + A.pit.pool[1], ox + A.pit.pool[2], oy + A.pit.pool[3]], src: VAR.comp.src});
  }
  function pic(night){ return img('arena/pit_' + (night ? 'night' : 'day') + '.webp'); }
  function draw(cx, view, s, night, VAR, alpha){
    var sp = spot(VAR); if(!sp) return false; var im = pic(night); if(!im.complete || !im.naturalWidth) return false;
    if(alpha != null && alpha < 1){ cx.save(); cx.globalAlpha = alpha; }
    cx.drawImage(im, view.ox + sp.x * s, view.oy + sp.y * s, sp.w * s, sp.h * s);
    if(alpha != null && alpha < 1) cx.restore();
    return true;
  }
  /* the lit one: the pit catches the light from its own pixels, the way every building on the screen does */
  function lit(cx, view, s, a, VAR, night){
    var sp = spot(VAR); if(!sp) return false; var im = pic(night); if(!im.complete || !im.naturalWidth) return false;
    cx.save(); cx.globalCompositeOperation = 'lighter'; cx.globalAlpha = a;
    cx.drawImage(im, view.ox + sp.x * s, view.oy + sp.y * s, sp.w * s, sp.h * s); cx.restore(); return true;
  }

  /* ---------- THE CARD ---------- */
  function E(){ return window.BohemiaArena; }
  function name(id, n){ var N = E() && E().V('names'), r = N && N[id]; return r ? (n === 1 ? r[0] : r[1]) : id.replace(/_/g, ' '); }
  function look(id){ var L = E() && E().V('looks'); return L && L[id]; }
  /* a foe in his own fight body: the stand clip, facing the camera three-quarters (the rig's row 1, column 0) */
  function body(id, px){
    var c = document.createElement('canvas'), dpr = window.devicePixelRatio || 1; c.width = Math.round(px * dpr); c.height = Math.round(px * dpr);
    c.style.width = px + 'px'; c.style.height = px + 'px'; c.className = 'ar-body';
    var lk = look(id); if(!lk) return c;
    var SH = window.BohemiaSheets, cols = lk[1];
    /* the cell is cut to the body inside it (the rig leaves room round a man for his swing), then fit to the box. __THE_SHEET_SHIPS_ONCE__
       (PLUMBER 14 12/4, rule 512): the foe's sheet is read as its atlas (slices/bohemia_sheets.js), the same cell */
    function paint(im){ var x = c.getContext('2d'), cw = Math.floor((im.naturalWidth || im.width) / cols), ch = Math.floor((im.naturalHeight || im.height) / 8);
      var t = document.createElement('canvas'); t.width = cw; t.height = ch; var tx = t.getContext('2d'); if(SH) SH.draw(tx, im, 0, ch, cw, ch, 0, 0, cw, ch); else tx.drawImage(im, 0, ch, cw, ch, 0, 0, cw, ch);
      var d = tx.getImageData(0, 0, cw, ch).data, x0 = cw, y0 = ch, x1 = -1, y1 = -1;
      for(var yy = 0; yy < ch; yy++) for(var xx = 0; xx < cw; xx++) if(d[(yy * cw + xx) * 4 + 3] > 40){ if(xx < x0) x0 = xx; if(xx > x1) x1 = xx; if(yy < y0) y0 = yy; if(yy > y1) y1 = yy; }
      if(x1 < 0) return; var bw = x1 - x0 + 1, bh = y1 - y0 + 1, k = Math.min((c.width * 0.9) / bw, (c.height * 0.9) / bh);
      x.imageSmoothingEnabled = true; x.clearRect(0, 0, c.width, c.height);
      x.drawImage(t, x0, y0, bw, bh, (c.width - bw * k) / 2, c.height * 0.96 - bh * k, bw * k, bh * k); }
    var src = 'fight_rig/' + lk[0] + '.webp';
    if(SH) (A.sheets[src] || (A.sheets[src] = SH.load(src))).then(function(im){ if(im) paint(im); });   /* one load a foe's look, kept as the pictures were */
    else { var im0 = img(src); if(im0.complete && im0.naturalWidth) paint(im0); else im0.addEventListener('load', function(){ paint(im0); }); }
    return c;
  }
  function el(t, cls, txt){ var e = document.createElement(t); if(cls) e.className = cls; if(txt != null) e.textContent = txt; return e; }
  /* THE STANDARD's type (slices/bohemia_ui_standard.css, rule 565(b)): every size is one of the scale's, never a typed px */
  var CSS = '.ar-card{margin-top:var(--u-s2,8px);border:1px solid var(--line);border-left:3px solid #b8281c;border-radius:4px;background:#17110c;padding:8px 10px}'
    + '.ar-h{font-size:var(--u-t1,10px);letter-spacing:var(--u-track,1.5px);color:var(--dim);display:flex;justify-content:space-between;gap:8px}'
    + '.ar-h b{color:#d8c7a6;font-weight:700}'
    + '.ar-foes{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 4px}'
    + '.ar-foe{display:flex;flex-direction:column;align-items:center;width:92px;background:#0e0a07;border:1px solid #2c231a;border-radius:4px;padding:4px 2px 5px}'
    + '.ar-foe .n{font-size:var(--u-t4,20px);font-weight:700;color:var(--ink);line-height:1}'
    + '.ar-foe .w{font-size:var(--u-t1,10px);letter-spacing:.5px;color:var(--dim);text-align:center;margin-top:2px}'
    + '.ar-says{color:var(--ink);font-size:var(--u-t2,13px);margin:6px 0 2px}'
    + '.ar-purse{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-top:8px;border-top:1px dashed #3a2f24;padding-top:7px}'
    + '.ar-purse span{font-size:var(--u-t1,10px);letter-spacing:1px;color:var(--dim)}.ar-purse b{font-size:var(--u-t3,16px);color:var(--gold);white-space:nowrap}'
    + '.ar-prize{margin-top:6px;color:#e0c15e;font-size:var(--u-t1,10px);line-height:var(--u-lh-tag,1.6)}'
    + '.ar-power{margin-top:6px;color:#c4553f;font-size:var(--u-t1,10px);letter-spacing:.3px;line-height:var(--u-lh-tag,1.6)}'
    + '.ar-rules{margin-top:8px;color:var(--dim);font-size:var(--u-t1,10px);line-height:1.45}'
    + '.ar-round{margin-top:6px;color:var(--ink);font-size:var(--u-t2,13px);line-height:1.35}.ar-round b{color:var(--gold);font-weight:400;white-space:nowrap}'
    + '.ar-tag{display:inline-block;font-size:var(--u-t1,10px);letter-spacing:1px;padding:1px 5px;border:1px solid #6b2a20;color:#e9b9a8;border-radius:3px;margin-left:6px}'
    + '#sheet.ar-picking{max-height:100%!important}'   /* the pick never scrolls (a full company of twenty fits); its men are the one picker's (slices/bohemia_man_picker.js, rule 547) */
    /* THE PIT FITS THE GLASS (FIXES FOURTEEN 12/12, VAMILY rule 621; Paolo 12/12: 'I am trying to enter the pit... it's not letting me.
       I can't click anything'). MEASURED on the demo: the town's sheet never scrolls (slices/bohemia_ui_no_scroll.js, rule 402: overflow
       hidden, a scroll put back to the top), and the pit's sheet was taller than its room: on his phone upright in the tournament's week
       (644 and 686 px against 558) PICK YOUR THREE and WALK AWAY stood under the sheet's edge, on a phone's Safari (390 x 664) WALK AWAY
       did every night, and on its side (452 against 316) every button did, on every night. A finger cannot reach a button under a sheet
       that never scrolls, so his taps landed on nothing. NOW the pit takes the same steps every town sheet takes (the layer's ns-d2, ns-d3,
       added only while the sheet does not fit): the foes smaller, the words one line, the house rules on a held finger, the card laid
       beside its foes, and ONE row of choices (the tournament's own join it) that is the last thing on the sheet. */
    + 'html body #sheet.ns-d2 .acts.ar-acts{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:6px}'
    + 'html body #sheet.ns-d2 .acts.ar-acts>.act{flex-direction:column;align-items:flex-start;justify-content:center;gap:2px;min-width:0}'
    + 'html body #sheet.ns-d2 .acts.ar-acts>.act>em{border-left:0!important;padding-left:0!important;margin-left:0!important;white-space:normal}'
    + 'html body #sheet.ns-d2 .ar-card{margin-top:6px;padding:6px 8px}'
    + 'html body #sheet.ns-d2 .ar-foes{gap:6px;margin:4px 0 2px}'
    + 'html body #sheet.ns-d2 .ar-foe{width:64px;padding:2px 2px 3px}'
    + 'html body #sheet.ns-d2 .ar-foe canvas.ar-body{width:52px!important;height:52px!important}'
    + 'html body #sheet.ns-d2 .ar-foe .n{font-size:var(--u-t3,16px)}'
    + 'html body #sheet.ns-d2 .ar-says{margin:4px 0 0}'
    + 'html body #sheet.ns-d2 .ar-purse{margin-top:4px;padding-top:4px}'
    + 'html body #sheet.ns-d2 .ar-rules,html body #sheet.ns-d2 .ar-prize,html body #sheet.ns-d2 .ar-power{margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + 'html body #sheet.ns-d2 .ar-tourney .ar-says,html body #sheet.ns-d2 .ar-round{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}'
    + 'html body #sheet.ns-d3 .ar-rules{display:none}'   /* the house rules on a held finger (the card's data-tip, bohemia_ui_nothing_pops.js) */
    + 'html body #sheet.ns-d3 .ar-card[data-card]{display:grid;grid-template-columns:auto minmax(0,1fr);column-gap:10px;align-items:start}'
    + 'html body #sheet.ns-d3 .ar-card[data-card]>*{grid-column:2}'
    + 'html body #sheet.ns-d3 .ar-card[data-card]>.ar-h{grid-column:1/-1}'
    + 'html body #sheet.ns-d3 .ar-card[data-card]>.ar-foes{grid-column:1;grid-row:2/span 6;margin:4px 0 0}'
    /* the last step: each foe a chip (his body, then how many and what), his words beside; each choice one line, its small print on the card */
    + 'html body #sheet.ns-d3 .ar-foes{flex-direction:column;gap:4px}'
    + 'html body #sheet.ns-d3 .ar-foe{flex-direction:row;align-items:center;gap:6px;width:auto;padding:2px 8px 2px 2px}'
    + 'html body #sheet.ns-d3 .ar-foe canvas.ar-body{width:36px!important;height:36px!important}'
    + 'html body #sheet.ns-d3 .ar-foe .w{text-align:left;margin-top:0;max-width:110px}'
    + 'html body #sheet.ns-d3 .acts.ar-acts>.act{min-height:44px!important}'
    + 'html body #sheet.ns-d3 .acts.ar-acts>.act>em{display:none!important}'
    + 'html body #sheet.ns-d3 .acts.ar-acts>.act>span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}'
    + 'html body #sheet.ns-d3 .ar-tourney .ar-says,html body #sheet.ns-d3 .ar-round{-webkit-line-clamp:1}'
    /* the tournament's box at the last step: its head and ONE line (the round, else what it is); the rest on a held finger (data-tip) */
    + 'html body #sheet.ns-d3 .ar-tourney{margin-top:4px;padding:4px 8px}'
    + 'html body #sheet.ns-d3 .ar-tourney:has(>.ar-round)>.ar-says,html body #sheet.ns-d3 .ar-tourney>.ar-prize,html body #sheet.ns-d3 .ar-tourney>.ar-rules{display:none}'
    + 'html body #sheet.ns-d3 #sbody>.who{margin-bottom:0}';
  function css(){ if(document.getElementById('ar-css')) return; var s = el('style'); s.id = 'ar-css'; s.textContent = CSS; document.head.appendChild(s); }

  /* what the bookie says (draft:true attempts; a man who has kept a pit alive on tape and luck) */
  function says(t, c){
    if(!c) return 'Card is not up yet. Give me a minute, the board runs off the same battery as the lights.';
    if(t.fought) return 'You had your night. Card goes back up tomorrow. Come early, the good seats are the ones that still fold.';
    if(c.power && c.power.out) return 'Generator went dry this morning. The big ones are sick in the cold room, so tonight is half a card. Still pays.';
    if(t.tournament && !t.tournament.entered && !t.tournament.done) return 'Tournament week. Tonight\'s card is still up, and the big one runs ' + t.tournament.left + ' more ' + (t.tournament.left === 1 ? 'day' : 'days') + '. Five of yours if you want in.';
    if(t.tournament && t.tournament.entered && !t.tournament.done) return 'Your five are still in it. Round ' + ((t.tournament.round || 0) + 1) + ' whenever you are ready.';
    if(c.fifth) return 'Fifth night. The bosses sit in the front row tonight, so the card is heavier. Win it and you walk out wearing something nobody else has.';
    return 'There it is. You see what you get, no surprises. Win and you get paid. Lose and you feed them.';
  }
  function cardEl(c){
    css();
    var w = el('div', 'ar-card'); w.dataset.card = c.id;
    var h = el('div', 'ar-h'); h.appendChild(el('span', null, c.tournament ? 'THE TOURNAMENT, ROUND ' + (c.tournament.round + 1) + ' OF ' + c.tournament.rounds : 'TONIGHT IN THE PIT'));
    h.appendChild(el('b', null, c.men + ' OF YOURS')); w.appendChild(h);
    var foes = el('div', 'ar-foes');
    c.lines.forEach(function(L){ var f = el('div', 'ar-foe'); f.dataset.foe = L.id; f.appendChild(body(L.id, 78)); f.appendChild(el('div', 'n', String(L.n))); f.appendChild(el('div', 'w', name(L.id, L.n))); foes.appendChild(f); });
    w.appendChild(foes);
    w.appendChild(el('div', 'ar-says', c.says.charAt(0).toUpperCase() + c.says.slice(1) + '.'));
    if(c.power && c.power.out) w.appendChild(el('div', 'ar-power', 'THE POWER IS OUT AT THE FARM: the big ones are off the card, the rest at half.'));
    if(c.fifth && c.prize){ var pg = E().V('pit_gear') || {}, g = pg[c.prize]; w.appendChild(el('div', 'ar-prize', 'THE FIFTH NIGHT: the bosses watch. Win it and you walk out with ' + (g ? g.name + ' (holds ' + g.durability + ')' : c.prize) + '. Nobody sells one.')); }
    if(c.tournament && c.tournament.round === c.tournament.rounds - 1){ var tg = (E().V('pit_gear') || {})[c.tournament.prize]; w.appendChild(el('div', 'ar-prize', 'THE LAST ROUND: win it and the tournament is yours, and ' + (tg ? tg.name : 'the prize') + ' with it.')); }
    var pr = el('div', 'ar-purse'); pr.appendChild(el('span', null, c.tournament ? 'THIS ROUND PAYS, ONLY IF YOU WIN' : 'THE PURSE, ONLY IF YOU WIN')); pr.appendChild(el('b', null, bats(c.purse))); w.appendChild(pr);
    /* ARENA ONE 12/15 (VAMILY rule 660, ask row 1219; Paolo: 'arena fights no accesories btw. so yeah. dont even mention that anywhere just
       no accesories'): the collar clause is gone; the house rules say only what he can see happen in the pit. The accessory is simply not
       in the fight (engine/bohemia_arena.js bare; slices/BOHEMIA_FIGHT.html __NO_ACCESSORIES_IN_THE_PIT__) and no word says so */
    var rules = 'House rules: nobody runs once the gate shuts. Nothing comes off the dead.';
    w.appendChild(el('div', 'ar-rules', rules)); w.dataset.tip = rules;   /* on a held finger too, for the short glass that folds the line away */
    return w;
  }
  /* a tournament round in one line (the night's card above already shows the foes' bodies; two full cards never fit a phone) */
  function roundLine(c){
    var w = el('div', 'ar-round'); w.dataset.round = c.id;
    w.appendChild(document.createTextNode('ROUND ' + (c.tournament.round + 1) + ' OF ' + c.tournament.rounds + ': ' + c.lines.map(function(L){ return L.n + ' ' + name(L.id, L.n); }).join(', ') + '. Pays '));
    w.appendChild(el('b', null, bats(c.purse))); w.appendChild(document.createTextNode(', only on a win.'));
    return w;
  }

  /* the sheet for the pit: the screen hands its own helpers (speak, act, moneyWord, post, bats, S, openB) */
  function sheet(api, body, acts, line){
    var Ar = E(), S = api.S, day = Math.floor(S.mapDay != null ? S.mapDay : (S.day || 0));
    try{ document.getElementById('sheet').classList.remove('ar-picking'); }catch(e){}
    var t = Ar && Ar.ready() ? Ar.today(S.place.name, day) : null, c = t && t.card;
    body.appendChild(api.speak('arena', line || says(t || {}, c)));
    acts.classList.add('ar-acts');   /* ONE row of choices, the last thing on the sheet (rule 621): the tournament's buttons join it */
    if(!c){ acts.appendChild(api.act('Wait for the card', '', function(){ api.openB('arena'); })); return; }
    body.appendChild(cardEl(c));
    if(t.fought) acts.appendChild(api.act('Come back tomorrow', 'one fight a day', function(){ api.hide(); }, true));
    else acts.appendChild(api.act('Pick your ' + (c.men === 3 ? 'three' : c.men), 'then FIGHT', function(){ pickSheet(api, c); }));
    if(t.tournament) body.appendChild(tourneyBox(api, t, S, day, acts));
    acts.appendChild(api.act('Walk away', 'the card waits till morning', function(){ api.hide(); }));
  }
  /* THE TOURNAMENT (bb_all/0133, 0131: a settlement situation for five days; five men; three rounds with no rest and no change of
     men or gear between them; quit after any round and keep what you won; the further, the tougher; win it all for the prize) */
  function tourneyBox(api, t, S, day, acts){
    var T = E().V('tournament') || {}, tr = t.tournament, box = el('div', 'ar-card ar-tourney'); box.dataset.tourney = tr.id;
    var h = el('div', 'ar-h'); h.appendChild(el('span', null, 'THE STRIP\'S TOURNAMENT')); h.appendChild(el('b', null, tr.left + (tr.left === 1 ? ' DAY LEFT' : ' DAYS LEFT'))); box.appendChild(h);
    var pg = (E().V('pit_gear') || {})[T.prize], tot = (T.purse || []).reduce(function(a, b){ return a + b; }, 0);
    if(tr.done){ box.appendChild(el('div', 'ar-says', tr.won ? 'You won it. The Strip will be talking about it for a while.' : tr.out ? 'You are out of this one. The next one is in a few weeks.' : 'You walked away with what you won. The next one is in a few weeks.')); return box; }
    var c = E().card(S.place.name, day, {tournament: {id: tr.id, round: tr.round || 0}});
    box.dataset.tip = 'Five of yours, three rounds, each one tougher, no rest and no swapping men between them. Quit after any round and keep what you won.' + (tr.entered ? ' The same five: ' + (tr.men || []).join(', ') + '.' : '');   /* the short glass folds its lines away (rule 621): a held finger reads them */
    if(!tr.entered){
      box.appendChild(el('div', 'ar-says', 'Five of yours, three rounds, each one tougher, no rest and no swapping men between them. Quit after any round and keep what you won. Win all three: ' + bats(tot) + ' and ' + (pg ? pg.name : 'the prize') + '.'));
      acts.appendChild(api.act('Enter the tournament', 'pick your five', function(){ pickSheet(api, c); }));
      return box;
    }
    box.appendChild(roundLine(c));
    if(c.tournament.round === c.tournament.rounds - 1){ var lg = (E().V('pit_gear') || {})[c.tournament.prize]; box.appendChild(el('div', 'ar-prize', 'THE LAST ROUND: win it and the tournament is yours, and ' + (lg ? lg.name : 'the prize') + ' with it.')); }
    box.appendChild(el('div', 'ar-rules', 'The same five: ' + (tr.men || []).join(', ') + '. Nobody swaps in a tournament.'));
    acts.appendChild(api.act('Fight round ' + ((tr.round || 0) + 1), bats(c.purse), function(){ startWith(api, c, tr.men || []); }));
    acts.appendChild(api.act('Quit the tournament', 'keep what you won', function(){ E().quit(tr.id); api.openB('arena', 'Smart. Most people who go for round ' + ((tr.round || 0) + 1) + ' get carried out of it.'); }));
    return box;
  }
  function startWith(api, c, men){
    var sh = document.getElementById('sheet');
    var pick = {card: {id: c.id, day: c.day, opp: c.opp, says: c.says, lines: c.lines, band: c.band, count: c.count, purse: c.purse, fifth: c.fifth, prize: c.prize, power: c.power, men: c.men, tournament: c.tournament, beast: c.beast}, men: men.slice()};
    window.__arenaPicked = pick; if(sh) sh.classList.remove('ar-picking'); api.post('arena', {arena: pick}); api.hide();
  }
  function sub(S){ var Ar = E(); if(!Ar || !Ar.ready() || !S || !S.place) return 'the Mob\'s arena';
    var day = Math.floor(S.mapDay != null ? S.mapDay : (S.day || 0)), t = Ar.today(S.place.name, day);
    if(t.fought) return 'back tomorrow'; var c = t.card; if(!c) return 'the Mob\'s arena';
    return c.lines.map(function(L){ return L.n + ' ' + name(L.id, L.n); }).join(', ') + ', ' + bats(c.purse); }


  /* ---------- THE PICK (Paolo 11/3: 'I want it to be easier to choose the three people that go into the arena') ----------
     ONE WAY TO PICK YOUR MEN (UI ELEVEN 12/6, VAMILY rule 547, Paolo 12/6 with his screenshot of this screen: 'This is so fucking
     ugly too... why does it look like it's not meshing with the other UI we already have for picking characters'; the research and
     the cooked design: records/BOHEMIA_UI_ELEVEN_ONE_WAY_TO_PICK_YOUR_MEN_12_6_26.md). MEASURED: this screen drew its own cards
     (170 px each, a 104 px face a helmet filled, a red X and its 'does not count' words on every man, 'pick 3' and 'Back' in lower
     case); three men filled the phone and five scrolled. NOW the men are the crew screen's own cells through the one picker
     (slices/bohemia_man_picker.js): IN, the three places (five in a tournament) with the best already standing in them, left to
     right the order they walk in; OUT, everybody else; a tap moves a man. AMENDED 12/15 (ARENA ONE, VAMILY rule 660, ask row 1219;
     Paolo: 'arena fights no accesories btw. so yeah. dont even mention that anywhere just no accesories'): the one-line house rule
     about dogs and accessories is GONE; nothing on this screen says it. The fight is still handed the men without any accessory
     (the shell's door, engine/bohemia_arena.js bare), and every accessory is on its man again when the fight ends. Every man of the
     company is offered: the crew screen's hand-over, the bench, the hires since, never a man who walked or died. */
  function J(k, d){ try{ var v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? d : v; }catch(e){ return d; } }
  function crewList(){
    var co = J('bohemia.company.v1', null), line = J('bohemia.company.line.v1', null), hired = J('bohemia.hired.v1', []) || [];
    if(!Array.isArray(co) || !co.length){ try{ var tp = window.top && window.top.BOH_START && window.top.BOH_START.picks(); if(tp && tp.company) co = tp.company; }catch(e){} }
    var walked = (J('bohemia.walked.v1', []) || []).filter(function(x){ return x && x.dismissed; }).map(function(x){ return x.name; });
    (J('bohemia.taken.v1', []) || []).forEach(function(t){ ((t && t.names) || []).forEach(function(n){ walked.push(n); }); });
    var dead = function(n){ try{ return !!(window.BohemiaCondition && BohemiaCondition.isDead && BohemiaCondition.isDead(n)); }catch(e){ return false; } };
    var out = [], have = {}, sc = null, mm = J('bohemia.main.v1', null);
    try{ sc = window.BohemiaRoster && BohemiaRoster.startingCrew && BohemiaRoster.startingCrew(); }catch(e){ sc = null; }   /* an origin's men carry no look: the crew screen's own (lookFor) */
    (co || []).forEach(function(m, i){ if(!m) return; var n = m.name || (i === 0 ? 'YOU' : 'MAN ' + (i + 1)); if(walked.indexOf(n) >= 0 || dead(n) || have[n]) return; have[n] = 1;
      var lk = m.look || (i === 0 ? ((mm && mm.look) || 'you') : (sc && sc[i] && sc[i].look) || null);
      out.push({name: n, level: m.level || 1, look: lk, gear: m.gear || {}, you: i === 0}); });
    if(line && Array.isArray(line.bench)) line.bench.forEach(function(b){ var m = b && b.man; if(!m || !m.name || have[m.name] || walked.indexOf(m.name) >= 0 || dead(m.name)) return; have[m.name] = 1; out.push({name: m.name, level: m.level || 1, look: m.look, gear: m.gear || {}}); });
    hired.forEach(function(h){ if(!h || !h.name || have[h.name] || walked.indexOf(h.name) >= 0 || dead(h.name)) return; have[h.name] = 1; out.push({name: h.name, level: h.level || 1, look: h.look, gear: h.gear || {}}); });
    return out;
  }
  function hurt(n){ try{ var c = window.BohemiaCondition && BohemiaCondition.condFor && BohemiaCondition.condFor(n); return !!(c && (c.hpCut > 0.25 || (c.injury && c.injury.days > 0))); }catch(e){ return false; } }
  function hurtDays(n){ try{ var c = window.BohemiaCondition && BohemiaCondition.condFor && BohemiaCondition.condFor(n); return c && c.injury && c.injury.days > 0 ? Math.ceil(c.injury.days) : 0; }catch(e){ return 0; } }
  function pickSheet(api, c){
    css();
    var S = api.S, sh = document.getElementById('sheet'), body = document.getElementById('sbody'); body.textContent = '';
    if(sh) sh.classList.add('ar-picking');
    var men = crewList(), N = c.men;
    if(!A.rosterTried && men.some(function(m){ return !m.look; }) && window.BohemiaRoster && BohemiaRoster.load){ A.rosterTried = true;   /* the crew screen's looks, then the faces again */
      try{ BohemiaRoster.load(null, {people: false}).then(function(){ if(document.getElementById('ar-pick')) pickSheet(api, c); }).catch(function(){}); }catch(e){} }
    var best = men.slice().map(function(m, i){ return {m: m, i: i}; })
      .sort(function(a, b){ return (hurt(a.m.name) - hurt(b.m.name)) || (b.m.level - a.m.level) || (a.i - b.i); }).slice(0, N).map(function(x){ return x.m.name; });
    var P = window.BohemiaManPicker; if(!P) return;
    var foes = c.lines.map(function(L){ return L.n + ' ' + name(L.id, L.n); }).join(', ');
    var pk = P.draw(body, {
      id: 'ar-pick', title: 'WHO GOES IN',   /* ARENA ONE 12/15 (VAMILY rule 660): no rule line; nothing on this screen says the pit takes no accessories */
      say: ((c.tournament ? 'The tournament, round ' + (c.tournament.round + 1) + ' of ' + c.tournament.rounds + '. ' : '') + foes + '. The purse: ' + bats(c.purse) + ', only on a win.').toUpperCase(),
      men: men.map(function(m){ return {name: m.name, look: m.look, level: m.level, you: m.you, days: hurtDays(m.name)}; }),
      places: N, picked: best, rows: ['IN', 'OUT'], none: 'NOBODY IN THE COMPANY CAN FIGHT. HIRE AT THE POST FIRST.',
      about: function(m){ var rk = E() && E().rankOf(m.name); return 'LEVEL ' + (m.level || 1) + (rk ? ', ' + String(rk.name).toUpperCase() : '') + (hurt(m.name) ? ', HURT' : ''); },
      act: api.act,
      back: {label: 'BACK', fn: function(){ if(sh) sh.classList.remove('ar-picking'); api.openB('arena'); }},
      go: {label: function(n){ return 'FIGHT WITH ' + n; }, empty: 'PICK SOMEBODY', fn: function(chosen){ start(chosen); }}
    });
    pk.el.dataset.card = c.id; if(c.tournament) pk.el.dataset.tournament = c.tournament.id;
    api.show && api.show();
    function start(chosen){
      if(!chosen.length) return;
      var pick = {card: {id: c.id, day: c.day, opp: c.opp, says: c.says, lines: c.lines, band: c.band, count: c.count, purse: c.purse, fifth: c.fifth, prize: c.prize, power: c.power, men: c.men, tournament: c.tournament, beast: c.beast}, men: chosen.slice()};
      window.__arenaPicked = pick;
      if(sh) sh.classList.remove('ar-picking');
      api.post('arena', {arena: pick});
      api.hide();
    }
  }

  /* ---------- THE WAY BACK: the bookie says how it went (the map sends BOHEMIA_ARENA_RESULT when the town opens again) ---------- */
  var BOUND = null, PEND = null;
  function bind(o){ BOUND = o; }
  function told(r){
    if(!r) return null;
    var who = (r.men || []).map(function(m){ return m.name; }), dead = (r.men || []).filter(function(m){ return m.dead; }).map(function(m){ return m.name; });
    var up = (r.ranks || []).map(function(g){ var you = String(g.name).toUpperCase() === 'YOU'; return (you ? 'You are ' : g.name + ' is ') + (/^[AEIOU]/.test(g.rank_name) ? 'an ' : 'a ') + g.rank_name.toLowerCase() + ' now'; });
    var pg = E() && E().V('pit_gear'), g = r.prize && pg && pg[r.prize];
    if(r.tournament){ var T2 = E() && E().V('tournament') || {}, rn = (r.tournament.round || 0) + 1, pg2 = r.prize && E().V('pit_gear') && E().V('pit_gear')[r.prize];
      if(r.won && rn >= (T2.rounds || 3)) return 'You took the whole tournament. ' + r.paid + ' more batteries' + (pg2 ? ', and ' + pg2.name + ' is in your stash' : '') + '. The Strip will talk about this one.' + (up.length ? ' ' + up.join('. ') + '.' : '');
      if(r.won) return 'Round ' + rn + ' is yours. ' + bats(r.paid) + '. Round ' + (rn + 1) + ' whenever you are ready, the same five, nobody swaps. Or quit and keep it.';
      return 'Out in round ' + rn + '. You keep what you won before it.' + (dead.length ? ' ' + dead.join(' and ') + ' did not get up.' : ''); }
    if(r.won) return 'You won. ' + bats(r.paid) + ', like I said, counted out of the cash box.' + (up.length ? ' ' + up.join('. ') + '.' : '') + (g ? ' And ' + g.name + ' is in your stash. Nobody sells those.' : '') + (dead.length ? ' We buried ' + dead.join(' and ') + ' behind the cages.' : '');
    return 'They lost. Crowd got its money\'s worth. No purse when you lose, that is the deal.' + (dead.length ? ' ' + dead.join(' and ') + ' did not get up. We put them behind the cages.' : ' Your men got carried out breathing.');
  }
  function tryTell(){
    if(!PEND || !BOUND) return;
    var S = typeof BOUND.S === 'function' ? BOUND.S() : BOUND.S; if(!S || !S.place || S.place.name !== town() || !BOUND.ready()) { if(PEND.tries++ < 60) setTimeout(tryTell, 250); return; }
    var line = told(PEND.r); PEND = null; try{ BOUND.openB('arena', line); }catch(e){}
  }
  window.addEventListener('message', function(ev){ var d = ev && ev.data; if(!d || d.type !== 'BOHEMIA_ARENA_RESULT') return; PEND = {r: d.result, tries: 0}; try{ if(E()) E().reload(); }catch(e){} setTimeout(tryTell, 300); });

  window.BohemiaArenaTown = {lastSpot: function(){ return A.last || null; }, bind: bind, told: told, pick: pickSheet, crew: crewList, whenReady: whenReady, spot: spot, draw: draw, lit: lit, sheet: sheet, sub: sub, card: cardEl, ready: function(){ return !!(A.pit && A.places); }, town: town};
})();
