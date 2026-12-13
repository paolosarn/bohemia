/* BOHEMIA -- THE PUNCH HEARD (SOUNDS, 11/3, ask line 266; Paolo 11/2: 'nothing feels punchy yet, satisfying punchy, not from
   the music to the combat to the walking around the city to the camp').
   MEASURED FIRST on the real demo at phone size (tools/bohemia_sounds_every_event_heard.js): the guns, the bullets landing and
   the deaths were real recordings already (BULLET, DEATH). Everything else a fight, the map and the phone asked for was an
   oscillator or nothing: a blow with a pipe or a blade, its swing, a swing that missed, a man struck down by a blow, the
   body landing on COMBAT's thud, the high ground, the robot, the road event, the boss found, camp, they come, the phone.
   This player answers every one of them from real recordings (slices/fight_punch/, tools/bohemia_sounds_the_punch.py: CC0
   at the source, every source in its manifest), at levels measured through the game's own chain
   (tools/bohemia_sounds_the_punch_level.js), on the effects bus, so the one beat's 16th and his mix hold for it.

   WHAT IT ANSWERS (the message; it is heard BEFORE the bullets and gives them everything it does not claim):
     swing_air                      the swing's air (a machine's: its servo under it)
     melee_hit / vital  {melee}     a blow: blunt or blade by the weapon's blow, steel when it lands on a machine; a beast's
                                    blow {striker: its kind} its own animal (a bite, a cat's maul, a hog's or a bull's ram)
     miss               {melee}     the swing that missed: a foot thrown aside
     hurt               {melee}     a blow on one of his, close; returns null so his ruled 'that was you' plays on top
     went_down                      a man struck down by a blow (a shot heard in the last 1.4 s leaves it to the bullets)
     kill / went_down {victim:'machine'}  a machine going down
     let_go                         the dog on his belt let go: a big dog's bark (12/1)
     swing_air {heavy}              a two-handed weapon's sweep, heavier (12/1); a blow {dog} the dog's own bite (12/1)
     THE WEIGHT (SOUNDS FIVE 12/5, VAMILY rule 515(a), Paolo 12/5 NOTE 14: 'not enough weight between the weapon types... their
     own sound effects... moan and grunt as they get hit'): {kind: club | blade | point | fist, heavy_arm} picks the weapon's own swing, hit
     and miss (a gun's are the bullets'); {heavy} on a hit (its severity at ours.punch.heavy_sev) lays the heavy hit under the
     blow; {voice: man | woman | beast, beast, who, down} makes the struck one cry out a beat's sixteenth after the blow (a grunt,
     a groan on a heavy hit, a beast's own cry: MADE by a model of a throat, never a recording of a person), his men close, theirs
     over there, never twice inside NUM.AGAIN for one man, never when the blow put him down (the fall speaks for him). On a shot
     the cry plays and the bullets still land: the voice never claims a shot.
     EVERY BLOW CRIES OUT (SOUNDS SEVEN 12/7, VAMILY rule 575, Paolo 12/7: 'The enemies and the animals that I hit also have to make
     noise too when I hit them'; records/BOHEMIA_SOUNDS_SEVEN_EVERY_BLOW_CRIES_OUT_12_7_26.md). MEASURED: every cry was started and
     none was heard: it sat 10 to 12 dB under the blow, 35 ms into the blow's own tail, pushed over there (-4 dB, the top cut), under
     the fight's music; and every beast cried one of three made throats. NOW the cry comes on the next sixteenth after the blow
     (NUM.CRY: the blow's attack is past, and it lands on the 120 BPM grid), at the blow's own loudness less a little by how hard it
     landed (a graze NUM.CRY_GRAZE_DB, a heavy blow NUM.CRY_HEAVY_DB; a man's made cry lifted NUM.CRY_LIFT_DB to sit there), the
     blow's own tail stepping back NUM.DUCK_DB as the cry comes (its attack untouched), theirs
     only NUM.CRY_FAR_DB over there with its top kept, and {pan} puts it where he sees the one struck. A beast cries its OWN
     family's cry from the bank of real animal recordings (engine/bohemia_beast_cries.js, window.CRIES: a wolf's ki-yi, a hog's
     squeal, a mammoth's trumpet), the take by how hard it landed; until its family is decoded, the made cry it had.
     body_land, high_ground, fight_step {machine: a machine's only; a man's step stays the fight's own, his DOWN 10/18}, road_stop, boss_found, they_come, camp_make, camp_break,
     phone_tap, phone_open, phone_close
   Until its sprite is in (300 KB, late), it claims nothing and the game plays what it played before.

   const P = BOH_PUNCH.make({ dir: 'fight_punch/', out: fn -> { AC, bus } });
   P.load();  P.heard(msg) -> 'done' (played, stand the old sound down) | null (not its event, not loaded, or play on top) */
(function (root) {
  'use strict';
  var NUM = {
    RATE: 0.03, DB: 1.0,          /* each play a hair faster or slower, louder or softer: no two blows the same */
    VOICES: 12,                   /* punch voices ringing at once, at most; a thirteenth lets the oldest one's tail go (12 since the cries, 12/5) */
    PRE: 0.004,                   /* start 4 ms early: an mp3's encoder delay never eats the attack */
    WITHIN: 1400,                 /* ms: a fall with no facts belongs to a shot heard this long before it (the bullets') */
    CRY: 0.125,                   /* s: the cry after the blow, a sixteenth at 120 BPM (12/7: at 35 ms it was inside the blow's attack and
                                     unheard; the air knocked out of him comes after the blow, on the grid) */
    CRY_FAR_DB: -1.5,             /* theirs' cry over there: a little quieter, its top kept (12/7: the bullets' far buried it) */
    CRY_LIFT_DB: 7.0,             /* a man's or a woman's made cry up to the blow's loudness less 2.5 dB (12/7: it sat 10 to 12 under) */
    DUCK_DB: -8.0, DUCK_S: 0.012, /* the blow's tail gives way to the cry from the cry's onset (12/7, measured: level with the tail, a cry
                                     is not heard over it; the blow's attack, the first sixteenth, is untouched) */
    CRY_GRAZE_DB: -3.0, CRY_HEAVY_DB: 1.5,   /* a graze cries smaller, a heavy blow bigger (the bank's beasts carry it in their takes) */
    PAN: 0.6,                     /* heard where it is seen: the struck one's place on the glass, -1 to 1, this wide */
    HEAVY_AT: 0.006,              /* s: the heavy hit under the blow, a hair behind its attack so the blow's own edge leads */
    SHOT_HEAVY_DB: -3,            /* the heavy hit under a round is the body taking it, a little under a blow's */
    FAR_DB: -4.0, FAR_LP: 5200,   /* theirs: over there, the bullets' own numbers */
    AGAIN: 450,                   /* ms: one man cries once for a burst or a sweep, not three times */
    BIG_RATE: 0.86                /* a two-handed club's swing: the club's own, slower (the tape way: slower is heavier) */
  };
  var KIND_SWING = { club: 'swing_club', blade: 'swing_blade', point: 'swing_point' };
  var KIND_HIT = { club: 'club_hit', blade: 'blade', point: 'point_hit', fist: 'blunt' };
  var KIND_MISS = { club: 'miss_club', blade: 'miss_blade', point: 'miss_point', fist: 'scuff' };
  /* a sprite from before the weight (no such voice): the voice it had */
  var BEFORE = { swing_club: 'swing', swing_blade: 'swing', swing_point: 'swing', club_hit: 'blunt', point_hit: 'blade',
    miss_club: 'scuff', miss_blade: 'scuff', miss_point: 'scuff' };
  var ONLY = { high_ground: ['high'], road_stop: ['road_stop'], boss_found: ['boss_found'], they_come: ['they_come'],
    camp_make: ['camp_make'], camp_break: ['camp_break'], phone_tap: ['phone_tap'], phone_open: ['phone_open'], phone_close: ['phone_close'],
    let_go: ['dog_bark'] };   /* the dog on his belt let go: a real big dog barking, running (SOUNDS THREE 12/1, rule 499(f)) */
  function blowOf(m) { return (m.blow === 'cutting' || m.blow === 'piercing') ? 'blade' : 'blunt'; }
  /* A BEAST'S BLOW (FIXES 4 11/27, ask row 749, rule 482: 'each moves and sounds like the animal it is'): the fight names the beast
     that struck (m.striker, its kind); the animal is the death player's own word for it (BOH_DEATH.animalOf: canine, cat, big), so
     a beast's hit and its death are the same animal. A blow from a man never carries a striker. */
  function beastOf(m) {
    if (!m.striker) return null;
    var D = root.BOH_DEATH, a = D && D.animalOf ? D.animalOf(m.striker) : 'canine';
    return 'beast_' + (a === 'big' || a === 'cat' ? a : 'canine');
  }
  /* the weapon's own hit: steel on a machine, the dog's bite, a beast's own blow, else the weapon's family (12/5), else blunt or blade */
  function hitOf(m) {
    if (m.target_machine) return 'machine_hit';
    if (m.dog) return 'dog_bite';   /* his dog bites as a dog, never a coyote (12/1) */
    return beastOf(m) || (m.kind && KIND_HIT[m.kind]) || blowOf(m);
  }
  /* the struck one's cry (12/5): a man's or a woman's grunt, a groan on a heavy hit, a beast's own (BOH_DEATH's animal); none for a
     machine, a ghost, a cutout, or a man the blow put down */
  function cryOf(m) {
    if (!m.voice || m.down || m.target_machine) return null;
    if (m.voice === 'beast') {
      var D = root.BOH_DEATH, a = m.beast === 'dog' ? 'canine' : (D && D.animalOf ? D.animalOf(m.beast) : 'canine');
      return 'hurt_' + (a === 'big' || a === 'cat' ? a : 'canine');
    }
    return (m.heavy ? 'groan_' : 'grunt_') + (m.voice === 'woman' ? 'woman' : 'man');
  }
  /* the facts -> [voices] to play (a name, or { n, delay, rate, far, db }), or null when it is not this player's */
  function voicesOf(m, recentShot) {
    var ev = m.ev, mach = !!m.machine;
    if (ONLY[ev]) return ONLY[ev];
    if (ev === 'swing_air') {
      var sw = m.kind && KIND_SWING[m.kind] ? (m.heavy ? (m.kind === 'club' ? { n: 'swing_club', rate: NUM.BIG_RATE } : 'swing_big') : KIND_SWING[m.kind])
        : (m.heavy ? 'swing_big' : 'swing');   /* a two-handed weapon's sweep is heavier (12/1, rule 499 note 8); each kind its own (12/5) */
      return mach ? ['servo', sw] : [sw];
    }
    if (ev === 'fight_step') return mach ? ['metal_step', 'servo'] : null;   /* a man's step stays the fight's own (his DOWN, 10/18) */
    if (ev === 'body_land') return mach ? ['thud', 'metal_step'] : ['thud'];
    if ((ev === 'kill' || ev === 'went_down') && m.victim === 'machine') return ['machine_fall'];
    var hitEv = ev === 'melee_hit' || ev === 'vital' || ev === 'hit' || ev === 'hurt', far = ev !== 'hurt';   /* 'hurt' is one of his: close */
    var cry = hitEv ? cryOf(m) : null, out;
    if (!m.melee) {
      if (ev === 'went_down' && !m.gun && !recentShot) return ['down'];
      if (!hitEv || !(m.voice || m.heavy)) return null;
      /* a round in a man: the bullets land it; this adds only the body taking a heavy one and his cry */
      out = [];
      if (m.heavy && !m.target_machine && m.voice) out.push({ n: 'heavy_hit', delay: NUM.HEAVY_AT, db: NUM.SHOT_HEAVY_DB, far: far });
      if (cry) out.push({ n: cry, delay: NUM.CRY, far: far, cry: true });
      return out.length ? out : null;
    }
    if (ev === 'miss') return [(m.kind && KIND_MISS[m.kind]) || 'scuff'];
    if (ev === 'went_down') return ['down'];
    if (!hitEv || ev === 'hit') return null;
    /* a blow: the weapon's own hit, the weight under a heavy one, his cry after it (12/5); a blow on one of his with no facts (a
       page from before) keeps the old close blow */
    out = [ev === 'hurt' && !m.kind && !m.dog && !beastOf(m) ? 'hurt_body' : hitOf(m)];
    if ((m.heavy || m.heavy_arm) && !m.target_machine) out.push({ n: 'heavy_hit', delay: NUM.HEAVY_AT });   /* a heavy blow, or any blow of a heavy weapon (ARMORY 6's 'heavy') */
    if (cry) out.push({ n: cry, delay: NUM.CRY, far: far, cry: true });
    return out;
  }

  function make(opts) {
    opts = opts || {};
    var rnd = opts.random || Math.random;
    var nowMs = opts.now || function () { return (root.performance && performance.now()) || Date.now(); };
    var S = {
      NUM: NUM, dir: opts.dir || 'fight_punch/', idx: null, buf: null, loading: null, err: null,
      lastTake: {}, playing: [], log: [], count: 0, lastShot: -1e9,
      out: opts.out || null,
      ready: function () { return !!(this.idx && this.buf); },
      ctx: function () { var o = this.out && this.out(); return o && o.AC ? o : null; },
      load: function () {
        var self = this, o = this.ctx(); if (this.loading || !o) return this.loading;
        var AC = o.AC;
        this.loading = fetch(this.dir + 'index.json').then(function (r) { if (!r.ok) throw new Error('index ' + r.status); return r.json(); })
          .then(function (idx) {
            return fetch(self.dir + idx.file).then(function (r) { if (!r.ok) throw new Error(idx.file + ' ' + r.status); return r.arrayBuffer(); })
              .then(function (ab) { return new Promise(function (res, rej) { AC.decodeAudioData(ab, res, rej); }); })
              .then(function (b) { self.buf = b; self.idx = idx; });
          })
          .catch(function (e) { self.err = String(e); self.loading = null; });
        return this.loading;
      },
      /* never the take that just played for this voice */
      pick: function (name, n) {
        var last = this.lastTake[name] === undefined ? -1 : this.lastTake[name], k;
        if (n < 2) k = 0; else if (last < 0) k = (rnd() * n) | 0; else { k = (rnd() * (n - 1)) | 0; if (k >= last) k++; }
        this.lastTake[name] = k; return k;
      },
      voice: function (name, o, x) {
        x = x || {};
        var E = x.ext || null, v = E ? null : this.idx && this.idx.voices[name]; if (!E && (!v || !this.buf)) return null;   /* E: a take of the beasts' bank (12/7) */
        var AC = o.AC;
        while (this.playing.length >= NUM.VOICES) {
          var old = this.playing.shift();
          try { old.g.gain.setTargetAtTime(0, AC.currentTime, 0.01); old.s.stop(AC.currentTime + 0.05); } catch (_e) {}
        }
        var k = E ? E.k : this.pick(name, v.takes.length), tk = E ? [E.off, E.dur] : v.takes[k];
        var s = AC.createBufferSource(), g = AC.createGain(), self = this, lp = null, pn = null;
        var rate = (x.rate || 1) * (1 + (rnd() * 2 - 1) * NUM.RATE);
        s.buffer = E ? E.buf : this.buf; s.playbackRate.value = rate;
        var db = (E ? E.db : (v.db || 0)) + (x.db || 0) + (x.far ? (x.cry ? NUM.CRY_FAR_DB : NUM.FAR_DB) : 0) + (rnd() * 2 - 1) * NUM.DB;
        g.gain.value = Math.pow(10, db / 20);
        s.connect(g);
        var end = g;
        if (x.far && !x.cry) { lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = NUM.FAR_LP; g.connect(lp); end = lp; }   /* over there: the bullets' far (a cry keeps its top, 12/7) */
        if (typeof x.pan === 'number' && AC.createStereoPanner) { pn = AC.createStereoPanner(); pn.pan.value = Math.max(-1, Math.min(1, x.pan)) * NUM.PAN; end.connect(pn); end = pn; }   /* heard where it is seen (12/7) */
        end.connect(o.bus);
        var at = AC.currentTime + (x.delay || 0);
        s.start(at, Math.max(0, tk[0] - NUM.PRE), tk[1] + NUM.PRE);   /* the take's length in the sprite's own time, at any rate */
        var rec = { s: s, g: g, name: name }; this.playing.push(rec); s._g = g; s._at = at;
        /* let go of every node when it ends (WebKit frees a node only when its collector reaches it) */
        s.onended = function () { var i = self.playing.indexOf(rec); if (i >= 0) self.playing.splice(i, 1); try { s.disconnect(); g.disconnect(); if (lp) lp.disconnect(); if (pn) pn.disconnect(); } catch (_e) {} };
        this.count++;
        this.log.push({ voice: name, take: k, db: +db.toFixed(1), t: nowMs(), far: !!x.far, delay: x.delay || 0, rate: +rate.toFixed(3), pan: typeof x.pan === 'number' ? +x.pan.toFixed(2) : null, who: x.who != null ? x.who : null }); if (this.log.length > 300) this.log.shift();
        return s;
      },
      heard: function (m) {
        if (!m || !m.ev) return null;
        if (m.ev === 'shot') { this.lastShot = nowMs(); return null; }
        var names = voicesOf(m, nowMs() - this.lastShot < NUM.WITHIN); if (!names) return null;
        var o = this.ctx(); if (!o) return null;
        if (!this.ready()) { if (!this.loading && !this.err) this.load();
          var mine = m.ev !== 'hurt' && (m.melee || !(m.ev === 'hit' || m.ev === 'vital'));   /* what it would have claimed: never his 'that was you', never a round's landing */
          if (this.err || !mine) return null; this.waited = (this.waited | 0) + 1; return 'done'; }   /* __NO_OLD_FIGHT_SOUND__ (SOUND SWEEP ONE 12/13, ask row 1138; records/BOHEMIA_SOUND_SWEEP_ONE_EVERY_SOUND_12_13_26.md s.2): not in yet, so nothing (handled: the shell plays no old synth for it); the old one only if this bank failed to load */
        if (typeof names[0] === 'string' && /^beast_/.test(names[0]) && !this.idx.voices[names[0]]) names = [m.ev === 'hurt' ? 'hurt_body' : blowOf(m)];   /* a sprite from before the beasts: the blow it had */
        var any = false, claim = false, t = nowMs(), self = this, blows = [], cryAt = null;
        this.cried = this.cried || {};
        for (var i = 0; i < names.length; i++) {
          var x = typeof names[i] === 'string' ? { n: names[i] } : names[i], n = x.n;
          if (!this.idx.voices[n] && BEFORE[n]) n = BEFORE[n];   /* a sprite from before the weight: the voice it had */
          if (x.cry) {   /* one man cries once for a burst or a sweep */
            if (m.who != null && t - (this.cried[m.who] || -1e9) < NUM.AGAIN) continue;
            if (m.who != null) this.cried[m.who] = t;
            /* 12/7: a beast cries its own family's cry, the take by how hard it landed; a man's made cry is lifted to be heard, a graze
               smaller and a heavy blow bigger (BOH_CRIES.takeK: one line for both) */
            var C = root.CRIES, ext = m.voice === 'beast' && C && C.take ? C.take(m.beast, 'hurt', m.sev, m.heavy) : null;
            var kk = root.BOH_CRIES ? root.BOH_CRIES.takeK(C && C.idx, m.sev, m.heavy) : (m.heavy ? 2 : 1);
            x = Object.assign({}, x, { who: m.who });
            if (ext) { x.ext = ext; n = 'cry_' + ext.fam; }
            else x.db = (x.db || 0) + NUM.CRY_LIFT_DB + (kk === 0 ? NUM.CRY_GRAZE_DB : kk === 2 ? NUM.CRY_HEAVY_DB : 0);
          }
          if (typeof m.pan === 'number' && x.pan === undefined) x = Object.assign({}, x, { pan: m.pan });   /* heard where it is seen (12/7) */
          var sv = this.voice(n, o, x);
          if (!sv && x.ext) { x = Object.assign({}, x, { ext: null, db: (x.db || 0) + NUM.CRY_LIFT_DB }); sv = this.voice(names[i].n || names[i], o, x); }   /* the bank's take would not start: the made cry */
          if (sv) { any = true; if (!x.cry && n !== 'heavy_hit') claim = true; if (x.cry) cryAt = sv._at; else blows.push(sv); }
        }
        if (!any) return null;
        if (cryAt !== null) blows.forEach(function (b) { try { var gv = b._g.gain.value; b._g.gain.setValueAtTime(gv, cryAt); b._g.gain.setTargetAtTime(gv * Math.pow(10, NUM.DUCK_DB / 20), cryAt, NUM.DUCK_S); } catch (_e) {} });   /* the blow gives way to the cry (12/7) */
        if (!m.melee && (m.ev === 'hit' || m.ev === 'vital' || m.ev === 'hurt')) return null;   /* a round: the bullets still land it */
        if (!claim && m.ev !== 'swing_air') return null;
        return m.ev === 'hurt' ? null : 'done';   /* 'hurt' is his ruled 'that was you': it always plays on top */
      }
    };
    return S;
  }

  root.BOH_PUNCH = { NUM: NUM, voicesOf: voicesOf, beastOf: beastOf, hitOf: hitOf, cryOf: cryOf, KIND_SWING: KIND_SWING, KIND_HIT: KIND_HIT, KIND_MISS: KIND_MISS, make: make };
})(typeof window !== 'undefined' ? window : globalThis);
