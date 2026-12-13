// ============================================================================
// THE WILD FIGHTS ON WILD GROUND (WILD ONE 12/13/26, VAMILY rule 637(a))
// Paolo 12/13: 'I'm battling and the map tile underneath us is like a bunch of like suburb houses, bro... I thought you had maps
// that were for the outside of Bohemia. So I don't know why I'm still fighting in a suburb city map.'
//
// MEASURED BEFORE (records/BOHEMIA_WILD_ONE_THE_WILD_FIGHTS_ON_WILD_GROUND_12_13_26.md s1, the demo at phone size, a company of six
// at level 7 on day 45): the map's one door read a fight's ground off the valley's own grid, which has no cell past the valley's
// edge, so every fight in the region went to the fight with no district: the roads by Boulder City, the Hoover Dam and the Railroad
// Pass, the lion at Red Rock, the bear at the Mt Charleston lodge, the sloth in Gypsum Cave, a hog band on the open desert: 13 fights
// of 13 out there dealt the city's own blocks (strip, lots, ruin, the suburb's houses).
// NOW this names the wild district a cell past the edge stands on (records/target/bb/wild_ground.json: the region's pass code, a
// place's own ground within near_place blocks) and the ground a road over the rim was cut through; the map's door stamps it on the
// fight (slices/BOHEMIA_CITY_WORLD.html wildGroundStamp) and the fight deals that district's own wild board.
//
//   BohemiaWildGround.at(x, y, W)   -> { district, from: 'region' | 'place' | 'rim', place, street } or null (a valley cell, as it was)
//        W = { n: the valley's size, tile(x, y): the valley's record or null, pass(x, y): the region's code, places: [{ name, x, y }] }
//   BohemiaWildGround.cityKinds()   -> the block families of the city and its suburbs (the gate's list)
//   BohemiaWildGround.data() / set(d) / ready()
// node: require('./bohemia_wild_ground.js')   gate: gates/the_wild_fights_on_wild_ground_gate.js
// ============================================================================
(function (root) {
  'use strict';
  var D = null, NODE = (typeof module !== 'undefined' && module.exports && typeof require !== 'undefined');
  if (NODE) {
    try { D = JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '../records/target/bb/wild_ground.json'), 'utf8')); } catch (e) {}
  } else if (typeof fetch !== 'undefined') {
    try { fetch('../records/target/bb/wild_ground.json').then(function (r) { return r.json(); }).then(function (j) { D = j; }).catch(function () {}); } catch (e) {}
  }
  function inValley(x, y, n) { return x >= 0 && y >= 0 && x < n && y < n; }
  function own(o, k) { return o && Object.prototype.hasOwnProperty.call(o, k) && k.charAt(0) !== '_' ? o[k] : null; }
  /* the way a road out there runs: the road codes either side of it */
  function streetOf(x, y, W) {
    if (!W.pass) return null;
    var r = function (a, b) { try { return W.pass(a, b) === 1; } catch (e) { return false; } };
    var ew = (r(x - 1, y) ? 1 : 0) + (r(x + 1, y) ? 1 : 0), ns = (r(x, y - 1) ? 1 : 0) + (r(x, y + 1) ? 1 : 0);
    if (!ew && !ns) return null;
    var way = ew >= ns ? 'ew' : 'ns';
    return { way: way, ends: way === 'ew' ? (r(x - 1, y) ? 1 : 0) | (r(x + 1, y) ? 2 : 0) : (r(x, y - 1) ? 1 : 0) | (r(x, y + 1) ? 2 : 0), mouths: 0, road: 'region' };
  }
  function at(x, y, W) {
    if (!D || !W) return null;
    x = x | 0; y = y | 0;
    var n = W.n | 0, wild = (D.wild_districts && D.wild_districts.list) || [];
    if (n > 0 && inValley(x, y, n)) {
      /* the valley's own cell: only a road out over the rim (the region cut it through a mountain or the desert, slices/bohemia_region.js
         passWas) fights on the ground it was cut through; every other valley cell is the valley's, as it was */
      var t = null; try { t = W.tile ? W.tile(x, y) : null; } catch (e) { t = null; }
      if (t && t.passWas && wild.indexOf(t.passWas) >= 0) return { district: t.passWas, from: 'rim', place: null, street: null };
      return null;
    }
    /* past the edge: a place's own ground first (the nearest within near_place blocks), else the region's own code */
    var near = +D.near_place || 0, best = null, bd = Infinity;
    (W.places || []).forEach(function (p) {
      if (!p || !p.name) return; var g = own(D.places, String(p.name).toUpperCase()); if (!g) return;
      var d = Math.max(Math.abs((p.x | 0) - x), Math.abs((p.y | 0) - y)); if (d <= near && d < bd) { bd = d; best = { name: String(p.name).toUpperCase(), district: g }; }
    });
    var code = null; try { code = W.pass ? W.pass(x, y) : null; } catch (e) { code = null; }
    var street = code === 1 ? streetOf(x, y, W) : null;
    if (best) return { district: best.district, from: 'place', place: best.name, street: street, code: code };
    var d0 = own(D.by_pass, String(code == null ? 0 : code)) || own(D.by_pass, '0') || 'desert';
    return { district: d0, from: 'region', place: null, street: street, code: code };
  }
  function cityKinds() { return ((D && D.city_kinds && D.city_kinds.list) || []).slice(); }
  var api = { at: at, cityKinds: cityKinds, inValley: inValley,
    data: function () { return D; }, set: function (d) { if (d) D = d; }, ready: function () { return !!D; } };
  if (NODE) module.exports = api; else root.BohemiaWildGround = api;
})(typeof window !== 'undefined' ? window : this);
