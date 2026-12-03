#!/usr/bin/env node
/* PERKS (research lane), 12/2/26, VAMILY rule 509: THE TWO PICTURES FOR HIS VOTE CARDS. RESEARCH ONLY: this draws mocks,
   it changes no game file and the game never reads what it writes.

   PAOLO 12/2: 'how awesome Cyberpunk, after the most recent update, really impacts the game. Each perk impacts the game. A
   lot of games, their perk points are just percentage increases... do research on how their perk tree is and what we could
   learn from it, and how we have our perk tree and the aesthetic of it for all of our peoples.'

   CARD 1, THE TREE (records/target/perks_the_tree_12_2/the_tree.webp): NOW (his phone, measured on the demo), CYBERPUNK 2.0's
   SHAPE (drawn by us as a diagram, never its art), A (Battle Brothers' seven rows, every perk made to do something), B
   (Cyberpunk's gates: the number he raises opens the perks), C (A plus a short branch his people teach, Cyberpunk's Relic way).
   CARD 2, THE LOOK (records/target/perks_the_tree_12_2/the_look.webp): X one company file for everyone, Y the same file in his
   people's colour, Z each people keeps its own kind of record.

   Inputs: banks/BOHEMIA_PERKS_THE_TREE_12_2_26.json (the audit: every perk's mark), records/target/bb/perk_translation.json
   (our names), slices/perk_icons/<id>.png (COOK's fifty), slices/fight_people/*.webp (the fight's own sheets: frames and the
   64 face), slices/fonts, BOHEMIA_FACTION_COLOURS as measured off the wardrobe (slices/BOHEMIA_CITY_WORLD.html).
   Run: node tools/bohemia_perks_the_tree_cards_12_2_26.js   (writes both .webp and prints their sizes) */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const ROOT = path.dirname(__dirname);
const OUT = path.join(ROOT, 'records/target/perks_the_tree_12_2');
const U = p => 'file://' + path.join(ROOT, p);
const BANK = JSON.parse(fs.readFileSync(path.join(ROOT, 'banks/BOHEMIA_PERKS_THE_TREE_12_2_26.json'), 'utf8'));
const TR = {}; JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/perk_translation.json'), 'utf8')).rows.forEach(r => { TR[r.id] = r; });
const ROWS = BANK.rows;
const NAME = id => (TR[id] && TR[id].name) || (id === 'decoy' ? 'DECOY' : id.toUpperCase());
const MARK = id => (ROWS.find(r => r.id === id) || {}).mark;
const cw = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_CITY_WORLD.html'), 'utf8');
const FC = JSON.parse(cw.slice(cw.indexOf('BOHEMIA_FACTION_COLOURS=') + 24, cw.indexOf('};', cw.indexOf('BOHEMIA_FACTION_COLOURS=')) + 1)).factions;
const HEX = f => (FC[f] && FC[f].hex) || '#777';

/* the fight's own sheet: 112 frames, the face 64 at x 3808 (slices/fight_people/fight_people.json) */
const frame = (sheet, col, px) => `<span class="fr" style="width:${px}px;height:${px}px;background:url(${U('slices/fight_people/' + sheet + '.webp')}) ${-col * px}px 0/${3872 * px / 112}px ${224 * px / 112}px no-repeat"></span>`;
const face = (sheet, px) => `<span class="fr" style="width:${px}px;height:${px}px;background:url(${U('slices/fight_people/' + sheet + '.webp')}) ${-3808 * px / 64}px 0/${3872 * px / 64}px ${224 * px / 64}px no-repeat"></span>`;
const icon = (id, px, cls) => `<img class="ic ${cls || ''}" src="${U('slices/perk_icons/' + id + '.png')}" width="${px}" height="${px}">`;

const CSS = `
@font-face{font-family:Casing;src:url(${U('slices/fonts/BohemiaCasing-Regular.woff2')})}
@font-face{font-family:Body;src:url(${U('slices/fonts/BohemiaBody-Regular.woff2')})}
@font-face{font-family:ROM;src:url(${U('slices/fonts/BohemiaROM-Regular.woff2')})}
*{box-sizing:border-box;margin:0;padding:0}
body{background:#d8d2c2;font-family:Body,sans-serif;color:#1d1812;width:var(--W);-webkit-font-smoothing:none}
.sheet{padding:14px 20px 10px}
.title{font-family:Casing;font-size:30px;letter-spacing:1px;line-height:34px}
.sub{font-family:Body;font-size:17px;color:#3b342a;margin:4px 0 12px}
.panels{display:flex;gap:20px;align-items:flex-start}
.col{width:390px}
.tag{font-family:Casing;font-size:19px;line-height:20px;margin-bottom:6px;display:flex;gap:8px;align-items:center;height:44px}
.tag b{display:inline-block;background:#1d1812;color:#f4cf7c;padding:2px 9px;border-radius:3px}
.phone{width:390px;height:844px;border-radius:30px;overflow:hidden;position:relative;border:6px solid #141110;box-shadow:0 3px 0 #0004}
.cap{font-family:Body;font-size:16px;line-height:20px;margin-top:8px;color:#231d15}
.cap i{font-style:normal;color:#8c2a1e}
.fr{display:inline-block;image-rendering:pixelated;vertical-align:middle}
.ic{display:block;image-rendering:auto;border-radius:6px}
.mock{position:absolute;right:10px;bottom:8px;font-family:Casing;font-size:11px;color:#fff8;letter-spacing:1px;z-index:9}
/* ---- the game's own crew-screen material (BOHEMIA_ROSTER_SCREEN.html: parchment cards, amber pick) ---- */
.gscr{position:absolute;inset:0;background:#2b2620 radial-gradient(circle at 30% 20%,#3a332a,#1f1b16 70%);color:#efe6cf}
.top{display:flex;align-items:center;gap:8px;padding:10px 12px 8px;border-bottom:2px solid #0006;background:#00000040}
.top .nm{font-family:Casing;font-size:17px;line-height:18px}
.top .nm small{display:block;font-size:12px;color:#d9a650}
.flip{margin-left:auto;font-family:Casing;font-size:13px;padding:6px 10px;border-radius:5px;background:linear-gradient(#e9e1cc,#cfc4a8);color:#1d1812;border:1px solid #000}
.legend{display:flex;gap:10px;padding:6px 12px;font-family:Casing;font-size:11px;color:#efe6cfcc}
.legend span{display:flex;align-items:center;gap:4px}
.dot{width:11px;height:11px;border-radius:3px;display:inline-block}
.d-move{background:#f4cf7c;box-shadow:0 0 0 2px #f4cf7c66}
.d-ch{background:#fff;}
.d-num{background:transparent;border:2px dashed #e05a43}
.trow{display:flex;align-items:center;gap:0;padding:3px 8px 3px 6px}
.trow .rl{width:30px;font-family:Casing;font-size:11px;color:#d9a650;text-align:center;line-height:11px}
.trow .ics{display:flex;flex-wrap:wrap;gap:5px;flex:1}
.n{position:relative;width:36px;height:36px;border-radius:7px}
.n img{width:100%;height:100%}
.n.move{box-shadow:0 0 0 2px #f4cf7c}
.n.ch{box-shadow:0 0 0 2px #fff}
.n.num{outline:2px dashed #e05a43;outline-offset:1px}
.n.num img{filter:saturate(.35) brightness(.85)}
.n.took::after{content:'';position:absolute;right:-3px;bottom:-3px;width:13px;height:13px;border-radius:50%;background:#f4cf7c url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 10'%3E%3Cpath d='M2 5l2 2 4-4' stroke='%23120c06' stroke-width='1.8' fill='none'/%3E%3C/svg%3E") center/10px no-repeat;border:1px solid #120c06}
.locked{opacity:.38}
.lockline{font-family:Casing;font-size:10px;color:#efe6cf99;padding:0 0 2px 38px;letter-spacing:.5px}
.detail{position:absolute;left:10px;right:10px;bottom:64px;background:linear-gradient(#eee6d1,#d9cfb5);color:#1d1812;border-radius:8px;border:2px solid #000;padding:10px 11px;box-shadow:0 2px 0 #0008}
.detail h3{font-family:Casing;font-size:19px;line-height:20px;display:flex;align-items:center;gap:8px}
.detail p{font-size:15px;line-height:18px;margin-top:6px}
.detail .new{color:#8c2a1e;font-weight:bold}
.clip{display:flex;align-items:flex-end;gap:2px;background:#3a3a33 linear-gradient(#5a5548,#2f2c26);border-radius:5px;margin-top:8px;padding:4px 6px;position:relative;height:84px;overflow:hidden}
.clip .play{position:absolute;left:6px;top:4px;font-family:Casing;font-size:11px;color:#f4cf7c}
.clip .tile{position:absolute;left:0;right:0;bottom:0;height:22px;background:repeating-linear-gradient(90deg,#4a463c 0 44px,#403c33 44px 46px)}
.clip .fr{position:relative;z-index:2}
.done{position:absolute;left:10px;right:10px;bottom:10px;height:44px;border-radius:7px;background:linear-gradient(#f4cf7c,#d9a650);color:#120c06;font-family:Casing;font-size:18px;display:flex;align-items:center;justify-content:center;border:2px solid #000}
/* ---- Cyberpunk's shape, as a diagram (greys and one accent: its layout, never its art) ---- */
.cp{position:absolute;inset:0;background:#17181c;color:#d7d9de;font-family:Body}
.cp .hd{font-family:Casing;font-size:15px;padding:12px 12px 4px;color:#fff}
.cp .hd small{display:block;font-size:11px;color:#9aa0aa;font-family:Body}
.cp svg{position:absolute;left:0;top:64px}
.cp .card{position:absolute;left:10px;right:10px;bottom:10px;border:1px solid #6b7280;background:#22242a;border-radius:6px;padding:9px 10px;font-size:13px;line-height:16px}
.cp .card b{font-family:Casing;font-size:14px;color:#fff;display:block;margin-bottom:4px}
.cp .vid{height:70px;border-radius:4px;background:repeating-linear-gradient(135deg,#2e3138 0 8px,#2a2d33 8px 16px);display:flex;align-items:center;justify-content:center;font-family:Casing;font-size:12px;color:#9aa0aa;margin-bottom:7px}
/* ---- B's columns ---- */
.bcols{position:absolute;left:0;right:0;top:118px;height:540px}
.bcols svg{position:absolute;left:0;top:0}
.bn{position:absolute;transform:translate(-50%,-50%);border-radius:50%;overflow:hidden}
.bn.big{width:46px;height:46px;box-shadow:0 0 0 2px #f4cf7c}
.bn.small{width:26px;height:26px;box-shadow:0 0 0 2px #efe6cf}
.bn img{width:100%;height:100%;border-radius:0}
.bn.lock{opacity:.35}
.bhead{position:absolute;top:86px;width:76px;text-align:center;font-family:Casing;font-size:12px;line-height:12px;color:#efe6cf}
.bhead small{display:block;color:#d9a650;font-size:10px;margin-top:2px}
.bband{position:absolute;left:4px;font-family:Casing;font-size:9px;color:#d9a650;line-height:9px;width:22px;text-align:center}
/* ---- C's people branch ---- */
.people{position:absolute;left:10px;right:10px;top:420px;border-radius:8px;padding:9px 10px 10px;border:2px solid #000}
.people h4{font-family:Casing;font-size:16px;line-height:17px;display:flex;gap:8px;align-items:center}
.people h4 small{display:block;font-size:11px;opacity:.8}
.pn{display:flex;gap:8px;margin-top:8px}
.pn > div{flex:1;border-radius:7px;padding:6px 5px;text-align:center;font-family:Casing;font-size:11px;line-height:12px}
.pn .g{width:44px;height:44px;margin:0 auto 5px;border-radius:50%;display:flex;align-items:center;justify-content:center}
.pn p{font-family:Body;font-size:11px;line-height:13px;margin-top:3px;text-transform:none}
/* ---- card 2: the paper ---- */
.file{position:absolute;inset:0;background:#cdb98d linear-gradient(170deg,#d8c79d,#c4ad7c);color:#2a2118;font-family:ROM,monospace}
.file .lh{padding:14px 16px 6px;font-size:12px;line-height:15px;border-bottom:2px solid #2a211855}
.file .lh s{color:#2a211899}
.file .lh .hand{font-family:Casing;font-size:20px;color:#1b2a52;transform:rotate(-2deg);display:inline-block;margin-top:2px}
.file .who{display:flex;gap:10px;align-items:center;padding:8px 16px;font-size:12px;line-height:17px}
.file .who .ph{width:70px;height:70px;background:#000;border:3px solid #f4f0e4;box-shadow:0 1px 3px #0008;transform:rotate(-3deg);overflow:hidden}
.stamps{padding:4px 14px;display:grid;grid-template-columns:repeat(5,1fr);gap:7px}
.st{height:50px;border:1.5px dashed #2a211866;border-radius:5px;display:flex;align-items:center;justify-content:center;position:relative;font-size:9px;color:#2a211877;text-align:center}
.st.on{border:none}
.st.on .ring{width:48px;height:48px;border-radius:50%;border:3px solid var(--ink);display:flex;align-items:center;justify-content:center;transform:rotate(var(--r));opacity:.92;position:relative}
.st.on .ring img{width:30px;height:30px;border-radius:50%;filter:var(--f)}
.st.on .ring::before{content:attr(data-w);position:absolute;top:-1px;font-family:Casing;font-size:7px;color:var(--ink);letter-spacing:.5px}
.rowlbl{grid-column:1/-1;font-size:10px;letter-spacing:1px;border-top:1px solid #2a211833;padding-top:3px;color:#2a2118aa}
.ring2{position:absolute;width:120px;height:120px;border-radius:50%;border:10px solid #6b3d1f22;right:-30px;top:330px}
.void{position:absolute;right:16px;top:118px;font-family:Casing;font-size:22px;color:#8c2a1e;border:3px solid #8c2a1e;padding:1px 6px;transform:rotate(9deg);opacity:.75}
.foot{position:absolute;left:16px;right:16px;bottom:14px;font-size:10px;line-height:13px;color:#2a2118bb}
.quad{position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr}
.quad > div{position:relative;overflow:hidden;padding:10px 8px}
.qt{font-family:Casing;font-size:12px;line-height:13px;margin-bottom:6px}
.qt small{display:block;font-size:9px;opacity:.85;font-family:Body}
.ribbons{display:grid;grid-template-columns:repeat(3,1fr);gap:10px 4px}
.stn{font-family:Casing;font-size:10px;letter-spacing:2px;margin-bottom:6px;color:#ecebdccc}
.rb2{display:flex;flex-direction:column;align-items:center;gap:2px;font-family:Casing;font-size:7px;text-align:center;line-height:8px;color:#ecebdc}
.rb2 i{display:block;width:44px;height:9px;border:1px solid #111}
.rb2 img{width:30px;height:30px;filter:grayscale(.5) sepia(.3);border-radius:2px;border:2px solid #d8d6c4}
.rb2.off{opacity:.3}
.hb{width:22px;height:22px;border:1px dashed #f8d56577;display:inline-block}
.rb{height:44px;border:2px solid #d8d6c4;display:flex;align-items:center;justify-content:center;background:#3a3f2b}
.rb img{width:30px;height:30px;filter:grayscale(.6) sepia(.4);border-radius:2px}
.rb.off{opacity:.3}
.felt{background:#141414 repeating-linear-gradient(0deg,#1a1a1a 0 6px,#111 6px 8px)}
.hymn{display:flex;flex-direction:column;gap:9px;margin-top:4px}
.hymn div{font-family:Casing;font-size:13px;color:#f1efe6;letter-spacing:1px;display:flex;align-items:center;gap:6px}
.hymn div b{color:#f8d565;width:28px;text-align:right}
.hymn img{width:22px;height:22px;filter:grayscale(1) brightness(1.4) sepia(1) saturate(3) hue-rotate(5deg);border-radius:3px}
.concrete{background:#56595a radial-gradient(circle at 70% 30%,#6a6d6c,#3c3f40 80%)}
.chalk{display:grid;grid-template-columns:repeat(3,1fr);gap:10px 8px;margin-top:6px;text-align:center}
.chalk img{width:40px;height:40px;filter:grayscale(1) invert(1) contrast(2.4) brightness(1.15);mix-blend-mode:screen;opacity:.85;border-radius:0}
.chalk span{font-family:Casing;font-size:8px;color:#e9e9e2cc;display:block;text-align:center;margin-top:1px}
.app{background:#f5f7f6;color:#18302b}
.tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.tile2{height:48px;border-radius:11px;background:#fff;box-shadow:0 1px 2px #0002;display:flex;align-items:center;justify-content:center;border:1.5px solid #369985}
.tile2 img{width:30px;height:30px;border-radius:7px}
.tile2.off{border-color:#c9d6d3;opacity:.5}
.glitch{position:absolute;left:8px;right:0;top:262px;height:9px;overflow:hidden;font-size:10px;color:#369985}
.glitch div{transform:translate(11px,-4px)}
.tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
`;

function page(width, inner) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>:root{--W:${width}px}${CSS}</style></head><body><div class="sheet">${inner}</div></body></html>`;
}
const panel = (tag, letter, body, cap) => `<div class="col"><div class="tag">${letter ? '<b>' + letter + '</b>' : ''}${tag}</div><div class="phone">${body}<div class="mock">MOCK, NOT THE LOOK</div></div><div class="cap">${cap}</div></div>`;

/* ===================== CARD 1: THE TREE ===================== */
const TIERS = [1, 2, 3, 4, 5, 6, 7].map(t => ROWS.filter(r => r.row === t).map(r => r.id));
const cls = id => { const m = MARK(id); return m === 'a new move' ? 'move' : m === 'changes how he plays' ? 'ch' : 'num'; };
const TOOK = ['pathfinder', 'quick_hands', 'backstabber'];   /* a man with three perks taken: rows 1 to 4 open */

function treeA(opts) {
  const px = opts.px || 32, showLock = opts.lock !== false;
  let h = '';
  TIERS.forEach((ids, i) => {
    const open = i <= TOOK.length;
    if (!open && showLock && i === TOOK.length + 1) h += `<div class="lockline">ROWS ${i + 1} TO 7 OPEN AS HE TAKES MORE</div>`;
    h += `<div class="trow ${open ? '' : 'locked'}"><div class="rl">ROW<br>${i + 1}</div><div class="ics">` +
      ids.map(id => `<div class="n ${cls(id)} ${TOOK.indexOf(id) >= 0 ? 'took' : ''}" style="width:${px}px;height:${px}px">${icon(id, px)}</div>`).join('') + `</div></div>`;
  });
  return h;
}
const top = (sheet, name, line) => `<div class="top">${face(sheet, 40)}<div class="nm">${name}<small>${line}</small></div><div class="flip">BAG</div></div>`;
const legend = `<div class="legend"><span><i class="dot d-move"></i>A NEW MOVE</span><span><i class="dot d-ch"></i>CHANGES HOW HE PLAYS</span><span><i class="dot d-num"></i>ONLY A NUMBER: GETS A JOB</span></div>`;

function panelNow() {
  return `<img src="${U('records/target/perks_the_tree_12_2/now_the_pick_on_his_phone.webp')}" style="width:378px;height:832px;display:block;object-fit:cover">`;
}

/* Cyberpunk 2.0's shape as a diagram: five columns, the attribute's number gates the bands (4, 9, 15, 20); a big node is a
   thing you do, the small ones under it tune it; the perk's card plays a short clip of it. Names checked in the record. */
function panelCP(CP) {
  /* it reads from the bottom up (gamerguides: 'investing in perks at the bottom... to unlock... the higher tier perks above them'): 4 at the foot, 20 at the top */
  const W = 378, colW = (W - 30) / 5, x0 = 30, bands = [{ v: '4', y: 440 }, { v: '9', y: 320 }, { v: '15', y: 200 }, { v: '20', y: 80 }];
  let s = `<svg width="${W}" height="520" viewBox="0 0 ${W} 520">`;
  bands.forEach(b => { s += `<line x1="22" x2="${W - 4}" y1="${b.y - 52}" y2="${b.y - 52}" stroke="#3a3d45" stroke-dasharray="3 4"/><text x="4" y="${b.y - 40}" font-family="Casing" font-size="11" fill="#e4c76b">${b.v}</text>`; });
  CP.cols.forEach((c, i) => {
    const cx = x0 + colW * i + colW / 2;
    s += `<text x="${cx}" y="12" text-anchor="middle" font-family="Casing" font-size="10" fill="#fff">${c.name}</text>`;
    s += `<line x1="${cx}" x2="${cx}" y1="${bands[0].y}" y2="${bands[3].y}" stroke="#8a3a3a" stroke-width="2"/>`;
    bands.forEach((b, j) => {
      const big = c.big[j];
      if (big) {
        s += `<circle cx="${cx}" cy="${b.y}" r="24" fill="#2a2d34" stroke="#e4c76b" stroke-width="2"/>`;
        s += `<circle cx="${cx - 15}" cy="${b.y + 33}" r="5" fill="#2a2d34" stroke="#9aa0aa" stroke-width="1.5"/><circle cx="${cx + 15}" cy="${b.y + 33}" r="5" fill="#2a2d34" stroke="#9aa0aa" stroke-width="1.5"/>`;
        s += `<line x1="${cx}" y1="${b.y + 24}" x2="${cx - 15}" y2="${b.y + 28}" stroke="#4b4f59"/><line x1="${cx}" y1="${b.y + 24}" x2="${cx + 15}" y2="${b.y + 28}" stroke="#4b4f59"/>`;
        big.split('\n').forEach((ln, k) => { s += `<text x="${cx}" y="${b.y + 3 + k * 9 - (big.split('\n').length - 1) * 4}" text-anchor="middle" font-family="Body" font-size="7" fill="#fff">${ln}</text>`; });
      }
    });
  });
  s += `</svg>`;
  return `<div class="cp"><div class="hd">CYBERPUNK 2.0: THE SHAPE<small>drawn by us from its patch notes and guides, never its art</small></div>${s}
    <div class="card"><div class="vid">▶ A SHORT CLIP OF THE PERK, PLAYING</div><b>${CP.card.name}</b>${CP.card.line}</div></div>`;
}

function panelA() {
  return `<div class="gscr">${top('faction_remnants', 'RAUL', 'LEVEL 5 · 1 POINT · 3 TAKEN')}${legend}${treeA({})}
    <div class="detail" style="bottom:64px"><h3>${icon('colossus', 34)}BUILT LIKE A DOOR</h3>
    <p>+25% hitpoints. <span class="new">NEW: he can carry a downed friend off the board, at half speed.</span></p>
    <div class="clip"><span class="play">▶ 2 SECONDS OF IT, IN THE FIGHT</span><div class="tile"></div>${frame('faction_remnants', 1, 72)}${frame('faction_remnants', 2, 72)}${frame('faction_remnants', 3, 72)}${frame('cast_longcoat', 22, 72)}</div></div>
    <div class="done">TAKE IT</div></div>`;
}

/* B: five branches tied to his numbers; a band opens when he has raised that number so many times at his level-ups */
const BCOLS = [
  { name: 'MUSCLE', sub: 'HITPOINTS', n: 3, nodes: [['colossus', 'steel_brow'], ['recover', 'brawny'], ['battle_forged'], ['indomitable']] },
  { name: 'NERVE', sub: 'RESOLVE', n: 1, nodes: [['taunt', 'fortified_mind'], ['rally_the_troops'], ['underdog'], ['fearsome']] },
  { name: 'HANDS', sub: 'MELEE', n: 4, nodes: [['crippling_strikes', 'executioner'], ['backstabber', 'mace_mastery'], ['berserk', 'killing_frenzy'], ['duelist']] },
  { name: 'EYE', sub: 'RANGED', n: 6, nodes: [['dagger_mastery', 'bullseye'], ['fast_adaptation'], ['head_hunter', 'crossbow_mastery'], ['anticipation']] },
  { name: 'QUICK', sub: 'INITIATIVE', n: 2, nodes: [['adrenaline', 'relentless'], ['footwork', 'dodge'], ['overwhelm', 'pathfinder'], ['nimble']] },
];
function panelB() {
  const W = 378, colW = (W - 26) / 5, x0 = 26, ys = [70, 190, 310, 430], gates = [2, 4, 6, 8];
  let s = `<svg width="${W}" height="540">`, nodes = '', heads = '';
  ys.forEach((y, j) => { s += `<line x1="24" x2="${W - 2}" y1="${y - 42}" y2="${y - 42}" stroke="#d9a65055" stroke-dasharray="3 4"/>`; });
  BCOLS.forEach((c, i) => {
    const cx = x0 + colW * i + colW / 2;
    heads += `<div class="bhead" style="left:${cx - 38}px">${c.name}<small>${c.sub} ×${c.n}</small></div>`;
    s += `<line x1="${cx}" x2="${cx}" y1="${ys[0]}" y2="${ys[3]}" stroke="#efe6cf55" stroke-width="2"/>`;
    c.nodes.forEach((pair, j) => {
      const open = c.n >= gates[j];
      nodes += `<div class="bn big ${open ? '' : 'lock'}" style="left:${cx}px;top:${118 + ys[j]}px">${icon(pair[0], 46)}</div>`;
      if (pair[1]) { nodes += `<div class="bn small ${open ? '' : 'lock'}" style="left:${cx + 15}px;top:${118 + ys[j] + 36}px">${icon(pair[1], 26)}</div>`; s += `<line x1="${cx}" y1="${ys[j]}" x2="${cx + 15}" y2="${ys[j] + 36}" stroke="#efe6cf55"/>`; }
    });
  });
  ys.forEach((y, j) => { nodes += `<div class="bband" style="top:${118 + y - 40}px">×${gates[j]}</div>`; });
  s += `</svg>`;
  return `<div class="gscr">${top('faction_network', 'DESI', 'LEVEL 7 · 1 POINT · RANGED RAISED ×6')}
    <div class="legend" style="padding-top:6px"><span>A BAND OPENS AS HE RAISES ITS NUMBER: ×2, ×4, ×6, ×8</span></div>
    ${heads}<div class="bcols">${s}</div>${nodes}
    <div class="detail" style="bottom:64px"><h3>${icon('head_hunter', 34)}HEADHUNTER</h3><p>EYE, band 3: open, she has raised RANGED six times. <span class="new">NEW: she calls the head; the dial's head zone opens wider.</span></p></div>
    <div class="done">TAKE IT</div></div>`;
}

function panelC() {
  const g = HEX('Church');
  return `<div class="gscr">${top('faction_church', 'SISTER ANA', 'LEVEL 5 · 1 POINT · 3 TAKEN')}${legend}<div style="transform:scale(.8);transform-origin:0 0;width:125%">${treeA({ lock: true })}</div>
    <div class="people" style="background:#1c1914;color:${g};border-color:${g};top:452px">
      <h4>${face('faction_church', 40)}<span>HER PEOPLE: THE CHURCH<small>NOT BY LEVEL: OPENS AS THE CHURCH TRUSTS HER, 1 FOR EVERY 3 JOBS</small></span></h4>
      <div class="pn">
        <div style="background:${g}22;border:1.5px solid ${g}"><div class="g" style="background:${g}"><svg width="26" height="26" viewBox="0 0 26 26"><path d="M11 3h4v8h8v4h-8v8h-4v-8H3v-4h8z" fill="#1c1914"/></svg></div>LAY HANDS<p>a new move: stop a friend's bleeding next to her (3 AP)</p></div>
        <div style="background:${g}11;border:1.5px dashed ${g}88;opacity:.7"><div class="g" style="border:2px solid ${g}"><svg width="26" height="26" viewBox="0 0 26 26"><path d="M5 20V8l8-4 8 4v12" stroke="${g}" stroke-width="2.5" fill="none"/></svg></div>THE HYMN<p>a new move: runners within 2 tiles stop and stand</p></div>
        <div style="background:${g}11;border:1.5px dashed ${g}88;opacity:.5"><div class="g" style="border:2px solid ${g}"><svg width="26" height="26" viewBox="0 0 26 26"><circle cx="13" cy="13" r="8" stroke="${g}" stroke-width="2.5" fill="none"/></svg></div>THE PLATE<p>after a job, the Church feeds the company for a day</p></div>
      </div></div>
    <div class="done">TAKE IT</div></div>`;
}

/* ===================== CARD 2: THE LOOK ===================== */
function fileSheet(opts) {
  const ink = opts.ink, f = opts.filter || 'sepia(.6) saturate(.6)';
  let st = '';
  const show = [[1, ['pathfinder', 'colossus', 'adrenaline', 'nine_lives', 'recover']], [2, ['quick_hands', 'dodge', 'executioner', 'steel_brow', 'resilient']], [3, ['backstabber', 'rotation', 'taunt', 'rally_the_troops', 'decoy']], [4, ['dagger_mastery', 'mace_mastery', 'spear_mastery', 'hammer_mastery', 'bow_mastery']], [5, ['footwork', 'lone_wolf', 'underdog', 'overwhelm', 'reach_advantage']], [6, ['berserk', 'head_hunter', 'nimble', 'battle_forged', 'x']], [7, ['fearsome', 'duelist', 'killing_frenzy', 'indomitable', 'x']]];
  show.forEach(([r, ids]) => {
    st += `<div class="rowlbl">ROW ${r}${r > 4 ? ' · NOT YET' : ''}</div>`;
    ids.forEach((id, k) => {
      const on = TOOK.indexOf(id) >= 0;
      st += on ? `<div class="st on" style="--ink:${ink};--r:${(k * 37 % 17) - 8}deg;--f:${f}"><div class="ring" data-w="ISSUED">${icon(id, 36)}</div></div>`
               : `<div class="st">${r > 4 ? '' : NAME(id)}</div>`;
    });
  });
  return st;
}
function panelX() {
  return `<div class="file"><div class="lh"><s>CLARK COUNTY WORKFORCE OFFICE · SKILLS CERTIFICATION · FORM 7-B</s><br><span class="hand">the company · Raul</span></div>
    <div class="who"><div class="ph">${face('faction_remnants', 64)}</div><div>NAME: RAUL<br>LEVEL: 5<br>ISSUED: 3 OF 10<br>OFFICE HOURS: 9 TO 5</div></div>
    <div class="stamps">${fileSheet({ ink: '#8c2a1e' })}</div><div class="ring2"></div>
    <div class="foot">every man's card is the same old form; a perk taken is a stamp. The office shut years ago. The stamps keep coming.</div></div>`;
}
function panelY() {
  const b = HEX('Blues');
  return `<div class="file" style="background:#c9c3a8 linear-gradient(170deg,#d6d0b4,#bdb594)"><div class="lh" style="border-color:${b}"><span style="display:inline-block;background:${b};color:#eef2fa;padding:2px 7px;font-family:Casing;font-size:13px">THE BLUES · CO-OP SKILLS CARD</span><br><s>CLARK COUNTY WORKFORCE OFFICE</s> <span class="hand" style="color:${b}">voted by the block</span></div>
    <div class="who"><div class="ph">${face('faction_blues', 64)}</div><div>NAME: MARISOL<br>LEVEL: 5<br>ISSUED: 3 OF 10<br>SECONDED: 4 HANDS UP</div></div>
    <div class="stamps">${fileSheet({ ink: b, filter: 'grayscale(1) sepia(1) hue-rotate(175deg) saturate(2.2) brightness(.9)' })}</div>
    <div class="void" style="color:${b};border-color:${b}">PASSED</div>
    <div class="foot">the same card for every man; his people's colour is the ink and the band (the colour measured off their clothes).</div></div>`;
}
function panelZ() {
  const r = HEX('Remnants'), c = HEX('Church'), n = HEX('Network');
  const L9 = ['pathfinder', 'quick_hands', 'backstabber', 'dagger_mastery', 'colossus', 'adrenaline', 'footwork', 'berserk', 'indomitable'];
  const STRIPE = ['#7a1f1f,#e8e2c8,#1f3a7a', '#2d5a2d,#e8c84a,#2d5a2d', '#e8e2c8,#7a1f1f,#e8e2c8', '#1f3a7a,#e8e2c8', '#4a2d5a,#e8c84a', '#2d5a2d,#e8e2c8,#7a1f1f'];
  const rib = L9.map((id, k) => `<div class="rb2 ${k < 3 ? '' : 'off'}"><i style="background:linear-gradient(90deg,${STRIPE[k % 6]})"></i>${icon(id, 30)}<span>${k < 3 ? NAME(id) : 'NOT QUALIFIED'}</span></div>`).join('');
  const hymn = [['12', 'pathfinder', 'KNOWS THE BLOCK'], ['47', 'quick_hands', 'QUICK HANDS'], ['3', 'backstabber', 'PILE ON'], ['', null, 'LAY HANDS'], ['', null, 'THE HYMN'], ['', null, 'THE PLATE'], ['', null, 'REJOICE']].map(([num, id, t], k) => `<div style="opacity:${num ? 1 : .32}"><b>${num || '··'}</b>${id ? icon(id, 22) : '<span class="hb"></span>'}${t}</div>`).join('');
  /* chalk marks, our own strokes in the old way of marking a wall (a circle, a cross, bars): never an icon inverted */
  const G = ['<circle cx="20" cy="20" r="13"/><path d="M11 11l18 18M29 11L11 29"/>', '<path d="M6 12h28M6 20h28M6 28h28"/>', '<path d="M20 5L35 33H5z"/><path d="M20 15v10"/>',
    '<path d="M4 28l8-16 8 16 8-16 8 16"/>', '<circle cx="13" cy="20" r="7"/><circle cx="27" cy="20" r="7"/>', '<path d="M6 20h26M24 12l8 8-8 8"/>',
    '<path d="M8 8h24v24H8z"/><path d="M8 8l24 24"/>', '<path d="M20 5v30M8 17h24"/>', '<circle cx="20" cy="20" r="13"/><circle cx="20" cy="20" r="3"/>'];
  const chalk = G.map((g, k) => `<div style="opacity:${k < 3 ? 1 : .28}"><svg width="40" height="40" viewBox="0 0 40 40" filter="url(#ch)"><g stroke="#efeee6" stroke-width="2.6" fill="none" stroke-linecap="round">${g}</g></svg><span>${k < 3 ? NAME(L9[k]) : ''}</span></div>`).join('');
  const tiles = L9.map((id, k) => `<div class="tile2 ${k < 3 ? '' : 'off'}">${icon(id, 30)}</div>`).join('');
  return `<svg width="0" height="0" style="position:absolute"><filter id="ch"><feTurbulence baseFrequency=".9" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="2.6"/></filter></svg>
  <div class="quad">
    <div style="background:${r};color:#ecebdc"><div class="qt">REMNANTS<small>a qualification board: ribbons and stencil</small></div><div class="stn">QUAL RECORD · RAUL · UNIT: NONE</div><div class="ribbons">${rib}</div></div>
    <div class="felt" style="color:#f1efe6"><div class="qt" style="color:${c}">CHURCH<small style="color:#f1efe6">the hymn board: numbers, white letters</small></div><div class="hymn">${hymn}</div></div>
    <div class="concrete" style="color:#e9e9e2"><div class="qt">HOMELESS<small>chalk marks on the tunnel wall</small></div><div class="chalk">${chalk}</div></div>
    <div class="app"><div class="qt" style="color:${n}">NETWORK<small style="color:#18302b">an app, too clean, too calm</small></div><div style="font-size:10px;margin-bottom:6px">Your growth is being recorded. ✓</div><div class="tiles">${tiles}</div>
      <div style="font-size:10px;margin-top:8px;color:#18302b99">3 of 10 unlocked · keep going!</div>
      <div class="glitch"><div>3 of 10 unlocked · keep going!</div></div></div>
  </div>`;
}

/* ===================== DRAW ===================== */
async function shoot(html, file, w, h) {
  const { chromium } = require('playwright');
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
  const tmp = path.join(OUT, '.tmp_' + path.basename(file, '.webp') + '.html');
  fs.writeFileSync(tmp, html);
  await p.goto('file://' + tmp); await p.waitForTimeout(900);
  const hh = await p.evaluate(() => Math.ceil(document.querySelector('.sheet').getBoundingClientRect().height));
  /* where each panel (its letter and its phone) sits on the sheet, in the sheet's own pixels (x2): the card's first picture */
  const rects = await p.evaluate(() => [...document.querySelectorAll('.col')].map(c => { const t = c.querySelector('.tag').getBoundingClientRect(), ph = c.querySelector('.phone').getBoundingClientRect();
    return [Math.round(ph.left * 2), Math.round(t.top * 2), Math.round(ph.width * 2), Math.round((ph.bottom - t.top) * 2)]; }));
  const cutsF = path.join(OUT, 'cuts.json'); let cuts = {}; try { cuts = JSON.parse(fs.readFileSync(cutsF, 'utf8')); } catch (e) {}
  cuts[path.basename(file)] = rects; fs.writeFileSync(cutsF, JSON.stringify(cuts, null, 1) + '\n');
  const png = file.replace(/\.webp$/, '.png');
  await p.screenshot({ path: png, clip: { x: 0, y: 0, width: w, height: hh } });
  await b.close(); fs.unlinkSync(tmp);
  execFileSync('python3', ['-c', 'import sys\nfrom PIL import Image\nim=Image.open(sys.argv[1]).convert("RGB")\nim.save(sys.argv[2],quality=84,method=6)\nprint(im.size)', png, file], { stdio: 'inherit' });
  fs.unlinkSync(png);
}

module.exports = { treeA, BCOLS, page, panel, icon, frame, face, top, legend, U, NAME, HEX, ROOT };   /* PERKS 2 12/3: the implant card draws with the same pieces */
if (require.main === module) (async () => {
  const CP = JSON.parse(fs.readFileSync(path.join(OUT, 'cyberpunk_shape.json'), 'utf8'));
  const n1 = 5, W1 = 20 * 2 + n1 * 390 + (n1 - 1) * 20;
  const c1 = `<div class="title">THE PERK TREE: WHAT WE HAVE, CYBERPUNK'S SHAPE, AND THREE WAYS FOR OURS</div>
    <div class="sub">Of our 51 perks, 25 change what a man does and 26 are only a number. Cyberpunk 2.0 is about half too, but every top perk does something and its numbers hang under a big one. Pick A, B or C.</div>
    <div class="panels">
    ${panel('NOW, ON HIS PHONE', '', panelNow(), 'Nine buttons from row 1. No tree: he cannot see what comes next, and <i>4 of the 51 he can pick do nothing</i>.')}
    ${panel('CYBERPUNK 2.0, THE SHAPE', '', panelCP(CP), 'Five trees, read from the bottom up. The number you raise opens the next band (4, 9, 15, 20). All 16 named top perks are a new thing to do; the small ones under each big one are mostly numbers. Some perks show a clip of themselves.')}
    ${panel('BATTLE BROTHERS\' TREE, EVERY PERK DOES SOMETHING', 'A', panelA(), 'Keep the 7 rows and the point a level. Show the whole tree. <i>The 26 that are only a number each get a job</i> (16 a new thing to do, 8 fold under a big one, 2 about growing).')}
    ${panel('CYBERPUNK\'S GATES ON OUR NUMBERS', 'B', panelB(), 'Five branches tied to the numbers he raises at a level. Raise RANGED 4 times and its next band opens. The level-up pick becomes the road to the perk.')}
    ${panel('A, PLUS A BRANCH HIS PEOPLE TEACH', 'C', panelC(), 'A\'s tree, and a short branch only his people have, earned by working for them, not by level (Cyberpunk\'s Relic tree did this with its story).')}
    </div>`;
  await shoot(page(W1, c1), path.join(OUT, 'the_tree.webp'), W1, 1100);
  const n2 = 3, W2 = 20 * 2 + n2 * 390 + (n2 - 1) * 20;
  const c2 = `<div class="title">THE LOOK OF THE TREE FOR EACH OF OUR PEOPLES</div>
    <div class="sub">Analog horror: an ordinary record from a dead office, one thing wrong. Pick X, Y or Z.</div>
    <div class="panels">
    ${panel('ONE COMPANY FILE FOR EVERYONE', 'X', panelX(), 'A dead county form the company kept using. A perk is a stamp. The same card for every man.')}
    ${panel('THE SAME FILE, IN HIS PEOPLE\'S COLOUR', 'Y', panelY(), 'One card, but the ink, the band and the words are his people\'s (the Blues here: blue ink, voted by the block).')}
    ${panel('EACH PEOPLE ITS OWN RECORD', 'Z', panelZ(), 'Remnants a ribbon board, the Church a hymn board, the Homeless chalk in the tunnel, the Network an app too calm. 13 looks to make.')}
    </div>`;
  await shoot(page(W2, c2), path.join(OUT, 'the_look.webp'), W2, 1100);
})().catch(e => { console.error(e); process.exit(1); });
