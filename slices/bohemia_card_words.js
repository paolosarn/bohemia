/* ==========================================================================
   THE CARD'S WORDS (SAY LESS TWO, 12/15/26; VAMILY rule 661, ask row 1223; rule 644, his standing screen law 18: built to be translated)

   A card says what he needs to decide and nothing else (rule 661): the job giver's card is a face, a name and who they are, the line in
   their mouth, one tag row and the buttons. These are the buttons' words and the few lines a card still owns, by id: one whole sentence
   with {slots}, never glued from English pieces. The town screen asks BohemiaCardWords.say(id, {slot: value}); the slots are filled by
   the game's one line filler (engine/bohemia_money_words.js fill) when it is loaded. draft:true: WORDS may better any line. A language
   later is a second table beside this one with the same ids.
   ========================================================================== */
(function (root) {
  'use strict';
  var EN = {
    /* the job giver's card: the yes and the no */
    'card.job.take': 'Take it',
    'card.job.later': 'Not now',
    /* the board is full (two jobs held): one button per job he holds, the job it gives up named on it, what dropping it costs under it */
    'card.job.swap': 'Drop {title}, take this one'
  };
  var TABLES = { en: EN }, LANG = 'en';
  function fill(t, o) {
    var MW = root.BohemiaMoneyWords;
    if (MW && typeof MW.fill === 'function') return MW.fill(t, o || {});
    return String(t).replace(/\{(\w+)\}/g, function (m, k) { return o && o[k] != null ? String(o[k]) : m; });
  }
  function say(id, o) { var T = TABLES[LANG] || EN, t = T[id] != null ? T[id] : EN[id]; return t == null ? id : fill(t, o); }
  var API = { draft: true, say: say, ids: function () { return Object.keys(EN); }, table: function (l) { return TABLES[l || LANG] || null; } };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.BohemiaCardWords = API;
})(typeof window !== 'undefined' ? window : this);
