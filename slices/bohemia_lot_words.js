/* ==========================================================================
   THE LOT'S WORDS (SCAVENGE TWO, 12/14/26; ask row 1174(b); VAMILY rule 644, his standing screen law 18: built to be translated)

   Every word the town's scavenge lot says, by id: one whole sentence with {slots}, never glued from English pieces. The town screen
   asks BohemiaLotWords.say(id, {slot: value}); the slots are filled by the game's one line filler (engine/bohemia_money_words.js fill)
   when it is loaded. YOU says them under your own face (the player is never Spanglish). draft:true: WORDS may better any line.
   A language later is a second table beside this one with the same ids.
   ========================================================================== */
(function (root) {
  'use strict';
  var EN = {
    /* the button's face, under SEARCH THE LOT */
    'lot.face.hours': '4 hours',
    'lot.face.back': 'back in {days}',
    /* a count of days, said the way a person says it */
    'lot.days.one': 'a day',
    'lot.days.many': '{n} days',
    'lot.days.short.one': '1 day',
    'lot.days.short.many': '{n} days',
    /* the lot's sheet as it opens */
    'lot.say.open': 'We search the block.',
    'lot.say.dead.one': '{n} body still in the lot.',
    'lot.say.dead.many': '{n} bodies still in the lot.',
    'lot.say.empty': "We took it all. People dump more out here all the time. Give it {days} and there'll be something to dig for again.",
    /* a press on a lot with nothing left (no game opens) */
    'lot.no.empty': "There's nothing left on this lot. You took it all. Give it {days} and there'll be something to dig for again.",
    'lot.no.empty.never': "There's nothing left on this lot. You took it all.",
    /* the game left before anything was dug: the four hours are given back */
    'lot.left.early': 'We left before we started, so it cost nothing.',
    'lot.left.free': 'We walked off before anybody dug, so it cost nothing.'
  };
  var TABLES = { en: EN }, LANG = 'en';
  function fill(t, o) {
    var MW = root.BohemiaMoneyWords;
    if (MW && typeof MW.fill === 'function') return MW.fill(t, o || {});
    return String(t).replace(/\{(\w+)\}/g, function (m, k) { return o && o[k] != null ? String(o[k]) : m; });
  }
  function say(id, o) { var T = TABLES[LANG] || EN, t = T[id] != null ? T[id] : EN[id]; return t == null ? id : fill(t, o); }
  /* a count of days: 'a day' / '2 days' in a sentence, '1 day' / '2 days' on a button's face */
  function days(n, short) { n = Math.max(1, Math.ceil(+n || 1)); return say((short ? 'lot.days.short.' : 'lot.days.') + (n === 1 ? 'one' : 'many'), { n: n }); }
  var API = { EN: EN, say: say, days: days, lang: function (l) { if (l && TABLES[l]) LANG = l; return LANG; }, add: function (l, t) { TABLES[l] = t; } };
  root.BohemiaLotWords = API;
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : this);
