/* BOHEMIA -- SMALLER, NEVER PAGES  (UI 9, 11/7/26, rule 402 AMENDED, ask line 481; was UI 8's pager, 11/6, ask line 444)

   PAOLO 11/4: 'scrolling is fucking illegal in my opinion... from the phone to the wide screen laptop, anything that's
   clickable I don't wanna scroll up and down anywhere ever again.'
   PAOLO 11/7: 'I didn't want to scroll during any of the UI of the games. I meant find a way to make things TINIER, you don't
   have to make things half the screen, like displaying new hires or anything else; the purpose was to make the UI smaller,
   not just do a next page bullshit, I can't believe I had to explain that.'

   UI 8 READ IT AS PAGES AND TABS. THAT WAS WRONG, AND IT IS ALL OUT: no page strip, no PAGE 1 OF 8, no settings tabs, no
   one-origin-at-a-time. Measured before (UI 8's build, phone upright): the hall 8 pages, ONE man on the glass at a time, his
   card 386 px tall; the smith and the armourer 2 pages; the stash 7 pages, 6 of 40 pieces on the glass; the settings card
   four tabs; the origins one of fifteen.

   NOW EVERY SCREEN FITS WHOLE BY MAKING ITS PIECES SMALLER (Battle Brothers' dense fixed screens the floor: its hiring list,
   its market, its stash grid, its one options panel):
     THE HALL      a man is a ROW, not a card: a small face, his name and trade, his ceiling, his gun, his trait, his eight in a
                   tight line with the stars, and HIRE with the price and the night on the right. His figure, his words and
                   why he costs more are a held finger away (data-tip). All the men on the glass at once.
     THE SHOPS     the shelf and the bag are 44 px cells (the icon and the price; the name on the piece's card), the strip
                   under them; on a short wide glass the shelf, the bag and the strip stand side by side.
     EVERY SHEET   the keeper's face small, his words in two lines; a sheet that is not a whole screen's job (the board, the
                   bar, the barber, the clinic, the lot) stays under half the glass.
     THE SETTINGS  one card, every row on it, in a grid (two columns on the phone, more on a wide glass).
     THE STASH     every piece in the bag on the glass in cells a thumb can press; the man's eight in two short columns when
                   the bag needs the room.
     THE ORIGINS   (slices/bohemia_ui_crashbox.js) all fifteen as small plates at once, the picked one's facts under them.

   TWO FLOORS, MEASURED, NEVER CROSSED:
     TEXT  11 CSS px on the phone: Apple's smallest text style (Caption 2, 11 pt; one CSS px is one point on an iPhone). Nothing
           this file draws or shrinks is smaller (BohemiaNoScroll.FLOOR).
     TAP   44 CSS px, the common thumb floor: every button keeps 44 in its short side, or the whole row is the target.

   THE FIT: a box is dressed dense (ns-d1); if it still does not fit, the next step (ns-d2, ns-d3) takes words off the rows into
   the held tip, never a page. A box that cannot fit even then is left overflowing (locked, never scrolled) and SAID in
   BohemiaNoScroll.state(box).over, so the gate fails it out loud instead of a pager hiding it.

   BohemiaNoScroll.fit(box, opts)   dress a box and fit it (levels: how many steps the box has)
   BohemiaNoScroll.state(box)       { pages: 1, at: 0, level, fits, over }   (pages is always 1: there are no pages)
   BohemiaNoScroll.reveal(el)       true (everything is on the glass; kept for the gates that call it)
   BohemiaNoScroll.off(true)        a checker's switch only: every dense look off, so the gate can watch the scroll come back
   [bb Battle Brothers: the hiring screen is one list of every recruit with his portrait and price; the market and the stash are
   fixed grids of small cells; the options are one panel. Nothing scrolls because everything is small enough.]
   [analog horror: the hall's list reads like a parole board's clipboard, a row a man, a photo stapled to each.] */
(function () {
  'use strict';
  if (window.BohemiaNoScroll) return;
  var FLOOR = 11, TAP = 44, OFF = false, BOXES = [];

  /* ---------------- THE UI'S SIZE (rule 403, ask line 445; the coordinator's routine 11/7: the four sizes on top of the dense
     screens) ----------------
     PAOLO 11/4: 'what I wanted was not a text size update in the settings but the UI, so all the UI, maybe four or five different
     options'. Four sizes on the one settings card. NORMAL is the dense screens as they are; LARGE and LARGEST draw every piece
     of a screen bigger together (its words, faces, rows and buttons: CSS zoom on the screen's own box); SMALL draws them smaller
     the only way the floor allows, by starting each screen at its next step (rows shorter, the side words in the held tip) with
     every word still at 11 px. A size is what he prefers, never a reason to scroll: a screen that cannot fit at his size is
     drawn as large as still fits (in steps of 0.05, never under NORMAL), then takes its density steps. Kept in localStorage
     (bohemia.uisize.v1), so it comes back with the game. It replaces the text-only size: the TEXT row leaves the card, and a
     text size he had already set is carried over once (2 -> LARGE, 3 -> LARGEST). */
  var SIZE_KEY = 'bohemia.uisize.v1';
  var SIZES = [{ say: 'SMALL', z: 1, lv: 2 }, { say: 'NORMAL', z: 1, lv: 1 }, { say: 'LARGE', z: 1.15, lv: 1 }, { say: 'LARGEST', z: 1.3, lv: 1 }];   /* the words draft:true */
  function uiSize() { try { var v = localStorage.getItem(SIZE_KEY); var n = v == null ? 1 : +v; return n >= 0 && n < SIZES.length && n === Math.floor(n) ? n : 1; } catch (e) { return 1; } }
  function zoomsFor(n, boost) { var out = [], z = Math.round(SIZES[n].z * (boost || 1) * 100) / 100; while (z > 1.001) { out.push(z); z = Math.round((z - 0.05) * 100) / 100; } out.push(1); return out; }
  /* WIDE ONE 12/14 (standing screen law 17; Paolo 12/13: 'You don't know how to serve me for my phone and then my widescreen laptop
     monitor'). MEASURED on his 1917 x 863 from his late save: the crew screen filled the top 64 percent of the laptop at NORMAL, its
     stat words about 10 px, the bottom third empty. On a computer's glass (a mouse, wide, at least 500 tall) the crew screen starts
     1.3 times his size and steps down, as LARGEST does, to the biggest that still fits; a phone is untouched. */
  function computerGlass() { try { return matchMedia('(pointer: fine) and (hover: hover)').matches && innerWidth > innerHeight && Math.min(innerWidth, innerHeight) >= 500 && !window.__NO_LAPTOP_BOOST; } catch (e) { return false; } }
  function setZoom(el, z) { if (!el) return; if (z === 1) el.style.removeProperty('zoom'); else el.style.setProperty('zoom', String(z)); }

  /* ---------------- THE TOWN'S SHEETS (RUN TWO's settlement file, untouched: this file plants itself in that frame) -------- */
  var WIDE = '(min-width:700px)', SHORT = '(min-aspect-ratio:4/3) and (max-height:620px)';
  var S = 'html body #sheet.ns-d1';   /* every dense rule waits on the class, so off() is one class away */
  var TOWN_CSS = ''
    /* the sheet: it never scrolls; a whole-screen job (the hall, a shop, the stall) may stand the glass's height, every other
       sheet is kept under half of it by its own small pieces */
    /* SAY LESS ONE 12/13 (VAMILY rule 643(c), Paolo 12/13: 'when in doubt allow me to scroll down'; newest date wins over rule 402's
       'scrolling is illegal', 11/4, for every screen of a settlement): the sheet is never locked; when its rows do not fit, it scrolls.
       Nothing is shrunk to fit and no line is cut (the town's sheet takes no step past the first, townSheet) */
    + S + '{overflow-x:hidden!important;overflow-y:auto!important;overscroll-behavior:contain;padding:6px 10px 8px!important}'
    + S + '.ns-hall,' + S + '.shopping{overflow-y:hidden!important}'   /* the hall's list (rule 558) and a shop's shelf and bag (rule 625(d)) are their own movers in a sheet that stands still */
    + S + '.ns-whole{max-height:calc(100% - 8px)!important}'
    /* a box that still does not fit keeps its choices on its bottom edge (pinChoices, rule 621): words go under them, never a button */
    + S + ' .ns-pin{position:sticky!important;bottom:0;z-index:3;background:var(--u-tape-black,rgba(15,16,19,.97));box-shadow:0 -6px 8px rgba(15,16,19,.92);padding-top:4px}'
    /* the keeper: a small face, his name, his words in three lines at most (the whole line on a held finger) */
    + S + ' #sbody>.who{gap:8px;padding-right:50px}'
    + S + ' #sbody>.who canvas.face,' + S + ' #sbody>.who .face{width:40px!important;height:40px!important;flex:0 0 40px!important}'
    + S + ' #sbody>.who .say .nm{font-size:var(--u-t1,11px);letter-spacing:var(--u-track,.8px)}'   /* THE STANDARD (UI LEAD ONE 12/6): dense steps go DOWN THE SCALE, never to a typed size */
    + S + ' #sbody>.who .say p{font-size:var(--u-t2,13px);line-height:1.3;margin:2px 0 0}'   /* SAY LESS ONE (rule 643(c)(d)): the keeper's line is whole, never clamped with '...' */
    + S + '.shopping #sbody>.who .say p{min-height:2.6em}'   /* SAY LESS ONE: a shop keeps room for a keeper's two lines, so the compare band never moves whatever he says (rule 625(d)) */
    + S + ' .acts{gap:4px;margin-top:6px}'
    + S + ' .act{min-height:44px!important;padding:4px 10px!important}'
    + S + ' .gridh{margin:4px 0 2px;font-size:var(--u-t1,11px);line-height:var(--u-lh-tag,1.35)}'
    + S + ' .slots{font-size:var(--u-t1,11px);line-height:var(--u-lh-tag,1.35);margin-top:2px}'
    + S + ' .also{margin-top:6px;font-size:var(--u-t1,11px);line-height:var(--u-lh-tag,1.35)}' + S + ' .alsoface{width:40px;height:40px;padding:2px}' + S + ' .alsoface .face{width:34px!important;height:34px!important}'
    /* the board's clients: a small face a row */
    + S + ' .act.client .face.small{width:36px!important;height:36px!important;flex:0 0 36px!important}'
    + S + ' .act.client .cn{font-size:var(--u-t1,11px);line-height:var(--u-lh-tag,1.35)}' + S + ' .say .trip{font-size:var(--u-t1,11px);line-height:var(--u-lh-tag,1.35);margin-top:3px}'
    /* FIXES 11/9 (ask row 533, EYES 11/8: the client's name ran off the card's bottom, 'COMANDANTE RIVAS, WHO KEEPS THE PEACE HERE,
       BADLY' under the next card's blood edge; a PAID THERE badge squeezed the title into a corner). MEASURED: the job and its client
       had a 150 px column beside the pay (148 px), so a title took three lines and a name two or three; and once the board's sheet met
       its height cap the cards, flex items with a 44 px floor, were shrunk below their words. NOW a card never shrinks, and the pay and
       the trip sit on their own line under the client, so the job's words and the client's name have the card's whole width */
    + S + ' .act.client{flex-shrink:0!important;display:grid!important;grid-template-columns:36px minmax(0,1fr);grid-template-areas:"face cl" "face em";column-gap:8px;row-gap:2px;align-items:start;justify-content:stretch;text-align:left}'
    + S + ' .act.client>.face{grid-area:face;align-self:center}' + S + ' .act.client>.cl{grid-area:cl;min-width:0}'
    + S + ' .act.client>em{grid-area:em;margin:0!important;justify-self:start;text-align:left;border-left:0!important;padding-left:0!important;white-space:normal}'
    + S + ' .act.client .cn{overflow-wrap:break-word}'
    /* ---- THE HALL: A MAN IS ONE SET ROW, AND THE LIST SCROLLS WHEN IT IS LONG (UI TWELVE 12/6, VAMILY rule 558; Paolo 12/6: 'when
       there's quite a bit of people... it gets scrunched down and it looks broken'; the research and the design are
       records/BOHEMIA_UI_TWELVE_THE_HIRE_SCREEN_NEVER_SCRUNCHES_12_6_26.md, rule 556). MEASURED on main 1b34515c7, the fullest hall (eleven
       men): rule 402's steps shrank every row as the hall grew (ns-d2, ns-d3, then UI FOUR's tight step), a row 48 px, the eight pushed
       beside the face, the stars 5 px marks stacked over the numbers. Battle Brothers' hire screen is one list of same-size entries that
       runs longer, never smaller. NOW every man is the SAME ROW at every count (HIRE_ROW px, said once below): his face in the one
       picker's cell (46, 52 from 700 wide: rule 547), his name and trade, three set lines (his ceiling; RARE and his weapon; his trait),
       his eight in one line with the stars side by side over each number, HIRE a thumb tall. The hall's list is the ONE box on the
       sheet a finger moves, and only when its rows do not all fit (data-hirelist: the sweep's one named exception,
       tools/bohemia_no_scroll.js); the keeper and the sort switch stay put; the rows never take a density step. Widths measured over
       424 men at 30 halls: the ceiling with BARGAIN 192 px at most, the trait 211, the weapon 183, RARE and his level 102 ---- */
    + S + ' .hsort{gap:4px}' + S + ' .hsort button{min-height:44px!important;font-size:11px!important}'
    /* the sheet a column: the keeper on top, the list takes the rest and moves inside itself (on a wide glass too: the list gets the
       sheet's whole width, two columns of rows, instead of the keeper's column beside it) */
    + S + '.ns-hall{display:flex!important;flex-direction:column}'
    + S + '.ns-hall #sbody:has(>.acts>.hire){display:flex!important;flex-direction:column;align-items:stretch!important;flex:1 1 auto;min-height:0;padding-right:0!important;container:hirelist / inline-size}'   /* the list's width is the body's: the rows ask it (two columns, a narrow phone), and the sort switch on a short glass keeps standing in the keeper's row */
    + S + '.ns-hall #sbody>.who{flex:none}'
    + S + '.ns-hall .acts:has(>.hire){flex:1 1 auto;min-height:0;overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;grid-auto-rows:max-content;align-content:start;scrollbar-width:thin;scrollbar-color:#e0ad3a transparent}'
    + S + '.ns-hall .acts:has(>.hire).ns-more::after{content:"";grid-column:1 / -1;position:sticky;bottom:0;display:block;height:26px;margin-top:-26px;background:linear-gradient(rgba(15,16,19,0),rgba(15,16,19,.92));pointer-events:none;z-index:3}'   /* more below: the list's bottom edge fades, the way a list says it goes on (a strip on the edge, never a mask: a mask would hide the sort switch a short glass stands in the keeper's row) */
    + '@media not all and (min-aspect-ratio:4/3),not all and (max-height:620px){' + S + '.ns-hall .acts>.hsort{position:sticky;top:0;z-index:4;background:#16110c}}'   /* the sort switch stays over the list as it moves (on a short glass it stands in the keeper's row, as before) */
    /* THE SET ROW: five fixed lines, so the first man and the twelfth are one shape */
    + S + ' .hire{display:grid!important;grid-template-columns:auto minmax(0,1fr) 80px;grid-template-rows:15px 15px 15px 15px 33px;grid-template-areas:none;'
    +   'column-gap:6px;row-gap:1px;align-items:center;padding:3px 6px!important;margin-top:0!important;min-height:0!important;box-sizing:border-box}'
    + S + ' .hire::before{display:none!important}'   /* the tape: one strip of it on every row is noise at a row's size */
    + S + ' .hire canvas.hfig{display:none!important}'   /* his whole figure is his card's, a held finger away; the row wears his face */
    + S + ' .hire .hiret,' + S + ' .hire .hhead{display:contents!important}'
    /* his head: the ONE picker's cell (the settlement screen's hireHead draws BohemiaManPicker.cell: the crew screen's square, his face,
       his first name on the receipt tag), at the picker's own size for this screen (46; 52 from 700 x 500; 72 from 1100 x 600) */
    + S + ' .hire .hhead>.hcell{grid-area:1 / 1 / 5 / 2;align-self:start;gap:0}'
    + S + ' .hire .hhead>canvas.face{grid-area:1 / 1 / 5 / 2;align-self:start;width:46px!important;height:46px!important;flex:none}'   /* before the picker is in */
    + S + ' .hire.picked .hcell .cell{outline:2px solid var(--gold,#f4cf7c);outline-offset:-1px}'   /* the one he tapped once: the picker's gold */
    + 'html body #sheet.ns-d1:not(#ns-r) .hire.rare .hcell .cell.full{background:radial-gradient(ellipse 70% 40% at 50% 96%,rgba(244,207,124,.42),rgba(244,207,124,.10) 62%,transparent 74%),linear-gradient(#2e241a,#1d1610)}'   /* the rare man stands in his lit spot (HIRES 11/3), at the cell's size */
    + S + ' .hire .nm{grid-area:1 / 2 / 2 / 3;font-size:11px!important;line-height:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}'
    /* the three set lines (hallRows builds them): the second column of the row and, on the third line, under HIRE too */
    + S + ' .hire .ns-hl{grid-area:2 / 2 / 5 / 4;display:grid;grid-template-columns:minmax(0,1fr) 86px;grid-template-rows:15px 15px 15px;min-width:0;font-size:11px;line-height:15px;pointer-events:none}'
    + S + ' .hire .ns-hl>.ns-l1{grid-area:1 / 1 / 2 / 2}' + S + ' .hire .ns-hl>.ns-l2{grid-area:2 / 1 / 3 / 2}' + S + ' .hire .ns-hl>.ns-l3{grid-area:3 / 1 / 4 / 3}'
    + S + ' .hire .ns-hl>div{display:flex;align-items:center;gap:6px;height:15px;min-width:0;overflow:hidden;white-space:nowrap;pointer-events:auto}'
    + S + ' .hire .ns-hl>div>*{flex:none}'
    + S + ' .hire .hceil{display:inline-flex!important;align-items:center;gap:3px;margin:0!important;font-size:11px!important;flex-wrap:nowrap!important}'
    + S + ' .hire .hceil b{font-size:11px!important}' + S + ' .hire .hceil .cprice{display:none!important}'
    + S + ' .hire .hceil .cbar{flex:0 0 30px!important;min-width:30px!important;max-width:30px!important;height:13px!important}'
    + S + ' .hire .hceil .cbar em{font-size:11px!important;line-height:13px!important}'
    + S + ' .hire .hceil .kind{font-size:11px}' + S + ' .hire .hceil .bargain{font-size:11px;padding:0 4px;letter-spacing:1px}'
    + S + ' .hire .hgun{display:inline-flex!important;align-items:center;margin:0!important;gap:3px!important;font-size:11px!important;white-space:nowrap}'
    + S + ' .hire .hgun img,' + S + ' .hire .hgun canvas{width:16px!important;height:16px!important}'
    + S + ' .hire.rare .hgun .arm{display:none!important}'   /* beside RARE and his level the reach is the held tip */
    + S + ' .hire .htrait{display:inline-flex;gap:4px;align-items:center;margin:0!important;font-size:11px!important;white-space:nowrap}'
    + S + ' .hire .htrait>span{display:none}'   /* his trait in words: the held tip */
    + S + ' .hire .htrait em.bst-traitline b.bst-chg{font-size:11px!important}'
    + S + ' .hire .hrare{display:inline-flex;align-items:center;gap:4px;margin:0!important;font-size:11px!important;white-space:nowrap}'
    + S + ' .hire .hrare b{padding:0 4px!important;letter-spacing:1px!important}' + S + ' .hire .hrare .hkit{display:none}'   /* his kit in words: the held tip (his weapon is on the line) */
    + S + ' .hire .hwhy,' + S + ' .hire .hsays,' + S + ' .hire .hedge{display:none!important}'   /* why he costs more, his own line, a rare man's edge: the held tip */
    /* a narrow list (a 360 px phone): the longest name's letters closer, BARGAIN says CEILING for him, RARE without the level */
    + '@container hirelist (max-width:359px){' + S + ' .hire .nm{letter-spacing:0!important}' + S + ' .hire.isbargain .hceil>b{display:none!important}' + S + ' .hire .hrare{font-size:0!important}' + S + ' .hire .hrare b{font-size:11px!important}}'
    /* his eight on one line: the icon, the number, his stars side by side over it (CHARACTER 6's strip), the bar a thin line under */
    + S + ' .hire .hstats{grid-area:5 / 1 / 6 / 4;align-self:start;display:grid!important;grid-template-columns:repeat(8,minmax(0,1fr));gap:0 2px!important;margin:0!important;padding:1px 4px!important;min-width:0;filter:none!important}'   /* eight equal columns: one stat's number and stars at one x down every man's row (rule 247(c) in a list) */
    + S + ' .hire .hstats span.bst-row{display:inline-flex!important;align-items:center;gap:1px!important;height:15px!important;min-height:0!important;flex:0 1 auto;min-width:0}'
    + S + ' .hire .hstats span[data-stat]::before{width:12px!important;height:12px!important;margin:0 1px 0 0!important;flex:none}'
    + S + ' .hire .hstats .bst-bar{position:relative;display:inline-block!important;width:auto!important;min-width:18px;height:14px!important;background:none!important;border:0!important;box-shadow:none!important;overflow:visible!important}'
    + S + ' .hire .hstats .bst-bar>.bst-fill,' + S + ' .hire .hstats .bst-bar>.bst-lit{top:auto!important;bottom:0!important;height:2px!important}'
    + S + ' .hire .hstats .bst-bar>.bst-tick{display:none!important}'
    + S + ' .hire .hstats .bst-bar>i.bst-n{position:static!important;display:block;font-size:11px!important;line-height:12px!important;text-align:left;padding:0!important;transform:none!important}'
    + S + ' .hire .hstats b.bst-chg,' + S + ' .hire .hstats .bst-pad{display:none!important}'
    + '@media (min-width:1100px) and (min-height:600px){' + S + ' .hire .hhead>.hcell{grid-area:1 / 1 / 6 / 2}' + S + ' .hire .hstats{grid-area:5 / 2 / 6 / 4}}'   /* the picker's 72 is taller than the four lines: it stands beside his eight too, the row the same height */
    /* HIRE: 'HIRE 50' and his night under it, the money as the bar's battery mark (rule 150), 44 tall */
    + S + ' .hire>.act{grid-area:1 / 3 / 4 / 4;align-self:start;display:grid!important;grid-template-columns:auto auto;justify-content:center;align-content:center;column-gap:5px;row-gap:1px;margin:0!important;padding:2px 4px!important;min-height:44px!important;height:44px;position:relative;z-index:1}'
    + S + ' .hire>.act>span{flex:none!important;font-size:11px;letter-spacing:1px;text-transform:uppercase;line-height:15px;align-self:center}'
    + S + ' .hire>.act>em{display:contents!important}'
    + S + ' .hire>.act>em .nsw,' + S + ' .hire>.act>em .nss{display:none}'
    + S + ' .hire>.act>em .nsp{display:inline-flex;align-items:center;gap:2px;font-size:13px;line-height:15px;font-weight:bold;color:#3e1608}'
    + S + ' .hire>.act>em .nsn{grid-column:1 / -1;display:inline-flex;align-items:center;justify-content:center;gap:1px;font-size:11px;line-height:13px;font-weight:normal;letter-spacing:0;white-space:nowrap;color:#3e1608}'
    + S + ' .hire>.act>em .nsp::after,' + S + ' .hire>.act>em .nsn i.nsb{content:"";display:inline-block;width:11px;height:11px;background:var(--bm-batt) center/contain no-repeat;image-rendering:pixelated}'
    /* the camp staff and NOT NOW under the men: side by side, a thumb tall; the men a row each, two to a row once the list is wide
       enough for two set rows (720: two of 357, the widest line's 211 px beside the face and HIRE) */
    + S + ' .acts:has(>.hire){display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:6px;row-gap:4px;align-items:start}'
    + S + ' .acts:has(>.hire)>.hire,' + S + ' .acts:has(>.hire)>.hsort,' + S + ' .acts:has(>.hire)>.gridh,' + S + ' .acts:has(>.hire)>:not(.act){grid-column:1 / -1}'
    + '@container hirelist (min-width:720px){' + S + ' .acts:has(>.hire)>.hire{grid-column:auto}}'
    + S + ' .acts:has(>.hire)>.act:not(.hire){margin:0!important;flex-wrap:wrap;gap:0 6px;font-size:11px!important}'
    + S + ' .acts:has(>.hire)>.act:not(.hire) span,' + S + ' .acts:has(>.hire)>.act:not(.hire) em{font-size:11px!important;flex:1 1 auto}'
    + S + '.ns-d3 #sbody>.who .say p{-webkit-line-clamp:1}'
    /* FIXES 11/10 (ask row 554): a retinue man's effect is never cut at the first step (upright it ran three lines of a 234 px column
       and was held to two, 'Everything you do gets talked...' with 150 px of glass to spare); the next step holds it to three lines, the
       short glass's last step to two in a half-row's wider column */
    + S + ' .retf:not(.open) .rdoes{display:block;-webkit-line-clamp:unset}'
    + 'html body #sheet.ns-d1.ns-d2 .retf:not(.open) .rdoes{display:-webkit-box;-webkit-line-clamp:3}'
    /* FIXES NINE 12/5 (ask row 554 upright, this lane's own leg F554, red on main since the hall grew its third follower): upright, at the
       dense steps, the man opened stood his figure at its whole size (80 x 124) above who he was and his words, so his card took 185 px,
       the sheet filled the glass to its last pixel at the last step and the keeper's words ('These want work. Look them ove') and the
       next follower's effect stayed cut with no glass left to un-cut them (UI THREE's __NO_LINE_CUT_WHILE_THERE_IS_GLASS__ measures and
       finds none). Sideways he already stands at half size beside his words (this file, FIXES 11/10); upright he stands the same way
       (40 x 62 beside who he was and his own words): about 60 px back, the keeper whole and every follower's line whole. No word
       changes; the figure is the same picture at half its pixels (it is drawn pixelated, so it stays crisp). */
    /* and, like an accordion, the man he opened is the one he reads: the others fold to their face, name and trade beside their own
       TAKE ON (UI FOUR's fullest-hall row, __THE_FULLEST_HALL_FITS__), their effect one tap away (a tap on a name opens that man and
       shows it whole). Measured upright, three by the door: the card 185 -> 161 px, each folded man 57 to 71 -> 44 px */
    + '@media (orientation:portrait){' + S + '.ns-d2 .acts:has(>.hire)>.retf.open .rmore{grid-template-columns:40px minmax(0,1fr);align-items:start}'
    +   S + '.ns-d2 .acts:has(>.hire)>.retf.open .rfig{width:40px!important;height:62px!important;align-self:start}'
    +   S + '.ns-d2 .acts:has(>.hire):has(>.retf.open)>.retf:not(.open) .rdoes{display:none!important}'
    +   S + '.ns-d2 .acts:has(>.hire):has(>.retf.open)>.retf:not(.open){grid-template-areas:"face nm act";align-items:center;min-height:44px}}'
    /* ---- THE SHOPS: the shelf and the bag are thumb-sized cells ---- */
    /* UI THIRTEEN (THE COMPARE STANDS WHOLE) (VAMILY rule 583, Paolo 12/7: 'it's always fucked up on the bottom of the screen.
       Sometimes it's not, sometimes it is'). MEASURED at his glass (390 x 664, the smith, six men): the sheet held 793 px of shop in
       573 with its overflow hidden, so the compare and its buttons were cut off the bottom; on a taller glass they were not (his
       'sometimes'). NOW a shop's sheet is a column: the keeper and the shelf stay put, the compare stands whole at the foot, and the
       bag is the one box a finger moves, and only when the glass cannot hold it (data-bagmoves: the sweep's named exception beside
       the hall's list, rule 558; Battle Brothers' stash moves the same way) ---- */
    /* 583(e) (Paolo 12/7, the live demo, while this was being built: 'the weapon comparison is even more offscreen now, for my team
       members' and, on its side, 'I could finally see the top three people, but I couldn't scroll down to see more'). MEASURED with a
       full crew (twenty): upright 390 x 844 the sheet held 1,4xx px; on its side 302 px held 807, the compare in a 172 px column with
       its three keys stacked, one man's row of room; on a laptop 680 held 928. NOW at every size: the sheet is a column the height of
       the glass it may take, the shelf stays whole, the bag gives its room first down to its header, its junk key and one row of pieces (it moves inside itself), and the compare stands whole
       at the foot with his men in a list that moves under a finger when the crew is bigger than the room (with its '▼ N MORE' cue).
       On its side the compare takes the wide middle column and the bag the narrow one (three to a row, moving). ---- */
    +   S + '.shopping:not(.ns-hall){display:flex!important;flex-direction:column}'
    +   S + '.shopping #sbody:has(>.acts>#shopstrip){flex:1 1 auto;min-height:0;grid-template-rows:minmax(0,1fr)}'
    +   S + '.shopping .acts:has(>#shopstrip){min-height:0;align-self:stretch}'
    +   S + '.shopping .acts:has(>#shopstrip)>.ns-shelf{flex:none}'
    +   S + '.shopping .acts:has(>#shopstrip)>.ns-bag[data-bagmoves]{flex:0 1000 auto;min-height:118px;overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#e0ad3a transparent}'
    +   S + '.shopping .acts>#shopstrip{flex:0 1 auto;min-height:0;display:flex!important;flex-direction:column}'
    +   S + '.shopping #shopstrip>.ss-facts,' + S + '.shopping #shopstrip>.ss-acts,' + S + '.shopping #shopstrip>.onman.ss-man>.lns{flex:none}'
    +   S + '.shopping #shopstrip>.onman.ss-man{flex:0 1 auto;min-height:0;height:auto!important;max-height:none}'
    +   S + '.shopping #shopstrip>.onman.ss-man>.fstrip.cmpmen{flex:0 1 auto;min-height:calc(var(--u-hit,44px) + 4px);overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;align-content:start;scrollbar-width:thin;scrollbar-color:#e0ad3a transparent}'
    /* 'MEND YOUR GEAR / Nothing of yours is broken.' takes 45 px to say there is nothing to do (rule 569: what he does not need is not
       on the glass); with nothing broken it folds away and the men get the room (THE SMITH MENDS keeps its line in the page) */
    +   S + '.shopping .ns-shelf>.gridh:has(+#mendnone),' + S + '.shopping .ns-shelf>#mendnone{display:none!important}'
    /* upright and on its side the body is a column (a laptop keeps its keeper beside the shop, the row bounded) */
    + '@media not all and (min-aspect-ratio:4/3),' + SHORT + '{'
    +   S + '.shopping #sbody:has(>.acts>#shopstrip){display:flex!important;flex-direction:column}'
    +   S + '.shopping #sbody:has(>.acts>#shopstrip)>.who{flex:none}'
    +   S + '.shopping .acts:has(>#shopstrip){flex:1 1 auto}'
    + '}'
    + S + ' .grid{grid-template-columns:repeat(auto-fill,minmax(44px,1fr))!important;gap:2px!important}'
    + S + ' .slot{aspect-ratio:auto!important;height:44px;min-height:44px!important;padding:1px!important;gap:0}'
    + S + ' .slot span.nm2,' + S + ' .slot>span:not([class]){display:none!important}'   /* the piece's name: its card, on a tap */
    + S + ' .slot img.pk{height:24px!important;max-width:80%}'
    + S + ' .slot em,' + S + ' .grid.bag .slot em{font-size:11px!important;line-height:12px}'
    + S + ' .slot em.money::before{width:9px!important;height:9px!important}'
    + S + ' .slot .kp,' + S + ' .slot .ys{font-size:0!important;width:6px;height:6px;border-radius:50%;background:#9fc38f;left:3px!important;top:3px!important}'   /* KEEP and YOURS: a green mark (the word on the strip) */
    + S + ' .slot .upm{font-size:11px!important}'
    + S + ' .ns-shelf{display:flex;flex-direction:column;gap:2px;min-width:0}'
    + S + ' .ns-bag{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:2px 4px;min-width:0;align-content:start}'
    + S + ' .ns-bag>*{grid-column:1 / -1;margin:0!important}' + S + ' .ns-bag>#selljunk:has(~#sortbag),' + S + ' .ns-bag>#sortbag{grid-column:auto}'
    + S + ' #selljunk{margin:2px 0!important;min-height:44px!important}' + S + ' #selljunk span,' + S + ' #selljunk em{font-size:11px!important}'
    /* __THE_JUNK_BUTTON_IN_HALF_A_ROW__ (UI FIVE 11/21, ask row 653, FOUND BY EYES 11/20: on an upright phone Caravans' smith said
       'Everybody wants a blade sharp fo...'). MEASURED (the demo, 390 x 844, Caravans' smith with a bag of 30): the sheet at its last
       step, the keeper's line held to one line; beside SORT the junk button had half a row, and its two parts stood side by side in it,
       so 'NO JUNK IN YOUR BAG' broke one word a line and its note was cut ('WHAT YOU KEEP SAYS KE'), the row about 80 px. In half a row
       its two parts stand one over the other, each whole, the row a thumb tall again; the 36 px it gives back is what lets the
       keeper's line stand whole (UI THREE's __NO_LINE_CUT_WHILE_THERE_IS_GLASS__ un-cuts it when the sheet still fits). No word changes */
    + S + ' .ns-bag>#selljunk:has(~#sortbag){flex-direction:column!important;align-items:flex-start!important;justify-content:center!important;gap:0!important;padding-top:2px!important;padding-bottom:2px!important}'
    + S + ' .ns-bag>#selljunk:has(~#sortbag)>span,' + S + ' .ns-bag>#selljunk:has(~#sortbag)>em{letter-spacing:0!important;line-height:14px!important;max-width:100%;overflow-wrap:normal;word-break:normal}'
    + S + ' .ns-bag>#selljunk:has(~#sortbag)>em{border-left:0!important;padding-left:0!important;white-space:normal!important}'
    + S + ' .shopstrip{position:static!important;margin:4px 0 0!important;padding:4px 0 0!important;box-shadow:none!important;gap:3px!important}'
    + S + ' .onman.ss-man{height:var(--ns-man-h,100px)!important;max-height:none}'   /* one height while he browses (rule 250): set by how many faces the company has (manHeight) */
    + S + ' .onman.ss-man .fstrip{gap:2px!important}'   /* UI THIRTEEN 12/7 (rule 583(e)): was 'flex-wrap:wrap; overflow:visible!important' for a row of faces that slid sideways; the men are rows in a grid now, and this override is what kept the list from ever moving under his finger (it spilled under the keys instead) */
    + S + ' .onman.ss-man .fstrip button{min-height:44px}'   /* UI THIRTEEN (rule 583): a man is a row now (his face, his whole name, his difference), never a 44 px square that ran names together */
    + S + ' .onman.ss-man .lns .ln .k,' + S + ' .onman.ss-man .fstrip .dv,' + S + ' .fstrip button,' + S + ' .fstrip .cmphad,' + S + ' .onman.ss-man .lns>button.blows,' + S + ' .onman.ss-man .lns>.staff{font-size:11px!important}'
    + S + ' .ss-hint{padding-top:2px!important;font-size:11px!important}'
    + S + ' .act.stline .stl small,' + S + ' .act.stline .sw,' + S + ' .act.stline .sb small,' + S + ' .act.tgline .stl small,' + S + ' .act.tgline .sb small{font-size:11px!important}'   /* ECONOMY 11/7: the stall's trade goods lines, the same */
    + S + ' .ss-acts{height:44px!important}'
    + S + ' .onman .wcls .k{font-size:11px}' + S + ' .mbars{gap:2px}'
    /* ---- A SHORT WIDE GLASS (the phone on its side): the keeper is a line across the top, not a column, so the rows and the
       shelf have the whole width ---- */
    + '@media ' + SHORT + '{'
    +   S + '{max-height:calc(100% - 8px)!important}'
    +   S + ' #sbody:has(>.who){display:block!important;padding-right:0!important}'
    +   S + ' #sbody>.who{flex-direction:row!important;align-items:flex-start}'
    +   S + '.shopping #sbody>.who .say p{min-height:0}'   /* on its side the keeper is one line across the top */
    +   S + ' #sbody>.who .say{display:flex;flex-wrap:wrap;gap:0 10px;align-items:baseline}' + S + ' #sbody>.who .say p{margin:0}'
    /* RETIRED 12/6 (UI TWELVE, rule 558): the hall's last-step layouts on a short glass (FIXES 11/10, FIXES 2 11/17, FIXES NINE 12/5:
       three columns of men, the followers in sixths, the opened man at two thirds) went with the hall's steps; the hall never steps
       now, its list moves. The keeper's two lines at the last step stay for every other sheet */
    +   S + '.ns-d3 #sbody>.who .say p{-webkit-line-clamp:2;font-size:var(--u-t2,12px);line-height:1.15}'
    /* a shop on its side: the shelf, the bag and the strip side by side */
    +   S + '.shopping .acts{display:grid!important;grid-template-columns:182px minmax(0,1fr) 172px;grid-template-rows:minmax(0,1fr);column-gap:8px;align-items:stretch}' + S + '.shopping .ns-shelf .grid{grid-template-columns:repeat(4,44px)!important}'
    /* UI THIRTEEN (rule 583(e)): the compare takes the wide middle column, the bag the narrow right one (header, junk, sort and its
       pieces each a row, three pieces across, the box moving) */
    +   S + '.shopping .acts>#shopstrip{grid-column:2;grid-row:1}' + S + '.shopping .acts>.ns-bag{grid-column:3;grid-row:1;align-content:start}' + S + '.shopping .acts>.ns-shelf{grid-column:1;grid-row:1}'
    +   S + '.shopping .ns-bag{grid-template-columns:minmax(0,1fr)}' + S + '.shopping .ns-bag>*{grid-column:1!important}'
    +   S + '.shopping .ns-bag>#selljunk{flex-direction:column!important;align-items:flex-start!important;justify-content:center!important;gap:0!important;padding-top:2px!important;padding-bottom:2px!important}'
    +   S + '.shopping .ns-bag>#selljunk>span,' + S + '.shopping .ns-bag>#selljunk>em{letter-spacing:0!important;line-height:14px!important;max-width:100%;white-space:normal!important;border-left:0!important;padding-left:0!important}'
    +   S + '.stalling .act.stline,' + S + '.stalling .act.tgline{min-height:46px!important;padding:1px 4px!important}' + S + '.stalling .stallstrip .ss-facts{height:auto!important;max-height:30px}' + S + '.stalling .acts>.slots{margin:0!important}'
    +   S + '.shopping .acts>#shopstrip{margin:0!important;padding:0!important;border:0!important}'
    /* FIXES 11/9 (ask row 535, EYES 11/8: on its side BEST / BEST FOR THE PRICE was drawn over the keeper's sentence). MEASURED 844 x
       390: the keeper's row kept 0 px for the switch, because the phone-on-the-right rule (bohemia_phone.js, the close X to the left)
       sets that row's right padding to 0 !important, and even unbeaten min(46%,420px) was 368 px for a switch that took 386 (its
       328 and its 58 from the edge). The switch is a fixed 300 px and the row keeps 300 + 58 + 10 px whichever side the phone is on */
    +   'html:not(#ns-x) body #sheet.ns-d1 #sbody:has(.hsort)>.who{padding-right:368px!important}'   /* one id more than the phone's rule, whichever is planted last */
    +   S + ' .acts>.hsort{position:absolute;top:6px;right:58px;width:300px;margin:0!important}'
    /* the board's clients on a short glass: a thumb-tall row each, so the board stays under half the glass */
    +   S + ' .act.client{min-height:44px!important;padding:2px 8px!important}' + S + ' .act.client .face.small{width:32px!important;height:32px!important;flex:0 0 32px!important}'
    /* FIXES 11/9 (row 533): on a short wide glass a card is wide enough for the pay beside the job (two cards a row), so the pay keeps its
       place on the right and the board stays under half the glass; the card still never shrinks under its words */
    +   S + ' .act.client{grid-template-columns:32px minmax(0,1fr) auto!important;grid-template-areas:"face cl em"!important;align-items:center!important}' + S + ' .act.client>em{white-space:nowrap!important}'
    +   S + ' .acts:has(>.act.client){display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:3px 6px}' + S + ' .acts:has(>.act.client)>:not(.act){grid-column:1 / -1}'
    +   S + '.stalling .acts{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:8px;row-gap:3px;align-content:start}'
    +   S + '.stalling .acts>:not(.act){grid-column:1 / -1}}'
    /* ==== __THE_SMITHS_LINE_IS_WHOLE__ (FIXES 3 11/21, ask row 653, FOUND BY EYES 11/20, e05: Caravans' smith upright, 'Everybody wants
       a blade sharp fo...'). MEASURED on the demo upright, a smith's sheet on market day: with nothing of his broken the sheet fits at its
       first step and the line is whole (two lines); with a man's gear broken the two MEND rows push it to the last step, where the
       keeper is held to ONE line, and even so it ran 49 px past its box (BUY IT half under the glass); three men broken, 141; on its side
       three men broken, 192. NOW, at the last step and only in a shop showing its MEND buttons (every other shop exactly as before): the mend buttons' header off (every button says Mend), their
       words wrap by the word beside small stacked damage bars (his words on each untouched); the bag shows what is in it and ONE row of
       empty boxes, not all 36 (the header still says how many of 36; the crew screen dropped its 36 empties the same way). Upright the
       keeper's words in two lines (12 px, as on a short glass), the mend buttons two to a row, the bag's header beside its junk bar (as
       on its side). On its side the mend buttons four to a row in one band with the shelf over the bag. MEASURED after: upright one,
       three and six men broken, on its side one and three: the line whole, the sheet inside its box, BUY IT on the glass. ==== */
    /* both ways: the mend header off (every button says Mend), the tape mark small, the words wrap by the word, the bars stacked; the bag's
       full boxes and one row of empty ones */
    + 'html body #sheet.ns-d1.ns-d3.shopping:has(#mendall):not(#ns-x) .ns-shelf>.gridh:has(+#mendall){display:none}'
    + 'html body #sheet.ns-d1.ns-d3.shopping:has(#mendall):not(#ns-x) .ns-shelf>#mendall .pk{width:22px!important;height:22px!important;flex:none}'
    + 'html body #sheet.ns-d1.ns-d3.shopping:has(#mendall):not(#ns-x) .ns-shelf>#mendall>span,html body #sheet.ns-d1.ns-d3.shopping:has(#mendall):not(#ns-x) .ns-shelf>.mendman>span:first-child{flex:1 1 auto;white-space:normal;line-height:13px;font-size:11px;letter-spacing:0;min-width:0;overflow-wrap:normal;word-break:normal}'
    + 'html body #sheet.ns-d1.ns-d3.shopping:has(#mendall):not(#ns-x) .ns-shelf>.mendman .mbars{flex:0 0 30px;flex-direction:column;gap:2px}'
    + 'html body #sheet.ns-d1.ns-d3.shopping:has(#mendall):not(#ns-x) .ns-shelf>#mendall>em,html body #sheet.ns-d1.ns-d3.shopping:has(#mendall):not(#ns-x) .ns-shelf>.mendman>em{flex:none;padding-left:4px!important;margin-left:0!important}'
    + 'html body #sheet.ns-d1.ns-d3.shopping:has(#mendall):not(#ns-x) #baggrid>.slot:not(.full)~.slot:not(.full)~.slot:not(.full)~.slot:not(.full)~.slot:not(.full)~.slot:not(.full)~.slot:not(.full)~.slot:not(.full)~.slot:not(.full){display:none!important}'   /* the ninth empty box on */
    /* upright: the keeper in two lines, the mend buttons two to a row, the bag's header beside its junk bar */
    + '@media (orientation:portrait){'
    +   'html body #sheet.ns-d1.ns-d3.shopping:has(#mendall):not(#ns-x) #sbody>.who .say p{-webkit-line-clamp:2;font-size:var(--u-t2,12px);line-height:1.15}'
    +   'html body #sheet.ns-d1.ns-d3.shopping:has(#mendall):not(#ns-x) .ns-shelf:has(>#mendall){display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:2px 4px}'
    +   'html body #sheet.ns-d1.ns-d3.shopping:has(#mendall):not(#ns-x) .ns-shelf:has(>#mendall)>*{grid-column:1 / -1}'
    +   'html body #sheet.ns-d1.ns-d3.shopping:has(#mendall):not(#ns-x) .ns-shelf:has(>#mendall)>#mendall,html body #sheet.ns-d1.ns-d3.shopping:has(#mendall):not(#ns-x) .ns-shelf:has(>#mendall)>.mendman{grid-column:auto;min-width:0;padding:2px 6px!important;column-gap:4px}'
    +   'html body #sheet.ns-d1.ns-d3.shopping:has(#mendall):not(#ns-x) .ns-bag{grid-template-columns:auto minmax(0,1fr) minmax(0,1fr)}'
    +   'html body #sheet.ns-d1.ns-d3.shopping:has(#mendall):not(#ns-x) .ns-bag>.ns-bagh{grid-column:1;align-self:center;white-space:nowrap}'
    +   'html body #sheet.ns-d1.ns-d3.shopping:has(#mendall):not(#ns-x) .ns-bag>#selljunk{grid-column:2 / -1}' + 'html body #sheet.ns-d1.ns-d3.shopping:has(#mendall):not(#ns-x) .ns-bag>#selljunk:has(~#sortbag){grid-column:2}' + 'html body #sheet.ns-d1.ns-d3.shopping:has(#mendall):not(#ns-x) .ns-bag>#sortbag{grid-column:3}}'
    /* on its side (its shop's three columns keep their places otherwise): the mend buttons, four to a row, and the shelf in one band
       across the first two columns, the bag under it, the strip on the right the whole height (MEASURED before: three men broken, the
       mend rows piled into the 182 px column at 61 px each and the sheet ran 192 px past its box) */
    + '@media ' + SHORT + '{'
    +   'html body #sheet.ns-d1.ns-d3.shopping:has(#mendall):not(#ns-x) .acts:has(>.ns-shelf>#mendall){grid-template-rows:auto 1fr}'
    +   'html body #sheet.ns-d1.ns-d3.shopping:has(#mendall):not(#ns-x) .acts:has(>.ns-shelf>#mendall)>.ns-shelf{grid-column:1 / 3;grid-row:1;display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr));gap:2px 4px}'
    +   'html body #sheet.ns-d1.ns-d3.shopping:has(#mendall):not(#ns-x) .acts:has(>.ns-shelf>#mendall)>.ns-shelf>*{grid-column:1 / -1}'
    +   'html body #sheet.ns-d1.ns-d3.shopping:has(#mendall):not(#ns-x) .acts:has(>.ns-shelf>#mendall)>.ns-shelf>#mendall,html body #sheet.ns-d1.ns-d3.shopping:has(#mendall):not(#ns-x) .acts:has(>.ns-shelf>#mendall)>.ns-shelf>.mendman{grid-column:auto;min-width:0;padding:2px 4px!important;column-gap:3px;min-height:44px!important}'
    +   'html body #sheet.ns-d1.ns-d3.shopping:has(#mendall):not(#ns-x) .acts:has(>.ns-shelf>#mendall)>.ns-shelf #shelfgrid{grid-template-columns:repeat(auto-fill,44px)!important}'
    +   'html body #sheet.ns-d1.ns-d3.shopping:has(#mendall):not(#ns-x) .acts:has(>.ns-shelf>#mendall)>.ns-bag{grid-column:1 / 3;grid-row:2}' + 'html body #sheet.ns-d1.ns-d3.shopping:has(#mendall):not(#ns-x) .acts:has(>.ns-shelf>#mendall)>#shopstrip{grid-column:3;grid-row:1 / 3}}';

  /* the hall's row (rule 558, UI TWELVE 12/6): his three set lines (ns-hl): the ceiling (ns-l1); RARE and his weapon (ns-l2); his
     trait (ns-l3), each line there even when it is empty, so every row is one shape; HIRE's money as marks; the words his row does not
     show are on a held finger (data-tip) */
  function hallRows(doc) {
    var hs = doc.querySelectorAll('#sheet .hire');
    for (var i = 0; i < hs.length; i++) {
      var h = hs[i]; if (h.__nsRow) continue; h.__nsRow = 1;
      var t = h.querySelector('.hiret'), hd = h.querySelector('.hhead'); if (!t) continue;
      var hl = doc.createElement('div'); hl.className = 'ns-hl';
      [['ns-l1', ['.hceil']], ['ns-l2', ['.hrare', '.hgun']], ['ns-l3', ['.htrait']]].forEach(function (L) { var ln = doc.createElement('div'); ln.className = L[0];
        L[1].forEach(function (s) { var e = t.querySelector(':scope > ' + s); if (e) ln.appendChild(e); }); hl.appendChild(ln); });
      t.insertBefore(hl, hd ? hd.nextSibling : t.firstChild);
      var tip = [], said = function (e) { if (e && e.textContent.trim()) tip.push(e.textContent.trim()); };
      ['.hwhy', '.hedge', '.hsays', '.htrait > span', '.hrare .hkit'].forEach(function (s) { said(h.querySelector(s)); });   /* .hkit: a rare man's kit in words (rule 558: his row shows the weapon) */
      if (h.classList.contains('rare')) said(h.querySelector('.hgun .arm'));   /* beside RARE and his level his reach is left off the row */
      said(h.querySelector('.hstarsay'));   /* his stars whole (CHARACTER 9 12/5) */
      var tl = h.querySelector('.htrait b'); if (tl) tip.unshift(tl.textContent + ':');
      if (tip.length && !h.dataset.tip) h.dataset.tip = tip.join(' ');   /* draft:true: the card's own words, joined */
      var em = h.querySelector(':scope > .act > em'); if (em && !em.__ns) moneyMarks(doc, em);
    }
  }
  /* '65 batteries  ·  3 batteries a night' -> the same words (textContent unchanged), the word 'batteries' drawn as the mark */
  function moneyMarks(doc, em) {
    em.__ns = 1;
    var m = /^\s*(\d+)\s+(batter(?:y|ies))(\s*·\s*)(\d+)\s+(batter(?:y|ies))(\s+a night)\s*$/.exec(em.textContent);
    var one = m ? null : /^\s*(\d+)\s+(batter(?:y|ies))\s*$/.exec(em.textContent);
    if (!m && !one) return;
    var sp = function (c, txt, kids) { var e = doc.createElement(c === 'nsp' || c === 'nsn' ? 'b' : 'i'); e.className = c; if (txt != null) e.textContent = txt; (kids || []).forEach(function (k) { e.appendChild(k); }); return e; };
    em.textContent = '';
    if (one) { em.appendChild(sp('nsp', null, [doc.createTextNode(one[1]), sp('nsw', ' ' + one[2])])); return; }
    em.appendChild(sp('nsp', null, [doc.createTextNode(m[1]), sp('nsw', ' ' + m[2])]));
    em.appendChild(sp('nss', m[3]));
    var night = sp('nsn', null, [doc.createTextNode(m[4]), sp('nsw', ' ' + m[5]), sp('nsb', ''), doc.createTextNode(m[6].replace(/^\s+/, ' '))]);
    em.appendChild(night);
  }
  /* a shop's sheet in three parts he can see at once: the mending and the shelf (ns-shelf), the bag (ns-bag), the strip. The
     shop is built whole on every open, so the parts are cut again each time; on the phone upright they stack as before */
  function shopCols(doc) {
    var bh = doc.querySelectorAll('#sheet .gridh'); for (var q = 0; q < bh.length; q++) { var nx = bh[q].nextElementSibling; bh[q].classList.toggle('ns-bagh', !!nx && (nx.id === 'selljunk' || nx.id === 'baggrid')); }
    var acts = doc.querySelector('#sheet .acts'), bag = acts && acts.querySelector(':scope > #baggrid');
    if (!acts || !bag || acts.querySelector(':scope > .ns-bag')) return;
    var kids = [].slice.call(acts.children), at = -1;
    for (var i = 0; i < kids.length; i++) { var n = kids[i].nextElementSibling; if (kids[i].classList.contains('gridh') && n && (n.id === 'selljunk' || n.id === 'baggrid')) { at = i; break; } }
    if (at < 0) return;
    var shelf = doc.createElement('div'); shelf.className = 'ns-shelf'; var bg = doc.createElement('div'); bg.className = 'ns-bag'; bg.setAttribute('data-bagmoves', '583');   /* UI THIRTEEN (rule 583): the one box a finger may move in a shop */
    var strip = acts.querySelector(':scope > #shopstrip');
    kids.forEach(function (k, j) { if (k === strip) return; (j < at ? shelf : bg).appendChild(k); });
    acts.insertBefore(bg, strip || null); acts.insertBefore(shelf, bg);
  }
  /* the shop strip's man box: room for every man's row of the company and his one reserved line; the same for every piece he taps
     (the company does not change while he browses). UI THIRTEEN 12/7 (rule 583): the rows' own height, read from their grid (a
     name that takes two lines takes them for every piece), never a count of 46 px faces */
  function manHeight(doc) {
    var sh = doc.getElementById('sheet'), m = sh && sh.querySelector('.onman.ss-man'); if (!m) return;
    var fs = m.querySelector('.fstrip');
    /* a shop that sells armour (on its shelf or in his bag) gives the box one more line for the armour's class and its walk (.wcls),
       so a helmet and a sledge tapped in the same visit draw the same box */
    var arm = false; try { var st = window.BohemiaSettlement && BohemiaSettlement.state; arm = !!st && ((st.stock && st.stock[st.open]) || []).concat(st.stash || []).some(function (i) { return i && (i.kind === 'body' || i.kind === 'head'); }); } catch (e) {}
    var h = 8 + (fs && fs.children.length ? fs.offsetHeight + 4 : 0) + 46 + (arm ? 18 : 0);
    if (sh.style.getPropertyValue('--ns-man-h') !== h + 'px') sh.style.setProperty('--ns-man-h', h + 'px');
  }
  /* SAY LESS ONE 12/13 (rule 643(c)): a settlement's sheet takes the dense dress (ns-d1) and no step past it; when it still does not fit
     it SCROLLS (opts.scrolls: its scroll is his, never put back to the top), never a word taken off, never a line cut */
  function townSheet() {
    var sh = document.getElementById('sheet'); if (!sh) return false;
    sh.setAttribute('data-scrolls', '643');   /* SAY LESS ONE (rule 643(c)): the sheet may move up and down; the sweeps read this mark */
    css(document, 'ns-town', TOWN_CSS);
    var whole = function () { var o = ''; try { o = (window.BohemiaSettlement && BohemiaSettlement.state && BohemiaSettlement.state.open) || ''; } catch (e) {} return /^(hall|smith|armourer|arms|stall)$/.test(o) || !!sh.querySelector('.hire, #shelfgrid, #baggrid, #stallstrip'); };
    /* the sheet's choices (rule 621): the picker's buttons on a pick, else the last row of the sheet that is only buttons */
    var choices = function () { var b = document.getElementById('sbody'); if (!b) return null; var g = b.querySelector(':scope > .bm-mp .mp-go'); if (g) return g;
      var a = b.querySelectorAll(':scope > .acts'); a = a[a.length - 1]; return a && a.children.length && [].every.call(a.children, function (k) { return k.tagName === 'BUTTON'; }) ? a : null; };
    fit(sh, { levels: 1, scrolls: function () { return !sh.classList.contains('ns-hall') && !sh.classList.contains('shopping'); }, choices: choices, key: function () { var o = ''; try { o = BohemiaSettlement.state.open || ''; } catch (e) {} var p = document.querySelector('#sbody .say p'); return o + '|' + (p ? p.textContent : ''); }, zoomEl: function () { return document.getElementById('sbody'); }, cap: function () { if (sh.classList.contains('ns-hall')) return hallWhole(sh); if (sh.classList.contains('ns-whole')) return true; var r = sh.getBoundingClientRect(); return r.width * r.height <= 0.5 * innerWidth * innerHeight; }, before: function () { hallRows(document); hallList(sh); shopCols(document); manHeight(document); sh.classList.toggle('ns-whole', whole()); }, after: function () { hallMore(sh); } });
    return true;
  }
  /* THE HALL'S LIST (rule 558): the sheet holding the men is a column (ns-hall) and the list under the keeper is the one box that
     moves, marked for the sweep (data-hirelist); when there is more below than the glass shows, the last row fades (ns-more) */
  var HIRE_ROW = 103;   /* the set row, px: 3 + 15 + 1 + 15 + 1 + 15 + 1 + 15 + 1 + 33 + 3 (the grid in TOWN_CSS's hall section); STATS ONE 12/12
                           (rule 616): his eight one cell each, two lines of four (14 px a line), so the stat line is 33, was 27 */
  function hallList(sh) {
    var acts = sh.querySelector('#sbody > .acts'), on = !!(acts && acts.querySelector(':scope > .hire'));
    sh.classList.toggle('ns-hall', on);
    [].forEach.call(sh.querySelectorAll('[data-hirelist]'), function (e) { if (e !== acts || !on) e.removeAttribute('data-hirelist'); });
    if (!on) return;
    acts.setAttribute('data-hirelist', '558');
    if (!acts.__nsMore) { acts.__nsMore = 1; acts.addEventListener('scroll', function () { hallMore(sh); }, { passive: true }); }
  }
  function hallMore(sh) {
    var acts = sh.querySelector('#sbody > .acts[data-hirelist]'); if (!acts) return;
    var more = acts.scrollHeight - acts.clientHeight - acts.scrollTop > 2;
    if (acts.classList.contains('ns-more') !== more) acts.classList.toggle('ns-more', more);
  }
  /* a larger UI size draws the hall as large as still keeps every man's row whole: no name, ceiling, weapon or trait line runs past
     its own box (the rows never take a density step, so the size is the only thing that can crowd them) */
  function hallWhole(sh) {
    var ls = sh.querySelectorAll('.hire .nm, .hire .ns-hl > div');
    for (var i = 0; i < ls.length; i++) if (ls[i].scrollWidth > ls[i].clientWidth + 1) return false;
    return true;
  }

  /* ---------------- THE SETTINGS CARD (#setcard, the shell's one card): one card, every row, a grid ---------------- */
  var C = 'html body #setwrap.ns-d1 #setcard';
  var SET_CSS = ''
    + C + '{width:min(calc(100% - 16px),920px)!important;max-height:calc(100% - 16px)!important;overflow:hidden!important;display:grid!important;'
    +   'grid-template-columns:repeat(auto-fill,minmax(150px,1fr));grid-auto-flow:row;column-gap:10px;row-gap:1px;align-content:start;align-items:center;padding:8px 12px 6px!important;box-sizing:border-box}'
    + C + '>*{margin:0!important;min-width:0}'
    + C + '>.seth,' + C + ' #setphone>.seth{grid-column:1 / -1;justify-self:start;margin:0!important;padding:1px 6px 2px!important;font-size:11px!important;line-height:13px!important}'
    + C + '>.seth{grid-column:auto}'   /* the card's own name takes one place; the rows pack beside it */
    + 'html body #setwrap.ns-d2 #setcard{grid-auto-flow:row dense}'   /* the next step: a short row fills the hole a wide one left */
    + C + '>#setphone{display:contents}'   /* the phone's rows are the card's rows: they take the grid's places like any other */
    + C + ' .setrow{gap:6px!important;min-height:44px;margin:0!important}'
    + C + ' .setrow:has(.pside) .setlab{flex-basis:48px!important}' + C + ' .pside button{min-width:44px}'
    + C + ' .setlab{flex:0 0 58px!important;font-size:11px!important;letter-spacing:.6px!important;line-height:1.1;overflow-wrap:anywhere}'
    + C + ' .setbtn{padding:0 6px!important;font-size:11px!important;letter-spacing:.4px!important;line-height:1.15}'   /* words read from the left (SETTINGS IN OUR MATERIALS) */
    + C + ' #setdiff .setbtn{font-size:11px!important;opacity:.8}'
    + C + ' .setbars{gap:3px!important;min-width:0}'
    + C + ' .setslide{min-width:0}' + C + ' .setslide input{min-width:0;width:100%}'
    + C + ' .setnum,' + C + ' .setslide span{font-size:11px!important}' 
    + C + ' .setrow #setcalib{margin:0 0 0 4px!important;flex:none;min-height:0}'   /* SLOP HUNT SCREENS: inside its row, beside the bars */
    /* SLOP HUNT SCREENS 12/15 (ask row 1250, find S10): THE KEYS ARE ONE SHORT BAND ACROSS THE CARD. On his 1920 laptop the keys list was
       one grid item two places wide and twenty rows tall, so its grid row stretched: the left half of the card stood empty beside it,
       BACK TO THE GAME dangled alone at the bottom, and the list's last lines ran over each other. Now it takes the card's whole width,
       four pairs to a line (five lines, not twenty), above SAVE, QUIT and BACK TO THE GAME */
    + C + ' #setkeys{grid-column:1 / -1;min-height:0;align-items:flex-start}'
    + C + ' #setkeys .setkeylist{grid-template-columns:repeat(4,max-content minmax(0,1fr));column-gap:8px;row-gap:3px}'
    + C + ' #setkeys .setkeylist span{line-height:1.2;overflow-wrap:anywhere}'
    + C + ' #setcalib{grid-column:span 1;min-height:40px;max-height:44px;display:flex;align-items:center;gap:6px;overflow:hidden}' + C + ' #setcalib canvas{flex:none;height:32px!important}' + C + ' #setcalib span{line-height:1.1!important}' + C + ' #setcalib span{font-size:11px!important;line-height:1.2}' + C + ' #setcalib canvas{height:36px!important;width:auto!important}'
    + C + ' [id$=say]{font-size:11px!important;line-height:1.25}'
    + C + ' #setdiffsay{grid-column:span 2;font-size:11px!important;line-height:1.2;margin:0!important}'
    + C + ' .pa{grid-column:span 2;min-height:44px;margin:0!important;gap:4px}' + C + ' .pa span{font-size:11px!important}' + C + ' .pa img{height:36px!important;width:auto!important}'
    + C + '>#setclose,' + C + '>.setbtn.wide{grid-column:span 1}'   /* BACK TO THE GAME takes one place: it stands beside the last row, not under it */
    + C + ' small,' + C + ' em{font-size:11px}'
    /* a row of three or more choices (the volume's bars, the text, the light, the difficulty) takes two places, so each choice
       keeps a thumb's width */
    + C + ' .ns-span{grid-column:span 2}'
    + C + ' .ns-gone{display:none!important}'
    + C + ' #setui{display:flex;gap:3px}' + C + ' #setui .setbtn{flex:1 1 0;min-width:44px;min-height:44px;display:flex;align-items:center;justify-content:flex-start;padding:0 6px!important}'
    + C + ' #setui .setbtn.on{background:var(--u-tape-go,linear-gradient(#e8b85e,#a8752c))!important;color:#1f1710!important}'   /* THE TAPE (UI FIFTEEN 12/8, rule 597(f)): the picked size is the amber bar */
    /* __THE_SETTINGS_FIT_UPRIGHT__ (UI FIVE 11/21, ask row 635, PLUMBER 8's red: upright the card showed 23 of its 24 rows, BACK TO
       THE GAME 794 to 838 in a card that ends at 836, 8 px over at the second step). The third step, only where the second still runs
       over: the three sound sliders (music, ambience, effects) take one place each, two to a row, so the card loses a whole row of 44;
       each keeps a thumb's travel (about 86 px of a 170 place) and its number. The volume's own bars and the light's keep two places. */
    + 'html body #setwrap.ns-d1.ns-d3 #setcard .setrow.ns-span:has(> .setslide){grid-column:span 1!important}'
    /* __A_SLIDER_KEEPS_ITS_TRAVEL__ (FIXES 4 11/27, CAMP FOUR's full suite: ONE SONG ONLY O10 red; rule 495(a), the cause is this step's
       place). MEASURED on the demo upright: in one place of 170 px the label (58) and the number (26 + 8) left the range 72 px under a
       26 px knob, about 46 px of travel for 0 to 100: a tap a quarter along read 0, three quarters 100, and his finger could not set the
       music or the ambience between. The label now stands over its slider in that place (12 px), so the range takes the place's width
       less its number: 136 px. The two slider rows grow 12 px each; the card still fits (this step saved a 44 px row). */
    + 'html body #setwrap.ns-d1.ns-d3 #setcard .setrow.ns-span:has(> .setslide){flex-direction:column!important;align-items:stretch!important;justify-content:center;gap:0!important}'
    + 'html body #setwrap.ns-d1.ns-d3 #setcard .setrow.ns-span:has(> .setslide)>.setlab{flex:0 0 auto!important;line-height:12px!important}'
    + 'html body #setwrap.ns-d1.ns-d3 #setcard .setrow.ns-span:has(> .setslide)>.setslide{flex:0 0 auto!important;min-height:44px!important}'
    + 'html body #setwrap.ns-d1.ns-d3 #setcard .setrow.ns-span:has(> .setslide)>.setslide input{height:44px!important}'
    /* and the card's name takes its own row there, so the grid's filling never pulls a slider up beside it: the sound stays together
       in its order (the volume, MUSIC beside AMBIENCE, EFFECTS beside MUTE) and the light's picture stays under its own row */
    + 'html body #setwrap.ns-d1.ns-d3 #setcard>.seth{grid-column:1 / -1!important}';
  /* UI SEVENTEEN 12/13 (SWEEP ONE #10, rule 607: 'organize things, clean things up'): the card's rows were laid in the order each lane
     added them (the phone's rows between the sound and the light, FIGHTS after the phone, the test door beside SAVE), so the grid
     scattered them. One order, read top to bottom: the sound, the screen, the fight, the phone, the game. A row nobody named here keeps
     its place among the others, before the phone. Moved only when the order is wrong (a sorted card is never touched) */
  var U17_ORDER = ['setvol', 'setmusic', 'setamb', 'setsfx', 'setmute', 'setui', 'setbright', 'setcalib', 'setflash', 'setmotion', 'setshake',
    'setdiff', 'setdiffsay', 'setcams', 'setcamssay', 'setenc', 'setphone', 'setkeys', 'setsave', 'setvote', 'setcrisis', 'setclose'];   /* SLOP HUNT SCREENS (find S10): the keys' band before the game's own row, so SAVE, QUIT and BACK end the card together */
  function u17Rank(n, seth) {
    if (n === seth) return -1;
    for (var i = 0; i < U17_ORDER.length; i++) { var id = U17_ORDER[i]; if (n.id === id || (n.querySelector && n.querySelector('#' + id))) return i; }
    return U17_ORDER.indexOf('setphone') - 0.5;
  }
  function u17Order(card) {
    var kids = [].slice.call(card.children), seth = null;
    for (var k = 0; k < kids.length; k++) if (kids[k].classList && kids[k].classList.contains('seth')) { seth = kids[k]; break; }
    var sorted = kids.map(function (n, i) { return { n: n, r: u17Rank(n, seth), i: i }; }).sort(function (a, b) { return a.r - b.r || a.i - b.i; });
    for (var j = 0; j < sorted.length; j++) if (sorted[j].n !== kids[j]) { sorted.forEach(function (x) { card.appendChild(x.n); }); return true; }
    return false;
  }
  /* UI SEVENTEEN 12/13: THE CARD'S GLASS. The free box the card may take: inside the notch, the home bar and the rounded sides (the safe
     area, read off a probe of its own, never the wrap's padding, which this sets), under the game's top bar (the card stood over its
     numbers once the wall behind it went clear), and clear of the phone (above it upright, beside it on its side). The wrap's padding is
     set to that box, so the card centres in it; data-u17-place says which way the phone was left free (the gate reads it) */
  function u17Safe() {
    var p = document.getElementById('u17inset');
    if (!p) { p = document.createElement('div'); p.id = 'u17inset'; p.setAttribute('style', 'position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;'
      + 'padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)'); (document.body || document.documentElement).appendChild(p); }
    var c = getComputedStyle(p); return { t: parseFloat(c.paddingTop) || 0, r: parseFloat(c.paddingRight) || 0, b: parseFloat(c.paddingBottom) || 0, l: parseFloat(c.paddingLeft) || 0 };
  }
  function u17BarBottom() {
    if (document.body.classList.contains('setatstart')) return 0;
    var out = 0, fs = document.querySelectorAll('iframe');
    for (var i = 0; i < fs.length; i++) { try { var f = fs[i], fr = f.getBoundingClientRect(); if (fr.width < 40 || getComputedStyle(f).display === 'none' || getComputedStyle(f).visibility === 'hidden') continue;
      var d = f.contentDocument, b = d && d.getElementById('bmtb'); if (!b) continue; var r = b.getBoundingClientRect(), cs = d.defaultView.getComputedStyle(b);
      if (r.height < 4 || cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < 0.1) continue; out = Math.max(out, fr.top + r.bottom * (fr.width / (d.documentElement.clientWidth || fr.width))); } catch (e) {} }
    return out;
  }
  function u17Free(w) {
    var W = innerWidth, H = innerHeight, S = u17Safe(), ph = phoneBand(), place = 'whole';
    var x0 = S.l + 8, x1 = W - S.r - 8, y0 = Math.max(S.t, u17BarBottom()) + 6, y1 = H - S.b - 8;
    if (ph) {
      if (H >= W) { y1 = Math.min(y1, ph.top - 10); place = 'up'; }
      else if (ph.side === 'left') { x0 = Math.max(x0, ph.right + 10); place = 'right'; }
      else { x1 = Math.min(x1, ph.left - 10); place = 'left'; }
    }
    if (w) { if (w.getAttribute('data-u17-place') !== place) w.setAttribute('data-u17-place', place);
      var pad = [y0, W - x1, H - y1, x0].map(function (v) { return Math.max(0, Math.round(v)) + 'px'; }).join(' ');
      if (w.style.getPropertyValue('padding') !== pad) w.style.setProperty('padding', pad, 'important'); }
    return { x0: x0, x1: x1, y0: y0, y1: y1, place: place };
  }
  /* UI SEVENTEEN 12/13: where the phone stands on this glass while the game is up ({left, top, right, bottom, side}), else null */
  function phoneBand() {
    try { if (document.body.classList.contains('setatstart')) return null; var P = window.BohemiaPhone, r = P && P.rect ? P.rect() : null;
      if (!r || !r.on || !(r.width > 4)) return null; var e = document.getElementById('bohphone'); if (!e || getComputedStyle(e).display === 'none') return null; return r; } catch (e) { return null; }
  }
  function settingsCard() {
    var w = document.getElementById('setwrap'), card = document.getElementById('setcard'); if (!w || !card) return false;
    css(document, 'ns-set', SET_CSS);
    /* the brightness picture stays under its own row (the phone's rows were laid in between them) */
    var bri = document.getElementById('setbright'), cal = document.getElementById('setcalib');
    var mark = function () {
      u17Order(card);
      /* SLOP HUNT SCREENS 12/15 (ask row 1226, find S3): THE BRIGHTNESS PICTURE IS IN THE BRIGHT ROW. It was the card's own grid item after
         BRIGHT, and the grid's dense packing (ns-d2) lifted it into the hole beside MUTE, four rows from the slider it tests: on his phone
         upright a dark box with nothing in it beside the sound. Now it is the BRIGHT row's last piece, so nothing can carry it away */
      if (bri && cal && bri.parentNode && bri.parentNode.parentNode === card && cal.parentNode !== bri.parentNode) bri.parentNode.appendChild(cal);
      var rows = [].slice.call(card.querySelectorAll('.setrow'));
      for (var i = 0; i < rows.length; i++) { var r = rows[i];
        var ctl = r.lastElementChild; if (ctl && ctl.id === 'setcalib') ctl = ctl.previousElementSibling;
        r.classList.toggle('ns-span', !!ctl && ctl !== r.firstElementChild && (ctl.children.length >= 3 || ctl.classList.contains('setslide'))); }   /* a slider needs a thumb's travel: two places */
    };
    sizeRow(card);
    /* UI EIGHT 12/5 (rule 480(c)): the card is laid out while it is closed (the shell's #setwrap rule: visibility, not display), so its fit
       is measured and kept while it is closed, and opening it changes nothing of its shape (still: its 'on' is not in its shape); what
       does is opened from the start screen (a row hidden there) or a font come in late, so those are its key */
    var fontsIn = 0;   /* a font that finishes loading after the card was fitted changes its words' widths: fitted again, closed */
    try { document.fonts.addEventListener('loadingdone', function () { fontsIn++; lookAgain(w); }); } catch (e) {}
    fit(w, { box: card, levels: 3, before: mark, still: true, key: function () { var b = phoneBand(); return (document.body.classList.contains('setatstart') ? 'start' : '') + '|' + fontsIn + '|' + (b ? [b.side, Math.round(b.left), Math.round(b.top)].join(',') : 'nophone'); }, sized: function (z) {   /* __THE_SETTINGS_FIT_UPRIGHT__: a third step */
      /* UI SIXTEEN 12/12 (rule 607, 542): the glass the card may take is what the notch, the home bar and the rounded sides leave (the wrap's
         own padding, the safe area), never the whole height: measured at LARGEST upright, SETTINGS stood under the island and GAME on the
         home bar */
      /* UI SEVENTEEN 12/13 (SWEEP ONE #10, screen laws 2 and 16, rule 542: 'one game, one phone... every screen has THE phone in its one
         place'): the card stood over the whole glass and the phone faded out under it. Now, at every size, the card takes what the phone
         leaves: upright the glass above the phone, on its side the glass beside it (the phone's own side, read from the phone); the phone
         stays where it always is, in sight, and a tap on it (or anywhere off the card) closes the card. With no phone on the glass (the
         title's SETTINGS) the card takes the whole glass as before */
      var box = u17Free(w), GW = box.x1 - box.x0, GH = box.y1 - box.y0;
      card.style.setProperty('--ns-z', String(z));   /* the press rings read it: a thumb on the glass whatever the card's drawing */
      card.style.setProperty('width', (Math.min(GW, 920) / z).toFixed(1) + 'px', 'important');
      card.style.setProperty('max-height', (Math.max(120, GH) / z).toFixed(1) + 'px', 'important'); }, minZoom: 0.7 });
    /* looked at again when the card OPENS (only then: the fit's own classes on #setwrap must never wake this, or it loops): fitted again
       only if its shape changed while it was closed and nothing told the fit (the start screen's rows); else the fit it has stands */
    var was = false; try { new MutationObserver(function () { var on = w.classList.contains('on'); if (on && !was) lookAgain(w); was = on; }).observe(w, { attributes: true, attributeFilter: ['class'] }); } catch (e) {}
    return true;
  }

  /* THE UI SIZE ROW (rule 403): four choices where the TEXT row stood; the TEXT row leaves the card (its own code untouched) */
  function sizeRow(card) {
    var row = document.getElementById('setuirow');
    if (!row) {
      row = document.createElement('div'); row.className = 'setrow'; row.id = 'setuirow';
      var lab = document.createElement('span'); lab.className = 'setlab'; lab.textContent = 'UI SIZE'; row.appendChild(lab);   /* draft:true */
      var bars = document.createElement('div'); bars.className = 'setbars'; bars.id = 'setui'; bars.setAttribute('role', 'radiogroup'); bars.setAttribute('aria-label', 'the size of everything on the screen');
      SIZES.forEach(function (sz, i) { var b = document.createElement('div'); b.className = 'setbtn'; b.setAttribute('role', 'radio'); b.setAttribute('tabindex', '0'); b.dataset.size = String(i); b.textContent = sz.say;
        b.addEventListener('click', function (e) { e.stopPropagation(); setSize(i); }); bars.appendChild(b); });
      row.appendChild(bars);
      var tx = document.getElementById('settext'), txRow = tx && tx.closest('.setrow');
      if (txRow && txRow.parentNode) { txRow.parentNode.insertBefore(row, txRow); txRow.classList.add('ns-gone'); } else card.appendChild(row);
    }
    paintSize();
  }
  function paintSize() { var n = uiSize(), bs = document.querySelectorAll('#setui [data-size]');
    for (var i = 0; i < bs.length; i++) { var on = +bs[i].dataset.size === n; bs[i].classList.toggle('on', on); bs[i].classList.toggle('lit', on); bs[i].setAttribute('aria-checked', on ? 'true' : 'false'); } }
  /* set the size, and fit every screen of the game again: this window's, then every frame's (the town, the crew screen) */
  function setSize(n) {
    n = Math.max(0, Math.min(SIZES.length - 1, n | 0));
    try { localStorage.setItem(SIZE_KEY, String(n)); } catch (e) {}
    (window.__NS_SIZE_LOG = window.__NS_SIZE_LOG || []).push({ size: SIZES[n].say, t: Date.now() });
    applySize(); return n;
  }
  function applySize() {
    paintSize(); cutAll(); if (/ROSTER_SCREEN/.test(location.pathname)) fitBody(); picksFit(true); chromeFit(true);
    var visit = function (w, d) { if (d > 4) return; try { if (w !== window && w.BohemiaNoScroll && w.BohemiaNoScroll.refresh) w.BohemiaNoScroll.refresh(); } catch (e) {} try { for (var i = 0; i < w.frames.length; i++) visit(w.frames[i], d + 1); } catch (e) {} };
    if (window === window.top) visit(window, 0);
  }
  /* a text size set before the UI size existed is carried over once, and the text-only floor goes back to as authored */
  function carryText() {
    try { if (localStorage.getItem(SIZE_KEY) != null) return; var S = window.BOHEMIA_SETTINGS; if (!S || !S.text) return; var t = S.text();
      if (t > 1) { localStorage.setItem(SIZE_KEY, t >= 3 ? '3' : '2'); if (S.setText) S.setText(1); } } catch (e) {}
  }
  /* THE PICKS (the new game's screen, #newco, UI's Crashbox look): drawn at his size where the page still fits the glass */
  function picksFit(force) {
    var nc = document.getElementById('newco'); if (!nc) return; var r = nc.getBoundingClientRect(); if (r.width < 2) return;
    var n = uiSize(); if (!force && nc.__nsSize === n) return; nc.__nsSize = n;
    var se = document.scrollingElement || document.documentElement, zs = zoomsFor(n), zi = 0;
    for (zi = 0; zi < zs.length; zi++) { setZoom(nc, OFF ? 1 : zs[zi]); if (se.scrollHeight <= innerHeight + 1 && overOf(nc) <= 0) break; }
    nc.__nsZoom = zs[Math.min(zi, zs.length - 1)];
  }
  /* THE PHONE AND THE BAR (the whole interface, rule 403): drawn at his size while each stays whole on the glass */
  function chromeFit(force) {
    var n = uiSize(); if (!force && CHROME.n === n) return; CHROME.n = n;
    ['bohphone', 'bmtb'].forEach(function (id) { var el = document.getElementById(id); if (!el) return;
      var zs = zoomsFor(n), zi = 0;
      for (zi = 0; zi < zs.length; zi++) { setZoom(el, OFF ? 1 : zs[zi]); var r = el.getBoundingClientRect(); if (r.width < 2 || (r.left >= -1 && r.top >= -1 && r.right <= innerWidth + 1 && r.bottom <= innerHeight + 1)) break; }
      CHROME[id] = zs[Math.min(zi, zs.length - 1)]; });
  }
  var CHROME = { n: null };

  /* ---------------- THE CREW SCREEN (UI's own, slices/BOHEMIA_ROSTER_SCREEN.html) ---------------- */
  var K = 'html:not(#ns-x):not(#ns-y) body.ns-d1';   /* two ids: over the camp's own look (UI 7's html.bm-camp-live ...:not(#bm-x)) */
  var CREW_CSS = ''
    /* the floor on every word of the screen (the slots' names were 7 px, a man's name on the line 8, the levels 9 and 10) */
    + K + ' #lines .ln,' + K + ' #keptrow .ln,' + K + ' #hurtrow .ln,' + K + ' #dismiss,' + K + ' #letgo,' + K + ' #keep,' + K + ' .cell b,' + K + ' .id .sub,' + K + ' .gslot>i,' + K + ' .gslot b.v,' + K + ' .gslot b.arm,' + K + ' .gslot em.d,' + K + ' #said,' + K + ' .cell i.days{font-size:11px!important;letter-spacing:0!important}'
    + K + ' .cell b{line-height:12px!important}' + K + ' .gslot>i{line-height:12px!important;white-space:nowrap}'
    + K + ' .doll{grid-template-columns:64px minmax(0,1fr) 64px!important}'
    + K + ' #bag{max-height:none!important;overflow:hidden!important;grid-template-columns:repeat(auto-fill,minmax(44px,1fr))!important;gap:2px!important}'
    + K + ' #bag .slot{height:44px!important;min-height:44px;padding:1px!important;gap:0!important}'
    + K + ' #bag .slot canvas,' + K + ' #bag .slot img,' + K + ' #bag .slot .bm-icon{width:24px!important;height:24px!important}'
    + K + ' #bag .slot b{font-size:11px!important}' + K + ' #bag .slot.off{font-size:11px!important}' + K + ' #bag .none{font-size:11px!important}'
    + K + ' #tabs .n{font-size:11px!important}' + K + ' #tabs button{font-size:11px!important;min-width:44px;justify-content:center;text-align:center}'
    /* when the bag needs the room: his slots a thumb tall, his eight a little shorter (still one column), the comparison line two lines */
    + K + '.ns-d2 #card .stats>*{min-height:14px!important;height:14px!important}'   /* his eight stay ONE column, each stat's stars at one x (rule 247(c)): only shorter */
    + K + '.ns-d2 #said{height:30px!important}'
    + K + '.ns-d2 .gslot,' + K + '.ns-d2 .doll .gslot,' + K + '.ns-d2 .bagrow .gslot{height:44px!important;min-height:44px!important;padding:1px 2px!important;gap:0!important}'
    /* and then his slots a thumb tall, not more */
    + K + '.ns-d3 .gslot,' + K + '.ns-d3 .doll .gslot,' + K + '.ns-d3 .bagrow .gslot{height:44px!important;min-height:44px!important;padding:1px 2px!important;gap:0!important}'
    /* the last step anywhere: the comparison line stands in the stash's own heading (over STASH n/36 while it speaks), his name and
       level on one line */
    + K + '.ns-d3[data-view=bag] #said{grid-area:stash!important;align-self:start;z-index:2;height:44px!important;width:calc(100% - 220px);background:rgba(10,8,6,.92);padding:2px 4px!important;box-sizing:border-box}'
    + K + '.ns-d3 #said:empty{display:none}' + K + '.ns-d3 #cols{padding-top:0!important;row-gap:2px!important}' + K + '.ns-d3 #card .stats>*{min-height:13px!important;height:13px!important}'
    + K + '.ns-d3 #bar{padding-top:2px!important;padding-bottom:2px!important}' + K + '.ns-d3 #lines{margin-top:2px!important;row-gap:1px!important}' + K + '.ns-d3 #keptrow,' + K + '.ns-d3 #hurtrow{margin-top:1px!important}' + K + '.ns-d3 .doll{margin-top:2px!important}'
    + K + '.ns-d3 .who .id{display:flex;flex-wrap:wrap;align-items:baseline;column-gap:8px}' + K + '.ns-d3 .who .id .xpbar{display:inline-block;width:60px;vertical-align:middle}'
    /* a short wide glass: the bag's column the wider, so its cells make fewer rows */
    + '@media (min-aspect-ratio:4/3) and (max-height:620px){' + K + ' .line{--cw:46px!important}' + K + '.ns-d2 #cols{grid-template-columns:minmax(0,.78fr) minmax(0,1.22fr)!important;column-gap:10px!important}'
    /* and at the last step his eight
       a little shorter, the gaps at the foot gone */
    +   K + '.ns-d3 #cols{padding-top:0!important;padding-bottom:2px!important;row-gap:2px!important}'
    +   K + '.ns-d3 #bar{padding-top:2px!important;padding-bottom:2px!important}'   /* the title and DONE a thumb tall, no more */
    /* the stash's buttons stand in a column beside the bag (the bag nine cells across, four rows for a full 36), and the
       comparison line speaks over the foot of his card while it is up */
    +   K + '.ns-d3 #stash{display:grid!important;grid-template-columns:minmax(0,1fr) 74px;column-gap:4px;align-items:start}'
    +   K + '.ns-d3 #stash>#tabs{grid-column:2;grid-row:1;flex-direction:column!important;align-items:stretch!important;gap:3px!important}'
    +   K + '.ns-d3 #stash>#tabs .n{flex:none!important;white-space:normal!important}' + K + '.ns-d3 #stash>#tabs button{padding:0 4px!important}'
    +   K + '.ns-d3 #stash>#bag{grid-column:1;grid-row:1;margin-top:0!important}'
    +   K + '.ns-d3[data-view=bag] #said{grid-area:man!important;align-self:end;width:100%}'
    /* the KEPT and LAID UP men stand to the right of the line, a column each, not under it */
    +   K + '.ns-d2 #strip{display:grid;grid-auto-flow:column;grid-template-columns:minmax(0,1fr);grid-auto-columns:auto;column-gap:4px;align-items:start}'
    +   K + '.ns-d2 #keptrow.on,' + K + '.ns-d2 #hurtrow.on{grid-row:1;display:flex!important;flex-direction:column;align-items:center;gap:1px;margin-top:6px!important}'
    +   K + '.ns-d2 #keptrow .ln,' + K + '.ns-d2 #hurtrow .ln{writing-mode:horizontal-tb;transform:none;line-height:12px}'
    +   K + '.ns-d2 #keptrow .line,' + K + '.ns-d2 #hurtrow .line{flex-direction:column;flex-wrap:wrap;max-height:92px;align-content:flex-start}'
    +   K + '.ns-d2 #keptrow .cell,' + K + '.ns-d2 #hurtrow .cell{flex:0 0 44px;width:44px;height:44px}'
    +   K + '.ns-d3 #card .stats>*{min-height:13px!important;height:13px!important}' + K + '.ns-d3 .doll{margin-top:2px!important}}'
    + K + '.ns-d3 .doll .side,' + K + '.ns-d3 .doll .mid{gap:2px!important}'
    + K + '.ns-d3 .gslot img.pk,' + K + '.ns-d3 .gslot canvas,' + K + '.ns-d3 .gslot .bm-icon{margin-top:0!important;height:18px!important;width:auto!important}'
    /* __THE_STASH_GOES_ROUND_THE_PHONE__ (UI NINE, rule 519(c)): the hidden cell where the phone stands takes no finger and shows nothing */
    + '#bag>i.ns-hole{display:block;visibility:hidden;pointer-events:none;min-height:0;min-width:0;margin:0;padding:0}'
    /* __THE_CART_IS_THE_STASH__: the dense stash (stashDense), icons only, every piece on the glass */
    + K + '.ns-d4 #bag{grid-template-columns:repeat(auto-fill,minmax(var(--nsbt,40px),1fr))!important;gap:1px!important}'
    + K + '.ns-d4 #bag .slot{height:var(--nsbt,40px)!important;min-height:var(--nsbt,40px)!important;padding:0!important}'
    + K + '.ns-d4 #bag .slot canvas,' + K + '.ns-d4 #bag .slot img,' + K + '.ns-d4 #bag .slot .bm-icon{width:calc(var(--nsbt,40px) - 6px)!important;height:calc(var(--nsbt,40px) - 6px)!important}'
    + K + '.ns-d4 #bag .slot b,' + K + '.ns-d4 #bag .slot .kp{display:none!important}'
    /* UI TEN __TWO_SCREENS_FOR_A_MAN__ (rules 549, 543, 542): STATS steps down the tree's squares and his eight's rows before
       anything of his goes under the phone or past the glass; the last step lets a row the phone would cover end beside it (manClear) */
    + K + '.ns-d2 .ptree{--pk:24px}' + K + '.ns-d2 .ptree .prow{padding:0}'
    + K + '.ns-d3 .ptree{--pk:22px}' + K + '.ns-d3 .ptree .phd s{display:none}' + K + '.ns-d3 .levelup.bst-lv>#raise{height:36px!important;min-height:36px!important}'
    + K + '.ns-d3 .lugrid.bst-col button.bst-row{height:16px!important;min-height:16px!important}'
    + '.ptree .prow.ns-wrap{flex-wrap:wrap;row-gap:2px}';
  var CREW = { t: 0, log: [] };
  function crewScreen() {
    css(document, 'ns-crew', CREW_CSS);
    var go = function () { CREW.t = 0; var B = fitBody(); CREW.log.push({ H: innerHeight, level: B.level, fits: B.fits, over: B.over }); if (CREW.log.length > 20) CREW.log.shift(); };
    var soon = function () { if (!CREW.t) CREW.t = requestAnimationFrame(go); };
    try { new MutationObserver(function (ms) { for (var i = 0; i < ms.length; i++) { var t = ms[i].target; if (t && t.closest && t.closest('.ns-tip')) continue; soon(); return; } }).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
    addEventListener('resize', soon); addEventListener('bohemia-phone', soon);   /* __THE_SAID_LINE_CLEAR_OF_THE_PHONE__: the phone moved or turned */
    soon(); setTimeout(soon, 600); setTimeout(soon, 2000);
  }
  /* ==== __THE_STASH_GOES_ROUND_THE_PHONE__ (UI NINE 12/6/26, VAMILY rule 519(c), Paolo 12/6: 'Bro sos the inventory level up shit is
     broken rn its insane'). MEASURED IN HIS OWN GAME, not a clean crew: a new game, the kennel's dog, two fights, a level from the
     fights, a full stash (36), the crew screen through the phone, upright: the BAG side reached the fit's fourth step, which stands
     his eight in the open middle of his paper doll; in the game that middle is HIM (the town or the camp draws him there, html.
     bm-camp-live), so his numbers lay over his body, 230 px wide, the stat words cut off and the arrows loose beside it. The cause
     under it: the phone's gap (bohemia_phone.js, #stash padding-right upright) took the phone's whole width off the stash from its
     top to its foot, so the 36 stood four across in nine rows, 414 px, while the 140 x 224 px beside them ABOVE the phone stood
     empty. NOW the stash's grid spans the glass and only the cells the phone really covers are held back (one hidden cell placed
     where the phone stands, the grid's own placement flows the pieces round it), and in the game's look his eight never go over
     him: the fourth step there puts them in two short columns under his doll (placeStats asks the look). A checker's bare screen
     keeps its old steps. Gate: gates/the_bag_in_his_game_gate.js ==== */
  function phoneHole(clear) {
    var bag = document.getElementById('bag'), stash = document.getElementById('stash'), R = document.documentElement;
    var hole = bag ? bag.querySelector(':scope > .ns-hole') : null;
    var off = function () { if (hole && hole.parentNode) hole.parentNode.removeChild(hole); if (bag) { bag.style.removeProperty('margin-right'); bag.style.removeProperty('margin-left'); } return false; };
    if (clear || OFF || !bag || !stash || bag.dataset.view !== 'bag' || !R.classList.contains('boh-phone-on') || innerWidth >= 700) return off();
    var cs = getComputedStyle(R), v = function (k) { return parseFloat(cs.getPropertyValue(k)) || 0; };
    var px = v('--boh-phone-left'), pt = v('--boh-phone-top'), pw = v('--boh-phone-w'), ph = v('--boh-phone-h'); if (!(pw > 0 && ph > 0)) return off();
    var onLeft = R.classList.contains('boh-phone-left'), ss = getComputedStyle(stash), pad = parseFloat(onLeft ? ss.paddingLeft : ss.paddingRight) || 0;
    if (pad < 20) return off();   /* no phone gap on this stash: nothing to take back */
    bag.style.setProperty(onLeft ? 'margin-left' : 'margin-right', (-pad) + 'px', 'important'); bag.style.removeProperty(onLeft ? 'margin-right' : 'margin-left');
    var items = [].filter.call(bag.children, function (c) { return c !== hole; });
    var br = bag.getBoundingClientRect(), bs = getComputedStyle(bag), W = String(bs.gridTemplateColumns || '').split(' ').map(parseFloat).filter(function (x) { return x > 0; });
    var cg = parseFloat(bs.columnGap) || 0, rg = parseFloat(bs.rowGap) || 0, C = W.length, first = items[0];
    if (!C || !first) return off();
    var x = br.left + (parseFloat(bs.paddingLeft) || 0), cover = [];
    for (var i = 0; i < C; i++) { if (x + W[i] > px - 6 && x < px + pw + 6) cover.push(i); x += W[i] + cg; }
    var k = cover.length; if (!k) { if (hole && hole.parentNode) hole.parentNode.removeChild(hole); return true; }
    if (k >= C) return off();
    var rh = first.getBoundingClientRect().height + rg, top0 = br.top + (parseFloat(bs.paddingTop) || 0), r = 1;
    while (top0 + r * rh - rg <= pt - 6) r++;   /* the first row whose foot reaches the phone's top (less its gap) */
    var above = (r - 1) * C, n = items.length;
    if (n <= above || pt + ph < top0) { if (hole && hole.parentNode) hole.parentNode.removeChild(hole); return true; }
    var span = Math.ceil((n - above) / (C - k)), col = onLeft ? '1 / span ' + k : (C - k + 1) + ' / span ' + k, row = r + ' / span ' + span;
    if (!hole) { hole = document.createElement('i'); hole.className = 'ns-hole'; hole.setAttribute('aria-hidden', 'true'); }
    if (hole.style.gridColumn !== col) hole.style.gridColumn = col;
    if (hole.style.gridRow !== row) hole.style.gridRow = row;
    if (hole.parentNode !== bag) bag.appendChild(hole);
    return true;
  }
  /* ==== end __THE_STASH_GOES_ROUND_THE_PHONE__ ==== */
  /* ==== UI TEN __TWO_SCREENS_FOR_A_MAN__ (VAMILY rules 549, 542; Paolo 12/6: 'Do you see how the phone is like in the way of the UI
     and shit?'). His stats and his stash are two screens now, so the old last steps are gone: his eight are never laid in the doll's
     middle (INVENTORY has no stats), and the nine perk cards are a tree of small squares (STATS). On STATS the fit counts every
     thing he needs (a pick, a stat, a perk, RAISE THEM, DISMISS) that the phone's box covers as a fit that failed, so the steps go
     down (the tree's squares 26, 24, 22; his rows shorter) until none is under it; and if one still is at the last step, the row it
     stands in ends 6 px before the phone and wraps (manClear), so the screen lays itself out in the space the phone leaves ==== */
  function phoneBox() {
    var R = document.documentElement; if (!R.classList.contains('boh-phone-on')) return null;
    var cs = getComputedStyle(R), v = function (k) { return parseFloat(cs.getPropertyValue(k)) || 0; };
    var px = v('--boh-phone-left'), pt = v('--boh-phone-top'), pw = v('--boh-phone-w'), ph = v('--boh-phone-h');
    return pw > 0 && ph > 0 ? { l: px, t: pt, r: px + pw, b: pt + ph, left: R.classList.contains('boh-phone-left') } : null;
  }
  var MAN_NEED = '#card button, #card [data-stat], #levelup [data-raise], #raise, #tree .pk, #tree .prow>i, #tree .prow>em';
  function manOver(P) {
    if (document.body.dataset.view !== 'man' || !(P = P || phoneBox())) return 0;
    var n = 0; [].forEach.call(document.querySelectorAll(MAN_NEED), function (e) { var r = e.getBoundingClientRect(); if (r.width < 1 || r.height < 1) return;
      if (r.left < P.r + 4 && r.right > P.l - 4 && r.top < P.b + 4 && r.bottom > P.t - 4) n += Math.ceil(Math.min(r.bottom, P.b + 4) - Math.max(r.top, P.t - 4)) + 1; });
    return n;
  }
  function manClear(clear) {
    var rows = document.querySelectorAll('#tree .prow, #levelup, #card .stats, #card .who, #card .hurtbox, #card .perks');
    [].forEach.call(rows, function (e) { e.classList.remove('ns-wrap'); e.style.removeProperty('margin-right'); e.style.removeProperty('margin-left'); });
    var P = phoneBox(); if (clear || OFF || !P || document.body.dataset.view !== 'man') return;
    for (var pass = 0; pass < 3; pass++) {
      var moved = false;
      [].forEach.call(rows, function (e) { var r = e.getBoundingClientRect(); if (r.height < 1 || !(r.top < P.b + 4 && r.bottom > P.t - 4 && r.left < P.r + 4 && r.right > P.l - 4)) return;
        if (P.left) e.style.setProperty('margin-left', Math.ceil(P.r + 6 - r.left + (parseFloat(e.style.marginLeft) || 0)) + 'px', 'important');
        else e.style.setProperty('margin-right', Math.ceil(r.right - (P.l - 6) + (parseFloat(e.style.marginRight) || 0)) + 'px', 'important');
        if (e.classList.contains('prow')) e.classList.add('ns-wrap'); moved = true; });
      if (!moved) break;
    }
  }
  /* ==== end __TWO_SCREENS_FOR_A_MAN__ (the fit) ==== */
  /* __THE_PERKS_FIT__ (UI FIVE 11/21, ask row 655): at the third step the said line stands in the stash's heading, over STASH n/36;
     with the phone on the glass the phone holds the stash's buttons and its count, so that heading has no height and the line lay
     on the first perk card (EYES: said 12,324 to 158,368, the first card at 12,328). On the perk page the cards start under the
     said line instead (a margin the size of the overlap); in the last step the said line is a whole row and kept clear of the
     phone. The stash's own cells are left as they were (their two taps must not move under the finger). reset: take it all off */
  function saidClear(reset) {
    var sd = document.getElementById('said'), bag = document.getElementById('bag');
    if (!bag || !sd) return;
    bag.style.removeProperty('margin-top'); sd.style.removeProperty('width'); sd.style.removeProperty('margin-left');
    if (reset) return;
    var a = sd.getBoundingClientRect(); if (a.height < 2 || a.width < 2) return;
    /* __THE_SAID_LINE_CLEAR_OF_THE_PHONE__ (UI FIVE 11/21, ask row 662, FOUND BY EYES 11/21 e01: upright, picking a level, 'MELEE SKILL +3.
       RAISE THEM puts them c' and the rest under the phone): on every view of the crew screen, where the said line's box meets the
       phone's, it ends 6 px before the phone (or starts 6 px after it, the phone on the left) and its words wrap inside its own lines;
       nothing else moves, so nothing moves under a finger between two taps (rule 279: speech never under the phone) */
    var R = getComputedStyle(document.documentElement), v = function (k) { return parseFloat(R.getPropertyValue(k)) || 0; };
    var px = v('--boh-phone-left'), pt = v('--boh-phone-top'), pw = v('--boh-phone-w'), ph = v('--boh-phone-h');
    if (document.documentElement.classList.contains('boh-phone-on') && pw > 0 && a.right > px && a.left < px + pw && a.bottom > pt && a.top < pt + ph) {
      if (px > a.left + 120) sd.style.setProperty('width', Math.floor(px - 6 - a.left) + 'px', 'important');
      else if (px + pw < a.right - 120) { sd.style.setProperty('margin-left', Math.ceil(px + pw + 6 - a.left) + 'px', 'important'); sd.style.setProperty('width', Math.floor(a.right - (px + pw + 6)) + 'px', 'important'); }
      a = sd.getBoundingClientRect();
    }
  }
  /* ==== __THE_CART_IS_THE_STASH__ (CART ONE 12/15, VAMILY rule 656(c) with rule 402(a), Paolo 11/7: 'find a way to make things TINIER'):
     the stash is Battle Brothers' 99 to 180 now (it was 36, the fourth step was sized for it). When the last step still runs past the
     glass on INVENTORY, the stash alone goes denser: its tiles step down from 40 to 24 px, icons only (the name is the piece's card, a
     tap away, as Battle Brothers' stash is all icons), until every piece is on the glass. Never pages, never a scroll. ==== */
  var DENSE = [40, 36, 33, 30, 28, 26, 24];
  function stashDense(b, over) {
    b.classList.remove('ns-d4'); b.style.removeProperty('--nsbt');
    var bag = document.getElementById('bag');
    if (OFF || !bag || bag.dataset.view !== 'bag' || over() <= 0) return 0;
    b.classList.add('ns-d4');
    for (var i = 0; i < DENSE.length; i++) { b.style.setProperty('--nsbt', DENSE[i] + 'px'); if (over() <= 0) return DENSE[i]; }
    return DENSE[DENSE.length - 1];
  }
  /* the crew screen is the whole glass: it fits when the page itself does not run past the glass */
  function fitBody() {
    var b = document.body, se = document.scrollingElement || document.documentElement;
    if (OFF) { b.classList.remove('ns-d1', 'ns-d2', 'ns-d3', 'ns-d4'); manClear(true); saidClear(true); phoneHole(true); setZoom(b, 1); return { level: 0, fits: true, over: 0 }; }
    var bag = document.getElementById('bag'); if (bag) { bag.style.maxHeight = ''; }
    var over = function () { phoneHole(); return Math.max(0, se.scrollHeight - innerHeight - 1) + (bag ? Math.max(0, bag.scrollHeight - bag.clientHeight - 2) : 0) + manOver(); };   /* __THE_STASH_GOES_ROUND_THE_PHONE__: the stash laid round the phone at every step before it is measured; UI TEN: on STATS, what the phone covers */
    var n = uiSize(), zs = zoomsFor(n, computerGlass() ? 1.3 : 1), lv = 1, zi = 0;   /* WIDE ONE: a laptop's crew screen starts bigger */
    for (zi = 0; zi < zs.length; zi++) {
      setZoom(b, zs[zi]); b.classList.remove('ns-d2', 'ns-d3', 'ns-d4'); b.style.removeProperty('--nsbt'); manClear(true); saidClear(true); b.classList.add('ns-d1'); lv = 1;
      if (SIZES[n].lv >= 2 || over() > 0) { b.classList.add('ns-d2'); lv = 2; }
      if (over() > 0) { b.classList.add('ns-d3'); lv = 3; }
      saidClear();
      if (over() <= 0) break;
    }
    if (zi >= zs.length) zi = zs.length - 1;
    if (manOver() > 0) { manClear(); saidClear(); }   /* UI TEN: the last word on STATS, his rows end beside the phone */
    if (lv < 3 && over() > 0) { b.classList.add('ns-d3'); lv = 3; saidClear(); if (manOver() > 0) { manClear(); saidClear(); } }   /* STATS ONE 12/12 (measured on his phone on its side, a level just raised): the said line laid clear of the phone AFTER the steps grew the page 5 px past the glass at the second step; measured again after it, a step more */
    stashDense(b, over);   /* __THE_CART_IS_THE_STASH__ (CART ONE): a stash at Battle Brothers' 99 and more, its tiles smaller until it fits */
    var o = over(); CREW.state = { level: lv, fits: o <= 0, over: o, zoom: zs[zi], dense: b.classList.contains('ns-d4') ? (parseFloat(b.style.getPropertyValue('--nsbt')) || 0) : 0 };
    return CREW.state;
  }

  /* ---------------- THE FIT: dress dense, step down until it fits, never a page ---------------- */
  function css(doc, id, text) { if (doc.getElementById(id)) return; var s = doc.createElement('style'); s.id = id; s.textContent = text; (doc.head || doc.documentElement).appendChild(s); }
  function overOf(el) { return Math.max(0, el.scrollHeight - el.clientHeight - 1) + Math.max(0, el.scrollWidth - el.clientWidth - 1); }
  function cut(B) {
    if (B.busy) return;
    /* nothing about the screen's shape changed (the same size, the same glass, the same pieces; a number that ticks inside a row
       is not a new shape): the last fit stands. Measured: a card whose words redraw every frame was fitted 40 times a second,
       and at the larger sizes the trials kept its opening animation from ever starting */
    var sig = sigOf(B);
    if (sig === B.sig && !B.force) return; B.force = false;
    B.busy = true; B.cuts = (B.cuts || 0) + 1;
    try {
      var host = B.host, box = B.box;
      host.classList.remove('ns-d1', 'ns-d2', 'ns-d3');
      if (OFF) { B.sig = null; setZoom(zoomElOf(B), 1); if (B.opts.sized) try { B.opts.sized(1); } catch (e) {} B.level = 0; B.zoom = 1; B.over = overOf(box); B.fits = B.over <= 0; return; }
      if (B.opts.before) try { B.opts.before(); } catch (e) {}
      var n = uiSize(), zs = zoomsFor(n), max = B.opts.levels || 1, start = Math.min(max, SIZES[n].lv), zEl = zoomElOf(B), lv = 1, zi = 0;
      /* UI SEVENTEEN 12/13: a box that may go smaller than its size's own drawing when its glass is short (the settings card beside the
         phone): after the size's steps, on down in 0.05 steps to its floor, never under it */
      if (B.opts.minZoom) { var zz = zs[zs.length - 1]; while (zz - 0.05 >= B.opts.minZoom - 1e-6) { zz = Math.round((zz - 0.05) * 100) / 100; zs.push(zz); } }
      for (zi = 0; zi < zs.length; zi++) {
        setZoom(zEl, zs[zi]); if (B.opts.sized) try { B.opts.sized(zs[zi]); } catch (e) {} host.classList.remove('ns-d2', 'ns-d3'); host.classList.add('ns-d1'); if (box.scrollTop && !scrollsNow(B)) box.scrollTop = 0;
        lv = 1; while (lv < start) { lv++; host.classList.add('ns-d' + lv); }
        while (overOf(box) > 0 && lv < max) { lv++; host.classList.add('ns-d' + lv); }
        if (overOf(box) <= 0 && (!B.opts.cap || zs[zi] === 1 || B.opts.cap())) break;   /* a larger size, too, keeps a small sheet under half the glass */
      }
      if (zi >= zs.length) zi = zs.length - 1;
      B.level = lv; B.zoom = zs[zi]; B.size = n; B.over = overOf(box); B.fits = B.over <= 0;
      pinChoices(B);
      B.sig = sigOf(B);
      if (B.opts.after) try { B.opts.after(); } catch (e) {}
      if (!B.fits) (window.__NS_LOG = window.__NS_LOG || []).push('does not fit: ' + (box.id || box.className) + ' over by ' + B.over + ' at level ' + lv);
    } catch (e) { (window.__NS_LOG = window.__NS_LOG || []).push(String(e)); }
    finally { B.busy = false; }
  }
  /* A BOX THAT NEVER SCROLLS NEVER CUTS ITS OWN CHOICES (FIXES FOURTEEN 12/12, VAMILY rule 621; Paolo 12/12: 'I am trying to enter the
     pit... it's not letting me. I can't click anything'). MEASURED: this layer locks a box (overflow hidden, a scroll put back to the
     top) and, when even its last step did not fit, left it overflowing and only said so in state().over; the pit's sheet was such a
     box, and its PICK YOUR THREE and WALK AWAY stood under its edge where no finger reaches. NOW the box's row of choices (opts.choices)
     is pinned to its bottom edge while it does not fit (ns-pin: sticky, the sheet's own black behind it), so what is cut is words,
     never a button; state().over still says it, so a gate still fails a box that does not fit. A box that fits is never touched. */
  function pinChoices(B) {
    var host = B.host, pinned = host.querySelectorAll('.ns-pin'); for (var i = 0; i < pinned.length; i++) pinned[i].classList.remove('ns-pin');
    B.pinned = false;
    if (B.fits || OFF || !B.opts.choices) return;
    var c = null; try { c = B.opts.choices(); } catch (e) { c = null; }
    if (c) { c.classList.add('ns-pin'); B.pinned = true; } else B.pinned = false;
  }
  /* the shape of a box, as the fit sees it: a box laid out while it is closed (opts.still) keeps its shape through its 'on' */
  function sigOf(B) { return [uiSize(), innerWidth, innerHeight, OFF, B.box.isConnected, B.box.querySelectorAll('*').length, B.opts.still ? '' : B.host.classList.contains('on'), B.box.getBoundingClientRect().width > 1, B.opts.key ? B.opts.key() : ''].join('|'); }
  /* what grows: the box's own contents (its insets and width stay the glass's; a zoomed box's own width would be in its own
     larger units and stand past the edge), or the box itself with its geometry set again in its own units (sized) */
  function zoomElOf(B) { var z = B.opts.zoomEl; return typeof z === 'function' ? z() : (z || B.box); }
  /* SAY LESS ONE (rule 643(c)): does this box scroll for him right now (a function: the town's sheet scrolls, unless it is the hall or a shop,
     whose own lists move inside a sheet that stands still) */
  function scrollsNow(B) { var s = B.opts.scrolls; return typeof s === 'function' ? !!s() : !!s; }
  function soon(B) { if (B.t) return; B.t = (window.requestAnimationFrame || setTimeout)(function () { B.t = 0; cut(B); }); }
  function lookAgain(el) { for (var i = 0; i < BOXES.length; i++) if (BOXES[i].host === el || BOXES[i].box === el) cut(BOXES[i]); }   /* fitted again only if its shape changed */
  function cutAll() { BOXES.forEach(function (B) { B.force = true; cut(B); }); }
  function fit(host, opts) {
    opts = opts || {}; var box = opts.box || host;
    for (var i = 0; i < BOXES.length; i++) if (BOXES[i].host === host) { BOXES[i].opts = opts; soon(BOXES[i]); return BOXES[i]; }
    var B = { host: host, box: box, opts: opts, level: 0, fits: true, over: 0 }; BOXES.push(B);
    host.setAttribute('data-ns-fit', '1');
    try { new MutationObserver(function () { if (!B.busy) soon(B); }).observe(box, { childList: true, subtree: true }); } catch (e) {}
    try { new ResizeObserver(function () { if (!B.busy) soon(B); }).observe(host.ownerDocument.documentElement); } catch (e) {}
    box.addEventListener('scroll', function () { if (!OFF && box.scrollTop && !scrollsNow(B)) box.scrollTop = 0; }, { passive: true });   /* SAY LESS ONE (rule 643(c)): a box that scrolls keeps his scroll */
    soon(B); return B;
  }

  /* ---------------- PLANTED IN EVERY FRAME OF THE GAME (from the shell): the same file, in that frame's own window ------------ */
  var SRC = (function () { try { var s = document.currentScript; return s && s.src ? s.src : null; } catch (e) { return null; } })();
  function plant() {
    var visit = function (w, depth) {
      if (depth > 4) return;
      try {
        var d = w.document; if (!d || !d.documentElement || d.readyState === 'loading') return;
        if (w !== window && !w.BohemiaNoScroll && !d.__nsPlanted && SRC && /SETTLEMENT_SCREEN|ROSTER_SCREEN|SPOILS_SCREEN|STASH_SCREEN/.test(w.location.pathname)) {
          d.__nsPlanted = 1; var sc = d.createElement('script'); sc.src = SRC; (d.head || d.documentElement).appendChild(sc);
          /* and the weapon's card (rule 397), the same way, where the page has none of its own */
          if (!w.BohemiaWeaponCard) { var wc = d.createElement('script'); wc.src = SRC.replace(/bohemia_ui_no_scroll\.js.*$/, 'bohemia_ui_weapon_card.js'); (d.head || d.documentElement).appendChild(wc); }
        }
      } catch (e) { return; }
      try { for (var i = 0; i < w.frames.length; i++) visit(w.frames[i], depth + 1); } catch (e) {}
    };
    visit(window, 0);
  }

  function boxOf(el) { for (var i = 0; i < BOXES.length; i++) if (BOXES[i].box === el || BOXES[i].host === el) return BOXES[i]; return null; }
  window.BohemiaNoScroll = {
    FLOOR: FLOOR, TAP: TAP, fit: fit, HIRE_ROW: HIRE_ROW,   /* the hall's set row (rule 558): every man's row is this tall at NORMAL */
    state: function (el) { if (el === document.body && CREW.state) return { pages: 1, at: 0, level: CREW.state.level, fits: CREW.state.fits, over: CREW.state.over, zoom: CREW.state.zoom || 1, size: SIZES[uiSize()].say };
      var B = boxOf(el); return B ? { pages: 1, at: 0, level: B.level, fits: B.fits, over: B.over, cuts: B.cuts || 0, pinned: !!B.pinned, zoom: B.zoom || 1, size: SIZES[B.size || 0] ? SIZES[B.size].say : 'NORMAL' } : null; },
    reveal: function () { return true; },   /* nothing is ever off the glass: there is nothing to turn to */
    refresh: function () { cutAll(); if (CREW.state) fitBody(); },
    off: function (on) { OFF = !!on; cutAll(); if (/ROSTER_SCREEN/.test(location.pathname)) fitBody(); picksFit(true); chromeFit(true); return OFF; },
    crew: function () { return { log: CREW.log.slice(), state: CREW.state || null }; },
    SIZES: SIZES.map(function (z) { return z.say; }), size: function (n) { if (n != null) setSize(n); return uiSize(); },
    chrome: function () { return { phone: CHROME.bohphone || 1, bar: CHROME.bmtb || 1 }; }
  };
  function boot() {
    var pg = location.pathname;
    addEventListener('storage', function (e) { if (e.key === SIZE_KEY) applySize(); });   /* a size set in another frame of the game */
    if (/SETTLEMENT_SCREEN/.test(pg)) { townSheet(); return; }
    if (/ROSTER_SCREEN/.test(pg)) { crewScreen(); return; }
    if (/SPOILS_SCREEN|STASH_SCREEN/.test(pg)) return;   /* measured: their own layouts fit the glass (RUN's spoils) */
    carryText(); settingsCard();
    if (window === window.top) { plant(); setInterval(function () { plant(); picksFit(false); chromeFit(false); }, 700); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
