#!/usr/bin/env node
/* THE PUBLISH LIST (PLUMBER 5, 11/6/26, rule 411's round: the site is too big).
 *
 *   THE SITE PUBLISHES WHAT THE PAGES LOAD, AND NOTHING ELSE.
 *
 * MEASURED 11/6 BEFORE THIS: .github/workflows/pages.yml copied slices/, engine/ and records/target/
 * WHOLE: 1,858 MB in 32,040 files. GitHub Pages documents a 1 GB limit for a published site and a
 * 10-minute deploy timeout, and the pipe was already breaking: 3 of the last 8 `pages` runs failed
 * (4270, 4272, 4274), each one dying at actions/deploy-pages after 12 to 13 minutes, while the good
 * ones took 4 to 5. The biggest folder, slices/vote (342 MB), is the VOTE tab's history: of its 938
 * cards he has judged 763 and the triage hides 142 more, and a judged card is never drawn again
 * (the tab's own line: 'A VOTE CONSUMES. This line is the whole law.'). 36 cards were on his screen.
 *
 * WHAT IS PUBLISHED, AND WHY EACH RULE:
 *   1. THE DOORS (ENTRIES): the alpha (the one link), the demo (its own link), the VOTE tab, and the
 *      service worker the alpha registers. Nothing else is a door: the repo names no other live URL.
 *   2. EVERYTHING A PUBLISHED TEXT FILE NAMES, followed to the end. Every run of path characters in a
 *      published .html/.js/.json/.css/.txt is read as a path from three places (the file's own folder,
 *      slices/ because a script's URLs resolve against its PAGE, and the repo root); a hit on a real
 *      file publishes it, and a text file it publishes is read the same way. Comments are read too, on
 *      purpose: measured, blanking them saves 16 MB of 821 and one wrong guess by a home-made parser
 *      would 404 a real file on his phone.
 *   3. A FOLDER THE CODE BUILDS NAMES IN SHIPS WHOLE. When a published file names a FOLDER
 *      ('fight_rig/' + kind, '../records/target/character/barber/' + look + '/rig_' + turn), no
 *      reader can know the names, so every file under it ships. The three roots themselves (and
 *      records/) are never taken whole by this rule, or rule 3 would undo the list.
 *   4. THE VOTE REGISTRY IS READ THE WAY THE TAB READS IT. The registry is 1.2 MB of history and
 *      names 2,600 paths, most of them in a judged card or a card's notes. The tab draws a card only
 *      when it is NOT judged in the registry and its triage tag is not green or gray, and then loads
 *      exactly show.src and show.first (slices/BOHEMIA_VOTE_TAB.html, build() and draw()). Those, and
 *      what they name, are published; a card a lane registers next round is published by the next
 *      deploy, because this list is computed AT DEPLOY from the committed tree.
 *
 * NOTHING IS DELETED FROM THE REPO. A file this list leaves out is exactly where it was; it is simply
 * not copied into the site. A page that names a file outside the three roots is the publish gate's
 * red (gates/pages_publish_gate.js), as it always was.
 *
 *   node tools/bohemia_publish_list.js              the summary: files, MB, the biggest folders
 *   node tools/bohemia_publish_list.js --list       every published path, one a line
 *   node tools/bohemia_publish_list.js --why <path> the chain of files that publishes it
 *   node tools/bohemia_publish_list.js --copy _site copy the list into a site folder (the deploy)
 *   require('./tools/bohemia_publish_list.js').compute() -> { files, size, why, folders }
 */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.dirname(__dirname);

/* THE FOLDERS A PAGE MAY LOAD FROM. _config.yml keeps these and excludes everything else at the top,
   and gates/pages_publish_gate.js binds the two. */
const ROOTS = ['slices', 'engine', 'records/target'];
const ENTRIES = ['slices/BOHEMIA_ALPHA_0_9.html', 'slices/BOHEMIA_DEMO.html', 'slices/BOHEMIA_VOTE_TAB.html', 'slices/sw.js'];
const REGISTRY = 'records/target/BOHEMIA_VOTE_REGISTRY.json';
const TRIAGE = 'records/target/BOHEMIA_VOTE_TRIAGE.json';
const TEXT = /\.(html?|m?js|json|css|txt|svg|webmanifest)$/i;
const NEVER_WHOLE = new Set(['slices', 'engine', 'records', 'records/target']);
/* rule 5 (PLUMBER 8, 11/11/26, ask row 563: PAGES PUBLISH red on main, the list at 912.7 MB over its 900 cap):
   A FILE A PAGE NAMES BUT NEVER LOADS IS NOT PUBLISHED, and only by name here, each with the code that proves it.
   slices/BOHEMIA_RUN_CURRENT.html (21.5 MB): the alpha names it as runFrame's data-src, and nothing ever promotes it:
   the RUN tab routes to the city panel (the shell's '(t.dataset.p==='run') ? 'city'') and the tab loader reads the
   panel it SHOWS (__THE_RUN_SLICE_IS_NOT_DOWNLOADED__), and no line sets runFrame.src. Measured on the demo, after
   the door and after the RUN tab: runFrame src null, 0 loads. The serve-only gate (the_site_serves_what_the_game_
   loads_gate.js L2) presses every tab on a server that answers only this list, so the day a tab loads it, that is red. */
/* (PLUMBER 8, 11/22/26, PAGES PUBLISH red again: 913 MB of its 900 MB cap, COOK FIVE and BESTIARY with art waiting for room)
   slices/BOHEMIA_VOTE_CURRENT.html (6.5 MB): named only in a comment, the alpha's (and so the demo's) note that the VOTE tab no longer
   points at it (__THE_ONE_VOTE_TAB__, 9/14: 'untouched on disk and stays as an archive'); the tab loads BOHEMIA_VOTE_TAB.html.
   records/target/BOHEMIA_STYLE_GUIDE.json (and so the 14 MB of reference pictures only it names: COOK2_ONE_REAL_STREET.webp, the
   direction_style_guide boards, the master rig's two DIRECTION sheets): DIRECTION's bible, a data file no published page or script
   reads (no published code names STYLE_GUIDE or style_guide, measured on the list); it is published only because the crew's rig and
   portrait notes name it as where their numbers came from. The serve-only gate's L2 presses every tab on a server that answers only
   this list, so the day a page loads one of them, that is red. */
const NOT_LOADED = new Set(['slices/BOHEMIA_RUN_CURRENT.html', 'slices/BOHEMIA_VOTE_CURRENT.html', 'records/target/BOHEMIA_STYLE_GUIDE.json']);
/* rule 6 (PLUMBER 8, 11/14/26, the coordinator's rule 447 round: 'get the published set well under the cap, aim under 800'):
   INSIDE A FOLDER TAKEN WHOLE (rule 3), A KIND OF FILE NO CODE BUILDS A NAME FOR IS NOT PUBLISHED. Each kind is listed here with
   every loader that builds names in its folder, and a TELL: the text that would appear in a published code file the day one starts
   building that kind. gates/pages_publish_gate.js reads every published code file for each tell, and a hit is red (so a loader
   that starts asking for one of these files cannot ship a 404). A file a published text names EXACTLY is still published (rule 2). */
/* THE SHEET SHIPS ONCE (PLUMBER 14 B, 12/4/26, rule 512(c)): which of the fight's look and gun sheets have a FRESH atlas: the packer's
   index (slices/fight_rig/packed/index.json, tools/bohemia_run_the_sheets_packed.py) says the bytes it was cut from, the sheet on the
   disk has those bytes, its table says the same and its atlas is there. One answer for the list (PACKED_WHOLE, below: a fresh sheet does
   not ship whole) and for the site's own copy of the index (siteCopy: the published index says which sheets ship whole, so the game on
   the site asks nothing; run from the repo, it asks each sheet's size as it always has) */
const FIGHT_IX = 'slices/fight_rig/packed/index.json';
function fightFresh() {
  const fresh = [], stale = [];
  let ix = {}; try { ix = JSON.parse(fs.readFileSync(path.join(ROOT, FIGHT_IX), 'utf8')).sheets || {}; } catch (e) {}
  for (const n in ix) {
    let ok = false;
    try { const m = JSON.parse(fs.readFileSync(path.join(ROOT, 'slices/fight_rig/packed', n.replace(/\.[a-z]+$/i, '') + '.json'), 'utf8'));
      ok = fs.statSync(path.join(ROOT, 'slices/fight_rig', n)).size === ix[n].bytes && m.bytes === ix[n].bytes && !!m.atlas && fs.existsSync(path.join(ROOT, 'slices/fight_rig/packed', m.atlas)); } catch (e) {}
    (ok ? fresh : stale).push(n);
  }
  return { fresh: fresh.sort(), stale: stale.sort() };
}
/* a file the deploy publishes CHANGED (the copy and every server that plays the site as the deploy builds it read this): the fight's
   atlas index carries 'site', the sheets that ship whole on the site (their atlas is stale) and so are drawn whole; every other sheet
   in the index is drawn from its atlas with nothing asked. null: the file is copied as it is */
function siteCopy(rel) {
  if (rel !== FIGHT_IX) return null;
  let j; try { j = JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8')); } catch (e) { return null; }
  const F = fightFresh();
  j.site = { _what: "THE SHEET SHIPS ONCE (tools/bohemia_publish_list.js siteCopy, written by the deploy, never in the repo): on the published site a sheet listed in 'whole' ships whole (its atlas is stale) and is drawn whole; every other sheet in this index ships as its atlas only, and is drawn from it with no size asked",
    whole: F.stale };
  return JSON.stringify(j);
}
const DEAD_KINDS = [
  { dir: 'records/target/character/barber', kind: /\/(rig|portrait)\.json$/, tell: /(^|[^\w.])(rig|portrait)\.json/,
    why: "the build's sidecars: its four loaders build only <look>/face/<key>_<64|128>.png (engine/bohemia_crew_faces.js), <look>/rig_<turn>.png (engine/bohemia_rig_bodies.js) and <look>/rig_portrait_S.png (engine/bohemia_main_man.js); engine/bohemia_people_mix.js names the folder in a src note" },
  { dir: 'records/target/character/barber', kind: /\/rig_portrait_S[EW]\.png$/, tell: /rig_portrait_(S[EW]|['"`]\s*\+|\$\{)/,
    why: "the side portraits: the one loader of a barber portrait (engine/bohemia_main_man.js) asks for rig_portrait_S.png by its whole name" },
  { dir: 'records/target/portrait/rig/crew', kind: /\/(rig|portrait)\.json$/, tell: /(^|[^\w.])(rig|portrait)\.json/,
    why: "PORTRAIT's sidecars for the crew's renders: the folder's one loader (engine/bohemia_rig_bodies.js) builds <look>/rig_<turn>.png and reads no sidecar" },
  { dir: 'records/target/portrait/rig/crew', kind: /\/((raw|obj|id|rigobj|rigid|shadow)_(S|SE|E|NE|N|NW|W|SW)|calibration_(cube|sphere))\.png$/,
    tell: /(['"`\/])(raw|obj|id|rigobj|rigid|shadow)_(S|SE|E|NE|N|NW|W|SW)\b|calibration_(cube|sphere)|(raw|obj|rigobj|rigid|shadow)_['"`]\s*\+/,
    why: "PORTRAIT's render passes for each crew look (the raw, object, id, rig-object, rig-id and shadow passes a turn, the calibration cube and sphere; 4.1 MB, PLUMBER 8 11/18): the folder's one loader (engine/bohemia_rig_bodies.js) builds <look>/rig_<turn>.png only" },
  { dir: 'records/target/portrait/rig/crew', kind: /\/(raw|rig)_portrait_[^/]*\.png$/, tell: /raw_portrait|portrait\/rig\/crew[^\n]*rig_portrait/,
    why: "PORTRAIT's renders of the crew's faces: the folder's one loader (engine/bohemia_rig_bodies.js) builds <look>/rig_<turn>.png, the turns S SE E NE N NW W SW" },
  { dir: 'records/target/master_rig', kind: /\/(cook_trailer|cook_camp_trailer|cook_cart|truck)\/((raw|id|rigid|rigobj|shadow)_(S|SE|E|NE|N|NW|W|SW)\.png|calibration_(cube|sphere)\.png|calibration\.json|rig\.json|camp_trailer\.glb|rig_S\.look\.png|rig_S\.loop\.jsonl)$/,
    tell: /(['"`\/])(raw|id|rigid|rigobj|shadow)_(S|SE|E|NE|N|NW|W|SW)\b|calibration_(cube|sphere)|(raw|id|rigid|rigobj|shadow)_['"`]\s*\+|(^|[^\w.])rig\.json|camp_trailer\.glb|rig_S\.look|loop\.jsonl/,
    why: "COOK's camp renders' passes (COOK SEVEN 11/27, rule 482(c), measured: 112 files, 6.18 MB): the camp's loaders (slices/bohemia_camp_look.js, slices/bohemia_camp_map.js, the fight's CAMP_RIG) build only cook_cart/ and truck/ rig_<turn>.png; the trailers are not drawn (camp_look: 'drawn when COOK cuts a camp trailer'), and the raw, id, rig-id, rig-object and shadow passes, the calibration cube and sphere, rig.json, the .glb and the loop's look are the rig's working files" },
  /* COOK SEVEN, 11/27/26 (rule 482(c), PAGES PUBLISH at 898 MB of 900 after BUILD 11/27zz THE FIRE STATION, twenty-one insides still to
     draw): COOK's building renders (records/target/master_rig/cook_bld_<house>/rig_S.png, 22 files, 29.55 MB) shipped only because the
     street board's data (slices/fight_ground/street_board/street_board.json and storeys.json) names each in a house's 'rig' key, saying
     where its picture was cut from. No published code reads that key or names a cook_bld_ folder (measured: the houses' readers,
     slices/bohemia_street_board.js, bohemia_map_houses.js, bohemia_freeway_boards.js, engine/bohemia_fight_kinds.js and the city and fight
     pages, draw each house from its 'src' under slices/fight_ground/); the only master_rig folders code loads are cook_cart/ and truck/ */
  /* COOK SEVEN, 12/2/26 (rule 482(c), PAGES PUBLISH at 904 MB of 900 after BUILD 12/2b THE BALLPARK): three more kinds of COOK's own that
     nothing loads, 5.39 MB. (1) The camp trailers' turns (master_rig/cook_trailer/ and cook_camp_trailer/ rig_<turn>.png, 2.85 MB): taken
     whole because slices/camp_two/kit.json names the folders ('trailer_rig', 'camp_trailer_rig'); no published code names either key or
     folder (measured: the camp's loaders build cook_cart/ and truck/ only). (2) The street board's dressing renders (master_rig/cook_container/
     and cook_heap/ rig_<turn>.png, 0.47 MB): named only in dressing.json's 'rig' key, where a piece was cut from, as the houses' were.
     (3) COOK THREE's render passes for the people it rigged (records/target/cook3/rig/<look>/ raw_, id_ and the raw walk keys, 2.07 MB):
     taken whole because BOHEMIA_RIG_PEOPLE.json names each look's folder; the folder's loader builds <look>/rig_<turn>.png only. */
  { dir: 'records/target/master_rig', kind: /\/(cook_trailer|cook_camp_trailer)\/rig_[^/]*\.png$/, tell: /cook_trailer|camp_trailer|trailer_rig/,
    why: "the camp trailers' turns: named only by camp_two/kit.json's folder keys; the camp's loaders build cook_cart/ and truck/ only" },
  { dir: 'records/target/master_rig', kind: /\/(cook_container|cook_heap)\/rig_[^/]*\.png$/, tell: /cook_container|cook_heap/,
    why: "the street board's dressing renders: named only by dressing.json's 'rig' key, where each piece was cut from" },
  { dir: 'records/target/cook3/rig', kind: /\/((raw|obj|id|rigobj|rigid|shadow)_[^/]*|calibration_(cube|sphere))\.png$/,
    tell: /(['"`\/])(raw|obj|id|rigobj|rigid|shadow)_(S|SE|E|NE|N|NW|W|SW)\b|calibration_(cube|sphere)|(raw|obj|rigobj|rigid|shadow)_['"`]\s*\+|raw_Anim|cook3\/rig\/[^'"`\s]*\/(raw|id)_/,
    why: "COOK THREE's render passes: the folder's loader builds <look>/rig_<turn>.png and reads no pass" },
  { dir: 'records/target/master_rig', kind: /\/cook_bld_[^/]*\/rig_S\.png$/, tell: /cook_bld_/,
    why: "COOK's building renders, named only by the street board's data as where each house was cut from ('rig'); every house is drawn from its 'src' under slices/fight_ground/, and no code names a cook_bld_ folder" },
  /* CHARACTER 3, 11/27/26 (ask row 769, PAGES PUBLISH at 910 MB of 900 after BUILD 11/27u THE MAP'S PEOPLE ARE PACKED): the walk renders
     a look is baked from (rig_Anim_<take>_<turn>_k<key>.png, 5.5 MB in the gangs' and the barber's folders): the map draws its walks from
     slices/rig_mix and BOHEMIA_RIG_CAST, the fight from slices/fight_rig; the one loader of these folders (engine/bohemia_rig_bodies.js)
     builds <look>/rig_<turn>.png, the eight turns; engine/bohemia_people_mix.js names the kind only in its src note */
  { dir: 'records/target/character', kind: /\/rig_Anim_[^/]*\.png$/, tell: /rig_Anim_['"`]|rig_Anim_[^<\s'"`]*['"`]\s*\+|rig_Anim_[^\s'"`]*\$\{|['"`]Anim_['"`]?\s*\+/,
    why: "the walk renders a look is baked from: the map and the fight draw their walks from the baked sheets (slices/rig_mix, BOHEMIA_RIG_CAST, slices/fight_rig); the folder's one loader builds <look>/rig_<turn>.png" },
  /* CHARACTER 4, 11/27/26 (rule 482(c); PAGES PUBLISH at 897 MB of 900 before the champions' six fight sheets): the wardrobe's
     catalogue stills, every garment, top and hat on the barber's mannequin (records/target/character/barber/base_*, outer_*, hat_*;
     1,649 files, 12.9 MB), made for the garment cards he judged in VOTE. The folder's loaders build only a rolled man's look
     (engine/bohemia_rig_bodies.js and engine/bohemia_crew_faces.js: person_<id>, his stills and face) and the barber's chair's parts
     (engine/bohemia_main_man.js: a cut, beard_, mark_ and face_ portrait, never a garment or a hat); no published code names one */
  { dir: 'records/target/character/barber', kind: /\/(base|outer|hat)_[^/]+\//, tell: /character\/barber\/(base|outer|hat)_|['"`](base|outer|hat)_['"`]\s*\+/,
    why: "the wardrobe's catalogue stills (a garment or a hat on the barber's mannequin): the folder's loaders build person_<id> looks and the barber's cut, beard_, mark_ and face_ portraits, never a garment's" },
  /* CHARACTER 3, 11/27/26, the same round: a map people sheet whose atlas is fresh (slices/rig_mix_packed/index.json's bytes equal the
     sheet's) is drawn from the atlas, so the whole sheet does not ship; the map reads a whole sheet the site does not have (its size
     asked, a 404) as 'the atlas is fresh' (__THE_MAPS_PEOPLE_ARE_PACKED__). A sheet re-rendered since its pack is not fresh and ships
     whole, as the map then draws it. A page that names one exactly still publishes it (rule 2). */
  { dir: 'slices/rig_mix', kind: (function () {
      const fresh = new Set();
      try { const ix = JSON.parse(fs.readFileSync(path.join(ROOT, 'slices/rig_mix_packed/index.json'), 'utf8')).sheets || {};
        for (const n in ix) { const f = n + '.png'; if (!/^rig_mix\//.test(n)) continue;
          try { if (fs.statSync(path.join(ROOT, 'slices', f)).size === ix[n].bytes && fs.existsSync(path.join(ROOT, 'slices/rig_mix_packed', ix[n].stem + '.png'))) fresh.add('slices/' + f); } catch (e) {} } } catch (e) {}
      return { test: (f) => fresh.has(f), toString: () => 'a sheet with a fresh atlas (' + fresh.size + ')', size: fresh.size };
    })(), tell: /rig_mix\/['"`]\s*\+[^;\n]*['"`]\.png['"`]|rig_mix\/[A-Za-z0-9_]+\.png/,
    why: "the map's people sheets whose atlas is fresh: the map draws them from slices/rig_mix_packed and reads a missing whole sheet as the atlas being fresh" },
  /* PLUMBER 12, 12/2/26 (PAGES PUBLISH at 900.13 MB of 900 on main after the 12/2 VOTE cards): his place's proof renders, every lot seen
     from every camera (records/target/home_settlement/gate/gate_cam<n>_<shape>_lot<k>.png and _all, 78 files, 3.6 MB), taken whole
     because his place's two loaders name the folder (BOHEMIA_SETTLEMENT_SCREEN.html HF_BASE, BOHEMIA_YOUR_SETTLEMENT.html BASE); they
     build manifest.json, plates/ and plates_hi/, near/ and near_hi/, pieces/ and pieces_hi/ only, and the one reader of these is
     gates/home_settlement_gate.py, on the disk */
  { dir: 'records/target/home_settlement', kind: /\/gate\/gate_cam\d+_(wide|tall)_(lot\d+|all)\.png$/, tell: /gate_cam|home_settlement\/gate\//,
    why: "his place's proof renders (every lot from every camera): the loaders build manifest.json, plates, near and pieces only; the home settlement gate reads these from the disk" },
  /* HOME BASE 7, 12/4/26 (rule 482(c); PAGES PUBLISH at 900.9 MB of 900 on main before BUILD 12/4zc's card): (1) his place's two dead
     cameras. Paolo 11/28 (ask row 788): 'one camera angle from that angle from now on'; the screen builds every plate, near and piece name
     from HF.cam, which is HF_CAM (1) every frame (BOHEMIA_SETTLEMENT_SCREEN.html homeFeedLoop, homeFeedWarm's cams = [HF_CAM]); the 11/3
     camera page that cut between three (BOHEMIA_YOUR_SETTLEMENT.html) is judged and not published. CAM 2 and CAM 3's plates, near frames
     and pieces, 1,512 files, 1.11 MB, stay on the disk for the pipeline and home_settlement_gate.py. (2) the old VOTE stills in the folder
     (vote_*.webp): a card that still shows one names it exactly and it still ships (rule 2: vote_intimate.webp); vote_all_twelve's card is
     judged, 0.53 MB. THE TELL: a published page that names a second camera (HF_CAM set past 1, or a cam2 / cam3 name written out) */
  { dir: 'records/target/home_settlement', kind: /\/(plates\/block_cam[23]_|near\/cam[23]_|pieces\/[^/]*_cam[23]_)[^/]*\.png$/, tell: /HF_CAM\s*=\s*[2-9]|block_cam[23]_|near\/cam[23]_|_cam[23]_(tall|wide)/,
    why: "his place's second and third cameras: one camera since 11/28 (HF_CAM = 1, the screen builds every name from it); the pipeline and the home settlement gate read them on the disk" },
  /* PLUMBER 14, 12/4/26 (rule 512(c), SMALL, LIGHT, ANYWHERE; PAGES PUBLISH at 904 MB of its 900 on main 5092185be): THE FUTURES BOARDS.
     Every fight block drawn twice more for acts two and three, the block grown back (block_<kind>_<n>_reclaimed.webp) and the block fallen
     (_raided), 88 files under slices/fight_ground/ and 4 under kit_street/onboard/, 42.8 MB. They ship because fight_ground.json lists them
     ('futures': { reclaimed, raided }, its key: 'swap blocks[id].src for futures[state].blocks[id]') and because the city page takes the
     folder whole. NO PUBLISHED PAGE OR SCRIPT READS THEM (measured on the list: 0 code files name 'futures', '_raided' or '_reclaimed';
     the fight draws G.blocks[n].src and the street board's srcs, the map's look builds 'block_' + k + '_' + v + '.webp'). Only the
     offline cooks read the key (tools/bohemia_combat2_the_future_boards_cook_10_9_26.py and its kin). And rule 510 (Paolo 12/4): ONE ACT,
     'the art is made once, not three times'. They stay on the disk, the cooks' source; the day a page starts swapping a block for its
     future (the tell), the publish gate is red before a deploy can 404 it. */
  { dir: 'slices/fight_ground', kind: /_(raided|reclaimed)\.webp$/, tell: /\bfutures\b|_raided\b|_reclaimed\b|['"`]_(raided|reclaimed)['"`]/,
    why: "the fight blocks' act-two and act-three futures (reclaimed, raided): listed by fight_ground.json's futures key, which no published code reads; one act (rule 510)" },
  /* PLUMBER 14 B, 12/4/26 (rule 512(c), SMALL, LIGHT, ANYWHERE; THE WEIGHT: the site 857 MB of its 870 line, lanes still adding art):
     THE SHEET SHIPS ONCE (PACKED_WHOLE). Every look and gun sheet of the fight ships twice: whole (slices/fight_rig/<name>.webp, 72.3 MB)
     and as its atlas (slices/fight_rig/packed/, 70.7 MB: the same pixels cut to the box they fill, RUN 10/25). The fight draws the atlas;
     every other screen that drew a whole sheet now reads it through one reader (slices/bohemia_sheets.js: the town's leader and hires,
     the scavenge, the pit's foes, the camp's dog, the map's beasts and their kills). Both readers use an atlas only when it was cut from
     the sheet on the server now (its byte size, one HEAD) or the server has no whole sheet (a 404). So a sheet whose atlas is FRESH (the
     index's bytes equal the sheet's, its table says the same, its atlas is there) does not ship whole; one re-rendered and not re-cut
     ships whole and is drawn whole, as before. A page that names one exactly still publishes it (rule 2). THE TELL: a published page
     that sets a picture's address to a built fight_rig/ name outside the reader (not an atlas; not the staff carts' and the map's
     caravans' loaders, for which no atlas is cut) */
  { dir: 'slices/fight_rig', kind: (function () {
      const fresh = new Set(fightFresh().fresh.map(n => 'slices/fight_rig/' + n));
      return { test: (f) => fresh.has(f), toString: () => 'a fight sheet with a fresh atlas (' + fresh.size + ')', size: fresh.size };
    })(), tell: { test: (t) => {
      const RE = /^.*\.src\s*=\s*[^;\n]*['"`]fight_rig\/['"`]\s*\)?\s*\+.*$/gm; let m;
      while ((m = RE.exec(String(t)))) if (!/fight_rig\/packed\/|fight_rig\/(map_caravan_|staff_cart)|function (campCartIm|mapCampIm)\b/.test(m[0])) return true;
      return false; }, toString: () => "a picture's address set to a built 'fight_rig/' name outside slices/bohemia_sheets.js" },
    why: "the fight's look and gun sheets whose atlas is fresh: every screen draws them from slices/fight_rig/packed (the fight's own reader, slices/bohemia_sheets.js for the rest) and reads a missing whole sheet as the atlas being fresh" },
  { dir: 'records/target/home_settlement', kind: (function () {   /* a still a card the VOTE tab can still draw is never one of these */
      const shown = new Set();
      try { (shownCards(fs.readFileSync(path.join(ROOT, REGISTRY), 'utf8')) || []).forEach(it => ['src', 'first'].forEach(k => { const v = it.show && it.show[k]; if (v) shown.add(path.posix.normalize(path.posix.join('slices', v))); })); } catch (e) {}
      return { test: (f) => /\/vote_[^/]*\.webp$/.test(f) && !shown.has(f), toString: () => 'an old VOTE still no card shows', size: shown.size };
    })(), tell: /home_settlement\/vote_|['"`]vote_['"`]\s*\+/,
    why: "his place's old VOTE stills whose cards are judged: no code builds the name; a card still shown keeps its still" },
];
/* and rule 3 does not take a folder whole that the code names only in prose (a path in a comment broken at the line's end) */
const NOT_WHOLE = new Map([
  ['records/target/animation', "named only in comments that say where a sheet's numbers came from (slices/BOHEMIA_ROSTER_SCREEN.html 'MEASURED FIRST ... records/target/animation/', engine/bohemia_idles.js 'the source records/target/animation/'): ANIMATION's measurement shots and sources"],
  ['slices/settlement_people', "named only in slices/BOHEMIA_SETTLEMENT_SCREEN.html's comment 'ANIMATION's flat sheets (slices/settlement_people) are not drawn here any more'"],
  /* PLUMBER 14 C 12/5 (rule 512(c)), CAUGHT BY THE WEIGHT S2 THE ROUND IT LANDED: SOUNDS FIVE's engine/bohemia_decode.js (BUILD 12/5h) says
     'vote/songs/' in a comment, and the whole folder went up: 69 recordings, 16.7 MB (the site 792 -> 809 MB with the round's other
     ships). The songs the game plays are named one by one (the list published none of these before 12/5h, and the code with its comments
     stripped names the folder nowhere: measured with the folder rule reading code only, the only other losses were three town pictures
     the alpha builds as 'map_towns/BOHEMIA_TOWN_IN_GROUND_' + kind, which is why the rule cannot simply skip comments yet) */
  ['slices/vote/songs', "named only in engine/bohemia_decode.js's comment 'vote/songs/ a phone has decoded them at 24 kHz since 10/25'; the songs the game plays are named one by one"],
]);
const deadKind = (f) => DEAD_KINDS.some(k => f.startsWith(k.dir + '/') && k.kind.test(f));
const TOKEN = /[A-Za-z0-9_\-.\/%~]{3,}/g;
/* rule 3 reads CODE only: names are built in a page or a script. A data file that names a folder is almost always
   saying where a thing came from ("src": "records/target/master_rig/..."), and measured, one such line in the style
   guide took 115 MB nobody loads; the files a data file names exactly are still published (rule 2). */
const CODE = /\.(html?|m?js)$/i;
const EXT = ['.json', '.png', '.webp', '.js', '.html', '.mp3', '.wav', '.ogg', '.jpg', '.css', '.txt'];

function walk(dir, out) {
  let ents; try { ents = fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true }); } catch (_) { return; }
  for (const e of ents) {
    if (e.name === '.git' || e.name === 'node_modules') continue;
    const p = dir + '/' + e.name;
    if (e.isDirectory()) walk(p, out); else if (e.isFile()) out.push(p);
  }
}

/* the cards the VOTE tab can draw: not judged in the registry, triage not green or gray */
function shownCards(txt) {
  let reg, tri = {};
  try { reg = JSON.parse(txt); } catch (_) { return null; }
  try { tri = JSON.parse(fs.readFileSync(path.join(ROOT, TRIAGE), 'utf8')) || {}; } catch (_) {}
  const judged = new Set(((reg && reg.verdicts) || []).map(v => v && v.id));
  const out = [];
  for (const it of (reg && reg.items) || []) {
    if (!it || !it.id || judged.has(it.id)) continue;
    const t = tri.tags && tri.tags[it.id], tag = t && t.tag ? String(t.tag).toLowerCase() : '';
    if (tag === 'green' || tag === 'gray' || tag === 'grey') continue;
    out.push(it);
  }
  return out;
}

function compute() {
  const all = [];
  for (const r of ROOTS) walk(r, all);
  const FILE = new Set(all);
  const DIR = new Set();
  for (const f of all) { let d = path.posix.dirname(f); while (d !== '.' && !DIR.has(d)) { DIR.add(d); d = path.posix.dirname(d); } }
  /* WEAK: a file published only because its folder ships whole (rule 3), or named only by such a file. It is read
     for the files it names (a loader may fetch it and follow it), but a folder it names is NOT taken whole: the chain
     of maybes stops at one step. Measured: without this stop, a sidecar rig.json in the barber's folder names the style
     guide, the style guide names records/target/master_rig/, and 115 MB nobody loads ships with it. A weak file that a
     strong one names later turns strong and is read again. */
  const keep = new Set(), why = new Map(), whole = new Map(), taken = new Set(), weak = new Set(), queue = [];
  const add = (f, from, isWeak) => {
    if (NOT_LOADED.has(f)) return;
    if (isWeak && deadKind(f)) return;   /* rule 6 */
    if (keep.has(f)) { if (!isWeak && weak.has(f)) { weak.delete(f); why.set(f, from); if (TEXT.test(f)) queue.push(f); } return; }
    keep.add(f); why.set(f, from); if (isWeak) weak.add(f); if (TEXT.test(f)) queue.push(f);
  };
  for (const e of ENTRIES) if (FILE.has(e)) add(e, 'a door', false);
  while (queue.length) {
    const f = queue.shift();
    const isWeak = weak.has(f);
    let txt; try { txt = fs.readFileSync(path.join(ROOT, f), 'utf8'); } catch (_) { continue; }
    if (f === REGISTRY) {
      const cards = shownCards(txt);
      if (cards) txt = cards.map(it => [it.show && it.show.src, it.show && it.show.first].filter(Boolean).join('\n')).join('\n');
    }
    const bases = [path.posix.dirname(f), 'slices', '.'];
    /* rule 3 in a DATA file: a string value that is a folder and nothing else ("trailer_rig": "../records/target/
       master_rig/cook_trailer/", which bohemia_camp_look.js builds names under) is a loader's base, taken whole */
    if (!isWeak && !CODE.test(f) && /\.json$/i.test(f)) {
      const SV = /"((?:[^"\\\n]|\\.){3,300})"/g; let v;
      while ((v = SV.exec(txt))) {
        const val = v[1];
        if (!/^[A-Za-z0-9_\-.\/%~]+$/.test(val) || !val.includes('/')) continue;
        for (const b of bases) {
          const p = path.posix.normalize(path.posix.join(b, val.replace(/^\.\//, '').replace(/\/+$/, '')));
          if (!p.startsWith('..') && DIR.has(p) && !NEVER_WHOLE.has(p) && !NOT_WHOLE.has(p) && !whole.has(p)) whole.set(p, f);
        }
      }
    }
    const seen = new Set();
    let m; TOKEN.lastIndex = 0;
    while ((m = TOKEN.exec(txt))) {
      const raw = m[0];
      if (seen.has(raw)) continue;
      seen.add(raw);
      let t = raw.replace(/^\.\//, '');
      try { t = decodeURIComponent(t); } catch (_) {}
      const bare = t.replace(/\/+$/, '');
      for (const b of bases) {
        const p = path.posix.normalize(path.posix.join(b, bare));
        if (p.startsWith('..')) continue;
        /* rule 7 (PLUMBER 8, 11/22/26, PAGES PUBLISH at 913 MB of 900): A KIND NO CODE READS (rule 6's list, each with its tell, which the
           publish gate reads every published code file for) IS NOT PUBLISHED BY A DATA FILE'S MENTION. Measured: 11.2 MB of the barber's
           rig.json sidecars shipped because each look's wound file names its portrait.json ('portrait': where its numbers came from)
           and that names rig.json ('body_rig'); the wound file's one reader (engine/bohemia_wound_faces.js) reads its rows and its .png,
           never that key. A name in CODE still publishes one (rule 2). */
        if (FILE.has(p) && !CODE.test(f) && deadKind(p)) continue;
        if (FILE.has(p)) add(p, f, isWeak);
        else if (!/\.[A-Za-z0-9]{1,5}$/.test(p)) {
          /* rule 2b: a bare name the code adds its own extension to (rigSheetLoad(RIG_CAST, 'BOHEMIA_RIG_CAST') fetches
             BOHEMIA_RIG_CAST.json and .png; found by the serve-only gate, 11/6) */
          for (const x of EXT) if (FILE.has(p + x)) { if (!CODE.test(f) && deadKind(p + x)) continue;   /* rule 7 for a bare name too (CHARACTER 3, 11/27: rig_mix_packed's table names each sheet bare) */
            add(p + x, f + '  (the bare name ' + bare + ', ' + x + ' added)', isWeak); }
        }
        if (!FILE.has(p) && !isWeak && CODE.test(f) && DIR.has(p) && t.includes('/') && !NEVER_WHOLE.has(p) && !NOT_WHOLE.has(p)) { if (!whole.has(p)) whole.set(p, f); }
      }
    }
    /* rule 3 runs each time the queue drains; a text file inside a whole folder is then read as WEAK */
    if (!queue.length) {
      for (const [d, from] of [...whole]) {
        if (taken.has(d)) continue;
        taken.add(d);
        for (const g of all) if (g.startsWith(d + '/') && !keep.has(g)) add(g, from + '  (the folder ' + d + '/, whole)', true);
      }
    }
  }
  const files = [...keep].sort();
  let size = 0;
  const folders = {};
  for (const f of files) {
    let s = 0; try { s = fs.statSync(path.join(ROOT, f)).size; } catch (_) {}
    size += s;
    const k = f.split('/').slice(0, f.startsWith('records/') ? 3 : 2).join('/');
    folders[k] = (folders[k] || 0) + s;
  }
  return { files, size, why, whole: [...whole.keys()].sort(), weak, folders, total: all.length };
}

module.exports = { ROOTS, ENTRIES, REGISTRY, NOT_LOADED, DEAD_KINDS, NOT_WHOLE, compute, shownCards, fightFresh, siteCopy, FIGHT_IX };

if (require.main === module) {
  const a = process.argv.slice(2);
  const r = compute();
  const MB = n => (n / 1048576).toFixed(1);
  /* never process.exit() after a big write: to a pipe the write is async and exit cuts it (measured: 0 of 61 lines) */
  if (a[0] === '--list') { process.stdout.write(r.files.join('\n') + '\n'); return; }
  if (a[0] === '--why') {
    let p = a[1], n = 0;
    if (!r.why.has(p)) { console.log(p + ' is NOT published'); process.exit(1); }
    while (p && n++ < 40) { console.log((n === 1 ? '' : '  <- ') + p); p = r.why.get(p); if (p === 'a door' || !r.why.has(String(p).split('  ')[0])) { if (p) console.log('  <- ' + p); break; } p = String(p).split('  ')[0]; }
    process.exit(0);
  }
  if (a[0] === '--copy') {
    const out = path.resolve(a[1] || '_site');
    let n = 0;
    for (const f of r.files) {
      const to = path.join(out, f);
      fs.mkdirSync(path.dirname(to), { recursive: true });
      const changed = siteCopy(f);   /* THE SHEET SHIPS ONCE: the site's copy of the fight's atlas index says which sheets ship whole */
      if (changed !== null) fs.writeFileSync(to, changed); else fs.copyFileSync(path.join(ROOT, f), to);
      n++;
    }
    console.log('THE PUBLISH LIST: copied ' + n + ' files, ' + MB(r.size) + ' MB, of ' + r.total + ' under ' + ROOTS.join(' ') + ' into ' + out);
    process.exit(0);
  }
  console.log('THE PUBLISH LIST: ' + r.files.length + ' files, ' + MB(r.size) + ' MB (of ' + r.total + ' files under ' + ROOTS.join(', ') + '); ' + r.whole.length + ' folders whole because the code builds names in them');
  console.log(Object.entries(r.folders).sort((x, y) => y[1] - x[1]).slice(0, 20).map(([k, v]) => MB(v).padStart(8) + ' MB  ' + k).join('\n'));
}
