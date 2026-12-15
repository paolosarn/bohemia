/* ==== __THE_HARVEST_HEARD__ (HARVEST SOUNDS ONE 12/15/26; VAMILY rule 648(f), ask row 1207): the shell's half ====
   PAOLO 12/15: 'during the harvesting shit i need 2 hear like 2 of the uglist most uncomfortable meat harvesting sounds possible please'.
   The player (engine/bohemia_harvest_heard.js) on the shell's effects bus (window.__sfxOut: the music's own chain), answered first by
   the shell's one BOHEMIA_SFX door for 'harvest_open', 'harvest_joint' and 'harvest_stop' (the end screen's tape posts them on its
   beats). Its two files (60 KB) are fetched and decoded the moment a fight comes up, so they are in long before any end screen; if
   one is not, the moment is silent and counted, never another sound. Record: records/BOHEMIA_HARVEST_SOUNDS_ONE_THE_HARVEST_HEARD_12_15_26.md */
(function () {
  if (!window.BOH_HARVEST_HEARD) return;
  var H = window.HARVEST_HEARD = BOH_HARVEST_HEARD.make({
    dir: 'harvest_heard/',
    out: function () { return window.__sfxOut ? window.__sfxOut() : null; }
  });
  addEventListener('message', function (ev) {
    var d = ev && ev.data; if (!d || !d.type) return;
    try { if (d.type === 'BOHEMIA_COMBAT_STARTED' && !H.ready()) H.load(); } catch (_e) {}
  });
})();
/* ==== end __THE_HARVEST_HEARD__ ==== */
