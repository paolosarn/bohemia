/* ==== __THE_FIGHT_SAVES_AT_ITS_START__ (FINISHER 11/2/26; rule 233, ask lines 155 and 165) ====
   PAOLO 10/26: 'The fight saves only at its start, like Battle Brothers: a reload or crash puts me at the start of the same
   fight; nothing is saved until I'm back on the map.' And again: 'If I lose a fight badly I can close the browser, reopen it
   and restart the fight, any time before the map; the loot screen counts as the fight.'

   MEASURED before this file: the game's fight kept itself at the start of every one of his turns (the fight's own keep,
   bohemia.fight.kept.v1), and the map, the company's wounds, the stash and the purse were written the moment the fight
   ended, before the loot screen. A reload mid-fight put him back on the map with the fight never fought (a free way out),
   and a reload on the loot screen kept the dead dead and the loot half taken.

   NOW, the Battle Brothers way, in one place: the moment a fight opens (the shell's nfOpen), every one of the game's keys
   is copied into ONE record (this file's KEY), with the map's own hand-over that opened the fight. Until the map is back
   on screen (the shell's nfHome) that record stands. If the page dies anywhere in between (a reload, a crash, a closed
   browser, the loot screen), the next boot puts every key back as it was at the bell BEFORE any other script reads one,
   and the shell hands the same fight to the map again once the map is up: the same band, the same ground, his men as they
   walked in, turn one. The fight's own per-turn keep is switched off inside the game (keep:false, resume:false), so
   nothing in a fight is ever saved but its start.

   What never rolls back: his settings (sound, the phone's corner, brightness), his notes and votes, the fight's pace.
   Only the game's own keys (boh...) are copied, and a key the fight made that did not exist at the bell is removed.
   NEW GAME forgets the record (the start screen's forget list).

   ==== __A_FIGHT_COUNTS_ONLY_ON_THE_MAP__ (SAVE ONE 12/14/26; VAMILY rule 646, ask row 1180; NEWEST DATE WINS over COMBAT FIFTEEN's
   12/13 __A_WON_FIGHT_STAYS_WON__ below). PAOLO 12/14: 'bro you gotta make sure that if i refresh the page or leave the game and come
   back before a fight is over like even at the success screen that it will redo the fight man wtf. one of my guys died during the
   fight i think i pressed loot all before i went back to the map screen if i refresh or close the app and reopen it it needs to just
   not save my guy dying and redo the fight do you undferstand'.
   MEASURED (his late save, a road fight, a man of his killed, the win, the success screen, LOOT ALL, the page closed and opened
   again; tools/bohemia_save_one_the_fight_writes.js maps every write from every frame): the record covers every key the fight
   writes (37 keys from the shell, the map, the fight and the end screen; the only one it skips is the fight's own switched-off
   keep). THE HOLE WAS won(): from 12/13 the moment a fight was WON this record dropped every bell key, so a page that died on the
   success screen or after LOOT ALL put nothing back: the dead man stayed dead, the loot stayed taken, the fight was never fought
   again. And the record went the moment the map's save answered, while the way home was still on the glass.
   NOW: won or lost, the bell stands from the hand-over until the map is on the glass again. home() (below; the shell's nfHome calls
   it) commits the fight in ONE step (commit: the record removed, one write) only once the fight's page, the end screen, the loading
   reel and the way home are gone, the map is showing, and the map has saved what the fight left. Before that step a refresh, a closed tab, a crash or a lost phone puts every
   key back as it was at the hand-over and the same fight is played again; after it, everything the fight did stands.
   won() stays only as the before, for the gate's planted red (window.__FIGHT_WON_KEPT_AT_THE_WIN, never set by the game, read by this
   file's own listener below); a record
   an older build already turned into a win (its keys gone, nothing to put back) still hands the map its win at the next boot. */
(function (root) {
  'use strict';
  var KEY = 'bohemia.fight.start.v1';
  /* his, not the run's: never copied, never rolled back */
  var HIS = /^bohemia\.fight\.(start|kept|speed)|vol|setting|corner|bright|notes|vote|music|^bohemia_sfx/i;
  var GAME = /^boh/i;
  function ls() { try { return root.localStorage; } catch (e) { return null; } }
  function keysNow(L) { var out = []; try { for (var i = 0; i < L.length; i++) out.push(L.key(i)); } catch (e) {} return out; }
  function read() {
    var L = ls(); if (!L) return null;
    var R = null; try { R = JSON.parse(L.getItem(KEY) || 'null'); } catch (e) { R = null; }
    return (R && R.v === 1 && R.keys && R.d) ? R : null;
  }
  /* at the bell: the game as it stands, and the hand-over that opened the fight */
  function write(d) {
    var L = ls(); if (!L || !d) return false;
    var keys = {}, size = 0;
    keysNow(L).forEach(function (k) { if (!k || k === KEY || HIS.test(k) || !GAME.test(k)) return; var v = L.getItem(k); if (v == null) return; keys[k] = v; size += k.length + v.length; });
    var hand = null; try { hand = JSON.parse(JSON.stringify(d)); } catch (e) { return false; }
    var R = { v: 1, at: Date.now(), d: hand, keys: keys, size: size, n: Object.keys(keys).length, restored: 0 };
    try { L.setItem(KEY, JSON.stringify(R)); } catch (e) { root.__FIGHT_START_FULL = (e && e.name) || 'full'; try { L.removeItem(KEY); } catch (e2) {} return false; }
    root.__FIGHT_START_AT = R.at; HOME = null;   /* a newer hand-over: an older fight's wait for the map is over */
    return R.at;
  }
  /* back on the map: the fight is over and its results are the game's now */
  function clear(at) {
    var L = ls(); if (!L) return false;
    if (at) { var R = read(); if (R && R.at !== at) return false; }   /* never a newer fight's record */
    try { L.removeItem(KEY); } catch (e) { return false; }
    root.__FIGHT_START_AT = null; root.__FIGHT_START_PENDING = null; root.__FIGHT_START_WON = null;
    return true;
  }
  /* __A_FIGHT_COUNTS_ONLY_ON_THE_MAP__ (rule 646(d)): THE ONE STEP. The map is on the glass and has saved what the fight left; the
     record goes in one write and from this moment the fight counts. Never a newer fight's record; says when and why for the gates. */
  function commit(at, why) {
    var R = read(); if (!R || (at && R.at !== at)) return false;
    if (!clear(R.at)) return false;
    root.__FIGHT_COMMITTED = { at: R.at, t: Date.now(), why: why || null, why0: (R.d && R.d.why) || null, restored: R.restored | 0 };
    return true;
  }
  /* THE MAP ON THE GLASS, read off the shell's own globals (this file runs in the shell's window): no fight page, no end screen, no
     loading reel, no way home, no camp's held board, the door's cover off, the map's frame showing */
  function onGlass() {
    var W = root, D = root.document;
    try {
      if (W.CITYFIGHT || (W.NF && W.NF.frame) || (W.SPOILS && W.SPOILS.frame) || D.getElementById('spoilsdoor') || D.getElementById('fightFrame')) return false;
      if (D.body && D.body.classList.contains('nf-on')) return false;
      if (W.BohemiaFightLoad && W.BohemiaFightLoad.state() !== 'off') return false;
      if (W.BohemiaMotion && W.BohemiaMotion.dive && W.BohemiaMotion.dive.state() !== 'off') return false;
      if (W.BohemiaMotion && W.BohemiaMotion.campHold && W.BohemiaMotion.campHold.on()) return false;
      if (W.NFC && W.NFC.state !== 'off') return false;
      var cf = D.getElementById('cityFrame'); return !!cf && cf.offsetParent !== null;
    } catch (e) { return false; }
  }
  /* HOME (rule 646(d)): called by the shell's nfHome the moment LEAVE or MAKE CAMP sends him home. At once the map is asked to save what
     the fight left (its bohemiaSaveNow, behind the fight's end in its own queue, answered by bohemiaCitySaved with this token: RUN SIX's
     11/6 way, so the save is in long before the map shows). Then every tenth of a second: the fight is committed the moment the map has
     been ON THE GLASS two looks running AND that save has landed (or 5 s after the ask, for a map that cannot save yet: measured on the
     laptop, its answer came 3 to 8 s after a fight while its thread drew the map again). 15 s after home it commits whatever the glass
     shows, so a stuck picture can never leave a record standing that would put a later game back at this fight. A newer hand-over
     (write) ends the wait. root.__FIGHT_COMMITS_AT_THE_SAVE is the gate's planted before (the record gone at the save's answer, the
     way home still on the glass: RUN SIX's 11/6 commit), never set by the game. */
  var HOME = null;
  function home(at) {
    if (!at || !root.document) return false;
    var C = HOME = { at: at, t0: Date.now(), glass: 0, asked: 0, token: null, saved: false, before: !!root.__FIGHT_COMMITS_AT_THE_SAVE };
    root.__FIGHT_COMMIT_WAIT = { at: at, t0: C.t0 };
    var cf = root.document.getElementById('cityFrame'); C.asked = Date.now(); C.token = 'commit:' + at + ':' + C.asked;
    try { if (cf && cf.contentWindow) cf.contentWindow.postMessage({ bohemiaSaveNow: { why: 'fight:home', token: C.token } }, '*'); } catch (e) {}
    var tick = function () {
      if (HOME !== C) return;
      var R = read(); if (!R || R.at !== at) { HOME = null; return; }
      var now = Date.now(), cap = now - C.t0 > 15000;
      C.glass = onGlass() ? C.glass + 1 : 0;
      if ((C.glass >= 2 && (C.saved || now - C.asked > 5000)) || cap) {
        HOME = null; commit(at, cap ? 'the cap: 15 s after home' : C.saved ? 'the map on the glass, its save landed' : 'the map on the glass');
        return;
      }
      setTimeout(tick, 100);
    };
    setTimeout(tick, 100);
    return true;
  }
  try {
    root.addEventListener('message', function (ev) {
      var d = ev && ev.data; if (!d) return;
      /* the map's answer to the save home() asked for */
      var cs = d.bohemiaCitySaved; if (cs && HOME && cs.token === HOME.token) {
        if (HOME.before) { var b = HOME; HOME = null; if (cs.ok) commit(b.at, 'the before: the map\'s first save answered'); return; }
        HOME.saved = !!cs.ok; return; }
      /* the gate's planted before for the win (COMBAT FIFTEEN 12/13): the record turned into the win the moment a fight is won */
      if (d.type === 'BOHEMIA_FIGHT_OVER' && d.result === 'won' && root.__FIGHT_WON_KEPT_AT_THE_WIN) { var Rw = read(); if (Rw && !Rw.won) root.__FIGHT_WON_KEPT = { at: Rw.at, ok: won(Rw.at, { outcome: d.outcome || null, why: Rw.d && Rw.d.why }), t: Date.now() }; }
    });
  } catch (e) {}
  /* ==== __A_WON_FIGHT_STAYS_WON__ (COMBAT FIFTEEN 12/13, ask row 1132; Paolo 12/13: 'When I do a boss battle or like the security of a
     boss battle, it wants me to like do the boss battle twice, bro. It doesn't recognize that I just won the fight. It's insane').
     MEASURED (the demo upright, a new game, THE POT's fight won on AUTO; records/BOHEMIA_COMBAT_FIFTEEN_KILL_THE_HANDLER_AND_THE_BOSS_
     WIN_COUNTS_ONCE_12_13_26.md s1): from the win until the map has saved the fall this record still held the bell, so a page that died
     on the loot screen or on the way home (his iPhone, rule 484) put every key back to before the fight and handed THE POT's fight again
     at turn one, his card up. Rule 233 (10/26) is about a fight he LOST: 'If I lose a fight badly I can close the browser, reopen it and
     restart the fight'. A WON fight is never fought twice: the moment it is won (the shell's nfOverIn, after it has kept the wounds,
     the levels and the dead) the record turns into the win; a page that dies after that keeps everything as the fight left it (nothing
     is put back) and the shell hands the map the win once the map is up (the boss falls, his machine drops, the job pays), then clears
     it. What dies with the page is only the loot still lying on the end screen (Battle Brothers': what you do not pick up stays).
     *** SUPERSEDED 12/14 by rule 646 (SAVE ONE, __A_FIGHT_COUNTS_ONLY_ON_THE_MAP__ above): this wipe is exactly what kept his dead
     man dead after LOOT ALL and a refresh. The game never calls it; only the gate's planted red does (the before). *** ==== */
  function won(at, info) {
    var L = ls(), R = read(); if (!L || !R || (at && R.at !== at)) return false;
    R.won = { t: Date.now(), outcome: (info && info.outcome) || null, why: (info && info.why) || (R.d && R.d.why) || null, at: (info && info.at) || (R.d && R.d.at) || null };
    R.keys = {}; R.size = 0; R.n = 0;   /* nothing of the bell is ever put back over a won fight */
    try { L.setItem(KEY, JSON.stringify(R)); } catch (e) { return false; }
    return true;
  }
  /* at boot, before anything else reads the game: every key as it was at the bell (a won fight: nothing, the win is handed home) */
  function restore() {
    var L = ls(), R = read(); if (!L || !R) { if (L) { try { if (L.getItem(KEY)) L.removeItem(KEY); } catch (e) {} } return null; }
    if (R.won) { R.restored = (R.restored | 0) + 1; R.lastRestore = Date.now(); try { L.setItem(KEY, JSON.stringify(R)); } catch (e) {}
      root.__FIGHT_START_AT = R.at; root.__FIGHT_START_PENDING = null; root.__FIGHT_START_WON = R;
      root.__FIGHT_START_RESTORED = { at: R.at, why: R.d.why || null, label: R.d.label || null, put: 0, gone: 0, times: R.restored, won: true };
      return R; }
    var put = 0, gone = 0;
    keysNow(L).forEach(function (k) { if (!k || k === KEY || HIS.test(k) || !GAME.test(k) || Object.prototype.hasOwnProperty.call(R.keys, k)) return; try { L.removeItem(k); gone++; } catch (e) {} });
    Object.keys(R.keys).forEach(function (k) { if (HIS.test(k)) return; try { if (L.getItem(k) !== R.keys[k]) { L.setItem(k, R.keys[k]); put++; } } catch (e) {} });
    R.restored = (R.restored | 0) + 1; R.lastRestore = Date.now();
    try { L.setItem(KEY, JSON.stringify(R)); } catch (e) {}
    root.__FIGHT_START_AT = R.at;
    root.__FIGHT_START_PENDING = R.d;
    root.__FIGHT_START_RESTORED = { at: R.at, why: R.d.why || null, label: R.d.label || null, put: put, gone: gone, times: R.restored };
    return R;
  }
  root.BohemiaFightStart = { KEY: KEY, HIS: HIS, write: write, clear: clear, commit: commit, home: home, onGlass: onGlass, read: read, restore: restore, won: won,
    pending: function () { return root.__FIGHT_START_PENDING || null; },
    wonPending: function () { return root.__FIGHT_START_WON || null; } };
  /* the boot: this file is the shell's first script, so nothing has read the game yet */
  try { if (root.document) restore(); } catch (e) {}
})(typeof window !== 'undefined' ? window : this);
