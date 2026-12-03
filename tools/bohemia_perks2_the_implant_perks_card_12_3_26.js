#!/usr/bin/env node
/* PERKS 2, 12/3/26, VAMILY rule 509(e)(f): THE COMBINATION, SHOWN BEFORE IT IS BUILT. Draws the VOTE card's sheet; it changes
   no game file and the game never reads what it writes. NOTHING OF IT IS BUILT UNTIL HIS LETTER.

   PAOLO 12/3 (on the tree card): 'lets try to see what sort of combination we can make. battle brothers has good pers too dont
   get me wrong. but i feel like were also going to have cyberware shit going on so we can add a perk or 2 to that type shit'.

   THE BASE IS DECIDED (Battle Brothers' seven rows, A). THIS CARD ASKS ONLY WHERE THE IMPLANT PERKS SIT. Every implant is rule
   486's (real tech, salvaged, black market, among the dearest things in the game; records/target/bb/implants.json, ECONOMY
   THREE's prices and risks), and every perk is what that real part really does, never chrome:
     the microprocessor knee  sets its resistance every step and locks when it feels a stumble (Ottobock C-Leg, Ossur's)
     the powered arm          motors hold the grip without a tired muscle; slow to open, no feel (bebionic, Hero Arm)
     the camera eye           flashes and edges, never faces (Argus II)
     the cochlear ear         coarse sound; the processor comes off and he hears nothing at all
     the salvaged pacemaker   keeps a failing heart in time (and the ICD kind shocks a stopped one)
     the brain chip           moves a cursor; never sold, a story (implants.json never_sold)
   THREE WAYS, each saying where they sit, how many and what each does:
     D (LEADS, the realistic one): THE PART'S OWN BRANCH: fit the part and its perks are his, no level point, each waking when
       the part has healed in and he has learned it (Cyberpunk's Relic tree, earned outside the levels: the shape only).
     E: ONE SLOT ON THE TREE: an eighth row with one slot the part fills, bought with a level point.
     F: THE PART SHARPENS A PERK HE HAS: no new perk; each part makes one Battle Brothers perk he took do more.
   Inputs: the 12/2 card tool's pieces (tools/bohemia_perks_the_tree_cards_12_2_26.js: page, panel, icon, frame, face, top,
   treeA), implants.json, the fight's own sheets, COOK's perk icons. Output records/target/perks2_the_implant_perks_12_3/.
   Run: node tools/bohemia_perks2_the_implant_perks_card_12_3_26.js */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const K = require('./bohemia_perks_the_tree_cards_12_2_26.js');
const { page, panel, icon, frame, face, top, treeA, ROOT, NAME } = K;
const OUT = path.join(ROOT, 'records/target/perks2_the_implant_perks_12_3');
const IMP = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/implants.json'), 'utf8'));
const price = id => (IMP.implants.find(i => i.id === id) || {}).price;

/* our own line drawings of the real parts (ink on the perk plate), never anybody's art */
const GLYPH = {
  powered_knee: '<path d="M14 4v12M14 20v12M10 34h10"/><circle cx="14" cy="18" r="4.5"/><path d="M19 18h6M25 15v6"/>',
  powered_arm: '<path d="M6 30l9-9M15 21l6-6 4 2-2 4-6 6"/><path d="M21 15l3-5M25 17l5-3M23 21l5 1"/><rect x="5" y="26" width="7" height="4" rx="1"/>',
  camera_eye: '<path d="M3 18c5-7 25-7 30 0-5 7-25 7-30 0z"/><rect x="13" y="13" width="10" height="10" rx="1"/><circle cx="18" cy="18" r="2.5"/>',
  cochlear: '<path d="M22 6c-8 0-12 6-12 12 0 5 3 7 5 9 2 2 2 5 5 5 3 0 4-3 4-6"/><path d="M17 16c0-3 2-5 5-5"/><circle cx="29" cy="10" r="4"/><path d="M26 13l-4 4"/>',
  pacemaker: '<path d="M18 31S5 23 5 14c0-5 4-8 7-8 3 0 5 2 6 4 1-2 3-4 6-4 3 0 7 3 7 8 0 9-13 17-13 17z"/><path d="M7 17h6l2-4 3 8 2-4h7"/>',
  brain_chip: '<rect x="11" y="11" width="14" height="14" rx="1"/><path d="M14 11V6M18 11V6M22 11V6M14 25v5M18 25v5M22 25v5M11 14H6M11 18H6M11 22H6M25 14h5M25 18h5M25 22h5"/>',
};
const plate = (id, px, on) => `<span class="pl ${on === false ? 'off' : ''}" style="width:${px}px;height:${px}px"><svg viewBox="0 0 36 36" width="${px * .78}" height="${px * .78}"><g fill="none" stroke="#1d1812" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${GLYPH[id]}</g></svg></span>`;

/* THE PERKS, one line each (draft words; COMBAT and TUNING own the rules and the numbers once a way is picked) */
const PARTS = [
  { id: 'powered_knee', part: 'THE KNEE', perks: [['MARCHES ON IT', 'walking costs him no breath'], ['CAUGHT STUMBLE', 'nothing shoves him or knocks him down']],
    sharp: 'pathfinder', sharpSay: 'rubble, stairs and slopes cost him a flat walk', wake: '2 WEEKS', catch: 'charged every night; no rest, dead weight' },
  { id: 'powered_arm', part: 'THE ARM', perks: [['STEADY GRIP', 'a burst keeps its aim'], ["WON'T LET GO", 'nobody takes his weapon']],
    sharp: 'crossbow_mastery', sharpSay: 'the rifle\'s burst keeps its aim', wake: '2 WEEKS', catch: 'the hand opens slow: a swap costs 1 AP more' },
  { id: 'camera_eye', part: 'THE EYE', perks: [['SEES THE FLASH', 'at night, every man who fired shows to him']],
    sharp: 'anticipation', sharpSay: 'at night he sees the muzzle and drops before the shot', wake: '2 MONTHS', catch: 'never repaired; 1 in 3 goes dark in years' },
  { id: 'cochlear', part: 'THE EAR', perks: [['SWITCHED OFF', 'no taunt or shout reaches him, nor ON ME']],
    sharp: 'fortified_mind', sharpSay: 'he takes it off: no shout reaches him', wake: '1 MONTH', catch: 'a month to learn the sound' },
  { id: 'pacemaker', part: 'THE HEART', perks: [['KEEPS TIME', 'struck down, his death roll is halved']],
    sharp: 'nine_lives', sharpSay: 'the box restarts him: twice a fight, not once', wake: 'AT ONCE', catch: 'the one part that is no upgrade' },
];
const CSS2 = `
.pl{display:inline-flex;align-items:center;justify-content:center;border-radius:7px;background:linear-gradient(#efe7d0,#cbbf9f);box-shadow:0 0 0 2px #8fb3c9;flex:none}
.pl.off{opacity:.35;filter:grayscale(1)}
.body{position:absolute;left:0;right:0;top:56px;height:600px}
.body .man{position:absolute;left:96px;top:40px}
.call{position:absolute;display:flex;align-items:center;gap:6px;font-family:Casing;font-size:12px;line-height:13px;color:#efe6cf}
.call small{display:block;font-family:Body;font-size:11px;line-height:12px;color:#d9a650}
.call.r{flex-direction:row-reverse;text-align:right}
.call.grey{opacity:.45}
.dotp{position:absolute;width:12px;height:12px;border-radius:50%;background:#8fb3c9;box-shadow:0 0 0 3px #8fb3c955}
.dotp.grey{background:#777;box-shadow:none}
.branch{position:absolute;left:8px;right:8px;top:356px;border-radius:8px;border:2px solid #8fb3c9;background:#16212a;padding:6px 8px}
.branch h4{font-family:Casing;font-size:13px;color:#cfe3ef;display:flex;justify-content:space-between}
.branch h4 small{font-size:10px;color:#8fb3c9}
.br{display:flex;align-items:center;gap:6px;margin-top:5px}
.br .pn2{font-family:Casing;font-size:10px;line-height:11px;color:#efe6cf;width:62px}
.br .pn2.off{opacity:.4}
.node{display:flex;align-items:center;gap:4px;font-family:Casing;font-size:10px;line-height:11px;color:#efe6cf;background:#22313c;border-radius:5px;padding:3px 5px 3px 3px;flex:1}
.node.off{opacity:.35}
.node i{font-style:normal;display:block;font-family:Body;font-size:9px;line-height:10px;color:#cfe3efbb}
.node .wk{color:#f4cf7c}
.row8{display:flex;align-items:center;padding:3px 8px 3px 6px;margin-top:4px;border-top:1px dashed #8fb3c9}
.row8 .rl{width:30px;font-family:Casing;font-size:11px;color:#8fb3c9;text-align:center;line-height:11px}
.slot{width:34px;height:34px;border-radius:7px;border:2px dashed #8fb3c9;margin-left:5px}
.pair{display:flex;align-items:center;gap:4px;font-family:Casing;font-size:10px;color:#efe6cf;line-height:11px;margin-top:4px}
.pair img{width:26px;height:26px;border-radius:5px}
.pair b{color:#8fb3c9;font-size:13px}
.n.sharp{box-shadow:0 0 0 3px #8fb3c9}
.n .badge{position:absolute;right:-8px;top:-8px}
.detail .catch{color:#3b342a;font-size:13px;line-height:15px;margin-top:5px}
`;

const MAN = 'faction_trades';
function panelParts() {
  /* the man at 2.5x on the right; the six parts in a column on the left, each led by a line to where it sits on him
     (the frame's own body: head at a quarter of its height, chest under a half, the hands, the knee; measured off the drawn sheet) */
  const FX = 70, FY = 10, FS = 380, at = (rx, ry) => [Math.round(FX + rx * FS), Math.round(FY + ry * FS)];
  const calls = [
    ['brain_chip', 'THE CHIP', 'moves a cursor · never sold, a story', 40, at(.51, .235), true],
    ['camera_eye', 'THE EYE', 'flashes and edges, never faces · ' + price('camera_eye') + ' AA', 104, at(.53, .27)],
    ['cochlear', 'THE EAR', 'coarse sound · ' + price('cochlear') + ' AA', 168, at(.47, .285)],
    ['pacemaker', 'THE HEART', 'keeps it in time · ' + price('pacemaker') + ' AA', 232, at(.55, .43)],
    ['powered_arm', 'THE ARM', 'motors hold the grip · ' + price('powered_arm') + ' AA', 300, at(.40, .55)],
    ['powered_knee', 'THE KNEE', 'sets every step · ' + price('powered_knee') + ' AA', 368, at(.47, .83)],
  ];
  let lines = '<svg width="378" height="600" style="position:absolute;left:0;top:0">';
  const c = calls.map(([id, nm, sub, y, d, grey]) => {
    lines += `<polyline points="168,${y + 17} ${d[0] - 26},${y + 17} ${d[0]},${d[1]}" fill="none" stroke="${grey ? '#777' : '#8fb3c9'}" stroke-width="1.5" stroke-dasharray="${grey ? '3 3' : ''}"/>`;
    return `<div class="call r ${grey ? 'grey' : ''}" style="left:4px;top:${y}px;width:164px">${plate(id, 34, !grey)}<div>${nm}<small>${sub}</small></div></div>` +
      `<div class="dotp ${grey ? 'grey' : ''}" style="left:${d[0] - 6}px;top:${d[1] - 6}px"></div>`;
  }).join('');
  lines += '</svg>';
  return `<div class="gscr">${top(MAN, 'THE PARTS', 'REAL, SALVAGED, BLACK MARKET (RULE 486)')}
    <div class="body"><div class="man" style="left:${FX}px;top:${FY}px">${frame(MAN, 0, FS)}</div>${lines}${c}</div>
    <div class="detail" style="bottom:10px"><h3>${plate('powered_knee', 30)}A MICROPROCESSOR KNEE</h3><p>A computer sets the knee every step and locks it when he stumbles. Fitted in a back room, ${price('powered_knee')} batteries. <span class="new">Its perks are what it really does.</span></p></div></div>`;
}

function panelD() {
  const rows = PARTS.map((p, i) => `<div class="br">${plate(p.id, 30, i === 0)}<div class="pn2 ${i ? 'off' : ''}">${p.part}<br><span style="color:#8fb3c9">${i ? 'FIT IT' : 'FITTED'}</span></div>` +
    p.perks.map(([n, s], k) => `<div class="node ${i ? 'off' : ''}">${i ? '' : (k ? '<span class="wk">◷</span>' : '<span class="wk">✓</span>')}<div>${n}<i>${s}</i></div></div>`).join('') + `</div>`).join('');
  return `<div class="gscr">${top('faction_remnants', 'OSO', 'LEVEL 6 · THE KNEE FITTED 9 DAYS AGO')}
    ${K.legend}
    ${treeA({ px: 24, lock: false })}
    <div class="branch" style="top:330px"><h4>HIS PARTS' OWN PERKS<small>NO LEVEL POINT · 7 IN ALL</small></h4>${rows}</div>
    <div class="detail" style="bottom:64px"><h3>${plate('powered_knee', 30)}MARCHES ON IT</h3><p>The knee carries the stride: <span class="new">walking costs him no breath.</span> CAUGHT STUMBLE wakes in 5 days, when he has learned the knee.</p>
      <div class="clip" style="height:78px;padding-left:120px"><span class="play">▶ 2 SECONDS OF IT,<br>IN THE FIGHT</span><div class="tile"></div>${frame('faction_remnants', 1, 52)}${frame('faction_remnants', 2, 52)}${frame('faction_remnants', 3, 52)}${frame('faction_remnants', 4, 52)}</div>
      <p class="catch">The catch: charged every night. No rest, and it is dead weight.</p></div>
    <div class="done">FITTED, NOTHING TO SPEND</div></div>`;
}

function panelE() {
  return `<div class="gscr">${top('faction_remnants', 'OSO', 'LEVEL 6 · 1 POINT · THE KNEE FITTED')}
    ${K.legend}
    ${treeA({ px: 24, lock: false })}
    <div class="row8"><div class="rl">ROW<br>8</div>${plate('powered_knee', 34)}<div class="pair" style="margin-left:6px;margin-top:0">MARCHES ON IT<br>1 POINT</div><div class="slot"></div><div class="pair" style="margin:0 0 0 6px;opacity:.6">ONE SLOT.<br>TWO PARTS, STILL ONE.</div></div>
    <div class="branch" style="top:430px"><h4>THE PART'S ONE PERK<small>5 IN ALL · COSTS A LEVEL POINT</small></h4>
      ${PARTS.map((p, i) => `<div class="br">${plate(p.id, 26, i === 0)}<div class="node ${i ? 'off' : ''}"><div>${p.perks[0][0]}<i>${p.perks[0][1]}</i></div></div></div>`).join('')}</div>
    <div class="done">TAKE IT (1 POINT)</div></div>`;
}

function panelF() {
  const tree = treeA({ px: 24, lock: false }).replace(/(<div class="n [^"]*)("[^>]*>)(<img[^>]*slices\/perk_icons\/pathfinder\.png[^>]*>)/,
    (m, a, b, img) => `${a} sharp${b}${img}<span class="badge">${plate('powered_knee', 18)}</span>`);
  return `<div class="gscr">${top('faction_remnants', 'OSO', 'LEVEL 6 · KNOWS THE BLOCK + THE KNEE')}
    ${K.legend}
    ${tree}
    <div class="branch" style="top:330px"><h4>EACH PART SHARPENS ONE PERK<small>NO NEW PERK · 5 IN ALL</small></h4>
      ${PARTS.map((p, i) => `<div class="pair" style="opacity:${i ? .45 : 1}">${plate(p.id, 26, i === 0)}<b>+</b>${icon(p.sharp, 26)}<div>${NAME(p.sharp)}<br><span style="font-family:Body;font-size:9px;color:#cfe3efbb">${p.sharpSay}</span></div></div>`).join('')}</div>
    <div class="detail" style="bottom:64px"><h3>${icon('pathfinder', 30)}KNOWS THE BLOCK + THE KNEE</h3><p>He already took KNOWS THE BLOCK. <span class="new">With the knee, rubble, stairs and slopes cost him a flat walk.</span></p><p class="catch">No knee, or no KNOWS THE BLOCK: nothing extra.</p></div>
    <div class="done">FITTED, NOTHING TO SPEND</div></div>`;
}

async function shoot(html, file, w, h) {
  const { chromium } = require('playwright');
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
  fs.mkdirSync(OUT, { recursive: true });
  const tmp = path.join(OUT, '.tmp_card.html');
  fs.writeFileSync(tmp, html.replace('</style>', CSS2 + '</style>'));
  await p.goto('file://' + tmp); await p.waitForTimeout(900);
  const hh = await p.evaluate(() => Math.ceil(document.querySelector('.sheet').getBoundingClientRect().height));
  const rects = await p.evaluate(() => [...document.querySelectorAll('.col')].map(c => { const t = c.querySelector('.tag').getBoundingClientRect(), ph = c.querySelector('.phone').getBoundingClientRect();
    return [Math.round(ph.left * 2), Math.round(t.top * 2), Math.round(ph.width * 2), Math.round((ph.bottom - t.top) * 2)]; }));
  fs.writeFileSync(path.join(OUT, 'cuts.json'), JSON.stringify({ [path.basename(file)]: rects }, null, 1) + '\n');
  const png = file.replace(/\.webp$/, '.png');
  await p.screenshot({ path: png, clip: { x: 0, y: 0, width: w, height: hh } });
  await b.close(); fs.unlinkSync(tmp);
  execFileSync('python3', ['-c', 'import sys\nfrom PIL import Image\nim=Image.open(sys.argv[1]).convert("RGB")\nim.save(sys.argv[2],quality=84,method=6)\nprint(im.size)', png, file], { stdio: 'inherit' });
  fs.unlinkSync(png);
  return rects;
}

(async () => {
  const n = 4, W = 20 * 2 + n * 390 + (n - 1) * 20;
  const c = `<div class="title">THE IMPLANT PERKS: EACH REAL PART BRINGS A PERK OR TWO. WHERE DO THEY GO?</div>
    <div class="sub">Battle Brothers' tree stays the base. The parts are real, salvaged and dear, and each perk is what that part really does. Pick D, E or F.</div>
    <div class="panels">
    ${panel('THE PARTS, ON A MAN', '', panelParts(), 'Five real parts, fitted in a back room. <i>The brain chip is never on a shelf</i>: it stays a story.')}
    ${panel('THE PART\'S OWN BRANCH (LEADS)', 'D', panelD(), 'Fit the part and its perks are his, <i>no level point</i>. Each wakes when he has learned it: 2 weeks for a limb, a month for the ear. 7 perks.')}
    ${panel('ONE SLOT ON THE TREE', 'E', panelE(), 'A row 8 with one slot. The part fills it with its one perk, <i>paid with a level point</i>. 5 perks, one at a time.')}
    ${panel('THE PART SHARPENS A PERK HE HAS', 'F', panelF(), 'No new perk. <i>Each part makes one Battle Brothers perk do more</i>, if he took it. 5 pairs.')}
    </div>`;
  const rects = await shoot(page(W, c), path.join(OUT, 'the_implant_perks.webp'), W, 1100);
  console.log('cuts', JSON.stringify(rects));
})().catch(e => { console.error(e); process.exit(1); });
