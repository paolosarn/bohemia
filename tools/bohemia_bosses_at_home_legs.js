/* BOSSES SEVEN 12/12 (VAMILY rule 568(b); Paolo 12/12: 'when we kill bosses, I don't want their little bullshit action trophy like cook
   food, heal quicker on my phone either'). The checks the late bosses' gates share, read off the whole-ladder walk's LADDER_AFTER step
   (tools/bohemia_bosses_the_whole_ladder_11_26_26.js R.after): his help pays AT HIS PLACE, by itself, and nothing of it is on the phone
   or the map. One place, so THE SOIL, THE SEED, THE VAT and THE COLD gates never disagree about what 'at his place' means.
     noBand(A)        no boss control on the phone (no .vb, no verb band) and none on the bosses' API (no verbHere, use, verbBand)
     standsThere(A,r) his thing or his person stands at his place and says his row's home line (a person says it from her own mouth)
     dayPaid(A,r)     a morning away from it: his place put by at least his row's day goods (the wagon moved by them)
     stopNothing(A)   a stop on what he held picks nothing (food 0)
   Each returns true or false; a gate prints its own words and its own planted fails. */
'use strict';
function noBand(A) { return !!A && !!A.band && !A.band.vb && !A.band.band && A.api === false; }
function standsThere(A, row) {
  const H = row && row.verb && row.verb.home, line = H && H.line; if (!A || !line || !A.home0) return false;
  const person = !!(row.verb.hand && row.verb.hand.person);
  return A.home0.listed === true && A.home0.does === line && (!person || A.says === line);
}
function dayPaid(A, row) {
  const H = row && row.verb && row.verb.home; if (!A || !H || !H.day || !A.morning || !A.morning.last) return false;
  const g = A.morning.last.gave || {};
  return Object.keys(H.day).every(k => (H.day[k] | 0) <= 0 || ((g[k] | 0) >= (H.day[k] | 0) && (k !== 'food' || (A.morning.food | 0) >= (H.day[k] | 0))));
}
function stopNothing(A) { return !!A && !!A.held && A.held.marks > 0 && !!A.stop && A.stop.food === 0; }
module.exports = { noBand, standsThere, dayPaid, stopNothing };
