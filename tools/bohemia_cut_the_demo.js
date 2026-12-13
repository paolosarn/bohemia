#!/usr/bin/env node
/* ============================================================================
   CUT THE DEMO (8/26/26) — the demo build, made FROM the workshop, never forked.

   HIS RULING, 8/25, LOCKED:
     "THE DEMO WILL BE A STANDALONE LINK THAT ISNT THIS WORKSHOP LINK ARE YOU
      SERIOUS AND WE ARE NOT READY FOR THE DEMO YET!"
   Law: laws/BOHEMIA_ADDENDUM_THE_DEMO_IS_ITS_OWN_LINK_8_25_26.md
   The coordinator's gap list calls this item A and says of it, in capitals:
   "THIS IS THE HEADLINE AND EVERYTHING ELSE IS SMALLER THAN IT."

   WHY THIS IS A TOOL AND NOT A FILE. The law says the demo is CUT FROM the
   workshop and NEVER A FORK: one engine, one canon, one set of modules, and
   what differs is only WHAT IS REACHABLE. A hand-made demo file is a fork the
   moment anybody touches the alpha, and it would rot silently -- this repo has
   spent a month finding exactly that class of thing. So the demo is GENERATED,
   every ship, and demo_build_gate re-runs this tool and fails if the committed
   demo is not byte-identical to what it produces. That check is the whole
   anti-fork guarantee; the rest is bookkeeping.

   WHAT IT CUTS, and every one of these is a REACHABILITY change, not a rewrite:

   1. SIXTEEN DEV TABS. The workshop's bar is VOTE LOOK WORDS CUTSCENE DIRECT
      RUN CHARACTER CLOTHES ANIMATION RIG COMBAT MUSIC MAP SLICE LIFE ART. The
      demo keeps exactly ONE, RUN, and it is never seen -- see 2.
      MEASURED FIRST, because removing markup other code queries is how you ship
      a black rectangle: only `.tab[data-p="run"]` is ever looked up by
      selector anywhere in the alpha. Every other tab is reached as
      `t.dataset.p` INSIDE the click handler, which cannot run for an element
      that no longer exists. Removing the other sixteen is inert.

   2. THE TAB BAR ITSELF. #app is a flex column of #tabs then #stage{flex:1}, so
      `display:none` on #tabs gives the game the whole screen and costs nothing.
      The RUN tab stays in the DOM because THE SPLASH CLICKS IT: the alpha's own
      entry handler does `document.querySelector('.tab[data-p="run"]').click()`
      and the comment above it explains why it must be a real click -- the city
      iframe is built lazily inside that handler, which also sends the player,
      sends the cast, restores the city save and pushes approved prefabs. A
      markup default would show an empty panel and skip all five. So the demo
      boots down the GAME'S OWN PATH and duplicates none of it.

   3. THE BUILDER'S DRAWER INSIDE THE CITY. This one is not on the routed
      checklist and it is the one that would actually have hurt somebody. The
      walked surface's toolbar is 🎵 MUSIC / 💾 / 📱 PHONE / 🛠, and the 🛠
      opens #devtray: REROLL, UNDER, KEY, PEOPLE, SLIDE. A stranger tapping
      REROLL regenerates the world underneath their own session. That is not a
      cosmetic leak, it is a destroyed playthrough, and "the only thing there is
      the game" is the law it breaks.
      IT IS HIDDEN FROM THE DEMO SIDE, NOT BY EDITING THE CITY. BOHEMIA_CITY_
      WORLD.html belongs to another lane and ONE SYSTEM ONE SESSION means this
      tool does not reach into it. The demo injects one stylesheet into the
      frame it owns, same-origin, in a try/catch that degrades to exactly
      today's behaviour if the browser refuses. The city file is untouched and
      the workshop still has its drawer.

   WHAT IT DELIBERATELY DOES NOT DO:
   - It does not delete the dev PANELS. They are inert without a tab to
     activate them (every heavy iframe in them is created lazily in the click
     handler, and #voteFrame carries data-src rather than src, so nothing is
     fetched), and deleting markup that thirty gates read is a large risk for a
     claim the law does not make. The law is about what is REACHABLE.
   - It does not chase weight. Blocker F, 24 seconds to first play, is real and
     it is RUN's: measured here, the alpha is 4.11 MB of which COMBAT_B64 is
     1.6 MB and the demo NEEDS the fight. Cutting tabs saves 125 KB of RIG_B64
     at most. Claiming this addresses F would be a lie.

     node tools/bohemia_cut_the_demo.js          # write slices/BOHEMIA_DEMO.html
     node tools/bohemia_cut_the_demo.js --check  # exit 1 if the committed one
                                                 # differs (what the gate runs)
   ============================================================================ */
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.dirname(__dirname);
const ALPHA = path.join(ROOT, 'slices/BOHEMIA_ALPHA_0_9.html');
const DEMO = path.join(ROOT, 'slices/BOHEMIA_DEMO.html');

/* THE GAME'S OWN TAB. Everything else in the bar is the bench. */
const KEEP = 'run';

function die(msg) {
  console.error('CUT THE DEMO FAILED: ' + msg);
  console.error('  The alpha changed shape under this tool. That is a real event and it '
    + 'must stop the cut rather than quietly produce a half-demo.');
  process.exit(2);
}

function cut(src) {
  const notes = { removedTabs: [], keptTabs: [] };

  /* ---- 1. the dev tabs ------------------------------------------------- */
  const barAt = src.indexOf('<div id="tabs">');
  if (barAt < 0) die('no <div id="tabs"> in the alpha');
  const barEnd = src.indexOf('</div>\n  <div id="syncBadge">', barAt);
  if (barEnd < 0) die('the tab bar does not end where it always has (before #syncBadge)');
  let bar = src.slice(barAt, barEnd);

  const TAB = /<div class="tab(?: on)?" data-p="([a-z]+)">[^<]*<\/div>/g;
  const found = [];
  let m;
  while ((m = TAB.exec(bar))) found.push(m[1]);
  if (found.length < 15) die('found only ' + found.length + ' tabs in the bar; the '
    + 'workshop has seventeen and this tool will not guess');
  if (!found.includes(KEEP)) die('there is no RUN tab to keep, so the demo would have '
    + 'no way to open the game');

  bar = bar.replace(TAB, (whole, p) => {
    if (p === KEEP) { notes.keptTabs.push(p); return whole; }
    notes.removedTabs.push(p);
    return '';
  });
  src = src.slice(0, barAt) + bar + src.slice(barEnd);

  /* ---- 2. the bar itself, and the CHARACTER default ---------------------- */
  /* the workshop opens on `class="tab on" data-p="char"`. That tab is gone now,
     so nothing carries `on` at rest -- which is correct: #app is display:none
     until the splash is tapped, and the splash's runTab.click() lights the game. */
  const HEAD = '</head>';
  if (src.indexOf(HEAD) < 0) die('no </head>');
  const style = '<style id="demo-cut">\n'
    + '/* THE DEMO HAS NO TAB BAR. #app is a flex column of #tabs then\n'
    + '   #stage{flex:1}, so hiding the bar hands the game the whole screen.\n'
    + '   The single RUN tab stays in the DOM because the splash clicks it. */\n'
    + '#tabs{display:none !important}\n'
    + '/* A FRESH PHONE SEES THE DOOR (RUN 10/9): the title is built when the page has finished parsing, about a\n'
    + '   second in here and longer on a phone; until it is, the door shows nothing of its own (no splash, no\n'
    + '   picks), only its dark ground, so the first thing a stranger sees is the title. The shell marks the door\n'
    + '   .titled the moment the title exists (or is skipped); the delayed reveal is the belt if it never does. */\n'
    + '#front:not(.titled)>*{visibility:hidden;animation:demoColdDoor 0s linear 8s forwards}\n'
    + '@keyframes demoColdDoor{to{visibility:visible}}\n'
    + '</style>\n';
  /* AND THE PAGE KNOWS IT IS THE DEMO FROM ITS FIRST LINE (RUN 10/11, [ten seconds to play]): the epilogue below sets the
     same flag at the end of the body, but the parser yields while it reads a 3.6 MB page and the game's animation loop
     runs between the chunks, so anything that asks "am I the demo?" mid-load was told no (measured: the street walk's
     warm-up baked 98 ms of frames the demo never draws before the epilogue arrived). */
  /* AND THE SIX PEOPLE ON THE MAP COME BAKED (RUN 10/13, [ten seconds to play] round four): their stills were 1.0 s
     of the boot at full speed (48 frames, the same every boot, hashed) and their breath another 1.2 s after it. The cut
     bakes them once (tools/bohemia_bake_the_demo_cast.js writes BOHEMIA_DEMO_CAST.json beside the demo) and the
     demo asks for that file in its first line. THE KEY is a fingerprint of the workshop this demo was cut from, so a
     file baked from any other workshop is refused and the demo bakes live exactly as before. */
  const castKey = crypto.createHash('sha1').update(src).digest('hex').slice(0, 16);
  notes.castKey = castKey;
  /* __ONLY_THE_FINAL_LOOK__ (RUN 10/25, rule 174): the demo draws every person from the 3-D rig sheets, so the old 2-D cast is
     neither baked nor fetched; __DEMO_CAST says so at once, and nothing waits on it (graveyard/old_2d_cast_10_25_26) */
  const castEarly = '<script id="demo-cast-early">window.__DEMO_CAST={state:"none",key:"' + castKey + '",raw:null,wait:[],at:0,end:function(){}};</script>\n';
  src = src.replace(HEAD, '<script id="demo-flag-early">window.__BOHEMIA_DEMO_BUILD = true;</script>\n' + castEarly + style + HEAD);

  /* ---- 2b. AND NO FALLBACK ONTO THE BENCH -------------------------------- */
  /* FOUND BY MUTATING THE GATE, not by reading the file. With the RUN tab
     removed the demo did not land on nothing -- it landed on P-CHAR, the
     CHARACTER wardrobe workbench, because the alpha's markup carries
     `class="panel on" id="p-char"` as its at-rest default. The real demo never
     reaches that state (the splash's click moves `on` to p-city, measured), but
     a build for strangers must not keep a fallback whose failure mode is
     "you are now in the developer's wardrobe tool". Nothing is marked on at
     rest; the splash lights the game, which is the only path there is. */
  /* *** AND ON 8/26 THE RUN LANE MOVED THE AT-REST DEFAULT TO p-city ON PURPOSE
     ("THE DOOR OPENS ON THE GAME", backlog row P0-DOOR), WHICH STOPPED THE CUT DEAD
     AND WITH IT EVERY DEPLOY. *** This tool exits 2 when the alpha changes shape under
     it and `set -e` in .github/workflows/pages.yml turns that into a failed build, so
     the play link stopped updating for every lane at once -- which is the refusal
     working exactly as designed and then nobody being told.
     THE RULE WAS NEVER "p-char", AND IT IS NOT "LAND ON THE GAME" EITHER -- the gate
     that holds this says NOTHING IS OPEN AT REST, and I had to be told that by the
     gate after my first fix let p-city keep its `on`. The splash's click is what
     lights the game, and it is the only path there is; a panel marked open at rest is
     a fallback, and a fallback that fires is a stranger standing in a tool. So: strip
     the `on` from WHICHEVER panel carries it. Any third state still refuses, because
     then the tool genuinely does not know what it is looking at.
     THIS IS NOT THIS LANE'S FILE. It is touched because an unpublishable site blocks
     the demo every lane is shipping, the fix is the one the tool's own message asks
     for, and leaving it red would have made my own push invisible too. */
  const CHARON = '<div class="panel on" id="p-char"';
  const CITYON = '<div class="panel on" id="p-city"';
  if (src.indexOf(CHARON) >= 0) src = src.replace(CHARON, '<div class="panel" id="p-char"');
  else if (src.indexOf(CITYON) >= 0) src = src.replace(CITYON, '<div class="panel" id="p-city"');
  else die('the alpha opens on neither p-char nor p-city, so this '
    + 'tool cannot tell what its at-rest default has become');

  /* ---- 2c. THE WORKSHOP'S OWN DOORS ARE NOT IN THE DEMO ------------------ */
  /* UI SEVENTEEN 12/13 (SWEEP ONE #10; the 9/20 law: 'THE VOTE TAB IS IN THE ALPHA ONLY... the demo has NO vote tab, only his tiny
     NOTES button'). The settings card carried 'VOTE ON WHAT IS NEW' into the demo a stranger plays. Every block the alpha marks
     <!-- __ALPHA_ONLY__ ... --> ... <!-- /__ALPHA_ONLY__ --> is cut whole. A REACHABILITY change like the rest: the settings code asks
     for #setvote and #votewrap by id and does nothing when they are not there. An opener without its closer stops the cut. */
  const AO = /<!-- __ALPHA_ONLY__[\s\S]*?-->[\s\S]*?<!-- \/__ALPHA_ONLY__ -->\n?/g;
  const aoOpen = (src.match(/<!-- __ALPHA_ONLY__/g) || []).length, aoClose = (src.match(/<!-- \/__ALPHA_ONLY__ -->/g) || []).length;
  if (aoOpen !== aoClose) die('an __ALPHA_ONLY__ block opens ' + aoOpen + ' times and closes ' + aoClose + ' times');
  notes.alphaOnly = aoOpen;
  src = src.replace(AO, '');

  /* ---- 3. a name of its own --------------------------------------------- */
  if (src.indexOf('<title>BOHEMIA</title>') < 0) die('the alpha title is not <title>BOHEMIA</title>');
  src = src.replace('<title>BOHEMIA</title>', '<title>BOHEMIA</title>');

  /* ---- 4. the stamp says which surface you are on ------------------------ */
  /* BUILD STAMP + DEPLOY VERIFY (7/20) plus the friends-round rule that every
     pasted build is identifiable. A tester screenshotting the splash has to be
     able to tell us whether they were on the demo or the bench. */
  const ST = /(<div id="buildstamp"[^>]*>)([^<]*)(<\/div>)/;
  const sm = src.match(ST);
  if (!sm) die('no #buildstamp div to stamp');
  if (/^DEMO /.test(sm[2])) die('the alpha stamp already says DEMO, which means this '
    + 'tool was pointed at a demo build instead of the workshop');
  src = src.replace(ST, (w, a, txt, c) => a + 'DEMO - ' + txt + c);

  /* ---- 5. the page knows which surface it is ----------------------------- */
  /* Not decoration: a gate has to be able to tell the two apart from the inside,
     and so does anything that ever wants to behave differently for a stranger. */
  const BODY = '</body>';
  if (src.indexOf(BODY) < 0) die('no </body>');
  const epilogue = [
    '<script id="demo-epilogue">',
    '/* ===== THE DEMO CUT (generated by tools/bohemia_cut_the_demo.js) ======',
    '   Everything in here is REACHABILITY. Not one line changes what the game',
    '   does, and every line degrades to exactly the workshop behaviour if it',
    '   fails. Do not hand-edit: the gate regenerates this file and compares. */',
    'window.__BOHEMIA_DEMO_BUILD = true;',
    '</script>',
    '',
    '<!-- THE DOOR TO THE FAMILY SCENE WAS TOO SMALL TO HIT.',
    '     FAMILY is the load-bearing theme of this whole game (7/19, LOCKED: "you do',
    '     not play a hero, you play a FAMILY across three generations"), and the cold',
    '     open -- DENISE, NINA, RAY and MARCO at the table, ten years ago -- is the',
    '     first and only place it reaches a new player. Its two buttons, WATCH and NOT',
    '     NOW, measured 79x25 on the demo at 390x844. THE THUMB says 44px minimum.',
    '     25 is 57% of it, on the FIRST TWO BUTTONS ANYBODY EVER TOUCHES IN THIS GAME.',
    '     AND THE THUMB GATE HAD NEVER LOOKED AT THEM, because it swept the CITY FRAME',
    '     and this overlay lives in the OUTER document -- an exemption written for',
    '     myself, which is the exact failure that gate\'s own header warns about. The',
    '     gate sweeps every document now.',
    '     Height only, and the width is left alone: these sit in a flex row inside a',
    '     390px overlay and stretching them is a layout change in another lane\'s',
    '     scene. The workshop keeps its 25px and the row is filed. -->',
    '<style id="demo-cut-thumb">',
    '  #openWatch,#openNot,#openSkip{min-height:44px !important;',
    '    display:inline-flex !important;align-items:center !important;',
    '    justify-content:center !important}',
    '</style>',
    '',
    '<!-- THE DEMO DOES NOT OFFER THE COLD OPEN (9/12, RUN). Two rulings and one',
    '     measurement meet here.',
    '     PAOLO 9/11: "we dont have a story yet bro so I dont have the final answer',
    '     for you. Your job is to make sure the rest of the game is playable and',
    '     fun." The coordinator amended [one question] the same round: step (2) THE',
    '     COLD OPEN IS DEFERRED WITH THE STORY, so it is no longer part of the',
    '     opening order at all.',
    '     AND MEASURED ON THIS EXACT BUILD: the cold hand presses the loudest thing',
    '     forty times and the SECOND thing it ever presses is the invite\'s own',
    '     WATCH -- a filled gold button on a dark screen, correctly the most',
    '     inviting thing there is. Tapping it starts a scene that NEVER ENDS: the',
    '     canvas changed once in fifty seconds, then held the same pixels for',
    '     eighty-five, still mid-flight at 128 seconds, nothing thrown. The walked',
    '     game sits underneath it, which is why the clock never moved.',
    '     SO THE DEMO STOPS OFFERING A DEFERRED SCENE THAT HANGS. HIDDEN FROM THIS',
    '     SIDE ONLY, the same way the builder drawer is: the cutscene engine is',
    '     another lane\'s file and this tool does not touch it, THE WORKSHOP KEEPS',
    '     THE INVITE AND THE SCENE, and the demo simply does not show the door to',
    '     it. When the scene ends on its own again, deleting these three lines',
    '     gives it straight back. -->',
    '<style id="demo-cut-coldopen">',
    '  #openInvite{display:none !important}',
    '</style>',
    '<script>',
    '',
    '/* THE BUILDER\'S DRAWER IS NOT PART OF THE GAME. The walked city\'s toolbar',
    '   carries 🛠, which opens #devtray: REROLL, UNDER, KEY, PEOPLE, SLIDE. A',
    '   stranger tapping REROLL regenerates the world under their own session.',
    '   HIDDEN FROM THIS SIDE ONLY. slices/BOHEMIA_CITY_WORLD.html is another',
    '   lane\'s file and this tool does not touch it -- the workshop keeps its',
    '   drawer, the city keeps its code, and the demo simply does not show it.',
    '   The frame is same-origin on the published site. If a browser ever',
    '   refuses (a file:// load without --allow-file-access-from-files), the',
    '   catch leaves the page exactly as it is today rather than breaking it. */',
    '/* THE THUMB: 44px MINIMUM, iPHONE PORTRAIT. Measured on the built demo over',
    '   http at 390x844: TWELVE OF THIRTEEN tappable controls on the first city',
    '   screen were under 44px -- the top chips at 30px tall, which is 68% of the',
    '   target, and the eight walk arrows at 42. THE LAW HAS NEVER HAD A GATE, so',
    '   nothing was ever going to notice. gates/thumb_gate.js does now.',
    '   APPLIED FROM THE DEMO SIDE ONLY, like the drawer above: the city file is',
    '   another lane\'s and this tool does not reach into it. The workshop keeps',
    '   exactly the sizes it has and those rows are filed, not silently patched.',
    '   THE ARROWS GROW WITHOUT MOVING. The pad is a 180px radial layout of eight',
    '   42px boxes at fixed offsets around an 80px centre. Growing them to 44 with',
    '   a -1px margin expands each by one pixel in every direction and leaves every',
    '   centre exactly where it was, so the geometry he plays with is untouched:',
    '   44+80+44 = 168 inside 180, and the widest pair still clears by 3px. */',
    '/* ORDER AND SPECIFICITY, AND I BROKE THE DRAWER HIDE PROVING IT. The thumb',
    '   rule below sets display:flex on every child of #topbar, and #devbtn IS a',
    '   child of #topbar. Two !important declarations at equal specificity are',
    '   settled by ORDER, so the later thumb rule beat the earlier hide and the',
    '   builder button came back -- 44x44 and tappable for the whole session, which',
    '   is worse than the 149ms window it was meant to close. A rule can be',
    '   individually correct and wrong because of where it sits.',
    '   THE HIDE NOW GOES LAST AND CARRIES A COMPOUND SELECTOR, so it wins on',
    '   specificity as well as on order and cannot be undone by anything added',
    '   above it later. */',
    'var DEMO_CITY_CSS = [',
    '  \'#topbar>*,#blstack>*{min-height:44px !important;min-width:44px !important;\'',
    '    + \'display:flex !important;align-items:center !important;justify-content:center !important}\',',
    '  \'.pb{width:44px !important;height:44px !important;margin:-1px !important}\',',
    '  /* THE RULE ABOVE HAS BEEN INERT SINCE 9/7, AND THAT IS NOT A BUG TO FIX',
    '     HERE (measured 9/13, RUN). The pad was rebuilt from html buttons into an',
    '     SVG ring of eight <g> wedges, and CSS width/height DO NOT APPLY TO AN SVG',
    '     GROUP, so this line no longer touches the walk arrows at all.',
    '     I GREW THE WHOLE RING TO PUT THEM BACK OVER 44 AND MEASURED IT FIGHTING A',
    '     LOCKED RULING: Paolo 9/6, \"for the run right now make all the UI 50%',
    '     smaller, I dont give a fuck.\" NEWEST DATE WINS, the pad is one of the',
    '     controls the halving shrank, and thumb_gate already carries that exemption',
    '     -- narrow, named, and printed every run. The arrows are 20px BY HIS OWN',
    '     WORD. The line stays only because it still binds anything on the pad that',
    '     is not an SVG group; the 44 proxy in DEMO CURRENT was the thing that was',
    '     wrong, and that is where the fix went. */',
    '  /* AND THE FOUR MOST MEANINGFUL BUTTONS IN THE GAME (9/12, RUN). Measured on',
    '     this build, standing next to a scavenger with the conversation open:',
    '     ctask "Ask their name" 146x31, ctgive "Show up for them" 162x31,',
    '     ctfavour "Take it" 87x31, ctgo "Leave them to it" 162x31.',
    '     THIRTY-ONE PIXELS against a 44px law, and two of them SPEND AN HOUR OF THE',
    '     DAY when pressed (measured: +60 minutes each). No checker had ever seen',
    '     them, because none stands next to a person and opens a conversation -- the',
    '     thumb sweep only ever measured the first screen.',
    '     AND THE FIRST CUT OF THIS PUT THE RULE IN THE SHELL, WHERE IT DID NOTHING:',
    '     the conversation lives in the city FRAME, a different document, so a style',
    '     tag in the demo page cannot reach it. It belongs here, with the walk pad.',
    '     Height only, width left alone: they sit in a wrapped row inside a 390px',
    '     card and stretching them is a layout change in another lane\'s scene. */',
    '  \'#ctask,#ctgive,#ctfavour,#ctgo{min-height:44px !important;\'',
    '    + \'display:inline-flex !important;align-items:center !important;\'',
    '    + \'justify-content:center !important}\',',
    '  /* EVERY WALK BUTTON WAS DRAWING TWO ARROWS. The city already carries UI-12\'s',
    '     fix -- the direction is a CSS border triangle on .pb::before, and its eight',
    '     rotations measure exactly 0/45/90/135/180/225/270/315, correct for all',
    '     eight. But the ORIGINAL TEXT GLYPH was never removed: it is still the',
    '     button\'s textContent at 15px, so each control renders a correct triangle',
    '     with a stray arrow stuck to it. Proved by hiding the text and diffing:',
    '     8 of 8 buttons changed, and what is left is a clean triangle.',
    '     A HALF-FINISHED FIX THAT LEAVES THE OLD THING STANDING BESIDE THE NEW ONE,',
    '     which is the same shape as the two hairline bugs on 8/27.',
    '     SAFE IN BOTH OF THE PAD\'S MODES, checked rather than assumed: padMode()',
    '     swaps the text between dataset.walk and dataset.mapmove, and the drawn',
    '     triangles are present in BOTH (one triangle walking, two for map-move), so',
    '     the glyph is redundant in both. In map mode it was even rendering in a',
    '     different colour from the triangles it sat on. */',
    '  \'.pb{color:transparent !important;text-shadow:none !important}\',',
    '  \'#topbar #devbtn,#devbtn,#topbar #devtray,#devtray{display:none !important}\',',
    '  /* *** THE THUMB FLOOR ABOVE WAS ACCUSED OF THIS AND IT IS INNOCENT. ***',
    '     VAMILY [cutter flex]. The board says one line in this file causes Paolo\'s',
    '     "one button, ready to go, I press it, nothing happens", because',
    '     display:flex !important on #topbar>* and #blstack>* beats the INLINE',
    '     display:none the game hides a useless chip with. The reasoning is sound and',
    '     THE CONCLUSION IS WRONG, measured on the glass with the one driver: disable',
    '     this entire stylesheet at runtime and MARKET IS STILL ON SCREEN.',
    '     THE REAL CAUSE IS IN THE WALKED CITY, so it was never demo-only and the alpha',
    '     had it too: the 9/6 halving sheet declares',
    '         #blstack > .uihalf{ ... display:flex!important ... }',
    '     which is id+class, out-specifies the id+universal here, and sits in a later',
    '     stylesheet. It wins twice over. The fix went there, next to its cause.',
    '     THE RULE BELOW STAYS ANYWAY, and it is not decoration: it covers any chip in',
    '     these two bars that the game hides inline and the halving sheet does not',
    '     claim, which is every one that is not .uihalf. It is a second lock on the',
    '     same door, written knowing it is not the lock that was open. */',
    '  \'#topbar>[style*="display: none"],#topbar>[style*="display:none"],\'',
    '    + \'#blstack>[style*="display: none"],#blstack>[style*="display:none"]\'',
    '    + \'{display:none !important}\',',
    '',
    '  /* ====================================================================',
    '     *** THE CUT SUBTRACTS NOW. RULE 18g AND 18i, VAMILY [cut now]. ***',
    '',
    '     PAOLO 9/20: "I\'m overwhelmed and underwhelmed at the same time... a lot',
    '     going on and I see it but this shit is broken right now."',
    '     PAOLO 9/22: "I\'m really trying to push this demo out... I DON\'T NEED THE',
    '     WHOLE WORLD, I don\'t need everything." The four things and nothing else.',
    '',
    '     MEASURED FIRST, on the served cut at 390 x 844, every box with an id that a',
    '     player can actually see on the FIRST SCREEN. Twenty-four of them. Fourteen',
    '     were things rule 18g names for the bin:',
    '',
    '         MUSIC  SAVE                      the rail of chips',
    '         HUMAN MODE   SUBURB - ON FOOT    the mode and place readouts',
    '         DAY 1 - 06:00  (twice, the bar and the clock inside it)',
    '         STANDING  BUILD HERE  SCAVENGE - 8H  BIKE  SLEEP  MARKET',
    '         "walking your own block."         prose with no mouth (rule 19)',
    '',
    '     WHAT STAYS IS THE LIST, NOT MY TASTE: the world, the pad, the round action',
    '     button and its label (that is how a fight starts, item 3), NOTES (his own',
    '     direct ask, 9/22, and he had already complained he could not find it), the',
    '     phone, and the person who speaks.',
    '',
    '     *** NOTES IS NOT PUT BEHIND A GEAR, AND THAT IS DELIBERATE. *** 18g says',
    '     "the gear with the NOTES button behind it". With MUSIC and SAVE gone, the',
    '     right of the bar holds ONE control, which is what a gear was for. Building a',
    '     door to hide NOTES behind, one round after he said "how do I access the',
    '     notes... I cannot find them", would be adding a thing AND taking away the',
    '     thing he asked for. Less on screen is the point; a new button is not less.',
    '',
    '     *** AND THE FEED IS NOT STRIPPED, ALTHOUGH 18g LISTS IT. *** Newest date',
    '     wins: 18g was written 9/20, and on 9/22 he played it and said "I\'m very',
    '     impressed with the phone", which approved its look AND its feed, and he',
    '     ruled THE DRAWN PHONE IS THE PHONE BUTTON. So the feed is not a feed any',
    '     more, it is the phone and the only door to it. Stripping it would delete',
    '     the phone, which is on 18g\'s own KEEP list, to obey 18g\'s strip list.',
    '',
    '     HIDDEN FROM THIS SIDE ONLY, like the builder drawer and the cold open above:',
    '     the workshop and the alpha keep every one of these, with their code, their',
    '     handlers and their gates. Deleting this block gives them all back.',
    '     ==================================================================== */',
    '  \'#musbtn,#savebtn,\'',
    '    + \'#hmode,#hslot,\'',
    '    + \'#barmid,#hclock,\'',
    '    + \'#blstack,\'',
    '    + \'#note\'',
    '    + \'{display:none !important}\',',
    '  /* AND NOTES STAYS ON THE RIGHT, WHERE HIS THUMB LEFT IT. Measured after the',
    '     first strip: with the left and middle groups emptied, the bar\'s only child',
    '     collapsed to x=16 and the one button in the game jumped to the FAR LEFT,',
    '     under the hand that is not holding the phone. Taking things away moved the',
    '     thing that stayed, which is a regression dressed as a cleanup. */',
    '  \'#barright{margin-left:auto !important}\',',
    '  /* NO CITY WALK (RUN 9/28, rule 38b and 37b). The demo opens on the map and the',
    '     city is crossed on the map by a tap and nowhere else, so the eight-button walk',
    '     pad and the DROP IN button beside it go: the pad would walk the marker cell by',
    '     cell (the tile-to-tile he killed) and DROP IN would put him on a walked street.',
    '     #nav holds exactly those two and nothing else. The FIGHT keeps its own pad, in',
    '     its own frame, which this rule does not reach. The alpha keeps both. */',
    '  \'#nav{display:none !important}\',',
    '  /* THE QUEST LINE STARTS PAST THE GEAR (RUN 9/29, [demo text], rule 44c). The demo\'s gear',
    '     sits over the top-left of the world frame (frame x 2..45, y 20..62, measured), and',
    '     #qline starts at 6px, so its second line ran under the gear: the one overlap the',
    '     measure found on the demo at phone size. It lives in #tlstack, a flex column, so the',
    '     room is its left margin: the line now begins to the gear\'s right. */',
    '  \'#qline{margin-left:50px !important}\'',
    '].join(\'\\n\');',
    '',
    '(function(){',
    '  var last = null;',
    '  function dress(f){',
    '    try{',
    '      var d = f.contentDocument;',
    '      if(!d || !d.head || d.getElementById(\'demo-cut-city\')) return;',
    '      var st = d.createElement(\'style\'); st.id = \'demo-cut-city\';',
    '      st.textContent = DEMO_CITY_CSS;',
    '      d.head.appendChild(st);',
    '    }catch(_e){}',
    '  }',
    '  /* THE POLL WAS 400ms AND THAT IS A WINDOW, NOT A GUARD. Measured over http',
    '     on the built demo: the builder button was on screen AND returned by',
    '     elementFromPoint 149ms after the tap into the city -- so a thumb landing',
    '     in the top-right corner in the first half second opens REROLL, which is',
    '     the exact thing this block exists to prevent. A poll cannot close that;',
    '     only watching for the frame the instant it is created can. So: a',
    '     MutationObserver on the panel that receives it, dressed on creation, on',
    '     load, and on every frame for the first two seconds, with the interval',
    '     kept underneath as the belt to that pair of braces. */',
    '  function watch(){',
    '    var host = document.getElementById(\'p-city\');',
    '    if(!host) return;',
    '    try{',
    '      new MutationObserver(function(){',
    '        var f = document.getElementById(\'cityFrame\');',
    '        if(f){ dress(f); try{ f.addEventListener(\'load\', function(){ dress(f); }); }catch(_e){} }',
    '      }).observe(host, {childList:true, subtree:true});',
    '    }catch(_e){}',
    '  }',
    '  if(document.readyState === \'loading\') document.addEventListener(\'DOMContentLoaded\', watch);',
    '  else watch();',
    '  var until = 0;',
    '  (function spin(){',
    '    var f = document.getElementById(\'cityFrame\');',
    '    if(f){ if(!until) until = Date.now() + 2000; dress(f); }',
    '    if(!until || Date.now() < until) requestAnimationFrame(spin);',
    '  })();',
    '  setInterval(function(){',
    '    var f = document.getElementById(\'cityFrame\');',
    '    if(!f) return;',
    '    if(f !== last){ last = f; try{ f.addEventListener(\'load\', function(){ dress(f); }); }catch(_e){} }',
    '    dress(f);',
    '  }, 400);',
    '})();',
    '</script>',
    ''
  ].join('\n');
  src = src.replace(BODY, epilogue + BODY);

  /* ---- 4. THE DEMO GETS ITS OWN MANIFEST (9/5) -------------------------------
     BB-HOME-SCREEN-IS-THE-SAVE. On iOS, a home-screen web app is the ONE
     exemption from WebKit's seven-day deletion of script-writable storage, so
     ADD TO HOME SCREEN IS NOT A CONVENIENCE, IT IS THE SAVE.

     AND THE INSTALL PATH LANDED A FRIEND IN THE WORKSHOP. Measured 9/5: the demo
     linked bohemia.webmanifest, the SAME file the alpha links, whose start_url
     and id are BOHEMIA_ALPHA_0_9.html. So a stranger who opened the demo link,
     added it to their home screen and tapped the icon got the seventeen-tab dev
     bench. Chrome honours start_url outright; Safari has honoured manifests
     since iOS 16.4. And because `id` was the alpha's too, the two surfaces were
     ONE app to the browser -- installing either one blocked the other.
     Nothing anywhere read the manifest, so nothing went red for months.

     The cut owns this the same way it owns the tabs: it is a REACHABILITY
     change, not a rewrite. One generated file, one rewritten href. */
  src = src.replace('rel="manifest" href="bohemia.webmanifest"',
                    'rel="manifest" href="bohemia-demo.webmanifest"');
  notes.manifest = 'bohemia-demo.webmanifest';

  /* ---- 6. THE FROZEN FIGHT STAYS IN THE WORKSHOP (PLUMBER 10/9, row [first load] round 3) ----
     PAOLO 10/5: "I feel like I gotta wait 40 seconds for this shit to load."
     COMBAT_B64 is the frozen Dead Eye Dial (rule 63: the old fight is frozen, the rebuilt one is
     slices/BOHEMIA_FIGHT.html). It was 2.67 MB of the demo's 6.3 MB of text and 1.31 of its 2.50 MB
     gzipped: HALF of what a phone downloads for the page, and the title waits until the whole page
     has been read. COMBAT measured and gated that nothing a stranger can do builds it on the demo
     (aaf6ee2, ONE FIGHT in the suite: every map door opens the rebuilt fight, the idle warm stands
     down while NEW_FIGHT_ON, the old RUN slice is never loaded, the cold open has no caller) and the
     COMBAT tab is cut in step 1; it routed the bytes to this row.
     So the demo carries the NAME with nothing in it, and the workshop keeps the whole fight for its
     COMBAT tab. Every reader of the name still finds it: atob('') is '', so a door that somehow built
     the old frame would get a blank frame instead of a throw, and ONE FIGHT is the gate that says so.
     REACHABILITY, like everything in this tool: no reachable line does anything different. */
  const CB = /const COMBAT_B64='([A-Za-z0-9+/=]*)'/;
  const cbm = src.match(CB);
  if (!cbm) die('no const COMBAT_B64=\'...\' in the alpha, so this tool cannot tell where the frozen fight went');
  if (cbm[1].length < 100000) die('COMBAT_B64 is only ' + cbm[1].length + ' characters; the frozen fight changed shape');
  src = src.replace(CB, "const COMBAT_B64=''");
  notes.frozenFightBytes = cbm[1].length;

  return { src, notes };
}

/* The demo's own manifest. Same name and look as the workshop's -- it is the same
   game -- but its own start_url and its own id, which is what makes it its own
   installable app rather than a second door onto the bench. */
const MANIFEST = path.join(path.dirname(DEMO), 'bohemia-demo.webmanifest');
/* THE DEMO'S STAMP, ON ITS OWN (RUN 10/10, [ten seconds to play], the STOP block): the open demo asks every two
   minutes whether a new build is up. It used to read the demo page itself until the stamp (a cancelled read, 32 to
   151 KB on the wire each time, and a whole page in every instrument that counts responses: "the page reloads itself
   at 76, 196 and 316 s"). Now it reads this one line, written beside the demo by every cut. */
const STAMP_FILE = path.join(path.dirname(DEMO), 'BOHEMIA_DEMO_STAMP.txt');
const CAST_FILE = path.join(path.dirname(DEMO), 'BOHEMIA_DEMO_CAST.json');
const CROWD_FILE = path.join(path.dirname(DEMO), 'BOHEMIA_DEMO_CROWD.json');
function demoStamp(html) { const m = html.match(/<div id="buildstamp"[^>]*>([^<]*)<\/div>/); return (m ? m[1].trim() : '') + '\n'; }
const DEMO_MANIFEST = JSON.stringify({
  name: 'BOHEMIA',
  short_name: 'BOHEMIA',
  id: '/bohemia/slices/BOHEMIA_DEMO.html',
  start_url: 'BOHEMIA_DEMO.html',
  scope: './',
  display: 'standalone',
  orientation: 'portrait',
  background_color: '#0c0a08',
  theme_color: '#0c0a08',
  description: 'A roguelite city-builder in post-economic-apocalypse Las Vegas.',
  icons: [
    { src: 'icons/bohemia-192.png', sizes: '192x192', type: 'image/png' },
    { src: 'icons/bohemia-512.png', sizes: '512x512', type: 'image/png' },
    { src: 'icons/bohemia-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
  ]
}, null, 2) + '\n';

const alpha = fs.readFileSync(ALPHA, 'utf8');
const { src, notes } = cut(alpha);

/* --out <path>: WRITE THE CUT SOMEWHERE ELSE AND TOUCH NOTHING ELSE (COMBAT 9/18).
   Rule 14(a) says only RUN re-cuts the demo, and this does not re-cut it: the
   committed slices/BOHEMIA_DEMO.html and its manifest are not opened, so what the
   deploy publishes cannot change. What this gives every lane is the ability to MEASURE
   the cut instead of the workshop.
   IT EXISTS BECAUSE PROVING SOMETHING ON THE ALPHA IS NOT PROVING IT ON THE CUT, which
   is what EYES keeps catching. [dev strip] is the case in point: the fix was proved on
   the alpha and the row still asked for "the gate opens a real fight ON THE CUT".
   Before this, the only way to look at the cut was to run the real cutter over the
   committed file and put it back afterwards, which is a dirty tree away from an
   accident. */
{
  const oi = process.argv.indexOf('--out');
  if (oi >= 0 && process.argv[oi + 1]) {
    const dest = path.resolve(process.argv[oi + 1]);
    if (path.resolve(dest) === path.resolve(DEMO)) {
      console.error('--out refuses to write the committed demo: only RUN re-cuts it (rule 14a)');
      process.exit(1);
    }
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, src);
    console.log('cut to ' + dest + ' (' + src.length + ' bytes); the committed demo was not touched');
    process.exit(0);
  }
}

if (process.argv.includes('--check')) {
  let have = null;
  try { have = fs.readFileSync(DEMO, 'utf8'); } catch (_e) { }
  if (have === null) { console.error('NO DEMO BUILD: ' + path.relative(ROOT, DEMO) + ' does not exist'); process.exit(1); }
  if (have !== src) {
    console.error('THE DEMO IS NOT A CUT OF THE CURRENT WORKSHOP: regenerating it changes '
      + (Math.abs(have.length - src.length)) + ' bytes of length and/or content. '
      + 'Run: node tools/bohemia_cut_the_demo.js');
    process.exit(1);
  }
  let haveStamp = null;
  try { haveStamp = fs.readFileSync(STAMP_FILE, 'utf8'); } catch (_e) { }
  if (haveStamp !== demoStamp(src)) {
    console.error('THE DEMO STAMP FILE IS NOT THE DEMO\'S STAMP. The open demo reads it to know a new build is up '
      + '(it never re-reads the page mid-play). Run: node tools/bohemia_cut_the_demo.js');
    process.exit(1);
  }
  /* the six people's frames: a file baked from this cut, or none (the demo then bakes them live, as before) */
  let castKeyHave = null, crowdKeyHave = null;
  try { castKeyHave = JSON.parse(fs.readFileSync(CAST_FILE, 'utf8')).key; } catch (_e) { }
  try { crowdKeyHave = JSON.parse(fs.readFileSync(CROWD_FILE, 'utf8')).key; } catch (_e) { }
  if (crowdKeyHave !== null && crowdKeyHave !== notes.castKey) castKeyHave = crowdKeyHave;
  if (castKeyHave !== null && castKeyHave !== notes.castKey) {
    console.error('THE MAP PEOPLE\'S FRAMES WERE BAKED FROM ANOTHER CUT (key ' + castKeyHave + ', this cut ' + notes.castKey
      + '). The demo refuses them and bakes live (slower, never wrong). Run: node tools/bohemia_cut_the_demo.js');
    process.exit(1);
  }
  let haveMan = null;
  try { haveMan = fs.readFileSync(MANIFEST, 'utf8'); } catch (_e) { }
  if (haveMan !== DEMO_MANIFEST) {
    console.error('THE DEMO MANIFEST IS NOT WHAT THIS TOOL GENERATES. Without it the '
      + 'home-screen install launches the workshop, and on iOS the home screen IS the '
      + 'save. Run: node tools/bohemia_cut_the_demo.js');
    process.exit(1);
  }
  console.log('the committed demo is exactly what the workshop cuts to (' + src.length + ' bytes)');
  process.exit(0);
}

fs.writeFileSync(DEMO, src);
fs.writeFileSync(MANIFEST, DEMO_MANIFEST);
fs.writeFileSync(STAMP_FILE, demoStamp(src));
/* bake the map's six people from the demo just written (a browser, about 20 s); --no-bake leaves the file out and the
   demo bakes them live. A bake that fails removes the file rather than leave a stale one. */
/* __ONLY_THE_FINAL_LOOK__ (RUN 10/25, rule 174): the old 2-D cast and crowd files are not made for the demo any more (their bake
   lives on for the workshop in tools/bohemia_bake_the_demo_cast.js); a copy left in slices/ is removed so nothing can fetch it */
try { fs.unlinkSync(CAST_FILE); } catch (_e) { } try { fs.unlinkSync(CROWD_FILE); } catch (_e) { }
const castNote = 'none: the demo draws its people from the 3-D rig sheets only (rule 174)';
/* __THE_SHEETS_ARE_PACKED__ (RUN 10/25, rule 173): a fight sheet re-rendered since its last pack is drawn whole (the old weight) until
   it is packed again; every cut packs what is stale (seconds when nothing is) */
let packNote = 'not checked';
try { const pk = require('child_process').spawnSync('python3', [path.join(ROOT, 'tools/bohemia_run_the_sheets_packed.py')], { cwd: ROOT, encoding: 'utf8', timeout: 600000 });
  packNote = ((pk.stdout || pk.stderr || '') + '').trim().split('\n').pop(); } catch (_e) { packNote = 'the packer did not run: ' + _e.message; }
/* __THE_MAPS_PEOPLE_ARE_PACKED__ (CHARACTER 3, 11/27, ask row 769): the map's people sheets the same way; a sheet re-rendered since its
   last pack is drawn whole until it is packed again (seconds when nothing is stale) */
try { const pm = require('child_process').spawnSync('python3', [path.join(ROOT, 'tools/bohemia_character_three_the_map_sheets_packed.py')], { cwd: ROOT, encoding: 'utf8', timeout: 600000 });
  packNote += '; the map: ' + ((pm.stdout || pm.stderr || '') + '').trim().split('\n').pop(); } catch (_e) { packNote += '; the map\'s packer did not run: ' + _e.message; }
console.log('=== CUT THE DEMO ===');
console.log('  workshop : ' + (alpha.length / 1048576).toFixed(2) + ' MB, ' + (notes.removedTabs.length + notes.keptTabs.length) + ' tabs');
console.log('  removed  : ' + notes.removedTabs.length + ' dev tab(s) -- ' + notes.removedTabs.join(' '));
console.log('  kept     : ' + notes.keptTabs.join(' ') + ' (never shown; the splash clicks it to open the game)');
console.log('  hidden   : the tab bar, and the city\'s 🛠 builder drawer');
console.log('  emptied  : COMBAT_B64, the frozen fight (' + (notes.frozenFightBytes / 1048576).toFixed(2) + ' MB of text the demo never opens; the workshop keeps it)');
console.log('  wrote    : ' + path.relative(ROOT, DEMO) + '  (' + (src.length / 1048576).toFixed(2) + ' MB)');
console.log('  manifest : ' + path.relative(ROOT, MANIFEST) + '  (start_url is the DEMO, not the workshop)');
console.log('  map cast : ' + castNote);
console.log('  packed   : ' + packNote);
console.log('  the workshop file was not touched.');
