/* ============================================================================
   EYES: EVERY DOOR INTO A FIGHT, MEASURED FROM HIS SEAT (VAMILY rule 502(c), Paolo 11/30: 'I'm just getting a bunch of killers, racking
   them up, getting more and more, and then I'm still facing like one or two enemies').
   An expression for tools/bohemia_eyes_five_killers_on_the_page.js EYES_EVAL (read in the map's own frame after his company and BOTH
   clocks are set): for every way the map hands him a fight, the count it hands the fight and the band the fight's own rules deal from it
   (BohemiaJobDanger.roll: the fight's setup run in the page), with the band's faction, the day it is dressed for and its kinds:
     MAP BANDS   every party on the map (partiesAll), the count the map gives it when he chases it (partySizeOf), the band dealt
     THE ROAD    a hunter that catches him on the road (the road's own count: partyMath('roaming') where he stands)
     A JOB       the job math at one, two and three skulls (partyMath('job')), the band dealt
     (A LAIR is fixed by its file and measured by tools/bohemia_eyes_five_killers.js --bosses; AN EVENT's fights use the road's count)
   node -e "process.stdout.write(require('./tools/bohemia_eyes_every_door.js'))" gives the expression.
   ========================================================================== */
module.exports = `(function () {
  var out = { strength: null, day: loopDay(), at: [city.x, city.y], ready: !!(window.BohemiaJobDanger && BohemiaJobDanger.ready && BohemiaJobDanger.ready()) };
  try { out.strength = BohemiaJobKinds.strength(); } catch (e) { out.strength = String(e); }
  var R = function (party, key) { try { var r = BohemiaJobDanger.roll(party, { key: key }); if (!r || !r.band) return null;
      var k = {}; r.band.forEach(function (b) { k[b] = (k[b] || 0) + 1; }); return { n: r.band.length, faction: r.faction, days: r.days, champ: r.band.filter(function (b) { return /champion/.test(b); }).length, kinds: k }; } catch (e) { return 'THREW ' + String(e).slice(0, 80); } };
  /* MAP BANDS */
  out.map = []; try { var P = partiesAll() || [];
    P.forEach(function (p, i) { if (!p || !p.at) return; var pm = null; try { pm = partyMath('roaming', { x: p.at.x | 0, y: p.at.y | 0 }); } catch (e) {}
      var n = 0; try { n = partySizeOf(p); } catch (e) {}
      out.map.push({ id: p.id, agenda: p.agenda, faction: (p.from && p.from.faction) || null, n: n, roam: pm ? { count: pm.count, days: pm.days, strength: pm.strength } : null,
        dealt: pm ? R({ count: n, faction: 'brigands', days: pm.days, difficulty: pm.difficulty }, 'party:' + p.id) : null }); }); } catch (e) { out.mapErr = String(e).slice(0, 120); }
  /* THE ROAD: a hunter where he stands */
  try { var rm = partyMath('roaming', { x: city.x, y: city.y }); out.road = { count: rm.count, days: rm.days, over: rm.over, dealt: R({ count: rm.count, faction: rm.faction || 'brigands', days: rm.days, difficulty: rm.difficulty }, 'road:eyes') }; } catch (e) { out.road = String(e).slice(0, 120); }
  /* A JOB */
  out.job = [1, 2, 3].map(function (s) { try { var j = partyMath('job', { skulls: s }); return { skulls: s, count: j.count, days: j.days, over: j.over, dealt: R({ count: j.count, faction: 'brigands', days: j.days, difficulty: j.difficulty, over: j.over, skulls: s }, 'contract:eyes:' + s) }; } catch (e) { return String(e).slice(0, 80); } });
  return out;
})()`;
