/* ==========================================================================================================
   THE CAMP'S MOMENTS, SAID BY A FACE  (STAFF 4, 11/30/26; VAMILY rule 499(h) and (k))

   PAOLO 11/30, playing Battle Brothers: 'I'm getting notifications when my renown is going up and stuff, and I can have more
   people in my party... do whatever big brain research you need.' And 499(h): 'always think about how battle brothers did it
   and then we add to it'.

   HOW BATTLE BROTHERS DOES IT (bb_all/1687 Retinue, 1688 Retinue Slot, 0997 Hire Follower; renown.json's bands are its fifteen
   ranks): the company's renown climbs through named ranks, and at 250, 750, 1,400, 2,250 and 3,350 a retinue slot opens; each
   time a slot opens and stands empty an event says so ('You get a reminder that there is a not occupied retinue slot... I'll
   take a look at our retinue!'); a follower whose requirement is met can be hired from then on.

   MEASURED BEFORE: ours had the ranks and the slots (records/target/bb/renown.json, engine/bohemia_renown.js) and the followers'
   ways in (records/target/bb/retinue.json earn) and NO MOMENT on the map: the number on the bar moved and nobody said anything;
   a follower opened by a deed done on the map (a place found under the fog, a caravan beaten, a landmark seen, a man let go)
   was told only at the next town's hall.

   NOW, on the map, ours on top of theirs, one face at a time (the 9/20 law: nothing pops up, text comes from a mouth with a
   portrait): his crew's best man (HOME BASE's bestMan, the same face YOUR PLACE speaks with; else his second) says it in the
   map's own voice (BohemiaMaterials.ten.say: it waits for a card, a town, a fight and the first sixty seconds), and the same
   line goes on the phone's feed as his post:
     HIS NAME CLIMBS A RANK   tag 'OUR NAME'      "They're saying it about us now: good for it." (the rank's own word)
     A PLACE BY THE FIRE      tag 'BY THE FIRE'   said only while one stands empty, as Battle Brothers' event, and it names
                              who he can take on now ("Dot, the scavenger, would come. Find her in a town's hall.")
     A FOLLOWER IS EARNED     tag 'THE LOOKOUT'              the hall's own line ('Earl Pruitt will work for you now...')
   Each said once for this company (BohemiaCamp.seen / opened: a reload never says it again, a new game starts quiet).
   ONE OWNER (rule 495): the camp book keeps what was told and the words (retinue.json staff.words rank, slot, opened; draft);
   renown keeps the score; the map's voice draws the face. This file only watches and hands over.
   API: window.BohemiaCampMoments = { tick(), log() }. Read hook: window.__CAMP_MOMENTS (the log).
   ========================================================================================================== */
(function () {
  'use strict';
  if (window.BohemiaCampMoments) return;
  var LOG = [];
  window.__CAMP_MOMENTS = LOG;
  function camp() { return window.BohemiaCamp || null; }
  function words() { var C = camp(); try { return (C && C.staffRules && C.staffRules() && C.staffRules().words) || {}; } catch (e) { return {}; } }
  function fill(t, o) { return String(t || '').replace(/\{(\w+)\}/g, function (m, k) { return o && o[k] != null ? o[k] : m; }); }
  /* his best man (HOME BASE's one pick), else his second (the camp's own speaker), never a man with no face or no name */
  function who() {
    try { var Y = window.BohemiaYourPlace, w = Y && Y.who ? Y.who() : null; if (w && w.look && w.name) return w; } catch (e) {}
    try { if (typeof window.campSpeaker === 'function') { var s = window.campSpeaker(); if (s && s.look && s.name) return { name: String(s.name).toUpperCase(), look: s.look }; } } catch (e) {}
    return null;
  }
  function tell(id, tag, line, kind) {
    var w = who(), T = window.BohemiaMaterials && window.BohemiaMaterials.ten, said = false, posted = false;
    if (!line) return;
    try { if (T && T.say && w) said = !!T.say({ id: id, kind: 'camp', who: w, line: line, tag: tag, prio: 2, ttl: 60 }); } catch (e) {}
    try { if (window.BOHEMIA_FEED && w) { window.BOHEMIA_FEED.push({ who: w.name, txt: line, kind: 'company', draft: true }); posted = true; } } catch (e) {}
    LOG.push({ id: id, kind: kind, tag: tag, line: line, who: w ? w.name : null, look: w ? w.look : null, said: said, posted: posted, at: Date.now() });
    if (LOG.length > 40) LOG.splice(0, LOG.length - 40);
  }
  /* the new place points him to who he can take on now (the coordinator's order on 499(k)): the followers whose way is met, not yet
     with him and whose work the game does (BohemiaCamp.offer: not locked, not hired, not shut), the first two by name and trade */
  function slotWho(C, W) {
    var can = (C.offer ? C.offer() : []).filter(function (o) { return o && !o.hired && !o.locked && !o.soon; }).slice(0, 2);
    if (!can.length) return String(W.slot_none || '');
    var names = can.map(function (o) { return String(o.name || o.word).split(' ')[0] + ', the ' + String(o.word || '').replace(/^THE /, '').toLowerCase() + ','; });   /* 'Dot, the scavenger, would come' */
    var them = can.length > 1 ? 'them' : (C.row && C.row(can[0].id) && C.row(can[0].id).sex === 'f' ? 'her' : 'him');
    return fill(W.slot_who, { names: names.join(' or '), them: them });
  }
  function tick() {
    var C = camp(), R = window.BohemiaRenown, W = words(); if (!C || !C.seen) return;
    if (R && R.band && R.slots) {
      var b = R.band(), up = C.seen('band', b.at);
      if (up.rose) tell('rank:' + b.at, 'OUR NAME', fill(W.rank, { band: String(b.word).toLowerCase() }), 'rank');   /* a short tag: the voice's tag runs under the phone past about 19 letters (seen 11/30) */
      var sl = R.slots(), su = C.seen('slots', sl);
      /* Battle Brothers' Retinue Slot event: only while a place stands empty */
      if (su.rose && (C.retinue ? C.retinue().length : 0) < sl) tell('slot:' + sl, 'BY THE FIRE', String(W.slot || '') + ' ' + slotWho(C, W), 'slot');
    }
    if (C.opened) C.opened().forEach(function (id) {
      var r = (C.row && C.row(id)) || {}, f = r.sex === 'f', wd = (C.WORD && C.WORD[id]) || ('THE ' + String(id).toUpperCase().replace(/_/g, ' '));
      tell('opens:' + id, wd, String(W.opened || '{name} will work for you now.').replace('{word}: ', '').replace('{name}', r.name || id).replace('{him}', f ? 'her' : 'him').replace('{his}', f ? 'her' : 'his'), 'opens');
    });
  }
  /* every two seconds while the map is on the glass (a town's hall and a fight's end tell their own the moment they happen) */
  setInterval(function () { try { if (!document.hidden) tick(); } catch (e) {} }, 2000);
  window.BohemiaCampMoments = { tick: tick, log: function () { return LOG.slice(); }, /* STAFF 4 12/1: one voice for the camp's other moments (the cartographer's pay) */ tell: tell };
})();
