/* BOHEMIA -- THE SETTLEMENT HEARD, LIVE (SOUNDS, 10/18, row [the settlement's sounds] round four).
   PAOLO 10/17, the thirteenth votes, UP on sounds-the-settlement-heard-whole-10-17: "Nice yeah... I just
   heard too many bird noises and insect noises... an economic apocalypse Las Vegas... doesn't sound like
   rainforest... but yeah, I like it." His UP plus his note is the ruling (NOTES ARE RULINGS, 7/19): the
   recordings go into the real screen, with the desert bed the note asked for (row [a desert, not a
   rainforest], 7e9e31b: 418.5 animal calls a minute down to 7.5, the crickets 6.9 dB down).

   WHAT IT DOES, loaded by slices/BOHEMIA_SETTLEMENT_SCREEN.html (one script tag, one line in its sfx()):
   - every building answers the tap that opens it with its own recording (the judge page's TAPS, unchanged);
   - the clinic's door, the stall's and the guns' buy and the bar's round come through the screen's own
     sfx() events and play the recording INSTEAD of the bank sound (handles() says which), never both;
   - the bar's murmur sits under the bar's sheet while it is open;
   - the desert bed (day or night by the screen's own view) sits under the whole screen, a far thing every
     20 to 50 s, never two at once; it starts on the first tap (a phone will not play before one) and fades
     out the moment the frame is hidden (the map's LEAVE hides it, it is never unloaded) or LEAVE is pressed;
   - at night every building sound is at the screen's own NIGHT_TRIM (0.5), passed in by the caller;
   - the player's sound volume from SETTINGS (localStorage bohemia_sfxvol, the alpha's one knob) scales it all.
   - 10/20 (SOUNDS, rule 122: 'the background ambience... has to go way down; anything volume wise, I should be
     seeing a slider for it in the settings'): this screen has its own audio, so the settings card never reached it.
     Now the bed, the murmur and the far things go through AMBIENCE (bohemia_mix.amb, far down by default, the
     card's AMBIENCE slider) and the building sounds through EFFECTS (bohemia_sfxvol, as before), both under ALL and
     MUTE (BOH_SETTINGS), and a move of any slider in the card is heard here at once (the storage event).
   The recordings are the 10/17 files in slices/vote/settlement_heard/ (CC0 Freesound clips through ESC-50,
   tools/bohemia_from_a_recording.py, every author and licence in manifest.json), referenced where they are,
   never copied (pages size). Gate: gates/settlement_heard_gate.js. */
(function(){
  'use strict';
  var DIR = 'vote/settlement_heard/';
  /* __TAPS_AT_ONE_LEVEL__ (SOUND SWEEP ONE 12/13, ask row 1138): each recording's own correction to one level, measured off the file
     (tools/bohemia_sound_sweep_one_trims.py): the building decides how loud the town answers, never which file it happened to be */
  /* __TAPS_AT_ONE_LEVEL__ (tools/bohemia_sound_sweep_one_trims.py writes this line) */ var TRIM_DB = {"hall_who_wants_work":-7.9,"board_nail":1.1,"stall_can":-1.1,"barber_clippers":-0.1,"yard_drill":-1.6,"arms_counter":-1.4,"smith_saw":-5.6,"armourer_rivets":2.3,"lot_scavenge":-7.5,"build_hammer_and_saw":-0.2,"clinic_door_open":-8.5,"clinic_door_shut":0.8,"stall_buy":-0.2,"bar_round":-6.1}; /* /__TAPS_AT_ONE_LEVEL__ */
  function trimOf(id){ var d = TRIM_DB[id]; return d ? Math.pow(10, d / 20) : 1; }
  var BED_LEVEL = 0.7;          /* -3 dB under the judge page's level: the song plays over it in the game (his sixth votes: quieter) */
  var TAPS = { hall:'hall_who_wants_work', board:'board_nail', stall:'stall_can', barber:'barber_clippers', train:'yard_drill',
               arms:'arms_counter', smith:'smith_saw', armourer:'armourer_rivets', lot:'lot_scavenge', build:'build_hammer_and_saw' };
  var FAR = { day:['far_horn','far_helicopter','far_crow','far_rooster'], night:['far_siren','far_helicopter'] };
  var AC = null, MASTER = null, AMBG = null, OUT = null, HUSH = null, BUF = {}, LOAD = {}, unlocked = false, isNight = false, shown = true;
  var log = (window.__heardLog = []);

  function vol(){ try{ var v = parseFloat(localStorage.getItem('bohemia_sfxvol')); if(v >= 0 && v <= 1) return v; }catch(e){} return 1; }
  /* the shell's own taper (p^2.5) and defaults: AMBIENCE 0.4, ALL four steps of five, not muted */
  function taper(p){ p = Math.max(0, Math.min(1, +p || 0)); return p <= 0 ? 0 : Math.pow(p, 2.5); }
  function ambVol(){ try{ var m = JSON.parse(localStorage.getItem('bohemia_mix') || 'null'); if(m && typeof m.amb === 'number') return taper(m.amb); }catch(e){} return taper(0.4); }
  function allVol(){ try{ var d = JSON.parse(localStorage.getItem('BOH_SETTINGS') || 'null'); if(d){ if(d.muted) return 0; if(typeof d.vol === 'number') return Math.max(0, Math.min(5, d.vol)) / 5; } }catch(e){} return 0.8; }
  function levels(){
    if(!AC) return;
    var t = AC.currentTime;
    [[MASTER, vol()], [AMBG, ambVol()], [OUT, allVol()]].forEach(function(p){
      try{ p[0].gain.cancelScheduledValues(t); p[0].gain.setValueAtTime(p[0].gain.value, t); p[0].gain.linearRampToValueAtTime(p[1], t + 0.05); }catch(e){ p[0].gain.value = p[1]; }
    });
  }
  window.addEventListener('storage', function(e){ if(!e || /^(bohemia_mix|bohemia_sfxvol|BOH_SETTINGS)$/.test(e.key || '')) levels(); });
  function ac(){
    if(!AC){
      var C = window.AudioContext || window.webkitAudioContext; if(!C) return null;
      AC = new C(); OUT = AC.createGain(); OUT.gain.value = allVol();
      HUSH = AC.createGain(); HUSH.gain.value = shown ? 1 : 0; HUSH_TO = shown ? 1 : 0; OUT.connect(HUSH); HUSH.connect(AC.destination);   /* 10/25: zero the moment the frame hides */
      MASTER = AC.createGain(); MASTER.gain.value = vol(); MASTER.connect(OUT);
      AMBG = AC.createGain(); AMBG.gain.value = ambVol(); AMBG.connect(OUT);
    }
    if(AC.state === 'suspended') try{ AC.resume(); }catch(e){}
    return AC;
  }
  function load(id){
    if(BUF[id]) return Promise.resolve(BUF[id]);
    if(LOAD[id]) return LOAD[id];
    return (LOAD[id] = fetch((id.indexOf('/') >= 0 ? '' : DIR) + id + '.mp3').then(   /* an id with a folder is its own path (his place's, 11/28) */function(r){ if(!r.ok) throw new Error(id + ' ' + r.status); return r.arrayBuffer(); })
      .then(function(ab){ return new Promise(function(res, rej){ ac().decodeAudioData(ab, res, rej); }); })
      .then(function(b){ BUF[id] = b; return b; })
      .catch(function(e){ delete LOAD[id]; log.push({id:id, err:String(e)}); throw e; }));
  }
  function play(id, mul, amb, when){
    if(!ac()) return Promise.resolve(null);
    var m = (mul == null ? 1 : mul) * trimOf(id), e = {id:id, mul:m, t:AC.currentTime, bus:amb ? 'amb' : 'fx'};
    log.push(e);
    return load(id).then(function(b){
      var s = AC.createBufferSource(); s.buffer = b;
      var g = AC.createGain(); g.gain.value = m; s.connect(g); g.connect(amb ? AMBG : MASTER);
      var at = typeof when === 'function' ? when() : when; e.at = at != null && at > AC.currentTime ? at : null; e.dur = b.duration; s.start(e.at || 0); s.heardAt = e.at || AC.currentTime;   /* on the beat when asked (11/28) */
      return s;
    }).catch(function(){ return null; });
  }
  /* THE ONE BEAT (rule 221(b)): the context time of the shell's next beat (n = 1) or the next bar's first beat (n = 4), heard
     where BOHEMIA_BEAT says it is heard; null when the shell's clock is not reachable (then a sound simply starts) */
  function beatAt(n){
    try{ var W = window.top, B = (W && W.BOHEMIA_BEAT) || window.BOHEMIA_BEAT; if(!B || !B.now || !AC) return null;
      var s = B.now(); if(!s || !(s.beatMs > 0) || !(s.msToBeat >= 0)) return null;
      var ms = s.msToBeat + (n === 4 ? ((3 - (s.beatInBar | 0)) * s.beatMs) : 0), lat = (AC.outputLatency || 0) + (AC.baseLatency || 0);
      return AC.currentTime + Math.max(0.03, ms / 1000 - lat); }catch(e){ return null; }
  }

  /* THE LOOP: two copies of a loop-ready file overlapped by one second, equal-power, so the codec's padding never clicks */
  function Loop(){ this.id = null; this.timer = null; this.g = null; }
  Loop.prototype.start = function(id, level, onBar){
    var self = this; if(this.id === id) return; this.stop(); this.id = id;
    if(!ac()) return;
    load(id).then(function(b){
      if(self.id !== id) return;
      var t0 = (onBar && beatAt(4)) || (AC.currentTime + 0.05);   /* a bed that ticks on the beat starts on the shell's bar (11/28) */
      self.g = AC.createGain(); self.g.gain.setValueAtTime(0, AC.currentTime);
      self.g.gain.linearRampToValueAtTime(level, t0 + 1.2); self.g.connect(AMBG);   /* the bed and the murmur are AMBIENCE (10/20) */
      var XF = 1.0, step = b.duration - XF;
      (function one(at){
        if(self.id !== id) return;
        var s = AC.createBufferSource(); s.buffer = b; var g = AC.createGain(); s.connect(g); g.connect(self.g);
        g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(1, at + XF);
        g.gain.setValueAtTime(1, at + b.duration - XF); g.gain.linearRampToValueAtTime(0, at + b.duration);
        s.start(at);
        self.timer = setTimeout(function(){ one(at + step); }, Math.max(100, (at + step - AC.currentTime - 0.5) * 1000));
      })(t0);
    }).catch(function(){});
  };
  Loop.prototype.stop = function(){
    this.id = null; if(this.timer) clearTimeout(this.timer); this.timer = null;
    var g = this.g; this.g = null;
    if(g && AC){ try{ g.gain.cancelScheduledValues(AC.currentTime); g.gain.setValueAtTime(g.gain.value, AC.currentTime); g.gain.linearRampToValueAtTime(0, AC.currentTime + 0.6); }catch(e){}
      setTimeout(function(){ try{ g.disconnect(); }catch(e){} }, 900); }
  };

  var BED = new Loop(), MURMUR = new Loop(), farTimer = null, openK = null;
  function farNext(){
    if(farTimer) clearTimeout(farTimer);
    farTimer = setTimeout(function(){
      if(!BED.id) return;
      var pool = HOME.on ? (isNight ? HOME_FAR.night : HOME_FAR.day).map(function(f){ return HOME_DIR + f; }) : (isNight ? FAR.night : FAR.day);   /* at his place the same far things, through the camera's mic */
      play(pool[Math.floor(Math.random() * pool.length)], 1, true);   /* a far thing is AMBIENCE (10/20) */
      farNext();
    }, 20000 + Math.random() * 30000);
  }
  function bedNow(){
    if(!unlocked || !shown){ BED.stop(); MURMUR.stop(); if(farTimer) clearTimeout(farTimer); farTimer = null; homeQuiet(); return; }
    if(HOME.on) BED.start(HOME_DIR + (isNight ? 'cam_night' : 'cam_day'), BED_LEVEL, true);   /* his place: the camera's own bed, on the bar (its ballast ticks on the beat) */
    else BED.start(isNight ? 'bed_night' : 'bed_day', BED_LEVEL);
    if(!farTimer) farNext();
    if(HOME.on && !HOME.timer) homeNext(1500);
  }

  /* HIS PLACE, THROUGH ITS ONE CAMERA (SOUNDS THREE 11/28, VAMILY rule 496, ask row 720; tools/bohemia_his_place_heard.py).
     MEASURED BEFORE: under the one camera his place played the town's desert bed, the same as every settlement, and nothing he
     built made a sound; the 11/3 camera page's hum (crashbox/feed_b.mp3) was asked for and never wired. NOW, while the screen's
     footage is on (it tells us: home(window.__HOME_FEED) from homeFeedSync, the one place that knows): the camera's own bed
     (feed b's night made long: the lamp's ballast twice a bar on the beat; by day the wind), and every thing standing on a plot
     answers now and then, one at a time, on the beat, louder the nearer its plot is to the lens in the camera's real metres
     (his place's own manifest: the lots' boxes and the camera's mount), every file heard through the camera's tiny mic. A
     plot still going up is a saw and a hammer. At night the people's work stops (no watering, no drill, no hammer) and the
     place's own things go on (the drip, the ticking frames, the wind on the tin, the grinder). The one he taps answers up close. */
  var HOME_DIR = 'vote/his_place_heard/', HOME_MANIFEST = '../records/target/home_settlement/manifest.json';
  var HOME_FAR = { day:['cam_far_horn','cam_far_helicopter','cam_far_crow'], night:['cam_far_siren','cam_far_helicopter'] };
  var HOME_IDS = ['kennel','memorial','garden','field','seedstore','vat','coldroom','tank','solar','roof','wall','shed','pump','stall','yard','forge','lookout','grinder','cook','open','purify'];   /* kennel, memorial: YOUR PLACE ONE 12/13 (rule 645(f)): HOME BASE THIRTEEN's two answer too */   /* field: THE SOIL's rows (BOSSES 11/29), heard 12/1; seedstore: THE SEED's store (BOSSES TWO 12/4); vat: THE VAT's tank (BOSSES THREE 12/5), heard day and night (a machine, not people's work) */
  var HOME_BY_DAY = { garden:1, field:1, seedstore:1, pump:1, stall:1, yard:1, forge:1, building:1 };   /* people's work: not at night */
  var HOME_GAP = [2.0, 7.0];   /* seconds of quiet after one thing ends, before the next (never two at once) */
  var HOME = { on:false, sig:'', lots:{}, keys:{}, cam:null, geo:null, timer:null, last:null, tapped:null, played:[], busy:0 };
  function homeGeo(){
    if(HOME.geo) return Promise.resolve(HOME.geo);
    if(HOME.geoP) return HOME.geoP;
    return (HOME.geoP = fetch(HOME_MANIFEST).then(function(r){ if(!r.ok) throw new Error(r.status); return r.json(); }).then(function(m){ HOME.geo = { lots:m.lots || [], cams:m.cams || {} }; return HOME.geo; })
      .catch(function(){ HOME.geoP = null; return null; }));
  }
  /* the camera's real distance to each lot's middle; 0 dB at the nearest lot, the inverse-square law for the rest */
  function homeDb(n){
    var G = HOME.geo, C = G && G.cams[String(HOME.cam || 1)]; if(!G || !C || !C.loc) return 0;
    var d = function(L){ var b = L.box_m || [0, 0, 0, 0], x = (b[0] + b[2]) / 2 - C.loc[0], y = (b[1] + b[3]) / 2 - C.loc[1], z = (L.z || 0) + 1.0 - C.loc[2]; return Math.sqrt(x * x + y * y + z * z); };
    var near = Infinity, mine = null; G.lots.forEach(function(L){ var v = d(L); if(v < near) near = v; if(+L.n === +n) mine = v; });
    return mine ? Math.round(2000 * Math.log10(near / mine)) / 100 : 0;
  }
  function homeIdOf(t){ if(!t || !t.id) return null; if(t.done === false) return 'building'; return HOME_IDS.indexOf(String(t.id)) >= 0 ? String(t.id) : null; }
  function home(F){
    var on = !!(F && F.on), lots = {}, keys = {}, sig;
    if(on) for(var n in (F.slots || {})){ var t = F.slots[n], id = homeIdOf(t); if(id){ lots[n] = id; if(t.key) keys[t.key] = n; } }
    sig = on ? (F.cam + '|' + Object.keys(lots).map(function(n){ return n + '=' + lots[n]; }).join(',')) : '';
    if(on === HOME.on && sig === HOME.sig) return;
    var was = HOME.on; HOME.on = on; HOME.sig = sig; HOME.lots = lots; HOME.keys = keys; HOME.cam = on ? F.cam : null;
    if(on) homeGeo();
    if(was !== on){ if(BED.id){ BED.stop(); } if(!on) homeQuiet(); bedNow(); }
  }
  function homeQuiet(){ if(HOME.timer) clearTimeout(HOME.timer); HOME.timer = null; }
  function homeNext(ms){ homeQuiet(); HOME.timer = setTimeout(homeOne, ms == null ? 1000 * (HOME_GAP[0] + Math.random() * (HOME_GAP[1] - HOME_GAP[0])) : ms); }
  function homeOne(){
    HOME.timer = null;
    if(!HOME.on || !unlocked || !shown) return;
    if(AC && AC.currentTime < HOME.busy){ homeNext(1000 * (HOME.busy - AC.currentTime + HOME_GAP[0])); return; }   /* never two at once, even when the frame hid and came back mid-sound */
    var ns = Object.keys(HOME.lots).filter(function(n){ return !(isNight && HOME_BY_DAY[HOME.lots[n]]); });
    if(!ns.length){ homeNext(6000); return; }
    var pool = ns.length > 1 ? ns.filter(function(n){ return n !== HOME.last && n !== HOME.tapped; }) : ns; if(!pool.length) pool = ns;
    var w = pool.map(function(n){ return Math.pow(10, homeDb(n) / 20); }), sum = w.reduce(function(a, b){ return a + b; }, 0), r = Math.random() * sum, k = 0;
    while(k < pool.length - 1 && (r -= w[k]) > 0) k++;   /* the nearer a plot, the more often it is heard (its level is its weight) */
    var n = pool[k], id = HOME.lots[n], db = homeDb(n) + (isNight ? -3 : 0);
    HOME.last = n; HOME.tapped = null;
    HOME.played.push({ n:+n, id:id, db:db, night:isNight, t:AC ? AC.currentTime : 0 }); if(HOME.played.length > 64) HOME.played.shift();
    play(HOME_DIR + id, Math.pow(10, db / 20), true, function(){ return beatAt(1); }).then(function(s){
      var dur = s && s.buffer ? s.buffer.duration : 3; if(s) HOME.busy = Math.max(HOME.busy, s.heardAt + dur);
      homeNext(1000 * (dur + HOME_GAP[0] + Math.random() * (HOME_GAP[1] - HOME_GAP[0]))); });
  }
  /* a tap on a plot opens its sheet (opened('h<lot>')): what stands there answers up close, through the effects like a town's door */
  function homeTap(k, mul){ var n = HOME.keys[k]; if(n == null || !HOME.lots[n]) return false; HOME.tapped = n; play(HOME_DIR + HOME.lots[n], mul); return true; }

  /* WHO IS OPEN: the screen tells us (opened(k), closed()); the bar's murmur lives while its sheet is open */
  function opened(k, mul){
    if(k === openK) return;
    var was = openK; openK = k;
    if(was === 'bar') MURMUR.stop();
    if(k === 'bar'){ if(ac()) MURMUR.start('bed_bar_murmur', mul == null ? 1 : mul); return; }
    if(/^h\d+$/.test(k)){ homeTap(k, mul); return; }   /* a thing at his place (11/28) */
    if(TAPS[k]) play(TAPS[k], mul);
  }
  function closed(){ if(openK === 'bar') MURMUR.stop(); openK = null; }

  /* THE SCREEN'S OWN EVENTS: the recording replaces the bank sound for these four, so the parent is not told */
  function handles(ev){ return ev === 'door_open' || ev === 'door_shut' || ev === 'pickup' || ev === 'bar_glass'; }
  function event(ev, mul){
    if(ev === 'door_open') play('clinic_door_open', mul);
    else if(ev === 'door_shut') play('clinic_door_shut', mul);
    else if(ev === 'pickup') play(openK === 'stall' ? 'stall_buy' : 'arms_counter', mul);
    else if(ev === 'bar_glass') play('bar_round', mul);
  }
  function night(n){ n = !!n; if(n === isNight) return; isNight = n; if(BED.id) { BED.stop(); bedNow(); } }

  /* the first tap unlocks the sound (a phone plays nothing before one); then the bed comes in */
  function unlock(){ if(unlocked) return; unlocked = true; ac(); bedNow(); }
  window.addEventListener('pointerdown', unlock, true);
  window.addEventListener('keydown', unlock, true);
  /* HIDDEN IS SILENT: the map hides this frame on LEAVE (display:none), it never unloads it, so the bed would
     play on over the map. Read the frame's own display once a second (same origin), and the tab's visibility. */
  var gone = false;   /* LEAVE was pressed: silent until the map posts the next visit */
  /* SOUNDS 10/25 (rule 164 item 19, Paolo on his PC: 'even when I left the city I was still hearing them'): hidden means the
     frame OR any frame around it (the map's frame holds this one), and it is known THE MOMENT it happens, not a second later:
     the frame's own style is watched, and everything this screen plays goes to zero in 30 ms (HUSH, after ALL), the walkers'
     mutters included (they ride this context); the shell's floor is told so a line the shell said for a man here fades too */
  function visible(){
    if(gone || document.hidden) return false;
    try{ var x = window, n = 0;
      while(x && x !== x.parent && n++ < 8){ var fe = x.frameElement; if(!fe) break; if(!fe.isConnected) return false;
        var cs = fe.ownerDocument.defaultView.getComputedStyle(fe); if(cs.display === 'none' || cs.visibility === 'hidden') return false; x = x.parent; } }catch(e){}
    return true;
  }
  var HUSH_TO = 1;   /* where HUSH is going (an idle node's .value is not recomputed in Chromium, so the state says the target) */
  function hush(on){
    HUSH_TO = on ? 0 : 1;
    if(!AC || !HUSH) return; var t = AC.currentTime;
    try{ HUSH.gain.cancelScheduledValues(t); HUSH.gain.setValueAtTime(HUSH.gain.value, t); HUSH.gain.linearRampToValueAtTime(on ? 0 : 1, t + (on ? 0.03 : 0.25)); }catch(e){ HUSH.gain.value = on ? 0 : 1; }
  }
  function watch(){ var v = visible(); if(v !== shown){ shown = v; hush(!v); if(!v){ closed(); try{ if(window.BOH_VOICE_RECORDED) BOH_VOICE_RECORDED.floor.sweep(); }catch(e){} } bedNow(); } }
  setInterval(watch, 250);
  document.addEventListener('visibilitychange', watch);
  try{ var FE = window.frameElement; if(FE && window.MutationObserver) new MutationObserver(watch).observe(FE, { attributes:true, attributeFilter:['style', 'class', 'hidden'] }); }catch(e){}
  function left(){ gone = true; watch(); }
  /* a new visit (the map posts OPEN with a place) brings the bed back once the frame shows again */
  window.addEventListener('message', function(e){ var d = e.data || {}; if(d.type === 'BOHEMIA_SETTLEMENT_OPEN' && d.place){ gone = false; setTimeout(watch, 50); } });

  window.BohemiaHeard = { opened:opened, closed:closed, handles:handles, event:event, night:night, left:left, home:home,
    homeState:function(){ return { on:HOME.on, cam:HOME.cam, lots:JSON.parse(JSON.stringify(HOME.lots)), db:Object.keys(HOME.lots).reduce(function(o, n){ o[n] = homeDb(n); return o; }, {}),
      geo:!!HOME.geo, waiting:!!HOME.timer, played:HOME.played.slice(), bed:BED.id }; },
    homeDir:HOME_DIR,
    taps:function(){ var o = {}; for(var k in TAPS) o[k] = TAPS[k]; return o; },
    /* RUN TWO [the busy town talks] 10/24: the walkers' jobs and mutters play on this one context, through EFFECTS, ALL and MUTE (slices/bohemia_busy_heard.js) */
    sink:function(){ return (unlocked && ac()) ? { AC:AC, fx:MASTER, amb:AMBG } : null; },
    state:function(){ return { unlocked:unlocked, shown:shown, night:isNight, bed:BED.id, murmur:MURMUR.id, open:openK, vol:vol(), amb:ambVol(), all:allVol(), home:HOME.on,
      live:AC ? { fx:MASTER.gain.value, amb:AMBG.gain.value, all:OUT.gain.value, hush:HUSH ? HUSH_TO : null } : null }; },
    dir:DIR, bedLevel:BED_LEVEL, trim:function(){ var o = {}; for(var k in TRIM_DB) o[k] = TRIM_DB[k]; return o; } };
})();
