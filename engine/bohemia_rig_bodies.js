/* BOHEMIA RIG BODIES -- the 3D model of every person, for every screen RUN TWO draws a man on
   (RUN TWO [the 3D models on your screens], 10/19/26, rule 121(e), his NO on the faces beside the old bodies: 'BRO
   EVERYTHING IS A 3D MODEL NOW FUCK THE UGLY 8 BIT SHIT... WTF TRYING TO COMBINE THE TWO'). Nothing here is drawn new;
   it reads two sets of renders that already exist:
     THE MAN AND HIS FACE FROM ONE MODEL: PORTRAIT's crew rigs, records/target/portrait/rig/crew/<look>/rig_<turn>.png,
       the whole body of the very model the face in engine/bohemia_crew_faces.js was rendered from (YOU, the twelve cast
       looks, the thirteen gangs), eight turns, his own skin (CHARACTER's one skin, rule 120(d)). The one pose made is
       frame 0 of the model's walk, a man mid-stride; the crew card shows him that way.
     THE VALLEY'S PEOPLE STANDING: CHARACTER's thirteen gangs (his YES, character-the-thirteen-through-the-rig-10-18),
       records/target/character/rig/<gang>/rig_<turn>.png, the standing still in eight turns, their own skins since
       5e83eb13: the same bodies the map's parties wear (RUN packs them into slices/BOHEMIA_RIG_CAST.png for the map),
       so a Red in a town is the Red on the road. Read from CHARACTER's own files, not RUN's sheet: the sheet is held to
       256 colours for the whole valley and a tan face comes out grey at a door's height (measured, cartel, 10/19).
     BohemiaRigBodies.TURNS                       S SE E NE N NW W SW, the order a tap turns a man through
     BohemiaRigBodies.has(look)                   PORTRAIT rendered this look's body, or he is a rolled person
     BohemiaRigBodies.src(look, turn)             its file, or null
     BohemiaRigBodies.image(look, turn, cb)       cb(img) once loaded, cb(null) if it fails
     BohemiaRigBodies.gangOf(look)                'reds' for faction_reds or a rolled Red, 'town' for a person of the place, null
                                                  for a look with no standing body
     BohemiaRigBodies.standing(look, turn)        {im, foot, mid} once his standing still is in (foot: his soles' row,
                                                  read off the render's own pixels; mid: the render's middle column), else
                                                  null and it starts loading
     BohemiaRigBodies.FIG_H                       a bare-headed gang body, foot to crown, in sheet pixels (measured: 108 to 116,
                                                  a hat or a crest adds the rest; 108 is the bare head)
   NO TWO PEOPLE ALIKE (RUN TWO, 10/23, rule 121(i), Paolo 10/19: 'THERE'S SO MANY OF THE SAME HATS AND SHIT ON THE
   CHARACTERS... ALL THE CLAY PEOPLE HAVE LIKE 2 OPTIONS FOR CUSTOMIZATIONS, IT'S INSANE'): a gang was thirteen copies of one
   man. Now the valley's people are the rolled ones (engine/bohemia_people_mix.js, tools/bohemia_run2_no_two_people_alike.py):
   each his own cut, hair colour, face, skin, beard, mark, hat, face piece, top and coat inside his gang's colours, standing
   in his own render (records/target/character/barber/person_<id>/rig_<turn>.png), so standing() takes 'person_<id>' too.
     BohemiaRigBodies.people(gang)                every rolled look of that gang ('town' for the place's own people), [] if none
     BohemiaRigBodies.person(look)                who he is (gang, cut, hat, face piece, beard, mark, top, coat, skin), or null
     BohemiaRigBodies.cast(n, seed, gangs)        n looks, NO TWO ALIKE, dealt from the people of those gangs (all of them when
                                                  none named), the same n for the same seed; a gang look only when the mix is
                                                  not loaded; never one of your company (isCompany)
     BohemiaRigBodies.isCompany(look)             one of your eleven (THE FACE IS HIS OWN FACE, 10/24): dealt to nobody else
     BohemiaRigBodies.canWalk(look) / walk(look)  a rolled walker and his walk sheet {im, meta: w h foot mid cols dirs walk still}
                                                  once in (slices/rig_walk), else null and it starts loading */
(function (root) {
  'use strict';
  var TURNS = ['S', 'SE', 'E', 'NE', 'N', 'NW', 'W', 'SW'];
  var GANGS = ['anarchists', 'blues', 'caravans', 'cartel', 'church', 'colorful', 'homeless',
    'mob', 'network', 'reds', 'remnants', 'trades', 'volunteers'];
  var LOOKS = ['you', 'cast_longcoat', 'cast_barearms', 'cast_pack', 'cast_skirt', 'cast_widebrim', 'cast_cape',
    'cast_apron', 'cast_poncho', 'cast_bedroll', 'cast_shorts', 'cast_satchel', 'cast_shortcoat']
    .concat(GANGS.map(function (g) { return 'faction_' + g; }));
  var BASE = '../records/target/portrait/rig/crew/';   /* the screens live in slices/; Pages publishes records/target */
  var GBASE = '../records/target/character/rig/';
  var FIG_H = 108;
  /* THE MAN IS PARTS (CHARACTER TEN, rule 518): the made man's eight standing turns, composed from his own parts on this page */
  function kitStill(look, turn) { var M = look === 'main' && root.BohemiaManKit; return M && M.ready() ? (M.stills()[TURNS.indexOf(turn) >= 0 ? turn : 'S'] || null) : null; }
  /* CHARACTER ELEVEN 12/6, MEASURED on the demo: the crew screen asked has('main') before his sheets were composed, heard no, and
     drew an empty box for good. He is here the moment he is on the record; his picture is handed over the moment it is made */
  function kitMan(look) { var M = look === 'main' && root.BohemiaManKit; return !!(M && (M.ready() || M.record())); }
  function has(look) { return LOOKS.indexOf(look) >= 0 || !!person(look) || kitMan(look); }
  function src(look, turn) {
    if (look === 'main') return null;   /* the made man is composed, never a file: image() and standing() hand him over */
    if (!has(look)) return null;
    var t = TURNS.indexOf(turn) >= 0 ? turn : 'S';
    if (LOOKS.indexOf(look) < 0) return (root.BOHEMIA_PEOPLE_BASE || PBASE) + look + '/rig_' + t + '.png';   /* a rolled person: his own still */
    return (root.BOHEMIA_RIG_BODIES_BASE || BASE) + look + '/rig_' + t + '.png';
  }
  var cache = {};
  function load(u, cb) {
    var im = cache[u];
    if (!im) { im = cache[u] = new Image(); im.src = u; }
    if (im.complete) { cb(im.naturalWidth ? im : null); return im; }
    im.addEventListener('load', function () { cb(im); });
    im.addEventListener('error', function () { cb(null); });
    return im;
  }
  function image(look, turn, cb) { if (look === 'main') { var k = kitStill(look, turn); if (k || !kitMan(look)) { cb(k); return k; }
      root.BohemiaManKit.whenReady(function () { cb(kitStill(look, turn)); }); return null; } var u = src(look, turn); if (!u) { cb(null); return null; } return load(u, cb); }
  function gangLook(look) { var g = String(look || '').replace(/^faction_/, ''); return /^faction_/.test(look) && GANGS.indexOf(g) >= 0 ? g : null; }
  /* a rolled person names his own gang ('town' for the place's people) */
  function gangOf(look) { var p = person(look); return p ? p.gang : gangLook(look); }
  var PBASE = '../records/target/character/barber/';
  var MIX = null, WHO = {};
  function mix() {
    if (MIX) return MIX;
    var M = root.BOHEMIA_PEOPLE_MIX; if (!M || !M.people) return null;
    M.people.forEach(function (p) { WHO[p.look] = p; });
    return (MIX = M);
  }
  function person(look) { mix(); return WHO[look] || null; }
  function people(gang) { var M = mix(); return M && M.by_gang[gang] ? M.by_gang[gang].slice() : []; }
  /* the same seed deals the same hand; a look is dealt once, so nobody stands beside himself. THE FACE IS HIS OWN FACE
     (RUN TWO, 10/24): your eleven are rolled people (ours.json people_looks.crew, marked company in the mix), so no town,
     crowd or post is ever dealt one of them: he is in your company, not on somebody's street */
  /* and the man he made (RUN THREE [make your main guy], rule 263(b): bohemia.main.v1): his body is dealt to nobody else either */
  var MAINQ = { at: 0, look: null };
  function mainLook() { var t = Date.now(); if (t - MAINQ.at > 1000) { MAINQ.at = t; try { var m = JSON.parse(root.localStorage.getItem('bohemia.main.v1') || 'null'); MAINQ.look = m && m.look || null; } catch (e) { MAINQ.look = null; } } return MAINQ.look; }
  /* __THE_RETINUE__ (RETINUE 11/7): a follower with you (engine/bohemia_camp.js looks(), his row's look) is with you, so he is dealt to
     nobody's street either */
  var RETQ = { at: 0, o: {} };
  function retinueLooks() { var t = Date.now(); if (t - RETQ.at > 1000) { RETQ.at = t; try { var C = root.BohemiaCamp || (root.parent && root.parent !== root && root.parent.BohemiaCamp); RETQ.o = C && C.looks ? C.looks() : {}; } catch (e) { RETQ.o = {}; } } return RETQ.o; }
  function isCompany(look) { var p = person(look); return !!(p && p.company) || (!!look && look === mainLook()) || (!!look && !!retinueLooks()[look]); }
  function cast(n, seed, gangs) {
    var M = mix(), pool = [];
    if (M) (gangs && gangs.length ? gangs : Object.keys(M.by_gang)).forEach(function (g) { pool = pool.concat((M.by_gang[g] || []).filter(function (l) { return !isCompany(l); })); });
    if (!pool.length) pool = GANGS.map(function (g) { return 'faction_' + g; });
    var h = 2166136261, s = String(seed), out = [];
    for (var i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0;
    var r = function () { h = (Math.imul(h ^ (h >>> 15), 2246822507) + 0x6d2b79f5) >>> 0; return (h >>> 8) / 16777216; };
    for (var k = pool.length - 1; k > 0; k--) { var j = Math.floor(r() * (k + 1)), t = pool[k]; pool[k] = pool[j]; pool[j] = t; }
    for (var q = 0; q < n; q++) out.push(pool[q % pool.length]);
    return out;
  }
  var STAND = {};
  function standing(look, turn) {
    if (look === 'main') { var k = kitStill(look, turn); return k ? { im: k, foot: k.foot, mid: k.mid } : null; }
    var P = person(look), g = !P && gangLook(look); if (!g && !P) return null;
    var t = TURNS.indexOf(turn) >= 0 ? turn : 'S';
    var u = P ? (root.BOHEMIA_PEOPLE_BASE || PBASE) + look + '/rig_' + t + '.png' : (root.BOHEMIA_RIG_GANGS_BASE || GBASE) + g + '/rig_' + t + '.png', e = STAND[u];
    if (e) return e.im ? e : null;
    STAND[u] = e = {};
    load(u, function (im) {
      if (!im) return;
      var foot = im.naturalHeight - 1;
      try {   /* the lowest row with paint on it is where his soles meet the ground */
        var c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight;
        var x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0); var d = x.getImageData(0, 0, c.width, c.height).data;   /* PLUMBER 8 (rule 441(c)): a canvas made to be read is made on the CPU, never a read-back from the GPU (53 of a town's 61 opening) */
        for (foot = c.height - 1; foot > 0; foot--) { var any = false; for (var i = 0; i < c.width; i++) if (d[(foot * c.width + i) * 4 + 3] > 24) { any = true; break; } if (any) break; }
        c.width = 0; c.height = 0;   /* PLUMBER 13 12/4 (rule 507): read once, emptied (177 of them alive after ten towns, nothing collected) */
      } catch (er) {}
      e.foot = foot + 1; e.mid = im.naturalWidth / 2; e.im = im;
    });
    return null;
  }
  /* THE SETTLEMENT IS BUSY (RUN TWO, 10/23, rule 131): a walker's own sheet (slices/rig_walk/<look>.png, his still and the six
     keys of his walk in eight turns, his own 256 colours); walk(look) is {im, meta} once in, else null and it starts loading */
  var WBASE = 'rig_walk/', WALK = {}, GEN = 0;
  function canWalk(look) { var p = person(look); return !!(p && !p.stands); }
  function walk(look) {
    if (!canWalk(look)) return null;
    var e = WALK[look];
    if (e) return e.im ? e : null;
    WALK[look] = e = {};
    var b = root.BOHEMIA_RIG_WALK_BASE || WBASE;
    if (typeof fetch === 'undefined') return null;
    var gen = GEN;   /* PLUMBER 13 12/4 (rule 507): his sheet's table that lands after a release asks for no picture (MEASURED on TWO FIGHTS
       AND TEN TOWNS: the first town after two fights, slowed 4x, was left before its walkers' tables were in; their eight sheets, 46 MB,
       were fetched behind the closed town and held on the map) */
    fetch(b + look + '.json').then(function (r) { return r.json(); }).then(function (m) {
      if (gen !== GEN) return;
      walkSheet(b + look + '.png', gen, function (im) { if (im) { e.meta = m; e.im = im; } });
    }).catch(function () {});
    return null;
  }
  /* PLUMBER 16 12/5/26 (VAMILY rule 512(c), ask row 868: the tab is 2 GB on a cheap laptop). MEASURED (EYES 5's cheap laptop, his path,
     Chromium's own memory dump and every <img> over 0.6 million pixels drawn, by page and file): after the town's own picture was drawn
     from a bitmap, the browser's decoded-picture cache still grew by 125 MB over five towns, and what it held was the town's walkers'
     sheets (slices/rig_walk/person_*.png, 1088 to 1830 x 1000 to 1200, 4 to 8.4 MB each, eight to ten a town): a sheet drawn into a
     canvas from an <img> is unpacked into that cache and stays there when the <img> is let go. NOW a walker's sheet comes in as a
     BITMAP from its file's bytes (unpacked off the page's thread), answering like the picture (naturalWidth, complete, src), kept in
     the same cache release() frees, so the town's let go closes it: its pixels go that moment. One that lands after a release is
     closed as it lands. A browser with no bitmaps loads the picture as before. window.__WALKS_AS_IMG: the old way. */
  function walkSheet(u, gen, cb) {
    if (root.__WALKS_AS_IMG || typeof root.createImageBitmap !== 'function' || typeof fetch === 'undefined') { load(u, cb); return; }
    fetch(u).then(function (r) { if (!r.ok) throw new Error('' + r.status); return r.blob(); }).then(function (bl) { return root.createImageBitmap(bl); })
      .then(function (bm) {
        if (gen !== GEN) { try { bm.close(); } catch (x) {} return; }
        try { bm.naturalWidth = bm.width; bm.naturalHeight = bm.height; bm.complete = true; bm.src = bm.currentSrc = new URL(u, document.baseURI).href; } catch (x) {}
        cache[u] = bm; cb(bm); }, function () { if (gen === GEN) load(u, cb); });
  }
  root.BohemiaRigBodies = { TURNS: TURNS, GANGS: GANGS, LOOKS: LOOKS, FIG_H: FIG_H, has: has, src: src, image: image,
    gangOf: gangOf, standing: standing, people: people, person: person, cast: cast, isCompany: isCompany, canWalk: canWalk, walk: walk,
    /* __THE_TOWN_LETS_GO__ (RUN 10/24, rule 141(e)): the settlement screen, put away, lets go of the bodies and walks it drew */
    holds: function () { for (var k in cache) return true; return false; },   /* PLUMBER 15 12/4: anything to let go (the town screen's townHolds) */
    release: function () {
      /* PLUMBER 13 12/4 (rule 507, engine/bohemia_let_go.js): freed, not only forgotten (a phone collects when it likes); the
         screen that calls this draws none of them again, every one is asked anew */
      if (root.BohemiaLetGo) root.BohemiaLetGo.all(cache);   /* the stills, the walks and the 3D bodies all come in through load() */
      cache = {}; STAND = {}; WALK = {}; GEN++; } };
})(typeof window !== 'undefined' ? window : this);
